(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;

    if (CFG.IS_MOBILE) document.body.classList.add("is-touch");

    const heroNameEl = document.getElementById("hero-title-name");
    const hudHeroEl = document.getElementById("hud-hero-name");
    if (heroNameEl) heroNameEl.textContent = CFG.HERO_NAME;
    if (hudHeroEl) hudHeroEl.textContent = CFG.HERO_SHORT;

    const canvas = document.getElementById("gl");
    const rSys = DQ.createRenderer(canvas);
    window.__dqCam = rSys.camera;
    const vfx = DQ.createVFX(rSys.scene, rSys.camera);

    const loadFill = document.getElementById("load-fill");
    const loadText = document.getElementById("load-text");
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
    const comboBadge = document.getElementById("combo-badge");
    const zoneToast = document.getElementById("zone-toast");
    const heartsRow = document.getElementById("hearts-row");
    const hudLv = document.getElementById("hud-lv");
    const invGold = document.getElementById("inv-gold");
    const invPotion = document.getElementById("inv-potion");
    const invHint = document.getElementById("inv-hint");

    let world = null;
    let player = null;
    let camCtrl = null;
    let input = null;
    let quiz = null;
    let combat = null;
    let started = false;
    let lastTime = performance.now();
    let comboHideTimer = 0;
    let prevHitCount = 0;

    async function boot() {
        const urls = Array.from(new Set([
            ...DQ.World.getRequiredUrls(),
            ...DQ.Player.getRequiredUrls()
        ]));

        await DQ.Assets.preloadList(urls, (ratio, url, done, total) => {
            if (loadFill) loadFill.style.width = Math.max(8, Math.round(ratio * 100)) + "%";
            if (loadText) {
                const name = url.split("/").pop();
                loadText.textContent = `載入 3D 世界資源 (${done}/${total}) · ${name}`;
            }
        });

        if (loadText) loadText.textContent = "組裝草原、石磚魔王城、怪物與 DSE 題庫…";
        world = DQ.World.createWorld(rSys.scene, vfx);
        world.buildGrass(CFG.QUALITY_PRESETS[rSys.getQuality()].grassCount);
        player = DQ.Player.createPlayer(rSys.scene, world, vfx);
        camCtrl = DQ.createCameraController(rSys.camera, world, vfx);
        input = DQ.createInput(canvas, camCtrl);

        quiz = DQ.createQuizSystem({
            getHints: () => player.getStats().hints,
            consumeHint: () => player.consumeHint(),
            onOpen: () => {
                input.setEnabled(false);
            },
            onClose: () => {
                if (started) input.setEnabled(true);
            }
        });

        combat = DQ.createCombatSystem(rSys.scene, world, player, vfx, quiz);
        player.setAttackCallback((pPos, pYaw, step, weaponSpec) => {
            combat.handlePlayerAttack(pPos, pYaw, step, weaponSpec);
            const hc = player.getStats().hitCount;
            if (hc > prevHitCount && comboBadge) {
                prevHitCount = hc;
                comboBadge.textContent = `連擊 ×${hc}`;
                comboBadge.classList.remove("hidden");
                comboHideTimer = 1.6;
            } else if (hc === 0) {
                prevHitCount = 0;
            }
        });

        bindToolbar();
        const qCount = quiz.getCount();
        if (loadFill) loadFill.style.width = "100%";
        if (loadText) loadText.textContent = `準備就緒！已載入 ${qCount} 條雙語 DSE 題庫`;
        if (startBtn) {
            startBtn.disabled = false;
            startBtn.textContent = "⚔️ 踏上討伐之旅";
            startBtn.addEventListener("click", startGame);
        }

        requestAnimationFrame(loop);
    }

    function startGame() {
        if (started) return;
        started = true;
        DQ.SFX.unlock();
        DQ.SFX.chime();
        titleOverlay.classList.add("hidden");
        hud.classList.remove("hidden");
        if (CFG.IS_MOBILE) touchControls.classList.remove("hidden");
        input.setEnabled(true);
        if (zoneToast) {
            zoneToast.classList.remove("hidden");
            setTimeout(() => zoneToast.classList.add("hidden"), 3500);
        }
    }

    function bindToolbar() {
        const weaponBtns = document.querySelectorAll("[data-weapon]");
        weaponBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                DQ.SFX.unlock();
                DQ.SFX.equip();
                const id = btn.getAttribute("data-weapon");
                const spec = player.attachWeapon(id);
                weaponBtns.forEach((b) => b.classList.toggle("active", b === btn));
                if (spec) {
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), `裝備：${spec.name}`, "info");
                }
            });
        });

        const styleBtn = document.getElementById("hero-style-btn");
        if (styleBtn) {
            let switchingStyle = false;
            styleBtn.addEventListener("click", async () => {
                if (switchingStyle) return;
                switchingStyle = true;
                DQ.SFX.unlock();
                DQ.SFX.equip();
                const order = CFG.HERO_STYLE_ORDER;
                const cur = player.getStats().heroStyleId;
                const nextId = order[(order.indexOf(cur) + 1) % order.length];
                const nextSpec = CFG.HERO_STYLES[nextId];
                styleBtn.textContent = `⏳ ${nextSpec.name}`;
                const spec = await player.switchHeroStyle(nextId);
                styleBtn.textContent = `🎭 ${spec.name}`;
                vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.55, player.pos.z), `造型：${spec.name}`, "info");
                switchingStyle = false;
            });
        }

        const shieldBtn = document.getElementById("shield-toggle-btn");
        if (shieldBtn) {
            shieldBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                DQ.SFX.equip();
                const next = player.getStats().shieldId === "round" ? "rect" : "round";
                const spec = player.attachShield(next);
                shieldBtn.textContent = `🛡️ ${spec.name}`;
            });
        }

        const qBtn = document.getElementById("quality-btn");
        if (qBtn) {
            qBtn.textContent = `畫質：${CFG.QUALITY_PRESETS[rSys.getQuality()].label}`;
            qBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                const order = CFG.QUALITY_ORDER;
                const nextKey = order[(order.indexOf(rSys.getQuality()) + 1) % order.length];
                const preset = rSys.applyQuality(nextKey);
                world.buildGrass(preset.grassCount);
                qBtn.textContent = `畫質：${preset.label}`;
            });
        }

        const mBtn = document.getElementById("mute-btn");
        if (mBtn) {
            mBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                const muted = DQ.SFX.toggleMute();
                mBtn.textContent = muted ? "🔇" : "🔊";
            });
        }
    }

    function drawMinimap() {
        if (!minimapCtx || !player) return;
        const W = minimapCanvas.width;
        const H = minimapCanvas.height;
        const cx = W / 2;
        const cy = H / 2;
        const scale = 0.72;

        minimapCtx.clearRect(0, 0, W, H);
        minimapCtx.save();
        minimapCtx.beginPath();
        minimapCtx.arc(cx, cy, cx - 2, 0, Math.PI * 2);
        minimapCtx.clip();

        minimapCtx.fillStyle = "#2b5e36";
        minimapCtx.fillRect(0, 0, W, H);

        const toMapX = (wx) => cx + (wx - player.pos.x) * scale;
        const toMapY = (wz) => cy + (wz - player.pos.z) * scale;

        minimapCtx.strokeStyle = "#38bfe8";
        minimapCtx.lineWidth = 6;
        minimapCtx.beginPath();
        for (let x = -80; x <= 80; x += 6) {
            const mx = toMapX(x);
            const my = toMapY(world.getStreamZ(x));
            if (x === -80) minimapCtx.moveTo(mx, my);
            else minimapCtx.lineTo(mx, my);
        }
        minimapCtx.stroke();

        minimapCtx.strokeStyle = "#d9c28c";
        minimapCtx.lineWidth = 4;
        minimapCtx.beginPath();
        minimapCtx.moveTo(toMapX(0), toMapY(15));
        minimapCtx.lineTo(toMapX(0), toMapY(-56));
        minimapCtx.stroke();

        // 神廟青點 & 村莊黃點
        minimapCtx.fillStyle = "#38e8ff";
        minimapCtx.beginPath();
        minimapCtx.arc(toMapX(CFG.WORLD.SHRINE_POS.x), toMapY(CFG.WORLD.SHRINE_POS.z), 4.5, 0, Math.PI * 2);
        minimapCtx.fill();

        minimapCtx.fillStyle = "#f5d061";
        minimapCtx.beginPath();
        minimapCtx.arc(toMapX(CFG.WORLD.VILLAGE_POS.x), toMapY(CFG.WORLD.VILLAGE_POS.z), 3.5, 0, Math.PI * 2);
        minimapCtx.fill();

        // 怪物生態雷達點
        if (combat) {
            combat.enemies.forEach((e) => {
                if (!e.alive) return;
                minimapCtx.fillStyle = e.tpl.mapColor || "#ff6b6b";
                const r = e.tpl.kind === "boss" ? 5 : e.tpl.kind === "elite" ? 3.8 : 2.6;
                minimapCtx.beginPath();
                minimapCtx.arc(toMapX(e.x), toMapY(e.z), r, 0, Math.PI * 2);
                minimapCtx.fill();
            });
        }

        minimapCtx.translate(cx, cy);
        minimapCtx.rotate(-player.getYaw() + Math.PI);
        minimapCtx.fillStyle = "#fff";
        minimapCtx.beginPath();
        minimapCtx.moveTo(0, -6);
        minimapCtx.lineTo(4.5, 5);
        minimapCtx.lineTo(0, 2.5);
        minimapCtx.lineTo(-4.5, 5);
        minimapCtx.closePath();
        minimapCtx.fill();
        minimapCtx.restore();
    }

    let lastPoiTitle = "";

    function updateHUD(dt) {
        if (!started || !player) return;
        const st = player.getStamina();
        const full = st.value >= st.max - 0.5 && !st.exhausted;
        if (stamRing && stamInner) {
            stamRing.classList.toggle("hidden", full);
            if (!full) {
                const C = 150.8;
                stamInner.style.strokeDashoffset = String(C * (1 - st.value / st.max));
                stamInner.classList.toggle("low", st.exhausted || st.value < 25);
            }
        }

        const stats = player.getStats();
        const spFill = document.getElementById("sp-fill");
        if (spFill) spFill.style.width = `${Math.round(stats.sp)}%`;
        if (hudLv) hudLv.textContent = `LV ${stats.level}`;
        if (invGold) invGold.textContent = `🪙 ${stats.gold}`;
        if (invPotion) invPotion.textContent = `🧪 ${stats.potions}`;
        if (invHint) invHint.textContent = `💡 ${stats.hints}`;
        if (heartsRow) {
            const totalHearts = Math.max(5, Math.ceil(stats.maxHp / 20));
            const filled = Math.max(0, Math.ceil(stats.hp / 20));
            heartsRow.textContent = "❤️".repeat(Math.min(filled, totalHearts)) + "🖤".repeat(Math.max(0, totalHearts - filled));
        }

        if (comboHideTimer > 0) {
            comboHideTimer -= dt;
            if (comboHideTimer <= 0 && comboBadge) comboBadge.classList.add("hidden");
        }

        const poi = world.findNearestPOI(player.pos);
        if (poi && poiBanner && (!quiz || !quiz.isOpen())) {
            poiBanner.classList.remove("hidden");
            if (poi.title !== lastPoiTitle) {
                lastPoiTitle = poi.title;
                poiTitle.textContent = poi.title;
                poiSub.textContent = poi.sub;
            }
        } else if (poiBanner) {
            poiBanner.classList.add("hidden");
            lastPoiTitle = "";
        }

        drawMinimap();
    }

    let titleOrbit = 0;

    function loop(now) {
        requestAnimationFrame(loop);
        const rawDt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        if (!world || !player) return;

        vfx.update(rawDt);
        const timeScale = vfx.getTimeScale() * (combat ? combat.getTimeScale() : 1.0);
        const dt = rawDt * timeScale;

        if (!started) {
            titleOrbit += rawDt * 0.14;
            const r = 24;
            rSys.camera.position.set(Math.sin(titleOrbit) * r, 9.5 + Math.sin(titleOrbit * 1.3) * 1.6, 8 + Math.cos(titleOrbit) * r);
            rSys.camera.lookAt(0, 2.2, -16);
            world.update(dt, player.pos);
            rSys.updateAtmosphere(rawDt, player.pos);
            rSys.renderer.render(rSys.scene, rSys.camera);
            return;
        }

        const inp = input.sample();
        if (inp.mathJustPressed && combat) combat.triggerMathSkill();
        if (inp.lockJustPressed && combat) combat.toggleLock();
        if (inp.potionJustPressed) player.usePotion();

        const locked = combat ? combat.getLocked() : null;
        player.setLockTarget(locked && locked.alive ? { x: locked.x, z: locked.z } : null);

        if (!quiz || !quiz.isOpen()) {
            player.update(dt, inp, camCtrl.getYaw());
            const moving = Math.hypot(inp.moveX, inp.moveY) > 0.1;
            camCtrl.update(rawDt, player.pos, player.getYaw(), moving, inp.keyTurn, locked && locked.alive ? { x: locked.x, z: locked.z } : null);
        }
        input.clearEdges();

        if (combat) combat.update(dt, rawDt, player.pos);
        world.update(dt, player.pos);
        rSys.updateAtmosphere(rawDt, player.pos);
        updateHUD(rawDt);
        rSys.renderer.render(rSys.scene, rSys.camera);
    }

    boot();
})();
