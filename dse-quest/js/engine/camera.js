(function () {
    "use strict";
    const DQ = window.DSEQuest;

    function createCameraController(camera, world, vfx) {
        let yaw = 0;           // 0 = 位於角色南方(+Z)望向北方(-Z)神廟光柱！
        let pitch = 0.28;
        let distance = DQ.CONFIG.IS_MOBILE ? 9.8 : 8.4;
        let manualGrace = 0;
        const target = new THREE.Vector3(0, 2.2, 10.5);
        const desired = new THREE.Vector3();

        function rotate(dx, dy) {
            yaw -= dx;
            pitch = Math.max(-0.08, Math.min(0.95, pitch + dy));
            manualGrace = 2.2;
        }

        function zoom(delta) {
            distance = Math.max(5.0, Math.min(14.5, distance + delta));
        }

        function update(dt, playerPos, playerYaw, isMoving, keyTurn, lockTarget) {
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
                yaw += diff * Math.min(1, dt * 4.2);
            } else if (manualGrace > 0) {
                manualGrace -= dt;
            } else if (isMoving) {
                // 沒手動拖曳時非常溫和地跟回主角身後
                const desiredYaw = playerYaw + Math.PI;
                let diff = desiredYaw - yaw;
                while (diff > Math.PI) diff -= Math.PI * 2;
                while (diff < -Math.PI) diff += Math.PI * 2;
                yaw += diff * Math.min(1, dt * 0.55);
            }

            const portraitPull = camera.aspect < 1 ? 2.2 : 0;
            const effDist = distance + portraitPull;

            const lookX = playerPos.x;
            const lookY = playerPos.y + 1.85;
            const lookZ = playerPos.z;
            target.x += (lookX - target.x) * Math.min(1, dt * 10);
            target.y += (lookY - target.y) * Math.min(1, dt * 9);
            target.z += (lookZ - target.z) * Math.min(1, dt * 10);

            const horiz = Math.cos(pitch) * effDist;
            desired.set(
                target.x + Math.sin(yaw) * horiz,
                target.y + Math.sin(pitch) * effDist + 0.5,
                target.z + Math.cos(yaw) * horiz
            );

            // 防止鏡頭穿地
            const minH = world.getTerrainHeight(desired.x, desired.z) + 0.9;
            if (desired.y < minH) desired.y = minH;

            const shake = vfx.getShake();
            camera.position.lerp(desired, Math.min(1, dt * 14));
            camera.position.x += shake.x;
            camera.position.y += shake.y;
            camera.lookAt(target.x + shake.x * 0.4, target.y + shake.y * 0.4, target.z);
        }

        function snapBehind(playerYaw, playerPos) {
            yaw = playerYaw + Math.PI;
            manualGrace = 0;
            if (playerPos) {
                target.set(playerPos.x, playerPos.y + 1.85, playerPos.z);
                const portraitPull = camera.aspect < 1 ? 2.2 : 0;
                const effDist = distance + portraitPull;
                const horiz = Math.cos(pitch) * effDist;
                desired.set(
                    target.x + Math.sin(yaw) * horiz,
                    target.y + Math.sin(pitch) * effDist + 0.5,
                    target.z + Math.cos(yaw) * horiz
                );
                const minH = world.getTerrainHeight(desired.x, desired.z) + 0.9;
                if (desired.y < minH) desired.y = minH;
                camera.position.copy(desired);
                camera.lookAt(target.x, target.y, target.z);
            }
        }

        return {
            rotate,
            zoom,
            update,
            snapBehind,
            getYaw: () => yaw
        };
    }

    DQ.createCameraController = createCameraController;
})();
