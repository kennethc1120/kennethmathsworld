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

    function getTerrainHeight(x, z) {
        if (activeZoneId === "zone5") {
            return 0.5;
        }
        let h =
            Math.sin(x * 0.042) * Math.cos(z * 0.038) * 1.15 +
            Math.sin((x + z * 0.7) * 0.024) * 0.75 +
            0.35;

        const dVil = Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z);
        h = h + (0.6 - h) * (1 - smoothstep(11, 22, dVil));

        const dTrain = Math.hypot(x - CFG.WORLD.TRAINING_POS.x, z - CFG.WORLD.TRAINING_POS.z);
        h = h + (0.55 - h) * (1 - smoothstep(7.5, 14, dTrain));

        const shr = (DQ.ZONES && DQ.ZONES[activeZoneId] && DQ.ZONES[activeZoneId].shrinePos) || CFG.WORLD.SHRINE_POS;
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
        const bz = getStreamZ(0);
        if (Math.abs(x) < 3.0 && Math.abs(z - bz) < 6.5) {
            const t = 1 - Math.pow((z - bz) / 6.5, 2);
            return Math.max(th, 0.65 + Math.max(0, t) * 0.28);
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
        if (zoneId === "zone2" || zoneId === "zone4") {
            zExtras.push(P.NATURE + "DeadTree_1.gltf", P.NATURE + "DeadTree_2.gltf", P.NATURE + "TwistedTree_1.gltf");
        }
        if (zoneId === "zone3") {
            zExtras.push(P.NATURE + "Pine_1.gltf", P.NATURE + "Pine_2.gltf", P.NATURE + "DeadTree_1.gltf");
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
        let currentGrassCount = CFG.QUALITY_PRESETS[CFG.DEFAULT_QUALITY].grassCount;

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
            if (colliderR && colliderR > 0) addCollider(x, z, colliderR);
            return g;
        }

        function clearZoneGroup() {
            while (zoneGroup.children.length > 0) {
                const c = zoneGroup.children.pop();
                if (c === grassMesh) grassMesh = null;
            }
            colliders = [];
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
            zoneGroup.add(weatherPts);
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
            const sy = getTerrainHeight(sx, sz);

            for (let ix = -1; ix <= 1; ix++) {
                for (let iz = -1; iz <= 1; iz++) {
                    const tile = Assets.cloneStatic(P.DUNGEON + "floor_tile_large.gltf", { castShadow: false });
                    if (!tile) continue;
                    tile.position.set(sx + ix * 4.02, sy - 0.02, sz + iz * 4.02);
                    zoneGroup.add(tile);
                }
            }
            placeProp(P.DUNGEON + "stairs_wide.gltf", sx, sz + 8.6, 2.35, 0, -1.25, 0);

            for (let i = 0; i < 6; i++) {
                const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
                const px = sx + Math.cos(ang) * 7.8;
                const pz = sz + Math.sin(ang) * 7.8;
                placeProp(P.DUNGEON + "pillar_decorated.gltf", px, pz, 5.8, -ang, 0, 0.85);
                if (i === 1 || i === 4) {
                    placeProp(P.DUNGEON + (zCfg.banner || "banner_patternA_blue.gltf"), px * 0.82, pz - 1.1, 3.6, 0, 0, 0);
                }
            }
            placeProp(P.DUNGEON + "sword_shield_gold.gltf", sx, sz - 2.2, 4.2, 0, 0.4, 1.15);

            const beamCol = zCfg.biome === "desert" ? 0xfbbf24 : zCfg.biome === "volcano" ? 0xff5a1f : zCfg.biome === "citadel" ? 0xd946ef : 0x38e8ff;
            shrineBeam = new THREE.Mesh(
                new THREE.CylinderGeometry(1.05, 2.1, 68, 20, 1, true),
                new THREE.MeshBasicMaterial({ color: beamCol, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
            );
            shrineBeam.position.set(sx, sy + 34, sz - 2.2);
            zoneGroup.add(shrineBeam);

            const runeGeo = new THREE.RingGeometry(2.6, 3.18, 40).rotateX(-Math.PI / 2);
            shrineRune = new THREE.Mesh(
                runeGeo,
                new THREE.MeshBasicMaterial({ color: beamCol, transparent: true, opacity: 0.82, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
            );
            shrineRune.position.set(sx, sy + 0.35, sz - 2.2);
            zoneGroup.add(shrineRune);

            const shrLight = new THREE.PointLight(beamCol, 2.4, 22, 1.3);
            shrLight.position.set(sx, sy + 4.4, sz - 1.4);
            zoneGroup.add(shrLight);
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
            zoneGroup.add(castleGroup);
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
                zoneGroup.add(abyss);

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
                    zoneGroup.add(ring);
                    castleRings.push(ring);
                }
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

                const pd = getPathDist(x, z);
                const dVil = Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z);
                const roadMask = Math.max(
                    pd < 4.2 ? 1 - smoothstep(1.9, 4.2, pd) : 0,
                    activeZoneId === "zone1" && dVil < 11.5 ? (1 - smoothstep(5.5, 11.5, dVil)) * 0.72 : 0
                );
                tmp.lerp(cPath, roadMask);

                const dStream = Math.abs(z - getStreamZ(x));
                if (dStream < 5.8) tmp.lerp(cBank, (1 - smoothstep(2.3, 5.8, dStream)) * 0.85);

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
            zoneGroup.add(terrain);

            // 動態流動液體（青藍小溪 / 綠洲水 / 冰湖 / 熔岩河）
            const wGeo = new THREE.PlaneGeometry(CFG.WORLD.SIZE, 14.0, 72, 6);
            wGeo.rotateX(-Math.PI / 2);
            const wPos = wGeo.attributes.position;
            for (let i = 0; i < wPos.count; i++) {
                const x = wPos.getX(i);
                wPos.setZ(i, getStreamZ(x) + wPos.getZ(i));
                wPos.setY(i, -0.32);
            }
            wGeo.computeVertexNormals();
            const waterMat = new THREE.MeshStandardMaterial({
                color: zCfg.water.color,
                normalMap: procTex.waterNormal,
                normalScale: new THREE.Vector2(0.55, 0.55),
                roughness: zCfg.biome === "volcano" ? 0.35 : 0.14,
                metalness: zCfg.biome === "volcano" ? 0.05 : 0.25,
                emissive: zCfg.water.emissive,
                emissiveIntensity: zCfg.water.emissiveInt,
                transparent: zCfg.water.opacity < 0.99,
                opacity: zCfg.water.opacity
            });
            zoneGroup.add(new THREE.Mesh(wGeo, waterMat));

            const bz = getStreamZ(0);
            buildBridge(bz);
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
            zoneGroup.add(new THREE.Mesh(mRingGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96 })));

            // 生態物件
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
                    placeProp(P.DUNGEON + "column.gltf", lx, lz, 2.25, 0, 0, 0.42);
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
                [
                    [P.CHAR + "animal-deer.glb", -16, -8, 1.9, 3.4], [P.CHAR + "animal-fox.glb", 14, -12, 0.95, 4.5], [P.CHAR + "animal-bunny.glb", 9, -4, 0.65, 4.0]
                ].forEach(([url, x, z, h, speed]) => {
                    const rig = Assets.cloneSkinned(url);
                    if (!rig) return;
                    const root = Assets.normalizeToGround(rig.scene, h, 0);
                    root.position.set(x, getTerrainHeight(x, z), z);
                    zoneGroup.add(root);
                    const mixer = rig.animations.length ? new THREE.AnimationMixer(rig.scene) : null;
                    const idle = rig.animations.find((c) => c.name === "idle") || rig.animations[0];
                    if (mixer && idle) mixer.clipAction(idle).play();
                    animals.push({ root, mixer, homeX: x, homeZ: z, x, z, yaw: rand() * Math.PI * 2, timer: 2, targetX: x, targetZ: z, speed });
                });
                buildGrass(currentGrassCount);
            } else {
                // Zone 2 / 3 / 4 主題佈景：遺跡石拱牆 + 火炬 + 特色樹木岩石
                const treePool = zCfg.biome === "snow"
                    ? [P.NATURE + "Pine_1.gltf", P.NATURE + "Pine_2.gltf"]
                    : [P.NATURE + "DeadTree_1.gltf", P.NATURE + "DeadTree_2.gltf", P.NATURE + "TwistedTree_1.gltf"];
                for (let i = 0; i < 42; i++) {
                    const x = (rand() - 0.5) * 136, z = (rand() - 0.5) * 136;
                    if (Math.hypot(x, z) > 70 || Math.hypot(x, z - 22) < 12 || Math.hypot(x, z + 52) < 14 || getPathDist(x, z) < 6.0 || Math.abs(z - getStreamZ(x)) < 6.2) continue;
                    placeProp(treePool[Math.floor(rand() * treePool.length)], x, z, 5.8 + rand() * 3.8, rand() * Math.PI * 2, -0.2, 0.78);
                }
                for (let i = 0; i < 24; i++) {
                    const x = (rand() - 0.5) * 138, z = (rand() - 0.5) * 138;
                    if (Math.hypot(x, z) > 70 || getPathDist(x, z) < 5.8 || Math.abs(z - getStreamZ(x)) < 6.0) continue;
                    const h = 1.6 + rand() * 2.4;
                    placeProp(P.NATURE + `Rock_Medium_${1 + (i % 3)}.gltf`, x, z, h, rand() * Math.PI * 2, -0.18, h * 0.55);
                }
                for (const [ax, az, ry] of [[-10, 8, 0.3], [10, 8, -0.3], [-12, -34, 0.25], [12, -34, -0.25]]) {
                    placeProp(P.DUNGEON + "wall_arched.gltf", ax, az, 4.8, ry, 0, 1.3);
                    placeProp(P.DUNGEON + "torch_lit.gltf", ax + (ax < 0 ? 1.8 : -1.8), az + 1.4, 2.2, 0, 0, 0);
                }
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

        return {
            getTerrainHeight,
            getWalkableHeight,
            getStreamZ,
            resolveColliders,
            findNearestPOI,
            buildGrass,
            loadZone,
            update,
            getCurrentZone: () => activeZoneId,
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
