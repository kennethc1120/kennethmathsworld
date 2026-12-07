// Kenneth Mathsland 共用導覽列與「樂園通行證」姓名同步模組
(function () {
    const STORAGE_KEY = "kenneth_mathsland_player";
    const AUTH_KEY = "kenneth_mathsland_auth";
    const scriptEl = document.currentScript;
    const pos = (scriptEl && scriptEl.dataset.pos) || "top-right";
    const homeHref = (scriptEl && scriptEl.dataset.home) || "../index.html";
    const loginHref = homeHref.replace(/index\.html$/i, "login.html");

    // 0. 入園通行證驗證：未登入自動導向主題樂園入閘頁
    let authSession = null;
    try {
        const rawAuth = localStorage.getItem(AUTH_KEY);
        authSession = rawAuth ? JSON.parse(rawAuth) : null;
        if (authSession && authSession.type === "tcss") {
            const em = String(authSession.email || "").toLowerCase();
            if (!em.endsWith("@tcss.edu.hk")) authSession = null;
        }
    } catch (e) {
        authSession = null;
    }
    if (!authSession || !authSession.type) {
        const current = window.location.pathname + window.location.search + window.location.hash;
        window.location.replace(loginHref + "?redirect=" + encodeURIComponent(current));
        return;
    }
    const lowerPath = window.location.pathname.toLowerCase();
    if ((lowerPath.includes("/notes/") || lowerPath.includes("/m2/")) && authSession.type !== "tcss") {
        window.location.replace(homeHref + "?locked=notes");
        return;
    }

    // 1. 注入「🏰 返回 Mathsland」懸浮按鈕樣式與元素
    const style = document.createElement("style");
    style.textContent = `
        .mathsland-home-btn {
            position: fixed;
            z-index: 9999;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding: 6px 12px;
            border-radius: 999px;
            background: rgba(16, 24, 52, 0.86);
            color: #ffd166;
            border: 1.5px solid rgba(255, 209, 102, 0.65);
            font-family: "Segoe UI", "Microsoft JhengHei", sans-serif;
            font-size: 13px;
            font-weight: 800;
            text-decoration: none;
            box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45);
            backdrop-filter: blur(6px);
            transition: transform 0.15s, background 0.2s, box-shadow 0.2s;
            cursor: pointer;
            line-height: 1.2;
        }
        .mathsland-home-btn:hover {
            background: #ffd166;
            color: #161d42;
            transform: translateY(-1px);
            box-shadow: 0 6px 18px rgba(255, 209, 102, 0.4);
        }
        .mathsland-pos-top-right-offset { top: 10px; right: 56px; }
        .mathsland-pos-top-right        { top: 10px; right: 12px; }
        .mathsland-pos-below-header     { top: 68px; right: 12px; }
        .mathsland-pos-bottom-right     { bottom: 12px; right: 12px; }
        .mathsland-logout-btn {
            margin-left: 6px;
            padding: 2px 8px;
            border-radius: 999px;
            border: 1px solid rgba(255, 107, 157, 0.55);
            background: rgba(255, 107, 157, 0.18);
            color: #ffb3c9;
            font-size: 11px;
            font-weight: 800;
            cursor: pointer;
        }
        .mathsland-logout-btn:hover {
            background: #ff6b9d;
            color: #161d42;
        }
    `;
    document.head.appendChild(style);

    function mount() {
        if (!document.querySelector(".mathsland-home-btn")) {
            const wrap = document.createElement("div");
            wrap.className = "mathsland-home-btn mathsland-pos-" + pos;
            const a = document.createElement("a");
            a.href = homeHref;
            a.title = "返回 Kenneth Mathsland 主題樂園大廳";
            a.textContent = "🏰 返回 Mathsland";
            a.style.cssText = "color:inherit;text-decoration:none;";
            const outBtn = document.createElement("button");
            outBtn.type = "button";
            outBtn.className = "mathsland-logout-btn";
            outBtn.title = "登出樂園通行證";
            outBtn.textContent = "登出";
            outBtn.addEventListener("click", () => {
                localStorage.removeItem(AUTH_KEY);
                window.location.href = loginHref;
            });
            wrap.append(a, outBtn);
            document.body.appendChild(wrap);
        }

        // 2. 自動讀取並雙向同步「樂園通行證」姓名
        const nameInput =
            document.getElementById("playerNameInput") ||
            document.getElementById("player-name");

        if (nameInput) {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved && !nameInput.value.trim()) {
                nameInput.value = saved;
            }
            const syncName = () => {
                const val = nameInput.value.trim();
                if (val) localStorage.setItem(STORAGE_KEY, val);
            };
            nameInput.addEventListener("change", syncName);
            nameInput.addEventListener("blur", syncName);

            // 若玩家沒離開輸入框就直接按開始鈕，點擊開始時也順便同步
            const startBtn =
                document.getElementById("startBtn") ||
                document.getElementById("action-btn");
            if (startBtn) {
                startBtn.addEventListener("click", syncName);
            }
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", mount);
    } else {
        mount();
    }
})();
