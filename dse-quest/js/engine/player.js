(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;
    const P = CFG.PATHS;
    const Assets = DQ.Assets;
    const SFX = DQ.SFX;

    function getRequiredUrls() {
        return [
            P.CHAR + "character-knight.glb",
            P.CHAR + "weapon-sword.glb",
            P.CHAR + "weapon-spear.glb",
            P.CHAR + "weapon-bow.glb",
            P.CHAR + "shield-round.glb",
            P.CHAR + "shield-rectangle.glb"
        ];
    }

    function createPlayer(scene, world, vfx) {
        const root = new THREE.Group();
        const rigWrap = new THREE.Group();
        root.add(rigWrap);

        const pos = new THREE.Vector3(0, world.getWalkableHeight(0, 10.5), 10.5);
        root.position.copy(pos);
        scene.add(root);

        let mixer = null;
        const clips = {};
        let currentAction = null;
        let currentAnimName = "";
        let visualModel = null;
        let rightHandBone = null;
        let leftHandBone = null;
        let weaponObj = null;
        let shieldObj = null;

        // 藍色能量盾光罩（舉盾時顯現）
        const shieldDome = new THREE.Mesh(
            new THREE.SphereGeometry(1.18, 18, 14),
            new THREE.MeshBasicMaterial({
                color: 0x38c8ff,
                transparent: true,
                opacity: 0.24,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            })
        );
        shieldDome.position.y = 0.98;
        shieldDome.visible = false;
        root.add(shieldDome);

        // 載入主角 柏霖（Simon）騎士模型
        const rig = Assets.cloneSkinned(P.CHAR + "character-knight.glb");
        if (rig) {
            visualModel = Assets.normalizeToGround(rig.scene, CFG.PLAYER.HEIGHT, 0);
            rigWrap.add(visualModel);
            rig.scene.traverse((o) => {
                if (o.isBone || o.type === "Bone" || o.name === "arm-right" || o.name === "arm-left") {
                    if (o.name === "arm-right") rightHandBone = o;
                    if (o.name === "arm-left") leftHandBone = o;
                }
            });
            if (rig.animations.length) {
                mixer = new THREE.AnimationMixer(rig.scene);
                rig.animations.forEach((c) => { clips[c.name] = c; });
            }
        } else {
            const fallback = new THREE.Mesh(
                new THREE.CapsuleGeometry(0.45, 0.9, 6, 12),
                new THREE.MeshStandardMaterial({ color: 0x3b82f6 })
            );
            fallback.position.y = 0.95;
            rigWrap.add(fallback);
        }

        let weaponId = "sword";
        let shieldId = "round";

        function attachWeapon(id) {
            const spec = CFG.WEAPONS[id] || CFG.WEAPONS.sword;
            weaponId = spec.id;
            if (weaponObj && weaponObj.parent) weaponObj.parent.remove(weaponObj);
            const raw = Assets.cloneStatic(P.CHAR + spec.file);
            if (!raw) return;
            raw.scale.setScalar(spec.scale);
            if (rightHandBone) {
                if (id === "bow") {
                    raw.position.set(0.06, -0.02, 0.16);
                    raw.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
                } else if (id === "spear") {
                    raw.position.set(0.06, -0.04, 0.22);
                    raw.rotation.set(Math.PI * 0.42, 0, 0);
                } else {
                    raw.position.set(0.05, -0.04, 0.17);
                    raw.rotation.set(Math.PI * 0.44, 0, 0);
                }
                rightHandBone.add(raw);
            } else {
                raw.position.set(0.55, 0.95, 0.35);
                rigWrap.add(raw);
            }
            weaponObj = raw;
            return spec;
        }

        function attachShield(id) {
            const spec = CFG.SHIELDS[id] || CFG.SHIELDS.round;
            shieldId = spec.id;
            if (shieldObj && shieldObj.parent) shieldObj.parent.remove(shieldObj);
            const raw = Assets.cloneStatic(P.CHAR + spec.file);
            if (!raw) return;
            raw.scale.setScalar(spec.scale);
            if (leftHandBone) {
                raw.position.set(-0.09, -0.02, 0.14);
                raw.rotation.set(0, Math.PI * 0.08, 0);
                leftHandBone.add(raw);
            } else {
                raw.position.set(-0.55, 0.95, 0.28);
                rigWrap.add(raw);
            }
            shieldObj = raw;
            return spec;
        }

        attachWeapon(weaponId);
        attachShield(shieldId);

        function playAnim(name, speed, loopOnce) {
            if (!mixer) return;
            const clip = clips[name] || clips.idle;
            if (!clip) return;
            if (currentAnimName === name && !loopOnce) {
                if (currentAction && speed !== undefined) currentAction.timeScale = speed;
                return;
            }
            const next = mixer.clipAction(clip);
            next.reset();
            next.timeScale = speed !== undefined ? speed : 1.0;
            if (loopOnce) {
                next.setLoop(THREE.LoopOnce, 1);
                next.clampWhenFinished = true;
            } else {
                next.setLoop(THREE.LoopRepeat, Infinity);
            }
            next.fadeIn(0.11).play();
            if (currentAction) currentAction.fadeOut(0.11);
            currentAction = next;
            currentAnimName = name;
        }
        playAnim("idle", 1.0, false);

        // 動作狀態
        let yaw = Math.PI; // 開場面向北邊神廟光柱！
        let velY = 0;
        let grounded = true;
        let stamina = CFG.PLAYER.MAX_STAMINA;
        let exhausted = false;
        let hp = 100;
        let maxHp = 100;
        let sp = 100;

        let rollTimer = 0;
        let rollDir = new THREE.Vector3();
        let attackStep = 0;
        let attackTimer = 0;
        let attackHitDone = false;
        let comboQueued = false;
        let comboResetTimer = 0;
        let hitCount = 0;
        let shielding = false;
        let dustTimer = 0;
        let wasShielding = false;
        let onAttackHitCallback = null;

        function setAttackCallback(fn) {
            onAttackHitCallback = fn;
        }

        function triggerAttack() {
            if (rollTimer > 0) return;
            if (attackTimer > 0) {
                comboQueued = true;
                return;
            }
            startAttackStep(comboResetTimer > 0 && attackStep < 3 ? attackStep + 1 : 1);
        }

        function startAttackStep(step) {
            attackStep = step;
            attackTimer = step === 3 ? 0.44 : 0.30;
            attackHitDone = false;
            comboQueued = false;
            comboResetTimer = 0.85;
            const animName = step === 2 ? "attack-melee-left" : "attack-melee-right";
            playAnim(animName, step === 3 ? 1.5 : 1.75, true);
            SFX.swing(step);
            const spec = CFG.WEAPONS[weaponId];
            vfx.spawnSlash(pos, yaw, step, spec.arcColor);
            // 輕微前踏增加打擊感
            pos.x += Math.sin(yaw) * (step === 3 ? 0.52 : 0.3);
            pos.z += Math.cos(yaw) * (step === 3 ? 0.52 : 0.3);
        }

        function triggerJump() {
            if (!grounded || rollTimer > 0) return;
            velY = CFG.PLAYER.JUMP_VEL;
            grounded = false;
            playAnim("jump", 1.15, true);
            SFX.jump();
            vfx.spawnDust(pos, 6);
        }

        function triggerRoll(moveDir) {
            if (rollTimer > 0 || exhausted || stamina < CFG.PLAYER.ROLL_COST) return;
            stamina = Math.max(0, stamina - CFG.PLAYER.ROLL_COST);
            if (stamina <= 1) exhausted = true;
            rollTimer = CFG.PLAYER.ROLL_DURATION;
            attackTimer = 0;
            comboQueued = false;
            if (moveDir.lengthSq() > 0.04) {
                rollDir.copy(moveDir).normalize();
                yaw = Math.atan2(rollDir.x, rollDir.z);
            } else {
                rollDir.set(Math.sin(yaw), 0, Math.cos(yaw));
            }
            SFX.roll();
            vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 0.5, pos.z), { color: 0x9ef0ff, count: 8, speed: 3.4, size: 0.14 });
        }

        function update(dt, inputState, camYaw) {
            // 相機相對水平移動向量
            const fwdX = -Math.sin(camYaw);
            const fwdZ = -Math.cos(camYaw);
            const rightX = Math.cos(camYaw);
            const rightZ = -Math.sin(camYaw);

            const moveVec = new THREE.Vector3(
                fwdX * (-inputState.moveY) + rightX * inputState.moveX,
                0,
                fwdZ * (-inputState.moveY) + rightZ * inputState.moveX
            );
            const moving = moveVec.lengthSq() > 0.015;
            if (moving) moveVec.normalize();

            if (inputState.attackJustPressed) triggerAttack();
            if (inputState.jumpJustPressed) triggerJump();
            if (inputState.rollJustPressed) triggerRoll(moveVec);

            shielding = !!inputState.shield && rollTimer <= 0 && attackTimer <= 0;
            if (shielding && !wasShielding) SFX.shieldUp();
            wasShielding = shielding;
            shieldDome.visible = shielding;
            if (shielding) {
                shieldDome.material.opacity = 0.2 + Math.sin(performance.now() * 0.008) * 0.06;
            }

            // 耐力計算
            const sprinting = moving && inputState.sprint && !shielding && !exhausted && rollTimer <= 0 && attackTimer <= 0;
            if (sprinting) {
                stamina = Math.max(0, stamina - CFG.PLAYER.SPRINT_DRAIN * dt);
                if (stamina <= 0.5) exhausted = true;
            } else if (rollTimer <= 0) {
                stamina = Math.min(CFG.PLAYER.MAX_STAMINA, stamina + CFG.PLAYER.STAMINA_REGEN * dt);
                if (exhausted && stamina >= 32) exhausted = false;
            }

            // 翻滾狀態
            if (rollTimer > 0) {
                rollTimer -= dt;
                pos.x += rollDir.x * CFG.PLAYER.ROLL_SPEED * dt;
                pos.z += rollDir.z * CFG.PLAYER.ROLL_SPEED * dt;
                const progress = 1 - Math.max(0, rollTimer) / CFG.PLAYER.ROLL_DURATION;
                rigWrap.rotation.x = progress * Math.PI * 2;
                dustTimer += dt;
                if (dustTimer > 0.06) {
                    dustTimer = 0;
                    vfx.spawnDust(pos, 2);
                }
            } else {
                rigWrap.rotation.x *= Math.pow(0.001, dt);
                if (attackTimer > 0) {
                    attackTimer -= dt;
                    if (!attackHitDone && attackTimer < (attackStep === 3 ? 0.30 : 0.19)) {
                        attackHitDone = true;
                        if (onAttackHitCallback) {
                            onAttackHitCallback(pos, yaw, attackStep, CFG.WEAPONS[weaponId]);
                        }
                    }
                    if (attackTimer <= 0) {
                        if (comboQueued && attackStep < 3) {
                            startAttackStep(attackStep + 1);
                        } else {
                            attackTimer = 0;
                            comboQueued = false;
                        }
                    }
                } else if (moving) {
                    const spd = shielding ? CFG.PLAYER.SHIELD_SPEED : sprinting ? CFG.PLAYER.SPRINT_SPEED : CFG.PLAYER.WALK_SPEED;
                    pos.x += moveVec.x * spd * dt;
                    pos.z += moveVec.z * spd * dt;

                    const targetYaw = shielding ? camYaw + Math.PI : Math.atan2(moveVec.x, moveVec.z);
                    let diff = targetYaw - yaw;
                    while (diff > Math.PI) diff -= Math.PI * 2;
                    while (diff < -Math.PI) diff += Math.PI * 2;
                    yaw += diff * Math.min(1, dt * 13);

                    if (grounded) {
                        playAnim(shielding ? "holding-left" : sprinting ? "sprint" : "walk", sprinting ? 1.25 : 1.0, false);
                        if (sprinting) {
                            dustTimer += dt;
                            if (dustTimer > 0.12) {
                                dustTimer = 0;
                                vfx.spawnDust(pos, 2);
                            }
                        }
                    }
                } else {
                    if (shielding) {
                        const targetYaw = camYaw + Math.PI;
                        let diff = targetYaw - yaw;
                        while (diff > Math.PI) diff -= Math.PI * 2;
                        while (diff < -Math.PI) diff += Math.PI * 2;
                        yaw += diff * Math.min(1, dt * 10);
                        playAnim("holding-left", 1.0, false);
                    } else if (grounded) {
                        playAnim("idle", 1.0, false);
                    }
                }
            }

            if (comboResetTimer > 0) {
                comboResetTimer -= dt;
                if (comboResetTimer <= 0) {
                    attackStep = 0;
                    hitCount = 0;
                }
            }

            // 碰撞推出
            world.resolveColliders(pos, CFG.PLAYER.RADIUS);

            // 垂直重力與地面貼合
            const groundY = world.getWalkableHeight(pos.x, pos.z);
            velY -= CFG.PLAYER.GRAVITY * dt;
            pos.y += velY * dt;
            if (pos.y <= groundY) {
                if (!grounded && velY < -6) vfx.spawnDust(pos, 5);
                pos.y = groundY;
                velY = 0;
                grounded = true;
            } else if (velY < -1.5 && attackTimer <= 0 && rollTimer <= 0) {
                playAnim("fall", 1.0, false);
            }

            // 防止跌進深水（輕柔托起涉水效果）
            if (pos.y < -0.55) {
                pos.y = -0.55;
                velY = 0;
                grounded = true;
            }

            root.position.copy(pos);
            root.rotation.y = yaw;
            if (mixer) mixer.update(dt);
        }

        function registerHit() {
            hitCount++;
            sp = Math.min(100, sp + 6);
            return hitCount;
        }

        return {
            root,
            pos,
            update,
            attachWeapon,
            attachShield,
            setAttackCallback,
            registerHit,
            getYaw: () => yaw,
            getStamina: () => ({ value: stamina, max: CFG.PLAYER.MAX_STAMINA, exhausted }),
            getStats: () => ({ hp, maxHp, sp, hitCount, weaponId, shieldId })
        };
    }

    DQ.Player = {
        getRequiredUrls,
        createPlayer
    };
})();
