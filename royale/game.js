// ============================================================================
// 咸魚遊戲 · 30 人 3D 數學大逃走 — 主程式（房主統一結算版）
// ----------------------------------------------------------------------------
// 連線設計（Firebase Realtime Database）：
//   royale_rooms/{code}/meta     房間狀態：status / hostId / gameOrder / matchId /
//                                humanUids / roundIdx / roundSeed / roundStartAt / result
//   royale_rooms/{code}/players  每位真人只寫自己：x,y,z,alive,qualified,qt
// 重點：
//   1) 全房間使用「房主廣播的 roundSeed」→ 題目、答案、電腦 Bot 決策完全一致
//   2) 每回合「誰晉級」只由房主結算，寫入 meta.result，其他人照單採用
//   3) 每場只用 matchId 啟動一次，比賽完不會自動重開
//   4) 位置只在變動時才送（約每秒 6 次），用 child_* 事件接收，不再整個房間監聽
// ============================================================================

const $ = id => document.getElementById(id);
const session = MathslandAuth.getSession() || { email: "guest@mathsland.local", name: "訪客" };
// P0 #4 私隱預設：絕不自動顯示真實姓名，預設使用隨機訪客暱稱
const NICK_KEY = "mathsland_royale_nick_v1";
const SETTINGS_KEY = "mathsland_royale_settings_v1";
const BEST_KEY = "mathsland_royale_best_v1";
function genRandomNick() {
    const prefixes = ["鹹魚勇士", "訪客玩家", "數學小魚", "閃電魚蛋", "派對訪客"];
    const p = prefixes[Math.floor(Math.random() * prefixes.length)];
    return p + "#" + (100 + Math.floor(Math.random() * 900));
}
let PLAYER_NAME = "";
try {
    PLAYER_NAME = (localStorage.getItem(NICK_KEY) || "").trim().slice(0, 14);
} catch (e) {}
if (!PLAYER_NAME) {
    PLAYER_NAME = genRandomNick();
    try { localStorage.setItem(NICK_KEY, PLAYER_NAME); } catch (e) {}
}
function getPlayerName() {
    const inp = (typeof document !== "undefined") ? document.getElementById("player-nick-input") : null;
    const v = inp ? String(inp.value || "").trim().slice(0, 14) : "";
    if (v) {
        PLAYER_NAME = v;
        try { localStorage.setItem(NICK_KEY, PLAYER_NAME); } catch (e) {}
    }
    return PLAYER_NAME || "訪客";
}
function randomizeNick() {
    PLAYER_NAME = genRandomNick();
    try { localStorage.setItem(NICK_KEY, PLAYER_NAME); } catch (e) {}
    const inp = document.getElementById("player-nick-input");
    if (inp) inp.value = PLAYER_NAME;
    if (typeof rebuildLobbyPreview === "function" && !matchState.running) rebuildLobbyPreview();
}

// P0 #1 & 老師模式 #12：年級＋課題＋房間設定
let matchSettings = { grade: 0, topics: [], rounds: 3, timeScale: 1.0, aiLevel: "normal", antiFollow: false };
try {
    const savedS = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
    if (savedS && typeof savedS === "object") {
        matchSettings.grade = Math.max(0, Math.min(6, Number(savedS.grade) || 0));
        matchSettings.topics = Array.isArray(savedS.topics) ? savedS.topics : [];
        matchSettings.rounds = Math.max(1, Math.min(3, Number(savedS.rounds) || 3));
        matchSettings.timeScale = [0.75, 1, 1.3].includes(Number(savedS.timeScale)) ? Number(savedS.timeScale) : 1.0;
        matchSettings.aiLevel = ["easy", "normal", "hard"].includes(savedS.aiLevel) ? savedS.aiLevel : "normal";
        matchSettings.antiFollow = Boolean(savedS.antiFollow);
    }
} catch (e) {}
function saveMatchSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(matchSettings)); } catch (e) {}
}
function applyActiveSettingsToEngine(s) {
    const st = s || matchSettings;
    if (window.ROYALE_Q && ROYALE_Q.setFilter) {
        ROYALE_Q.setFilter({ grade: st.grade || 0, topics: st.topics || [] });
    }
}
applyActiveSettingsToEngine(matchSettings);
function formatSettingsSummary(s) {
    const st = s || matchSettings;
    const gTxt = st.grade > 0 ? `S.${st.grade}（只出 S.${st.grade} 或以下）` : "全校 S.1–S.6";
    const tList = (st.topics || []).length
        ? st.topics.map(id => {
            const m = (ROYALE_Q.TOPICS || []).find(x => x.id === id);
            return m ? m.zh : id;
        }).join("、")
        : "全部課題";
    return `年級：${gTxt} ・ 課題：${tList}`;
}
function renderFilterUI() {
    const gWrap = $("grade-pills"), tWrap = $("topic-pills"), sumEl = $("filter-summary");
    if (!gWrap || !tWrap || !window.ROYALE_Q) return;
    gWrap.innerHTML = ROYALE_Q.GRADES.map(gr =>
        `<button type="button" class="f-pill ${matchSettings.grade === gr.g ? "active" : ""}" onclick="setFilterGrade(${gr.g})">${gr.label}</button>`
    ).join("");
    const allTopicsActive = !matchSettings.topics.length;
    tWrap.innerHTML = `<button type="button" class="f-pill ${allTopicsActive ? "active" : ""}" onclick="toggleFilterTopic('all')">全部課題</button>` +
        ROYALE_Q.TOPICS.map(tp =>
            `<button type="button" class="f-pill ${matchSettings.topics.includes(tp.id) ? "active" : ""}" onclick="toggleFilterTopic('${tp.id}')">${tp.zh}</button>`
        ).join("");
    if (sumEl) sumEl.textContent = "目前：" + formatSettingsSummary(matchSettings);
}
function setFilterGrade(g) {
    matchSettings.grade = Math.max(0, Math.min(6, Number(g) || 0));
    saveMatchSettings();
    applyActiveSettingsToEngine(matchSettings);
    renderFilterUI();
    if (isOnlineRoom && isHost) hostUpdateRoomSettings();
}
function toggleFilterTopic(topicId) {
    if (topicId === "all") {
        matchSettings.topics = [];
    } else {
        const cur = new Set(matchSettings.topics);
        if (cur.has(topicId)) cur.delete(topicId); else cur.add(topicId);
        matchSettings.topics = Array.from(cur);
    }
    saveMatchSettings();
    applyActiveSettingsToEngine(matchSettings);
    renderFilterUI();
    if (isOnlineRoom && isHost) hostUpdateRoomSettings();
}
function activeTimeScale() {
    const s = (isOnlineRoom && roomMeta && roomMeta.settings) ? roomMeta.settings : matchSettings;
    return [0.75, 1, 1.3].includes(Number(s.timeScale)) ? Number(s.timeScale) : 1.0;
}
function activeAiSkillOffset() {
    const s = (isOnlineRoom && roomMeta && roomMeta.settings) ? roomMeta.settings : matchSettings;
    if (s.aiLevel === "easy") return -0.14;
    if (s.aiLevel === "hard") return 0.14;
    return 0;
}
function isAntiFollowOn() {
    const s = (isOnlineRoom && roomMeta && roomMeta.settings) ? roomMeta.settings : matchSettings;
    return Boolean(s && s.antiFollow);
}
function applyAntiFollow(q, saltKey) {
    if (!q || !Array.isArray(q.opts) || !isAntiFollowOn()) return q;
    const correctText = q.opts[q.ans];
    const rng = ROYALE_Q.makeRng(hashStr(myUid + ":af:" + saltKey));
    const arr = q.opts.slice();
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
    }
    return { ...q, opts: arr, ans: arr.indexOf(correctText) };
}
function drawFittedText(ctx, text, x, y, maxW, maxPx, minPx) {
    const str = String(text || "");
    let px = maxPx || 44;
    const floorPx = minPx || 18;
    while (px > floorPx) {
        ctx.font = `900 ${px}px Microsoft JhengHei, Segoe UI, sans-serif`;
        if (ctx.measureText(str).width <= maxW) break;
        px -= 2;
    }
    ctx.font = `900 ${px}px Microsoft JhengHei, Segoe UI, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(str, x, y, maxW);
}
const LANG_KEY = "mathsland_royale_lang_v1";
const SFX_KEY  = "mathsland_royale_sfx_v1";
let currentLang = localStorage.getItem(LANG_KEY) || "zh";
let sfxEnabled = localStorage.getItem(SFX_KEY) !== "off";
let myUid = "p_" + String(session.email || "guest").replace(/[^a-zA-Z0-9]/g, "").slice(0, 16) + "_" + Math.floor(Math.random() * 900000 + 100000);

// ==================== 0. 工具與音效 ====================
function escapeHtml(s) {
    return String(s || "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function hashStr(s) {
    let h = 2166136261;
    s = String(s);
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
}
function randomSeed() { return Math.floor(Math.random() * 2147483000) + 1; }
function r1(n) { return Math.round(n * 10) / 10; }
// 在指定種子下產生題目，之後還原為一般亂數
function seededQ(seed, fn) {
    ROYALE_Q.setSeed(seed);
    try { return fn(); } finally { ROYALE_Q.setSeed(null); }
}

const RoyaleSFX = (function () {
    let ctx = null;
    function ac() {
        if (!sfxEnabled) return null;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        if (!ctx) ctx = new AC();
        if (ctx.state === "suspended") ctx.resume().catch(() => {});
        return ctx;
    }
    function tone(freq, dur, type, vol, delay, endFreq) {
        const c = ac(); if (!c) return;
        const t0 = c.currentTime + (delay || 0);
        const o = c.createOscillator(), g = c.createGain();
        o.type = type || "triangle";
        o.frequency.setValueAtTime(freq, t0);
        if (endFreq) o.frequency.exponentialRampToValueAtTime(Math.max(25, endFreq), t0 + dur);
        g.gain.setValueAtTime(vol || 0.14, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        o.connect(g); g.connect(c.destination);
        o.start(t0); o.stop(t0 + dur + 0.02);
    }
    return {
        unlock: ac,
        jump: () => tone(240, 0.14, "sine", 0.14, 0, 520),
        tick: () => tone(680, 0.06, "square", 0.06),
        shatter: () => { tone(190, 0.28, "sawtooth", 0.18, 0, 55); tone(920, 0.18, "triangle", 0.1, 0.03, 210); },
        zap: () => tone(420, 0.32, "sawtooth", 0.18, 0, 80),
        smash: () => { tone(520, 0.16, "triangle", 0.15, 0, 880); tone(160, 0.18, "sawtooth", 0.1, 0.02, 70); },
        qualify: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.22, "triangle", 0.15, i * 0.09)),
        elim: () => [330, 294, 247, 196].forEach((f, i) => tone(f, 0.24, "sawtooth", 0.12, i * 0.1)),
        crown: () => [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, 0.26, "triangle", 0.17, i * 0.095)),
        bump: () => { tone(140, 0.14, "sawtooth", 0.2, 0, 52); tone(380, 0.09, "triangle", 0.14, 0.02, 160); }
    };
})();

function toggleLang() {
    currentLang = currentLang === "zh" ? "en" : "zh";
    localStorage.setItem(LANG_KEY, currentLang);
    $("btn-lang").textContent = currentLang === "zh" ? "🌐 繁體中文" : "🌐 English";
}
function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    localStorage.setItem(SFX_KEY, sfxEnabled ? "on" : "off");
    $("btn-sfx").textContent = sfxEnabled ? "🔊 音效：開" : "🔇 音效：關";
    $("hud-sfx").textContent = sfxEnabled ? "🔊" : "🔇";
}
let _learnToastTimer = null;
function showLearnFeedback(correct, correctAns, exp, ms) {
    const el = $("hud-learn-toast");
    if (!el) return;
    el.className = correct ? "show" : "show wrong";
    const head = correct
        ? `✅ 答對！`
        : `❌ 正確答案：<span style="color:#fde68a;">${escapeHtml(String(correctAns || ""))}</span>`;
    el.innerHTML = exp ? `${head}｜${escapeHtml(exp)}` : head;
    clearTimeout(_learnToastTimer);
    _learnToastTimer = setTimeout(() => el.classList.remove("show"), ms || 2800);
}
function recordQuizAttempt(entry) {
    if (!matchState.myQuizLog) matchState.myQuizLog = [];
    const rec = {
        q: String(entry.q || ""),
        myAns: String(entry.myAns ?? "（未作答）"),
        correctAns: String(entry.correctAns ?? ""),
        exp: String(entry.exp || ""),
        correct: Boolean(entry.correct),
        gameName: String(entry.gameName || (GAME_META[matchState.currentGame] ? GAME_META[matchState.currentGame].name : ""))
    };
    matchState.myQuizLog.push(rec);
    if (isOnlineRoom && playersRef) {
        const total = matchState.myQuizLog.length;
        const ok = matchState.myQuizLog.filter(x => x.correct).length;
        playersRef.child(myUid + "/stats").set({
            name: getPlayerName(), total, ok,
            mistakes: matchState.myQuizLog.filter(x => !x.correct).slice(-12).map(m => ({ q: m.q, correctAns: m.correctAns }))
        }).catch(() => {});
    }
}
function recordElimination(a, reason) {
    if (!a) return;
    if (a.elimRound) return;
    const stillAlive = matchState.actors.filter(x => x.alive && x !== a).length;
    a.elimRound = matchState.roundIdx + 1;
    a.elimRank = stillAlive + 1;
    a.elimReason = reason || "未能完成本回合挑戰";
    a.elimClock = matchState.roundClock;
}
function updateBestRecord(rank, total, accPct) {
    let best = { bestRank: 999, bestAcc: 0, plays: 0, wins: 0 };
    try {
        const raw = JSON.parse(localStorage.getItem(BEST_KEY) || "null");
        if (raw && typeof raw === "object") best = { ...best, ...raw };
    } catch (e) {}
    best.plays = (best.plays || 0) + 1;
    if (rank === 1) best.wins = (best.wins || 0) + 1;
    if (rank > 0 && rank < (best.bestRank || 999)) best.bestRank = rank;
    if (accPct > (best.bestAcc || 0)) best.bestAcc = accPct;
    try { localStorage.setItem(BEST_KEY, JSON.stringify(best)); } catch (e) {}
    return best;
}
function showBanner(text, ms) {
    const el = $("banner-flash");
    el.innerHTML = text;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), ms || 1300);
}

// ==================== 1. 雙通道極速連線層（Cloudflare DO WebSocket 優先 ／ Firebase 備援） ====================
let transportMode = "solo";           // "cf" | "firebase" | "solo"
let cfWs = null, cfWsBaseUrl = "", cfPingMs = 0, cfPingTimer = null;
let cfReconnectAttempts = 0, cfReconnectTimer = null, cfLastColor = 0xffd166, cfManualLeave = false;
let fbDb = null;
let serverOffset = 0;                 // 伺服器時間 - 本機時間
let authReady = Promise.resolve();
let authMode = "none";                // anon | open | none
let roomCode = null, roomRef = null, metaRef = null, playersRef = null, hitsRef = null;
let isHost = false, isOnlineRoom = false;
let roomMeta = null;
let remotePlayersMeta = {};
let lastStartedMatchId = null;
let hostAdvanceTimer = null;
let roundHeartbeatTimer = null;
let lastSyncMs = 0, lastSyncSig = "", forceSync = false;

function serverNow() { return Date.now() + serverOffset; }

function updateConnPillText(extra) {
    const pill = $("conn-pill");
    if (!pill) return;
    if (transportMode === "cf") {
        pill.className = "status-pill online";
        const pingStr = cfPingMs > 0 ? ` · ${cfPingMs}ms` : "";
        pill.textContent = `⚡ Cloudflare 香港邊緣極速連線已就緒${pingStr}${extra || ""}`;
    } else if (transportMode === "firebase") {
        pill.className = "status-pill online";
        pill.textContent = extra || "🟢 Firebase 30 人即時連線已就緒（已提速至 9Hz + 即時播報）";
    } else {
        pill.className = "status-pill";
        pill.textContent = extra || "🟡 單機 30 人 AI 試玩模式（填入 royale/firebase-config.js 即啟用多人連線）";
    }
}

function initFirebaseIfReady() {
    cfWsBaseUrl = (window.getRoyaleWsUrl && window.getRoyaleWsUrl()) || "";
    if (cfWsBaseUrl) {
        transportMode = "cf";
        updateConnPillText();
        const httpBase = cfWsBaseUrl.replace(/^wss:/i, "https:").replace(/^ws:/i, "http:");
        fetch(httpBase + "/health").then(r => r.json()).then(info => {
            if (info && info.ok) {
                if (typeof info.serverTime === "number") serverOffset = info.serverTime - Date.now();
                updateConnPillText(`（節點 ${info.colo || "HKG"}）`);
            }
        }).catch(() => {});
        // 背景同步初始化 Firebase 作為備援
    }
    if (window.isFirebaseConfigured && window.isFirebaseConfigured() && window.firebase) {
        try {
            if (!firebase.apps.length) firebase.initializeApp(window.MATHSLAND_FIREBASE_CONFIG);
            fbDb = firebase.database();
            fbDb.ref(".info/serverTimeOffset").on("value", s => { if (transportMode !== "cf") serverOffset = Number(s.val()) || 0; });
            if (transportMode !== "cf") {
                transportMode = "firebase";
                updateConnPillText("🟢 Firebase 30 人即時連線已就緒（9Hz + 即時播報）");
            }
            if (firebase.auth) {
                authReady = firebase.auth().signInAnonymously()
                    .then(cred => {
                        myUid = cred.user.uid;
                        authMode = "anon";
                        if (transportMode === "firebase") updateConnPillText("🟢 Firebase 30 人即時連線已就緒（匿名安全登入 · 9Hz）");
                    })
                    .catch(() => {
                        authMode = "open";
                        if (transportMode === "firebase") updateConnPillText("🟢 Firebase 已連線（測試規則 · 9Hz 即時播報）");
                    });
            }
            return true;
        } catch (e) {
            fbDb = null;
            if (transportMode !== "cf") {
                transportMode = "solo";
                updateConnPillText("⚠️ Firebase 設定錯誤，已自動切換單機 30 人 AI 模式");
                return false;
            }
        }
    }
    if (transportMode === "cf") return true;
    transportMode = "solo";
    updateConnPillText();
    return false;
}

function getInviteUrl(code) {
    return window.location.href.split("?")[0].split("#")[0] + "?room=" + encodeURIComponent(code);
}
function copyInviteLink() {
    if (!roomCode) return;
    const url = getInviteUrl(roomCode);
    const btn = $("btn-copy-invite");
    const done = () => {
        if (btn) {
            btn.textContent = "✅ 已複製測試連結！";
            clearTimeout(btn._t);
            btn._t = setTimeout(() => { btn.textContent = "📋 複製學生測試連結"; }, 2000);
        }
        $("lobby-hint").textContent = "✅ 已複製學生測試連結（房號 " + roomCode + "），發給學生即可自動進房！";
    };
    const fallbackCopy = () => {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done();
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(url).then(done).catch(fallbackCopy);
    } else {
        fallbackCopy();
    }
}
function applyInviteModeUI() {
    if (window.ROYALE_INVITE_ONLY) {
        const modeRow = $("mode-pick-row");
        const soloHostRow = $("solo-and-host-row");
        const banner = $("invite-only-banner");
        if (modeRow) modeRow.style.display = "none";
        if (soloHostRow) soloHostRow.style.display = "none";
        if (banner) banner.style.display = "block";
    }
}
function resetLobbyUI() {
    $("lobby-actions").style.display = "block";
    $("room-wait-panel").style.display = "none";
    const inviteBox = $("host-invite-box");
    if (inviteBox) inviteBox.style.display = "none";
    $("lobby-hint").textContent = "";
    $("btn-host-start").disabled = false;
    applyInviteModeUI();
}
function openRoomWaitUI() {
    $("lobby-actions").style.display = "none";
    $("room-wait-panel").style.display = "block";
    $("room-code-display").textContent = roomCode;
    $("btn-host-start").style.display = isHost ? "inline-flex" : "none";
    if (isHost) $("btn-host-start").disabled = false;
    const inviteBox = $("host-invite-box");
    if (inviteBox) {
        inviteBox.style.display = isHost ? "block" : "none";
        if (isHost) {
            const preview = $("invite-link-preview");
            if (preview) preview.textContent = getInviteUrl(roomCode);
        }
    }
    $("lobby-hint").textContent = isHost ? "等同學加入後，按「立即開始」將自動以 AI Bot 補滿 30 人！" : "⏳ 等待房主按下開始...";
    refreshLobbyList();
}
function refreshLobbyList() {
    const ids = Object.keys(remotePlayersMeta);
    const cnt = $("room-human-count");
    if (!cnt) return;
    cnt.textContent = `真人玩家：${ids.length} / 30 人 ｜ 開戰時將自動以 AI Bot 補滿至 30 人`;
    $("room-player-list").innerHTML = ids.map(id => {
        const kickBtn = (isHost && id !== myUid)
            ? `<button type="button" class="kick-btn" title="踢出房間" onclick="kickRoomPlayer('${escapeHtml(id)}')">✕</button>`
            : "";
        return `<span class="p-tag ${id === myUid ? "me" : ""}">${id === myUid ? "⭐ " : ""}${escapeHtml(remotePlayersMeta[id].name || "訪客")}${kickBtn}</span>`;
    }).join("");
    renderRoomSettingsUI();
}
function renderRoomSettingsUI() {
    const hostBox = $("host-room-settings");
    const guestBox = $("guest-room-settings");
    if (!hostBox || !guestBox) return;
    if (!isOnlineRoom || !roomCode) {
        hostBox.style.display = "none";
        guestBox.style.display = "none";
        return;
    }
    if (isHost) {
        hostBox.style.display = "block";
        guestBox.style.display = "none";
        if ($("hr-rounds")) $("hr-rounds").value = String(matchSettings.rounds || 3);
        if ($("hr-timescale")) $("hr-timescale").value = String(matchSettings.timeScale || 1);
        if ($("hr-ai")) $("hr-ai").value = matchSettings.aiLevel || "normal";
        if ($("hr-antifollow")) $("hr-antifollow").checked = Boolean(matchSettings.antiFollow);
    } else {
        hostBox.style.display = "none";
        guestBox.style.display = "block";
        const rs = (roomMeta && roomMeta.settings) || matchSettings;
        guestBox.innerHTML = `🔒 <strong>房主已鎖定房間設定</strong>：${escapeHtml(formatSettingsSummary(rs))} ・ ${rs.rounds || 3} 回合 ・ 時間 ${rs.timeScale || 1}× ・ AI ${escapeHtml(rs.aiLevel || "normal")}${rs.antiFollow ? " ・ 🔀 防跟風" : ""}`;
    }
}
function hostUpdateRoomSettings() {
    if (!isHost) return;
    if ($("hr-rounds")) matchSettings.rounds = Math.max(1, Math.min(3, Number($("hr-rounds").value) || 3));
    if ($("hr-timescale")) matchSettings.timeScale = Number($("hr-timescale").value) || 1;
    if ($("hr-ai")) matchSettings.aiLevel = $("hr-ai").value || "normal";
    if ($("hr-antifollow")) matchSettings.antiFollow = Boolean($("hr-antifollow").checked);
    saveMatchSettings();
    applyActiveSettingsToEngine(matchSettings);
    const pack = { ...matchSettings, topics: (matchSettings.topics || []).slice() };
    if (metaRef) metaRef.update({ settings: pack }).catch(() => {});
    if (cfWs && cfWs.readyState === WebSocket.OPEN) sendCfMsg({ type: "room_settings", settings: pack });
    renderRoomSettingsUI();
}
function kickRoomPlayer(uid) {
    if (!isHost || !uid || uid === myUid) return;
    if (metaRef) {
        const cur = (roomMeta && Array.isArray(roomMeta.kickedUids)) ? roomMeta.kickedUids.slice() : [];
        if (!cur.includes(uid)) cur.push(uid);
        metaRef.update({ kickedUids: cur }).catch(() => {});
    }
    if (playersRef) playersRef.child(uid).remove().catch(() => {});
    if (cfWs && cfWs.readyState === WebSocket.OPEN) sendCfMsg({ type: "kick_player", uid });
    delete remotePlayersMeta[uid];
    refreshLobbyList();
}

function setSpectateBarVisible(show) {
    const el = $("spectate-bar");
    if (el) el.classList.toggle("show", Boolean(show));
    if (typeof document !== "undefined" && document.body) {
        document.body.classList.toggle("is-spectating", Boolean(show));
    }
}
function stopRoundHeartbeat() {
    if (roundHeartbeatTimer) { clearInterval(roundHeartbeatTimer); roundHeartbeatTimer = null; }
}
function startRoundHeartbeat() {
    stopRoundHeartbeat();
    roundHeartbeatTimer = setInterval(() => {
        if (!matchState.running || matchState.phase !== "playing") return;
        if (Date.now() < matchState.startAtLocal) return;
        if (matchState.currentGame === "red_light" || matchState.currentGame === "obstacle_race" || matchState.currentGame === "boulder_slope" || matchState.currentGame === "card_24") {
            const qualCount = matchState.actors.filter(a => a.qualified).length;
            if (qualCount >= matchState.targetQualify || matchState.roundClock > 95) {
                onRoundEndCondition();
            }
        } else if (matchState.currentGame === "tile_fall") {
            const aliveCount = matchState.actors.filter(a => a.alive).length;
            if (aliveCount <= 1 || (matchState.tileSubRound >= 3 && aliveCount <= matchState.targetQualify)) {
                onRoundEndCondition();
            }
        } else if (matchState.currentGame === "jump_seven") {
            const aliveCount = matchState.actors.filter(a => a.alive).length;
            if (aliveCount <= 1 || (matchState.jsWave >= 3 && aliveCount <= matchState.targetQualify)) {
                onRoundEndCondition();
            }
        } else if (matchState.currentGame === "hide_seek" || matchState.currentGame === "laser_grid" ||
                   matchState.currentGame === "mingle_spin" || matchState.currentGame === "hex_collapse" ||
                   matchState.currentGame === "bomb_pass" || matchState.currentGame === "wall_dash") {
            const aliveCount = matchState.actors.filter(a => a.alive).length;
            if (aliveCount <= matchState.targetQualify) {
                onRoundEndCondition();
            }
        }
    }, 400);
}

function sendCfMsg(obj) {
    if (cfWs && cfWs.readyState === WebSocket.OPEN) {
        try { cfWs.send(JSON.stringify(obj)); return true; } catch (e) {}
    }
    return false;
}

function handleCfMessage(raw) {
    let msg;
    try { msg = JSON.parse(raw); } catch (e) { return; }
    const type = msg.type;
    if (type === "pong") {
        const rtt = Date.now() - (Number(msg.c) || Date.now());
        cfPingMs = Math.max(1, Math.round(rtt / 2));
        if (typeof msg.s === "number") serverOffset = msg.s - Date.now() + cfPingMs;
        updateConnPillText();
        return;
    }
    if (type === "error") {
        const errMap = {
            room_not_found: "❌ 找不到該房間，請確認房號！",
            room_already_playing: "⚠️ 該房間已開戰，請等下一場！",
            room_full: "⚠️ 房間已滿 30 人！"
        };
        $("lobby-hint").textContent = errMap[msg.error] || ("⚠️ 連線錯誤：" + msg.error);
        return;
    }
    if (type === "welcome") {
        if (typeof msg.serverTime === "number") serverOffset = msg.serverTime - Date.now();
        remotePlayersMeta = msg.players || {};
        roomMeta = msg.meta || null;
        isHost = Boolean(roomMeta && roomMeta.hostId === myUid);
        isOnlineRoom = true;
        if (matchState.running && roomMeta && roomMeta.matchId === lastStartedMatchId) {
            forceSync = true;
            handleMeta(roomMeta);
            showBanner("✅ 已自動重連回賽場！", 1400);
            return;
        }
        if (!roomMeta || roomMeta.status === "lobby") {
            openRoomWaitUI();
        } else if (roomMeta.status === "playing") {
            handleMeta(roomMeta);
        }
        return;
    }
    if (type === "roster") {
        remotePlayersMeta = msg.players || {};
        refreshLobbyList();
        return;
    }
    if (type === "player_left") {
        delete remotePlayersMeta[msg.uid];
        refreshLobbyList();
        onRemoteLeft(msg.uid);
        return;
    }
    if (type === "meta") {
        if (typeof msg.serverTime === "number") serverOffset = msg.serverTime - Date.now();
        if (msg.meta) {
            isHost = msg.meta.hostId === myUid;
            handleMeta(msg.meta);
        }
        return;
    }
    if (type === "snap") {
        if (typeof msg.ri === "number" && matchState.running && msg.ri !== matchState.roundIdx) return;
        const packed = msg.p || {};
        const snapT = Number(msg.t) || Date.now();
        for (const uid of Object.keys(packed)) {
            if (uid === myUid) continue;
            const arr = packed[uid];
            if (!Array.isArray(arr)) continue;
            const cur = remotePlayersMeta[uid] || { uid };
            cur.x = arr[0]; cur.y = arr[1]; cur.z = arr[2];
            cur.vx = arr[3]; cur.vz = arr[4];
            cur.alive = Boolean(arr[5]);
            cur.qualified = Boolean(arr[6]);
            cur.qt = arr[7]; cur.tp = arr[8]; cur.ba = arr[9];
            cur.jw = arr[10]; cur.sc = arr[11]; cur.tr = arr[12];
            cur.ri = msg.ri;
            cur._rxAt = Date.now();
            cur.updatedAt = snapT;
            remotePlayersMeta[uid] = cur;
        }
        return;
    }
    if (type === "event") {
        if (msg.roundIdx !== matchState.roundIdx || !matchState.running) return;
        const a = matchState.actors.find(x => x.uid === msg.uid);
        if (msg.event === "qualified") {
            if (a && !a.qualified) {
                a.qualified = true; a.qt = msg.qt || matchState.roundClock;
                if (remotePlayersMeta[msg.uid]) remotePlayersMeta[msg.uid].qualified = true;
                spawnConfettiBurst(a.x, a.y + 1.8, a.z, msg.isFinal ? 36 : 18);
                updateAliveHud();
                if (!a.isMe) {
                    RoyaleSFX.qualify();
                    showBanner(msg.isFinal ? `👑 ${escapeHtml(msg.name)} 衝線奪冠！！` : `🏁 ${escapeHtml(msg.name)} 衝線晉級！`, 1500);
                }
            }
            if (matchState.currentGame === "red_light" || matchState.currentGame === "obstacle_race" || matchState.currentGame === "boulder_slope" || matchState.currentGame === "card_24") {
                const qualCount = matchState.actors.filter(x => x.qualified).length;
                if (qualCount >= matchState.targetQualify) onRoundEndCondition();
            }
        } else if (msg.event === "eliminated") {
            if (a && a.alive && !a.isMe) {
                a.alive = false; a.elimClock = matchState.roundClock; a.mesh.visible = false;
                if (remotePlayersMeta[msg.uid]) remotePlayersMeta[msg.uid].alive = false;
                updateAliveHud();
            }
        }
        return;
    }
    if (type === "bumped") {
        if (typeof msg.ri === "number" && msg.ri !== matchState.roundIdx) return;
        applyIncomingBump(msg.fromName || "同學", Number(msg.ix) || 0, Number(msg.iz) || 0, Boolean(msg.freeze));
        return;
    }
    if (type === "bump_fx") {
        if (typeof msg.ri === "number" && msg.ri !== matchState.roundIdx) return;
        const isFreezeFx = Boolean(msg.freeze);
        if (isFreezeFx && msg.targetUid && matchState.currentGame === "hide_seek") {
            const target = matchState.actors.find(x => x.uid === msg.targetUid);
            if (target && !target.isMe) applyFreezeToActor(target, 3.0);
        }
        if (isFreezeFx && msg.targetUid && matchState.currentGame === "bomb_pass") {
            const fromA = matchState.actors.find(x => x.uid === msg.fromUid);
            const targetA = matchState.actors.find(x => x.uid === msg.targetUid);
            if (targetA) {
                if (fromA && !fromA.isMe && fromA.uid !== targetA.uid) {
                    fromA.bpHasBomb = false;
                    fromA.bpImmunity = 1.6;
                    if (fromA.bombMesh) fromA.bombMesh.visible = false;
                }
                if (!targetA.isMe) {
                    targetA.bpHasBomb = true;
                    ensureBombMesh(targetA);
                    if (targetA.bombMesh) targetA.bombMesh.visible = true;
                }
                if (fromA && fromA.uid !== targetA.uid) spawnBombArc(fromA.x, fromA.y + 2.1, fromA.z, targetA.x, targetA.y + 2.1, targetA.z);
            }
        }
        if (msg.fromUid !== myUid && msg.targetUid !== myUid) {
            spawnBumpRing(Number(msg.x) || 0, (Number(msg.y) || 0) + 0.6, Number(msg.z) || 0, isFreezeFx ? (matchState.currentGame === "bomb_pass" ? 0xff4d6d : 0x38bdf8) : 0xffd166);
        }
    }
}

function connectCfRoom(code, createIfMissing, color, gameOrder) {
    return new Promise((resolve, reject) => {
        cfLastColor = color;
        cfManualLeave = false;
        const wsUrl = `${cfWsBaseUrl}/room/${encodeURIComponent(code)}?uid=${encodeURIComponent(myUid)}&name=${encodeURIComponent(PLAYER_NAME)}&color=${color}&create=${createIfMissing ? 1 : 0}${gameOrder ? "&gameOrder=" + encodeURIComponent(gameOrder.join(",")) : ""}`;
        let settled = false;
        const ws = new WebSocket(wsUrl);
        cfWs = ws;
        ws.onopen = () => {
            cfReconnectAttempts = 0;
            clearTimeout(cfReconnectTimer); cfReconnectTimer = null;
            clearInterval(cfPingTimer);
            sendCfMsg({ type: "ping", c: Date.now() });
            cfPingTimer = setInterval(() => sendCfMsg({ type: "ping", c: Date.now() }), 3000);
            settled = true;
            resolve(ws);
        };
        ws.onmessage = ev => handleCfMessage(ev.data);
        ws.onerror = () => {
            if (!settled) { settled = true; reject(new Error("ws_error")); }
        };
        ws.onclose = ev => {
            clearInterval(cfPingTimer); cfPingTimer = null;
            if (cfWs === ws) cfWs = null;
            if (!settled) { settled = true; reject(new Error(ev.reason || "ws_closed")); return; }
            if (!cfManualLeave && isOnlineRoom && roomCode === code && ev.code !== 1000 && ev.code !== 1008) {
                const backoffs = [600, 1400, 2600];
                if (cfReconnectAttempts < backoffs.length) {
                    const delay = backoffs[cfReconnectAttempts++];
                    showBanner("🔄 網路微斷，自動重連中...", 1800);
                    if (!matchState.running) $("lobby-hint").textContent = "🔄 網路微斷，正在自動重連...";
                    clearTimeout(cfReconnectTimer);
                    cfReconnectTimer = setTimeout(() => {
                        cfReconnectTimer = null;
                        if (cfManualLeave || !isOnlineRoom || roomCode !== code) return;
                        connectCfRoom(code, false, cfLastColor, null).catch(() => {
                            if (cfReconnectAttempts >= backoffs.length && !cfManualLeave && isOnlineRoom && roomCode === code) {
                                onRoomClosed("⚠️ 連線已中斷，請重新加入房間。");
                            }
                        });
                    }, delay);
                } else {
                    onRoomClosed("⚠️ 連線已中斷，請重新加入房間。");
                }
            }
        };
    });
}

function detachRoom() {
    cfManualLeave = true;
    clearTimeout(cfReconnectTimer); cfReconnectTimer = null;
    cfReconnectAttempts = 0;
    clearTimeout(hostAdvanceTimer);
    stopRoundHeartbeat();
    clearInterval(cfPingTimer); cfPingTimer = null;
    if (cfWs) {
        const w = cfWs; cfWs = null;
        try { w.close(1000, "leave"); } catch (e) {}
    }
    const wasHost = isHost, r = roomRef, p = playersRef, mr = metaRef, hr = hitsRef;
    if (mr) mr.off();
    if (p) p.off();
    if (hr) hr.off();
    if (r) {
        try { r.onDisconnect().cancel(); } catch (e) {}
        if (p) { try { p.child(myUid).onDisconnect().cancel(); } catch (e) {} }
        if (wasHost) r.remove().catch(() => {});
        else if (p) p.child(myUid).remove().catch(() => {});
    }
    roomRef = metaRef = playersRef = hitsRef = null;
    roomCode = null; isHost = false; isOnlineRoom = false;
    remotePlayersMeta = {}; roomMeta = null; lastStartedMatchId = null;
}

async function writeMyPlayer(color) {
    const ref = playersRef.child(myUid);
    await ref.set({
        name: PLAYER_NAME, color, x: 0, y: 0, z: 0, vx: 0, vz: 0,
        alive: true, qualified: false, qt: 0, ri: 0,
        updatedAt: firebase.database.ServerValue.TIMESTAMP
    });
    ref.onDisconnect().remove();
}

async function createPrivateRoom() {
    if (window.ROYALE_INVITE_ONLY) {
        $("lobby-hint").textContent = "🔒 目前為老師邀請封測模式，僅可加入老師開啟的房間！";
        return;
    }
    RoyaleSFX.unlock();
    const hint = $("lobby-hint");
    if (transportMode === "cf" && cfWsBaseUrl) {
        detachRoom();
        hint.textContent = "⚡ 正在建立 Cloudflare 香港低延遲房間...";
        const httpBase = cfWsBaseUrl.replace(/^wss:/i, "https:").replace(/^ws:/i, "http:");
        let code = String(Math.floor(1000 + Math.random() * 9000));
        for (let i = 0; i < 6; i++) {
            const c = String(Math.floor(1000 + Math.random() * 9000));
            try {
                const resp = await fetch(`${httpBase}/room/${c}/info`);
                const info = await resp.json();
                if (info && info.ok && info.exists === false) { code = c; break; }
            } catch (e) {
                code = c;
                break;
            }
        }
        const gameOrder = pickThreeGames();
        roomCode = code; isHost = true; isOnlineRoom = true;
        try {
            await connectCfRoom(code, true, packSkin(mySkin.color, mySkin.hat, mySkin.char), gameOrder);
            return;
        } catch (e) {
            detachRoom();
            hint.textContent = "⚠️ Cloudflare 連線失敗，自動切換 Firebase 備援...";
            if (!fbDb) return;
        }
    }
    if (!fbDb) {
        hint.innerHTML = "💡 尚未設定 Firebase！請依 <code>royale/firebase-config.js</code> 註解步驟貼入 firebaseConfig，即可開啟 30 人真即時連線！現在請先按上方「⚡ 單機／快速開戰」試玩 3D 手感！";
        return;
    }
    await authReady;
    detachRoom();
    let code = null;
    for (let i = 0; i < 8; i++) {
        const c = String(Math.floor(1000 + Math.random() * 9000));
        const s = await fbDb.ref("royale_rooms/" + c + "/meta").once("value");
        if (!s.exists()) { code = c; break; }
    }
    if (!code) { hint.textContent = "⚠️ 暫時找不到可用房號，請稍後再試！"; return; }
    roomCode = code; isHost = true; isOnlineRoom = true;
    roomRef = fbDb.ref("royale_rooms/" + code);
    metaRef = roomRef.child("meta");
    playersRef = roomRef.child("players");
    hitsRef = roomRef.child("hits");
    const gameOrder = pickThreeGames();
    await metaRef.set({
        status: "lobby", hostId: myUid, gameOrder, matchId: 0, roundIdx: 0,
        settings: { ...matchSettings, topics: (matchSettings.topics || []).slice() },
        createdAt: firebase.database.ServerValue.TIMESTAMP
    });
    roomRef.onDisconnect().remove();      // 房主離線 → 房間自動刪除
    await writeMyPlayer(packSkin(mySkin.color, mySkin.hat, mySkin.char));
    attachRoomListeners();
    openRoomWaitUI();
}

async function joinPrivateRoom() {
    RoyaleSFX.unlock();
    const hint = $("lobby-hint");
    const code = ($("join-code-input").value || "").trim().replace(/[^0-9]/g, "");
    if (code.length < 4) { hint.textContent = "⚠️ 請輸入 4 位數字房號！"; return; }
    if (transportMode === "cf" && cfWsBaseUrl) {
        detachRoom();
        roomCode = code; isHost = false; isOnlineRoom = true;
        hint.textContent = "⚡ 正在加入 Cloudflare 極速房間...";
        try {
            await connectCfRoom(code, false, packSkin(mySkin.color, mySkin.hat, mySkin.char), null);
            return;
        } catch (e) {
            detachRoom();
            if (!fbDb) { hint.textContent = "❌ 找不到該房間或連線失敗！"; return; }
        }
    }
    if (!fbDb) {
        hint.innerHTML = "💡 尚未設定 Firebase，暫時無法跨裝置加入房號；請先按「⚡ 單機／快速開戰」體驗 30 人 AI 場！";
        return;
    }
    await authReady;
    const metaSnap = await fbDb.ref("royale_rooms/" + code + "/meta").once("value");
    if (!metaSnap.exists()) { hint.textContent = "❌ 找不到該房間，請確認房號！"; return; }
    if (metaSnap.val().status !== "lobby") { hint.textContent = "⚠️ 該房間已開戰，請等下一場！"; return; }
    const pSnap = await fbDb.ref("royale_rooms/" + code + "/players").once("value");
    if (pSnap.numChildren() >= 30) { hint.textContent = "⚠️ 房間已滿 30 人！"; return; }
    detachRoom();
    roomCode = code; isHost = false; isOnlineRoom = true;
    roomRef = fbDb.ref("royale_rooms/" + code);
    metaRef = roomRef.child("meta");
    playersRef = roomRef.child("players");
    hitsRef = roomRef.child("hits");
    await writeMyPlayer(packSkin(mySkin.color, mySkin.hat, mySkin.char));
    // 防 30 人同時湧入競態：寫入後再確認總人數，超過 30 名則自動退出
    const pAfter = await playersRef.once("value");
    const afterMap = pAfter.val() || {};
    const sortedUids = Object.keys(afterMap).sort((a, b) => (Number(afterMap[a].updatedAt) || 0) - (Number(afterMap[b].updatedAt) || 0) || (a < b ? -1 : 1));
    if (sortedUids.length > 30 && sortedUids.indexOf(myUid) >= 30) {
        await playersRef.child(myUid).remove().catch(() => {});
        detachRoom();
        hint.textContent = "⚠️ 房間已滿 30 人（同時湧入），請開新房或等下一場！";
        return;
    }
    attachRoomListeners();
    openRoomWaitUI();
}

function leavePrivateRoom() { detachRoom(); resetLobbyUI(); }

function attachRoomListeners() {
    metaRef.on("value", snap => {
        const m = snap.val();
        if (!m) { onRoomClosed(); return; }
        handleMeta(m);
    });
    playersRef.on("child_added",   s => { const v = s.val(); v._rxAt = Date.now(); remotePlayersMeta[s.key] = v; refreshLobbyList(); });
    playersRef.on("child_changed", s => { const v = s.val(); v._rxAt = Date.now(); remotePlayersMeta[s.key] = v; });
    playersRef.on("child_removed", s => { delete remotePlayersMeta[s.key]; refreshLobbyList(); onRemoteLeft(s.key); });
    if (hitsRef) {
        hitsRef.child(myUid).on("child_added", s => {
            const h = s.val();
            s.ref.remove().catch(() => {});
            if (!h || !matchState.running || matchState.phase !== "playing") return;
            if (typeof h.ri === "number" && h.ri !== matchState.roundIdx) return;
            if (Date.now() - (Number(h.at) || Date.now()) > 3500) return;
            applyIncomingBump(h.fromName || "同學", Number(h.ix) || 0, Number(h.iz) || 0, Boolean(h.freeze));
        });
    }
}

function onRoomClosed(customMsg) {
    const wasPlaying = matchState.running;
    detachRoom();
    if (wasPlaying) showLobbyScreen(); else resetLobbyUI();
    $("lobby-hint").textContent = customMsg || "⚠️ 房主已離開，房間已關閉。";
}

function onRemoteLeft(uid) {
    const a = matchState.actors.find(x => x.uid === uid);
    if (a && a.isRemoteHuman && matchState.running) {
        a.alive = false; a.eliminatedThisMatch = true; a.mesh.visible = false;
        updateAliveHud();
    }
}

// 房間 meta 變動：大廳房主轉移／開局（每場只啟動一次）／下一回合／房主結算
function handleMeta(m) {
    roomMeta = m;
    isHost = Boolean(m && m.hostId === myUid);
    const metaSet = m && m.settings;
    if (metaSet && typeof metaSet === "object") {
        applyActiveSettingsToEngine(metaSet);
        renderRoomSettingsUI();
    }
    if (m && Array.isArray(m.kickedUids) && m.kickedUids.includes(myUid) && !isHost) {
        onRoomClosed("🚪 你已被房主移出此房間。");
        return;
    }
    if (m.status === "lobby") {
        if (!matchState.running && isOnlineRoom && roomCode) openRoomWaitUI();
        return;
    }
    if (m.status !== "playing" && m.status !== "finished") return;
    if (m.status === "playing" && m.matchId && m.matchId !== lastStartedMatchId) {
        lastStartedMatchId = m.matchId;
        startOnlineMatch(m);
        return;
    }
    if (!matchState.running || m.matchId !== lastStartedMatchId) return;
    if (m.status === "playing" && typeof m.roundIdx === "number" && m.roundIdx > matchState.roundIdx && m.roundSeed) {
        startRound(m.roundIdx, m.roundSeed, m.roundStartAt);
    }
    if (m.result && m.result.roundIdx === matchState.roundIdx &&
        (matchState.phase === "playing" || matchState.phase === "waiting")) {
        settleRound(m.result.qualified);
    }
}

async function hostStartRoomMatch() {
    if (!isHost) return;
    if (cfWs && cfWs.readyState === WebSocket.OPEN) {
        $("btn-host-start").disabled = true;
        sendCfMsg({ type: "start_match", gameOrder: (roomMeta && roomMeta.gameOrder) || pickThreeGames(), roundSeed: randomSeed() });
        return;
    }
    if (!metaRef) return;
    $("btn-host-start").disabled = true;
    const others = Object.keys(remotePlayersMeta).filter(u => u !== myUid).sort();
    const humanUids = [myUid].concat(others).slice(0, 30);
    await metaRef.update({
        status: "playing", matchId: Date.now(), humanUids,
        settings: { ...matchSettings, topics: (matchSettings.topics || []).slice() },
        roundIdx: 0, roundSeed: randomSeed(), roundStartAt: serverNow() + 4500, result: null
    });
}

function startOnlineMatch(m) {
    // 完整保留房主廣播的 humanUids 順序，避免某位同學手機未收齊 child_added 就被換成 Bot 造成分隊／座位不同步
    const humans = (m.humanUids || []).slice(0, 30);
    if (!humans.includes(myUid)) { $("lobby-hint").textContent = "⚠️ 本場已開戰，請等下一場！"; return; }
    const initRound = Math.max(0, Math.min(2, Number(m.roundIdx) || 0));
    startMatchWithOrder(m.gameOrder || ["tile_fall", "red_light", "obstacle_race"], humans, m.roundSeed, m.roundStartAt, initRound);
    if (m.result && m.result.roundIdx === initRound) {
        settleRound(m.result.qualified);
    }
}

// ==================== 2. Three.js 場景與糖豆人 ====================
const renderer = new THREE.WebGLRenderer({ canvas: $("gl"), antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x13193b);
scene.fog = new THREE.Fog(0x13193b, 32, 130);

const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.2, 220);
camera.position.set(0, 12, 20);

function updateCameraProjection() {
    const w = Math.max(1, window.innerWidth || 1);
    const h = Math.max(1, window.innerHeight || 1);
    const aspect = w / h;
    camera.aspect = aspect;
    camera.fov = aspect < 1 ? Math.min(76, 58 + (1 - aspect) * 32) : 58;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
}
updateCameraProjection();

scene.add(new THREE.HemisphereLight(0xdbeafe, 0x2e1f4f, 1.05));
const dirLight = new THREE.DirectionalLight(0xfff3d6, 1.05);
dirLight.position.set(18, 36, 22);
dirLight.castShadow = true;
dirLight.shadow.mapSize.width = 1024;
dirLight.shadow.mapSize.height = 1024;
dirLight.shadow.camera.near = 5; dirLight.shadow.camera.far = 110;
const SC = 45;
dirLight.shadow.camera.left = -SC; dirLight.shadow.camera.right = SC;
dirLight.shadow.camera.top = SC; dirLight.shadow.camera.bottom = -SC;
scene.add(dirLight);

const arenaGroup = new THREE.Group();
scene.add(arenaGroup);
const actorsGroup = new THREE.Group();
scene.add(actorsGroup);

(function addSkyStars() {
    const geo = new THREE.BufferGeometry();
    const verts = [];
    for (let i = 0; i < 420; i++) {
        verts.push((Math.random() - 0.5) * 180, 12 + Math.random() * 65, (Math.random() - 0.5) * 180 - 20);
    }
    geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    scene.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffe699, size: 0.7 })));
})();

window.addEventListener("resize", updateCameraProjection);
window.addEventListener("orientationchange", () => setTimeout(updateCameraProjection, 120));

const BOT_COLORS = [
    0xff6b9d, 0x56ccf2, 0x4ecca3, 0xa78bfa, 0xff9f43,
    0x38bdf8, 0xf472b6, 0x34d399, 0xfb923c, 0x818cf8,
    0xf87171, 0x2dd4bf, 0xe879f9, 0xfacc15, 0x60a5fa
];
const BOT_NAMES = [
    "歐拉AI", "高斯AI", "牛頓AI", "愛因斯坦", "圖靈AI", "居禮夫人", "丘成桐", "華羅庚",
    "拉馬努金", "霍金AI", "達文西", "費馬AI", "希羅AI", "費波那契", "笛卡兒", "畢達哥拉斯",
    "阿基米德", "歐幾里得", "伽羅瓦", "法拉第", "南丁格爾", "貝葉斯", "萊布尼茨", "5A挑戰者",
    "5B快算王", "5C幾何俠", "5D狀元", "4A新星", "3A學霸", "M2戰神"
];

function makeCanvasTexture(w, h, drawFn) {
    const cv = document.createElement("canvas");
    cv.width = w; cv.height = h;
    const ctx = cv.getContext("2d");
    drawFn(ctx, w, h);
    const tex = new THREE.CanvasTexture(cv);
    if (THREE.sRGBEncoding) tex.encoding = THREE.sRGBEncoding;
    return tex;
}

function makeNameSprite(name, isMe) {
    const tex = makeCanvasTexture(256, 64, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = isMe ? "rgba(255,209,102,0.96)" : "rgba(9,13,30,0.68)";
        ctx.beginPath();
        if (ctx.roundRect) ctx.roundRect(14, 10, w - 28, h - 20, 20); else ctx.rect(14, 10, w - 28, h - 20);
        ctx.fill();
        ctx.fillStyle = isMe ? "#161d42" : "#e2e8f0";
        ctx.font = "900 26px Microsoft JhengHei, sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText((isMe ? "⭐ " : "") + name.slice(0, 8), w / 2, h / 2 + 1);
    });
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, opacity: isMe ? 1.0 : 0.72, depthTest: false }));
    if (isMe) sp.scale.set(2.8, 0.68, 1);
    else sp.scale.set(2.05, 0.5, 1);
    sp.name = "nameSprite";
    return sp;
}

// ==================== 2.5. 3D 換裝系統、外部 .glb 模型載入器、動畫與粒子特效 ====================
const SKIN_KEY = "mathsland_royale_skin_v1";
const ROYALE_COLORS = [
    { hex: 0xffd166, css: "#ffd166", label: "金黃" },
    { hex: 0xff6b9d, css: "#ff6b9d", label: "蜜桃" },
    { hex: 0x56ccf2, css: "#56ccf2", label: "天藍" },
    { hex: 0x4ecca3, css: "#4ecca3", label: "薄荷" },
    { hex: 0xa78bfa, css: "#a78bfa", label: "薰衣草" },
    { hex: 0xff9f43, css: "#ff9f43", label: "橘子" },
    { hex: 0x22d3ee, css: "#22d3ee", label: "電青" },
    { hex: 0x1f2937, css: "#374151", label: "酷黑" }
];
const ROYALE_HATS = [
    { id: "none",    label: "無" },
    { id: "fish",    label: "🐟 鹹魚頭" },
    { id: "crown",   label: "👑 皇冠" },
    { id: "grad",    label: "🎓 博士帽" },
    { id: "santa",   label: "🎅 聖誕帽" },
    { id: "cat",     label: "🐱 貓耳" },
    { id: "shades",  label: "🕶️ 黑超" },
    { id: "halo",    label: "✨ 光環" },
    { id: "ruler",   label: "📐 三角翼" },
    { id: "jetpack", label: "🚀 噴射包" }
];
const ROYALE_CHARS = [
    { id: "bean",     label: "🫧 Q豆",     url: null },
    { id: "knight",   label: "🛡️ 騎士",   url: "./models/character/character-knight.glb" },
    { id: "alien",    label: "👽 外星",   url: "./models/character/character-alien.glb" },
    { id: "robot",    label: "🤖 機甲",   url: "./models/character/character-robot.glb" },
    { id: "soldier",  label: "🪖 特戰",   url: "./models/character/character-soldier.glb" },
    { id: "zombie",   label: "🧟 喪屍",   url: "./models/character/character-zombie.glb" },
    { id: "worker",   label: "👷 工程",   url: "./models/character/character-worker.glb" },
    { id: "raider",   label: "🏴‍☠️ 冒險", url: "./models/character/character-raider.glb" },
    { id: "female_a", label: "👧 女生A",  url: "./models/character/character-female-a.glb" },
    { id: "female_c", label: "👩 女生C",  url: "./models/character/character-female-c.glb" },
    { id: "male_a",   label: "👦 男生A",  url: "./models/character/character-male-a.glb" },
    { id: "male_c",   label: "🧑 男生C",  url: "./models/character/character-male-c.glb" }
];
let mySkin = { color: 0xffd166, hat: "fish", char: "knight" };
try {
    const saved = JSON.parse(localStorage.getItem(SKIN_KEY) || "null");
    if (saved && typeof saved === "object") {
        if (Number.isFinite(Number(saved.color))) mySkin.color = Number(saved.color) & 0xFFFFFF;
        if (ROYALE_HATS.some(h => h.id === saved.hat)) mySkin.hat = saved.hat;
        if (ROYALE_CHARS.some(c => c.id === saved.char)) mySkin.char = saved.char;
    }
} catch (e) {}

function packSkin(colorHex, hatId, charId) {
    const hIdx = Math.max(0, ROYALE_HATS.findIndex(h => h.id === hatId)) & 0x0F;
    const cIdx = Math.max(0, ROYALE_CHARS.findIndex(c => c.id === charId)) & 0x0F;
    return ((cIdx << 28) | (hIdx << 24) | (Number(colorHex) & 0xFFFFFF)) >>> 0;
}
function unpackSkin(packed) {
    const n = Number(packed);
    if (!Number.isFinite(n) || n < 0) return { color: 0x56ccf2, hat: "none", char: "bean" };
    const u = n >>> 0;
    const charIdx = (u >>> 28) & 0x0F;
    const hatIdx = (u >>> 24) & 0x0F;
    const color = u & 0xFFFFFF;
    const hat = ROYALE_HATS[hatIdx] ? ROYALE_HATS[hatIdx].id : "none";
    const ch = ROYALE_CHARS[charIdx] ? ROYALE_CHARS[charIdx].id : "bean";
    return { color: color || 0x56ccf2, hat, char: ch };
}

const vfxGroup = new THREE.Group();
scene.add(vfxGroup);
const lobbyPreviewGroup = new THREE.Group();
scene.add(lobbyPreviewGroup);
const vfxParticles = [];
const MAX_VFX_PARTICLES = 80;
const vfxConfettiGeo = new THREE.BoxGeometry(0.18, 0.08, 0.24);
const vfxDustGeo = new THREE.SphereGeometry(0.16, 6, 6);
const vfxConfettiPalette = [0xffd166, 0xff6b9d, 0x56ccf2, 0x4ecca3, 0xa78bfa, 0xfb923c];

function spawnVfxParticle(geo, color, x, y, z, vx, vy, vz, life, scale0, grav, isDust) {
    if (vfxParticles.length >= MAX_VFX_PARTICLES) {
        const old = vfxParticles.shift();
        vfxGroup.remove(old.mesh);
        if (old.mesh.material && old.mesh.material.dispose) old.mesh.material.dispose();
    }
    const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: isDust ? 0.55 : 0.95 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.scale.setScalar(scale0 || 1);
    mesh.userData = { sharedAsset: true };
    vfxGroup.add(mesh);
    vfxParticles.push({ mesh, mat, vx, vy, vz, life, maxLife: life, grav, isDust, rx: (Math.random() - 0.5) * 10, ry: (Math.random() - 0.5) * 10 });
}

function spawnDustPuff(x, y, z) {
    if (Math.random() > 0.35) return;
    spawnVfxParticle(vfxDustGeo, 0xe2e8f0, x + (Math.random() - 0.5) * 0.3, y, z + (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 1.2, 0.9 + Math.random() * 0.8, (Math.random() - 0.5) * 1.2, 0.32, 0.75, -0.5, true);
}

function spawnConfettiBurst(x, y, z, count) {
    const n = Math.min(40, count || 18);
    for (let i = 0; i < n; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 2.5 + Math.random() * 5.5;
        const col = vfxConfettiPalette[i % vfxConfettiPalette.length];
        spawnVfxParticle(vfxConfettiGeo, col, x, y, z, Math.cos(ang) * spd, 4.5 + Math.random() * 5.5, Math.sin(ang) * spd, 1.1 + Math.random() * 0.6, 1.0, 12.5, false);
    }
}

function updateVfxParticles(dt) {
    for (let i = vfxParticles.length - 1; i >= 0; i--) {
        const p = vfxParticles[i];
        p.life -= dt;
        if (p.life <= 0) {
            vfxGroup.remove(p.mesh);
            if (p.mat && p.mat.dispose) p.mat.dispose();
            vfxParticles.splice(i, 1);
            continue;
        }
        p.vy -= p.grav * dt;
        p.mesh.position.x += p.vx * dt;
        p.mesh.position.y += p.vy * dt;
        p.mesh.position.z += p.vz * dt;
        if (p.isDust) {
            p.mesh.scale.setScalar(0.75 + (1 - p.life / p.maxLife) * 1.1);
            p.mat.opacity = 0.5 * (p.life / p.maxLife);
        } else {
            p.mesh.rotation.x += p.rx * dt;
            p.mesh.rotation.y += p.ry * dt;
            p.mat.opacity = Math.min(1, (p.life / p.maxLife) * 1.4);
        }
    }
}

// 外部 .glb 3D 模型自動載入器（預設關閉，將 .glb 放入 royale/models/ 並開啟 manifest.json 即可啟用）
const RoyaleModelLoader = (function () {
    const templates = {};
    const animations = {};
    const configs = {};
    const inFlight = {};
    let loaded = false;

    function normalizeTemplate(sceneObj, cfg) {
        const wrap = new THREE.Group();
        if (typeof sceneObj.updateMatrixWorld === "function") sceneObj.updateMatrixWorld(true);
        if (typeof THREE.Box3 === "function" && typeof THREE.Vector3 === "function") {
            const box = new THREE.Box3().setFromObject(sceneObj);
            const size = new THREE.Vector3();
            box.getSize(size);
            const targetH = Number(cfg.targetHeight) || 1.65;
            if (size.y > 0.001) sceneObj.scale.setScalar(targetH / size.y);
            sceneObj.rotation.y += Number(cfg.rotY) || 0;
            if (typeof sceneObj.updateMatrixWorld === "function") sceneObj.updateMatrixWorld(true);
            box.setFromObject(sceneObj);
            const center = new THREE.Vector3();
            box.getCenter(center);
            sceneObj.position.x -= center.x;
            sceneObj.position.z -= center.z;
            sceneObj.position.y -= box.min.y;
        } else {
            sceneObj.rotation.y += Number(cfg.rotY) || 0;
        }
        sceneObj.position.y += Number(cfg.yOffset) || 0;
        sceneObj.traverse(o => {
            o.userData = o.userData || {};
            o.userData.sharedAsset = true;
            if (o.isMesh || o.isSkinnedMesh) {
                o.castShadow = true;
                o.receiveShadow = true;
                o.frustumCulled = false;
            }
        });
        wrap.add(sceneObj);
        return wrap;
    }

    function ensureLoaded(key, cfg) {
        if (!key || !cfg || !cfg.url) return Promise.resolve(false);
        if (templates[key]) return Promise.resolve(true);
        if (inFlight[key]) return inFlight[key];
        if (typeof THREE.GLTFLoader !== "function") return Promise.resolve(false);
        const loader = new THREE.GLTFLoader();
        inFlight[key] = new Promise(res => {
            loader.load(cfg.url, gltf => {
                delete inFlight[key];
                if (gltf && gltf.scene) {
                    templates[key] = normalizeTemplate(gltf.scene, cfg);
                    animations[key] = gltf.animations || [];
                    configs[key] = cfg;
                    res(true);
                } else {
                    res(false);
                }
            }, undefined, err => {
                delete inFlight[key];
                if (typeof console !== "undefined" && console.warn) console.warn("[RoyaleModelLoader] failed:", key, cfg.url, err);
                res(false);
            });
        });
        return inFlight[key];
    }

    function init() {
        if (loaded || typeof fetch !== "function") return Promise.resolve(false);
        loaded = true;
        return fetch("./models/manifest.json")
            .then(r => (r && r.ok ? r.json() : null))
            .then(manifest => {
                if (!manifest || !manifest.enabled || !manifest.models || typeof THREE.GLTFLoader !== "function") return false;
                const jobs = Object.keys(manifest.models).map(key => ensureLoaded(key, manifest.models[key]));
                return Promise.all(jobs).then(() => {
                    if (templates.mascot && !matchState.running) rebuildLobbyPreview();
                    return true;
                });
            })
            .catch(() => false);
    }

    function clone(key) {
        const tpl = templates[key];
        if (!tpl) return null;
        if (THREE.SkeletonUtils && typeof THREE.SkeletonUtils.clone === "function") {
            return THREE.SkeletonUtils.clone(tpl);
        }
        return tpl.clone(true);
    }

    function cloneAnimated(key, preferredClips) {
        const group = clone(key);
        if (!group) return null;
        let meshCount = 0;
        group.traverse(o => {
            if (o.isMesh || o.isSkinnedMesh) {
                meshCount++;
                o.visible = true;
                o.frustumCulled = false;
            }
        });
        if (meshCount === 0) return null;
        let mixer = null;
        const clips = animations[key];
        if (clips && clips.length > 0 && typeof THREE.AnimationMixer === "function") {
            const prefs = [];
            if (Array.isArray(preferredClips)) preferredClips.forEach(p => { if (p) prefs.push(String(p).toLowerCase()); });
            if (configs[key] && configs[key].clip) prefs.push(String(configs[key].clip).toLowerCase());
            let chosen = null;
            for (const pref of prefs) {
                chosen = clips.find(c => c && c.name && c.name.toLowerCase().includes(pref));
                if (chosen) break;
            }
            if (!chosen) chosen = clips[0];
            if (chosen) {
                mixer = new THREE.AnimationMixer(group);
                const action = mixer.clipAction(chosen);
                if (action && typeof action.play === "function") action.play();
            }
        }
        return { group, mixer };
    }

    function cloneCharacterRig(key) {
        const group = clone(key);
        if (!group) return null;
        const clips = animations[key] || [];
        const actions = {};
        let mixer = null;
        let activeAction = null;
        let animName = "";
        if (clips.length > 0 && typeof THREE.AnimationMixer === "function") {
            mixer = new THREE.AnimationMixer(group);
            const stateMap = {
                idle:   "idle",
                walk:   "walk",
                sprint: "sprint",
                jump:   "jump",
                fall:   "fall",
                emote:  "emote-yes",
                attack: "attack-melee-right"
            };
            Object.keys(stateMap).forEach(st => {
                const target = stateMap[st].toLowerCase();
                let clip = clips.find(c => c && c.name && c.name.toLowerCase() === target);
                if (!clip) clip = clips.find(c => c && c.name && c.name.toLowerCase().includes(target));
                if (clip) {
                    const act = mixer.clipAction(clip);
                    if (act) actions[st] = act;
                }
            });
            if (!actions.idle && clips[0]) {
                const act = mixer.clipAction(clips[0]);
                if (act) actions.idle = act;
            }
            if (actions.idle) {
                if (typeof actions.idle.play === "function") actions.idle.play();
                activeAction = actions.idle;
                animName = "idle";
            }
        }
        return { group, mixer, actions, activeAction, animName };
    }

    return { init, ensureLoaded, clone, cloneAnimated, cloneCharacterRig, has: k => Boolean(templates[k]) };
})();

function ensureCharModel(charId) {
    const cfg = ROYALE_CHARS.find(c => c.id === charId);
    if (!cfg || !cfg.url) return Promise.resolve(false);
    return RoyaleModelLoader.ensureLoaded("char_" + cfg.id, { url: cfg.url, targetHeight: 1.65, rotY: Math.PI });
}

function setGltfAnim(rig, name) {
    if (!rig || !rig.actions) return;
    const next = rig.actions[name] || rig.actions.idle || rig.actions.walk;
    if (!next || next === rig.activeAction) return;
    if (rig.activeAction && typeof rig.activeAction.fadeOut === "function") {
        rig.activeAction.fadeOut(0.12);
    }
    if (typeof next.reset === "function") next.reset();
    if (typeof next.fadeIn === "function") next.fadeIn(0.12);
    if (typeof next.play === "function") next.play();
    rig.activeAction = next;
    rig.animName = name;
}

function buildHatMesh(hatId) {
    const h = new THREE.Group();
    if (!hatId || hatId === "none") return h;
    if (hatId === "fish") {
        // 招牌 3D 鹹魚頭套（銀藍魚身＋金尾＋圓眼）
        const body = new THREE.Mesh(new THREE.SphereGeometry(0.46, 12, 10), new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.28, metalness: 0.25 }));
        body.scale.set(0.95, 0.72, 1.55); body.position.set(0, 1.62, 0.05); h.add(body);
        const tail = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.48, 6), new THREE.MeshStandardMaterial({ color: 0xffd166, roughness: 0.4 }));
        tail.rotation.x = Math.PI / 2; tail.position.set(0, 1.62, 0.85); h.add(tail);
        const fin = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.34, 4), new THREE.MeshStandardMaterial({ color: 0x0ea5e9 }));
        fin.position.set(0, 1.98, 0.05); h.add(fin);
        [-0.28, 0.28].forEach(ex => {
            const eye = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
            eye.position.set(ex, 1.68, -0.46); h.add(eye);
            const pup = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 6), new THREE.MeshBasicMaterial({ color: 0x111827 }));
            pup.position.set(ex, 1.68, -0.54); h.add(pup);
        });
    } else if (hatId === "crown") {
        const gold = new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xb45309, emissiveIntensity: 0.35, metalness: 0.75, roughness: 0.2 });
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.22, 10), gold);
        band.position.y = 1.58; h.add(band);
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const spike = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.26, 6), gold);
            spike.position.set(Math.cos(ang) * 0.26, 1.78, Math.sin(ang) * 0.26); h.add(spike);
        }
    } else if (hatId === "grad") {
        const dark = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.2, 12), dark);
        cap.position.y = 1.55; h.add(cap);
        const board = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.08, 0.86), dark);
        board.position.y = 1.68; board.rotation.y = Math.PI / 4; h.add(board);
        const tassel = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffd166 }));
        tassel.position.set(0.36, 1.52, -0.15); h.add(tassel);
    } else if (hatId === "santa") {
        const red = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.55 });
        const white = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
        const brim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.1, 8, 16), white);
        brim.rotation.x = Math.PI / 2; brim.position.y = 1.52; h.add(brim);
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.34, 0.72, 12), red);
        cone.position.set(0.04, 1.88, 0.08); cone.rotation.x = -0.25; h.add(cone);
        const pom = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), white);
        pom.position.set(0.08, 2.18, 0.24); h.add(pom);
    } else if (hatId === "cat") {
        const fur = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 });
        const inner = new THREE.MeshStandardMaterial({ color: 0xff8fab, roughness: 0.4 });
        [-0.24, 0.24].forEach(ex => {
            const ear = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.36, 4), fur);
            ear.position.set(ex, 1.62, -0.05); ear.rotation.z = ex < 0 ? 0.28 : -0.28; h.add(ear);
            const pink = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 4), inner);
            pink.position.set(ex, 1.6, -0.11); pink.rotation.z = ex < 0 ? 0.28 : -0.28; h.add(pink);
        });
    } else if (hatId === "shades") {
        const lens = new THREE.MeshBasicMaterial({ color: 0x0f172a });
        const frame = new THREE.MeshBasicMaterial({ color: 0xffd166 });
        [-0.14, 0.14].forEach(gx => {
            const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.13, 0.07), lens);
            l.position.set(gx, 1.1, -0.53); h.add(l);
        });
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.04, 0.06), frame);
        bar.position.set(0, 1.14, -0.55); h.add(bar);
    } else if (hatId === "halo") {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 8, 22), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
        ring.rotation.x = Math.PI / 2; ring.position.y = 1.88; h.add(ring);
    } else if (hatId === "ruler") {
        const wingMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.2, roughness: 0.3 });
        [-0.45, 0.45].forEach(wx => {
            const wing = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.85, 3), wingMat);
            wing.position.set(wx, 1.05, 0.48); wing.rotation.z = wx < 0 ? 0.85 : -0.85; wing.rotation.x = 0.35; h.add(wing);
        });
    } else if (hatId === "jetpack") {
        const metal = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.65, roughness: 0.3 });
        const flame = new THREE.MeshBasicMaterial({ color: 0xf97316 });
        [-0.2, 0.2].forEach(jx => {
            const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.62, 10), metal);
            tank.position.set(jx, 0.92, 0.46); h.add(tank);
            const jet = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 8), flame);
            jet.rotation.x = Math.PI; jet.position.set(jx, 0.5, 0.46); h.add(jet);
        });
    }
    return h;
}

function createBeanMesh(colorHex, name, isMe, hatId, charId) {
    const g = new THREE.Group();
    const rigRoot = new THREE.Group();
    g.add(rigRoot);

    const reqChar = charId && charId !== "bean" ? charId : null;
    const charRig = reqChar && RoyaleModelLoader.has("char_" + reqChar)
        ? RoyaleModelLoader.cloneCharacterRig("char_" + reqChar)
        : null;
    const extChar = !charRig ? RoyaleModelLoader.clone("character") : null;
    let armL = null, armR = null, legL = null, legR = null, hatMesh = null;
    let isGltf = false, mixer = null, actions = null, activeAction = null, animName = "", actualCharId = "bean";

    if (charRig) {
        isGltf = true;
        actualCharId = reqChar;
        mixer = charRig.mixer;
        actions = charRig.actions;
        activeAction = charRig.activeAction;
        animName = charRig.animName;
        rigRoot.add(charRig.group);
        hatMesh = buildHatMesh(hatId);
        if (hatId && hatId !== "none" && hatId !== "shades" && hatId !== "ruler" && hatId !== "jetpack") {
            hatMesh.position.y = 0.10;
        }
        rigRoot.add(hatMesh);
    } else if (extChar) {
        rigRoot.add(extChar);
        hatMesh = buildHatMesh(hatId);
        rigRoot.add(hatMesh);
    } else {
        const bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.26, metalness: 0.1 });
        const bodyGeo = (typeof THREE.CapsuleGeometry === "function")
            ? new THREE.CapsuleGeometry(0.45, 0.58, 8, 14)
            : new THREE.CylinderGeometry(0.45, 0.45, 1.28, 12);
        const body = new THREE.Mesh(bodyGeo, bodyMat);
        body.position.y = 0.88;
        body.castShadow = true;
        rigRoot.add(body);

        // 肚子淺色亮面補丁
        const belly = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 10), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.4 }));
        belly.scale.set(0.9, 1.05, 0.42);
        belly.position.set(0, 0.68, -0.34);
        rigRoot.add(belly);

        // 臉部：奶油臉＋眼白＋瞳孔＋高光＋粉紅腮紅＋微笑
        const face = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), new THREE.MeshStandardMaterial({ color: 0xfff7eb, roughness: 0.45 }));
        face.scale.set(1.06, 0.8, 0.55);
        face.position.set(0, 1.08, -0.34);
        rigRoot.add(face);

        const scleraMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
        const blushMat = new THREE.MeshBasicMaterial({ color: 0xff8fab });
        [-0.12, 0.12].forEach(ex => {
            const sc = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), scleraMat);
            sc.position.set(ex, 1.11, -0.49); rigRoot.add(sc);
            const pup = new THREE.Mesh(new THREE.SphereGeometry(0.056, 8, 8), eyeMat);
            pup.position.set(ex, 1.11, -0.53); rigRoot.add(pup);
            const shine = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 6), scleraMat);
            shine.position.set(ex + 0.02, 1.14, -0.56); rigRoot.add(shine);
            const bl = new THREE.Mesh(new THREE.SphereGeometry(0.048, 6, 6), blushMat);
            bl.scale.set(1.3, 0.65, 0.4); bl.position.set(ex * 1.75, 1.01, -0.47); rigRoot.add(bl);
        });
        const smile = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.028, 0.03), eyeMat);
        smile.position.set(0, 0.99, -0.5); rigRoot.add(smile);

        // 左右擺動小手
        const armGeo = (typeof THREE.CapsuleGeometry === "function")
            ? new THREE.CapsuleGeometry(0.12, 0.24, 5, 8)
            : new THREE.CylinderGeometry(0.12, 0.12, 0.42, 8);
        armL = new THREE.Group(); armL.position.set(-0.5, 0.94, 0);
        const armLM = new THREE.Mesh(armGeo, bodyMat); armLM.position.y = -0.14; armL.add(armLM);
        armR = new THREE.Group(); armR.position.set(0.5, 0.94, 0);
        const armRM = new THREE.Mesh(armGeo, bodyMat); armRM.position.y = -0.14; armR.add(armRM);
        rigRoot.add(armL, armR);

        // 左右擺動小腳＋白色運動鞋
        const shoeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });
        const legGeo = new THREE.CylinderGeometry(0.13, 0.12, 0.26, 8);
        legL = new THREE.Group(); legL.position.set(-0.2, 0.34, 0);
        const legLM = new THREE.Mesh(legGeo, bodyMat); legLM.position.y = -0.12;
        const shoeL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.34), shoeMat); shoeL.position.set(0, -0.24, -0.05);
        legL.add(legLM, shoeL);
        legR = new THREE.Group(); legR.position.set(0.2, 0.34, 0);
        const legRM = new THREE.Mesh(legGeo, bodyMat); legRM.position.y = -0.12;
        const shoeR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.34), shoeMat); shoeR.position.set(0, -0.24, -0.05);
        legR.add(legRM, shoeR);
        rigRoot.add(legL, legR);

        hatMesh = buildHatMesh(hatId);
        rigRoot.add(hatMesh);
    }

    if (isMe) {
        const ring = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.96, 24), new THREE.MeshBasicMaterial({ color: 0xffd166, side: THREE.DoubleSide }));
        ring.rotation.x = -Math.PI / 2;
        ring.position.y = 0.08;
        g.add(ring);
        const outerRing = new THREE.Mesh(new THREE.RingGeometry(1.06, 1.24, 24), new THREE.MeshBasicMaterial({ color: 0x0f172a, side: THREE.DoubleSide, transparent: true, opacity: 0.78 }));
        outerRing.rotation.x = -Math.PI / 2;
        outerRing.position.y = 0.06;
        g.add(outerRing);
        const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.58, 4), new THREE.MeshBasicMaterial({ color: 0xffd166 }));
        arrow.rotation.x = Math.PI;
        arrow.position.y = hatId === "santa" || hatId === "halo" ? 3.05 : 2.82;
        arrow.name = "meArrow";
        g.add(arrow);
    }
    const label = makeNameSprite(name, isMe);
    label.position.set(0, hatId === "santa" || hatId === "halo" ? 2.48 : 2.25, 0);
    g.add(label);

    g.userData = g.userData || {};
    g.userData.rig = {
        root: rigRoot, isGltf, charId: actualCharId,
        mixer, actions, activeAction, animName,
        armL, armR, legL, legR, hat: hatMesh, phase: Math.random() * 6.28
    };
    return g;
}

function animateActorRig(a, dt, hSpeed) {
    const rig = a && a.mesh && a.mesh.userData && a.mesh.userData.rig;
    if (!rig) return;
    if (rig.isGltf) {
        let want = "idle";
        if (a.qualified) want = "emote";
        else if ((a.bumpDashTimer || 0) > 0 || (a.stunTimer || 0) > 0) want = "attack";
        else if (!a.onGround && (a.vy || 0) < -1.2) want = "fall";
        else if (!a.onGround && (a.vy || 0) > 0.6) want = "jump";
        else if (hSpeed > 0.5) {
            want = "sprint";
            if (a.isMe) spawnDustPuff(a.x, a.y + 0.08, a.z);
        }
        setGltfAnim(rig, want);
        if (rig.mixer && typeof rig.mixer.update === "function") rig.mixer.update(dt);
        return;
    }
    if (a.qualified) {
        rig.phase += dt * 11;
        rig.root.position.y = Math.abs(Math.sin(rig.phase)) * 0.28;
        if (rig.armL && rig.armR) { rig.armL.rotation.x = -2.6 + Math.sin(rig.phase * 2) * 0.35; rig.armR.rotation.x = -2.6 - Math.sin(rig.phase * 2) * 0.35; }
        if (rig.legL && rig.legR) { rig.legL.rotation.x = 0; rig.legR.rotation.x = 0; }
        return;
    }
    if ((a.stunTimer || 0) > 0) {
        rig.phase += dt * 20;
        if (rig.armL && rig.armR) { rig.armL.rotation.x = Math.sin(rig.phase) * 1.4; rig.armR.rotation.x = -Math.sin(rig.phase) * 1.4; }
        if (rig.legL && rig.legR) { rig.legL.rotation.x = Math.cos(rig.phase) * 0.8; rig.legR.rotation.x = -Math.cos(rig.phase) * 0.8; }
        return;
    }
    if (!a.onGround && (a.vy || 0) > 0.6) {
        rig.root.position.y = 0;
        if (rig.armL && rig.armR) { rig.armL.rotation.x = -2.35; rig.armR.rotation.x = -2.35; }
        if (rig.legL && rig.legR) { rig.legL.rotation.x = 0.38; rig.legR.rotation.x = -0.25; }
        return;
    }
    if (hSpeed > 0.5) {
        rig.phase += dt * Math.min(20, 8 + hSpeed * 0.9);
        const s = Math.sin(rig.phase);
        rig.root.position.y = Math.abs(s) * 0.14;
        if (rig.armL && rig.armR) { rig.armL.rotation.x = s * 0.9; rig.armR.rotation.x = -s * 0.9; }
        if (rig.legL && rig.legR) { rig.legL.rotation.x = -s * 0.95; rig.legR.rotation.x = s * 0.95; }
        if (a.isMe) spawnDustPuff(a.x, a.y + 0.08, a.z);
    } else {
        rig.phase += dt * 3;
        rig.root.position.y = 0;
        if (rig.armL && rig.armR) { rig.armL.rotation.x *= 0.82; rig.armR.rotation.x *= 0.82; }
        if (rig.legL && rig.legR) { rig.legL.rotation.x *= 0.82; rig.legR.rotation.x *= 0.82; }
        if (rig.hat && rig.hat.scale) rig.hat.position.y = Math.sin(rig.phase) * 0.03;
    }
}

let lobbyPreviewChar = null;
let lobbyMascotMixer = null;
let lobbyPreviewActive = false;

function rebuildLobbyPreview() {
    clearGroup(lobbyPreviewGroup);
    lobbyPreviewChar = null;
    lobbyMascotMixer = null;
    // 霓虹展示圓台
    const base = new THREE.Mesh(
        new THREE.CylinderGeometry(2.4, 2.8, 0.55, 32),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.4, roughness: 0.35 })
    );
    base.position.y = -0.28;
    lobbyPreviewGroup.add(base);
    const rim = new THREE.Mesh(
        new THREE.TorusGeometry(2.45, 0.12, 8, 36),
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.02;
    lobbyPreviewGroup.add(rim);

    lobbyPreviewChar = createBeanMesh(mySkin.color, PLAYER_NAME, true, mySkin.hat, mySkin.char);
    lobbyPreviewChar.scale.setScalar(1.38);
    lobbyPreviewChar.position.set(0, 0, 0);
    lobbyPreviewGroup.add(lobbyPreviewChar);

    const extM = RoyaleModelLoader.cloneAnimated("mascot", ["Dance", "Idle", "Walk"]);
    if (extM && extM.group) {
        extM.group.position.set(3.6, -0.35, -1.6);
        lobbyPreviewGroup.add(extM.group);
        lobbyMascotMixer = extM.mixer;
    }
    lobbyPreviewGroup.visible = !matchState.running;
}

function renderSkinUI() {
    const charBox = $("skin-chars");
    const colBox = $("skin-colors");
    const hatBox = $("skin-hats");
    if (charBox) {
        charBox.innerHTML = ROYALE_CHARS.map(c =>
            `<button type="button" class="hat-pill${mySkin.char === c.id ? " active" : ""}" onclick="selectSkinChar('${c.id}')">${c.label}</button>`
        ).join("");
    }
    if (colBox) {
        colBox.innerHTML = ROYALE_COLORS.map(c =>
            `<button type="button" class="skin-swatch${mySkin.color === c.hex ? " active" : ""}" style="background:${c.css};" title="${c.label}" onclick="selectSkinColor(${c.hex})"></button>`
        ).join("");
    }
    if (hatBox) {
        hatBox.innerHTML = ROYALE_HATS.map(h =>
            `<button type="button" class="hat-pill${mySkin.hat === h.id ? " active" : ""}" onclick="selectSkinHat('${h.id}')">${h.label}</button>`
        ).join("");
    }
}

function saveMySkin() {
    try { localStorage.setItem(SKIN_KEY, JSON.stringify(mySkin)); } catch (e) {}
    renderSkinUI();
    rebuildLobbyPreview();
    if (isOnlineRoom && (!roomMeta || roomMeta.status === "lobby")) {
        const packed = packSkin(mySkin.color, mySkin.hat, mySkin.char);
        cfLastColor = packed;
        if (remotePlayersMeta[myUid]) remotePlayersMeta[myUid].color = packed;
        if (cfWs && cfWs.readyState === WebSocket.OPEN) {
            sendCfMsg({ type: "update_skin", color: packed });
        } else if (playersRef) {
            playersRef.child(myUid).update({ color: packed }).catch(() => {});
        }
    }
}
function selectSkinChar(charId) {
    if (!ROYALE_CHARS.some(c => c.id === charId)) return;
    mySkin.char = charId;
    saveMySkin();
    if (charId !== "bean" && !RoyaleModelLoader.has("char_" + charId)) {
        ensureCharModel(charId).then(ok => {
            if (ok && mySkin.char === charId && !matchState.running) rebuildLobbyPreview();
        });
    }
}
function selectSkinColor(hex) {
    mySkin.color = Number(hex) & 0xFFFFFF;
    saveMySkin();
}
function selectSkinHat(hatId) {
    if (!ROYALE_HATS.some(h => h.id === hatId)) return;
    mySkin.hat = hatId;
    saveMySkin();
}
function toggleSkinPreview() {
    if (!lobbyPreviewActive && matchState.running) return;
    lobbyPreviewActive = !lobbyPreviewActive;
    const ov = $("lobby-overlay");
    const btn = $("btn-exit-preview");
    if (ov) ov.classList.toggle("preview-mode", lobbyPreviewActive);
    if (btn) btn.style.display = lobbyPreviewActive ? "inline-flex" : "none";
}

// 釋放 3D 資源（跳過 userData.sharedAsset，保護快取的 .glb 共用模型）
function disposeObject(obj) {
    obj.traverse(o => {
        if (o.userData && o.userData.sharedAsset) return;
        if (o.geometry && o.geometry.dispose) o.geometry.dispose();
        if (o.material) {
            const mats = Array.isArray(o.material) ? o.material : [o.material];
            mats.forEach(m => { if (m.map && m.map.dispose) m.map.dispose(); if (m.dispose) m.dispose(); });
        }
    });
}
function clearGroup(grp) {
    while (grp.children.length > 0) {
        const ch = grp.children[0];
        grp.remove(ch);
        disposeObject(ch);
    }
}

// ==================== 3. 輸入控制（鍵盤＋手機虛擬搖桿） ====================
const keys = {};
let joyVec = { x: 0, z: 0 };
let jumpQueued = false;
let bumpQueued = false;

window.addEventListener("keydown", e => {
    if (matchState && matchState.hsQuizActive) {
        if (e.key >= "0" && e.key <= "9") { e.preventDefault(); nqTap(e.key); return; }
        if (e.key === "-") { e.preventDefault(); nqTap("-"); return; }
        if (e.key === "Backspace") { e.preventDefault(); nqTap("BS"); return; }
        if (e.key === "Enter") { e.preventDefault(); nqSubmit(); return; }
        return;
    }
    if (matchState && matchState.running && matchState.phase === "playing" && matchState.currentGame === "tug_of_war") {
        if (["Digit1", "Digit2", "Digit3", "Digit4"].includes(e.code) && !e.repeat) {
            e.preventDefault();
            tugAnswer(Number(e.code.slice(-1)) - 1);
            return;
        }
    }
    if (matchState && matchState.running && matchState.phase === "playing" && matchState.currentGame === "bullet_duel") {
        const bdMap = { Digit1: "reload_t", Digit2: "reload_f", Digit3: "block", Digit4: "fire" };
        if (bdMap[e.code] && !e.repeat) {
            e.preventDefault();
            bdSelectAction(bdMap[e.code]);
            return;
        }
    }
    if (matchState && matchState.running && matchState.phase === "playing" && matchState.currentGame === "bomb_pass") {
        if (e.code === "Digit1" && !e.repeat) { e.preventDefault(); bpAnswer(true); return; }
        if (e.code === "Digit2" && !e.repeat) { e.preventDefault(); bpAnswer(false); return; }
    }
    keys[e.code] = true;
    if (e.code === "Space") {
        e.preventDefault();
        // 問題13：只有比賽進行中才記錄跳躍，大廳／結算畫面按空白鍵不會累積
        if (matchState && matchState.running && matchState.phase === "playing" && !e.repeat) jumpQueued = true;
    }
    if ((e.code === "ShiftLeft" || e.code === "ShiftRight" || e.code === "KeyE") && !e.repeat) {
        if (matchState && matchState.running && matchState.phase === "playing") bumpQueued = true;
    }
});
window.addEventListener("keyup", e => { keys[e.code] = false; });
// P1 #7 自由旋轉鏡頭（滑鼠拖動 / 觸控滑動）
let camYaw = 0;
(function setupCameraDrag() {
    const cv = $("gl");
    if (!cv || typeof cv.addEventListener !== "function") return;
    let dragging = false, lastX = 0, camPid = null;
    cv.addEventListener("pointerdown", e => {
        if (!matchState || !matchState.running) return;
        if (e.target !== cv) return;
        dragging = true; camPid = e.pointerId; lastX = e.clientX;
    });
    window.addEventListener("pointermove", e => {
        if (!dragging || e.pointerId !== camPid) return;
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        camYaw -= dx * 0.0065;
    });
    const end = e => { if (e.pointerId === camPid) { dragging = false; camPid = null; } };
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
})();

(function setupTouch() {
    const isTouch = ("ontouchstart" in window) || navigator.maxTouchPoints > 0;
    const zone = $("joy-zone");
    const knob = $("joy-knob");
    const jbtn = $("jump-btn");
    const bbtn = $("bump-btn");
    if (isTouch) $("touch-controls").classList.add("show");

    let activeId = null, origin = { x: 0, y: 0 };
    zone.addEventListener("pointerdown", e => {
        if (e.preventDefault) e.preventDefault();
        if (activeId !== null) return;
        RoyaleSFX.unlock();
        activeId = e.pointerId;
        const r = zone.getBoundingClientRect();
        origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        if (zone.setPointerCapture) zone.setPointerCapture(e.pointerId);
    });
    zone.addEventListener("pointermove", e => {
        if (e.pointerId !== activeId) return;
        if (e.preventDefault) e.preventDefault();
        let dx = e.clientX - origin.x, dy = e.clientY - origin.y;
        const max = 42, len = Math.hypot(dx, dy) || 1;
        if (len > max) { dx = dx / len * max; dy = dy / len * max; }
        knob.style.transform = `translate(${dx}px, ${dy}px)`;
        joyVec.x = dx / max; joyVec.z = dy / max;
    });
    const endJoy = e => {
        if (e.pointerId !== activeId) return;
        activeId = null; joyVec.x = 0; joyVec.z = 0;
        knob.style.transform = "translate(0px, 0px)";
    };
    zone.addEventListener("pointerup", endJoy);
    zone.addEventListener("pointercancel", endJoy);
    zone.addEventListener("lostpointercapture", endJoy);
    jbtn.addEventListener("pointerdown", e => {
        e.preventDefault(); RoyaleSFX.unlock();
        if (matchState && matchState.running && matchState.phase === "playing") jumpQueued = true;
    });
    if (bbtn) {
        bbtn.addEventListener("pointerdown", e => {
            e.preventDefault(); RoyaleSFX.unlock();
            if (matchState && matchState.running && matchState.phase === "playing") bumpQueued = true;
        });
    }

    // 手機／iPad 徹底防雙指縮放與雙擊放大（保留大廳彈窗垂直捲動與雙手同時操作搖桿＋按鈕）
    const matchesSel = (el, sel) => Boolean(el && typeof el.closest === "function" && el.closest(sel));
    if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
        const stopGesture = e => { if (e && e.preventDefault) e.preventDefault(); };
        document.addEventListener("gesturestart", stopGesture, { passive: false });
        document.addEventListener("gesturechange", stopGesture, { passive: false });
        document.addEventListener("gestureend", stopGesture, { passive: false });

        document.addEventListener("touchmove", e => {
            if (e.touches && e.touches.length > 1) {
                e.preventDefault();
                return;
            }
            if (matchState && matchState.running && !matchesSel(e.target, ".overlay:not(.hidden)")) {
                e.preventDefault();
            }
        }, { passive: false });

        document.addEventListener("touchstart", e => {
            if (e.touches && e.touches.length > 1 && !matchesSel(e.target, "#joy-zone, #jump-btn, #bump-btn, .hud-opt.tug-btn, .nq-key, .nq-submit")) {
                e.preventDefault();
            }
        }, { passive: false });

        let lastTouchEnd = 0;
        document.addEventListener("touchend", e => {
            const now = Date.now();
            if (now - lastTouchEnd < 320 && !matchesSel(e.target, "button, a, input, select, label, .hud-opt, .nq-key")) {
                e.preventDefault();
            }
            lastTouchEnd = now;
        }, { passive: false });

        document.addEventListener("dblclick", e => {
            if (matchState && matchState.running) e.preventDefault();
        }, { passive: false });
    }
    const glCanvas = $("gl");
    if (glCanvas && typeof glCanvas.addEventListener === "function") {
        glCanvas.addEventListener("touchstart", e => {
            if (matchState && matchState.running) e.preventDefault();
        }, { passive: false });
    }
})();

// ==================== 4. 比賽狀態與三回合關卡引擎 ====================
const GAME_META = {
    tile_fall:     { icon: "🟦", name: "真相玻璃橋",     en: "Truth Glass Bridge", goal: "企上正確答案 A/B/C/D 浮板，錯板會塌陷！", ctrl: "移動：WASD/搖桿 · 跳：Space · 撞：Shift/E" },
    red_light:     { icon: "🚦", name: "數學 123 木頭人", en: "Math Red Light", goal: "綠燈衝刺！紅燈是非題：對＝急停、錯＝跳起！", ctrl: "移動：WASD/搖桿 · 跳：Space" },
    obstacle_race: { icon: "🏃‍♂️", name: "公式障礙衝刺賽", en: "Formula Obstacle Race", goal: "閃避旋轉巨錘，撞破正確答案數學門衝線！", ctrl: "移動：WASD/搖桿 · 跳：Space · 轉鏡：Q/C 或拖動" },
    hide_seek:     { icon: "👻", name: "數學捉迷藏",     en: "Math Hide & Seek", goal: "避開巡邏鬼！每 15 秒有加速題，被捉輸入數字逃脫！", ctrl: "移動：WASD/搖桿 · 冰封：Shift/E（最後 30 秒）" },
    jump_seven:    { icon: "🪢", name: "拍 7 跳大繩",    en: "Clap-7 Jump Rope", goal: "答案含 7 或為 7 的倍數必跳！否則站穩不動！", ctrl: "起跳：Space / 跳躍掣" },
    laser_grid:    { icon: "🔦", name: "函數雷射陣",     en: "Function Laser Grid", goal: "看懂不等式與即時坐標，逃離危險區域！（2 條命）", ctrl: "移動：WASD/搖桿 · 轉鏡：Q/C 或拖動" },
    tug_of_war:    { icon: "⚖️", name: "高空天平拔河賽", en: "Sky Tug of War", goal: "極速答題拉動天平！答錯扣拉力並立即換題！", ctrl: "答題：點擊選項或按 1-4 · 搶齒輪：移動" },
    bullet_duel:   { icon: "🤠", name: "123 數學入子彈", en: "123 Math Bullet Duel", goal: "答是非題裝彈，用擋槍／開槍／破防大炮淘汰對手！", ctrl: "按鍵 1/2 裝彈 · 3 擋槍 · 4 開槍" },
    mingle_spin:   { icon: "🎪", name: "數學大風吹・旋轉轉盤", en: "Math Mingle Carousel", goal: "算式一停，跑進房間讓總人數剛好等於 N！", ctrl: "移動：WASD/搖桿 · 搶房：Shift/E 撞人" },
    hex_collapse:  { icon: "🐝", name: "蜂巢大崩塌",     en: "Hex Math Collapse", goal: "踩中 ★ SAFE 規則格永久穩固，普通格 1.2 秒碎裂！", ctrl: "移動：WASD/搖桿 · 跳：Space · 轉鏡：Q/C" },
    bomb_pass:     { icon: "💣", name: "數學傳炸彈",     en: "Math Bomb Pass", goal: "持彈者撞對手或秒答是非題甩鍋炸彈！", ctrl: "移動：WASD/搖桿 · 撞：Shift/E · 是非：1/2" },
    wall_dash:     { icon: "🧱", name: "數學洞洞牆",     en: "Math Wall Dash", goal: "選出正確缺口鑽過（後期有矮欄要跳）！", ctrl: "移動：WASD/搖桿 · 跳：Space" },
    boulder_slope: { icon: "🪨", name: "算式巨石斜坡",   en: "Formula Boulder Slope", goal: "看懂跑道規則閃避巨石，一路衝上山頂！", ctrl: "移動：WASD/搖桿 · 跳：Space" },
    king_hill:     { icon: "🏆", name: "黃金數字搶山丘", en: "Golden Number Hill", goal: "站正確答案光圈充能，衝黃金山頂狂賺雙倍分！", ctrl: "移動：WASD/搖桿 · 撞：Shift/E · 轉鏡：Q/C" },
    math_soccer:   { icon: "⚽", name: "數學足球大亂鬥", en: "Math Soccer Brawl", goal: "只有符合規則的「好球」入對手龍門先加分！", ctrl: "移動：WASD/搖桿 · 踢/撞：Shift/E" },
    card_24:       { icon: "🃏", name: "湊 24 搶牌大作戰", en: "Card-24 Grab", goal: "撿 2 張數字牌湊出目標算式，衝進中央黃金圈！", ctrl: "移動：WASD/搖桿 · 撞掉對手牌：Shift/E" }
};
const ALL_GAMES = ["tile_fall", "red_light", "obstacle_race", "hide_seek", "jump_seven", "laser_grid", "tug_of_war", "bullet_duel", "mingle_spin", "hex_collapse", "bomb_pass", "wall_dash", "boulder_slope", "king_hill", "math_soccer", "card_24"];
const R1_POOL = ["tile_fall", "red_light", "obstacle_race", "boulder_slope", "wall_dash", "bomb_pass", "king_hill", "hide_seek", "tug_of_war", "math_soccer", "mingle_spin"];
const R3_POOL = ["obstacle_race", "boulder_slope", "red_light", "hex_collapse", "bullet_duel", "jump_seven", "laser_grid", "bomb_pass", "king_hill", "card_24", "wall_dash"];

function pickThreeGames() {
    const sel = (typeof document !== "undefined" && document.getElementById("first-game-select"))
        ? document.getElementById("first-game-select").value
        : "random";
    const r1 = (sel && sel !== "random" && ALL_GAMES.includes(sel))
        ? sel
        : R1_POOL[Math.floor(Math.random() * R1_POOL.length)];
    const r3Cands = R3_POOL.filter(g => g !== r1);
    const r3 = r3Cands[Math.floor(Math.random() * r3Cands.length)];
    const r2Cands = ALL_GAMES.filter(g => g !== r1 && g !== r3);
    const r2 = r2Cands[Math.floor(Math.random() * r2Cands.length)];
    return [r1, r2, r3];
}
const ROUND_TARGETS = [15, 7, 1]; // 30 -> 15 -> 7 -> 1 冠軍

const matchState = {
    running: false,
    roundIdx: 0,
    roundSeed: 1,
    gameOrder: ["tile_fall", "red_light", "obstacle_race"],
    currentGame: null,
    targetQualify: 15,
    phase: "idle",          // idle | playing | waiting（等房主結算）| between
    startAtLocal: 0,
    cdN: null,
    goShown: false,
    settledRound: -1,
    fallbackTimer: null,
    roundClock: 0,
    actors: [],
    myActor: null,
    spectateActor: null,
    tiles: [],
    tileSubRound: 0,
    tileQuestion: null,
    tileTimer: 0,
    tileState: "choose",
    rlPhase: "green",
    rlTimer: 0,
    rlCount: 0,
    rlQuestion: null,
    rlDollHead: null,
    rlEyeMat: null,
    raceHammers: [],
    raceGates: [],
    raceCrown: null,
    gateHudKey: "",
    hsWalls: [],
    hsGhosts: [],
    hsTimer: 0,
    hsRaged: false,
    hsCageMesh: null,
    hsBeaconMesh: null,
    hsQuizActive: false,
    hsQuizQ: null,
    hsQuizTimer: 0,
    hsQuizInput: "",
    hsQuizCount: 0,
    hsHudKey: "",
    jsWave: 0,
    jsTimer: 0,
    jsDur: 4.2,
    jsQuestion: null,
    jsTurnMode: false,
    jsTurnIdx: 0,
    jsTargetUid: null,
    jsRopeGroup: null,
    jsSpotMesh: null,
    jsFlyers: [],
    lgWave: 0,
    lgPhase: "warn",
    lgTimer: 0,
    lgDur: 4.5,
    lgWaveObj: null,
    lgCells: [],
    lgHudKey: "",
    lgFlyers: [],
    tugTimer: 45,
    tugRopeOffset: 0,
    tugRedGroup: null,
    tugBlueGroup: null,
    tugRopeGroup: null,
    tugKnot: null,
    tugGears: [],
    tugGearTimer: 0,
    tugGearSeq: 0,
    tugQuestion: null,
    tugQIdx: 0,
    tugCombo: 0,
    tugCooldown: 0,
    tugWinner: null,
    tugSettleDelay: 0,
    tugHudKey: "",
    tugFallers: [],
    bdWave: 0,
    bdPhase: "choose",
    bdTimer: 0,
    bdDur: 5.2,
    bdQuestion: null,
    bdMyChoice: null,
    bdFxMap: {},
    bdShots: [],
    bdFlyers: [],
    bdHudKey: "",
    mgWave: 0,
    mgPhase: "spin",
    mgTimer: 0,
    mgDur: 3.2,
    mgQuestion: null,
    mgCarousel: null,
    mgRooms: [],
    mgHudKey: "",
    mgFlyers: [],
    hxTimer: 55,
    hxRuleTimer: 7.5,
    hxWave: 0,
    hxRule: null,
    hxTiles: [],
    hxTexCache: {},
    hxSharedGeo: null,
    hxHudKey: "",
    bpWave: 0,
    bpTimer: 11.0,
    bpDur: 11.0,
    bpQuestion: null,
    bpQuizCd: 0,
    bpPillars: [],
    bpPads: [],
    bpArcs: [],
    bpFlyers: [],
    bpHudKey: "",
    wdWave: 0,
    wdTimer: 0,
    wdWalls: [],
    wdQuestion: null,
    wdHudKey: "",
    wdFlyers: [],
    bsWave: 0,
    bsTimer: 0,
    bsWaveObj: null,
    bsBoulders: [],
    bsHudKey: "",
    bsCrown: null,
    bsBoulderGeo: null,
    bsBoulderMat: null,
    khTimer: 55,
    khWaveTimer: 9.0,
    khWave: 0,
    khQuestion: null,
    khZones: [],
    khSummitMesh: null,
    khHudKey: "",
    msTimer: 55,
    msWave: 0,
    msRuleTimer: 14,
    msRule: null,
    msRedScore: 0,
    msBlueScore: 0,
    msWinner: null,
    msBalls: [],
    msBallGeo: null,
    msBallSeq: 0,
    msHudKey: "",
    c24Target: null,
    c24Cards: [],
    c24CardGeo: null,
    c24TexCache: {},
    c24HudKey: "",
    bumpFxRings: [],
    lastTickSec: -1
};

function randomBotColorAndName(i) {
    return { name: BOT_NAMES[i % BOT_NAMES.length], color: BOT_COLORS[i % BOT_COLORS.length] };
}

function createActor(uid, name, color, isMe, isRemoteHuman, hatId, charId) {
    const reqChar = charId || "bean";
    const mesh = createBeanMesh(color, name, isMe, hatId || "none", reqChar);
    const actualChar = (mesh && mesh.userData && mesh.userData.rig && mesh.userData.rig.charId) || "bean";
    actorsGroup.add(mesh);
    return {
        uid, name, color, hatId: hatId || "none", charId: actualChar, desiredCharId: reqChar,
        isMe, isRemoteHuman,
        isBot: !isMe && !isRemoteHuman,
        mesh,
        x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0,
        onGround: true,
        lastDirX: 0, lastDirZ: -1,
        alive: true, qualified: false, qt: 0, eliminatedThisMatch: false,
        boostTimer: 0, stunTimer: 0,
        hsFrozenTimer: 0, hsPadCd: 0, hsPortalCd: 0, iceMesh: null,
        bumpCd: 0, bumpDashTimer: 0, bumpHitShield: 0, botBumpCd: 4.5 + Math.random() * 5,
        jumpedDuringRed: false,
        rng: null, aiSkill: 0.7,
        aiTargetX: 0, aiTargetZ: 0, aiDecisionTile: 0,
        aiRedFail: false, gateOk: [], hammerMiss: [],
        redPenalized: false, aiDelay: 0, tCorrect: 0, tTime: 0, tileEnterT: null
    };
}

function swapActorVisual(a, charId) {
    if (!a || !a.mesh) return;
    const oldMesh = a.mesh;
    const px = oldMesh.position ? oldMesh.position.x : a.x;
    const py = oldMesh.position ? oldMesh.position.y : a.y;
    const pz = oldMesh.position ? oldMesh.position.z : a.z;
    const rx = oldMesh.rotation ? oldMesh.rotation.x : 0;
    const ry = oldMesh.rotation ? oldMesh.rotation.y : 0;
    const rz = oldMesh.rotation ? oldMesh.rotation.z : 0;
    const vis = oldMesh.visible !== false;

    const iceMesh = a.iceMesh;
    const bombMesh = a.bombMesh;
    const tugRing = oldMesh.getObjectByName && oldMesh.getObjectByName("tugRing");
    if (iceMesh && typeof oldMesh.remove === "function") oldMesh.remove(iceMesh);
    if (bombMesh && typeof oldMesh.remove === "function") oldMesh.remove(bombMesh);
    if (tugRing && typeof oldMesh.remove === "function") oldMesh.remove(tugRing);

    const newMesh = createBeanMesh(a.color, a.name, a.isMe, a.hatId || "none", charId);
    if (iceMesh) newMesh.add(iceMesh);
    if (bombMesh) newMesh.add(bombMesh);
    if (tugRing) newMesh.add(tugRing);
    if (newMesh.position && newMesh.position.set) newMesh.position.set(px, py, pz);
    if (newMesh.rotation && newMesh.rotation.set) newMesh.rotation.set(rx, ry, rz);
    newMesh.visible = vis;

    actorsGroup.remove(oldMesh);
    disposeObject(oldMesh);
    actorsGroup.add(newMesh);
    a.mesh = newMesh;
    a.charId = (newMesh.userData && newMesh.userData.rig && newMesh.userData.rig.charId) || "bean";
}

// ==================== 角色互相碰撞與主動衝撞推人（Stumble Guys 手感） ====================
const BUMP_COOLDOWN_SEC = 3.5;
const BUMP_PUSH_DIST = 1.18;
const BUMP_REACH = 2.65;

function isBumpEnabledGame(g) {
    return g === "tile_fall" || g === "red_light" || g === "obstacle_race" ||
           g === "hide_seek" || g === "laser_grid" || g === "mingle_spin" || g === "hex_collapse" ||
           g === "bomb_pass" || g === "wall_dash" || g === "boulder_slope" ||
           g === "king_hill" || g === "math_soccer" || g === "card_24";
}

function ensureIceMesh(a) {
    if (!a || !a.mesh || a.iceMesh || typeof THREE.BoxGeometry !== "function") return;
    const geo = new THREE.BoxGeometry(1.35, 1.95, 1.35);
    const mat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.48 });
    const m = new THREE.Mesh(geo, mat);
    m.position.set(0, 0.95, 0);
    m.visible = false;
    a.mesh.add(m);
    a.iceMesh = m;
}

function applyFreezeToActor(target, sec) {
    if (!target || !target.alive || target.qualified) return;
    target.hsFrozenTimer = Math.max(target.hsFrozenTimer || 0, sec || 3.0);
    target.vx = 0;
    target.vz = 0;
    ensureIceMesh(target);
    if (target.iceMesh) target.iceMesh.visible = true;
    spawnBumpRing(target.x, target.y + 0.55, target.z, 0x38bdf8);
}

function spawnBumpRing(x, y, z, color) {
    if (!arenaGroup || !THREE) return;
    const geo = new THREE.RingGeometry(0.35, 0.72, 20);
    const mat = new THREE.MeshBasicMaterial({ color: color || 0xffd166, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, Math.max(0.15, y), z);
    arenaGroup.add(mesh);
    matchState.bumpFxRings.push({ mesh, t: 0, dur: 0.34 });
}

function applyBumpImpulseToActor(target, ix, iz) {
    if (!target || !target.alive || target.qualified) return;
    target.vx = ix;
    target.vz = iz;
    target.vy = Math.max(target.vy || 0, 7.2);
    target.onGround = false;
    target.stunTimer = Math.max(target.stunTimer || 0, 0.72);
    target.bumpHitShield = 0.75;
    spawnBumpRing(target.x, target.y + 0.55, target.z, 0xff6b9d);
}

function applyIncomingBump(fromName, ix, iz, freeze) {
    const me = matchState.myActor;
    if (!me || !me.alive || me.qualified || !isBumpEnabledGame(matchState.currentGame)) return;
    if (freeze && matchState.currentGame === "hide_seek") {
        applyFreezeToActor(me, 3.0);
        forceSync = true;
        RoyaleSFX.zap();
        showBanner(`❄️ 被 ${escapeHtml(fromName)} 凍結 3 秒！快逃！`, 1100);
        return;
    }
    if (freeze && matchState.currentGame === "bomb_pass") {
        if (!me.bpHasBomb && (me.bpImmunity || 0) <= 0) {
            me.bpHasBomb = true;
            me.bpPassCd = 0.45;
            ensureBombMesh(me);
            if (me.bombMesh) me.bombMesh.visible = true;
            forceSync = true;
            RoyaleSFX.shatter();
            showBanner(`💣 ${escapeHtml(fromName)} 把炸彈塞給你啦！快甩鍋！`, 1400);
            updateBombHud(true);
        }
        applyBumpImpulseToActor(me, ix * 0.65, iz * 0.65);
        return;
    }
    if (matchState.currentGame === "card_24" && me.c24Cards && me.c24Cards.length > 0) {
        const dropped = me.c24Cards.pop();
        applyBumpImpulseToActor(me, ix, iz);
        forceSync = true;
        RoyaleSFX.zap();
        updateCard24Hud(true);
        showBanner(`🃏 被 ${escapeHtml(fromName)} 撞飛！掉了【${dropped}】號牌！`, 1100);
        return;
    }
    applyBumpImpulseToActor(me, ix, iz);
    forceSync = true;
    RoyaleSFX.bump();
    showBanner(`💥 被 ${escapeHtml(fromName)} 撞飛！`, 850);
}

function sendBumpEventBatch(targets, fromName, freeze) {
    if (!isOnlineRoom || !targets || !targets.length) return;
    if (cfWs && cfWs.readyState === WebSocket.OPEN) {
        sendCfMsg({ type: "bump", targets: targets.slice(0, 4), freeze: freeze ? 1 : 0, ri: matchState.roundIdx });
        return;
    }
    if (hitsRef) {
        targets.slice(0, 4).forEach(t => {
            hitsRef.child(t.uid).push({
                fromUid: myUid, fromName: fromName || PLAYER_NAME,
                ix: r1(t.ix), iz: r1(t.iz), freeze: freeze ? 1 : 0, ri: matchState.roundIdx, at: Date.now()
            }).catch(() => {});
        });
    }
}

function sendBumpEvent(targetUid, ix, iz, fromName, freeze) {
    if (!targetUid) return;
    sendBumpEventBatch([{ uid: targetUid, ix: r1(ix), iz: r1(iz) }], fromName, freeze);
}

function performBump(attacker) {
    if (!attacker || !attacker.alive || attacker.qualified || attacker.hsTrapped) return false;
    if (!isBumpEnabledGame(matchState.currentGame)) return false;
    if ((attacker.bumpCd || 0) > 0 || (attacker.stunTimer || 0) > 0 || (attacker.hsFrozenTimer || 0) > 0) return false;
    const isFreezeHit = matchState.currentGame === "hide_seek" && Boolean(matchState.hsFreezeMode);
    const isBombPassHit = matchState.currentGame === "bomb_pass" && Boolean(attacker.bpHasBomb) && (attacker.bpPassCd || 0) <= 0;
    const dx = attacker.lastDirX || 0;
    const dz = attacker.lastDirZ || -1;
    const dl = Math.hypot(dx, dz) || 1;
    const ndx = dx / dl, ndz = dz / dl;

    attacker.bumpCd = BUMP_COOLDOWN_SEC;
    attacker.bumpDashTimer = 0.16;
    attacker.vx = ndx * 16.5;
    attacker.vz = ndz * 16.5;
    spawnBumpRing(attacker.x + ndx * 0.65, attacker.y + 0.55, attacker.z + ndz * 0.65, isFreezeHit ? 0x38bdf8 : 0xffd166);
    if (attacker.isMe) {
        RoyaleSFX[isFreezeHit ? "zap" : "bump"]();
        forceSync = true;
    }

    if (matchState.currentGame === "math_soccer") {
        for (const b of (matchState.msBalls || [])) {
            const bx = b.x - attacker.x, bz = b.z - attacker.z;
            if (Math.hypot(bx, bz) <= 3.6) {
                b.vx += ndx * 23;
                b.vz += ndz * 23;
                attacker.msKicks = (attacker.msKicks || 0) + 1;
                spawnBumpRing(b.x, 0.5, b.z, 0x4ade80);
                if (attacker.isMe) { RoyaleSFX.smash(); showBanner("⚽ 大力射門！", 650); }
            }
        }
    }

    let hitCount = 0;
    const remoteTargets = [];
    for (const target of matchState.actors) {
        if (target === attacker || !target.alive || target.qualified || target.hsTrapped) continue;
        if (Math.abs(target.y - attacker.y) > 1.7) continue;
        const tx = target.x - attacker.x, tz = target.z - attacker.z;
        const d = Math.hypot(tx, tz);
        if (d > BUMP_REACH || d < 0.001) continue;
        const nx = tx / d, nz = tz / d;
        // 前方 200° 錐形或極近距離皆可撞飛／凍結
        if (d > 1.15 && (nx * ndx + nz * ndz) < -0.15) continue;
        const ix = nx * 21.0, iz = nz * 21.0;
        hitCount++;
        if (target.isRemoteHuman) {
            if (attacker.isMe && remoteTargets.length < 4) {
                if (isBombPassHit && attacker.bpHasBomb && !target.bpHasBomb && (target.bpImmunity || 0) <= 0) {
                    transferBomb(attacker, target, true);
                    showBanner(`💣 把炸彈撞給了 ${escapeHtml(target.name)}！快跑！`, 1050);
                } else {
                    remoteTargets.push({ uid: target.uid, ix: r1(ix), iz: r1(iz) });
                    if (isFreezeHit) {
                        applyFreezeToActor(target, 3.0);
                    } else {
                        spawnBumpRing(target.x, target.y + 0.55, target.z, 0xff6b9d);
                    }
                    if (hitCount === 1) {
                        showBanner(isFreezeHit ? `❄️ 冰封了 ${escapeHtml(target.name)} 3 秒！` : `💥 撞飛了 ${escapeHtml(target.name)}！`, 850);
                    }
                }
            }
        } else {
            if (isBombPassHit && attacker.bpHasBomb && !target.bpHasBomb && (target.bpImmunity || 0) <= 0) {
                transferBomb(attacker, target, false);
                if (attacker.isMe && hitCount === 1) {
                    showBanner(`💣 把炸彈撞給了 ${escapeHtml(target.name)}！快跑！`, 1050);
                }
            } else if (isFreezeHit) {
                applyFreezeToActor(target, 3.0);
                if (attacker.isMe && hitCount === 1) {
                    showBanner(`❄️ 冰封了 ${escapeHtml(target.name)} 3 秒！`, 850);
                }
            } else {
                applyBumpImpulseToActor(target, ix, iz);
                if (matchState.currentGame === "card_24" && target.c24Cards && target.c24Cards.length > 0) {
                    const dropped = target.c24Cards.pop();
                    if (attacker.isMe && hitCount === 1) {
                        showBanner(`🃏 撞掉 ${escapeHtml(target.name)} 的【${dropped}】號牌！`, 950);
                    }
                } else if (attacker.isMe && hitCount === 1) {
                    showBanner(`💥 撞飛了 ${escapeHtml(target.name)}！`, 800);
                }
            }
        }
    }
    if (attacker.isMe && remoteTargets.length > 0) {
        sendBumpEventBatch(remoteTargets, attacker.name, isFreezeHit);
        if (remoteTargets.length > 1) {
            showBanner(isFreezeHit ? `❄️ 一口氣冰封了 ${remoteTargets.length} 位同學！` : `💥 一口氣撞飛了 ${remoteTargets.length} 位同學！`, 950);
        }
    }
    return true;
}

function resolveActorCollisions(dt) {
    if (!isBumpEnabledGame(matchState.currentGame)) return;
    const list = matchState.actors;
    const minDist = BUMP_PUSH_DIST;
    for (let i = 0; i < list.length; i++) {
        const a = list[i];
        if (!a.alive || a.qualified || a.hsTrapped) continue;
        for (let j = i + 1; j < list.length; j++) {
            const b = list[j];
            if (!b.alive || b.qualified || b.hsTrapped) continue;
            if (Math.abs(a.y - b.y) > 1.35) continue;
            let dx = b.x - a.x, dz = b.z - a.z;
            let d = Math.hypot(dx, dz);
            if (d >= minDist) continue;
            if (d < 0.001) { dx = 1; dz = 0; d = 1; }
            const nx = dx / d, nz = dz / d;
            const overlap = minDist - d;
            const colScale = matchState.currentGame === "boulder_slope" ? 0.45 : 1.0;
            const push = overlap * Math.min(1, 0.72 + dt * 5) * colScale;
            // 遠端真人不在此覆寫位置，改由本機／Bot 主動讓開，避免視覺抖動
            if (!a.isRemoteHuman && !b.isRemoteHuman) {
                a.x -= nx * push * 0.5; a.z -= nz * push * 0.5;
                b.x += nx * push * 0.5; b.z += nz * push * 0.5;
                a.x -= nx * 1.1 * colScale * dt; a.z -= nz * 1.1 * colScale * dt;
                b.x += nx * 1.1 * colScale * dt; b.z += nz * 1.1 * colScale * dt;
            } else if (!a.isRemoteHuman) {
                a.x -= nx * push; a.z -= nz * push;
            } else if (!b.isRemoteHuman) {
                b.x += nx * push; b.z += nz * push;
            }
        }
    }
}

function updateBumpFxAndUi(dt) {
    for (let i = matchState.bumpFxRings.length - 1; i >= 0; i--) {
        const fx = matchState.bumpFxRings[i];
        fx.t += dt;
        const p = fx.t / fx.dur;
        if (p >= 1) {
            if (fx.mesh.parent) fx.mesh.parent.remove(fx.mesh);
            if (fx.mesh.geometry) fx.mesh.geometry.dispose();
            if (fx.mesh.material) fx.mesh.material.dispose();
            matchState.bumpFxRings.splice(i, 1);
            continue;
        }
        const sc = 1 + p * 2.5;
        fx.mesh.scale.set(sc, sc, 1);
        fx.mesh.material.opacity = (1 - p) * 0.92;
    }
    const bbtn = $("bump-btn");
    const me = matchState.myActor;
    if (bbtn && me) {
        const enabled = isBumpEnabledGame(matchState.currentGame) && me.alive && !me.qualified;
        bbtn.style.display = enabled ? "block" : "none";
        if (enabled) {
            const cd = Math.ceil(me.bumpCd || 0);
            if (cd > 0) {
                bbtn.classList.add("cooling");
                bbtn.textContent = `${cd}s`;
            } else {
                bbtn.classList.remove("cooling");
                if (matchState.currentGame === "bomb_pass" && me.bpHasBomb) bbtn.textContent = "💣 傳";
                else if (matchState.currentGame === "math_soccer") bbtn.textContent = "⚽ 射";
                else if (matchState.currentGame === "card_24") bbtn.textContent = "🃏 搶";
                else bbtn.textContent = (matchState.currentGame === "hide_seek" && matchState.hsFreezeMode) ? "❄️ 凍" : "💥 撞";
            }
        }
    }
}

function startSoloMatch() {
    if (window.ROYALE_INVITE_ONLY) {
        $("lobby-hint").textContent = "🔒 目前為老師邀請封測模式，僅可加入老師開啟的房間！";
        return;
    }
    RoyaleSFX.unlock();
    detachRoom();
    const order = pickThreeGames();
    startMatchWithOrder(order, [myUid], randomSeed(), null);
}

// humanUids 的順序由房主決定，所有裝置用同一順序建立角色 → 起跑位置與 Bot 完全一致
function startMatchWithOrder(order, humanUids, seed, startAtServer, initialRoundIdx) {
    $("lobby-overlay").classList.add("hidden");
    $("round-overlay").classList.add("hidden");
    $("hud").classList.add("show");
    setSpectateBarVisible(false);

    // 回合開始時讀取玩家確認暱稱並套用年級課題設定
    const confirmedName = getPlayerName();
    applyActiveSettingsToEngine(isOnlineRoom && roomMeta && roomMeta.settings ? roomMeta.settings : matchSettings);
    matchState.myQuizLog = [];
    matchState.totalRounds = Math.max(1, Math.min(3, Number((isOnlineRoom && roomMeta && roomMeta.settings ? roomMeta.settings.rounds : matchSettings.rounds) || 3)));
    const initR = Math.max(0, Math.min(matchState.totalRounds - 1, Number(initialRoundIdx) || 0));
    clearGroup(actorsGroup);
    matchState.actors = [];
    matchState.myActor = null;
    matchState.spectateActor = null;
    matchState.running = true;
    matchState.gameOrder = order;
    matchState.roundIdx = initR;

    lobbyPreviewGroup.visible = false;
    if (lobbyPreviewActive) toggleSkinPreview();
    const neededChars = new Set();
    const botCharPool = new Set(["bean"]);
    ROYALE_CHARS.forEach(c => {
        if (c.id !== "bean" && RoyaleModelLoader.has("char_" + c.id)) botCharPool.add(c.id);
    });
    humanUids.forEach(uid => {
        const rp = remotePlayersMeta[uid] || {};
        if (uid === myUid) {
            const cId = mySkin.char || "bean";
            if (cId !== "bean") {
                botCharPool.add(cId);
                if (!RoyaleModelLoader.has("char_" + cId)) neededChars.add(cId);
            }
            const me = createActor(uid, confirmedName, mySkin.color, true, false, mySkin.hat, cId);
            if (initR > 0 && rp.alive === false) { me.alive = false; me.eliminatedThisMatch = true; }
            matchState.actors.push(me);
            matchState.myActor = me;
        } else {
            const sk = unpackSkin(rp.color);
            if (sk.char !== "bean") {
                botCharPool.add(sk.char);
                if (!RoyaleModelLoader.has("char_" + sk.char)) neededChars.add(sk.char);
            }
            const rem = createActor(uid, rp.name || "同學", sk.color, false, true, sk.hat, sk.char);
            if (initR > 0 && rp.alive === false) { rem.alive = false; rem.eliminatedThisMatch = true; }
            matchState.actors.push(rem);
        }
    });
    const botCharArr = Array.from(botCharPool);
    let bIdx = 0;
    const prevTarget = initR > 0 ? (ROUND_TARGETS[initR - 1] || 30) : 30;
    while (matchState.actors.length < 30) {
        const b = randomBotColorAndName(bIdx);
        const botHash = hashStr("bot_" + bIdx);
        const botHat = ROYALE_HATS[botHash % ROYALE_HATS.length].id;
        const botChar = botCharArr[(botHash >>> 3) % botCharArr.length] || "bean";
        const bot = createActor("bot_" + bIdx, b.name, b.color, false, false, botHat, botChar);
        if (initR > 0 && matchState.actors.length >= prevTarget) { bot.alive = false; bot.eliminatedThisMatch = true; }
        matchState.actors.push(bot);
        bIdx++;
    }
    const matchActorsRef = matchState.actors;
    neededChars.forEach(cid => {
        ensureCharModel(cid).then(ok => {
            if (!ok || !matchState.running || matchState.actors !== matchActorsRef) return;
            matchState.actors.forEach(a => {
                if (a.desiredCharId === cid && a.charId !== cid) swapActorVisual(a, cid);
            });
        });
    });
    startRound(initR, seed, startAtServer);
    if (initR > 0 && matchState.myActor && matchState.myActor.eliminatedThisMatch) {
        switchSpectateTarget();
        setSpectateBarVisible(true);
    }
}

function startRound(idx, seed, startAtServer) {
    clearTimeout(matchState.fallbackTimer);
    clearTimeout(hostAdvanceTimer);
    matchState.roundIdx = idx;
    matchState.currentGame = matchState.gameOrder[idx];
    const totalR = matchState.totalRounds || 3;
    const alivePoolCount = Math.max(1, matchState.actors.filter(a => !a.eliminatedThisMatch).length);
    matchState.targetQualify = idx >= totalR - 1 ? 1 : Math.min(ROUND_TARGETS[idx] || 1, Math.max(1, alivePoolCount - 1));
    matchState.roundSeed = seed || randomSeed();
    matchState.startAtLocal = startAtServer ? (startAtServer - serverOffset) : (Date.now() + 3400);
    camYaw = 0;
    matchState.hsPulseTimer = 15.0;
    matchState.cdN = null;
    matchState.goShown = false;
    matchState.settledRound = -1;
    matchState.phase = "playing";
    matchState.roundClock = 0;
    matchState.lastTickSec = -1;
    matchState.rlCount = 0;
    matchState.gateHudKey = "";
    clearGroup(arenaGroup);
    matchState.tiles = [];
    matchState.bridgeMeshes = [];
    matchState.bgFloaters = [];
    matchState.raceHammers = [];
    matchState.raceGates = [];
    matchState.raceCrown = null;
    matchState.rlDollHead = null;
    matchState.rlLasers = null;
    matchState.hsWalls = [];
    matchState.hsBoostPads = [];
    matchState.hsPortals = [];
    matchState.hsFreezeMode = false;
    matchState.hsRaged = false;
    matchState.hsGhosts = [];
    matchState.hsCageMesh = null;
    matchState.hsBeaconMesh = null;
    matchState.hsQuizActive = false;
    matchState.hsQuizQ = null;
    matchState.hsQuizInput = "";
    matchState.hsQuizCount = 0;
    matchState.hsHudKey = "";
    matchState.jsWave = 0;
    matchState.jsTimer = 0;
    matchState.jsQuestion = null;
    matchState.jsTurnMode = false;
    matchState.jsTurnIdx = 0;
    matchState.jsTargetUid = null;
    matchState.jsRopeGroup = null;
    matchState.jsSpotMesh = null;
    matchState.jsFlyers = [];
    matchState.lgWave = 0;
    matchState.lgPhase = "warn";
    matchState.lgTimer = 0;
    matchState.lgWaveObj = null;
    matchState.lgCells = [];
    matchState.lgHudKey = "";
    matchState.lgFlyers = [];
    matchState.tugTimer = 45;
    matchState.tugRopeOffset = 0;
    matchState.tugRedGroup = null;
    matchState.tugBlueGroup = null;
    matchState.tugRopeGroup = null;
    matchState.tugKnot = null;
    matchState.tugGears = [];
    matchState.tugGearTimer = 2.0;
    matchState.tugGearSeq = 0;
    matchState.tugQuestion = null;
    matchState.tugQIdx = 0;
    matchState.tugCombo = 0;
    matchState.tugCooldown = 0;
    matchState.tugWinner = null;
    matchState.tugSettleDelay = 0;
    matchState.tugHudKey = "";
    matchState.tugFallers = [];
    matchState.bdWave = 0;
    matchState.bdPhase = "choose";
    matchState.bdTimer = 0;
    matchState.bdDur = 5.2;
    matchState.bdQuestion = null;
    matchState.bdMyChoice = null;
    matchState.bdFxMap = {};
    matchState.bdShots = [];
    matchState.bdFlyers = [];
    matchState.bdHudKey = "";
    if (matchState.bdShotAssets) {
        try {
            matchState.bdShotAssets.geoS.dispose();
            matchState.bdShotAssets.geoL.dispose();
            matchState.bdShotAssets.matS.dispose();
            matchState.bdShotAssets.matL.dispose();
        } catch (e) {}
        matchState.bdShotAssets = null;
    }
    if (matchState.hxSharedGeo) {
        try { matchState.hxSharedGeo.dispose(); } catch (e) {}
        matchState.hxSharedGeo = null;
    }
    if (matchState.hxTexCache) {
        Object.values(matchState.hxTexCache).forEach(tx => { try { tx.dispose(); } catch (e) {} });
        matchState.hxTexCache = {};
    }
    if (matchState.bsBoulderGeo) { try { matchState.bsBoulderGeo.dispose(); } catch (e) {} matchState.bsBoulderGeo = null; }
    if (matchState.bsBoulderMat) { try { matchState.bsBoulderMat.dispose(); } catch (e) {} matchState.bsBoulderMat = null; }
    if (matchState.msBallGeo) { try { matchState.msBallGeo.dispose(); } catch (e) {} matchState.msBallGeo = null; }
    if (matchState.c24CardGeo) { try { matchState.c24CardGeo.dispose(); } catch (e) {} matchState.c24CardGeo = null; }
    if (matchState.c24TexCache) {
        Object.values(matchState.c24TexCache).forEach(tx => { try { tx.dispose(); } catch (e) {} });
        matchState.c24TexCache = {};
    }
    matchState.khTimer = 55;
    matchState.khWaveTimer = 9.0;
    matchState.khWave = 0;
    matchState.khQuestion = null;
    matchState.khZones = [];
    matchState.khSummitMesh = null;
    matchState.khHudKey = "";
    matchState.msTimer = 55;
    matchState.msWave = 0;
    matchState.msRuleTimer = 14;
    matchState.msRule = null;
    matchState.msRedScore = 0;
    matchState.msBlueScore = 0;
    matchState.msWinner = null;
    matchState.msBalls = [];
    matchState.msBallSeq = 0;
    matchState.msHudKey = "";
    matchState.c24Target = null;
    matchState.c24Cards = [];
    matchState.c24HudKey = "";
    matchState.bpWave = 0;
    matchState.bpTimer = 11.0;
    matchState.bpDur = 11.0;
    matchState.bpQuestion = null;
    matchState.bpQuizCd = 0;
    matchState.bpPillars = [];
    matchState.bpPads = [];
    matchState.bpArcs = [];
    matchState.bpFlyers = [];
    matchState.bpHudKey = "";
    matchState.wdWave = 0;
    matchState.wdTimer = 0;
    matchState.wdWalls = [];
    matchState.wdQuestion = null;
    matchState.wdHudKey = "";
    matchState.wdFlyers = [];
    matchState.bsWave = 0;
    matchState.bsTimer = 0;
    matchState.bsWaveObj = null;
    matchState.bsBoulders = [];
    matchState.bsHudKey = "";
    matchState.bsCrown = null;
    matchState.mgWave = 0;
    matchState.mgPhase = "spin";
    matchState.mgTimer = 0;
    matchState.mgQuestion = null;
    matchState.mgCarousel = null;
    matchState.mgRooms = [];
    matchState.mgHudKey = "";
    matchState.mgFlyers = [];
    matchState.hxTimer = 55;
    matchState.hxRuleTimer = 7.5;
    matchState.hxWave = 0;
    matchState.hxRule = null;
    matchState.hxTiles = [];
    matchState.hxHudKey = "";
    (matchState.bumpFxRings || []).forEach(fx => {
        if (fx.mesh && fx.mesh.parent) fx.mesh.parent.remove(fx.mesh);
        if (fx.mesh && fx.mesh.geometry) fx.mesh.geometry.dispose();
        if (fx.mesh && fx.mesh.material) fx.mesh.material.dispose();
    });
    matchState.bumpFxRings = [];
    closeHideSeekQuiz();

    const active = matchState.actors.filter(a => !a.eliminatedThisMatch);
    active.forEach((a, i) => {
        a.alive = true; a.qualified = false; a.qt = 0;
        a.vx = 0; a.vy = 0; a.vz = 0;
        a.onGround = true;
        a.lastDirX = 0; a.lastDirZ = -1;
        a.boostTimer = 0; a.stunTimer = 0;
        a.hsFrozenTimer = 0; a.hsPadCd = 0; a.hsPortalCd = 0;
        if (a.iceMesh) a.iceMesh.visible = false;
        a.bpHasBomb = false; a.bpImmunity = 0; a.bpPassCd = 0; a.bpSurvivedWaves = 0;
        if (a.bombMesh) a.bombMesh.visible = false;
        a.wdSurvivedWaves = 0;
        a.bsCheckpointZ = 4; a.bsCpIdx = 0;
        a.khScore = 0; a.khCharged = false;
        a.msTeam = null; a.msKicks = 0;
        a.c24Cards = []; a.c24PickCd = 0;
        a.bumpCd = 0; a.bumpDashTimer = 0; a.bumpHitShield = 0;
        a.botBumpCd = 4 + Math.random() * 5;
        a.mesh.rotation.z = 0;
        a.mesh.visible = true;
        const oldRing = a.mesh.getObjectByName && a.mesh.getObjectByName("tugRing");
        if (oldRing) a.mesh.remove(oldRing);
        if (a.isBot) {
            a.rng = ROYALE_Q.makeRng((hashStr(a.uid) ^ matchState.roundSeed ^ (idx * 40503)) >>> 0);
            const rawSkill = 0.44 + a.rng() * 0.34 + activeAiSkillOffset();
            a.aiSkill = Math.max(0.22, Math.min(0.92, rawSkill));
        }
        const row = Math.floor(i / 6), col = i % 6;
        a.x = (col - 2.5) * 2.1;
        a.y = 0.2;
        a.z = row * 2.1;
        a.mesh.position.set(a.x, a.y, a.z);
    });
    matchState.actors.filter(a => a.eliminatedThisMatch).forEach(a => { a.mesh.visible = false; });

    $("round-overlay").classList.add("hidden");
    const gm = GAME_META[matchState.currentGame];
    $("hud-round").textContent = `Round ${idx + 1}/${matchState.totalRounds || 3} · ${gm.icon} ${currentLang === "zh" ? gm.name : gm.en}`;
    const rc = $("hud-rule-card");
    if (rc) {
        rc.innerHTML = `<strong style="color:#ffd166;">${gm.icon} ${escapeHtml(currentLang === "zh" ? gm.name : gm.en)}</strong> — ${escapeHtml(gm.goal || "")}<br><span style="font-size:12px;color:#93c5fd;">🎮 ${escapeHtml(gm.ctrl || "")}</span>`;
        rc.classList.add("show");
    }
    if ($("hud-q-box")) $("hud-q-box").style.display = "block";

    if (matchState.currentGame === "tile_fall") buildTileFall();
    else if (matchState.currentGame === "red_light") buildRedLight();
    else if (matchState.currentGame === "hide_seek") buildHideSeek();
    else if (matchState.currentGame === "jump_seven") buildJumpSeven();
    else if (matchState.currentGame === "laser_grid") buildLaserGrid();
    else if (matchState.currentGame === "tug_of_war") buildTugOfWar();
    else if (matchState.currentGame === "bullet_duel") buildBulletDuel();
    else if (matchState.currentGame === "mingle_spin") buildMingleSpin();
    else if (matchState.currentGame === "hex_collapse") buildHexCollapse();
    else if (matchState.currentGame === "bomb_pass") buildBombPass();
    else if (matchState.currentGame === "wall_dash") buildWallDash();
    else if (matchState.currentGame === "boulder_slope") buildBoulderSlope();
    else if (matchState.currentGame === "king_hill") buildKingHill();
    else if (matchState.currentGame === "math_soccer") buildMathSoccer();
    else if (matchState.currentGame === "card_24") buildCard24();
    else buildObstacleRace();

    // 回合開始時重設自己的線上狀態並啟動背景結算心跳
    const me = matchState.myActor;
    if (isOnlineRoom && me) {
        const initState = { alive: !me.eliminatedThisMatch, qualified: false, qt: 0, tp: 0, ba: "", jw: 0, sc: 0, tr: 0, ri: idx, x: r1(me.x), y: r1(me.y), z: r1(me.z), vx: 0, vz: 0 };
        if (cfWs && cfWs.readyState === WebSocket.OPEN) {
            sendCfMsg({ type: "state", ...initState });
        } else if (playersRef) {
            playersRef.child(myUid).update(initState).catch(() => {});
        }
    }
    startRoundHeartbeat();
    updateAliveHud();

    // 已被淘汰的同學：自動切換觀戰視角
    if (me && me.eliminatedThisMatch) {
        matchState.spectateActor = null;
        switchSpectateTarget();
        setSpectateBarVisible(true);
    } else {
        setSpectateBarVisible(false);
    }
}

// -------------------- 關卡 1：🟦 真相玻璃橋 (tile_fall) --------------------
function buildTileFall() {
    scene.background = new THREE.Color(0x2b2563);
    scene.fog = new THREE.Fog(0x3a2f75, 45, 165);

    // 天空派對漸層穹頂＋星光背景
    const skyTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0.0, "#191647");
        grad.addColorStop(0.38, "#38439e");
        grad.addColorStop(0.68, "#59a8e6");
        grad.addColorStop(0.86, "#ffb69e");
        grad.addColorStop(1.0, "#ffd6a5");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        const sRng = ROYALE_Q.makeRng((matchState.roundSeed + 313) >>> 0);
        for (let i = 0; i < 65; i++) {
            const sx = sRng() * w, sy = sRng() * h * 0.5;
            const sr = 0.8 + sRng() * 1.8;
            ctx.fillStyle = `rgba(255,255,255,${0.35 + sRng() * 0.6})`;
            ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
        }
    });
    const skyDome = new THREE.Mesh(
        new THREE.SphereGeometry(145, 20, 14),
        new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    arenaGroup.add(skyDome);

    // 雲海與發光空中賽場外環（增加高空臨場感）
    const cloudSea = new THREE.Mesh(
        new THREE.CircleGeometry(135, 32),
        new THREE.MeshBasicMaterial({ color: 0xffe4e6, transparent: true, opacity: 0.22 })
    );
    cloudSea.rotation.x = -Math.PI / 2;
    cloudSea.position.y = -24;
    arenaGroup.add(cloudSea);

    [21.5, 25.5].forEach((rad, i) => {
        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(rad, i === 0 ? 0.28 : 0.16, 10, 48),
            new THREE.MeshBasicMaterial({ color: i === 0 ? 0x56ccf2 : 0xffd166, transparent: true, opacity: i === 0 ? 0.55 : 0.4 })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.y = -2.6 - i * 1.8;
        arenaGroup.add(ring);
    });

    // 浮空蓬鬆雲朵群
    const bgRng = ROYALE_Q.makeRng((matchState.roundSeed + 521) >>> 0);
    const cloudMat = new THREE.MeshStandardMaterial({ color: 0xfff5f7, roughness: 0.9, metalness: 0.0 });
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + bgRng() * 0.3;
        const dist = 32 + bgRng() * 34;
        const cg = new THREE.Group();
        const puffs = [
            [0, 0, 0, 3.2], [-2.5, -0.4, 0.5, 2.3], [2.6, -0.3, -0.4, 2.4], [0.6, 0.9, -0.6, 2.1]
        ];
        puffs.forEach(([px, py, pz, pr]) => {
            const p = new THREE.Mesh(new THREE.SphereGeometry(pr, 10, 8), cloudMat);
            p.position.set(px, py, pz);
            cg.add(p);
        });
        const baseY = -12 + bgRng() * 22;
        cg.position.set(Math.cos(ang) * dist, baseY, Math.sin(ang) * dist);
        cg.scale.setScalar(0.85 + bgRng() * 0.7);
        arenaGroup.add(cg);
        matchState.bgFloaters.push({ mesh: cg, baseY, amp: 0.9 + bgRng() * 0.8, speed: 0.6 + bgRng() * 0.5, phase: bgRng() * 6.28, spin: 0 });
    }

    // 浮空糖果島嶼＋旋轉數學幾何體＋彩色氣球
    const islandCols = [0xff6b9d, 0x56ccf2, 0xffd166, 0x4ecca3, 0xa78bfa, 0xff9f43];
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.42;
        const dist = 36 + (i % 2) * 8;
        const ig = new THREE.Group();
        const top = new THREE.Mesh(
            new THREE.CylinderGeometry(4.2, 3.2, 1.8, 8),
            new THREE.MeshStandardMaterial({ color: islandCols[i], roughness: 0.45 })
        );
        const cone = new THREE.Mesh(
            new THREE.ConeGeometry(3.2, 5.2, 8),
            new THREE.MeshStandardMaterial({ color: 0x3b336b, roughness: 0.7 })
        );
        cone.rotation.x = Math.PI;
        cone.position.y = -3.4;
        ig.add(top, cone);

        // 島上旋轉發光幾何體（八面體／環／方塊）
        const gemGeo = i % 3 === 0 ? new THREE.OctahedronGeometry(1.7)
                     : i % 3 === 1 ? new THREE.TorusGeometry(1.4, 0.42, 10, 20)
                     : new THREE.BoxGeometry(2.1, 2.1, 2.1);
        const gem = new THREE.Mesh(gemGeo, new THREE.MeshStandardMaterial({
            color: 0xffffff, emissive: islandCols[(i + 2) % 6], emissiveIntensity: 0.55, roughness: 0.25
        }));
        gem.position.y = 3.4;
        ig.add(gem);

        // 兩顆飄浮氣球
        for (let b = 0; b < 2; b++) {
            const bal = new THREE.Mesh(
                new THREE.SphereGeometry(0.95, 10, 10),
                new THREE.MeshStandardMaterial({ color: islandCols[(i + b * 2 + 1) % 6], roughness: 0.3 })
            );
            bal.position.set(b === 0 ? -2.2 : 2.3, 4.2 + b * 1.1, b === 0 ? 1.2 : -1.1);
            ig.add(bal);
        }

        const baseY = -3.5 + (i % 3) * 3.8;
        ig.position.set(Math.cos(ang) * dist, baseY, Math.sin(ang) * dist);
        arenaGroup.add(ig);
        matchState.bgFloaters.push({ mesh: ig, baseY, amp: 1.1, speed: 0.75 + (i % 3) * 0.15, phase: i * 1.1, spin: 0 });
        matchState.bgFloaters.push({ mesh: gem, baseY: 3.4, amp: 0.4, speed: 1.8, phase: i, spin: 1.1 });
    }

    const defs = [
        { x: -7.2, z: -7.2, label: "A", col: 0xef4444 },
        { x:  7.2, z: -7.2, label: "B", col: 0x3b82f6 },
        { x: -7.2, z:  7.2, label: "C", col: 0xf59e0b },
        { x:  7.2, z:  7.2, label: "D", col: 0x10b981 }
    ];
    defs.forEach((d, idx) => {
        const tex = makeCanvasTexture(256, 256, (ctx, w, h) => {
            ctx.fillStyle = "#" + d.col.toString(16).padStart(6, "0");
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "rgba(255,255,255,0.65)"; ctx.lineWidth = 14;
            ctx.strokeRect(10, 10, w - 20, h - 20);
            ctx.fillStyle = "rgba(255,255,255,0.92)";
            ctx.font = "900 130px Segoe UI, sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(d.label, w / 2, h / 2);
        });
        const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(11.5, 1.2, 11.5),
            new THREE.MeshStandardMaterial({ map: tex, roughness: 0.25, metalness: 0.15 })
        );
        mesh.position.set(d.x, -0.6, d.z);
        mesh.receiveShadow = true;
        arenaGroup.add(mesh);
        matchState.tiles.push({ idx, x: d.x, z: d.z, half: 5.75, mesh, dropped: false, baseY: -0.6 });
    });

    // 問題14：中央十字窄橋（寬 2.9，永不塌陷，可站立；為玻璃橋的「安全逃生線」）
    const bridgeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.35, metalness: 0.3 });
    const bV = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.5, 25.9), bridgeMat);
    const bH = new THREE.Mesh(new THREE.BoxGeometry(25.9, 0.5, 2.9), bridgeMat);
    bV.position.set(0, -0.25, 0); bH.position.set(0, -0.25, 0);
    bV.receiveShadow = true; bH.receiveShadow = true;
    arenaGroup.add(bV, bH);
    matchState.bridgeMeshes = [bV, bH];

    const posRng = ROYALE_Q.makeRng((matchState.roundSeed + 7) >>> 0);
    matchState.actors.filter(a => a.alive).forEach((a, i) => {
        const t = matchState.tiles[i % 4];
        a.x = t.x + (posRng() - 0.5) * 7;
        a.z = t.z + (posRng() - 0.5) * 7;
        a.y = 0.2;
        a.mesh.position.set(a.x, a.y, a.z);
    });

    matchState.tileSubRound = 0;
    nextTileQuestion();
}

function nextTileQuestion() {
    matchState.tileSubRound++;
    const sub = matchState.tileSubRound;
    const baseQ = seededQ(matchState.roundSeed + sub * 101 + matchState.roundIdx * 13,
        () => ROYALE_Q.makeMcQuestion(currentLang));
    matchState.tileQuestion = applyAntiFollow(baseQ, `${matchState.roundSeed}:tf:${sub}`);
    matchState.tileDur = Math.round(10.5 * activeTimeScale() * 10) / 10;
    matchState.tileTimer = matchState.tileDur;
    matchState.tileState = "choose";
    (matchState.bridgeMeshes || []).forEach(m => { m.position.y = -0.25; });
    matchState.actors.forEach(a => { a.tileEnterT = null; });
    matchState.lastTickSec = -1;
    matchState.tiles.forEach(t => {
        t.dropped = false;
        t.mesh.position.y = t.baseY;
        t.mesh.visible = true;
    });
    const respawnRng = ROYALE_Q.makeRng((matchState.roundSeed + sub * 977) >>> 0);
    matchState.actors.filter(a => a.alive).forEach(a => {
        if (a.y < -1) {
            const t = matchState.tiles[Math.floor(respawnRng() * 4)];
            a.x = t.x; a.z = t.z; a.y = 0.3; a.vy = 0;
        }
    });
    // AI 決定目標浮板（愈後回合愈聰明；全部使用各自的種子亂數 → 各裝置結果一致）
    const smartBonus = matchState.roundIdx * 0.05;
    matchState.actors.filter(a => a.isBot && a.alive).forEach(a => {
        if (a.rng() < Math.min(0.85, a.aiSkill + smartBonus)) {
            a.aiDecisionTile = matchState.tileQuestion.ans;
        } else {
            const wrongs = [0, 1, 2, 3].filter(i => i !== matchState.tileQuestion.ans);
            a.aiDecisionTile = wrongs[Math.floor(a.rng() * wrongs.length)];
        }
        const t = matchState.tiles[a.aiDecisionTile];
        a.aiTargetX = t.x + (a.rng() - 0.5) * 7.2;
        a.aiTargetZ = t.z + (a.rng() - 0.5) * 7.2;
        a.aiDelay = 3 + a.rng() * 5;   // 問題6：電腦要等 3–8 秒才「作決定」，真人不能跟著跑
    });

    const letters = ["A", "B", "C", "D"];
    $("hud-q-title").textContent = matchState.tileQuestion.q;
    $("hud-opts").innerHTML = matchState.tileQuestion.opts.map((o, i) =>
        `<div class="hud-opt c${i}" id="topt-${i}">${letters[i]}. ${escapeHtml(o)}</div>`
    ).join("");
}

// -------------------- 關卡 2：🚦 數學 123 木頭人 (red_light) --------------------
const RED_LIGHT_FINISH_Z = -128;       // 加長賽道（約需 3–4 輪綠燈）
const RED_LIGHT_CHECKPOINTS = [-45, -90];  // 方案 A：兩個發光檢查點（未過回起點，過了退回上個檢查點）
const RED_LIGHT_GREEN_SEC = 3.8;
const RED_LIGHT_RED_SEC = 3.4;

function penalizeRedLight(a, reason) {
    const backZ = typeof a.rlCheckpointZ === "number" ? a.rlCheckpointZ : 4;
    a.z = backZ; a.y = 0.6; a.vx = 0; a.vz = 0; a.stunTimer = 0.5;
    if (a.isMe) {
        RoyaleSFX.zap();
        const where = a.rlCpIdx > 0 ? `退回檢查點 ${a.rlCpIdx}！` : "送回起點！";
        showBanner(`${reason}${where}`, 1400);
        const q = matchState.rlQuestion;
        if (q) {
            recordQuizAttempt({ q: q.text, myAns: q.isTrue ? "移動／起跳" : "未原地起跳／前跑", correctAns: q.isTrue ? "對 (✓) 原地急停" : "錯 (✗) 原地起跳", exp: q.exp || "", correct: false });
            showLearnFeedback(false, q.isTrue ? "對 (✓)" : "錯 (✗)", q.exp || "", 2400);
        }
    }
}

function buildRedLight() {
    // 魷魚遊戲經典「白晝藍天沙地操場」風格
    scene.background = new THREE.Color(0x6ec3f4);
    scene.fog = new THREE.Fog(0x9bd7f9, 75, 235);

    // 明亮藍天白雲穹頂
    const skyTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, "#2563eb");
        g.addColorStop(0.45, "#60a5fa");
        g.addColorStop(0.8, "#bae6fd");
        g.addColorStop(1.0, "#fef3c7");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
    });
    arenaGroup.add(new THREE.Mesh(
        new THREE.SphereGeometry(210, 18, 12),
        new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    ));

    // 外圍延伸沙地與賽道主跑道（暖沙黃色＋粉筆白邊線）
    const outerSand = new THREE.Mesh(
        new THREE.BoxGeometry(88, 1.2, 200),
        new THREE.MeshStandardMaterial({ color: 0xd9b382, roughness: 0.92 })
    );
    outerSand.position.set(0, -1.0, -68);
    outerSand.receiveShadow = true;
    arenaGroup.add(outerSand);

    const floorTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
        ctx.fillStyle = "#e8c99b"; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "rgba(180,130,70,0.14)";
        for (let i = 0; i < 60; i++) ctx.fillRect((i * 47) % w, (i * 83) % h, 6, 4);
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        ctx.fillRect(4, 0, 8, h); ctx.fillRect(w - 12, 0, 8, h);
    });
    floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(1, 14);
    const floor = new THREE.Mesh(
        new THREE.BoxGeometry(22, 1.4, 156),
        new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.85 })
    );
    floor.position.set(0, -0.7, -62);
    floor.receiveShadow = true;
    arenaGroup.add(floor);

    // 兩側經典「藍天白雲＋○△□ 幾何圖案」巨型圍牆（致敬魷魚遊戲操場）
    const wallTex = makeCanvasTexture(512, 256, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0, "#7dd3fc"); g.addColorStop(0.68, "#e0f2fe");
        g.addColorStop(0.69, "#f9a8d4"); g.addColorStop(1, "#f472b6");
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        // 彩繪白雲
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        [[90,72,26],[115,65,30],[140,74,24],[340,58,28],[368,52,32],[396,60,24]].forEach(([cx,cy,r]) => {
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        });
        // 底部幾何徽章 ○ △ □
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 7;
        ctx.beginPath(); ctx.arc(110, 215, 22, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(256, 192); ctx.lineTo(280, 236); ctx.lineTo(232, 236); ctx.closePath(); ctx.stroke();
        ctx.strokeRect(380, 194, 42, 42);
    });
    wallTex.wrapS = THREE.RepeatWrapping;
    wallTex.repeat.set(6, 1);
    const wallMat = new THREE.MeshStandardMaterial({ map: wallTex, roughness: 0.7 });
    [-26, 26].forEach(wx => {
        const sideWall = new THREE.Mesh(new THREE.BoxGeometry(1.4, 18, 185), wallMat);
        sideWall.position.set(wx, 8.2, -66);
        arenaGroup.add(sideWall);
    });
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(54, 22, 1.6), wallMat);
    backWall.position.set(0, 10, RED_LIGHT_FINISH_Z - 20);
    arenaGroup.add(backWall);

    // 跑道兩側紅白護欄柱＋三角彩旗與分段距離線
    [-11.2, 11.2].forEach(rx => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.75, 156), new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.4 }));
        rail.position.set(rx, 0.38, -62);
        arenaGroup.add(rail);
    });
    [-22.5, -67.5, -110].forEach(mz => {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(21.6, 0.06, 0.5), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }));
        stripe.position.set(0, 0.01, mz);
        arenaGroup.add(stripe);
    });

    // 場外飄浮立體白雲
    const rlCloudMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 });
    for (let i = 0; i < 8; i++) {
        const cg = new THREE.Group();
        [[0,0,0,3.2],[-2.4,-0.3,0.4,2.3],[2.5,-0.2,-0.3,2.4]].forEach(([px,py,pz,pr]) => {
            const p = new THREE.Mesh(new THREE.SphereGeometry(pr, 9, 7), rlCloudMat);
            p.position.set(px, py, pz); cg.add(p);
        });
        const baseY = 18 + (i % 3) * 4.5;
        cg.position.set((i % 2 === 0 ? -1 : 1) * (18 + (i % 3) * 9), baseY, -15 - i * 18);
        arenaGroup.add(cg);
        matchState.bgFloaters.push({ mesh: cg, baseY, amp: 0.9, speed: 0.65 + (i % 3) * 0.15, phase: i * 1.3, spin: 0 });
    }

    // 兩個發光檢查點拱門（45m / 90m）
    RED_LIGHT_CHECKPOINTS.forEach((cpz, idx) => {
        const strip = new THREE.Mesh(new THREE.BoxGeometry(22, 0.1, 1.3), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        strip.position.set(0, 0.02, cpz);
        arenaGroup.add(strip);
        [-10.4, 10.4].forEach(px => {
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 5.4, 10), new THREE.MeshStandardMaterial({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.35 }));
            post.position.set(px, 2.7, cpz);
            arenaGroup.add(post);
        });
        const signTex = makeCanvasTexture(384, 96, (ctx, w, h) => {
            ctx.fillStyle = "#0f766e"; ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "#5eead4"; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
            ctx.fillStyle = "#ffffff"; ctx.font = "900 36px Microsoft JhengHei, sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(`🚩 檢查點 ${idx + 1} (${Math.abs(cpz)}m)`, w / 2, h / 2);
        });
        const sign = new THREE.Mesh(new THREE.BoxGeometry(10.5, 2.2, 0.35), new THREE.MeshBasicMaterial({ map: signTex }));
        sign.position.set(0, 5.6, cpz);
        arenaGroup.add(sign);
    });

    // 終點紅線（經典魷魚遊戲醒目紅色終點線）
    const line = new THREE.Mesh(new THREE.BoxGeometry(22, 0.12, 2.0), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    line.position.set(0, 0.02, RED_LIGHT_FINISH_Z);
    arenaGroup.add(line);

    // 終點背後經典大樹
    const tree = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.8, 16, 10), new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 }));
    trunk.position.y = 8; tree.add(trunk);
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.7 });
    [[0,17.5,0,5.2],[-3.8,15.2,1.2,3.6],[3.9,15.6,-1.0,3.8],[0,16.2,-3.2,3.5]].forEach(([lx,ly,lz,lr]) => {
        const lf = new THREE.Mesh(new THREE.SphereGeometry(lr, 10, 8), leafMat);
        lf.position.set(lx, ly, lz); tree.add(lf);
    });
    tree.position.set(0, 0, RED_LIGHT_FINISH_Z - 14);
    arenaGroup.add(tree);

    // 巨型「魷魚風」卡通木頭人娃娃（黃色上衣＋橙色吊帶裙＋雙馬尾＋紅眼掃描光束！）
    const doll = new THREE.Group();
    const skinMat  = new THREE.MeshStandardMaterial({ color: 0xffdfc4, roughness: 0.45 });
    const hairMat  = new THREE.MeshStandardMaterial({ color: 0x1a1a24, roughness: 0.5 });
    const shirtMat = new THREE.MeshStandardMaterial({ color: 0xffd166, roughness: 0.4 });
    const dressMat = new THREE.MeshStandardMaterial({ color: 0xff6b35, roughness: 0.4 });
    const sockMat  = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
    const shoeMat  = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.4 });

    // 雙腿＋白襪＋小黑鞋
    [-1.05, 1.05].forEach(lx => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.45, 2.8, 12), sockMat);
        leg.position.set(lx, 1.6, 0); doll.add(leg);
        const shoe = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.65, 1.8), shoeMat);
        shoe.position.set(lx, 0.35, 0.3); doll.add(shoe);
    });
    // 橙色吊帶裙＋黃色上衣
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(1.85, 3.0, 4.4, 16), dressMat);
    skirt.position.y = 4.9; doll.add(skirt);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.85, 2.3, 16), shirtMat);
    upper.position.y = 7.7; doll.add(upper);
    // 兩條橙色吊帶
    [-0.75, 0.75].forEach(sx => {
        const strap = new THREE.Mesh(new THREE.BoxGeometry(0.38, 2.3, 1.95), dressMat);
        strap.position.set(sx, 7.75, 0); doll.add(strap);
    });
    // 黃色袖子＋手臂
    [-2.25, 2.25].forEach(ax => {
        const sleeve = new THREE.Mesh(new THREE.SphereGeometry(0.75, 10, 10), shirtMat);
        sleeve.position.set(ax, 8.1, 0); doll.add(sleeve);
        const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 3.2, 10), skinMat);
        arm.position.set(ax * 1.06, 6.2, 0); doll.add(arm);
    });

    // 可 360° 轉動的娃娃頭部（齊瀏海＋雙馬尾＋粉紅髮圈＋發光眼＋紅燈雷射光束）
    const headGrp = new THREE.Group();
    headGrp.position.y = 10.6;
    headGrp.add(new THREE.Mesh(new THREE.SphereGeometry(2.15, 20, 16), skinMat));
    // 頭髮帽冠＋齊瀏海
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(2.26, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56), hairMat);
    hairCap.position.y = 0.15; headGrp.add(hairCap);
    // 左右雙馬尾＋粉紅髮圈
    [-2.4, 2.4].forEach(px => {
        const tie = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.16, 8, 16), new THREE.MeshBasicMaterial({ color: 0xff4d94 }));
        tie.position.set(px * 0.88, -0.1, -0.2); tie.rotation.y = Math.PI / 2; headGrp.add(tie);
        const tail = new THREE.Mesh(new THREE.SphereGeometry(0.95, 12, 10), hairMat);
        tail.scale.set(0.85, 1.25, 0.85);
        tail.position.set(px, -0.8, -0.25); headGrp.add(tail);
    });
    // 腮紅與小嘴
    const blushMat = new THREE.MeshBasicMaterial({ color: 0xff8fab });
    [-1.1, 1.1].forEach(bx => {
        const bl = new THREE.Mesh(new THREE.SphereGeometry(0.32, 8, 8), blushMat);
        bl.scale.set(1.2, 0.65, 0.4); bl.position.set(bx, -0.35, 1.9); headGrp.add(bl);
    });
    const mouth = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 8), new THREE.MeshBasicMaterial({ color: 0xe11d48 }));
    mouth.scale.set(1.3, 0.6, 0.5); mouth.position.set(0, -0.85, 1.98); headGrp.add(mouth);
    // 眼睛（綠燈墨黑／紅燈鮮紅發光）
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x111827 });
    const eL = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 10), eyeMat);
    eL.position.set(-0.72, 0.18, 1.95);
    const eR = new THREE.Mesh(new THREE.SphereGeometry(0.38, 10, 10), eyeMat);
    eR.position.set(0.72, 0.18, 1.95);
    headGrp.add(eL, eR);

    // 紅燈掃描雷射光束（雙眼射出，僅紅燈時亮起）
    const laserGrp = new THREE.Group();
    const laserMat = new THREE.MeshBasicMaterial({ color: 0xff2a55, transparent: true, opacity: 0.35 });
    [-0.72, 0.72].forEach(lx => {
        const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 1.8, 42, 8, 1, true), laserMat);
        beam.rotation.x = Math.PI / 2;
        beam.position.set(lx, 0.18, 22);
        laserGrp.add(beam);
    });
    laserGrp.visible = false;
    headGrp.add(laserGrp);

    doll.add(headGrp);
    doll.scale.setScalar(1.28);
    doll.position.set(0, 0, RED_LIGHT_FINISH_Z - 7);
    arenaGroup.add(doll);
    matchState.rlDollHead = headGrp;
    matchState.rlEyeMat = eyeMat;
    matchState.rlLasers = laserGrp;

    // 娃娃兩旁 2 位「粉紅幾何面具守衛」（○ 與 △）
    const guardSuit = new THREE.MeshStandardMaterial({ color: 0xff2e74, roughness: 0.45 });
    const guardMask = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.3 });
    [[-8.5, "○"], [8.5, "△"]].forEach(([gx, sym]) => {
        const gg = new THREE.Group();
        const gb = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.0, 3.2, 12), guardSuit);
        gb.position.y = 1.6; gg.add(gb);
        const gh = new THREE.Mesh(new THREE.SphereGeometry(0.95, 14, 12), guardMask);
        gh.position.y = 3.8; gg.add(gh);
        const symTex = makeCanvasTexture(128, 128, (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 10;
            if (sym === "○") { ctx.beginPath(); ctx.arc(64, 64, 34, 0, Math.PI * 2); ctx.stroke(); }
            else { ctx.beginPath(); ctx.moveTo(64, 24); ctx.lineTo(100, 96); ctx.lineTo(28, 96); ctx.closePath(); ctx.stroke(); }
        });
        const face = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: symTex, transparent: true }));
        face.position.set(0, 3.8, 0.96); gg.add(face);
        gg.position.set(gx, 0, RED_LIGHT_FINISH_Z - 5);
        arenaGroup.add(gg);
    });

    matchState.actors.filter(a => a.alive).forEach((a, i) => {
        const col = i % 6, row = Math.floor(i / 6);
        a.x = (col - 2.5) * 2.5;
        a.z = row * 1.9 + 2;
        a.y = 0.2;
        a.rlCheckpointZ = 4;
        a.rlCpIdx = 0;
        a.mesh.position.set(a.x, a.y, a.z);
    });

    setRedLightPhase("green");
}

function setRedLightPhase(phase) {
    matchState.rlPhase = phase;
    if (phase === "green") {
        matchState.rlTimer = RED_LIGHT_GREEN_SEC;
        if (matchState.rlDollHead) matchState.rlDollHead.rotation.y = Math.PI;
        if (matchState.rlEyeMat) matchState.rlEyeMat.color.setHex(0x111827);
        if (matchState.rlLasers) matchState.rlLasers.visible = false;
        $("hud-q-title").textContent = matchState.roundClock < 0.05
            ? (currentLang === "zh" ? "🚦 準備起跑！綠燈衝刺，紅燈睇題目！" : "🚦 Get Ready! Green = Sprint, Red = Read!")
            : (currentLang === "zh" ? "🟢 綠燈！全速衝向終點線！" : "🟢 GREEN LIGHT! SPRINT TO THE FINISH!");
        $("hud-opts").innerHTML = "";
    } else {
        matchState.rlTimer = RED_LIGHT_RED_SEC;
        matchState.rlCount++;
        matchState.rlQuestion = seededQ(matchState.roundSeed + matchState.rlCount * 37 + 5,
            () => ROYALE_Q.makeTrueFalseQuestion(currentLang));
        if (matchState.rlDollHead) matchState.rlDollHead.rotation.y = 0;
        if (matchState.rlEyeMat) matchState.rlEyeMat.color.setHex(0xff2a55);
        if (matchState.rlLasers) matchState.rlLasers.visible = true;
        RoyaleSFX.tick();
        matchState.actors.forEach(a => {
            a.jumpedDuringRed = false;
            a.redPenalized = false;
            if (a.isBot && a.rng) a.aiRedFail = a.rng() > a.aiSkill;
        });
        const t = matchState.rlQuestion.text;
        $("hud-q-title").innerHTML = `🔴 ${escapeHtml(t)}｜${currentLang === "zh" ? "✅對＝急停 · ❌錯＝原地跳" : "✅TRUE=STOP · ❌FALSE=JUMP"}`;
        $("hud-opts").innerHTML = "";
    }
}

// -------------------- 關卡 3：🏃‍♂️ 公式障礙衝刺賽 (obstacle_race) --------------------
const RACE_FINISH_Z = -152;   // 加長至 2 倍賽道（6 道算式門＋5 支旋轉巨錘）

function buildObstacleRace() {
    scene.background = new THREE.Color(0x0f2042);
    scene.fog = new THREE.Fog(0x0f2042, 42, 185);

    const floor = new THREE.Mesh(new THREE.BoxGeometry(20, 1.4, 176), new THREE.MeshStandardMaterial({ color: 0x263869, roughness: 0.6 }));
    floor.position.set(0, -0.7, -76);
    floor.receiveShadow = true;
    arenaGroup.add(floor);

    [-10.2, 10.2].forEach(bx => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.8, 176), new THREE.MeshBasicMaterial({ color: 0x56ccf2 }));
        rail.position.set(bx, 0.4, -76);
        arenaGroup.add(rail);
    });

    [-34, -58, -82, -106, -130].forEach((hz, idx) => {
        const pivot = new THREE.Group();
        pivot.position.set(0, 1.0, hz);
        pivot.add(new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.0, 2.4, 12), new THREE.MeshStandardMaterial({ color: 0xffd166 })));
        const bar = new THREE.Mesh(new THREE.BoxGeometry(14.5, 0.85, 0.9), new THREE.MeshStandardMaterial({ color: 0xff4d6d, roughness: 0.3 }));
        bar.position.y = -0.15;
        pivot.add(bar);
        arenaGroup.add(pivot);
        matchState.raceHammers.push({ pivot, z: hz, speed: (idx % 2 === 0 ? 1.85 : -2.1) });
    });

    [-22, -46, -70, -94, -118, -140].forEach((gz, idx) => {
        const qObj = seededQ(matchState.roundSeed + 1000 + idx * 31, () => ROYALE_Q.makeGateQuestion(currentLang));
        const mkPanel = (txt, sideX, col) => {
            const tex = makeCanvasTexture(256, 180, (ctx, w, h) => {
                ctx.fillStyle = col; ctx.fillRect(0, 0, w, h);
                ctx.strokeStyle = "#fff"; ctx.lineWidth = 10; ctx.strokeRect(8, 8, w - 16, h - 16);
                ctx.fillStyle = "#fff";
                drawFittedText(ctx, txt, w / 2, h / 2, w - 34, 52, 22);
            });
            const m = new THREE.Mesh(new THREE.BoxGeometry(7.8, 4.6, 0.9), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.3 }));
            m.position.set(sideX, 2.3, gz);
            arenaGroup.add(m);
            return m;
        };
        matchState.raceGates.push({
            idx, z: gz, qObj,
            leftMesh: mkPanel(qObj.leftText, -4.6, "#3b82f6"),
            rightMesh: mkPanel(qObj.rightText, 4.6, "#ec4899")
        });
    });

    const fin = new THREE.Mesh(new THREE.BoxGeometry(20, 0.14, 2.2), new THREE.MeshBasicMaterial({ color: 0xffd166 }));
    fin.position.set(0, 0.04, RACE_FINISH_Z);
    arenaGroup.add(fin);

    if (matchState.roundIdx === 2) {
        const extCrown = RoyaleModelLoader.clone("crown");
        const crown = extCrown || new THREE.Mesh(
            new THREE.TorusKnotGeometry(1.3, 0.38, 48, 8),
            new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xb45309, metalness: 0.7, roughness: 0.2 })
        );
        crown.position.set(0, 2.2, RACE_FINISH_Z - 1);
        arenaGroup.add(crown);
        matchState.raceCrown = crown;
    }

    matchState.actors.filter(a => a.alive).forEach((a, i) => {
        const col = i % 6, row = Math.floor(i / 6);
        a.x = (col - 2.5) * 2.4;
        a.z = row * 1.8 + 2;
        a.y = 0.2;
        a.mesh.position.set(a.x, a.y, a.z);
        // 電腦 Bot 的決策在回合開始時一次抽好（不再每幀亂數），全房間一致
        if (a.isBot && a.rng) {
            a.gateOk = matchState.raceGates.map(() => a.rng() < a.aiSkill * 0.85);
            a.hammerMiss = matchState.raceHammers.map(() => a.rng() > Math.min(0.97, a.aiSkill + 0.12));
        }
    });
    updateRaceGateHud(true);
}

function updateRaceGateHud(force) {
    const me = matchState.myActor;
    const refZ = me && me.alive ? me.z : -10;
    const nextGate = matchState.raceGates.find(g => g.z < refZ + 2);
    const key = nextGate ? ("g" + nextGate.idx) : "end";
    if (!force && key === matchState.gateHudKey) return;
    matchState.gateHudKey = key;
    if (nextGate) {
        $("hud-q-title").textContent = `🚪 ${nextGate.qObj.q}`;
        $("hud-opts").innerHTML = `
            <div class="hud-opt c1" style="grid-column:span 2;">⬅️ 左門：${escapeHtml(nextGate.qObj.leftText)}</div>
            <div class="hud-opt c0" style="grid-column:span 2;">右門：${escapeHtml(nextGate.qObj.rightText)} ➡️</div>
        `;
    } else {
        $("hud-q-title").textContent = matchState.roundIdx === 2 ? "👑 衝刺奪取黃金皇冠！！" : "🏁 衝過終點線晉級！！";
        $("hud-opts").innerHTML = "";
    }
}

// -------------------- 關卡 4：👻 數學捉迷藏 (hide_seek · 方案 B 隨機搞怪 Debuff) --------------------
const HS_HALF = 26.5;
const HS_DURATION = 60;
const HS_QUIZ_SEC = 8.0;
const HS_DEBUFF_SEC = 8.0;
const HS_DEBUFFS = [
    { id: "slow",      label: "🐢 蝸牛步（移速減半）",     short: "🐢 蝸牛步" },
    { id: "invert",    label: "🙃 方向反轉（左右上下顛倒）", short: "🙃 方向反轉" },
    { id: "spotlight", label: "🎯 全場焦點（鬼優先追你）",   short: "🎯 鬼鎖定中" }
];

function resolveHsWalls(obj, radius) {
    obj.x = Math.max(-HS_HALF + radius, Math.min(HS_HALF - radius, obj.x));
    obj.z = Math.max(-HS_HALF + radius, Math.min(HS_HALF - radius, obj.z));
    for (const w of matchState.hsWalls) {
        const dx = obj.x - w.x, dz = obj.z - w.z;
        const ox = w.hx + radius - Math.abs(dx);
        const oz = w.hz + radius - Math.abs(dz);
        if (ox > 0 && oz > 0) {
            if (ox < oz) obj.x += dx >= 0 ? ox : -ox;
            else obj.z += dz >= 0 ? oz : -oz;
        }
    }
}

function createGhostMesh(col) {
    const g = new THREE.Group();
    const body = new THREE.Mesh(
        new THREE.ConeGeometry(1.45, 3.2, 16),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.45, roughness: 0.25 })
    );
    body.position.y = 1.8;
    const head = new THREE.Mesh(
        new THREE.SphereGeometry(1.15, 16, 12),
        new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.5, roughness: 0.2 })
    );
    head.position.y = 3.1;
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfff066 });
    const eL = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), eyeMat);
    const eR = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), eyeMat);
    eL.position.set(-0.42, 3.2, -0.95);
    eR.position.set( 0.42, 3.2, -0.95);
    const aura = new THREE.Mesh(
        new THREE.TorusGeometry(1.75, 0.14, 8, 28),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.65 })
    );
    aura.rotation.x = Math.PI / 2;
    aura.position.y = 0.2;
    g.add(body, head, eL, eR, aura);
    return g;
}

function buildHideSeek() {
    scene.background = new THREE.Color(0x161233);
    scene.fog = new THREE.Fog(0x161233, 45, 145);

    // 霓虹格線場地地板
    const floorTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
        ctx.fillStyle = "#1f1c47"; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(86,204,242,0.22)"; ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, w - 4, h - 4);
    });
    floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(14, 14);
    const floor = new THREE.Mesh(
        new THREE.BoxGeometry(HS_HALF * 2 + 2, 1.4, HS_HALF * 2 + 2),
        new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.65 })
    );
    floor.position.set(0, -0.7, 0);
    floor.receiveShadow = true;
    arenaGroup.add(floor);

    // 四周發光圍牆
    const bMat = new THREE.MeshStandardMaterial({ color: 0x56ccf2, emissive: 0x1d4ed8, emissiveIntensity: 0.35, roughness: 0.3 });
    [
        [0, -HS_HALF - 0.5, HS_HALF * 2 + 2, 1],
        [0,  HS_HALF + 0.5, HS_HALF * 2 + 2, 1],
        [-HS_HALF - 0.5, 0, 1, HS_HALF * 2 + 2],
        [ HS_HALF + 0.5, 0, 1, HS_HALF * 2 + 2]
    ].forEach(([wx, wz, ww, wd]) => {
        const m = new THREE.Mesh(new THREE.BoxGeometry(ww, 2.2, wd), bMat);
        m.position.set(wx, 1.1, wz);
        arenaGroup.add(m);
    });

    // 迷宮掩體牆（加強轉角與內圈掩體，增加繞路與伏擊策略）
    const wallSpecs = [
        [ 0,   0, 8.0, 2.2, 0xffd166],
        [ 0,   0, 2.2, 8.0, 0xffd166],
        [-13, -11, 8.5, 2.2, 0x4ecca3],
        [ 13, -11, 8.5, 2.2, 0x56ccf2],
        [-13,  11, 8.5, 2.2, 0xa78bfa],
        [ 13,  11, 8.5, 2.2, 0xff6b9d],
        [-18,   0, 2.4, 9.0, 0x38bdf8],
        [ 18,   0, 2.4, 9.0, 0xfb923c],
        [  0, -18, 9.0, 2.2, 0x34d399],
        [  0,  18, 9.0, 2.2, 0xf472b6],
        [-9.5, -18.5, 2.2, 6.2, 0x60a5fa],
        [ 9.5, -18.5, 2.2, 6.2, 0xfbbf24],
        [-9.5,  18.5, 2.2, 6.2, 0xc084fc],
        [ 9.5,  18.5, 2.2, 6.2, 0x4ade80],
        [-17, -14, 2.2, 6.0, 0xf87171],
        [ 17,  14, 2.2, 6.0, 0x2dd4bf]
    ];
    wallSpecs.forEach(([x, z, w, d, col]) => {
        const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(w, 3.2, d),
            new THREE.MeshStandardMaterial({ color: col, roughness: 0.38, metalness: 0.1 })
        );
        mesh.position.set(x, 1.6, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        arenaGroup.add(mesh);
        matchState.hsWalls.push({ x, z, hx: w / 2, hz: d / 2 });
    });

    // 4 個發光加速踏板（踩上獲得 1.8s 衝刺加速！）
    [[-10, -6.5], [10, -6.5], [-10, 6.5], [10, 6.5]].forEach(([px, pz]) => {
        const pad = new THREE.Mesh(
            new THREE.CylinderGeometry(1.45, 1.6, 0.16, 16),
            new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.85 })
        );
        pad.position.set(px, 0.08, pz);
        arenaGroup.add(pad);
        matchState.hsBoostPads.push({ x: px, z: pz, r: 1.65 });
    });

    // 2 對瞬移傳送門（紫門 0↔1、青門 2↔3）
    const portalDefs = [
        { x: -22, z: -22, toX:  22, toZ:  22, col: 0xa855f7 },
        { x:  22, z:  22, toX: -22, toZ: -22, col: 0xa855f7 },
        { x: -22, z:  22, toX:  22, toZ: -22, col: 0x06b6d4 },
        { x:  22, z: -22, toX: -22, toZ:  22, col: 0x06b6d4 }
    ];
    portalDefs.forEach(pd => {
        const ring = new THREE.Mesh(
            new THREE.TorusGeometry(1.45, 0.2, 8, 24),
            new THREE.MeshBasicMaterial({ color: pd.col })
        );
        ring.rotation.x = Math.PI / 2;
        ring.position.set(pd.x, 0.22, pd.z);
        arenaGroup.add(ring);
        const disc = new THREE.Mesh(
            new THREE.CircleGeometry(1.3, 20),
            new THREE.MeshBasicMaterial({ color: pd.col, transparent: true, opacity: 0.42, side: THREE.DoubleSide })
        );
        disc.rotation.x = -Math.PI / 2;
        disc.position.set(pd.x, 0.12, pd.z);
        arenaGroup.add(disc);
        matchState.hsPortals.push({ x: pd.x, z: pd.z, toX: pd.toX, toZ: pd.toZ, r: 1.55, col: pd.col });
    });

    // 3 隻巨型發光巡邏怪（優先載入 Quaternius 動態 .glb 模型，離線自動退回內建鬼魂）
    const ghostDefs = [
        { x: 0,   z: -22, col: 0xff4d6d, speed: 8.7, hasBeam: false, modelKey: "ghost_0", clips: ["Fast_Flying", "Flying_Idle"], hover: true  },
        { x: -21, z:  19, col: 0x38bdf8, speed: 8.1, hasBeam: true,  modelKey: "ghost_1", clips: ["Walk", "Idle"],               hover: false },
        { x:  21, z:  19, col: 0xf97316, speed: 8.4, hasBeam: false, modelKey: "ghost_2", clips: ["Fast_Flying", "Flying_Idle"], hover: true  }
    ];
    ghostDefs.forEach((gd, i) => {
        let ext = null;
        try { ext = RoyaleModelLoader.cloneAnimated(gd.modelKey, gd.clips); } catch (_) { ext = null; }
        let mesh;
        if (ext && ext.group) {
            mesh = new THREE.Group();
            // 防止蒙皮怪物被 Three.js frustumCulled 誤隱形，並補柔和發光確保喺深色迷宮一眼睇到
            const tint = new THREE.Color(gd.col);
            ext.group.traverse(o => {
                if (o.isMesh || o.isSkinnedMesh) {
                    o.visible = true;
                    o.frustumCulled = false;
                    if (o.material) {
                        const cloneMat = mm => {
                            if (!mm || typeof mm.clone !== "function") return mm;
                            const cm = mm.clone();
                            if (cm.emissive) cm.emissive.copy(tint);
                            if (cm.emissiveIntensity !== undefined) cm.emissiveIntensity = Math.max(0.28, cm.emissiveIntensity || 0);
                            if (cm.transparent && cm.opacity < 0.85) { cm.transparent = false; cm.opacity = 1; }
                            return cm;
                        };
                        o.material = Array.isArray(o.material) ? o.material.map(cloneMat) : cloneMat(o.material);
                    }
                }
            });
            mesh.add(ext.group);
            const aura = new THREE.Mesh(
                new THREE.TorusGeometry(1.85, 0.18, 8, 28),
                new THREE.MeshBasicMaterial({ color: gd.col, transparent: true, opacity: 0.88 })
            );
            aura.rotation.x = Math.PI / 2;
            aura.position.y = 0.22;
            mesh.add(aura);
        } else {
            mesh = createGhostMesh(gd.col);
        }
        // 頭頂高可見度警示菱標（即使隔住迷宮牆都睇清怪物位置）
        const marker = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.55),
            new THREE.MeshBasicMaterial({ color: gd.col })
        );
        marker.position.y = gd.hasBeam ? 5.15 : 4.65;
        marker.name = "hsGhostMarker";
        mesh.add(marker);
        mesh.visible = true;
        mesh.position.set(gd.x, 0, gd.z);
        let beamMesh = null;
        if (gd.hasBeam) {
            // 冰霜鬼頭頂冰晶皇冠＋減速光線光柱（從鬼體往前射出，撞牆自動截斷）
            const crown = new THREE.Mesh(
                new THREE.TorusGeometry(1.05, 0.16, 8, 18),
                new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
            );
            crown.rotation.x = Math.PI / 2;
            crown.position.y = 4.35;
            mesh.add(crown);

            const bGeo = new THREE.CylinderGeometry(0.45, 0.65, 1, 10, 1, true);
            bGeo.rotateX(Math.PI / 2);
            bGeo.translate(0, 0, 0.5); // 原點在鬼身，沿 +Z 延伸 1 單位，用 scale.z 調整長度
            beamMesh = new THREE.Mesh(
                bGeo,
                new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
            );
            beamMesh.visible = false;
            arenaGroup.add(beamMesh);
        }
        arenaGroup.add(mesh);
        matchState.hsGhosts.push({
            idx: i, mesh, marker, mixer: ext ? ext.mixer : null, hover: Boolean(gd.hover),
            x: gd.x, z: gd.z, prevX: gd.x, prevZ: gd.z, stuckTimer: 0, slideDir: i % 2 === 0 ? 1 : -1, slideTimer: 0,
            baseSpeed: gd.speed,
            hasBeam: gd.hasBeam, beamMesh, beamState: "cool", beamTimer: 3.2,
            beamDirX: 0, beamDirZ: -1, beamLen: 20,
            wanderAng: i * 2.1, rng: ROYALE_Q.makeRng((matchState.roundSeed + 800 + i * 53) >>> 0)
        });
    });

    // 被抓能量籠與「全場焦點」頭頂燈塔
    const cage = new THREE.Mesh(
        new THREE.CylinderGeometry(1.5, 1.5, 3.4, 12, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xff4d6d, wireframe: true, transparent: true, opacity: 0.85 })
    );
    cage.visible = false;
    arenaGroup.add(cage);
    matchState.hsCageMesh = cage;

    const beacon = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.95),
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
    );
    beacon.visible = false;
    arenaGroup.add(beacon);
    matchState.hsBeaconMesh = beacon;

    // 玩家出生於外圍安全區
    const hsActive = matchState.actors.filter(a => a.alive);
    const spRng = ROYALE_Q.makeRng((matchState.roundSeed + 419) >>> 0);
    hsActive.forEach((a, i) => {
        const ang = (i / Math.max(1, hsActive.length)) * Math.PI * 2 + spRng() * 0.2;
        const rad = 12 + spRng() * 9;
        a.x = Math.cos(ang) * rad;
        a.z = Math.sin(ang) * rad;
        a.y = 0.2;
        resolveHsWalls(a, 0.9);
        a.hsLives = matchState.roundIdx === 2 ? 1 : 3;
        a.hsInvuln = 2.8;
        a.hsTrapped = false;
        a.hsTrapTimer = 0;
        a.hsDebuff = null;
        a.hsDebuffTimer = 0;
        a.hsSlowBeamTimer = 0;
        a.hsCatches = 0;
        a.mesh.position.set(a.x, a.y, a.z);
    });

    matchState.hsTimer = HS_DURATION;
    matchState.hsFreezeMode = false;
    matchState.hsRaged = false;
    matchState.hsPulseTimer = 15.0;
    updateHideSeekHud(true);
}

function updateHideSeekHud(force) {
    const me = matchState.myActor;
    const sec = Math.max(0, Math.ceil(matchState.hsTimer));
    const lives = me && me.alive ? (me.hsLives || 0) : 0;
    const tags = [];
    if (me && me.alive && me.hsDebuff && me.hsDebuffTimer > 0) {
        const nm = HS_DEBUFFS.find(d => d.id === me.hsDebuff)?.short || "";
        tags.push(nm + " " + Math.ceil(me.hsDebuffTimer) + "s");
    }
    if (me && me.alive && me.hsSlowBeamTimer > 0) {
        tags.push("❄️ 冰霜光線減速 " + Math.ceil(me.hsSlowBeamTimer) + "s");
    }
    const db = tags.join(" ｜ ");
    const key = `${sec}|${lives}|${db}`;
    if (!force && key === matchState.hsHudKey) return;
    matchState.hsHudKey = key;
    const maxLives = matchState.roundIdx === 2 ? 1 : 3;
    const hearts = "❤️".repeat(lives) + "🖤".repeat(Math.max(0, maxLives - lives));
    $("hud-q-title").textContent = currentLang === "zh"
        ? `👻 躲避巡邏鬼！剩餘 ${sec} 秒 ｜ ${hearts}`
        : `👻 Dodge the Ghosts! ${sec}s left | ${hearts}`;
    $("hud-opts").innerHTML = db
        ? `<div class="hud-opt c0" style="grid-column:span 4;">⚠️ 狀態：${escapeHtml(db)}</div>`
        : `<div class="hud-opt c3" style="grid-column:span 4;">${currentLang === "zh" ? "小心藍色冰霜鬼的「❄️ 減速光線」（可躲牆後擋住）！被抓需答數字題！" : "Watch out for the Cyan Ghost's Slow Beam! Hide behind walls!"}</div>`;
}

// 計算光線遇到迷宮牆的最大長度（讓玩家可躲在牆後擋光線）
function castHsBeamLength(ox, oz, dx, dz, maxLen) {
    for (let dist = 1.0; dist <= maxLen; dist += 0.8) {
        const px = ox + dx * dist, pz = oz + dz * dist;
        if (Math.abs(px) >= HS_HALF || Math.abs(pz) >= HS_HALF) return dist;
        for (const w of matchState.hsWalls) {
            if (Math.abs(px - w.x) <= w.hx && Math.abs(pz - w.z) <= w.hz) return dist;
        }
    }
    return maxLen;
}

function openHideSeekQuiz(mode) {
    const me = matchState.myActor;
    if (!me || !me.alive || matchState.hsQuizActive) return;
    matchState.hsQuizMode = mode === "pulse" ? "pulse" : "caught";
    matchState.hsQuizCount++;
    matchState.hsQuizQ = seededQ(
        matchState.roundSeed + 2000 + matchState.hsQuizCount * 73 + hashStr(myUid),
        () => ROYALE_Q.makeNumericQuestion(currentLang)
    );
    matchState.hsQuizActive = true;
    matchState.hsQuizTimer = HS_QUIZ_SEC;
    matchState.hsQuizInput = "";
    me.hsTrapped = true;
    me.vx = 0; me.vz = 0;
    Object.keys(keys).forEach(k => { keys[k] = false; });
    if (matchState.hsCageMesh) {
        matchState.hsCageMesh.position.set(me.x, 1.7, me.z);
        matchState.hsCageMesh.visible = true;
    }
    const headEl = $("nq-head");
    if (headEl) {
        headEl.textContent = matchState.hsQuizMode === "pulse"
            ? "⚡ 數學加速脈衝！答對獲 3 秒無敵衝刺（8秒）"
            : "👻 被鬼捉住了！輸入正確數字逃脫（8秒）";
    }
    $("nq-q").textContent = matchState.hsQuizQ.q;
    $("nq-disp").textContent = "_";
    $("nq-bar").style.width = "100%";
    $("num-quiz-modal").classList.add("show");
    RoyaleSFX.tick();
}

function closeHideSeekQuiz() {
    matchState.hsQuizActive = false;
    matchState.hsQuizQ = null;
    matchState.hsQuizInput = "";
    const el = $("num-quiz-modal");
    if (el) el.classList.remove("show");
    if (matchState.hsCageMesh) matchState.hsCageMesh.visible = false;
}

function nqTap(k) {
    if (!matchState.hsQuizActive) return;
    if (k === "BS") {
        matchState.hsQuizInput = matchState.hsQuizInput.slice(0, -1);
    } else if (k === "-") {
        matchState.hsQuizInput = matchState.hsQuizInput.startsWith("-")
            ? matchState.hsQuizInput.slice(1)
            : ("-" + matchState.hsQuizInput);
    } else if (matchState.hsQuizInput.length < 6) {
        matchState.hsQuizInput += k;
    }
    $("nq-disp").textContent = matchState.hsQuizInput || "_";
}

function nqSubmit() {
    if (!matchState.hsQuizActive || !matchState.hsQuizQ) return;
    const raw = matchState.hsQuizInput.trim();
    if (!raw || raw === "-") return;
    const val = Number(raw);
    resolveHideSeekQuiz(val === matchState.hsQuizQ.ans, false);
}

function resolveHideSeekQuiz(correct, timedOut) {
    const me = matchState.myActor;
    const hq = matchState.hsQuizQ;
    const correctAns = hq ? hq.ans : "";
    const myInput = matchState.hsQuizInput || (timedOut ? "（超時）" : "");
    closeHideSeekQuiz();
    if (hq) {
        recordQuizAttempt({ q: hq.q, myAns: myInput, correctAns: String(correctAns), exp: hq.exp || `正確答案是 ${correctAns}。`, correct });
        showLearnFeedback(correct, String(correctAns), hq.exp || "");
    }
    if (!me || !me.alive) return;
    me.hsTrapped = false;
    me.hsFrozenTimer = 0;
    // 釋放後推開過近巡邏鬼，避免答完題即刻卡喺鬼體重疊範圍
    if (Array.isArray(matchState.hsGhosts)) {
        matchState.hsGhosts.forEach(g => {
            const dx = g.x - me.x, dz = g.z - me.z;
            const d = Math.hypot(dx, dz);
            if (d < 5.5) {
                const nx = d > 0.01 ? dx / d : Math.cos(g.idx * 2.1);
                const nz = d > 0.01 ? dz / d : Math.sin(g.idx * 2.1);
                g.x = me.x + nx * 6.0;
                g.z = me.z + nz * 6.0;
                resolveHsWalls(g, 1.35);
            }
        });
    }
    if (correct) {
        me.hsInvuln = 3.2;
        me.boostTimer = 2.4;
        RoyaleSFX.qualify();
        showBanner(matchState.hsQuizMode === "pulse" ? "⚡ 加速脈衝答對！3 秒無敵衝刺！" : "💥 答對破籠！3 秒無敵加速逃脫！", 1400);
    } else if (matchState.hsQuizMode === "pulse") {
        // 加速脈衝題非被鬼捉住：答錯僅給輕微減速狀態，唔無故扣命
        me.hsSlowBeamTimer = Math.max(me.hsSlowBeamTimer || 0, 3.0);
        me.hsInvuln = 1.2;
        RoyaleSFX.zap();
        showBanner(`😅 ${timedOut ? "超時" : "答錯"}（答案 ${correctAns}）！脈衝未解鎖，減速 3 秒！`, 1700);
    } else {
        me.hsLives = Math.max(0, (me.hsLives || 1) - 1);
        me.hsCatches = (me.hsCatches || 0) + 1;
        me.hsInvuln = 2.4;
        RoyaleSFX.zap();
        if (me.hsLives <= 0) {
            recordElimination(me, `捉迷藏救命題${timedOut ? "超時" : "答錯"}：${hq ? hq.q : ""}（答案 ${correctAns}）`);
            me.alive = false;
            me.mesh.visible = false;
            forceSync = true;
            showBanner(`💀 ${timedOut ? "超時" : "答錯"}（答案 ${correctAns}）生命歸零！進入觀戰`, 2000);
            switchSpectateTarget();
            setSpectateBarVisible(true);
            updateAliveHud();
        } else {
            const db = HS_DEBUFFS[Math.floor(Math.random() * HS_DEBUFFS.length)];
            me.hsDebuff = db.id;
            me.hsDebuffTimer = HS_DEBUFF_SEC;
            showBanner(`🤪 ${timedOut ? "超時" : "答錯"}（答案 ${correctAns}）！中了【${db.label}】8 秒！`, 1900);
        }
    }
    updateHideSeekHud(true);
}

// -------------------- 關卡 5：🪢 拍 7 跳大繩 (jump_seven · 方案 C 智能混合版) --------------------
function buildJumpSeven() {
    scene.background = new THREE.Color(0x28184d);
    scene.fog = new THREE.Fog(0x3a1f6e, 50, 175);

    // 霓虹日落天空穹頂
    const skyTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, 0, h);
        g.addColorStop(0.0, "#140f36");
        g.addColorStop(0.45, "#4c1d95");
        g.addColorStop(0.75, "#ec4899");
        g.addColorStop(1.0, "#fbbf24");
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    });
    arenaGroup.add(new THREE.Mesh(
        new THREE.SphereGeometry(160, 18, 12),
        new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    ));

    // 下方雲海
    const sea = new THREE.Mesh(
        new THREE.CircleGeometry(140, 28),
        new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.18 })
    );
    sea.rotation.x = -Math.PI / 2;
    sea.position.y = -22;
    arenaGroup.add(sea);

    // 高空跳繩長橋（黃黑警戒條紋邊緣）
    const brTex = makeCanvasTexture(512, 128, (ctx, w, h) => {
        ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#facc15";
        for (let x = 0; x < w; x += 32) {
            ctx.fillRect(x, 0, 16, 12);
            ctx.fillRect(x, h - 12, 16, 12);
        }
        ctx.strokeStyle = "rgba(86,204,242,0.45)"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
    });
    const bridge = new THREE.Mesh(
        new THREE.BoxGeometry(30, 1.4, 6.8),
        new THREE.MeshStandardMaterial({ map: brTex, roughness: 0.45 })
    );
    bridge.position.set(0, -0.7, 0);
    bridge.receiveShadow = true;
    arenaGroup.add(bridge);

    // 左右兩側「甩繩巨塔」＋旋轉發光輪
    [-16.4, 16.4].forEach((tx, ti) => {
        const tg = new THREE.Group();
        const col = ti === 0 ? 0xff4d6d : 0x38bdf8;
        const base = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.2, 8.5, 12), new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 }));
        base.position.y = 3.2; tg.add(base);
        const head = new THREE.Mesh(new THREE.SphereGeometry(1.6, 14, 12), new THREE.MeshStandardMaterial({ color: 0xffd166, roughness: 0.3 }));
        head.position.y = 8.4; tg.add(head);
        const wheel = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.22, 8, 20), new THREE.MeshBasicMaterial({ color: 0xffffff }));
        wheel.rotation.y = Math.PI / 2;
        wheel.position.set(ti === 0 ? 1.5 : -1.5, 3.6, 0);
        tg.add(wheel);
        tg.position.set(tx, 0, 0);
        arenaGroup.add(tg);
    });

    // 3D 巨型發光拋物線跳大繩（加粗霓虹管＋核心光珠＋地面紅色掃描警戒線！）
    const ropeGroup = new THREE.Group();
    ropeGroup.position.set(0, 3.6, 0);
    const segs = 20;
    const ropeMat = new THREE.MeshBasicMaterial({ color: 0xffe066 });
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xff4d6d });
    for (let i = 0; i <= segs; i++) {
        const u = (i / segs) * 2 - 1;
        const rx = u * 15.2;
        const ry = -3.45 * (1 - u * u);
        const bead = new THREE.Mesh(new THREE.SphereGeometry(i % 2 === 0 ? 0.44 : 0.30, 10, 8), i % 3 === 0 ? glowMat : ropeMat);
        bead.position.set(rx, ry, 0);
        ropeGroup.add(bead);
    }
    const dangerStrip = new THREE.Mesh(
        new THREE.BoxGeometry(30, 0.08, 0.42),
        new THREE.MeshBasicMaterial({ color: 0xff4d6d, transparent: true, opacity: 0.72 })
    );
    dangerStrip.position.set(0, 0.05, 0);
    arenaGroup.add(dangerStrip);
    arenaGroup.add(ropeGroup);
    matchState.jsRopeGroup = ropeGroup;

    // 決賽聚光燈光柱（方案 C：人少／決賽自動啟用輪流點名！）
    const spot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.9, 2.5, 18, 16, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.28, side: THREE.DoubleSide })
    );
    spot.visible = false;
    arenaGroup.add(spot);
    matchState.jsSpotMesh = spot;

    const active = matchState.actors.filter(a => a.alive);
    matchState.jsTurnMode = (matchState.roundIdx === 2 || active.length <= 8);
    matchState.jsTurnIdx = 0;
    matchState.jsWave = 0;
    matchState.jsFlyers = [];

    // 把存活角色整齊排在跳繩橋上
    active.forEach((a, i) => {
        const frac = active.length > 1 ? (i / (active.length - 1)) : 0.5;
        a.x = -12.6 + frac * 25.2;
        a.z = active.length > 10 ? (i % 2 === 0 ? -1.15 : 1.15) : 0;
        a.y = 0.2;
        a.jsJumpedThisWave = false;
        a.jsSurvivedWaves = 0;
        a.mesh.position.set(a.x, a.y, a.z);
        a.mesh.rotation.set(0, 0, 0);
    });

    nextSevenWave();
}

// ==================== 4E. 🔦 函數雷射陣（3D 坐標平面躲避戰） ====================
const LG_HALF = 12;   // 24 x 24 坐標平台：math x,y ∈ [-4, 4] 對應 world x = 3*mx, z = -3*my
const LG_CELL = 3;

function buildLaserGrid() {
    scene.background = new THREE.Color(0x0b1026);
    scene.fog = new THREE.Fog(0x0b1026, 36, 128);

    // 1024×1024 高清坐標平面貼圖（-4..+4 整數刻度、金色軸線、象限水印）
    const tex = makeCanvasTexture(1024, 1024, (ctx, w, h) => {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#101a3a");
        bg.addColorStop(0.5, "#172554");
        bg.addColorStop(1, "#1e1b4b");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        const toPx = mx => ((mx + 4) / 8) * w;
        const toPy = my => ((4 - my) / 8) * h;

        // 象限淡色水印
        ctx.font = "900 110px 'Segoe UI', sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillStyle = "rgba(86,204,242,0.14)";
        ctx.fillText("I",   toPx(2),  toPy(2));
        ctx.fillText("II",  toPx(-2), toPy(2));
        ctx.fillText("III", toPx(-2), toPy(-2));
        ctx.fillText("IV",  toPx(2),  toPy(-2));

        // 細網格線
        ctx.strokeStyle = "rgba(148,163,184,0.38)";
        ctx.lineWidth = 3;
        for (let i = -4; i <= 4; i++) {
            const px = toPx(i), py = toPy(i);
            ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, py); ctx.lineTo(w, py); ctx.stroke();
        }

        // 發光金色 x 軸 / y 軸
        ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(0, toPy(0)); ctx.lineTo(w, toPy(0)); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(toPx(0), 0); ctx.lineTo(toPx(0), h); ctx.stroke();

        // 軸標籤 x / y
        ctx.fillStyle = "#ffe699";
        ctx.font = "900 64px 'Segoe UI', sans-serif";
        ctx.fillText("x", w - 42, toPy(0) - 42);
        ctx.fillText("y", toPx(0) + 42, 46);

        // 整數刻度標籤
        ctx.font = "900 34px 'Segoe UI', sans-serif";
        ctx.fillStyle = "#f8fafc";
        for (let i = -3; i <= 3; i++) {
            if (i === 0) continue;
            ctx.fillText(String(i), toPx(i), toPy(0) + 34);
            ctx.fillText(String(i), toPx(0) - 34, toPy(i));
        }
        ctx.fillStyle = "#ffd166";
        ctx.fillText("0", toPx(0) - 24, toPy(0) + 32);

        // 外框霓虹線
        ctx.strokeStyle = "#56ccf2"; ctx.lineWidth = 14;
        ctx.strokeRect(7, 7, w - 14, h - 14);
    });

    const board = new THREE.Mesh(
        new THREE.PlaneGeometry(LG_HALF * 2, LG_HALF * 2),
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.45 })
    );
    board.rotation.x = -Math.PI / 2;
    board.receiveShadow = true;
    arenaGroup.add(board);

    const baseSlab = new THREE.Mesh(
        new THREE.BoxGeometry(LG_HALF * 2 + 1.2, 2.0, LG_HALF * 2 + 1.2),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 })
    );
    baseSlab.position.y = -1.04;
    arenaGroup.add(baseSlab);

    // 四周 8 支科幻雷射發射塔與高空能量光環
    const towerPositions = [
        [-13.6, -13.6], [0, -13.6], [13.6, -13.6],
        [-13.6, 0], [13.6, 0],
        [-13.6, 13.6], [0, 13.6], [13.6, 13.6]
    ];
    towerPositions.forEach(([tx, tz]) => {
        const pillar = new THREE.Mesh(
            new THREE.CylinderGeometry(0.45, 0.72, 9.5, 10),
            new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4 })
        );
        pillar.position.set(tx, 4.75, tz);
        arenaGroup.add(pillar);
        const cap = new THREE.Mesh(
            new THREE.SphereGeometry(0.68, 12, 10),
            new THREE.MeshBasicMaterial({ color: 0xf43f5e })
        );
        cap.position.set(tx, 9.8, tz);
        arenaGroup.add(cap);
    });
    const halo = new THREE.Mesh(
        new THREE.TorusGeometry(19.5, 0.35, 10, 48),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
    );
    halo.rotation.x = Math.PI / 2;
    halo.position.y = 10.2;
    arenaGroup.add(halo);

    // 預建 8 × 8（64 格）雷射危險區 Pool（零執行期配置記憶體）
    const floorGeo = new THREE.PlaneGeometry(LG_CELL - 0.14, LG_CELL - 0.14);
    const beamGeo = new THREE.BoxGeometry(LG_CELL - 0.25, 8.2, LG_CELL - 0.25);
    matchState.lgCells = [];
    for (let ix = 0; ix < 8; ix++) {
        for (let iz = 0; iz < 8; iz++) {
            const mx = -3.5 + ix;
            const my = 3.5 - iz;
            const wx = mx * LG_CELL;
            const wz = -my * LG_CELL;
            const fMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.4, side: THREE.DoubleSide });
            const fMesh = new THREE.Mesh(floorGeo, fMat);
            fMesh.rotation.x = -Math.PI / 2;
            fMesh.position.set(wx, 0.08, wz);
            fMesh.visible = false;
            arenaGroup.add(fMesh);

            const bMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.56 });
            const bMesh = new THREE.Mesh(beamGeo, bMat);
            bMesh.position.set(wx, 4.15, wz);
            bMesh.visible = false;
            arenaGroup.add(bMesh);

            matchState.lgCells.push({ mx, my, wx, wz, fMesh, fMat, bMesh, bMat, danger: false });
        }
    }

    const active = matchState.actors.filter(a => a.alive);
    const isFinal = matchState.roundIdx === 2;
    const spRng = ROYALE_Q.makeRng((matchState.roundSeed + 613) >>> 0);
    active.forEach(a => {
        a.x = (spRng() - 0.5) * 14;
        a.z = (spRng() - 0.5) * 14;
        a.y = 0.2;
        a.lgLives = isFinal ? 1 : 2;
        a.lgInvuln = 0;
        a.lgSurvivedWaves = 0;
        a.lgTarget = null;
        a.mesh.position.set(a.x, a.y, a.z);
        a.mesh.rotation.set(0, 0, 0);
    });

    matchState.lgWave = 0;
    matchState.lgFlyers = [];
    nextLaserWave();
}

function nextLaserWave() {
    matchState.lgWave++;
    const w = matchState.lgWave;
    matchState.lgPhase = "warn";
    matchState.lgDur = w >= 5 ? 3.8 : (w >= 3 ? 4.3 : 4.8);
    matchState.lgTimer = matchState.lgDur;
    matchState.lastTickSec = -1;
    matchState.lgWaveObj = seededQ(
        matchState.roundSeed + 4000 + w * 79,
        () => ROYALE_Q.makeLaserWave(currentLang, w)
    );

    const safeCells = [];
    const dangerCells = [];
    matchState.lgCells.forEach(c => {
        c.danger = Boolean(matchState.lgWaveObj.isDanger(c.mx, c.my));
        c.fMesh.visible = false;
        c.bMesh.visible = false;
        c.fMat.color.setHex(0xf59e0b);
        c.fMat.opacity = 0.38;
        if (c.danger) dangerCells.push(c);
        else safeCells.push(c);
    });

    // 決定每位 Bot 本波跑向安全格或誤入危險格
    matchState.actors.filter(a => a.alive && a.isBot).forEach(a => {
        const acc = Math.max(0.45, a.aiSkill - w * 0.03);
        const goSafe = a.rng ? (a.rng() < acc) : true;
        const pool = (goSafe && safeCells.length) ? safeCells : (dangerCells.length ? dangerCells : safeCells);
        const pickCell = pool[Math.floor((a.rng ? a.rng() : Math.random()) * pool.length)];
        a.lgTarget = pickCell ? {
            x: pickCell.wx + ((a.rng ? a.rng() : Math.random()) - 0.5) * 1.4,
            z: pickCell.wz + ((a.rng ? a.rng() : Math.random()) - 0.5) * 1.4
        } : { x: 0, z: 0 };
    });

    updateLaserHud(true);
}

function updateLaserHud(force) {
    const me = matchState.myActor;
    const wObj = matchState.lgWaveObj;
    if (!wObj) return;
    const mx = me ? (me.x / LG_CELL).toFixed(1) : "0.0";
    const my = me ? (-me.z / LG_CELL).toFixed(1) : "0.0";
    const lives = me && me.alive ? (me.lgLives || 0) : 0;
    const heart = lives > 0 ? "❤️".repeat(lives) : "💀";
    const key = `${matchState.lgWave}|${matchState.lgPhase}|${mx}|${my}|${lives}`;
    if (!force && key === matchState.lgHudKey) return;
    matchState.lgHudKey = key;
    const phaseTag = matchState.lgPhase === "fire"
        ? `<span style="color:#ff4d6d;">⚡ 雷射降臨中！</span>`
        : `<span style="color:#ffd166;">⏱️ 快逃出危險區！</span>`;
    $("hud-q-title").innerHTML = `🔦 第 ${matchState.lgWave} 波｜危險區：<span style="color:#ff8fb1;">${escapeHtml(wObj.title)}</span> ${phaseTag}`;
    $("hud-opts").innerHTML = `
        <div class="hud-opt c1" style="grid-column:span 2;">📍 你目前坐標：<strong>(${mx}, ${my})</strong></div>
        <div class="hud-opt c0">${heart} 生命：${lives}</div>
        <div class="hud-opt c3">💡 ${escapeHtml(wObj.hint)}</div>
    `;
}

// ==================== 4F. ⚖️ 高空天平拔河賽（紅藍團隊拉鋸） ====================
function buildTugOfWar() {
    scene.background = new THREE.Color(0x16143b);
    scene.fog = new THREE.Fog(0x16143b, 38, 130);

    // 紅隊橋面（左側 x ∈ [-17.5, -2.5]）與藍隊橋面（右側 x ∈ [2.5, 17.5]）
    const mkDeck = (colorA, colorB, label) => makeCanvasTexture(512, 256, (ctx, w, h) => {
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, colorA); g.addColorStop(1, colorB);
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(255,255,255,0.28)"; ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = "rgba(255,255,255,0.25)";
        ctx.font = "900 88px 'Microsoft JhengHei', sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(label, w / 2, h / 2);
    });

    const redGroup = new THREE.Group();
    redGroup.position.set(-10, 0, 0);
    const redMesh = new THREE.Mesh(
        new THREE.BoxGeometry(15, 1.5, 11),
        new THREE.MeshStandardMaterial({ map: mkDeck("#7f1d1d", "#dc2626", "RED"), roughness: 0.5 })
    );
    redMesh.position.y = -0.75; redMesh.receiveShadow = true;
    redGroup.add(redMesh);
    arenaGroup.add(redGroup);
    matchState.tugRedGroup = redGroup;

    const blueGroup = new THREE.Group();
    blueGroup.position.set(10, 0, 0);
    const blueMesh = new THREE.Mesh(
        new THREE.BoxGeometry(15, 1.5, 11),
        new THREE.MeshStandardMaterial({ map: mkDeck("#1d4ed8", "#1e3a8a", "BLUE"), roughness: 0.5 })
    );
    blueMesh.position.y = -0.75; blueMesh.receiveShadow = true;
    blueGroup.add(blueMesh);
    arenaGroup.add(blueGroup);
    matchState.tugBlueGroup = blueGroup;

    // 中央深淵警示光線
    const abyssLine = new THREE.Mesh(
        new THREE.BoxGeometry(5, 0.25, 11.4),
        new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.16 })
    );
    abyssLine.position.set(0, -1.6, 0);
    arenaGroup.add(abyssLine);

    // 3D 發光拔河巨繩＋中央金色天平標記球
    const ropeGroup = new THREE.Group();
    const rope = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 34, 12),
        new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xca8a04, emissiveIntensity: 0.45, roughness: 0.4 })
    );
    rope.rotation.z = Math.PI / 2;
    rope.position.set(0, 1.65, 0);
    ropeGroup.add(rope);
    const knot = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.95, 1),
        new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xf59e0b, emissiveIntensity: 0.65, roughness: 0.25 })
    );
    knot.position.set(0, 1.65, 0);
    ropeGroup.add(knot);
    arenaGroup.add(ropeGroup);
    matchState.tugRopeGroup = ropeGroup;
    matchState.tugKnot = knot;

    // 確定性交錯分隊（保證兩隊真人與總人數差距 ≤ 1）
    const active = matchState.actors.filter(a => a.alive);
    const rRingGeo = new THREE.RingGeometry(0.75, 1.02, 20);
    const redRingMat = new THREE.MeshBasicMaterial({ color: 0xf87171, side: THREE.DoubleSide });
    const blueRingMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa, side: THREE.DoubleSide });

    let rIdx = 0, bIdx = 0;
    active.forEach((a, i) => {
        a.tugTeam = (i % 2 === 0) ? "red" : "blue";
        a.tugPull = 0;
        a.tugGearBuff = 0;
        a.tugBotTimer = 2.0 + (a.rng ? a.rng() * 1.4 : Math.random() * 1.4);
        const k = a.tugTeam === "red" ? rIdx++ : bIdx++;
        const col = Math.floor(k / 3), row = k % 3;
        a.x = a.tugTeam === "red" ? (-5.0 - col * 2.1) : (5.0 + col * 2.1);
        a.z = (row - 1) * 2.7;
        a.y = 0.2;
        a.mesh.position.set(a.x, a.y, a.z);
        a.mesh.rotation.set(0, a.tugTeam === "red" ? -Math.PI / 2 : Math.PI / 2, 0);

        const tr = new THREE.Mesh(rRingGeo, a.tugTeam === "red" ? redRingMat : blueRingMat);
        tr.name = "tugRing";
        tr.rotation.x = -Math.PI / 2;
        tr.position.y = 0.08;
        a.mesh.add(tr);
    });

    matchState.tugTimer = 45;
    matchState.tugRopeOffset = 0;
    matchState.tugGears = [];
    matchState.tugGearTimer = 2.2;
    matchState.tugGearSeq = 0;
    matchState.tugQIdx = 0;
    matchState.tugCombo = 0;
    matchState.tugCooldown = 0;
    matchState.tugWinner = null;
    matchState.tugSettleDelay = 0;
    matchState.tugFallers = [];
    matchState.tugHudKey = "";

    nextTugQuestion();
    updateTugHud(true);
}

function spawnTugGearPair() {
    matchState.tugGearSeq++;
    const rng = ROYALE_Q.makeRng((matchState.roundSeed + 5000 + matchState.tugGearSeq * 97) >>> 0);
    ["red", "blue"].forEach(team => {
        const curCount = matchState.tugGears.filter(g => g.team === team).length;
        if (curCount >= 2) return;
        const gx = team === "red" ? (-5.0 - rng() * 9.0) : (5.0 + rng() * 9.0);
        const gz = (rng() - 0.5) * 6.8;
        const grp = new THREE.Group();
        const torus = new THREE.Mesh(
            new THREE.TorusGeometry(1.05, 0.26, 8, 18),
            new THREE.MeshBasicMaterial({ color: team === "red" ? 0xfbbf24 : 0x38bdf8 })
        );
        const core = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.62, 0),
            new THREE.MeshBasicMaterial({ color: 0xffffff })
        );
        const spTex = makeCanvasTexture(128, 64, (ctx, w, h) => {
            ctx.fillStyle = "rgba(11,16,38,0.88)"; ctx.fillRect(4, 6, w - 8, h - 12);
            ctx.strokeStyle = team === "red" ? "#fbbf24" : "#38bdf8"; ctx.lineWidth = 6; ctx.strokeRect(4, 6, w - 8, h - 12);
            ctx.fillStyle = "#fef08a"; ctx.font = "900 34px Segoe UI, sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText("⚡×2", w / 2, h / 2);
        });
        const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: spTex, transparent: true, depthTest: false }));
        label.scale.set(2.4, 1.2, 1);
        label.position.y = 1.65;
        grp.add(torus); grp.add(core); grp.add(label);
        grp.position.set(gx, 1.55, gz);
        arenaGroup.add(grp);
        matchState.tugGears.push({ team, x: gx, z: gz, mesh: grp, botDelay: 3.0 });
    });
}

function nextTugQuestion() {
    matchState.tugQIdx++;
    matchState.tugQuestion = seededQ(
        matchState.roundSeed + 6000 + matchState.tugQIdx * 53 + hashStr(myUid),
        () => ROYALE_Q.makeMcQuestion(currentLang)
    );
    updateTugHud(true);
}

function tugAnswer(idx) {
    if (!matchState.running || matchState.phase !== "playing" || matchState.currentGame !== "tug_of_war") return;
    if (matchState.tugWinner || matchState.tugCooldown > 0) return;
    const me = matchState.myActor;
    const q = matchState.tugQuestion;
    if (!me || !me.alive || !q) return;
    const letters = ["A", "B", "C", "D"];
    const correct = idx === q.ans;
    recordQuizAttempt({
        q: q.q,
        myAns: `${letters[idx]}. ${q.opts[idx] || ""}`,
        correctAns: `${letters[q.ans]}. ${q.opts[q.ans] || ""}`,
        exp: q.exp || "",
        correct
    });
    if (correct) {
        matchState.tugCombo++;
        const comboMult = Math.min(2.5, 1 + (matchState.tugCombo - 1) * 0.25);
        const gearMult = me.tugGearBuff > 0 ? 2 : 1;
        const pull = 5 * comboMult * gearMult;
        me.tugPull = (me.tugPull || 0) + pull;
        forceSync = true;
        RoyaleSFX.smash();
        showBanner(`⚡ 拉力 +${Math.round(pull)}！（連對 ×${comboMult.toFixed(2)}${gearMult > 1 ? " · ×2齒輪!" : ""}）`, 750);
        showLearnFeedback(true, "", q.exp || "", 1500);
        nextTugQuestion();
    } else {
        matchState.tugCombo = 0;
        matchState.tugCooldown = 1.3;
        me.tugPull = Math.max(0, (me.tugPull || 0) - 4);
        forceSync = true;
        RoyaleSFX.zap();
        showLearnFeedback(false, `${letters[q.ans]}. ${q.opts[q.ans]}`, q.exp || "", 2600);
        showBanner("❌ 答錯扣拉力 4 並立即換題！（不可連試選項）", 1000);
        // P0 #3 封死同題逐個試選項：答錯立即換新題！
        nextTugQuestion();
    }
}

function updateTugHud(force) {
    const me = matchState.myActor;
    const q = matchState.tugQuestion;
    if (!q) return;
    const redLead = -matchState.tugRopeOffset;
    const redPct = Math.max(5, Math.min(95, Math.round(50 + redLead / 2)));
    const cd = matchState.tugCooldown > 0;
    const gearOn = me && me.tugGearBuff > 0;
    const myTeamBadge = (me && me.tugTeam === "red")
        ? `<span style="color:#fca5a5;">🔴 紅隊</span>`
        : `<span style="color:#93c5fd;">🔵 藍隊</span>`;
    const key = `${matchState.tugQIdx}|${redPct}|${cd}|${matchState.tugCombo}|${gearOn}|${Boolean(matchState.tugWinner)}`;
    if (!force && key === matchState.tugHudKey) return;
    matchState.tugHudKey = key;
    const letters = ["A", "B", "C", "D"];
    $("hud-q-title").innerHTML = `
        <div class="tug-bar-wrap">
            <div class="tug-bar-red" style="width:${redPct}%;"></div>
            <div class="tug-bar-pin" style="left:${redPct}%;"></div>
        </div>
        <div>⚖️ ${myTeamBadge}｜${escapeHtml(q.q)} ${matchState.tugCombo >= 2 ? `<span style="color:#ffd166;">🔥×${matchState.tugCombo}</span>` : ""}${gearOn ? ` <span style="color:#4ade80;">⚡×2齒輪</span>` : ""}</div>
    `;
    $("hud-opts").innerHTML = q.opts.map((opt, i) =>
        `<button type="button" class="hud-opt c${i} tug-btn ${cd ? "disabled" : ""}" onclick="tugAnswer(${i})">${letters[i]}. ${escapeHtml(opt)}</button>`
    ).join("");
}

// ==================== 4G. 🤠 123 數學入子彈（牛仔圓環大亂射） ====================
function resolveBulletAction(rawChoice, isTrue, ammo, shieldStreak) {
    if (rawChoice === "reload_t" || rawChoice === "reload_f") {
        const pickedTrue = (rawChoice === "reload_t");
        return { kind: (pickedTrue === Boolean(isTrue)) ? "reload_ok" : "reload_jam" };
    }
    if (rawChoice === "block") {
        return { kind: (Number(shieldStreak) || 0) < 2 ? "block" : "idle" };
    }
    if (rawChoice === "fire") {
        if ((Number(ammo) || 0) >= 2) return { kind: "cannon" };
        if ((Number(ammo) || 0) >= 1) return { kind: "shoot" };
        return { kind: "idle" };
    }
    return { kind: "idle" };
}

function doesBulletHit(attKind, defKind) {
    if (attKind === "cannon") return defKind !== "cannon";
    if (attKind === "shoot") return defKind !== "block" && defKind !== "shoot" && defKind !== "cannon";
    return false;
}

function buildBulletDuel() {
    scene.background = new THREE.Color(0x261326);
    scene.fog = new THREE.Fog(0x261326, 36, 130);

    // 1024×1024 西部霓虹決鬥圓環地面貼圖
    const tex = makeCanvasTexture(1024, 1024, (ctx, w, h) => {
        const cx = w / 2, cy = h / 2;
        const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 512);
        bg.addColorStop(0, "#7c2d12");
        bg.addColorStop(0.58, "#451a03");
        bg.addColorStop(0.88, "#1e1b4b");
        bg.addColorStop(1, "#0f172a");
        ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

        // 羅盤星芒線
        ctx.strokeStyle = "rgba(255,209,102,0.22)";
        ctx.lineWidth = 4;
        for (let k = 0; k < 12; k++) {
            const ang = (k / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(ang) * 480, cy + Math.sin(ang) * 480);
            ctx.stroke();
        }
        // 同心圓決鬥圈
        [140, 290, 415, 470].forEach((rad, i) => {
            ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.strokeStyle = i === 3 ? "#f43f5e" : (i === 2 ? "#ffd166" : "rgba(255,230,153,0.35)");
            ctx.lineWidth = i === 3 ? 14 : 6;
            ctx.stroke();
        });
        ctx.fillStyle = "rgba(255,230,153,0.18)";
        ctx.font = "900 130px 'Segoe UI', sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText("1·2·3", cx, cy);
    });

    const ringDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(13.2, 14.0, 1.8, 40),
        new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55 })
    );
    ringDisc.position.y = -0.9;
    ringDisc.receiveShadow = true;
    arenaGroup.add(ringDisc);

    // 外圍 8 支西部霓虹柱與高空紅金光環
    for (let k = 0; k < 8; k++) {
        const ang = (k / 8) * Math.PI * 2;
        const px = Math.cos(ang) * 13.8, pz = Math.sin(ang) * 13.8;
        const post = new THREE.Mesh(
            new THREE.CylinderGeometry(0.35, 0.55, 7.5, 8),
            new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.6 })
        );
        post.position.set(px, 3.75, pz);
        arenaGroup.add(post);
        const lamp = new THREE.Mesh(
            new THREE.SphereGeometry(0.55, 10, 8),
            new THREE.MeshBasicMaterial({ color: k % 2 === 0 ? 0xffd166 : 0xf43f5e })
        );
        lamp.position.set(px, 7.8, pz);
        arenaGroup.add(lamp);
    }
    const topHalo = new THREE.Mesh(
        new THREE.TorusGeometry(13.8, 0.25, 8, 48),
        new THREE.MeshBasicMaterial({ color: 0xfb923c, transparent: true, opacity: 0.48 })
    );
    topHalo.rotation.x = Math.PI / 2;
    topHalo.position.y = 7.8;
    arenaGroup.add(topHalo);

    // 玩家沿圓環面向圓心站立，並於 arenaGroup 建立各自 FX（子彈球、護盾、裝彈光環）
    const active = matchState.actors.filter(a => a.alive);
    const radius = active.length > 12 ? 10.2 : 8.0;
    const isFinal = matchState.roundIdx === 2;
    const bulletGeo = new THREE.SphereGeometry(0.26, 8, 8);
    const bulletMat = new THREE.MeshBasicMaterial({ color: 0xffd166 });
    const shieldGeo = new THREE.SphereGeometry(1.18, 12, 10);
    const shieldMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.42, wireframe: false });
    const reloadGeo = new THREE.TorusGeometry(1.0, 0.14, 8, 18);
    const reloadMat = new THREE.MeshBasicMaterial({ color: 0x4ade80 });

    matchState.bdFxMap = {};
    active.forEach((a, i) => {
        const ang = (i / Math.max(1, active.length)) * Math.PI * 2;
        a.x = Math.cos(ang) * radius;
        a.z = Math.sin(ang) * radius;
        a.y = 0.2;
        a.bdAmmo = 0;
        a.bdLives = isFinal ? 1 : 2;
        a.bdShieldStreak = 0;
        a.bdKills = 0;
        a.bdElimWave = 0;
        a.bdSurvivedWaves = 0;
        a.mesh.position.set(a.x, a.y, a.z);
        a.mesh.rotation.set(0, Math.atan2(-a.x, -a.z), 0);

        const fx = new THREE.Group();
        fx.position.set(a.x, 0, a.z);
        const bullets = [];
        for (let b = 0; b < 3; b++) {
            const bm = new THREE.Mesh(bulletGeo, bulletMat);
            bm.visible = false;
            fx.add(bm);
            bullets.push(bm);
        }
        const sh = new THREE.Mesh(shieldGeo, shieldMat);
        sh.position.y = 1.05; sh.visible = false;
        fx.add(sh);
        const rl = new THREE.Mesh(reloadGeo, reloadMat);
        rl.rotation.x = Math.PI / 2; rl.position.y = 0.9; rl.visible = false;
        fx.add(rl);
        arenaGroup.add(fx);
        matchState.bdFxMap[a.uid] = { fx, bullets, shield: sh, reload: rl };
    });

    matchState.bdWave = 0;
    matchState.bdShots = [];
    matchState.bdFlyers = [];
    matchState.bdShotAssets = {
        geoS: new THREE.SphereGeometry(0.35, 8, 8),
        geoL: new THREE.SphereGeometry(0.75, 10, 10),
        matS: new THREE.MeshBasicMaterial({ color: 0xffd166 }),
        matL: new THREE.MeshBasicMaterial({ color: 0xf97316 })
    };
    nextBulletWave();
}

function nextBulletWave() {
    matchState.bdWave++;
    const w = matchState.bdWave;
    matchState.bdPhase = "choose";
    // P2 #10 後段加速，減少觀戰死時間
    const baseDur = w >= 6 ? 3.2 : (w >= 4 ? 3.8 : (w <= 2 ? 5.2 : 4.5));
    matchState.bdDur = Math.max(2.6, Math.round(baseDur * activeTimeScale() * 10) / 10);
    matchState.bdTimer = matchState.bdDur;
    matchState.bdMyChoice = null;
    matchState.lastTickSec = -1;
    if (w === 6) showBanner("🌪️ 驟死加速！決策時間縮短，連續防守易破防！", 1600);
    matchState.bdQuestion = seededQ(
        matchState.roundSeed + 7000 + w * 83,
        () => ROYALE_Q.makeTrueFalseQuestion(currentLang)
    );
    // 隱藏上一拍的護盾與裝彈光環
    Object.values(matchState.bdFxMap).forEach(f => {
        if (f.shield) f.shield.visible = false;
        if (f.reload) f.reload.visible = false;
    });
    updateBulletHud(true);
}

function bdSelectAction(act) {
    if (!["reload_t", "reload_f", "block", "fire"].includes(act)) return;
    if (!matchState.running || matchState.phase !== "playing" || matchState.currentGame !== "bullet_duel") return;
    if (matchState.bdPhase !== "choose") return;
    const me = matchState.myActor;
    if (!me || !me.alive) return;
    // P1 防亂猜鎖定：一旦選了是非題（reload_t / reload_f），本拍不可改選另一邊！
    if ((matchState.bdMyChoice === "reload_t" || matchState.bdMyChoice === "reload_f") &&
        (act === "reload_t" || act === "reload_f") && act !== matchState.bdMyChoice) {
        RoyaleSFX.zap();
        showBanner("🔒 本拍已鎖定答案，無法更改！", 750);
        return;
    }
    if (act === "block" && (me.bdShieldStreak || 0) >= 2) {
        RoyaleSFX.zap();
        showBanner("🔥 護盾連擋 2 拍過熱！本拍無法再擋！", 850);
        return;
    }
    if (act === "fire" && (me.bdAmmo || 0) <= 0) {
        RoyaleSFX.zap();
        showBanner("🔋 子彈不足！先答對是非題裝彈吧！", 850);
        return;
    }
    matchState.bdMyChoice = act;
    forceSync = true;
    if (isOnlineRoom && cfWs && cfWs.readyState === WebSocket.OPEN && me && me.alive) {
        sendCfMsg({
            type: "state",
            x: r1(me.x), y: r1(me.y), z: r1(me.z),
            vx: 0, vz: 0,
            alive: true, qualified: false, qt: 0,
            tp: 0, ba: matchState.bdWave + ":" + act, jw: 0,
            sc: Math.round(getActorSurvivalScore(me)), tr: 0,
            ri: matchState.roundIdx
        });
    }
    RoyaleSFX.tick();
    updateBulletHud(true);
}

function updateBulletHud(force) {
    const me = matchState.myActor;
    const q = matchState.bdQuestion;
    if (!q) return;
    if (!me || !me.alive) {
        const dKey = `dead|${matchState.bdWave}|${matchState.bdPhase}`;
        if (!force && dKey === matchState.bdHudKey) return;
        matchState.bdHudKey = dKey;
        $("hud-q-title").innerHTML = `💀 你已淘汰 · 觀戰第 ${matchState.bdWave} 拍中（【${escapeHtml(q.text)}】）`;
        $("hud-opts").innerHTML = `<div class="hud-opt c1" style="grid-column:span 4;">👀 觀戰模式：等待其他選手決出勝負！</div>`;
        return;
    }
    const ammo = me.bdAmmo || 0;
    const lives = me.bdLives || 0;
    const streak = me ? (me.bdShieldStreak || 0) : 0;
    const overheated = streak >= 2;
    const pick = matchState.bdMyChoice || "";
    const key = `${matchState.bdWave}|${matchState.bdPhase}|${ammo}|${lives}|${streak}|${pick}`;
    if (!force && key === matchState.bdHudKey) return;
    matchState.bdHudKey = key;

    const heart = lives > 0 ? "❤️".repeat(lives) : "💀";
    const ammoIcons = ammo > 0 ? "🟡".repeat(ammo) : "（空）";
    const fireLabel = ammo >= 2 ? "💥 破防大炮 (2彈)" : (ammo === 1 ? "🔫 開槍 (1彈)" : "🔫 開槍 (需1彈)");
    const sel = id => pick === id ? " win" : "";

    if (matchState.bdPhase === "resolve") {
        $("hud-q-title").innerHTML = `🤠 第 ${matchState.bdWave} 拍揭曉！【${escapeHtml(q.text)}】→ <strong style="color:${q.isTrue ? "#4ade80" : "#ff8fb1"};">${q.isTrue ? "✅ 對" : "❌ 錯"}</strong>`;
        $("hud-opts").innerHTML = `<div class="hud-opt c2" style="grid-column:span 4;">🔫 子彈：${ammoIcons} ｜ ${heart} ｜ 場上槍戰結算中！</div>`;
        return;
    }
    $("hud-q-title").innerHTML = `🤠 第 ${matchState.bdWave} 拍｜1·2·3 出招！【 <strong>${escapeHtml(q.text)}</strong> 】<span style="color:#ffd166;font-size:13px;">｜彈：${ammoIcons}｜${heart}</span>`;
    $("hud-opts").innerHTML = `
        <button type="button" class="hud-opt c3 tug-btn${sel("reload_t")}" onclick="bdSelectAction('reload_t')">1. 🔋 入彈(對✅)</button>
        <button type="button" class="hud-opt c0 tug-btn${sel("reload_f")}" onclick="bdSelectAction('reload_f')">2. 🔋 入彈(錯❌)</button>
        <button type="button" class="hud-opt c1 tug-btn${overheated ? " disabled" : ""}${sel("block")}" onclick="bdSelectAction('block')">3. 🛡️ 擋槍${overheated ? "(過熱)" : ""}</button>
        <button type="button" class="hud-opt c2 tug-btn${ammo <= 0 ? " disabled" : ""}${sel("fire")}" onclick="bdSelectAction('fire')">4. ${fireLabel}</button>
    `;
}

function resolveBulletWave() {
    matchState.bdPhase = "resolve";
    matchState.bdDur = 1.65;
    matchState.bdTimer = 1.65;
    const q = matchState.bdQuestion;
    const alive = matchState.actors.filter(a => a.alive);
    const waveRng = ROYALE_Q.makeRng((matchState.roundSeed + 8000 + matchState.bdWave * 131) >>> 0);

    // 1) 收集每位存活者的本拍動作
    const actMap = {};
    alive.forEach(a => {
        let raw = "";
        if (a.isMe) {
            raw = matchState.bdMyChoice || "";
        } else if (a.isRemoteHuman) {
            const rp = remotePlayersMeta[a.uid];
            const ba = rp && typeof rp.ba === "string" ? rp.ba : "";
            const prefix = matchState.bdWave + ":";
            if (ba.startsWith(prefix)) raw = ba.slice(prefix.length);
        } else if (a.isBot) {
            const br = a.rng || waveRng;
            const ammo = a.bdAmmo || 0;
            const canBlock = (a.bdShieldStreak || 0) < 2;
            const roll = br();
            if (ammo >= 2) {
                raw = roll < 0.72 ? "fire" : (canBlock && roll < 0.9 ? "block" : (q.isTrue ? "reload_t" : "reload_f"));
            } else if (ammo === 1) {
                if (roll < 0.44) raw = "fire";
                else if (roll < 0.68 && canBlock) raw = "block";
                else {
                    const ansOk = br() < Math.max(0.45, a.aiSkill - 0.05);
                    raw = (ansOk ? q.isTrue : !q.isTrue) ? "reload_t" : "reload_f";
                }
            } else {
                if (canBlock && roll < 0.25) raw = "block";
                else {
                    const ansOk = br() < Math.max(0.48, a.aiSkill);
                    raw = (ansOk ? q.isTrue : !q.isTrue) ? "reload_t" : "reload_f";
                }
            }
        }
        actMap[a.uid] = resolveBulletAction(raw, q.isTrue, a.bdAmmo || 0, a.bdShieldStreak || 0);
    });

    // 2) 套用入彈、護盾與扣彈效果
    alive.forEach(a => {
        const res = actMap[a.uid];
        const fx = matchState.bdFxMap[a.uid];
        if (res.kind === "reload_ok") {
            a.bdAmmo = Math.min(3, (a.bdAmmo || 0) + 1);
            a.bdShieldStreak = 0;
            if (fx && fx.reload) fx.reload.visible = true;
        } else if (res.kind === "reload_jam") {
            a.bdShieldStreak = 0;
        } else if (res.kind === "block") {
            a.bdShieldStreak = (a.bdShieldStreak || 0) + 1;
            if (fx && fx.shield) fx.shield.visible = true;
        } else if (res.kind === "shoot") {
            a.bdAmmo = Math.max(0, (a.bdAmmo || 0) - 1);
            a.bdShieldStreak = 0;
        } else if (res.kind === "cannon") {
            a.bdAmmo = Math.max(0, (a.bdAmmo || 0) - 2);
            a.bdShieldStreak = 0;
        } else {
            a.bdShieldStreak = 0;
        }
    });

    // 3) 射擊目標選擇與命中結算（共用 bdShotAssets，防止每拍 GPU 記憶體洩漏）
    const dmgPending = {};
    const meNotes = [];
    if (!matchState.bdShotAssets) {
        matchState.bdShotAssets = {
            geoS: new THREE.SphereGeometry(0.35, 8, 8),
            geoL: new THREE.SphereGeometry(0.75, 10, 10),
            matS: new THREE.MeshBasicMaterial({ color: 0xffd166 }),
            matL: new THREE.MeshBasicMaterial({ color: 0xf97316 })
        };
    }
    const { geoS: shotGeoS, geoL: shotGeoL, matS: shotMatS, matL: shotMatL } = matchState.bdShotAssets;

    alive.forEach(a => {
        const act = actMap[a.uid];
        if (act.kind !== "shoot" && act.kind !== "cannon") return;
        const others = alive.filter(o => o.uid !== a.uid).sort((u, v) => (u.uid < v.uid ? -1 : (u.uid > v.uid ? 1 : 0)));
        if (!others.length) return;
        const sRng = ROYALE_Q.makeRng((matchState.roundSeed ^ hashStr(a.uid) ^ Math.imul(matchState.bdWave, 2654435761)) >>> 0);
        let target = null;
        if (others.length === 1) {
            target = others[0];
        } else {
            const unshielded = others.filter(o => actMap[o.uid].kind !== "block");
            const pool = (unshielded.length && sRng() < 0.65) ? unshielded : others;
            target = pool[Math.floor(sRng() * pool.length)];
        }
        if (!target) return;

        // 建立 3D 飛彈軌跡
        const isCan = act.kind === "cannon";
        const sm = new THREE.Mesh(isCan ? shotGeoL : shotGeoS, isCan ? shotMatL : shotMatS);
        sm.position.set(a.x, 1.15, a.z);
        arenaGroup.add(sm);
        matchState.bdShots.push({ mesh: sm, sx: a.x, sz: a.z, tx: target.x, tz: target.z, t: 0, dur: 0.45 });

        const tAct = actMap[target.uid];
        if (doesBulletHit(act.kind, tAct.kind)) {
            dmgPending[target.uid] = (dmgPending[target.uid] || 0) + 1;
            a.bdKills = (a.bdKills || 0) + 1;
            if (a.isMe) meNotes.push(isCan ? `💥 大炮破防轟中 ${target.name}！` : `🔫 擊中 ${target.name}！`);
            if (target.isMe) meNotes.push(isCan ? `💥 被 ${a.name} 大炮破盾轟中！` : `💔 被 ${a.name} 開槍擊中！`);
        } else {
            if (a.isMe) meNotes.push(tAct.kind === "block" ? `🛡️ ${target.name} 擋住了你的子彈！` : `⚡ 與 ${target.name} 火力對撞抵消！`);
            if (target.isMe) meNotes.push(tAct.kind === "block" ? `🛡️ 成功擋住 ${a.name} 的子彈！` : `⚡ 與 ${a.name} 子彈抵消！`);
        }
    });

    // 4) 扣除生命並處理淘汰飛離動畫（遠端真人由本人裝置權威淘汰，避免延遲誤殺）
    let meHit = false, meElim = false;
    alive.forEach(a => {
        const dmg = dmgPending[a.uid] || 0;
        if (dmg > 0) {
            a.bdLives = Math.max(0, (a.bdLives || 1) - 1); // 同拍最高扣 1 命，避免集體秒殺太慘烈
            if (a.isRemoteHuman && isOnlineRoom) {
                a.bdLives = Math.max(1, a.bdLives);
                a.vy = 6.5;
                return;
            }
            if (a.isMe) meHit = true;
            if (a.bdLives <= 0) {
                recordElimination(a, `123 數學入子彈第 ${matchState.bdWave} 拍淘汰`);
                a.alive = false;
                a.elimClock = matchState.roundClock;
                a.bdElimWave = matchState.bdWave;
                matchState.bdFlyers.push({ mesh: a.mesh, vx: a.x * 1.1, vy: 12, vz: a.z * 1.1, t: 1.1 });
                if (a.isMe) {
                    meElim = true;
                    forceSync = true;
                    switchSpectateTarget();
                    setSpectateBarVisible(true);
                }
            } else {
                a.vy = 6.5;
            }
        } else {
            a.bdSurvivedWaves = (a.bdSurvivedWaves || 0) + 1;
        }
    });

    // 5) 音效、答題記錄與個人戰報橫幅
    const me = matchState.myActor;
    if (me) {
        const myAct = actMap[me.uid];
        const myRaw = matchState.bdMyChoice || "";
        if ((me.alive || meElim) && (myRaw === "reload_t" || myRaw === "reload_f")) {
            const ok = myAct && myAct.kind === "reload_ok";
            recordQuizAttempt({
                q: q.text,
                myAns: myRaw === "reload_t" ? "對 (✓)" : "錯 (✗)",
                correctAns: q.isTrue ? "對 (✓)" : "錯 (✗)",
                exp: q.exp || "",
                correct: Boolean(ok)
            });
            showLearnFeedback(Boolean(ok), q.isTrue ? "對 (✓)" : "錯 (✗)", q.exp || "", 2400);
        }
        if (meElim) {
            RoyaleSFX.shatter();
            showBanner(`💥 淘汰出局！${meNotes[0] || "中彈飛出圓環！"}`, 1800);
        } else if (!me.alive) {
            // 觀戰中不再跳出「安全度過」提示
        } else if (meHit) {
            RoyaleSFX.zap();
            showBanner(`${meNotes[0] || "💔 中彈 -1 命！"}（剩 ${me.bdLives} 命）`, 1400);
        } else if (myAct && myAct.kind === "reload_ok") {
            RoyaleSFX.qualify();
            showBanner(`🔋 答對成功入彈！（現有 ${me.bdAmmo} 彈）${meNotes[0] ? " " + meNotes[0] : ""}`, 1300);
        } else if (myAct && myAct.kind === "reload_jam") {
            RoyaleSFX.zap();
            showBanner(`😅 卡彈啦！答案係【${q.isTrue ? "對" : "錯"}】！${meNotes[0] || ""}`, 1300);
        } else if (meNotes.length) {
            RoyaleSFX.smash();
            showBanner(meNotes[0], 1300);
        } else {
            RoyaleSFX.tick();
            showBanner(`✨ 安全度過第 ${matchState.bdWave} 拍！`, 1000);
        }
    }

    updateAliveHud();
    updateBulletHud(true);
}

// ==================== 4H. 🎪 數學大風吹・旋轉轉盤 (mingle_spin) ====================
const MG_ROOM_COUNT = 8;
const MG_ROOM_RING_R = 14.5;
const MG_ROOM_R = 2.65;
const MG_CAROUSEL_R = 8.2;

function buildMingleSpin() {
    scene.background = new THREE.Color(0x23144a);
    scene.fog = new THREE.Fog(0x23144a, 42, 145);

    // 外圍嘉年華圓形廣場地板
    const outerFloor = new THREE.Mesh(
        new THREE.CylinderGeometry(19.5, 20.5, 1.4, 48),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 })
    );
    outerFloor.position.y = -0.78;
    outerFloor.receiveShadow = true;
    arenaGroup.add(outerFloor);

    // 中央巨型糖果條紋旋轉轉盤
    const cTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
        const cx = w / 2, cy = h / 2;
        const cols = ["#ec4899", "#fbbf24", "#38bdf8", "#a855f7"];
        for (let i = 0; i < 12; i++) {
            const a0 = (i / 12) * Math.PI * 2;
            const a1 = ((i + 1) / 12) * Math.PI * 2;
            ctx.beginPath(); ctx.moveTo(cx, cy);
            ctx.arc(cx, cy, 256, a0, a1); ctx.closePath();
            ctx.fillStyle = cols[i % 4]; ctx.fill();
        }
        ctx.beginPath(); ctx.arc(cx, cy, 240, 0, Math.PI * 2);
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 10; ctx.stroke();
    });
    const carousel = new THREE.Group();
    const disc = new THREE.Mesh(
        new THREE.CylinderGeometry(MG_CAROUSEL_R, MG_CAROUSEL_R + 0.3, 0.5, 36),
        new THREE.MeshStandardMaterial({ map: cTex, roughness: 0.4 })
    );
    disc.position.y = -0.15; disc.receiveShadow = true;
    carousel.add(disc);
    const spire = new THREE.Mesh(
        new THREE.ConeGeometry(1.4, 5.2, 8),
        new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xb45309, emissiveIntensity: 0.4, roughness: 0.25 })
    );
    spire.position.y = 2.6;
    carousel.add(spire);
    arenaGroup.add(carousel);
    matchState.mgCarousel = carousel;

    // 四周 8 間發光圓形組隊房間（地環依人數變色：藍=空、黃=未滿、綠=剛好安全、紅=爆滿！）
    matchState.mgRooms = [];
    for (let i = 0; i < MG_ROOM_COUNT; i++) {
        const ang = (i / MG_ROOM_COUNT) * Math.PI * 2;
        const rx = Math.cos(ang) * MG_ROOM_RING_R;
        const rz = Math.sin(ang) * MG_ROOM_RING_R;
        const padMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x1d4ed8, emissiveIntensity: 0.35, roughness: 0.3 });
        const pad = new THREE.Mesh(new THREE.CylinderGeometry(MG_ROOM_R, MG_ROOM_R, 0.26, 24), padMat);
        pad.position.set(rx, 0.08, rz);
        arenaGroup.add(pad);

        const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
        const ring = new THREE.Mesh(new THREE.RingGeometry(MG_ROOM_R - 0.25, MG_ROOM_R + 0.12, 28), ringMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(rx, 0.23, rz);
        arenaGroup.add(ring);

        const signTex = makeCanvasTexture(192, 128, (ctx, w, h) => {
            ctx.fillStyle = "rgba(11,16,38,0.92)"; ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 8; ctx.strokeRect(4, 4, w - 8, h - 8);
            ctx.fillStyle = "#ffe699"; ctx.font = "900 42px Segoe UI, sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(`#${i + 1}`, w / 2, h * 0.36);
            ctx.fillStyle = "#bae6fd"; ctx.font = "900 34px Microsoft JhengHei, sans-serif";
            ctx.fillText(`0 人`, w / 2, h * 0.72);
        });
        const signMat = new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide });
        const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.6), signMat);
        sign.position.set(rx, 2.9, rz);
        sign.lookAt(0, 2.9, 0);
        arenaGroup.add(sign);

        matchState.mgRooms.push({ idx: i, x: rx, z: rz, r: MG_ROOM_R, padMat, ringMat, sign, signMat, lastSignKey: "", count: 0 });
    }

    const active = matchState.actors.filter(a => a.alive);
    const spRng = ROYALE_Q.makeRng((matchState.roundSeed + 901) >>> 0);
    active.forEach((a, i) => {
        const ang = (i / Math.max(1, active.length)) * Math.PI * 2;
        const rad = 2.6 + (i % 3) * 1.65 + spRng() * 0.4;
        a.x = Math.cos(ang) * rad;
        a.z = Math.sin(ang) * rad;
        a.y = 0.2;
        a.mgLives = 2;
        a.mgSurvivedWaves = 0;
        a.mgTargetRoom = -1;
        a.mgWrongOffset = 0;
        a.mesh.position.set(a.x, a.y, a.z);
    });

    matchState.mgWave = 0;
    matchState.mgFlyers = [];
    matchState.mgHudKey = "";
    nextMingleWave();
}

function nextMingleWave() {
    matchState.mgWave++;
    const alive = matchState.actors.filter(a => a.alive);
    const maxN = Math.min(6, Math.max(2, Math.floor(alive.length / 2)));
    matchState.mgPhase = "spin";
    matchState.mgDur = 3.2;
    matchState.mgTimer = 3.2;
    matchState.lastTickSec = -1;
    matchState.mgQuestion = seededQ(
        matchState.roundSeed + 9000 + matchState.mgWave * 71,
        () => ROYALE_Q.makeMingleQuestion(currentLang, maxN)
    );
    matchState.actors.filter(a => a.alive && a.isBot).forEach(a => {
        const br = a.rng || Math.random;
        a.mgKnowsAns = br() < Math.min(0.88, a.aiSkill + 0.14);
        a.mgTargetRoom = Math.floor(br() * MG_ROOM_COUNT);
    });
    updateMingleHud(true);
}

function getMingleRoomIndex(a) {
    for (const r of matchState.mgRooms) {
        if (Math.hypot(a.x - r.x, a.z - r.z) <= r.r) return r.idx;
    }
    return -1;
}

function updateMingleRoomCounts() {
    const alive = matchState.actors.filter(a => a.alive);
    const targetN = matchState.mgQuestion ? matchState.mgQuestion.targetN : 3;
    matchState.mgRooms.forEach(r => { r.count = 0; });
    alive.forEach(a => {
        const ri = getMingleRoomIndex(a);
        a.mgRoomIdx = ri;
        if (ri >= 0 && matchState.mgRooms[ri]) matchState.mgRooms[ri].count++;
    });
    const isJudge = matchState.mgPhase === "judge";
    matchState.mgRooms.forEach(r => {
        let col = 0x38bdf8;
        if (isJudge) {
            if (r.count === 0) col = 0x38bdf8;
            else if (r.count < targetN) col = 0xfacc15;
            else if (r.count === targetN) col = 0x22c55e;
            else col = 0xef4444;
        } else {
            // spin / rush 階段不劇透目標 N（只顯示中性人數色）
            col = r.count === 0 ? 0x38bdf8 : 0xa78bfa;
        }
        r.padMat.color.setHex(col);
        r.padMat.emissive.setHex(col);
        r.ringMat.color.setHex(col);
        // P2 #11 動態更新 3D 房間人數告示牌（spin/rush 階段絕不劇透 /targetN！）
        const sKey = isJudge ? `j:${r.count}/${targetN}` : `n:${r.count}`;
        if (r.signMat && r.lastSignKey !== sKey) {
            r.lastSignKey = sKey;
            const bgHex = !isJudge
                ? (r.count === 0 ? "rgba(11,16,38,0.9)" : "#312e81")
                : (r.count === 0 ? "rgba(11,16,38,0.9)" : (r.count < targetN ? "#854d0e" : (r.count === targetN ? "#14532d" : "#7f1d1d")));
            const bdHex = !isJudge ? "#ffd166" : (r.count === targetN ? "#4ade80" : (r.count > targetN ? "#f87171" : "#ffd166"));
            const oldMap = r.signMat.map;
            r.signMat.map = makeCanvasTexture(192, 128, (ctx, w, h) => {
                ctx.fillStyle = bgHex; ctx.fillRect(0, 0, w, h);
                ctx.strokeStyle = bdHex; ctx.lineWidth = 10; ctx.strokeRect(5, 5, w - 10, h - 10);
                ctx.fillStyle = "#ffe699"; ctx.font = "900 38px Segoe UI, sans-serif";
                ctx.textAlign = "center"; ctx.textBaseline = "middle";
                ctx.fillText(`#${r.idx + 1} 房`, w / 2, h * 0.34);
                ctx.fillStyle = "#ffffff"; ctx.font = "900 40px Microsoft JhengHei, sans-serif";
                ctx.fillText(isJudge ? `${r.count}/${targetN} 人` : `${r.count} 人`, w / 2, h * 0.72);
            });
            r.signMat.needsUpdate = true;
            if (oldMap && oldMap.dispose) oldMap.dispose();
        }
    });
}

function updateMingleHud(force) {
    const me = matchState.myActor;
    const q = matchState.mgQuestion;
    if (!q) return;
    const lives = me && me.alive ? (me.mgLives || 0) : 0;
    const heart = lives > 0 ? "❤️".repeat(lives) : "💀";
    const myRi = me && me.alive ? (typeof me.mgRoomIdx === "number" ? me.mgRoomIdx : -1) : -1;
    const myRoom = myRi >= 0 ? matchState.mgRooms[myRi] : null;
    const cnt = myRoom ? myRoom.count : 0;
    const key = `${matchState.mgWave}|${matchState.mgPhase}|${myRi}|${cnt}|${lives}`;
    if (!force && key === matchState.mgHudKey) return;
    matchState.mgHudKey = key;

    if (matchState.mgPhase === "spin") {
        $("hud-q-title").innerHTML = `🎪 第 ${matchState.mgWave} 輪｜轉盤旋轉中…準備聽題搶房門！`;
        $("hud-opts").innerHTML = `<div class="hud-opt c2" style="grid-column:span 4;">${heart} 音樂停下會出現算式，快跑進房間湊滿<strong>剛好 N 人</strong>！</div>`;
        return;
    }
    if (matchState.mgPhase === "judge") {
        $("hud-q-title").innerHTML = `🎪 結算揭曉！本輪答案是 <strong style="color:#4ade80;">N = ${q.targetN} 人</strong>！`;
        $("hud-opts").innerHTML = `<div class="hud-opt c1" style="grid-column:span 4;">🟢 綠燈剛好滿 ${q.targetN} 人＝安全！｜黃／紅燈／房外＝扣 1 命！</div>`;
        return;
    }
    let roomText = "🏃 還沒進房間（快計出 N 並跑向發光圓房！）";
    if (myRoom) {
        roomText = `🏠 ${myRi + 1} 號房：目前 ${cnt} 人（請先計算算式結果 N！）`;
    }
    $("hud-q-title").innerHTML = `🎪 第 ${matchState.mgWave} 輪｜每房必須剛好 <strong>【 ${escapeHtml(q.text)} 】</strong> 人！`;
    $("hud-opts").innerHTML = `
        <div class="hud-opt c${myRoom ? 2 : 1}" style="grid-column:span 3;">${roomText}</div>
        <div class="hud-opt c0">${heart} ${lives}命</div>
    `;
}

// ==================== 4I. 🐝 蜂巢大崩塌 (hex_collapse) ====================
const HX_LAYERS = [0, -6.5, -13.0];
const HX_RADIUS_HEX = 3;   // 半徑 3 六角網格 = 每層 37 格，3 層共 111 格
const HX_SIZE = 1.56;

function buildHexCollapse() {
    scene.background = new THREE.Color(0x1b1236);
    scene.fog = new THREE.Fog(0x1b1236, 36, 130);

    // 底部發光深淵熔岩平面
    const lava = new THREE.Mesh(
        new THREE.CircleGeometry(42, 32),
        new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.32 })
    );
    lava.rotation.x = -Math.PI / 2;
    lava.position.y = -21;
    arenaGroup.add(lava);

    // P0/P1 無障礙兼防劇透貼圖：未踩格保持中性正向數字（不預先劇透）；踩中後立即變色＋顯示「★SAFE」或「⚠ 裂！」！
    // 針對 Three.js r147 CylinderGeometry 頂面 UV（+U=+Z, +V=+X），畫布旋轉 -90° 令所有數字正向面向鏡頭！
    const sharedGeo = new THREE.CylinderGeometry(1.48, 1.48, 0.45, 6);
    matchState.hxSharedGeo = sharedGeo;
    matchState.hxTexCache = {};
    const getHexTex = (num, state) => {
        const st = state === "safe" ? "s" : (state === "danger" ? "d" : "u");
        const key = `${num}_${st}`;
        if (matchState.hxTexCache[key]) return matchState.hxTexCache[key];
        const tx = makeCanvasTexture(128, 128, (ctx, w, h) => {
            ctx.save();
            ctx.translate(w / 2, h / 2);
            ctx.rotate(-Math.PI / 2);
            ctx.translate(-w / 2, -h / 2);
            ctx.fillStyle = st === "s" ? "#064e3b" : (st === "d" ? "#7f1d1d" : "#1e293b");
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = st === "s" ? "#ffffff" : (st === "d" ? "#fca5a5" : "rgba(255,255,255,0.5)");
            ctx.lineWidth = st === "s" ? 12 : 6;
            if (st === "d" && ctx.setLineDash) ctx.setLineDash([12, 8]);
            ctx.strokeRect(8, 8, w - 16, h - 16);
            if (ctx.setLineDash) ctx.setLineDash([]);
            if (st !== "u") {
                ctx.fillStyle = st === "s" ? "#fef08a" : "#fecaca";
                ctx.font = "900 24px Microsoft JhengHei, sans-serif";
                ctx.textAlign = "center"; ctx.textBaseline = "middle";
                ctx.fillText(st === "s" ? "★SAFE" : "⚠ 裂！", w / 2, 28);
            }
            ctx.fillStyle = "#ffffff";
            ctx.font = "900 54px Segoe UI, sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(String(num), w / 2, st === "u" ? 66 : 76);
            ctx.restore();
        });
        matchState.hxTexCache[key] = tx;
        return tx;
    };
    matchState.hxGetTex = getHexTex;

    const layerCols = [0xf59e0b, 0x38bdf8, 0xa855f7];
    const numRng = ROYALE_Q.makeRng((matchState.roundSeed + 1234) >>> 0);
    matchState.hxTiles = [];

    HX_LAYERS.forEach((ly, li) => {
        for (let q = -HX_RADIUS_HEX; q <= HX_RADIUS_HEX; q++) {
            for (let r = -HX_RADIUS_HEX; r <= HX_RADIUS_HEX; r++) {
                if (Math.abs(q + r) > HX_RADIUS_HEX) continue;
                const x = HX_SIZE * Math.sqrt(3) * (q + r / 2);
                const z = HX_SIZE * 1.5 * r;
                const num = 1 + Math.floor(numRng() * 36);
                const mat = new THREE.MeshStandardMaterial({
                    map: getHexTex(num, "unknown"),
                    color: layerCols[li],
                    roughness: 0.35
                });
                const mesh = new THREE.Mesh(sharedGeo, mat);
                mesh.position.set(x, ly - 0.225, z);
                arenaGroup.add(mesh);
                matchState.hxTiles.push({
                    layer: li, x, y: ly, z, num, mesh, mat, baseCol: layerCols[li],
                    broken: false, breaking: false, breakTimer: 0, revealed: false
                });
            }
        }
    });

    const active = matchState.actors.filter(a => a.alive);
    const spRng = ROYALE_Q.makeRng((matchState.roundSeed + 5678) >>> 0);
    active.forEach((a, i) => {
        const ang = (i / Math.max(1, active.length)) * Math.PI * 2;
        const rad = 2.0 + spRng() * 5.8;
        a.x = Math.cos(ang) * rad;
        a.z = Math.sin(ang) * rad;
        a.y = 0.25;
        a.hxSurvivedSec = 0;
        a.hxTargetTile = null;
        a.mesh.position.set(a.x, a.y, a.z);
    });

    matchState.hxTimer = 55;
    matchState.hxWave = 0;
    matchState.hxHudKey = "";
    nextHexRule();
}

function nextHexRule() {
    matchState.hxWave++;
    matchState.hxRuleTimer = 7.5;
    matchState.hxRule = seededQ(
        matchState.roundSeed + 10000 + matchState.hxWave * 89,
        () => ROYALE_Q.makeHexRule(currentLang, matchState.hxWave)
    );
    matchState.hxTiles.forEach(t => {
        if (t.broken) return;
        t.revealed = false;
        if (!t.breaking) {
            t.mat.color.setHex(t.baseCol);
            if (matchState.hxGetTex) {
                t.mat.map = matchState.hxGetTex(t.num, "unknown");
                t.mat.needsUpdate = true;
            }
        }
    });
    updateHexHud(true);
}

function updateHexHud(force) {
    const r = matchState.hxRule;
    if (!r) return;
    const sec = Math.max(0, Math.ceil(matchState.hxTimer));
    const me = matchState.myActor;
    const layerNum = me && me.alive ? (me.y > -3 ? 1 : (me.y > -9.5 ? 2 : 3)) : 0;
    const key = `${matchState.hxWave}|${sec}|${layerNum}`;
    if (!force && key === matchState.hxHudKey) return;
    matchState.hxHudKey = key;
    $("hud-q-title").innerHTML = `🐝 第 ${matchState.hxWave} 波｜規則：<strong style="color:#4ade80;">${escapeHtml(r.title)}</strong>（剩 ${sec}s）`;
    $("hud-opts").innerHTML = `
        <div class="hud-opt c3" style="grid-column:span 3;">💡 ${escapeHtml(r.hint)}（踩中無敵格還可加速！）</div>
        <div class="hud-opt c1">${layerNum ? `第 ${layerNum} / 3 層` : "💀 已墜落"}</div>
    `;
}

// ==================== 4J. 💣 數學傳炸彈 (bomb_pass) ====================
const BP_RADIUS = 19.5;

function ensureBombMesh(a) {
    if (!a || !a.mesh || a.bombMesh || typeof THREE.SphereGeometry !== "function") return;
    const grp = new THREE.Group();
    const ball = new THREE.Mesh(
        new THREE.SphereGeometry(0.62, 12, 10),
        new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0x7f1d1d, emissiveIntensity: 0.55, roughness: 0.3 })
    );
    const core = new THREE.Mesh(
        new THREE.SphereGeometry(0.28, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xff4d6d })
    );
    core.position.set(0, 0.05, -0.52);
    const spark = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
    );
    spark.position.set(0, 0.85, 0);
    const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.88, 1.18, 24),
        new THREE.MeshBasicMaterial({ color: 0xff4d6d, side: THREE.DoubleSide, transparent: true, opacity: 0.82 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, -2.35, 0);
    grp.add(ball, core, spark, ring);
    grp.position.set(0, 2.45, 0);
    grp.visible = false;
    a.mesh.add(grp);
    a.bombMesh = grp;
    a.bombSpark = spark;
}

function spawnBombArc(sx, sy, sz, tx, ty, tz) {
    if (!arenaGroup || typeof THREE.SphereGeometry !== "function") return;
    const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xff4d6d })
    );
    mesh.position.set(sx, sy, sz);
    arenaGroup.add(mesh);
    matchState.bpArcs.push({ mesh, sx, sy, sz, tx, ty, tz, t: 0, dur: 0.28 });
}

function transferBomb(fromActor, toActor, sendNet) {
    if (!fromActor || !toActor || fromActor === toActor) return false;
    if (!fromActor.bpHasBomb || toActor.bpHasBomb || !toActor.alive) return false;
    fromActor.bpHasBomb = false;
    fromActor.bpImmunity = 1.6;
    fromActor.boostTimer = Math.max(fromActor.boostTimer || 0, 1.1);
    if (fromActor.bombMesh) fromActor.bombMesh.visible = false;

    toActor.bpHasBomb = true;
    toActor.bpPassCd = 0.45;
    ensureBombMesh(toActor);
    if (toActor.bombMesh) toActor.bombMesh.visible = true;

    spawnBombArc(fromActor.x, fromActor.y + 2.1, fromActor.z, toActor.x, toActor.y + 2.1, toActor.z);
    spawnBumpRing(toActor.x, toActor.y + 0.55, toActor.z, 0xff4d6d);
    if (fromActor.isMe || toActor.isMe) forceSync = true;
    if (sendNet && fromActor.isMe && toActor.isRemoteHuman) {
        const dx = toActor.x - fromActor.x, dz = toActor.z - fromActor.z, d = Math.hypot(dx, dz) || 1;
        sendBumpEventBatch([{ uid: toActor.uid, ix: r1((dx / d) * 14), iz: r1((dz / d) * 14) }], fromActor.name, true);
    }
    return true;
}

function buildBombPass() {
    scene.background = new THREE.Color(0x241024);
    scene.fog = new THREE.Fog(0x241024, 38, 138);

    const floorTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
        const cx = w / 2, cy = h / 2;
        const g = ctx.createRadialGradient(cx, cy, 20, cx, cy, 256);
        g.addColorStop(0, "#312e81");
        g.addColorStop(0.65, "#1e1b4b");
        g.addColorStop(1, "#7f1d1d");
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(255,209,102,0.28)"; ctx.lineWidth = 6;
        [80, 160, 238].forEach(r => { ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke(); });
    });
    const floor = new THREE.Mesh(
        new THREE.CylinderGeometry(BP_RADIUS, BP_RADIUS + 0.8, 1.8, 40),
        new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55 })
    );
    floor.position.y = -0.9;
    floor.receiveShadow = true;
    arenaGroup.add(floor);

    const rim = new THREE.Mesh(
        new THREE.TorusGeometry(BP_RADIUS + 0.1, 0.38, 8, 48),
        new THREE.MeshBasicMaterial({ color: 0xff4d6d })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.25;
    arenaGroup.add(rim);

    // 4 根發光掩體柱（繞柱躲炸彈！）
    matchState.bpPillars = [];
    [[-7.5, -7.5], [7.5, -7.5], [-7.5, 7.5], [7.5, 7.5]].forEach(([px, pz], i) => {
        const cols = [0xf43f5e, 0xfbbf24, 0x38bdf8, 0xa855f7];
        const p = new THREE.Mesh(
            new THREE.CylinderGeometry(1.55, 1.75, 4.4, 12),
            new THREE.MeshStandardMaterial({ color: cols[i], emissive: cols[i], emissiveIntensity: 0.28, roughness: 0.35 })
        );
        p.position.set(px, 2.2, pz);
        arenaGroup.add(p);
        matchState.bpPillars.push({ x: px, z: pz, r: 1.55 });
    });

    // 4 個綠色加速踏板
    matchState.bpPads = [];
    [[0, -11], [0, 11], [-11, 0], [11, 0]].forEach(([px, pz]) => {
        const pad = new THREE.Mesh(
            new THREE.CylinderGeometry(1.45, 1.6, 0.16, 16),
            new THREE.MeshBasicMaterial({ color: 0x4ade80, transparent: true, opacity: 0.85 })
        );
        pad.position.set(px, 0.08, pz);
        arenaGroup.add(pad);
        matchState.bpPads.push({ x: px, z: pz, r: 1.65 });
    });

    const active = matchState.actors.filter(a => a.alive);
    const spRng = ROYALE_Q.makeRng((matchState.roundSeed + 1409) >>> 0);
    active.forEach((a, i) => {
        const ang = (i / Math.max(1, active.length)) * Math.PI * 2;
        const rad = 4.2 + (i % 3) * 3.8 + spRng() * 0.5;
        a.x = Math.cos(ang) * rad;
        a.z = Math.sin(ang) * rad;
        a.y = 0.2;
        a.bpHasBomb = false;
        a.bpImmunity = 0;
        a.bpPassCd = 0;
        a.bpPadCd = 0;
        a.bpSurvivedWaves = 0;
        a.bpBotThrowCd = 2.4 + spRng() * 2.2;
        ensureBombMesh(a);
        if (a.bombMesh) a.bombMesh.visible = false;
        a.mesh.position.set(a.x, a.y, a.z);
    });

    matchState.bpWave = 0;
    matchState.bpArcs = [];
    matchState.bpFlyers = [];
    matchState.bpQuizCd = 0;
    matchState.bpHudKey = "";
    nextBombWave();
}

function nextBombWave() {
    matchState.bpWave++;
    matchState.bpDur = matchState.bpWave >= 4 ? 9.5 : 11.0;
    matchState.bpTimer = matchState.bpDur;
    matchState.bpQuizCd = 0;
    matchState.lastTickSec = -1;
    matchState.bpQuestion = seededQ(
        matchState.roundSeed + 12000 + matchState.bpWave * 97,
        () => ROYALE_Q.makeTrueFalseQuestion(currentLang)
    );

    const alive = matchState.actors.filter(a => a.alive);
    alive.forEach(a => {
        a.bpHasBomb = false;
        a.bpImmunity = 0;
        a.bpPassCd = 0;
        if (a.bombMesh) a.bombMesh.visible = false;
    });

    const excess = Math.max(1, alive.length - matchState.targetQualify);
    const bombCount = Math.max(1, Math.min(5, Math.min(Math.max(1, alive.length - 1), Math.ceil(excess * 0.45))));
    const ranked = alive.slice().sort((a, b) =>
        hashStr(a.uid + ":" + matchState.roundSeed + ":" + matchState.bpWave) -
        hashStr(b.uid + ":" + matchState.roundSeed + ":" + matchState.bpWave)
    );
    ranked.slice(0, bombCount).forEach(a => {
        a.bpHasBomb = true;
        ensureBombMesh(a);
        if (a.bombMesh) a.bombMesh.visible = true;
        if (a.isMe) {
            RoyaleSFX.zap();
            showBanner("💣 炸彈在你頭上！快「💥 撞」對手或答是非題甩鍋！", 1600);
        }
    });
    updateBombHud(true);
}

function bpAnswer(pickedTrue) {
    if (!matchState.running || matchState.phase !== "playing" || matchState.currentGame !== "bomb_pass") return;
    const me = matchState.myActor;
    const q = matchState.bpQuestion;
    if (!me || !me.alive || !me.bpHasBomb || !q || matchState.bpQuizCd > 0) return;

    const ok = Boolean(pickedTrue) === Boolean(q.isTrue);
    recordQuizAttempt({
        q: q.text,
        myAns: pickedTrue ? "對 (✓)" : "錯 (✗)",
        correctAns: q.isTrue ? "對 (✓)" : "錯 (✗)",
        exp: q.exp || "",
        correct: ok
    });
    showLearnFeedback(ok, q.isTrue ? "對 (✓)" : "錯 (✗)", q.exp || "", 2400);
    if (ok) {
        const cands = matchState.actors.filter(a => a !== me && a.alive && !a.bpHasBomb && (a.bpImmunity || 0) <= 0);
        const fallback = matchState.actors.filter(a => a !== me && a.alive && !a.bpHasBomb);
        const pool = cands.length ? cands : fallback;
        if (!pool.length) return;
        pool.sort((u, v) => Math.hypot(u.x - me.x, u.z - me.z) - Math.hypot(v.x - me.x, v.z - me.z));
        const target = pool[0];
        transferBomb(me, target, true);
        RoyaleSFX.qualify();
        showBanner(`🚀 答對遠距甩鍋！炸彈飛向 ${escapeHtml(target.name)}！`, 1200);
        matchState.bpQuestion = seededQ(
            matchState.roundSeed + 12500 + matchState.bpWave * 97 + Math.floor(matchState.roundClock * 10),
            () => ROYALE_Q.makeTrueFalseQuestion(currentLang)
        );
    } else {
        matchState.bpQuizCd = 1.5;
        me.stunTimer = Math.max(me.stunTimer || 0, 0.35);
        RoyaleSFX.zap();
        showBanner("❌ 答錯啦！冷卻 1.5 秒並立即換新題，也可撞人傳彈！", 1200);
        // P0 封死同題照抄：答錯立即換成全新是非題！
        matchState.bpQuestion = seededQ(
            matchState.roundSeed + 12800 + matchState.bpWave * 97 + Math.floor(matchState.roundClock * 100),
            () => ROYALE_Q.makeTrueFalseQuestion(currentLang)
        );
    }
    updateBombHud(true);
}

function updateBombHud(force) {
    const me = matchState.myActor;
    const q = matchState.bpQuestion;
    const sec = Math.max(0, Math.ceil(matchState.bpTimer));
    const hasB = Boolean(me && me.alive && me.bpHasBomb);
    const cd = matchState.bpQuizCd > 0;
    const bCount = matchState.actors.filter(a => a.alive && a.bpHasBomb).length;
    const key = `${matchState.bpWave}|${sec}|${hasB}|${cd}|${bCount}|${q ? q.text : ""}`;
    if (!force && key === matchState.bpHudKey) return;
    matchState.bpHudKey = key;
    if (hasB && q) {
        $("hud-q-title").innerHTML = `💣 炸彈倒數 <strong style="color:#ff4d6d;">${sec}s</strong>！秒答遠距甩鍋：【${escapeHtml(q.text)}】`;
        $("hud-opts").innerHTML = `
            <button type="button" class="hud-opt c3 tug-btn${cd ? " disabled" : ""}" style="grid-column:span 2;" onclick="bpAnswer(true)">1. ✅ 對（甩給最近對手！）</button>
            <button type="button" class="hud-opt c0 tug-btn${cd ? " disabled" : ""}" style="grid-column:span 2;" onclick="bpAnswer(false)">2. ❌ 錯（甩給最近對手！）</button>
        `;
    } else {
        $("hud-q-title").innerHTML = `💣 第 ${matchState.bpWave} 輪｜場上炸彈：<strong style="color:#ff8fb1;">${bCount} 顆</strong>（倒數 ${sec}s）`;
        $("hud-opts").innerHTML = `<div class="hud-opt c1" style="grid-column:span 4;">🏃 快躲開頭頂冒炸彈的同學！善用加速踏板與柱子走位！</div>`;
    }
}

// ==================== 4K. 🧱 數學洞洞牆 (wall_dash) ====================
const WD_HALF_X = 11.2;
const WD_LANE_X = [-8.1, -2.7, 2.7, 8.1];

function buildWallDash() {
    scene.background = new THREE.Color(0x111a3b);
    scene.fog = new THREE.Fog(0x111a3b, 38, 130);

    const floorTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
        ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 0, w, h);
        const cols = ["rgba(239,68,68,0.28)", "rgba(59,130,246,0.28)", "rgba(245,158,11,0.28)", "rgba(16,185,129,0.28)"];
        const labels = ["A", "B", "C", "D"];
        for (let i = 0; i < 4; i++) {
            const x = i * (w / 4);
            ctx.fillStyle = cols[i]; ctx.fillRect(x + 4, 0, w / 4 - 8, h);
            ctx.fillStyle = "rgba(255,255,255,0.65)";
            ctx.font = "900 84px Segoe UI, sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(labels[i], x + w / 8, h * 0.62);
        }
    });
    const floor = new THREE.Mesh(
        new THREE.BoxGeometry(WD_HALF_X * 2 + 0.6, 1.4, 28.4),
        new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55 })
    );
    floor.position.set(0, -0.7, 0);
    floor.receiveShadow = true;
    arenaGroup.add(floor);

    // 左右霓虹護欄（後方 z > 14.5 開放懸崖！）
    [-WD_HALF_X - 0.35, WD_HALF_X + 0.35].forEach(rx => {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.2, 25.2), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        rail.position.set(rx, 0.6, -1.6);
        arenaGroup.add(rail);
    });
    const cliffLine = new THREE.Mesh(new THREE.BoxGeometry(WD_HALF_X * 2, 0.14, 0.7), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
    cliffLine.position.set(0, 0.03, 13.9);
    arenaGroup.add(cliffLine);

    const active = matchState.actors.filter(a => a.alive);
    active.forEach((a, i) => {
        const col = i % 6, row = Math.floor(i / 6);
        a.x = (col - 2.5) * 3.2;
        a.z = row * 1.4 + 0.2;
        a.y = 0.2;
        a.wdSurvivedWaves = 0;
        a.mesh.position.set(a.x, a.y, a.z);
    });

    matchState.wdWave = 0;
    matchState.wdWalls = [];
    matchState.wdFlyers = [];
    matchState.wdHudKey = "";
    spawnWallDashWave();
}

function spawnWallDashWave() {
    matchState.wdWave++;
    const wIdx = matchState.wdWave;
    const baseQ = seededQ(matchState.roundSeed + 14000 + wIdx * 103, () => ROYALE_Q.makeMcQuestion(currentLang));
    const q = applyAntiFollow(baseQ, `${matchState.roundSeed}:wd:${wIdx}`);
    matchState.wdQuestion = q;
    const hasHurdle = wIdx >= 3;
    const speed = Math.min(14.5, (7.4 + wIdx * 0.72) / activeTimeScale());
    const letters = ["A", "B", "C", "D"];
    const grp = new THREE.Group();
    grp.position.set(0, 0, -38);

    // P0 防劇透：4 條跑道全部加上外觀完全對稱嘅門板（正確道為可衝破能量紙門，絕不預先開窿劇透！）
    const panelCols = ["#ef4444", "#3b82f6", "#f59e0b", "#10b981"];
    let correctDoor = null;
    for (let i = 0; i < 4; i++) {
        const isCorrect = i === q.ans;
        const lx = WD_LANE_X[i];
        const tx = makeCanvasTexture(256, 256, (ctx, w, h) => {
            ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = panelCols[i]; ctx.lineWidth = 14; ctx.strokeRect(8, 8, w - 16, h - 16);
            ctx.fillStyle = "#ffd166"; ctx.font = "900 58px Segoe UI, sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(letters[i], w / 2, 72);
            ctx.fillStyle = "#ffffff";
            drawFittedText(ctx, String(q.opts[i]), w / 2, 165, w - 34, 46, 20);
        });
        const block = new THREE.Mesh(
            new THREE.BoxGeometry(5.15, 5.2, 1.35),
            new THREE.MeshStandardMaterial({ map: tx, roughness: 0.45 })
        );
        block.position.set(lx, 2.6, 0);
        grp.add(block);
        if (isCorrect) {
            correctDoor = block;
            if (hasHurdle) {
                const bar = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.05, 0.7), new THREE.MeshBasicMaterial({ color: 0xfacc15 }));
                bar.position.set(lx, 0.55, 0.85);
                grp.add(bar);
            }
        }
    }
    arenaGroup.add(grp);
    matchState.wdWalls.push({ mesh: grp, correctDoor, z: -38, speed, ans: q.ans, q, hasHurdle, passed: false, meChecked: false, meWrong: false, meLogged: false });

    // Bot 選擇正確跑道
    matchState.actors.filter(a => a.alive && a.isBot).forEach(a => {
        const br = a.rng || Math.random;
        const ok = br() < Math.min(0.86, a.aiSkill + 0.08);
        const pickLane = ok ? q.ans : ((q.ans + 1 + Math.floor(br() * 3)) % 4);
        a.wdTargetX = WD_LANE_X[pickLane] + (br() - 0.5) * 2.2;
        a.wdTargetZ = 1.5 + br() * 5.0;
    });

    $("hud-q-title").innerHTML = `🧱 第 ${wIdx} 道牆｜${escapeHtml(q.q)}${hasHurdle ? ` <span style="color:#ffd166;">（⚠️ 洞口有矮欄要跳！）</span>` : ""}`;
    $("hud-opts").innerHTML = q.opts.map((o, i) =>
        `<div class="hud-opt c${i}">${letters[i]}. ${escapeHtml(o)}</div>`
    ).join("");
}

// ==================== 4L. 🪨 算式巨石斜坡 (boulder_slope) ====================
const BS_FINISH_Z = -132;
const BS_CHECKPOINTS = [-44, -88];
const BS_LANE_X = [-6.75, -2.25, 2.25, 6.75];

function bsGroundY(z) {
    return Math.max(0, Math.min(18.0, (4 - z) * (18.0 / 136)));
}

function buildBoulderSlope() {
    scene.background = new THREE.Color(0x1f2937);
    scene.fog = new THREE.Fog(0x374151, 45, 195);

    // 傾斜上坡跑道 Mesh
    const len = Math.hypot(142, 18.8);
    const slopeAng = Math.atan2(18.8, 142);
    const trackTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
        ctx.fillStyle = "#334155"; ctx.fillRect(0, 0, w, h);
        const laneBg = ["rgba(239,68,68,0.20)", "rgba(59,130,246,0.20)", "rgba(245,158,11,0.22)", "rgba(16,185,129,0.20)"];
        const laneBd = ["#f87171", "#60a5fa", "#fbbf24", "#34d399"];
        for (let i = 0; i < 4; i++) {
            const x0 = i * (w / 4);
            ctx.fillStyle = laneBg[i];
            ctx.fillRect(x0, 0, w / 4, h);
            ctx.fillStyle = "rgba(255,209,102,0.55)";
            ctx.fillRect(x0 - 2, 0, 4, h);
            ctx.fillStyle = laneBd[i];
            ctx.font = "900 44px Microsoft JhengHei, sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(`${i + 1}道`, x0 + w / 8, h * 0.5);
        }
    });
    trackTex.wrapS = trackTex.wrapT = THREE.RepeatWrapping;
    trackTex.repeat.set(1, 10);
    const track = new THREE.Mesh(
        new THREE.BoxGeometry(18.4, 1.4, len),
        new THREE.MeshStandardMaterial({ map: trackTex, roughness: 0.72 })
    );
    track.rotation.x = slopeAng;
    track.position.set(0, bsGroundY(-64) - 0.72, -64);
    track.receiveShadow = true;
    arenaGroup.add(track);

    // 山頂平地與黃金終點線＋皇冠
    const summit = new THREE.Mesh(
        new THREE.BoxGeometry(18.8, 1.4, 14),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
    );
    summit.position.set(0, 18.0 - 0.7, BS_FINISH_Z - 5);
    arenaGroup.add(summit);

    const fin = new THREE.Mesh(new THREE.BoxGeometry(18.4, 0.16, 2.0), new THREE.MeshBasicMaterial({ color: 0xffd166 }));
    fin.position.set(0, 18.04, BS_FINISH_Z);
    arenaGroup.add(fin);

    if (matchState.roundIdx === 2) {
        const extCrown = RoyaleModelLoader.clone("crown");
        const crown = extCrown || new THREE.Mesh(
            new THREE.TorusKnotGeometry(1.3, 0.38, 40, 8),
            new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xb45309, metalness: 0.7, roughness: 0.2 })
        );
        crown.position.set(0, 20.4, BS_FINISH_Z - 1);
        arenaGroup.add(crown);
        matchState.bsCrown = crown;
    }

    // 兩個綠色檢查點拱門
    BS_CHECKPOINTS.forEach((cpz, ci) => {
        const gy = bsGroundY(cpz);
        const strip = new THREE.Mesh(new THREE.BoxGeometry(18.4, 0.12, 1.2), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
        strip.position.set(0, gy + 0.04, cpz);
        arenaGroup.add(strip);
        [-9.2, 9.2].forEach(px => {
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 4.6, 8), new THREE.MeshBasicMaterial({ color: 0x10b981 }));
            post.position.set(px, gy + 2.3, cpz);
            arenaGroup.add(post);
        });
    });

    // 左右岩壁
    [-9.55, 9.55].forEach(wx => {
        const wall = new THREE.Mesh(new THREE.BoxGeometry(0.9, 5.2, len), new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.85 }));
        wall.rotation.x = slopeAng;
        wall.position.set(wx, bsGroundY(-64) + 1.8, -64);
        arenaGroup.add(wall);
    });

    // 共享巨石幾何與材質（零記憶體洩漏）
    matchState.bsBoulderGeo = new THREE.SphereGeometry(1.95, 14, 12);
    matchState.bsBoulderMat = new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0x7c2d12, emissiveIntensity: 0.4, roughness: 0.55 });
    matchState.bsBoulders = [];
    matchState.bsWave = 0;

    matchState.actors.filter(a => a.alive).forEach((a, i) => {
        const col = i % 6, row = Math.floor(i / 6);
        a.x = (col - 2.5) * 2.5;
        a.z = row * 1.1 + 0.8;
        a.y = bsGroundY(a.z) + 0.2;
        a.bsCheckpointZ = 4;
        a.bsCpIdx = 0;
        a.mesh.position.set(a.x, a.y, a.z);
    });

    nextBoulderWave();
}

function nextBoulderWave() {
    matchState.bsWave++;
    const w = matchState.bsWave;
    matchState.bsTimer = matchState.roundIdx === 2 ? 5.6 : 6.2;
    // P0 防劇透：前 2.0 秒讀題預備期，巨石尚未出現於跑道頂端！
    matchState.bsReleaseTimer = 2.0;
    matchState.bsReleased = false;
    matchState.bsMeHitThisWave = false;
    const obj = seededQ(
        matchState.roundSeed + 16000 + w * 109,
        () => ROYALE_Q.makeBoulderWave(currentLang, w)
    );
    matchState.bsWaveObj = obj;

    $("hud-q-title").innerHTML = `🪨 第 ${w} 波｜<strong style="color:#ffd166;">${escapeHtml(obj.ruleText)}</strong>`;
    $("hud-opts").innerHTML = obj.lanes.map((txt, i) =>
        `<div class="hud-opt c${i}">${i + 1}道：${escapeHtml(txt)}</div>`
    ).join("");
}

// ==================== 4M. 🏆 黃金數字搶山丘 (king_hill) ====================
const KH_ARENA_R = 20.5;
const KH_SUMMIT_R = 4.2;
const KH_ZONE_R = 4.3;
const KH_ZONE_POS = [
    { x: -9.8, z: -9.8, label: "A", col: 0xef4444 },
    { x:  9.8, z: -9.8, label: "B", col: 0x3b82f6 },
    { x: -9.8, z:  9.8, label: "C", col: 0xf59e0b },
    { x:  9.8, z:  9.8, label: "D", col: 0x10b981 }
];

function khGroundY(x, z) {
    const r = Math.hypot(x, z);
    if (r <= KH_SUMMIT_R) return 1.75;
    if (r >= 8.6) return 0;
    return (8.6 - r) * (1.75 / (8.6 - KH_SUMMIT_R));
}

function buildKingHill() {
    scene.background = new THREE.Color(0x1c1438);
    scene.fog = new THREE.Fog(0x1c1438, 40, 145);

    const floor = new THREE.Mesh(
        new THREE.CylinderGeometry(KH_ARENA_R, KH_ARENA_R + 0.8, 1.6, 40),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 })
    );
    floor.position.y = -0.8;
    floor.receiveShadow = true;
    arenaGroup.add(floor);

    // 中央低矮金字塔山丘（底半徑收細至 8.6，確保完全不穿過 A/B/C/D 四個答案圈！）
    const hill = new THREE.Mesh(
        new THREE.CylinderGeometry(KH_SUMMIT_R, 8.6, 1.75, 28),
        new THREE.MeshStandardMaterial({ color: 0xb45309, emissive: 0x78350f, emissiveIntensity: 0.35, roughness: 0.45 })
    );
    hill.position.y = 0.875;
    hill.receiveShadow = true;
    arenaGroup.add(hill);

    const summitRing = new THREE.Mesh(
        new THREE.TorusGeometry(KH_SUMMIT_R, 0.28, 10, 32),
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
    );
    summitRing.rotation.x = Math.PI / 2;
    summitRing.position.y = 1.82;
    arenaGroup.add(summitRing);
    matchState.khSummitMesh = summitRing;

    // 四個答案光圈
    matchState.khZones = [];
    KH_ZONE_POS.forEach((zp, idx) => {
        const tex = makeCanvasTexture(192, 192, (ctx, w, h) => {
            ctx.fillStyle = "#" + zp.col.toString(16).padStart(6, "0");
            ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 4, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 10;
            ctx.beginPath(); ctx.arc(w / 2, h / 2, w / 2 - 10, 0, Math.PI * 2); ctx.stroke();
            ctx.fillStyle = "#ffffff"; ctx.font = "900 92px Segoe UI, sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(zp.label, w / 2, h / 2 + 4);
        });
        const discMat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, opacity: 0.9, roughness: 0.35 });
        const disc = new THREE.Mesh(new THREE.CylinderGeometry(KH_ZONE_R, KH_ZONE_R, 0.18, 28), discMat);
        disc.position.set(zp.x, 0.08, zp.z);
        arenaGroup.add(disc);
        const rimMat = new THREE.MeshBasicMaterial({ color: zp.col });
        const rim = new THREE.Mesh(new THREE.TorusGeometry(KH_ZONE_R, 0.18, 8, 28), rimMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.set(zp.x, 0.22, zp.z);
        arenaGroup.add(rim);
        matchState.khZones.push({ idx, x: zp.x, z: zp.z, r: KH_ZONE_R, label: zp.label, col: zp.col, discMat, rimMat });
    });

    const active = matchState.actors.filter(a => a.alive);
    const spRng = ROYALE_Q.makeRng((matchState.roundSeed + 1701) >>> 0);
    active.forEach((a, i) => {
        const ang = (i / Math.max(1, active.length)) * Math.PI * 2;
        const rad = 14.2 + spRng() * 3.5;
        a.x = Math.cos(ang) * rad;
        a.z = Math.sin(ang) * rad;
        a.y = khGroundY(a.x, a.z) + 0.2;
        a.khScore = 0;
        a.khCharged = false;
        a.mesh.position.set(a.x, a.y, a.z);
    });

    matchState.khTimer = 55;
    matchState.khWave = 0;
    matchState.khHudKey = "";
    nextKingHillWave();
}

function nextKingHillWave() {
    matchState.khWave++;
    matchState.khWaveTimer = 9.0;
    matchState.khMeLogged = false;
    matchState.khMeWrongCd = 0;
    matchState.khPrevQ = matchState.khQuestion || null;
    const baseQ = seededQ(
        matchState.roundSeed + 18000 + matchState.khWave * 113,
        () => ROYALE_Q.makeMcQuestion(currentLang)
    );
    matchState.khQuestion = applyAntiFollow(baseQ, `${matchState.roundSeed}:kh:${matchState.khWave}`);
    matchState.actors.forEach(a => {
        a.khCharged = false;
        if (a.isBot && a.rng) {
            a.khKnowsAns = a.rng() < Math.min(0.84, a.aiSkill + 0.06);
            a.khPickZone = a.khKnowsAns ? matchState.khQuestion.ans : ((matchState.khQuestion.ans + 1 + Math.floor(a.rng() * 3)) % 4);
        }
    });
    updateKingHillHud(true);
}

function updateKingHillHud(force) {
    const me = matchState.myActor;
    const q = matchState.khQuestion;
    if (!q) return;
    const sec = Math.max(0, Math.ceil(matchState.khTimer));
    const mySc = me ? Math.round(me.khScore || 0) : 0;
    const chg = Boolean(me && me.khCharged);
    const key = `${matchState.khWave}|${sec}|${mySc}|${chg}`;
    if (!force && key === matchState.khHudKey) return;
    matchState.khHudKey = key;
    const letters = ["A", "B", "C", "D"];
    $("hud-q-title").innerHTML = `🏆 第 ${matchState.khWave} 題（剩 ${sec}s）｜${escapeHtml(q.q)} <span style="color:#ffd166;">${chg ? "⚡ 已充能！衝山頂 ×2!" : ""}</span>`;
    $("hud-opts").innerHTML = q.opts.map((o, i) =>
        `<div class="hud-opt c${i}">${letters[i]}. ${escapeHtml(o)}</div>`
    ).join("");
}

// ==================== 4N. ⚽ 數學足球大亂鬥 (math_soccer) ====================
const MS_HALF_X = 22.0;
const MS_HALF_Z = 13.5;
const MS_GOAL_HALF_Z = 4.6;
const MS_BALL_R = 1.6;

function buildMathSoccer() {
    scene.background = new THREE.Color(0x0c2438);
    scene.fog = new THREE.Fog(0x0c2438, 45, 165);

    const pitchTex = makeCanvasTexture(512, 256, (ctx, w, h) => {
        for (let i = 0; i < 8; i++) {
            ctx.fillStyle = i % 2 === 0 ? "#166534" : "#15803d";
            ctx.fillRect(i * (w / 8), 0, w / 8, h);
        }
        ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 5;
        ctx.strokeRect(4, 4, w - 8, h - 8);
        ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2, h); ctx.stroke();
        ctx.beginPath(); ctx.arc(w / 2, h / 2, 34, 0, Math.PI * 2); ctx.stroke();
    });
    const pitch = new THREE.Mesh(
        new THREE.BoxGeometry(MS_HALF_X * 2, 1.4, MS_HALF_Z * 2),
        new THREE.MeshStandardMaterial({ map: pitchTex, roughness: 0.78 })
    );
    pitch.position.set(0, -0.7, 0);
    pitch.receiveShadow = true;
    arenaGroup.add(pitch);

    // 上下邊牆
    [-MS_HALF_Z - 0.4, MS_HALF_Z + 0.4].forEach(wz => {
        const w = new THREE.Mesh(new THREE.BoxGeometry(MS_HALF_X * 2 + 1.4, 2.2, 0.8), new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 }));
        w.position.set(0, 1.1, wz);
        arenaGroup.add(w);
    });
    // 左右龍門框（左紅門／右藍門）
    [[-MS_HALF_X - 0.4, 0xef4444], [MS_HALF_X + 0.4, 0x3b82f6]].forEach(([gx, col]) => {
        const gMat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.35 });
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, MS_GOAL_HALF_Z * 2 + 0.6), gMat);
        bar.position.set(gx, 4.2, 0);
        arenaGroup.add(bar);
        [-MS_GOAL_HALF_Z, MS_GOAL_HALF_Z].forEach(gz => {
            const post = new THREE.Mesh(new THREE.BoxGeometry(0.6, 4.4, 0.6), gMat);
            post.position.set(gx, 2.2, gz);
            arenaGroup.add(post);
        });
        const floorMark = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.12, MS_GOAL_HALF_Z * 2), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.42 }));
        floorMark.position.set(gx > 0 ? gx - 1.3 : gx + 1.3, 0.04, 0);
        arenaGroup.add(floorMark);
    });

    // 確定性紅藍分隊
    const active = matchState.actors.filter(a => a.alive);
    const rRingGeo = new THREE.RingGeometry(0.75, 1.02, 20);
    const redRingMat = new THREE.MeshBasicMaterial({ color: 0xf87171, side: THREE.DoubleSide });
    const blueRingMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa, side: THREE.DoubleSide });
    let ri = 0, bi = 0;
    active.forEach((a, i) => {
        a.msTeam = i % 2 === 0 ? "red" : "blue";
        a.msKicks = 0;
        const k = a.msTeam === "red" ? ri++ : bi++;
        const col = Math.floor(k / 3), row = k % 3;
        a.x = a.msTeam === "red" ? (-6.5 - col * 2.2) : (6.5 + col * 2.2);
        a.z = (row - 1) * 3.4;
        a.y = 0.2;
        a.mesh.position.set(a.x, a.y, a.z);
        const tr = new THREE.Mesh(rRingGeo, a.msTeam === "red" ? redRingMat : blueRingMat);
        tr.name = "tugRing";
        tr.rotation.x = -Math.PI / 2;
        tr.position.y = 0.08;
        a.mesh.add(tr);
    });

    matchState.msBallGeo = new THREE.SphereGeometry(MS_BALL_R, 18, 14);
    matchState.msBalls = [];
    matchState.msBallSeq = 0;
    matchState.msTimer = 55;
    matchState.msWave = 0;
    matchState.msRedScore = 0;
    matchState.msBlueScore = 0;
    matchState.msWinner = null;
    matchState.msHudKey = "";

    nextSoccerRule();
    spawnSoccerBall(true, -4.5);
    spawnSoccerBall(false, 4.5);
    updateSoccerHud(true);
    if (matchState.msRule) {
        showBanner(`⚽ 好球規則：${matchState.msRule.title}（踢入錯球會扣分！）`, 2600);
    }
}

function nextSoccerRule() {
    matchState.msWave++;
    matchState.msRuleTimer = 14.0;
    matchState.msRule = seededQ(
        matchState.roundSeed + 20000 + matchState.msWave * 127,
        () => ROYALE_Q.makeSoccerRule(currentLang, matchState.msWave)
    );
    updateSoccerHud(true);
}

function spawnSoccerBall(wantGood, zPos) {
    matchState.msBallSeq++;
    const rng = ROYALE_Q.makeRng((matchState.roundSeed + 21000 + matchState.msBallSeq * 79) >>> 0);
    const rule = matchState.msRule;
    const pool = [];
    for (let n = 1; n <= 36; n++) {
        if (!rule || Boolean(rule.match(n)) === Boolean(wantGood)) pool.push(n);
    }
    const num = pool.length ? pool[Math.floor(rng() * pool.length)] : (wantGood ? 6 : 7);
    const tex = makeCanvasTexture(256, 128, (ctx, w, h) => {
        ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = "#0f172a"; ctx.fillRect(0, 0, w, 16); ctx.fillRect(0, h - 16, w, 16);
        ctx.fillStyle = "#111827"; ctx.font = "900 66px Segoe UI, sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(String(num), w * 0.25, h / 2);
        ctx.fillText(String(num), w * 0.75, h / 2);
    });
    const mesh = new THREE.Mesh(matchState.msBallGeo, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.3 }));
    mesh.position.set(0, MS_BALL_R, zPos);
    arenaGroup.add(mesh);
    // 球頂固定面向鏡頭嘅數字牌（唔隨球身翻轉，永遠一眼睇清球號！）
    const badgeTex = makeCanvasTexture(128, 84, (ctx, w, h) => {
        ctx.fillStyle = "rgba(15,23,42,0.92)";
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = "#ffd166"; ctx.lineWidth = 6;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = "#ffffff"; ctx.font = "900 50px Segoe UI, sans-serif";
        ctx.textAlign = "center"; ctx.textBaseline = "middle";
        ctx.fillText(String(num), w / 2, h / 2 + 2);
    });
    const label = new THREE.Sprite(new THREE.SpriteMaterial({ map: badgeTex, transparent: true, depthTest: false }));
    label.scale.set(2.2, 1.45, 1);
    label.position.set(0, MS_BALL_R * 2 + 1.15, zPos);
    arenaGroup.add(label);
    matchState.msBalls.push({ num, x: 0, z: zPos, vx: (rng() - 0.5) * 4, vz: (rng() - 0.5) * 2, mesh, label });
}

function updateSoccerHud(force) {
    const me = matchState.myActor;
    const sec = Math.max(0, Math.ceil(matchState.msTimer));
    const myTeam = me && me.msTeam === "red" ? "🔴 紅隊（攻右藍門）" : "🔵 藍隊（攻左紅門）";
    const key = `${matchState.msWave}|${sec}|${matchState.msRedScore}|${matchState.msBlueScore}|${myTeam}`;
    if (!force && key === matchState.msHudKey) return;
    matchState.msHudKey = key;
    $("hud-q-title").innerHTML = `⚽ ${myTeam}｜🔴 ${matchState.msRedScore} : ${matchState.msBlueScore} 🔵（剩 ${sec}s）`;
    $("hud-opts").innerHTML = `<div class="hud-opt c3" style="grid-column:span 4;">🎯 規則：<strong style="color:#ffd166;">${escapeHtml(matchState.msRule ? matchState.msRule.title : "")}</strong>（好球入對手門 +1｜錯球入對手門＝送對手 +1！）</div>`;
}

// ==================== 4O. 🃏 湊 24 搶牌大作戰 (card_24) ====================
const C24_RADIUS = 19.5;
const C24_SUBMIT_R = 3.7;

function buildCard24() {
    scene.background = new THREE.Color(0x162038);
    scene.fog = new THREE.Fog(0x162038, 40, 140);

    const floor = new THREE.Mesh(
        new THREE.CylinderGeometry(C24_RADIUS, C24_RADIUS + 0.8, 1.5, 40),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65 })
    );
    floor.position.y = -0.75;
    floor.receiveShadow = true;
    arenaGroup.add(floor);

    const rim = new THREE.Mesh(
        new THREE.TorusGeometry(C24_RADIUS, 0.35, 8, 48),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.2;
    arenaGroup.add(rim);

    // 中央黃金交牌晉級圈
    const subDisc = new THREE.Mesh(
        new THREE.CircleGeometry(C24_SUBMIT_R, 32),
        new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.38, side: THREE.DoubleSide })
    );
    subDisc.rotation.x = -Math.PI / 2;
    subDisc.position.y = 0.06;
    arenaGroup.add(subDisc);
    const subRing = new THREE.Mesh(
        new THREE.TorusGeometry(C24_SUBMIT_R, 0.25, 8, 36),
        new THREE.MeshBasicMaterial({ color: 0xffd166 })
    );
    subRing.rotation.x = Math.PI / 2;
    subRing.position.y = 0.22;
    arenaGroup.add(subRing);

    matchState.c24Target = seededQ(matchState.roundSeed + 23000, () => ROYALE_Q.makeCard24Target(currentLang));
    matchState.c24CardGeo = new THREE.BoxGeometry(1.45, 2.0, 0.22);
    matchState.c24TexCache = {};
    const getCardTex = num => {
        if (matchState.c24TexCache[num]) return matchState.c24TexCache[num];
        const tx = makeCanvasTexture(128, 176, (ctx, w, h) => {
            ctx.fillStyle = "#fffbeb"; ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 10; ctx.strokeRect(5, 5, w - 10, h - 10);
            ctx.fillStyle = "#1e293b"; ctx.font = "900 72px Segoe UI, sans-serif";
            ctx.textAlign = "center"; ctx.textBaseline = "middle";
            ctx.fillText(String(num), w / 2, h / 2);
        });
        matchState.c24TexCache[num] = tx;
        return tx;
    };

    matchState.c24Cards = [];
    const rng = ROYALE_Q.makeRng((matchState.roundSeed + 23500) >>> 0);
    const ringRadii = [6.8, 10.2, 15.6];
    for (let i = 0; i < 24; i++) {
        const num = (i % 12) + 1;
        const ang = (i / 24) * Math.PI * 2 + (rng() - 0.5) * 0.12;
        const rad = ringRadii[i % 3];
        const cx = Math.cos(ang) * rad, cz = Math.sin(ang) * rad;
        const mesh = new THREE.Mesh(matchState.c24CardGeo, new THREE.MeshStandardMaterial({ map: getCardTex(num), roughness: 0.3 }));
        mesh.position.set(cx, 1.35, cz);
        arenaGroup.add(mesh);
        matchState.c24Cards.push({ id: i, num, x: cx, z: cz, mesh, active: true, respawnTimer: 0 });
    }

    const active = matchState.actors.filter(a => a.alive);
    active.forEach((a, i) => {
        const ang = (i / Math.max(1, active.length)) * Math.PI * 2;
        const rad = 12.8;
        a.x = Math.cos(ang) * rad;
        a.z = Math.sin(ang) * rad;
        a.y = 0.2;
        a.c24Cards = [];
        a.c24PickCd = 0.65;
        a.c24LastCardId = -1;
        a.c24LastCardCd = 0;
        a.c24BadPairCd = 0;
        a.mesh.position.set(a.x, a.y, a.z);
    });

    matchState.c24HudKey = "";
    updateCard24Hud(true);
}

function c24ClearHand() {
    const me = matchState.myActor;
    if (!me || !me.alive || matchState.currentGame !== "card_24") return;
    me.c24Cards = [];
    updateCard24Hud(true);
}

function updateCard24Hud(force) {
    const me = matchState.myActor;
    const tgt = matchState.c24Target;
    if (!tgt) return;
    const hand = (me && Array.isArray(me.c24Cards)) ? me.c24Cards : [];
    const ok = hand.length === 2 && tgt.match(hand[0], hand[1]);
    const sec = Math.max(0, Math.ceil(95 - (matchState.roundClock || 0)));
    const key = `${hand.join(",")}|${ok}|${Boolean(me && me.qualified)}|${sec}`;
    if (!force && key === matchState.c24HudKey) return;
    matchState.c24HudKey = key;
    const handStr = hand.length ? hand.map(n => `[${n}]`).join(" , ") : "（尚未撿牌）";
    $("hud-q-title").innerHTML = `🃏 目標：<strong style="color:#ffd166;">${escapeHtml(tgt.text)}</strong>｜手牌：<strong>${handStr}</strong>（剩 ${sec}s）`;
    $("hud-opts").innerHTML = ok
        ? `<div class="hud-opt c3" style="grid-column:span 4;">✅ 配對成功！！立刻衝進中央黃金圈晉級！</div>`
        : `<div class="hud-opt c1" style="grid-column:span 3;">🏃 撿起 2 張符合目標的數字牌，衝進中央黃金圈！（可按 💥 撞掉對手的牌）</div>
           <button type="button" class="hud-opt c0 tug-btn" onclick="c24ClearHand()">🗑️ 清空重撿</button>`;
}

function nextSevenWave() {
    matchState.jsWave++;
    const w = matchState.jsWave;
    matchState.jsDur = w >= 7 ? 3.2 : (w >= 4 ? 3.7 : 4.2);
    matchState.jsTimer = matchState.jsDur;
    matchState.lastTickSec = -1;
    matchState.jsQuestion = seededQ(
        matchState.roundSeed + 3000 + w * 67,
        () => ROYALE_Q.makeSevenQuestion(currentLang, w)
    );

    const alive = matchState.actors.filter(a => a.alive);
    alive.forEach(a => {
        a.jsJumpedThisWave = false;
        if (a.isBot && a.rng) {
            const acc = Math.max(0.42, a.aiSkill - w * 0.035);
            const ok = a.rng() < acc;
            a.jsBotWillJump = ok ? matchState.jsQuestion.isSeven : !matchState.jsQuestion.isSeven;
        }
    });

    // 方案 C：輪流聚光燈點名模式（依 uid 排序確保各裝置聚光燈同步一致）
    matchState.jsTargetUid = null;
    if (matchState.jsTurnMode && alive.length > 0) {
        const sortedAlive = alive.slice().sort((u, v) => (u.uid < v.uid ? -1 : (u.uid > v.uid ? 1 : 0)));
        const target = sortedAlive[(matchState.jsWave - 1) % sortedAlive.length];
        matchState.jsTurnIdx++;
        matchState.jsTargetUid = target.uid;
        if (matchState.jsSpotMesh) {
            matchState.jsSpotMesh.position.set(target.x, 9, target.z);
            matchState.jsSpotMesh.visible = true;
        }
        const isMeTurn = matchState.myActor && target.uid === matchState.myActor.uid;
        $("hud-q-title").innerHTML = `🪢 第 ${w} 圈【${escapeHtml(matchState.jsQuestion.text)}】— ${
            isMeTurn ? `<span style="color:#ffd166;">🔦 輪到你啦！逢 7 跳起！</span>` : `🔦 輪到 ${escapeHtml(target.name)}`
        }`;
        $("hud-opts").innerHTML = isMeTurn
            ? `<div class="hud-opt c0" id="js-status" style="grid-column:span 4;">⬆️ 逢 7 或 7 的倍數＝按跳躍！｜非 7＝站著不動！</div>`
            : `<div class="hud-opt c1" id="js-status" style="grid-column:span 4;">👀 圍觀中：等 ${escapeHtml(target.name)} 決定跳定企...</div>`;
    } else {
        if (matchState.jsSpotMesh) matchState.jsSpotMesh.visible = false;
        const spdTag = w >= 7 ? "🔥 魔王加速＋三角公式！" : (w >= 4 ? "⚡ 開方／指數進階！" : "🪢 逢 7 必跳！");
        $("hud-q-title").innerHTML = `🪢 第 ${w} 圈：【 ${escapeHtml(matchState.jsQuestion.text)} 】 <span style="color:#ffd166;">${spdTag}</span>`;
        $("hud-opts").innerHTML = `<div class="hud-opt c3" id="js-status" style="grid-column:span 4;">⬆️ 答案含 7 或為 7 的倍數 → 起跳！｜否則 → 站著不動！</div>`;
    }
}

// ==================== 5. 回合結算（房主統一結算） ====================
function updateAliveHud() {
    const aliveCount = matchState.actors.filter(a => a.alive).length;
    const qualCount = matchState.actors.filter(a => a.qualified).length;
    if (matchState.currentGame === "tile_fall" || matchState.currentGame === "hide_seek" || matchState.currentGame === "jump_seven" || matchState.currentGame === "laser_grid" || matchState.currentGame === "bullet_duel" || matchState.currentGame === "mingle_spin" || matchState.currentGame === "hex_collapse" || matchState.currentGame === "bomb_pass" || matchState.currentGame === "wall_dash") {
        $("hud-alive").textContent = `👥 存活：${aliveCount}（目標留 ${matchState.targetQualify}）`;
    } else if (matchState.currentGame === "tug_of_war") {
        const redCnt = matchState.actors.filter(a => a.alive && a.tugTeam === "red").length;
        const blueCnt = matchState.actors.filter(a => a.alive && a.tugTeam === "blue").length;
        $("hud-alive").textContent = `⚖️ 🔴${redCnt} vs 🔵${blueCnt}（${Math.max(0, Math.ceil(matchState.tugTimer || 0))}s）`;
    } else if (matchState.currentGame === "king_hill") {
        const mySc = matchState.myActor ? Math.round(matchState.myActor.khScore || 0) : 0;
        $("hud-alive").textContent = `🏆 積分：${mySc}（剩 ${Math.max(0, Math.ceil(matchState.khTimer || 0))}s）`;
    } else if (matchState.currentGame === "math_soccer") {
        $("hud-alive").textContent = `⚽ 🔴 ${matchState.msRedScore} : ${matchState.msBlueScore} 🔵（${Math.max(0, Math.ceil(matchState.msTimer || 0))}s）`;
    } else {
        $("hud-alive").textContent = `🏁 晉級：${qualCount} / ${matchState.targetQualify}`;
    }
}

// 統一計算本回合生存關表現分（供連線同步 sc 與超時公平排名使用）
function getActorSurvivalScore(a) {
    if (a.isRemoteHuman && typeof a.remoteScore === "number" && a.remoteScore > 0) return a.remoteScore;
    if (matchState.currentGame === "tile_fall") return (a.tCorrect || 0) * 100 - Math.min(99, Math.round(a.tTime || 0));
    if (matchState.currentGame === "hide_seek") return (a.hsLives || 0) * 100 - (a.hsCatches || 0) * 5;
    if (matchState.currentGame === "jump_seven") return (a.jsSurvivedWaves || 0) * 10;
    if (matchState.currentGame === "laser_grid") return (a.lgLives || 0) * 100 + (a.lgSurvivedWaves || 0) * 10;
    if (matchState.currentGame === "bullet_duel") return (a.bdLives || 0) * 1000 + (a.bdKills || 0) * 50 + (a.bdAmmo || 0) * 10 + (a.bdSurvivedWaves || 0);
    if (matchState.currentGame === "mingle_spin") return (a.mgLives || 0) * 100 + (a.mgSurvivedWaves || 0) * 10;
    if (matchState.currentGame === "hex_collapse") return Math.max(0, Math.round((a.y + 20) * 10)) + Math.round(a.hxSurvivedSec || 0);
    if (matchState.currentGame === "bomb_pass") return (a.bpSurvivedWaves || 0) * 100 + (a.bpHasBomb ? 0 : 40);
    if (matchState.currentGame === "wall_dash") return (a.wdSurvivedWaves || 0) * 100 + Math.round(14 - a.z);
    if (matchState.currentGame === "king_hill") return Math.round(a.khScore || 0);
    if (matchState.currentGame === "card_24") {
        const hand = Array.isArray(a.c24Cards) ? a.c24Cards : [];
        const ok = hand.length === 2 && matchState.c24Target && matchState.c24Target.match(hand[0], hand[1]);
        return (ok ? 1000 : hand.length * 100) - Math.round(Math.hypot(a.x, a.z));
    }
    return 0;
}

// 由本機（單機）或房主模擬結果算出晉級名單
function computeQualifiers() {
    const pool = matchState.actors.filter(a => !a.eliminatedThisMatch);
    const target = matchState.targetQualify;
    const tie = a => hashStr(a.uid + ":" + matchState.roundSeed);
    let quals = pool.filter(a => a.qualified).sort((a, b) => (a.qt || 0) - (b.qt || 0) || tie(a) - tie(b));
    if (quals.length < target) {
        const rest = pool.filter(a => !a.qualified && a.alive).sort((a, b) => {
            if (matchState.currentGame === "tile_fall" || matchState.currentGame === "hide_seek" ||
                matchState.currentGame === "jump_seven" || matchState.currentGame === "laser_grid" ||
                matchState.currentGame === "bullet_duel" || matchState.currentGame === "mingle_spin" ||
                matchState.currentGame === "hex_collapse" || matchState.currentGame === "bomb_pass" ||
                matchState.currentGame === "wall_dash" || matchState.currentGame === "king_hill" ||
                matchState.currentGame === "card_24") {
                return (getActorSurvivalScore(b) - getActorSurvivalScore(a)) || (tie(a) - tie(b));
            }
            if (matchState.currentGame === "math_soccer") {
                const aWin = (matchState.msWinner && a.msTeam === matchState.msWinner) ? 1 : 0;
                const bWin = (matchState.msWinner && b.msTeam === matchState.msWinner) ? 1 : 0;
                if (aWin !== bWin) return bWin - aWin;
                return ((b.msKicks || 0) - (a.msKicks || 0)) || (tie(a) - tie(b));
            }
            if (matchState.currentGame === "tug_of_war") {
                // 高空天平拔河賽：勝隊優先，其次個人拉力貢獻高者優先
                const aWin = (matchState.tugWinner && a.tugTeam === matchState.tugWinner) ? 1 : 0;
                const bWin = (matchState.tugWinner && b.tugTeam === matchState.tugWinner) ? 1 : 0;
                if (aWin !== bWin) return bWin - aWin;
                return ((b.tugPull || 0) - (a.tugPull || 0)) || (tie(a) - tie(b));
            }
            return (a.z - b.z) || (tie(a) - tie(b));                              // 其他：距離終點近者優先
        });
        while (quals.length < target && rest.length > 0) quals.push(rest.shift());
        // P0 #2 結算一致性：嚴禁從已淘汰者悄悄遞補補滿至 15／7！
        // 唯一例外：如果全場 0 人存活/晉級，才保留最後淘汰的 1 人作唯一倖存者，避免空名單卡死。
        if (quals.length === 0) {
            const elimPool = pool.filter(a => !a.qualified && !a.alive)
                .sort((a, b) => {
                    if (matchState.currentGame === "bullet_duel") {
                        return ((b.bdElimWave || 0) - (a.bdElimWave || 0)) || ((b.bdKills || 0) - (a.bdKills || 0)) || (tie(a) - tie(b));
                    }
                    return ((b.elimClock || 0) - (a.elimClock || 0)) || (getActorSurvivalScore(b) - getActorSurvivalScore(a)) || (tie(a) - tie(b));
                });
            if (elimPool.length > 0) quals.push(elimPool[0]);
        }
    }
    return quals.slice(0, target);
}

// 本機偵測到「本回合可以結束」（Cloudflare 伺服器 1.8s 代為結算 / Firebase 2.4s 快速接手）
function onRoundEndCondition() {
    if (matchState.phase !== "playing") return;
    const quals = computeQualifiers().map(a => a.uid);
    if (isOnlineRoom && !isHost) {
        matchState.phase = "waiting";
        if (cfWs && cfWs.readyState === WebSocket.OPEN) {
            sendCfMsg({ type: "round_done_hint", roundIdx: matchState.roundIdx, qualified: quals });
        }
        showBanner("⏳ 正在同步全場結算結果...", 2200);
        matchState.fallbackTimer = setTimeout(() => {
            if (matchState.phase === "waiting") {
                const fQuals = computeQualifiers().map(a => a.uid);
                if (metaRef && matchState.roundIdx >= 2 && matchState.myActor && matchState.myActor.qualified) {
                    metaRef.update({ result: { roundIdx: matchState.roundIdx, qualified: fQuals, at: Date.now() } }).catch(() => {});
                }
                settleRound(fQuals);
            }
        }, 2400);
        return;
    }
    if (isOnlineRoom && isHost) {
        if (cfWs && cfWs.readyState === WebSocket.OPEN) {
            sendCfMsg({ type: "round_result", roundIdx: matchState.roundIdx, qualified: quals });
        } else if (metaRef) {
            metaRef.update({ result: { roundIdx: matchState.roundIdx, qualified: quals, at: Date.now() } }).catch(() => {});
        }
    }
    settleRound(quals);
}

// ==================== 防刷召喚券（問題9） ====================
const TICKET_MIN_HUMANS = 3;     // 房內最少真人數，否則不發券（單機打電腦不發）
const TICKET_DAILY_CAP = 3;      // 每人每日最多由咸魚遊戲獲得 3 張
function grantRoyaleTickets(want) {
    if (!want || !window.MathslandAuth || !MathslandAuth.grantArenaTicket) return { given: 0 };
    const humans = matchState.actors.filter(a => !a.isBot).length;
    if (!isOnlineRoom || humans < TICKET_MIN_HUMANS) {
        return { given: 0, reason: "ℹ️ 房內需至少 " + TICKET_MIN_HUMANS + " 位真人同學才會派召喚券（單機打電腦不派券）" };
    }
    const email = String((MathslandAuth.getSession() || {}).email || "guest").toLowerCase();
    const d = new Date();
    const day = d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    const key = "royale_tix_" + email + "_" + day;
    let used = 0;
    try { used = Number(localStorage.getItem(key)) || 0; } catch (e) {}
    const give = Math.max(0, Math.min(want, TICKET_DAILY_CAP - used));
    if (give <= 0) return { given: 0, reason: "ℹ️ 今日咸魚遊戲召喚券已達上限（" + TICKET_DAILY_CAP + " 張），明日再來！" };
    const mid = String(lastStartedMatchId || "m");
    let got = 0;
    for (let i = 1; i <= give; i++) {
        const r = MathslandAuth.grantArenaTicket("royale_" + mid + "_" + i);
        if (r && r.granted) got++;
    }
    try { localStorage.setItem(key, String(used + got)); } catch (e) {}
    return { given: got };
}

function renderMistakeReviewHtml() {
    const log = Array.isArray(matchState.myQuizLog) ? matchState.myQuizLog : [];
    const total = log.length;
    const okCount = log.filter(x => x.correct).length;
    const acc = total > 0 ? Math.round((okCount / total) * 100) : 0;
    const mistakes = log.filter(x => !x.correct);
    if (!total) return { acc: 0, total: 0, okCount: 0, html: "" };
    if (!mistakes.length) {
        return { acc, total, okCount, html: `<h3>🎉 個人答題回顧（${okCount}/${total} 題 · ${acc}%）</h3><div style="color:#4ade80;font-weight:800;">太厲害！本場零錯題！</div>` };
    }
    return {
        acc, total, okCount,
        html: `<h3>📝 錯題回顧（答對 ${okCount}/${total} 題 · ${acc}%）</h3>
        <div class="mistake-list">${mistakes.map(m => `
            <div class="mistake-item">
                <div class="m-q">[${escapeHtml(m.gameName)}] ${escapeHtml(m.q)}</div>
                <div class="m-a">你的答案：${escapeHtml(m.myAns)} ｜ 正確答案：<strong style="color:#4ade80;">${escapeHtml(m.correctAns)}</strong></div>
                ${m.exp ? `<div class="m-e">💡 ${escapeHtml(m.exp)}</div>` : ""}
            </div>
        `).join("")}</div>`
    };
}
function renderTeacherStatsHtml() {
    if (!isOnlineRoom) return "";
    const rows = [];
    const qMap = {};
    Object.keys(remotePlayersMeta).forEach(uid => {
        const rp = remotePlayersMeta[uid] || {};
        const st = rp.stats;
        const actor = matchState.actors.find(a => a.uid === uid);
        const rank = actor && actor.elimRank ? `第 ${actor.elimRank} 名` : (actor && actor.qualified ? "晉級／冠軍" : "—");
        const tot = st ? Number(st.total) || 0 : 0;
        const ok = st ? Number(st.ok) || 0 : 0;
        rows.push({ name: (st && st.name) || rp.name || "訪客", rank, tot, ok, pct: tot > 0 ? Math.round((ok / tot) * 100) : 0 });
        if (st && Array.isArray(st.mistakes)) {
            st.mistakes.forEach(m => {
                const k = m.q || "";
                if (!k) return;
                if (!qMap[k]) qMap[k] = { q: k, ans: m.correctAns || "", wrongCnt: 0 };
                qMap[k].wrongCnt++;
            });
        }
    });
    if (!rows.length) return "";
    const valid = rows.filter(r => r.tot > 0);
    const avgPct = valid.length ? Math.round(valid.reduce((s, r) => s + r.pct, 0) / valid.length) : 0;
    const hardQs = Object.values(qMap).sort((a, b) => b.wrongCnt - a.wrongCnt).slice(0, 5);
    return `
        <h3>📊 老師私人房賽後統計（真人 ${rows.length} 人 · 全班平均答對率 ${avgPct}%）</h3>
        ${hardQs.length ? `<div style="margin-bottom:8px;color:#fde68a;"><strong>🔥 最易錯題目 Top ${hardQs.length}：</strong><br>${hardQs.map(h => `• ${escapeHtml(h.q)}（答案：${escapeHtml(h.ans)}，錯 ${h.wrongCnt} 次）`).join("<br>")}</div>` : ""}
        <div style="max-height:160px;overflow-y:auto;">
            <table class="stats-table">
                <thead><tr><th>學生暱稱</th><th>成績</th><th>答對／作答</th><th>答對率</th></tr></thead>
                <tbody>${rows.map(r => `<tr><td>${escapeHtml(r.name)}</td><td>${escapeHtml(r.rank)}</td><td>${r.ok} / ${r.tot}</td><td>${r.pct}%</td></tr>`).join("")}</tbody>
            </table>
        </div>
    `;
}

function settleRound(qualUids) {
    if (matchState.settledRound === matchState.roundIdx) return;
    matchState.settledRound = matchState.roundIdx;
    clearTimeout(matchState.fallbackTimer);
    closeHideSeekQuiz();
    if ($("hud-rule-card")) $("hud-rule-card").classList.remove("show");
    matchState.phase = "between";

    const wasInRound = !matchState.myActor.eliminatedThisMatch;
    const qualSet = new Set(qualUids);
    const totalActors = matchState.actors.length || 30;
    const newlyElimCount = matchState.actors.filter(a => !a.eliminatedThisMatch && !qualSet.has(a.uid)).length;
    const roundSurvivors = qualSet.size;
    matchState.actors.filter(a => !a.eliminatedThisMatch).forEach(a => {
        if (qualSet.has(a.uid)) {
            a.qualified = true;
        } else {
            recordElimination(a, a.elimReason || `第 ${matchState.roundIdx + 1} 回合（${(GAME_META[matchState.currentGame] || {}).name || ""}）積分／表現未達晉級線`);
            a.elimRank = a.elimRank || Math.min(totalActors, roundSurvivors + newlyElimCount);
            a.eliminatedThisMatch = true;
            a.alive = false;
        }
    });
    const qualifiers = qualUids.map(uid => matchState.actors.find(a => a.uid === uid)).filter(Boolean);

    const me = matchState.myActor;
    const iSurvived = qualSet.has(me.uid);
    const totalR = matchState.totalRounds || 3;
    const isFinalRound = matchState.roundIdx >= totalR - 1 || qualifiers.length <= 1;
    const ro = $("round-overlay");
    const roReward = $("ro-reward");
    const roPb = $("ro-personal-best");
    const roMistakes = $("ro-mistakes");
    const roTeacher = $("ro-teacher-stats");
    roReward.style.display = "none";
    if (roPb) roPb.style.display = "none";
    if (roMistakes) roMistakes.style.display = "none";
    if (roTeacher) roTeacher.style.display = "none";

    const review = renderMistakeReviewHtml();
    if (review.html && roMistakes) {
        roMistakes.innerHTML = review.html;
        roMistakes.style.display = "block";
    }

    if (isFinalRound) {
        const champ = qualifiers[0] || matchState.actors[0];
        const iWon = champ && champ.uid === me.uid;
        if (champ) spawnConfettiBurst(champ.x, champ.y + 2.2, champ.z, 36);
        RoyaleSFX[iWon ? "crown" : "elim"]();
        const myRank = iWon ? 1 : (me.elimRank || (wasInRound ? 2 : totalActors));
        const best = updateBestRecord(myRank, totalActors, review.acc);
        if (roPb) {
            roPb.style.display = "block";
            roPb.textContent = `🏅 個人最佳紀錄：最佳第 ${best.bestRank === 999 ? "-" : best.bestRank} 名 ｜ 最高答對率 ${best.bestAcc}% ｜ 累計 ${best.plays} 場（奪冠 ${best.wins} 次）`;
        }
        if (iWon) {
            $("ro-icon").textContent = "👑";
            $("ro-title").textContent = `你是 ${totalActors} 人數學大逃走總冠軍！！`;
            $("ro-sub").textContent = `太神了！連續闖過全部 ${matchState.roundIdx + 1} 回合成為全場唯一王者！`;
            $("ro-stats").innerHTML = `<span class="status-pill online">最終名次：第 1 / ${totalActors} 名</span><span class="status-pill">存活／晉級：${qualifiers.length} 人</span>`;
        } else if (wasInRound) {
            $("ro-icon").textContent = "🥈";
            $("ro-title").textContent = `冠軍誕生：${escapeHtml(champ.name)}！`;
            $("ro-sub").textContent = `你成功闖入第 ${matchState.roundIdx + 1} 回合決賽，最終名次：第 ${myRank} / ${totalActors} 名！${me.elimReason ? "（原因：" + escapeHtml(me.elimReason) + "）" : ""}`;
            $("ro-stats").innerHTML = `<span class="status-pill">最終名次：第 ${myRank} / ${totalActors} 名</span><span class="status-pill">存活／晉級：${qualifiers.length} 人</span>`;
        } else {
            // P0 #2 早期淘汰者如實顯示淘汰回合與真實名次，絕不寫「完成全部 3 回合 / 非常接近皇冠」！
            $("ro-icon").textContent = "📋";
            $("ro-title").textContent = `比賽結束！冠軍：${escapeHtml(champ.name)}`;
            $("ro-sub").textContent = `你於 Round ${me.elimRound || 1} 遭到淘汰 · 最終名次：第 ${myRank} / ${totalActors} 名${me.elimReason ? "（死因：" + escapeHtml(me.elimReason) + "）" : ""}`;
            $("ro-stats").innerHTML = `<span class="status-pill">第 ${me.elimRound || 1} 回合止步 · 第 ${myRank} / ${totalActors} 名</span><span class="status-pill">答對率 ${review.acc}%</span>`;
        }
        const tHtml = renderTeacherStatsHtml();
        if (tHtml && roTeacher) {
            roTeacher.innerHTML = tHtml;
            roTeacher.style.display = "block";
        }
        {
            const want = iWon ? 3 : (wasInRound ? 1 : 0);
            const r = grantRoyaleTickets(want);
            if (r.given > 0) {
                roReward.style.display = "block";
                roReward.textContent = iWon
                    ? "🎁 奪冠大禮：獲贈【🎫 大亂鬥召喚券 ×" + r.given + "】！"
                    : "🎁 闖入決賽圈獎勵：獲贈【🎫 大亂鬥召喚券 +" + r.given + "】！";
            } else if (want > 0 && r.reason) {
                roReward.style.display = "block";
                roReward.textContent = r.reason;
            }
        }
        $("ro-btns").innerHTML = isOnlineRoom
            ? `<button type="button" class="btn btn-sky" onclick="backToLobby()">🏠 返回大廳</button>`
            : `<button type="button" class="btn btn-gold" onclick="startSoloMatch()">🔄 再玩一場咸魚遊戲</button>
               <button type="button" class="btn btn-sky" onclick="backToLobby()">🏠 返回大廳</button>`;
        ro.classList.remove("hidden");
        matchState.running = false;
        stopRoundHeartbeat();
        if (isOnlineRoom && isHost && metaRef && !(cfWs && cfWs.readyState === WebSocket.OPEN)) {
            metaRef.update({ status: "finished" }).catch(() => {});
        }
        return;
    }

    RoyaleSFX[iSurvived ? "qualify" : "elim"]();
    $("ro-icon").textContent = iSurvived ? "🎉" : "💔";
    const myRankNow = me.elimRank || (roundSurvivors + 1);
    $("ro-title").textContent = iSurvived
        ? `恭喜晉級 Round ${matchState.roundIdx + 2}！`
        : `第 ${me.elimRound || (matchState.roundIdx + 1)} 回合淘汰（第 ${myRankNow} / ${totalActors} 名）`;
    const nextGm = GAME_META[matchState.gameOrder[matchState.roundIdx + 1]];
    $("ro-sub").textContent = iSurvived
        ? `本回合存活並晉級：${qualifiers.length} 人（一致數字，不補滿）！下一關：${nextGm.icon} ${currentLang === "zh" ? nextGm.name : nextGm.en}` + (isOnlineRoom ? "（約 6 秒後自動開始）" : "")
        : `${me.elimReason ? "淘汰原因：" + me.elimReason + " · " : ""}本回合實際晉級 ${qualifiers.length} 人。答對率：${review.acc}%`;
    $("ro-stats").innerHTML = `<span class="status-pill online">本回合晉級 ${qualifiers.length} 人</span><span class="status-pill">${escapeHtml(qualifiers.slice(0, 6).map(q => q.name).join(" · "))}${qualifiers.length > 6 ? " ..." : ""}</span>`;

    if (isOnlineRoom) {
        $("ro-btns").innerHTML = `<button type="button" class="btn" onclick="backToLobby()">🚪 離開比賽</button>`;
        if (isHost) {
            const nextIdx = matchState.roundIdx + 1;
            hostAdvanceTimer = setTimeout(() => {
                if (cfWs && cfWs.readyState === WebSocket.OPEN) {
                    sendCfMsg({ type: "next_round", roundIdx: nextIdx, roundSeed: randomSeed() });
                } else if (metaRef) {
                    metaRef.update({ roundIdx: nextIdx, roundSeed: randomSeed(), roundStartAt: serverNow() + 4500, result: null }).catch(() => {});
                }
            }, 6000);
        }
    } else {
        $("ro-btns").innerHTML = iSurvived
            ? `<button type="button" class="btn btn-gold" onclick="advanceSolo(${matchState.roundIdx + 1})">🚀 立刻進入 Round ${matchState.roundIdx + 2}！</button>`
            : `<button type="button" class="btn btn-sky" onclick="advanceSolo(${matchState.roundIdx + 1})">👀 觀戰剩餘比賽</button>
               <button type="button" class="btn btn-gold" onclick="startSoloMatch()">🔄 重新開局</button>`;
    }
    ro.classList.remove("hidden");
}

function advanceSolo(nextIdx) { startRound(nextIdx, randomSeed(), null); }

function switchSpectateTarget() {
    const alive = matchState.actors.filter(a => a.alive);
    if (!alive.length) return;
    const cur = alive.indexOf(matchState.spectateActor);
    matchState.spectateActor = alive[(cur + 1) % alive.length];
    $("spectate-name").textContent = matchState.spectateActor.name;
}

function showLobbyScreen() {
    matchState.running = false;
    matchState.phase = "idle";
    clearTimeout(matchState.fallbackTimer);
    stopRoundHeartbeat();
    $("hud").classList.remove("show");
    $("round-overlay").classList.add("hidden");
    setSpectateBarVisible(false);
    $("lobby-overlay").classList.remove("hidden");
    clearGroup(arenaGroup);
    clearGroup(actorsGroup);
    lobbyPreviewGroup.visible = true;
    rebuildLobbyPreview();
    resetLobbyUI();
}
function backToLobby() {
    closeHideSeekQuiz();
    detachRoom();
    showLobbyScreen();
    const lo = $("lobby-overlay");
    if (lo) lo.scrollTop = 0;
}

// ==================== 6. 主遊戲循環（物理、AI、淘汰與同步） ====================
function stepPhysics(dt) {
    if (!matchState.running) return;
    if (matchState.phase !== "playing") { jumpQueued = false; return; }

    // ---- 開賽倒數（P1 #6：倒數期間保留題目顯示＋本關規則說明卡！） ----
    const nowMs = Date.now();
    const hudQ = $("hud-q-box");
    if (nowMs < matchState.startAtLocal) {
        const n = Math.ceil((matchState.startAtLocal - nowMs) / 1000);
        if (n !== matchState.cdN) {
            matchState.cdN = n;
            if (n <= 3) { showBanner(String(n), 900); RoyaleSFX.tick(); }
            else {
                const gm = GAME_META[matchState.currentGame];
                showBanner(`${gm.icon} ROUND ${matchState.roundIdx + 1}：${currentLang === "zh" ? gm.name : gm.en}`, 1100);
            }
        }
        hudQ.style.display = "block";
        if ($("hud-timer-bar")) $("hud-timer-bar").style.width = "100%";
        jumpQueued = false;
        return;
    }
    if (!matchState.goShown) {
        matchState.goShown = true;
        hudQ.style.display = "block";
        showBanner("GO!", 800);
        RoyaleSFX.jump();
        setTimeout(() => {
            if ($("hud-rule-card")) $("hud-rule-card").classList.remove("show");
        }, 900);
    }
    matchState.roundClock += dt;
    // P1 #7 鍵盤 Q / C 旋轉鏡頭（避免與 E 衝撞鍵衝突）
    if (keys["KeyQ"]) camYaw += 1.65 * dt;
    if (keys["KeyC"]) camYaw -= 1.65 * dt;

    const me = matchState.myActor;
    let inX = joyVec.x, inZ = joyVec.z;
    if (keys["KeyA"] || keys["ArrowLeft"])  inX -= 1;
    if (keys["KeyD"] || keys["ArrowRight"]) inX += 1;
    if (keys["KeyW"] || keys["ArrowUp"])    inZ -= 1;
    if (keys["KeyS"] || keys["ArrowDown"])  inZ += 1;
    const inLen = Math.hypot(inX, inZ);
    if (inLen > 1) { inX /= inLen; inZ /= inLen; }

    // ---- 關卡專屬計時與邏輯 ----
    if (matchState.currentGame === "tile_fall") {
        (matchState.bgFloaters || []).forEach(f => {
            f.mesh.position.y = f.baseY + Math.sin(matchState.roundClock * f.speed + f.phase) * f.amp;
            if (f.spin) f.mesh.rotation.y += f.spin * dt;
        });
        matchState.tileTimer -= dt;
        const tDur = matchState.tileDur || 10.5;
        const pct = matchState.tileState === "choose" ? Math.max(0, matchState.tileTimer / tDur) : 0;
        $("hud-timer-bar").style.width = (pct * 100) + "%";

        if (matchState.tileState === "choose") {
            {   // 問題10：記錄每位玩家站上「正確板」的時間
                const el = tDur - matchState.tileTimer, ct = matchState.tiles[matchState.tileQuestion.ans];
                matchState.actors.forEach(a => {
                    if (!a.alive) return;
                    const on = Math.abs(a.x - ct.x) <= ct.half && Math.abs(a.z - ct.z) <= ct.half;
                    if (on) { if (a.tileEnterT == null) a.tileEnterT = el; } else a.tileEnterT = null;
                });
            }
            const secLeft = Math.ceil(matchState.tileTimer);
            if (secLeft <= 3 && secLeft > 0 && secLeft !== matchState.lastTickSec) {
                matchState.lastTickSec = secLeft; RoyaleSFX.tick();
            }
            if (matchState.tileTimer <= 0) {
                matchState.tileState = "drop";
                matchState.tileTimer = 2.6;
                RoyaleSFX.shatter();
                const q = matchState.tileQuestion;
                const ans = q.ans;
                const letters = ["A", "B", "C", "D"];
                {   const ct = matchState.tiles[ans];
                    matchState.actors.forEach(a => {
                        if (!a.alive) return;
                        if (Math.abs(a.x - ct.x) <= ct.half && Math.abs(a.z - ct.z) <= ct.half) {
                            a.tCorrect++; a.tTime += (a.tileEnterT == null ? tDur : a.tileEnterT);
                        }
                    });
                }
                if (me && me.alive) {
                    let stood = -1;
                    for (const t of matchState.tiles) {
                        if (Math.abs(me.x - t.x) <= t.half && Math.abs(me.z - t.z) <= t.half) { stood = t.idx; break; }
                    }
                    const ok = stood === ans;
                    recordQuizAttempt({
                        q: q.q,
                        myAns: stood >= 0 ? `${letters[stood]}. ${q.opts[stood]}` : "（站在橋上／未選板）",
                        correctAns: `${letters[ans]}. ${q.opts[ans]}`,
                        exp: q.exp || "",
                        correct: ok
                    });
                    showLearnFeedback(ok, `${letters[ans]}. ${q.opts[ans]}`, q.exp || "", 2800);
                    if (!ok) me.lastFailReason = `玻璃橋第 ${matchState.tileSubRound} 題踏錯：答案 ${letters[ans]}`;
                }
                const optEl = $("topt-" + ans);
                if (optEl) optEl.classList.add("win");
                matchState.tiles.forEach(t => { if (t.idx !== ans) t.dropped = true; });
                showBanner(`✅ 正確答案：${letters[ans]} (${q.opts[ans]})！錯板塌陷！`, 1500);
            }
        } else {
            matchState.tiles.forEach(t => { if (t.dropped) t.mesh.position.y -= 18 * dt; });
            (matchState.bridgeMeshes || []).forEach(m => { m.position.y -= 18 * dt; });
            if (matchState.tileTimer <= 0) {
                const aliveCount = matchState.actors.filter(a => a.alive).length;
                // P2 #10 至少打滿 3 題才可提早結算（除非只剩 ≤ 1 人）
                const canEarlyExit = matchState.tileSubRound >= 3 && aliveCount <= matchState.targetQualify;
                if (aliveCount <= 1 || canEarlyExit || matchState.tileSubRound >= 5) {
                    onRoundEndCondition(); return;
                }
                nextTileQuestion();
            }
        }
    } else if (matchState.currentGame === "red_light") {
        (matchState.bgFloaters || []).forEach(f => {
            f.mesh.position.y = f.baseY + Math.sin(matchState.roundClock * f.speed + f.phase) * f.amp;
        });
        if (matchState.rlLasers && matchState.rlLasers.visible) {
            matchState.rlLasers.rotation.y = Math.sin(matchState.roundClock * 3.2) * 0.24;
        }
        matchState.rlTimer -= dt;
        const denom = matchState.rlPhase === "green" ? RED_LIGHT_GREEN_SEC : RED_LIGHT_RED_SEC;
        $("hud-timer-bar").style.width = Math.max(0, (matchState.rlTimer / denom) * 100) + "%";
        if (matchState.rlTimer <= 0) {
            if (matchState.rlPhase === "red") {
                const q = matchState.rlQuestion;
                matchState.actors.forEach(a => {
                    if (!a.alive || a.qualified || a.isRemoteHuman) return;
                    const spd = Math.hypot(a.vx, a.vz);
                    let fail = false;
                    if (a.isBot) fail = a.aiRedFail;
                    else if (a.isMe) fail = a.redPenalized ? false : (q.isTrue ? false : !a.jumpedDuringRed);   // 問題5：「對」題改為整段紅燈持續檢查，見下方
                    if (fail) {
                        penalizeRedLight(a, q.isTrue ? "⚡ 答案是【對】要原地急停！" : "⚡ 答案是【錯】要原地起跳！");
                    } else if (a.isMe && q && !a.redPenalized) {
                        recordQuizAttempt({ q: q.text, myAns: q.isTrue ? "對 (✓) 原地急停" : "錯 (✗) 原地起跳", correctAns: q.isTrue ? "對 (✓)" : "錯 (✗)", exp: q.exp || "", correct: true });
                        showLearnFeedback(true, q.isTrue ? "對 (✓)" : "錯 (✗)", q.exp || "", 1600);
                    }
                });
                setRedLightPhase("green");
            } else {
                setRedLightPhase("red");
            }
        }
    } else if (matchState.currentGame === "obstacle_race") {
        $("hud-timer-bar").style.width = Math.max(0, (1 - matchState.roundClock / 95) * 100) + "%";
        matchState.raceHammers.forEach(h => { h.pivot.rotation.y += h.speed * dt; });
        if (matchState.raceCrown) {
            matchState.raceCrown.rotation.y += 1.8 * dt;
            matchState.raceCrown.position.y = 2.2 + Math.sin(matchState.roundClock * 3) * 0.3;
        }
    } else if (matchState.currentGame === "hide_seek") {
        matchState.hsTimer -= dt;
        $("hud-timer-bar").style.width = Math.max(0, (matchState.hsTimer / HS_DURATION) * 100) + "%";
        if (!matchState.hsRaged && matchState.hsTimer <= 30) {
            matchState.hsFreezeMode = true;
            matchState.hsRaged = true;
            RoyaleSFX.tick();
            showBanner("🔥❄️ 最後 30 秒！巡邏鬼暴走加速＋互相凍結開啟（按 Shift/E）！", 2400);
        }
        // P2 #10 固定間隔觸發一次「數學加速脈衝」（答題／被困時暫停倒數，唔會連環卡死）
        if (typeof matchState.hsPulseTimer !== "number") matchState.hsPulseTimer = 15.0;
        if (me && me.alive && !matchState.hsQuizActive && !me.hsTrapped && (me.hsInvuln || 0) <= 0) {
            matchState.hsPulseTimer -= dt;
            if (matchState.hsPulseTimer <= 0) {
                matchState.hsPulseTimer = 15.0;
                openHideSeekQuiz("pulse");
                showBanner("⚡ 數學加速脈衝！答對即獲 3 秒無敵衝刺！", 1400);
            }
        }
        if (matchState.hsQuizActive) {
            matchState.hsQuizTimer -= dt;
            $("nq-bar").style.width = Math.max(0, (matchState.hsQuizTimer / HS_QUIZ_SEC) * 100) + "%";
            if (matchState.hsQuizTimer <= 0) resolveHideSeekQuiz(false, true);
        }
        // 更新 3 隻巡邏鬼（優先追「🎯 全場焦點」目標，其次追最近活人）
        const targets = matchState.actors.filter(a => a.alive && !a.hsTrapped && (a.hsInvuln || 0) <= 0);
        matchState.hsGhosts.forEach(g => {
            let best = null, bestScore = Infinity;
            for (const t of targets) {
                const d = Math.hypot(t.x - g.x, t.z - g.z);
                const weight = (t.hsDebuff === "spotlight" && t.hsDebuffTimer > 0) ? 0.42 : 1.0;
                const sc = d * weight;
                if (sc < bestScore) { bestScore = sc; best = t; }
            }
            const spd = g.baseSpeed * (matchState.hsRaged ? 1.25 : 1.0);
            let gx = 0, gz = 0;
            if (best) {
                const dx = best.x - g.x, dz = best.z - g.z;
                const d = Math.hypot(dx, dz) || 1;
                gx = dx / d; gz = dz / d;
            } else {
                g.wanderAng += (g.rng() - 0.5) * 2.0 * dt;
                gx = Math.cos(g.wanderAng); gz = Math.sin(g.wanderAng);
            }
            // 繞牆滑行機制：避免巡邏鬼卡死喺迷宮牆後唔郁
            if (g.slideTimer > 0) {
                g.slideTimer -= dt;
                const px = -gz * g.slideDir, pz = gx * g.slideDir;
                gx = px * 0.88 + gx * 0.12;
                gz = pz * 0.88 + gz * 0.12;
            }
            g.prevX = g.x; g.prevZ = g.z;
            g.x += gx * spd * (g.hasBeam && g.beamState === "fire" ? 0.35 : 1.0) * dt;
            g.z += gz * spd * (g.hasBeam && g.beamState === "fire" ? 0.35 : 1.0) * dt;
            resolveHsWalls(g, 1.35);
            const moved = Math.hypot(g.x - g.prevX, g.z - g.prevZ);
            if (moved < spd * dt * 0.28) {
                g.stuckTimer = (g.stuckTimer || 0) + dt;
                if (g.stuckTimer > 0.25) {
                    g.stuckTimer = 0;
                    g.slideDir = (g.slideDir || 1) * -1;
                    g.slideTimer = 0.72;
                }
            } else {
                g.stuckTimer = 0;
            }
            g.mesh.visible = true;
            g.mesh.position.set(g.x, g.hover ? Math.sin(matchState.roundClock * 4 + g.idx) * 0.28 : 0, g.z);
            if (g.marker) {
                g.marker.rotation.y += 3.2 * dt;
                g.marker.position.y = (g.hasBeam ? 5.15 : 4.65) + Math.sin(matchState.roundClock * 5 + g.idx) * 0.22;
            }
            if (g.mixer) g.mixer.update(dt * (matchState.hsRaged ? 1.45 : 1.0));
            if (Math.hypot(gx, gz) > 0.1) g.mesh.rotation.y = Math.atan2(-gx, -gz);

            // ❄️ 冰霜光線鬼技能：蓄力預警 (0.85s) → 發射減速光線 (1.15s) → 冷卻
            if (g.hasBeam && g.beamMesh) {
                g.beamTimer -= dt;
                if (g.beamState === "cool") {
                    g.beamMesh.visible = false;
                    if (g.beamTimer <= 0 && best) {
                        const distToBest = Math.hypot(best.x - g.x, best.z - g.z);
                        if (distToBest < 24) {
                            g.beamState = "charge";
                            g.beamTimer = 0.85;
                            g.beamDirX = (best.x - g.x) / (distToBest || 1);
                            g.beamDirZ = (best.z - g.z) / (distToBest || 1);
                        } else {
                            g.beamTimer = 0.8;
                        }
                    }
                } else if (g.beamState === "charge") {
                    // 細青色預警光束（給玩家側閃或躲牆後）
                    g.beamLen = castHsBeamLength(g.x, g.z, g.beamDirX, g.beamDirZ, 24);
                    g.beamMesh.visible = true;
                    g.beamMesh.position.set(g.x, 2.2, g.z);
                    g.beamMesh.rotation.y = Math.atan2(g.beamDirX, g.beamDirZ);
                    g.beamMesh.scale.set(0.28, 0.28, g.beamLen);
                    g.beamMesh.material.color.setHex(0xbae6fd);
                    g.beamMesh.material.opacity = 0.42;
                    if (g.beamTimer <= 0) {
                        g.beamState = "fire";
                        g.beamTimer = 1.15;
                        RoyaleSFX.tick();
                    }
                } else if (g.beamState === "fire") {
                    // 粗發光冰霜減速光柱：掃中即減速 4 秒
                    g.beamLen = castHsBeamLength(g.x, g.z, g.beamDirX, g.beamDirZ, 24);
                    g.beamMesh.visible = true;
                    g.beamMesh.position.set(g.x, 2.2, g.z);
                    g.beamMesh.rotation.y = Math.atan2(g.beamDirX, g.beamDirZ);
                    g.beamMesh.scale.set(1.35, 1.35, g.beamLen);
                    g.beamMesh.material.color.setHex(0x38bdf8);
                    g.beamMesh.material.opacity = 0.78;
                    for (const t of targets) {
                        if (!t.alive || t.hsTrapped || (t.hsInvuln || 0) > 0 || t.isRemoteHuman) continue;
                        const vx = t.x - g.x, vz = t.z - g.z;
                        const proj = vx * g.beamDirX + vz * g.beamDirZ;
                        if (proj > 0.8 && proj <= g.beamLen) {
                            const perp = Math.abs(vx * g.beamDirZ - vz * g.beamDirX);
                            if (perp < 1.35) {
                                const fresh = (t.hsSlowBeamTimer || 0) <= 0.2;
                                t.hsSlowBeamTimer = 4.0;
                                if (t.isMe && fresh) {
                                    RoyaleSFX.zap();
                                    showBanner("❄️ 被冰霜減速光線照中！移速減慢 4 秒！", 1400);
                                }
                            }
                        }
                    }
                    if (g.beamTimer <= 0) {
                        g.beamState = "cool";
                        g.beamTimer = matchState.hsRaged ? 3.2 : 4.5;
                        g.beamMesh.visible = false;
                    }
                }
            }

            // 抓人判定
            for (const t of targets) {
                if (!t.alive || t.hsTrapped || (t.hsInvuln || 0) > 0 || t.isRemoteHuman) continue;
                if (Math.hypot(t.x - g.x, t.z - g.z) < 2.25) {
                    if (t.isMe) {
                        openHideSeekQuiz("caught");
                    } else if (t.isBot) {
                        t.hsTrapped = true;
                        t.hsTrapTimer = 1.6;
                        t.vx = 0; t.vz = 0;
                    }
                }
            }
        });
        // 頭頂焦點燈塔動畫
        if (matchState.hsBeaconMesh) {
            const showB = me && me.alive && me.hsDebuff === "spotlight" && me.hsDebuffTimer > 0;
            matchState.hsBeaconMesh.visible = !!showB;
            if (showB) {
                matchState.hsBeaconMesh.position.set(me.x, me.y + 4.3 + Math.sin(matchState.roundClock * 8) * 0.35, me.z);
                matchState.hsBeaconMesh.rotation.y += 4 * dt;
            }
        }
        updateHideSeekHud(false);
        const aliveCount = matchState.actors.filter(a => a.alive).length;
        if (matchState.hsTimer <= 0 || aliveCount <= matchState.targetQualify) {
            closeHideSeekQuiz();
            onRoundEndCondition();
            return;
        }
    } else if (matchState.currentGame === "jump_seven") {
        matchState.jsTimer -= dt;
        const pct = Math.max(0, matchState.jsTimer / matchState.jsDur);
        $("hud-timer-bar").style.width = (pct * 100) + "%";

        // 巨型跳繩 360° 旋轉（timer 歸零時正好掃到最低點 0 弧度）
        if (matchState.jsRopeGroup) {
            matchState.jsRopeGroup.rotation.x = (1 - pct) * Math.PI * 2;
        }
        // 被掃飛的玩家飛離長橋動畫
        matchState.jsFlyers = (matchState.jsFlyers || []).filter(f => {
            f.t -= dt;
            f.vy -= 22 * dt;
            f.mesh.position.x += f.vx * dt;
            f.mesh.position.y += f.vy * dt;
            f.mesh.position.z += f.vz * dt;
            f.mesh.rotation.x += 7 * dt;
            f.mesh.rotation.z += 5 * dt;
            if (f.t <= 0) { f.mesh.visible = false; return false; }
            return true;
        });

        // 最後 1 秒心跳提示音
        const secL = Math.ceil(matchState.jsTimer);
        if (secL === 1 && matchState.lastTickSec !== 1) { matchState.lastTickSec = 1; RoyaleSFX.tick(); }

        if (matchState.jsTimer <= 0) {
            const q = matchState.jsQuestion;
            const judged = matchState.jsTurnMode
                ? matchState.actors.filter(a => a.alive && a.uid === matchState.jsTargetUid && !(isOnlineRoom && a.isRemoteHuman))
                : matchState.actors.filter(a => a.alive && !a.isRemoteHuman);

            judged.forEach(a => {
                if (a.isRemoteHuman) {
                    const rp = remotePlayersMeta[a.uid];
                    if (rp && (rp.jw === matchState.jsWave || rp.y > 0.45)) a.jsJumpedThisWave = true;
                }
                const ok = a.isBot
                    ? (q.isSeven ? a.jsBotWillJump : !a.jsBotWillJump)
                    : (q.isSeven ? a.jsJumpedThisWave : !a.jsJumpedThisWave);
                if (ok) {
                    a.jsSurvivedWaves = (a.jsSurvivedWaves || 0) + 1;
                    if (a.isMe) {
                        recordQuizAttempt({ q: `拍 7：${q.text} = ?`, myAns: a.jsJumpedThisWave ? "跳躍（逢 7）" : "站穩（非 7）", correctAns: `${q.val}（${q.isSeven ? "逢 7 跳" : "非 7 站穩"}）`, exp: q.exp || "", correct: true });
                        showLearnFeedback(true, "", q.exp || "", 1500);
                        RoyaleSFX.qualify();
                        showBanner(`✅ 過關！${q.text} = ${q.val}（${q.isSeven ? "逢 7 起跳成功！" : "安全站穩！"}）`, 1100);
                    }
                } else {
                    const why = q.isSeven ? "逢 7 沒跳！" : "非 7 亂跳！";
                    recordElimination(a, `拍 7 第 ${matchState.jsWave} 圈：${q.text} = ${q.val}（${why}）`);
                    a.alive = false;
                    matchState.jsFlyers.push({ mesh: a.mesh, vx: (a.x >= 0 ? 1 : -1) * 4, vy: 11, vz: 15, t: 1.0 });
                    if (a.isMe) {
                        recordQuizAttempt({ q: `拍 7：${q.text} = ?`, myAns: a.jsJumpedThisWave ? "跳躍（逢 7）" : "站穩（非 7）", correctAns: `${q.val}（${q.isSeven ? "逢 7 跳" : "非 7 站穩"}）`, exp: q.exp || "", correct: false });
                        showLearnFeedback(false, `${q.val}`, q.exp || "", 2600);
                        forceSync = true;
                        RoyaleSFX.shatter();
                        showBanner(`💥 FOUL！${q.text} = ${q.val}（${why}）被大繩掃飛！`, 2000);
                        switchSpectateTarget();
                        setSpectateBarVisible(true);
                    }
                }
            });
            updateAliveHud();
            const aliveCount = matchState.actors.filter(a => a.alive).length;
            const maxWaves = matchState.jsTurnMode ? 24 : 10;
            // P2 #10 至少打滿 3 圈才可因人數提早結算（除非只剩 ≤ 1 人）
            const canJsEarly = matchState.jsWave >= 3 && aliveCount <= matchState.targetQualify;
            if (aliveCount <= 1 || canJsEarly || matchState.jsWave >= maxWaves) {
                onRoundEndCondition();
                return;
            }
            nextSevenWave();
        }
    } else if (matchState.currentGame === "laser_grid") {
        matchState.lgTimer -= dt;
        const pct = Math.max(0, matchState.lgTimer / Math.max(0.1, matchState.lgDur));
        $("hud-timer-bar").style.width = (pct * 100) + "%";

        // 飛離動畫
        matchState.lgFlyers = (matchState.lgFlyers || []).filter(f => {
            f.t -= dt;
            f.vy -= 22 * dt;
            f.mesh.position.x += f.vx * dt;
            f.mesh.position.y += f.vy * dt;
            f.mesh.position.z += f.vz * dt;
            f.mesh.rotation.x += 6 * dt;
            f.mesh.rotation.z += 5 * dt;
            if (f.t <= 0) { f.mesh.visible = false; return false; }
            return true;
        });

        if (matchState.lgPhase === "warn") {
            // 最後 1.1s 顯示柔和預警框（前段只看公式與坐標！）
            if (matchState.lgTimer <= 1.1) {
                const pulse = 0.25 + 0.2 * Math.sin(matchState.roundClock * 16);
                matchState.lgCells.forEach(c => {
                    c.fMesh.visible = c.danger;
                    c.fMat.opacity = pulse;
                });
                const secL = Math.ceil(matchState.lgTimer);
                if (secL === 1 && matchState.lastTickSec !== 1) { matchState.lastTickSec = 1; RoyaleSFX.tick(); }
            }
            if (matchState.lgTimer <= 0) {
                matchState.lgPhase = "fire";
                matchState.lgDur = 1.15;
                matchState.lgTimer = 1.15;
                matchState.lgHitDone = false;
                RoyaleSFX.zap();
                matchState.lgCells.forEach(c => {
                    c.fMesh.visible = c.danger;
                    c.fMat.color.setHex(0xef4444);
                    c.fMat.opacity = 0.72;
                    c.bMesh.visible = c.danger;
                });
                updateLaserHud(true);
            }
        } else {
            // fire 階段：判定誰落在危險區
            if (!matchState.lgHitDone && matchState.lgTimer <= 0.95) {
                matchState.lgHitDone = true;
                const wObj = matchState.lgWaveObj;
                matchState.actors.forEach(a => {
                    if (!a.alive || a.isRemoteHuman) return;
                    const mx = a.x / LG_CELL;
                    const my = -a.z / LG_CELL;
                    if (wObj && wObj.isDanger(mx, my) && (a.lgInvuln || 0) <= 0) {
                        a.lgLives = Math.max(0, (a.lgLives || 1) - 1);
                        a.lgInvuln = 2.0;
                        a.vy = 7.5;
                        if (a.lgLives <= 0) {
                            recordElimination(a, `函數雷射陣命中（${wObj ? wObj.title : ""}）`);
                            a.alive = false;
                            a.elimClock = matchState.roundClock;
                            matchState.lgFlyers.push({ mesh: a.mesh, vx: (Math.random() - 0.5) * 6, vy: 12, vz: 10, t: 1.0 });
                            if (a.isMe) {
                                forceSync = true;
                                RoyaleSFX.shatter();
                                showBanner(`💥 雷射命中淘汰！(${mx.toFixed(1)}, ${my.toFixed(1)}) 在 ${wObj.title} 危險區！`, 2000);
                                switchSpectateTarget();
                                setSpectateBarVisible(true);
                            }
                        } else if (a.isMe) {
                            RoyaleSFX.shatter();
                            showBanner(`⚠️ 被雷射擦傷！剩餘 ${a.lgLives} 命！`, 1200);
                        }
                    } else if (wObj && !wObj.isDanger(mx, my)) {
                        a.lgSurvivedWaves = (a.lgSurvivedWaves || 0) + 1;
                    }
                });
                updateAliveHud();
            }
            if (matchState.lgTimer <= 0) {
                const aliveCount = matchState.actors.filter(a => a.alive).length;
                const maxWaves = matchState.roundIdx === 2 ? 12 : 9;
                if (aliveCount <= matchState.targetQualify || matchState.lgWave >= maxWaves) {
                    onRoundEndCondition();
                    return;
                }
                nextLaserWave();
            }
        }
        updateLaserHud(false);
    } else if (matchState.currentGame === "tug_of_war") {
        if (matchState.tugWinner) {
            // 落敗隊崩塌墜落動畫（1.8s 後結算）
            matchState.tugSettleDelay -= dt;
            const loseGrp = matchState.tugWinner === "red" ? matchState.tugBlueGroup : matchState.tugRedGroup;
            if (loseGrp) {
                loseGrp.rotation.z += (matchState.tugWinner === "red" ? -0.9 : 0.9) * dt;
                loseGrp.position.y -= 6.5 * dt;
            }
            matchState.tugFallers.forEach(a => {
                a.vy -= 20 * dt;
                a.y += a.vy * dt;
                a.mesh.position.y = a.y;
                a.mesh.rotation.x += 4 * dt;
            });
            if (matchState.tugSettleDelay <= 0) {
                onRoundEndCondition();
            }
            return;
        }

        matchState.tugTimer = Math.max(0, matchState.tugTimer - dt);
        $("hud-timer-bar").style.width = ((matchState.tugTimer / 45) * 100) + "%";
        if (matchState.tugCooldown > 0) {
            matchState.tugCooldown = Math.max(0, matchState.tugCooldown - dt);
            if (matchState.tugCooldown <= 0) updateTugHud(true);
        }

        // 每 5.2s 對稱生成力量齒輪（紅藍各最多 2 顆）
        matchState.tugGearTimer -= dt;
        if (matchState.tugGearTimer <= 0) {
            matchState.tugGearTimer = 5.2;
            spawnTugGearPair();
        }
        // 齒輪旋轉與拾取判定（前 3 秒保留俾真人優先搶奪，免被 Bot 秒搶）
        for (let gi = matchState.tugGears.length - 1; gi >= 0; gi--) {
            const g = matchState.tugGears[gi];
            if (g.botDelay > 0) g.botDelay -= dt;
            g.mesh.rotation.y += 3.2 * dt;
            g.mesh.position.y = 1.55 + Math.sin(matchState.roundClock * 5 + gi) * 0.22;
            let pickedBy = null;
            for (const a of matchState.actors) {
                if (!a.alive || a.tugTeam !== g.team) continue;
                if (a.isBot && g.botDelay > 0) continue;
                if (Math.hypot(a.x - g.x, a.z - g.z) < 1.55) { pickedBy = a; break; }
            }
            if (pickedBy) {
                if (!pickedBy.isRemoteHuman) {
                    pickedBy.tugPull = (pickedBy.tugPull || 0) + 8;
                    pickedBy.tugGearBuff = 6.0;
                    if (pickedBy.isMe) {
                        forceSync = true;
                        RoyaleSFX.qualify();
                        showBanner("⚡ 搶到力量齒輪！本隊拉力 +8 ＋ 6秒 ×2！", 1200);
                    }
                }
                arenaGroup.remove(g.mesh);
                disposeObject(g.mesh);
                matchState.tugGears.splice(gi, 1);
            }
        }

        // 統計紅藍兩隊「人均拉力差」（確保 7v8 公平！）
        let redSum = 0, redCnt = 0, blueSum = 0, blueCnt = 0;
        matchState.actors.forEach(a => {
            if (!a.alive) return;
            if (a.tugGearBuff > 0) a.tugGearBuff = Math.max(0, a.tugGearBuff - dt);
            if (a.isRemoteHuman) {
                const rp = remotePlayersMeta[a.uid];
                if (rp && typeof rp.tp === "number") a.tugPull = rp.tp;
            }
            if (a.tugTeam === "red") { redSum += (a.tugPull || 0); redCnt++; }
            else { blueSum += (a.tugPull || 0); blueCnt++; }
        });
        const redAvg = redCnt ? (redSum / redCnt) : 0;
        const blueAvg = blueCnt ? (blueSum / blueCnt) : 0;
        const redLead = Math.max(-100, Math.min(100, (redAvg - blueAvg) * 3.8));
        matchState.tugRopeOffset = -redLead; // 紅領先時繩結向左（-x）移

        if (matchState.tugKnot) matchState.tugKnot.position.x = (matchState.tugRopeOffset / 100) * 6.5;
        if (matchState.tugRedGroup) matchState.tugRedGroup.rotation.z = redLead < 0 ? Math.max(-0.18, redLead * 0.0018) : 0;
        if (matchState.tugBlueGroup) matchState.tugBlueGroup.rotation.z = redLead > 0 ? Math.min(0.18, redLead * 0.0018) : 0;

        updateAliveHud();
        updateTugHud(false);

        if (Math.abs(redLead) >= 100 || matchState.tugTimer <= 0) {
            matchState.tugWinner = redLead > 0 ? "red" : (redLead < 0 ? "blue" : ((matchState.roundSeed % 2 === 0) ? "red" : "blue"));
            matchState.tugSettleDelay = 1.85;
            matchState.tugFallers = matchState.actors.filter(a => a.alive && a.tugTeam !== matchState.tugWinner);
            const meWin = matchState.myActor && matchState.myActor.tugTeam === matchState.tugWinner;
            RoyaleSFX[meWin ? "qualify" : "shatter"]();
            showBanner(
                matchState.tugWinner === "red" ? "🔴 紅隊大獲全勝！藍隊墜入深淵！" : "🔵 藍隊大獲全勝！紅隊墜入深淵！",
                1800
            );
            return;
        }
    } else if (matchState.currentGame === "bullet_duel") {
        matchState.bdTimer -= dt;
        const pct = Math.max(0, matchState.bdTimer / Math.max(0.1, matchState.bdDur));
        $("hud-timer-bar").style.width = (pct * 100) + "%";

        // 環繞每位玩家腰部的子彈光球動畫（全場即時可見誰已儲滿 2 彈！）
        matchState.actors.forEach(a => {
            const f = matchState.bdFxMap[a.uid];
            if (!f) return;
            if (!a.alive) { f.fx.visible = false; return; }
            f.fx.position.set(a.x, 0, a.z);
            const cnt = Math.min(3, a.bdAmmo || 0);
            f.bullets.forEach((bm, bi) => {
                bm.visible = bi < cnt;
                if (bm.visible) {
                    const ang = matchState.roundClock * 3.8 + (bi / Math.max(1, cnt)) * Math.PI * 2;
                    bm.position.set(Math.cos(ang) * 0.95, 1.05 + Math.sin(matchState.roundClock * 5 + bi) * 0.08, Math.sin(ang) * 0.95);
                }
            });
            if (f.reload && f.reload.visible) {
                f.reload.position.y = 0.8 + (1 - pct) * 1.4;
            }
        });

        // 飛彈與淘汰飛離動畫
        matchState.bdShots = (matchState.bdShots || []).filter(s => {
            s.t += dt;
            const u = Math.min(1, s.t / s.dur);
            s.mesh.position.set(s.sx + (s.tx - s.sx) * u, 1.15 + Math.sin(u * Math.PI) * 0.8, s.sz + (s.tz - s.sz) * u);
            if (u >= 1) { arenaGroup.remove(s.mesh); return false; }
            return true;
        });
        matchState.bdFlyers = (matchState.bdFlyers || []).filter(f => {
            f.t -= dt;
            f.vy -= 22 * dt;
            f.mesh.position.x += f.vx * dt;
            f.mesh.position.y += f.vy * dt;
            f.mesh.position.z += f.vz * dt;
            f.mesh.rotation.x += 7 * dt;
            f.mesh.rotation.z += 5 * dt;
            if (f.t <= 0) { f.mesh.visible = false; return false; }
            return true;
        });

        if (matchState.bdPhase === "choose") {
            const secL = Math.ceil(matchState.bdTimer);
            if (secL <= 3 && secL >= 1 && matchState.lastTickSec !== secL) {
                matchState.lastTickSec = secL;
                RoyaleSFX.tick();
            }
            if (matchState.bdTimer <= 0) resolveBulletWave();
        } else if (matchState.bdTimer <= 0) {
            const aliveCount = matchState.actors.filter(a => a.alive).length;
            const maxWaves = matchState.roundIdx === 2 ? 16 : 12;
            if (aliveCount <= matchState.targetQualify || matchState.bdWave >= maxWaves) {
                onRoundEndCondition();
                return;
            }
            nextBulletWave();
        }
    } else if (matchState.currentGame === "mingle_spin") {
        matchState.mgTimer -= dt;
        const pct = Math.max(0, matchState.mgTimer / Math.max(0.1, matchState.mgDur));
        $("hud-timer-bar").style.width = (pct * 100) + "%";

        matchState.mgFlyers = (matchState.mgFlyers || []).filter(f => {
            f.t -= dt; f.vy -= 22 * dt;
            f.mesh.position.x += f.vx * dt; f.mesh.position.y += f.vy * dt; f.mesh.position.z += f.vz * dt;
            f.mesh.rotation.x += 6 * dt; f.mesh.rotation.z += 5 * dt;
            if (f.t <= 0) { f.mesh.visible = false; return false; }
            return true;
        });

        updateMingleRoomCounts();
        if (matchState.mgPhase === "spin") {
            const spinSpd = 1.65;
            if (matchState.mgCarousel) matchState.mgCarousel.rotation.y += spinSpd * dt;
            // 站在轉盤上的玩家跟著轉盤一起旋轉
            matchState.actors.forEach(a => {
                if (!a.alive || a.isRemoteHuman) return;
                if (Math.hypot(a.x, a.z) <= MG_CAROUSEL_R) {
                    const ang = Math.atan2(a.z, a.x) - spinSpd * dt;
                    const rad = Math.hypot(a.x, a.z);
                    a.x = Math.cos(ang) * rad;
                    a.z = Math.sin(ang) * rad;
                }
            });
            if (matchState.mgTimer <= 0) {
                matchState.mgPhase = "rush";
                matchState.mgDur = matchState.mgWave <= 2 ? 9.2 : 8.2;
                matchState.mgTimer = matchState.mgDur;
                RoyaleSFX.tick();
                showBanner("🎪 音樂停！快計出算式 N 並跑入房間！", 1300);
                updateMingleHud(true);
            }
        } else if (matchState.mgPhase === "rush") {
            const secL = Math.ceil(matchState.mgTimer);
            if (secL <= 3 && secL >= 1 && matchState.lastTickSec !== secL) {
                matchState.lastTickSec = secL; RoyaleSFX.tick();
            }
            if (matchState.mgTimer <= 0) {
                matchState.mgPhase = "judge";
                matchState.mgDur = 1.9;
                matchState.mgTimer = 1.9;
                const mq = matchState.mgQuestion;
                const targetN = mq.targetN;
                matchState.actors.forEach(a => {
                    if (!a.alive || a.isRemoteHuman) return;
                    const ri = getMingleRoomIndex(a);
                    const ok = ri >= 0 && matchState.mgRooms[ri].count === targetN;
                    if (a.isMe && mq) {
                        recordQuizAttempt({
                            q: `每房人數：${mq.text}`,
                            myAns: ri >= 0 ? `#${ri + 1} 房（${matchState.mgRooms[ri].count} 人）` : "（未進房）",
                            correctAns: `N = ${targetN} 人`,
                            exp: mq.exp || "",
                            correct: ok
                        });
                        showLearnFeedback(ok, `N = ${targetN}`, mq.exp || "", 2600);
                    }
                    if (ok) {
                        a.mgSurvivedWaves = (a.mgSurvivedWaves || 0) + 1;
                        if (a.isMe) { RoyaleSFX.qualify(); showBanner(`✅ 過關！${ri + 1} 號房剛好 ${targetN} 人！`, 1400); }
                    } else {
                        a.mgLives = Math.max(0, (a.mgLives || 1) - 1);
                        if (a.mgLives <= 0) {
                            recordElimination(a, `數學大風吹第 ${matchState.mgWave} 輪淘汰（${mq.text} = ${targetN}）`);
                            a.alive = false;
                            a.elimClock = matchState.roundClock;
                            matchState.mgFlyers.push({ mesh: a.mesh, vx: a.x * 0.6, vy: 12, vz: a.z * 0.6, t: 1.0 });
                            if (a.isMe) {
                                forceSync = true; RoyaleSFX.shatter();
                                showBanner(`💥 出局！本輪需剛好 ${targetN} 人！`, 1800);
                                switchSpectateTarget(); setSpectateBarVisible(true);
                            }
                        } else {
                            // 彈回中央轉盤
                            const ang = Math.atan2(a.z, a.x);
                            a.x = Math.cos(ang) * 4.5; a.z = Math.sin(ang) * 4.5; a.vy = 7.0;
                            if (a.isMe) {
                                RoyaleSFX.zap();
                                showBanner(`⚠️ 人數不對！扣 1 命（剩 ${a.mgLives} 命）！`, 1300);
                            }
                        }
                    }
                });
                updateAliveHud();
                updateMingleHud(true);
            }
        } else if (matchState.mgTimer <= 0) {
            const aliveCount = matchState.actors.filter(a => a.alive).length;
            if (aliveCount <= matchState.targetQualify || matchState.mgWave >= 5) {
                onRoundEndCondition();
                return;
            }
            nextMingleWave();
        }
        updateMingleHud(false);
    } else if (matchState.currentGame === "hex_collapse") {
        matchState.hxTimer -= dt;
        matchState.hxRuleTimer -= dt;
        $("hud-timer-bar").style.width = (Math.max(0, matchState.hxTimer / 55) * 100) + "%";
        if (matchState.hxRuleTimer <= 0) {
            nextHexRule();
            RoyaleSFX.tick();
            showBanner(`🐝 新規則：${matchState.hxRule.title}`, 1100);
        }
        // 更新碎裂中的蜂巢格
        for (const t of matchState.hxTiles) {
            if (t.broken || !t.breaking) continue;
            t.breakTimer -= dt;
            t.mesh.position.x = t.x + Math.sin(matchState.roundClock * 40 + t.num) * 0.08;
            if (t.breakTimer <= 0) {
                t.broken = true;
                t.mesh.visible = false;
            }
        }
        matchState.actors.forEach(a => { if (a.alive) a.hxSurvivedSec = (a.hxSurvivedSec || 0) + dt; });
        updateHexHud(false);
        const aliveCount = matchState.actors.filter(a => a.alive).length;
        if (matchState.hxTimer <= 0 || aliveCount <= matchState.targetQualify) {
            onRoundEndCondition();
            return;
        }
    } else if (matchState.currentGame === "bomb_pass") {
        matchState.bpTimer -= dt;
        if (matchState.bpQuizCd > 0) {
            matchState.bpQuizCd = Math.max(0, matchState.bpQuizCd - dt);
            if (matchState.bpQuizCd <= 0) updateBombHud(true);
        }
        $("hud-timer-bar").style.width = Math.max(0, (matchState.bpTimer / Math.max(0.1, matchState.bpDur)) * 100) + "%";

        matchState.bpArcs = (matchState.bpArcs || []).filter(ar => {
            ar.t += dt;
            const u = Math.min(1, ar.t / ar.dur);
            ar.mesh.position.set(ar.sx + (ar.tx - ar.sx) * u, ar.sy + (ar.ty - ar.sy) * u + Math.sin(u * Math.PI) * 3.0, ar.sz + (ar.tz - ar.sz) * u);
            if (u >= 1) { arenaGroup.remove(ar.mesh); disposeObject(ar.mesh); return false; }
            return true;
        });
        matchState.bpFlyers = (matchState.bpFlyers || []).filter(f => {
            f.t -= dt; f.vy -= 22 * dt;
            f.mesh.position.x += f.vx * dt; f.mesh.position.y += f.vy * dt; f.mesh.position.z += f.vz * dt;
            f.mesh.rotation.x += 7 * dt; f.mesh.rotation.z += 5 * dt;
            if (f.t <= 0) { f.mesh.visible = false; return false; }
            return true;
        });
        matchState.actors.forEach(a => {
            if (a.bpImmunity > 0) a.bpImmunity = Math.max(0, a.bpImmunity - dt);
            if (a.bpPassCd > 0) a.bpPassCd = Math.max(0, a.bpPassCd - dt);
            if (a.bpPadCd > 0) a.bpPadCd = Math.max(0, a.bpPadCd - dt);
            if (a.bombMesh) {
                a.bombMesh.visible = Boolean(a.alive && a.bpHasBomb);
                if (a.bombMesh.visible) {
                    const pulse = 1 + Math.sin(matchState.roundClock * (matchState.bpTimer < 3 ? 28 : 10)) * 0.14;
                    a.bombMesh.scale.setScalar(pulse);
                    if (a.bombSpark) a.bombSpark.rotation.y += 8 * dt;
                }
            }
        });
        // 近身接觸直接傳遞炸彈（除了 💥 撞，直接撞到也甩鍋！）
        for (const src of matchState.actors) {
            if (!src.alive || !src.bpHasBomb || src.isRemoteHuman || (src.bpPassCd || 0) > 0) continue;
            for (const dst of matchState.actors) {
                if (dst === src || !dst.alive || dst.bpHasBomb || (dst.bpImmunity || 0) > 0) continue;
                if (Math.hypot(dst.x - src.x, dst.z - src.z) < 1.45) {
                    transferBomb(src, dst, true);
                    if (src.isMe) showBanner(`💣 把炸彈甩給了 ${escapeHtml(dst.name)}！`, 1000);
                    else if (dst.isMe) showBanner(`💣 ${escapeHtml(src.name)} 把炸彈塞給你啦！`, 1100);
                    break;
                }
            }
        }
        const secL = Math.ceil(matchState.bpTimer);
        if (secL <= 3 && secL >= 1 && matchState.lastTickSec !== secL) { matchState.lastTickSec = secL; RoyaleSFX.tick(); }
        updateBombHud(false);

        if (matchState.bpTimer <= 0) {
            RoyaleSFX.shatter();
            let meBoom = false;
            matchState.actors.forEach(a => {
                if (!a.alive) return;
                if (a.bpHasBomb) {
                    if (a.bombMesh) a.bombMesh.visible = false;
                    if (!a.isRemoteHuman) {
                        recordElimination(a, `數學傳炸彈第 ${matchState.bpWave} 輪引爆淘汰`);
                        a.alive = false;
                        a.bpHasBomb = false;
                        a.elimClock = matchState.roundClock;
                        spawnBumpRing(a.x, a.y + 0.8, a.z, 0xff4d6d);
                        matchState.bpFlyers.push({ mesh: a.mesh, vx: (Math.random() - 0.5) * 10, vy: 14, vz: (Math.random() - 0.5) * 10, t: 1.0 });
                        if (a.isMe) {
                            meBoom = true; forceSync = true;
                            showBanner("💥 砰！！炸彈在你頭上引爆！進入觀戰", 1900);
                            switchSpectateTarget(); setSpectateBarVisible(true);
                        }
                    }
                } else {
                    a.bpSurvivedWaves = (a.bpSurvivedWaves || 0) + 1;
                }
            });
            if (!meBoom && me && me.alive) showBanner(`🎉 第 ${matchState.bpWave} 輪安全逃過爆炸！`, 1100);
            updateAliveHud();
            const aliveCount = matchState.actors.filter(a => a.alive).length;
            const maxWaves = matchState.roundIdx === 2 ? 8 : 5;
            if (aliveCount <= matchState.targetQualify || matchState.bpWave >= maxWaves) {
                onRoundEndCondition();
                return;
            }
            nextBombWave();
        }
    } else if (matchState.currentGame === "wall_dash") {
        $("hud-timer-bar").style.width = "100%";
        for (let wi = matchState.wdWalls.length - 1; wi >= 0; wi--) {
            const w = matchState.wdWalls[wi];
            w.z += w.speed * dt;
            w.mesh.position.z = w.z;
            // 推擠判定
            matchState.actors.forEach(a => {
                if (!a.alive || a.isRemoteHuman) return;
                if (Math.abs(a.z - w.z) < 1.05) {
                    const lane = a.x < -5.4 ? 0 : (a.x < 0 ? 1 : (a.x < 5.4 ? 2 : 3));
                    const hitWall = (lane !== w.ans) || (w.hasHurdle && a.y < 0.72);
                    if (hitWall) {
                        a.z = Math.max(a.z, w.z + 1.15);
                        a.vz = Math.max(a.vz, w.speed + 2);
                        if (a.isMe && (a.bumpHitShield || 0) <= 0) {
                            a.bumpHitShield = 0.5;
                            RoyaleSFX.zap();
                            showBanner(lane !== w.ans ? "🧱 實心牆！快換另一道！" : "⚠️ 矮欄要按跳躍跨過去！", 800);
                            if (lane !== w.ans && !w.meChecked && w.q) {
                                w.meChecked = true;
                                w.meWrong = true;
                                const lts = ["A", "B", "C", "D"];
                                recordQuizAttempt({ q: w.q.q, myAns: `${lts[lane]}. ${w.q.opts[lane]}`, correctAns: `${lts[w.ans]}. ${w.q.opts[w.ans]}`, exp: w.q.exp || "", correct: false });
                            }
                        }
                    } else if (w.correctDoor && w.correctDoor.visible) {
                        // 正確道為可衝破能量紙門：玩家穿過時瞬間爆開，絕不提前劇透！
                        w.correctDoor.visible = false;
                        spawnBumpRing(WD_LANE_X[w.ans], 2.0, w.z, 0x4ade80);
                        if (a.isMe) {
                            RoyaleSFX.smash();
                            if (!w.meChecked && w.q && !w.meLogged) {
                                w.meLogged = true;
                                const lts = ["A", "B", "C", "D"];
                                recordQuizAttempt({ q: w.q.q, myAns: `${lts[w.ans]}. ${w.q.opts[w.ans]}`, correctAns: `${lts[w.ans]}. ${w.q.opts[w.ans]}`, exp: w.q.exp || "", correct: true });
                            }
                        }
                    }
                }
            });
            if (w.z > 16.5) {
                if (w.q) {
                    const lts = ["A", "B", "C", "D"];
                    showLearnFeedback(!w.meWrong, `${lts[w.ans]}. ${w.q.opts[w.ans]}`, w.q.exp || "", 2400);
                }
                arenaGroup.remove(w.mesh);
                disposeObject(w.mesh);
                matchState.wdWalls.splice(wi, 1);
                matchState.actors.forEach(a => { if (a.alive) a.wdSurvivedWaves = (a.wdSurvivedWaves || 0) + 1; });
                const aliveCount = matchState.actors.filter(a => a.alive).length;
                const maxWaves = matchState.roundIdx === 2 ? 9 : 6;
                if (aliveCount <= matchState.targetQualify || matchState.wdWave >= maxWaves) {
                    onRoundEndCondition();
                    return;
                }
                spawnWallDashWave();
            }
        }
        const aliveCount = matchState.actors.filter(a => a.alive).length;
        if (aliveCount <= matchState.targetQualify) {
            onRoundEndCondition();
            return;
        }
    } else if (matchState.currentGame === "boulder_slope") {
        if (matchState.bsCrown) {
            matchState.bsCrown.rotation.y += 1.8 * dt;
            matchState.bsCrown.position.y = 20.4 + Math.sin(matchState.roundClock * 3) * 0.35;
        }
        // P0 防劇透：前 2.0 秒讀題預備期，倒數結束巨石才現身滾下！
        if (!matchState.bsReleased) {
            matchState.bsReleaseTimer -= dt;
            $("hud-timer-bar").style.width = Math.max(0, (matchState.bsReleaseTimer / 2.0) * 100) + "%";
            if (matchState.bsReleaseTimer <= 0) {
                matchState.bsReleased = true;
                const obj = matchState.bsWaveObj;
                if (obj) {
                    const spd = 24 + Math.min(8, matchState.bsWave * 1.1);
                    for (let i = 0; i < 4; i++) {
                        if (!obj.dangerLanes[i]) continue;
                        const bm = new THREE.Mesh(matchState.bsBoulderGeo, matchState.bsBoulderMat);
                        bm.position.set(BS_LANE_X[i], bsGroundY(BS_FINISH_Z - 4) + 1.95, BS_FINISH_Z - 4);
                        arenaGroup.add(bm);
                        matchState.bsBoulders.push({ lane: i, x: BS_LANE_X[i], z: BS_FINISH_Z - 4, speed: spd, mesh: bm });
                    }
                }
                RoyaleSFX.tick();
            }
        } else {
            $("hud-timer-bar").style.width = Math.max(0, (1 - matchState.roundClock / 95) * 100) + "%";
        }
        matchState.bsTimer -= dt;
        if (matchState.bsTimer <= 0) {
            const obj = matchState.bsWaveObj;
            if (obj && me && me.alive && !matchState.bsMeHitThisWave) {
                const safeTxt = obj.lanes.map((t, i) => !obj.dangerLanes[i] ? `${i + 1}道(${t})` : null).filter(Boolean).join("、");
                recordQuizAttempt({ q: obj.ruleText, myAns: "成功閃避", correctAns: `安全道：${safeTxt}`, exp: `符合「${obj.ruleText}」的安全道為 ${safeTxt}。`, correct: true });
            }
            nextBoulderWave();
        }
        for (let bi = matchState.bsBoulders.length - 1; bi >= 0; bi--) {
            const b = matchState.bsBoulders[bi];
            b.z += b.speed * dt;
            b.mesh.position.set(b.x, bsGroundY(b.z) + 1.95, b.z);
            b.mesh.rotation.x += b.speed * 0.45 * dt;
            if (b.z > 14) {
                arenaGroup.remove(b.mesh);
                matchState.bsBoulders.splice(bi, 1);
            }
        }
    } else if (matchState.currentGame === "king_hill") {
        matchState.khTimer -= dt;
        matchState.khWaveTimer -= dt;
        $("hud-timer-bar").style.width = Math.max(0, (matchState.khTimer / 55) * 100) + "%";
        if (matchState.khSummitMesh) matchState.khSummitMesh.rotation.z += 1.4 * dt;
        if (matchState.khWaveTimer <= 0) {
            const pq = matchState.khQuestion;
            if (pq && me && me.alive) {
                const lts = ["A", "B", "C", "D"];
                showLearnFeedback(Boolean(me.khCharged), `${lts[pq.ans]}. ${pq.opts[pq.ans]}`, pq.exp || "", 2200);
            }
            nextKingHillWave();
            RoyaleSFX.tick();
            showBanner("🏆 換新題！快進正確光圈充能再衝山頂！", 1100);
        }
        if (matchState.khMeWrongCd > 0) matchState.khMeWrongCd -= dt;
        const khQ = matchState.khQuestion;
        const ansIdx = khQ ? khQ.ans : 0;
        const khLetters = ["A", "B", "C", "D"];
        matchState.actors.forEach(a => {
            if (!a.alive || a.isRemoteHuman) return;
            const z = matchState.khZones[ansIdx];
            if (z && Math.hypot(a.x - z.x, a.z - z.z) <= z.r) {
                a.khCharged = true;
                a.khScore = (a.khScore || 0) + 18 * dt;
                if (a.isMe && khQ && !matchState.khMeLogged) {
                    matchState.khMeLogged = true;
                    recordQuizAttempt({ q: khQ.q, myAns: `${khLetters[ansIdx]}. ${khQ.opts[ansIdx]}`, correctAns: `${khLetters[ansIdx]}. ${khQ.opts[ansIdx]}`, exp: khQ.exp || "", correct: true });
                    showLearnFeedback(true, `${khLetters[ansIdx]}. ${khQ.opts[ansIdx]}`, khQ.exp || "", 1500);
                }
            } else if (a.isMe && khQ) {
                for (const wz of matchState.khZones) {
                    if (wz.idx === ansIdx) continue;
                    if (Math.hypot(a.x - wz.x, a.z - wz.z) <= wz.r) {
                        a.vx *= 0.85; a.vz *= 0.85;
                        if ((matchState.khMeWrongCd || 0) <= 0) {
                            matchState.khMeWrongCd = 1.6;
                            RoyaleSFX.zap();
                            showBanner(`❌ ${wz.label} 圈唔啱答案，快再計多次！`, 950);
                        }
                        if (!matchState.khMeLogged) {
                            matchState.khMeLogged = true;
                            recordQuizAttempt({ q: khQ.q, myAns: `${khLetters[wz.idx]}. ${khQ.opts[wz.idx]}`, correctAns: `${khLetters[ansIdx]}. ${khQ.opts[ansIdx]}`, exp: khQ.exp || "", correct: false });
                        }
                        break;
                    }
                }
            }
            if (Math.hypot(a.x, a.z) <= KH_SUMMIT_R) {
                a.khScore = (a.khScore || 0) + (a.khCharged ? 32 : 12) * dt;
            }
        });
        updateAliveHud();
        updateKingHillHud(false);
        if (matchState.khTimer <= 0) { onRoundEndCondition(); return; }
    } else if (matchState.currentGame === "math_soccer") {
        matchState.msTimer = Math.max(0, matchState.msTimer - dt);
        matchState.msRuleTimer -= dt;
        $("hud-timer-bar").style.width = ((matchState.msTimer / 55) * 100) + "%";
        if (matchState.msRuleTimer <= 0) {
            nextSoccerRule();
            RoyaleSFX.tick();
            showBanner(`⚽ 新規則：${matchState.msRule.title}`, 1200);
        }
        const drag = Math.pow(0.45, dt);
        for (let bi = matchState.msBalls.length - 1; bi >= 0; bi--) {
            const b = matchState.msBalls[bi];
            b.vx *= drag; b.vz *= drag;
            b.x += b.vx * dt; b.z += b.vz * dt;
            if (b.z > MS_HALF_Z - MS_BALL_R) { b.z = MS_HALF_Z - MS_BALL_R; b.vz = -Math.abs(b.vz) * 0.85; }
            if (b.z < -MS_HALF_Z + MS_BALL_R) { b.z = -MS_HALF_Z + MS_BALL_R; b.vz = Math.abs(b.vz) * 0.85; }
            // 非球門處反彈
            if (Math.abs(b.z) > MS_GOAL_HALF_Z) {
                if (b.x > MS_HALF_X - MS_BALL_R) { b.x = MS_HALF_X - MS_BALL_R; b.vx = -Math.abs(b.vx) * 0.85; }
                if (b.x < -MS_HALF_X + MS_BALL_R) { b.x = -MS_HALF_X + MS_BALL_R; b.vx = Math.abs(b.vx) * 0.85; }
            }
            // 玩家踢球碰撞
            for (const a of matchState.actors) {
                if (!a.alive) continue;
                const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
                if (d < 2.35 && d > 0.001) {
                    const nx = dx / d, nz = dz / d;
                    b.vx = b.vx * 0.5 + nx * 9.5 + (a.vx || 0) * 0.55;
                    b.vz = b.vz * 0.5 + nz * 9.5 + (a.vz || 0) * 0.55;
                    b.x = a.x + nx * 2.38; b.z = a.z + nz * 2.38;
                    if (!a.isRemoteHuman) a.msKicks = (a.msKicks || 0) + 1;
                }
            }
            b.mesh.position.set(b.x, MS_BALL_R, b.z);
            b.mesh.rotation.z -= b.vx * 0.5 * dt;
            b.mesh.rotation.x += b.vz * 0.5 * dt;
            if (b.label) b.label.position.set(b.x, MS_BALL_R * 2 + 1.15, b.z);

            // 進球判定
            if (Math.abs(b.z) <= MS_GOAL_HALF_Z && (b.x < -MS_HALF_X + 0.6 || b.x > MS_HALF_X - 0.6)) {
                const isGood = Boolean(matchState.msRule && matchState.msRule.match(b.num));
                const intoRedGoal = b.x < 0;
                if (intoRedGoal) {
                    if (isGood) matchState.msBlueScore++; else matchState.msRedScore++;
                } else {
                    if (isGood) matchState.msRedScore++; else matchState.msBlueScore++;
                }
                RoyaleSFX[isGood ? "qualify" : "zap"]();
                showBanner(isGood ? `⚽ 好球進門（${b.num}）！+1 分！` : `😅 烏龍陷阱球（${b.num}）！對手 +1 分！`, 1400);
                arenaGroup.remove(b.mesh);
                disposeObject(b.mesh);
                if (b.label) { arenaGroup.remove(b.label); disposeObject(b.label); }
                matchState.msBalls.splice(bi, 1);
                spawnSoccerBall(isGood, (bi % 2 === 0) ? -4.5 : 4.5);
                updateSoccerHud(true);
            }
        }
        updateAliveHud();
        updateSoccerHud(false);
        if (matchState.msTimer <= 0 || Math.abs(matchState.msRedScore - matchState.msBlueScore) >= 5) {
            matchState.msWinner = matchState.msRedScore > matchState.msBlueScore ? "red"
                : (matchState.msBlueScore > matchState.msRedScore ? "blue" : ((matchState.roundSeed % 2 === 0) ? "red" : "blue"));
            onRoundEndCondition();
            return;
        }
    } else if (matchState.currentGame === "card_24") {
        $("hud-timer-bar").style.width = Math.max(0, (1 - matchState.roundClock / 95) * 100) + "%";
        matchState.c24Cards.forEach(c => {
            if (!c.active) {
                c.respawnTimer -= dt;
                if (c.respawnTimer <= 0) { c.active = true; c.mesh.visible = true; }
            } else {
                // 永遠面向鏡頭，防止變側邊薄片睇唔到數字！
                if (camera && camera.position) c.mesh.lookAt(camera.position.x, c.mesh.position.y, camera.position.z);
                c.mesh.position.y = 1.35 + Math.sin(matchState.roundClock * 3 + c.num) * 0.2;
            }
        });
        updateCard24Hud(false);
    }

    // ---- 每位角色的物理與 AI ----
    matchState.actors.forEach(a => {
        if (!a.alive) return;
        if (a.boostTimer > 0) a.boostTimer -= dt;
        if (a.stunTimer > 0) a.stunTimer -= dt;
        if (a.bumpCd > 0) a.bumpCd -= dt;
        if (a.bumpDashTimer > 0) a.bumpDashTimer -= dt;
        if (a.bumpHitShield > 0) a.bumpHitShield -= dt;
        if (a.lgInvuln > 0) a.lgInvuln -= dt;
        if (a.hsInvuln > 0) a.hsInvuln -= dt;
        if (a.hsDebuffTimer > 0) {
            a.hsDebuffTimer -= dt;
            if (a.hsDebuffTimer <= 0) a.hsDebuff = null;
        }
        if (a.hsSlowBeamTimer > 0) a.hsSlowBeamTimer -= dt;
        if (a.hsPadCd > 0) a.hsPadCd -= dt;
        if (a.hsPortalCd > 0) a.hsPortalCd -= dt;
        if (a.hsFrozenTimer > 0) {
            a.hsFrozenTimer -= dt;
            if (a.hsFrozenTimer <= 0 && a.iceMesh) a.iceMesh.visible = false;
        }

        // 其他真人：速度預測插值＋嚴格回合過濾＋即時衝線播報！
        if (a.isRemoteHuman) {
            const rp = remotePlayersMeta[a.uid];
            if (!rp) return;
            if (typeof rp.ri === "number" && rp.ri !== matchState.roundIdx) return;
            const prevX = a.x, prevZ = a.z;
            if (typeof rp.x === "number") {
                const ageSec = rp._rxAt ? Math.min(0.14, Math.max(0, (Date.now() - rp._rxAt) / 1000)) : 0;
                const leadX = Math.max(-2.2, Math.min(2.2, (Number(rp.vx) || 0) * ageSec));
                const leadZ = Math.max(-2.2, Math.min(2.2, (Number(rp.vz) || 0) * ageSec));
                const tx = rp.x + leadX;
                const tz = rp.z + leadZ;
                const blend = Math.min(1, dt * 14);
                const nx = a.x + (tx - a.x) * blend;
                const nz = a.z + (tz - a.z) * blend;
                if (Math.hypot(nx - a.x, nz - a.z) > 0.01) a.mesh.rotation.y = Math.atan2(-(nx - a.x), -(nz - a.z));
                a.x = nx; a.z = nz;
                a.y += ((Number(rp.y) || 0) - a.y) * blend;
            }
            const rSpd = dt > 0.001 ? Math.hypot(a.x - prevX, a.z - prevZ) / dt : 0;
            a.onGround = a.y <= 0.25;
            animateActorRig(a, dt, rSpd);
            const prevQual = a.qualified;
            a.qualified = !!rp.qualified;
            a.qt = rp.qt || 0;
            if (!prevQual && a.qualified) {
                updateAliveHud();
                RoyaleSFX.qualify();
                showBanner(matchState.roundIdx >= 2 ? `👑 ${escapeHtml(a.name)} 衝線奪冠！！` : `🏁 ${escapeHtml(a.name)} 衝線晉級！`, 1500);
            }
            if (typeof rp.sc === "number") a.remoteScore = rp.sc;
            a.hsTrapped = Boolean(rp.tr);
            if (matchState.currentGame === "jump_seven" && (rp.jw === matchState.jsWave || rp.y > 0.45)) {
                a.jsJumpedThisWave = true;
            }
            if (matchState.currentGame === "bomb_pass") {
                a.bpHasBomb = Boolean(rp.tr);
                if (a.bpHasBomb) ensureBombMesh(a);
                if (a.bombMesh) a.bombMesh.visible = Boolean(a.alive && a.bpHasBomb);
            }
            if (matchState.currentGame === "math_soccer" && typeof rp.tp === "number") {
                a.msKicks = rp.tp;
            }
            if (rp.alive === false) { a.alive = false; a.elimClock = matchState.roundClock; a.mesh.visible = false; updateAliveHud(); return; }
            if (matchState.currentGame === "hex_collapse") {
                for (const t of matchState.hxTiles) {
                    if (t.broken || t.breaking) continue;
                    if (Math.hypot(a.x - t.x, a.z - t.z) <= 1.62 && Math.abs(a.y - t.y) < 0.7) {
                        if (!(matchState.hxRule && matchState.hxRule.match(t.num))) {
                            t.breaking = true; t.breakTimer = 1.2; t.mat.color.setHex(0xef4444);
                        }
                        break;
                    }
                }
            }
            a.mesh.position.set(a.x, a.y, a.z);
            return;
        }

        let mvX = 0, mvZ = 0, wantsJump = false;
        let speedBase = (a.boostTimer > 0 ? 14.5 : 9.4) * (a.isBot ? (0.78 + a.aiSkill * 0.25) : 1.0);
        if (matchState.currentGame === "hide_seek" && ((a.hsDebuff === "slow" && a.hsDebuffTimer > 0) || a.hsSlowBeamTimer > 0)) speedBase *= 0.52;

        if ((matchState.currentGame === "red_light" || matchState.currentGame === "obstacle_race" || matchState.currentGame === "boulder_slope" || matchState.currentGame === "card_24") && a.qualified) {
            mvX = 0; mvZ = 0; a.vx = 0; a.vz = 0;
            if (a.isMe) {
                if (jumpQueued) { wantsJump = true; jumpQueued = false; } // 可原地跳躍慶祝，但不能移動
                bumpQueued = false;
            }
        } else if (matchState.currentGame === "hide_seek" && (a.hsTrapped || a.hsFrozenTimer > 0)) {
            if (a.hsTrapped && a.isBot) {
                // 被關在能量籠中：等待答題（Bot 1.6 秒後按能力結算）
                a.hsTrapTimer -= dt;
                if (a.hsTrapTimer <= 0) {
                    a.hsTrapped = false;
                    if (a.rng() < a.aiSkill) {
                        a.hsInvuln = 3.0; a.boostTimer = 1.6;
                    } else {
                        a.hsLives = Math.max(0, (a.hsLives || 1) - 1);
                        a.hsCatches = (a.hsCatches || 0) + 1;
                        a.hsInvuln = 2.4;
                        if (a.hsLives <= 0) {
                            a.alive = false; a.elimClock = matchState.roundClock; a.mesh.visible = false; updateAliveHud();
                            return;
                        } else {
                            a.hsDebuff = HS_DEBUFFS[Math.floor(a.rng() * HS_DEBUFFS.length)].id;
                            a.hsDebuffTimer = HS_DEBUFF_SEC;
                        }
                    }
                }
            }
            mvX = 0; mvZ = 0;
        } else if (a.isMe) {
            const inv = (matchState.currentGame === "hide_seek" && a.hsDebuff === "invert" && a.hsDebuffTimer > 0) ? -1 : 1;
            mvX = inX * inv; mvZ = inZ * inv;
            if (jumpQueued) { wantsJump = true; jumpQueued = false; }
        } else if (a.isBot) {
            if (matchState.currentGame === "tile_fall") {
                const canGo = matchState.tileState === "choose" && (10.5 - matchState.tileTimer) >= a.aiDelay;
                const dx = canGo ? a.aiTargetX - a.x : 0, dz = canGo ? a.aiTargetZ - a.z : 0;
                const d = Math.hypot(dx, dz);
                if (d > 0.6) { mvX = dx / d; mvZ = dz / d; }
            } else if (matchState.currentGame === "red_light") {
                if (matchState.rlPhase === "green" && !a.qualified) {
                    mvZ = -1;
                } else if (matchState.rlPhase === "red" && matchState.rlQuestion && !matchState.rlQuestion.isTrue &&
                           !a.aiRedFail && !a.jumpedDuringRed && matchState.rlTimer < 2.6 && a.onGround) {
                    wantsJump = true;
                }
            } else if (matchState.currentGame === "hide_seek") {
                // Bot 遠離最近的巡邏鬼，並避免貼死邊角
                let ng = null, minD = Infinity;
                for (const g of matchState.hsGhosts) {
                    const d = Math.hypot(a.x - g.x, a.z - g.z);
                    if (d < minD) { minD = d; ng = g; }
                }
                if (ng) {
                    let fx = (a.x - ng.x) / (minD || 1), fz = (a.z - ng.z) / (minD || 1);
                    if (Math.abs(a.x) > HS_HALF - 4) fx -= Math.sign(a.x) * 1.1;
                    if (Math.abs(a.z) > HS_HALF - 4) fz -= Math.sign(a.z) * 1.1;
                    const fl = Math.hypot(fx, fz) || 1;
                    mvX = fx / fl; mvZ = fz / fl;
                }
            } else if (matchState.currentGame === "jump_seven") {
                const isJudgedBot = !matchState.jsTurnMode || a.uid === matchState.jsTargetUid;
                if (isJudgedBot && a.jsBotWillJump && !a.jsJumpedThisWave && matchState.jsTimer < 0.75 && a.onGround) {
                    wantsJump = true;
                }
            } else if (matchState.currentGame === "laser_grid" && a.lgTarget) {
                const dx = a.lgTarget.x - a.x, dz = a.lgTarget.z - a.z;
                const d = Math.hypot(dx, dz);
                if (d > 0.45) { mvX = dx / d; mvZ = dz / d; }
            } else if (matchState.currentGame === "tug_of_war") {
                // Bot 定期答題貢獻拉力並自動跑向力量齒輪
                a.tugBotTimer -= dt;
                if (a.tugBotTimer <= 0 && !matchState.tugWinner) {
                    a.tugBotTimer = 2.5 + (a.rng ? a.rng() * 1.6 : Math.random() * 1.6);
                    const ok = a.rng ? (a.rng() < a.aiSkill) : (Math.random() < 0.6);
                    if (ok) a.tugPull = (a.tugPull || 0) + 5 * (a.tugGearBuff > 0 ? 2 : 1);
                }
                const gear = matchState.tugGears.find(g => g.team === a.tugTeam);
                if (gear) {
                    const dx = gear.x - a.x, dz = gear.z - a.z;
                    const d = Math.hypot(dx, dz);
                    if (d > 0.6) { mvX = dx / d; mvZ = dz / d; }
                }
            } else if (matchState.currentGame === "bullet_duel") {
                // 定點決鬥
            } else if (matchState.currentGame === "mingle_spin") {
                if (matchState.mgPhase === "rush" && matchState.mgQuestion) {
                    const targetN = matchState.mgQuestion.targetN;
                    const myRi = getMingleRoomIndex(a);
                    const myRoom = myRi >= 0 ? matchState.mgRooms[myRi] : null;
                    // 已在剛好滿人房間就原地守門；否則尋找未滿房間
                    if (!(myRoom && myRoom.count === targetN && a.mgKnowsAns)) {
                        let pickR = matchState.mgRooms[a.mgTargetRoom] || matchState.mgRooms[0];
                        if (a.mgKnowsAns && pickR.count >= targetN && !(myRoom && myRoom.idx === pickR.idx && myRoom.count === targetN)) {
                            const under = matchState.mgRooms.filter(r => r.count < targetN)
                                .sort((r1, r2) => r2.count - r1.count);
                            if (under.length) { pickR = under[0]; a.mgTargetRoom = pickR.idx; }
                        }
                        if (pickR) {
                            const dx = pickR.x - a.x, dz = pickR.z - a.z;
                            const d = Math.hypot(dx, dz);
                            if (d > 1.2) { mvX = dx / d; mvZ = dz / d; }
                        }
                    }
                }
            } else if (matchState.currentGame === "hex_collapse") {
                // 優先跑向同層滿足規則的無敵格，其次跑向完整未碎格
                const myLayer = a.y > -3 ? 0 : (a.y > -9.5 ? 1 : 2);
                const candidates = matchState.hxTiles.filter(t => !t.broken && !t.breaking && t.layer === myLayer);
                if (candidates.length) {
                    let best = null, bestSc = Infinity;
                    for (const t of candidates) {
                        const d = Math.hypot(t.x - a.x, t.z - a.z);
                        const isSafe = matchState.hxRule && matchState.hxRule.match(t.num);
                        const sc = d * (isSafe ? 0.45 : 1.0);
                        if (sc < bestSc) { bestSc = sc; best = t; }
                    }
                    if (best) {
                        const dx = best.x - a.x, dz = best.z - a.z;
                        const d = Math.hypot(dx, dz);
                        if (d > 0.5) { mvX = dx / d; mvZ = dz / d; }
                        if (d > 2.6 && a.y > best.y - 0.5 && a.vy <= 0 && Math.abs(a.y - best.y) < 0.5) wantsJump = true;
                    }
                }
            } else if (matchState.currentGame === "bomb_pass") {
                if (a.bpHasBomb) {
                    // 帶炸彈的 Bot：隨機答是非題甩鍋或追最近的安全人
                    a.bpBotThrowCd = (a.bpBotThrowCd || 2.8) - dt;
                    if (a.bpBotThrowCd <= 0 && matchState.bpTimer > 0.6) {
                        a.bpBotThrowCd = 2.6 + (a.rng ? a.rng() * 2.0 : 2.0);
                        if ((a.rng ? a.rng() : Math.random()) < a.aiSkill * 0.72) {
                            const cands = matchState.actors.filter(t => t !== a && t.alive && !t.bpHasBomb && (t.bpImmunity || 0) <= 0);
                            if (cands.length) {
                                cands.sort((u, v) => Math.hypot(u.x - a.x, u.z - a.z) - Math.hypot(v.x - a.x, v.z - a.z));
                                transferBomb(a, cands[0], false);
                            }
                        }
                    }
                    const prey = matchState.actors.filter(t => t !== a && t.alive && !t.bpHasBomb && (t.bpImmunity || 0) <= 0)
                        .sort((u, v) => Math.hypot(u.x - a.x, u.z - a.z) - Math.hypot(v.x - a.x, v.z - a.z))[0];
                    if (prey) {
                        const dx = prey.x - a.x, dz = prey.z - a.z, d = Math.hypot(dx, dz) || 1;
                        mvX = dx / d; mvZ = dz / d;
                    }
                } else {
                    // 沒炸彈的 Bot：遠離最近炸彈客
                    const bombGuy = matchState.actors.filter(t => t.alive && t.bpHasBomb)
                        .sort((u, v) => Math.hypot(u.x - a.x, u.z - a.z) - Math.hypot(v.x - a.x, v.z - a.z))[0];
                    if (bombGuy) {
                        let fx = a.x - bombGuy.x, fz = a.z - bombGuy.z;
                        const d = Math.hypot(fx, fz) || 1;
                        fx /= d; fz /= d;
                        if (Math.hypot(a.x, a.z) > BP_RADIUS - 3.5) { fx -= a.x * 0.08; fz -= a.z * 0.08; }
                        const fl = Math.hypot(fx, fz) || 1;
                        mvX = fx / fl; mvZ = fz / fl;
                    }
                }
            } else if (matchState.currentGame === "wall_dash") {
                const tx = typeof a.wdTargetX === "number" ? a.wdTargetX : 0;
                const tz = typeof a.wdTargetZ === "number" ? a.wdTargetZ : 2.5;
                const dx = tx - a.x, dz = tz - a.z, d = Math.hypot(dx, dz);
                if (d > 0.6) { mvX = dx / d; mvZ = dz / d; }
                const w = matchState.wdWalls[0];
                if (w && w.hasHurdle && w.z < a.z && a.z - w.z < 3.4 && a.onGround) wantsJump = true;
            } else if (matchState.currentGame === "boulder_slope" && !a.qualified) {
                mvZ = -1;
                const obj = matchState.bsWaveObj;
                if (obj) {
                    const safeLanes = [0, 1, 2, 3].filter(i => !obj.dangerLanes[i]);
                    if (safeLanes.length) {
                        const myLane = safeLanes[(hashStr(a.uid) + matchState.bsWave) % safeLanes.length];
                        const tx = BS_LANE_X[myLane];
                        if (Math.abs(tx - a.x) > 0.7) mvX = tx > a.x ? 0.85 : -0.85;
                    }
                }
                if (matchState.bsBoulders.some(b => Math.abs(b.x - a.x) < 2.3 && a.z - b.z > 0 && a.z - b.z < 5.5) && a.onGround) wantsJump = true;
            } else if (matchState.currentGame === "king_hill") {
                let tx = 0, tz = 0;
                if (!a.khCharged && matchState.khZones.length) {
                    const zi = typeof a.khPickZone === "number" ? a.khPickZone : 0;
                    tx = matchState.khZones[zi].x; tz = matchState.khZones[zi].z;
                }
                const dx = tx - a.x, dz = tz - a.z, d = Math.hypot(dx, dz);
                if (d > 1.2) { mvX = dx / d; mvZ = dz / d; }
            } else if (matchState.currentGame === "math_soccer") {
                const goodBall = matchState.msBalls.find(b => matchState.msRule && matchState.msRule.match(b.num)) || matchState.msBalls[0];
                if (goodBall) {
                    const attackDir = a.msTeam === "red" ? 1 : -1;
                    const tx = goodBall.x - attackDir * 1.4;
                    const tz = goodBall.z;
                    const dx = tx - a.x, dz = tz - a.z, d = Math.hypot(dx, dz) || 1;
                    mvX = dx / d; mvZ = dz / d;
                }
            } else if (matchState.currentGame === "card_24" && !a.qualified) {
                const hand = Array.isArray(a.c24Cards) ? a.c24Cards : [];
                const tgt = matchState.c24Target;
                if (hand.length === 2 && tgt && tgt.match(hand[0], hand[1])) {
                    const d = Math.hypot(a.x, a.z) || 1;
                    mvX = -a.x / d; mvZ = -a.z / d;
                } else {
                    const activeCards = matchState.c24Cards.filter(c => c.active);
                    let bestCard = null, bestD = Infinity;
                    for (const c of activeCards) {
                        const useful = hand.length === 0 || (tgt && tgt.match(hand[0], c.num));
                        const d = Math.hypot(c.x - a.x, c.z - a.z) * (useful ? 0.3 : 1.5);
                        if (d < bestD) { bestD = d; bestCard = c; }
                    }
                    if (bestCard) {
                        const dx = bestCard.x - a.x, dz = bestCard.z - a.z, d = Math.hypot(dx, dz) || 1;
                        mvX = dx / d; mvZ = dz / d;
                    }
                }
            } else if (matchState.currentGame === "obstacle_race" && !a.qualified) {
                mvZ = -1;
                const ng = matchState.raceGates.find(g => g.z < a.z + 1);
                if (ng) {
                    const ok = a.gateOk[ng.idx] !== false;
                    const side = ok ? ng.qObj.correctSide : (ng.qObj.correctSide === "left" ? "right" : "left");
                    const tx = side === "left" ? -4.6 : 4.6;
                    if (Math.abs(tx - a.x) > 0.8) mvX = tx > a.x ? 0.65 : -0.65;
                }
                matchState.raceHammers.forEach((h, hi) => {
                    const gap = a.z - h.z;
                    if (!a.hammerMiss[hi] && gap > 0 && gap < 2.4 && a.onGround) wantsJump = true;
                });
            }
        }

        if (Math.hypot(mvX, mvZ) > 0.1) {
            const ml = Math.hypot(mvX, mvZ);
            a.lastDirX = mvX / ml; a.lastDirZ = mvZ / ml;
        }
        if (a.stunTimer <= 0 && (a.bumpDashTimer || 0) <= 0 && (a.hsFrozenTimer || 0) <= 0) {
            a.vx = mvX * speedBase;
            a.vz = mvZ * speedBase;
        } else if ((a.bumpDashTimer || 0) <= 0) {
            const drag = Math.pow(a.hsFrozenTimer > 0 ? 0.04 : 0.18, dt);
            a.vx *= drag; a.vz *= drag;
        }

        if (a.isMe && bumpQueued) {
            bumpQueued = false;
            performBump(a);
        } else if (a.isBot && isBumpEnabledGame(matchState.currentGame) && matchState.currentGame !== "red_light") {
            a.botBumpCd = (a.botBumpCd || 4) - dt;
            if (a.botBumpCd <= 0 && !a.qualified) {
                const isHsFreeze = matchState.currentGame === "hide_seek" && matchState.hsFreezeMode;
                a.botBumpCd = isHsFreeze ? (3.2 + Math.random() * 3.5) : (4.5 + Math.random() * 5.5);
                const near = matchState.actors.find(t => t !== a && t.alive && !t.qualified && Math.hypot(t.x - a.x, t.z - a.z) < 2.3);
                if (near && Math.random() < (isHsFreeze ? 0.65 : 0.35)) performBump(a);
            }
        }

        if (wantsJump && a.onGround && (a.hsFrozenTimer || 0) <= 0) {
            a.vy = 9.4;
            a.onGround = false;
            if (a.isMe) RoyaleSFX.jump();
            if (matchState.currentGame === "red_light" && matchState.rlPhase === "red") a.jumpedDuringRed = true;
            if (matchState.currentGame === "jump_seven") {
                a.jsJumpedThisWave = true;
                if (a.isMe) {
                    forceSync = true;
                    const st = $("js-status");
                    if (st) st.textContent = "⬆️ 已起跳！（等待大繩掃過判定）";
                }
            }
        }

        // 紅燈全程偵測：不論題目「對」或「錯」，紅燈期間皆不可向前／左右偷跑（被他人推撞會有 0.75s 免罰保護）
        if (a.isMe && matchState.currentGame === "red_light" && matchState.rlPhase === "red" && matchState.rlQuestion &&
            !a.qualified && !a.redPenalized && (a.bumpHitShield || 0) <= 0 && (RED_LIGHT_RED_SEC - matchState.rlTimer) > 0.45) {
            const hSpd = Math.hypot(a.vx, a.vz);
            if (matchState.rlQuestion.isTrue && (hSpd > 1.2 || a.y > 0.5)) {
                a.redPenalized = true;
                penalizeRedLight(a, "⚡ 答案是【對】要原地急停！");
            } else if (!matchState.rlQuestion.isTrue && hSpd > 1.5) {
                a.redPenalized = true;
                penalizeRedLight(a, "⚡ 紅燈不能偷跑！要原地起跳！");
            }
        }
        a.onGround = false;
        a.vy -= 22 * dt;
        a.x += a.vx * dt;
        a.y += a.vy * dt;
        a.z += a.vz * dt;

        if (matchState.currentGame === "tile_fall") {
            let onTile = false;
            for (const t of matchState.tiles) {
                if (!t.dropped && Math.abs(a.x - t.x) <= t.half && Math.abs(a.z - t.z) <= t.half) { onTile = true; break; }
            }
            if (!onTile && matchState.tileState === "choose" && ((Math.abs(a.x) <= 1.45 && Math.abs(a.z) <= 12.95) || (Math.abs(a.z) <= 1.45 && Math.abs(a.x) <= 12.95))) onTile = true;   // 中央窄橋：答題期間可站，揭曉時和錯板一起塌陷（不是安全區）
            if (onTile && a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
            if (a.y < -12) {
                recordElimination(a, a.lastFailReason || "真相玻璃橋掉落淘汰");
                a.alive = false; a.mesh.visible = false;
                if (a.isMe) {
                    forceSync = true;
                    RoyaleSFX.elim();
                    showBanner("💥 掉落淘汰！切換觀戰模式", 1800);
                    switchSpectateTarget();
                    setSpectateBarVisible(true);
                }
                updateAliveHud();
            }
        } else if (matchState.currentGame === "hide_seek") {
            resolveHsWalls(a, 0.85);
            if (a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
            if ((a.hsPadCd || 0) <= 0) {
                for (const pad of (matchState.hsBoostPads || [])) {
                    if (Math.hypot(a.x - pad.x, a.z - pad.z) <= pad.r) {
                        a.hsPadCd = 3.0;
                        a.boostTimer = Math.max(a.boostTimer || 0, 1.8);
                        if (a.isMe) { RoyaleSFX.smash(); showBanner("⚡ 踩到加速踏板！疾跑 1.8 秒！", 900); }
                        break;
                    }
                }
            }
            if ((a.hsPortalCd || 0) <= 0 && !a.hsTrapped && (a.hsFrozenTimer || 0) <= 0) {
                for (const pt of (matchState.hsPortals || [])) {
                    if (Math.hypot(a.x - pt.x, a.z - pt.z) <= pt.r) {
                        spawnBumpRing(a.x, a.y + 0.5, a.z, pt.col);
                        a.x = pt.toX; a.z = pt.toZ;
                        a.hsPortalCd = 4.0;
                        spawnBumpRing(a.x, a.y + 0.5, a.z, pt.col);
                        if (a.isMe) { RoyaleSFX.jump(); showBanner("🌀 瞬移傳送！", 700); forceSync = true; }
                        break;
                    }
                }
            }
        } else if (matchState.currentGame === "jump_seven") {
            a.x = Math.max(-13.5, Math.min(13.5, a.x));
            a.z = Math.max(-2.4, Math.min(2.4, a.z));
            if (a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
        } else if (matchState.currentGame === "laser_grid") {
            a.x = Math.max(-LG_HALF + 0.8, Math.min(LG_HALF - 0.8, a.x));
            a.z = Math.max(-LG_HALF + 0.8, Math.min(LG_HALF - 0.8, a.z));
            if (a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
            a.mesh.visible = (a.lgInvuln || 0) > 0 ? (Math.floor(matchState.roundClock * 16) % 2 === 0) : true;
        } else if (matchState.currentGame === "tug_of_war") {
            if (a.tugTeam === "red") a.x = Math.max(-16.6, Math.min(-3.4, a.x));
            else a.x = Math.max(3.4, Math.min(16.6, a.x));
            a.z = Math.max(-4.6, Math.min(4.6, a.z));
            if (a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
        } else if (matchState.currentGame === "bullet_duel") {
            // 牛仔圓環定點決鬥（原地跳躍慶祝仍可，不走離圓環）
            a.x -= a.vx * dt;
            a.z -= a.vz * dt;
            if (a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
        } else if (matchState.currentGame === "mingle_spin") {
            const rad = Math.hypot(a.x, a.z);
            if (rad > 18.6) { a.x = (a.x / rad) * 18.6; a.z = (a.z / rad) * 18.6; }
            if (a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
        } else if (matchState.currentGame === "hex_collapse") {
            let landed = null;
            for (const t of matchState.hxTiles) {
                if (t.broken) continue;
                if (Math.hypot(a.x - t.x, a.z - t.z) <= 1.62 && a.y >= t.y - 0.7 && a.y <= t.y + 0.55 && a.vy <= 0) {
                    landed = t; break;
                }
            }
            if (landed) {
                a.y = landed.y; a.vy = 0; a.onGround = true;
                const isSafeHex = Boolean(matchState.hxRule && matchState.hxRule.match(landed.num));
                if (!landed.revealed) {
                    landed.revealed = true;
                    if (isSafeHex) {
                        landed.mat.color.setHex(0x4ade80);
                        if (matchState.hxGetTex) { landed.mat.map = matchState.hxGetTex(landed.num, "safe"); landed.mat.needsUpdate = true; }
                    } else {
                        landed.mat.color.setHex(0xef4444);
                        if (matchState.hxGetTex) { landed.mat.map = matchState.hxGetTex(landed.num, "danger"); landed.mat.needsUpdate = true; }
                    }
                }
                if (isSafeHex) {
                    a.boostTimer = Math.max(a.boostTimer || 0, 0.35);
                } else if (!landed.breaking) {
                    landed.breaking = true;
                    landed.breakTimer = 1.2;
                    landed.mat.color.setHex(0xef4444);
                    if (matchState.hxGetTex) { landed.mat.map = matchState.hxGetTex(landed.num, "danger"); landed.mat.needsUpdate = true; }
                }
            }
            if (a.y < -20) {
                recordElimination(a, "蜂巢大崩塌墜落深淵");
                a.alive = false; a.mesh.visible = false;
                if (a.isMe) {
                    forceSync = true; RoyaleSFX.elim();
                    showBanner("💥 墜落蜂巢深淵淘汰！切換觀戰", 1800);
                    switchSpectateTarget(); setSpectateBarVisible(true);
                }
                updateAliveHud();
            }
        } else if (matchState.currentGame === "bomb_pass") {
            const rad = Math.hypot(a.x, a.z);
            if (rad > BP_RADIUS - 0.85) { a.x = (a.x / rad) * (BP_RADIUS - 0.85); a.z = (a.z / rad) * (BP_RADIUS - 0.85); }
            for (const p of matchState.bpPillars) {
                const dx = a.x - p.x, dz = a.z - p.z, d = Math.hypot(dx, dz);
                if (d < p.r + 0.72 && d > 0.001) {
                    a.x = p.x + (dx / d) * (p.r + 0.72);
                    a.z = p.z + (dz / d) * (p.r + 0.72);
                }
            }
            if ((a.bpPadCd || 0) <= 0) {
                for (const pad of matchState.bpPads) {
                    if (Math.hypot(a.x - pad.x, a.z - pad.z) <= pad.r) {
                        a.bpPadCd = 3.0;
                        a.boostTimer = Math.max(a.boostTimer || 0, 1.6);
                        if (a.isMe) { RoyaleSFX.smash(); showBanner("⚡ 踩到加速踏板！疾跑 1.6 秒！", 800); }
                        break;
                    }
                }
            }
            if (a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
        } else if (matchState.currentGame === "wall_dash") {
            a.x = Math.max(-WD_HALF_X + 0.65, Math.min(WD_HALF_X - 0.65, a.x));
            if (a.z < -13.2) a.z = -13.2;
            const onPlatform = Math.abs(a.x) <= WD_HALF_X + 0.2 && a.z >= -14.2 && a.z <= 14.4;
            if (onPlatform && a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
            if (a.y < -12) {
                recordElimination(a, "被數學洞洞牆推落深淵");
                a.alive = false; a.elimClock = matchState.roundClock; a.mesh.visible = false;
                if (a.isMe) {
                    forceSync = true; RoyaleSFX.elim();
                    showBanner("💥 被巨牆推落深淵淘汰！切換觀戰", 1800);
                    switchSpectateTarget(); setSpectateBarVisible(true);
                }
                updateAliveHud();
            }
        } else if (matchState.currentGame === "boulder_slope") {
            a.x = Math.max(-8.4, Math.min(8.4, a.x));
            if (a.z > 8) a.z = 8;
            const gy = bsGroundY(a.z);
            if (a.y <= gy && a.vy <= 0) { a.y = gy; a.vy = 0; a.onGround = true; }
            if (!a.qualified) {
                BS_CHECKPOINTS.forEach((cpz, ci) => {
                    if (a.z <= cpz && (a.bsCpIdx || 0) < ci + 1) {
                        a.bsCpIdx = ci + 1;
                        a.bsCheckpointZ = cpz;
                        if (a.isMe) { RoyaleSFX.smash(); showBanner(`🚩 通過坡道檢查點 ${ci + 1}！已存檔！`, 1100); }
                    }
                });
                if (a.stunTimer <= 0) {
                    for (const b of matchState.bsBoulders) {
                        if (Math.abs(a.x - b.x) < 2.25 && Math.abs(a.z - b.z) < 2.25 && a.y < gy + 2.2) {
                            a.vz = 15; a.vy = 7.5; a.stunTimer = 0.65;
                            a.z = Math.min(typeof a.bsCheckpointZ === "number" ? a.bsCheckpointZ : 4, a.z + 5);
                            a.y = bsGroundY(a.z) + 0.5;
                            if (a.isMe) {
                                RoyaleSFX.shatter();
                                showBanner("🪨 被巨石撞飛滾回下坡！", 950);
                                const bObj = matchState.bsWaveObj;
                                if (bObj && !matchState.bsMeHitThisWave) {
                                    matchState.bsMeHitThisWave = true;
                                    const safeTxt = bObj.lanes.map((t, idx) => !bObj.dangerLanes[idx] ? `${idx + 1}道(${t})` : null).filter(Boolean).join("、");
                                    recordQuizAttempt({
                                        q: bObj.ruleText,
                                        myAns: `誤闖 ${b.lane + 1}道(${bObj.lanes[b.lane]})`,
                                        correctAns: `安全道：${safeTxt}`,
                                        exp: `符合「${bObj.ruleText}」的安全道為 ${safeTxt}。`,
                                        correct: false
                                    });
                                    showLearnFeedback(false, safeTxt, `「${bObj.ruleText}」安全道：${safeTxt}`, 2600);
                                }
                            }
                            break;
                        }
                    }
                }
                if (a.z <= BS_FINISH_Z) {
                    a.qualified = true; a.qt = matchState.roundClock;
                    a.z = Math.max(BS_FINISH_Z - 3.0, Math.min(BS_FINISH_Z - 1.0, a.z));
                    a.y = bsGroundY(a.z); a.vx = 0; a.vz = 0;
                    if (a.isMe) { forceSync = true; RoyaleSFX.qualify(); showBanner(matchState.roundIdx === 2 ? "👑 登頂奪得總冠軍皇冠！！" : "🏁 衝上山頂晉級！", 1800); }
                    updateAliveHud();
                }
            } else {
                a.z = Math.max(BS_FINISH_Z - 3.5, Math.min(BS_FINISH_Z - 0.8, a.z));
                a.y = bsGroundY(a.z); a.vx = 0; a.vz = 0;
            }
        } else if (matchState.currentGame === "king_hill") {
            const rad = Math.hypot(a.x, a.z);
            if (rad > KH_ARENA_R - 0.9) { a.x = (a.x / rad) * (KH_ARENA_R - 0.9); a.z = (a.z / rad) * (KH_ARENA_R - 0.9); }
            const gy = khGroundY(a.x, a.z);
            if (a.y <= gy && a.vy <= 0) { a.y = gy; a.vy = 0; a.onGround = true; }
        } else if (matchState.currentGame === "math_soccer") {
            a.x = Math.max(-MS_HALF_X + 0.9, Math.min(MS_HALF_X - 0.9, a.x));
            a.z = Math.max(-MS_HALF_Z + 0.9, Math.min(MS_HALF_Z - 0.9, a.z));
            if (a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
        } else if (matchState.currentGame === "card_24") {
            if (a.c24PickCd > 0) a.c24PickCd -= dt;
            if (a.c24LastCardCd > 0) a.c24LastCardCd -= dt;
            if (a.c24BadPairCd > 0) a.c24BadPairCd -= dt;
            const rad = Math.hypot(a.x, a.z);
            if (rad > C24_RADIUS - 0.7) { a.x = (a.x / rad) * (C24_RADIUS - 0.7); a.z = (a.z / rad) * (C24_RADIUS - 0.7); }
            if (a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
            if (!a.qualified && !a.isRemoteHuman) {
                if ((a.c24PickCd || 0) <= 0) {
                    for (const c of matchState.c24Cards) {
                        if (!c.active) continue;
                        if (c.id === a.c24LastCardId && (a.c24LastCardCd || 0) > 0) continue;
                        if (Math.hypot(a.x - c.x, a.z - c.z) < 1.55) {
                            c.active = false; c.mesh.visible = false; c.respawnTimer = matchState.actors.filter(x => x.alive).length > 15 ? 2.4 : 2.8;
                            if (!Array.isArray(a.c24Cards)) a.c24Cards = [];
                            a.c24Cards.push(c.num);
                            if (a.c24Cards.length > 2) a.c24Cards.shift();
                            a.c24PickCd = 0.9;
                            a.c24LastCardId = c.id;
                            a.c24LastCardCd = 1.6;
                            if (a.isMe) {
                                RoyaleSFX.tick();
                                showBanner(`🃏 撿到 [${c.num}]！`, 650);
                                updateCard24Hud(true);
                            }
                            break;
                        }
                    }
                }
                const hand = Array.isArray(a.c24Cards) ? a.c24Cards : [];
                if (hand.length === 2 && Math.hypot(a.x, a.z) <= C24_SUBMIT_R) {
                    if (matchState.c24Target && matchState.c24Target.match(hand[0], hand[1])) {
                        a.qualified = true; a.qt = matchState.roundClock;
                        a.vx = 0; a.vz = 0;
                        if (a.isMe) {
                            forceSync = true; RoyaleSFX.qualify();
                            showBanner(matchState.roundIdx === 2 ? "👑 湊牌奪得總冠軍！！" : "🏁 成功湊牌晉級！", 1800);
                            updateCard24Hud(true);
                        }
                        updateAliveHud();
                    } else if (a.isMe && (a.c24BadPairCd || 0) <= 0) {
                        a.c24BadPairCd = 1.8;
                        RoyaleSFX.zap();
                        showBanner(`❌ [${hand[0]}] 與 [${hand[1]}] 未符合目標「${matchState.c24Target ? matchState.c24Target.text : ""}」，請清空重撿或再撿新牌！`, 1400);
                    }
                }
            }
        } else {
            a.x = Math.max(-9.4, Math.min(9.4, a.x));
            if (a.z > 12) a.z = 12;
            if (a.y <= 0 && a.vy <= 0) { a.y = 0; a.vy = 0; a.onGround = true; }
            if (matchState.currentGame === "red_light" && !a.qualified) {
                // 經過檢查點自動存檔（45m / 90m）
                RED_LIGHT_CHECKPOINTS.forEach((cpz, ci) => {
                    if (a.z <= cpz && (a.rlCpIdx || 0) < ci + 1) {
                        a.rlCpIdx = ci + 1;
                        a.rlCheckpointZ = cpz;
                        if (a.isMe) { RoyaleSFX.smash(); showBanner(`🚩 通過檢查點 ${ci + 1}（${Math.abs(cpz)}m）！已存檔！`, 1200); }
                    }
                });
                if (a.z <= RED_LIGHT_FINISH_Z) {
                    a.qualified = true; a.qt = matchState.roundClock;
                    a.z = Math.max(RED_LIGHT_FINISH_Z - 3.0, Math.min(RED_LIGHT_FINISH_Z - 1.0, a.z));
                    a.vx = 0; a.vz = 0;
                    if (a.isMe) { forceSync = true; RoyaleSFX.qualify(); showBanner(matchState.roundIdx === 2 ? "👑 奪得總冠軍皇冠！！" : "🏁 已衝過終點晉級！等待其他同學完賽...", 1800); }
                    updateAliveHud();
                }
            }
            if (matchState.currentGame === "red_light" && a.qualified) {
                a.z = Math.max(RED_LIGHT_FINISH_Z - 3.5, Math.min(RED_LIGHT_FINISH_Z - 0.8, a.z));
                a.vx = 0; a.vz = 0;
            }
            if (matchState.currentGame === "obstacle_race") {
                matchState.raceHammers.forEach((h, hi) => {
                    // 問題7：按錘子實際旋轉角度計算碰撞（長 14.5、厚 0.9 的旋轉長條）
                    const _th = h.pivot.rotation.y, _ddz = a.z - h.z;
                    const _al = a.x * Math.cos(_th) - _ddz * Math.sin(_th);
                    a._hp = a.x * Math.sin(_th) + _ddz * Math.cos(_th); a._ht = _th;
                    if (a.stunTimer <= 0 && Math.abs(_al) <= 7.25 && Math.abs(a._hp) < 0.95 && a.y < 1.15) {
                        const _n = a._hp >= 0 ? 1 : -1;   // 沿錘子法線方向彈開，必定離開錘身
                        a.x += Math.sin(a._ht) * _n * 1.8; a.z += Math.cos(a._ht) * _n * 1.8;
                        a.vx = Math.sin(a._ht) * _n * 10; a.stunTimer = 0.25;
                        if (a.isBot && a.hammerMiss) a.hammerMiss[hi] = false;   // Bot 被打中一次後學會起跳，不卡死
                        if (a.isMe) { RoyaleSFX.zap(); showBanner("🔨 被巨錘打中！", 700); }
                    }
                });
                matchState.raceGates.forEach(g => {
                    if (Math.abs(a.z - g.z) < 1.2 && a.y < 4.5) {
                        const side = a.x < 0 ? "left" : "right";
                        if (side === g.qObj.correctSide) {
                            const mesh = side === "left" ? g.leftMesh : g.rightMesh;
                            // P1 反劇透：只有玩家自己撞開正確門才隱藏門板，AI 經過絕不提前劇透答案！
                            if (a.isMe) {
                                if (mesh.visible) {
                                    mesh.visible = false;
                                    RoyaleSFX.smash();
                                    showBanner("💥 答對破門！加速衝刺！", 1000);
                                }
                                if (!g.meLogged) {
                                    g.meLogged = true;
                                    recordQuizAttempt({ q: g.qObj.q, myAns: side === "left" ? g.qObj.leftText : g.qObj.rightText, correctAns: g.qObj.correctText, exp: g.qObj.exp || "", correct: true });
                                    showLearnFeedback(true, g.qObj.correctText, g.qObj.exp || "", 1500);
                                }
                            }
                            a.boostTimer = 1.4;
                        } else {
                            a.z = g.z + 2.4; a.stunTimer = 0.35;
                            if (a.isBot && a.gateOk) a.gateOk[g.idx] = true;     // Bot 撞錯門彈飛後立刻改衝另一邊，不會無限卡門
                            if (a.isMe) {
                                RoyaleSFX.zap();
                                showBanner("❌ 錯門彈飛！快換另一邊！", 900);
                                if (!g.meLogged) {
                                    g.meLogged = true;
                                    recordQuizAttempt({ q: g.qObj.q, myAns: side === "left" ? g.qObj.leftText : g.qObj.rightText, correctAns: g.qObj.correctText, exp: g.qObj.exp || "", correct: false });
                                }
                                showLearnFeedback(false, g.qObj.correctText, g.qObj.exp || "", 2600);
                            }
                        }
                    }
                });
                if (a.z <= RACE_FINISH_Z && !a.qualified) {
                    a.qualified = true; a.qt = matchState.roundClock;
                    a.z = Math.max(RACE_FINISH_Z - 3.0, Math.min(RACE_FINISH_Z - 1.0, a.z));
                    a.vx = 0; a.vz = 0;
                    if (a.isMe) { forceSync = true; RoyaleSFX.qualify(); showBanner(matchState.roundIdx === 2 ? "👑 奪得總冠軍皇冠！！" : "🏁 已衝過終點晉級！等待其他同學完賽...", 1800); }
                    updateAliveHud();
                }
                if (a.qualified) {
                    a.z = Math.max(RACE_FINISH_Z - 3.5, Math.min(RACE_FINISH_Z - 0.8, a.z));
                    a.vx = 0; a.vz = 0;
                }
            }
        }

        a.mesh.position.set(a.x, a.y, a.z);
        a.mesh.rotation.z = (a.stunTimer > 0) ? Math.sin(matchState.roundClock * 26) * 0.55 : 0;
        if (matchState.currentGame === "bullet_duel") {
            a.mesh.rotation.y = Math.atan2(-a.x, -a.z);
        } else if (Math.hypot(a.vx, a.vz) > 0.4) {
            a.mesh.rotation.y = Math.atan2(-a.vx, -a.vz);
        }
        animateActorRig(a, dt, Math.hypot(a.vx, a.vz));
    });

    resolveActorCollisions(dt);
    updateBumpFxAndUi(dt);
    if (matchState.currentGame === "obstacle_race") updateRaceGateHud(false);

    // ---- 是否達成晉級人數／逾時（房主或單機才會真正結算） ----
    if (matchState.currentGame !== "tile_fall" && matchState.currentGame !== "hide_seek" && matchState.currentGame !== "jump_seven" && matchState.currentGame !== "laser_grid" && matchState.currentGame !== "tug_of_war" && matchState.currentGame !== "bullet_duel" && matchState.currentGame !== "mingle_spin" && matchState.currentGame !== "hex_collapse" && matchState.currentGame !== "bomb_pass" && matchState.currentGame !== "wall_dash" && matchState.currentGame !== "king_hill" && matchState.currentGame !== "math_soccer") {
        const qualCount = matchState.actors.filter(a => a.qualified).length;
        const maxSec = 95;
        if (qualCount >= matchState.targetQualify || matchState.roundClock > maxSec) {
            onRoundEndCondition();
            return;
        }
    }

    // ---- 極速同步自己位置與速度（Cloudflare WS 12.5Hz ／ Firebase RTDB 9Hz） ----
    if (isOnlineRoom && me && me.alive) {
        const ts = Date.now();
        const useCf = cfWs && cfWs.readyState === WebSocket.OPEN;
        const syncGap = useCf ? 80 : 110;
        if (forceSync || ts - lastSyncMs > syncGap) {
            const baStr = (matchState.currentGame === "bullet_duel" && matchState.bdMyChoice) ? (matchState.bdWave + ":" + matchState.bdMyChoice) : "";
            const jwVal = (matchState.currentGame === "jump_seven" && me.jsJumpedThisWave) ? matchState.jsWave : 0;
            const scVal = Math.round(getActorSurvivalScore(me));
            const trVal = ((matchState.currentGame === "hide_seek" && me.hsTrapped) || (matchState.currentGame === "bomb_pass" && me.bpHasBomb)) ? 1 : 0;
            const payload = {
                x: r1(me.x), y: r1(me.y), z: r1(me.z),
                vx: r1(me.vx), vz: r1(me.vz),
                alive: me.alive, qualified: me.qualified, qt: r1(me.qt || 0),
                tp: matchState.currentGame === "math_soccer" ? Math.round(me.msKicks || 0) : Math.round(me.tugPull || 0), ba: baStr, jw: jwVal, sc: scVal, tr: trVal,
                ri: matchState.roundIdx
            };
            const sig = payload.x + "|" + payload.y + "|" + payload.z + "|" + payload.alive + "|" + payload.qualified + "|" + payload.tp + "|" + payload.ba + "|" + jwVal + "|" + scVal + "|" + trVal + "|" + payload.ri;
            if (forceSync || sig !== lastSyncSig || ts - lastSyncMs > 1800) {
                lastSyncSig = sig; lastSyncMs = ts; forceSync = false;
                if (useCf) {
                    sendCfMsg({ type: "state", ...payload });
                } else if (playersRef) {
                    playersRef.child(myUid).update(payload).catch(() => {});
                }
            }
        }
    } else if (forceSync && isOnlineRoom && me) {
        // 剛被淘汰或衝線：立即通知全場
        forceSync = false;
        const fin = { alive: me.alive, qualified: me.qualified, qt: r1(me.qt || 0), sc: Math.round(getActorSurvivalScore(me)), tr: 0, ri: matchState.roundIdx };
        if (cfWs && cfWs.readyState === WebSocket.OPEN) {
            sendCfMsg({ type: "state", ...fin });
        } else if (playersRef) {
            playersRef.child(myUid).update(fin).catch(() => {});
        }
    }
}

const camLook = { x: 0, y: 1.2, z: 0 };

function updateCamera(dt) {
    const focus = (matchState.myActor && matchState.myActor.alive)
        ? matchState.myActor
        : (matchState.spectateActor || matchState.actors[0]);
    if (!focus || !matchState.running) {
        const t = performance.now() * (lobbyPreviewActive ? 0.0009 : 0.0004);
        const rad = lobbyPreviewActive ? 6.2 : 7.4;
        camera.position.set(Math.sin(t) * rad, lobbyPreviewActive ? 3.0 : 3.6, Math.cos(t) * rad);
        camLook.x = 0; camLook.y = 1.35; camLook.z = 0;
        camera.lookAt(0, 1.35, 0);
        return;
    }
    const isPortrait = (camera.aspect || 1) < 0.85;
    const applyCam = (dx, dy, dz, lx, ly, lz, rate) => {
        // 套用玩家自由轉鏡角度 camYaw
        if (Math.abs(camYaw) > 0.001) {
            const ox = dx - lx, oz = dz - lz;
            const cs = Math.cos(camYaw), sn = Math.sin(camYaw);
            dx = lx + ox * cs - oz * sn;
            dz = lz + ox * sn + oz * cs;
        }
        const k = matchState.roundClock < 0.08 ? 1 : Math.min(1, dt * rate);
        camera.position.x += (dx - camera.position.x) * k;
        camera.position.y += (dy - camera.position.y) * k;
        camera.position.z += (dz - camera.position.z) * k;
        camLook.x += (lx - camLook.x) * k;
        camLook.y += (ly - camLook.y) * k;
        camLook.z += (lz - camLook.z) * k;
        camera.lookAt(camLook.x, camLook.y, camLook.z);
    };
    // P1 #5 名牌減量：只顯示自己＋距離 ≤ 11 單位且最多最近 6 位玩家名牌，避免遮跑道/題目/數字牌
    const nearby = [];
    for (const a of matchState.actors) {
        if (!a || !a.mesh) continue;
        const sp = a.mesh.getObjectByName && a.mesh.getObjectByName("nameSprite");
        if (!sp) continue;
        if (a.isMe) {
            sp.visible = Boolean(a.alive);
            const arr = a.mesh.getObjectByName("meArrow");
            if (arr) { arr.visible = Boolean(a.alive); arr.position.y = (a.hatId === "santa" || a.hatId === "halo" ? 3.05 : 2.82) + Math.sin(performance.now() * 0.006) * 0.18; }
        } else if (!a.alive) {
            sp.visible = false;
        } else {
            const d = Math.hypot(a.x - focus.x, a.z - focus.z);
            nearby.push({ sp, d });
        }
    }
    nearby.sort((u, v) => u.d - v.d);
    for (let i = 0; i < nearby.length; i++) {
        nearby[i].sp.visible = (i < 6 && nearby[i].d <= 11);
    }
    const g = matchState.currentGame;
    if (g === "laser_grid") {
        applyCam(focus.x * 0.58, isPortrait ? 24.8 : 18.5, focus.z * 0.48 + (isPortrait ? 22.8 : 16.5), focus.x * 0.48, 0.4, focus.z * 0.38 - 1.0, 5.5);
        return;
    }
    if (g === "tug_of_war") {
        const tx = (matchState.tugRopeOffset / 100) * 2.5;
        applyCam(tx, 15.5, isPortrait ? 29.0 : 24.5, tx * 0.5, 0.5, 0, 4.5);
        return;
    }
    if (g === "bullet_duel") {
        applyCam(focus.x * 0.65, 14.5, focus.z * 0.65 + (isPortrait ? 19.5 : 16.5), focus.x * 0.25, 0.8, focus.z * 0.25, 4.5);
        return;
    }
    if (g === "mingle_spin") {
        applyCam(focus.x * 0.88, 17.5, focus.z + 17.0, focus.x * 0.80, 0.6, focus.z - 1.5, 5.5);
        // P1 房牌永遠面向鏡頭，徹底修正鏡像反字與側邊睇唔到問題！
        if (Array.isArray(matchState.mgRooms)) {
            matchState.mgRooms.forEach(r => { if (r && r.sign) r.sign.lookAt(camera.position); });
        }
        return;
    }
    if (g === "hex_collapse") {
        applyCam(focus.x * 0.92, focus.y + 13.0, focus.z + 12.5, focus.x * 0.88, focus.y - 0.3, focus.z - 1.5, 6.5);
        return;
    }
    if (g === "bomb_pass") {
        applyCam(focus.x * 0.92, 15.5, focus.z + 15.5, focus.x * 0.85, 0.9, focus.z - 1.5, 6);
        return;
    }
    if (g === "wall_dash") {
        applyCam(focus.x * 0.52, 12.6, focus.z + (isPortrait ? 20.5 : 17.8), focus.x * 0.42, 1.8, focus.z - 11.0, 6);
        return;
    }
    if (g === "boulder_slope") {
        applyCam(focus.x * 0.85, focus.y + 8.8, focus.z + 13.5, focus.x * 0.75, focus.y + 2.4, focus.z - 11.0, 6);
        return;
    }
    if (g === "king_hill") {
        applyCam(focus.x * 0.45, Math.max(0, focus.y) + (isPortrait ? 24.5 : 19.8), focus.z * 0.55 + (isPortrait ? 25.0 : 21.0), focus.x * 0.35, 0.5, focus.z * 0.35, 6);
        return;
    }
    if (g === "math_soccer") {
        applyCam(focus.x * 0.58, isPortrait ? 24.0 : 20.5, focus.z * 0.52 + (isPortrait ? 25.0 : 21.5), focus.x * 0.45, 0.8, focus.z * 0.35, 5.5);
        return;
    }
    if (g === "card_24") {
        applyCam(focus.x * 0.92, 15.0, focus.z + 15.0, focus.x * 0.85, 0.8, focus.z - 1.5, 6);
        return;
    }
    if (g === "jump_seven") {
        applyCam(focus.x * 0.25, 11.0 + Math.max(0, focus.y * 0.35), isPortrait ? 27.0 : 23.5, 0, 2.0, 0, 5.5);
        return;
    }
    if (g === "hide_seek") {
        applyCam(focus.x * 0.95, 15.5 + Math.max(0, focus.y * 0.4), focus.z + 15.0, focus.x * 0.92, 1.0, focus.z - 2.0, 6.5);
        return;
    }
    if (g === "tile_fall") {
        // P1 #7 玻璃橋鏡頭絕不望天：鉗制 y，拉高拉遠確保 4 塊大浮板＋玩家完整入鏡
        const fy = Math.max(0, Math.min(2.5, focus.y));
        applyCam(focus.x * 0.35, 18.4 + fy * 0.25, focus.z * 0.45 + (isPortrait ? 28.5 : 24.5), focus.x * 0.30, 0.0, focus.z * 0.25 - 1.0, 6);
        return;
    }
    applyCam(focus.x * 0.62, 9.2 + Math.max(0, focus.y * 0.4), focus.z + 14.8, focus.x * 0.52, 1.4, focus.z - 6.0, 6.5);
}

let lastFrame = performance.now();
function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    stepPhysics(dt);
    if (!matchState.running && lobbyMascotMixer) {
        lobbyMascotMixer.update(dt);
    }
    if (!matchState.running && lobbyPreviewChar) {
        lobbyPreviewChar.rotation.y += dt * 0.55;
        const rig = lobbyPreviewChar.userData && lobbyPreviewChar.userData.rig;
        if (rig) {
            if (rig.isGltf) {
                setGltfAnim(rig, Math.floor(now / 4000) % 2 === 0 ? "idle" : "emote");
                if (rig.mixer && typeof rig.mixer.update === "function") rig.mixer.update(dt);
            } else {
                rig.phase += dt * 3.8;
                if (rig.armL && rig.armR) { rig.armL.rotation.x = Math.sin(rig.phase) * 0.22; rig.armR.rotation.x = -2.2 + Math.sin(rig.phase * 1.6) * 0.35; }
                if (rig.hat) rig.hat.position.y = Math.sin(rig.phase) * 0.04;
            }
        }
    }
    updateVfxParticles(dt);
    updateCamera(dt);
    renderer.render(scene, camera);
}

renderSkinUI();
renderFilterUI();
if ($("player-nick-input")) {
    $("player-nick-input").value = PLAYER_NAME;
    $("player-nick-input").addEventListener("change", () => { getPlayerName(); if (!matchState.running) rebuildLobbyPreview(); });
}
rebuildLobbyPreview();
RoyaleModelLoader.init();
if (mySkin.char && mySkin.char !== "bean") {
    ensureCharModel(mySkin.char).then(ok => {
        if (ok && !matchState.running) rebuildLobbyPreview();
    });
}
initFirebaseIfReady();
applyInviteModeUI();
if (window.ROYALE_INVITE_ROOM && window.ROYALE_INVITE_ROOM.length === 4) {
    $("join-code-input").value = window.ROYALE_INVITE_ROOM;
    if (fbDb || (transportMode === "cf" && cfWsBaseUrl)) {
        $("lobby-hint").textContent = "⏳ 正在自動加入老師房間（" + window.ROYALE_INVITE_ROOM + "）...";
        joinPrivateRoom();
    }
}
$("btn-lang").textContent = currentLang === "zh" ? "🌐 繁體中文" : "🌐 English";
$("btn-sfx").textContent = sfxEnabled ? "🔊 音效：開" : "🔇 音效：關";
requestAnimationFrame(animate);
