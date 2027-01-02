(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;
    const P = CFG.PATHS;
    const Assets = DQ.Assets;
    const SFX = DQ.SFX;
    const ITEMS = DQ.ITEMS;

    function createRPGSystem(scene, world, player, vfx, callbacks) {
        const cb = callbacks || {};
        const onModalChange = cb.onModalChange || (() => {});
        const onSaveRequest = cb.onSaveRequest || (() => {});
        const onBountyReady = cb.onBountyReady || (() => {});
        const onOpenStats = cb.onOpenStats || null;
        const onStartWeakTrial = cb.onStartWeakTrial || null;
        const onEnterSecretArena = cb.onEnterSecretArena || null;

        const TOPIC_NAME_MAP = {
            alg: "基礎代數", vary: "變分法", poly: "多項式", geo: "平面幾何", mens: "求積法",
            coord: "坐標幾何", quad: "二次函數", log: "指數對數", trig: "三角學",
            ineq: "不等式", seq: "數列", stats: "統計", prob: "概率"
        };

        const BOUNTY_POOL = [
            { id: "kill_3", icon: "⚔️", title: "討伐巡邏", desc: "擊倒任意 3 隻魔物", event: "kill_any", target: 3, reward: { gold: 65, exp: 45 }, rewardLabel: "🪙 65 G · ✨ 45 EXP" },
            { id: "streak_3", icon: "🔥", title: "學霸連勝", desc: "達成連續答對 3 題 DSE 數學題", event: "streak", target: 3, reward: { gold: 85, hints: 1 }, rewardLabel: "🪙 85 G · 💡 提示卡 ×1" },
            { id: "parry_2", icon: "⚡", title: "盾反宗師", desc: "成功觸發 2 次完美盾反（反震或彈射法球）", event: "parry", target: 2, reward: { gold: 90, potions: 1 }, rewardLabel: "🪙 90 G · 🧪 回血藥水 ×1" },
            { id: "ranged_2", icon: "🏹", title: "遠程與長兵試煉", desc: "裝備精靈長弓或草原長矛擊倒 2 隻魔物", event: "ranged_kill", target: 2, reward: { gold: 80, elixirs: 1 }, rewardLabel: "🪙 80 G · ⚡ 元氣藥水 ×1" },
            { id: "link_2", icon: "⏱️", title: "極速破防", desc: "限時內答對觸發 2 次 Simon 減速暴擊", event: "link_time", target: 2, reward: { gold: 95, elixirs: 1 }, rewardLabel: "🪙 95 G · ⚡ 元氣藥水 ×1" },
            { id: "evade_2", icon: "💨", title: "身法試煉", desc: "觸發 2 次完美閃避或跳過首領地面震波", event: "evade", target: 2, reward: { gold: 75, potions: 1 }, rewardLabel: "🪙 75 G · 🧪 回血藥水 ×1" },
            { id: "review_1", icon: "📘", title: "溫故知新", desc: "完成 1 題自主特訓、錯題訂正或摘星試煉並答對", event: "study_ok", target: 1, reward: { gold: 60, hints: 1 }, rewardLabel: "🪙 60 G · 💡 提示卡 ×1" },
            { id: "elite_1", icon: "👹", title: "強敵獵人", desc: "擊倒 1 隻護盾精英或王國首領", event: "elite_kill", target: 1, reward: { gold: 110, exp: 60, hints: 1 }, rewardLabel: "🪙 110 G · ✨ 60 EXP · 💡×1" }
        ];
        const ALL_13_TOPICS = ["alg", "vary", "poly", "geo", "mens", "coord", "quad", "log", "trig", "ineq", "seq", "stats", "prob"];
        const RANK_WEIGHT = { S: 4, A: 3, B: 2, C: 1 };
        const TRIAL_RANK_MULT = { S: 1.3, A: 1.1, B: 1.0, C: 0.3 };

        const group = new THREE.Group();
        scene.add(group);

        let badges = [];
        let chestsOpened = [];
        let npcGifts = [];
        let bossesDefeated = [];
        const sessionKillsByType = {};
        let clearedCitadel = false;
        let currentZoneId = "zone1";
        let previewStyleId = null;
        let savedStyleBeforePreview = null;
        // ===== 獨立全身 3D 造型預覽窗（唔受世界鏡頭／牆身遮擋，直屏橫屏皆清晰） =====
        let studioState = null;

        function stopStyleStudio() {
            if (!studioState) return;
            if (studioState.rafId) {
                cancelAnimationFrame(studioState.rafId);
                studioState.rafId = 0;
            }
            studioState.active = false;
        }

        function mountStyleStudio(container, styleId) {
            if (!container || typeof THREE === "undefined" || typeof THREE.WebGLRenderer !== "function") return;
            try {
                if (!studioState) {
                    const canvas = document.createElement("canvas");
                    canvas.className = "style-studio-canvas";
                    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "low-power" });
                    if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
                    renderer.setPixelRatio(Math.min((typeof window !== "undefined" && window.devicePixelRatio) || 1, 2));

                    const sc = new THREE.Scene();
                    sc.background = new THREE.Color(0x16233d);
                    sc.add(new THREE.HemisphereLight(0xd8ecff, 0x26324d, 1.05));
                    const keyL = new THREE.DirectionalLight(0xfff1d6, 1.35);
                    keyL.position.set(2.8, 4.5, 4.2);
                    sc.add(keyL);
                    const rimL = new THREE.DirectionalLight(0x67e8f9, 0.85);
                    rimL.position.set(-3.0, 2.5, -2.5);
                    sc.add(rimL);

                    const plinth = new THREE.Mesh(
                        new THREE.CircleGeometry(1.18, 32).rotateX(-Math.PI / 2),
                        new THREE.MeshStandardMaterial({ color: 0x223354, roughness: 0.72, metalness: 0.15 })
                    );
                    sc.add(plinth);
                    const pRing = new THREE.Mesh(
                        new THREE.RingGeometry(1.06, 1.16, 36).rotateX(-Math.PI / 2),
                        new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.65, side: THREE.DoubleSide })
                    );
                    pRing.position.y = 0.01;
                    sc.add(pRing);

                    const cam = new THREE.PerspectiveCamera(34, 1.45, 0.1, 20);
                    cam.position.set(0, 1.24, 4.25);
                    cam.lookAt(0, 0.98, 0);

                    const holder = new THREE.Group();
                    sc.add(holder);

                    let dragging = false;
                    let lastX = 0;
                    canvas.addEventListener("pointerdown", (ev) => {
                        dragging = true;
                        lastX = ev.clientX;
                        if (studioState) studioState.autoSpin = false;
                    });
                    if (typeof window !== "undefined") {
                        window.addEventListener("pointerup", () => { dragging = false; });
                        window.addEventListener("pointermove", (ev) => {
                            if (!dragging || !studioState || !studioState.active) return;
                            const dx = ev.clientX - lastX;
                            lastX = ev.clientX;
                            studioState.yaw += dx * 0.014;
                        });
                    }

                    studioState = {
                        canvas, renderer, scene: sc, camera: cam, holder,
                        rafId: 0, active: false, yaw: 0.28, autoSpin: true, loadedId: null
                    };
                }

                if (studioState.canvas.parentNode !== container) {
                    container.appendChild(studioState.canvas);
                }

                const w = Math.max(220, container.clientWidth || 320);
                const h = Math.max(180, container.clientHeight || 225);
                studioState.renderer.setSize(w, h, false);
                studioState.camera.aspect = w / h;
                studioState.camera.updateProjectionMatrix();

                const spec = (DQ.CONFIG && DQ.CONFIG.HERO_STYLES && DQ.CONFIG.HERO_STYLES[styleId]) ||
                    (DQ.CONFIG && DQ.CONFIG.HERO_STYLES && DQ.CONFIG.HERO_STYLES.simon);
                if (spec && studioState.loadedId !== spec.id) {
                    while (studioState.holder.children.length > 0) {
                        studioState.holder.remove(studioState.holder.children[0]);
                    }
                    const rig = Assets.cloneSkinned(DQ.CONFIG.PATHS.HERO + spec.file, { rimLight: true });
                    if (rig && rig.scene) {
                        if (DQ.Player && DQ.Player.applyIdlePose) DQ.Player.applyIdlePose(rig.scene);
                        const norm = Assets.normalizeToGround(rig.scene, 1.88, 0);
                        studioState.holder.add(norm);
                        let handR = null, handL = null;
                        rig.scene.traverse((o) => {
                            const k = DQ.Player && DQ.Player.normBoneName ? DQ.Player.normBoneName(o.name) : String(o.name || "").toLowerCase();
                            if (k === "handslotr") handR = o;
                            else if (k === "handslotl") handL = o;
                        });
                        const stNow = player && player.getStats ? player.getStats() : null;
                        if (stNow && DQ.CONFIG.WEAPONS && handR) {
                            const wSpec = DQ.CONFIG.WEAPONS[stNow.weaponId] || DQ.CONFIG.WEAPONS.sword;
                            const wRaw = Assets.cloneStatic((wSpec.fromHero ? DQ.CONFIG.PATHS.HERO : DQ.CONFIG.PATHS.CHAR) + wSpec.file);
                            if (wRaw) {
                                wRaw.scale.setScalar(wSpec.scale || 1);
                                handR.add(wRaw);
                            }
                        }
                        if (stNow && DQ.CONFIG.SHIELDS && handL) {
                            const sSpec = DQ.CONFIG.SHIELDS[stNow.shieldId] || DQ.CONFIG.SHIELDS.round;
                            const sRaw = Assets.cloneStatic((sSpec.fromHero ? DQ.CONFIG.PATHS.HERO : DQ.CONFIG.PATHS.CHAR) + sSpec.file);
                            if (sRaw) {
                                sRaw.scale.setScalar(sSpec.scale || 1);
                                sRaw.position.set(0, 0.02, 0.14);
                                handL.add(sRaw);
                            }
                        }
                    }
                    studioState.loadedId = spec.id;
                    studioState.autoSpin = true;
                }

                studioState.active = true;
                if (!studioState.rafId) {
                    const loop = () => {
                        if (!studioState || !studioState.active) {
                            if (studioState) studioState.rafId = 0;
                            return;
                        }
                        studioState.rafId = requestAnimationFrame(loop);
                        if (studioState.autoSpin) studioState.yaw += 0.008;
                        studioState.holder.rotation.y = studioState.yaw;
                        const cw = Math.max(220, container.clientWidth || 320);
                        const ch = Math.max(180, container.clientHeight || 225);
                        if (studioState.canvas.width !== cw || studioState.canvas.height !== ch) {
                            studioState.renderer.setSize(cw, ch, false);
                            studioState.camera.aspect = cw / ch;
                            studioState.camera.updateProjectionMatrix();
                        }
                        studioState.renderer.render(studioState.scene, studioState.camera);
                    };
                    studioState.rafId = requestAnimationFrame(loop);
                }
            } catch (_) {
                container.innerHTML = `<div class="style-studio-fallback">👁️ 預覽窗暫不可用（可直接點擊「確認換裝」）</div>`;
            }
        }
        let tutorialStep = 0; // 0: 斬教學史萊姆2下 -> 1: F破防答淺題 -> 2: 開新手寶箱 -> 3: 開鐵匠舖 -> 4: 完成
        let stats = { kills: 0, quizCorrect: 0, quizTotal: 0, linkTimeHits: 0 };
        let topicStats = {};
        let wrongIds = [];
        let quizStreak = 0;
        let bestStreak = 0;
        let bounties = [];
        let bountiesCompleted = 0;
        let bountyCursor = 0;
        let trialRecords = {};
        let weakTrialDate = "";
        let secretBossDefeated = false;
        let secretTitle = "";

        function isSecretSwordUnlocked() {
            return Boolean((clearedCitadel || bossesDefeated.includes("dragon_final")) && badges.length >= 4 && !secretBossDefeated);
        }

        function syncSecretSwordVisual() {
            if (world && world.setSecretSwordVisible) {
                world.setSecretSwordVisible(currentZoneId === "zone3" && isSecretSwordUnlocked());
            }
        }

        function getTodayKey() {
            try { return new Date().toISOString().slice(0, 10); } catch (_) { return "2027-01-01"; }
        }

        function getWeakTopicChallenge() {
            const ranked = Object.keys(topicStats)
                .map((tid) => {
                    const s = topicStats[tid] || { ok: 0, total: 0 };
                    const wrong = Math.max(0, (Number(s.total) || 0) - (Number(s.ok) || 0));
                    const acc = s.total > 0 ? s.ok / s.total : 1;
                    return { tid, wrong, total: Number(s.total) || 0, acc };
                })
                .filter((x) => x.wrong > 0)
                .sort((a, b) => (b.wrong - a.wrong) || (a.acc - b.acc));

            let topics = ranked.slice(0, 2).map((x) => x.tid);
            let isFallback = false;
            if (!topics.length) {
                isFallback = true;
                const zCfg = DQ.ZONES && DQ.ZONES[currentZoneId];
                topics = (zCfg && Array.isArray(zCfg.topics) ? zCfg.topics : ["alg", "poly"]).slice(0, 2);
            }
            const todayKey = getTodayKey();
            const labels = topics.map((t) => TOPIC_NAME_MAP[t] || t).join("・");
            return { topics, labels, isFallback, doubleReady: weakTrialDate !== todayKey, todayKey };
        }

        function recordWeakTrialComplete(correctCount) {
            const ok = Math.max(0, Number(correctCount) || 0);
            const todayKey = getTodayKey();
            const wasDouble = weakTrialDate !== todayKey;
            const gold = wasDouble ? (120 + ok * 20) : (60 + ok * 10);
            const exp = wasDouble ? (60 + ok * 15) : (35 + ok * 10);
            const hints = wasDouble ? (ok >= 2 ? 2 : 1) : (ok >= 3 ? 1 : 0);
            weakTrialDate = todayKey;
            player.addRewards(exp, gold, hints);
            onSaveRequest(true);
            return { gold, exp, hints, wasDouble };
        }

        function getBountyDef(id) {
            return BOUNTY_POOL.find((b) => b.id === id) || null;
        }

        function ensureBounties() {
            const seen = new Set();
            const clean = [];
            for (let i = 0; i < bounties.length; i++) {
                const slot = bounties[i];
                const def = slot && getBountyDef(slot.id);
                if (!def || seen.has(def.id)) continue;
                seen.add(def.id);
                clean.push({
                    id: def.id,
                    progress: Math.max(0, Math.min(def.target, Math.round(Number(slot.progress) || 0)))
                });
                if (clean.length === 3) break;
            }
            let guard = 0;
            while (clean.length < 3 && guard < BOUNTY_POOL.length * 2) {
                const cand = BOUNTY_POOL[bountyCursor % BOUNTY_POOL.length];
                bountyCursor = (bountyCursor + 1) % BOUNTY_POOL.length;
                guard++;
                if (!seen.has(cand.id)) {
                    seen.add(cand.id);
                    clean.push({ id: cand.id, progress: 0 });
                }
            }
            bounties = clean;
        }

        function pickNextBounty(excludeSet) {
            for (let step = 0; step < BOUNTY_POOL.length; step++) {
                const idx = (bountyCursor + step) % BOUNTY_POOL.length;
                const cand = BOUNTY_POOL[idx];
                if (!excludeSet.has(cand.id)) {
                    bountyCursor = (idx + 1) % BOUNTY_POOL.length;
                    return cand;
                }
            }
            return BOUNTY_POOL[0];
        }

        function getTrialCourses(zoneId) {
            const zid = zoneId || currentZoneId || "zone1";
            const zCfg = (DQ.ZONES && DQ.ZONES[zid]) || { id: zid, icon: "🌿", name: "代數翠綠草原", topics: ["alg", "vary", "poly"] };
            return [
                {
                    tierId: "zone_trial",
                    recordKey: "zone_trial_" + zid,
                    title: `${zCfg.icon} ${zCfg.name} · 王國 5 連試煉`,
                    desc: `涵蓋此區課題（${zCfg.topicLabel || (zCfg.topics || []).join(", ")}）· 難度 1–3 星`,
                    topics: Array.isArray(zCfg.topics) && zCfg.topics.length ? zCfg.topics.slice() : ["alg", "vary", "poly"],
                    minDiff: 1,
                    maxDiff: 3,
                    reward: { gold: 70, exp: 50 },
                    firstSReward: { gold: 100, hints: 1, elixirs: 0 },
                    rewardLabel: "🪙 70 G · ✨ 50 EXP",
                    firstSLabel: "👑 首奪 S：+100 G · 💡×1"
                },
                {
                    tierId: "core_trial",
                    recordKey: "core_trial",
                    title: "⚔️ 全 13 課題 · Section A 核心試煉",
                    desc: "橫跨 DSE 全部 13 個必修課題 · 難度 1–2 星基礎核心",
                    topics: ALL_13_TOPICS.slice(),
                    minDiff: 1,
                    maxDiff: 2,
                    reward: { gold: 90, exp: 65 },
                    firstSReward: { gold: 120, hints: 0, elixirs: 1 },
                    rewardLabel: "🪙 90 G · ✨ 65 EXP",
                    firstSLabel: "👑 首奪 S：+120 G · ⚡×1"
                },
                {
                    tierId: "star_trial",
                    recordKey: "star_trial",
                    title: "👑 終極 5** 摘星大師試煉",
                    desc: "橫跨 DSE 全部 13 個課題 · 難度 3–4 星摘星挑戰",
                    topics: ALL_13_TOPICS.slice(),
                    minDiff: 3,
                    maxDiff: 4,
                    reward: { gold: 130, exp: 95 },
                    firstSReward: { gold: 200, hints: 2, elixirs: 1 },
                    rewardLabel: "🪙 130 G · ✨ 95 EXP",
                    firstSLabel: "👑 首奪 S：+200 G · 💡×2 · ⚡×1"
                }
            ];
        }

        function getTrialCrownStats() {
            const keys = ["zone_trial_zone1", "zone_trial_zone2", "zone_trial_zone3", "zone_trial_zone4", "zone_trial_zone5", "core_trial", "star_trial"];
            let earned = 0;
            keys.forEach((k) => { if (trialRecords[k] && trialRecords[k].bestRank === "S") earned++; });
            return { earned, total: keys.length };
        }

        ensureBounties();

        let npcs = [];
        let chests = [];

        const dialogModal = document.getElementById("dialog-modal");
        const dlgAvatar = document.getElementById("dlg-avatar");
        const dlgName = document.getElementById("dlg-name");
        const dlgRole = document.getElementById("dlg-role");
        const dlgText = document.getElementById("dlg-text");
        const dlgActions = document.getElementById("dlg-actions");
        const dlgClose = document.getElementById("dlg-close-btn");

        const shopModal = document.getElementById("shop-modal");
        const shopGoldEl = document.getElementById("shop-gold");
        const shopBodyEl = document.getElementById("shop-body");
        const shopClose = document.getElementById("shop-close-btn");
        const shopTabs = document.querySelectorAll ? Array.from(document.querySelectorAll("[data-shop-tab]")) : [];

        const badgeToast = document.getElementById("badge-toast");
        const badgeToastTitle = document.getElementById("bt-title");
        const badgeToastSub = document.getElementById("bt-sub");
        const labelLayer = document.getElementById("enemy-hud-layer");
        const tagProj = new THREE.Vector3();

        let activeModal = "";
        let currentShopTab = "weapons";
        let time = 0;

        function setModalOpen(name) {
            activeModal = name || "";
            if (dialogModal) dialogModal.classList.toggle("hidden", activeModal !== "dialog");
            if (shopModal) {
                shopModal.classList.toggle("hidden", activeModal !== "shop");
                shopModal.classList.toggle("style-preview-mode", activeModal === "shop" && currentShopTab === "styles");
            }
            if (!(activeModal === "shop" && currentShopTab === "styles")) {
                stopStyleStudio();
            }
            onModalChange(!!activeModal);
        }

        function revertUnconfirmedStyle() {
            const revertId = savedStyleBeforePreview;
            savedStyleBeforePreview = null;
            previewStyleId = null;
            if (revertId && player && player.switchHeroStyle) {
                // 無條件呼叫以遞增序號並取消任何尚未完成的非同步預覽載入
                player.switchHeroStyle(revertId);
            }
        }

        function closeAllModals() { if (SFX.uiClose) SFX.uiClose(); revertUnconfirmedStyle(); setModalOpen(""); }
        if (dlgClose) dlgClose.addEventListener("click", closeAllModals);
        if (shopClose) shopClose.addEventListener("click", closeAllModals);
        shopTabs.forEach((btn) => {
            btn.addEventListener("click", () => {
                if (SFX.uiClick) SFX.uiClick();
                const nextTab = btn.getAttribute("data-shop-tab") || "weapons";
                if (currentShopTab === "styles" && nextTab !== "styles") revertUnconfirmedStyle();
                currentShopTab = nextTab;
                if (shopModal) shopModal.classList.toggle("style-preview-mode", currentShopTab === "styles");
                if (currentShopTab !== "styles") stopStyleStudio();
                renderShop();
            });
        });

        function showBadgeCelebration(icon, title, sub) {
            if (!badgeToast) return;
            const showFn = () => {
                if (badgeToastTitle) badgeToastTitle.textContent = `${icon} ${title}`;
                if (badgeToastSub) badgeToastSub.textContent = sub;
                badgeToast.classList.remove("hidden");
                if (SFX.badgeEarn) SFX.badgeEarn(); else SFX.chime();
            };
            const hideFn = () => { badgeToast.classList.add("hidden"); };
            if (DQ && typeof DQ.enqueueBannerToast === "function") {
                DQ.enqueueBannerToast(showFn, hideFn, 3800);
            } else {
                showFn();
                setTimeout(hideFn, 3800);
            }
        }

        const ZONE_NPCS = {
            zone1: [
                { id: "blacksmith", name: "鐵匠Nathan", role: "鍛造師 · 裝備強化", avatar: "🔨", file: P.HERO + "Barbarian.glb", x: 5.4, z: 10.2, rotY: -1.35, r: 4.4 },
                { id: "elder", name: "村長Hugo", role: "草原長老 · 主線指引", avatar: "🧙", file: P.HERO + "Mage.glb", x: -5.0, z: 11.8, rotY: 1.35, r: 4.1 },
                { id: "scout", name: "斥候Joyce", role: "先鋒斥候 · 破盾教學", avatar: "🏹", file: P.HERO + "Ranger.glb", x: 3.6, z: -13.5, rotY: -0.38, r: 4.6 }
            ],
            zone2: [{ id: "sage", name: "探險家 智敏", role: "回血補給 · 鍛造傳送", avatar: "🧭", file: P.HERO + "NPC_Explorer_Anne.glb", x: -32.2, z: 35.2, rotY: -0.55, r: 5.2 }],
            zone3: [{ id: "sage", name: "博士・馬田", role: "回血補給 · 鍛造傳送", avatar: "🪓", file: P.HERO + "Barbarian.glb", x: 29.0, z: 25.5, rotY: -0.65, r: 5.2 }],
            zone4: [{ id: "sage", name: "特效師Kenny", role: "回血補給 · 鍛造傳送", avatar: "🗡️", file: P.HERO + "NPC_Bard_Henry.glb", x: 5.5, z: -46.0, rotY: -2.35, r: 5.2 }],
            zone5: [{ id: "sage", name: "莊子Kaka", role: "最終決戰補給", avatar: "🔮", file: P.HERO + "Mage.glb", x: -4.4, z: 18.2, rotY: 0.45, r: 5.2 }]
        };

        const ZONE_CHESTS = {
            zone1: [
                { id: "starter_chest", name: "新手補給寶箱", x: -1.6, z: 4.6, rotY: 0.35, r: 4.5, rewards: { gold: 45, potions: 1, hints: 2 } },
                { id: "shrine_alg", name: "代數神廟黃金寶箱", x: 3.8, z: -57.8, rotY: -0.5, r: 5.5, requireBoss: "orc_boss", rewards: { gold: 150, hints: 2, potions: 2, badge: "alg" } },
                { id: "east_forest", name: "東林秘寶箱", x: 33.5, z: -7.5, rotY: -1.1, r: 5.5, rewards: { gold: 50, potions: 1 } },
                { id: "west_stream", name: "西溪秘寶箱", x: -31.5, z: -31.5, rotY: 0.8, r: 5.5, rewards: { gold: 60, hints: 1 } }
            ],
            zone2: [
                { id: "shrine_geo", name: "幾何神廟黃金寶箱", x: 46.0, z: -26.0, rotY: -0.65, r: 5.5, requireBoss: "crystal_golem_boss", rewards: { gold: 220, hints: 2, potions: 2, badge: "geo" } },
                { id: "desert_nw", name: "西北沙丘秘寶箱", x: -36.0, z: -34.0, rotY: 0.8, r: 5.5, rewards: { gold: 90, hints: 1 } },
                { id: "desert_se", name: "東南古柱秘寶箱", x: 32.0, z: 34.0, rotY: -0.9, r: 5.5, rewards: { gold: 100, potions: 1 } }
            ],
            zone3: [
                { id: "shrine_trig", name: "三角神廟黃金寶箱", x: -40.0, z: -44.0, rotY: 0.7, r: 5.5, requireBoss: "yeti_boss", rewards: { gold: 280, hints: 2, potions: 2, badge: "trig" } },
                { id: "snow_lake_island", name: "冰湖雪島秘寶箱", x: 4.0, z: 2.0, rotY: 0.2, r: 5.5, rewards: { gold: 120, hints: 2 } },
                { id: "snow_ne_valley", name: "東北松谷秘寶箱", x: 42.0, z: -26.0, rotY: -0.8, r: 5.5, rewards: { gold: 110, potions: 2 } }
            ],
            zone4: [
                { id: "shrine_prob", name: "概率神廟黃金寶箱", x: -4.5, z: 48.0, rotY: 2.6, r: 5.5, requireBoss: "wizard_boss", rewards: { gold: 340, hints: 3, potions: 2, badge: "prob" } },
                { id: "lava_west_rim", name: "西熔崖秘寶箱", x: -44.0, z: -14.0, rotY: 0.9, r: 5.5, rewards: { gold: 140, hints: 2 } },
                { id: "lava_east_rim", name: "東黑曜石秘寶箱", x: 44.0, z: 18.0, rotY: -1.1, r: 5.5, rewards: { gold: 150, potions: 2 } }
            ],
            zone5: [
                { id: "citadel_bridge_west", name: "魔王城西翼補給箱", x: -4.1, z: 5.5, rotY: 1.57, r: 4.5, rewards: { gold: 180, potions: 2, hints: 1 } },
                { id: "citadel_seal_east", name: "封印台前決戰補給箱", x: 4.1, z: -17.5, rotY: -1.57, r: 4.5, rewards: { gold: 260, potions: 2, hints: 2 } }
            ]
        };

        function clearEntities() {
            while (group.children.length > 0) group.remove(group.children[0]);
            npcs.forEach((n) => { if (n.tagEl && n.tagEl.parentNode) n.tagEl.parentNode.removeChild(n.tagEl); });
            chests.forEach((c) => { if (c.tagEl && c.tagEl.parentNode) c.tagEl.parentNode.removeChild(c.tagEl); });
            npcs = [];
            chests = [];
        }

        function syncChestVisuals() {
            chests.forEach((c) => {
                const opened = chestsOpened.includes(c.id);
                const locked = c.requireBoss && !bossesDefeated.includes(c.requireBoss);
                if (c.ring) {
                    c.ring.visible = !opened;
                    if (!opened && c.ring.material && c.ring.material.color) {
                        c.ring.material.color.setHex(locked ? 0xd946ef : 0xffd166);
                    }
                }
                c.root.scale.setScalar(opened ? 0.88 : 1.0);
                c.root.rotation.x = opened ? -0.18 : 0;
                if (c.beam) {
                    c.beam.visible = !opened;
                    const bossUnlocked = !!(c.requireBoss && !opened && !locked);
                    if (bossUnlocked) {
                        if (c.beam.scale && c.beam.scale.set) c.beam.scale.set(1.65, 5.2, 1.65);
                        if (c.beam.position) c.beam.position.y = 6.8;
                        if (c.beam.material) {
                            if (c.beam.material.color && c.beam.material.color.setHex) c.beam.material.color.setHex(0xffd166);
                            c.beam.material.opacity = 0.24;
                        }
                    } else if (!opened) {
                        if (c.beam.scale && c.beam.scale.set) c.beam.scale.set(1, 1, 1);
                        if (c.beam.position) c.beam.position.y = 1.45;
                        if (c.beam.material) {
                            if (c.beam.material.color && c.beam.material.color.setHex) c.beam.material.color.setHex(locked ? 0xd946ef : 0xf59e0b);
                            c.beam.material.opacity = 0.09;
                        }
                    }
                }
                if (c.tagEl) {
                    c.tagEl.classList.toggle("locked", !!locked);
                    if (opened) c.tagEl.classList.add("hidden");
                    else c.tagEl.textContent = locked ? `🔒 ${c.name}（先擊敗首領）` : `🎁 ${c.name} [E]`;
                }
            });
        }

        function createWorldTag(cls, text) {
            if (!labelLayer || typeof document.createElement !== "function") return null;
            const el = document.createElement("div");
            el.className = "world-tag hidden " + cls;
            el.textContent = text;
            labelLayer.appendChild(el);
            return el;
        }

        function loadZone(zoneId) {
            currentZoneId = zoneId || "zone1";
            clearEntities();

            const nDefs = ZONE_NPCS[currentZoneId] || [];
            npcs = nDefs.map((d) => {
                const rig = Assets.cloneSkinned(d.file, { rimLight: true });
                const root = new THREE.Group();
                let mixer = null;
                if (rig) {
                    if (rig.animations && rig.animations.length > 0) {
                        mixer = new THREE.AnimationMixer(rig.scene);
                        const idleClip = rig.animations.find((c) => /idle/i.test(c.name)) || rig.animations[0];
                        if (idleClip) {
                            const act = mixer.clipAction(idleClip);
                            act.setLoop(THREE.LoopRepeat, Infinity);
                            act.play();
                            mixer.update(0.05);
                            rig.scene.updateMatrixWorld(true);
                        }
                    } else if (DQ.Player && DQ.Player.applyIdlePose) {
                        DQ.Player.applyIdlePose(rig.scene);
                    }
                    root.add(Assets.normalizeToGround(rig.scene, 2.02, 0));
                }
                const y = world.getWalkableHeight(d.x, d.z);
                root.position.set(d.x, y, d.z);
                root.rotation.y = d.rotY;
                // P0：標記為 NPC，確保鏡頭遮擋系統絕對唔會將任何 NPC 變成半透明鬼影
                root.userData = Object.assign({}, root.userData, { _dqIsNpc: true, _dqNoOccFade: true });
                root.traverse((ch) => { if (ch) ch.userData = Object.assign({}, ch.userData, { _dqIsNpc: true, _dqNoOccFade: true }); });
                group.add(root);

                // P1：發光上限 — 雪山 NPC 改用深冰藍/暖金高對比低不透明度光環，唔好同雪地融成一片洗掉輪廓
                const ringCol = currentZoneId === "zone3"
                    ? 0x1d4ed8
                    : (d.id === "blacksmith" ? 0xd97706 : d.id === "scout" ? 0x16a34a : 0x0284c7);
                const ring = new THREE.Mesh(
                    new THREE.RingGeometry(0.56, 0.64, 24).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: ringCol, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false })
                );
                ring.position.y = 0.06;
                root.add(ring);
                if (Assets.createContactShadow) {
                    const npcShadow = Assets.createContactShadow(1.52, 0.62);
                    npcShadow.position.y = 0.032;
                    root.add(npcShadow);
                }
                const tagEl = createWorldTag("npc", `${d.avatar} ${d.name} [E]`);
                return Object.assign({}, d, { root, baseY: y, ring, tagEl, mixer });
            });

            const cDefs = ZONE_CHESTS[currentZoneId] || [];
            chests = cDefs.map((d) => {
                const raw = Assets.cloneStatic(P.DUNGEON + "chest_gold.gltf");
                const root = new THREE.Group();
                if (raw) root.add(Assets.normalizeToGround(raw, 1.38, d.rotY));
                else {
                    const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8, 0.75), new THREE.MeshStandardMaterial({ color: 0xf5d061 }));
                    b.position.y = 0.4; root.add(b);
                }
                const y = world.getWalkableHeight(d.x, d.z);
                root.position.set(d.x, y, d.z);
                group.add(root);
                if (typeof world.addCollider === "function") world.addCollider(d.x, d.z, 0.85);
                if (Assets.createContactShadow) {
                    const chShadow = Assets.createContactShadow(1.85, 0.45);
                    chShadow.position.y = 0.032;
                    root.add(chShadow);
                }

                const ring = new THREE.Mesh(
                    new THREE.RingGeometry(0.88, 1.18, 24).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: d.requireBoss ? 0xd946ef : 0xf59e0b, transparent: true, opacity: 0.52, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
                );
                ring.position.y = 0.14;
                root.add(ring);

                const beam = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.06, 0.46, 2.4, 12, 1, true),
                    new THREE.MeshBasicMaterial({ color: d.requireBoss ? 0xd946ef : 0xf59e0b, transparent: true, opacity: 0.09, side: THREE.FrontSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
                );
                beam.position.y = 1.45;
                root.add(beam);

                const tagEl = createWorldTag("chest", `🎁 ${d.name} [E]`);
                return Object.assign({}, d, { root, baseY: y, ring, beam, tagEl });
            });
            syncChestVisuals();
            syncSecretSwordVisual();
        }

        function openDialog(npc) {
            if (!npc) return;
            SFX.equip();
            if (npc.id === "blacksmith") { openShop(); return; }

            let message = "";
            const actions = [];
            if (npc.id === "elder") {
                const heroShort = DQ.getHeroShortName ? DQ.getHeroShortName() : "柏霖";
                const hasBossKill = bossesDefeated.includes("orc_boss");
                const hasAlgBadge = badges.includes("alg");
                const betaNote = (window.DSE_QUEST_UNLOCK_ALL_ZONES && badges.length < 4)
                    ? "\n\n（🔑 目前為封測預覽模式，已開放全部 5 區供測試；正式版需集齊 4 枚賢者徽章才可進入魔王城。）"
                    : "";
                if (!hasBossKill) {
                    message = `${heroShort}，歡迎來到「代數翠綠草原」！\n\n🎄 呢場勇者冒險係獻給「2026–27 年度 5D 班聖誕天才匯演」嘅精彩演出！北面神廟前的【代數巨獸酋長】正守住「代數賢者徽章」。集齊四大王國的 4 枚賢者徽章，即可開啟【🏰 終極 5** 魔王城】！${betaNote}`;
                } else if (!hasAlgBadge) {
                    message = `太叻啦 ${heroShort}！你已經擊敗【代數巨獸酋長】，為 5D 班聖誕天才匯演打響頭炮！\n\n你已獲得「🌿 代數賢者徽章」！亦可以去神廟右邊開啟【黃金寶箱】領取額外金幣與藥水獎勵，然後點右上「🗺️ 世界地圖」前往其餘三大王國！${betaNote}`;
                } else {
                    message = `目前賢者徽章進度：${badges.length} / 4！5D 班聖誕天才匯演勇者團全力進發！\n\n點右上角「🗺️ 世界地圖」即可自由傳送去幾何遺跡、三角雪山、概率火山或終極魔王城！${betaNote}`;
                }
                if (isSecretSwordUnlocked()) {
                    message += "\n\n「……對了，我最近覺得雪山很特別。」";
                }
            } else if (npc.id === "scout") {
                if (!npcGifts.includes("scout_starter")) {
                    npcGifts.push("scout_starter");
                    player.addRewards(0, 30, 1);
                    player.addConsumable("potion", 1);
                    onSaveRequest(true);
                    message = "前面過咗木橋就有藍色護盾嘅【結界菇王】！\n\n砍護盾 2 下（或按 F / ✨破防）彈出 DSE 數學題，20 秒內答中觸發「⚡ Simon 減速」2.5 倍暴擊！\n\n🎁 首次見面禮：🪙 30 G · 🧪 藥水 ×1 · 💡 提示卡 ×1！";
                } else {
                    message = "遇到敵人紅光預告時翻滾閃避會觸發完美閃避（SP+20）！草原東林同西溪仲藏住秘寶箱——5D 班聖誕天才匯演嘅舞台靠你點燃全場啦！";
                }
            } else {
                const zCfg = DQ.ZONES && DQ.ZONES[currentZoneId];
                const isBetaCitadel = currentZoneId === "zone5" && badges.length < 4;
                const finaleDedication = currentZoneId === "zone5"
                    ? "\n\n🎄 2026–27 年度 5D 班聖誕天才匯演最終章——一齊見證摘星 5** 嘅奇蹟吧！"
                    : "";
                message = (isBetaCitadel
                    ? `歡迎來到終極 5** 魔王城（🔑 封測預覽模式，目前徽章 ${badges.length}/4）！\n\n正式版需先集齊四大王國賢者徽章才可挑戰魔龍。我可隨時幫你回血存檔與強化裝備！`
                    : `歡迎踏入【${(zCfg && zCfg.name) || "試煉領域"}】！\n\n目前賢者徽章進度：${badges.length} / 4（推薦 ${zCfg && zCfg.recLevel ? zCfg.recLevel : "LV 1+"}）。我隨時幫你補滿狀態、存檔同鍛造強化裝備！`) + finaleDedication;
                actions.push({
                    label: "🔨 打開遠程鐵匠舖",
                    cls: "",
                    onClick: () => { openShop("weapons"); }
                });
            }

            if (npc.id !== "scout" && onOpenStats) {
                actions.push({
                    label: "🏆 王國懸賞板 ＆ 5** 摘星試煉",
                    cls: "",
                    onClick: () => { closeAllModals(); onOpenStats("trials"); }
                });
            }
            if (npc.id === "elder" && onStartWeakTrial) {
                const wk = getWeakTopicChallenge();
                actions.unshift({
                    label: `🎯 今日弱點試煉：${wk.labels}（${wk.doubleReady ? "雙倍金幣＋💡" : "重溫強化"}）`,
                    cls: "gold",
                    onClick: () => { closeAllModals(); onStartWeakTrial(wk); }
                });
            }

            actions.unshift({
                label: "🔥 休息回滿 HP/SP 並雲端存檔",
                cls: "primary",
                onClick: () => {
                    player.healFull();
                    onSaveRequest(true);
                    closeAllModals();
                    vfx.spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z), { color: 0x4dff9e, count: 22, speed: 6 });
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.5, player.pos.z), "🔥 已回滿狀態並存檔！", "crit");
                }
            });

            if (dlgAvatar) dlgAvatar.textContent = npc.avatar;
            if (dlgName) dlgName.textContent = npc.name;
            if (dlgRole) dlgRole.textContent = npc.role;
            if (dlgText) dlgText.textContent = message;
            if (dlgActions) {
                dlgActions.innerHTML = "";
                actions.forEach((a) => {
                    const b = document.createElement("button");
                    b.type = "button";
                    b.className = "dlg-action-btn " + (a.cls || "");
                    b.textContent = a.label;
                    b.addEventListener("click", a.onClick);
                    dlgActions.appendChild(b);
                });
            }
            setModalOpen("dialog");
        }

        function completeBlacksmithTutorial() {
            if (tutorialStep === 3) {
                tutorialStep = 4;
                showBadgeCelebration("🎉", "新手試煉完成！", "北上過木橋討伐「代數巨獸酋長」，奪取第一枚賢者徽章！");
                onSaveRequest(true);
            }
        }

        function renderShop() {
            const st = player.getStats();
            if (shopGoldEl) shopGoldEl.innerHTML = `<span class="gold-coin-ic">G</span> ${st.gold} G`;
            shopTabs.forEach((b) => b.classList.toggle("active", b.getAttribute("data-shop-tab") === currentShopTab));
            if (!shopBodyEl) return;
            shopBodyEl.innerHTML = "";

            if (onStartWeakTrial) {
                const wk = getWeakTopicChallenge();
                const wBanner = document.createElement("div");
                wBanner.className = "weak-bounty-banner";
                const wInfo = document.createElement("div");
                wInfo.className = "weak-bounty-info";
                wInfo.innerHTML = `<div class="wb-title">🎯 今日弱點試煉：${wk.labels}</div><div class="wb-sub">${wk.doubleReady ? "每日首戰雙倍獎勵：120+ G · 💡 提示卡" : "今日已領雙倍 · 可繼續重溫賺金幣"}</div>`;
                const wBtn = document.createElement("button");
                wBtn.type = "button";
                wBtn.className = "shop-btn gold";
                wBtn.textContent = wk.doubleReady ? "挑戰賺雙倍" : "重溫弱點";
                wBtn.addEventListener("click", () => { closeAllModals(); onStartWeakTrial(wk); });
                wBanner.append(wInfo, wBtn);
                shopBodyEl.appendChild(wBanner);
            }

            function makeBtn(label, cls, disabled, fn) {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "shop-btn" + (cls ? " " + cls : "");
                btn.textContent = label;
                btn.disabled = !!disabled;
                if (fn) btn.addEventListener("click", fn);
                return btn;
            }

            if (currentShopTab === "weapons") {
                Object.values(ITEMS.WEAPONS).forEach((w) => {
                    const unlocked = st.unlockedWeapons.includes(w.id);
                    const lv = st.weaponLevels[w.id] || 0;
                    const dmg = ITEMS.getWeaponDamage(w.id, lv, st.level);
                    const upCost = ITEMS.getWeaponUpgradeCost(w.id, lv);
                    const glow = ITEMS.UPGRADE_GLOW[lv] || ITEMS.UPGRADE_GLOW[0];
                    const equipped = st.weaponId === w.id;
                    const row = document.createElement("div");
                    row.className = "shop-item" + (equipped ? " equipped" : "");
                    const info = document.createElement("div");
                    info.className = "shop-item-info";
                    info.innerHTML = `<div class="si-title">${w.icon} ${w.name} ${unlocked ? `<span class="si-lv">+${lv}${glow.label ? " · " + glow.label : ""}</span>` : `<span class="si-lock">未解鎖</span>`}</div><div class="si-sub">攻擊力 <strong>${dmg}</strong> · 射程 ${w.reach}m｜${w.desc}</div>`;
                    const acts = document.createElement("div");
                    acts.className = "si-acts";
                    if (!unlocked) {
                        acts.appendChild(makeBtn(`鍛造 ${w.unlockCost} G`, "gold", st.gold < w.unlockCost, () => {
                            if (player.unlockWeapon(w.id)) { SFX.equip(); player.attachWeapon(w.id); completeBlacksmithTutorial(); onSaveRequest(true); renderShop(); }
                        }));
                    } else {
                        acts.appendChild(makeBtn(equipped ? "已裝備" : "裝備", "", equipped, () => { SFX.equip(); player.attachWeapon(w.id); onSaveRequest(false); renderShop(); }));
                        acts.appendChild(makeBtn(upCost === null ? "已滿級" : `強化 ${upCost} G`, "gold", upCost === null || st.gold < upCost, () => {
                            if (player.upgradeWeapon(w.id)) { SFX.shieldBreak(); completeBlacksmithTutorial(); onSaveRequest(true); renderShop(); }
                        }));
                    }
                    row.append(info, acts); shopBodyEl.appendChild(row);
                });
            } else if (currentShopTab === "shields") {
                Object.values(ITEMS.SHIELDS).forEach((s) => {
                    const unlocked = st.unlockedShields.includes(s.id);
                    const lv = st.shieldLevels[s.id] || 0;
                    const blk = Math.round(ITEMS.getShieldBlockRate(s.id, lv) * 100);
                    const upCost = ITEMS.getShieldUpgradeCost(s.id, lv);
                    const equipped = st.shieldId === s.id;
                    const row = document.createElement("div");
                    row.className = "shop-item" + (equipped ? " equipped" : "");
                    const info = document.createElement("div");
                    info.className = "shop-item-info";
                    info.innerHTML = `<div class="si-title">${s.icon} ${s.name} ${unlocked ? `<span class="si-lv">+${lv}</span>` : `<span class="si-lock">未解鎖</span>`}</div><div class="si-sub">格擋減傷 <strong>${blk}%</strong>｜${s.desc}</div>`;
                    const acts = document.createElement("div");
                    acts.className = "si-acts";
                    if (!unlocked) {
                        acts.appendChild(makeBtn(`鍛造 ${s.unlockCost} G`, "gold", st.gold < s.unlockCost, () => {
                            if (player.unlockShield(s.id)) { SFX.equip(); player.attachShield(s.id); completeBlacksmithTutorial(); onSaveRequest(true); renderShop(); }
                        }));
                    } else {
                        acts.appendChild(makeBtn(equipped ? "已裝備" : "裝備", "", equipped, () => { SFX.equip(); player.attachShield(s.id); onSaveRequest(false); renderShop(); }));
                        acts.appendChild(makeBtn(upCost === null ? "已滿級" : `強化 ${upCost} G`, "gold", upCost === null || st.gold < upCost, () => {
                            if (player.upgradeShield(s.id)) { SFX.shieldBreak(); completeBlacksmithTutorial(); onSaveRequest(true); renderShop(); }
                        }));
                    }
                    row.append(info, acts); shopBodyEl.appendChild(row);
                });
            } else if (currentShopTab === "items") {
                ITEMS.SHOP_CONSUMABLES.forEach((it) => {
                    const owned = it.id === "potion" ? st.potions : it.id === "hint" ? st.hints : st.elixirs;
                    const row = document.createElement("div");
                    row.className = "shop-item";
                    const info = document.createElement("div");
                    info.className = "shop-item-info";
                    info.innerHTML = `<div class="si-title">${it.icon} ${it.name} <span class="si-lv">持有 ×${owned}</span></div><div class="si-sub">${it.desc}</div>`;
                    row.append(info, makeBtn(`購買 ${it.cost} G`, "gold", st.gold < it.cost, () => {
                        if (player.spendGold(it.cost)) { player.addConsumable(it.id, 1); SFX.equip(); completeBlacksmithTutorial(); onSaveRequest(true); renderShop(); }
                    }));
                    shopBodyEl.appendChild(row);
                });
            } else if (currentShopTab === "styles") {
                if (!savedStyleBeforePreview) savedStyleBeforePreview = st.heroStyleId || "simon";
                if (shopModal) shopModal.classList.add("style-preview-mode");
                const heroShort = DQ.getHeroShortName ? DQ.getHeroShortName() : "柏霖";
                const STYLE_META = [
                    { id: "simon", icon: "📐", name: "數理勇者", color: "linear-gradient(135deg,#facc15,#1d4ed8,#dc2626)", swatch: "#facc15", role: "專屬主角", desc: `${heroShort}專屬 3D 造型 · 📐 天賦：移速 +5% · 答題 +2 秒 · 格擋 +6% · 必殺 32 SP`, req: "初始解鎖", unlocked: true },
                    { id: "knight", icon: "🛡️", name: "王國騎士", color: "linear-gradient(135deg,#38bdf8,#6366f1)", swatch: "#60a5fa", role: "盾反衛士", desc: "經典造型 · 🛡️ 天賦：盾牌格擋減傷 +6% · 完美盾反視窗放寬", req: "初始解鎖", unlocked: true },
                    { id: "ranger", icon: "🏹", name: "翡翠遊俠", color: "linear-gradient(135deg,#10b981,#0f766e)", swatch: "#34d399", role: "疾風射手", desc: "🏹 天賦：移動與衝刺速度 +10% · 精靈長弓傷害 +15%", req: "初始解鎖", unlocked: true },
                    { id: "mage", icon: "🧙", name: "星輝法師", color: "linear-gradient(135deg,#a855f7,#ec4899)", swatch: "#e879f9", role: "奧術學者", desc: "🧙 天賦：DSE 答題倒數 +4 秒 (24s) · SP 回復 ×2 · 必殺耗氣 28 SP", req: "擊倒 5 隻魔物", unlocked: stats.kills >= 5 || !!(window.DSE_QUEST_UNLOCK_ALL_ZONES) },
                    { id: "rogue", icon: "🗡️", name: "暗影刺客", color: "linear-gradient(135deg,#334155,#f59e0b)", swatch: "#fbbf24", role: "暴擊先鋒", desc: "🗡️ 天賦：翻滾耐力消耗 -25% · Simon 減速暴擊升至 2.85×", req: "1 枚賢者徽章", unlocked: badges.length >= 1 || !!(window.DSE_QUEST_UNLOCK_ALL_ZONES) }
                ];
                if (!previewStyleId || !STYLE_META.some((x) => x.id === previewStyleId)) {
                    previewStyleId = st.heroStyleId || "simon";
                }
                const sel = STYLE_META.find((x) => x.id === previewStyleId) || STYLE_META[0];
                const isCommitted = savedStyleBeforePreview === sel.id;

                const previewCard = document.createElement("div");
                previewCard.className = "style-preview-card";
                const statusBadge = isCommitted
                    ? `<span class="si-lv">✅ 目前穿戴中</span>`
                    : `<span class="si-lock" style="background:rgba(56,189,248,0.22);color:#7dd3fc;">👁️ 獨立 3D 預覽中（關閉將還原）</span>`;
                const studioBox = document.createElement("div");
                studioBox.id = "style-studio-box";
                studioBox.className = "style-studio-box";
                const studioHint = document.createElement("div");
                studioHint.className = "style-studio-hint";
                studioHint.textContent = "👆 拖曳旋轉全身預覽（不受世界鏡頭／牆身遮擋）";
                studioBox.appendChild(studioHint);
                shopBodyEl.appendChild(studioBox);
                mountStyleStudio(studioBox, sel.id);

                previewCard.innerHTML = `<div class="sp-avatar" style="background:${sel.color};">${sel.icon}</div><div class="sp-meta"><div class="sp-title">${sel.name} ${statusBadge}</div><div class="sp-desc">${sel.desc}</div><div class="sp-req">${sel.role} · 解鎖條件：${sel.req} ｜ 主色系：<span class="sp-dot" style="background:${sel.swatch};"></span></div></div>`;
                const confirmWrap = document.createElement("div");
                confirmWrap.className = "sp-confirm";
                confirmWrap.appendChild(makeBtn(
                    isCommitted ? "已穿戴中" : sel.unlocked ? "✅ 確認換裝" : "🔒 未解鎖",
                    sel.unlocked && !isCommitted ? "gold" : "",
                    isCommitted || !sel.unlocked,
                    async () => {
                        await player.switchHeroStyle(sel.id);
                        savedStyleBeforePreview = sel.id;
                        SFX.equip();
                        onSaveRequest(false);
                        vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), `✨ 已換裝為「${sel.name}」！`, "crit");
                        renderShop();
                    }
                ));
                previewCard.appendChild(confirmWrap);
                shopBodyEl.appendChild(previewCard);

                STYLE_META.forEach((sm) => {
                    const equipped = savedStyleBeforePreview === sm.id;
                    const selected = previewStyleId === sm.id;
                    const row = document.createElement("div");
                    row.className = "shop-item" + (selected ? " equipped" : "");
                    row.style.cursor = "pointer";
                    const info = document.createElement("div");
                    info.className = "shop-item-info";
                    info.innerHTML = `<div class="si-title"><span class="sp-dot" style="background:${sm.swatch};margin-right:5px;"></span>${sm.icon} ${sm.name} ${equipped ? `<span class="si-lv">穿戴中</span>` : sm.unlocked ? `<span class="si-lv">已解鎖</span>` : `<span class="si-lock">未解鎖</span>`}</div><div class="si-sub">${sm.role}｜${sm.req}</div>`;
                    const acts = document.createElement("div");
                    acts.className = "si-acts";
                    const doPreview = async () => {
                        previewStyleId = sm.id;
                        const sUrl = DQ.CONFIG.PATHS.HERO + (DQ.CONFIG.HERO_STYLES[sm.id] ? DQ.CONFIG.HERO_STYLES[sm.id].file : "Simon_Hero.glb");
                        if (!Assets.has(sUrl)) await Assets.loadModel(sUrl);
                        renderShop();
                    };
                    acts.appendChild(makeBtn(selected ? "預覽中" : "3D 預覽", selected ? "" : "primary", false, doPreview));
                    row.addEventListener("click", doPreview);
                    row.append(info, acts);
                    shopBodyEl.appendChild(row);
                });
            } else {
                ITEMS.BADGES.forEach((b) => {
                    const got = badges.includes(b.id);
                    const row = document.createElement("div");
                    row.className = "shop-item" + (got ? " equipped" : "");
                    row.innerHTML = `<div class="shop-item-info"><div class="si-title">${got ? b.icon : "🔒"} ${b.name}</div><div class="si-sub">${b.zone}</div></div><span class="si-lv">${got ? "已獲得" : "未獲得"}</span>`;
                    shopBodyEl.appendChild(row);
                });
            }
        }

        function openShop(tab) {
            if (tab) currentShopTab = tab;
            if (currentShopTab === "styles" && !savedStyleBeforePreview && player && player.getStats) {
                const curId = player.getStats().heroStyleId || "knight";
                savedStyleBeforePreview = curId;
                previewStyleId = curId;
            }
            if (tutorialStep === 3) {
                showBadgeCelebration("🔨", "鐵匠舖新手試煉", "請鍛造或強化任意一件武器／盾牌（或購買藥水）以完成教學！");
            }
            SFX.equip();
            renderShop();
            setModalOpen("shop");
        }

        function openChest(chest) {
            if (!chest) return false;
            if (chestsOpened.includes(chest.id)) {
                vfx.spawnFloatText(new THREE.Vector3(chest.x, world.getWalkableHeight(chest.x, chest.z) + 1.8, chest.z), "此寶箱已開啟", "info");
                return false;
            }
            if (chest.requireBoss && !bossesDefeated.includes(chest.requireBoss)) {
                SFX.warn();
                const bossInfo = DQ.MONSTERS[chest.requireBoss];
                vfx.spawnFloatText(new THREE.Vector3(chest.x, world.getWalkableHeight(chest.x, chest.z) + 1.9, chest.z), `🔒 先擊敗「${bossInfo ? bossInfo.name : "區域首領"}」解除封印！`, "info");
                return false;
            }
            chestsOpened.push(chest.id);
            const rw = chest.rewards || {};
            if (rw.gold) player.addRewards(0, rw.gold, 0);
            if (rw.hints) player.addConsumable("hint", rw.hints);
            if (rw.potions) player.addConsumable("potion", rw.potions);

            const cp = new THREE.Vector3(chest.x, world.getWalkableHeight(chest.x, chest.z) + 1.3, chest.z);
            vfx.spawnBurst(cp, { color: 0xffd166, count: 28, speed: 7.5, size: 0.22 });
            if (SFX.chestOpen) SFX.chestOpen(); else SFX.chime();
            if (rw.badge && !badges.includes(rw.badge)) {
                badges.push(rw.badge);
                const info = ITEMS.BADGES.find((b) => b.id === rw.badge);
                showBadgeCelebration(info ? info.icon : "🏅", `獲得「${info ? info.name : rw.badge}」！`, `賢者徽章 ${badges.length}/4 · 🪙 ${rw.gold || 0}G · 💡×${rw.hints || 0}`);
            } else if (chest.id === "starter_chest" && tutorialStep <= 2) {
                tutorialStep = 3;
                showBadgeCelebration("🎁", "領取新手補給成功！", "下一步：去村莊搵「🔨 鐵匠Nathan」強化武器發光！");
            } else {
                vfx.spawnFloatText(cp, `🎁 獲得 🪙 ${rw.gold || 0}G` + (rw.hints ? ` · 💡×${rw.hints}` : "") + (rw.potions ? ` · 🧪×${rw.potions}` : ""), "crit");
            }
            syncChestVisuals();
            onSaveRequest(true);
            return true;
        }

        function findNearestInteractable(pos, opts) {
            const inCombat = !!(opts && opts.inCombat);
            const hasYaw = !!(opts && typeof opts.yaw === "number");
            const fwdX = hasYaw ? Math.sin(opts.yaw) : 0;
            const fwdZ = hasYaw ? Math.cos(opts.yaw) : 0;
            const candidates = [];
            for (let i = 0; i < chests.length; i++) {
                const c = chests[i];
                if (chestsOpened.includes(c.id)) continue;
                const locked = c.requireBoss && !bossesDefeated.includes(c.requireBoss);
                if (locked) continue; // P0-3：已封印寶箱唔搶 [E] 提示，避免睇到 [E] 撳落去開唔到
                const d = Math.hypot(pos.x - c.x, pos.z - c.z);
                // P0：貼住已解封寶箱（≤ 3.2m）時即使遠處有怪拉到仇恨仍可按 E 開箱
                const maxR = inCombat ? Math.min(c.r, 3.2) : c.r;
                if (d < maxR) {
                    candidates.push({ kind: "chest", interactKey: "chest:" + c.id, dist: d, x: c.x, z: c.z, obj: c, title: `🎁 ${c.name}`, sub: "按 E 或點下方按鈕開啟寶箱！", btnLabel: "開啟寶箱" });
                }
            }
            // P0-3：戰鬥期間不彈出 NPC／營火／神廟互動 [E] 提示
            if (inCombat) {
                if (!candidates.length) return null;
                candidates.sort((a, b) => a.dist - b.dist);
                return candidates[0];
            }
            for (let i = 0; i < npcs.length; i++) {
                const n = npcs[i];
                const d = Math.hypot(pos.x - n.x, pos.z - n.z);
                if (d < n.r) {
                    candidates.push({ kind: "npc", interactKey: "npc:" + n.id, dist: d, x: n.x, z: n.z, obj: n, title: `${n.avatar} ${n.name}`, sub: n.role, btnLabel: n.id === "blacksmith" ? "打開鐵匠舖" : "對話" });
                }
            }
            const cf = typeof world.getCampfirePos === "function"
                ? world.getCampfirePos()
                : (currentZoneId === "zone1" ? { x: -4.2, z: 6.4 } : null);
            if (cf) {
                const df = Math.hypot(pos.x - cf.x, pos.z - cf.z);
                if (df < 2.9) {
                    candidates.push({
                        kind: "campfire",
                        interactKey: "campfire",
                        dist: df,
                        x: cf.x,
                        z: cf.z,
                        title: currentZoneId === "zone5" ? "🔮 星穹聖火盆" : "🔥 旅人營火",
                        sub: "休息回滿 HP / SP，並立即儲存進度",
                        btnLabel: "休息並存檔"
                    });
                }
            }
            const zCfg = DQ.ZONES && DQ.ZONES[currentZoneId];
            const sd = zCfg ? Math.hypot(pos.x - zCfg.shrinePos.x, pos.z - zCfg.shrinePos.z) : Infinity;
            if (zCfg && zCfg.id !== "zone5" && sd < 9.5) {
                candidates.push({ kind: "shrine", interactKey: "shrine", dist: sd, x: zCfg.shrinePos.x, z: zCfg.shrinePos.z, title: `🏛️ ${zCfg.name}神廟`, sub: "完成 1 題試煉，全滿回復 HP/SP ＋ 送 💡×1", btnLabel: "開啟試煉" });
            }
            if (zCfg && zCfg.id !== "zone5" && zCfg.badgeId && badges.includes(zCfg.badgeId) && world.getChallengePillarPos) {
                const cp = world.getChallengePillarPos();
                if (cp) {
                    const cpd = Math.hypot(pos.x - cp.x, pos.z - cp.z);
                    if (cpd < 5.2) {
                        candidates.push({ kind: "rematch", interactKey: "rematch", dist: cpd, x: cp.x, z: cp.z, title: "⚔️ 首領挑戰碑", sub: "🔁 重戰 Boss 刷分・挑戰 5** 限時評級", btnLabel: "開始重戰" });
                    }
                }
            }
            if (zCfg && zCfg.id === "zone3" && isSecretSwordUnlocked() && world.getSecretSwordPos) {
                const sp = world.getSecretSwordPos();
                if (sp) {
                    const spd = Math.hypot(pos.x - sp.x, pos.z - sp.z);
                    if (spd < 4.8) {
                        candidates.push({ kind: "secret_sword", interactKey: "secret_sword", dist: spd, x: sp.x, z: sp.z, title: "🗡️ 雪地神秘之劍", sub: "一股未知的強大氣息從劍身湧出…", btnLabel: "觸碰之劍" });
                    }
                }
            }
            if (!candidates.length) return null;
            const KIND_BIAS = { chest: -1.15, secret_sword: -0.8, rematch: -0.5, npc: -0.35, campfire: 0.0, shrine: 1.5 };
            let best = null, bestScore = Infinity;
            for (let i = 0; i < candidates.length; i++) {
                const cand = candidates[i];
                const dot = hasYaw ? ((cand.x - pos.x) * fwdX + (cand.z - pos.z) * fwdZ) / Math.max(0.001, cand.dist) : 0;
                const bias = KIND_BIAS[cand.kind] !== undefined ? KIND_BIAS[cand.kind] : 0;
                const score = cand.dist - dot * 0.95 + bias;
                if (score < bestScore) { bestScore = score; best = cand; }
            }
            return best;
        }

        function interactWith(inter, triggerShrineFn, triggerRematchFn) {
            if (!inter) return false;
            if (inter.kind === "chest") return openChest(inter.obj);
            if (inter.kind === "npc") { openDialog(inter.obj); return true; }
            if (inter.kind === "rematch" && triggerRematchFn) { return !!triggerRematchFn(); }
            if (inter.kind === "secret_sword" && onEnterSecretArena) { onEnterSecretArena(); return true; }
            if (inter.kind === "campfire") {
                player.healFull(); onSaveRequest(true);
                vfx.spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z), { color: 0x4dff9e, count: 22, speed: 6 });
                vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.5, player.pos.z), "🔥 已回滿狀態並存檔！", "crit");
                return true;
            }
            if (inter.kind === "sign") {
                SFX.equip();
                vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.3, player.pos.z), "👍 已讚好同學路標！", "info");
                return true;
            }
            if (inter.kind === "shrine" && triggerShrineFn) { triggerShrineFn(); return true; }
            return false;
        }

        function markBossDefeated(bossId) {
            if (!bossId) return;
            if (!bossesDefeated.includes(bossId)) bossesDefeated.push(bossId);
            if (bossId === "dragon_final") clearedCitadel = true;
            syncChestVisuals();
            syncSecretSwordVisual();
            const BOSS_BADGE_MAP = {
                orc_boss: "alg",
                crystal_golem_boss: "geo",
                yeti_boss: "trig",
                wizard_boss: "prob"
            };
            const awardBadge = BOSS_BADGE_MAP[bossId];
            if (awardBadge && !badges.includes(awardBadge)) {
                badges.push(awardBadge);
                const bInfo = ITEMS.BADGES.find((b) => b.id === awardBadge);
                showBadgeCelebration(bInfo ? bInfo.icon : "🏅", `獲得「${bInfo ? bInfo.name : awardBadge}」！`, `賢者徽章 ${badges.length}/4！神廟黃金寶箱亦已解封（內藏額外金幣與藥水）`);
            } else {
                const linkedChest = chests.find((c) => c.requireBoss === bossId && !chestsOpened.includes(c.id));
                if (linkedChest) {
                    showBadgeCelebration("🔓", `${linkedChest.name}已解封！`, "快去神廟祭壇右邊開啟寶箱領取額外獎勵！");
                }
            }
            onSaveRequest(true);
        }

        function recordBountyEvent(eventType, amount, mode) {
            ensureBounties();
            let changed = false;
            const inc = Number(amount) || 1;
            for (let i = 0; i < bounties.length; i++) {
                const slot = bounties[i];
                const def = getBountyDef(slot.id);
                if (!def || def.event !== eventType || slot.progress >= def.target) continue;
                const prev = slot.progress;
                slot.progress = mode === "max"
                    ? Math.min(def.target, Math.max(prev, inc))
                    : Math.min(def.target, prev + inc);
                if (slot.progress !== prev) {
                    changed = true;
                    if (slot.progress >= def.target) {
                        onBountyReady(def);
                    }
                }
            }
            if (changed) onSaveRequest(false);
        }

        function claimBounty(bountyId) {
            ensureBounties();
            const idx = bounties.findIndex((b) => b.id === bountyId);
            if (idx === -1) return null;
            const slot = bounties[idx];
            const def = getBountyDef(slot.id);
            if (!def || slot.progress < def.target) return null;
            const rw = def.reward || {};
            player.addRewards(rw.exp || 0, rw.gold || 0, rw.hints || 0);
            if (rw.potions && player.addConsumable) player.addConsumable("potion", rw.potions);
            if (rw.elixirs && player.addConsumable) player.addConsumable("elixir", rw.elixirs);
            bountiesCompleted++;
            const exclude = new Set(bounties.map((b) => b.id));
            const nextDef = pickNextBounty(exclude);
            bounties[idx] = { id: nextDef.id, progress: 0 };
            SFX.chime();
            onSaveRequest(true);
            return { def, nextDef, completedTotal: bountiesCompleted };
        }

        function refreshBounties() {
            ensureBounties();
            const keptIds = new Set();
            const replaceIdx = [];
            for (let i = 0; i < bounties.length; i++) {
                const slot = bounties[i];
                const def = getBountyDef(slot.id);
                if (def && slot.progress >= def.target) keptIds.add(slot.id);
                else replaceIdx.push(i);
            }
            const usedNow = new Set(bounties.map((b) => b.id));
            replaceIdx.forEach((i) => {
                const nextDef = pickNextBounty(usedNow);
                usedNow.add(nextDef.id);
                bounties[i] = { id: nextDef.id, progress: 0 };
            });
            SFX.equip();
            onSaveRequest(false);
            return getBountiesView();
        }

        function getBountiesView() {
            ensureBounties();
            const items = bounties.map((slot) => {
                const def = getBountyDef(slot.id);
                const ready = !!(def && slot.progress >= def.target);
                return { id: slot.id, progress: slot.progress, ready, def };
            }).filter((x) => x.def);
            return {
                items,
                readyCount: items.filter((x) => x.ready).length,
                completedTotal: bountiesCompleted
            };
        }

        function getReadyBountyCount() {
            ensureBounties();
            return bounties.reduce((acc, slot) => {
                const def = getBountyDef(slot.id);
                return acc + (def && slot.progress >= def.target ? 1 : 0);
            }, 0);
        }

        function recordTrialResult(res) {
            if (!res || !res.completed) return null;
            const courses = getTrialCourses(currentZoneId);
            const course = courses.find((c) => c.tierId === res.tierId) || courses[0];
            const recordKey = res.recordKey || course.recordKey;
            const rank = RANK_WEIGHT[res.rank] ? res.rank : "C";
            const totalTime = Math.max(0, Math.round((Number(res.totalTime) || 0) * 100) / 100);
            const correctCount = Math.max(0, Number(res.correctCount) || 0);
            const mult = TRIAL_RANK_MULT[rank] || 0.3;
            const goldEarned = Math.round((course.reward.gold || 0) * mult);
            const expEarned = Math.round((course.reward.exp || 0) * mult);
            player.addRewards(expEarned, goldEarned, 0);

            const prev = trialRecords[recordKey] || null;
            const rec = prev ? Object.assign({}, prev) : { bestRank: "", bestTime: null, bestScore: 0, clears: 0, sClaimed: false };
            rec.clears = (Number(rec.clears) || 0) + 1;

            let firstSBonus = null;
            if (rank === "S" && !rec.sClaimed) {
                rec.sClaimed = true;
                const fr = course.firstSReward || {};
                player.addRewards(0, fr.gold || 0, fr.hints || 0);
                if (fr.elixirs && player.addConsumable) player.addConsumable("elixir", fr.elixirs);
                firstSBonus = Object.assign({}, fr, { label: course.firstSLabel });
            }

            let isNewBest = false;
            const prevW = RANK_WEIGHT[rec.bestRank] || 0;
            const curW = RANK_WEIGHT[rank] || 0;
            if (!prev || curW > prevW || (curW === prevW && (rec.bestTime === null || totalTime < rec.bestTime))) {
                rec.bestRank = rank;
                rec.bestTime = totalTime;
                rec.bestScore = correctCount;
                isNewBest = true;
            }
            trialRecords[recordKey] = rec;
            onSaveRequest(true);
            return { course, recordKey, rank, goldEarned, expEarned, firstSBonus, isNewBest, record: Object.assign({}, rec) };
        }

        function recordKill(enemy) {
            stats.kills++;
            recordBountyEvent("kill_any", 1);
            const wid = player && player.getStats ? player.getStats().weaponId : "sword";
            if (wid === "bow" || wid === "spear") recordBountyEvent("ranged_kill", 1);
            const tpl = enemy && enemy.tpl;
            if (tpl && tpl.id) {
                sessionKillsByType[tpl.id] = (sessionKillsByType[tpl.id] || 0) + 1;
            }
            if (tpl && (tpl.kind === "elite" || tpl.kind === "boss" || (Number(tpl.shields) || 0) > 0)) {
                recordBountyEvent("elite_kill", 1);
            }
            onSaveRequest(false);
        }
        function recordQuizResult(res) {
            stats.quizTotal++;
            if (res && res.correct) {
                stats.quizCorrect++;
                quizStreak++;
                if (quizStreak > bestStreak) bestStreak = quizStreak;
                if (quizStreak >= 2 && !res.isReview) {
                    const sGold = Math.min(24, quizStreak * 4);
                    player.addRewards(0, sGold, 0);
                }
                recordBountyEvent("streak", quizStreak, "max");
                if (res.linkTime) recordBountyEvent("link_time", 1);
                if (res.isReview) recordBountyEvent("study_ok", 1);
            } else if (res && !res.cancelled) {
                quizStreak = 0;
            }
            if (res && res.linkTime) stats.linkTimeHits++;
            if (res && res.q && res.q.topic) {
                const tid = String(res.q.topic);
                if (!topicStats[tid]) topicStats[tid] = { ok: 0, total: 0 };
                topicStats[tid].total++;
                if (res.correct) topicStats[tid].ok++;
            }
            if (res && res.q && res.q.id) {
                const qid = String(res.q.id);
                if (!res.correct) {
                    wrongIds = wrongIds.filter((id) => id !== qid);
                    wrongIds.push(qid);
                    if (wrongIds.length > 30) wrongIds = wrongIds.slice(-30);
                } else if (res.isReview && wrongIds.includes(qid)) {
                    wrongIds = wrongIds.filter((id) => id !== qid);
                    player.addRewards(15, 10, 0);
                }
            }
            onSaveRequest(true);
        }

        function isTagOccluded(camPos, tx, tz) {
            if (!camPos || !world) return false;
            const dx = tx - camPos.x, dz = tz - camPos.z;
            const lenSq = dx * dx + dz * dz;
            if (lenSq < 1.0) return false;
            const cols = world.colliders || [];
            for (let i = 0; i < cols.length; i++) {
                const c = cols[i];
                if (!c || c.r < 0.85) continue;
                const dTarget = Math.hypot(c.x - tx, c.z - tz);
                if (dTarget < Math.max(0.35, c.r * 0.45)) continue;
                const t = ((c.x - camPos.x) * dx + (c.z - camPos.z) * dz) / lenSq;
                if (t <= 0.03 || t >= 0.97) continue;
                const px = camPos.x + dx * t, pz = camPos.z + dz * t;
                const hr = c.r * 0.96;
                if ((px - c.x) * (px - c.x) + (pz - c.z) * (pz - c.z) < hr * hr) return true;
            }
            const occs = world.getOccluders ? world.getOccluders() : [];
            for (let i = 0; i < occs.length; i++) {
                const oc = occs[i];
                if (!oc || !oc.root || oc.r < 1.0) continue;
                if (oc.root.userData && (oc.root.userData._dqIsNpc || oc.root.userData._dqIsEnemy)) continue;
                const dTarget = Math.hypot(oc.x - tx, oc.z - tz);
                if (dTarget < 0.6) continue;
                const t = ((oc.x - camPos.x) * dx + (oc.z - camPos.z) * dz) / lenSq;
                if (t <= 0.03 || t >= 0.97) continue;
                const px = camPos.x + dx * t, pz = camPos.z + dz * t;
                const hr = oc.r * 0.92;
                if ((px - oc.x) * (px - oc.x) + (pz - oc.z) * (pz - oc.z) < hr * hr) return true;
            }
            return false;
        }

        function isTagInHudZone(sx, sy, vw, vh) {
            if (sx < 290 && sy < 178) return true;
            if (sx > vw - 220 && sy < 196) return true;
            if (sy < 104 && sx > vw * 0.24 && sx < vw * 0.76) return true;
            if (sy > vh - 96) return true;
            return false;
        }

        // 快取視窗尺寸（避免每幀讀取 clientWidth/clientHeight 引發 iOS layout reflow）
        let cachedWinW = (typeof window !== "undefined" && window.innerWidth) || 1280;
        let cachedWinH = (typeof window !== "undefined" && window.innerHeight) || 720;
        if (typeof window !== "undefined" && window.addEventListener) {
            window.addEventListener("resize", () => {
                cachedWinW = window.innerWidth || cachedWinW;
                cachedWinH = window.innerHeight || cachedWinH;
            });
        }
        function setTagDom(el, state, hidden, text, leftPx, topPx, opStr) {
            if (!el) return;
            if (hidden) {
                if (!state._hidden) { el.classList.add("hidden"); state._hidden = true; }
                return;
            }
            if (state._hidden !== false) { el.classList.remove("hidden"); state._hidden = false; }
            if (state._txt !== text) { el.textContent = text; state._txt = text; }
            if (state._left === undefined || Math.abs(state._left - leftPx) >= 0.5) {
                state._left = leftPx;
                el.style.left = leftPx.toFixed(1) + "px";
            }
            if (state._top === undefined || Math.abs(state._top - topPx) >= 0.5) {
                state._top = topPx;
                el.style.top = topPx.toFixed(1) + "px";
            }
            if (state._op !== opStr) {
                state._op = opStr;
                el.style.opacity = opStr;
            }
        }

        function update(dt, activeInteractKey, inCombat) {
            time += dt;
            const cam = vfx.camera || window.__dqCam;
            const pPos = player && player.pos;
            const winW = cachedWinW;
            const winH = cachedWinH;
            const tagPadX = Math.min(winW * 0.5, 86);

            for (let i = 0; i < npcs.length; i++) {
                const n = npcs[i];
                if (n.mixer) n.mixer.update(dt);
                n.root.position.y = n.baseY;
                // 主角行近時 NPC 自然轉身面向主角，離開後緩緩轉回預設朝向
                if (pPos && n.root) {
                    const ndx = pPos.x - n.x, ndz = pPos.z - n.z;
                    const nd = Math.hypot(ndx, ndz);
                    const goalYaw = nd < 6.5 ? Math.atan2(ndx, ndz) : (n.rotY || 0);
                    let diff = goalYaw - n.root.rotation.y;
                    while (diff > Math.PI) diff -= Math.PI * 2;
                    while (diff < -Math.PI) diff += Math.PI * 2;
                    n.root.rotation.y += diff * Math.min(1, dt * 6.0);
                }
                if (n.ring) n.ring.material.opacity = 0.12 + Math.sin(time * 2.5 + i) * 0.04;
                if (n.tagEl && cam && pPos) {
                    const d = Math.hypot(pPos.x - n.x, pPos.z - n.z);
                    if (inCombat || d > 13 || !n.root || !n.root.visible) setTagDom(n.tagEl, n, true);
                    else {
                        const nx = n.root.position ? n.root.position.x : n.x;
                        const ny = n.root.position ? n.root.position.y : n.baseY;
                        const nz = n.root.position ? n.root.position.z : n.z;
                        if (isTagOccluded(cam.position, nx, nz)) {
                            setTagDom(n.tagEl, n, true);
                            continue;
                        }
                        tagProj.set(nx, ny + 2.25, nz).project(cam);
                        const sx = (tagProj.x * 0.5 + 0.5) * winW;
                        const sy = (-tagProj.y * 0.5 + 0.5) * winH;
                        if (tagProj.z < -1 || tagProj.z > 1 || tagProj.x < -0.98 || tagProj.x > 0.98 || tagProj.y < -0.95 || tagProj.y > 0.98 || isTagInHudZone(sx, sy, winW, winH)) {
                            setTagDom(n.tagEl, n, true);
                        } else {
                            const showE = activeInteractKey === ("npc:" + n.id);
                            const txt = showE ? `${n.avatar} ${n.name} [E]` : `${n.avatar} ${n.name}`;
                            const lx = Math.max(tagPadX, Math.min(winW - tagPadX, sx));
                            const nFade = d <= 9 ? 1 : Math.max(0.25, 1 - (d - 9) / 4);
                            setTagDom(n.tagEl, n, false, txt, lx, sy, nFade.toFixed(2));
                        }
                    }
                }
            }
            for (let i = 0; i < chests.length; i++) {
                const c = chests[i];
                if (c.ring && c.ring.visible) c.ring.rotation.z += dt * 1.2;
                if (c.tagEl && cam && pPos) {
                    if (inCombat || chestsOpened.includes(c.id)) { setTagDom(c.tagEl, c, true); continue; }
                    const d = Math.hypot(pPos.x - c.x, pPos.z - c.z);
                    if (d > 13 || !c.root || !c.root.visible) setTagDom(c.tagEl, c, true);
                    else {
                        const cx = c.root.position ? c.root.position.x : c.x;
                        const baseY = c.root.position ? c.root.position.y : (c.baseY !== undefined ? c.baseY : world.getWalkableHeight(c.x, c.z));
                        const cz = c.root.position ? c.root.position.z : c.z;
                        if (isTagOccluded(cam.position, cx, cz)) {
                            setTagDom(c.tagEl, c, true);
                            continue;
                        }
                        tagProj.set(cx, baseY + 1.05, cz).project(cam);
                        const sx = (tagProj.x * 0.5 + 0.5) * winW;
                        const sy = (-tagProj.y * 0.5 + 0.5) * winH;
                        if (tagProj.z < -1 || tagProj.z > 1 || tagProj.x < -0.98 || tagProj.x > 0.98 || tagProj.y < -0.95 || tagProj.y > 0.98 || isTagInHudZone(sx, sy, winW, winH)) {
                            setTagDom(c.tagEl, c, true);
                        } else {
                            const locked = c.requireBoss && !bossesDefeated.includes(c.requireBoss);
                            const showE = !locked && activeInteractKey === ("chest:" + c.id);
                            const txt = locked ? `🔒 ${c.name}（先擊敗首領）` : (showE ? `🎁 ${c.name} [E]` : `🎁 ${c.name}`);
                            const lx = Math.max(tagPadX, Math.min(winW - tagPadX, sx));
                            const cFade = d <= 9 ? 1 : Math.max(0.25, 1 - (d - 9) / 4);
                            setTagDom(c.tagEl, c, false, txt, lx, sy, cFade.toFixed(2));
                        }
                    }
                }
            }
        }

        function exportState() {
            return {
                currentZone: currentZoneId,
                heroName: DQ.getCustomHeroName ? DQ.getCustomHeroName() : "",
                clearedCitadel,
                tutorialStep,
                badges: badges.slice(),
                chestsOpened: chestsOpened.slice(),
                npcGifts: npcGifts.slice(),
                bossesDefeated: bossesDefeated.slice(),
                stats: Object.assign({}, stats),
                topicStats: JSON.parse(JSON.stringify(topicStats)),
                wrongIds: wrongIds.slice(),
                quizStreak,
                bestStreak,
                bounties: bounties.map((b) => ({ id: b.id, progress: b.progress })),
                bountiesCompleted,
                bountyCursor,
                trialRecords: JSON.parse(JSON.stringify(trialRecords)),
                weakTrialDate,
                secretBossDefeated,
                secretTitle
            };
        }

        function importState(data) {
            if (!data || typeof data !== "object") return;
            if (typeof data.heroName === "string" && data.heroName.trim() && DQ.setHeroName && !(DQ.getCustomHeroName && DQ.getCustomHeroName())) {
                DQ.setHeroName(data.heroName, true);
            }
            if (data.currentZone && DQ.ZONES && DQ.ZONES[data.currentZone]) currentZoneId = data.currentZone;
            if (data.clearedCitadel) clearedCitadel = true;
            if (typeof data.tutorialStep === "number") tutorialStep = Math.max(0, Math.min(4, Math.round(data.tutorialStep)));
            if (Array.isArray(data.badges)) badges = Array.from(new Set(data.badges));
            if (Array.isArray(data.chestsOpened)) chestsOpened = Array.from(new Set(data.chestsOpened));
            if (Array.isArray(data.npcGifts)) npcGifts = Array.from(new Set(data.npcGifts));
            if (Array.isArray(data.bossesDefeated)) bossesDefeated = Array.from(new Set(data.bossesDefeated));
            if (data.stats && typeof data.stats === "object") {
                stats = {
                    kills: Number(data.stats.kills) || 0,
                    quizCorrect: Number(data.stats.quizCorrect) || 0,
                    quizTotal: Number(data.stats.quizTotal) || 0,
                    linkTimeHits: Number(data.stats.linkTimeHits) || 0
                };
            }
            if (typeof data.tutorialStep !== "number" && (badges.length > 0 || stats.kills >= 3)) {
                tutorialStep = 4;
            }
            if (data.topicStats && typeof data.topicStats === "object") {
                const clean = {};
                Object.keys(data.topicStats).forEach((k) => {
                    const e = data.topicStats[k];
                    if (e && typeof e === "object") {
                        clean[k] = { ok: Math.max(0, Number(e.ok) || 0), total: Math.max(0, Number(e.total) || 0) };
                    }
                });
                topicStats = clean;
            }
            if (Array.isArray(data.wrongIds)) {
                wrongIds = Array.from(new Set(data.wrongIds.map(String))).slice(-30);
            }
            if (typeof data.quizStreak === "number") quizStreak = Math.max(0, Math.round(data.quizStreak));
            if (typeof data.bestStreak === "number") bestStreak = Math.max(quizStreak, Math.round(data.bestStreak));
            if (typeof data.bountiesCompleted === "number") bountiesCompleted = Math.max(0, Math.round(data.bountiesCompleted));
            if (typeof data.bountyCursor === "number") bountyCursor = Math.max(0, Math.round(data.bountyCursor) % BOUNTY_POOL.length);
            if (Array.isArray(data.bounties)) {
                bounties = data.bounties.map((b) => ({
                    id: b && typeof b.id === "string" ? b.id : "",
                    progress: b ? Math.max(0, Math.round(Number(b.progress) || 0)) : 0
                }));
            }
            ensureBounties();
            if (data.trialRecords && typeof data.trialRecords === "object") {
                const cleanTr = {};
                Object.keys(data.trialRecords).forEach((k) => {
                    const r = data.trialRecords[k];
                    if (r && typeof r === "object") {
                        const rk = RANK_WEIGHT[r.bestRank] ? r.bestRank : "";
                        cleanTr[k] = {
                            bestRank: rk,
                            bestTime: typeof r.bestTime === "number" && Number.isFinite(r.bestTime) ? Math.max(0, r.bestTime) : null,
                            bestScore: Math.max(0, Math.round(Number(r.bestScore) || 0)),
                            clears: Math.max(0, Math.round(Number(r.clears) || 0)),
                            sClaimed: !!r.sClaimed
                        };
                    }
                });
                trialRecords = cleanTr;
            }
            if (typeof data.weakTrialDate === "string") weakTrialDate = data.weakTrialDate;
            if (data.secretBossDefeated) secretBossDefeated = true;
            if (typeof data.secretTitle === "string") secretTitle = data.secretTitle;
            if (secretBossDefeated && !secretTitle) secretTitle = "討伐老師者";
            syncChestVisuals();
            syncSecretSwordVisual();
        }

        loadZone("zone1");

        return {
            get npcs() { return npcs; },
            get chests() { return chests; },
            loadZone,
            update,
            openDialog,
            openShop,
            openChest,
            closeAllModals,
            findNearestInteractable,
            interactWith,
            markBossDefeated,
            recordKill,
            recordQuizResult,
            recordBountyEvent,
            claimBounty,
            refreshBounties,
            getBountiesView,
            getReadyBountyCount,
            getTrialCourses,
            getTrialRecords: () => JSON.parse(JSON.stringify(trialRecords)),
            getTrialCrownStats,
            recordTrialResult,
            getWeakTopicChallenge,
            recordWeakTrialComplete,
            celebrate: showBadgeCelebration,
            completeBlacksmithTutorial,
            exportState,
            importState,
            getTutorialStep: () => tutorialStep,
            advanceTutorial: (nextStep) => {
                if (typeof nextStep === "number" && nextStep > tutorialStep) {
                    tutorialStep = Math.min(4, nextStep);
                    onSaveRequest(false);
                }
            },
            skipTutorial: () => { tutorialStep = 4; onSaveRequest(false); },
            getZoneExploration: () => {
                const total = chests.length;
                const opened = chests.filter((c) => chestsOpened.includes(c.id)).length;
                return { opened, total };
            },
            getWorldProgressSummary: () => {
                const zoneOrder = DQ.ZONE_ORDER || ["zone1", "zone2", "zone3", "zone4", "zone5"];
                const missingBadges = [];
                const zones = zoneOrder.map((zid) => {
                    const zCfg = (DQ.ZONES && DQ.ZONES[zid]) || { id: zid, name: zid, icon: "🗺️", recLevel: "" };
                    const zChests = ZONE_CHESTS[zid] || [];
                    const openedCnt = zChests.filter((c) => chestsOpened.includes(c.id)).length;
                    const bossDone = !!(zCfg.bossId && bossesDefeated.includes(zCfg.bossId));
                    const badgeDone = !!(zCfg.badgeId && badges.includes(zCfg.badgeId));
                    if (zCfg.badgeId && !badgeDone) missingBadges.push(zCfg.name);
                    const totalParts = zChests.length + (zCfg.bossId ? 1 : 0) + (zCfg.badgeId ? 1 : 0);
                    const doneParts = openedCnt + (bossDone ? 1 : 0) + (badgeDone ? 1 : 0);
                    const pct = totalParts > 0 ? Math.round((doneParts / totalParts) * 100) : 0;
                    return {
                        id: zid, name: zCfg.name, icon: zCfg.icon, recLevel: zCfg.recLevel || "",
                        bossDefeated: bossDone, badgeEarned: badgeDone,
                        hasBadge: !!zCfg.badgeId,
                        chestsOpenedCount: openedCnt, chestsTotal: zChests.length, pct
                    };
                });
                const bestiary = Object.values(DQ.MONSTERS || {}).map((m) => {
                    const cnt = sessionKillsByType[m.id] || 0;
                    const discovered = bossesDefeated.includes(m.id) || (m.id === "tutorial_slime" && tutorialStep >= 2) || cnt > 0;
                    return {
                        id: m.id, name: m.name, kind: m.kind || "normal",
                        hp: m.hp, shields: m.shields || 0, defeatedCount: cnt, discovered
                    };
                });
                return {
                    badgesEarned: badges.length,
                    badgesTotal: 4,
                    missingBadges,
                    zones,
                    bestiary
                };
            },
            isModalOpen: () => !!activeModal,
            isStylePreviewOpen: () => activeModal === "shop" && currentShopTab === "styles",
            getBadges: () => badges.slice(),
            hasClearedCitadel: () => clearedCitadel,
            isSecretSwordUnlocked,
            hasDefeatedSecretBoss: () => secretBossDefeated,
            getSecretTitle: () => secretTitle,
            markSecretBossDefeated: () => {
                if (!secretBossDefeated) {
                    secretBossDefeated = true;
                    secretTitle = "討伐老師者";
                }
                syncSecretSwordVisual();
                onSaveRequest(true);
            },
            getWrongIds: () => wrongIds.slice(),
            getTopicStats: () => JSON.parse(JSON.stringify(topicStats)),
            getQuizStreak: () => ({ current: quizStreak, best: bestStreak })
        };
    }

    DQ.createRPGSystem = createRPGSystem;
})();
