(function (global) {
    "use strict";

    const MON_BASE = "../royale/models/monster/";
    const MODEL_POOLS = {
        minion: ["Ghost.glb", "Green Blob.glb", "Green Spiky Blob.glb", "Mushnub.glb", "Cactoro.glb", "Alien.glb", "Armabee.glb"],
        elite:  ["Orc Enemy.glb", "Ninja.glb", "Wizard.glb", "Ghost Skull.glb", "Yeti.glb", "Goleling.glb"],
        boss:   ["Dragon.glb", "Alpaking Evolved.glb", "Mushnub Evolved.glb"],
        rescue: ["Birb.glb"]
    };

    const ANIM_CANDIDATES = {
        idle:   ["CharacterArmature|Idle", "CharacterArmature|Flying_Idle", "idle"],
        walk:   ["CharacterArmature|Walk", "CharacterArmature|Fast_Flying", "walk"],
        attack: ["CharacterArmature|Bite_Front", "CharacterArmature|Headbutt", "CharacterArmature|Punch", "spin"],
        hit:    ["CharacterArmature|HitRecieve", "CharacterArmature|HitReact", "hurt"],
        death:  ["CharacterArmature|Death", "die", "sleep"]
    };

    function createScene3D(canvas) {
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);
        if (THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x070914);
        scene.fog = new THREE.FogExp2(0x090c1c, 0.031);

        const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 140);
        camera.position.set(0, 2.35, 3.6);
        camera.lookAt(0, 1.55, -16);

        // 燈光：冷色半球 + 主聚光 + 暖色廊道側光
        const hemi = new THREE.HemisphereLight(0x8be9ff, 0x1b1030, 0.92);
        scene.add(hemi);
        const keyLight = new THREE.DirectionalLight(0xeef6ff, 1.15);
        keyLight.position.set(4, 11, 8);
        scene.add(keyLight);
        const rimLight = new THREE.DirectionalLight(0xf43f8e, 0.65);
        rimLight.position.set(-7, 6, -12);
        scene.add(rimLight);

        // 程序貼圖：霓虹符文石磚地面
        const floorCanvas = document.createElement("canvas");
        floorCanvas.width = 512;
        floorCanvas.height = 512;
        const fctx = floorCanvas.getContext("2d");
        fctx.fillStyle = "#0b1024";
        fctx.fillRect(0, 0, 512, 512);
        fctx.strokeStyle = "rgba(56, 232, 255, 0.25)";
        fctx.lineWidth = 4;
        for (let x = 0; x <= 512; x += 128) {
            fctx.beginPath(); fctx.moveTo(x, 0); fctx.lineTo(x, 512); fctx.stroke();
        }
        fctx.strokeStyle = "rgba(244, 63, 142, 0.22)";
        for (let y = 0; y <= 512; y += 128) {
            fctx.beginPath(); fctx.moveTo(0, y); fctx.lineTo(512, y); fctx.stroke();
        }
        fctx.fillStyle = "rgba(56, 232, 255, 0.06)";
        fctx.fillRect(240, 0, 32, 512);
        const floorTex = new THREE.CanvasTexture(floorCanvas);
        floorTex.wrapS = THREE.RepeatWrapping;
        floorTex.wrapT = THREE.RepeatWrapping;
        floorTex.repeat.set(3, 12);
        if (THREE.sRGBEncoding) floorTex.encoding = THREE.sRGBEncoding;

        const floorGeo = new THREE.PlaneGeometry(18, 90);
        const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.72, metalness: 0.22 });
        const floor = new THREE.Mesh(floorGeo, floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.set(0, 0, -34);
        scene.add(floor);

        // 雙側發光軌條
        const laneMatCyan = new THREE.MeshBasicMaterial({ color: 0x38e8ff, transparent: true, opacity: 0.6 });
        const laneMatPink = new THREE.MeshBasicMaterial({ color: 0xf43f8e, transparent: true, opacity: 0.5 });
        [-4.2, -1.6, 1.6, 4.2].forEach((lx, i) => {
            const strip = new THREE.Mesh(
                new THREE.BoxGeometry(0.08, 0.04, 80),
                (i === 0 || i === 3) ? laneMatPink : laneMatCyan
            );
            strip.position.set(lx, 0.02, -32);
            scene.add(strip);
        });

        // 哥德拱柱與火炬點光源
        const pillars = [];
        const pillarGeo = new THREE.BoxGeometry(0.95, 7.2, 0.95);
        const pillarMat = new THREE.MeshStandardMaterial({ color: 0x161b33, roughness: 0.85, metalness: 0.15 });
        const archGeo = new THREE.BoxGeometry(11.6, 0.65, 0.75);
        const torchGeo = new THREE.OctahedronGeometry(0.22, 0);
        const torchMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24 });

        for (let i = 0; i < 8; i++) {
            const g = new THREE.Group();
            const z = -i * 9.5;
            const leftP = new THREE.Mesh(pillarGeo, pillarMat);
            leftP.position.set(-5.8, 3.6, 0);
            const rightP = new THREE.Mesh(pillarGeo, pillarMat);
            rightP.position.set(5.8, 3.6, 0);
            const arch = new THREE.Mesh(archGeo, pillarMat);
            arch.position.set(0, 7.1, 0);
            const lt = new THREE.Mesh(torchGeo, torchMat);
            lt.position.set(-5.15, 3.9, 0.2);
            const rt = new THREE.Mesh(torchGeo, torchMat);
            rt.position.set(5.15, 3.9, 0.2);
            g.add(leftP, rightP, arch, lt, rt);
            g.position.z = z;
            scene.add(g);
            pillars.push(g);
        }

        // 星空／漂浮霓虹塵埃
        const dustCount = 120;
        const dustPos = new Float32Array(dustCount * 3);
        for (let i = 0; i < dustCount; i++) {
            dustPos[i * 3] = (Math.random() - 0.5) * 14;
            dustPos[i * 3 + 1] = 0.5 + Math.random() * 6.5;
            dustPos[i * 3 + 2] = -Math.random() * 55;
        }
        const dustGeo = new THREE.BufferGeometry();
        dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
        const dustPts = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0x67e8f9, size: 0.11, transparent: true, opacity: 0.65 }));
        scene.add(dustPts);

        const loader = new THREE.GLTFLoader();
        const modelCache = new Map();
        const enemies = [];
        const beams = [];
        const particles = [];
        const sharedParticleGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
        let shakeAmt = 0;
        let timeAcc = 0;
        const projVec = new THREE.Vector3();

        function allModelFiles() {
            return Array.from(new Set([].concat(MODEL_POOLS.minion, MODEL_POOLS.elite, MODEL_POOLS.boss, MODEL_POOLS.rescue)));
        }

        function preloadModels(onProgress) {
            const files = allModelFiles();
            let done = 0;
            return Promise.all(files.map((file) => {
                const url = encodeURI(MON_BASE + file);
                return new Promise((resolve) => {
                    let settled = false;
                    const finish = () => {
                        if (settled) return;
                        settled = true;
                        clearTimeout(tid);
                        done++;
                        if (onProgress) onProgress(done / files.length, file);
                        resolve();
                    };
                    const tid = setTimeout(finish, 3500);
                    try {
                        loader.load(
                            url,
                            (gltf) => {
                                if (!settled && gltf && gltf.scene) {
                                    gltf.scene.traverse((o) => {
                                        if (o.isMesh && o.material && o.material.map && THREE.sRGBEncoding) {
                                            o.material.map.encoding = THREE.sRGBEncoding;
                                        }
                                    });
                                    modelCache.set(file, gltf);
                                }
                                finish();
                            },
                            undefined,
                            finish
                        );
                    } catch (_) {
                        finish();
                    }
                });
            }));
        }

        function resolveClip(clips, key) {
            const names = ANIM_CANDIDATES[key] || [];
            for (let i = 0; i < names.length; i++) {
                if (clips[names[i]]) return clips[names[i]];
            }
            const keys = Object.keys(clips);
            for (let i = 0; i < keys.length; i++) {
                if (keys[i].toLowerCase().includes(key)) return clips[keys[i]];
            }
            return keys.length ? clips[keys[0]] : null;
        }

        function buildRig(file, targetH, isRescue) {
            const gltf = modelCache.get(file);
            const wrap = new THREE.Group();
            let mixer = null;
            const clips = {};
            if (gltf && gltf.scene && THREE.SkeletonUtils && THREE.SkeletonUtils.clone) {
                const clone = THREE.SkeletonUtils.clone(gltf.scene);
                clone.updateMatrixWorld(true);
                const box = new THREE.Box3().setFromObject(clone);
                const size = new THREE.Vector3();
                box.getSize(size);
                const scale = size.y > 0.01 ? targetH / size.y : 1;
                clone.scale.setScalar(scale);
                clone.updateMatrixWorld(true);
                const box2 = new THREE.Box3().setFromObject(clone);
                clone.position.y -= box2.min.y;
                if (isRescue) {
                    clone.traverse((o) => {
                        if (o.isMesh && o.material) {
                            const m = o.material.clone();
                            if (m.emissive) m.emissive.setHex(0x10b981);
                            m.emissiveIntensity = 0.5;
                            o.material = m;
                        }
                    });
                }
                wrap.add(clone);
                if (gltf.animations && gltf.animations.length) {
                    mixer = new THREE.AnimationMixer(clone);
                    gltf.animations.forEach((c) => { clips[c.name] = c; });
                }
            } else {
                const col = isRescue ? 0x34d399 : 0xf43f8e;
                const mesh = new THREE.Mesh(
                    new THREE.DodecahedronGeometry(targetH * 0.42, 0),
                    new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.25, roughness: 0.35 })
                );
                mesh.position.y = targetH * 0.5;
                wrap.add(mesh);
            }
            return { root: wrap, mixer, clips };
        }

        function playClip(e, key, loop) {
            if (!e.mixer) return;
            const clip = resolveClip(e.clips, key);
            if (!clip) return;
            if (e.activeAction) e.activeAction.fadeOut(0.15);
            const act = e.mixer.clipAction(clip);
            act.reset();
            act.setLoop(loop === false ? THREE.LoopOnce : THREE.LoopRepeat);
            act.clampWhenFinished = loop === false;
            act.fadeIn(0.12).play();
            e.activeAction = act;
        }

        function spawnEnemy(opts) {
            const tier = opts.tier || "minion";
            const pool = MODEL_POOLS[tier] || MODEL_POOLS.minion;
            const file = opts.modelFile || pool[Math.floor(Math.random() * pool.length)];
            const height = tier === "boss" ? 3.25 : (tier === "elite" ? 2.15 : (tier === "rescue" ? 1.5 : 1.65));
            const rig = buildRig(file, height, tier === "rescue");
            rig.root.position.set(opts.x || 0, 0, opts.z != null ? opts.z : -30);
            scene.add(rig.root);

            const ringGeo = new THREE.RingGeometry(tier === "boss" ? 1.45 : 0.72, tier === "boss" ? 1.68 : 0.9, 28);
            const ringMat = new THREE.MeshBasicMaterial({
                color: tier === "rescue" ? 0x34d399 : (tier === "boss" ? 0xfbbf24 : 0x38e8ff),
                side: THREE.DoubleSide, transparent: true, opacity: 0.55
            });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.rotation.x = -Math.PI / 2;
            ring.position.y = 0.05;
            rig.root.add(ring);

            const enemy = {
                id: opts.id,
                tier,
                file,
                root: rig.root,
                ring,
                mixer: rig.mixer,
                clips: rig.clips,
                activeAction: null,
                height,
                speed: opts.speed || 1.6,
                targetX: opts.x || 0,
                dead: false,
                deathTimer: 0,
                hitFlash: 0,
                data: opts.data || null,
                cardEl: opts.cardEl || null
            };
            playClip(enemy, tier === "rescue" ? "idle" : "walk", true);
            enemies.push(enemy);
            return enemy;
        }

        function fireBeamAt(enemy, colorHex, isCrit) {
            if (!enemy || !enemy.root) return;
            const start = new THREE.Vector3((Math.random() - 0.5) * 0.8, 1.35, 3.2);
            const end = new THREE.Vector3(enemy.root.position.x, enemy.height * 0.55, enemy.root.position.z);
            const dir = new THREE.Vector3().subVectors(end, start);
            const len = dir.length();
            const beamGeo = new THREE.CylinderGeometry(isCrit ? 0.14 : 0.08, isCrit ? 0.07 : 0.04, len, 8);
            beamGeo.rotateX(Math.PI / 2);
            const beamMat = new THREE.MeshBasicMaterial({ color: colorHex || 0x38e8ff, transparent: true, opacity: 0.95 });
            const mesh = new THREE.Mesh(beamGeo, beamMat);
            mesh.position.copy(start).add(end).multiplyScalar(0.5);
            mesh.lookAt(end);
            scene.add(mesh);
            beams.push({ mesh, life: 0.22, maxLife: 0.22 });

            spawnBurst(end, colorHex || 0x38e8ff, isCrit ? 22 : 12);
            shakeAmt = Math.max(shakeAmt, isCrit ? 0.22 : 0.11);
        }

        function spawnBurst(pos, colorHex, count) {
            for (let i = 0; i < count; i++) {
                const m = new THREE.Mesh(sharedParticleGeo, new THREE.MeshBasicMaterial({ color: colorHex, transparent: true, opacity: 1 }));
                m.position.copy(pos);
                scene.add(m);
                const vel = new THREE.Vector3(
                    (Math.random() - 0.5) * 9,
                    2 + Math.random() * 6,
                    (Math.random() - 0.5) * 9
                );
                particles.push({ mesh: m, vel, life: 0.55 + Math.random() * 0.25, maxLife: 0.7 });
            }
        }

        function knockbackEnemy(enemy, dist) {
            if (!enemy || enemy.dead) return;
            enemy.root.position.z = Math.max(-34, enemy.root.position.z - (dist || 3.5));
            enemy.hitFlash = 0.22;
            playClip(enemy, "hit", false);
            if (enemy.hitRecoverTimer) clearTimeout(enemy.hitRecoverTimer);
            enemy.hitRecoverTimer = setTimeout(() => {
                enemy.hitRecoverTimer = null;
                if (!enemy.dead) playClip(enemy, "walk", true);
            }, 420);
        }

        function killEnemy(enemy) {
            if (!enemy || enemy.dead) return;
            enemy.dead = true;
            enemy.deathTimer = 0.45;
            if (enemy.hitRecoverTimer) {
                clearTimeout(enemy.hitRecoverTimer);
                enemy.hitRecoverTimer = null;
            }
            if (enemy.cardEl && enemy.cardEl.parentNode) {
                enemy.cardEl.parentNode.removeChild(enemy.cardEl);
                enemy.cardEl = null;
            }
            spawnBurst(new THREE.Vector3(enemy.root.position.x, enemy.height * 0.5, enemy.root.position.z), enemy.tier === "rescue" ? 0x34d399 : 0xfbbf24, enemy.tier === "boss" ? 36 : 18);
            playClip(enemy, "death", false);
        }

        function getScreenPos(enemy) {
            if (!enemy || !enemy.root) return { x: window.innerWidth / 2, y: window.innerHeight / 2, visible: false };
            projVec.set(enemy.root.position.x, enemy.height + 0.35, enemy.root.position.z);
            projVec.project(camera);
            const w = window.innerWidth;
            const h = window.innerHeight;
            return {
                x: (projVec.x * 0.5 + 0.5) * w,
                y: (-projVec.y * 0.5 + 0.5) * h,
                visible: projVec.z < 1 && projVec.z > -1
            };
        }

        function update(dt, opts) {
            const o = opts || {};
            const timeScale = o.timeScale != null ? o.timeScale : 1;
            const scaledDt = dt * timeScale;
            timeAcc += scaledDt;

            // 走廊前進滾動
            const scrollSpd = o.scrolling ? 0.9 * timeScale : 0.18;
            floorTex.offset.y -= scrollSpd * dt;
            for (let i = 0; i < pillars.length; i++) {
                const p = pillars[i];
                if (o.scrolling) {
                    p.position.z += 5.2 * scaledDt;
                    if (p.position.z > 8) p.position.z -= 76;
                }
            }
            const dArr = dustGeo.attributes.position.array;
            for (let i = 0; i < dustCount; i++) {
                dArr[i * 3 + 2] += 4.5 * scaledDt;
                if (dArr[i * 3 + 2] > 6) dArr[i * 3 + 2] = -55;
            }
            dustGeo.attributes.position.needsUpdate = true;

            // 更新敵人
            const reached = [];
            const stopZ = o.stopZ != null ? o.stopZ : 1.0;
            for (let i = enemies.length - 1; i >= 0; i--) {
                const e = enemies[i];
                if (e.mixer) e.mixer.update(scaledDt);
                if (e.dead) {
                    e.deathTimer -= dt;
                    e.root.scale.multiplyScalar(Math.max(0.01, 1 - dt * 2.8));
                    if (e.deathTimer <= 0) {
                        scene.remove(e.root);
                        enemies.splice(i, 1);
                    }
                    continue;
                }
                if (e.root.position.z < stopZ && !o.paused) {
                    const isFocused = !o.lockedId || o.lockedId === e.id;
                    const focusScale = isFocused ? 1.0 : (o.unfocusedScale != null ? o.unfocusedScale : 1.0);
                    e.root.position.z = Math.min(stopZ, e.root.position.z + e.speed * focusScale * scaledDt);
                }
                if (e.tier === "rescue") {
                    e.root.position.y = Math.sin(timeAcc * 4 + e.root.position.x) * 0.25 + 0.35;
                }
                if (e.ring) {
                    const isLocked = o.lockedId && o.lockedId === e.id;
                    e.ring.rotation.z += dt * (isLocked ? 2.4 : 0.8);
                    e.ring.material.opacity = isLocked ? 0.95 : 0.38;
                    e.ring.material.color.setHex(
                        e.tier === "rescue" ? 0x34d399 : (isLocked ? 0xfef08a : (e.tier === "boss" ? 0xf43f8e : 0x38e8ff))
                    );
                }
                if (e.root.position.z >= stopZ && !o.practice && !o.paused) {
                    reached.push(e);
                }
            }

            // 雷射束衰減
            for (let i = beams.length - 1; i >= 0; i--) {
                const b = beams[i];
                b.life -= dt;
                b.mesh.material.opacity = Math.max(0, b.life / b.maxLife);
                if (b.life <= 0) {
                    scene.remove(b.mesh);
                    b.mesh.geometry.dispose();
                    b.mesh.material.dispose();
                    beams.splice(i, 1);
                }
            }

            // 粒子
            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i];
                p.life -= dt;
                p.vel.y -= 16 * dt;
                p.mesh.position.addScaledVector(p.vel, dt);
                p.mesh.material.opacity = Math.max(0, p.life / p.maxLife);
                if (p.life <= 0) {
                    scene.remove(p.mesh);
                    p.mesh.material.dispose();
                    particles.splice(i, 1);
                }
            }

            // 相機呼吸與震動
            let sx = 0, sy = 0;
            if (shakeAmt > 0.004) {
                sx = (Math.random() - 0.5) * shakeAmt;
                sy = (Math.random() - 0.5) * shakeAmt;
                shakeAmt *= Math.pow(0.06, dt);
            } else {
                shakeAmt = 0;
            }
            camera.position.set(sx, 2.35 + Math.sin(timeAcc * 1.4) * 0.05 + sy, 3.6);
            camera.lookAt(0, 1.55, -16);

            renderer.render(scene, camera);
            return reached;
        }

        function clearAll() {
            enemies.forEach((e) => {
                if (e.hitRecoverTimer) {
                    clearTimeout(e.hitRecoverTimer);
                    e.hitRecoverTimer = null;
                }
                scene.remove(e.root);
                if (e.cardEl && e.cardEl.parentNode) e.cardEl.parentNode.removeChild(e.cardEl);
            });
            enemies.length = 0;
            beams.forEach((b) => {
                scene.remove(b.mesh);
                if (b.mesh.geometry && b.mesh.geometry.dispose) b.mesh.geometry.dispose();
                if (b.mesh.material && b.mesh.material.dispose) b.mesh.material.dispose();
            });
            beams.length = 0;
            particles.forEach((p) => {
                scene.remove(p.mesh);
                if (p.mesh.material && p.mesh.material.dispose) p.mesh.material.dispose();
            });
            particles.length = 0;
            shakeAmt = 0;
        }

        function triggerShake(amt) {
            shakeAmt = Math.max(shakeAmt, amt || 0.25);
        }

        function resize() {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        window.addEventListener("resize", resize);

        return {
            preloadModels,
            spawnEnemy,
            fireBeamAt,
            knockbackEnemy,
            killEnemy,
            getScreenPos,
            update,
            clearAll,
            triggerShake,
            getEnemies: () => enemies
        };
    }

    global.Math8 = global.Math8 || {};
    global.Math8.createScene3D = createScene3D;
})(window);
