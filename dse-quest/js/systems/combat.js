(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;
    const Assets = DQ.Assets;
    const SFX = DQ.SFX;

    const ANIM_CANDIDATES = {
        idle:   ["CharacterArmature|Idle", "CharacterArmature|Flying_Idle", "idle"],
        walk:   ["CharacterArmature|Walk", "CharacterArmature|Fast_Flying", "walk"],
        attack: ["CharacterArmature|Bite_Front", "CharacterArmature|Headbutt", "CharacterArmature|Punch", "spin"],
        hit:    ["CharacterArmature|HitRecieve", "CharacterArmature|HitReact", "hurt"],
        death:  ["CharacterArmature|Death", "die", "sleep"]
    };

    function resolveClip(clips, key) {
        const names = ANIM_CANDIDATES[key] || [];
        for (let i = 0; i < names.length; i++) {
            if (clips[names[i]]) return clips[names[i]];
        }
        return clips[Object.keys(clips)[0]] || null;
    }

    function createCombatSystem(scene, world, player, vfx, quiz, callbacks) {
        const cb = callbacks || {};
        const group = new THREE.Group();
        scene.add(group);

        let enemies = [];
        const hudLayer = document.getElementById("enemy-hud-layer");
        const bossBar = document.getElementById("boss-bar");
        const bossNameEl = document.getElementById("boss-name");
        const bossHpFill = document.getElementById("boss-hp-fill");
        const bossShieldEl = document.getElementById("boss-shields");
        const lockMarker = document.getElementById("lock-marker");
        const linkVignette = document.getElementById("link-time-vignette");
        const projVec = new THREE.Vector3();

        let lockedEnemy = null;
        let linkTimeTimer = 0;
        let spawnSafeTimer = 5.0;
        let bossEngaged = false;
        let time = 0;

        function setSpawnGrace(sec) {
            spawnSafeTimer = Math.max(0, Number(sec) || 0);
        }

        function isInVillageSafeZone(px, pz) {
            const zid = world.getCurrentZone ? world.getCurrentZone() : "zone1";
            return zid === "zone1" && pz > -1.5 && Math.abs(px) < 16.5;
        }

        function clearEnemies() {
            while (group.children.length > 0) group.remove(group.children[0]);
            enemies.forEach((e) => {
                if (e.barEl && e.barEl.parentNode) e.barEl.parentNode.removeChild(e.barEl);
            });
            enemies = [];
            lockedEnemy = null;
            if (bossEngaged) {
                bossEngaged = false;
                if (cb.onBossEngage) cb.onBossEngage(false);
            }
            if (bossBar) bossBar.classList.add("hidden");
            if (lockMarker) lockMarker.classList.add("hidden");
        }

        function spawnOne(specCfg) {
            const tpl = DQ.MONSTERS[specCfg.type];
            if (!tpl) return null;

            const url = (tpl.fromChar ? CFG.PATHS.CHAR : CFG.PATHS.MON) + tpl.file;
            const rig = Assets.cloneSkinned(url);
            let root = null, mixer = null;
            const clips = {};
            if (rig) {
                root = Assets.normalizeToGround(rig.scene, tpl.height, Math.PI);
                if (rig.animations.length) {
                    mixer = new THREE.AnimationMixer(rig.scene);
                    rig.animations.forEach((c) => { clips[c.name] = c; });
                }
            } else {
                const m = new THREE.Mesh(
                    new THREE.SphereGeometry(tpl.radius, 12, 10),
                    new THREE.MeshStandardMaterial({ color: 0x52e078 })
                );
                m.position.y = tpl.height * 0.5;
                root = new THREE.Group();
                root.add(m);
            }

            root.position.set(specCfg.x, world.getWalkableHeight(specCfg.x, specCfg.z), specCfg.z);
            group.add(root);

            const mats = [];
            root.traverse((o) => {
                if (!o.isMesh) return;
                o.material = Array.isArray(o.material) ? o.material.map((mm) => mm.clone()) : o.material.clone();
                const arr = Array.isArray(o.material) ? o.material : [o.material];
                arr.forEach((mm) => mats.push({ mat: mm, origEmissive: mm.emissive ? mm.emissive.getHex() : 0 }));
            });

            let shieldMesh = null, shieldRing = null;
            if (tpl.shields > 0) {
                shieldMesh = new THREE.Mesh(
                    new THREE.IcosahedronGeometry(tpl.radius * 1.38, 1),
                    new THREE.MeshBasicMaterial({ color: tpl.id === "dragon_final" ? 0xd946ef : 0x38e8ff, transparent: true, opacity: 0.24, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                shieldMesh.position.y = tpl.height * 0.52;
                root.add(shieldMesh);

                shieldRing = new THREE.Mesh(
                    new THREE.RingGeometry(tpl.radius * 1.25, tpl.radius * 1.5, 24).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: tpl.id === "dragon_final" ? 0xf0abfc : 0x5ef2ff, transparent: true, opacity: 0.72, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                shieldRing.position.y = 0.25;
                root.add(shieldRing);
            }

            const warnRing = new THREE.Mesh(
                new THREE.RingGeometry(tpl.radius * 0.7, tpl.attackRange * 0.92, 24).rotateX(-Math.PI / 2),
                new THREE.MeshBasicMaterial({ color: 0xff3b5c, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false })
            );
            warnRing.position.y = 0.14;
            warnRing.visible = false;
            root.add(warnRing);

            let barEl = null, hpFillEl = null, shieldTagEl = null;
            if (hudLayer && tpl.kind !== "boss") {
                barEl = document.createElement("div");
                barEl.className = "enemy-bar hidden" + (tpl.kind === "elite" ? " elite" : "");
                barEl.innerHTML = `<div class="eb-name">${tpl.name}</div><div class="eb-track"><div class="eb-fill"></div></div><div class="eb-shield"></div>`;
                hudLayer.appendChild(barEl);
                hpFillEl = barEl.querySelector(".eb-fill");
                shieldTagEl = barEl.querySelector(".eb-shield");
            }

            let activeAction = null;
            function playAnim(key, speed, once) {
                if (!mixer) return;
                const c = resolveClip(clips, key);
                if (!c) return;
                if (activeAction && activeAction.getClip() === c && !once) {
                    activeAction.timeScale = speed || 1;
                    return;
                }
                const next = mixer.clipAction(c);
                next.reset();
                next.timeScale = speed || 1;
                if (once) { next.setLoop(THREE.LoopOnce, 1); next.clampWhenFinished = true; }
                else next.setLoop(THREE.LoopRepeat, Infinity);
                next.fadeIn(0.14).play();
                if (activeAction) activeAction.fadeOut(0.14);
                activeAction = next;
            }
            playAnim("idle", 1, false);

            const initialShields = tpl.id === "dragon_final" ? 1 : tpl.shields;
            const ent = {
                id: enemies.length, tpl, root, mixer, playAnim, mats,
                shieldMesh, shieldRing, warnRing, barEl, hpFillEl, shieldTagEl,
                homeX: specCfg.x, homeZ: specCfg.z, x: specCfg.x, z: specCfg.z, vx: 0, vz: 0, yaw: Math.PI,
                hp: tpl.hp, maxHp: tpl.hp,
                shields: initialShields,
                phase2ShieldDone: false,
                phase3ShieldDone: false,
                shieldHits: 0, friendly: !!specCfg.friendly,
                state: "patrol", stateTimer: 1.5, patrolTargetX: specCfg.x, patrolTargetZ: specCfg.z,
                flash: 0, warnFlash: false, stunTimer: 0, respawnTimer: 0, alive: true, hitDone: false
            };
            enemies.push(ent);
            return ent;
        }

        function loadZone(zoneId) {
            clearEnemies();
            spawnSafeTimer = 5.0;
            const list = (DQ.ZONE_SPAWNS && DQ.ZONE_SPAWNS[zoneId]) || [];
            const tutDone = cb.getTutorialStep ? cb.getTutorialStep() >= 2 : false;
            list.forEach((sp) => {
                if (sp.tutorial && tutDone) return;
                spawnOne(sp);
            });
            return enemies;
        }

        loadZone("zone1");

        function setShieldVisual(e) {
            const has = e.shields > 0;
            if (e.shieldMesh) e.shieldMesh.visible = has;
            if (e.shieldRing) e.shieldRing.visible = has;
        }

        function checkBossPhases(target, tp) {
            if (!target || target.tpl.kind !== "boss" || target.hp <= 0) return;
            if (target.tpl.id === "dragon_final") {
                if (!target.phase2ShieldDone && target.hp <= target.maxHp * 0.66) {
                    target.phase2ShieldDone = true;
                    target.shields = 1;
                    setShieldVisual(target);
                    vfx.addShake(0.3);
                    SFX.warn();
                    vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 1.8, tp.z), "🔥 第 2 階段：魔龍展開烈焰結界！", "crit");
                    if (cb.onActionFeedback) cb.onActionFeedback("🔥 魔龍第 2 階段：烈焰結界展開！快按 F 答題破盾！", 4000);
                } else if (!target.phase3ShieldDone && target.hp <= target.maxHp * 0.33) {
                    target.phase3ShieldDone = true;
                    target.shields = 1;
                    setShieldVisual(target);
                    vfx.addShake(0.3);
                    SFX.warn();
                    vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 1.8, tp.z), "⚡ 終極階段：5** 終焉結界降臨！", "crit");
                    if (cb.onActionFeedback) cb.onActionFeedback("⚡ 魔龍終極階段：5** 終焉結界降臨！最後一擊！", 4200);
                }
            } else if (!target.phase2ShieldDone && target.hp <= target.maxHp * 0.5) {
                target.phase2ShieldDone = true;
                target.shields = 1;
                setShieldVisual(target);
                vfx.addShake(0.3);
                SFX.warn();
                vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 1.5, tp.z), "⚠️ 魔王展開第二層結界！", "info");
                if (cb.onActionFeedback) cb.onActionFeedback(`⚠️ 【${target.tpl.name}】半血狂暴：第二層結界展開！按 F 破盾！`, 3800);
            }
        }

        function killEnemy(e) {
            e.alive = false;
            e.state = "dead";
            e.respawnTimer = e.tpl.respawnSec;
            e.warnRing.visible = false;
            e.warnFlash = false;
            if (e.shieldMesh) e.shieldMesh.visible = false;
            if (e.shieldRing) e.shieldRing.visible = false;
            if (e.barEl) e.barEl.classList.add("hidden");
            if (lockedEnemy === e) lockedEnemy = null;
            e.playAnim("death", 1.25, true);
            SFX.slimePop();

            const p = new THREE.Vector3(e.x, world.getWalkableHeight(e.x, e.z) + e.tpl.height * 0.6, e.z);
            vfx.spawnBurst(p, { color: e.tpl.kind === "boss" ? 0xf5d061 : 0x62ff9b, count: e.tpl.kind === "boss" ? 32 : 18, speed: 7.4, size: 0.22 });
            vfx.spawnFloatText(p, `+${e.tpl.exp} EXP · +${e.tpl.gold} G`, "crit");

            const dropHint = e.tpl.kind === "boss" || (e.tpl.kind === "elite" && Math.random() < 0.55);
            player.addRewards(e.tpl.exp, e.tpl.gold, dropHint ? 1 : 0);
            if (dropHint) vfx.spawnFloatText(new THREE.Vector3(e.x, p.y + 0.65, e.z), "💡 獲得 50/50 提示卡 +1!", "info");
            if (cb.onKill) cb.onKill(e);
            if (e.tpl.kind === "boss" && cb.onBossDefeated) cb.onBossDefeated(e.tpl.id);
            if (e.tpl.id === "tutorial_slime" && cb.onTutorialEvent) cb.onTutorialEvent("slime_defeated");
            if (e.tpl.id === "dragon_final" && cb.onFinalVictory) cb.onFinalVictory(e);
        }

        function triggerLinkTime(target, dur) {
            linkTimeTimer = Math.max(linkTimeTimer, dur || 2.1);
            if (linkVignette) linkVignette.classList.remove("hidden");
            if (target) {
                const p = new THREE.Vector3(target.x, world.getWalkableHeight(target.x, target.z) + 1.2, target.z);
                vfx.spawnBurst(p, { color: 0xffe47a, count: 26, speed: 9.0, size: 0.22 });
                vfx.spawnFloatText(new THREE.Vector3(p.x, p.y + 1.2, p.z), "⚡ Simon 減速暴擊！", "crit");
            }
        }

        function launchMathBreak(target, mode) {
            if (quiz.isOpen()) return false;
            const zCfg = DQ.ZONES && DQ.ZONES[world.getCurrentZone ? world.getCurrentZone() : "zone1"];
            const title = mode === "shrine"
                ? `🏛️ ${(zCfg && zCfg.name) || "神廟"}試煉`
                : target && target.tpl.kind === "boss"
                    ? `👹 ${target.tpl.name} · 結界破防！`
                    : target && target.shields > 0
                        ? `🛡️ ${target.tpl.name} · 數學破盾！`
                        : "✨ 數學必殺技蓄力！";

            const topics = target ? target.tpl.topics : (zCfg ? zCfg.topics : ["alg", "vary", "poly"]);
            let minDiff = 1, maxDiff = 2;
            if (target && target.tpl.id === "dragon_final") {
                minDiff = target.phase3ShieldDone ? 3 : 2;
                maxDiff = target.phase3ShieldDone ? 4 : 3;
            } else if (target && target.tpl.id === "ghost_skull_mini") {
                minDiff = 2; maxDiff = 3;
            } else if (target && target.tpl.kind === "boss") {
                minDiff = 2; maxDiff = 3;
            } else if (target && target.tpl.kind === "elite") {
                minDiff = 1; maxDiff = 2;
            } else if (target && target.tpl.kind === "normal") {
                minDiff = 1; maxDiff = 1;
            } else if (mode === "shrine") {
                minDiff = 1; maxDiff = 2;
            }

            return quiz.openQuiz({ title, topics, minDiff, maxDiff }, (res) => {
                if (cb.onQuizDone) cb.onQuizDone(res);
                if (res.correct && cb.onWorldBossHit) {
                    cb.onWorldBossHit(res.linkTime ? 95 : 45);
                }
                if (mode === "shrine") {
                    if (res.correct) {
                        player.healFull();
                        player.addRewards(40, 25, 1);
                        vfx.spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z), { color: 0x38e8ff, count: 28, speed: 7 });
                        vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.6, player.pos.z), "🏛️ 神廟祝福：HP/SP 全滿 + 💡×1!", "crit");
                    } else {
                        vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), "先看筆記，再試一次吧！", "info");
                    }
                    return;
                }

                if (!target || !target.alive) return;
                const tp = new THREE.Vector3(target.x, world.getWalkableHeight(target.x, target.z) + target.tpl.height * 0.7, target.z);

                if (res.correct) {
                    if (target.shields > 0) {
                        target.shields = Math.max(0, target.shields - 1);
                        setShieldVisual(target);
                        vfx.spawnBurst(tp, { color: 0x38e8ff, count: 24, speed: 8.5, size: 0.22 });
                    }
                    const curWepDmg = player.getWeaponDamage ? player.getWeaponDamage() : (CFG.WEAPONS[player.getStats().weaponId].dmg || 18);
                    const baseDmg = Math.round(curWepDmg * 2.2);
                    const dmg = res.linkTime ? Math.round(baseDmg * 2.5) : baseDmg;
                    target.hp = Math.max(0, target.hp - dmg);
                    target.flash = 0.35;
                    target.stunTimer = res.linkTime ? 3.8 : 2.1;
                    target.state = "stunned";
                    target.warnRing.visible = false;
                    target.warnFlash = false;
                    target.playAnim("hit", 1.0, true);

                    if (res.linkTime) triggerLinkTime(target, 2.2);
                    else vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 0.9, tp.z), `⚔️ 破防 ${dmg}!`, "crit");

                    vfx.triggerHitStop(0.08, 0.32);
                    vfx.spawnFloatText(tp, `💥 ${dmg}`, "crit");
                    if (cb.onQuizSummary) {
                        cb.onQuizSummary({
                            timeUsed: res.timeUsed || 0,
                            linkTime: !!res.linkTime,
                            dmg,
                            worldBossDmg: res.linkTime ? 95 : 45,
                            targetName: target.tpl.name
                        });
                    }
                    checkBossPhases(target, tp);
                    if (target.hp <= 0) killEnemy(target);
                } else {
                    const backDmg = Math.round(player.getStats().maxHp * 0.12);
                    player.takeGentleQuizDamage(backDmg);
                    vfx.addShake(0.22);
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.3, player.pos.z), `結界反震 -${backDmg}`, "info");
                }
            });
        }

        function handlePlayerAttack(pPos, pYaw, step, weaponSpec) {
            const reach = weaponSpec.reach + (step === 3 ? 1.0 : 0);
            const fwdX = Math.sin(pYaw), fwdZ = Math.cos(pYaw);
            let hitAny = false, breakTarget = null;

            for (let i = 0; i < enemies.length; i++) {
                const e = enemies[i];
                if (!e.alive) continue;
                const dx = e.x - pPos.x, dz = e.z - pPos.z, dist = Math.hypot(dx, dz);
                if (dist > reach + e.tpl.radius) continue;
                if (step < 3 && dist > 1.85 && (!lockedEnemy || lockedEnemy !== e)) {
                    if ((dx / dist) * fwdX + (dz / dist) * fwdZ < -0.2) continue;
                }

                hitAny = true;
                const hpPos = new THREE.Vector3(e.x, world.getWalkableHeight(e.x, e.z) + e.tpl.height * 0.65, e.z);
                const baseWepDmg = player.getWeaponDamage ? player.getWeaponDamage(weaponSpec.id) : weaponSpec.dmg;
                const rawDmg = Math.round(baseWepDmg * (step === 3 ? 1.85 : step === 2 ? 1.15 : 1.0));

                if (e.shields > 0) {
                    const chip = Math.max(2, Math.round(rawDmg * 0.15));
                    e.hp = Math.max(1, e.hp - chip);
                    e.shieldHits++;
                    e.flash = 0.16;
                    vfx.spawnBurst(hpPos, { color: 0x38e8ff, count: 10, speed: 5.5 });
                    vfx.spawnFloatText(hpPos, `🛡️ 藍盾減傷 -${chip}（按 F 破盾）`, "info");
                    if (e.shieldHits === 1 && cb.onActionFeedback) {
                        cb.onActionFeedback("🛡️ 藍盾會大幅減傷！按 F（或 ✨破防）答數學題即可破盾暴擊", 3200);
                    }
                    if (e.shieldHits >= 2 && !breakTarget) { e.shieldHits = 0; breakTarget = e; }
                } else {
                    const mult = e.state === "stunned" ? 1.5 : 1.0;
                    const dmg = Math.round(rawDmg * mult);
                    e.hp -= dmg;
                    e.flash = 0.22;
                    // 新手教學史萊姆：需 2 次明確揮擊（真實遊玩加入 0.35s 防連點去抖）展開藍色護盾引導按 F 答第一題
                    if (e.tpl.id === "tutorial_slime" && !e.tutShieldShown) {
                        const debounced = time > 0 && e.tutLastHitTime > 0 && (time - e.tutLastHitTime) < 0.35;
                        if (e.hp < Math.ceil(e.maxHp * 0.45)) e.hp = Math.ceil(e.maxHp * 0.45);
                        if (!debounced) {
                            e.tutLastHitTime = time;
                            e.shieldHits = (e.shieldHits || 0) + 1;
                            if (e.shieldHits === 1) {
                                vfx.spawnFloatText(hpPos, "⚔️ 教學擊中 1/2！再斬 1 下！", "info");
                                if (cb.onActionFeedback) cb.onActionFeedback("⚔️ 教學擊中 1/2！再按 J 斬 1 下會觸發藍色數學結界", 2600);
                            } else if (e.shieldHits >= 2) {
                                e.tutShieldShown = true;
                                e.shieldHits = 0;
                                e.shields = 1;
                                if (!e.shieldMesh) {
                                    e.shieldMesh = new THREE.Mesh(
                                        new THREE.IcosahedronGeometry(e.tpl.radius * 1.38, 1),
                                        new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.28, blending: THREE.AdditiveBlending, depthWrite: false })
                                    );
                                    e.shieldMesh.position.y = e.tpl.height * 0.52;
                                    e.root.add(e.shieldMesh);
                                    e.shieldRing = new THREE.Mesh(
                                        new THREE.RingGeometry(e.tpl.radius * 1.25, e.tpl.radius * 1.5, 24).rotateX(-Math.PI / 2),
                                        new THREE.MeshBasicMaterial({ color: 0x5ef2ff, transparent: true, opacity: 0.78, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
                                    );
                                    e.shieldRing.position.y = 0.25;
                                    e.root.add(e.shieldRing);
                                }
                                setShieldVisual(e);
                                vfx.spawnFloatText(hpPos, "🛡️ 藍盾展開！按 F 答數學題破盾！", "crit");
                                if (cb.onActionFeedback) cb.onActionFeedback("🛡️ 藍盾會大幅減傷！普通斬擊難傷佢，請按 F（或 ✨破防）答題破盾！", 3800);
                                if (cb.onTutorialEvent) cb.onTutorialEvent("shield_up");
                            }
                        }
                    }
                    const push = (step === 3 ? 11.0 : 5.8) / (e.tpl.kind === "boss" ? 3.2 : e.tpl.kind === "elite" ? 1.8 : 1);
                    const ang = Math.atan2(dx, dz);
                    e.vx += Math.sin(ang) * push; e.vz += Math.cos(ang) * push;
                    if (e.state !== "stunned") e.playAnim("hit", 1.4, true);

                    vfx.spawnBurst(hpPos, { color: step === 3 || mult > 1 ? 0xffe47a : 0xffbe55, count: step === 3 ? 16 : 9, speed: 6 });
                    vfx.spawnFloatText(hpPos, step === 3 || mult > 1 ? `💥 ${dmg}!` : `${dmg}`, step === 3 || mult > 1 ? "crit" : "");
                    checkBossPhases(e, hpPos);
                    if (e.hp <= 0) killEnemy(e);
                }
                player.registerHit();
            }

            if (hitAny) {
                SFX.hit(step === 3);
                vfx.triggerHitStop(step === 3 ? 0.068 : 0.042, step === 3 ? 0.28 : 0.14);
            }
            if (breakTarget) launchMathBreak(breakTarget, "shield");
        }

        function triggerMathSkill() {
            if (quiz.isOpen()) return;
            const zCfg = DQ.ZONES && DQ.ZONES[world.getCurrentZone ? world.getCurrentZone() : "zone1"];
            const shr = (zCfg && zCfg.shrinePos) || CFG.WORLD.SHRINE_POS;
            const sd = Math.hypot(player.pos.x - shr.x, player.pos.z - shr.z);
            const target = findNearestEnemy(player.pos, 14);
            if (zCfg && zCfg.id !== "zone5" && sd < 9.5 && (!target || target.tpl.kind !== "boss" || target.shields <= 0)) {
                launchMathBreak(null, "shrine"); return;
            }
            if (target && target.shields > 0) { launchMathBreak(target, "shield"); return; }
            if (target) { launchMathBreak(target, "ult"); return; }
            if (cb.onActionFeedback) cb.onActionFeedback("✨ 太遠啦！請行近敵人或神廟再按 F 破防");
            else vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), "附近暫無敵人或神廟", "info");
        }

        function segHitsCol(ax, az, bx, bz, cx, cz, r) {
            const dx = bx - ax, dz = bz - az;
            const lenSq = dx * dx + dz * dz;
            if (lenSq < 0.0001) return false;
            const t = Math.max(0.08, Math.min(0.92, ((cx - ax) * dx + (cz - az) * dz) / lenSq));
            const px = ax + dx * t, pz = az + dz * t;
            return (px - cx) * (px - cx) + (pz - cz) * (pz - cz) < r * r;
        }

        function hasLineOfSight(ax, az, bx, bz) {
            const cols = world.colliders || [];
            for (let i = 0; i < cols.length; i++) {
                const c = cols[i];
                if (!c || c.r < 0.85) continue;
                if (segHitsCol(ax, az, bx, bz, c.x, c.z, c.r)) return false;
            }
            return true;
        }

        function findNearestEnemy(pPos, maxDist) {
            let best = null, bestD = maxDist || 18;
            for (let i = 0; i < enemies.length; i++) {
                const e = enemies[i];
                if (!e.alive) continue;
                const d = Math.hypot(e.x - pPos.x, e.z - pPos.z);
                if (d < bestD) { best = e; bestD = d; }
            }
            return best;
        }

        function findBestVisibleEnemy(pPos, maxDist) {
            const cam = vfx.camera || window.__dqCam;
            let best = null, bestD = maxDist || 22;
            for (let i = 0; i < enemies.length; i++) {
                const e = enemies[i];
                if (!e.alive || e.friendly) continue;
                const d = Math.hypot(e.x - pPos.x, e.z - pPos.z);
                if (d >= bestD) continue;
                if (!hasLineOfSight(pPos.x, pPos.z, e.x, e.z)) continue;
                if (cam) {
                    const gy = world.getWalkableHeight(e.x, e.z);
                    projVec.set(e.x, gy + e.tpl.height * 0.6, e.z).project(cam);
                    if (projVec.z > 1 || Math.abs(projVec.x) > 0.94 || Math.abs(projVec.y) > 0.94) continue;
                }
                best = e;
                bestD = d;
            }
            return best;
        }

        function toggleLock() {
            if (lockedEnemy) { lockedEnemy = null; return null; }
            lockedEnemy = findBestVisibleEnemy(player.pos, 22);
            if (lockedEnemy) SFX.equip();
            else if (cb.onActionFeedback) cb.onActionFeedback("🎯 視野內無可鎖定敵人（行近或轉視角再試）");
            return lockedEnemy;
        }

        function update(dt, rawDt, pPos) {
            time += rawDt;
            if (spawnSafeTimer > 0) spawnSafeTimer = Math.max(0, spawnSafeTimer - rawDt);
            if (linkTimeTimer > 0) {
                linkTimeTimer = Math.max(0, linkTimeTimer - rawDt);
                if (linkTimeTimer <= 0 && linkVignette) linkVignette.classList.add("hidden");
            }
            if (lockedEnemy && (!lockedEnemy.alive || Math.hypot(lockedEnemy.x - pPos.x, lockedEnemy.z - pPos.z) > 28)) lockedEnemy = null;

            const curZoneId = world.getCurrentZone ? world.getCurrentZone() : "zone1";
            const playerInSafeZone = isInVillageSafeZone(pPos.x, pPos.z);
            const maxConcurrentAttacks = curZoneId === "zone1" ? 1 : 2;
            const maxConcurrentChasers = curZoneId === "zone1" ? 2 : 3;
            let attackingCount = 0;
            let chasingCount = 0;
            for (let i = 0; i < enemies.length; i++) {
                const ce = enemies[i];
                if (!ce.alive) continue;
                if (ce.state === "windup" || ce.state === "attack") attackingCount++;
                if (ce.tpl.kind !== "boss" && !ce.tpl.tutorial && (ce.state === "chase" || ce.state === "windup" || ce.state === "attack")) chasingCount++;
            }

            let activeBoss = null;
            let nearBossForMusic = false;
            for (let i = 0; i < enemies.length; i++) {
                const e = enemies[i];
                if (!e.alive) {
                    if (e.mixer) e.mixer.update(dt);
                    e.respawnTimer -= dt;
                    if (e.respawnTimer <= 0) {
                        e.alive = true; e.hp = e.maxHp;
                        e.shields = e.tpl.id === "dragon_final" ? 1 : e.tpl.shields;
                        e.phase2ShieldDone = false; e.phase3ShieldDone = false; e.bossIntroShown = false; e.shieldHits = 0;
                        e.x = e.homeX; e.z = e.homeZ; e.vx = 0; e.vz = 0;
                        e.state = "patrol"; e.stunTimer = 0;
                        setShieldVisual(e); e.playAnim("idle", 1, false);
                    }
                    continue;
                }

                if (e.mixer) e.mixer.update(dt);
                const dx = pPos.x - e.x, dz = pPos.z - e.z, dist = Math.hypot(dx, dz);
                if (e.tpl.kind === "boss" && dist < 30) activeBoss = e;
                if (e.tpl.kind === "boss" && spawnSafeTimer <= 0 && !e.bossIntroShown && dist < 24) {
                    e.bossIntroShown = true;
                    if (cb.onActionFeedback) cb.onActionFeedback(`👹 首領戰：【${e.tpl.name}】登場！先按 F 答題擊破護盾結界！`, 3600);
                }
                if (e.tpl.kind === "boss" && dist < (bossEngaged ? 34 : 28)) nearBossForMusic = true;

                e.x += e.vx * dt; e.z += e.vz * dt;
                e.vx *= Math.pow(0.015, dt); e.vz *= Math.pow(0.015, dt);

                // 出生／傳送後首 5 秒安全保護：敵人保持距離、絕不偷襲
                if (spawnSafeTimer > 0 && dist < 4.2 && dist > 0.05) {
                    const push = (4.2 - dist) * Math.min(1, dt * 8);
                    e.x -= (dx / dist) * push;
                    e.z -= (dz / dist) * push;
                    e.state = "patrol";
                    e.warnRing.visible = false;
                    e.warnFlash = false;
                    e.playAnim("idle", 1, false);
                } else if (playerInSafeZone && !e.tpl.tutorial && !e.friendly) {
                    // 村莊安全區：非教學敵人不得追入村莊或發動攻擊，溫和撤回巡邏點
                    e.warnRing.visible = false;
                    e.warnFlash = false;
                    if (e.state === "windup" || e.state === "attack") attackingCount = Math.max(0, attackingCount - 1);
                    if (e.tpl.kind !== "boss" && (e.state === "chase" || e.state === "windup" || e.state === "attack")) chasingCount = Math.max(0, chasingCount - 1);
                    e.state = "patrol";
                    const hdx = e.homeX - e.x, hdz = e.homeZ - e.z, hd = Math.hypot(hdx, hdz);
                    if (hd > 1.2) {
                        e.x += (hdx / hd) * e.tpl.speed * 0.55 * dt;
                        e.z += (hdz / hd) * e.tpl.speed * 0.55 * dt;
                        e.yaw = Math.atan2(hdx, hdz);
                        e.playAnim("walk", 0.9, false);
                    } else {
                        e.playAnim("idle", 1, false);
                    }
                } else if (e.stunTimer > 0) {
                    e.stunTimer -= dt; e.state = "stunned";
                    if (e.stunTimer <= 0) e.state = "chase";
                } else if (e.state === "windup") {
                    e.stateTimer -= dt; e.yaw = Math.atan2(dx, dz);
                    e.warnRing.visible = true;
                    e.warnRing.material.opacity = 0.45 + Math.sin(time * 26) * 0.25;
                    e.warnFlash = true;
                    if (e.stateTimer <= 0) {
                        e.state = "attack"; e.stateTimer = 0.42; e.hitDone = false;
                        e.warnRing.visible = false; e.warnFlash = false;
                        e.playAnim("attack", 1.45, true);
                    }
                } else if (e.state === "attack") {
                    e.stateTimer -= dt;
                    if (!e.hitDone && e.stateTimer < 0.26) {
                        e.hitDone = true;
                        if (spawnSafeTimer <= 0 && dist < e.tpl.attackRange + CFG.PLAYER.RADIUS) {
                            const dmgRes = player.takeDamage(e.tpl.atk, { x: dx, z: dz });
                            if (dmgRes === "dodge") triggerLinkTime(e, 0.9);
                        }
                    }
                    if (e.stateTimer <= 0) {
                        e.state = "recover";
                        e.stateTimer = (curZoneId === "zone1" && e.tpl.kind === "normal") ? 1.25 : 0.95;
                        attackingCount = Math.max(0, attackingCount - 1);
                        e.playAnim("idle", 1, false);
                    }
                } else if (e.state === "recover") {
                    e.stateTimer -= dt; if (e.stateTimer <= 0) e.state = "chase";
                } else if (spawnSafeTimer <= 0 && dist < e.tpl.aggroRange && !e.friendly) {
                    const isSpecial = e.tpl.kind === "boss" || e.tpl.tutorial;
                    const canChase = e.state === "chase" || isSpecial || chasingCount < maxConcurrentChasers;
                    if (!canChase) {
                        e.state = "patrol"; e.stateTimer -= dt;
                        if (e.stateTimer <= 0) {
                            e.stateTimer = 2.4 + Math.random() * 2.6;
                            const ang = Math.random() * Math.PI * 2, r = Math.random() * 5.2;
                            e.patrolTargetX = e.homeX + Math.sin(ang) * r; e.patrolTargetZ = e.homeZ + Math.cos(ang) * r;
                        }
                        const pdx = e.patrolTargetX - e.x, pdz = e.patrolTargetZ - e.z, pd = Math.hypot(pdx, pdz);
                        if (pd > 0.5) {
                            e.x += (pdx / pd) * e.tpl.speed * 0.35 * dt; e.z += (pdz / pd) * e.tpl.speed * 0.35 * dt;
                            e.yaw = Math.atan2(pdx, pdz); e.playAnim("walk", 0.75, false);
                        } else e.playAnim("idle", 1, false);
                    } else {
                        if (e.state !== "chase" && !isSpecial) chasingCount++;
                        const keepDist = e.tpl.id === "tutorial_slime" ? 3.2 : e.tpl.attackRange * 0.92;
                        e.state = "chase"; e.yaw = Math.atan2(dx, dz);
                        if (dist <= e.tpl.attackRange * 0.92 && (e.tpl.id !== "tutorial_slime" || e.hp < e.maxHp)) {
                            if (attackingCount < maxConcurrentAttacks) {
                                attackingCount++;
                                e.state = "windup";
                                e.stateTimer = (curZoneId === "zone1" && e.tpl.kind === "normal") ? 0.84 : 0.68;
                                e.playAnim("idle", 1, false);
                                SFX.warn();
                            } else {
                                e.playAnim("idle", 1, false);
                            }
                        } else if (dist > keepDist) {
                            e.x += (dx / dist) * e.tpl.speed * dt; e.z += (dz / dist) * e.tpl.speed * dt;
                            e.playAnim("walk", 1.15, false);
                        } else {
                            e.playAnim("idle", 1, false);
                        }
                    }
                } else {
                    e.state = "patrol"; e.stateTimer -= dt;
                    if (e.stateTimer <= 0) {
                        e.stateTimer = 2.4 + Math.random() * 2.6;
                        const ang = Math.random() * Math.PI * 2, r = Math.random() * (e.friendly ? 2.8 : 5.2);
                        e.patrolTargetX = e.homeX + Math.sin(ang) * r; e.patrolTargetZ = e.homeZ + Math.cos(ang) * r;
                    }
                    const pdx = e.patrolTargetX - e.x, pdz = e.patrolTargetZ - e.z, pd = Math.hypot(pdx, pdz);
                    if (pd > 0.5) {
                        e.x += (pdx / pd) * e.tpl.speed * 0.35 * dt; e.z += (pdz / pd) * e.tpl.speed * 0.35 * dt;
                        e.yaw = Math.atan2(pdx, pdz); e.playAnim("walk", 0.75, false);
                    } else e.playAnim("idle", 1, false);
                }

                const dh = Math.hypot(e.x - e.homeX, e.z - e.homeZ);
                if (dh > 22) { const back = 22 / dh; e.x = e.homeX + (e.x - e.homeX) * back; e.z = e.homeZ + (e.z - e.homeZ) * back; }

                const gy = world.getWalkableHeight(e.x, e.z);
                e.root.position.set(e.x, gy, e.z);
                e.root.rotation.y = e.yaw;
                if (e.shieldMesh && e.shieldMesh.visible) { e.shieldMesh.rotation.y += rawDt * 0.7; e.shieldRing.rotation.z -= rawDt * 1.1; }

                if (e.flash > 0) e.flash -= rawDt;
                const emissiveHex = e.flash > 0 ? 0xffffff : e.warnFlash ? 0xff2244 : 0;
                const emissiveInt = e.flash > 0 ? 0.85 : e.warnFlash ? 0.55 : 0;
                e.mats.forEach(({ mat, origEmissive }) => {
                    if (mat.emissive) mat.emissive.setHex(emissiveHex || origEmissive);
                    if (mat.emissiveIntensity !== undefined) mat.emissiveIntensity = emissiveInt;
                });

                if (e.barEl) {
                    const show = (dist < 18 || e.hp < e.maxHp) && e.root && e.root.visible;
                    if (!show) e.barEl.classList.add("hidden");
                    else {
                        projVec.set(e.x, gy + e.tpl.height + 0.55, e.z).project(vfx.camera || window.__dqCam);
                        if (projVec.z < -1 || projVec.z > 1 || projVec.x < -0.98 || projVec.x > 0.98 || projVec.y < -0.95 || projVec.y > 0.98) {
                            e.barEl.classList.add("hidden");
                        } else {
                            e.barEl.classList.remove("hidden");
                            e.barEl.style.left = (projVec.x * 0.5 + 0.5) * window.innerWidth + "px";
                            e.barEl.style.top = (-projVec.y * 0.5 + 0.5) * window.innerHeight + "px";
                            if (e.hpFillEl) e.hpFillEl.style.width = Math.max(0, Math.round((e.hp / e.maxHp) * 100)) + "%";
                            if (e.shieldTagEl) e.shieldTagEl.textContent = e.shields > 0 ? `🛡️×${e.shields}` : e.state === "stunned" ? "💫" : "";
                        }
                    }
                }
            }

            if (nearBossForMusic !== bossEngaged) {
                bossEngaged = nearBossForMusic;
                if (cb.onBossEngage) cb.onBossEngage(bossEngaged);
            }

            if (bossBar) {
                if (activeBoss) {
                    bossBar.classList.remove("hidden");
                    if (bossNameEl) bossNameEl.textContent = `👹 ${activeBoss.tpl.name} (${Math.max(0, Math.round(activeBoss.hp))}/${activeBoss.maxHp})`;
                    if (bossHpFill) bossHpFill.style.width = Math.max(0, (activeBoss.hp / activeBoss.maxHp) * 100) + "%";
                    if (bossShieldEl) {
                        if (activeBoss.shields > 0) bossShieldEl.textContent = `🛡️ 數學結界 ×${activeBoss.shields}`;
                        else if (activeBoss.state === "stunned") bossShieldEl.textContent = "💫 破防暈眩中！";
                        else if (activeBoss.tpl.id === "dragon_final") {
                            const ph = activeBoss.phase3ShieldDone ? 3 : activeBoss.phase2ShieldDone ? 2 : 1;
                            bossShieldEl.textContent = `第 ${ph}/3 階段`;
                        } else bossShieldEl.textContent = "";
                    }
                } else bossBar.classList.add("hidden");
            }

            if (lockMarker) {
                if (lockedEnemy && lockedEnemy.alive) {
                    const lDist = Math.round(Math.hypot(lockedEnemy.x - pPos.x, lockedEnemy.z - pPos.z));
                    projVec.set(lockedEnemy.x, world.getWalkableHeight(lockedEnemy.x, lockedEnemy.z) + lockedEnemy.tpl.height * 0.6, lockedEnemy.z).project(vfx.camera || window.__dqCam);
                    if (projVec.z >= -1 && projVec.z <= 1 && Math.abs(projVec.x) <= 0.98 && Math.abs(projVec.y) <= 0.96) {
                        lockMarker.classList.remove("hidden");
                        lockMarker.textContent = `◆ ${lockedEnemy.tpl.name} · ${lDist}m`;
                        lockMarker.style.left = (projVec.x * 0.5 + 0.5) * window.innerWidth + "px";
                        lockMarker.style.top = (-projVec.y * 0.5 + 0.5) * window.innerHeight + "px";
                    } else lockMarker.classList.add("hidden");
                } else lockMarker.classList.add("hidden");
            }
        }

        return {
            get enemies() { return enemies; },
            loadZone,
            update,
            setSpawnGrace,
            handlePlayerAttack,
            triggerMathSkill,
            toggleLock,
            getLocked: () => lockedEnemy,
            getTimeScale: () => (quiz.isOpen() ? 0.04 : linkTimeTimer > 0 ? 0.28 : 1.0)
        };
    }

    DQ.createCombatSystem = createCombatSystem;
})();
