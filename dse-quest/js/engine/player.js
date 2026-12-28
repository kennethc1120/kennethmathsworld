(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;
    const P = CFG.PATHS;
    const Assets = DQ.Assets;
    const SFX = DQ.SFX;

    const BONE_KEYS = [
        "hips", "spine", "chest", "head",
        "upperarml", "lowerarml", "upperarmr", "lowerarmr",
        "upperlegl", "lowerlegl", "footl", "upperlegr", "lowerlegr", "footr"
    ];

    function normBoneName(n) {
        return String(n || "").toLowerCase().replace(/[._\-\s]/g, "");
    }

    function applyIdlePose(rigScene) {
        if (!rigScene) return;
        const _e = new THREE.Euler(0, 0, 0, "XYZ");
        const _dq = new THREE.Quaternion();
        const poses = {
            spine: [0.03, 0, 0],
            chest: [0.02, -0.08, 0],
            head: [-0.02, 0.06, 0],
            upperarml: [-1.12, 0, -0.14],
            lowerarml: [0, 0, -0.35],
            upperarmr: [-1.12, 0, 0.16],
            lowerarmr: [0, 0, 0.35],
            upperlegl: [-0.04, 0, 0],
            upperlegr: [0.04, 0, 0],
            lowerlegl: [0.08, 0, 0],
            lowerlegr: [0.08, 0, 0]
        };
        rigScene.traverse((o) => {
            const k = normBoneName(o.name);
            const p = poses[k];
            if (p && o.quaternion) {
                _e.set(p[0], p[1], p[2]);
                _dq.setFromEuler(_e);
                o.quaternion.multiply(_dq);
            }
        });
    }

    function getRequiredUrls() {
        return [
            P.HERO + CFG.HERO_STYLES.simon.file,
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

        let visualModel = null;
        let rightHandBone = null;
        let leftHandBone = null;
        let weaponObj = null;
        let shieldObj = null;
        let bones = {};
        let restQuats = {};
        let restHipsY = 0;

        let heroStyleId = "simon";
        let styleReqSeq = 0;
        let weaponId = "sword";
        let shieldId = "round";
        let unlockedWeapons = ["sword"];
        let unlockedShields = ["round"];
        let weaponLevels = { sword: 0, spear: 0, bow: 0 };
        let shieldLevels = { round: 0, rect: 0 };

        // 主角腳底貼地接觸陰影 + 柔和定位環（任何畫質或暗處都能一秒定位主角）
        const footMarker = new THREE.Group();
        let footShadowGeo = null;
        try {
            const pTex = Assets.createProceduralTextures ? Assets.createProceduralTextures() : null;
            if (typeof THREE.PlaneGeometry === "function" && typeof THREE.MeshBasicMaterial === "function") {
                footShadowGeo = new THREE.PlaneGeometry(1.48, 1.48).rotateX(-Math.PI / 2);
                const shMat = new THREE.MeshBasicMaterial(Object.assign(
                    { transparent: true, opacity: pTex && pTex.aoMap ? 0.52 : 0.3, depthWrite: false },
                    pTex && pTex.aoMap ? { map: pTex.aoMap } : { color: 0x0b1220 }
                ));
                const shDisc = new THREE.Mesh(footShadowGeo, shMat);
                footMarker.add(shDisc);
            }
            if (typeof THREE.RingGeometry === "function" && typeof THREE.MeshBasicMaterial === "function") {
                const ringMesh = new THREE.Mesh(
                    new THREE.RingGeometry(0.54, 0.78, 32).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.78, side: THREE.DoubleSide, depthWrite: false })
                );
                ringMesh.position.y = 0.02;
                footMarker.add(ringMesh);
            }
        } catch (_) {}
        footMarker.position.set(pos.x, pos.y + 0.04, pos.z);
        scene.add(footMarker);

        // 藍色能量盾光罩（舉盾時顯現）
        const shieldDome = new THREE.Mesh(
            new THREE.SphereGeometry(1.22, 18, 14),
            new THREE.MeshBasicMaterial({
                color: 0x38c8ff,
                transparent: true,
                opacity: 0.24,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            })
        );
        shieldDome.position.y = 1.05;
        shieldDome.visible = false;
        root.add(shieldDome);

        function applyWeaponGlow(obj, lv) {
            const ITEMS = DQ.ITEMS;
            if (!obj || !ITEMS || !ITEMS.UPGRADE_GLOW) return;
            const glow = ITEMS.UPGRADE_GLOW[Math.min(ITEMS.MAX_UPGRADE, lv || 0)] || ITEMS.UPGRADE_GLOW[0];
            obj.traverse((o) => {
                if (!o.isMesh || !o.material) return;
                const cloned = Array.isArray(o.material) ? o.material.map((m) => m.clone()) : o.material.clone();
                o.material = cloned;
                const arr = Array.isArray(cloned) ? cloned : [cloned];
                arr.forEach((m) => {
                    if (m.emissive && typeof m.emissive.setHex === "function") {
                        m.emissive.setHex(glow.color);
                    }
                    if (m.emissiveIntensity !== undefined) {
                        m.emissiveIntensity = glow.intensity;
                    }
                });
            });
        }

        function attachWeapon(id) {
            const spec = CFG.WEAPONS[id] || CFG.WEAPONS.sword;
            weaponId = spec.id;
            if (weaponObj && weaponObj.parent) weaponObj.parent.remove(weaponObj);
            const raw = Assets.cloneStatic(P.CHAR + spec.file);
            if (!raw) return spec;
            raw.scale.setScalar(spec.scale);
            applyWeaponGlow(raw, weaponLevels[weaponId] || 0);
            if (rightHandBone) {
                if (id === "bow") {
                    raw.position.set(0.02, 0.08, 0.06);
                    raw.rotation.set(0.08, 0.18, 0);
                } else if (id === "spear") {
                    raw.position.set(0, -0.02, 0.08);
                    raw.rotation.set(-0.22, 0, 0);
                } else {
                    raw.position.set(0, 0.04, 0);
                    raw.rotation.set(-0.12, 0, 0);
                }
                rightHandBone.add(raw);
            } else {
                raw.position.set(0.65, 1.05, 0.35);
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
            if (!raw) return spec;
            raw.scale.setScalar(spec.scale);
            if (leftHandBone) {
                raw.position.set(0, 0.02, 0.14);
                raw.rotation.set(0, 0, 0);
                leftHandBone.add(raw);
            } else {
                raw.position.set(-0.62, 1.05, 0.3);
                rigWrap.add(raw);
            }
            shieldObj = raw;
            return spec;
        }

        function applyHeroRig(spec) {
            heroStyleId = spec.id;
            if (visualModel) {
                rigWrap.remove(visualModel);
                visualModel = null;
            }
            rightHandBone = null;
            leftHandBone = null;
            bones = {};
            restQuats = {};

            const rig = Assets.cloneSkinned(P.HERO + spec.file, { rimLight: true });
            if (rig) {
                visualModel = Assets.normalizeToGround(rig.scene, CFG.PLAYER.HEIGHT, 0);
                rigWrap.add(visualModel);
                let fallbackHandR = null, fallbackHandL = null;
                rig.scene.traverse((o) => {
                    const key = normBoneName(o.name);
                    if (key === "handslotr") rightHandBone = o;
                    if (key === "handslotl") leftHandBone = o;
                    if (key === "handr") fallbackHandR = o;
                    if (key === "handl") fallbackHandL = o;
                    if (BONE_KEYS.includes(key)) {
                        bones[key] = o;
                        restQuats[key] = o.quaternion.clone();
                        if (key === "hips") restHipsY = o.position.y;
                    }
                });
                if (!rightHandBone) rightHandBone = fallbackHandR;
                if (!leftHandBone) leftHandBone = fallbackHandL;
            } else {
                const fallback = new THREE.Mesh(
                    new THREE.CapsuleGeometry(0.45, 1.0, 6, 12),
                    new THREE.MeshStandardMaterial({ color: 0x3b82f6 })
                );
                fallback.position.y = 1.05;
                visualModel = new THREE.Group();
                visualModel.add(fallback);
                rigWrap.add(visualModel);
            }

            attachWeapon(weaponId);
            attachShield(shieldId);
            return spec;
        }

        async function switchHeroStyle(id) {
            const spec = CFG.HERO_STYLES[id] || CFG.HERO_STYLES.simon;
            const reqId = ++styleReqSeq;
            const url = P.HERO + spec.file;
            if (!Assets.has(url)) {
                await Assets.loadModel(url);
            }
            if (reqId !== styleReqSeq) return null;
            return applyHeroRig(spec);
        }

        applyHeroRig(CFG.HERO_STYLES.simon);

        // ===== 專屬程序化骨骼動畫工具（讓無內建動畫的 KayKit 角色生動流暢！） =====
        const _euler = new THREE.Euler(0, 0, 0, "XYZ");
        const _deltaQ = new THREE.Quaternion();
        const _targetQ = new THREE.Quaternion();

        function poseBone(name, rx, ry, rz, lerpAlpha) {
            const b = bones[name];
            const rq = restQuats[name];
            if (!b || !rq) return;
            _euler.set(rx, ry, rz);
            _deltaQ.setFromEuler(_euler);
            _targetQ.copy(rq).multiply(_deltaQ);
            b.quaternion.slerp(_targetQ, lerpAlpha);
        }

        // 動作狀態
        let yaw = Math.PI; // 開場面向北邊神廟光柱！
        let velY = 0;
        let grounded = true;
        let stamina = CFG.PLAYER.MAX_STAMINA;
        let exhausted = false;
        let hp = 100;
        let maxHp = 100;
        let sp = 100;
        let level = 1;
        let exp = 0;
        let gold = 0;
        let potions = 3;
        let hints = 3;
        let elixirs = 1;
        let invulnTimer = 0;
        let hurtFlash = 0;
        let animTime = 0;
        let lockPosRef = null;

        let rollTimer = 0;
        let rollDir = new THREE.Vector3();
        let attackStep = 0;
        let attackTimer = 0;
        let attackHitDone = false;
        let comboQueued = false;
        let comboResetTimer = 0;
        let hitCount = 0;
        let shielding = false;
        let shieldParryTimer = 0;
        let parryCooldown = 0;
        let dustTimer = 0;
        let wasShielding = false;
        let onAttackHitCallback = null;
        let onReviveCb = null;

        const STYLE_PERKS = {
            simon:  { blockBonus: 0.06, parryWindow: 0.34, moveMult: 1.05, bowDmgMult: 1.05, spRegenMult: 1.15, ultSpCost: 32, quizBonusSec: 2.0, rollCostMult: 0.90, linkCritMult: 2.6,  label: "全能數理勇者 · 移速 +5% · 答題 +2 秒 · 格擋 +6%" },
            knight: { blockBonus: 0.06, parryWindow: 0.34, moveMult: 1.0,  bowDmgMult: 1.0,  spRegenMult: 1.0, ultSpCost: 35, quizBonusSec: 0,   rollCostMult: 1.0,  linkCritMult: 2.5,  label: "格擋減傷 +6% · 完美盾反視窗放寬" },
            ranger: { blockBonus: 0,    parryWindow: 0.28, moveMult: 1.10, bowDmgMult: 1.15, spRegenMult: 1.0, ultSpCost: 35, quizBonusSec: 0,   rollCostMult: 1.0,  linkCritMult: 2.5,  label: "移動與衝刺 +10% · 長弓傷害 +15%" },
            mage:   { blockBonus: 0,    parryWindow: 0.28, moveMult: 1.0,  bowDmgMult: 1.0,  spRegenMult: 2.0, ultSpCost: 28, quizBonusSec: 4.0, rollCostMult: 1.0,  linkCritMult: 2.5,  label: "答題倒數 +4 秒 · SP 回復 ×2 · 必殺耗氣 -20%" },
            rogue:  { blockBonus: 0,    parryWindow: 0.30, moveMult: 1.04, bowDmgMult: 1.0,  spRegenMult: 1.0, ultSpCost: 35, quizBonusSec: 0,   rollCostMult: 0.75, linkCritMult: 2.85, label: "翻滾耗耐 -25% · Simon 減速暴擊升至 2.85×" }
        };

        function getStylePerks() {
            return STYLE_PERKS[heroStyleId] || STYLE_PERKS.simon;
        }

        function setAttackCallback(fn) {
            onAttackHitCallback = fn;
        }

        function setReviveCallback(fn) {
            onReviveCb = fn;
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
            attackHitDone = false;
            comboQueued = false;
            comboResetTimer = 0.85;
            if (lockPosRef) {
                yaw = Math.atan2(lockPosRef.x - pos.x, lockPosRef.z - pos.z);
            }
            const spec = CFG.WEAPONS[weaponId] || CFG.WEAPONS.sword;
            SFX.swing(step);
            if (weaponId === "bow") {
                attackTimer = step === 3 ? 0.38 : 0.28;
                if (vfx.spawnBowTrail) vfx.spawnBowTrail(pos, yaw, step, spec.arcColor, spec.trailAccent);
                else vfx.spawnBurst(
                    new THREE.Vector3(pos.x + Math.sin(yaw) * 0.7, pos.y + 1.2, pos.z + Math.cos(yaw) * 0.7),
                    { color: spec.arcColor, count: step === 3 ? 10 : 5, speed: 3.5, size: 0.1 }
                );
            } else if (weaponId === "spear") {
                attackTimer = step === 3 ? 0.42 : 0.29;
                if (vfx.spawnThrust) vfx.spawnThrust(pos, yaw, step, spec.arcColor, spec.trailAccent);
                else vfx.spawnSlash(pos, yaw, step, spec.arcColor, spec.trailAccent);
                pos.x += Math.sin(yaw) * (step === 3 ? 0.56 : 0.38);
                pos.z += Math.cos(yaw) * (step === 3 ? 0.56 : 0.38);
            } else {
                attackTimer = step === 3 ? 0.44 : 0.30;
                vfx.spawnSlash(pos, yaw, step, spec.arcColor, spec.trailAccent);
                pos.x += Math.sin(yaw) * (step === 3 ? 0.52 : 0.3);
                pos.z += Math.cos(yaw) * (step === 3 ? 0.52 : 0.3);
            }
        }

        function triggerJump() {
            if (!grounded || rollTimer > 0) return;
            velY = CFG.PLAYER.JUMP_VEL;
            grounded = false;
            SFX.jump();
            vfx.spawnDust(pos, 6);
        }

        function triggerRoll(moveDir) {
            const rollCost = Math.round(CFG.PLAYER.ROLL_COST * getStylePerks().rollCostMult);
            if (rollTimer > 0 || exhausted || stamina < rollCost) return;
            stamina = Math.max(0, stamina - rollCost);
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

        function updateProceduralPose(dt, stateName, isMoving) {
            const strideState = stateName === "sprint" ? "sprint" : (stateName === "walk" || (stateName === "shield" && isMoving)) ? "walk" : "idle";
            animTime += dt * (strideState === "sprint" ? 13.8 : strideState === "walk" ? 9.4 : 2.6);
            const a = Math.min(1, dt * 15);
            const s = Math.sin(animTime);
            const c = Math.cos(animTime);

            // 臀部輕微起伏
            if (bones.hips) {
                let targetY = restHipsY;
                if (strideState === "walk" || strideState === "sprint") targetY += Math.abs(s) * (strideState === "sprint" ? 0.075 : 0.042);
                else if (stateName === "idle") targetY += Math.sin(animTime * 0.9) * 0.015;
                bones.hips.position.y += (targetY - bones.hips.position.y) * a;
            }

            if (stateName === "attack1" || stateName === "attack2" || stateName === "attack3") {
                const dur = weaponId === "bow"
                    ? (stateName === "attack3" ? 0.38 : 0.28)
                    : weaponId === "spear"
                        ? (stateName === "attack3" ? 0.42 : 0.29)
                        : (stateName === "attack3" ? 0.44 : 0.30);
                const p = 1 - Math.max(0, attackTimer) / dur;
                const swing = Math.sin(p * Math.PI);
                if (weaponId === "bow") {
                    poseBone("chest", 0.04, -0.32, 0, a);
                    poseBone("upperarml", -1.45, 0.15, -0.05, a);
                    poseBone("lowerarml", 0, 0, -0.08, a);
                    poseBone("upperarmr", -1.35, -0.25, 0.35 - p * 0.45, a);
                    poseBone("lowerarmr", 0, 0, 0.22, a);
                } else if (weaponId === "spear" && stateName !== "attack3") {
                    poseBone("chest", 0.14, 0.28, 0, a);
                    poseBone("upperarmr", -1.42 - swing * 0.35, 0, 0.08, a);
                    poseBone("lowerarmr", 0, 0, 0.18, a);
                    poseBone("upperarml", -1.05, 0, 0.25, a);
                    poseBone("lowerarml", 0, 0, -0.42, a);
                } else if (stateName === "attack1") {
                    poseBone("chest", 0.12, -0.55 + p * 1.15, 0, a);
                    poseBone("upperarmr", -0.42, 0, -0.65 + p * 2.05, a);
                    poseBone("lowerarmr", 0, 0, 0.32, a);
                    poseBone("upperarml", -1.05, 0, 0.28, a);
                    poseBone("lowerarml", 0, 0, -0.45, a);
                } else if (stateName === "attack2") {
                    poseBone("chest", 0.14, 0.6 - p * 1.25, 0, a);
                    poseBone("upperarmr", -0.45, 0, 1.4 - p * 2.1, a);
                    poseBone("lowerarmr", 0, 0, 0.28, a);
                    poseBone("upperarml", -1.05, 0, 0.25, a);
                    poseBone("lowerarml", 0, 0, -0.45, a);
                } else {
                    poseBone("chest", 0.2, p * Math.PI * 2, 0, Math.min(1, dt * 22));
                    poseBone("upperarmr", -0.22, 0, 0.28, a);
                    poseBone("lowerarmr", 0, 0, 0.15, a);
                    poseBone("upperarml", -0.45, 0, -0.25, a);
                    poseBone("lowerarml", 0, 0, -0.2, a);
                }
                poseBone("upperlegl", -0.35 * swing, 0, 0, a);
                poseBone("upperlegr", 0.35 * swing, 0, 0, a);
                poseBone("lowerlegl", 0.3, 0, 0, a);
                poseBone("lowerlegr", 0.22, 0, 0, a);
                poseBone("footl", 0, 0, 0, a);
                poseBone("footr", 0, 0, 0, a);
                return;
            }

            if (stateName === "shield") {
                poseBone("spine", 0.08, 0.22, 0, a);
                poseBone("chest", 0.05, 0.2, 0, a);
                poseBone("head", -0.04, -0.2, 0, a);
                poseBone("upperarml", -0.98, 0, -1.02, a);
                poseBone("lowerarml", 0, 0, -0.78, a);
                poseBone("upperarmr", -1.15, 0, -0.22, a);
                poseBone("lowerarmr", 0, 0, 0.45, a);
                if (isMoving) {
                    const amp = 0.48;
                    poseBone("upperlegl", s * amp, 0, 0, a);
                    poseBone("upperlegr", -s * amp, 0, 0, a);
                    poseBone("lowerlegl", Math.max(0.1, -c * amp * 0.78 + 0.16), 0, 0, a);
                    poseBone("lowerlegr", Math.max(0.1, c * amp * 0.78 + 0.16), 0, 0, a);
                    poseBone("footl", -s * amp * 0.2, 0, 0, a);
                    poseBone("footr", s * amp * 0.2, 0, 0, a);
                } else {
                    poseBone("upperlegl", -0.08, 0, 0, a);
                    poseBone("upperlegr", 0.08, 0, 0, a);
                    poseBone("lowerlegl", 0.18, 0, 0, a);
                    poseBone("lowerlegr", 0.18, 0, 0, a);
                    poseBone("footl", 0, 0, 0, a);
                    poseBone("footr", 0, 0, 0, a);
                }
                return;
            }

            if (stateName === "jump" || stateName === "fall") {
                poseBone("spine", -0.08, 0, 0, a);
                poseBone("chest", -0.06, 0, 0, a);
                poseBone("upperarml", -0.65, 0, -0.35, a);
                poseBone("lowerarml", 0, 0, -0.55, a);
                poseBone("upperarmr", -0.65, 0, 0.35, a);
                poseBone("lowerarmr", 0, 0, 0.55, a);
                poseBone("upperlegl", -0.55, 0, 0, a);
                poseBone("lowerlegl", 0.78, 0, 0, a);
                poseBone("upperlegr", 0.38, 0, 0, a);
                poseBone("lowerlegr", 0.52, 0, 0, a);
                poseBone("footl", 0.18, 0, 0, a);
                poseBone("footr", -0.18, 0, 0, a);
                return;
            }

            if (stateName === "walk" || stateName === "sprint") {
                const amp = stateName === "sprint" ? 0.92 : 0.62;
                const lean = stateName === "sprint" ? 0.22 : 0.09;
                poseBone("spine", lean, s * 0.09, 0, a);
                poseBone("chest", 0.04, -s * 0.14, 0, a);
                poseBone("head", -lean * 0.7, 0, 0, a);
                poseBone("upperlegl", s * amp, 0, 0, a);
                poseBone("upperlegr", -s * amp, 0, 0, a);
                poseBone("lowerlegl", Math.max(0.08, -c * amp * 0.85 + 0.18), 0, 0, a);
                poseBone("lowerlegr", Math.max(0.08, c * amp * 0.85 + 0.18), 0, 0, a);
                poseBone("footl", -s * amp * 0.24, 0, 0, a);
                poseBone("footr", s * amp * 0.24, 0, 0, a);
                poseBone("upperarml", -1.14, 0, -s * amp * 0.75, a);
                poseBone("lowerarml", 0, 0, -0.42 - Math.max(0, -s) * 0.22, a);
                poseBone("upperarmr", -1.14, 0, -s * amp * 0.75, a);
                poseBone("lowerarmr", 0, 0, 0.42 + Math.max(0, -s) * 0.22, a);
                return;
            }

            // 待機英挺英雄站姿（絕非 T-pose！）
            const breath = Math.sin(animTime * 0.9);
            poseBone("spine", 0.03 + breath * 0.015, 0, 0, a);
            poseBone("chest", 0.02 + breath * 0.02, -0.08, 0, a);
            poseBone("head", -0.02, 0.06, 0, a);
            poseBone("upperarml", -1.12, 0, -0.14 + breath * 0.03, a);
            poseBone("lowerarml", 0, 0, -0.35, a);
            poseBone("upperarmr", -1.12, 0, 0.16 - breath * 0.03, a);
            poseBone("lowerarmr", 0, 0, 0.35, a);
            poseBone("upperlegl", -0.04, 0, 0, a);
            poseBone("upperlegr", 0.04, 0, 0, a);
            poseBone("lowerlegl", 0.08, 0, 0, a);
            poseBone("lowerlegr", 0.08, 0, 0, a);
            poseBone("footl", 0, 0, 0, a);
            poseBone("footr", 0, 0, 0, a);
        }

        function update(dt, inputState, camYaw) {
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

            if (shieldParryTimer > 0) shieldParryTimer = Math.max(0, shieldParryTimer - dt);
            if (parryCooldown > 0) parryCooldown = Math.max(0, parryCooldown - dt);
            shielding = !!inputState.shield && rollTimer <= 0 && attackTimer <= 0;
            if (shielding && !wasShielding) {
                SFX.shieldUp();
                if (parryCooldown <= 0) {
                    shieldParryTimer = getStylePerks().parryWindow;
                    parryCooldown = 0.62;
                }
            }
            wasShielding = shielding;
            shieldDome.visible = shielding;
            if (shielding) {
                if (shieldDome.material.color && shieldDome.material.color.setHex) {
                    shieldDome.material.color.setHex(shieldParryTimer > 0 ? 0xffd166 : 0x38c8ff);
                }
                shieldDome.material.opacity = shieldParryTimer > 0
                    ? 0.38
                    : (0.2 + Math.sin(performance.now() * 0.008) * 0.06);
            }

            const sprinting = moving && inputState.sprint && !shielding && !exhausted && rollTimer <= 0 && attackTimer <= 0;
            if (sprinting) {
                stamina = Math.max(0, stamina - CFG.PLAYER.SPRINT_DRAIN * dt);
                if (stamina <= 0.5) exhausted = true;
            } else if (rollTimer <= 0) {
                stamina = Math.min(CFG.PLAYER.MAX_STAMINA, stamina + CFG.PLAYER.STAMINA_REGEN * dt);
                if (exhausted && stamina >= 32) exhausted = false;
            }
            if (sp < 100) sp = Math.min(100, sp + 1.5 * getStylePerks().spRegenMult * dt);

            let stateName = "idle";

            if (rollTimer > 0) {
                stateName = "jump";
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
                    stateName = "attack" + attackStep;
                    attackTimer -= dt;
                    if (!attackHitDone && attackTimer < (attackStep === 3 ? 0.30 : 0.19)) {
                        attackHitDone = true;
                        if (onAttackHitCallback) {
                            onAttackHitCallback(pos, yaw, attackStep, CFG.WEAPONS[weaponId]);
                        }
                    }
                    if (attackTimer <= 0) {
                        if (comboQueued && attackStep < 3) startAttackStep(attackStep + 1);
                        else { attackTimer = 0; comboQueued = false; }
                    }
                } else if (moving) {
                    const moveMult = getStylePerks().moveMult;
                    const spd = shielding ? CFG.PLAYER.SHIELD_SPEED : (sprinting ? CFG.PLAYER.SPRINT_SPEED : CFG.PLAYER.WALK_SPEED) * moveMult;
                    pos.x += moveVec.x * spd * dt;
                    pos.z += moveVec.z * spd * dt;

                    const targetYaw = shielding ? camYaw + Math.PI : Math.atan2(moveVec.x, moveVec.z);
                    let diff = targetYaw - yaw;
                    while (diff > Math.PI) diff -= Math.PI * 2;
                    while (diff < -Math.PI) diff += Math.PI * 2;
                    yaw += diff * Math.min(1, dt * 13);

                    stateName = shielding ? "shield" : sprinting ? "sprint" : "walk";
                    if (grounded && sprinting) {
                        dustTimer += dt;
                        if (dustTimer > 0.12) {
                            dustTimer = 0;
                            vfx.spawnDust(pos, 2);
                        }
                    }
                } else if (shielding) {
                    stateName = "shield";
                    const targetYaw = camYaw + Math.PI;
                    let diff = targetYaw - yaw;
                    while (diff > Math.PI) diff -= Math.PI * 2;
                    while (diff < -Math.PI) diff += Math.PI * 2;
                    yaw += diff * Math.min(1, dt * 10);
                }
            }

            if (comboResetTimer > 0) {
                comboResetTimer -= dt;
                if (comboResetTimer <= 0) {
                    attackStep = 0;
                    hitCount = 0;
                }
            }

            world.resolveColliders(pos, CFG.PLAYER.RADIUS);

            const groundY = world.getWalkableHeight(pos.x, pos.z);
            velY -= CFG.PLAYER.GRAVITY * dt;
            pos.y += velY * dt;
            if (pos.y <= groundY) {
                if (!grounded && velY < -6) vfx.spawnDust(pos, 5);
                pos.y = groundY;
                velY = 0;
                grounded = true;
            } else if (attackTimer <= 0 && rollTimer <= 0) {
                stateName = velY >= 0 ? "jump" : "fall";
            }

            if (pos.y < -0.55) {
                pos.y = -0.55;
                velY = 0;
                grounded = true;
            }

            if (invulnTimer > 0) invulnTimer = Math.max(0, invulnTimer - dt);
            if (hurtFlash > 0) hurtFlash = Math.max(0, hurtFlash - dt);

            root.position.copy(pos);
            root.rotation.y = yaw;
            root.visible = invulnTimer <= 0 || Math.floor(invulnTimer * 18) % 2 === 0;
            if (footMarker && footMarker.position) {
                footMarker.position.set(pos.x, groundY + 0.04, pos.z);
                const airH = Math.max(0, pos.y - groundY);
                if (footMarker.scale && footMarker.scale.setScalar) footMarker.scale.setScalar(Math.max(0.58, 1 - airH * 0.14));
            }
            updateProceduralPose(dt, stateName, moving);
        }

        function setLockTarget(t) {
            lockPosRef = t || null;
        }

        function triggerParrySuccess(label) {
            shieldParryTimer = 0;
            parryCooldown = 0.15;
            invulnTimer = Math.max(invulnTimer, 0.65);
            sp = Math.min(100, sp + 25);
            if (SFX.shieldBreak) SFX.shieldBreak();
            if (vfx.triggerHitStop) vfx.triggerHitStop(0.08, 0.28);
            vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.15, pos.z), { color: 0xffd166, count: 22, speed: 8.0, size: 0.18 });
            vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.45, pos.z), label || "⚡ 完美盾反！SP+25", "crit");
        }

        function tryParryProjectile() {
            if (shielding && shieldParryTimer > 0) {
                triggerParrySuccess("⚡ 盾反彈射！SP+25");
                return true;
            }
            return false;
        }

        function takeDamage(dmg, fromDir) {
            if (rollTimer > 0) {
                sp = Math.min(100, sp + 20);
                vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.1, pos.z), { color: 0xffe47a, count: 14, speed: 6 });
                vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.4, pos.z), "💨 完美閃避！SP+20", "crit");
                return "dodge";
            }
            if (shielding && shieldParryTimer > 0) {
                triggerParrySuccess("⚡ 完美盾反！SP+25");
                return "parry";
            }
            if (invulnTimer > 0) return "invuln";
            if (shielding) {
                const baseBlock = DQ.ITEMS && DQ.ITEMS.getShieldBlockRate
                    ? DQ.ITEMS.getShieldBlockRate(shieldId, shieldLevels[shieldId] || 0)
                    : 0.8;
                const blockRate = Math.min(0.97, baseBlock + getStylePerks().blockBonus);
                const blocked = Math.max(1, Math.round(dmg * (1 - blockRate)));
                hp = Math.max(1, hp - blocked);
                invulnTimer = 0.45;
                SFX.shieldUp();
                vfx.addShake(0.14);
                vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.1, pos.z), { color: 0x38c8ff, count: 14, speed: 6.2 });
                vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.3, pos.z), `🛡️ 格擋 -${blocked}`, "info");
                return "block";
            }
            hp = Math.max(0, hp - dmg);
            invulnTimer = 0.72;
            hurtFlash = 0.25;
            SFX.hurt();
            vfx.addShake(0.24);
            vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.0, pos.z), { color: 0xff4d6d, count: 12, speed: 5.5 });
            vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.2, pos.z), `-${dmg}`, "info");
            if (fromDir) {
                const l = Math.hypot(fromDir.x, fromDir.z) || 1;
                pos.x += (fromDir.x / l) * 0.9;
                pos.z += (fromDir.z / l) * 0.9;
            }
            if (hp <= 0) {
                hp = maxHp;
                sp = 100;
                invulnTimer = 3.0;
                const zId = world.getCurrentZone ? world.getCurrentZone() : "zone1";
                const zCfg = DQ.ZONES && DQ.ZONES[zId];
                const rx = (zCfg && zCfg.spawn) ? zCfg.spawn.x : -1.5;
                const rz = (zCfg && zCfg.spawn) ? zCfg.spawn.z : 9.5;
                pos.set(rx, world.getWalkableHeight(rx, rz), rz);
                if (zCfg && zCfg.spawn && zCfg.spawn.yaw !== undefined) yaw = zCfg.spawn.yaw;
                vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.5, pos.z), "🔥 於營火安全復活！", "crit");
                if (onReviveCb) onReviveCb(zId);
            }
            return "hit";
        }

        function takeGentleQuizDamage(dmg) {
            hp = Math.max(10, hp - dmg);
            SFX.hurt();
        }

        function usePotion() {
            if (potions <= 0 || hp >= maxHp) return false;
            const healCap = Math.round(maxHp * 0.5);
            const actualHeal = Math.min(maxHp - hp, healCap);
            if (actualHeal <= 0) return false;
            potions--;
            hp = Math.min(maxHp, hp + actualHeal);
            SFX.heal();
            vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.1, pos.z), { color: 0x4dff9e, count: 16, speed: 5.2 });
            vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.4, pos.z), `🧪 +${actualHeal} HP`, "crit");
            return true;
        }

        function healFull() {
            hp = maxHp;
            sp = 100;
            SFX.heal();
        }

        function addRewards(eAdd, gAdd, hAdd) {
            exp += eAdd || 0;
            gold += gAdd || 0;
            hints += hAdd || 0;
            const need = level * 90;
            if (exp >= need) {
                exp -= need;
                level++;
                maxHp += 20;
                hp = maxHp;
                sp = 100;
                potions += 1;
                SFX.chime();
                vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.4, pos.z), { color: 0xffe47a, count: 28, speed: 7.5 });
                vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.8, pos.z), `🎉 升級 LV ${level}！HP+20`, "crit");
            }
        }

        function consumeHint() {
            if (hints <= 0) return false;
            hints--;
            return true;
        }

        function spendGold(cost) {
            const c = Math.max(0, Math.round(cost || 0));
            if (gold < c) return false;
            gold -= c;
            return true;
        }

        function addConsumable(type, n) {
            const amt = Math.max(1, Math.round(n || 1));
            if (type === "potion") potions += amt;
            else if (type === "hint") hints += amt;
            else if (type === "elixir") elixirs += amt;
        }

        function useElixir() {
            if (elixirs <= 0 || sp >= 100) return false;
            elixirs--;
            sp = 100;
            SFX.heal();
            vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.1, pos.z), { color: 0x38e8ff, count: 14, speed: 5.5 });
            vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.4, pos.z), "⚡ SP 全滿!", "crit");
            return true;
        }

        function unlockWeapon(id) {
            const spec = DQ.ITEMS && DQ.ITEMS.WEAPONS[id];
            if (!spec || unlockedWeapons.includes(id)) return false;
            if (!spendGold(spec.unlockCost)) return false;
            unlockedWeapons.push(id);
            return true;
        }

        function unlockShield(id) {
            const spec = DQ.ITEMS && DQ.ITEMS.SHIELDS[id];
            if (!spec || unlockedShields.includes(id)) return false;
            if (!spendGold(spec.unlockCost)) return false;
            unlockedShields.push(id);
            return true;
        }

        function upgradeWeapon(id) {
            const ITEMS = DQ.ITEMS;
            if (!ITEMS || !unlockedWeapons.includes(id)) return false;
            const cur = weaponLevels[id] || 0;
            const cost = ITEMS.getWeaponUpgradeCost(id, cur);
            if (cost === null || !spendGold(cost)) return false;
            weaponLevels[id] = cur + 1;
            if (weaponId === id) attachWeapon(id);
            const glow = ITEMS.UPGRADE_GLOW[weaponLevels[id]] || ITEMS.UPGRADE_GLOW[0];
            vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.4, pos.z), { color: glow.color || 0xffd166, count: 22, speed: 6.5 });
            vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.6, pos.z), `🔨 ${ITEMS.WEAPONS[id].name} +${weaponLevels[id]}!`, "crit");
            return true;
        }

        function upgradeShield(id) {
            const ITEMS = DQ.ITEMS;
            if (!ITEMS || !unlockedShields.includes(id)) return false;
            const cur = shieldLevels[id] || 0;
            const cost = ITEMS.getShieldUpgradeCost(id, cur);
            if (cost === null || !spendGold(cost)) return false;
            shieldLevels[id] = cur + 1;
            vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.2, pos.z), { color: 0x38e8ff, count: 18, speed: 5.8 });
            vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.5, pos.z), `🛡️ ${ITEMS.SHIELDS[id].name} +${shieldLevels[id]}!`, "crit");
            return true;
        }

        function getWeaponDamage(id) {
            const wid = id || weaponId;
            let dmg = DQ.ITEMS && DQ.ITEMS.getWeaponDamage
                ? DQ.ITEMS.getWeaponDamage(wid, weaponLevels[wid] || 0, level)
                : (CFG.WEAPONS[wid] && CFG.WEAPONS[wid].dmg) || 18;
            if (wid === "bow" && getStylePerks().bowDmgMult > 1) {
                dmg = Math.round(dmg * getStylePerks().bowDmgMult);
            }
            return dmg;
        }

        function getSaveData() {
            return {
                level, exp, hp, maxHp, sp, gold, potions, hints, elixirs,
                heroStyleId, weaponId, shieldId,
                unlockedWeapons: unlockedWeapons.slice(),
                unlockedShields: unlockedShields.slice(),
                weaponLevels: Object.assign({}, weaponLevels),
                shieldLevels: Object.assign({}, shieldLevels)
            };
        }

        function applySaveData(data) {
            if (!data || typeof data !== "object") return;
            level = Math.max(1, Math.min(99, Number(data.level) || 1));
            exp = Math.max(0, Number(data.exp) || 0);
            maxHp = Math.max(100, Number(data.maxHp) || 100);
            hp = Math.max(20, Math.min(maxHp, Number(data.hp) || maxHp));
            sp = Math.max(0, Math.min(100, Number(data.sp) || 100));
            gold = Math.max(0, Number(data.gold) || 0);
            potions = Math.max(0, Number(data.potions) || 0);
            hints = Math.max(0, Number(data.hints) || 0);
            elixirs = Math.max(0, Number(data.elixirs) || 0);
            if (Array.isArray(data.unlockedWeapons) && data.unlockedWeapons.length) {
                unlockedWeapons = Array.from(new Set(["sword", ...data.unlockedWeapons]));
            }
            if (Array.isArray(data.unlockedShields) && data.unlockedShields.length) {
                unlockedShields = Array.from(new Set(["round", ...data.unlockedShields]));
            }
            if (data.weaponLevels && typeof data.weaponLevels === "object") {
                Object.keys(weaponLevels).forEach((k) => {
                    weaponLevels[k] = Math.max(0, Math.min(5, Number(data.weaponLevels[k]) || 0));
                });
            }
            if (data.shieldLevels && typeof data.shieldLevels === "object") {
                Object.keys(shieldLevels).forEach((k) => {
                    shieldLevels[k] = Math.max(0, Math.min(5, Number(data.shieldLevels[k]) || 0));
                });
            }
            if (data.weaponId && unlockedWeapons.includes(data.weaponId)) weaponId = data.weaponId;
            if (data.shieldId && unlockedShields.includes(data.shieldId)) shieldId = data.shieldId;
            attachWeapon(weaponId);
            attachShield(shieldId);
            if (data.heroStyleId && CFG.HERO_STYLES[data.heroStyleId] && data.heroStyleId !== heroStyleId) {
                switchHeroStyle(data.heroStyleId);
            }
        }

        function consumeSp(amount) {
            const c = Math.max(0, Number(amount) || 0);
            if (sp < c) return false;
            sp = Math.max(0, sp - c);
            return true;
        }

        function addSp(amount) {
            const a = Math.max(0, Number(amount) || 0);
            sp = Math.min(100, sp + a);
            return sp;
        }

        function registerHit() {
            hitCount++;
            sp = Math.min(100, sp + 8);
            return hitCount;
        }

        return {
            root,
            footMarker,
            pos,
            update,
            attachWeapon,
            attachShield,
            switchHeroStyle,
            setAttackCallback,
            setReviveCallback,
            setLockTarget,
            takeDamage,
            takeGentleQuizDamage,
            tryParryProjectile,
            forceStartParryWindow: (dur) => { shielding = true; shieldParryTimer = dur || 0.34; parryCooldown = 0.62; },
            getStylePerks,
            isGrounded: () => grounded,
            usePotion,
            useElixir,
            consumeSp,
            addSp,
            healFull,
            addRewards,
            spendGold,
            addConsumable,
            consumeHint,
            unlockWeapon,
            unlockShield,
            upgradeWeapon,
            upgradeShield,
            getWeaponDamage,
            getSaveData,
            applySaveData,
            registerHit,
            getYaw: () => yaw,
            setYaw: (newYaw) => { yaw = newYaw; root.rotation.y = yaw; },
            getBoundBoneKeys: () => Object.keys(bones),
            getBoneQuaternion: (k) => (bones[normBoneName(k)] ? bones[normBoneName(k)].quaternion.clone() : null),
            getStamina: () => ({ value: stamina, max: CFG.PLAYER.MAX_STAMINA, exhausted }),
            getStats: () => ({
                hp, maxHp, sp, level, exp, gold, potions, hints, elixirs, hitCount,
                weaponId, shieldId, heroStyleId,
                unlockedWeapons: unlockedWeapons.slice(),
                unlockedShields: unlockedShields.slice(),
                weaponLevels: Object.assign({}, weaponLevels),
                shieldLevels: Object.assign({}, shieldLevels)
            })
        };
    }

    DQ.Player = {
        getRequiredUrls,
        createPlayer,
        applyIdlePose,
        normBoneName
    };
})();
