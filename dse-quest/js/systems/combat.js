(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;
    const Assets = DQ.Assets;
    const SFX = DQ.SFX;

    const ANIM = {
        idle: "CharacterArmature|Idle",
        walk: "CharacterArmature|Walk",
        attack: "CharacterArmature|Bite_Front",
        hit: "CharacterArmature|HitRecieve",
        death: "CharacterArmature|Death"
    };

    function createCombatSystem(scene, world, player, vfx, quiz, callbacks) {
        const cb = callbacks || {};
        const enemies = [];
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
        let time = 0;

        // 建立 3D 敵人實體
        function spawnOne(specCfg) {
            const tpl = DQ.MONSTERS[specCfg.type];
            if (!tpl) return null;

            const rig = Assets.cloneSkinned(CFG.PATHS.MON + tpl.file);
            let root = null;
            let mixer = null;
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

            const y0 = world.getTerrainHeight(specCfg.x, specCfg.z);
            root.position.set(specCfg.x, y0, specCfg.z);
            scene.add(root);

            // 複製材質以便受擊閃白／警告閃紅
            const mats = [];
            root.traverse((o) => {
                if (!o.isMesh) return;
                o.material = Array.isArray(o.material) ? o.material.map((mm) => mm.clone()) : o.material.clone();
                const arr = Array.isArray(o.material) ? o.material : [o.material];
                arr.forEach((mm) => mats.push({ mat: mm, origEmissive: mm.emissive ? mm.emissive.getHex() : 0 }));
            });

            // 藍色數學護盾晶球（精英 / Boss 專屬）
            let shieldMesh = null;
            let shieldRing = null;
            if (tpl.shields > 0) {
                shieldMesh = new THREE.Mesh(
                    new THREE.IcosahedronGeometry(tpl.radius * 1.38, 1),
                    new THREE.MeshBasicMaterial({
                        color: 0x38e8ff,
                        transparent: true,
                        opacity: 0.24,
                        wireframe: false,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false
                    })
                );
                shieldMesh.position.y = tpl.height * 0.52;
                root.add(shieldMesh);

                const rg = new THREE.RingGeometry(tpl.radius * 1.25, tpl.radius * 1.5, 24);
                rg.rotateX(-Math.PI / 2);
                shieldRing = new THREE.Mesh(
                    rg,
                    new THREE.MeshBasicMaterial({
                        color: 0x5ef2ff,
                        transparent: true,
                        opacity: 0.72,
                        side: THREE.DoubleSide,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false
                    })
                );
                shieldRing.position.y = 0.25;
                root.add(shieldRing);
            }

            // 攻擊紅光警示圈
            const warnGeo = new THREE.RingGeometry(tpl.radius * 0.7, tpl.attackRange * 0.92, 24);
            warnGeo.rotateX(-Math.PI / 2);
            const warnRing = new THREE.Mesh(
                warnGeo,
                new THREE.MeshBasicMaterial({
                    color: 0xff3b5c,
                    transparent: true,
                    opacity: 0.0,
                    side: THREE.DoubleSide,
                    depthWrite: false
                })
            );
            warnRing.position.y = 0.14;
            warnRing.visible = false;
            root.add(warnRing);

            // HUD 浮動血條元素（Boss 用頂部大血條）
            let barEl = null;
            let hpFillEl = null;
            let shieldTagEl = null;
            if (hudLayer && tpl.kind !== "boss") {
                barEl = document.createElement("div");
                barEl.className = "enemy-bar hidden" + (tpl.kind === "elite" ? " elite" : "");
                barEl.innerHTML = `<div class="eb-name">${tpl.name}</div><div class="eb-track"><div class="eb-fill"></div></div><div class="eb-shield"></div>`;
                hudLayer.appendChild(barEl);
                hpFillEl = barEl.querySelector(".eb-fill");
                shieldTagEl = barEl.querySelector(".eb-shield");
            }

            let activeAction = null;
            function playAnim(name, speed, once) {
                if (!mixer) return;
                const c = clips[name] || clips[ANIM.idle];
                if (!c) return;
                if (activeAction && activeAction.getClip() === c && !once) {
                    activeAction.timeScale = speed || 1;
                    return;
                }
                const next = mixer.clipAction(c);
                next.reset();
                next.timeScale = speed || 1;
                if (once) {
                    next.setLoop(THREE.LoopOnce, 1);
                    next.clampWhenFinished = true;
                } else {
                    next.setLoop(THREE.LoopRepeat, Infinity);
                }
                next.fadeIn(0.14).play();
                if (activeAction) activeAction.fadeOut(0.14);
                activeAction = next;
            }
            playAnim(ANIM.idle, 1, false);

            const ent = {
                id: enemies.length,
                tpl,
                root,
                mixer,
                playAnim,
                mats,
                shieldMesh,
                shieldRing,
                warnRing,
                barEl,
                hpFillEl,
                shieldTagEl,
                homeX: specCfg.x,
                homeZ: specCfg.z,
                x: specCfg.x,
                z: specCfg.z,
                vx: 0,
                vz: 0,
                yaw: Math.PI,
                hp: tpl.hp,
                maxHp: tpl.hp,
                shields: tpl.shields,
                phase2ShieldDone: false,
                shieldHits: 0,
                friendly: !!specCfg.friendly,
                state: "patrol",
                stateTimer: 1.5,
                patrolTargetX: specCfg.x,
                patrolTargetZ: specCfg.z,
                flash: 0,
                warnFlash: false,
                stunTimer: 0,
                respawnTimer: 0,
                alive: true,
                hitDone: false
            };
            enemies.push(ent);
            return ent;
        }

        (DQ.ZONE1_SPAWNS || []).forEach(spawnOne);

        function setShieldVisual(e) {
            const has = e.shields > 0;
            if (e.shieldMesh) e.shieldMesh.visible = has;
            if (e.shieldRing) e.shieldRing.visible = has;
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
            e.playAnim(ANIM.death, 1.25, true);
            SFX.slimePop();

            const p = new THREE.Vector3(e.x, world.getTerrainHeight(e.x, e.z) + e.tpl.height * 0.6, e.z);
            vfx.spawnBurst(p, { color: e.tpl.kind === "boss" ? 0xf5d061 : 0x62ff9b, count: e.tpl.kind === "boss" ? 32 : 18, speed: 7.4, size: 0.22 });
            vfx.spawnFloatText(p, `+${e.tpl.exp} EXP · +${e.tpl.gold} G`, "crit");

            const dropHint = e.tpl.kind === "boss" || (e.tpl.kind === "elite" && Math.random() < 0.55);
            player.addRewards(e.tpl.exp, e.tpl.gold, dropHint ? 1 : 0);
            if (dropHint) {
                vfx.spawnFloatText(new THREE.Vector3(e.x, p.y + 0.65, e.z), "💡 獲得 50/50 提示卡 +1!", "info");
            }
            if (cb.onKill) cb.onKill(e);
            if (e.tpl.kind === "boss" && cb.onBossDefeated) cb.onBossDefeated(e.tpl.id);
        }

        function triggerLinkTime(target, dur) {
            linkTimeTimer = Math.max(linkTimeTimer, dur || 2.1);
            if (linkVignette) linkVignette.classList.remove("hidden");
            if (target) {
                const p = new THREE.Vector3(target.x, world.getTerrainHeight(target.x, target.z) + 1.2, target.z);
                vfx.spawnBurst(p, { color: 0xffe47a, count: 26, speed: 9.0, size: 0.22 });
                vfx.spawnFloatText(new THREE.Vector3(p.x, p.y + 1.2, p.z), "⚡ 林克時間暴擊！", "crit");
            }
        }

        function launchMathBreak(target, mode) {
            if (quiz.isOpen()) return false;
            const title = mode === "shrine"
                ? "🏛️ 代數試煉神廟"
                : target && target.tpl.kind === "boss"
                    ? `👹 ${target.tpl.name} · 結界破防！`
                    : target && target.shields > 0
                        ? `🛡️ ${target.tpl.name} · 數學破盾！`
                        : "✨ 數學必殺技蓄力！";

            const topics = target ? target.tpl.topics : ["alg", "vary", "poly"];
            return quiz.openQuiz({ title, topics }, (res) => {
                if (cb.onQuizDone) cb.onQuizDone(res);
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
                const tp = new THREE.Vector3(target.x, world.getTerrainHeight(target.x, target.z) + target.tpl.height * 0.7, target.z);

                if (res.correct) {
                    const hadShield = target.shields > 0;
                    if (hadShield) {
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
                    target.playAnim(ANIM.hit, 1.0, true);

                    if (res.linkTime) {
                        triggerLinkTime(target, 2.2);
                    } else {
                        vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 0.9, tp.z), `⚔️ 破防 ${dmg}!`, "crit");
                    }
                    vfx.triggerHitStop(0.08, 0.32);
                    vfx.spawnFloatText(tp, `💥 ${dmg}`, "crit");

                    // Boss 半血重開第二層數學護盾
                    if (target.tpl.kind === "boss" && !target.phase2ShieldDone && target.hp > 0 && target.hp <= target.maxHp * 0.5) {
                        target.phase2ShieldDone = true;
                        target.shields = 1;
                        setShieldVisual(target);
                        vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 1.5, tp.z), "⚠️ 魔王展開第二層結界！", "info");
                    }
                    if (target.hp <= 0) killEnemy(target);
                } else {
                    // 答錯：溫和反震傷害，不致一題秒殺
                    const backDmg = Math.round(player.getStats().maxHp * 0.12);
                    player.takeGentleQuizDamage(backDmg);
                    vfx.addShake(0.22);
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.3, player.pos.z), `結界反震 -${backDmg}`, "info");
                }
            });
        }

        // 柏霖揮劍／矛／弓命中判定
        function handlePlayerAttack(pPos, pYaw, step, weaponSpec) {
            const reach = weaponSpec.reach + (step === 3 ? 1.0 : 0);
            const fwdX = Math.sin(pYaw);
            const fwdZ = Math.cos(pYaw);
            let hitAny = false;
            let breakTarget = null;

            for (let i = 0; i < enemies.length; i++) {
                const e = enemies[i];
                if (!e.alive) continue;
                const dx = e.x - pPos.x;
                const dz = e.z - pPos.z;
                const dist = Math.hypot(dx, dz);
                if (dist > reach + e.tpl.radius) continue;
                if (step < 3 && dist > 0.25 && (!lockedEnemy || lockedEnemy !== e)) {
                    const dot = (dx / dist) * fwdX + (dz / dist) * fwdZ;
                    if (dot < 0.05) continue;
                }

                hitAny = true;
                const hpPos = new THREE.Vector3(e.x, world.getTerrainHeight(e.x, e.z) + e.tpl.height * 0.65, e.z);
                const baseWepDmg = player.getWeaponDamage ? player.getWeaponDamage(weaponSpec.id) : weaponSpec.dmg;
                const rawDmg = Math.round(baseWepDmg * (step === 3 ? 1.85 : step === 2 ? 1.15 : 1.0));

                if (e.shields > 0) {
                    const chip = Math.max(2, Math.round(rawDmg * 0.15));
                    e.hp = Math.max(1, e.hp - chip);
                    e.shieldHits++;
                    e.flash = 0.16;
                    vfx.spawnBurst(hpPos, { color: 0x38e8ff, count: 10, speed: 5.5 });
                    vfx.spawnFloatText(hpPos, `護盾 ${chip}`, "info");
                    if (e.shieldHits >= 2 && !breakTarget) {
                        e.shieldHits = 0;
                        breakTarget = e;
                    }
                } else {
                    const mult = e.state === "stunned" ? 1.5 : 1.0;
                    const dmg = Math.round(rawDmg * mult);
                    e.hp -= dmg;
                    e.flash = 0.22;
                    const push = (step === 3 ? 11.0 : 5.8) / (e.tpl.kind === "boss" ? 3.2 : e.tpl.kind === "elite" ? 1.8 : 1);
                    const ang = Math.atan2(dx, dz);
                    e.vx += Math.sin(ang) * push;
                    e.vz += Math.cos(ang) * push;
                    if (e.state !== "stunned") e.playAnim(ANIM.hit, 1.4, true);

                    vfx.spawnBurst(hpPos, { color: step === 3 || mult > 1 ? 0xffe47a : 0xffbe55, count: step === 3 ? 16 : 9, speed: 6 });
                    vfx.spawnFloatText(hpPos, step === 3 || mult > 1 ? `💥 ${dmg}!` : `${dmg}`, step === 3 || mult > 1 ? "crit" : "");
                    if (e.hp <= 0) killEnemy(e);
                }
                player.registerHit();
            }

            if (hitAny) {
                SFX.hit(step === 3);
                vfx.triggerHitStop(step === 3 ? 0.068 : 0.042, step === 3 ? 0.28 : 0.14);
            }
            if (breakTarget) {
                launchMathBreak(breakTarget, "shield");
            }
        }

        function triggerMathSkill() {
            if (quiz.isOpen()) return;
            // 若在代數神廟內，優先觸發神廟試煉
            const sd = Math.hypot(player.pos.x - CFG.WORLD.SHRINE_POS.x, player.pos.z - CFG.WORLD.SHRINE_POS.z);
            const target = findNearestEnemy(player.pos, 14);
            if (sd < 9.5 && (!target || target.tpl.kind !== "boss" || target.shields <= 0)) {
                launchMathBreak(null, "shrine");
                return;
            }
            if (target && target.shields > 0) {
                launchMathBreak(target, "shield");
                return;
            }
            if (target) {
                launchMathBreak(target, "ult");
                return;
            }
            vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), "附近暫無敵人或神廟", "info");
        }

        function findNearestEnemy(pPos, maxDist) {
            let best = null;
            let bestD = maxDist || 18;
            for (let i = 0; i < enemies.length; i++) {
                const e = enemies[i];
                if (!e.alive) continue;
                const d = Math.hypot(e.x - pPos.x, e.z - pPos.z);
                if (d < bestD) { best = e; bestD = d; }
            }
            return best;
        }

        function toggleLock() {
            if (lockedEnemy) {
                lockedEnemy = null;
                return null;
            }
            lockedEnemy = findNearestEnemy(player.pos, 19);
            if (lockedEnemy) SFX.equip();
            return lockedEnemy;
        }

        function update(dt, rawDt, pPos) {
            time += rawDt;

            if (linkTimeTimer > 0) {
                linkTimeTimer = Math.max(0, linkTimeTimer - rawDt);
                if (linkTimeTimer <= 0 && linkVignette) linkVignette.classList.add("hidden");
            }

            if (lockedEnemy && (!lockedEnemy.alive || Math.hypot(lockedEnemy.x - pPos.x, lockedEnemy.z - pPos.z) > 25)) {
                lockedEnemy = null;
            }

            let activeBoss = null;

            for (let i = 0; i < enemies.length; i++) {
                const e = enemies[i];
                if (!e.alive) {
                    if (e.mixer) e.mixer.update(dt);
                    e.respawnTimer -= dt;
                    if (e.respawnTimer <= 0) {
                        e.alive = true;
                        e.hp = e.maxHp;
                        e.shields = e.tpl.shields;
                        e.phase2ShieldDone = false;
                        e.shieldHits = 0;
                        e.x = e.homeX;
                        e.z = e.homeZ;
                        e.vx = 0;
                        e.vz = 0;
                        e.state = "patrol";
                        e.stunTimer = 0;
                        setShieldVisual(e);
                        e.playAnim(ANIM.idle, 1, false);
                    }
                    continue;
                }

                if (e.mixer) e.mixer.update(dt);
                const dx = pPos.x - e.x;
                const dz = pPos.z - e.z;
                const dist = Math.hypot(dx, dz);

                if (e.tpl.kind === "boss" && dist < 24) activeBoss = e;

                // 物理擊退衰減
                e.x += e.vx * dt;
                e.z += e.vz * dt;
                e.vx *= Math.pow(0.015, dt);
                e.vz *= Math.pow(0.015, dt);

                if (e.stunTimer > 0) {
                    e.stunTimer -= dt;
                    e.state = "stunned";
                    if (e.stunTimer <= 0) {
                        e.state = "chase";
                    }
                } else if (e.state === "windup") {
                    e.stateTimer -= dt;
                    e.yaw = Math.atan2(dx, dz);
                    e.warnRing.visible = true;
                    e.warnRing.material.opacity = 0.45 + Math.sin(time * 26) * 0.25;
                    e.warnFlash = true;
                    if (e.stateTimer <= 0) {
                        e.state = "attack";
                        e.stateTimer = 0.42;
                        e.hitDone = false;
                        e.warnRing.visible = false;
                        e.warnFlash = false;
                        e.playAnim(ANIM.attack, 1.45, true);
                    }
                } else if (e.state === "attack") {
                    e.stateTimer -= dt;
                    if (!e.hitDone && e.stateTimer < 0.26) {
                        e.hitDone = true;
                        if (dist < e.tpl.attackRange + CFG.PLAYER.RADIUS) {
                            const dmgRes = player.takeDamage(e.tpl.atk, { x: dx, z: dz });
                            if (dmgRes === "dodge") {
                                triggerLinkTime(e, 0.9);
                            }
                        }
                    }
                    if (e.stateTimer <= 0) {
                        e.state = "recover";
                        e.stateTimer = 0.95;
                        e.playAnim(ANIM.idle, 1, false);
                    }
                } else if (e.state === "recover") {
                    e.stateTimer -= dt;
                    if (e.stateTimer <= 0) e.state = "chase";
                } else if (dist < e.tpl.aggroRange && !e.friendly) {
                    e.state = "chase";
                    e.yaw = Math.atan2(dx, dz);
                    if (dist <= e.tpl.attackRange * 0.92) {
                        e.state = "windup";
                        e.stateTimer = 0.68;
                        e.playAnim(ANIM.idle, 1, false);
                        SFX.warn();
                    } else if (dist > 0.2) {
                        e.x += (dx / dist) * e.tpl.speed * dt;
                        e.z += (dz / dist) * e.tpl.speed * dt;
                        e.playAnim(ANIM.walk, 1.15, false);
                    }
                } else {
                    e.state = "patrol";
                    e.stateTimer -= dt;
                    if (e.stateTimer <= 0) {
                        e.stateTimer = 2.4 + Math.random() * 2.6;
                        const ang = Math.random() * Math.PI * 2;
                        const r = Math.random() * (e.friendly ? 2.8 : 5.2);
                        e.patrolTargetX = e.homeX + Math.sin(ang) * r;
                        e.patrolTargetZ = e.homeZ + Math.cos(ang) * r;
                    }
                    const pdx = e.patrolTargetX - e.x;
                    const pdz = e.patrolTargetZ - e.z;
                    const pd = Math.hypot(pdx, pdz);
                    if (pd > 0.5) {
                        e.x += (pdx / pd) * e.tpl.speed * 0.35 * dt;
                        e.z += (pdz / pd) * e.tpl.speed * 0.35 * dt;
                        e.yaw = Math.atan2(pdx, pdz);
                        e.playAnim(ANIM.walk, 0.75, false);
                    } else {
                        e.playAnim(ANIM.idle, 1, false);
                    }
                }

                // 不讓怪物離開自身主場過遠
                const dh = Math.hypot(e.x - e.homeX, e.z - e.homeZ);
                if (dh > 22) {
                    const back = 22 / dh;
                    e.x = e.homeX + (e.x - e.homeX) * back;
                    e.z = e.homeZ + (e.z - e.homeZ) * back;
                }

                const gy = world.getTerrainHeight(e.x, e.z);
                e.root.position.set(e.x, gy, e.z);
                e.root.rotation.y = e.yaw;

                if (e.shieldMesh && e.shieldMesh.visible) {
                    e.shieldMesh.rotation.y += rawDt * 0.7;
                    e.shieldRing.rotation.z -= rawDt * 1.1;
                }

                if (e.flash > 0) e.flash -= rawDt;
                const emissiveHex = e.flash > 0 ? 0xffffff : e.warnFlash ? 0xff2244 : 0;
                const emissiveInt = e.flash > 0 ? 0.85 : e.warnFlash ? 0.55 : 0;
                e.mats.forEach(({ mat, origEmissive }) => {
                    if (mat.emissive) mat.emissive.setHex(emissiveHex || origEmissive);
                    if (mat.emissiveIntensity !== undefined) mat.emissiveIntensity = emissiveInt;
                });

                // 浮動血條投影
                if (e.barEl) {
                    const show = dist < 18 || e.hp < e.maxHp;
                    if (!show) {
                        e.barEl.classList.add("hidden");
                    } else {
                        projVec.set(e.x, gy + e.tpl.height + 0.55, e.z).project(vfx.camera || window.__dqCam);
                        if (projVec.z > 1) {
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

            // 頂部 Boss 血條
            if (bossBar) {
                if (activeBoss) {
                    bossBar.classList.remove("hidden");
                    if (bossNameEl) bossNameEl.textContent = `👹 ${activeBoss.tpl.name}`;
                    if (bossHpFill) bossHpFill.style.width = Math.max(0, (activeBoss.hp / activeBoss.maxHp) * 100) + "%";
                    if (bossShieldEl) bossShieldEl.textContent = activeBoss.shields > 0 ? `🛡️ 數學結界 ×${activeBoss.shields}` : activeBoss.state === "stunned" ? "💫 破防暈眩中！" : "";
                } else {
                    bossBar.classList.add("hidden");
                }
            }

            // 鎖定菱形準星
            if (lockMarker) {
                if (lockedEnemy && lockedEnemy.alive) {
                    projVec.set(lockedEnemy.x, world.getTerrainHeight(lockedEnemy.x, lockedEnemy.z) + lockedEnemy.tpl.height * 0.6, lockedEnemy.z).project(vfx.camera || window.__dqCam);
                    if (projVec.z <= 1) {
                        lockMarker.classList.remove("hidden");
                        lockMarker.style.left = (projVec.x * 0.5 + 0.5) * window.innerWidth + "px";
                        lockMarker.style.top = (-projVec.y * 0.5 + 0.5) * window.innerHeight + "px";
                    } else lockMarker.classList.add("hidden");
                } else {
                    lockMarker.classList.add("hidden");
                }
            }
        }

        return {
            enemies,
            update,
            handlePlayerAttack,
            triggerMathSkill,
            toggleLock,
            getLocked: () => lockedEnemy,
            getTimeScale: () => (quiz.isOpen() ? 0.04 : linkTimeTimer > 0 ? 0.28 : 1.0)
        };
    }

    DQ.createCombatSystem = createCombatSystem;
})();
