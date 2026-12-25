(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;

    if (CFG.IS_MOBILE) document.body.classList.add("is-touch");

    // 若已登入 Mathsland，仍以遊戲設定主角「柏霖（Simon）」為主，僅於副標籤呼應
    const heroNameEl = document.getElementById("hero-title-name");
    const hudHeroEl = document.getElementById("hud-hero-name");
    if (heroNameEl) heroNameEl.textContent = CFG.HERO_NAME;
    if (hudHeroEl) hudHeroEl.textContent = CFG.HERO_SHORT;

    const canvas = document.getElementById("gl");
    const rSys = DQ.createRenderer(canvas);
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

    // 心形 HP 條初始化
    const heartsRow = document.getElementById("hearts-row");
    if (heartsRow) heartsRow.textContent = "❤️❤️❤️❤️❤️";

    let world = null;
    let player = null;
    let camCtrl = null;
    let input = null;
    let started = false;
    let lastTime = performance.now();
    let comboHideTimer = 0;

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

        if (loadText) loadText.textContent = "組裝草原地形、神廟光柱與柏霖裝備…";
        world = DQ.World.createWorld(rSys.scene, vfx);
        world.buildGrass(CFG.QUALITY_PRESETS[rSys.getQuality()].grassCount);
        player = DQ.Player.createPlayer(rSys.scene, world, vfx);
        camCtrl = DQ.createCameraController(rSys.camera, world, vfx);
        input = DQ.createInput(canvas, camCtrl);

        // 練習史萊姆打擊判定（讓老師 M1 即時感受 3 連揮劍與 Hit-stop）
        player.setAttackCallback((pPos, pYaw, step, weaponSpec) => {
            const reach = weaponSpec.reach + (step === 3 ? 0.9 : 0);
            const fwdX = Math.sin(pYaw);
            const fwdZ = Math.cos(pYaw);
            let hitAny = false;

            for (let i = 0; i < world.slimes.length; i++) {
                const s = world.slimes[i];
                if (!s.alive) continue;
                const dx = s.x - pPos.x;
                const dz = s.z - pPos.z;
                const dist = Math.hypot(dx, dz);
                if (dist > reach + s.radius) continue;

                // 迴旋斬 360° 全方向判定，普通斬檢查前方錐角
                if (step < 3 && dist > 0.2) {
                    const dot = (dx / dist) * fwdX + (dz / dist) * fwdZ;
                    if (dot < 0.08) continue;
                }

                hitAny = true;
                const dmg = Math.round(weaponSpec.dmg * (step === 3 ? 1.85 : step === 2 ? 1.15 : 1.0));
                s.hp -= dmg;
                s.flash = 0.22;
                const push = step === 3 ? 11.5 : 6.4;
                const ang = Math.atan2(dx, dz);
                s.vx += Math.sin(ang) * push;
                s.vz += Math.cos(ang) * push;

                const hitPos = new THREE.Vector3(s.x, world.getTerrainHeight(s.x, s.z) + 1.05, s.z);
                vfx.spawnBurst(hitPos, { color: step === 3 ? 0x38e8ff : 0xffe47a, count: step === 3 ? 18 : 10, speed: step === 3 ? 7.2 : 5.2 });
                vfx.spawnFloatText(hitPos, step === 3 ? `💥 ${dmg}!` : `${dmg}`, step === 3 ? "crit" : "");

                const combo = player.registerHit();
                if (comboBadge) {
                    comboBadge.textContent = `連擊 ×${combo}`;
                    comboBadge.classList.remove("hidden");
                    comboHideTimer = 1.6;
                }

                if (s.hp <= 0) {
                    s.alive = false;
                    s.respawn = 3.2;
                    s.root.visible = false;
                    DQ.SFX.slimePop();
                    vfx.spawnBurst(hitPos, { color: 0x5df28b, count: 22, speed: 6.8, size: 0.2 });
                    vfx.spawnFloatText(new THREE.Vector3(s.x, hitPos.y + 0.5, s.z), "擊破！3秒重生", "info");
                }
            }

            if (hitAny) {
                DQ.SFX.hit(step === 3);
                vfx.triggerHitStop(step === 3 ? 0.068 : 0.042, step === 3 ? 0.28 : 0.14);
            }
        });

        bindToolbar();
        if (loadFill) loadFill.style.width = "100%";
        if (loadText) loadText.textContent = "準備就緒！柏霖（Simon）隨時出發！";
        if (startBtn) {
            startBtn.disabled = false;
            startBtn.textContent = "⚔️ 踏上討伐之旅";
            startBtn.addEventListener("click", startGame);
        }

        // 開場標題背景緩慢繞行草原展示 3D 質感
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
        // 武器外觀即時試換
        const weaponBtns = document.querySelectorAll("[data-weapon]");
        weaponBtns.forEach((btn) => {
            btn.addEventListener("click", () => {
                DQ.SFX.unlock();
                DQ.SFX.equip();
                const id = btn.getAttribute("data-weapon");
                const spec = player.attachWeapon(id);
                weaponBtns.forEach((b) => b.classList.toggle("active", b === btn));
                if (spec) {
                    vfx.spawnFloatText(
                        new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z),
                        `裝備：${spec.name}`,
                        "info"
                    );
                }
            });
        });

        // 柏霖造型快捷切換（按需懶載入 Knight / Ranger / Mage / Rogue）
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
                vfx.spawnFloatText(
                    new THREE.Vector3(player.pos.x, player.pos.y + 2.55, player.pos.z),
                    `造型：${spec.name}`,
                    "info"
                );
                switchingStyle = false;
            });
        }

        // 盾牌切換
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

        // 畫質切換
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

        // 靜音切換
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
        const scale = 0.72; // 1m = 0.72px

        minimapCtx.clearRect(0, 0, W, H);
        minimapCtx.save();
        minimapCtx.beginPath();
        minimapCtx.arc(cx, cy, cx - 2, 0, Math.PI * 2);
        minimapCtx.clip();

        // 草原底色
        minimapCtx.fillStyle = "#2b5e36";
        minimapCtx.fillRect(0, 0, W, H);

        const toMapX = (wx) => cx + (wx - player.pos.x) * scale;
        const toMapY = (wz) => cy + (wz - player.pos.z) * scale;

        // 小溪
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

        // 主要道路與木橋
        minimapCtx.strokeStyle = "#d9c28c";
        minimapCtx.lineWidth = 4;
        minimapCtx.beginPath();
        minimapCtx.moveTo(toMapX(0), toMapY(15));
        minimapCtx.lineTo(toMapX(0), toMapY(-56));
        minimapCtx.stroke();

        // 神廟光點
        minimapCtx.fillStyle = "#38e8ff";
        minimapCtx.beginPath();
        minimapCtx.arc(toMapX(CFG.WORLD.SHRINE_POS.x), toMapY(CFG.WORLD.SHRINE_POS.z), 4.5, 0, Math.PI * 2);
        minimapCtx.fill();

        // 村莊黃點
        minimapCtx.fillStyle = "#f5d061";
        minimapCtx.beginPath();
        minimapCtx.arc(toMapX(CFG.WORLD.VILLAGE_POS.x), toMapY(CFG.WORLD.VILLAGE_POS.z), 3.5, 0, Math.PI * 2);
        minimapCtx.fill();

        // 練習史萊姆綠點
        minimapCtx.fillStyle = "#62ff9b";
        world.slimes.forEach((s) => {
            if (!s.alive) return;
            minimapCtx.beginPath();
            minimapCtx.arc(toMapX(s.x), toMapY(s.z), 2.8, 0, Math.PI * 2);
            minimapCtx.fill();
        });

        // 主角朝向箭頭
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

        if (comboHideTimer > 0) {
            comboHideTimer -= dt;
            if (comboHideTimer <= 0 && comboBadge) comboBadge.classList.add("hidden");
        }

        const poi = world.findNearestPOI(player.pos);
        if (poi && poiBanner) {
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
        const dt = rawDt * vfx.getTimeScale();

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
        player.update(dt, inp, camCtrl.getYaw());
        const moving = Math.hypot(inp.moveX, inp.moveY) > 0.1;
        camCtrl.update(rawDt, player.pos, player.getYaw(), moving, inp.keyTurn);
        input.clearEdges();

        world.update(dt, player.pos);
        rSys.updateAtmosphere(rawDt, player.pos);
        updateHUD(rawDt);
        rSys.renderer.render(rSys.scene, rSys.camera);
    }

    boot();
})();
