// ============================================================================
// Kenneth Mathsland Royale 3D — Firebase Realtime Database 即時連線設定
// ----------------------------------------------------------------------------
// 🆓 如何 5 分鐘免費開啟 30 人即時 3D 多人連線：
// 1. 前往 https://console.firebase.google.com/ 用你的 Google 帳號登入
// 2. 點「建立專案 (Create a project)」→ 輸入名稱例如 mathsland-royale（免啟用 Analytics）
// 3. 左側選單：Build → Realtime Database → 點「Create Database」
//    - 地區選 Singapore (asia-southeast1)（香港連線最快！）
//    - 安全規則先選「Start in test mode」
// 4. 點左上角齒輪 → Project settings → 下方「Your apps」點網頁圖示 </> 註冊 Web App
// 5. 複製 firebaseConfig 內的 apiKey、authDomain、databaseURL、projectId 等貼到下方即可！
// ----------------------------------------------------------------------------
// 💡 未填寫前，遊戲會自動以「單機 30 人模式（1 真人 + 29 位 AI Bot）」運作，隨時可試玩！
// ============================================================================

window.MATHSLAND_FIREBASE_CONFIG = {
    apiKey: "AIzaSyCnJukPb0jTfCK4_BXWwvDxqe-l35N6D78",
    authDomain: "mathsland-royale.firebaseapp.com",
    databaseURL: "https://mathsland-royale-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "mathsland-royale",
    storageBucket: "mathsland-royale.firebasestorage.app",
    messagingSenderId: "369185013958",
    appId: "1:369185013958:web:215e4906adb7d4a6df57c7"
};

// ⚡ Cloudflare Workers + Durable Objects 極速 WebSocket 伺服器網址（香港 HKG 低延遲）
// 部署 royale-server/ 後把網址改為 wss://... 貼到這裡（例："wss://mathsland-royale-ws.xxx.workers.dev"）
// 留空時會自動改用下方的 Firebase Realtime Database 連線
window.MATHSLAND_ROYALE_WS_URL = "wss://mathsland-royale-ws.kennethmathsland.workers.dev";

window.getRoyaleWsUrl = function () {
    try {
        const qp = new URLSearchParams(window.location.search).get("ws");
        if (qp && /^wss?:\/\//i.test(qp)) return qp.replace(/\/+$/, "");
        const ls = localStorage.getItem("mathsland_royale_ws_url");
        if (ls && /^wss?:\/\//i.test(ls)) return ls.replace(/\/+$/, "");
    } catch (e) {}
    const cfg = String(window.MATHSLAND_ROYALE_WS_URL || "").trim();
    return /^wss?:\/\//i.test(cfg) ? cfg.replace(/\/+$/, "") : "";
};

window.isFirebaseConfigured = function () {
    const c = window.MATHSLAND_FIREBASE_CONFIG || {};
    return Boolean(c.apiKey && c.databaseURL && c.projectId);
};
