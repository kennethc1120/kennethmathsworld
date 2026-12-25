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
    const poiActionBtn = document.getElementById("poi-action-btn");
    const comboBadge = document.getElementById("combo-badge");
    const zoneToast = document.getElementById("zone-toast");
    const heartsRow = document.getElementById("hearts-row");
    const hudLv = document.getElementById("hud-lv");
    const invGold = document.getElementById("inv-gold");
    const invPotion = document.getElementById("inv-potion");
    const invHint = document.getElementById("inv-hint");
    const badgesRow = document.getElementById("badges-row");
    const cloudStatus = document.getElementById("cloud-status");

    let world = null;
    let player = null;
    let camCtrl = null;
    let input = null;
    let saveSys = null;
    let quiz = null;
    let combat = null;
    let rpg = null;
    let started = false;
    let lastTime = performance.now();
    let comboHideTimer = 0;
    let prevHitCount = 0;
    let currentInteract = null;

    function triggerSave(immediateCloud) {
        if (!saveSys || !player || !rpg) return;
        const snap = saveSys.buildSnapshot(player, rpg.exportState());
        return saveSys.saveNow(snap, !!immediateCloud);
    }

    function updateInputLock() {
        if (!input || !started) return;
        const blocked = (quiz && quiz.isOpen()) || (rpg && rpg.isModalOpen());
        input.setEnabled(!blocked);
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
    }

    async function boot() {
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

        await DQ.Assets.preloadList(urls, (ratio, url, done, total) => {
            if (loadFill) loadFill.style.width = Math.max(8, Math.round(ratio * 100)) + "%";
            if (loadText) {
                const name = url.split("/").pop();
                loadText.textContent = `載入 3D 世界資源 (${done}/${total}) · ${name}`;
            }
        });

        if (loadText) loadText.textContent = "組裝草原、村莊 NPC、寶箱與讀取雲端存檔…";
        world = DQ.World.createWorld(rSys.scene, vfx);
        world.buildGrass(CFG.QUALITY_PRESETS[rSys.getQuality()].grassCount);
        player = DQ.Player.createPlayer(rSys.scene, world, vfx);
        camCtrl = DQ.createCameraController(rSys.camera, world, vfx);
        input = DQ.createInput(canvas, camCtrl);

        quiz = DQ.createQuizSystem({
            getHints: () => player.getStats().hints,
            consumeHint: () => player.consumeHint(),
            onOpen: () => updateInputLock(),
            onClose: () => updateInputLock()
        });

        rpg = DQ.createRPGSystem(rSys.scene, world, player, vfx, {
            onModalChange: () => updateInputLock(),
            onSaveRequest: (imm) => {
                renderBadgesHUD();
                syncWeaponToolbar();
                triggerSave(imm);
            }
        });

        combat = DQ.createCombatSystem(rSys.scene, world, player, vfx, quiz, {
            onKill: () => {
                if (rpg) rpg.recordKill();
            },
            onBossDefeated: (bossId) => {
                if (rpg) rpg.markBossDefeated(bossId);
            },
            onQuizDone: (res) => {
                if (rpg) rpg.recordQuizResult(res);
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
            } else if (hc === 0) {
                prevHitCount = 0;
            }
        });

        // 讀取本機／Google 帳號雲端存檔並還原
        const loaded = await saveSys.loadInitial();
        if (loaded && loaded.save) {
            player.applySaveData(loaded.save);
            rpg.importState(loaded.save);
            if (loaded.session && loaded.session.name && loaded.session.type === "tcss" && hudHeroEl) {
                hudHeroEl.textContent = `柏霖 (${loaded.session.name.slice(0, 8)})`;
            }
        }

        if (poiActionBtn) {
            poiActionBtn.addEventListener("click", (e) => {
                e.stopPropagation();
                if (currentInteract && rpg) {
                    rpg.interactWith(currentInteract, () => combat.triggerMathSkill());
                }
            });
        }

        bindToolbar();
        syncWeaponToolbar();
        renderBadgesHUD();

        const qCount = quiz.getCount();
        const srcTag = loaded && loaded.source === "cloud" ? "已同步雲端存檔" : loaded && loaded.source === "local" ? "已載入本機進度" : "全新冒險";
        if (loadFill) loadFill.style.width = "100%";
        if (loadText) loadText.textContent = `準備就緒！${srcTag} · ${qCount} 條雙語 DSE 題庫`;
        if (startBtn) {
            startBtn.disabled = false;
            startBtn.textContent = loaded && loaded.save ? "⚔️ 繼續柏霖的冒險" : "⚔️ 踏上討伐之旅";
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
        updateInputLock();
        if (zoneToast) {
            zoneToast.classList.remove("hidden");
            setTimeout(() => zoneToast.classList.add("hidden"), 3500);
        }
    }

    function syncWeaponToolbar() {
        if (!player) return;
        const st = player.getStats();
        document.querySelectorAll("[data-weapon]").forEach((btn) => {
            const id = btn.getAttribute("data-weapon");
            const unlocked = st.unlockedWeapons.includes(id);
            btn.classList.toggle("active", st.weaponId === id);
            btn.style.opacity = unlocked ? "1" : "0.55";
        });
        const shieldBtn = document.getElementById("shield-toggle-btn");
        if (shieldBtn && DQ.ITEMS && DQ.ITEMS.SHIELDS[st.shieldId]) {
            shieldBtn.textContent = `🛡️ ${st.shieldId === "rect" ? "方" : "圓"}`;
        }
        const styleBtn = document.getElementById("hero-style-btn");
        if (styleBtn && CFG.HERO_STYLES[st.heroStyleId]) {
            styleBtn.textContent = `🎭 ${CFG.HERO_STYLES[st.heroStyleId].name}`;
        }
    }

    function bindToolbar() {
        const weaponBtns = document.querySelectorAll("[data-weapon]");
        weaponBtns.forEach((btn) => {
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
                syncWeaponToolbar();
                triggerSave(false);
                if (spec) {
                    const lv = st.weaponLevels[id] || 0;
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), `裝備：${spec.name}${lv ? " +" + lv : ""}`, "info");
                }
            });
        });

        const shopBtn = document.getElementById("shop-open-btn");
        if (shopBtn) {
            shopBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                if (rpg) rpg.openShop("weapons");
            });
        }

        const saveBtn = document.getElementById("save-now-btn");
        if (saveBtn) {
            saveBtn.addEventListener("click", async () => {
                DQ.SFX.unlock();
                DQ.SFX.equip();
                const res = await triggerSave(true);
                vfx.spawnFloatText(
                    new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z),
                    res && res.ok ? "☁️ 已儲存至雲端！" : "💾 已儲存於本機！",
                    "info"
                );
            });
        }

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
                triggerSave(false);
                vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.55, player.pos.z), `造型：${spec.name}`, "info");
                switchingStyle = false;
            });
        }

        const shieldBtn = document.getElementById("shield-toggle-btn");
        if (shieldBtn) {
            shieldBtn.addEventListener("click", () => {
                DQ.SFX.unlock();
                const st = player.getStats();
                const next = st.shieldId === "round" ? "rect" : "round";
                if (!st.unlockedShields.includes(next)) {
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), "請到「🔨 鐵匠舖」鍛造堅壁方盾！", "info");
                    if (rpg) rpg.openShop("shields");
                    return;
                }
                DQ.SFX.equip();
                player.attachShield(next);
                syncWeaponToolbar();
                triggerSave(false);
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

        // 神廟青點
        minimapCtx.fillStyle = "#38e8ff";
        minimapCtx.beginPath();
        minimapCtx.arc(toMapX(CFG.WORLD.SHRINE_POS.x), toMapY(CFG.WORLD.SHRINE_POS.z), 4.5, 0, Math.PI * 2);
        minimapCtx.fill();

        // NPC 黃點 & 未開寶箱金方塊
        if (rpg) {
            rpg.npcs.forEach((n) => {
                minimapCtx.fillStyle = n.id === "blacksmith" ? "#ff9f43" : "#fde047";
                minimapCtx.beginPath();
                minimapCtx.arc(toMapX(n.x), toMapY(n.z), 3.0, 0, Math.PI * 2);
                minimapCtx.fill();
            });
            const opened = rpg.exportState().chestsOpened || [];
            rpg.chests.forEach((c) => {
                if (opened.includes(c.id)) return;
                minimapCtx.fillStyle = "#ffd166";
                minimapCtx.fillRect(toMapX(c.x) - 3, toMapY(c.z) - 3, 6, 6);
            });
        }

        // 怪物雷達點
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

        const modalBusy = (quiz && quiz.isOpen()) || (rpg && rpg.isModalOpen());
        const inter = rpg ? rpg.findNearestInteractable(player.pos) : null;
        currentInteract = inter;
        if (inter && poiBanner && !modalBusy) {
            poiBanner.classList.remove("hidden");
            if (inter.title !== lastPoiTitle) {
                lastPoiTitle = inter.title;
                poiTitle.textContent = inter.title;
                poiSub.textContent = inter.sub;
            }
            if (poiActionBtn) {
                poiActionBtn.classList.remove("hidden");
                poiActionBtn.textContent = CFG.IS_MOBILE ? `👆 ${inter.btnLabel}` : `E · ${inter.btnLabel}`;
            }
        } else {
            const poi = world.findNearestPOI(player.pos);
            if (poi && poiBanner && !modalBusy) {
                poiBanner.classList.remove("hidden");
                if (poi.title !== lastPoiTitle) {
                    lastPoiTitle = poi.title;
                    poiTitle.textContent = poi.title;
                    poiSub.textContent = poi.sub;
                }
                if (poiActionBtn) poiActionBtn.classList.add("hidden");
            } else if (poiBanner) {
                poiBanner.classList.add("hidden");
                lastPoiTitle = "";
            }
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
        const pausedByModal = (rpg && rpg.isModalOpen()) ? 0.0 : 1.0;
        const timeScale = vfx.getTimeScale() * (combat ? combat.getTimeScale() : 1.0) * pausedByModal;
        const dt = rawDt * timeScale;

        if (!started) {
            titleOrbit += rawDt * 0.14;
            const r = 24;
            rSys.camera.position.set(Math.sin(titleOrbit) * r, 9.5 + Math.sin(titleOrbit * 1.3) * 1.6, 8 + Math.cos(titleOrbit) * r);
            rSys.camera.lookAt(0, 2.2, -16);
            if (rpg) rpg.update(rawDt);
            world.update(dt, player.pos);
            rSys.updateAtmosphere(rawDt, player.pos);
            rSys.renderer.render(rSys.scene, rSys.camera);
            return;
        }

        const inp = input.sample();
        const modalBusy = (quiz && quiz.isOpen()) || (rpg && rpg.isModalOpen());
        if (!modalBusy) {
            if (inp.interactJustPressed && currentInteract && rpg) {
                rpg.interactWith(currentInteract, () => combat.triggerMathSkill());
            } else if (inp.mathJustPressed && combat) {
                combat.triggerMathSkill();
            }
            if (inp.lockJustPressed && combat) combat.toggleLock();
            if (inp.potionJustPressed) player.usePotion();

            const locked = combat ? combat.getLocked() : null;
            player.setLockTarget(locked && locked.alive ? { x: locked.x, z: locked.z } : null);

            player.update(dt, inp, camCtrl.getYaw());
            const moving = Math.hypot(inp.moveX, inp.moveY) > 0.1;
            camCtrl.update(rawDt, player.pos, player.getYaw(), moving, inp.keyTurn, locked && locked.alive ? { x: locked.x, z: locked.z } : null);
        }
        input.clearEdges();

        if (rpg) rpg.update(rawDt);
        if (combat) combat.update(dt, rawDt, player.pos);
        world.update(dt, player.pos);
        rSys.updateAtmosphere(rawDt, player.pos);
        updateHUD(rawDt);
        rSys.renderer.render(rSys.scene, rSys.camera);
    }

    boot();
})();
