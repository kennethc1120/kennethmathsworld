(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;
    const P = CFG.PATHS;
    const Assets = DQ.Assets;

    function mulberry32(seed) {
        let a = seed >>> 0;
        return function () {
            a |= 0;
            a = (a + 0x6d2b79f5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    function smoothstep(edge0, edge1, x) {
        const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
        return t * t * (3 - 2 * t);
    }

    function getStreamZ(x) {
        return CFG.WORLD.STREAM_Z + Math.sin(x * 0.065) * 3.8;
    }

    function getPathDist(x, z) {
        if (z >= -56 && z <= 18) {
            const curveX = z > -24 ? Math.sin((z + 24) * 0.06) * 2.2 : 0;
            return Math.abs(x - curveX);
        }
        return 999;
    }

    let activeZoneId = "zone1";

    function getZone4BridgeHeight(x, z) {
        // 西橋 (x∈[-32,-18], |z-4|<3.4)、東橋 (x∈[18,32], |z-4|<3.4)、南橋 (z∈[20,36], |x|<3.4)
        if (Math.abs(z - 4) < 3.4 && Math.abs(x) >= 18 && Math.abs(x) <= 32.5) {
            const t = (Math.abs(x) - 25.25) / 7.25;
            return 2.65 + Math.max(0, 1 - t * t) * 0.45;
        }
        if (Math.abs(x) < 3.4 && z >= 20 && z <= 36.5) {
            const t = (z - 28.25) / 8.25;
            return 2.65 + Math.max(0, 1 - t * t) * 0.45;
        }
        return -99;
    }

    function getTerrainHeight(x, z) {
        if (activeZoneId === "zone5") return 0.5;

        // Zone 2：金色沙漠沙丘 + 西南綠洲盆地 + 中央鬥獸場 + 東方抬高太陽神廟
        if (activeZoneId === "zone2") {
            let h = Math.sin(x * 0.055 + z * 0.03) * 1.45 + Math.cos(z * 0.045 - x * 0.025) * 0.85 + 0.5;
            // 西南綠洲盆地 (-34, 22)
            const dOasis = Math.hypot(x + 34, z - 22);
            if (dOasis < 15.5) h += (-1.1 - h) * (1 - smoothstep(6.2, 15.5, dOasis));
            // 出生營地平台 (-38, 34)
            const dCamp = Math.hypot(x + 38, z - 34);
            h = h + (0.85 - h) * (1 - smoothstep(5.5, 11.5, dCamp));
            // 中央圓形鬥獸場 (0, 4)
            const dCol = Math.hypot(x, z - 4);
            h = h + (0.9 - h) * (1 - smoothstep(14.5, 22.0, dCol));
            // 東方抬高太陽神廟 (50, -22) 與寬緩斜坡通道
            const dShr = Math.hypot(x - 50, z + 22);
            const shrLift = 4.4 * (1 - smoothstep(12.5, 26.5, dShr));
            h = h * smoothstep(10.5, 24.0, dShr) + shrLift;
            const r = Math.hypot(x, z);
            if (r > 70) h += smoothstep(70, 92, r) * 5.2;
            return h;
        }

        // Zone 3：高海拔冰峰雪山 + 中央結冰湖泊與雪島 + 東南木營 + 西北極光高峰神廟
        if (activeZoneId === "zone3") {
            let h = Math.sin(x * 0.045) * Math.cos(z * 0.045) * 2.1 + 1.2;
            // 中央結冰湖 (4, 2), rx=19, rz=15
            const dLake = Math.hypot((x - 4) / 19, (z - 2) / 15);
            if (dLake < 1.35) {
                const lakeH = 0.15;
                h = h + (lakeH - h) * (1 - smoothstep(0.88, 1.35, dLake));
            }
            // 湖中小雪島 (4, 2)
            const dIslet = Math.hypot(x - 4, z - 2);
            if (dIslet < 7.5) h += (1.25 - h) * (1 - smoothstep(3.2, 7.5, dIslet));
            // 東南營地 (34, 30) 寬闊平坦視線區
            const dCamp = Math.hypot(x - 34, z - 30);
            h = h + (1.4 - h) * (1 - smoothstep(8.0, 15.5, dCamp));
            // 西北極光高峰神廟 (-44, -40)
            const dPeak = Math.hypot(x + 44, z + 40);
            const peakLift = 6.4 * (1 - smoothstep(12.0, 38.0, dPeak));
            h = h * smoothstep(10.0, 26.0, dPeak) + peakLift;
            // 兩條平滑上山雪道：(-16, -14) 與 (10, -24) 通往高峰
            const p1 = Math.hypot(x + 16, z + 14);
            if (p1 < 14) h = h + (2.5 - h) * (1 - smoothstep(5, 14, p1)) * 0.45;
            const p2 = Math.hypot(x - 10, z + 24);
            if (p2 < 14) h = h + (2.6 - h) * (1 - smoothstep(5, 14, p2)) * 0.45;
            const r = Math.hypot(x, z);
            if (r > 70) h += smoothstep(70, 92, r) * 6.0;
            return h;
        }

        // Zone 4：黑曜石火山環 + 環形熔岩護城河 + 中央火山口魔王島 + 南崖神廟
        if (activeZoneId === "zone4") {
            const dC = Math.hypot(x, z - 4);
            let h = 1.6 + Math.sin(x * 0.06) * Math.cos(z * 0.055) * 0.85;
            // 中央火山口圓島 (r < 19.5)
            if (dC < 19.5) {
                h = 2.8 + Math.sin(x * 0.09) * Math.cos(z * 0.09) * 0.16;
                h = h + (2.85 - h) * (1 - smoothstep(10, 18, dC));
            } else if (dC < 31.0) {
                // 環形熔岩深溝
                const inMid = Math.sin(((dC - 19.5) / 11.5) * Math.PI);
                h = 1.2 - inMid * 3.6;
            }
            // 北方火山營地 (0, -52)
            const dCamp = Math.hypot(x, z + 52);
            h = h + (1.5 - h) * (1 - smoothstep(7.5, 15.0, dCamp));
            // 南崖神廟 (0, 52)
            const dShr = Math.hypot(x, z - 52);
            const shrLift = 4.6 * (1 - smoothstep(11.0, 22.0, dShr));
            if (dC > 30.5) h = h * smoothstep(9.0, 19.0, dShr) + shrLift;
            const r = Math.hypot(x, z);
            if (r > 70) h += smoothstep(70, 92, r) * 6.5;
            return h;
        }

        // Zone 1（代數翠綠草原）：保持原版新手村＋溪流＋北神廟山丘
        let h =
            Math.sin(x * 0.042) * Math.cos(z * 0.038) * 1.15 +
            Math.sin((x + z * 0.7) * 0.024) * 0.75 +
            0.35;

        const dVil = Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z);
        h = h + (0.6 - h) * (1 - smoothstep(11, 22, dVil));

        const dTrain = Math.hypot(x - CFG.WORLD.TRAINING_POS.x, z - CFG.WORLD.TRAINING_POS.z);
        h = h + (0.55 - h) * (1 - smoothstep(7.5, 14, dTrain));

        const shr = (DQ.ZONES && DQ.ZONES.zone1 && DQ.ZONES.zone1.shrinePos) || CFG.WORLD.SHRINE_POS;
        const dShr = Math.hypot(x - shr.x, z - shr.z);
        const shrLift = 3.25 * (1 - smoothstep(9.5, 22, dShr));
        h = h * smoothstep(8, 18, dShr) + shrLift;

        const pd = getPathDist(x, z);
        if (pd < 5.5 && dShr > 12) {
            const roadTarget = z < -28 ? 0.55 + (1 - smoothstep(0, 26, Math.abs(z + 52))) * 2.7 : 0.55;
            h = h + (roadTarget - h) * (1 - smoothstep(2.2, 5.5, pd)) * 0.65;
        }

        const sz = getStreamZ(x);
        const dStream = Math.abs(z - sz);
        if (dStream < 7.2) {
            const carve = (1 - smoothstep(2.6, 7.2, dStream)) * 2.25;
            h -= carve;
        }

        const r = Math.hypot(x, z);
        if (r > 70) {
            h += smoothstep(70, 92, r) * 5.0;
        }
        return h;
    }

    function getWalkableHeight(x, z) {
        if (activeZoneId === "zone5") return 0.5;
        const th = getTerrainHeight(x, z);
        if (activeZoneId === "zone1") {
            const bz = getStreamZ(0);
            if (Math.abs(x) < 3.0 && Math.abs(z - bz) < 6.5) {
                const t = 1 - Math.pow((z - bz) / 6.5, 2);
                return Math.max(th, 0.65 + Math.max(0, t) * 0.28);
            }
            return th;
        }
        if (activeZoneId === "zone3") {
            // 結冰湖泊冰面可直接行走滑行！
            const dLake = Math.hypot((x - 4) / 19, (z - 2) / 15);
            if (dLake < 1.05) return Math.max(th, 0.25);
            return th;
        }
        if (activeZoneId === "zone4") {
            const bh = getZone4BridgeHeight(x, z);
            if (bh > -10) return Math.max(th, bh);
            return th;
        }
        return th;
    }

    function getZoneUrls(zoneId) {
        const base = [
            P.DUNGEON + "floor_tile_large.gltf",
            P.DUNGEON + "stairs_wide.gltf",
            P.DUNGEON + "pillar_decorated.gltf",
            P.DUNGEON + "column.gltf",
            P.DUNGEON + "chest_gold.gltf",
            P.DUNGEON + "banner_patternA_blue.gltf",
            P.DUNGEON + "banner_patternA_yellow.gltf",
            P.DUNGEON + "banner_patternA_red.gltf",
            P.DUNGEON + "wall_arched.gltf",
            P.DUNGEON + "torch_lit.gltf",
            P.DUNGEON + "sword_shield_gold.gltf",
            P.NATURE + "Rock_Medium_1.gltf",
            P.NATURE + "Rock_Medium_2.gltf",
            P.NATURE + "Rock_Medium_3.gltf",
            P.NATURE + "Pebble_Round_1.gltf",
            P.NATURE + "Pebble_Round_2.gltf",
            P.TOWN + "Floor_WoodDark.gltf",
            P.TOWN + "Prop_WoodenFence_Single.gltf"
        ];
        if (zoneId === "zone1") {
            return base.concat([
                P.HERO + "Barbarian.glb", P.HERO + "Mage.glb", P.HERO + "Ranger.glb",
                P.NATURE + "CommonTree_1.gltf", P.NATURE + "CommonTree_2.gltf", P.NATURE + "CommonTree_3.gltf",
                P.NATURE + "TwistedTree_1.gltf", P.NATURE + "TwistedTree_2.gltf",
                P.NATURE + "Pine_1.gltf", P.NATURE + "Pine_2.gltf",
                P.NATURE + "Bush_Common.gltf", P.NATURE + "Bush_Common_Flowers.gltf",
                P.NATURE + "Fern_1.gltf", P.NATURE + "Flower_3_Group.gltf", P.NATURE + "Flower_4_Group.gltf",
                P.NATURE + "Clover_1.gltf", P.NATURE + "Mushroom_Common.gltf",
                P.NATURE + "RockPath_Round_Wide.gltf", P.NATURE + "RockPath_Round_Small_1.gltf",
                P.TOWN + "Wall_Plaster_Door_Flat.gltf", P.TOWN + "Door_1_Flat.gltf",
                P.TOWN + "Wall_Plaster_Window_Wide_Flat.gltf", P.TOWN + "Wall_Plaster_WoodGrid.gltf",
                P.TOWN + "Wall_Plaster_Straight.gltf", P.TOWN + "Roof_RoundTiles_4x4.gltf",
                P.TOWN + "Prop_Chimney.gltf", P.TOWN + "Prop_Vine1.gltf",
                P.TOWN + "Prop_Wagon.gltf", P.TOWN + "Prop_Crate.gltf", P.TOWN + "Floor_UnevenBrick.gltf",
                P.DUNGEON + "barrel_large_decorated.gltf", P.DUNGEON + "crates_stacked.gltf",
                P.CHAR + "animal-deer.glb", P.CHAR + "animal-fox.glb", P.CHAR + "animal-bunny.glb",
                P.MON + "Green Blob.glb", P.MON + "Pink Blob.glb", P.MON + "Mushnub.glb",
                P.MON + "Mushnub Evolved.glb", P.MON + "Orc Enemy.glb"
            ]);
        }
        const zExtras = [];
        if (zoneId === "zone2") {
            zExtras.push(
                P.HERO + "Ranger.glb",
                P.NATURE + "DeadTree_1.gltf", P.NATURE + "DeadTree_2.gltf", P.NATURE + "TwistedTree_1.gltf",
                P.DUNGEON + "wall_broken.gltf", P.DUNGEON + "rubble_large.gltf",
                P.CHAR + "animal-eagle.glb", P.CHAR + "animal-crab.glb"
            );
        } else if (zoneId === "zone3") {
            zExtras.push(
                P.HERO + "Barbarian.glb",
                P.NATURE + "Pine_1.gltf", P.NATURE + "Pine_2.gltf", P.NATURE + "Pine_3.gltf", P.NATURE + "Pine_4.gltf",
                P.DUNGEON + "barrel_large_decorated.gltf", P.DUNGEON + "crates_stacked.gltf",
                P.CHAR + "animal-polar.glb", P.CHAR + "animal-penguin.glb"
            );
        } else if (zoneId === "zone4") {
            zExtras.push(
                P.HERO + "Rogue_Hooded.glb",
                P.NATURE + "DeadTree_1.gltf", P.NATURE + "DeadTree_2.gltf", P.NATURE + "DeadTree_3.gltf",
                P.DUNGEON + "wall_broken.gltf", P.DUNGEON + "wall_cracked.gltf", P.DUNGEON + "rubble_large.gltf"
            );
        } else if (zoneId === "zone5") {
            zExtras.push(P.HERO + "Mage.glb");
        }
        // 加入該區怪物模型
        const spawns = (DQ.ZONE_SPAWNS && DQ.ZONE_SPAWNS[zoneId]) || [];
        spawns.forEach((sp) => {
            const tpl = DQ.MONSTERS && DQ.MONSTERS[sp.type];
            if (tpl) zExtras.push((tpl.fromChar ? P.CHAR : P.MON) + tpl.file);
        });
        return Array.from(new Set(base.concat(zExtras)));
    }

    function getRequiredUrls() {
        return getZoneUrls("zone1");
    }

    function createGrassTuftGeometry() {
        const positions = [], normals = [], uvs = [], indices = [];
        const w = 0.44, h = 0.72, planes = 3;
        let vOffset = 0;
        for (let p = 0; p < planes; p++) {
            const ang = (p / planes) * Math.PI;
            const cx = Math.cos(ang) * w, cz = Math.sin(ang) * w;
            const nx = -Math.sin(ang), nz = Math.cos(ang);
            positions.push(-cx, 0, -cz, cx, 0, cz, cx, h, cz, -cx, h, -cz);
            for (let k = 0; k < 4; k++) normals.push(nx, 0.35, nz);
            uvs.push(0, 0, 1, 0, 1, 1, 0, 1);
            indices.push(vOffset, vOffset + 1, vOffset + 2, vOffset, vOffset + 2, vOffset + 3);
            vOffset += 4;
        }
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
        geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
        geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
        geo.setIndex(indices);
        geo.computeVertexNormals();
        return geo;
    }

    function createWorld(scene, vfx) {
        const procTex = Assets.createProceduralTextures();
        const zoneGroup = new THREE.Group();
        scene.add(zoneGroup);

        let colliders = [];
        let occluderMeshes = [];
        let pointsOfInterest = [];
        let animals = [];
        let fireSprites = [];
        let lanterns = [];
        let castleRings = [];
        let campfirePos = null;
        let grassUniforms = null;
        let grassMesh = null;
        let shrineRune = null;
        let shrineBeam = null;
        let fireLight = null;
        let weatherPts = null;
        let dynamicDisposables = [];
        let currentGrassCount = CFG.QUALITY_PRESETS[CFG.DEFAULT_QUALITY].grassCount;

        function trackDyn(obj) {
            if (!obj) return obj;
            obj.traverse((o) => {
                if (o.geometry && typeof o.geometry.dispose === "function") dynamicDisposables.push(o.geometry);
                if (o.material) {
                    const mats = Array.isArray(o.material) ? o.material : [o.material];
                    mats.forEach((m) => { if (m && typeof m.dispose === "function") dynamicDisposables.push(m); });
                }
            });
            return obj;
        }

        function addCollider(x, z, r) {
            colliders.push({ x, z, r });
        }

        function placeProp(url, x, z, targetH, rotY, yOffset, colliderR, opts) {
            const raw = Assets.cloneStatic(url, opts);
            if (!raw) return null;
            const g = Assets.normalizeToGround(raw, targetH, rotY || 0);
            const y = getWalkableHeight(x, z) + (yOffset || 0);
            g.position.set(x, y, z);
            zoneGroup.add(g);
            if (colliderR && colliderR > 0) {
                addCollider(x, z, colliderR);
                const occR = Math.max(colliderR, targetH >= 4.2 ? targetH * 0.34 : colliderR * 1.15);
                if (colliderR >= 0.55) occluderMeshes.push({ root: g, x, z, r: occR });
            }
            return g;
        }

        function clearZoneGroup() {
            while (zoneGroup.children.length > 0) {
                const c = zoneGroup.children.pop();
                if (c === grassMesh) grassMesh = null;
            }
            const seen = new Set();
            for (let i = 0; i < dynamicDisposables.length; i++) {
                const d = dynamicDisposables[i];
                if (d && !seen.has(d)) {
                    seen.add(d);
                    try { d.dispose(); } catch (_) {}
                }
            }
            dynamicDisposables = [];
            colliders = [];
            occluderMeshes = [];
            pointsOfInterest = [];
            animals = [];
            fireSprites = [];
            lanterns = [];
            castleRings = [];
            campfirePos = null;
            shrineRune = null;
            shrineBeam = null;
            fireLight = null;
            weatherPts = null;
        }

        function buildGrass(count) {
            currentGrassCount = count;
            if (grassMesh) {
                zoneGroup.remove(grassMesh);
                grassMesh.geometry.dispose();
                grassMesh.material.dispose();
                grassMesh = null;
            }
            const zCfg = (DQ.ZONES && DQ.ZONES[activeZoneId]) || null;
            if (zCfg && !zCfg.hasGrass) return;

            const shr = (zCfg && zCfg.shrinePos) || CFG.WORLD.SHRINE_POS;
            const tuftGeo = createGrassTuftGeometry();
            grassUniforms = { uTime: { value: 0 } };
            const gMat = new THREE.MeshStandardMaterial({
                map: procTex.grassTuftMap,
                alphaTest: 0.36,
                side: THREE.DoubleSide,
                roughness: 0.85,
                metalness: 0.0
            });
            gMat.onBeforeCompile = (shader) => {
                shader.uniforms.uTime = grassUniforms.uTime;
                shader.vertexShader = shader.vertexShader
                    .replace("#include <common>", "#include <common>\nuniform float uTime;")
                    .replace(
                        "#include <begin_vertex>",
                        `#include <begin_vertex>
                        #ifdef USE_INSTANCING
                            float wave = sin(uTime * 2.2 + instanceMatrix[3][0] * 0.3 + instanceMatrix[3][2] * 0.25) * 0.22;
                            float gust = sin(uTime * 0.8 + instanceMatrix[3][0] * 0.08) * 0.08;
                            float tip = clamp(position.y / 0.72, 0.0, 1.0);
                            transformed.x += (wave + gust) * tip * tip;
                            transformed.z += wave * 0.35 * tip * tip;
                        #endif`
                    );
            };
            grassMesh = new THREE.InstancedMesh(tuftGeo, gMat, count);
            const dummy = new THREE.Object3D();
            const gColor = new THREE.Color();
            let placed = 0;
            const gr = mulberry32(8877);
            for (let i = 0; i < count * 2 && placed < count; i++) {
                const x = (gr() - 0.5) * 128;
                const z = (gr() - 0.5) * 128;
                if (Math.hypot(x, z) > 64) continue;
                if (getPathDist(x, z) < 3.4) continue;
                if (Math.abs(z - getStreamZ(x)) < 4.5) continue;
                if (Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z) < 8.5) continue;
                if (Math.hypot(x - shr.x, z - shr.z) < 8.8) continue;
                const y = getTerrainHeight(x, z) - 0.05;
                dummy.position.set(x, y, z);
                dummy.rotation.set(0, gr() * Math.PI * 2, (gr() - 0.5) * 0.14);
                const sc = 0.78 + gr() * 0.8;
                dummy.scale.set(sc, sc * (0.75 + gr() * 0.55), sc);
                dummy.updateMatrix();
                grassMesh.setMatrixAt(placed, dummy.matrix);
                gColor.setHSL(0.24 + gr() * 0.05, 0.3 + gr() * 0.18, 0.78 + gr() * 0.2);
                grassMesh.setColorAt(placed, gColor);
                placed++;
            }
            grassMesh.count = placed;
            grassMesh.instanceMatrix.needsUpdate = true;
            if (grassMesh.instanceColor) grassMesh.instanceColor.needsUpdate = true;
            grassMesh.receiveShadow = true;
            zoneGroup.add(grassMesh);
        }

        function buildWeather(kind) {
            if (!kind || kind === "none") return;
            const cnt = CFG.IS_MOBILE ? 120 : 220;
            const posArr = new Float32Array(cnt * 3);
            for (let i = 0; i < cnt; i++) {
                posArr[i * 3] = (Math.random() - 0.5) * 110;
                posArr[i * 3 + 1] = Math.random() * 26;
                posArr[i * 3 + 2] = (Math.random() - 0.5) * 110;
            }
            const geo = new THREE.BufferGeometry();
            geo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
            const col = kind === "snow" ? 0xf0f9ff : kind === "dust" ? 0xfde68a : 0xff9f43;
            const mat = new THREE.PointsMaterial({
                color: col,
                size: kind === "snow" ? 0.36 : 0.28,
                transparent: true,
                opacity: kind === "snow" ? 0.8 : 0.7,
                depthWrite: false
            });
            weatherPts = new THREE.Points(geo, mat);
            weatherPts.userData = { kind };
            zoneGroup.add(trackDyn(weatherPts));
        }

        function buildBridge(bz) {
            const bridgeGroup = new THREE.Group();
            const plankSample = Assets.cloneStatic(P.TOWN + "Floor_WoodDark.gltf");
            if (plankSample) {
                for (let iz = -5; iz <= 5; iz += 2) {
                    for (let ix = -1; ix <= 1; ix += 2) {
                        const seg = Assets.cloneStatic(P.TOWN + "Floor_WoodDark.gltf");
                        if (!seg) continue;
                        const bb = new THREE.Box3().setFromObject(seg);
                        const s = new THREE.Vector3();
                        bb.getSize(s);
                        seg.scale.set(2.6 / Math.max(0.1, s.x), 0.36 / Math.max(0.1, s.y), 2.15 / Math.max(0.1, s.z));
                        const arch = (1 - Math.pow(iz / 6.0, 2)) * 0.25;
                        seg.position.set(ix * 1.25, 0.48 + arch, iz);
                        bridgeGroup.add(seg);
                    }
                }
                for (let iz = -5; iz <= 5; iz += 2) {
                    const arch = (1 - Math.pow(iz / 6.0, 2)) * 0.25;
                    for (const side of [-2.45, 2.45]) {
                        const rail = Assets.cloneStatic(P.TOWN + "Prop_WoodenFence_Single.gltf");
                        if (!rail) continue;
                        rail.rotation.y = Math.PI / 2;
                        rail.position.set(side, 0.68 + arch, iz);
                        bridgeGroup.add(rail);
                    }
                }
            }
            bridgeGroup.position.set(0, 0, bz);
            zoneGroup.add(bridgeGroup);
            for (const [px, pz] of [[-2.75, bz - 5.6], [2.75, bz - 5.6], [-2.75, bz + 5.6], [2.75, bz + 5.6]]) {
                placeProp(P.DUNGEON + "pillar_decorated.gltf", px, pz, 2.55, 0, 0, 0.45);
            }
        }

        function buildShrine(zCfg) {
            const sx = zCfg.shrinePos.x;
            const sz = zCfg.shrinePos.z;
            const rotY = zCfg.shrinePos.rotY || 0;
            const sy = getTerrainHeight(sx, sz);

            const shrGroup = new THREE.Group();
            shrGroup.position.set(sx, sy, sz);
            shrGroup.rotation.y = rotY;
            zoneGroup.add(shrGroup);

            const cosR = Math.cos(rotY), sinR = Math.sin(rotY);
            const toWorld = (lx, lz) => [sx + lx * cosR + lz * sinR, sz - lx * sinR + lz * cosR];

            function placeLocal(url, lx, lz, targetH, lRotY, yOff, colR, opts) {
                const raw = Assets.cloneStatic(url, opts);
                if (!raw) return null;
                const g = Assets.normalizeToGround(raw, targetH, lRotY || 0);
                g.position.set(lx, yOff || 0, lz);
                shrGroup.add(g);
                if (colR && colR > 0) {
                    const [wx, wz] = toWorld(lx, lz);
                    addCollider(wx, wz, colR);
                }
                return g;
            }

            for (let ix = -1; ix <= 1; ix++) {
                for (let iz = -1; iz <= 1; iz++) {
                    const tile = Assets.cloneStatic(P.DUNGEON + "floor_tile_large.gltf", { castShadow: false });
                    if (!tile) continue;
                    tile.position.set(ix * 4.02, -0.02, iz * 4.02);
                    shrGroup.add(tile);
                }
            }
            placeLocal(P.DUNGEON + "stairs_wide.gltf", 0, 8.6, 2.35, 0, -1.25, 0);

            for (let i = 0; i < 6; i++) {
                const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
                const lx = Math.cos(ang) * 7.8;
                const lz = Math.sin(ang) * 7.8;
                placeLocal(P.DUNGEON + "pillar_decorated.gltf", lx, lz, 5.8, -ang, 0, 1.15);
                if (i === 1 || i === 4) {
                    placeLocal(P.DUNGEON + (zCfg.banner || "banner_patternA_blue.gltf"), lx * 0.82, lz - 1.1, 3.6, 0, 0, 0);
                }
            }
            placeLocal(P.DUNGEON + "sword_shield_gold.gltf", 0, -2.2, 4.2, 0, 0.4, 1.15);

            const beamCol = zCfg.biome === "desert" ? 0xfbbf24 : zCfg.biome === "volcano" ? 0xff5a1f : zCfg.biome === "citadel" ? 0xd946ef : 0x38e8ff;
            shrineBeam = new THREE.Mesh(
                new THREE.CylinderGeometry(1.05, 2.1, 68, 20, 1, true),
                new THREE.MeshBasicMaterial({ color: beamCol, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
            );
            shrineBeam.position.set(0, 34, -2.2);
            shrGroup.add(trackDyn(shrineBeam));

            const runeGeo = new THREE.RingGeometry(2.6, 3.18, 40).rotateX(-Math.PI / 2);
            shrineRune = new THREE.Mesh(
                runeGeo,
                new THREE.MeshBasicMaterial({ color: beamCol, transparent: true, opacity: 0.82, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
            );
            shrineRune.position.set(0, 0.35, -2.2);
            shrGroup.add(trackDyn(shrineRune));

            const shrLight = new THREE.PointLight(beamCol, 2.4, 22, 1.3);
            shrLight.position.set(0, 4.4, -1.4);
            shrGroup.add(shrLight);
        }

        function buildDistantCastle() {
            const castleGroup = new THREE.Group();
            const cMat = new THREE.MeshStandardMaterial({ color: 0x4b446d, roughness: 0.86, metalness: 0.08, emissive: 0x1a1033, emissiveIntensity: 0.3 });
            const roofDarkMat = new THREE.MeshStandardMaterial({ color: 0x5c245e, roughness: 0.72, metalness: 0.15 });
            const winGlowMat = new THREE.MeshBasicMaterial({ color: 0xe879f9 });

            Promise.all([
                Assets.loadTexture(P.TOWN + "T_UnevenBrick_BaseColor.png", true),
                Assets.loadTexture(P.TOWN + "T_UnevenBrick_Normal.png", false)
            ]).then(([bTex, nTex]) => {
                if (bTex) { bTex.wrapS = bTex.wrapT = THREE.RepeatWrapping; bTex.repeat.set(3, 5); cMat.map = bTex; cMat.color.setHex(0x8879ad); }
                if (nTex) { nTex.wrapS = nTex.wrapT = THREE.RepeatWrapping; nTex.repeat.set(3, 5); cMat.normalMap = nTex; cMat.normalScale = new THREE.Vector2(0.85, 0.85); }
                cMat.needsUpdate = true;
            });

            const keep = new THREE.Mesh(new THREE.BoxGeometry(16, 26, 14), cMat);
            keep.position.y = 13;
            castleGroup.add(keep);
            for (let bx = -7; bx <= 7; bx += 2.8) {
                for (const bzSide of [-7.1, 7.1]) {
                    const merlon = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.2, 1.2), cMat);
                    merlon.position.set(bx, 27.1, bzSide);
                    castleGroup.add(merlon);
                }
            }
            for (const wx of [-4.2, 0, 4.2]) {
                const win = new THREE.Mesh(new THREE.BoxGeometry(1.5, 4.2, 0.35), winGlowMat);
                win.position.set(wx, 18.5, 7.05);
                castleGroup.add(win);
            }
            for (const [tx, tz, th] of [[-10, -4, 34], [10, -4, 32], [-8, 6, 22], [8, 6, 22], [0, -2, 46]]) {
                const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.3, 3.1, th, 10), cMat);
                tower.position.set(tx, th / 2, tz);
                castleGroup.add(tower);
                const band = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.5, 1.8, 10), cMat);
                band.position.set(tx, th - 0.9, tz);
                castleGroup.add(band);
                const spire = new THREE.Mesh(new THREE.ConeGeometry(3.2, 12.5, 10), roofDarkMat);
                spire.position.set(tx, th + 6.1, tz);
                castleGroup.add(spire);
                const tw = new THREE.Mesh(new THREE.BoxGeometry(1.0, 2.8, 0.4), winGlowMat);
                tw.position.set(tx, th * 0.72, tz + 2.55);
                castleGroup.add(tw);
            }
            for (let ri = 0; ri < 2; ri++) {
                const ring = new THREE.Mesh(
                    new THREE.TorusGeometry(9.5 + ri * 4.5, 0.75 + ri * 0.35, 8, 32),
                    new THREE.MeshBasicMaterial({ color: ri === 0 ? 0xc026d3 : 0x7e22ce, transparent: true, opacity: 0.34 - ri * 0.08, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                ring.rotation.x = Math.PI / 2 + (ri === 0 ? 0.16 : -0.18);
                ring.position.y = 42 + ri * 7;
                castleGroup.add(ring);
                castleRings.push(ring);
            }
            const evilGlow = new THREE.Mesh(
                new THREE.CylinderGeometry(0.9, 2.1, 74, 12, 1, true),
                new THREE.MeshBasicMaterial({ color: 0xc026d3, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
            );
            evilGlow.position.y = 58;
            castleGroup.add(evilGlow);
            castleGroup.position.set(-8, 12, -138);
            zoneGroup.add(trackDyn(castleGroup));
        }

        function buildZoneGeometry(zoneId) {
            activeZoneId = zoneId || "zone1";
            const zCfg = (DQ.ZONES && DQ.ZONES[activeZoneId]) || DQ.ZONES.zone1;
            const rand = mulberry32(20261225 + activeZoneId.charCodeAt(4) * 97);
            clearZoneGroup();

            // ===== Zone 5：終極 5** 魔王城星穹大殿 =====
            if (activeZoneId === "zone5") {
                const abyss = new THREE.Mesh(
                    new THREE.PlaneGeometry(340, 340).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: 0x0c061d })
                );
                abyss.position.y = -18;
                zoneGroup.add(trackDyn(abyss));

                // 空中石橋大道 + 終極魔龍王座圓陣
                for (let iz = 6; iz >= -3; iz--) {
                    for (let ix = -1; ix <= 1; ix++) {
                        const tile = Assets.cloneStatic(P.DUNGEON + "floor_tile_large.gltf", { castShadow: false });
                        if (!tile) continue;
                        tile.position.set(ix * 4.02, 0.42, iz * 4.02);
                        zoneGroup.add(tile);
                    }
                }
                for (let iz = -4; iz >= -12; iz--) {
                    for (let ix = -5; ix <= 5; ix++) {
                        if (Math.hypot(ix, iz + 8.5) > 5.4) continue;
                        const tile = Assets.cloneStatic(P.DUNGEON + "floor_tile_large.gltf", { castShadow: false });
                        if (!tile) continue;
                        tile.position.set(ix * 4.02, 0.42, iz * 4.02);
                        zoneGroup.add(tile);
                    }
                }
                // 石橋火炬＋紅旗
                for (let z = 20; z >= -12; z -= 8) {
                    for (const side of [-5.8, 5.8]) {
                        placeProp(P.DUNGEON + "pillar_decorated.gltf", side, z, 4.6, 0, 0, 0.7);
                        placeProp(P.DUNGEON + "torch_lit.gltf", side, z + 1.2, 2.2, 0, 0, 0);
                        placeProp(P.DUNGEON + "banner_patternA_red.gltf", side * 0.85, z - 0.6, 3.6, 0, 0, 0);
                    }
                }
                // 圓形大殿環列石拱牆與巨柱
                for (let i = 0; i < 12; i++) {
                    const ang = (i / 12) * Math.PI * 2;
                    if (Math.abs(Math.sin(ang + Math.PI / 2)) < 0.25 && Math.cos(ang) > 0) continue;
                    const wx = Math.cos(ang) * 20;
                    const wz = -34 + Math.sin(ang) * 20;
                    placeProp(P.DUNGEON + "pillar_decorated.gltf", wx, wz, 7.2, -ang, 0, 1.0);
                    if (i % 2 === 0) {
                        placeProp(P.DUNGEON + "wall_arched.gltf", wx, wz, 5.4, -ang + Math.PI / 2, 0, 0);
                    }
                }
                // 頭頂雙層巨型災厄光環
                for (let ri = 0; ri < 2; ri++) {
                    const ring = new THREE.Mesh(
                        new THREE.TorusGeometry(22 + ri * 7, 1.1, 8, 40),
                        new THREE.MeshBasicMaterial({ color: ri === 0 ? 0xd946ef : 0x7e22ce, transparent: true, opacity: 0.42 - ri * 0.1, blending: THREE.AdditiveBlending, depthWrite: false })
                    );
                    ring.rotation.x = Math.PI / 2 + (ri === 0 ? 0.1 : -0.12);
                    ring.position.set(0, 26 + ri * 6, -34);
                    zoneGroup.add(trackDyn(ring));
                    castleRings.push(ring);
                }
                // 熔岩護城河紅橙火光映照與火山口輝光
                [[0, -20], [0, 28], [-24, 4], [24, 4]].forEach(([lx, lz]) => {
                    const lp = new THREE.PointLight(0xff4500, 2.3, 34, 1.5);
                    lp.position.set(lx, 2.5, lz);
                    zoneGroup.add(lp);
                    lanterns.push(lp);
                    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
                    sp.position.set(lx, 0.9, lz);
                    sp.scale.set(6.5, 4.2, 1);
                    zoneGroup.add(sp);
                });
                buildWeather(zCfg.weather);
                pointsOfInterest.push(
                    { x: 0, z: 22, r: 6.5, title: "🏰 終極 5** 魔王城", sub: "擊敗守門暗影騎士，直面三階段「終極 DSE 魔龍」！" }
                );
                return;
            }

            // ===== Zone 1–4：連續起伏 PBR 貼圖地形 =====
            const segs = 110;
            const tGeo = new THREE.PlaneGeometry(CFG.WORLD.SIZE, CFG.WORLD.SIZE, segs, segs);
            tGeo.rotateX(-Math.PI / 2);
            const pos = tGeo.attributes.position;
            const colors = new Float32Array(pos.count * 3);
            const c1 = new THREE.Color(zCfg.terrain.c1);
            const c2 = new THREE.Color(zCfg.terrain.c2);
            const cPath = new THREE.Color(zCfg.terrain.path);
            const cBank = new THREE.Color(zCfg.terrain.bank);
            const cCliff = new THREE.Color(zCfg.terrain.cliff);
            const tmp = new THREE.Color();

            for (let i = 0; i < pos.count; i++) {
                const x = pos.getX(i);
                const z = pos.getZ(i);
                const y = getTerrainHeight(x, z);
                pos.setY(i, y);

                const n = 0.5 + 0.5 * Math.sin(x * 0.08 + Math.cos(z * 0.075) * 1.5);
                tmp.copy(c1).lerp(c2, n);

                if (activeZoneId === "zone1") {
                    const pd = getPathDist(x, z);
                    const dVil = Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z);
                    const roadMask = Math.max(
                        pd < 4.2 ? 1 - smoothstep(1.9, 4.2, pd) : 0,
                        dVil < 11.5 ? (1 - smoothstep(5.5, 11.5, dVil)) * 0.72 : 0
                    );
                    tmp.lerp(cPath, roadMask);
                    const dStream = Math.abs(z - getStreamZ(x));
                    if (dStream < 5.8) tmp.lerp(cBank, (1 - smoothstep(2.3, 5.8, dStream)) * 0.85);
                } else if (activeZoneId === "zone2") {
                    const dOasis = Math.hypot(x + 34, z - 22);
                    if (dOasis < 14.5) tmp.lerp(cBank, (1 - smoothstep(7.5, 14.5, dOasis)) * 0.82);
                    const dCol = Math.hypot(x, z - 4);
                    if (dCol < 16.5) tmp.lerp(cPath, (1 - smoothstep(11.5, 16.5, dCol)) * 0.75);
                } else if (activeZoneId === "zone3") {
                    const dLake = Math.hypot((x - 4) / 19, (z - 2) / 15);
                    if (dLake < 1.25 && dLake > 0.82) tmp.lerp(cBank, (1 - smoothstep(0.95, 1.25, dLake)) * 0.7);
                } else if (activeZoneId === "zone4") {
                    const dC = Math.hypot(x, z - 4);
                    if (dC > 18.0 && dC < 32.5) tmp.lerp(cBank, 0.75);
                    else if (dC <= 18.0) tmp.lerp(cPath, 0.45);
                }

                const rad = Math.hypot(x, z);
                if (rad > 66 || y > 5.0) tmp.lerp(cCliff, Math.max(smoothstep(66, 78, rad), smoothstep(4.4, 8.2, y)));

                colors[i * 3] = tmp.r;
                colors[i * 3 + 1] = tmp.g;
                colors[i * 3 + 2] = tmp.b;
            }
            tGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
            tGeo.computeVertexNormals();

            const terrain = new THREE.Mesh(
                tGeo,
                new THREE.MeshStandardMaterial({
                    vertexColors: true,
                    map: procTex.grassMap,
                    normalMap: procTex.grassNormal,
                    normalScale: new THREE.Vector2(0.7, 0.7),
                    roughness: 0.9,
                    metalness: 0.0,
                    envMapIntensity: 0.5
                })
            );
            terrain.receiveShadow = true;
            zoneGroup.add(trackDyn(terrain));

            const waterMat = new THREE.MeshStandardMaterial({
                color: zCfg.water.color,
                normalMap: procTex.waterNormal,
                normalScale: new THREE.Vector2(0.55, 0.55),
                roughness: zCfg.biome === "volcano" ? 0.35 : zCfg.biome === "snow" ? 0.1 : 0.14,
                metalness: zCfg.biome === "volcano" ? 0.05 : zCfg.biome === "snow" ? 0.32 : 0.25,
                emissive: zCfg.water.emissive,
                emissiveIntensity: zCfg.water.emissiveInt,
                transparent: zCfg.water.opacity < 0.99,
                opacity: zCfg.water.opacity
            });

            // 依各王國獨立水體／熔岩地貌建造
            if (activeZoneId === "zone1") {
                const wGeo = new THREE.PlaneGeometry(CFG.WORLD.SIZE, 14.0, 72, 6);
                wGeo.rotateX(-Math.PI / 2);
                const wPos = wGeo.attributes.position;
                for (let i = 0; i < wPos.count; i++) {
                    const x = wPos.getX(i);
                    wPos.setZ(i, getStreamZ(x) + wPos.getZ(i));
                    wPos.setY(i, -0.32);
                }
                wGeo.computeVertexNormals();
                zoneGroup.add(trackDyn(new THREE.Mesh(wGeo, waterMat)));
                buildBridge(getStreamZ(0));
            } else if (activeZoneId === "zone2") {
                // 西南綠洲圓池
                const oasis = new THREE.Mesh(new THREE.CircleGeometry(10.5, 32).rotateX(-Math.PI / 2), waterMat);
                oasis.position.set(-34, -0.25, 22);
                zoneGroup.add(trackDyn(oasis));
            } else if (activeZoneId === "zone3") {
                // 中央巨型冰晶結冰湖
                const lake = new THREE.Mesh(new THREE.CircleGeometry(1.0, 40).rotateX(-Math.PI / 2), waterMat);
                lake.scale.set(19, 1, 15);
                lake.position.set(4, 0.22, 2);
                zoneGroup.add(trackDyn(lake));
            } else if (activeZoneId === "zone4") {
                // 環形熾熱熔岩護城河
                const lavaRing = new THREE.Mesh(new THREE.RingGeometry(18.0, 32.0, 48, 4).rotateX(-Math.PI / 2), waterMat);
                lavaRing.position.set(0, -0.65, 4);
                zoneGroup.add(trackDyn(lavaRing));
            }

            buildShrine(zCfg);

            // 遠景環形山脈
            const mRingGeo = new THREE.RingGeometry(138, 215, 96, 10);
            mRingGeo.rotateX(-Math.PI / 2);
            const mrPos = mRingGeo.attributes.position;
            const mrCols = new Float32Array(mrPos.count * 3);
            const cMB = new THREE.Color(zCfg.terrain.cliff);
            const cMT = new THREE.Color(zCfg.biome === "snow" ? 0xf8fafc : zCfg.biome === "desert" ? 0xdba96b : zCfg.biome === "volcano" ? 0x7c2d12 : 0xeef5fc);
            for (let i = 0; i < mrPos.count; i++) {
                const x = mrPos.getX(i), z = mrPos.getZ(i);
                const r = Math.hypot(x, z), ang = Math.atan2(z, x);
                const profile = Math.sin(((r - 138) / 77) * Math.PI);
                const ridge = Math.abs(Math.sin(ang * 3 + 0.4)) * 14 + Math.abs(Math.cos(ang * 7 - 0.8)) * 9;
                const y = Math.max(0, profile * (10 + ridge) - 2);
                mrPos.setY(i, y);
                tmp.copy(cMB).lerp(cMT, smoothstep(12, 26, y));
                mrCols[i * 3] = tmp.r; mrCols[i * 3 + 1] = tmp.g; mrCols[i * 3 + 2] = tmp.b;
            }
            mRingGeo.setAttribute("color", new THREE.BufferAttribute(mrCols, 3));
            mRingGeo.computeVertexNormals();
            zoneGroup.add(trackDyn(new THREE.Mesh(mRingGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96 }))));

            // 生態物件
            const bz = getStreamZ(0);
            function spawnZoneAnimals(list) {
                list.forEach(([url, x, z, h, speed]) => {
                    const rig = Assets.cloneSkinned(url);
                    if (!rig) return;
                    const root = Assets.normalizeToGround(rig.scene, h, 0);
                    root.position.set(x, getWalkableHeight(x, z), z);
                    zoneGroup.add(root);
                    const mixer = rig.animations.length ? new THREE.AnimationMixer(rig.scene) : null;
                    const idle = rig.animations.find((c) => c.name === "idle") || rig.animations[0];
                    if (mixer && idle) mixer.clipAction(idle).play();
                    animals.push({ root, mixer, homeX: x, homeZ: z, x, z, yaw: rand() * Math.PI * 2, timer: 2, targetX: x, targetZ: z, speed });
                });
            }

            if (activeZoneId === "zone1") {
                for (let x = -56; x <= 56; x += 6.5) {
                    if (Math.abs(x) < 4.5) continue;
                    const side = rand() > 0.5 ? 1 : -1;
                    placeProp(rand() > 0.45 ? P.NATURE + "Pebble_Round_1.gltf" : P.NATURE + "Rock_Medium_1.gltf", x + (rand() - 0.5) * 2.5, getStreamZ(x) + side * (3.6 + rand() * 1.4), rand() > 0.45 ? 0.42 : 0.95, rand() * Math.PI * 2, -0.08, 0);
                }
                for (let z = 6; z >= -44; z -= 4.2) {
                    if (Math.abs(z - bz) < 6.4) continue;
                    const curveX = z > -24 ? Math.sin((z + 24) * 0.06) * 2.2 : 0;
                    placeProp(rand() > 0.4 ? P.NATURE + "RockPath_Round_Wide.gltf" : P.NATURE + "RockPath_Round_Small_1.gltf", curveX + (rand() - 0.5) * 0.6, z, 0.14, rand() * Math.PI * 2, 0.02, 0, { castShadow: false });
                }
                for (let ix = -2; ix <= 2; ix++) {
                    for (let iz = -2; iz <= 2; iz++) {
                        if (Math.hypot(ix, iz) > 2.2) continue;
                        const tile = Assets.cloneStatic(P.TOWN + "Floor_UnevenBrick.gltf", { castShadow: false });
                        if (tile) { tile.position.set(ix * 2.02, getTerrainHeight(ix * 2.02, 14 + iz * 2.02) + 0.03, 14 + iz * 2.02); zoneGroup.add(tile); }
                    }
                }
                function buildCottage(cx, cz, rotY) {
                    const house = new THREE.Group();
                    [
                        ["Wall_Plaster_Door_Flat.gltf", -1, 2, 0], ["Wall_Plaster_Window_Wide_Flat.gltf", 1, 2, 0],
                        ["Wall_Plaster_WoodGrid.gltf", -1, -2, Math.PI], ["Wall_Plaster_Window_Wide_Flat.gltf", 1, -2, Math.PI],
                        ["Wall_Plaster_Window_Wide_Flat.gltf", -2, -1, -Math.PI / 2], ["Wall_Plaster_Straight.gltf", -2, 1, -Math.PI / 2],
                        ["Wall_Plaster_WoodGrid.gltf", 2, -1, Math.PI / 2], ["Wall_Plaster_Window_Wide_Flat.gltf", 2, 1, Math.PI / 2]
                    ].forEach(([f, x, z, ry]) => {
                        const m = Assets.cloneStatic(P.TOWN + f);
                        if (m) { m.position.set(x, 0, z); m.rotation.y = ry; house.add(m); }
                    });
                    const door = Assets.cloneStatic(P.TOWN + "Door_1_Flat.gltf"); if (door) { door.position.set(-1.5, 0, 2.02); house.add(door); }
                    const roof = Assets.cloneStatic(P.TOWN + "Roof_RoundTiles_4x4.gltf"); if (roof) { roof.position.set(0, 3.05, 0); house.add(roof); }
                    const ch = Assets.cloneStatic(P.TOWN + "Prop_Chimney.gltf"); if (ch) { ch.position.set(1.15, 3.8, -0.8); house.add(ch); }
                    const vn = Assets.cloneStatic(P.TOWN + "Prop_Vine1.gltf"); if (vn) { vn.position.set(1.2, 0.2, 2.18); house.add(vn); }
                    house.rotation.y = rotY; house.scale.setScalar(1.08);
                    house.position.set(cx, getTerrainHeight(cx, cz) - 0.14, cz);
                    zoneGroup.add(house); addCollider(cx, cz, 3.15);
                    occluderMeshes.push({ root: house, x: cx, z: cz, r: 3.5 });
                }
                buildCottage(-13.0, 19.5, 0.52); buildCottage(-13.8, 6.2, 1.38); buildCottage(12.6, 21.6, -0.6);
                placeProp(P.TOWN + "Prop_Wagon.gltf", 7.8, 17.5, 1.95, -0.68, 0, 1.75);
                placeProp(P.DUNGEON + "barrel_large_decorated.gltf", -8.2, 12.6, 1.15, 0.3, 0, 0.65);
                placeProp(P.DUNGEON + "crates_stacked.gltf", 7.6, 12.2, 1.65, 0.4, 0, 0.95);
                placeProp(P.DUNGEON + "sword_shield_gold.gltf", -6.2, 16.2, 2.25, 0.55, 0.55, 0.95);
                placeProp(P.DUNGEON + "pillar_decorated.gltf", -6.2, 16.2, 0.85, 0, 0, 1.0);

                campfirePos = new THREE.Vector3(-4.2, getTerrainHeight(-4.2, 6.4), 6.4);
                for (let i = 0; i < 6; i++) {
                    const a = (i / 6) * Math.PI * 2;
                    placeProp(P.NATURE + "Pebble_Round_2.gltf", campfirePos.x + Math.cos(a) * 0.68, campfirePos.z + Math.sin(a) * 0.68, 0.32, a, 0, 0);
                }
                addCollider(campfirePos.x, campfirePos.z, 0.9);
                fireLight = new THREE.PointLight(0xff9b3e, 2.6, 15, 1.4);
                fireLight.position.set(campfirePos.x, campfirePos.y + 1.35, campfirePos.z);
                zoneGroup.add(fireLight);
                for (let k = 0; k < 2; k++) {
                    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, transparent: true, opacity: k === 0 ? 0.95 : 0.62, blending: THREE.AdditiveBlending, depthWrite: false }));
                    sp.position.set(campfirePos.x, campfirePos.y + 0.62 + k * 0.25, campfirePos.z);
                    sp.scale.set(1.25 + k * 0.45, 1.45 + k * 0.55, 1);
                    zoneGroup.add(sp); fireSprites.push(sp);
                }
                [[-3.8, 2.5], [3.8, 2.5], [-4.2, -14.5], [4.2, -14.5], [-3.8, -33.5], [3.8, -33.5]].forEach(([lx, lz]) => {
                    placeProp(P.DUNGEON + "column.gltf", lx, lz, 2.25, 0, 0, 0.72);
                    const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
                    fl.position.set(lx, getTerrainHeight(lx, lz) + 2.48, lz); fl.scale.set(0.72, 0.85, 1);
                    zoneGroup.add(fl); fireSprites.push(fl);
                    const pt = new THREE.PointLight(0xffb85c, 1.1, 12, 1.6);
                    pt.position.set(lx, getTerrainHeight(lx, lz) + 2.68, lz); zoneGroup.add(pt); lanterns.push(pt);
                });
                buildDistantCastle();
                const treeUrls = [P.NATURE + "CommonTree_1.gltf", P.NATURE + "CommonTree_2.gltf", P.NATURE + "CommonTree_3.gltf", P.NATURE + "TwistedTree_1.gltf", P.NATURE + "TwistedTree_2.gltf", P.NATURE + "Pine_1.gltf", P.NATURE + "Pine_2.gltf"];
                for (let i = 0; i < 58; i++) {
                    const x = (rand() - 0.5) * 140, z = (rand() - 0.5) * 140;
                    if (Math.hypot(x, z) > 72 || Math.hypot(x, z - 14) < 17.5 || Math.hypot(x - 20, z - 4) < 9.5 || Math.hypot(x, z + 56) < 13.8 || getPathDist(x, z) < 5.4 || Math.abs(z - getStreamZ(x)) < 6.0) continue;
                    placeProp(treeUrls[Math.floor(rand() * treeUrls.length)], x, z, 6.2 + rand() * 4.2, rand() * Math.PI * 2, -0.22, 0.78);
                }
                for (let i = 0; i < 24; i++) {
                    const x = (rand() - 0.5) * 142, z = (rand() - 0.5) * 142;
                    if (Math.hypot(x, z) > 72 || Math.hypot(x, z - 14) < 17.5 || getPathDist(x, z) < 5.4 || Math.abs(z - getStreamZ(x)) < 6.0) continue;
                    const h = 1.4 + rand() * 2.2;
                    placeProp(P.NATURE + `Rock_Medium_${1 + (i % 3)}.gltf`, x, z, h, rand() * Math.PI * 2, -0.18, h * 0.58);
                }
                for (let i = 0; i < 42; i++) {
                    const x = (rand() - 0.5) * 124, z = (rand() - 0.5) * 124;
                    if (Math.hypot(x, z) > 68 || Math.hypot(x, z - 14) < 16 || getPathDist(x, z) < 4.5 || Math.abs(z - getStreamZ(x)) < 5.5) continue;
                    placeProp(rand() > 0.45 ? P.NATURE + "Bush_Common_Flowers.gltf" : P.NATURE + "Bush_Common.gltf", x, z, 1.15 + rand() * 0.5, rand() * Math.PI * 2, -0.06, 0);
                }
                spawnZoneAnimals([
                    [P.CHAR + "animal-deer.glb", -16, -8, 1.9, 3.4], [P.CHAR + "animal-fox.glb", 14, -12, 0.95, 4.5], [P.CHAR + "animal-bunny.glb", 9, -4, 0.65, 4.0]
                ]);
                buildGrass(currentGrassCount);
            } else if (activeZoneId === "zone2") {
                // ===== Zone 2：幾何古代遺跡（西南綠洲營地 + 中央圓形鬥獸場 + 東方太陽神廟大道） =====
                // 西南營地營火與燈柱
                campfirePos = new THREE.Vector3(-34.5, getTerrainHeight(-34.5, 32), 32);
                fireLight = new THREE.PointLight(0xffb347, 2.5, 16, 1.4);
                fireLight.position.set(campfirePos.x, campfirePos.y + 1.4, campfirePos.z);
                zoneGroup.add(fireLight);
                const cfSp = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false }));
                cfSp.position.set(campfirePos.x, campfirePos.y + 0.72, campfirePos.z); cfSp.scale.set(1.35, 1.5, 1);
                zoneGroup.add(cfSp); fireSprites.push(cfSp);

                // 中央圓形鬥獸場 (0, 4)
                for (let ix = -2; ix <= 2; ix++) {
                    for (let iz = -2; iz <= 2; iz++) {
                        if (Math.hypot(ix, iz) > 2.35) continue;
                        const tile = Assets.cloneStatic(P.DUNGEON + "floor_tile_large.gltf", { castShadow: false });
                        if (tile) { tile.position.set(ix * 4.02, getTerrainHeight(ix * 4.02, 4 + iz * 4.02) + 0.04, 4 + iz * 4.02); zoneGroup.add(tile); }
                    }
                }
                for (let i = 0; i < 10; i++) {
                    const ang = (i / 10) * Math.PI * 2;
                    // 留出東北與西南入口
                    if (Math.abs(Math.sin(ang - 0.55)) < 0.25 && Math.cos(ang - 0.55) > 0) continue;
                    if (Math.abs(Math.sin(ang + 2.55)) < 0.25 && Math.cos(ang + 2.55) > 0) continue;
                    const px = Math.cos(ang) * 14.5, pz = 4 + Math.sin(ang) * 14.5;
                    placeProp(i % 2 === 0 ? P.DUNGEON + "pillar_decorated.gltf" : P.DUNGEON + "wall_broken.gltf", px, pz, i % 2 === 0 ? 5.6 : 3.8, -ang + Math.PI / 2, -0.08, 1.15);
                    if (i % 2 === 0) placeProp(P.DUNGEON + "torch_lit.gltf", px * 0.88, 4 + Math.sin(ang) * 12.6, 2.2, 0, 0, 0);
                    if (i === 1 || i === 6) placeProp(P.DUNGEON + "banner_patternA_yellow.gltf", px * 0.9, 4 + Math.sin(ang) * 13.0, 3.6, -ang, 0, 0);
                }
                placeProp(P.DUNGEON + "rubble_large.gltf", -19, 14, 1.8, 0.7, -0.1, 1.1);
                placeProp(P.DUNGEON + "rubble_large.gltf", 16, 18, 2.1, -0.5, -0.1, 1.2);

                // 通往東方太陽神廟 (50, -22) 的雙列柱廊大道
                for (let k = 0; k < 4; k++) {
                    const cx = 24 + k * 6.5, cz = -6 - k * 3.8;
                    for (const side of [-4.2, 4.2]) {
                        const ox = side * 0.52, oz = side * 0.85;
                        placeProp(P.DUNGEON + "column.gltf", cx + ox, cz + oz, 4.0, 0, 0, 0.58);
                        if (k % 2 === 0) placeProp(P.DUNGEON + "torch_lit.gltf", cx + ox * 0.82, cz + oz * 0.82, 2.2, 0, 0, 0);
                    }
                }
                // 沙漠枯木與岩堆（避開綠洲、鬥獸場與神廟）
                const dTrees = [P.NATURE + "DeadTree_1.gltf", P.NATURE + "DeadTree_2.gltf", P.NATURE + "TwistedTree_1.gltf"];
                for (let i = 0; i < 34; i++) {
                    const x = (rand() - 0.5) * 136, z = (rand() - 0.5) * 136;
                    if (Math.hypot(x, z) > 70 || Math.hypot(x + 34, z - 22) < 12 || Math.hypot(x + 38, z - 34) < 10 || Math.hypot(x, z - 4) < 19 || Math.hypot(x - 50, z + 22) < 16) continue;
                    placeProp(dTrees[Math.floor(rand() * dTrees.length)], x, z, 5.4 + rand() * 3.2, rand() * Math.PI * 2, -0.2, 0.72);
                }
                // 綠洲畔點綴數棵扭曲樹
                [[-44, 18], [-25, 16], [-38, 13]].forEach(([ox, oz]) => placeProp(P.NATURE + "TwistedTree_1.gltf", ox, oz, 6.2, rand() * Math.PI * 2, -0.15, 0.75));
                for (let i = 0; i < 24; i++) {
                    const x = (rand() - 0.5) * 138, z = (rand() - 0.5) * 138;
                    if (Math.hypot(x, z) > 70 || Math.hypot(x, z - 4) < 18 || Math.hypot(x + 34, z - 22) < 11) continue;
                    const h = 1.6 + rand() * 2.5;
                    placeProp(P.NATURE + `Rock_Medium_${1 + (i % 3)}.gltf`, x, z, h, rand() * Math.PI * 2, -0.18, h * 0.55);
                }
                spawnZoneAnimals([
                    [P.CHAR + "animal-eagle.glb", -14, -18, 1.5, 4.2], [P.CHAR + "animal-crab.glb", -27, 25, 0.85, 3.2]
                ]);
                // 熔岩護城河紅橙火光映照與火山口輝光
                [[0, -20], [0, 28], [-24, 4], [24, 4]].forEach(([lx, lz]) => {
                    const lp = new THREE.PointLight(0xff4500, 2.3, 34, 1.5);
                    lp.position.set(lx, 2.5, lz);
                    zoneGroup.add(lp);
                    lanterns.push(lp);
                    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
                    sp.position.set(lx, 0.9, lz);
                    sp.scale.set(6.5, 4.2, 1);
                    zoneGroup.add(sp);
                });
                buildWeather(zCfg.weather);
            } else if (activeZoneId === "zone3") {
                // ===== Zone 3：三角與函數雪山（東南木營 + 中央冰晶湖泊 + 雙線雪道登西北極光峰） =====
                // 東南雪山木營（道具靠側邊放置，保持出生點 (34, 30) 背後鏡頭開闊無遮擋）
                campfirePos = new THREE.Vector3(38.0, getTerrainHeight(38.0, 27.5), 27.5);
                fireLight = new THREE.PointLight(0xff9b3e, 2.7, 17, 1.35);
                fireLight.position.set(campfirePos.x, campfirePos.y + 1.4, campfirePos.z);
                zoneGroup.add(fireLight);
                const cfSp3 = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, transparent: true, opacity: 0.94, blending: THREE.AdditiveBlending, depthWrite: false }));
                cfSp3.position.set(campfirePos.x, campfirePos.y + 0.72, campfirePos.z); cfSp3.scale.set(1.35, 1.5, 1);
                zoneGroup.add(cfSp3); fireSprites.push(cfSp3);
                placeProp(P.DUNGEON + "crates_stacked.gltf", 41.5, 25.0, 1.6, 0.4, 0, 0.95);
                placeProp(P.DUNGEON + "barrel_large_decorated.gltf", 41.0, 22.8, 1.15, 0.2, 0, 0.65);
                for (let fi = 0; fi < 3; fi++) placeProp(P.TOWN + "Prop_WoodenFence_Single.gltf", 38 + fi * 3.0, 29.5, 1.25, 0.2, 0, 0.8);
                pointsOfInterest.push(
                    { x: 4, z: 2, r: 14, title: "❄️ 冰晶鏡湖", sub: "湖面已完全結冰，可安心步行滑行！湖心雪島藏有秘寶箱！" }
                );

                // 冰湖中心小雪島 (4, 2) 的冰晶紀念柱
                placeProp(P.DUNGEON + "pillar_decorated.gltf", 4, -0.5, 4.4, 0, 0, 0.75);
                placeProp(P.DUNGEON + "torch_lit.gltf", 6.2, 1.5, 2.1, 0, 0, 0);

                // 雙線火炬雪道引導登上西北極光峰 (-44, -40)
                [[-10, -8], [-22, -20], [-30, -28], [16, -12], [2, -26], [-20, -34]].forEach(([tx, tz], idx) => {
                    placeProp(P.DUNGEON + "column.gltf", tx, tz, 2.6, 0, 0, 0.45);
                    placeProp(P.DUNGEON + "torch_lit.gltf", tx + 0.8, tz + 0.6, 2.1, 0, 0, 0);
                    if (idx % 2 === 0) placeProp(P.DUNGEON + "banner_patternA_blue.gltf", tx - 1.2, tz, 3.4, 0.6, 0, 0);
                });
                // 茂密雪松林
                const pines = [P.NATURE + "Pine_1.gltf", P.NATURE + "Pine_2.gltf", P.NATURE + "Pine_3.gltf", P.NATURE + "Pine_4.gltf"];
                for (let i = 0; i < 64; i++) {
                    const x = (rand() - 0.5) * 140, z = (rand() - 0.5) * 140;
                    if (Math.hypot(x, z) > 72) continue;
                    if (Math.hypot((x - 4) / 21, (z - 2) / 17) < 1.05) continue;
                    if (Math.hypot(x - 34, z - 30) < 13 || Math.hypot(x - 42, z - 38) < 11 || Math.hypot(x + 44, z + 40) < 14) continue;
                    placeProp(pines[Math.floor(rand() * pines.length)], x, z, 6.2 + rand() * 4.4, rand() * Math.PI * 2, -0.22, 0.78);
                }
                for (let i = 0; i < 20; i++) {
                    const x = (rand() - 0.5) * 138, z = (rand() - 0.5) * 138;
                    if (Math.hypot(x, z) > 70 || Math.hypot((x - 4) / 20, (z - 2) / 16) < 1.02) continue;
                    const h = 1.6 + rand() * 2.4;
                    placeProp(P.NATURE + `Rock_Medium_${1 + (i % 3)}.gltf`, x, z, h, rand() * Math.PI * 2, -0.18, h * 0.55);
                }
                spawnZoneAnimals([
                    [P.CHAR + "animal-polar.glb", -24, 18, 1.55, 3.2], [P.CHAR + "animal-penguin.glb", 14, 12, 0.9, 3.6]
                ]);
                // 熔岩護城河紅橙火光映照與火山口輝光
                [[0, -20], [0, 28], [-24, 4], [24, 4]].forEach(([lx, lz]) => {
                    const lp = new THREE.PointLight(0xff4500, 2.3, 34, 1.5);
                    lp.position.set(lx, 2.5, lz);
                    zoneGroup.add(lp);
                    lanterns.push(lp);
                    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
                    sp.position.set(lx, 0.9, lz);
                    sp.scale.set(6.5, 4.2, 1);
                    zoneGroup.add(sp);
                });
                buildWeather(zCfg.weather);
            } else {
                // ===== Zone 4：數列與概率火山（北營地 + 環形熔岩護城河 + 三座石橋 + 中央火山口魔王祭壇） =====
                // 北方石拱迎賓門（框出南方熔岩火山口！）
                placeProp(P.DUNGEON + "wall_arched.gltf", 0, -40, 6.2, 0, -0.1, 0);
                placeProp(P.DUNGEON + "torch_lit.gltf", -3.4, -40.5, 2.5, 0, 0, 0);
                placeProp(P.DUNGEON + "torch_lit.gltf", 3.4, -40.5, 2.5, 0, 0, 0);

                // 3 座熔岩石橋（西、東、南）
                function buildLavaBridge(cx, cz, horizontal) {
                    for (let k = -2; k <= 2; k++) {
                        const tile = Assets.cloneStatic(P.DUNGEON + "floor_tile_large.gltf", { castShadow: false });
                        if (!tile) continue;
                        const bx = horizontal ? cx + k * 3.1 : cx;
                        const bz2 = horizontal ? cz : cz + k * 3.3;
                        tile.position.set(bx, getZone4BridgeHeight(bx, bz2) - 0.12, bz2);
                        tile.scale.set(horizontal ? 0.85 : 1.55, 1.2, horizontal ? 1.55 : 0.88);
                        zoneGroup.add(tile);
                    }
                    const endOffsets = horizontal ? [[-6.8, -3.1], [-6.8, 3.1], [6.8, -3.1], [6.8, 3.1]] : [[-3.1, -7.2], [3.1, -7.2], [-3.1, 7.2], [3.1, 7.2]];
                    endOffsets.forEach(([ox, oz]) => {
                        placeProp(P.DUNGEON + "pillar_decorated.gltf", cx + ox, cz + oz, 4.0, 0, -0.15, 0.55);
                        placeProp(P.DUNGEON + "torch_lit.gltf", cx + ox * 0.92, cz + oz * 0.92, 2.2, 0, 0, 0);
                    });
                    placeProp(P.DUNGEON + "banner_patternA_red.gltf", cx + (horizontal ? -6.5 : 3.2), cz + (horizontal ? 3.2 : -6.5), 3.6, 0, 0, 0);
                }
                buildLavaBridge(-25, 4, true);
                buildLavaBridge(25, 4, true);
                buildLavaBridge(0, 28, false);

                // 中央火山口魔王祭壇 (0, 4)
                for (let ix = -2; ix <= 2; ix++) {
                    for (let iz = -2; iz <= 2; iz++) {
                        if (Math.hypot(ix, iz) > 2.3) continue;
                        const tile = Assets.cloneStatic(P.DUNGEON + "floor_tile_large.gltf", { castShadow: false });
                        if (tile) { tile.position.set(ix * 4.02, 2.75, 4 + iz * 4.02); zoneGroup.add(tile); }
                    }
                }
                for (let i = 0; i < 8; i++) {
                    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
                    const px = Math.cos(ang) * 15.2, pz = 4 + Math.sin(ang) * 15.2;
                    placeProp(i % 2 === 0 ? P.DUNGEON + "wall_cracked.gltf" : P.DUNGEON + "pillar_decorated.gltf", px, pz, 4.8, -ang + Math.PI / 2, 0, 1.0);
                    placeProp(P.DUNGEON + "torch_lit.gltf", Math.cos(ang) * 13.0, 4 + Math.sin(ang) * 13.0, 2.4, 0, 0, 0);
                }

                // 外環枯木與黑曜石岩塊
                const vTrees = [P.NATURE + "DeadTree_1.gltf", P.NATURE + "DeadTree_2.gltf", P.NATURE + "DeadTree_3.gltf"];
                for (let i = 0; i < 34; i++) {
                    const x = (rand() - 0.5) * 138, z = (rand() - 0.5) * 138;
                    const dC = Math.hypot(x, z - 4);
                    if (Math.hypot(x, z) > 72 || dC < 34 || Math.hypot(x, z + 52) < 12 || Math.hypot(x, z - 52) < 14) continue;
                    placeProp(vTrees[Math.floor(rand() * vTrees.length)], x, z, 5.4 + rand() * 3.5, rand() * Math.PI * 2, -0.2, 0.72);
                }
                for (let i = 0; i < 24; i++) {
                    const x = (rand() - 0.5) * 138, z = (rand() - 0.5) * 138;
                    const dC = Math.hypot(x, z - 4);
                    if (Math.hypot(x, z) > 72 || dC < 33 || Math.hypot(x, z + 52) < 11) continue;
                    const h = 1.6 + rand() * 2.6;
                    placeProp(i % 3 === 0 ? P.DUNGEON + "rubble_large.gltf" : P.NATURE + `Rock_Medium_${1 + (i % 3)}.gltf`, x, z, h, rand() * Math.PI * 2, -0.18, h * 0.55);
                }
                // 熔岩護城河紅橙火光映照與火山口輝光
                [[0, -20], [0, 28], [-24, 4], [24, 4]].forEach(([lx, lz]) => {
                    const lp = new THREE.PointLight(0xff4500, 2.3, 34, 1.5);
                    lp.position.set(lx, 2.5, lz);
                    zoneGroup.add(lp);
                    lanterns.push(lp);
                    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
                    sp.position.set(lx, 0.9, lz);
                    sp.scale.set(6.5, 4.2, 1);
                    zoneGroup.add(sp);
                });
                buildWeather(zCfg.weather);
            }

            pointsOfInterest.push(
                { x: zCfg.spawn.x, z: zCfg.spawn.z, r: 6.5, title: `${zCfg.icon} ${zCfg.name}`, sub: `對應 DSE 課題：${zCfg.topicLabel}` }
            );
        }

        async function loadZone(zoneId, onProgress) {
            const target = DQ.ZONES && DQ.ZONES[zoneId] ? zoneId : "zone1";
            const urls = getZoneUrls(target);
            await Assets.preloadList(urls, onProgress);
            buildZoneGeometry(target);
            return DQ.ZONES[target];
        }

        let worldTime = 0;
        let emberAcc = 0;

        function update(dt, playerPos) {
            worldTime += dt;
            if (grassUniforms) grassUniforms.uTime.value = worldTime;
            procTex.waterNormal.offset.x += dt * 0.045;
            procTex.waterNormal.offset.y += dt * 0.018;

            for (let i = 0; i < fireSprites.length; i++) {
                const sp = fireSprites[i];
                const base = i < 2 ? 1.3 + i * 0.45 : 0.72;
                sp.material.opacity = (i === 1 ? 0.56 : 0.88) + Math.sin(worldTime * 13 + i * 1.9) * 0.1;
                sp.scale.set(base, base * (1.1 + Math.sin(worldTime * 15 + i * 2.3) * 0.12), 1);
            }
            if (fireLight && campfirePos) {
                fireLight.intensity = 2.4 + Math.sin(worldTime * 12) * 0.45;
                emberAcc += dt;
                if (emberAcc > 0.16 && playerPos.distanceTo(campfirePos) < 42) {
                    emberAcc = 0;
                    vfx.spawnEmber(new THREE.Vector3(campfirePos.x + (Math.random() - 0.5) * 0.4, campfirePos.y + 0.75, campfirePos.z + (Math.random() - 0.5) * 0.4));
                }
            }
            for (let i = 0; i < lanterns.length; i++) lanterns[i].intensity = 1.0 + Math.sin(worldTime * 7.2 + i * 1.4) * 0.2;
            if (shrineRune) { shrineRune.rotation.z += dt * 0.42; shrineRune.material.opacity = 0.65 + Math.sin(worldTime * 2.6) * 0.2; }
            if (shrineBeam) shrineBeam.material.opacity = 0.2 + Math.sin(worldTime * 1.9) * 0.06;
            for (let i = 0; i < castleRings.length; i++) castleRings[i].rotation.z += dt * (i === 0 ? 0.35 : -0.22);

            if (weatherPts) {
                const pos = weatherPts.geometry.attributes.position;
                const isUp = weatherPts.userData.kind === "ember";
                for (let i = 0; i < pos.count; i++) {
                    let y = pos.getY(i) + (isUp ? 2.6 : -2.2) * dt;
                    if (isUp && y > 26) y = 0.5;
                    if (!isUp && y < 0.2) y = 26;
                    pos.setY(i, y);
                }
                pos.needsUpdate = true;
            }

            for (let i = 0; i < animals.length; i++) {
                const a = animals[i];
                if (a.mixer) a.mixer.update(dt);
                a.timer -= dt;
                if (a.timer <= 0) {
                    a.timer = 3 + Math.random() * 3;
                    const ang = Math.random() * Math.PI * 2;
                    a.targetX = a.homeX + Math.sin(ang) * 5;
                    a.targetZ = a.homeZ + Math.cos(ang) * 5;
                }
                const dx = a.targetX - a.x, dz = a.targetZ - a.z, dist = Math.hypot(dx, dz);
                if (dist > 0.5) {
                    a.x += (dx / dist) * a.speed * 0.35 * dt;
                    a.z += (dz / dist) * a.speed * 0.35 * dt;
                    a.yaw = Math.atan2(dx, dz);
                }
                a.root.position.set(a.x, getTerrainHeight(a.x, a.z), a.z);
                a.root.rotation.y = a.yaw;
            }
        }

        function resolveColliders(pos, radius) {
            if (activeZoneId === "zone5") {
                // 限制於石橋 + 圓形大殿範圍內，不跌落虛空
                const inBridge = Math.abs(pos.x) <= 5.4 && pos.z >= -16 && pos.z <= 26;
                const dArena = Math.hypot(pos.x, pos.z + 34);
                if (!inBridge && dArena > 19.6) {
                    const k = 19.6 / dArena;
                    pos.x *= k;
                    pos.z = -34 + (pos.z + 34) * k;
                }
                return;
            }
            if (activeZoneId === "zone1") {
                // 溪流防走水面空氣牆：須經木橋 (|x| <= 2.75) 過河
                if (Math.abs(pos.x) > 2.75) {
                    const sz = getStreamZ(pos.x);
                    const dS = pos.z - sz;
                    if (Math.abs(dS) < 3.6) {
                        pos.z = sz + (dS >= 0 ? 3.6 : -3.6);
                    }
                }
            }
            if (activeZoneId === "zone2") {
                // 沙漠綠洲圓池防走水面空氣牆
                const ox = pos.x + 34, oz = pos.z - 22;
                const dO = Math.hypot(ox, oz);
                if (dO < 9.2) {
                    const k = 9.2 / Math.max(0.001, dO);
                    pos.x = -34 + (dO > 0.001 ? ox * k : 9.2);
                    pos.z = 22 + (dO > 0.001 ? oz * k : 0);
                }
            }
            if (activeZoneId === "zone4") {
                // 熔岩護城河安全邊界：不在 3 座石橋內就不能踩入熔岩
                const dxC = pos.x, dzC = pos.z - 4;
                const rC = Math.hypot(dxC, dzC);
                if (rC > 18.8 && rC < 31.2) {
                    const onSideBridge = Math.abs(dzC) < 3.1 && Math.abs(dxC) > 17;
                    const onSouthBridge = Math.abs(dxC) < 3.1 && pos.z > 19;
                    if (!onSideBridge && !onSouthBridge) {
                        const targetR = rC < 25.0 ? 18.8 : 31.2;
                        const k = targetR / Math.max(0.001, rC);
                        pos.x = dxC * k;
                        pos.z = 4 + dzC * k;
                    }
                }
            }
            for (let i = 0; i < colliders.length; i++) {
                const c = colliders[i];
                const dx = pos.x - c.x, dz = pos.z - c.z, minDist = radius + c.r;
                const dSq = dx * dx + dz * dz;
                if (dSq < minDist * minDist && dSq > 0.0001) {
                    const d = Math.sqrt(dSq), push = minDist - d;
                    pos.x += (dx / d) * push; pos.z += (dz / d) * push;
                }
            }
            const r = Math.hypot(pos.x, pos.z);
            if (r > CFG.WORLD.PLAY_RADIUS) {
                const k = CFG.WORLD.PLAY_RADIUS / r;
                pos.x *= k; pos.z *= k;
            }
        }

        function findNearestPOI(pos) {
            let best = null, bestD = Infinity;
            for (let i = 0; i < pointsOfInterest.length; i++) {
                const p = pointsOfInterest[i];
                const d = Math.hypot(pos.x - p.x, pos.z - p.z);
                if (d < p.r && d < bestD) { best = p; bestD = d; }
            }
            return best;
        }

        buildZoneGeometry("zone1");

        function getMinimapMeta() {
            const zCfg = (DQ.ZONES && DQ.ZONES[activeZoneId]) || DQ.ZONES.zone1;
            if (activeZoneId === "zone2") return { kind: "oasis", oasis: zCfg.oasis, colosseum: zCfg.colosseum };
            if (activeZoneId === "zone3") return { kind: "ice_lake", lake: zCfg.lake };
            if (activeZoneId === "zone4") return { kind: "lava_moat", caldera: zCfg.caldera };
            if (activeZoneId === "zone5") return { kind: "void" };
            return { kind: "stream" };
        }

        return {
            getTerrainHeight,
            getWalkableHeight,
            getStreamZ,
            addCollider,
            resolveColliders,
            findNearestPOI,
            buildGrass,
            loadZone,
            update,
            getCurrentZone: () => activeZoneId,
            getMinimapMeta,
            getOccluders: () => occluderMeshes,
            get colliders() { return colliders; },
            get pointsOfInterest() { return pointsOfInterest; }
        };
    }

    DQ.World = {
        getRequiredUrls,
        getZoneUrls,
        createWorld,
        getTerrainHeight,
        getWalkableHeight
    };
})();
