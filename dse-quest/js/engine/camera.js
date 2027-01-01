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
        const fadedMeshes = new Map(); // mesh -> { orig, fade, opacity, depthWrite, target }
        const fadeActiveSet = new Set();
        const hiddenRoots = new Set();
        const rootFadeCache = new WeakMap();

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
            fadedMeshes.forEach((st, obj) => {
                if (obj) obj.material = st.orig;
            });
            fadedMeshes.clear();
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
            const portraitPull = isPortrait ? 5.0 : 0;
            const combatExtraPull = (combatState && combatState.inCombat && isPortrait) ? 2.0 : 0;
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
            const lookY = playerPos.y + (isPortrait ? 2.65 : 1.85) + landingDip;
            const lookZ = playerPos.z;
            const dampFollow = 1 - Math.exp(-10.5 * dt);
            const dampFollowY = 1 - Math.exp(-8.5 * dt);
            target.x += (lookX - target.x) * dampFollow;
            target.y += (lookY - target.y) * dampFollowY;
            target.z += (lookZ - target.z) * dampFollow;

            const effPitch = Math.max(0.05, pitch - (isPortrait ? 0.08 : 0));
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

            // 嚴格遮擋白名單：只淡化建築／石柱／燈柱／樹／寶箱／攤檔（NPC 及怪物永遠保持 100% 不透明）
            // iOS 優化：快取每個遮擋群組的 mesh 清單與透明材質複本，行路淡出入只切換材質參照，絕不每幀 traverse / clone / needsUpdate 重編 shader！
            hiddenRoots.forEach((root) => { if (root) root.visible = true; });
            hiddenRoots.clear();
            fadeActiveSet.clear();
            const isExcluded = (node) => !node || (node.userData && (node.userData._dqIsNpc || node.userData._dqIsEnemy || node.userData._dqNoOccFade));
            const getFadeEntry = (obj) => {
                let entry = obj.userData && obj.userData._dqOccEntry;
                if (entry) return entry;
                const orig = obj.material;
                if (!orig) return null;
                const cloneTransparent = (m) => {
                    if (!m || !m.clone) return m;
                    const fm = m.clone();
                    fm.transparent = true;
                    fm.depthWrite = false;
                    return fm;
                };
                const fade = Array.isArray(orig) ? orig.map(cloneTransparent) : cloneTransparent(orig);
                const fadeList = Array.isArray(fade) ? fade.filter(Boolean) : (fade ? [fade] : []);
                entry = { orig, fade, fadeList, origOpacities: fadeList.map((m) => (m.opacity !== undefined ? m.opacity : 1)), curOpacity: 1, target: 1 };
                obj.userData = obj.userData || {};
                obj.userData._dqOccEntry = entry;
                return entry;
            };
            const getRootMeshes = (root) => {
                let list = rootFadeCache.get(root);
                if (list) return list;
                list = [];
                root.traverse((obj) => {
                    if (!obj.isMesh || !obj.material || isExcluded(obj)) return;
                    list.push(obj);
                });
                rootFadeCache.set(root, list);
                return list;
            };
            const fadeRoot = (root, opacityVal) => {
                if (isExcluded(root)) return;
                const meshes = getRootMeshes(root);
                for (let mi = 0; mi < meshes.length; mi++) {
                    const obj = meshes[mi];
                    const entry = getFadeEntry(obj);
                    if (!entry) continue;
                    if (!fadedMeshes.has(obj)) {
                        entry.curOpacity = 1;
                        entry.target = opacityVal;
                        obj.material = entry.fade;
                        fadedMeshes.set(obj, entry);
                    } else {
                        entry.target = Math.min(entry.target, opacityVal);
                    }
                    fadeActiveSet.add(obj);
                }
            };
            if (world && world.setCameraOcclusion) world.setCameraOcclusion(camera.position, target, true);
            const occs = world.getOccluders ? world.getOccluders() : [];
            const camFx = target.x - camera.position.x;
            const camFz = target.z - camera.position.z;
            const camFLen = Math.hypot(camFx, camFz) || 1;
            const camNx = camFx / camFLen, camNz = camFz / camFLen;
            for (let i = 0; i < occs.length; i++) {
                const oc = occs[i];
                if (!oc || !oc.root || isExcluded(oc.root)) continue;
                const occR = oc.r || 1;
                const dxCam = oc.x - camera.position.x;
                const dzCam = oc.z - camera.position.z;
                const dCam = Math.hypot(dxCam, dzCam);
                const forwardDot = (dxCam * camNx + dzCam * camNz) / Math.max(0.001, dCam);
                const hitT = segmentHitT(target.x, target.z, camera.position.x, camera.position.z, oc.x, oc.z, occR + 0.95, 0.0);
                // 若遮擋物太貼近鏡頭（會切穿天空或操作區），整組平滑淡出而唔保留硬邊垂直切片
                const nearLens = dCam < occR + 4.4 && forwardDot > 0.18 && dCam < camFLen + 1.5;
                if (dCam < Math.min(occR + 0.65, 2.0) && forwardDot > 0.1) {
                    hideRoot(oc.root);
                } else if (hitT !== null || nearLens) {
                    const proxOpacity = Math.max(0.10, Math.min(0.24, (dCam / Math.max(2.5, occR + 4.4)) * 0.24));
                    fadeRoot(oc.root, proxOpacity);
                }
            }
            // 平滑漸變透明度：只更新 opacity uniform，零 shader 重編譯！恢復至接近 1.0 時切回原始材質
            const fadeLerp = 1 - Math.exp(-10 * dt);
            fadedMeshes.forEach((entry, obj) => {
                if (!obj) { fadedMeshes.delete(obj); return; }
                const isActive = fadeActiveSet.has(obj);
                const goal = isActive ? entry.target : 1.0;
                entry.curOpacity += (goal - entry.curOpacity) * fadeLerp;
                const fl = entry.fadeList;
                for (let k = 0; k < fl.length; k++) {
                    const fm = fl[k];
                    const baseOp = entry.origOpacities[k];
                    fm.opacity = baseOp * entry.curOpacity;
                }
                if (isActive) {
                    entry.target = 1.0;
                } else if (entry.curOpacity >= 0.96) {
                    obj.material = entry.orig;
                    fadedMeshes.delete(obj);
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
