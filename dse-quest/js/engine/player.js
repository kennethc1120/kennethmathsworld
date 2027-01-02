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
            upperlegl: [0, 0, 0],
            upperlegr: [0, 0, 0],
            lowerlegl: [0, 0, 0],
            lowerlegr: [0, 0, 0]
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

    function gearUrl(spec) {
        return (spec && spec.fromHero ? P.HERO : P.CHAR) + spec.file;
    }

    function getRequiredUrls() {
        return [
            P.HERO + CFG.HERO_STYLES.simon.file,
            ...Object.values(CFG.WEAPONS).map(gearUrl),
            ...Object.values(CFG.SHIELDS).map(gearUrl)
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
        let heroMats = [];
        let capeNodes = [];

        let heroStyleId = "simon";
        let styleReqSeq = 0;
        let weaponId = "sword";
        let shieldId = "round";
        let unlockedWeapons = ["sword"];
        let unlockedShields = ["round"];
        let weaponLevels = { sword: 0, spear: 0, bow: 0 };
        let shieldLevels = { round: 0, rect: 0 };

        // 主角腳底貼地接觸陰影 + 雙層高對比定位環 + 綁身自動淡出受擊方向弧圈
        const footMarker = new THREE.Group();
        let footShadowGeo = null;
        let hitArcMesh = null;
        let hitArcTimer = 0;
        const HIT_ARC_DURATION = 0.85;
        try {
            const pTex = Assets.createProceduralTextures ? Assets.createProceduralTextures() : null;
            if (typeof THREE.PlaneGeometry === "function" && typeof THREE.MeshBasicMaterial === "function") {
                footShadowGeo = new THREE.PlaneGeometry(1.56, 1.56).rotateX(-Math.PI / 2);
                const shMat = new THREE.MeshBasicMaterial(Object.assign(
                    { transparent: true, opacity: pTex && pTex.aoMap ? 0.58 : 0.34, depthWrite: false },
                    pTex && pTex.aoMap ? { map: pTex.aoMap } : { color: 0x0b1220 }
                ));
                const shDisc = new THREE.Mesh(footShadowGeo, shMat);
                footMarker.add(shDisc);
            }
            if (typeof THREE.RingGeometry === "function" && typeof THREE.MeshBasicMaterial === "function") {
                // 柔和貼地接觸陰影（取代刺眼雙重靶心環），搭配極幼淡金色定位細環
                if (Assets.createContactShadow) {
                    const hShadow = Assets.createContactShadow(1.62, 0.68);
                    hShadow.position.y = 0.015;
                    footMarker.add(hShadow);
                }

                const ringMesh = new THREE.Mesh(
                    new THREE.RingGeometry(0.60, 0.70, 32).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.44, side: THREE.DoubleSide, depthWrite: false, fog: false })
                );
                ringMesh.position.y = 0.032;
                footMarker.add(ringMesh);

                // 綁住主角嘅受擊方向弧圈（自動淡出，絕唔脫離懸浮）
                const hitArcGeo = new THREE.RingGeometry(0.90, 1.24, 18, 1, -Math.PI * 0.36, Math.PI * 0.72);
                if (hitArcGeo.rotateX) hitArcGeo.rotateX(-Math.PI / 2);
                hitArcMesh = new THREE.Mesh(
                    hitArcGeo,
                    new THREE.MeshBasicMaterial({ color: 0xff2a55, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, fog: false })
                );
                hitArcMesh.position.y = 0.08;
                hitArcMesh.visible = false;
                footMarker.add(hitArcMesh);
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

        // ===== 數理光靈（Navi 風格隨身發光小精靈＋目標引導光點） =====
        let guideTarget = null;
        let fairyPhase = 0;
        let fairyMoteTimer = 0;
        let fairyMoteIdx = 0;
        let fairyGroup = null;
        let fairyHalo = null;
        let fairyLight = null;
        const fairyWings = [];
        const fairyMotes = [];
        const _fairyColExplore = typeof THREE.Color === "function" ? new THREE.Color(0x67e8f9) : null;
        const _fairyColNear = typeof THREE.Color === "function" ? new THREE.Color(0xfde68a) : null;
        const _fairyPosTarget = typeof THREE.Vector3 === "function" ? new THREE.Vector3() : { x: 0, y: 0, z: 0 };

        try {
            if (typeof document !== "undefined" && typeof THREE.Sprite === "function" && typeof THREE.SpriteMaterial === "function" && typeof THREE.CanvasTexture === "function") {
                const fc = document.createElement("canvas");
                fc.width = 64;
                fc.height = 64;
                const fctx = fc.getContext("2d");
                if (fctx) {
                    const fg = fctx.createRadialGradient(32, 32, 1, 32, 32, 31);
                    fg.addColorStop(0.0, "rgba(255, 255, 255, 1.0)");
                    fg.addColorStop(0.24, "rgba(180, 248, 255, 0.92)");
                    fg.addColorStop(0.55, "rgba(56, 189, 248, 0.42)");
                    fg.addColorStop(1.0, "rgba(56, 189, 248, 0.0)");
                    fctx.fillStyle = fg;
                    fctx.fillRect(0, 0, 64, 64);
                }
                const fairyTex = new THREE.CanvasTexture(fc);
                if (THREE.sRGBEncoding) fairyTex.encoding = THREE.sRGBEncoding;

                fairyGroup = new THREE.Group();
                const coreOrb = new THREE.Mesh(
                    new THREE.SphereGeometry(0.085, 12, 10),
                    new THREE.MeshBasicMaterial({ color: 0xf4feff, fog: false })
                );
                fairyGroup.add(coreOrb);

                fairyHalo = new THREE.Sprite(new THREE.SpriteMaterial({
                    map: fairyTex,
                    color: 0x67e8f9,
                    transparent: true,
                    opacity: 0.92,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                    fog: false
                }));
                fairyHalo.scale.set(0.74, 0.74, 1);
                fairyGroup.add(fairyHalo);

                const wingMat = new THREE.MeshBasicMaterial({
                    color: 0xdff8ff,
                    transparent: true,
                    opacity: 0.78,
                    side: THREE.DoubleSide,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                    fog: false
                });
                const wingSpecs = [
                    { w: 0.19, h: 0.085, sgn: 1, y: 0.04, baseZ: 0.45, phase: 0, amp: 0.62, upper: true },
                    { w: 0.19, h: 0.085, sgn: -1, y: 0.04, baseZ: -0.45, phase: 0, amp: 0.62, upper: true },
                    { w: 0.13, h: 0.065, sgn: 1, y: -0.04, baseZ: -0.35, phase: 0.85, amp: 0.48, upper: false },
                    { w: 0.13, h: 0.065, sgn: -1, y: -0.04, baseZ: 0.35, phase: 0.85, amp: 0.48, upper: false }
                ];
                wingSpecs.forEach((ws) => {
                    const pivot = new THREE.Group();
                    pivot.position.set(0, ws.y, -0.03);
                    const wGeo = new THREE.CircleGeometry(0.5, 10);
                    wGeo.scale(ws.w, ws.h, 1);
                    wGeo.translate(ws.sgn * ws.w * 0.52, 0, 0);
                    const wMesh = new THREE.Mesh(wGeo, wingMat);
                    wMesh.rotation.z = ws.baseZ;
                    pivot.add(wMesh);
                    fairyGroup.add(pivot);
                    fairyWings.push({ pivot, sgn: ws.sgn, phase: ws.phase, amp: ws.amp });
                });

                if (!CFG.IS_MOBILE && typeof THREE.PointLight === "function") {
                    fairyLight = new THREE.PointLight(0x7dd3fc, 0.72, 5.2, 2);
                    fairyGroup.add(fairyLight);
                }

                fairyGroup.position.set(pos.x + 0.66, pos.y + 1.78, pos.z - 0.35);
                scene.add(fairyGroup);

                for (let i = 0; i < 12; i++) {
                    const mSprite = new THREE.Sprite(new THREE.SpriteMaterial({
                        map: fairyTex,
                        color: 0xbae6fd,
                        transparent: true,
                        opacity: 0,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false,
                        fog: false
                    }));
                    mSprite.visible = false;
                    scene.add(mSprite);
                    fairyMotes.push({ sprite: mSprite, life: 0, maxLife: 0.65, vx: 0, vy: 0, vz: 0 });
                }
            }
        } catch (_) {
            fairyGroup = null;
        }

        function updateFairy(dt) {
            if (!fairyGroup) return;
            fairyPhase += dt;

            // Anchor at Simon's right-rear shoulder relative to yaw
            const rightX = Math.cos(yaw);
            const rightZ = -Math.sin(yaw);
            const backX = -Math.sin(yaw);
            const backZ = -Math.cos(yaw);
            const sway = Math.sin(fairyPhase * 1.6) * 0.14;
            const bob = Math.sin(fairyPhase * 2.4) * 0.14 + Math.cos(fairyPhase * 3.8) * 0.03;

            let tx = pos.x + rightX * (0.66 + sway) + backX * 0.28;
            let ty = pos.y + 1.78 + bob;
            let tz = pos.z + rightZ * (0.66 + sway) + backZ * 0.28;

            let nearTarget = false;
            if (guideTarget && typeof guideTarget.x === "number" && typeof guideTarget.z === "number") {
                const dx = guideTarget.x - pos.x;
                const dz = guideTarget.z - pos.z;
                const dist = Math.hypot(dx, dz);
                if (dist > 4.0) {
                    const inv = 1 / dist;
                    tx += dx * inv * 0.55;
                    tz += dz * inv * 0.55;
                    nearTarget = dist < 18.0;
                }
            }

            if (_fairyPosTarget.set) _fairyPosTarget.set(tx, ty, tz);
            const jumpDist = Math.hypot(tx - fairyGroup.position.x, ty - fairyGroup.position.y, tz - fairyGroup.position.z);
            if (jumpDist > 12.0) {
                fairyGroup.position.set(tx, ty, tz);
            } else {
                const alpha = 1 - Math.exp(-dt * 5.8);
                fairyGroup.position.x += (tx - fairyGroup.position.x) * alpha;
                fairyGroup.position.y += (ty - fairyGroup.position.y) * alpha;
                fairyGroup.position.z += (tz - fairyGroup.position.z) * alpha;
            }
            fairyGroup.rotation.y = yaw;

            if (fairyHalo) {
                const hs = 0.72 + Math.sin(fairyPhase * 5.5) * 0.08;
                fairyHalo.scale.set(hs, hs, 1);
                if (fairyHalo.material && _fairyColExplore && _fairyColNear) {
                    fairyHalo.material.color.lerp(nearTarget ? _fairyColNear : _fairyColExplore, Math.min(1, dt * 4.0));
                }
            }
            if (fairyLight && _fairyColExplore && _fairyColNear) {
                fairyLight.color.lerp(nearTarget ? _fairyColNear : _fairyColExplore, Math.min(1, dt * 4.0));
                fairyLight.intensity = 0.68 + Math.sin(fairyPhase * 5.5) * 0.12;
            }

            for (let i = 0; i < fairyWings.length; i++) {
                const fw = fairyWings[i];
                fw.pivot.rotation.y = Math.sin(fairyPhase * 28.0 + fw.phase) * fw.amp * fw.sgn;
            }

            if (fairyMotes.length > 0) {
                fairyMoteTimer += dt;
                if (fairyMoteTimer >= 0.06) {
                    fairyMoteTimer = 0;
                    const m = fairyMotes[fairyMoteIdx];
                    fairyMoteIdx = (fairyMoteIdx + 1) % fairyMotes.length;
                    m.life = m.maxLife;
                    m.sprite.visible = true;
                    m.sprite.position.set(
                        fairyGroup.position.x + (Math.random() - 0.5) * 0.14,
                        fairyGroup.position.y + (Math.random() - 0.5) * 0.14,
                        fairyGroup.position.z + (Math.random() - 0.5) * 0.14
                    );
                    m.vx = (Math.random() - 0.5) * 0.18;
                    m.vy = 0.18 + Math.random() * 0.22;
                    m.vz = (Math.random() - 0.5) * 0.18;
                    if (m.sprite.material && fairyHalo && fairyHalo.material) {
                        m.sprite.material.color.copy(fairyHalo.material.color);
                    }
                }
                for (let i = 0; i < fairyMotes.length; i++) {
                    const m = fairyMotes[i];
                    if (m.life <= 0) continue;
                    m.life -= dt;
                    if (m.life <= 0) {
                        m.sprite.visible = false;
                        continue;
                    }
                    const t = m.life / m.maxLife;
                    m.sprite.position.x += m.vx * dt;
                    m.sprite.position.y += m.vy * dt;
                    m.sprite.position.z += m.vz * dt;
                    const ms = 0.08 + t * 0.18;
                    m.sprite.scale.set(ms, ms, 1);
                    if (m.sprite.material) m.sprite.material.opacity = t * 0.72;
                }
            }
        }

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
                        // P2：劍刃與武器永遠保持細緻微光高光，背向鏡頭亦清晰可見
                        m.emissive.setHex(lv > 0 ? glow.color : 0x7dd3fc);
                    }
                    if (m.emissiveIntensity !== undefined) {
                        m.emissiveIntensity = Math.max(lv > 0 ? glow.intensity : 0, 0.22);
                    }
                });
            });
        }

        function attachWeapon(id) {
            const spec = CFG.WEAPONS[id] || CFG.WEAPONS.sword;
            weaponId = spec.id;
            if (weaponObj && weaponObj.parent) weaponObj.parent.remove(weaponObj);
            const raw = Assets.cloneStatic(gearUrl(spec));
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
                } else if (id === "axe") {
                    raw.position.set(0, 0.04, 0.02);
                    raw.rotation.set(-0.14, 0, 0);
                } else if (id === "claymore") {
                    raw.position.set(0, 0.05, 0.02);
                    raw.rotation.set(-0.16, 0, 0);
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
            const raw = Assets.cloneStatic(gearUrl(spec));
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
            heroMats = [];
            capeNodes = [];

            const rig = Assets.cloneSkinned(P.HERO + spec.file, { rimLight: true, heroOutline: true });
            if (rig) {
                visualModel = Assets.normalizeToGround(rig.scene, CFG.PLAYER.HEIGHT, 0);
                rigWrap.add(visualModel);
                let fallbackHandR = null, fallbackHandL = null;
                rig.scene.traverse((o) => {
                    if (/cape|cloak|scarf/i.test(o.name || "")) {
                        capeNodes.push({ obj: o, baseRotX: o.rotation ? o.rotation.x : 0, baseRotZ: o.rotation ? o.rotation.z : 0 });
                    }
                    // 壓低主角金髮高光曝白，並收集身體材質作受擊輪廓閃白
                    if (o.isMesh && o.material) {
                        const isArr = Array.isArray(o.material);
                        const rawArr = isArr ? o.material : [o.material];
                        const clonedArr = rawArr.map((m) => {
                            if (!m || !m.isMeshStandardMaterial) return m;
                            const cm = m.clone ? m.clone() : m;
                            const isHair = /hair/i.test(o.name || "") || /hair/i.test(cm.name || "") ||
                                (cm.color && cm.color.r > 0.72 && cm.color.g > 0.56 && cm.color.b < 0.45);
                            if (isHair) {
                                cm.roughness = Math.max(0.86, cm.roughness !== undefined ? cm.roughness : 0.86);
                                cm.metalness = 0.0;
                                if ("envMapIntensity" in cm) cm.envMapIntensity = 0.25;
                                if (cm.color) cm.color.multiplyScalar(0.84);
                                if (cm.emissiveIntensity !== undefined) cm.emissiveIntensity = 0;
                            }
                            heroMats.push({
                                mat: cm,
                                isDetail: /eye|pupil|face|hair/i.test(o.name || "") || /eye|pupil|face|hair/i.test(cm.name || ""),
                                origEmissive: cm.emissive ? cm.emissive.getHex() : 0,
                                origEmissiveInt: cm.emissiveIntensity !== undefined ? cm.emissiveIntensity : 0
                            });
                            return cm;
                        });
                        o.material = isArr ? clonedArr : clonedArr[0];
                    }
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
        let knockVx = 0;
        let knockVz = 0;
        let knockBossPos = null;
        let knockWasNearBoss = false;
        let coyoteTimer = 0;
        let jumpBufferTimer = 0;
        let rollBufferTimer = 0;
        let landSquashTimer = 0;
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
        let onLandCallback = null;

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

        function setLandCallback(fn) {
            onLandCallback = fn;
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
            SFX.swing(step);
            // 先進入前搖蓄勢，斬擊弧與判定於命中幀同步觸發（attackHitDone）
            if (weaponId === "bow") {
                attackTimer = step === 3 ? 0.38 : 0.28;
            } else if (weaponId === "spear") {
                attackTimer = step === 3 ? 0.44 : 0.31;
            } else {
                attackTimer = step === 3 ? 0.46 : 0.32;
            }
        }

        function spawnActiveAttackVfx(step) {
            const spec = CFG.WEAPONS[weaponId] || CFG.WEAPONS.sword;
            if (weaponId === "bow") {
                if (vfx.spawnBowTrail) vfx.spawnBowTrail(pos, yaw, step, spec.arcColor, spec.trailAccent);
                else vfx.spawnBurst(
                    new THREE.Vector3(pos.x + Math.sin(yaw) * 0.7, pos.y + 1.2, pos.z + Math.cos(yaw) * 0.7),
                    { color: spec.arcColor, count: step === 3 ? 10 : 5, speed: 3.5, size: 0.1 }
                );
            } else if (weaponId === "spear") {
                if (vfx.spawnThrust) vfx.spawnThrust(pos, yaw, step, spec.arcColor, spec.trailAccent);
                else vfx.spawnSlash(pos, yaw, step, spec.arcColor, spec.trailAccent, weaponId);
                pos.x += Math.sin(yaw) * (step === 3 ? 0.56 : 0.38);
                pos.z += Math.cos(yaw) * (step === 3 ? 0.56 : 0.38);
            } else {
                vfx.spawnSlash(pos, yaw, step, spec.arcColor, spec.trailAccent, weaponId);
                pos.x += Math.sin(yaw) * (step === 3 ? 0.52 : 0.30);
                pos.z += Math.cos(yaw) * (step === 3 ? 0.52 : 0.30);
            }
        }

        function triggerJump() {
            if ((!grounded && coyoteTimer <= 0) || rollTimer > 0) return;
            velY = CFG.PLAYER.JUMP_VEL;
            grounded = false;
            coyoteTimer = 0;
            jumpBufferTimer = 0;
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

            // 臀部輕微起伏＋落地膝蓋緩衝下沉
            if (bones.hips) {
                let targetY = restHipsY;
                if (strideState === "walk" || strideState === "sprint") targetY += Math.abs(s) * (strideState === "sprint" ? 0.075 : 0.042);
                else if (stateName === "idle") targetY += Math.sin(animTime * 0.9) * 0.015;
                if (landSquashTimer > 0) {
                    const lp = 1 - landSquashTimer / 0.18;
                    targetY -= Math.sin(lp * Math.PI) * 0.085;
                }
                bones.hips.position.y += (targetY - bones.hips.position.y) * a;
            }
            // 披風／圍巾動態飄擺（若有對應網格或骨骼）
            if (capeNodes.length > 0) {
                const capeLift = strideState === "sprint" ? 0.38 : strideState === "walk" ? 0.18 : (stateName === "jump" || stateName === "fall") ? 0.45 : 0.05;
                const capeWave = Math.sin(animTime * 1.4) * (strideState === "sprint" ? 0.12 : 0.045);
                for (let ci = 0; ci < capeNodes.length; ci++) {
                    const cn = capeNodes[ci];
                    if (cn.obj && cn.obj.rotation) {
                        cn.obj.rotation.x = cn.baseRotX + capeLift + capeWave;
                        cn.obj.rotation.z = cn.baseRotZ + Math.cos(animTime * 1.1) * 0.04;
                    }
                }
            }

            if (stateName === "attack1" || stateName === "attack2" || stateName === "attack3") {
                const dur = weaponId === "bow"
                    ? (stateName === "attack3" ? 0.38 : 0.28)
                    : weaponId === "spear"
                        ? (stateName === "attack3" ? 0.44 : 0.31)
                        : (stateName === "attack3" ? 0.46 : 0.32);
                const rawP = 1 - Math.max(0, attackTimer) / dur;
                // 三段式手感曲線：前搖蓄勢 (0..0.28) → 爆發揮斬 (0.28..0.60) → 收招定勢 (0.60..1.0)
                const p = rawP < 0.28
                    ? -(rawP / 0.28) * 0.18
                    : rawP < 0.60
                        ? -0.18 + ((rawP - 0.28) / 0.32) * 1.18
                        : 1.0 - ((rawP - 0.60) / 0.40) * 0.08;
                const swing = Math.sin(rawP * Math.PI);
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
                poseBone("upperarml", -0.58, 0, -0.35, a);
                poseBone("lowerarml", 0, 0, -0.52, a);
                // 持武器右手向外下方舒展，杜絕跳躍最高點劍身穿過頭部／金髮
                poseBone("upperarmr", 0.34, -0.32, -0.58, a);
                poseBone("lowerarmr", 0, 0, -0.10, a);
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
                // P2：強化主角奔跑雙臂前後擺動幅度
                poseBone("upperarml", -1.14, 0, -s * amp * 1.05, a);
                poseBone("lowerarml", 0, 0, -0.45 - Math.max(0, -s) * 0.28, a);
                poseBone("upperarmr", -1.14, 0, s * amp * 0.95, a);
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

            if (grounded) coyoteTimer = 0.10;
            else if (coyoteTimer > 0) coyoteTimer = Math.max(0, coyoteTimer - dt);
            if (inputState.jumpJustPressed) jumpBufferTimer = 0.12;
            else if (jumpBufferTimer > 0) jumpBufferTimer = Math.max(0, jumpBufferTimer - dt);
            if (inputState.rollJustPressed) rollBufferTimer = 0.14;
            else if (rollBufferTimer > 0) rollBufferTimer = Math.max(0, rollBufferTimer - dt);
            if (landSquashTimer > 0) landSquashTimer = Math.max(0, landSquashTimer - dt);

            if (inputState.attackJustPressed) triggerAttack();
            if (jumpBufferTimer > 0 && (grounded || coyoteTimer > 0) && rollTimer <= 0) triggerJump();
            // 容許攻擊後搖階段（命中已完成）即刻閃避取消（Roll Cancel），大幅提升操作靈敏度
            if (rollBufferTimer > 0 && rollTimer <= 0 && (attackTimer <= 0 || (attackHitDone && attackTimer < 0.12))) {
                rollBufferTimer = 0;
                triggerRoll(moveVec);
            }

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
                    if (!attackHitDone && attackTimer < (attackStep === 3 ? 0.32 : 0.22)) {
                        attackHitDone = true;
                        spawnActiveAttackVfx(attackStep);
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

                    const targetYaw = lockPosRef
                        ? Math.atan2(lockPosRef.x - pos.x, lockPosRef.z - pos.z)
                        : (shielding ? camYaw + Math.PI : Math.atan2(moveVec.x, moveVec.z));
                    let diff = targetYaw - yaw;
                    while (diff > Math.PI) diff -= Math.PI * 2;
                    while (diff < -Math.PI) diff += Math.PI * 2;
                    yaw += diff * Math.min(1, dt * (lockPosRef ? 16 : 13));

                    stateName = shielding ? "shield" : sprinting ? "sprint" : "walk";
                    if (grounded && sprinting) {
                        dustTimer += dt;
                        if (dustTimer > 0.12) {
                            dustTimer = 0;
                            vfx.spawnDust(pos, 2);
                        }
                    }
                } else if (lockPosRef) {
                    const targetYaw = Math.atan2(lockPosRef.x - pos.x, lockPosRef.z - pos.z);
                    let diff = targetYaw - yaw;
                    while (diff > Math.PI) diff -= Math.PI * 2;
                    while (diff < -Math.PI) diff += Math.PI * 2;
                    yaw += diff * Math.min(1, dt * 16);
                    if (shielding) stateName = "shield";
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

            // 平滑阻尼受擊擊退速度衰減（總距離維持 <= 0.65m 且不越出首領圈）
            if (Math.abs(knockVx) > 0.05 || Math.abs(knockVz) > 0.05) {
                pos.x += knockVx * dt;
                pos.z += knockVz * dt;
                const kDecay = Math.pow(0.0008, dt);
                knockVx *= kDecay;
                knockVz *= kDecay;
                if (knockWasNearBoss && knockBossPos) {
                    const bx = pos.x - knockBossPos.x;
                    const bz = pos.z - knockBossPos.z;
                    const bd = Math.hypot(bx, bz);
                    if (bd > 19.5) {
                        const k = 19.5 / bd;
                        pos.x = knockBossPos.x + bx * k;
                        pos.z = knockBossPos.z + bz * k;
                    }
                }
            } else {
                knockVx = 0; knockVz = 0;
            }

            world.resolveColliders(pos, CFG.PLAYER.RADIUS);

            const groundY = world.getWalkableHeight(pos.x, pos.z);
            velY -= CFG.PLAYER.GRAVITY * dt;
            pos.y += velY * dt;
            if (pos.y <= groundY) {
                if (!grounded && velY < -3.8) {
                    landSquashTimer = 0.18;
                    vfx.spawnDust(pos, 8);
                    if (onLandCallback) onLandCallback(Math.min(1.0, Math.abs(velY) / 14));
                }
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

            // 主角受擊暖白閃光（保留眼睛、臉部與金髮層次，唔洗成死白）
            if (heroMats.length > 0) {
                const flRatio = hurtFlash > 0 ? (hurtFlash / 0.22) : 0;
                for (let hi = 0; hi < heroMats.length; hi++) {
                    const hm = heroMats[hi];
                    if (!hm || !hm.mat || hm.isDetail) continue;
                    if (flRatio > 0.01) {
                        if (hm.mat.emissive) hm.mat.emissive.setHex(0xfff4dc);
                        if (hm.mat.emissiveIntensity !== undefined) hm.mat.emissiveIntensity = flRatio * 0.42;
                    } else {
                        if (hm.mat.emissive) hm.mat.emissive.setHex(hm.origEmissive);
                        if (hm.mat.emissiveIntensity !== undefined) hm.mat.emissiveIntensity = hm.origEmissiveInt;
                    }
                }
            }

            root.position.copy(pos);
            root.rotation.y = yaw;
            root.visible = true;
            if (footMarker && footMarker.position) {
                footMarker.position.set(pos.x, groundY + 0.04, pos.z);
                const airH = Math.max(0, pos.y - groundY);
                if (footMarker.scale && footMarker.scale.setScalar) footMarker.scale.setScalar(Math.max(0.58, 1 - airH * 0.14));
            }
            if (hitArcMesh && hitArcTimer > 0) {
                hitArcTimer = Math.max(0, hitArcTimer - dt);
                if (hitArcTimer <= 0) {
                    hitArcMesh.visible = false;
                    if (hitArcMesh.material) hitArcMesh.material.opacity = 0;
                } else if (hitArcMesh.material) {
                    hitArcMesh.material.opacity = (hitArcTimer / HIT_ARC_DURATION) * 0.92;
                }
            }
            updateProceduralPose(dt, stateName, moving);
            updateFairy(dt);
        }

        function setLockTarget(t) {
            lockPosRef = t || null;
        }

        function setGuideTarget(t) {
            guideTarget = (t && typeof t.x === "number" && typeof t.z === "number") ? t : null;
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

        function takeDamage(dmg, fromDir, opts) {
            const bypass = !!(opts && opts.ignoreIframes);
            if (!bypass && rollTimer > 0) {
                sp = Math.min(100, sp + 20);
                if (SFX.linkTime) SFX.linkTime();
                vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.1, pos.z), { color: 0xffe47a, count: 14, speed: 6 });
                vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.4, pos.z), "💨 完美閃避！SP+20", "crit");
                return "dodge";
            }
            if (!bypass && shielding && shieldParryTimer > 0) {
                triggerParrySuccess("⚡ 完美盾反！SP+25");
                return "parry";
            }
            if (!bypass && invulnTimer > 0) return "invuln";
            // P0-1：LV1 面對首領單擊傷害硬上限 15；隱藏首領等可指定 maxHpRatioCap 避免一招秒殺
            let finalDmg = Math.max(1, Math.round(Number(dmg) || 0));
            if (level <= 1 && opts && opts.isBoss) {
                finalDmg = Math.min(finalDmg, 15);
            }
            if (opts && opts.isBoss && opts.maxHpRatioCap) {
                finalDmg = Math.min(finalDmg, Math.max(15, Math.round(maxHp * opts.maxHpRatioCap)));
            }
            if (!bypass && shielding) {
                const baseBlock = DQ.ITEMS && DQ.ITEMS.getShieldBlockRate
                    ? DQ.ITEMS.getShieldBlockRate(shieldId, shieldLevels[shieldId] || 0)
                    : 0.8;
                const blockRate = Math.min(0.97, baseBlock + getStylePerks().blockBonus);
                const blocked = Math.max(1, Math.round(finalDmg * (1 - blockRate)));
                hp = Math.max(1, hp - blocked);
                invulnTimer = 0.60;
                SFX.shieldUp();
                vfx.addShake(0.14);
                vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.1, pos.z), { color: 0x38c8ff, count: 14, speed: 6.2 });
                vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.3, pos.z), `🛡️ 格擋 -${blocked}`, "info");
                return "block";
            }
            hp = Math.max(0, hp - finalDmg);
            invulnTimer = 0.95; // 階段二：0.8–1.0s 無敵幀＋貼合輪廓純白閃光
            hurtFlash = 0.22;
            SFX.hurt();
            vfx.addShake(0.22);
            vfx.spawnBurst(new THREE.Vector3(pos.x, pos.y + 1.0, pos.z), { color: 0xff4d6d, count: 12, speed: 5.5 });
            vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.2, pos.z), `-${finalDmg}`, "info");
            if (fromDir) {
                const l = Math.hypot(fromDir.x, fromDir.z) || 1;
                const nx = fromDir.x / l;
                const nz = fromDir.z / l;
                // 綁身受擊方向弧圈朝向攻擊者並於 0.85s 內自動淡出
                if (hitArcMesh) {
                    hitArcMesh.rotation.y = Math.atan2(-nx, -nz);
                    hitArcTimer = HIT_ARC_DURATION;
                    hitArcMesh.visible = true;
                    if (hitArcMesh.material) hitArcMesh.material.opacity = 0.92;
                }
                // 平滑速度阻尼擊退（總位移上限 <= 0.65m，絕不瞬移穿出戰鬥圈）
                knockWasNearBoss = !!(opts && opts.bossPos && Math.hypot(pos.x - opts.bossPos.x, pos.z - opts.bossPos.z) <= 20.0);
                knockBossPos = (opts && opts.bossPos) ? opts.bossPos : null;
                const knockDist = Math.min(0.65, Math.max(0.25, (opts && opts.knockMax) || 0.65));
                knockVx = nx * (knockDist * 7.2);
                knockVz = nz * (knockDist * 7.2);
            }
            if (hp <= 0) {
                const reviveInfo = {
                    zoneId: world.getCurrentZone ? world.getCurrentZone() : "zone1",
                    causeName: (opts && opts.sourceName) || "魔物襲擊",
                    causeKind: (opts && opts.sourceKind) || "normal",
                    lastDmg: finalDmg,
                    level,
                    potionsLeft: potions
                };
                if (SFX.wrong) SFX.wrong();
                hp = maxHp;
                sp = 100;
                invulnTimer = 3.0;
                knockVx = 0;
                knockVz = 0;
                velY = 0;
                rollTimer = 0;
                attackTimer = 0;
                hurtFlash = 0;
                const zId = reviveInfo.zoneId;
                const zCfg = DQ.ZONES && DQ.ZONES[zId];
                const rx = (zCfg && zCfg.spawn) ? zCfg.spawn.x : -1.5;
                const rz = (zCfg && zCfg.spawn) ? zCfg.spawn.z : 9.5;
                pos.set(rx, world.getWalkableHeight(rx, rz), rz);
                if (zCfg && zCfg.spawn && zCfg.spawn.yaw !== undefined) yaw = zCfg.spawn.yaw;
                root.position.copy(pos);
                root.rotation.y = yaw;
                root.visible = true;
                if (footMarker && footMarker.position) {
                    footMarker.position.set(pos.x, pos.y + 0.04, pos.z);
                }
                vfx.spawnFloatText(new THREE.Vector3(pos.x, pos.y + 2.5, pos.z), "🔥 於營火安全復活！", "crit");
                if (onReviveCb) onReviveCb(reviveInfo);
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
                if (SFX.levelUp) SFX.levelUp(); else SFX.chime();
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
            setLandCallback,
            setLockTarget,
            setGuideTarget,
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
            grantInvuln: (sec) => { invulnTimer = Math.max(invulnTimer, Math.max(0.2, Number(sec) || 0.65)); },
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
