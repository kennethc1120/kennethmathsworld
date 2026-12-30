(function () {
    "use strict";
    const DQ = window.DSEQuest;

    function segmentHitT(ax, az, bx, bz, cx, cz, r, minT) {
        const dx = bx - ax, dz = bz - az;
        const lenSq = dx * dx + dz * dz;
        if (lenSq < 0.0001) return null;
        const lo = minT !== undefined ? minT : 0.05;
        const t = Math.max(lo, Math.min(0.98, ((cx - ax) * dx + (cz - az) * dz) / lenSq));
        const px = ax + dx * t, pz = az + dz * t;
        const dSq = (px - cx) * (px - cx) + (pz - cz) * (pz - cz);
        return dSq < r * r ? t : null;
    }

    function createCameraController(camera, world, vfx) {
        let yaw = 0;           // 0 = 位於角色南方(+Z)望向北方(-Z)神廟光柱！
        let pitch = 0.28;
        let distance = DQ.CONFIG.IS_MOBILE ? 9.8 : 8.4;
        let combatZoomOffset = 0;
        let manualGrace = 0;
        const target = new THREE.Vector3(0, 2.2, 10.5);
        const desired = new THREE.Vector3();
        let landingDip = 0;
        let landingDipVel = 0;
        const fadedMats = new Map();
        const fadeActiveSet = new Set();
        const hiddenRoots = new Set();

        function triggerLandingDip(strength) {
            const s = Math.max(0.2, Math.min(1.0, Number(strength) || 0.6));
            landingDip = Math.min(landingDip, -0.22 * s);
            landingDipVel = -0.6 * s;
        }

        function restoreFaded() {
            if (world && world.setCameraOcclusion) world.setCameraOcclusion(camera.position, target, false);
            hiddenRoots.forEach((root) => {
                if (root) root.visible = true;
            });
            hiddenRoots.clear();
            fadeActiveSet.clear();
            fadedMats.forEach((orig, mat) => {
                if (mat) {
                    mat.opacity = orig.opacity;
                    mat.transparent = orig.transparent;
                    mat.depthWrite = orig.depthWrite;
                    mat.needsUpdate = true;
                }
            });
            fadedMats.clear();
        }

        function hideRoot(root) {
            if (!root || root.visible === false) return;
            root.visible = false;
            hiddenRoots.add(root);
        }

        function syncCameraMatrices() {
            if (typeof camera.updateMatrixWorld === "function") camera.updateMatrixWorld(true);
            if (camera.matrixWorldInverse && camera.matrixWorld && typeof camera.matrixWorldInverse.copy === "function" && typeof camera.matrixWorldInverse.invert === "function") {
                camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
            }
        }

        function rotate(dx, dy) {
            yaw -= dx;
            pitch = Math.max(-0.08, Math.min(0.95, pitch + dy));
            manualGrace = 2.2;
        }

        function zoom(delta) {
            distance = Math.max(5.0, Math.min(14.5, distance + delta));
        }

        function update(dt, playerPos, playerYaw, isMoving, keyTurn, lockTarget, dynamicOccluders, combatState) {
            if (keyTurn) {
                yaw += keyTurn * dt * 2.1;
                manualGrace = 1.6;
            }
            if (lockTarget) {
                // Z-Targeting：溫和面向鎖定目標後方構圖
                const toTargetYaw = Math.atan2(playerPos.x - lockTarget.x, playerPos.z - lockTarget.z);
                let diff = toTargetYaw - yaw;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                yaw += diff * (1 - Math.exp(-4.4 * dt));
            } else if (manualGrace > 0) {
                manualGrace -= dt;
            } else if (isMoving) {
                // 沒手動拖曳時非常溫和地跟回主角身後
                const desiredYaw = playerYaw + Math.PI;
                let diff = desiredYaw - yaw;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                yaw += diff * (1 - Math.exp(-0.55 * dt));
            }

            // 戰鬥與首領戰自動柔和拉遠鏡頭，睇清戰場（Boss +2.8m，戰鬥 +1.5m）
            const targetZoom = (combatState && combatState.bossActive) ? 2.8 : (combatState && combatState.inCombat) ? 1.5 : 0;
            combatZoomOffset += (targetZoom - combatZoomOffset) * (1 - Math.exp(-3.0 * dt));

            const isPortrait = camera.aspect < 1;
            const portraitPull = isPortrait ? 4.6 : 0;
            const combatExtraPull = (combatState && combatState.inCombat && isPortrait) ? 1.8 : 0;
            let effDist = distance + portraitPull + combatZoomOffset + combatExtraPull;

            // 落地鏡頭輕微彈性下沉回饋
            if (landingDip !== 0 || landingDipVel !== 0) {
                landingDipVel += (-landingDip * 85 - landingDipVel * 14) * dt;
                landingDip += landingDipVel * dt;
                if (Math.abs(landingDip) < 0.004 && Math.abs(landingDipVel) < 0.02) {
                    landingDip = 0;
                    landingDipVel = 0;
                }
            }
            const lookX = playerPos.x;
            const lookY = playerPos.y + (isPortrait ? 2.35 : 1.85) + landingDip;
            const lookZ = playerPos.z;
            const dampFollow = 1 - Math.exp(-10.5 * dt);
            const dampFollowY = 1 - Math.exp(-8.5 * dt);
            target.x += (lookX - target.x) * dampFollow;
            target.y += (lookY - target.y) * dampFollowY;
            target.z += (lookZ - target.z) * dampFollow;

            const effPitch = Math.max(0.06, pitch - (isPortrait ? 0.06 : 0));
            const cosP = Math.cos(effPitch);
            const rawX = target.x + Math.sin(yaw) * cosP * effDist;
            const rawZ = target.z + Math.cos(yaw) * cosP * effDist;

            // 鏡頭防穿石柱／牆避障：射線偵測大型障礙物並自動拉近鏡頭
            const cols = world.colliders || [];
            let minHitT = 1.0;
            for (let i = 0; i < cols.length; i++) {
                const c = cols[i];
                if (!c || c.r < 0.85) continue;
                const ht = segmentHitT(target.x, target.z, rawX, rawZ, c.x, c.z, c.r + 0.35);
                if (ht !== null && ht < minHitT) minHitT = ht;
            }
            if (minHitT < 1.0) {
                effDist = Math.max(3.2, effDist * Math.max(0.45, minHitT - 0.08));
            }

            const horiz = cosP * effDist;
            desired.set(
                target.x + Math.sin(yaw) * horiz,
                target.y + Math.sin(effPitch) * effDist + 0.45,
                target.z + Math.cos(yaw) * horiz
            );

            // 防止鏡頭穿地
            const minH = world.getTerrainHeight(desired.x, desired.z) + 0.9;
            if (desired.y < minH) desired.y = minH;

            const shake = vfx.getShake();
            const sx = Math.max(-0.32, Math.min(0.32, shake.x || 0));
            const sy = Math.max(-0.24, Math.min(0.24, shake.y || 0));
            camera.position.lerp(desired, 1 - Math.exp(-13.5 * dt));
            camera.position.x += sx;
            camera.position.y += sy;
            camera.lookAt(target.x + sx * 0.35, target.y + sy * 0.35, target.z);
            syncCameraMatrices();

            // 嚴格遮擋白名單：只淡化建築／石柱／燈柱／樹（NPC 及怪物永遠保持 100% 不透明）
            hiddenRoots.forEach((root) => { if (root) root.visible = true; });
            hiddenRoots.clear();
            fadeActiveSet.clear();
            const _occPos = new THREE.Vector3();
            const markFadeMat = (m, targetOpacity) => {
                if (!m) return;
                if (!fadedMats.has(m)) {
                    fadedMats.set(m, {
                        opacity: m.opacity !== undefined ? m.opacity : 1,
                        transparent: !!m.transparent,
                        depthWrite: m.depthWrite !== undefined ? m.depthWrite : true,
                        target: targetOpacity
                    });
                    m.transparent = true;
                    // 保留 depthWrite = true 避免多部件建築／石柱出現灰色破圖直條
                    m.depthWrite = true;
                    m.needsUpdate = true;
                } else {
                    const st = fadedMats.get(m);
                    st.target = Math.min(st.target, targetOpacity);
                }
                fadeActiveSet.add(m);
            };
            const fadeMeshLocal = (obj, opacityVal) => {
                if (!obj || !obj.isMesh || !obj.material) return;
                if (!obj.userData._dqOccCloned) {
                    obj.material = Array.isArray(obj.material) ? obj.material.map((mm) => (mm ? mm.clone() : mm)) : obj.material.clone();
                    obj.userData._dqOccCloned = true;
                }
                const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
                mats.forEach((m) => markFadeMat(m, opacityVal));
            };
            const isExcluded = (node) => !node || (node.userData && (node.userData._dqIsNpc || node.userData._dqIsEnemy || node.userData._dqNoOccFade));
            const fadeRoot = (root, opacityVal, localOnly) => {
                if (isExcluded(root)) return;
                root.traverse((obj) => {
                    if (!obj.isMesh || !obj.material || isExcluded(obj)) return;
                    if (localOnly) {
                        let sphereR = 1.8;
                        let testOk = false;
                        if (obj.geometry && typeof obj.geometry.computeBoundingSphere === "function") {
                            if (!obj.geometry.boundingSphere) obj.geometry.computeBoundingSphere();
                            if (obj.geometry.boundingSphere && obj.matrixWorld) {
                                _occPos.copy(obj.geometry.boundingSphere.center).applyMatrix4(obj.matrixWorld);
                                const sc = obj.scale ? Math.max(Math.abs(obj.scale.x || 1), Math.abs(obj.scale.z || 1)) : 1;
                                sphereR = Math.max(2.2, (obj.geometry.boundingSphere.radius || 1.8) * sc * 0.85);
                                testOk = true;
                            }
                        }
                        if (!testOk && typeof obj.getWorldPosition === "function") {
                            obj.getWorldPosition(_occPos);
                            testOk = true;
                        }
                        if (testOk && segmentHitT(target.x, target.z, camera.position.x, camera.position.z, _occPos.x, _occPos.z, sphereR) === null) return;
                    }
                    fadeMeshLocal(obj, opacityVal);
                });
            };
            if (world && world.setCameraOcclusion) world.setCameraOcclusion(camera.position, target, true);
            const occs = world.getOccluders ? world.getOccluders() : [];
            for (let i = 0; i < occs.length; i++) {
                const oc = occs[i];
                if (!oc || !oc.root || isExcluded(oc.root)) continue;
                const occR = oc.r || 1;
                const dCam = Math.hypot(oc.x - camera.position.x, oc.z - camera.position.z);
                const hitT = segmentHitT(target.x, target.z, camera.position.x, camera.position.z, oc.x, oc.z, occR + 0.85, 0.0);
                if (dCam < Math.min(occR + 0.8, 2.2)) {
                    hideRoot(oc.root);
                } else if (hitT !== null) {
                    if (dCam < occR + 3.0) {
                        fadeRoot(oc.root, 0.34, false);
                    } else if (occR >= 2.2) {
                        fadeRoot(oc.root, 0.40, true);
                    } else {
                        fadeRoot(oc.root, 0.36, false);
                    }
                }
            }
            // 平滑漸變不透明度（避免每幀跳變閃爍與破圖直條）
            const fadeLerp = 1 - Math.exp(-12 * dt);
            fadedMats.forEach((orig, mat) => {
                if (!mat) { fadedMats.delete(mat); return; }
                const goal = fadeActiveSet.has(mat) ? orig.target : orig.opacity;
                mat.opacity += (goal - mat.opacity) * fadeLerp;
                if (fadeActiveSet.has(mat)) {
                    orig.target = orig.opacity;
                } else if (Math.abs(mat.opacity - orig.opacity) < 0.02) {
                    mat.opacity = orig.opacity;
                    mat.transparent = orig.transparent;
                    mat.depthWrite = orig.depthWrite;
                    mat.needsUpdate = true;
                    fadedMats.delete(mat);
                }
            });
        }

        function snapBehind(playerYaw, playerPos) {
            yaw = playerYaw + Math.PI;
            manualGrace = 0;
            if (playerPos) {
                target.set(playerPos.x, playerPos.y + 1.85, playerPos.z);
                const portraitPull = camera.aspect < 1 ? 3.8 : 0;
                const effDist = distance + portraitPull;
                const horiz = Math.cos(pitch) * effDist;
                desired.set(
                    target.x + Math.sin(yaw) * horiz,
                    target.y + Math.sin(pitch) * effDist + 0.5,
                    target.z + Math.cos(yaw) * horiz
                );
                const minH = world.getTerrainHeight(desired.x, desired.z) + 1.1;
                if (desired.y < minH) desired.y = minH;
                camera.position.copy(desired);
                camera.lookAt(target.x, target.y, target.z);
                syncCameraMatrices();
            }
        }

        function focusStylePreview(dt, playerPos, playerYaw) {
            restoreFaded();
            if (!playerPos) return;
            const isWide = (camera.aspect || 1.6) >= 1;
            const frontYaw = playerYaw + 0.32;
            const dist = isWide ? 4.3 : 4.5;
            const lookShiftRight = isWide ? 1.48 : 0;
            // 在主角前方右前側取景，寬螢幕向右偏移焦點令角色企正左側無遮擋空位；直度手機向上抬高角色避開底部抽屜
            const rightX = Math.cos(frontYaw);
            const rightZ = -Math.sin(frontYaw);
            const lookX = playerPos.x + rightX * lookShiftRight;
            const lookY = playerPos.y + (isWide ? 1.18 : 0.62);
            const lookZ = playerPos.z + rightZ * lookShiftRight;
            const camX = lookX + Math.sin(frontYaw) * dist;
            const camY = playerPos.y + 1.65;
            const camZ = lookZ + Math.cos(frontYaw) * dist;
            const a = Math.min(1, Math.max(0.08, (dt || 0.016) * 8));
            desired.set(camX, camY, camZ);
            camera.position.lerp(desired, a);
            target.x += (lookX - target.x) * a;
            target.y += (lookY - target.y) * a;
            target.z += (lookZ - target.z) * a;
            camera.lookAt(target.x, target.y, target.z);
            syncCameraMatrices();
        }

        return {
            rotate,
            zoom,
            update,
            snapBehind,
            focusStylePreview,
            triggerLandingDip,
            getYaw: () => yaw
        };
    }

    DQ.createCameraController = createCameraController;
})();
