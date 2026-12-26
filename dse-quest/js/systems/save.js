(function () {
    "use strict";
    window.DSEQuest = window.DSEQuest || {};

    const DQ = window.DSEQuest;

    function createSaveSystem(opts) {
        const o = opts || {};
        const onStatus = o.onStatus || (() => {});

        function getSessionInfo() {
            if (window.DSE_QUEST_LV1_DEMO) {
                return {
                    email: "demo_lv1_fresh",
                    name: (DQ.getHeroShortName ? DQ.getHeroShortName() : "柏霖") + "（LV1試玩）",
                    cls: "",
                    type: "demo",
                    isCloud: false
                };
            }
            if (window.DSE_QUEST_INVITE_TESTER) {
                const codeTag = String(window.DSE_QUEST_INVITE_CODE || "beta").replace(/[^a-z0-9]/gi, "").slice(-6).toLowerCase() || "beta";
                const testerRaw = String(window.DSE_QUEST_TESTER_NAME || "").trim();
                const testerSlug = testerRaw
                    ? testerRaw.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]/gi, "_").slice(0, 16)
                    : "tester";
                return {
                    email: `invite_${codeTag}_${testerSlug}`,
                    name: testerRaw || "封測勇者",
                    cls: "",
                    type: "invite",
                    isCloud: false
                };
            }
            try {
                const s = window.MathslandAuth && typeof window.MathslandAuth.getSession === "function"
                    ? window.MathslandAuth.getSession()
                    : null;
                if (s && s.email) {
                    return {
                        email: String(s.email).toLowerCase(),
                        name: String(s.name || "柏霖 Simon"),
                        cls: String(s.cls || s.className || ""),
                        type: String(s.type || "guest"),
                        isCloud: s.type === "tcss" && String(s.email).toLowerCase().endsWith("@tcss.edu.hk")
                    };
                }
            } catch (_) {}
            return { email: "guest", name: "柏霖 Simon", cls: "", type: "guest", isCloud: false };
        }

        function getEndpoint() {
            const cfg = window.MATHSLAND_AUTH_CONFIG || (window.MathslandAuth && window.MathslandAuth.config);
            return cfg && cfg.logEndpoint ? String(cfg.logEndpoint).trim() : "";
        }

        function getLocalKey(email) {
            return "dse_quest_save_v1_" + (email || "guest").replace(/[^a-z0-9@._-]/gi, "_");
        }

        function readLocal(email) {
            try {
                const raw = localStorage.getItem(getLocalKey(email));
                if (!raw) return null;
                const obj = JSON.parse(raw);
                return obj && typeof obj === "object" ? obj : null;
            } catch (_) {
                return null;
            }
        }

        function writeLocal(email, snap) {
            try {
                localStorage.setItem(getLocalKey(email), JSON.stringify(snap));
                return true;
            } catch (_) {
                return false;
            }
        }

        function computeScore(snap) {
            if (!snap) return 0;
            const badges = Array.isArray(snap.badges) ? snap.badges.length : 0;
            const ok = (snap.stats && Number(snap.stats.quizCorrect)) || 0;
            const link = (snap.stats && Number(snap.stats.linkTimeHits)) || 0;
            const kills = (snap.stats && Number(snap.stats.kills)) || 0;
            const chests = Array.isArray(snap.chestsOpened) ? snap.chestsOpened.length : 0;
            return badges * 500 + ok * 40 + link * 30 + kills * 15 + chests * 60 + (Number(snap.level) || 1) * 25;
        }

        function buildSnapshot(player, rpgState) {
            const pData = player.getSaveData();
            const snap = Object.assign({ version: 1, updatedAt: Date.now() }, pData, rpgState || {});
            snap.totalScore = computeScore(snap);
            return snap;
        }

        function pickBetterSave(localSave, cloudSave) {
            if (!localSave && !cloudSave) return null;
            if (!localSave) return cloudSave;
            if (!cloudSave) return localSave;
            const lb = Array.isArray(localSave.badges) ? localSave.badges.length : 0;
            const cb = Array.isArray(cloudSave.badges) ? cloudSave.badges.length : 0;
            if (cb > lb) return cloudSave;
            if (lb > cb) return localSave;
            return (Number(cloudSave.updatedAt) || 0) > (Number(localSave.updatedAt) || 0) ? cloudSave : localSave;
        }

        async function loadInitial() {
            if (window.DSE_QUEST_LV1_DEMO) {
                const demoSess = getSessionInfo();
                onStatus("fresh", "🧪 LV1 試玩槽（不影響舊存檔）");
                return { save: null, source: "demo_lv1", session: demoSess };
            }
            const sess = getSessionInfo();
            const localSave = readLocal(sess.email);
            const ep = getEndpoint();

            if (!sess.isCloud || !ep || typeof fetch !== "function") {
                onStatus(localSave ? "local" : "fresh", localSave ? "💾 本機存檔" : "💾 新冒險");
                return { save: localSave, source: localSave ? "local" : "fresh", session: sess };
            }

            onStatus("syncing", "⏳ 讀取雲端...");
            let cloudSave = null;
            try {
                const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
                const tid = ctrl ? setTimeout(() => ctrl.abort(), 5000) : null;
                const res = await fetch(ep + "?action=dse_quest_load&email=" + encodeURIComponent(sess.email), {
                    signal: ctrl ? ctrl.signal : undefined
                });
                if (tid) clearTimeout(tid);
                const data = await res.json();
                if (data && data.ok && data.save && typeof data.save === "object") {
                    cloudSave = data.save;
                }
            } catch (_) {}

            const chosen = pickBetterSave(localSave, cloudSave);
            if (chosen) writeLocal(sess.email, chosen);
            const src = chosen === cloudSave && cloudSave ? "cloud" : localSave ? "local" : "fresh";
            onStatus(src === "cloud" ? "synced" : "local", src === "cloud" ? "☁️ 已同步" : "💾 本機存檔");
            return { save: chosen, source: src, session: sess };
        }

        let debounceTimer = null;
        let lastCloudSnap = null;

        function fmtHHMM() {
            const d = new Date();
            return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
        }

        async function pushCloud(snap) {
            const sess = getSessionInfo();
            const ep = getEndpoint();
            if (!sess.isCloud || !ep || typeof fetch !== "function") {
                onStatus("local", `💾 本機已存 ${fmtHHMM()}`);
                return { ok: false, reason: "local_only" };
            }
            onStatus("syncing", "⏳ 同步中...");
            try {
                const payload = {
                    action: "dse_quest_save",
                    email: sess.email,
                    name: sess.name,
                    cls: sess.cls,
                    level: Number(snap.level) || 1,
                    gold: Number(snap.gold) || 0,
                    badgesCount: Array.isArray(snap.badges) ? snap.badges.length : 0,
                    totalScore: Number(snap.totalScore) || computeScore(snap),
                    quizCorrect: (snap.stats && Number(snap.stats.quizCorrect)) || 0,
                    quizTotal: (snap.stats && Number(snap.stats.quizTotal)) || 0,
                    saveJson: JSON.stringify(snap)
                };
                const res = await fetch(ep, {
                    method: "POST",
                    headers: { "Content-Type": "text/plain" },
                    body: JSON.stringify(payload)
                });
                const text = await res.text();
                let data = null;
                try { data = JSON.parse(text); } catch (_) {}
                if (data && data.ok) {
                    onStatus("synced", `☁️ 雲端已存 ${fmtHHMM()}`);
                    return { ok: true };
                }
                onStatus("error", "⚠️ 雲端失敗·點此重試");
                return { ok: false, reason: "server_rejected" };
            } catch (_) {
                onStatus("error", "⚠️ 雲端失敗·點此重試");
                return { ok: false, reason: "network_error" };
            }
        }

        function saveNow(snap, immediateCloud) {
            if (!snap) return Promise.resolve({ ok: false });
            const sess = getSessionInfo();
            snap.updatedAt = Date.now();
            snap.totalScore = computeScore(snap);
            writeLocal(sess.email, snap);
            lastCloudSnap = snap;

            if (immediateCloud) {
                if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
                return pushCloud(snap);
            }
            if (!sess.isCloud) {
                onStatus("local", `💾 本機已存 ${fmtHHMM()}`);
                return Promise.resolve({ ok: true, localOnly: true });
            }
            if (debounceTimer) clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                debounceTimer = null;
                if (lastCloudSnap) pushCloud(lastCloudSnap);
            }, 2500);
            onStatus("pending", "💾 本機暫存(待同步)");
            return Promise.resolve({ ok: true, queued: true });
        }

        function clearCurrentLocalSave() {
            try {
                const sess = getSessionInfo();
                localStorage.removeItem(getLocalKey(sess.email));
                return true;
            } catch (_) {
                return false;
            }
        }

        return {
            getSessionInfo,
            buildSnapshot,
            loadInitial,
            saveNow,
            computeScore,
            clearCurrentLocalSave
        };
    }

    DQ.createSaveSystem = createSaveSystem;
})();
