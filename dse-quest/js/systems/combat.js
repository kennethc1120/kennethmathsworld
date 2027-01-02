(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;
    const Assets = DQ.Assets;
    const SFX = DQ.SFX;

    const ANIM_CANDIDATES = {
        idle:   ["DragonArmature|Dragon_Flying", "CharacterArmature|Idle", "CharacterArmature|Flying_Idle", "idle"],
        walk:   ["DragonArmature|Dragon_Flying", "CharacterArmature|Walk", "CharacterArmature|Fast_Flying", "walk"],
        attack: ["DragonArmature|Dragon_Attack", "DragonArmature|Dragon_Attack2", "CharacterArmature|Bite_Front", "CharacterArmature|Headbutt", "CharacterArmature|Punch", "spin"],
        hit:    ["DragonArmature|Dragon_Hit", "CharacterArmature|HitRecieve", "CharacterArmature|HitReact", "hurt"],
        death:  ["DragonArmature|Dragon_Death", "CharacterArmature|Death", "die", "sleep"]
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

        const ULT_SP_COST = 35;
        const RANGED_CASTERS = {
            armabee:         { color: 0xfacc15, speed: 10.0, cd: 5.4 },
            armabee_elite:   { color: 0xfbbf24, speed: 11.0, cd: 4.6 },
            ghost:           { color: 0x7dd3fc, speed: 9.8,  cd: 5.2 },
            wizard_boss:     { color: 0xff5500, speed: 11.5, cd: 4.0 },
            ghost_skull_mini:{ color: 0xc084fc, speed: 11.2, cd: 4.5 },
            citadel_mage_mini:{ color: 0x38bdf8, speed: 11.4, cd: 4.4 },
            dragon_final:    { color: 0xf43f5e, speed: 12.2, cd: 3.8 },
            kenneth_chan:    { color: 0xfde047, speed: 12.8, cd: 3.4 }
        };
        const SHOCKWAVE_BOSSES = {
            orc_boss:           { color: 0xf97316, maxR: 7.8, cd: 7.5 },
            crystal_golem_boss: { color: 0x38bdf8, maxR: 8.4, cd: 7.2 },
            yeti_boss:          { color: 0xbae6fd, maxR: 8.4, cd: 7.0 },
            dragon_final:       { color: 0xd946ef, maxR: 9.6, cd: 6.5 },
            kenneth_chan:       { color: 0xf59e0b, maxR: 11.5, cd: 6.0 }
        };
        let enemies = [];
        let arrows = [];
        let enemyOrbs = [];
        let enemyWaves = [];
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
        let firstBreakShowcaseDone = false;
        let globalAttackStaggerTimer = 0;
        let spawnSafeTimer = 5.0;
        let bossEngaged = false;
        let bossRematch = null;
        let inCombatNow = false;
        let time = 0;

        function isInsideHudZone(sx, sy, vw, vh) {
            if (sx < 290 && sy < 178) return true;
            if (sx > vw - 220 && sy < 196) return true;
            if (sy < 104 && sx > vw * 0.24 && sx < vw * 0.76) return true;
            if (sy > vh - 96) return true;
            return false;
        }

        function isEnemyOccluded(camPos, tx, tz) {
            if (!camPos || !world) return false;
            const dx = tx - camPos.x, dz = tz - camPos.z;
            const lenSq = dx * dx + dz * dz;
            if (lenSq < 1.0) return false;
            const cols = world.colliders || [];
            for (let i = 0; i < cols.length; i++) {
                const c = cols[i];
                if (!c || c.r < 0.5) continue;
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
                if (!oc || !oc.root || oc.r < 0.55) continue;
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

        function setSpawnGrace(sec) {
            spawnSafeTimer = Math.max(0, Number(sec) || 0);
        }

        function isInVillageSafeZone(px, pz) {
            const zid = world.getCurrentZone ? world.getCurrentZone() : "zone1";
            return zid === "zone1" && pz > -1.5 && Math.abs(px) < 16.5;
        }

        function disposeMeshObj(mesh) {
            if (!mesh) return;
            group.remove(mesh);
            if (mesh.traverse) {
                mesh.traverse((o) => {
                    if (o.geometry && o.geometry.dispose) o.geometry.dispose();
                    if (o.material && o.material.dispose) o.material.dispose();
                });
            }
        }

        function disposeArrowObj(a) {
            if (a && a.mesh) disposeMeshObj(a.mesh);
        }

        function clearEnemies() {
            arrows.forEach(disposeArrowObj);
            arrows = [];
            enemyOrbs.forEach((o) => disposeMeshObj(o.mesh));
            enemyOrbs = [];
            enemyWaves.forEach((w) => disposeMeshObj(w.mesh));
            enemyWaves = [];
            while (group.children.length > 0) group.remove(group.children[0]);
            enemies.forEach((e) => {
                if (e.barEl && e.barEl.parentNode) e.barEl.parentNode.removeChild(e.barEl);
            });
            enemies = [];
            lockedEnemy = null;
            bossRematch = null;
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

            const url = (tpl.fromQuestMon ? CFG.PATHS.QUEST_MON : (tpl.fromChar ? CFG.PATHS.CHAR : CFG.PATHS.MON)) + tpl.file;
            const rig = Assets.cloneSkinned(url, { rimLight: true });
            let root = null, mixer = null, activeAction = null;
            const clips = {};
            if (rig) {
                const modelRotY = tpl.rotY !== undefined ? tpl.rotY : 0;
                if (rig.animations.length) {
                    mixer = new THREE.AnimationMixer(rig.scene);
                    rig.animations.forEach((c) => { clips[c.name] = c; });
                    const idleClip = resolveClip(clips, "idle");
                    if (idleClip) {
                        activeAction = mixer.clipAction(idleClip);
                        activeAction.setLoop(THREE.LoopRepeat, Infinity);
                        activeAction.play();
                        mixer.update(0.05);
                        rig.scene.updateMatrixWorld(true);
                    }
                }
                root = Assets.normalizeToGround(rig.scene, tpl.height, modelRotY);
            } else {
                const m = new THREE.Mesh(
                    new THREE.SphereGeometry(tpl.radius, 12, 10),
                    new THREE.MeshStandardMaterial({ color: 0x52e078 })
                );
                m.position.y = tpl.height * 0.5;
                root = new THREE.Group();
                root.add(m);
            }

            const spPos = { x: specCfg.x, z: specCfg.z };
            world.resolveColliders(spPos, tpl.radius);
            root.position.set(spPos.x, world.getWalkableHeight(spPos.x, spPos.z), spPos.z);
            root.userData = Object.assign({}, root.userData, { _dqIsEnemy: true, _dqNoOccFade: true });
            root.traverse((ch) => { if (ch) ch.userData = Object.assign({}, ch.userData, { _dqIsEnemy: true, _dqNoOccFade: true }); });
            group.add(root);

            const isSlimeTpl = /blob|slime/i.test(tpl.id || "");
            const slimeBodyHex = tpl.id === "spiky_blob" ? 0xfb923c : tpl.id === "pink_blob" ? 0xf472b6 : 0x34d399;
            const slimeEmissiveHex = tpl.id === "spiky_blob" ? 0xea580c : tpl.id === "pink_blob" ? 0xdb2777 : 0x10b981;
            const slimeBaseInt = tpl.id === "pink_blob" ? 0.34 : 0.36;
            const mats = [];
            root.traverse((o) => {
                if (!o.isMesh) return;
                o.material = Array.isArray(o.material) ? o.material.map((mm) => mm.clone()) : o.material.clone();
                o.userData._dqOccCloned = true;
                const arr = Array.isArray(o.material) ? o.material : [o.material];
                arr.forEach((mm) => {
                    let baseEm = mm.emissive ? mm.emissive.getHex() : 0;
                    let baseEmInt = 0;
                    if (isSlimeTpl && mm.isMeshStandardMaterial) {
                        const mn = String(mm.name || "");
                        if (/eye_white|white/i.test(mn)) {
                            if (mm.color) mm.color.setHex(0xf8fafc);
                            mm.roughness = 0.22;
                            mm.metalness = 0.0;
                        } else if (/eye_black|pupil|black/i.test(mn)) {
                            if (mm.color) mm.color.setHex(0x0f172a);
                            mm.roughness = 0.18;
                            mm.metalness = 0.0;
                        } else {
                            // 明確覆蓋偏暗之 Green_Main 等果凍本體，改為通透可讀之綠色／粉紅／橙色半透明果凍
                            if (mm.color) mm.color.setHex(slimeBodyHex);
                            mm.roughness = tpl.id === "spiky_blob" ? 0.22 : 0.20;
                            mm.metalness = tpl.id === "spiky_blob" ? 0.04 : 0.02;
                            mm.envMapIntensity = 1.35;
                            mm.transparent = tpl.id !== "spiky_blob";
                            mm.opacity = tpl.id !== "spiky_blob" ? 0.90 : 1.0;
                            if (mm.emissive) {
                                mm.emissive.setHex(slimeEmissiveHex);
                                baseEm = slimeEmissiveHex;
                                baseEmInt = slimeBaseInt;
                                mm.emissiveIntensity = baseEmInt;
                            }
                        }
                    }
                    mats.push({ mat: mm, origEmissive: baseEm, baseEmissiveInt: baseEmInt });
                });
            });

            let shieldMesh = null, shieldRing = null;
            if (tpl.shields > 0) {
                shieldMesh = new THREE.Mesh(
                    new THREE.IcosahedronGeometry(tpl.radius * 1.04, 1),
                    new THREE.MeshBasicMaterial({ color: tpl.id === "dragon_final" ? 0xd946ef : 0x38e8ff, transparent: true, opacity: 0.18, wireframe: true, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                shieldMesh.position.y = tpl.height * 0.46;
                root.add(shieldMesh);

                shieldRing = new THREE.Mesh(
                    new THREE.RingGeometry(tpl.radius * 0.94, tpl.radius * 1.12, 24).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: tpl.id === "dragon_final" ? 0xf0abfc : 0x5ef2ff, transparent: true, opacity: 0.66, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                shieldRing.position.y = 0.20;
                root.add(shieldRing);
            }

            const wOuter = Math.max(tpl.radius * 1.12, tpl.attackRange * 0.88);
            const wInner = Math.max(0.1, wOuter - 0.16);
            const warnRing = new THREE.Mesh(
                new THREE.RingGeometry(wInner, wOuter, 32).rotateX(-Math.PI / 2),
                new THREE.MeshBasicMaterial({ color: 0xff5533, transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false })
            );
            warnRing.position.y = 0.10;
            warnRing.visible = false;
            root.add(warnRing);

            // 柔和接觸陰影：低畫質關閉即時陰影時依然明確貼地（P0 強化陰影對比與貼地精度）
            if (Assets.createContactShadow) {
                const shadowScale = tpl.kind === "boss" ? tpl.radius * 2.95 : tpl.radius * 2.75;
                const cShadow = Assets.createContactShadow(shadowScale, 0.90);
                cShadow.position.y = 0.045;
                root.add(cShadow);
            }

            let barEl = null, hpFillEl = null, shieldTagEl = null;
            if (hudLayer && tpl.kind !== "boss") {
                barEl = document.createElement("div");
                const kindCls = tpl.kind === "boss" ? " boss" : tpl.kind === "elite" ? " elite" : " normal";
                barEl.className = "enemy-bar hidden" + kindCls;
                barEl.innerHTML = `<div class="eb-name">${tpl.name}</div><div class="eb-track"><div class="eb-fill"></div></div><div class="eb-shield"></div>`;
                hudLayer.appendChild(barEl);
                hpFillEl = barEl.querySelector(".eb-fill");
                shieldTagEl = barEl.querySelector(".eb-shield");
            }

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
                homeX: spPos.x, homeZ: spPos.z, x: spPos.x, z: spPos.z, vx: 0, vz: 0, yaw: Math.PI,
                hp: tpl.hp, maxHp: tpl.hp,
                shields: initialShields,
                phase2ShieldDone: false,
                phase3ShieldDone: false,
                shieldHits: 0, friendly: !!specCfg.friendly,
                state: "patrol", stateTimer: 1.5, patrolTargetX: specCfg.x, patrolTargetZ: specCfg.z,
                flash: 0, hitSquashTimer: 0, warnFlash: false, stunTimer: 0, deathFade: 0, respawnTimer: 0, alive: true, hitDone: false,
                rangedCd: 3.0 + (enemies.length % 3) * 1.1, waveCd: 5.2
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
            if (zoneId === "zone5" && world.setCitadelSealOpen) {
                world.setCitadelSealOpen(false);
            }
            return enemies;
        }

        loadZone("zone1");

        function setShieldVisual(e) {
            const has = e.shields > 0;
            if (e.shieldMesh) e.shieldMesh.visible = has;
            if (e.shieldRing) e.shieldRing.visible = has;
        }

        function spawnEnemyOrb(caster, targetPos, cfg) {
            if (!caster) return null;
            const rc = cfg || RANGED_CASTERS[caster.tpl.id] || { color: 0xff5500, speed: 10.5 };
            const dx0 = targetPos.x - caster.x;
            const dz0 = targetPos.z - caster.z;
            const len = Math.hypot(dx0, dz0) || 1;
            const dx = dx0 / len, dz = dz0 / len;
            const mesh = new THREE.Group();
            const coreMat = new THREE.MeshBasicMaterial({ color: rc.color, fog: false });
            const core = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), coreMat);
            const haloMat = new THREE.MeshBasicMaterial({ color: rc.color, side: THREE.DoubleSide, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
            const halo = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.56, 16), haloMat);
            halo.rotation.x = Math.PI / 2;
            mesh.add(core, halo);
            const gy = world.getWalkableHeight(caster.x, caster.z);
            const sx = caster.x + dx * (caster.tpl.radius + 0.35);
            const sy = gy + Math.max(1.0, caster.tpl.height * 0.58);
            const sz = caster.z + dz * (caster.tpl.radius + 0.35);
            mesh.position.set(sx, sy, sz);
            group.add(mesh);
            const orb = {
                mesh, coreMat, haloMat, caster,
                x: sx, y: sy, z: sz, dx, dz,
                speed: rc.speed || 10.5,
                dmg: Math.max(6, Math.round(caster.tpl.atk * 0.78)),
                traveled: 0, maxDist: 20, reflected: false
            };
            enemyOrbs.push(orb);
            return orb;
        }

        function spawnBossShockwave(boss, sw) {
            if (!boss) return null;
            const cfg = sw || SHOCKWAVE_BOSSES[boss.tpl.id] || { color: 0xf97316, maxR: 8.0 };
            const mat = new THREE.MeshBasicMaterial({
                color: cfg.color,
                transparent: true,
                opacity: 0.85,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending,
                depthWrite: false,
                fog: false
            });
            const mesh = new THREE.Mesh(new THREE.RingGeometry(0.85, 1.18, 32).rotateX(-Math.PI / 2), mat);
            const gy = world.getWalkableHeight(boss.x, boss.z);
            mesh.position.set(boss.x, gy + 0.18, boss.z);
            group.add(mesh);
            vfx.spawnFloatText(new THREE.Vector3(boss.x, gy + boss.tpl.height + 0.6, boss.z), "💥 地面震波！（可按 Space 跳過）", "info");
            const wave = {
                mesh, mat, boss,
                x: boss.x, z: boss.z,
                maxR: cfg.maxR || 8.0,
                dmg: Math.max(10, Math.round(boss.tpl.atk * 0.85)),
                age: 0, life: 1.15, hitPlayer: false
            };
            enemyWaves.push(wave);
            return wave;
        }

        function isCitadelDragonSealed(e) {
            return !!(e && e.tpl && e.tpl.id === "dragon_final" && world.isCitadelSealOpen && !world.isCitadelSealOpen());
        }

        function isBossPeaceful(e) {
            return !!(
                e && e.alive && e.tpl && e.tpl.kind === "boss" && e.tpl.id !== "dragon_final"
                && cb.isBossBadgeEarned && cb.isBossBadgeEarned(e.tpl.id)
                && !(bossRematch && bossRematch.active && bossRematch.bossId === e.tpl.id)
            );
        }

        function startBossRematch(targetBoss) {
            const boss = targetBoss || enemies.find((e) => e.tpl && e.tpl.kind === "boss");
            if (!boss) return false;
            boss.alive = true;
            boss.hp = boss.maxHp;
            boss.deathFade = 0;
            boss.shields = boss.tpl.id === "dragon_final" ? 1 : (boss.tpl.shields || 1);
            boss.phase2ShieldDone = false;
            boss.phase3ShieldDone = false;
            boss.bossIntroShown = true;
            boss.shieldHits = 0;
            boss.rangedCd = 3.0;
            boss.waveCd = 5.2;
            boss.x = boss.homeX;
            boss.z = boss.homeZ;
            boss.vx = 0;
            boss.vz = 0;
            boss.state = "chase";
            boss.stunTimer = 0;
            if (boss.root) {
                boss.root.visible = true;
                boss.root.position.set(boss.x, world.getWalkableHeight(boss.x, boss.z), boss.z);
            }
            boss.mats.forEach(({ mat }) => { if (mat) mat.opacity = 1; });
            setShieldVisual(boss);
            boss.playAnim("idle", 1, false);
            bossRematch = { bossId: boss.tpl.id, startTime: performance.now(), active: true };
            spawnSafeTimer = 0;
            if (SFX.warn) SFX.warn();
            vfx.spawnBurst(new THREE.Vector3(boss.x, world.getWalkableHeight(boss.x, boss.z) + boss.tpl.height * 0.6, boss.z), { color: 0xfde047, count: 28, speed: 8.5, size: 0.24 });
            if (cb.onActionFeedback) cb.onActionFeedback(`⚔️ 首領限時重戰開始：【${boss.tpl.name}】！衝擊 5** 評級！`, 3800);
            return true;
        }

        function applyEnemyDamage(target, dmg) {
            let nextHp = target.hp - dmg;
            if (target.tpl && target.tpl.id === "dragon_final") {
                if (!target.phase2ShieldDone) {
                    nextHp = Math.max(Math.floor(target.maxHp * 0.66), nextHp);
                } else if (!target.phase3ShieldDone) {
                    nextHp = Math.max(Math.floor(target.maxHp * 0.33), nextHp);
                }
            } else if (target.tpl && target.tpl.id === "kenneth_chan") {
                if (!target.phase2ShieldDone) {
                    nextHp = Math.max(Math.floor(target.maxHp * 0.50), nextHp);
                } else if (!target.phase3ShieldDone) {
                    nextHp = Math.max(Math.floor(target.maxHp * 0.25), nextHp);
                }
            }
            target.hp = Math.max(0, nextHp);
        }

        function checkBossPhases(target, tp) {
            if (!target || target.tpl.kind !== "boss" || target.hp <= 0) return;
            if (target.tpl.id === "kenneth_chan") {
                if (!target.phase2ShieldDone && target.hp <= target.maxHp * 0.50) {
                    target.phase2ShieldDone = true;
                    target.shields = 2;
                    target.speedMult = 1.22;
                    setShieldVisual(target);
                    vfx.addShake(0.36);
                    SFX.warn();
                    target.telegraphTimer = 1.35;
                    target.telegraphKind = "phase2";
                    if (target.warnRing) {
                        target.warnRing.visible = true;
                        target.warnRing.scale.setScalar(2.1);
                    }
                    vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 1.8, tp.z), "⚡ 第 2 階段：幾何聖陣・加速解放！", "crit");
                    if (cb.onActionFeedback) cb.onActionFeedback("⚡ 第 2 階段：Kenneth Chan 加速並蓄力大招「幾何聖陣震波」！注意紅金警告圈跳躍／閃避！", 4200);
                } else if (!target.phase3ShieldDone && target.hp <= target.maxHp * 0.25) {
                    target.phase3ShieldDone = true;
                    target.shields = 2;
                    target.speedMult = 1.34;
                    setShieldVisual(target);
                    vfx.addShake(0.42);
                    SFX.warn();
                    target.telegraphTimer = 1.50;
                    target.telegraphKind = "phase3";
                    if (target.warnRing) {
                        target.warnRing.visible = true;
                        target.warnRing.scale.setScalar(2.55);
                    }
                    vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 2.0, tp.z), "🔥 終焉階段：最強大招蓄力中！", "crit");
                    if (cb.onActionFeedback) cb.onActionFeedback("🔥 終焉階段：Kenneth Chan 蓄力最強招「終焉微積連環」！準備閃避三連法球與震波！", 4500);
                }
            } else if (target.tpl.id === "dragon_final") {
                if (!target.phase2ShieldDone && target.hp <= target.maxHp * 0.66) {
                    target.phase2ShieldDone = true;
                    target.shields = 1;
                    target.speedMult = 1.15;
                    setShieldVisual(target);
                    vfx.addShake(0.3);
                    SFX.warn();
                    spawnBossShockwave(target, SHOCKWAVE_BOSSES.dragon_final);
                    vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 1.8, tp.z), "🔥 第 2 階段：魔龍展開烈焰結界！（速度提升）", "crit");
                    if (cb.onActionFeedback) cb.onActionFeedback("🔥 魔龍第 2 階段：烈焰結界展開且攻速提升！快按 F 答題破盾！", 4000);
                } else if (!target.phase3ShieldDone && target.hp <= target.maxHp * 0.33) {
                    target.phase3ShieldDone = true;
                    target.shields = 1;
                    target.speedMult = 1.28;
                    setShieldVisual(target);
                    vfx.addShake(0.36);
                    SFX.warn();
                    spawnBossShockwave(target, SHOCKWAVE_BOSSES.dragon_final);
                    vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 1.8, tp.z), "⚡ 終極階段：5** 終焉結界降臨！", "crit");
                    if (cb.onActionFeedback) cb.onActionFeedback("⚡ 魔龍終極決戰階段：5** 終焉結界降臨！一鼓作氣擊敗佢！", 4500);
                }
            } else if (!target.phase2ShieldDone && target.hp <= target.maxHp * 0.5) {
                target.phase2ShieldDone = true;
                target.shields = 1;
                setShieldVisual(target);
                vfx.addShake(0.3);
                SFX.warn();
                if (SHOCKWAVE_BOSSES[target.tpl.id]) spawnBossShockwave(target, SHOCKWAVE_BOSSES[target.tpl.id]);
                vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 1.5, tp.z), "⚠️ 魔王展開第二層結界！", "info");
                if (cb.onActionFeedback) cb.onActionFeedback(`⚠️ 【${target.tpl.name}】半血狂暴：第二層結界展開！按 F 破盾！`, 3800);
            }
        }

        function killEnemy(e) {
            e.alive = false;
            e.state = "dead";
            e.deathFade = 0.65;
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
            if (e.tpl.citadelGuardian && world.setCitadelSealOpen) {
                const remain = enemies.filter((x) => x.tpl.citadelGuardian && x.alive);
                if (remain.length === 0) {
                    world.setCitadelSealOpen(true);
                    if (SFX.chime) SFX.chime();
                    vfx.spawnBurst(new THREE.Vector3(0, 2.2, -14.8), { color: 0xc084fc, count: 40, speed: 9.5, size: 0.28 });
                    if (cb.onActionFeedback) cb.onActionFeedback("⚡ 雙護法已擊敗！魔王城紫色封印牆解除，進軍終極魔龍祭壇！", 4800);
                } else if (cb.onActionFeedback) {
                    cb.onActionFeedback(`🛡️ 已擊敗 1 位護法！（尚餘 ${remain.length} 位解除封印牆）`, 3500);
                }
            }
            if (e.tpl.id === "tutorial_slime" && cb.onTutorialEvent) cb.onTutorialEvent("slime_defeated");
            if (bossRematch && bossRematch.active && bossRematch.bossId === e.tpl.id) {
                const elapsed = Math.max(0.1, (performance.now() - bossRematch.startTime) / 1000);
                const grade = elapsed <= 45 ? "5**" : elapsed <= 75 ? "5*" : elapsed <= 110 ? "5" : "4";
                const bonusGold = grade === "5**" ? 120 : grade === "5*" ? 80 : grade === "5" ? 50 : 30;
                bossRematch = null;
                player.addRewards(0, bonusGold, grade === "5**" ? 1 : 0);
                if (cb.onBossRematchDone) cb.onBossRematchDone({ bossName: e.tpl.name, elapsed, grade, bonusGold });
            }
            if (e.tpl.id === "dragon_final" && cb.onFinalVictory) cb.onFinalVictory(e);
            if (e.tpl.id === "kenneth_chan" && cb.onSecretBossDefeated) cb.onSecretBossDefeated(e);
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
            if (target && target.tpl.id === "kenneth_chan") {
                minDiff = 3; maxDiff = 4;
            } else if (target && target.tpl.id === "dragon_final") {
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

            const perks = player.getStylePerks ? player.getStylePerks() : null;
            const bonusSec = perks ? perks.quizBonusSec || 0 : 0;
            const ultCost = perks ? perks.ultSpCost || ULT_SP_COST : ULT_SP_COST;

            const opened = quiz.openQuiz({ title, topics, minDiff, maxDiff, bonusSec }, (res) => {
                if (cb.onQuizDone) cb.onQuizDone(res);
                const streak = cb.getStreakCount ? cb.getStreakCount() : 1;
                const streakMult = streak >= 2 ? (1 + Math.min(0.5, (streak - 1) * 0.1)) : 1.0;
                const critMult = perks ? perks.linkCritMult || 2.5 : 2.5;
                const wbDmg = Math.round((res.linkTime ? 95 : 45) * streakMult);
                if (res.correct && cb.onWorldBossHit) {
                    cb.onWorldBossHit(wbDmg);
                }
                if (mode === "shrine") {
                    if (res.correct) {
                        player.healFull();
                        player.addRewards(40, 25, 1);
                        const pp = new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z);
                        if (vfx.spawnGoldQuizBurst) vfx.spawnGoldQuizBurst(pp);
                        else vfx.spawnBurst(pp, { color: 0xfde047, count: 28, speed: 7 });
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
                        if (player.addSp) player.addSp(15);
                        if (vfx.spawnShieldShatter) vfx.spawnShieldShatter(tp, target.tpl.id === "dragon_final" ? 0xe879f9 : 0x38e8ff);
                        else vfx.spawnBurst(tp, { color: 0x38e8ff, count: 24, speed: 8.5, size: 0.22 });
                        vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.2, player.pos.z), "⚡ 破盾 +15 SP", "info");
                    }
                    if (vfx.spawnGoldQuizBurst) vfx.spawnGoldQuizBurst(tp);
                    const curWepDmg = player.getWeaponDamage ? player.getWeaponDamage() : (CFG.WEAPONS[player.getStats().weaponId].dmg || 18);
                    const baseDmg = Math.round(curWepDmg * 2.2);
                    const dmg = Math.round((res.linkTime ? baseDmg * critMult : baseDmg) * streakMult);
                    applyEnemyDamage(target, dmg);
                    target.flash = 0.35;
                    target.stunTimer = res.linkTime ? (target.tpl.id === "kenneth_chan" ? 4.2 : 3.8) : (target.tpl.id === "kenneth_chan" ? 2.6 : 2.1);
                    target.state = "stunned";
                    target.warnRing.visible = false;
                    target.warnFlash = false;
                    target.playAnim("hit", 1.0, true);

                    if (res.linkTime) triggerLinkTime(target, 2.2);
                    else if (!firstBreakShowcaseDone) {
                        firstBreakShowcaseDone = true;
                        linkTimeTimer = Math.max(linkTimeTimer, 1.35);
                        if (linkVignette) linkVignette.classList.remove("hidden");
                        if (SFX.linkTime) SFX.linkTime();
                        vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 1.15, tp.z), `⚡ 首次破防！護盾粉碎 ${dmg}`, "crit");
                        if (cb.onActionFeedback) cb.onActionFeedback("⚡ 首次數學破防成功！護盾粉碎，魔物陷入暈眩（趁機連斬！）", 3800);
                    }
                    else if (res.usedRetry) vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 0.9, tp.z), `⚔️ 補考破防 ${dmg}（無暴擊）`, "crit");
                    else vfx.spawnFloatText(new THREE.Vector3(tp.x, tp.y + 0.9, tp.z), `⚔️ 破防 ${dmg}!`, "crit");
                    if (res.linkTime && !firstBreakShowcaseDone) firstBreakShowcaseDone = true;

                    vfx.triggerHitStop(0.08, 0.32);
                    vfx.spawnFloatText(tp, `💥 ${dmg}`, "crit");
                    if (cb.onQuizSummary) {
                        cb.onQuizSummary({
                            timeUsed: res.timeUsed || 0,
                            linkTime: !!res.linkTime,
                            critMult,
                            streak,
                            bonusGold: streak >= 2 ? Math.min(24, streak * 4) : 0,
                            dmg,
                            worldBossDmg: wbDmg,
                            targetName: target.tpl.name
                        });
                    }
                    checkBossPhases(target, tp);
                    if (target.hp <= 0) killEnemy(target);
                } else if (res.wrongStrikeout) {
                    // 單次破防內連錯滿 3 題：真正扣除 1 粒心（只剩 1 粒心則會觸發戰敗回村）
                    const st = player.getStats();
                    const totalHearts = Math.max(5, Math.ceil(st.maxHp / 20));
                    const oneHeartDmg = Math.max(20, Math.round(st.maxHp / totalHearts));
                    player.takeDamage(oneHeartDmg, null, { ignoreIframes: true, sourceName: "結界反噬（破防連錯 3 題）", sourceKind: "quiz_strikeout" });
                    vfx.addShake(0.42);
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), `💔 連錯 3 題！-1 粒心 (-${oneHeartDmg})`, "crit");
                    if (cb.onActionFeedback) cb.onActionFeedback(`💔 單次破防連錯 3 題！承受結界反噬扣 1 粒心（-${oneHeartDmg} HP）`, 3800);
                } else {
                    const backDmg = Math.round(player.getStats().maxHp * 0.12);
                    player.takeGentleQuizDamage(backDmg);
                    vfx.addShake(0.22);
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.3, player.pos.z), `結界反震 -${backDmg}`, "info");
                }
            });
            if (opened && mode === "ult" && player.consumeSp) {
                player.consumeSp(ultCost);
            }
            return opened;
        }

        function applyWeaponHitToEnemy(e, step, weaponSpec, knockX, knockZ) {
            if (isCitadelDragonSealed(e)) return { hit: false, breakTarget: null };
            if (isBossPeaceful(e)) startBossRematch(e);
            const hpPos = new THREE.Vector3(e.x, world.getWalkableHeight(e.x, e.z) + e.tpl.height * 0.65, e.z);
            const baseWepDmg = player.getWeaponDamage ? player.getWeaponDamage(weaponSpec.id) : weaponSpec.dmg;
            const rawDmg = Math.round(baseWepDmg * (step === 3 ? 1.85 : step === 2 ? 1.15 : 1.0));
            let breakTarget = null;

            if (e.shields > 0) {
                const chipRatio = weaponSpec.id === "axe" ? 0.35 : weaponSpec.id === "spear" ? 0.25 : 0.15;
                const chip = Math.max(2, Math.round(rawDmg * chipRatio));
                e.hp = Math.max(1, e.hp - chip);
                e.shieldHits++;
                e.flash = 0.16;
                vfx.spawnBurst(hpPos, { color: 0x38e8ff, count: 10, speed: 5.5 });
                vfx.spawnFloatText(hpPos, `🛡️ 藍盾減傷 -${chip}（按 F 破盾）`, "info");
                if (e.shieldHits === 1 && cb.onActionFeedback) {
                    cb.onActionFeedback("🛡️ 藍盾會大幅減傷！按 F（或 ✨破防）答數學題即可破盾暴擊", 3200);
                }
                if (e.shieldHits >= 2) { e.shieldHits = 0; breakTarget = e; }
            } else {
                const mult = e.state === "stunned" ? 1.5 : 1.0;
                const dmg = Math.round(rawDmg * mult);
                applyEnemyDamage(e, dmg);
                e.flash = 0.22;
                e.hitSquashTimer = 0.26;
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
                                    new THREE.IcosahedronGeometry(e.tpl.radius * 1.04, 1),
                                    new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.18, wireframe: true, blending: THREE.AdditiveBlending, depthWrite: false })
                                );
                                e.shieldMesh.position.y = e.tpl.height * 0.46;
                                e.root.add(e.shieldMesh);
                                e.shieldRing = new THREE.Mesh(
                                    new THREE.RingGeometry(e.tpl.radius * 0.90, e.tpl.radius * 1.06, 24).rotateX(-Math.PI / 2),
                                    new THREE.MeshBasicMaterial({ color: 0x5ef2ff, transparent: true, opacity: 0.52, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
                                );
                                e.shieldRing.position.y = 0.16;
                                e.root.add(e.shieldRing);
                            }
                            setShieldVisual(e);
                            vfx.spawnFloatText(hpPos, "🛡️ 藍盾展開！按 F 答數學題破盾！", "crit");
                            if (cb.onActionFeedback) cb.onActionFeedback("🛡️ 藍盾會大幅減傷！普通斬擊難傷佢，請按 F（或 ✨破防）答題破盾！", 3800);
                            if (cb.onTutorialEvent) cb.onTutorialEvent("shield_up");
                        }
                    }
                }
                const wMult = weaponSpec.id === "spear" ? 1.55 : weaponSpec.id === "claymore" ? 1.25 : weaponSpec.id === "axe" ? 1.15 : weaponSpec.id === "bow" ? 0.75 : 1.0;
                const push = ((step === 3 ? 11.0 : 5.8) * wMult) / (e.tpl.kind === "boss" ? 3.2 : e.tpl.kind === "elite" ? 1.8 : 1);
                const kLen = Math.hypot(knockX, knockZ) || 1;
                e.vx += (knockX / kLen) * push;
                e.vz += (knockZ / kLen) * push;
                if (e.state !== "stunned") e.playAnim("hit", 1.4, true);

                vfx.spawnBurst(hpPos, { color: step === 3 || mult > 1 ? 0xffe47a : weaponSpec.arcColor || 0xffbe55, count: step === 3 ? 16 : 9, speed: 6 });
                vfx.spawnFloatText(hpPos, step === 3 || mult > 1 ? `💥 ${dmg}!` : `${dmg}`, step === 3 || mult > 1 ? "crit" : "");
                checkBossPhases(e, hpPos);
                if (e.hp <= 0) killEnemy(e);
            }
            player.registerHit();
            return { hit: true, breakTarget };
        }

        function spawnArrow(pPos, pYaw, step, weaponSpec) {
            let aimYaw = pYaw;
            if (lockedEnemy && lockedEnemy.alive) {
                aimYaw = Math.atan2(lockedEnemy.x - pPos.x, lockedEnemy.z - pPos.z);
            } else {
                const fwdX = Math.sin(pYaw), fwdZ = Math.cos(pYaw);
                let bestD = 14.5;
                for (let i = 0; i < enemies.length; i++) {
                    const e = enemies[i];
                    if (!e.alive || e.friendly || isCitadelDragonSealed(e)) continue;
                    const dx = e.x - pPos.x, dz = e.z - pPos.z, d = Math.hypot(dx, dz);
                    if (d < 0.2 || d >= bestD) continue;
                    const dot = (dx / d) * fwdX + (dz / d) * fwdZ;
                    if (dot >= 0.72) {
                        bestD = d;
                        aimYaw = Math.atan2(dx, dz);
                    }
                }
            }
            if (player.setYaw) player.setYaw(aimYaw);
            const dx = Math.sin(aimYaw), dz = Math.cos(aimYaw);
            const mesh = new THREE.Group();
            const arrowColor = step === 3 ? 0x38e8ff : (weaponSpec.arcColor || 0x7dffb3);
            const shaftMat = new THREE.MeshBasicMaterial({ color: arrowColor, fog: false });
            const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.25, 6), shaftMat);
            shaft.rotation.x = Math.PI / 2;
            mesh.add(shaft);
            const head = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.34, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false }));
            head.rotation.x = Math.PI / 2;
            head.position.z = 0.72;
            mesh.add(head);
            if (step === 3) mesh.scale.setScalar(1.35);

            const sx = pPos.x + dx * 0.75;
            const sy = pPos.y + 1.15;
            const sz = pPos.z + dz * 0.75;
            mesh.position.set(sx, sy, sz);
            mesh.rotation.y = aimYaw;
            group.add(mesh);

            arrows.push({
                mesh,
                x: sx, y: sy, z: sz,
                dx, dz,
                speed: step === 3 ? 28 : 25,
                traveled: 0,
                maxDist: 15.0,
                step,
                weaponSpec,
                pierce: step === 3,
                hitIds: new Set()
            });
        }

        function handlePlayerAttack(pPos, pYaw, step, weaponSpec) {
            if (weaponSpec && weaponSpec.id === "bow") {
                spawnArrow(pPos, pYaw, step, weaponSpec);
                return;
            }
            const reach = weaponSpec.reach + (step === 3 ? 1.0 : 0);
            const fwdX = Math.sin(pYaw), fwdZ = Math.cos(pYaw);
            const isSpear = weaponSpec.id === "spear";
            const isClaymore = weaponSpec.id === "claymore";
            let hitAny = false, breakTarget = null, alignTarget = lockedEnemy && lockedEnemy.alive ? lockedEnemy : null;

            for (let i = 0; i < enemies.length; i++) {
                const e = enemies[i];
                if (!e.alive || isCitadelDragonSealed(e)) continue;
                const dx = e.x - pPos.x, dz = e.z - pPos.z, dist = Math.hypot(dx, dz);
                if (!alignTarget && dist < 5.0) alignTarget = e;
                if (dist > reach + e.tpl.radius) continue;
                if (lockedEnemy !== e && dist > (isSpear ? 1.4 : isClaymore ? 2.2 : 1.85)) {
                    const dot = (dx / dist) * fwdX + (dz / dist) * fwdZ;
                    const minDot = isSpear ? (step < 3 ? 0.36 : -0.1) : isClaymore ? (step < 3 ? -0.45 : -1.1) : (step < 3 ? -0.2 : -1.1);
                    if (dot < minDot) continue;
                }

                hitAny = true;
                alignTarget = e;
                const res = applyWeaponHitToEnemy(e, step, weaponSpec, dx, dz);
                if (res.breakTarget && !breakTarget) breakTarget = res.breakTarget;
            }
            if (alignTarget && player.setYaw) {
                player.setYaw(Math.atan2(alignTarget.x - pPos.x, alignTarget.z - pPos.z));
            }

            if (hitAny) {
                SFX.hit(step === 3);
                vfx.triggerHitStop(breakTarget ? 0.095 : (step === 3 ? 0.092 : 0.055), step === 3 ? 0.28 : 0.16);
            }
            if (breakTarget) launchMathBreak(breakTarget, "shield");
        }

        function triggerMathSkill() {
            if (quiz.isOpen()) return;
            const zCfg = DQ.ZONES && DQ.ZONES[world.getCurrentZone ? world.getCurrentZone() : "zone1"];
            const shr = (zCfg && zCfg.shrinePos) || CFG.WORLD.SHRINE_POS;
            const sd = Math.hypot(player.pos.x - shr.x, player.pos.z - shr.z);
            const tutStep = cb.getTutorialStep ? cb.getTutorialStep() : 4;
            const rawTarget = findNearestEnemy(player.pos, 12.5);
            const target = (rawTarget && hasLineOfSight(player.pos.x, player.pos.z, rawTarget.x, rawTarget.z)) ? rawTarget : null;
            const targetDist = target ? Math.hypot(target.x - player.pos.x, target.z - player.pos.z) : Infinity;

            if (zCfg && zCfg.id !== "zone5" && sd < 9.5 && (!target || target.tpl.kind !== "boss" || target.shields <= 0)) {
                launchMathBreak(null, "shrine"); return;
            }
            if (tutStep === 0 && zCfg && zCfg.id === "zone1") {
                const tutSlime = enemies.find((e) => e.alive && e.tpl.id === "tutorial_slime");
                if (tutSlime && tutSlime.shields <= 0) {
                    SFX.warn();
                    if (cb.onActionFeedback) cb.onActionFeedback("⚔️ 先行近教學史萊姆按 J 斬 2 下，逼出藍色數學結界後再按 F 破盾！", 3200);
                    return;
                }
            }
            if (target && target.shields > 0) { launchMathBreak(target, "shield"); return; }
            if (target && targetDist <= 9.5) {
                if (target.tpl.id === "tutorial_slime" && target.shields <= 0) {
                    SFX.warn();
                    if (cb.onActionFeedback) cb.onActionFeedback("⚔️ 再斬教學史萊姆展開藍色護盾，然後按 F 破盾！", 2800);
                    return;
                }
                const ultNeed = player.getStylePerks ? player.getStylePerks().ultSpCost : ULT_SP_COST;
                const curSp = player.getStats ? player.getStats().sp : 100;
                if (curSp < ultNeed) {
                    SFX.warn();
                    if (cb.onActionFeedback) {
                        cb.onActionFeedback(`⚡ 數學能量不足（需 ${ultNeed} SP，目前 ${Math.floor(curSp)}）！平砍、閃避或按 G 飲元氣藥水補充`, 3000);
                    }
                    return;
                }
                launchMathBreak(target, "ult");
                return;
            }
            if (rawTarget && !target) {
                SFX.warn();
                if (cb.onActionFeedback) cb.onActionFeedback("🧱 視線被障礙物阻擋，繞出來再按 F 破防！", 2400);
                return;
            }
            SFX.warn();
            if (cb.onActionFeedback) cb.onActionFeedback("✨ 太遠啦！請行近敵人（9.5m 內）或神廟再按 F 破防");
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
                if (!c || c.r < 0.5) continue;
                if (segHitsCol(ax, az, bx, bz, c.x, c.z, c.r)) return false;
            }
            return true;
        }

        function findNearestEnemy(pPos, maxDist) {
            let best = null, bestD = maxDist || 18;
            for (let i = 0; i < enemies.length; i++) {
                const e = enemies[i];
                if (!e.alive || isCitadelDragonSealed(e)) continue;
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
                if (!e.alive || e.friendly || isCitadelDragonSealed(e)) continue;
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
            if (globalAttackStaggerTimer > 0) globalAttackStaggerTimer = Math.max(0, globalAttackStaggerTimer - dt);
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
            let anyChaserNear = false;
            for (let i = 0; i < enemies.length; i++) {
                const ce = enemies[i];
                if (!ce.alive) continue;
                if (ce.state === "windup" || ce.state === "attack") attackingCount++;
                if (ce.tpl.kind !== "boss" && !ce.tpl.tutorial && (ce.state === "chase" || ce.state === "windup" || ce.state === "attack")) {
                    chasingCount++;
                    if (Math.hypot(ce.x - pPos.x, ce.z - pPos.z) < 13.0) anyChaserNear = true;
                }
            }

            let activeBoss = null;
            let nearBossForMusic = false;
            const visibleBars = [];
            for (let i = 0; i < enemies.length; i++) {
                const e = enemies[i];
                if (!e.alive) {
                    if (e.mixer) e.mixer.update(dt);
                    if (e.deathFade > 0) {
                        e.deathFade = Math.max(0, e.deathFade - rawDt);
                        const ratio = e.deathFade / 0.65;
                        e.mats.forEach(({ mat }) => {
                            if (mat) { mat.transparent = true; mat.opacity = ratio; }
                        });
                        if (e.deathFade <= 0 && e.root) e.root.visible = false;
                    }
                    e.respawnTimer -= dt;
                    if (e.respawnTimer <= 0) {
                        e.alive = true; e.hp = e.maxHp; e.deathFade = 0;
                        if (e.root) e.root.visible = true;
                        e.mats.forEach(({ mat }) => {
                            if (mat) { mat.opacity = 1; }
                        });
                        e.shields = e.tpl.id === "dragon_final" ? 1 : e.tpl.shields;
                        e.phase2ShieldDone = false; e.phase3ShieldDone = false; e.bossIntroShown = false; e.shieldHits = 0;
                        e.rangedCd = 3.0; e.waveCd = 5.2;
                        e.x = e.homeX; e.z = e.homeZ; e.vx = 0; e.vz = 0;
                        e.state = "patrol"; e.stunTimer = 0;
                        setShieldVisual(e); e.playAnim("idle", 1, false);
                    }
                    continue;
                }

                if (e.mixer) e.mixer.update(dt);
                const dragonSealed = isCitadelDragonSealed(e);
                const bossPeaceful = isBossPeaceful(e);
                const dx = pPos.x - e.x, dz = pPos.z - e.z, dist = Math.hypot(dx, dz);
                if (!dragonSealed && !bossPeaceful && e.tpl.kind === "boss" && dist < 30) activeBoss = e;
                if (!dragonSealed && !bossPeaceful && e.tpl.kind === "boss" && spawnSafeTimer <= 0 && !e.bossIntroShown && dist < 24) {
                    e.bossIntroShown = true;
                    if (cb.onActionFeedback) cb.onActionFeedback(`👹 首領戰：【${e.tpl.name}】登場！先按 F 答題擊破護盾結界！`, 3600);
                }
                if (!dragonSealed && !bossPeaceful && e.tpl.kind === "boss" && dist < (bossEngaged ? 34 : 28)) nearBossForMusic = true;

                e.x += e.vx * dt; e.z += e.vz * dt;
                e.vx *= Math.pow(0.015, dt); e.vz *= Math.pow(0.015, dt);

                // Kenneth Chan 階段大招前搖計時器（清楚紅金警告圈 → 爆發震波 / 三連法球）
                if (e.telegraphTimer > 0) {
                    e.telegraphTimer -= dt;
                    e.yaw = Math.atan2(dx, dz);
                    if (e.warnRing) {
                        e.warnRing.visible = true;
                        e.warnRing.material.opacity = 0.45 + Math.sin(time * 26) * 0.25;
                    }
                    e.warnFlash = true;
                    if (e.telegraphTimer <= 0) {
                        const kind = e.telegraphKind;
                        e.telegraphKind = null;
                        if (e.warnRing) { e.warnRing.visible = false; e.warnRing.scale.setScalar(1.0); }
                        e.warnFlash = false;
                        e.playAnim("attack", 1.35, true);
                        const sw = SHOCKWAVE_BOSSES[e.tpl.id];
                        if (sw) spawnBossShockwave(e, sw);
                        if (kind === "phase3" && RANGED_CASTERS[e.tpl.id]) {
                            const rc = RANGED_CASTERS[e.tpl.id];
                            const baseAng = Math.atan2(dx, dz);
                            [-0.32, 0, 0.32].forEach((off) => {
                                const ang = baseAng + off;
                                spawnEnemyOrb(e, { x: e.x + Math.sin(ang) * 10, z: e.z + Math.cos(ang) * 10 }, rc);
                            });
                        }
                    }
                    continue;
                }

                // 出生／傳送後首 5 秒安全保護、魔王城封印未解或已獲徽章和平首領：保持待機、不騷擾玩家
                if (dragonSealed || bossPeaceful) {
                    if (dragonSealed && lockedEnemy === e) lockedEnemy = null;
                    e.state = "patrol";
                    if (e.warnRing) e.warnRing.visible = false;
                    e.warnFlash = false;
                    e.playAnim("idle", 1, false);
                } else if (spawnSafeTimer > 0 && dist < 4.2 && dist > 0.05) {
                    const push = (4.2 - dist) * Math.min(1, dt * 8);
                    e.x -= (dx / dist) * push;
                    e.z -= (dz / dist) * push;
                    e.state = "patrol";
                    e.warnRing.visible = false;
                    e.warnFlash = false;
                    e.playAnim("idle", 1, false);
                } else if (playerInSafeZone && e.stunTimer <= 0 && !e.tpl.tutorial && !e.friendly) {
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
                    if (e.warnRing) e.warnRing.visible = false;
                    e.warnFlash = false;
                    e.stunTimer -= dt; e.state = "stunned";
                    if (e.stunTimer <= 0) e.state = "chase";
                } else if (e.state === "windup") {
                    e.stateTimer -= dt; e.yaw = Math.atan2(dx, dz);
                    e.warnRing.visible = true;
                    e.warnRing.material.opacity = 0.36 + Math.sin(time * 22) * 0.16;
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
                            const dmgRes = player.takeDamage(e.tpl.atk, { x: dx, z: dz }, {
                                isBoss: e.tpl.kind === "boss",
                                maxHpRatioCap: e.tpl.id === "kenneth_chan" ? 0.42 : 0,
                                bossPos: e.tpl.kind === "boss" ? { x: e.homeX, z: e.homeZ } : null,
                                sourceName: e.tpl.name,
                                sourceKind: e.tpl.kind === "boss" ? "boss" : "normal"
                            });
                            if (dmgRes === "dodge") {
                                triggerLinkTime(e, 0.9);
                                if (cb.onCombatFeat) cb.onCombatFeat("evade");
                            } else if (dmgRes === "parry") {
                                if (cb.onCombatFeat) cb.onCombatFeat("parry");
                                e.stunTimer = 2.6;
                                e.state = "stunned";
                                e.warnRing.visible = false;
                                e.warnFlash = false;
                                e.playAnim("hit", 1.0, true);
                                const invD = 1 / Math.max(0.1, dist);
                                const kb = e.tpl.kind === "boss" ? 3.5 : 8.5;
                                e.vx -= dx * invD * kb;
                                e.vz -= dz * invD * kb;
                                const cDmg = Math.round((player.getWeaponDamage ? player.getWeaponDamage() : 18) * (e.shields > 0 ? 0.35 : 1.25));
                                applyEnemyDamage(e, cDmg);
                                if (e.shields > 0 && e.hp < 1) e.hp = 1;
                                e.flash = 0.3;
                                const ep = new THREE.Vector3(e.x, world.getWalkableHeight(e.x, e.z) + e.tpl.height * 0.7, e.z);
                                vfx.spawnFloatText(ep, `⚡ 反震 -${cDmg}`, "crit");
                                triggerLinkTime(e, 1.1);
                                checkBossPhases(e, ep);
                                if (e.hp <= 0) killEnemy(e);
                            }
                        }
                    }
                    if (e.stateTimer <= 0) {
                        e.state = "recover";
                        e.stateTimer = (curZoneId === "zone1" && e.tpl.kind === "normal") ? 1.25 : 0.95;
                        attackingCount = Math.max(0, attackingCount - 1);
                        e.playAnim("idle", 1, false);
                    }
                } else if (e.state === "recover") {
                    if (e.warnRing) e.warnRing.visible = false;
                    e.warnFlash = false;
                    e.stateTimer -= dt; if (e.stateTimer <= 0) e.state = "chase";
                } else if (spawnSafeTimer <= 0 && dist < e.tpl.aggroRange && !e.friendly) {
                    if (e.warnRing) e.warnRing.visible = false;
                    e.warnFlash = false;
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
                            if (attackingCount < maxConcurrentAttacks && globalAttackStaggerTimer <= 0) {
                                attackingCount++;
                                globalAttackStaggerTimer = 0.72;
                                e.state = "windup";
                                e.stateTimer = e.tpl.id === "kenneth_chan"
                                    ? (e.phase2ShieldDone ? 0.85 : 1.05)
                                    : (curZoneId === "zone1" && e.tpl.kind === "normal") ? 0.84 : 0.68;
                                e.playAnim("idle", 1, false);
                                SFX.warn();
                            } else {
                                e.playAnim("idle", 1, false);
                            }
                        } else if (dist > keepDist) {
                            e.x += (dx / dist) * e.tpl.speed * (e.speedMult || 1.0) * dt; e.z += (dz / dist) * e.tpl.speed * (e.speedMult || 1.0) * dt;
                            e.playAnim("walk", 1.15, false);
                        } else {
                            e.playAnim("idle", 1, false);
                        }
                        if (RANGED_CASTERS[e.tpl.id] && dist >= 5.0 && dist <= Math.min(16.5, e.tpl.aggroRange)) {
                            e.rangedCd -= dt;
                            if (e.rangedCd <= 0) {
                                const rc = RANGED_CASTERS[e.tpl.id];
                                e.rangedCd = rc.cd;
                                e.playAnim("attack", 1.25, true);
                                spawnEnemyOrb(e, pPos, rc);
                            }
                        }
                        if (SHOCKWAVE_BOSSES[e.tpl.id] && dist < 11.5) {
                            e.waveCd -= dt;
                            if (e.waveCd <= 0) {
                                const sw = SHOCKWAVE_BOSSES[e.tpl.id];
                                e.waveCd = sw.cd;
                                SFX.warn();
                                spawnBossShockwave(e, sw);
                            }
                        }
                    }
                } else {
                    if (e.warnRing) e.warnRing.visible = false;
                    e.warnFlash = false;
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
                // P0：怪物碰撞（唔上寶箱、唔入牆／建築／水體）＋ 同主角保持最小距離避免重疊遮住主角及劍盾
                world.resolveColliders(e, e.tpl.radius);
                if (world.clampOutOfWater) world.clampOutOfWater(e, e.tpl.radius);
                const isSlimeSep = /blob|slime/i.test(e.tpl.id || "");
                const minPlayerSep = CFG.PLAYER.RADIUS + e.tpl.radius + (isSlimeSep ? 0.56 : 0.44);
                const sepDx = e.x - pPos.x, sepDz = e.z - pPos.z;
                const sepDist = Math.hypot(sepDx, sepDz);
                if (sepDist < minPlayerSep) {
                    const nx = sepDist > 0.001 ? sepDx / sepDist : Math.sin(e.yaw + Math.PI);
                    const nz = sepDist > 0.001 ? sepDz / sepDist : Math.cos(e.yaw + Math.PI);
                    e.x = pPos.x + nx * minPlayerSep;
                    e.z = pPos.z + nz * minPlayerSep;
                    world.resolveColliders(e, e.tpl.radius);
                    if (world.clampOutOfWater) world.clampOutOfWater(e, e.tpl.radius);
                }

                const gy = world.getWalkableHeight(e.x, e.z);
                e.root.position.set(e.x, gy, e.z);
                e.root.rotation.y = e.yaw;
                // P1：史萊姆壓扁回彈動畫（體積守恆伸縮）＋ 受擊彈性 squash & rebound
                if (e.hitSquashTimer > 0) e.hitSquashTimer = Math.max(0, e.hitSquashTimer - rawDt);
                const isSlime = /blob|slime/i.test(e.tpl.id || "");
                if (isSlime && e.alive) {
                    const freq = e.state === "chase" ? 8.2 : 4.2;
                    const amp = e.state === "chase" ? 0.14 : 0.065;
                    const wave = Math.sin(time * freq + e.id * 1.37);
                    let hitSquash = 0;
                    if (e.hitSquashTimer > 0) {
                        const p = 1 - e.hitSquashTimer / 0.26;
                        hitSquash = -0.38 * Math.exp(-p * 3.2) * Math.cos(p * Math.PI * 2.4);
                    }
                    const sy = Math.max(0.62, Math.min(1.22, 1.0 + wave * amp + hitSquash));
                    const sxz = 1.0 / Math.sqrt(sy);
                    e.root.scale.set(sxz, sy, sxz);
                } else if (e.alive && e.root.scale.x !== 1) {
                    e.root.scale.set(1, 1, 1);
                }
                if (e.shieldMesh && e.shieldMesh.visible) { e.shieldMesh.rotation.y += rawDt * 0.7; e.shieldRing.rotation.z -= rawDt * 1.1; }

                if (e.flash > 0) e.flash -= rawDt;
                // P1：受擊閃光保留眼睛／面部細節與史萊姆翡翠果凍原色，唔會成隻洗成死白
                const isSlimeFlash = /blob|slime/i.test(e.tpl.id || "");
                const emissiveHex = e.flash > 0 ? (isSlimeFlash ? 0x9effc8 : 0xfff3d6) : e.warnFlash ? 0xff2244 : 0;
                const emissiveInt = e.flash > 0 ? (isSlimeFlash ? 0.36 : 0.44) : e.warnFlash ? 0.48 : null;
                e.mats.forEach(({ mat, origEmissive, baseEmissiveInt }) => {
                    if (/eye|pupil|black|face/i.test(mat.name || "")) return;
                    if (mat.emissive) mat.emissive.setHex(emissiveHex || origEmissive);
                    if (mat.emissiveIntensity !== undefined) mat.emissiveIntensity = emissiveInt !== null ? emissiveInt : (baseEmissiveInt || 0);
                });

                if (e.barEl) {
                    const cam = vfx.camera || window.__dqCam;
                    const show = (dist < 14 || e.hp < e.maxHp || lockedEnemy === e) && e.root && e.root.visible;
                    if (!show || !cam) e.barEl.classList.add("hidden");
                    else {
                        const ex = e.root.position ? e.root.position.x : e.x;
                        const ey = e.root.position ? e.root.position.y : gy;
                        const ez = e.root.position ? e.root.position.z : e.z;
                        if (isEnemyOccluded(cam.position, ex, ez)) {
                            e.barEl.classList.add("hidden");
                        } else {
                            const glEl = typeof document !== "undefined" && document.getElementById ? document.getElementById("gl") : null;
                            const vw = (vfx.canvas && vfx.canvas.clientWidth) || (glEl && glEl.clientWidth) || window.innerWidth;
                            const vh = (vfx.canvas && vfx.canvas.clientHeight) || (glEl && glEl.clientHeight) || window.innerHeight;
                            projVec.set(ex, ey + e.tpl.height + 0.28, ez).project(cam);
                            const sx = (projVec.x * 0.5 + 0.5) * vw;
                            const sy = (-projVec.y * 0.5 + 0.5) * vh;
                            if (projVec.z < -1 || projVec.z > 1 || projVec.x < -0.98 || projVec.x > 0.98 || projVec.y < -0.95 || projVec.y > 0.98 || isInsideHudZone(sx, sy, vw, vh)) {
                                e.barEl.classList.add("hidden");
                            } else {
                                e.barEl.classList.remove("hidden");
                                // 2D 螢幕空間防重疊：若兩隻相鄰怪物血條太近，自動垂直微調分開
                                let adjY = sy;
                                for (let vb = 0; vb < visibleBars.length; vb++) {
                                    const ob = visibleBars[vb];
                                    if (Math.abs(ob.x - sx) < 96 && Math.abs(ob.y - adjY) < 34) {
                                        adjY = ob.y - 34;
                                    }
                                }
                                adjY = Math.max(58, adjY);
                                visibleBars.push({ x: sx, y: adjY });
                                e.barEl.style.left = sx + "px";
                                e.barEl.style.top = adjY + "px";
                                const fade = dist <= 9 ? 1 : Math.max(0.25, 1 - (dist - 9) / 6);
                                e.barEl.style.opacity = fade.toFixed(2);
                                if (e.hpFillEl) e.hpFillEl.style.width = Math.max(0, Math.round((e.hp / e.maxHp) * 100)) + "%";
                                if (e.shieldTagEl) e.shieldTagEl.textContent = e.shields > 0 ? `🛡️×${e.shields}` : e.state === "stunned" ? "💫" : "";
                            }
                        }
                    }
                }
            }

            // P0：怪物之間水平防重疊分離，避免堆疊穿模
            for (let i = 0; i < enemies.length; i++) {
                const a = enemies[i];
                if (!a.alive) continue;
                for (let j = i + 1; j < enemies.length; j++) {
                    const b = enemies[j];
                    if (!b.alive) continue;
                    const minD = (a.tpl.radius + b.tpl.radius) * 0.92;
                    const dx = b.x - a.x, dz = b.z - a.z;
                    const d = Math.hypot(dx, dz);
                    if (d < minD) {
                        const nx = d > 0.001 ? dx / d : 1;
                        const nz = d > 0.001 ? dz / d : 0;
                        const push = (minD - d) * 0.5;
                        a.x -= nx * push; a.z -= nz * push;
                        b.x += nx * push; b.z += nz * push;
                        world.resolveColliders(a, a.tpl.radius);
                        world.resolveColliders(b, b.tpl.radius);
                        if (a.root) a.root.position.set(a.x, world.getWalkableHeight(a.x, a.z), a.z);
                        if (b.root) b.root.position.set(b.x, world.getWalkableHeight(b.x, b.z), b.z);
                    }
                }
            }

            // 更新精靈長弓 3D 飛行能量箭矢（線段碰撞避免穿模！）
            let arrowBreakTarget = null;
            for (let ai = arrows.length - 1; ai >= 0; ai--) {
                const a = arrows[ai];
                const stepDist = a.speed * dt;
                const prevX = a.x, prevZ = a.z;
                a.x += a.dx * stepDist;
                a.z += a.dz * stepDist;
                a.traveled += stepDist;
                a.mesh.position.set(a.x, a.y, a.z);

                let remove = a.traveled >= a.maxDist;
                if (!remove) {
                    const cols = world.colliders || [];
                    for (let ci = 0; ci < cols.length; ci++) {
                        const c = cols[ci];
                        if (c && c.r >= 1.25 && segHitsCol(prevX, prevZ, a.x, a.z, c.x, c.z, c.r * 0.85)) {
                            remove = true;
                            vfx.spawnBurst(new THREE.Vector3(a.x, a.y, a.z), { color: 0x7dffb3, count: 6, speed: 3.5, size: 0.1 });
                            break;
                        }
                    }
                }
                if (!remove) {
                    for (let ei = 0; ei < enemies.length; ei++) {
                        const e = enemies[ei];
                        if (!e.alive || isCitadelDragonSealed(e) || a.hitIds.has(e.id)) continue;
                        const hitR = e.tpl.radius + 0.45;
                        const dCur = Math.hypot(e.x - a.x, e.z - a.z);
                        if (dCur <= hitR || segHitsCol(prevX, prevZ, a.x, a.z, e.x, e.z, hitR)) {
                            a.hitIds.add(e.id);
                            const res = applyWeaponHitToEnemy(e, a.step, a.weaponSpec, a.dx, a.dz);
                            SFX.hit(a.step === 3);
                            vfx.triggerHitStop(0.03, 0.10);
                            if (cb.onProjectileHit) cb.onProjectileHit();
                            if (res.breakTarget && !arrowBreakTarget) arrowBreakTarget = res.breakTarget;
                            if (!a.pierce) { remove = true; break; }
                        }
                    }
                }
                if (remove) {
                    disposeArrowObj(a);
                    arrows.splice(ai, 1);
                }
            }
            if (arrowBreakTarget && !quiz.isOpen()) launchMathBreak(arrowBreakTarget, "shield");

            // 更新敵方遠程法球（支援完美盾反彈射！）
            for (let oi = enemyOrbs.length - 1; oi >= 0; oi--) {
                const orb = enemyOrbs[oi];
                const stepD = orb.speed * dt;
                orb.x += orb.dx * stepD;
                orb.z += orb.dz * stepD;
                orb.traveled += stepD;
                orb.y = world.getWalkableHeight(orb.x, orb.z) + 1.1;
                orb.mesh.position.set(orb.x, orb.y, orb.z);
                orb.mesh.rotation.y += rawDt * 4.5;

                let removeOrb = orb.traveled >= orb.maxDist;
                if (!removeOrb && !orb.reflected) {
                    if (Math.hypot(pPos.x - orb.x, pPos.z - orb.z) <= CFG.PLAYER.RADIUS + 0.45) {
                        if (player.tryParryProjectile && player.tryParryProjectile()) {
                            if (cb.onCombatFeat) cb.onCombatFeat("parry");
                            orb.reflected = true;
                            orb.traveled = 0;
                            orb.speed = 18.5;
                            if (orb.caster && orb.caster.alive) {
                                const rdx = orb.caster.x - orb.x, rdz = orb.caster.z - orb.z, rl = Math.hypot(rdx, rdz) || 1;
                                orb.dx = rdx / rl; orb.dz = rdz / rl;
                            } else {
                                orb.dx = -orb.dx; orb.dz = -orb.dz;
                            }
                            if (orb.coreMat && orb.coreMat.color) orb.coreMat.color.setHex(0xffd166);
                            if (orb.haloMat && orb.haloMat.color) orb.haloMat.color.setHex(0xffe58f);
                            orb.mesh.scale.setScalar(1.25);
                        } else {
                            const isBossOrb = !!(orb.caster && orb.caster.tpl && orb.caster.tpl.kind === "boss");
                            const res = player.takeDamage(orb.dmg, { x: orb.dx, z: orb.dz }, {
                                isBoss: isBossOrb,
                                maxHpRatioCap: (orb.caster && orb.caster.tpl && orb.caster.tpl.id === "kenneth_chan") ? 0.38 : 0,
                                bossPos: isBossOrb ? { x: orb.caster.homeX, z: orb.caster.homeZ } : null,
                                sourceName: (orb.caster && orb.caster.tpl && orb.caster.tpl.name) ? `${orb.caster.tpl.name}（遠程法球）` : "遠程法球",
                                sourceKind: "ranged"
                            });
                            if (res === "dodge") {
                                if (cb.onCombatFeat) cb.onCombatFeat("evade");
                                if (orb.caster && orb.caster.alive) triggerLinkTime(orb.caster, 0.9);
                            }
                            removeOrb = true;
                        }
                    }
                } else if (!removeOrb && orb.reflected) {
                    for (let ei = 0; ei < enemies.length; ei++) {
                        const en = enemies[ei];
                        if (!en.alive || isCitadelDragonSealed(en)) continue;
                        if (Math.hypot(en.x - orb.x, en.z - orb.z) <= en.tpl.radius + 0.6) {
                            const rDmg = Math.round((player.getWeaponDamage ? player.getWeaponDamage() : 18) * 2.4);
                            if (en.shields > 0) {
                                en.shields = Math.max(0, en.shields - 1);
                                setShieldVisual(en);
                                applyEnemyDamage(en, Math.round(rDmg * 0.5));
                            } else {
                                applyEnemyDamage(en, rDmg);
                            }
                            en.stunTimer = 2.4;
                            en.state = "stunned";
                            en.flash = 0.35;
                            en.playAnim("hit", 1.0, true);
                            const ep = new THREE.Vector3(en.x, orb.y, en.z);
                            vfx.spawnBurst(ep, { color: 0xffd166, count: 20, speed: 7.5 });
                            vfx.spawnFloatText(new THREE.Vector3(ep.x, ep.y + 0.8, ep.z), `⚡ 盾反重擊 -${rDmg}!`, "crit");
                            checkBossPhases(en, ep);
                            if (en.hp <= 0) killEnemy(en);
                            removeOrb = true;
                            break;
                        }
                    }
                }
                if (removeOrb) {
                    disposeMeshObj(orb.mesh);
                    enemyOrbs.splice(oi, 1);
                }
            }

            // 更新首領擴散地面震波環（可按 Space 跳躍閃開！）
            for (let wi = enemyWaves.length - 1; wi >= 0; wi--) {
                const w = enemyWaves[wi];
                w.age += dt;
                const t = Math.min(1, w.age / w.life);
                const curR = 1.0 + (w.maxR - 1.0) * t;
                w.mesh.scale.setScalar(curR);
                if (w.mat) w.mat.opacity = (1 - t) * 0.85;
                if (!w.hitPlayer && Math.abs(Math.hypot(pPos.x - w.x, pPos.z - w.z) - curR) < 0.72) {
                    w.hitPlayer = true;
                    const groundY = world.getWalkableHeight(pPos.x, pPos.z);
                    if ((player.isGrounded && !player.isGrounded()) || pPos.y > groundY + 0.42) {
                        if (player.addSp) player.addSp(10);
                        if (cb.onCombatFeat) cb.onCombatFeat("evade");
                        vfx.spawnFloatText(new THREE.Vector3(pPos.x, pPos.y + 2.3, pPos.z), "⬆️ 跳躍閃開震波！SP+10", "crit");
                    } else {
                        const res = player.takeDamage(w.dmg, { x: pPos.x - w.x, z: pPos.z - w.z }, {
                            isBoss: true,
                            maxHpRatioCap: (w.boss && w.boss.tpl && w.boss.tpl.id === "kenneth_chan") ? 0.40 : 0,
                            bossPos: w.boss ? { x: w.boss.homeX, z: w.boss.homeZ } : { x: w.x, z: w.z },
                            sourceName: (w.boss && w.boss.tpl && w.boss.tpl.name) ? `${w.boss.tpl.name}（地面震波）` : "首領震波",
                            sourceKind: "shockwave"
                        });
                        if (res === "dodge") {
                            if (cb.onCombatFeat) cb.onCombatFeat("evade");
                            if (w.boss && w.boss.alive) triggerLinkTime(w.boss, 0.9);
                        }
                    }
                }
                if (w.age >= w.life) {
                    disposeMeshObj(w.mesh);
                    enemyWaves.splice(wi, 1);
                }
            }

            inCombatNow = Boolean(nearBossForMusic || anyChaserNear);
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
                const cam = vfx.camera || window.__dqCam;
                if (lockedEnemy && lockedEnemy.alive && cam) {
                    const lx = lockedEnemy.root && lockedEnemy.root.position ? lockedEnemy.root.position.x : lockedEnemy.x;
                    const ly = lockedEnemy.root && lockedEnemy.root.position ? lockedEnemy.root.position.y : world.getWalkableHeight(lockedEnemy.x, lockedEnemy.z);
                    const lz = lockedEnemy.root && lockedEnemy.root.position ? lockedEnemy.root.position.z : lockedEnemy.z;
                    if (isEnemyOccluded(cam.position, lx, lz)) {
                        lockMarker.classList.add("hidden");
                    } else {
                        const glEl = typeof document !== "undefined" && document.getElementById ? document.getElementById("gl") : null;
                        const vw = (vfx.canvas && vfx.canvas.clientWidth) || (glEl && glEl.clientWidth) || window.innerWidth;
                        const vh = (vfx.canvas && vfx.canvas.clientHeight) || (glEl && glEl.clientHeight) || window.innerHeight;
                        const lDist = Math.round(Math.hypot(lx - pPos.x, lz - pPos.z));
                        projVec.set(lx, ly + lockedEnemy.tpl.height * 0.52, lz).project(cam);
                        if (projVec.z >= -1 && projVec.z <= 1 && Math.abs(projVec.x) <= 0.96 && Math.abs(projVec.y) <= 0.94) {
                            lockMarker.classList.remove("hidden");
                            lockMarker.textContent = `◆ ${lDist}m`;
                            lockMarker.style.left = (projVec.x * 0.5 + 0.5) * vw + "px";
                            lockMarker.style.top = (-projVec.y * 0.5 + 0.5) * vh + "px";
                        } else lockMarker.classList.add("hidden");
                    }
                } else lockMarker.classList.add("hidden");
            }
        }

        return {
            get enemies() { return enemies; },
            getActiveArrows: () => arrows,
            getEnemyOrbs: () => enemyOrbs,
            getEnemyWaves: () => enemyWaves,
            isInCombat: () => inCombatNow || bossEngaged,
            isBossEngaged: () => bossEngaged,
            spawnEnemyOrb,
            spawnBossShockwave,
            startBossRematch,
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
