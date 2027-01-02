(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;

    if (CFG.IS_MOBILE) document.body.classList.add("is-touch");

    const isLowSpecParam = (function () {
        try { return new URLSearchParams(window.location.search).get("lowspec") === "1"; } catch (_) { return false; }
    })();
    let showPerf = (function () {
        try { return new URLSearchParams(window.location.search).get("perf") === "1"; } catch (_) { return false; }
    })();
    const perfBadge = document.getElementById("perf-badge");
    let perfFrames = 0;
    let perfElapsed = 0;
    let perfLastFps = 0;

    const heroNameEl = document.getElementById("hero-title-name");
    const hudHeroEl = document.getElementById("hud-hero-name");
    const hpNumEl = document.getElementById("hp-num");
    const heroNameInput = document.getElementById("hero-name-input");
    const heroNameReset = document.getElementById("hero-name-reset");
    const renameModal = document.getElementById("rename-modal");
    const renameInput = document.getElementById("rename-input");
    const renameSaveBtn = document.getElementById("rename-save-btn");
    const renameCancelBtn = document.getElementById("rename-cancel-btn");
    const victoryTitleEl = document.getElementById("victory-title");
    const questArrowEl = document.getElementById("quest-arrow");
    const qaDirEl = document.getElementById("qa-dir");
    const qaDistEl = document.getElementById("qa-dist");
    const saveSummaryEl = document.getElementById("save-summary");
    const loadFill = document.getElementById("load-fill");
    const loadText = document.getElementById("load-text");
    const dseTipTopicEl = document.getElementById("dse-tip-topic");
    const dseTipTextEl = document.getElementById("dse-tip-text");
    const dseTipNextBtn = document.getElementById("dse-tip-next-btn");
    const DSE_STUDY_TIPS = [
        { topic: "指數律", text: "(aᵐ)ⁿ = aᵐⁿ，a⁰ = 1（a ≠ 0），a⁻ⁿ = 1 / aⁿ；遇負指數先寫成分數再約簡最唔易錯。" },
        { topic: "因式分解", text: "記得跟次序：「抽公因式 → 平方差 a² − b² = (a+b)(a−b) → 十字相乘」，最後檢查括號已拆盡。" },
        { topic: "主項變換", text: "如果目標變數出現兩次，先移項集中同一邊、抽公因式，再將其係數除到另一邊。" },
        { topic: "恆等式", text: "比較兩邊同次項係數（常數項、x 項、x² 項）；或者巧妙代入 x = 0、1、−1 秒殺未知數！" },
        { topic: "變分", text: "正變寫 y = kx，反變寫 y = k / x，聯變寫 y = kxz；部分變分兩項必須用不同常數 k₁、k₂。" },
        { topic: "餘式定理", text: "多項式 f(x) 除以 ax − b 的餘數等於 f(b/a)，記得先將除式設為 0 解出 x 再代入。" },
        { topic: "因式定理", text: "若 x − k 是 f(x) 的因式，則 f(k) = 0；雙未知數題通常要列兩條聯立方程求 p、q。" },
        { topic: "二次判別式", text: "方程 ax² + bx + c = 0 的 Δ = b² − 4ac；Δ > 0 兩相異實根、Δ = 0 重根、Δ < 0 無實根。" },
        { topic: "韋達定理", text: "若 α, β 是 ax² + bx + c = 0 的兩根，則 α + β = −b/a，αβ = c/a，小心 a 唔一定係 1！" },
        { topic: "二次圖像", text: "配方法 y = a(x − h)² + k 的頂點係 (h, k)；a > 0 開口向上，常數項 c 係 y 截距。" },
        { topic: "對數律", text: "log(xy) = log x + log y，log(x/y) = log x − log y，log(xⁿ) = n log x；換底 logₐb = log b / log a。" },
        { topic: "不等式", text: "兩邊同乘或同除負數時，不等號必須反轉！複合不等式「及 and」取重疊，「或 or」取合併。" },
        { topic: "直線斜率", text: "兩點 (x₁,y₁)、(x₂,y₂) 斜率 m = (y₂−y₁)/(x₂−x₁)；平行 m₁ = m₂，垂直 m₁·m₂ = −1。" },
        { topic: "圓方程", text: "x² + y² + Dx + Ey + F = 0 的圓心係 (−D/2, −E/2)，半徑 r = √((D/2)² + (E/2)² − F)。" },
        { topic: "圓內幾何", text: "同弧所對的圓心角 = 2 × 圓周角；半圓上的圓周角 = 90°；切線永遠垂直於切點半徑。" },
        { topic: "圓內接四邊形", text: "對角互補（相加 180°）；外角等於內對角；切線與弦的夾角等於對面弧的圓周角。" },
        { topic: "相似圖形", text: "邊長比為 k 時，面積比 = k²，體積比 = k³！MC 最常見陷阱就係唔記得平方或立方。" },
        { topic: "求積法", text: "球體體積 4/3 πr³、表面積 4πr²；圓錐體積 1/3 πr²h、曲面面積 πrl（留意 l 係斜高！）。" },
        { topic: "等差數列 AP", text: "通項 Tₙ = a + (n−1)d；前 n 項和 Sₙ = n/2 (2a + (n−1)d) = n/2 (首項 + 尾項)。" },
        { topic: "等比數列 GP", text: "通項 Tₙ = arⁿ⁻¹；當 |r| < 1 時，無限項和 S∞ = a / (1 − r)（|r| ≥ 1 則不收斂）。" },
        { topic: "三角恆等式", text: "sin²θ + cos²θ = 1、tan θ = sin θ / cos θ、sin(90°−θ) = cos θ；用 CAST 記熟四象限正負！" },
        { topic: "正弦與餘弦公式", text: "三角形面積 = ½ab sin C；已知兩邊與夾角時，用餘弦公式 c² = a² + b² − 2ab cos C。" },
        { topic: "統計學", text: "全組數據每位加 k：平均值加 k，但標準差及 IQR 不變；每位乘 k：標準差乘 |k|、方差乘 k²。" },
        { topic: "概率與組合", text: "P 計次序（排隊），C 唔計次序（選代表）；遇「至少一個」用 1 − P(一個都無) 最快！" }
    ];
    let lastDseTipIdx = -1;
    function pickRandomDseTip(avoidIdx) {
        if (!DSE_STUDY_TIPS.length) return { idx: 0, tip: { topic: "溫書提示", text: "" } };
        let idx = Math.floor(Math.random() * DSE_STUDY_TIPS.length);
        if (DSE_STUDY_TIPS.length > 1 && idx === avoidIdx) {
            idx = (idx + 1 + Math.floor(Math.random() * (DSE_STUDY_TIPS.length - 1))) % DSE_STUDY_TIPS.length;
        }
        lastDseTipIdx = idx;
        return { idx, tip: DSE_STUDY_TIPS[idx] };
    }
    function renderLoadingTip() {
        const { tip } = pickRandomDseTip(lastDseTipIdx);
        if (dseTipTopicEl) dseTipTopicEl.textContent = `💡 DSE 溫書小知識 · ${tip.topic}`;
        if (dseTipTextEl) dseTipTextEl.textContent = tip.text;
    }
    renderLoadingTip();
    if (dseTipNextBtn) {
        dseTipNextBtn.addEventListener("click", renderLoadingTip);
    }
    const loadErrorBox = document.getElementById("load-error-box");
    const loadErrorMsg = document.getElementById("load-error-msg");
    const loadRetryBtn = document.getElementById("load-retry-btn");
    const loadLowBtn = document.getElementById("load-low-btn");
    const startBtn = document.getElementById("start-btn");
    const titleOverlay = document.getElementById("title-overlay");
    const hud = document.getElementById("hud");
    const touchControls = document.getElementById("touch-controls");
    const minimapCanvas = document.getElementById("minimap");
    const minimapCtx = minimapCanvas ? minimapCanvas.getContext("2d") : null;
    const stamRing = document.getElementById("stamina-ring");
    const stamInner = document.getElementById("stam-inner");
    const poiBanner = document.getElementById("poi-banner");
    const poiTitle = document.getElementById("poi-title");
    const poiSub = document.getElementById("poi-sub");
    const poiActionBtn = document.getElementById("poi-action-btn");
    const comboBadge = document.getElementById("combo-badge");
    const zoneToast = document.getElementById("zone-toast");
    const ztSub = document.getElementById("zt-sub");
    const ztTitle = document.getElementById("zt-title");
    const zoneChip = document.getElementById("zone-chip");
    const questTracker = document.getElementById("quest-tracker");
    const lv1DemoBtn = document.getElementById("lv1-demo-btn");
    const resetDemoBtn = document.getElementById("reset-demo-btn");
    let questCollapsed = false;
    if (questTracker) {
        questTracker.title = "點擊展開／收起任務指引";
        questTracker.addEventListener("click", () => {
            questCollapsed = !questCollapsed;
            questTracker.classList.toggle("collapsed", questCollapsed);
        });
    }
    const mapSub = document.getElementById("map-sub");
    const actionToast = document.getElementById("action-toast");
    const quizResultBanner = document.getElementById("quiz-result-banner");
    const menuToggleBtn = document.getElementById("menu-toggle-btn");
    const menuDrawer = document.getElementById("menu-drawer");
    const arrowProj = new THREE.Vector3();

    function showLoadError(msg) {
        if (loadErrorBox) loadErrorBox.classList.remove("hidden");
        if (loadErrorMsg) loadErrorMsg.textContent = msg;
        if (loadText) loadText.textContent = "⚠️ 載入遇到問題，可按下方按鈕重試";
    }
    function hideLoadError() {
        if (loadErrorBox) loadErrorBox.classList.add("hidden");
    }
    if (loadRetryBtn) {
        loadRetryBtn.addEventListener("click", () => { window.location.reload(); });
    }
    if (loadLowBtn) {
        loadLowBtn.addEventListener("click", () => {
            try {
                const u = new URL(window.location.href);
                u.searchParams.set("lowspec", "1");
                window.location.replace(u.toString());
            } catch (_) {
                window.location.reload();
            }
        });
    }

    let hasLoadedSave = false;
    function applyHeroNameUI() {
        const fullName = DQ.getHeroName ? DQ.getHeroName() : CFG.HERO_NAME;
        const shortName = DQ.getHeroShortName ? DQ.getHeroShortName() : "柏霖";
        if (heroNameEl) {
            heroNameEl.textContent = window.DSE_QUEST_TESTER_NAME
                ? `${fullName} · 測試者：${String(window.DSE_QUEST_TESTER_NAME).slice(0, 12)}`
                : fullName;
        }
        if (hudHeroEl) hudHeroEl.textContent = shortName;
        if (victoryTitleEl) victoryTitleEl.textContent = `恭喜 ${shortName}！DSE 討伐戰全破！`;
        if (heroNameInput && document.activeElement !== heroNameInput) {
            heroNameInput.value = DQ.getCustomHeroName ? DQ.getCustomHeroName() : "";
        }
        if (startBtn && !startBtn.disabled) {
            startBtn.textContent = hasLoadedSave ? `⚔️ 繼續 ${shortName} 的冒險` : "⚔️ 踏上討伐之旅";
        }
    }
    applyHeroNameUI();
    if (heroNameInput) {
        heroNameInput.addEventListener("input", () => {
            if (DQ.setHeroName) DQ.setHeroName(heroNameInput.value, true);
            applyHeroNameUI();
        });
    }
    if (heroNameReset) {
        heroNameReset.addEventListener("click", () => {
            if (DQ.setHeroName) DQ.setHeroName("", true);
            if (heroNameInput) heroNameInput.value = "";
            applyHeroNameUI();
        });
    }

    const canvas = document.getElementById("gl");
    let rSys = null;
    try {
        rSys = DQ.createRenderer(canvas);
        if (isLowSpecParam && rSys && typeof rSys.applyQuality === "function") {
            rSys.applyQuality("low");
        }
    } catch (err) {
        showLoadError("WebGL 3D 繪圖引擎啟動失敗（" + ((err && err.message) || "未知錯誤") + "）。請嘗試以低效能模式重試或更換瀏覽器。");
        return;
    }
    window.__dqCam = rSys.camera;
    const vfx = DQ.createVFX(rSys.scene, rSys.camera);
    let actionToastTimer = 0;
    let quizBannerTimer = 0;
    let lastObjText = "";
    let lastActionMsg = "";

    function showActionFeedback(msg, durationMs) {
        if (!actionToast || !msg) return;
        const dur = durationMs || 2200;
        if (bannerBusy || bannerQueue.length > 0) {
            if (lastActionMsg === msg) return;
            lastActionMsg = msg;
            DQ.enqueueBannerToast(
                () => {
                    actionToast.textContent = msg;
                    actionToast.classList.remove("hidden");
                },
                () => {
                    actionToast.classList.add("hidden");
                    if (lastActionMsg === msg) lastActionMsg = "";
                },
                dur
            );
            return;
        }
        lastActionMsg = msg;
        actionToast.textContent = msg;
        actionToast.classList.remove("hidden");
        if (actionToastTimer) clearTimeout(actionToastTimer);
        actionToastTimer = setTimeout(() => {
            actionToast.classList.add("hidden");
            if (lastActionMsg === msg) lastActionMsg = "";
        }, dur);
    }

    function showQuizSummary(info) {
        if (!quizResultBanner || !info) return;
        const sTag = info.streak >= 2 ? `🔥 ${info.streak}連對 (+${info.bonusGold || 0}G) · ` : "";
        const multVal = info.critMult || 2.5;
        const multStr = Number.isInteger(multVal) ? multVal.toFixed(1) : String(multVal);
        const mult = info.linkTime ? `⚡ ${multStr}× Simon 減速` : "1.0× 破防";
        quizResultBanner.textContent = `${sTag}${mult} · ${info.timeUsed.toFixed(1)}s · 傷害 ${info.dmg} · 世界王 -${info.worldBossDmg}`;
        quizResultBanner.classList.remove("hidden");
        if (quizBannerTimer) clearTimeout(quizBannerTimer);
        quizBannerTimer = setTimeout(() => quizResultBanner.classList.add("hidden"), 2800);
    }
    const heartsRow = document.getElementById("hearts-row");
    const hudLv = document.getElementById("hud-lv");
    const invGold = document.getElementById("inv-gold");
    const invPotion = document.getElementById("inv-potion");
    const invElixir = document.getElementById("inv-elixir");
    const invHint = document.getElementById("inv-hint");
    const elixirUseBtn = document.getElementById("elixir-use-btn");
    const badgesRow = document.getElementById("badges-row");
    const cloudStatus = document.getElementById("cloud-status");

    const mapModal = document.getElementById("map-modal");
    const mapBadgeCount = document.getElementById("map-badge-count");
    const mapZoneList = document.getElementById("map-zone-list");
    const mapCloseBtn = document.getElementById("map-close-btn");
    const statsModal = document.getElementById("stats-modal");
    const statsSub = document.getElementById("stats-sub");
    const statsAccPill = document.getElementById("stats-acc-pill");
    const statsOpenBtn = document.getElementById("stats-open-btn");
    const statsWrongTab = document.getElementById("stats-wrong-tab");
    const statsBountyTab = document.getElementById("stats-bounty-tab");
    const statsTrialTab = document.getElementById("stats-trial-tab");
    const statsBody = document.getElementById("stats-body");
    const statsCloseBtn = document.getElementById("stats-close-btn");
    const statsTabBtns = document.querySelectorAll ? Array.from(document.querySelectorAll("[data-stats-tab]")) : [];
    const wbName = document.getElementById("wb-name");
    const wbHpText = document.getElementById("wb-hp-text");
    const wbHpFill = document.getElementById("wb-hp-fill");
    const wbSub = document.getElementById("wb-sub");
    const victoryModal = document.getElementById("victory-modal");
    const secretIntroOverlay = document.getElementById("secret-intro-overlay");
    const secretVictoryModal = document.getElementById("secret-victory-modal");
    const secretVictoryCloseBtn = document.getElementById("secret-victory-close-btn");
    const hudSecretTitleEl = document.getElementById("hud-secret-title");
    let secretVictoryOpen = false;
    let secretIntroActive = false;
    const victoryStats = document.getElementById("victory-stats");
    const victoryCloseBtn = document.getElementById("victory-close-btn");
    const defeatModal = document.getElementById("defeat-modal");
    const defeatCauseEl = document.getElementById("defeat-cause");
    const defeatTipEl = document.getElementById("defeat-tip");
    const defeatStatusEl = document.getElementById("defeat-status");
    const defeatContinueBtn = document.getElementById("defeat-continue-btn");
    const defeatWrongBtn = document.getElementById("defeat-wrong-btn");

    let world = null;
    let player = null;
    let camCtrl = null;
    let input = null;
    let saveSys = null;
    let social = null;
    let quiz = null;
    let combat = null;
    let rpg = null;
    let started = false;
    let touchHudVisible = !!CFG.IS_MOBILE;
    let switchingZone = false;
    let signOpen = false;
    let mapOpen = false;
    let statsOpen = false;
    let currentStatsTab = "progress";
    let victoryOpen = false;
    let defeatOpen = false;
    let renameOpen = false;
    let lastTime = performance.now();
    let comboHideTimer = 0;
    let prevHitCount = 0;
    let currentInteract = null;

    function triggerSave(immediateCloud) {
        if (!saveSys || !player || !rpg) return;
        const snap = saveSys.buildSnapshot(player, rpg.exportState());
        return saveSys.saveNow(snap, !!immediateCloud);
    }

    function isAnyModalOpen() {
        return (quiz && quiz.isOpen()) || (rpg && rpg.isModalOpen()) || signOpen || mapOpen || statsOpen || victoryOpen || secretVictoryOpen || secretIntroActive || defeatOpen || renameOpen || switchingZone;
    }

    function updateInputLock() {
        if (!input || !started) return;
        input.setEnabled(!isAnyModalOpen());
    }

    function renderBadgesHUD() {
        if (!badgesRow || !rpg || !DQ.ITEMS) return;
        const got = rpg.getBadges();
        badgesRow.innerHTML = "";
        DQ.ITEMS.BADGES.forEach((b) => {
            const sp = document.createElement("span");
            const earned = got.includes(b.id);
            sp.className = "badge-slot" + (earned ? " earned" : "");
            sp.title = b.name + (earned ? "（已獲得）" : "（未獲得）");
            sp.textContent = earned ? b.icon : "◇";
            badgesRow.appendChild(sp);
        });
        if (hudSecretTitleEl) {
            const defeated = !!(rpg.hasDefeatedSecretBoss && rpg.hasDefeatedSecretBoss());
            hudSecretTitleEl.classList.toggle("hidden", !defeated);
            if (defeated) hudSecretTitleEl.textContent = `⚔️ ${rpg.getSecretTitle() || "討伐老師者"}`;
        }
    }

    const bannerQueue = [];
    let bannerBusy = false;
    let activeBannerJob = null;
    let activeBannerTimer = null;
    function pumpBannerQueue() {
        if (bannerBusy || !bannerQueue.length) return;
        const job = bannerQueue.shift();
        bannerBusy = true;
        activeBannerJob = job;
        try { job.show(); } catch (_) {}
        activeBannerTimer = setTimeout(() => {
            if (activeBannerJob === job) {
                activeBannerTimer = null;
                activeBannerJob = null;
                try { job.hide(); } catch (_) {}
                bannerBusy = false;
                pumpBannerQueue();
            }
        }, job.duration || 3400);
    }
    DQ.dismissActiveBanner = function () {
        if (activeBannerTimer) { clearTimeout(activeBannerTimer); activeBannerTimer = null; }
        if (activeBannerJob) {
            try { activeBannerJob.hide(); } catch (_) {}
            activeBannerJob = null;
        }
        bannerBusy = false;
        pumpBannerQueue();
    };
    DQ.enqueueBannerToast = function (showFn, hideFn, durationMs) {
        bannerQueue.push({ show: showFn, hide: hideFn, duration: durationMs || 3400 });
        pumpBannerQueue();
    };
    const btCloseBtn = document.getElementById("bt-close-btn");
    if (btCloseBtn) btCloseBtn.addEventListener("click", () => {
        if (DQ.SFX && DQ.SFX.uiClose) DQ.SFX.uiClose();
        DQ.dismissActiveBanner();
    });

    function showZoneToast(zCfg) {
        if (!zoneToast || !zCfg) return;
        if (zoneChip) zoneChip.textContent = `${zCfg.icon} ${zCfg.name}`;
        DQ.enqueueBannerToast(
            () => {
                if (ztSub) ztSub.textContent = zCfg.code || zCfg.id.toUpperCase();
                if (ztTitle) ztTitle.textContent = `${zCfg.icon} ${zCfg.name}`;
                zoneToast.classList.remove("hidden");
            },
            () => { zoneToast.classList.add("hidden"); },
            3200
        );
    }

    let adjacentPreloadTimer = null;
    function scheduleAdjacentPreload(currentZoneId) {
        if (adjacentPreloadTimer) { clearTimeout(adjacentPreloadTimer); adjacentPreloadTimer = null; }
        if (DQ.Assets && DQ.Assets.cancelPreload) DQ.Assets.cancelPreload();
        // iOS／手機避免喺行路中途背景解析下一王國 GLTF 引致窒頓（傳送時已有進度條按需載入）
        if (CFG.IS_MOBILE) return;
        const order = DQ.ZONE_ORDER || ["zone1", "zone2", "zone3", "zone4", "zone5"];
        const idx = order.indexOf(currentZoneId);
        const nextZone = (idx >= 0 && idx < order.length - 1) ? order[idx + 1] : null;
        if (!nextZone || !DQ.World || !DQ.World.getZoneUrls || !DQ.Assets || !DQ.Assets.preloadList) return;
        adjacentPreloadTimer = setTimeout(() => {
            const urls = DQ.World.getZoneUrls(nextZone).filter((u) => !DQ.Assets.has || !DQ.Assets.has(u));
            if (!urls.length) return;
            const run = () => { DQ.Assets.preloadList(urls, null, 1, { background: true }).catch(() => {}); };
            if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(run, { timeout: 2500 });
            else run();
        }, 4200);
    }

    async function switchZone(zoneId) {
        if (switchingZone || !DQ.ZONES[zoneId]) return;
        if (DQ.Assets && DQ.Assets.cancelPreload) DQ.Assets.cancelPreload();
        const zCfg = DQ.ZONES[zoneId];
        const unlockAll = !!(window.DSE_QUEST_UNLOCK_ALL_ZONES) || !!(window.MathslandAuth && MathslandAuth.isAdmin && MathslandAuth.isAdmin());
        if (zCfg.requiresAllBadges && rpg.getBadges().length < 4 && !unlockAll) {
            DQ.SFX.warn();
            const req = ["alg", "geo", "trig", "prob"];
            const names = { alg: "🌿代數", geo: "🏜️幾何", trig: "❄️三角", prob: "🌋概率" };
            const missing = req.filter((b) => !rpg.getBadges().includes(b)).map((b) => names[b]).join("、");
            showActionFeedback(`🔒 尚欠徽章：${missing}！`);
            return;
        }
        switchingZone = true;
        mapOpen = false;
        if (mapModal) mapModal.classList.add("hidden");
        if (menuDrawer) menuDrawer.classList.add("hidden");
        if (zoneChip) zoneChip.textContent = `⏳ 傳送中 · ${zCfg.icon} ${zCfg.name}`;
        updateInputLock();

        const zOverlay = document.getElementById("zone-loading-overlay");
        const zIcon = document.getElementById("zone-load-icon");
        const zTitle = document.getElementById("zone-load-title");
        const zFill = document.getElementById("zone-load-fill");
        const zText = document.getElementById("zone-load-text");
        const zTip = document.getElementById("zone-load-tip");
        if (zOverlay) {
            if (zIcon) zIcon.textContent = zCfg.icon || "🗺️";
            if (zTitle) zTitle.textContent = `傳送至 ${zCfg.name}…`;
            if (zFill) zFill.style.width = "4%";
            if (zText) zText.textContent = "準備載入分區資產 (4%)";
            if (zTip) {
                const { tip } = pickRandomDseTip(lastDseTipIdx);
                zTip.innerHTML = `<strong>💡 ${tip.topic}：</strong>${tip.text}`;
            }
            zOverlay.classList.remove("hidden");
        }

        await world.loadZone(zoneId, (ratio, url, done, total) => {
            const pct = Math.max(6, Math.min(98, Math.round(ratio * 98)));
            if (zFill) zFill.style.width = pct + "%";
            if (zText) zText.textContent = `載入中 ${pct}% (${done}/${total}) · ${String(url || "").split("/").pop()}`;
        });
        if (document.body) document.body.dataset.zone = zoneId;
        rSys.applyZoneAtmosphere(zCfg);
        combat.loadZone(zoneId);
        rpg.loadZone(zoneId);

        player.pos.set(zCfg.spawn.x, world.getWalkableHeight(zCfg.spawn.x, zCfg.spawn.z), zCfg.spawn.z);
        player.root.position.copy(player.pos);
        if (player.setYaw) player.setYaw(zCfg.spawn.yaw !== undefined ? zCfg.spawn.yaw : Math.PI);
        if (camCtrl && camCtrl.snapBehind) camCtrl.snapBehind(player.getYaw(), player.pos);
        if (zFill) zFill.style.width = "100%";
        if (zText) zText.textContent = "100% 完成！";
        if (zOverlay) setTimeout(() => zOverlay.classList.add("hidden"), 160);
        showZoneToast(zCfg);
        DQ.SFX.chime();
        combatBgmHoldTimer = 0;
        if (DQ.SFX.setCombatState) DQ.SFX.setCombatState(false);
        if (DQ.SFX.setBossBattle) DQ.SFX.setBossBattle(false);
        if (rSys && rSys.setBossMood) rSys.setBossMood(false);
        DQ.SFX.startBGM(zoneId);
        if (DQ.SFX.startAmbient) DQ.SFX.startAmbient(zoneId);
        if (combat && combat.setSpawnGrace) combat.setSpawnGrace(5.0);
        social.loadZone(zoneId).catch(() => {});
        triggerSave(true);
        scheduleAdjacentPreload(zoneId);

        switchingZone = false;
        updateInputLock();
    }

    function applyTouchHud(visible) {
        touchHudVisible = !!visible;
        document.body.classList.toggle("is-touch", touchHudVisible);
        if (touchControls && started) touchControls.classList.toggle("hidden", !touchHudVisible);
        const tBtn = document.getElementById("touch-toggle-btn");
        if (tBtn) tBtn.textContent = `📱 觸控掣：${touchHudVisible ? "開" : "關"}`;
    }

    function openWorldMap() {
        if (!mapModal || !mapZoneList || !rpg) return;
        const gotBadges = rpg.getBadges();
        const pLv = player ? player.getStats().level : 1;
        const unlockAll = !!(window.DSE_QUEST_UNLOCK_ALL_ZONES) || !!(window.MathslandAuth && MathslandAuth.isAdmin && MathslandAuth.isAdmin());
        if (mapBadgeCount) mapBadgeCount.textContent = `🏅 ${gotBadges.length} / 4`;
        if (mapSub) {
            const req = ["alg", "geo", "trig", "prob"];
            const names = { alg: "🌿代數", geo: "🏜️幾何", trig: "❄️三角", prob: "🌋概率" };
            const missing = req.filter((b) => !gotBadges.includes(b)).map((b) => names[b]).join("・");
            mapSub.textContent = (unlockAll && gotBadges.length < 4)
                ? `🔑 封測模式：全 5 區開放（正式版尚缺：${missing}）`
                : gotBadges.length < 4
                    ? `尚缺徽章：${missing}（集齊 4 枚解封魔王城）`
                    : "🎉 已集齊 4 枚賢者徽章！隨時挑戰終極 5** 魔王城！";
        }

        if (social) {
            const wb = social.getWorldBoss();
            const pct = Math.max(0, (wb.hp / Math.max(1, wb.maxHp)) * 100);
            if (wbName) wbName.textContent = `🔥 ${wb.name}`;
            if (wbHpText) wbHpText.textContent = `${pct.toFixed(1)}% (${wb.hp}/${wb.maxHp})`;
            if (wbHpFill) wbHpFill.style.width = pct + "%";
            if (wbSub) {
                wbSub.textContent = wb.isDemo
                    ? `🧪 試玩模式本場貢獻：${wb.sessionDmg || 0} 傷｜世界王血量為全校／本機共用進度（不影響原有存檔）`
                    : `本機累積貢獻：${wb.myDmg || 0} 傷｜答對每題自動扣減全校共同血量！`;
            }
        }

        mapZoneList.innerHTML = "";
        const curZ = world.getCurrentZone();
        DQ.ZONE_ORDER.forEach((zid) => {
            const z = DQ.ZONES[zid];
            const unlocked = !z.requiresAllBadges || gotBadges.length >= 4 || unlockAll;
            const hasBadge = z.badgeId && gotBadges.includes(z.badgeId);
            const tagHtml = hasBadge
                ? `<span class="si-lv">🏅 已獲徽章</span>`
                : z.id === "zone5" && rpg.hasClearedCitadel() && gotBadges.length >= 4
                    ? `<span class="si-lv">👑 已全破</span>`
                    : z.id === "zone5" && rpg.hasClearedCitadel() && gotBadges.length < 4
                        ? `<span class="si-lv">🔑 封測已試破（尚缺 ${4 - gotBadges.length} 徽章）</span>`
                        : z.id === "zone5" && gotBadges.length < 4 && unlockAll
                            ? `<span class="si-lv">🔑 封測解鎖</span>`
                            : !unlocked
                                ? `<span class="si-lock">需 4 徽章</span>`
                                : "";
            const reqLv = z.recLvNum || 1;
            const underLv = pLv < reqLv && curZ !== zid && unlocked;
            const lvPillHtml = underLv
                ? `<span class="si-lock">⚠️ 建議 ${z.recLevel}（目前 LV ${pLv}）</span>`
                : `<span class="si-lv">${z.recLevel || "LV 1+"}</span>`;
            const row = document.createElement("div");
            row.className = "shop-item" + (curZ === zid ? " equipped" : "");
            const info = document.createElement("div");
            info.className = "shop-item-info";
            info.innerHTML = `<div class="si-title">${z.icon} ${z.name} ${lvPillHtml} ${tagHtml}</div><div class="si-sub">${z.topicLabel}｜首領：${z.bossName}</div>`;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "shop-btn" + (curZ === zid ? "" : " gold");
            btn.textContent = curZ === zid ? "目前位置" : unlocked ? "傳送前往" : "封印中";
            btn.disabled = curZ === zid || !unlocked;
            btn.addEventListener("click", () => {
                if (underLv && !btn.dataset.confirmed) {
                    btn.dataset.confirmed = "1";
                    DQ.SFX.warn();
                    btn.className = "shop-btn warn-confirm";
                    btn.textContent = "⚠️ 越級？再按確認";
                    showActionFeedback(`⚠️ 「${z.name}」建議 ${z.recLevel}（你目前 LV ${pLv}），魔物傷害極高！如確定挑戰請再按一次`, 3400);
                    return;
                }
                switchZone(zid);
            });
            row.append(info, btn);
            mapZoneList.appendChild(row);
        });

        mapOpen = true;
        mapModal.classList.remove("hidden");
        updateInputLock();
    }

    async function enterSecretArena() {
        if (switchingZone || secretIntroActive) return;
        secretIntroActive = true;
        updateInputLock();
        if (secretIntroOverlay) {
            secretIntroOverlay.classList.remove("hidden", "fade-out");
        }
        DQ.SFX.warn();
        await new Promise((r) => setTimeout(r, 1500));
        await switchZone("zone_secret");
        if (DQ.SFX && DQ.SFX.setBossBattle) DQ.SFX.setBossBattle(true);
        if (rSys && rSys.setBossMood) rSys.setBossMood(true);
        if (secretIntroOverlay) {
            secretIntroOverlay.classList.add("fade-out");
            setTimeout(() => {
                secretIntroOverlay.classList.add("hidden");
                secretIntroOverlay.classList.remove("fade-out");
                secretIntroActive = false;
                updateInputLock();
            }, 560);
        } else {
            secretIntroActive = false;
            updateInputLock();
        }
    }

    if (secretVictoryCloseBtn && secretVictoryModal) {
        secretVictoryCloseBtn.addEventListener("click", () => {
            if (DQ.SFX.uiClick) DQ.SFX.uiClick();
            secretVictoryOpen = false;
            secretVictoryModal.classList.add("hidden");
            updateInputLock();
            switchZone("zone3");
        });
    }

    if (mapCloseBtn && mapModal) mapCloseBtn.addEventListener("click", () => { mapOpen = false; mapModal.classList.add("hidden"); updateInputLock(); });
    if (victoryCloseBtn && victoryModal) victoryCloseBtn.addEventListener("click", () => { if (DQ.SFX.uiClose) DQ.SFX.uiClose(); victoryOpen = false; victoryModal.classList.add("hidden"); updateInputLock(); });
    function closeDefeatModal(openWrongTab) {
        if (!defeatOpen) return;
        defeatOpen = false;
        if (defeatModal) defeatModal.classList.add("hidden");
        if (combat && combat.setSpawnGrace) combat.setSpawnGrace(3.5);
        if (openWrongTab) {
            if (DQ.SFX.uiClick) DQ.SFX.uiClick();
            openStatsModal("wrong");
            return;
        }
        const curZoneAfterDefeat = world && world.getCurrentZone ? world.getCurrentZone() : "zone1";
        if (curZoneAfterDefeat === "zone_secret") {
            if (defeatContinueBtn) defeatContinueBtn.textContent = "🔥 繼續冒險";
            if (defeatWrongBtn) defeatWrongBtn.textContent = "📕 重溫錯題";
            if (openWrongTab) {
                enterSecretArena();
                return;
            }
            switchZone("zone3");
            return;
        }
        if (DQ.SFX.uiClick) DQ.SFX.uiClick();
        updateInputLock();
    }
    if (defeatContinueBtn) defeatContinueBtn.addEventListener("click", () => closeDefeatModal(false));
    if (defeatWrongBtn) defeatWrongBtn.addEventListener("click", () => closeDefeatModal(true));

    const DSE_TOPICS_META = [
        { id: "alg",   icon: "📐", name: "代數與公式" },
        { id: "vary",  icon: "📈", name: "變分" },
        { id: "poly",  icon: "🧩", name: "多項式" },
        { id: "geo",   icon: "🔺", name: "平面幾何" },
        { id: "mens",  icon: "📦", name: "求積法" },
        { id: "coord", icon: "📍", name: "直線與圓" },
        { id: "quad",  icon: "🎯", name: "二次函數" },
        { id: "log",   icon: "📉", name: "指數與對數" },
        { id: "trig",  icon: "📏", name: "三角學" },
        { id: "ineq",  icon: "⚖️", name: "不等式" },
        { id: "seq",   icon: "🔢", name: "數列" },
        { id: "stats", icon: "📊", name: "統計學" },
        { id: "prob",  icon: "🎲", name: "概率" }
    ];

    function closeStatsModal() {
        statsOpen = false;
        if (statsModal) statsModal.classList.add("hidden");
        updateInputLock();
    }

    function startPracticeQuiz(opts) {
        if (!quiz || !rpg) return;
        closeStatsModal();
        const o = opts || {};
        quiz.openQuiz(Object.assign({ isReview: true }, o), (res) => {
            if (!res || res.cancelled) return;
            rpg.recordQuizResult(res);
            if (res.correct) {
                showActionFeedback(o.questionId ? "✅ 錯題訂正成功！已移出錯題本 (+15 EXP / +10 G)" : "✅ 自主特訓答對！課題熟練度提升！", 3200);
            } else {
                showActionFeedback("📘 已更新解題筆記，可隨時再重溫！", 2600);
            }
        });
    }

    function syncStatsBadgeHUD() {
        if (!rpg) return;
        const ready = rpg.getReadyBountyCount ? rpg.getReadyBountyCount() : 0;
        if (statsOpenBtn) {
            statsOpenBtn.textContent = ready > 0 ? `📘 戰績 (${ready}!)` : "📘 戰績";
        }
        if (statsBountyTab) {
            statsBountyTab.textContent = ready > 0 ? `📜 懸賞 (${ready}!)` : "📜 懸賞";
        }
    }

    function startWeakTopicTrial(weakInfo) {
        if (!quiz || !rpg || !weakInfo || !Array.isArray(weakInfo.topics) || !weakInfo.topics.length) return;
        quiz.openTrialGauntlet({
            tierId: "weak_daily",
            recordKey: "weak_daily",
            title: `🎯 今日弱點試煉 · ${weakInfo.labels}`,
            count: 3,
            topics: weakInfo.topics,
            minDiff: 1,
            maxDiff: 3,
            onStepResult: (stepRes) => {
                rpg.recordQuizResult(stepRes);
                if (stepRes.correct && social) social.contributeWorldBoss(stepRes.linkTime ? 60 : 30);
            }
        }, (res) => {
            if (!res || !res.completed) return;
            const rw = rpg.recordWeakTrialComplete(res.correctCount);
            syncStatsBadgeHUD();
            const dblTag = rw.wasDouble ? "（雙倍獎勵！）" : "";
            const hTag = rw.hints > 0 ? ` · 💡×${rw.hints}` : "";
            if (rpg.celebrate) {
                rpg.celebrate("🎯", `弱點試煉完成（${res.correctCount}/${res.total}）`, `獲得 🪙 ${rw.gold} G · ✨ ${rw.exp} EXP${hTag}${dblTag}`);
            }
            showActionFeedback(`🎯 弱點試煉完成：+${rw.gold} G · +${rw.exp} EXP${hTag}${dblTag}`, 4200);
        });
    }

    function startStarTrial(course) {
        if (!quiz || !rpg || !course) return;
        closeStatsModal();
        const perks = player && player.getStylePerks ? player.getStylePerks() : null;
        const bonusSec = perks ? perks.quizBonusSec || 0 : 0;
        quiz.openTrialGauntlet({
            tierId: course.tierId,
            recordKey: course.recordKey,
            title: course.title,
            count: 5,
            topics: course.topics,
            minDiff: course.minDiff,
            maxDiff: course.maxDiff,
            bonusSec,
            onStepResult: (stepRes) => {
                rpg.recordQuizResult(stepRes);
                if (stepRes.correct && social) {
                    social.contributeWorldBoss(stepRes.linkTime ? 60 : 30);
                }
            }
        }, (res) => {
            if (!res || !res.completed) return;
            const summary = rpg.recordTrialResult(res);
            syncStatsBadgeHUD();
            if (!summary) return;
            const rIcon = res.rank === "S" ? "👑" : res.rank === "A" ? "🥇" : res.rank === "B" ? "🥈" : "📘";
            const bonusStr = summary.firstSBonus ? ` ｜ 🎉 ${summary.firstSBonus.label}` : "";
            const bestStr = summary.isNewBest ? " · ✨ 新紀錄！" : "";
            if (rpg.celebrate) {
                rpg.celebrate(
                    rIcon,
                    `${res.rank} 級評定！（${res.correctCount}/${res.total} · ${res.totalTime.toFixed(1)}s）`,
                    `獲得 🪙 ${summary.goldEarned} G · ✨ ${summary.expEarned} EXP${bestStr}${bonusStr}`
                );
            }
            showActionFeedback(`${rIcon} 試煉完成：${res.rank} 級（${res.correctCount}/${res.total}）+${summary.goldEarned} G${bonusStr}`, 4000);
        });
    }

    function renderStatsModal() {
        if (!statsBody || !rpg) return;
        const stAll = rpg.exportState().stats || {};
        const tStats = rpg.getTopicStats ? rpg.getTopicStats() : (rpg.exportState().topicStats || {});
        const wrongIds = rpg.getWrongIds ? rpg.getWrongIds() : (rpg.exportState().wrongIds || []);
        const totalQ = Number(stAll.quizTotal) || 0;
        const okQ = Number(stAll.quizCorrect) || 0;
        const acc = totalQ > 0 ? Math.round((okQ / totalQ) * 100) : 100;
        const linkHits = Number(stAll.linkTimeHits) || 0;

        const sk = rpg.getQuizStreak ? rpg.getQuizStreak() : { current: 0, best: 0 };
        if (statsAccPill) statsAccPill.textContent = totalQ > 0 ? `🎯 ${acc}%` : "🎯 尚無紀錄";
        if (statsSub) statsSub.textContent = `答對 ${okQ} / ${totalQ} 題（${totalQ > 0 ? acc + "%" : "—"}）｜⚡ Simon 減速 ${linkHits} 次｜🔥 連對 ${sk.current}（最高 ${sk.best}）`;
        if (statsWrongTab) statsWrongTab.textContent = `📕 錯題 (${wrongIds.length})`;
        syncStatsBadgeHUD();
        statsTabBtns.forEach((b) => b.classList.toggle("active", b.getAttribute("data-stats-tab") === currentStatsTab));

        statsBody.innerHTML = "";
        if (currentStatsTab === "progress") {
            const prog = rpg.getWorldProgressSummary ? rpg.getWorldProgressSummary() : null;
            if (prog) {
                const discCount = prog.bestiary.filter((m) => m.discovered).length;
                const banner = document.createElement("div");
                banner.className = "stats-banner-card";
                const missingText = prog.missingBadges.length > 0
                    ? `尚差 ${prog.missingBadges.length} 枚徽章（${prog.missingBadges.join("、")}）解封終極 5** 魔王城`
                    : "已集齊 4 枚賢者徽章，終極 5** 魔王城已解封！";
                banner.innerHTML = `<div><div class="stats-banner-title">🏅 賢者徽章 ${prog.badgesEarned} / ${prog.badgesTotal} ｜ 📖 魔物圖鑑 ${discCount} / ${prog.bestiary.length}</div><div class="stats-banner-sub">${missingText}</div>${(rpg.hasDefeatedSecretBoss && rpg.hasDefeatedSecretBoss()) ? `<div class="stats-secret-badge">⚔️ 隱藏稱號：${rpg.getSecretTitle() || "討伐老師者"} ｜ 👑 暗影終焉印記（已解鎖）</div>` : ""}</div>`;
                statsBody.appendChild(banner);

                const zHead = document.createElement("div");
                zHead.className = "drawer-sec-title";
                zHead.style.margin = "8px 0 4px";
                zHead.textContent = "🗺️ 五大王國完成度";
                statsBody.appendChild(zHead);

                prog.zones.forEach((z) => {
                    const row = document.createElement("div");
                    row.className = "shop-item" + (z.pct >= 100 ? " equipped" : "");
                    const badgeTxt = z.hasBadge ? (z.badgeEarned ? "🏅已獲" : "🏅未獲") : "👑終局";
                    const bossTxt = z.bossDefeated ? "⚔️首領已破" : "⚔️首領待戰";
                    const info = document.createElement("div");
                    info.className = "shop-item-info";
                    info.innerHTML = `<div class="si-title">${z.icon} ${z.name} <span class="si-lv">${z.pct}%</span></div><div class="si-sub">${bossTxt} ｜ ${badgeTxt} ｜ 🎁寶箱 ${z.chestsOpenedCount}/${z.chestsTotal}</div><div class="progress-zone-bar"><div class="progress-zone-fill" style="width:${z.pct}%"></div></div>`;
                    row.appendChild(info);
                    statsBody.appendChild(row);
                });

                const bHead = document.createElement("div");
                bHead.className = "drawer-sec-title";
                bHead.style.margin = "10px 0 4px";
                bHead.textContent = `👾 魔物圖鑑（已紀錄 ${discCount} / ${prog.bestiary.length}）`;
                statsBody.appendChild(bHead);

                const grid = document.createElement("div");
                grid.className = "bestiary-grid";
                prog.bestiary.forEach((m) => {
                    const card = document.createElement("div");
                    card.className = "bestiary-card" + (m.discovered ? " discovered" : "");
                    const kTag = m.kind === "boss" ? "首領" : m.kind === "elite" ? "菁英" : "魔物";
                    const shTag = m.shields > 0 ? ` · 🛡️×${m.shields}` : "";
                    const stTxt = m.discovered ? `✅ 已討伐${m.defeatedCount > 0 ? " ×" + m.defeatedCount : ""}` : "❔ 未遭遇";
                    card.innerHTML = `<div class="bestiary-name">${m.discovered ? m.name : "？？？"}</div><div class="bestiary-meta">${kTag}${shTag} · HP ${m.hp}</div><div class="bestiary-state">${stTxt}</div>`;
                    grid.appendChild(card);
                });
                statsBody.appendChild(grid);
            }
        } else if (currentStatsTab === "topics") {
            let weakest = null;
            DSE_TOPICS_META.forEach((t) => {
                const entry = tStats[t.id] || { ok: 0, total: 0 };
                if (entry.total > 0) {
                    const rate = entry.ok / entry.total;
                    if (!weakest || rate < weakest.rate || (rate === weakest.rate && entry.total > weakest.total)) {
                        weakest = { meta: t, ok: entry.ok, total: entry.total, rate };
                    }
                }
            });
            if (weakest) {
                const wPct = Math.round(weakest.rate * 100);
                const wRow = document.createElement("div");
                wRow.className = "shop-item";
                wRow.style.borderColor = "rgba(251, 113, 133, 0.7)";
                wRow.style.background = "rgba(88, 28, 48, 0.35)";
                const wInfo = document.createElement("div");
                wInfo.className = "shop-item-info";
                wInfo.innerHTML = `<div class="si-title">⚠️ 最弱課題：${weakest.meta.icon} ${weakest.meta.name} <span class="si-lock">${wPct}%</span></div><div class="si-sub">已答 ${weakest.ok} / ${weakest.total} 題，建議先特訓補強！</div>`;
                const wBtn = document.createElement("button");
                wBtn.type = "button";
                wBtn.className = "shop-btn gold";
                wBtn.textContent = "🎯 特訓弱項";
                wBtn.addEventListener("click", () => startPracticeQuiz({ topics: [weakest.meta.id], minDiff: 1, maxDiff: 3, title: `🎯 弱項特訓 · ${weakest.meta.name}` }));
                wRow.append(wInfo, wBtn);
                statsBody.appendChild(wRow);
            }
            DSE_TOPICS_META.forEach((t) => {
                const entry = tStats[t.id] || { ok: 0, total: 0 };
                const pct = entry.total > 0 ? Math.round((entry.ok / entry.total) * 100) : 0;
                const cls = entry.total === 0 ? "none" : pct >= 75 ? "good" : pct >= 50 ? "mid" : "weak";
                const row = document.createElement("div");
                row.className = "shop-item";
                const info = document.createElement("div");
                info.className = "shop-item-info";
                info.innerHTML = `<div class="si-title">${t.icon} ${t.name} <span class="si-lv">${entry.total > 0 ? `${pct}% (${entry.ok}/${entry.total})` : "未挑戰"}</span></div><div class="topic-stat-bar"><div class="topic-stat-fill ${cls}" style="width:${entry.total > 0 ? pct : 0}%"></div></div>`;
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "shop-btn";
                btn.textContent = "練 1 題";
                btn.addEventListener("click", () => startPracticeQuiz({ topics: [t.id], minDiff: 1, maxDiff: 3, title: `📘 課題自主特訓 · ${t.name}` }));
                row.append(info, btn);
                statsBody.appendChild(row);
            });
        } else if (currentStatsTab === "wrong") {
            if (!wrongIds.length) {
                const empty = document.createElement("div");
                empty.className = "shop-item";
                empty.innerHTML = `<div class="shop-item-info"><div class="si-title">🎉 目前沒有未訂正錯題！</div><div class="si-sub">戰鬥或神廟試煉答錯的題目會自動收錄於此，答對重溫可獲 +15 EXP / +10 G！</div></div>`;
                statsBody.appendChild(empty);
            } else {
                const rev = wrongIds.slice().reverse();
                rev.forEach((qid) => {
                    const summary = quiz && quiz.getQuestionSummary ? quiz.getQuestionSummary(qid) : null;
                    const tMeta = summary ? DSE_TOPICS_META.find((m) => m.id === summary.topic) : null;
                    const rawText = summary ? String(summary.text || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim() : `題目編號：${qid}`;
                    const row = document.createElement("div");
                    row.className = "shop-item";
                    const info = document.createElement("div");
                    info.className = "shop-item-info";
                    info.innerHTML = `<div class="si-title">${tMeta ? tMeta.icon + " " + tMeta.name : "📕 錯題"} <span class="si-lock">${summary ? "★".repeat(Math.min(4, summary.diff)) : ""}</span></div><div class="wrong-q-preview"></div>`;
                    info.querySelector(".wrong-q-preview").textContent = rawText.slice(0, 140);
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "shop-btn gold";
                    btn.textContent = "⚔️ 重溫訂正";
                    btn.addEventListener("click", () => startPracticeQuiz({ questionId: qid, title: "📕 錯題重溫訂正" }));
                    row.append(info, btn);
                    statsBody.appendChild(row);
                });
                if (window.MathJax && typeof window.MathJax.typesetPromise === "function") {
                    window.MathJax.typesetPromise([statsBody]).catch(() => {});
                }
            }
        } else if (currentStatsTab === "bounties") {
            const view = rpg.getBountiesView ? rpg.getBountiesView() : { items: [], readyCount: 0, completedTotal: 0 };
            const banner = document.createElement("div");
            banner.className = "stats-banner-card";
            const bMeta = document.createElement("div");
            bMeta.innerHTML = `<div class="stats-banner-title">📜 王國懸賞任務板（已完成 ${view.completedTotal} 項）</div><div class="stats-banner-sub">領獎後自動補上新懸賞；換一批會保留已達標未領獎的任務。</div>`;
            const refreshBtn = document.createElement("button");
            refreshBtn.type = "button";
            refreshBtn.className = "shop-btn";
            refreshBtn.textContent = "🔄 換一批";
            refreshBtn.addEventListener("click", () => {
                if (rpg.refreshBounties) rpg.refreshBounties();
                renderStatsModal();
            });
            banner.append(bMeta, refreshBtn);
            statsBody.appendChild(banner);

            view.items.forEach((it) => {
                const d = it.def;
                const pct = Math.min(100, Math.round((it.progress / d.target) * 100));
                const row = document.createElement("div");
                row.className = "shop-item" + (it.ready ? " equipped" : "");
                const info = document.createElement("div");
                info.className = "shop-item-info";
                info.innerHTML = `<div class="si-title">${d.icon} ${d.title} <span class="si-lv">${it.progress} / ${d.target}</span></div><div class="si-sub">${d.desc}｜獎勵：${d.rewardLabel}</div><div class="bounty-bar"><div class="bounty-bar-fill${it.ready ? " ready" : ""}" style="width:${pct}%"></div></div>`;
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "shop-btn" + (it.ready ? " gold" : "");
                btn.textContent = it.ready ? "🎁 領取懸賞" : `進度 ${it.progress}/${d.target}`;
                btn.disabled = !it.ready;
                btn.addEventListener("click", () => {
                    const claimed = rpg.claimBounty ? rpg.claimBounty(it.id) : null;
                    if (claimed) {
                        showActionFeedback(`🎁 已領取懸賞【${claimed.def.title}】：${claimed.def.rewardLabel}`, 3400);
                        renderStatsModal();
                    }
                });
                row.append(info, btn);
                statsBody.appendChild(row);
            });
        } else if (currentStatsTab === "trials") {
            const courses = rpg.getTrialCourses ? rpg.getTrialCourses() : [];
            const records = rpg.getTrialRecords ? rpg.getTrialRecords() : {};
            const crowns = rpg.getTrialCrownStats ? rpg.getTrialCrownStats() : { earned: 0, total: 7 };
            if (statsTrialTab) statsTrialTab.textContent = crowns.earned > 0 ? `🏆 試煉 (${crowns.earned}/${crowns.total})` : "🏆 摘星試煉";

            const banner = document.createElement("div");
            banner.className = "stats-banner-card";
            banner.innerHTML = `<div><div class="stats-banner-title">🏆 5** 摘星限時試煉（S 級皇冠 ${crowns.earned} / ${crowns.total}）</div><div class="stats-banner-sub">連續 5 題不中斷｜S 級：5/5 全對且總耗時 ≤ 65 秒 · A 級：全對或 4/5 (≤80s) · B 級：3/5</div></div>`;
            statsBody.appendChild(banner);

            courses.forEach((c) => {
                const rec = records[c.recordKey] || null;
                const rk = rec && rec.bestRank ? rec.bestRank : "";
                const badgeHtml = rk
                    ? `<span class="rank-pill rank-${rk}">${rk === "S" ? "👑 " : ""}${rk} 級 · ${rec.bestTime !== null ? rec.bestTime.toFixed(1) + "s" : ""}</span>`
                    : `<span class="si-lock">尚未挑戰</span>`;
                const sDoneHtml = rec && rec.sClaimed
                    ? `<span class="si-lv">✅ 已奪 S 獎</span>`
                    : `<span class="si-sub" style="color:#fde68a;">${c.firstSLabel}</span>`;
                const row = document.createElement("div");
                row.className = "shop-item" + (rk === "S" ? " equipped" : "");
                const info = document.createElement("div");
                info.className = "shop-item-info";
                info.innerHTML = `<div class="si-title">${c.title} ${badgeHtml}</div><div class="si-sub">${c.desc}</div><div class="si-sub">通關賞：${c.rewardLabel}｜${sDoneHtml}</div>`;
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "shop-btn gold";
                btn.textContent = rk ? "⚔️ 再戰刷新" : "⚔️ 開始 5 連";
                btn.addEventListener("click", () => startStarTrial(c));
                row.append(info, btn);
                statsBody.appendChild(row);
            });
        }
    }

    function openStatsModal(tab) {
        if (!statsModal || !rpg) return;
        const allowedTabs = ["progress", "topics", "wrong", "bounties", "trials"];
        currentStatsTab = allowedTabs.includes(tab) ? tab : "progress";
        statsOpen = true;
        renderStatsModal();
        statsModal.classList.remove("hidden");
        updateInputLock();
    }

    if (statsCloseBtn) statsCloseBtn.addEventListener("click", closeStatsModal);
    statsTabBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
            if (DQ.SFX.uiClick) DQ.SFX.uiClick();
            currentStatsTab = btn.getAttribute("data-stats-tab") || "progress";
            renderStatsModal();
        });
    });

    async function boot() {
        let watchdog = null;
        try {
            if (window.DSE_QUEST_GATE_READY) {
                if (loadText) loadText.textContent = "驗證封測通道權限中…";
                const gate = await window.DSE_QUEST_GATE_READY;
                if (!gate || !gate.ok) return;
            }
            if (window.DSE_QUEST_INVITE_TESTER) {
                const tb = document.querySelector(".title-badge");
                if (tb) {
                    tb.textContent = window.DSE_QUEST_UNLOCK_ALL_ZONES === false
                        ? "🔑 專屬封測邀請 · 正式 LV 1 規則（4 徽章解封魔王城）"
                        : "🔑 專屬封測邀請體驗 · 全 5 大王國開放";
                }
                applyHeroNameUI();
            }
            saveSys = DQ.createSaveSystem({
                onStatus: (state, label) => {
                    if (!cloudStatus) return;
                    cloudStatus.textContent = label;
                    cloudStatus.classList.toggle("synced", state === "synced");
                    cloudStatus.classList.toggle("syncing", state === "syncing");
                }
            });

            const urls = Array.from(new Set([
                ...DQ.World.getRequiredUrls(),
                ...DQ.Player.getRequiredUrls()
            ]));

            watchdog = setTimeout(() => {
                showLoadError("載入 3D 資源較慢（已超過 18 秒）。請檢查網路或按下方按鈕改用低效能相容模式重試。");
            }, 18000);

            if (loadText) loadText.textContent = `階段 1/3：準備載入 3D 資源 (0% · 0/${urls.length})`;
            await DQ.Assets.preloadList(urls, (ratio, url, done, total) => {
                const pct = Math.max(4, Math.min(88, Math.round(ratio * 88)));
                if (loadFill) loadFill.style.width = pct + "%";
                if (loadText) loadText.textContent = `階段 1/3：載入 3D 資源 (${pct}% · ${done}/${total}) · ${url.split("/").pop()}`;
            });
            clearTimeout(watchdog);
            watchdog = null;
            hideLoadError();

            if (loadFill) loadFill.style.width = "90%";
            if (loadText) loadText.textContent = "階段 2/3：組裝五大王國與 1,560 題雙語題庫 (90%)…";
            world = DQ.World.createWorld(rSys.scene, vfx);
            if (world.applyVisualQuality) world.applyVisualQuality(rSys.getQuality());
            else world.buildGrass(CFG.QUALITY_PRESETS[rSys.getQuality()].grassCount);
            if (vfx && vfx.setParticleScale) vfx.setParticleScale((CFG.QUALITY_PRESETS[rSys.getQuality()] || CFG.QUALITY_PRESETS.medium).particleScale);
            player = DQ.Player.createPlayer(rSys.scene, world, vfx);
            camCtrl = DQ.createCameraController(rSys.camera, world, vfx);
            input = DQ.createInput(canvas, camCtrl);
            social = DQ.createSocialSystem(rSys.scene, world, vfx, saveSys);

        quiz = DQ.createQuizSystem({
            getHints: () => player.getStats().hints,
            consumeHint: () => player.consumeHint(),
            onOpen: () => { updateInputLock(); if (DQ.SFX && DQ.SFX.duckBGM) DQ.SFX.duckBGM(true); },
            onRetry: () => { if (player && player.grantInvuln) player.grantInvuln(0.65); },
            onClose: () => {
                if (player && player.grantInvuln) player.grantInvuln(0.65);
                updateInputLock();
                if (DQ.SFX && DQ.SFX.duckBGM) DQ.SFX.duckBGM(false);
            }
        });

        rpg = DQ.createRPGSystem(rSys.scene, world, player, vfx, {
            onModalChange: () => updateInputLock(),
            onSaveRequest: (imm) => {
                renderBadgesHUD();
                syncWeaponToolbar();
                syncStatsBadgeHUD();
                triggerSave(imm);
            },
            onBountyReady: (def) => {
                syncStatsBadgeHUD();
                showActionFeedback(`📜 懸賞達成：【${def.icon} ${def.title}】！按 N 打開戰績書領取獎勵！`, 3800);
            },
            onOpenStats: (tab) => openStatsModal(tab),
            onStartWeakTrial: (weakInfo) => startWeakTopicTrial(weakInfo),
            onEnterSecretArena: () => enterSecretArena()
        });

        combat = DQ.createCombatSystem(rSys.scene, world, player, vfx, quiz, {
            getTutorialStep: () => (rpg ? rpg.getTutorialStep() : 4),
            onTutorialEvent: (ev) => {
                if (!rpg) return;
                if (ev === "shield_up") rpg.advanceTutorial(1);
                if (ev === "slime_defeated") {
                    rpg.advanceTutorial(2);
                    showActionFeedback("🎯 實戰技巧：Tab 鎖定目標 · 敵人出紅圈按 K 閃避（Simon 減速）· 按 L 舉盾格擋！", 4500);
                }
            },
            onActionFeedback: (msg) => showActionFeedback(msg),
            onQuizSummary: (info) => showQuizSummary(info),
            onProjectileHit: () => {
                if (!player) return;
                const hc = player.getStats().hitCount;
                if (hc > prevHitCount && comboBadge) {
                    prevHitCount = hc;
                    comboBadge.textContent = `連擊 ×${hc}`;
                    comboBadge.classList.remove("hidden");
                    comboHideTimer = 1.6;
                }
            },
            onKill: (enemy) => { if (rpg) rpg.recordKill(enemy); },
            onCombatFeat: (feat) => { if (rpg && rpg.recordBountyEvent) rpg.recordBountyEvent(feat, 1); },
            onBossDefeated: (bossId) => { if (rpg) rpg.markBossDefeated(bossId); },
            isBossBadgeEarned: (bossId) => {
                if (!rpg) return false;
                const map = { orc_boss: "alg", crystal_golem_boss: "geo", yeti_boss: "trig", wizard_boss: "prob" };
                const bid = map[bossId];
                return !!(bid && rpg.getBadges().includes(bid));
            },
            onBossRematchDone: (info) => {
                if (!info) return;
                const tag = info.grade === "5**" ? "👑" : info.grade === "5*" ? "🥇" : "⚔️";
                if (rpg && rpg.celebrate) {
                    rpg.celebrate(tag, `${info.bossName} 重戰 ${info.grade} 評級！`, `通關用時 ${info.elapsed.toFixed(1)}s · 獲得 🪙 +${info.bonusGold} G${info.grade === "5**" ? " · 💡×1" : ""}`);
                }
                showActionFeedback(`${tag} 首領重戰 ${info.grade}（${info.elapsed.toFixed(1)}s）+${info.bonusGold} G`, 4200);
            },
            onBossEngage: (active) => {
                if (DQ.SFX && DQ.SFX.setBossBattle) DQ.SFX.setBossBattle(active);
                if (rSys && rSys.setBossMood) rSys.setBossMood(active);
            },
            getStreakCount: () => (rpg && rpg.getQuizStreak ? rpg.getQuizStreak().current : 0),
            onQuizDone: (res) => { if (rpg) rpg.recordQuizResult(res); },
            onWorldBossHit: (dmg) => {
                if (social) {
                    social.contributeWorldBoss(dmg);
                    const wb = social.getWorldBoss();
                    const msg = wb.isDemo
                        ? `🌍 世界王試玩貢獻 -${dmg}（本場累計 -${wb.sessionDmg || dmg}）`
                        : `🌍 全校世界王貢獻 -${dmg}（累計 -${wb.myDmg || dmg}）`;
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 3.0, player.pos.z), msg, "info");
                }
            },
            onFinalVictory: () => {
                if (rpg) rpg.markBossDefeated("dragon_final");
                if (victoryStats && rpg) {
                    const st = player.getStats();
                    const rs = rpg.exportState().stats || {};
                    const acc = rs.quizTotal ? Math.round((rs.quizCorrect / rs.quizTotal) * 100) : 100;
                    victoryStats.textContent = `等級 LV ${st.level}｜擊倒魔物 ${rs.kills || 0} 隻｜答題正確率 ${acc}%｜Simon 減速暴擊 ${rs.linkTimeHits || 0} 次`;
                }
                victoryOpen = true;
                if (victoryModal) victoryModal.classList.remove("hidden");
                updateInputLock();
                DQ.SFX.chime();
            },
            onSecretBossDefeated: () => {
                if (rpg && rpg.markSecretBossDefeated) rpg.markSecretBossDefeated();
                renderBadgesHUD();
                secretVictoryOpen = true;
                if (secretVictoryModal) secretVictoryModal.classList.remove("hidden");
                updateInputLock();
                DQ.SFX.chime();
            }
        });

        player.setAttackCallback((pPos, pYaw, step, weaponSpec) => {
            combat.handlePlayerAttack(pPos, pYaw, step, weaponSpec);
            const hc = player.getStats().hitCount;
            if (hc > prevHitCount && comboBadge) {
                prevHitCount = hc;
                comboBadge.textContent = `連擊 ×${hc}`;
                comboBadge.classList.remove("hidden");
                comboHideTimer = 1.6;
            } else if (hc === 0) prevHitCount = 0;
        });

        if (player.setLandCallback) {
            player.setLandCallback((strength) => {
                if (camCtrl && camCtrl.triggerLandingDip) camCtrl.triggerLandingDip(strength);
            });
        }

        if (player.setReviveCallback) {
            player.setReviveCallback((info) => {
                const inf = (info && typeof info === "object") ? info : {};
                const causeName = inf.causeName || "魔物襲擊";
                const causeKind = inf.causeKind || "normal";
                const lastDmg = inf.lastDmg ? `（致命傷 -${inf.lastDmg} HP）` : "";
                let advice = "觀察敵人紅圈預警，抓準時機按 K 閃避（可觸發減速反擊）或按 L 舉盾！";
                if (causeKind === "quiz_strikeout") advice = "單次破防連錯 3 題會承受結界反噬！可先按「💡 提示」或到「錯題本」重溫該課題。";
                else if (causeKind === "shockwave") advice = "首領擴散地面震波可按 Space 跳躍閃避，成功閃開仲會回復 +10 SP！";
                else if (causeKind === "ranged") advice = "遠程法球飛來時可舉盾 (L) 反彈重擊施法者，或橫向閃避 (K)！";
                else if (causeKind === "boss") advice = "面對首領建議先破除藍盾令其暈眩，血量偏低時記得按 R 喝藥水或到鐵匠強化武器防具！";
                if (inf.potionsLeft > 0 && causeKind !== "quiz_strikeout") {
                    advice += `（背包尚餘 ${inf.potionsLeft} 支藥水，按 R 可即時補血！）`;
                }
                if (defeatCauseEl) defeatCauseEl.textContent = `死因：${causeName}${lastDmg}`;
                if (defeatTipEl) defeatTipEl.textContent = `💡 建議：${advice}`;
                if (defeatStatusEl) defeatStatusEl.textContent = "✅ HP / SP 已回滿｜裝備、金幣、徽章與寶箱進度全部保留";
                if (inf.zoneId === "zone_secret") {
                    if (defeatContinueBtn) defeatContinueBtn.textContent = "❄️ 返回雪山（可再戰）";
                    if (defeatWrongBtn) defeatWrongBtn.textContent = "⚔️ 立即重試";
                } else {
                    if (defeatContinueBtn) defeatContinueBtn.textContent = "🔥 繼續冒險";
                    if (defeatWrongBtn) defeatWrongBtn.textContent = "📕 重溫錯題";
                }
                defeatOpen = true;
                if (defeatModal) defeatModal.classList.remove("hidden");
                if (combat && combat.setSpawnGrace) combat.setSpawnGrace(4.5);
                if (camCtrl && camCtrl.snapBehind) camCtrl.snapBehind(player.getYaw(), player.pos);
                updateInputLock();
            });
        }

        if (loadFill) loadFill.style.width = "96%";
        if (loadText) loadText.textContent = "階段 3/3：載入存檔與初始化 (96%)…";
        const loaded = await saveSys.loadInitial();
        if (loaded && loaded.save) {
            hasLoadedSave = true;
            player.applySaveData(loaded.save);
            rpg.importState(loaded.save);
        }
        applyHeroNameUI();
        await social.loadZone("zone1");

        // 顯示清楚存檔摘要（確認 LV 1 新手 vs 舊存檔）
        if (saveSummaryEl) {
            const stNow = player.getStats();
            const bCount = rpg.getBadges().length;
            const modeTag = window.DSE_QUEST_UNLOCK_ALL_ZONES === false ? "正式 4 徽章鎖" : "封測全開";
            let srcLabel = "✨ 全新 LV 1 進度";
            if (loaded && loaded.save) {
                const tStr = loaded.save.updatedAt
                    ? new Date(loaded.save.updatedAt).toLocaleTimeString("zh-HK", { hour: "2-digit", minute: "2-digit", hour12: false })
                    : "";
                srcLabel = loaded.source === "cloud"
                    ? `☁️ 雲端存檔${tStr ? " " + tStr : ""}`
                    : `💾 本機存檔${tStr ? " " + tStr : ""}`;
            }
            saveSummaryEl.textContent = `${srcLabel} ｜ ${DQ.getHeroShortName ? DQ.getHeroShortName() : "柏霖"} · LV ${stNow.level} · 🏅 ${bCount}/4 · 🪙 ${stNow.gold} ｜ ${modeTag}`;
            saveSummaryEl.classList.remove("hidden");
        }

        if (poiActionBtn) {
            poiActionBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (currentInteract && rpg) {
                    rpg.interactWith(currentInteract, () => combat.triggerMathSkill(), () => combat.startBossRematch());
                    refreshCurrentInteract();
                }
            });
        }

        if (cloudStatus) {
            cloudStatus.style.cursor = "pointer";
            cloudStatus.title = "點擊立即重新儲存／同步";
            cloudStatus.addEventListener("click", () => { triggerSave(true); });
        }
        bindToolbar();
        syncWeaponToolbar();
        renderBadgesHUD();
        syncStatsBadgeHUD();
        const saveBtnEl = document.getElementById("save-now-btn");
        if (saveBtnEl && saveSys) {
            const isC = saveSys.getSessionInfo().isCloud;
            saveBtnEl.textContent = isC ? "☁️ 雲端存檔" : "💾 本機存檔";
            saveBtnEl.title = isC ? "立即儲存並同步至 Google 雲端" : "訪客／封測進度僅儲存於此裝置";
        }

        const qCount = quiz.getCount();
        const srcTag = loaded && loaded.source === "cloud" ? "已同步雲端存檔" : loaded && loaded.source === "local" ? "已載入本機進度" : "全新 LV 1 冒險";
        if (loadFill) loadFill.style.width = "100%";
        if (loadText) loadText.textContent = `✅ 準備就緒 (100%)！${srcTag} · ${qCount} 條雙語 DSE 題庫`;
        if (startBtn) {
            startBtn.disabled = false;
            applyHeroNameUI();
            startBtn.addEventListener("click", startGame);
        }
        if (lv1DemoBtn && loaded && loaded.save) {
            lv1DemoBtn.classList.remove("hidden");
            lv1DemoBtn.addEventListener("click", () => {
                try {
                    const u = new URL(window.location.href);
                    u.searchParams.set("fresh", "1");
                    window.location.href = u.toString();
                } catch (_) {
                    window.location.search = "?fresh=1";
                }
            });
        }
        if (resetDemoBtn && loaded && loaded.save) {
            resetDemoBtn.classList.remove("hidden");
            resetDemoBtn.addEventListener("click", () => {
                if (saveSys && saveSys.clearCurrentLocalSave) saveSys.clearCurrentLocalSave();
                window.location.reload();
            });
        }
        requestAnimationFrame(loop);
        } catch (err) {
            if (watchdog) clearTimeout(watchdog);
            console.error("[DSEQuest.boot]", err);
            showLoadError("啟動失敗：" + ((err && err.message) || "未知錯誤") + "。請按重試或切換低效能模式。");
        }
    }

    function startGame() {
        if (started) return;
        started = true;
        DQ.SFX.unlock();
        DQ.SFX.chime();
        const startZone = world ? world.getCurrentZone() : "zone1";
        if (document.body) document.body.dataset.zone = startZone;
        DQ.SFX.startBGM(startZone);
        if (DQ.SFX.startAmbient) DQ.SFX.startAmbient(startZone);
        scheduleAdjacentPreload(startZone);
        if (combat && combat.setSpawnGrace) combat.setSpawnGrace(5.0);
        titleOverlay.classList.add("hidden");
        hud.classList.remove("hidden");
        applyTouchHud(touchHudVisible);
        updateInputLock();
        showZoneToast(DQ.ZONES.zone1);
        const tutNow = rpg && rpg.getTutorialStep ? rpg.getTutorialStep() : 4;
        if (startZone === "zone1" && tutNow === 0 && camCtrl && camCtrl.snapBehind && player) {
            camCtrl.snapBehind(player.getYaw(), player.pos);
            showActionFeedback("🎯 第一步：上前按 J 斬擊「教學史萊姆」2 下 → 再按 F 數學破防！", 4600);
        }
    }

    function formatQualityLabel() {
        if (!rSys) return "自動";
        const mode = rSys.getQualityMode ? rSys.getQualityMode() : rSys.getQuality();
        const eff = rSys.getQuality();
        const effLabel = (CFG.QUALITY_PRESETS[eff] || CFG.QUALITY_PRESETS.medium).label.replace(/[（(].*[）)]| · .*$/, "");
        return mode === "auto" ? `自動(${effLabel})` : (CFG.QUALITY_PRESETS[eff] || CFG.QUALITY_PRESETS.medium).label;
    }

    function syncWeaponToolbar() {
        if (!player) return;
        const st = player.getStats();
        document.querySelectorAll("[data-weapon]").forEach((btn) => {
            const id = btn.getAttribute("data-weapon");
            btn.classList.toggle("active", st.weaponId === id);
            btn.style.opacity = st.unlockedWeapons.includes(id) ? "1" : "0.55";
        });
        const shieldBtn = document.getElementById("shield-toggle-btn");
        if (shieldBtn) {
            const sMeta = CFG.SHIELDS && CFG.SHIELDS[st.shieldId];
            shieldBtn.textContent = `🛡️ ${sMeta ? sMeta.name : (st.shieldId === "rect" ? "方" : "圓")}`;
        }
        const styleBtn = document.getElementById("hero-style-btn");
        if (styleBtn && CFG.HERO_STYLES[st.heroStyleId]) styleBtn.textContent = `🎭 ${CFG.HERO_STYLES[st.heroStyleId].name}`;
    }

    function tryUsePotion() {
        if (!player) return;
        const pStats = player.getStats();
        if (pStats.potions <= 0) showActionFeedback("🧪 回血藥水已用完，可按 B 到鐵匠舖購買");
        else if (pStats.hp >= pStats.maxHp) showActionFeedback("❤️ 生命已滿，未消耗藥水");
        else { player.usePotion(); triggerSave(false); }
    }

    function tryUseElixir() {
        if (!player) return;
        const pStats = player.getStats();
        if (pStats.elixirs <= 0) showActionFeedback("⚡ 元氣藥水已用完，可按 B 到鐵匠舖購買");
        else if (pStats.sp >= 100) showActionFeedback("⚡ 數學能量 SP 已滿，未消耗元氣藥水");
        else { player.useElixir(); triggerSave(false); }
    }

    function quickEquipWeapon(wid) {
        if (!player) return;
        const st = player.getStats();
        const itemMeta = DQ.ITEMS && DQ.ITEMS.WEAPONS[wid];
        if (!st.unlockedWeapons.includes(wid)) {
            DQ.SFX.warn();
            showActionFeedback(`🔒 尚未鍛造「${itemMeta ? itemMeta.icon + " " + itemMeta.name : wid}」（${itemMeta ? itemMeta.unlockCost + " G" : ""}），按 B 開鐵匠舖解鎖！`, 2600);
            return;
        }
        if (st.weaponId === wid) return;
        DQ.SFX.equip();
        const spec = player.attachWeapon(wid);
        syncWeaponToolbar();
        triggerSave(false);
        vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), `${itemMeta ? itemMeta.icon : "⚔️"} ${spec.name}${st.weaponLevels[wid] ? " +" + st.weaponLevels[wid] : ""}`, "info");
    }

    function bindToolbar() {
        if (invPotion) invPotion.addEventListener("click", () => { DQ.SFX.unlock(); tryUsePotion(); });
        if (invElixir) invElixir.addEventListener("click", () => { DQ.SFX.unlock(); tryUseElixir(); });
        if (elixirUseBtn) elixirUseBtn.addEventListener("click", () => { DQ.SFX.unlock(); if (menuDrawer) menuDrawer.classList.add("hidden"); tryUseElixir(); });
        document.querySelectorAll("[data-weapon]").forEach((btn) => {
            btn.addEventListener("click", () => {
                DQ.SFX.unlock();
                const id = btn.getAttribute("data-weapon");
                const st = player.getStats();
                if (!st.unlockedWeapons.includes(id)) {
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), "請到「🔨 鐵匠舖」鍛造解鎖！", "info");
                    if (rpg) rpg.openShop("weapons");
                    return;
                }
                DQ.SFX.equip();
                const spec = player.attachWeapon(id);
                syncWeaponToolbar(); triggerSave(false);
                if (spec) vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), `裝備：${spec.name}${st.weaponLevels[id] ? " +" + st.weaponLevels[id] : ""}`, "info");
            });
        });
        if (menuToggleBtn && menuDrawer) {
            menuToggleBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                const willOpen = menuDrawer.classList.contains("hidden");
                menuDrawer.classList.toggle("hidden");
                if (document.body) document.body.classList.toggle("menu-open", willOpen);
                if (willOpen && DQ.SFX.uiClick) DQ.SFX.uiClick();
                else if (!willOpen && DQ.SFX.uiClose) DQ.SFX.uiClose();
            });
        }
        const mapBtn = document.getElementById("map-open-btn");
        if (mapBtn) mapBtn.addEventListener("click", () => { DQ.SFX.unlock(); if (DQ.SFX.uiClick) DQ.SFX.uiClick(); if (menuDrawer) menuDrawer.classList.add("hidden"); openWorldMap(); });

        const signBtn = document.getElementById("sign-open-btn");
        if (signBtn) {
            signBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                if (menuDrawer) menuDrawer.classList.add("hidden");
                if (!social) return;
                social.openSignComposer(player.pos, () => { signOpen = true; updateInputLock(); }, () => { signOpen = false; updateInputLock(); });
            });
        }
        const sClose = document.getElementById("sign-close-btn");
        if (sClose) sClose.addEventListener("click", () => { signOpen = false; updateInputLock(); });

        const shopBtn = document.getElementById("shop-open-btn");
        if (shopBtn) shopBtn.addEventListener("click", () => { DQ.SFX.unlock(); if (DQ.SFX.uiClick) DQ.SFX.uiClick(); if (menuDrawer) menuDrawer.classList.add("hidden"); if (rpg) rpg.openShop("weapons"); });

        const statsBtn = document.getElementById("stats-open-btn");
        if (statsBtn) statsBtn.addEventListener("click", () => { DQ.SFX.unlock(); if (DQ.SFX.uiClick) DQ.SFX.uiClick(); if (menuDrawer) menuDrawer.classList.add("hidden"); openStatsModal("progress"); });

        // 全域快捷鍵：M 地圖 / B 鐵匠 / N 戰績 / Esc 關閉彈窗（不誤關戰鬥答題）
        window.addEventListener("keydown", (e) => {
            if (!started || switchingZone || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
            const tag = (document.activeElement && document.activeElement.tagName) || "";
            const inInput = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || renameOpen;
            if (e.code === "Escape") {
                if (quiz && quiz.isOpen()) {
                    if (quiz.isReviewOpen && quiz.isReviewOpen()) { e.preventDefault(); quiz.cancelReview(); }
                    return;
                }
                if (statsOpen) { e.preventDefault(); closeStatsModal(); return; }
                if (mapOpen) { e.preventDefault(); mapOpen = false; if (mapModal) mapModal.classList.add("hidden"); updateInputLock(); return; }
                if (renameOpen) { e.preventDefault(); renameOpen = false; if (renameModal) renameModal.classList.add("hidden"); updateInputLock(); return; }
                if (signOpen) { e.preventDefault(); signOpen = false; const sm = document.getElementById("sign-modal"); if (sm) sm.classList.add("hidden"); updateInputLock(); return; }
                if (victoryOpen) { e.preventDefault(); victoryOpen = false; if (victoryModal) victoryModal.classList.add("hidden"); updateInputLock(); return; }
                if (defeatOpen) { e.preventDefault(); closeDefeatModal(false); return; }
                if (rpg && rpg.isModalOpen()) { e.preventDefault(); rpg.closeAllModals(); return; }
                if (menuDrawer && !menuDrawer.classList.contains("hidden")) { e.preventDefault(); menuDrawer.classList.add("hidden"); }
                return;
            }
            if (inInput) return;
            if (e.code === "KeyM") {
                e.preventDefault();
                if (mapOpen) { mapOpen = false; if (mapModal) mapModal.classList.add("hidden"); updateInputLock(); }
                else if (!isAnyModalOpen()) { if (menuDrawer) menuDrawer.classList.add("hidden"); openWorldMap(); }
            } else if (e.code === "KeyB") {
                e.preventDefault();
                if (rpg && rpg.isModalOpen()) rpg.closeAllModals();
                else if (!isAnyModalOpen()) { if (menuDrawer) menuDrawer.classList.add("hidden"); if (rpg) rpg.openShop("weapons"); }
            } else if (e.code === "KeyN") {
                e.preventDefault();
                if (statsOpen) closeStatsModal();
                else if (!isAnyModalOpen()) { if (menuDrawer) menuDrawer.classList.add("hidden"); openStatsModal("topics"); }
            } else if (!isAnyModalOpen()) {
                if (e.code === "Digit1") { e.preventDefault(); quickEquipWeapon("sword"); }
                else if (e.code === "Digit2") { e.preventDefault(); quickEquipWeapon("spear"); }
                else if (e.code === "Digit3") { e.preventDefault(); quickEquipWeapon("bow"); }
                else if (e.code === "Digit4") { e.preventDefault(); quickEquipWeapon("axe"); }
                else if (e.code === "Digit5") { e.preventDefault(); quickEquipWeapon("claymore"); }
                else if (e.code === "Digit6") {
                    e.preventDefault();
                    cycleShield(false);
                }
            }
        });

        const saveBtn = document.getElementById("save-now-btn");
        if (saveBtn) {
            saveBtn.addEventListener("click", async () => {
                DQ.SFX.unlock(); DQ.SFX.equip();
                const isC = saveSys && saveSys.getSessionInfo().isCloud;
                const res = await triggerSave(true);
                showActionFeedback(res && res.ok && isC ? "☁️ 已成功同步至 Google 雲端！" : isC ? "⚠️ 雲端同步失敗，已先保留於本機" : "💾 已儲存於本機裝置");
            });
        }

        const renameBtn = document.getElementById("rename-hero-btn");
        if (renameBtn && renameModal && renameInput) {
            renameBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                if (menuDrawer) menuDrawer.classList.add("hidden");
                renameInput.value = DQ.getCustomHeroName ? DQ.getCustomHeroName() : "";
                renameModal.classList.remove("hidden");
                renameOpen = true;
                updateInputLock();
                setTimeout(() => { try { renameInput.focus(); } catch (_) {} }, 40);
            });
        }
        if (renameCancelBtn && renameModal) {
            renameCancelBtn.addEventListener("click", () => {
                renameModal.classList.add("hidden");
                renameOpen = false;
                updateInputLock();
            });
        }
        if (renameSaveBtn && renameModal && renameInput) {
            renameSaveBtn.addEventListener("click", () => {
                if (DQ.setHeroName) DQ.setHeroName(renameInput.value, true);
                applyHeroNameUI();
                triggerSave(false);
                renameModal.classList.add("hidden");
                renameOpen = false;
                updateInputLock();
                showActionFeedback(`✏️ 主角已改名為「${DQ.getHeroShortName ? DQ.getHeroShortName() : "柏霖"}」`);
            });
        }

        const styleBtn = document.getElementById("hero-style-btn");
        if (styleBtn) {
            styleBtn.addEventListener("click", () => {
                DQ.SFX.unlock(); DQ.SFX.equip();
                if (menuDrawer) menuDrawer.classList.add("hidden");
                if (rpg) rpg.openShop("styles");
            });
        }

        const bgmBtn = document.getElementById("bgm-btn");
        if (bgmBtn) {
            bgmBtn.textContent = (DQ.SFX.isBgmMuted && DQ.SFX.isBgmMuted()) ? "🎵 音樂:關" : "🎵 音樂";
            bgmBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                if (DQ.SFX.uiClick) DQ.SFX.uiClick();
                const muted = DQ.SFX.toggleBGM();
                bgmBtn.textContent = muted ? "🎵 音樂:關" : "🎵 音樂";
            });
        }

        const SHIELD_ORDER = ["round", "rect", "celtic"];
        function cycleShield(openShopIfLocked) {
            if (!player) return;
            const st = player.getStats();
            const unlockedList = SHIELD_ORDER.filter((id) => st.unlockedShields.includes(id));
            if (unlockedList.length <= 1) {
                const lockedNext = SHIELD_ORDER.find((id) => !st.unlockedShields.includes(id)) || "rect";
                const meta = DQ.ITEMS && DQ.ITEMS.SHIELDS[lockedNext];
                if (openShopIfLocked) {
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), `請到「🔨 鐵匠舖」鍛造${meta ? meta.name : "新盾牌"}！`, "info");
                    if (rpg) rpg.openShop("shields");
                } else {
                    DQ.SFX.warn();
                    showActionFeedback(`🔒 尚未鍛造「${meta ? meta.icon + " " + meta.name : lockedNext}」（${meta ? meta.unlockCost + " G" : ""}），按 B 開鐵匠舖解鎖！`, 2600);
                }
                return;
            }
            const curIdx = unlockedList.indexOf(st.shieldId);
            const next = unlockedList[(curIdx + 1) % unlockedList.length];
            const nextMeta = DQ.ITEMS && DQ.ITEMS.SHIELDS[next];
            DQ.SFX.equip(); player.attachShield(next); syncWeaponToolbar(); triggerSave(false);
            showActionFeedback(`🛡️ 已切換：${nextMeta ? nextMeta.name : next}`, 1800);
        }

        const shieldBtn = document.getElementById("shield-toggle-btn");
        if (shieldBtn) {
            shieldBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                cycleShield(true);
            });
        }

        const qBtn = document.getElementById("quality-btn");
        if (rSys.setAutoDowngradeCallback) {
            rSys.setAutoDowngradeCallback((np) => {
                if (world && world.applyVisualQuality) world.applyVisualQuality(np.key);
                if (vfx && vfx.setParticleScale) vfx.setParticleScale(np.particleScale);
                if (qBtn) qBtn.textContent = `畫質：${formatQualityLabel()}`;
                showActionFeedback(`⚡ 自動調降至「${np.label}」以保持流暢`, 2600);
            });
        }
        if (qBtn) {
            qBtn.textContent = `畫質：${formatQualityLabel()}`;
            qBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                if (DQ.SFX.uiClick) DQ.SFX.uiClick();
                const order = CFG.QUALITY_ORDER;
                const curMode = rSys.getQualityMode ? rSys.getQualityMode() : rSys.getQuality();
                const nextMode = order[(order.indexOf(curMode) + 1) % order.length];
                const preset = rSys.applyQuality(nextMode);
                if (world.applyVisualQuality) world.applyVisualQuality(preset.key);
                else world.buildGrass(preset.grassCount);
                if (vfx && vfx.setParticleScale) vfx.setParticleScale(preset.particleScale);
                qBtn.textContent = `畫質：${formatQualityLabel()}`;
                if (perfBadge && showPerf) perfBadge.textContent = `📊 ${perfLastFps || "--"} FPS · ${formatQualityLabel()}`;
            });
        }

        const bgmVolSlider = document.getElementById("bgm-volume-slider");
        if (bgmVolSlider && DQ.SFX && DQ.SFX.getBgmVolume) {
            bgmVolSlider.value = String(Math.round(DQ.SFX.getBgmVolume() * 100));
            bgmVolSlider.addEventListener("input", () => {
                DQ.SFX.unlock();
                if (DQ.SFX.setBgmVolume) DQ.SFX.setBgmVolume(Number(bgmVolSlider.value) / 100);
            });
        }
        const sfxVolSlider = document.getElementById("sfx-volume-slider");
        if (sfxVolSlider && DQ.SFX && DQ.SFX.getSfxVolume) {
            sfxVolSlider.value = String(Math.round(DQ.SFX.getSfxVolume() * 100));
            sfxVolSlider.addEventListener("input", () => {
                DQ.SFX.unlock();
                if (DQ.SFX.setSfxVolume) DQ.SFX.setSfxVolume(Number(sfxVolSlider.value) / 100);
            });
            sfxVolSlider.addEventListener("change", () => {
                DQ.SFX.unlock();
                if (DQ.SFX.uiClick) DQ.SFX.uiClick();
            });
        }

        const camResetBtn = document.getElementById("cam-reset-btn");
        if (camResetBtn) {
            camResetBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                if (DQ.SFX.uiClick) DQ.SFX.uiClick();
                if (menuDrawer) menuDrawer.classList.add("hidden");
                if (camCtrl && camCtrl.snapBehind && player) {
                    camCtrl.snapBehind(player.getYaw(), player.pos);
                    showActionFeedback("🎥 鏡頭已回正主角後方", 1400);
                }
            });
        }

        const perfToggleBtn = document.getElementById("perf-toggle-btn");
        function syncPerfUI() {
            if (perfBadge) perfBadge.classList.toggle("hidden", !showPerf);
            if (perfToggleBtn) perfToggleBtn.textContent = `📊 FPS：${showPerf ? "開" : "關"}`;
        }
        syncPerfUI();
        if (perfToggleBtn) {
            perfToggleBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                if (DQ.SFX.uiClick) DQ.SFX.uiClick();
                showPerf = !showPerf;
                perfFrames = 0; perfElapsed = 0;
                syncPerfUI();
            });
        }

        const touchToggleBtn = document.getElementById("touch-toggle-btn");
        if (touchToggleBtn) {
            touchToggleBtn.textContent = `📱 觸控掣：${touchHudVisible ? "開" : "關"}`;
            touchToggleBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                if (DQ.SFX.uiClick) DQ.SFX.uiClick();
                applyTouchHud(!touchHudVisible);
            });
        }

        // 升級 #5：偵測窄屏／寬屏切換時提供一鍵提示開關觸控掣
        const touchSuggest = document.getElementById("touch-suggest-banner");
        const touchSuggestBtn = document.getElementById("touch-suggest-btn");
        const touchSuggestClose = document.getElementById("touch-suggest-close");
        let touchSuggestTimer = null;
        let lastSuggestState = null;
        function hideTouchSuggest() {
            if (touchSuggestTimer) { clearTimeout(touchSuggestTimer); touchSuggestTimer = null; }
            if (touchSuggest) touchSuggest.classList.add("hidden");
        }
        function checkViewportTouchSuggest() {
            if (!started || !touchSuggest || !touchSuggestBtn) return;
            const w = window.innerWidth || 1024;
            const isNarrow = w <= 820;
            const isWide = w >= 960;
            const isCoarse = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
            let nextAction = null;
            if (isNarrow && !touchHudVisible) nextAction = "show";
            else if (isWide && touchHudVisible && !isCoarse) nextAction = "hide";
            if (!nextAction) {
                hideTouchSuggest();
                lastSuggestState = null;
                return;
            }
            if (lastSuggestState === nextAction) return;
            lastSuggestState = nextAction;
            touchSuggestBtn.textContent = nextAction === "show"
                ? "📱 偵測到窄屏 · 一鍵開啟觸控掣"
                : "🖥️ 偵測到寬屏 · 隱藏觸控掣";
            touchSuggestBtn.onclick = () => {
                DQ.SFX.unlock();
                if (DQ.SFX.uiClick) DQ.SFX.uiClick();
                applyTouchHud(nextAction === "show");
                hideTouchSuggest();
            };
            touchSuggest.classList.remove("hidden");
            if (touchSuggestTimer) clearTimeout(touchSuggestTimer);
            touchSuggestTimer = setTimeout(hideTouchSuggest, 7000);
        }
        if (touchSuggestClose) touchSuggestClose.addEventListener("click", hideTouchSuggest);
        let resizeSuggestTimer = null;
        const onViewportCheck = () => {
            if (resizeSuggestTimer) clearTimeout(resizeSuggestTimer);
            resizeSuggestTimer = setTimeout(checkViewportTouchSuggest, 250);
        };
        window.addEventListener("resize", onViewportCheck);
        window.addEventListener("orientationchange", onViewportCheck);

        const mBtn = document.getElementById("mute-btn");
        if (mBtn) {
            mBtn.textContent = (DQ.SFX.isMuted && DQ.SFX.isMuted()) ? "🔇 靜音" : "🔊 音效";
            mBtn.addEventListener("click", () => { DQ.SFX.unlock(); mBtn.textContent = DQ.SFX.toggleMute() ? "🔇 靜音" : "🔊 音效"; if (!DQ.SFX.isMuted() && DQ.SFX.uiClick) DQ.SFX.uiClick(); });
        }

        const shakeBtn = document.getElementById("shake-toggle-btn");
        if (shakeBtn && vfx && vfx.isShakeEnabled && vfx.setShakeEnabled) {
            const syncShake = () => { shakeBtn.textContent = `📳 震動：${vfx.isShakeEnabled() ? "開" : "關"}`; };
            syncShake();
            shakeBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                if (DQ.SFX.uiClick) DQ.SFX.uiClick();
                vfx.setShakeEnabled(!vfx.isShakeEnabled());
                syncShake();
            });
        }
    }

    function compassDir(dx, dz) {
        const ang = Math.atan2(dx, -dz) * (180 / Math.PI);
        if (ang >= -22.5 && ang < 22.5) return "↑北";
        if (ang >= 22.5 && ang < 67.5) return "↗東北";
        if (ang >= 67.5 && ang < 112.5) return "→東";
        if (ang >= 112.5 && ang < 157.5) return "↘東南";
        if (ang >= 157.5 || ang < -157.5) return "↓南";
        if (ang >= -157.5 && ang < -112.5) return "↙西南";
        if (ang >= -112.5 && ang < -67.5) return "←西";
        return "↖西北";
    }

    function getActiveObjective() {
        if (!world || !rpg || !player) return null;
        const zId = world.getCurrentZone();
        const zCfg = DQ.ZONES[zId] || DQ.ZONES.zone1;
        const gotBadges = rpg.getBadges();
        const st = rpg.exportState();
        const opened = st.chestsOpened || [];
        const defeated = st.bossesDefeated || [];
        const exp = rpg.getZoneExploration ? rpg.getZoneExploration() : { opened: 0, total: 0 };
        const expTag = exp.total > 0 ? ` ｜ 🎁${exp.opened}/${exp.total}` : "";

        // 首 5 分鐘線性新手引導（Zone 1 step 0–3）
        const tutStep = rpg.getTutorialStep ? rpg.getTutorialStep() : 4;
        if (zId === "zone1" && tutStep < 4) {
            const tutSlime = combat && combat.enemies.find((e) => e.tpl.id === "tutorial_slime" && e.alive);
            if (tutStep === 0 && tutSlime) {
                const d = Math.round(Math.hypot(tutSlime.x - player.pos.x, tutSlime.z - player.pos.z));
                return { text: `① 新手 1/4：按 J / 斬 擊中教學史萊姆 2 下 · ${compassDir(tutSlime.x - player.pos.x, tutSlime.z - player.pos.z)} ${d}m`, targetX: tutSlime.x, targetZ: tutSlime.z };
            }
            if (tutStep === 1 && tutSlime) {
                const d = Math.round(Math.hypot(tutSlime.x - player.pos.x, tutSlime.z - player.pos.z));
                return { text: `② 新手 2/4：按 F / ✨破防 答 1 題觸發 Simon 減速！ · ${d}m`, targetX: tutSlime.x, targetZ: tutSlime.z };
            }
            if (tutStep === 2) {
                const sc = rpg.chests.find((c) => c.id === "starter_chest" && !opened.includes(c.id));
                if (sc) {
                    const d = Math.max(0, Math.round(Math.hypot(sc.x - player.pos.x, sc.z - player.pos.z) - 1.3));
                    return { text: `③ 新手 3/4：行近按 E 開啟新手補給寶箱 · ${compassDir(sc.x - player.pos.x, sc.z - player.pos.z)} ${d}m`, targetX: sc.x, targetZ: sc.z };
                }
            }
            if (tutStep === 3) {
                const bs = rpg.npcs.find((n) => n.id === "blacksmith");
                const bx = bs ? bs.x : 6, bz = bs ? bs.z : 14.2;
                const d = Math.round(Math.hypot(bx - player.pos.x, bz - player.pos.z));
                return { text: `④ 新手 4/4：搵「🔨 鐵匠Nathan」或按右上🔨強化武器 · ${d}m`, targetX: bx, targetZ: bz };
            }
        }

        if (zId === "zone5") {
            if (rpg.hasClearedCitadel() && gotBadges.length >= 4) return { text: "👑 已全破五大王國！自由探索與挑戰世界王！", targetX: null, targetZ: null };
            if (rpg.hasClearedCitadel() && gotBadges.length < 4) return { text: `🔑 封測已試破魔龍（正式全破尚缺 ${4 - gotBadges.length} 枚徽章）`, targetX: null, targetZ: null };
            const guardians = combat ? combat.enemies.filter((e) => e.tpl.citadelGuardian && e.alive) : [];
            if (guardians.length > 0 && !(world.isCitadelSealOpen && world.isCitadelSealOpen())) {
                const g0 = guardians[0];
                const d = Math.round(Math.hypot(g0.x - player.pos.x, g0.z - player.pos.z));
                return { text: `🛡️ 擊敗城橋雙護法解除紫色封印（剩 ${guardians.length}/2） · ${compassDir(g0.x - player.pos.x, g0.z - player.pos.z)} ${d}m`, targetX: g0.x, targetZ: g0.z };
            }
            const dragon = combat && combat.enemies.find((e) => e.tpl.id === "dragon_final" && e.alive);
            if (dragon) {
                const d = Math.round(Math.hypot(dragon.x - player.pos.x, dragon.z - player.pos.z));
                return { text: `🐉 擊敗「終極 DSE 魔龍」 · ${compassDir(dragon.x - player.pos.x, dragon.z - player.pos.z)} ${d}m`, targetX: dragon.x, targetZ: dragon.z };
            }
            return { text: "🎯 沿浮空石橋北進迎戰終極魔龍！", targetX: 0, targetZ: -38 };
        }
        if (zCfg.bossId && !defeated.includes(zCfg.bossId)) {
            const boss = combat && combat.enemies.find((e) => e.tpl.id === zCfg.bossId && e.alive);
            const bx = boss ? boss.x : zCfg.shrinePos.x;
            const bz = boss ? boss.z : zCfg.shrinePos.z;
            const d = Math.round(Math.hypot(bx - player.pos.x, bz - player.pos.z));
            return { text: `🎯 擊敗「${zCfg.bossName}」 · ${compassDir(bx - player.pos.x, bz - player.pos.z)} ${d}m${expTag}`, targetX: bx, targetZ: bz };
        }
        const goldChest = rpg.chests.find((c) => c.requireBoss === zCfg.bossId && !opened.includes(c.id));
        if (goldChest) {
            const d = Math.round(Math.hypot(goldChest.x - player.pos.x, goldChest.z - player.pos.z));
            return { text: `🎁 開啟黃金寶箱領取額外獎勵 · ${compassDir(goldChest.x - player.pos.x, goldChest.z - player.pos.z)} ${d}m${expTag}`, targetX: goldChest.x, targetZ: goldChest.z };
        }
        if (gotBadges.length >= 4 && !rpg.hasClearedCitadel()) {
            return { text: `🗺️ 按「地圖」前往終極 5** 魔王城！${expTag}`, targetX: null, targetZ: null };
        }
        return { text: `🗺️ 本區徽章已獲！按「地圖」前往下一王國 (${gotBadges.length}/4)${expTag}`, targetX: null, targetZ: null };
    }

    function drawMinimap() {
        if (!minimapCtx || !player) return;
        const W = minimapCanvas.width, H = minimapCanvas.height, cx = W / 2, cy = H / 2, scale = 0.72;
        const zId = world.getCurrentZone();
        const zCfg = DQ.ZONES[zId] || DQ.ZONES.zone1;

        minimapCtx.clearRect(0, 0, W, H);
        minimapCtx.save();
        minimapCtx.beginPath(); minimapCtx.arc(cx, cy, cx - 2, 0, Math.PI * 2); minimapCtx.clip();
        minimapCtx.fillStyle = zId === "zone2" ? "#6e5128" : zId === "zone3" ? "#3b5e7a" : zId === "zone4" ? "#3d2224" : zId === "zone5" ? "#1e1238" : "#2b5e36";
        minimapCtx.fillRect(0, 0, W, H);

        const toMapX = (wx) => cx + (wx - player.pos.x) * scale;
        const toMapY = (wz) => cy + (wz - player.pos.z) * scale;

        const mm = world.getMinimapMeta ? world.getMinimapMeta() : { kind: "stream" };
        if (mm.kind === "stream") {
            minimapCtx.strokeStyle = "#38bfe8";
            minimapCtx.lineWidth = 6;
            minimapCtx.beginPath();
            for (let x = -80; x <= 80; x += 6) {
                const mx = toMapX(x), my = toMapY(world.getStreamZ(x));
                if (x === -80) minimapCtx.moveTo(mx, my); else minimapCtx.lineTo(mx, my);
            }
            minimapCtx.stroke();
        } else if (mm.kind === "oasis") {
            if (mm.oasis) {
                minimapCtx.fillStyle = "#22a6a6";
                minimapCtx.beginPath();
                minimapCtx.arc(toMapX(mm.oasis.x), toMapY(mm.oasis.z), mm.oasis.r * scale, 0, Math.PI * 2);
                minimapCtx.fill();
            }
            if (mm.colosseum) {
                minimapCtx.strokeStyle = "#d9b36c";
                minimapCtx.lineWidth = 4;
                minimapCtx.beginPath();
                minimapCtx.arc(toMapX(mm.colosseum.x), toMapY(mm.colosseum.z), mm.colosseum.r * scale, 0, Math.PI * 2);
                minimapCtx.stroke();
            }
        } else if (mm.kind === "ice_lake" && mm.lake) {
            minimapCtx.fillStyle = "#67e8f9";
            minimapCtx.beginPath();
            minimapCtx.ellipse(toMapX(mm.lake.x), toMapY(mm.lake.z), mm.lake.rx * scale, mm.lake.rz * scale, 0, 0, Math.PI * 2);
            minimapCtx.fill();
            minimapCtx.fillStyle = "#f1f5f9";
            minimapCtx.beginPath();
            minimapCtx.arc(toMapX(mm.lake.x), toMapY(mm.lake.z), 3.6 * scale, 0, Math.PI * 2);
            minimapCtx.fill();
        } else if (mm.kind === "lava_moat" && mm.caldera) {
            const cc = mm.caldera;
            minimapCtx.strokeStyle = "#ff4d1a";
            minimapCtx.lineWidth = (cc.outerR - cc.innerR) * scale;
            minimapCtx.beginPath();
            minimapCtx.arc(toMapX(cc.x), toMapY(cc.z), ((cc.innerR + cc.outerR) * 0.5) * scale, 0, Math.PI * 2);
            minimapCtx.stroke();
            // 3 座石橋標記（西 / 東 / 南）
            minimapCtx.fillStyle = "#a8a29e";
            minimapCtx.fillRect(toMapX(-32), toMapY(1.5), 14 * scale, 5 * scale);
            minimapCtx.fillRect(toMapX(18), toMapY(1.5), 14 * scale, 5 * scale);
            minimapCtx.fillRect(toMapX(-2.5), toMapY(20), 5 * scale, 16 * scale);
        }
        minimapCtx.fillStyle = "#38e8ff";
        minimapCtx.beginPath(); minimapCtx.arc(toMapX(zCfg.shrinePos.x), toMapY(zCfg.shrinePos.z), 4.5, 0, Math.PI * 2); minimapCtx.fill();

        const cfPos = world.getCampfirePos && world.getCampfirePos();
        if (cfPos) {
            minimapCtx.fillStyle = "#fb923c";
            minimapCtx.beginPath(); minimapCtx.arc(toMapX(cfPos.x), toMapY(cfPos.z), 2.8, 0, Math.PI * 2); minimapCtx.fill();
        }

        if (social) {
            minimapCtx.fillStyle = "#67e8f9";
            social.getSigns().forEach((s) => {
                minimapCtx.fillRect(toMapX(s.x) - 1.5, toMapY(s.z) - 1.5, 3, 3);
            });
        }
        if (rpg) {
            rpg.npcs.forEach((n) => {
                minimapCtx.fillStyle = n.id === "blacksmith" ? "#ff9f43" : "#fde047";
                minimapCtx.beginPath(); minimapCtx.arc(toMapX(n.x), toMapY(n.z), 2.4, 0, Math.PI * 2); minimapCtx.fill();
            });
            const opened = rpg.exportState().chestsOpened || [];
            rpg.chests.forEach((c) => {
                if (opened.includes(c.id)) return;
                minimapCtx.fillStyle = "#ffd166";
                minimapCtx.fillRect(toMapX(c.x) - 2.25, toMapY(c.z) - 2.25, 4.5, 4.5);
            });
        }
        if (combat) {
            combat.enemies.forEach((e) => {
                if (!e.alive) return;
                minimapCtx.fillStyle = e.tpl.mapColor || "#ff6b6b";
                minimapCtx.beginPath(); minimapCtx.arc(toMapX(e.x), toMapY(e.z), e.tpl.kind === "boss" ? 4.2 : e.tpl.kind === "elite" ? 3.0 : 2.0, 0, Math.PI * 2); minimapCtx.fill();
            });
        }
        const objBeacon = getActiveObjective();
        if (objBeacon && objBeacon.targetX !== null && objBeacon.targetZ !== null) {
            const bx = toMapX(objBeacon.targetX), by = toMapY(objBeacon.targetZ);
            const dx = bx - cx, dy = by - cy, dist = Math.hypot(dx, dy);
            const maxR = cx - 8;
            const px = dist > maxR ? cx + (dx / dist) * maxR : bx;
            const py = dist > maxR ? cy + (dy / dist) * maxR : by;
            const pulse = 5 + Math.sin(performance.now() * 0.008) * 2;
            minimapCtx.strokeStyle = "#fde047";
            minimapCtx.lineWidth = 2;
            minimapCtx.beginPath(); minimapCtx.arc(px, py, pulse, 0, Math.PI * 2); minimapCtx.stroke();
        }
        minimapCtx.translate(cx, cy); minimapCtx.rotate(-player.getYaw() + Math.PI);
        minimapCtx.fillStyle = "#fff";
        minimapCtx.beginPath(); minimapCtx.moveTo(0, -6); minimapCtx.lineTo(4.5, 5); minimapCtx.lineTo(0, 2.5); minimapCtx.lineTo(-4.5, 5); minimapCtx.closePath(); minimapCtx.fill();
        minimapCtx.restore();
    }

    let lastPoiKey = "";

    function refreshCurrentInteract() {
        // P0-3：戰鬥期間停用所有非戰鬥互動提示，避免神廟／寶箱搶畫面
        const inCombat = !!(combat && combat.isInCombat && combat.isInCombat());
        if (inCombat) {
            currentInteract = null;
            return null;
        }
        currentInteract = (rpg ? rpg.findNearestInteractable(player.pos, { inCombat: false, yaw: player.getYaw() }) : null) || (social ? social.findNearestSign(player.pos) : null);
        return currentInteract;
    }

    function updateHUD(dt) {
        if (!started || !player) return;
        const st = player.getStamina();
        const full = st.value >= st.max - 0.5 && !st.exhausted;
        if (stamRing && stamInner) {
            stamRing.classList.toggle("hidden", full);
            if (!full) {
                stamInner.style.strokeDashoffset = String(150.8 * (1 - st.value / st.max));
                stamInner.classList.toggle("low", st.exhausted || st.value < 25);
            }
        }
        const stats = player.getStats();
        const spFill = document.getElementById("sp-fill");
        if (spFill) spFill.style.width = `${Math.round(stats.sp)}%`;
        if (hudLv) hudLv.textContent = `LV ${stats.level}`;
        if (invGold) invGold.innerHTML = `<span class="gold-coin-ic">G</span> ${stats.gold}`;
        if (invPotion) invPotion.textContent = `🧪 ${stats.potions}`;
        if (invElixir) invElixir.textContent = `⚡ ${stats.elixirs}`;
        if (elixirUseBtn) elixirUseBtn.textContent = `⚡ 飲元氣藥水 (${stats.elixirs})`;
        if (invHint) invHint.textContent = `💡 ${stats.hints}`;
        if (heartsRow) {
            // P1-6：心心數量按 HP 百分比四捨五入顯示（例如 54/100 → 3/5 心）
            const totalHearts = Math.max(5, Math.ceil(stats.maxHp / 20));
            const ratio = stats.maxHp > 0 ? stats.hp / stats.maxHp : 0;
            const filled = stats.hp <= 0 ? 0 : Math.max(1, Math.min(totalHearts, Math.round(ratio * totalHearts)));
            heartsRow.textContent = "❤️".repeat(filled) + "🖤".repeat(Math.max(0, totalHearts - filled));
        }
        if (hpNumEl) hpNumEl.textContent = `${stats.hp}/${stats.maxHp}`;
        if (comboHideTimer > 0) {
            comboHideTimer -= dt;
            if (comboHideTimer <= 0 && comboBadge) comboBadge.classList.add("hidden");
        }

        if (questTracker) {
            const obj = getActiveObjective();
            if (obj && !isAnyModalOpen()) {
                questTracker.classList.remove("hidden");
                const prefix = obj.text.split("·")[0];
                if (prefix !== lastObjText) {
                    lastObjText = prefix;
                    questTracker.classList.remove("flash");
                    void questTracker.offsetWidth;
                    questTracker.classList.add("flash");
                }
                questTracker.textContent = questCollapsed ? "🎯 任務 ▾" : obj.text;
            } else {
                questTracker.classList.add("hidden");
            }
            if (questArrowEl && qaDirEl && qaDistEl) {
                const drawerOpen = !!(menuDrawer && !menuDrawer.classList.contains("hidden"));
                if (document.body) document.body.classList.toggle("menu-open", drawerOpen);
                if (obj && obj.targetX !== null && obj.targetZ !== null && !isAnyModalOpen() && !drawerOpen) {
                    const ty = world.getWalkableHeight(obj.targetX, obj.targetZ) + 2.2;
                    arrowProj.set(obj.targetX, ty, obj.targetZ).project(rSys.camera);
                    const winW = window.innerWidth, winH = window.innerHeight;
                    let sx = (arrowProj.x * 0.5 + 0.5) * winW;
                    let sy = (-arrowProj.y * 0.5 + 0.5) * winH;
                    const behind = arrowProj.z > 1;
                    if (behind) { sx = winW - sx; sy = winH - 96; }
                    const pad = 44;
                    const onScreen = !behind && sx >= pad && sx <= winW - pad && sy >= 74 && sy <= winH - 130;
                    const dist = Math.round(Math.hypot(obj.targetX - player.pos.x, obj.targetZ - player.pos.z));
                    if (dist < 6 || onScreen) {
                        questArrowEl.classList.add("hidden");
                    } else {
                        const cx = winW * 0.5, cy = winH * 0.48;
                        const ang = Math.atan2(sy - cy, sx - cx);
                        let rx = Math.max(pad, Math.min(winW - pad, sx));
                        let ry = Math.max(82, Math.min(winH - 140, sy));
                        if (rx < 285 && ry < 228) ry = 228;
                        if (rx > winW - 220 && ry < 215) ry = 215;
                        questArrowEl.style.left = rx + "px";
                        questArrowEl.style.top = ry + "px";
                        qaDirEl.style.transform = `rotate(${ang * 180 / Math.PI}deg)`;
                        qaDistEl.textContent = `${dist}m`;
                        questArrowEl.classList.remove("hidden");
                    }
                } else {
                    questArrowEl.classList.add("hidden");
                }
            }
        }
        const busy = isAnyModalOpen();
        const inCombat = !!(combat && combat.isInCombat && combat.isInCombat());
        const inter = refreshCurrentInteract();
        if (inter && poiBanner && !busy) {
            const key = `${inter.kind}|${inter.title}|${inter.btnLabel}`;
            poiBanner.classList.remove("hidden");
            if (key !== lastPoiKey) {
                lastPoiKey = key;
                poiTitle.textContent = inter.title;
                poiSub.textContent = inter.sub;
            }
            if (poiActionBtn) { poiActionBtn.classList.remove("hidden"); poiActionBtn.textContent = CFG.IS_MOBILE ? `👆 ${inter.btnLabel}` : `E · ${inter.btnLabel}`; }
        } else if (!inCombat) {
            const poi = world.findNearestPOI(player.pos);
            if (poi && poiBanner && !busy) {
                const key = `poi|${poi.title}|${poi.sub}`;
                poiBanner.classList.remove("hidden");
                if (key !== lastPoiKey) {
                    lastPoiKey = key;
                    poiTitle.textContent = poi.title;
                    poiSub.textContent = poi.sub;
                }
                if (poiActionBtn) poiActionBtn.classList.add("hidden");
            } else if (poiBanner) { poiBanner.classList.add("hidden"); lastPoiKey = ""; }
        } else if (poiBanner) {
            poiBanner.classList.add("hidden");
            lastPoiKey = "";
        }
        drawMinimap();
    }

    let titleOrbit = 0;
    let combatBgmHoldTimer = 0;

    function loop(now) {
        requestAnimationFrame(loop);
        const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        if (!world || !player) return;

        vfx.update(rawDt);
        const pausedByModal = isAnyModalOpen() && !(quiz && quiz.isOpen()) ? 0.0 : 1.0;
        const timeScale = vfx.getTimeScale() * (combat ? combat.getTimeScale() : 1.0) * pausedByModal;
        const dt = rawDt * timeScale;

        if (!started) {
            titleOrbit += rawDt * 0.14;
            const r = 24;
            rSys.camera.position.set(Math.sin(titleOrbit) * r, 9.5 + Math.sin(titleOrbit * 1.3) * 1.6, 8 + Math.cos(titleOrbit) * r);
            rSys.camera.lookAt(0, 2.2, -16);
            if (typeof rSys.camera.updateMatrixWorld === "function") rSys.camera.updateMatrixWorld(true);
            if (rSys.camera.matrixWorldInverse && rSys.camera.matrixWorld && typeof rSys.camera.matrixWorldInverse.copy === "function" && typeof rSys.camera.matrixWorldInverse.invert === "function") {
                rSys.camera.matrixWorldInverse.copy(rSys.camera.matrixWorld).invert();
            }
            if (rpg) rpg.update(rawDt);
            if (social) social.update(rawDt);
            world.update(dt, player.pos);
            rSys.updateAtmosphere(rawDt, player.pos);
            if (rSys.render) rSys.render(); else rSys.renderer.render(rSys.scene, rSys.camera);
            return;
        }

        const inp = input.sample();
        if (!isAnyModalOpen()) {
            if (inp.interactJustPressed) {
                const interNow = refreshCurrentInteract();
                if (interNow && rpg) {
                    rpg.interactWith(interNow, () => combat.triggerMathSkill(), () => combat.startBossRematch());
                    refreshCurrentInteract();
                } else {
                    showActionFeedback("💬 附近未有可互動的寶箱或 NPC");
                }
            } else if (inp.mathJustPressed && combat) combat.triggerMathSkill();
            if (inp.lockJustPressed && combat) combat.toggleLock();
            if (inp.camResetJustPressed && camCtrl && camCtrl.snapBehind && player) {
                camCtrl.snapBehind(player.getYaw(), player.pos);
                showActionFeedback("🎥 鏡頭已回正主角後方", 1400);
            }
            if (inp.potionJustPressed) tryUsePotion();
            if (inp.elixirJustPressed) tryUseElixir();

            const locked = combat ? combat.getLocked() : null;
            player.setLockTarget(locked && locked.alive ? { x: locked.x, z: locked.z } : null);
            if (player.setGuideTarget) {
                const guideObj = getActiveObjective();
                player.setGuideTarget(guideObj && typeof guideObj.targetX === "number" ? { x: guideObj.targetX, z: guideObj.targetZ } : null);
            }
            player.update(dt, inp, camCtrl.getYaw());
            // P0-3 嚴格遮擋白名單：NPC 及怪物永遠保持 100% 不透明，不傳入動態遮擋淡化
            const dynOcc = [];
            const combatState = combat ? {
                inCombat: !!(combat.isInCombat && combat.isInCombat()),
                bossActive: !!(combat.isBossEngaged && combat.isBossEngaged())
            } : null;
            camCtrl.update(rawDt, player.pos, player.getYaw(), Math.hypot(inp.moveX, inp.moveY) > 0.1, inp.keyTurn, locked && locked.alive ? { x: locked.x, z: locked.z } : null, dynOcc, combatState);
        }
        input.clearEdges();

        const nearActiveEnemy = !!(combat && combat.enemies && combat.enemies.some((e) => e.alive && (e.hp < e.maxHp || e.shields > 0) && Math.hypot(e.x - player.pos.x, e.z - player.pos.z) < 7.5));
        const inCombatNow = !!(combat && combat.isInCombat && combat.isInCombat()) || nearActiveEnemy;
        if (DQ.SFX && DQ.SFX.setCombatState) {
            if (inCombatNow) {
                combatBgmHoldTimer = 2.4;
                DQ.SFX.setCombatState(true);
            } else if (combatBgmHoldTimer > 0) {
                combatBgmHoldTimer = Math.max(0, combatBgmHoldTimer - rawDt);
                if (combatBgmHoldTimer === 0) DQ.SFX.setCombatState(false);
            }
        }
        if (rpg) rpg.update(rawDt, (!isAnyModalOpen() && currentInteract && currentInteract.interactKey) ? currentInteract.interactKey : null, inCombatNow);
        if (social) social.update(rawDt);
        if (combat) combat.update(dt, rawDt, player.pos);
        world.update(dt, player.pos);
        rSys.updateAtmosphere(rawDt, player.pos);
        if (!isAnyModalOpen() && rSys.updatePerformance) rSys.updatePerformance(rawDt);
        updateHUD(rawDt);
        if (rSys.render) rSys.render(); else rSys.renderer.render(rSys.scene, rSys.camera);
        if (showPerf && perfBadge) {
            perfFrames++;
            perfElapsed += rawDt;
            if (perfElapsed >= 0.5) {
                perfLastFps = Math.round(perfFrames / perfElapsed);
                perfBadge.textContent = `📊 ${perfLastFps} FPS · ${formatQualityLabel()}`;
                perfFrames = 0;
                perfElapsed = 0;
            }
        }
    }

    boot();
})();
