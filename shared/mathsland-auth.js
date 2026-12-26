// Kenneth Mathsland — 共用入園驗證與樂園通行證模組
// 支援：1) 學校 @tcss.edu.hk Google 帳戶 (Google Identity Services，保存簽章 idToken 供後端驗證)
//       2) 一般訪客 VIP 帳號（由後端 GAS Script Properties VISITOR_PASS 驗證，前端不保存密碼）
(function (global) {
    "use strict";

    const MATHSLAND_AUTH_CONFIG = {
        // ⚠️ 請於 Google Cloud Console 建立「網頁應用程式」OAuth 2.0 用戶端 ID 後貼於此處：
        // 例如："123456789012-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx.apps.googleusercontent.com"
        googleClientId: "446094708483-eu5l2v8bjl5djvpcqnmotori6ob6or1p.apps.googleusercontent.com",
        allowedDomain: "tcss.edu.hk",
        adminEmails: ["khchan@tcss.edu.hk"],
        storageKey: "kenneth_mathsland_auth",
        playerKey: "kenneth_mathsland_player",
        logStorageKey: "kenneth_mathsland_login_logs",
        // 登入紀錄雲端上報端點（沿用現有 Mathsland Google Apps Script）
        logEndpoint: "https://script.google.com/macros/s/AKfycbzDiXqmd5X34HNICf_ytkyZSlOX9IyuIpbBPpjBN-FO5ii9bKNPUtvn9X4LoWg6re4I/exec"
    };

    function decodeJwtPayload(token) {
        try {
            const parts = String(token).split(".");
            if (parts.length !== 3) return null;
            const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
            const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
            const binary = atob(padded);
            const bytes = new Uint8Array(binary.length);
            for (let i = 0; i < binary.length; i++) {
                bytes[i] = binary.charCodeAt(i);
            }
            const json = new TextDecoder("utf-8").decode(bytes);
            return JSON.parse(json);
        } catch (e) {
            return null;
        }
    }

    function getSession() {
        try {
            const raw = localStorage.getItem(MATHSLAND_AUTH_CONFIG.storageKey);
            if (!raw) return null;
            const data = JSON.parse(raw);
            if (!data || !data.type) return null;
            if (data.type === "tcss") {
                const email = String(data.email || "").toLowerCase();
                if (!email.endsWith("@" + MATHSLAND_AUTH_CONFIG.allowedDomain)) {
                    return null;
                }
            }
            return data;
        } catch (e) {
            return null;
        }
    }

    function recordLoginEvent(session) {
        if (!session) return;
        const entry = {
            action: "login_log",
            type: session.type,
            name: session.name,
            email: session.email,
            loginAt: session.loginAt || new Date().toISOString(),
            userAgent: (global.navigator && global.navigator.userAgent) || ""
        };
        try {
            const logs = JSON.parse(localStorage.getItem(MATHSLAND_AUTH_CONFIG.logStorageKey) || "[]");
            logs.unshift(entry);
            if (logs.length > 50) logs.length = 50;
            localStorage.setItem(MATHSLAND_AUTH_CONFIG.logStorageKey, JSON.stringify(logs));
        } catch (e) {}

        const endpoint = (MATHSLAND_AUTH_CONFIG.logEndpoint || "").trim();
        if (endpoint && typeof global.fetch === "function") {
            try {
                global.fetch(endpoint, {
                    method: "POST",
                    mode: "no-cors",
                    keepalive: true,
                    headers: { "Content-Type": "text/plain" },
                    body: JSON.stringify(entry)
                }).catch(function () {});
            } catch (e) {}
        }
    }

    function saveSession(session) {
        localStorage.setItem(MATHSLAND_AUTH_CONFIG.storageKey, JSON.stringify(session));
        if (session && session.name) {
            const existingPlayer = (localStorage.getItem(MATHSLAND_AUTH_CONFIG.playerKey) || "").trim();
            if (!existingPlayer || session.type === "tcss") {
                localStorage.setItem(MATHSLAND_AUTH_CONFIG.playerKey, session.name);
            }
        }
        recordLoginEvent(session);
    }

    function loginWithGoogleCredential(credential) {
        const payload = decodeJwtPayload(credential);
        if (!payload || !payload.email) {
            return { ok: false, error: "無法讀取 Google 帳戶資料，請重試。" };
        }
        if (payload.aud && payload.aud !== MATHSLAND_AUTH_CONFIG.googleClientId) {
            return { ok: false, error: "Google 登入憑證來源不符，請重新登入。" };
        }
        const expMs = Number(payload.exp || 0) * 1000;
        if (expMs && expMs <= Date.now()) {
            return { ok: false, error: "Google 登入憑證已過期，請重新登入。" };
        }
        const email = String(payload.email).toLowerCase();
        const hd = String(payload.hd || "").toLowerCase();
        const domain = MATHSLAND_AUTH_CONFIG.allowedDomain.toLowerCase();

        if (hd !== domain && !email.endsWith("@" + domain)) {
            return {
                ok: false,
                error: "此通道僅限學校 @" + domain + " Google 帳戶登入（目前帳戶：" + payload.email + "）。一般訪客請使用下方 VIP 訪客通道。"
            };
        }

        const displayName = (payload.name || email.split("@")[0]).trim();
        const session = {
            type: "tcss",
            name: displayName,
            email: payload.email,
            avatar: payload.picture || "",
            idToken: String(credential || ""),
            tokenExp: expMs,
            loginAt: new Date().toISOString()
        };
        saveSession(session);
        return { ok: true, session: session };
    }

    function getIdToken() {
        const s = getSession();
        if (!s || s.type !== "tcss" || !s.idToken) return "";
        if (s.tokenExp && Number(s.tokenExp) <= Date.now() + 15000) return "";
        return String(s.idToken);
    }

    async function loginAsVisitor(username, password, nickname) {
        const u = String(username || "").trim();
        const p = String(password || "").trim();
        const ep = (MATHSLAND_AUTH_CONFIG.logEndpoint || "").trim();
        if (!u || !p) {
            return { ok: false, error: "請輸入訪客帳號及密碼！" };
        }
        if (!ep || typeof global.fetch !== "function") {
            return { ok: false, error: "後端驗證服務未設定，請改用學校 Google 帳號登入。" };
        }
        try {
            const resp = await global.fetch(ep, {
                method: "POST",
                headers: { "Content-Type": "text/plain" },
                body: JSON.stringify({
                    action: "visitor_login",
                    username: u,
                    password: p,
                    nickname: String(nickname || "").trim()
                })
            });
            const j = await resp.json();
            if (!j || !j.ok) {
                const err = j && j.error;
                if (err === "too_many_attempts") {
                    return { ok: false, error: "嘗試次數過多，請 1 分鐘後再試。" };
                }
                if (err === "visitor_not_configured") {
                    return { ok: false, error: "老師尚未在後端啟用訪客密碼（VISITOR_PASS），請先使用學校 Google 帳號登入。" };
                }
                return { ok: false, error: "訪客帳號或密碼不正確！請向老師查詢授權帳號及密碼。" };
            }
            const cleanNick = String(j.name || nickname || "").trim();
            const session = {
                type: "visitor",
                name: cleanNick || "VIP 訪客",
                email: "guest@visitor",
                avatar: "",
                loginAt: new Date().toISOString()
            };
            saveSession(session);
            return { ok: true, session: session };
        } catch (e) {
            return { ok: false, error: "無法連接驗證伺服器，請稍後重試。" };
        }
    }

    function logout(loginPagePath) {
        localStorage.removeItem(MATHSLAND_AUTH_CONFIG.storageKey);
        const target = loginPagePath || "login.html";
        global.location.href = target;
    }

    function requireAuth(loginPagePath) {
        const session = getSession();
        if (session) return session;

        const target = loginPagePath || "login.html";
        const current = global.location.pathname + global.location.search + global.location.hash;
        const sep = target.includes("?") ? "&" : "?";
        global.location.replace(target + sep + "redirect=" + encodeURIComponent(current));
        return null;
    }

    function canAccessNotes() {
        const s = getSession();
        return !!(s && s.type === "tcss");
    }

    function isAdmin() {
        const s = getSession();
        if (!s || s.type !== "tcss" || !s.email) return false;
        const email = String(s.email).toLowerCase();
        return (MATHSLAND_AUTH_CONFIG.adminEmails || []).some(function (a) {
            return String(a).toLowerCase() === email;
        });
    }

    function requireAdmin(redirectPath) {
        if (isAdmin()) return getSession();
        const target = redirectPath || "./index.html?locked=admin";
        global.location.replace(target);
        return null;
    }

    function requireTeacherOrStudent(redirectPath) {
        if (canAccessNotes()) return true;
        const target = redirectPath || "../index.html?locked=notes";
        global.location.replace(target);
        return false;
    }

    function grantArenaTicket(rewardId) {
        const s = getSession();
        const email = (s && s.email ? s.email : "guest@visitor").toLowerCase();
        const key = "mathsland_arena_save_" + email;
        try {
            const raw = localStorage.getItem(key);
            const save = raw ? JSON.parse(raw) : {
                cards: { galois: { stars: 1, count: 1 }, descartes: { stars: 1, count: 1 }, nightingale: { stars: 1, count: 1 } },
                team: ["galois", "descartes", "nightingale"],
                tickets: 3, lastDailyDraw: "", wins: 0, losses: 0, pitySR: 0, pitySSR: 0, claimedRewards: {}
            };
            if (!save.claimedRewards) save.claimedRewards = {};
            if (rewardId && save.claimedRewards[rewardId]) {
                return { granted: false, tickets: save.tickets || 0 };
            }
            if (rewardId) save.claimedRewards[rewardId] = Date.now();
            save.tickets = (Number(save.tickets) || 0) + 1;
            save.updatedAt = Date.now();
            localStorage.setItem(key, JSON.stringify(save));
            return { granted: true, tickets: save.tickets };
        } catch (e) {
            return { granted: false, tickets: 0 };
        }
    }

    function detectPageLabel() {
        const p = (global.location && global.location.pathname || "").toLowerCase();
        if (p.includes("/mc/")) return "🎯 DSE MC 競技場";
        if (p.includes("/arena/")) return "⚔️ 數學家大亂鬥";
        if (p.includes("/dse-quest/")) return "🗡️ DSE 討伐戰";
        if (p.includes("/notes/")) return "📖 S6 五色魔法筆記館";
        if (p.includes("/m2/")) return "🌌 M2 歷屆公開試武器庫";
        if (p.includes("/admin")) return "🛠️ 教師後台";
        if (p.includes("robotgame")) return "🤖 Math SRW 陽電子炮";
        if (p.includes("trig")) return "🎵 Trig-Beat 三角節奏";
        if (p.includes("ffantasy")) return "🐉 First Fantasy RPG";
        if (p.includes("/login")) return "🎟️ 入園驗票處";
        return "🏰 樂園大廳";
    }

    // 自動追蹤每個登入者遊玩了什麼及停留時間（秒）
    (function initActivityTracker() {
        const p = (global.location && global.location.pathname || "").toLowerCase();
        if (p.includes("/login") || p.includes("/admin")) return;
        let activeStart = Date.now();
        let sentFinal = false;

        function flushActivity(isFinal) {
            const s = getSession();
            if (!s) return;
            const sec = Math.round((Date.now() - activeStart) / 1000);
            if (sec < 3) return;
            activeStart = Date.now();
            if (isFinal) sentFinal = true;

            const payload = JSON.stringify({
                action: "activity_log",
                type: s.type,
                name: localStorage.getItem(MATHSLAND_AUTH_CONFIG.playerKey) || s.name || "",
                email: s.email || "",
                page: detectPageLabel(),
                durationSec: Math.min(sec, 7200)
            });
            const ep = (MATHSLAND_AUTH_CONFIG.logEndpoint || "").trim();
            if (!ep) return;
            try {
                if (global.navigator && typeof global.navigator.sendBeacon === "function") {
                    const blob = new Blob([payload], { type: "text/plain;charset=utf-8" });
                    global.navigator.sendBeacon(ep, blob);
                } else if (typeof global.fetch === "function") {
                    global.fetch(ep, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain" }, body: payload }).catch(function () {});
                }
            } catch (e) {}
        }

        if (global.document) {
            global.document.addEventListener("visibilitychange", function () {
                if (global.document.visibilityState === "hidden") {
                    flushActivity(false);
                } else {
                    activeStart = Date.now();
                }
            });
        }
        global.addEventListener("pagehide", function () {
            if (!sentFinal) flushActivity(true);
        });
    })();

    function getRankInfo(winsOverride) {
        let w = typeof winsOverride === "number" ? winsOverride : 0;
        if (typeof winsOverride !== "number") {
            const s = getSession();
            const email = (s && s.email ? s.email : "guest@visitor").toLowerCase();
            try {
                const raw = localStorage.getItem("mathsland_arena_save_" + email);
                if (raw) w = Number(JSON.parse(raw).wins) || 0;
            } catch (e) {}
        }
        if (w >= 20) return { tier: "lv5ss", icon: "👑", title: "Lv 5** 狀元傳說", color: "#ff9ebb", nextWins: null, wins: w };
        if (w >= 10) return { tier: "lv5s",  icon: "🌟", title: "Lv 5* 數學菁英",  color: "#ffd166", nextWins: 20,   wins: w };
        if (w >= 3)  return { tier: "lv4",   icon: "📗", title: "Lv 4 摘星好手",   color: "#4ecca3", nextWins: 10,   wins: w };
        return { tier: "lv3", icon: "📘", title: "Lv 3 潛力新星", color: "#56ccf2", nextWins: 3, wins: w };
    }

    function getStudyKey() {
        const s = getSession();
        const email = (s && s.email ? s.email : "guest@visitor").toLowerCase();
        return "mathsland_study_profile_" + email;
    }

    function getStudyProfile() {
        try {
            const raw = localStorage.getItem(getStudyKey());
            if (raw) {
                const p = JSON.parse(raw);
                if (!p.topics) p.topics = {};
                if (!p.mistakes) p.mistakes = {};
                return p;
            }
        } catch (e) {}
        return { topics: {}, mistakes: {}, clearedCount: 0, updatedAt: Date.now() };
    }

    function recordAnswer(q, isCorrect) {
        if (!q || !q.id || !q.topic) return;
        const p = getStudyProfile();
        if (!p.topics[q.topic]) p.topics[q.topic] = { ok: 0, total: 0 };
        p.topics[q.topic].total++;
        if (isCorrect) {
            p.topics[q.topic].ok++;
        } else {
            const prev = p.mistakes[q.id];
            p.mistakes[q.id] = {
                id: q.id,
                topic: q.topic,
                count: (prev ? prev.count : 0) + 1,
                lastAt: Date.now()
            };
        }
        p.updatedAt = Date.now();
        try { localStorage.setItem(getStudyKey(), JSON.stringify(p)); } catch (e) {}
    }

    function clearMistake(qId) {
        const p = getStudyProfile();
        if (p.mistakes[qId]) {
            delete p.mistakes[qId];
            p.clearedCount = (Number(p.clearedCount) || 0) + 1;
            p.updatedAt = Date.now();
            try { localStorage.setItem(getStudyKey(), JSON.stringify(p)); } catch (e) {}
            return p.clearedCount;
        }
        return p.clearedCount || 0;
    }

    global.MATHSLAND_AUTH_CONFIG = MATHSLAND_AUTH_CONFIG;
    global.MathslandAuth = {
        config: MATHSLAND_AUTH_CONFIG,
        getSession: getSession,
        getRankInfo: getRankInfo,
        getStudyProfile: getStudyProfile,
        recordAnswer: recordAnswer,
        clearMistake: clearMistake,
        canAccessNotes: canAccessNotes,
        isAdmin: isAdmin,
        requireAdmin: requireAdmin,
        requireTeacherOrStudent: requireTeacherOrStudent,
        grantArenaTicket: grantArenaTicket,
        getIdToken: getIdToken,
        loginWithGoogleCredential: loginWithGoogleCredential,
        loginAsVisitor: loginAsVisitor,
        logout: logout,
        requireAuth: requireAuth
    };
})(window);
