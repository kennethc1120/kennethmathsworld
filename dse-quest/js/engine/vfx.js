(function () {
    "use strict";
    const DQ = window.DSEQuest;

    function createVFX(scene, camera) {
        const particles = [];
        const slashes = [];
        const floatLayer = document.getElementById("floating-layer");
        const boxGeo = new THREE.BoxGeometry(1, 1, 1);
        const projVec = new THREE.Vector3();

        let hitStopTimer = 0;
        let shakeStrength = 0;
        let shakeX = 0;
        let shakeY = 0;
        let shakeEnabled = true;
        try { shakeEnabled = localStorage.getItem("dse_quest_shake") !== "0"; } catch (_) {}
        const waves = [];

        function spawnBurst(pos, opts) {
            const o = opts || {};
            const count = o.count || 10;
            const color = o.color !== undefined ? o.color : 0xffe074;
            const speed = o.speed || 5.2;
            const size = o.size || 0.14;
            const life = o.life || 0.45;
            const grav = o.gravity !== undefined ? o.gravity : 12;

            for (let i = 0; i < count; i++) {
                const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1 });
                const mesh = new THREE.Mesh(boxGeo, mat);
                mesh.scale.setScalar(size * (0.7 + Math.random() * 0.6));
                mesh.position.copy(pos);
                const ang = Math.random() * Math.PI * 2;
                const up = 0.25 + Math.random() * 0.95;
                const spd = speed * (0.45 + Math.random() * 0.75);
                scene.add(mesh);
                particles.push({
                    mesh,
                    mat,
                    vx: Math.cos(ang) * spd,
                    vy: up * spd,
                    vz: Math.sin(ang) * spd,
                    grav,
                    life,
                    age: 0,
                    spin: (Math.random() - 0.5) * 10
                });
            }
        }

        function spawnDust(pos, count) {
            spawnBurst(pos, {
                count: count || 4,
                color: 0xe6dec2,
                speed: 2.2,
                size: 0.18,
                life: 0.36,
                gravity: -1.4
            });
        }

        function spawnEmber(pos) {
            spawnBurst(pos, {
                count: 1,
                color: Math.random() > 0.4 ? 0xff9b38 : 0xffe67a,
                speed: 1.4,
                size: 0.1,
                life: 0.85,
                gravity: -2.8
            });
        }

        function spawnSlash(origin, yaw, step, color) {
            const isSpin = step === 3;
            const arc = isSpin ? Math.PI * 1.92 : Math.PI * 0.95;
            const outerR = isSpin ? 3.2 : 2.75;
            const innerR = isSpin ? 1.5 : 1.35;
            const geo = new THREE.RingGeometry(innerR, outerR, isSpin ? 30 : 18, 1, -arc / 2, arc);
            const mat = new THREE.MeshBasicMaterial({
                color: color || (isSpin ? 0x38e8ff : 0xffe885),
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.9,
                depthWrite: false,
                blending: THREE.AdditiveBlending
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(origin.x, origin.y + 1.15, origin.z);
            mesh.rotation.order = "YXZ";
            mesh.rotation.y = yaw + Math.PI / 2;
            mesh.rotation.x = Math.PI / 2;
            if (step === 1) mesh.rotation.z = -0.35;
            if (step === 2) mesh.rotation.z = 0.38;
            if (isSpin) mesh.rotation.z = 0.08;
            scene.add(mesh);
            slashes.push({
                mesh,
                mat,
                geo,
                age: 0,
                life: isSpin ? 0.34 : 0.21,
                spinRate: step === 2 ? -10 : isSpin ? 14 : 9
            });
        }

        function spawnThrust(origin, yaw, step, color) {
            const len = step === 3 ? 4.4 : 3.6;
            const geo = new THREE.ConeGeometry(step === 3 ? 0.34 : 0.22, len, 8);
            const mat = new THREE.MeshBasicMaterial({
                color: color || 0x62f2ff,
                transparent: true,
                opacity: 0.88,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                fog: false
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(origin.x + Math.sin(yaw) * 2.1, origin.y + 1.1, origin.z + Math.cos(yaw) * 2.1);
            mesh.rotation.order = "YXZ";
            mesh.rotation.y = yaw;
            mesh.rotation.x = Math.PI / 2;
            scene.add(mesh);
            slashes.push({
                mesh,
                mat,
                geo,
                age: 0,
                life: step === 3 ? 0.25 : 0.20,
                spinRate: 0
            });
        }

        function spawnFloatText(worldPos, text, kind) {
            if (!floatLayer) return;
            projVec.copy(worldPos);
            projVec.project(camera);
            if (projVec.z > 1) return;
            const x = (projVec.x * 0.5 + 0.5) * window.innerWidth;
            const y = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
            const el = document.createElement("div");
            el.className = "float-pop" + (kind ? " " + kind : "");
            el.textContent = text;
            el.style.left = x + "px";
            el.style.top = y + "px";
            floatLayer.appendChild(el);
            setTimeout(() => {
                if (el.parentNode) el.parentNode.removeChild(el);
            }, 950);
        }

        function spawnShockwave(pos, opts) {
            const o = opts || {};
            const color = o.color !== undefined ? o.color : 0x38e8ff;
            const maxR = o.maxR || 4.8;
            const life = o.life || 0.42;
            const geo = new THREE.RingGeometry(0.65, 1.0, 28);
            if (geo.rotateX) geo.rotateX(-Math.PI / 2);
            const mat = new THREE.MeshBasicMaterial({
                color,
                transparent: true,
                opacity: 0.9,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(pos.x, pos.y + 0.35, pos.z);
            scene.add(mesh);
            waves.push({ mesh, geo, mat, age: 0, life, maxR });
        }

        function spawnMathBurst(worldPos, count) {
            if (!floatLayer || typeof document.createElement !== "function") return;
            projVec.copy(worldPos);
            projVec.project(camera);
            if (projVec.z > 1) return;
            const cx = (projVec.x * 0.5 + 0.5) * (window.innerWidth || 1280);
            const cy = (-projVec.y * 0.5 + 0.5) * (window.innerHeight || 720);
            const syms = ["π", "∑", "√", "∞", "Δ", "θ"];
            const n = count || 6;
            for (let i = 0; i < n; i++) {
                const el = document.createElement("div");
                el.className = "float-pop crit";
                el.textContent = syms[i % syms.length];
                const ang = (i / n) * Math.PI * 2;
                const r = 24 + Math.random() * 28;
                el.style.left = (cx + Math.cos(ang) * r) + "px";
                el.style.top = (cy + Math.sin(ang) * r) + "px";
                floatLayer.appendChild(el);
                setTimeout(() => {
                    if (el.parentNode) el.parentNode.removeChild(el);
                }, 760);
            }
        }

        function triggerHitStop(duration, shake) {
            hitStopTimer = Math.max(hitStopTimer, duration || 0.045);
            if (shakeEnabled) shakeStrength = Math.max(shakeStrength, shake || 0.18);
        }

        function addShake(amount) {
            if (shakeEnabled) shakeStrength = Math.max(shakeStrength, amount || 0.12);
        }

        function setShakeEnabled(on) {
            shakeEnabled = !!on;
            if (!shakeEnabled) { shakeStrength = 0; shakeX = 0; shakeY = 0; }
            try { localStorage.setItem("dse_quest_shake", shakeEnabled ? "1" : "0"); } catch (_) {}
            return shakeEnabled;
        }

        function update(rawDt) {
            if (hitStopTimer > 0) {
                hitStopTimer = Math.max(0, hitStopTimer - rawDt);
            }

            if (shakeStrength > 0.004) {
                shakeX = (Math.random() - 0.5) * 2 * shakeStrength;
                shakeY = (Math.random() - 0.5) * 2 * shakeStrength;
                shakeStrength *= Math.pow(0.015, rawDt);
            } else {
                shakeStrength = 0;
                shakeX = 0;
                shakeY = 0;
            }

            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.age += rawDt;
                if (p.age >= p.life) {
                    scene.remove(p.mesh);
                    p.mat.dispose();
                    particles.splice(i, 1);
                    continue;
                }
                p.vy -= p.grav * rawDt;
                p.mesh.position.x += p.vx * rawDt;
                p.mesh.position.y += p.vy * rawDt;
                p.mesh.position.z += p.vz * rawDt;
                p.mesh.rotation.x += p.spin * rawDt;
                p.mesh.rotation.y += p.spin * 0.7 * rawDt;
                const t = 1 - p.age / p.life;
                p.mat.opacity = t;
                p.mesh.scale.multiplyScalar(0.985);
            }

            for (let i = slashes.length - 1; i >= 0; i--) {
                const s = slashes[i];
                s.age += rawDt;
                if (s.age >= s.life) {
                    scene.remove(s.mesh);
                    s.geo.dispose();
                    s.mat.dispose();
                    slashes.splice(i, 1);
                    continue;
                }
                const ratio = s.age / s.life;
                s.mesh.rotation.y += s.spinRate * rawDt;
                s.mesh.scale.setScalar(0.92 + ratio * 0.25);
                s.mat.opacity = (1 - ratio) * 0.9;
            }

            for (let i = waves.length - 1; i >= 0; i--) {
                const w = waves[i];
                w.age += rawDt;
                if (w.age >= w.life) {
                    scene.remove(w.mesh);
                    w.geo.dispose();
                    w.mat.dispose();
                    waves.splice(i, 1);
                    continue;
                }
                const ratio = w.age / w.life;
                w.mesh.scale.setScalar(0.5 + ratio * w.maxR);
                w.mat.opacity = (1 - ratio) * 0.9;
            }
        }

        return {
            camera,
            spawnBurst,
            spawnDust,
            spawnEmber,
            spawnSlash,
            spawnThrust,
            spawnShockwave,
            spawnMathBurst,
            spawnFloatText,
            triggerHitStop,
            addShake,
            setShakeEnabled,
            isShakeEnabled: () => shakeEnabled,
            update,
            getTimeScale: () => (hitStopTimer > 0 ? 0.14 : 1.0),
            getShake: () => ({ x: shakeX, y: shakeY })
        };
    }

    DQ.createVFX = createVFX;
})();
