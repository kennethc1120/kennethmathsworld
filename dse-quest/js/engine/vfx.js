(function () {
    "use strict";
    const DQ = window.DSEQuest;

    function createVFX(scene, camera) {
        const particles = [];
        const slashes = [];
        const floatLayer = document.getElementById("floating-layer");
        const boxGeo = new THREE.BoxGeometry(1, 1, 1);
        const shardGeo = new THREE.OctahedronGeometry(0.18, 0);
        const projVec = new THREE.Vector3();

        let hitStopTimer = 0;
        let shakeStrength = 0;
        let shakeX = 0;
        let shakeY = 0;
        let particleScale = 1.0;
        let shakeEnabled = true;
        try { shakeEnabled = localStorage.getItem("dse_quest_shake") !== "0"; } catch (_) {}
        const waves = [];

        function setParticleScale(s) {
            const v = Number(s);
            particleScale = Number.isFinite(v) ? Math.max(0, Math.min(1.5, v)) : 1.0;
            return particleScale;
        }

        const vfxLimits = (DQ.ART_BIBLE && DQ.ART_BIBLE.vfxLimits) || { maxParticlesHigh: 110, maxParticlesLow: 36, maxWaves: 6, maxFloats: 3 };

        function spawnBurst(pos, opts) {
            const o = opts || {};
            const rawCount = o.count || 10;
            const count = particleScale <= 0.01 ? 0 : Math.max(1, Math.round(rawCount * particleScale));
            const maxParticles = particleScale <= 0.4 ? vfxLimits.maxParticlesLow : vfxLimits.maxParticlesHigh;
            const color = o.color !== undefined ? o.color : 0xffe074;
            const speed = o.speed || 5.2;
            const size = o.size || 0.14;
            const life = o.life || 0.45;
            const grav = o.gravity !== undefined ? o.gravity : 12;
            const geo = o.geo || boxGeo;

            for (let i = 0; i < count; i++) {
                if (particles.length >= maxParticles) break;
                const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1 });
                const mesh = new THREE.Mesh(geo, mat);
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

        function spawnSlash(origin, yaw, step, color, accentColor, weaponId) {
            const isSpin = step === 3;
            const isHeavy = weaponId === "axe" || weaponId === "claymore";
            const arc = isSpin ? Math.PI * 1.96 : Math.PI * 1.14;
            const outerR = isSpin ? 3.95 : 3.45;
            const innerR = isSpin ? 1.55 : 1.38;
            const mainCol = color !== undefined ? color : (isSpin ? 0x38e8ff : 0xffe885);
            const geo = new THREE.RingGeometry(innerR, outerR, isSpin ? 30 : 18, 1, -arc / 2, arc);
            const mat = new THREE.MeshBasicMaterial({
                color: mainCol,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.92,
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
                life: (isSpin ? 0.34 : 0.21) + (isHeavy ? 0.05 : 0),
                spinRate: step === 2 ? -10 : isSpin ? 14 : 9
            });
            if (accentColor !== undefined) {
                const rimOut = isHeavy ? outerR + 0.34 : outerR + 0.22;
                const rimGeo = new THREE.RingGeometry(outerR - 0.36, rimOut, isSpin ? 30 : 18, 1, -arc / 2, arc);
                const rimMat = new THREE.MeshBasicMaterial({
                    color: accentColor,
                    side: THREE.DoubleSide,
                    transparent: true,
                    opacity: isHeavy ? 0.80 : 0.72,
                    depthWrite: false,
                    blending: THREE.AdditiveBlending
                });
                const rimMesh = new THREE.Mesh(rimGeo, rimMat);
                rimMesh.position.copy(mesh.position);
                rimMesh.rotation.copy(mesh.rotation);
                scene.add(rimMesh);
                slashes.push({
                    mesh: rimMesh,
                    mat: rimMat,
                    geo: rimGeo,
                    age: 0,
                    life: (isSpin ? 0.42 : 0.28) + (isHeavy ? 0.05 : 0),
                    spinRate: step === 2 ? -10 : isSpin ? 14 : 9
                });
            }
            const sparkCount = isSpin ? 7 : isHeavy ? 6 : 4;
            const sparkPos = new THREE.Vector3(origin.x + Math.sin(yaw) * 1.65, origin.y + 1.15, origin.z + Math.cos(yaw) * 1.65);
            if (isHeavy) {
                spawnBurst(sparkPos, { color: 0xff6b2b, count: sparkCount, speed: 5.2, size: 0.14, life: 0.36, gravity: -2.2 });
                spawnBurst(sparkPos, { color: 0xfde047, count: 3, speed: 3.8, size: 0.10, life: 0.30, gravity: -1.8 });
            } else {
                spawnBurst(sparkPos, { color: weaponId === "sword" ? 0xfef08a : (accentColor !== undefined ? accentColor : mainCol), count: sparkCount, speed: 4.8, size: 0.12, life: 0.28, gravity: 3.5 });
            }
        }

        function spawnThrust(origin, yaw, step, color, accentColor) {
            const len = step === 3 ? 4.4 : 3.6;
            const mainCol = color !== undefined ? color : 0x38e8ff;
            const geo = new THREE.ConeGeometry(step === 3 ? 0.34 : 0.22, len, 8);
            const mat = new THREE.MeshBasicMaterial({
                color: mainCol,
                transparent: true,
                opacity: 0.9,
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
            const ringGeo = new THREE.RingGeometry(0.28, 0.56, 16);
            const ringMat = new THREE.MeshBasicMaterial({
                color: 0x67e8f9,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.80,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                fog: false
            });
            const sRing = new THREE.Mesh(ringGeo, ringMat);
            sRing.position.set(origin.x + Math.sin(yaw) * 1.25, origin.y + 1.1, origin.z + Math.cos(yaw) * 1.25);
            sRing.rotation.y = yaw;
            scene.add(sRing);
            slashes.push({ mesh: sRing, mat: ringMat, geo: ringGeo, age: 0, life: 0.22, spinRate: 0 });
            const tipPos = new THREE.Vector3(origin.x + Math.sin(yaw) * (len * 0.65), origin.y + 1.1, origin.z + Math.cos(yaw) * (len * 0.65));
            spawnBurst(tipPos, { color: accentColor !== undefined ? accentColor : mainCol, count: step === 3 ? 8 : 5, speed: 5.6, size: 0.12, life: 0.26, gravity: 1.5 });
        }

        function spawnBowTrail(origin, yaw, step, color, accentColor) {
            const mainCol = color !== undefined ? color : 0x34d399;
            const accCol = accentColor !== undefined ? accentColor : 0xa7f3d0;
            const launchPos = new THREE.Vector3(origin.x + Math.sin(yaw) * 0.95, origin.y + 1.2, origin.z + Math.cos(yaw) * 0.95);
            const ringGeo = new THREE.RingGeometry(0.28, 0.44, 16);
            const ringMat = new THREE.MeshBasicMaterial({
                color: mainCol,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.85,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                fog: false
            });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.position.copy(launchPos);
            ring.rotation.y = yaw;
            scene.add(ring);
            slashes.push({ mesh: ring, mat: ringMat, geo: ringGeo, age: 0, life: 0.22, spinRate: 0 });
            const windGeo = new THREE.RingGeometry(0.50, 0.66, 16);
            const windMat = new THREE.MeshBasicMaterial({
                color: accCol,
                side: THREE.DoubleSide,
                transparent: true,
                opacity: 0.68,
                depthWrite: false,
                blending: THREE.AdditiveBlending,
                fog: false
            });
            const windRing = new THREE.Mesh(windGeo, windMat);
            windRing.position.copy(launchPos);
            windRing.rotation.y = yaw;
            scene.add(windRing);
            slashes.push({ mesh: windRing, mat: windMat, geo: windGeo, age: 0, life: 0.28, spinRate: 0 });
            spawnBurst(launchPos, { color: accCol, count: step === 3 ? 10 : 6, speed: 4.5, size: 0.11, life: 0.34, gravity: 0.4 });
        }

        function spawnShieldShatter(pos, color) {
            // 階段四美術聖經：單一精修破防特效（結晶碎片＋單層符文衝擊波＋核心金火）
            const c = color !== undefined ? color : 0x38e8ff;
            const shardCount = particleScale <= 0.4 ? 4 : 10;
            spawnBurst(pos, { geo: shardGeo, color: c, count: Math.ceil(shardCount / Math.max(0.3, particleScale)), speed: 8.2, size: 1.0, life: 0.58, gravity: 14 });
            spawnBurst(pos, { color: 0xfef08a, count: 5, speed: 4.8, size: 0.12, life: 0.34, gravity: -1.8 });
            spawnShockwave(pos, { color: c, maxR: 3.6, life: 0.36, opacity: 0.44 });
        }

        function spawnGoldQuizBurst(pos) {
            spawnBurst(pos, { color: 0xfde047, count: 9, speed: 6.8, size: 0.16, life: 0.56, gravity: -3.2 });
            spawnBurst(pos, { color: 0xfbbf24, count: 5, speed: 4.4, size: 0.13, life: 0.48, gravity: -2.0 });
            spawnShockwave(pos, { color: 0xfbbf24, maxR: 3.4, life: 0.38, opacity: 0.38 });
            spawnMathBurst(pos, 4);
        }

        const activeFloats = [];
        function spawnFloatText(worldPos, text, kind) {
            if (!floatLayer) return;
            projVec.copy(worldPos);
            projVec.project(camera);
            if (projVec.z > 1) return;
            const x = (projVec.x * 0.5 + 0.5) * window.innerWidth;
            let y = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
            // 浮字排隊限流：依美術聖經最多同時顯示 3 條並自動錯開垂直位置防重疊
            while (activeFloats.length >= vfxLimits.maxFloats) {
                const oldest = activeFloats.shift();
                if (oldest && oldest.el && oldest.el.parentNode) oldest.el.parentNode.removeChild(oldest.el);
            }
            for (let i = 0; i < activeFloats.length; i++) {
                const f = activeFloats[i];
                if (Math.abs(f.x - x) < 110 && Math.abs(f.y - y) < 28) {
                    y = f.y - 28;
                }
            }
            y = Math.max(64, y);
            const el = document.createElement("div");
            el.className = "float-pop" + (kind ? " " + kind : "");
            el.textContent = text;
            el.style.left = x + "px";
            el.style.top = y + "px";
            floatLayer.appendChild(el);
            const rec = { el, x, y };
            activeFloats.push(rec);
            setTimeout(() => {
                const idx = activeFloats.indexOf(rec);
                if (idx >= 0) activeFloats.splice(idx, 1);
                if (el.parentNode) el.parentNode.removeChild(el);
            }, 950);
        }

        function spawnShockwave(pos, opts) {
            const o = opts || {};
            const color = o.color !== undefined ? o.color : 0x38e8ff;
            const maxR = o.maxR || 4.2;
            const life = o.life || 0.38;
            const baseOpacity = o.opacity !== undefined ? o.opacity : 0.44;
            while (waves.length >= vfxLimits.maxWaves) {
                const oldest = waves.shift();
                if (oldest) {
                    scene.remove(oldest.mesh);
                    if (oldest.geo) oldest.geo.dispose();
                    if (oldest.mat) oldest.mat.dispose();
                }
            }
            const geo = new THREE.RingGeometry(0.76, 1.0, 28);
            if (geo.rotateX) geo.rotateX(-Math.PI / 2);
            const mat = new THREE.MeshBasicMaterial({
                color,
                transparent: true,
                opacity: baseOpacity,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            });
            const mesh = new THREE.Mesh(geo, mat);
            mesh.position.set(pos.x, pos.y + 0.32, pos.z);
            scene.add(mesh);
            waves.push({ mesh, geo, mat, age: 0, life, maxR, baseOpacity });
        }

        function spawnMathBurst(worldPos, count) {
            if (!floatLayer || typeof document.createElement !== "function") return;
            projVec.copy(worldPos);
            projVec.project(camera);
            if (projVec.z > 1) return;
            const cx = (projVec.x * 0.5 + 0.5) * (window.innerWidth || 1280);
            const cy = (-projVec.y * 0.5 + 0.5) * (window.innerHeight || 720);
            const syms = ["π", "∑", "√", "∞", "Δ", "θ"];
            const n = count || 4;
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
                w.mat.opacity = (1 - ratio) * (w.baseOpacity !== undefined ? w.baseOpacity : 0.48);
            }
        }

        return {
            camera,
            spawnBurst,
            spawnDust,
            spawnEmber,
            spawnSlash,
            spawnThrust,
            spawnBowTrail,
            spawnShieldShatter,
            spawnGoldQuizBurst,
            spawnShockwave,
            spawnMathBurst,
            spawnFloatText,
            setParticleScale,
            getParticleScale: () => particleScale,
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
