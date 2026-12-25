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

    function getTerrainHeight(x, z) {
        let h =
            Math.sin(x * 0.042) * Math.cos(z * 0.038) * 1.15 +
            Math.sin((x + z * 0.7) * 0.024) * 0.75 +
            0.35;

        const dVil = Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z);
        h = h + (0.6 - h) * (1 - smoothstep(11, 22, dVil));

        const dTrain = Math.hypot(x - CFG.WORLD.TRAINING_POS.x, z - CFG.WORLD.TRAINING_POS.z);
        h = h + (0.55 - h) * (1 - smoothstep(7.5, 14, dTrain));

        const dShr = Math.hypot(x - CFG.WORLD.SHRINE_POS.x, z - CFG.WORLD.SHRINE_POS.z);
        const shrLift = 3.25 * (1 - smoothstep(9.5, 22, dShr));
        h = h * smoothstep(8, 18, dShr) + shrLift;

        const pd = getPathDist(x, z);
        if (pd < 5.5 && dShr > 12) {
            const roadTarget = z < -28 ? 0.55 + (1 - smoothstep(0, 26, Math.abs(z + 56))) * 2.7 : 0.55;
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
        const th = getTerrainHeight(x, z);
        const bz = getStreamZ(0);
        if (Math.abs(x) < 3.0 && Math.abs(z - bz) < 6.5) {
            const t = 1 - Math.pow((z - bz) / 6.5, 2);
            return Math.max(th, 0.65 + Math.max(0, t) * 0.28);
        }
        return th;
    }

    function getRequiredUrls() {
        return [
            // Quaternius Stylized Nature MegaKit
            P.NATURE + "CommonTree_1.gltf",
            P.NATURE + "CommonTree_2.gltf",
            P.NATURE + "CommonTree_3.gltf",
            P.NATURE + "TwistedTree_1.gltf",
            P.NATURE + "TwistedTree_2.gltf",
            P.NATURE + "Pine_1.gltf",
            P.NATURE + "Pine_2.gltf",
            P.NATURE + "Bush_Common.gltf",
            P.NATURE + "Bush_Common_Flowers.gltf",
            P.NATURE + "Fern_1.gltf",
            P.NATURE + "Flower_3_Group.gltf",
            P.NATURE + "Flower_4_Group.gltf",
            P.NATURE + "Clover_1.gltf",
            P.NATURE + "Mushroom_Common.gltf",
            P.NATURE + "Rock_Medium_1.gltf",
            P.NATURE + "Rock_Medium_2.gltf",
            P.NATURE + "Rock_Medium_3.gltf",
            P.NATURE + "Pebble_Round_1.gltf",
            P.NATURE + "Pebble_Round_2.gltf",
            P.NATURE + "RockPath_Round_Wide.gltf",
            P.NATURE + "RockPath_Round_Small_1.gltf",
            // Quaternius Medieval Village MegaKit
            P.TOWN + "Wall_Plaster_Door_Flat.gltf",
            P.TOWN + "Door_1_Flat.gltf",
            P.TOWN + "Wall_Plaster_Window_Wide_Flat.gltf",
            P.TOWN + "Wall_Plaster_WoodGrid.gltf",
            P.TOWN + "Wall_Plaster_Straight.gltf",
            P.TOWN + "Roof_RoundTiles_4x4.gltf",
            P.TOWN + "Prop_Chimney.gltf",
            P.TOWN + "Prop_Vine1.gltf",
            P.TOWN + "Prop_Wagon.gltf",
            P.TOWN + "Prop_Crate.gltf",
            P.TOWN + "Prop_WoodenFence_Single.gltf",
            P.TOWN + "Floor_WoodDark.gltf",
            P.TOWN + "Floor_UnevenBrick.gltf",
            // KayKit Dungeon Remastered（神廟遺跡與寶箱）
            P.DUNGEON + "floor_tile_large.gltf",
            P.DUNGEON + "stairs_wide.gltf",
            P.DUNGEON + "pillar_decorated.gltf",
            P.DUNGEON + "column.gltf",
            P.DUNGEON + "chest_gold.gltf",
            P.DUNGEON + "banner_patternA_blue.gltf",
            P.DUNGEON + "barrel_large_decorated.gltf",
            P.DUNGEON + "crates_stacked.gltf",
            P.DUNGEON + "sword_shield_gold.gltf",
            // 野生動物 & 訓練史萊姆
            P.CHAR + "animal-deer.glb",
            P.CHAR + "animal-fox.glb",
            P.CHAR + "animal-bunny.glb",
            P.MON + "Green Blob.glb"
        ];
    }

    // 交叉三葉平面草叢幾何（搭配透明手繪草葉貼圖，完全告別三角形圓錐！）
    function createGrassTuftGeometry() {
        const positions = [];
        const normals = [];
        const uvs = [];
        const indices = [];
        const w = 0.44;
        const h = 0.72;
        const planes = 3;
        let vOffset = 0;

        for (let p = 0; p < planes; p++) {
            const ang = (p / planes) * Math.PI;
            const cx = Math.cos(ang) * w;
            const cz = Math.sin(ang) * w;
            const nx = -Math.sin(ang);
            const nz = Math.cos(ang);

            positions.push(
                -cx, 0, -cz,
                 cx, 0,  cz,
                 cx, h,  cz,
                -cx, h, -cz
            );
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
        const rand = mulberry32(20261225);
        const procTex = Assets.createProceduralTextures();
        const colliders = [];
        const pointsOfInterest = [];
        const animals = [];
        const slimes = [];
        const fireSprites = [];
        const lanterns = [];
        let campfirePos = null;
        let grassUniforms = null;
        let grassMesh = null;
        let shrineRune = null;
        let shrineBeam = null;

        function addCollider(x, z, r) {
            colliders.push({ x, z, r });
        }

        function placeProp(url, x, z, targetH, rotY, yOffset, colliderR, opts) {
            const raw = Assets.cloneStatic(url, opts);
            if (!raw) return null;
            const g = Assets.normalizeToGround(raw, targetH, rotY || 0);
            const y = getWalkableHeight(x, z) + (yOffset || 0);
            g.position.set(x, y, z);
            scene.add(g);
            if (colliderR && colliderR > 0) addCollider(x, z, colliderR);
            return g;
        }

        // ===== 1. PBR 貼圖草地地形（無縫手繪草紋 + Sobel 法線凹凸 + 深邃暖綠頂點色） =====
        const segs = 120;
        const tGeo = new THREE.PlaneGeometry(CFG.WORLD.SIZE, CFG.WORLD.SIZE, segs, segs);
        tGeo.rotateX(-Math.PI / 2);
        const pos = tGeo.attributes.position;
        const colors = new Float32Array(pos.count * 3);
        const cGrass1 = new THREE.Color(0x4f9638); // 薩爾達暖翠綠
        const cGrass2 = new THREE.Color(0x72b944); // 日照嫩綠
        const cPath   = new THREE.Color(0xb69564); // 溫潤土路
        const cCliff  = new THREE.Color(0x5f6b64); // 苔岩深灰
        const cBank   = new THREE.Color(0x9b8960); // 河岸濕沙
        const tmp = new THREE.Color();

        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const z = pos.getZ(i);
            const y = getTerrainHeight(x, z);
            pos.setY(i, y);

            const n = 0.5 + 0.5 * Math.sin(x * 0.08 + Math.cos(z * 0.075) * 1.5);
            tmp.copy(cGrass1).lerp(cGrass2, n);

            const pd = getPathDist(x, z);
            const dVil = Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z);
            const dTrain = Math.hypot(x - CFG.WORLD.TRAINING_POS.x, z - CFG.WORLD.TRAINING_POS.z);
            const roadMask = Math.max(
                pd < 4.2 ? 1 - smoothstep(1.9, 4.2, pd) : 0,
                dVil < 11.5 ? (1 - smoothstep(5.5, 11.5, dVil)) * 0.72 : 0,
                dTrain < 7.8 ? (1 - smoothstep(4.2, 7.8, dTrain)) * 0.65 : 0
            );
            tmp.lerp(cPath, roadMask);

            const dStream = Math.abs(z - getStreamZ(x));
            if (dStream < 5.8) {
                tmp.lerp(cBank, (1 - smoothstep(2.3, 5.8, dStream)) * 0.85);
            }

            const rad = Math.hypot(x, z);
            if (rad > 66 || y > 5.0) {
                tmp.lerp(cCliff, Math.max(smoothstep(66, 78, rad), smoothstep(4.4, 8.2, y)));
            }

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
                normalScale: new THREE.Vector2(0.75, 0.75),
                roughness: 0.9,
                metalness: 0.0,
                envMapIntensity: 0.52
            })
        );
        terrain.receiveShadow = true;
        scene.add(terrain);

        // ===== 2. 流動波紋法線水面（深清澈湖藍 + 環境反射） =====
        const wGeo = new THREE.PlaneGeometry(CFG.WORLD.SIZE, 14.0, 80, 6);
        wGeo.rotateX(-Math.PI / 2);
        const wPos = wGeo.attributes.position;
        for (let i = 0; i < wPos.count; i++) {
            const x = wPos.getX(i);
            const zLocal = wPos.getZ(i);
            wPos.setZ(i, getStreamZ(x) + zLocal);
            wPos.setY(i, -0.32);
        }
        wGeo.computeVertexNormals();
        const waterMat = new THREE.MeshStandardMaterial({
            color: 0x1e8cb8,
            normalMap: procTex.waterNormal,
            normalScale: new THREE.Vector2(0.55, 0.55),
            roughness: 0.14,
            metalness: 0.25,
            transparent: true,
            opacity: 0.84,
            envMapIntensity: 1.35
        });
        const waterMesh = new THREE.Mesh(wGeo, waterMat);
        waterMesh.receiveShadow = true;
        scene.add(waterMesh);

        // 河岸圓石裝飾
        for (let x = -56; x <= 56; x += 6.5) {
            if (Math.abs(x) < 4.5) continue;
            const side = rand() > 0.5 ? 1 : -1;
            const rz = getStreamZ(x) + side * (3.6 + rand() * 1.4);
            const url = rand() > 0.45 ? P.NATURE + "Pebble_Round_1.gltf" : P.NATURE + "Rock_Medium_1.gltf";
            placeProp(url, x + (rand() - 0.5) * 2.5, rz, rand() > 0.45 ? 0.42 : 0.95, rand() * Math.PI * 2, -0.08, 0);
        }

        // ===== 3. 木石小橋（用 Medieval Village 木地板＋木欄＋KayKit 石柱組成） =====
        const bz = getStreamZ(0);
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
            // 兩側木欄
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
        scene.add(bridgeGroup);
        // 橋頭四根石柱
        for (const [px, pz] of [[-2.75, bz - 5.6], [2.75, bz - 5.6], [-2.75, bz + 5.6], [2.75, bz + 5.6]]) {
            placeProp(P.DUNGEON + "pillar_decorated.gltf", px, pz, 2.55, 0, 0, 0.45);
        }

        // ===== 4. 沿路天然石板踏腳徑 =====
        for (let z = 6; z >= -44; z -= 4.2) {
            if (Math.abs(z - bz) < 6.4) continue;
            const curveX = z > -24 ? Math.sin((z + 24) * 0.06) * 2.2 : 0;
            const stoneUrl = rand() > 0.4 ? P.NATURE + "RockPath_Round_Wide.gltf" : P.NATURE + "RockPath_Round_Small_1.gltf";
            placeProp(stoneUrl, curveX + (rand() - 0.5) * 0.6, z, 0.14, rand() * Math.PI * 2, 0.02, 0, { castShadow: false });
        }

        // ===== 5. 新手村（Quaternius Medieval Village 精準灰泥木石小屋＋藤蔓＋馬車） =====
        // 廣場石磚地板（使用原尺寸 2m×2m 鋪設，避免重疊 Z-fighting 條紋）
        for (let ix = -2; ix <= 2; ix++) {
            for (let iz = -2; iz <= 2; iz++) {
                if (Math.hypot(ix, iz) > 2.2) continue;
                const tx = ix * 2.02;
                const tz = 14 + iz * 2.02;
                const tile = Assets.cloneStatic(P.TOWN + "Floor_UnevenBrick.gltf", { castShadow: false });
                if (!tile) continue;
                tile.position.set(tx, getTerrainHeight(tx, tz) + 0.03, tz);
                scene.add(tile);
            }
        }

        // 用精準 2m × 3.12m 模組拼出 4x4 帶真貼圖與常春藤的中世紀小屋
        function buildMedievalCottage(cx, cz, rotY) {
            const house = new THREE.Group();
            const walls = [
                { f: "Wall_Plaster_Door_Flat.gltf", x: -1, z: 2, ry: 0 },
                { f: "Wall_Plaster_Window_Wide_Flat.gltf", x: 1, z: 2, ry: 0 },
                { f: "Wall_Plaster_WoodGrid.gltf", x: -1, z: -2, ry: Math.PI },
                { f: "Wall_Plaster_Window_Wide_Flat.gltf", x: 1, z: -2, ry: Math.PI },
                { f: "Wall_Plaster_Window_Wide_Flat.gltf", x: -2, z: -1, ry: -Math.PI / 2 },
                { f: "Wall_Plaster_Straight.gltf", x: -2, z: 1, ry: -Math.PI / 2 },
                { f: "Wall_Plaster_WoodGrid.gltf", x: 2, z: -1, ry: Math.PI / 2 },
                { f: "Wall_Plaster_Window_Wide_Flat.gltf", x: 2, z: 1, ry: Math.PI / 2 }
            ];
            walls.forEach((w) => {
                const m = Assets.cloneStatic(P.TOWN + w.f);
                if (!m) return;
                m.position.set(w.x, 0, w.z);
                m.rotation.y = w.ry;
                house.add(m);
            });
            const door = Assets.cloneStatic(P.TOWN + "Door_1_Flat.gltf");
            if (door) {
                door.position.set(-1.5, 0, 2.02);
                house.add(door);
            }
            const roof = Assets.cloneStatic(P.TOWN + "Roof_RoundTiles_4x4.gltf");
            if (roof) {
                roof.position.set(0, 3.05, 0);
                house.add(roof);
            }
            const chimney = Assets.cloneStatic(P.TOWN + "Prop_Chimney.gltf");
            if (chimney) {
                chimney.position.set(1.15, 3.8, -0.8);
                house.add(chimney);
            }
            const vine = Assets.cloneStatic(P.TOWN + "Prop_Vine1.gltf");
            if (vine) {
                vine.position.set(1.2, 0.2, 2.18);
                house.add(vine);
            }
            house.rotation.y = rotY || 0;
            house.scale.setScalar(1.08);
            house.position.set(cx, getTerrainHeight(cx, cz) - 0.14, cz);
            scene.add(house);
            addCollider(cx, cz, 3.15);
        }

        buildMedievalCottage(-13.0, 19.5, 0.52);
        buildMedievalCottage(-13.8, 6.2, 1.38);
        buildMedievalCottage(12.6, 21.6, -0.6);

        // 村莊道具：馬車、木桶、貨箱、金色劍盾展示碑
        placeProp(P.TOWN + "Prop_Wagon.gltf", 7.8, 17.5, 1.95, -0.68, 0, 1.75);
        placeProp(P.DUNGEON + "barrel_large_decorated.gltf", -8.2, 12.6, 1.15, 0.3, 0, 0.65);
        placeProp(P.DUNGEON + "barrel_large_decorated.gltf", -7.2, 13.5, 1.05, 1.1, 0, 0.55);
        placeProp(P.DUNGEON + "crates_stacked.gltf", 7.6, 12.2, 1.65, 0.4, 0, 0.95);
        placeProp(P.TOWN + "Prop_Crate.gltf", -9.5, 17.0, 0.9, 0.8, 0, 0.55);
        // 移至廣場西北側，避免擋住開場鏡頭後的柏霖視線
        placeProp(P.DUNGEON + "sword_shield_gold.gltf", -6.2, 16.2, 2.25, 0.55, 0.55, 0.95);
        placeProp(P.DUNGEON + "pillar_decorated.gltf", -6.2, 16.2, 0.85, 0, 0, 1.0);

        // 村口營火（岩石圍圈＋柔光火燄精靈，不再使用幾何圓錐火！）
        campfirePos = new THREE.Vector3(-4.2, getTerrainHeight(-4.2, 6.4), 6.4);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2;
            placeProp(P.NATURE + "Pebble_Round_2.gltf", campfirePos.x + Math.cos(ang) * 0.68, campfirePos.z + Math.sin(ang) * 0.68, 0.32, ang, 0, 0);
        }
        addCollider(campfirePos.x, campfirePos.z, 0.9);
        const fireLight = new THREE.PointLight(0xff9b3e, 2.6, 15, 1.4);
        fireLight.position.set(campfirePos.x, campfirePos.y + 1.35, campfirePos.z);
        scene.add(fireLight);
        for (let k = 0; k < 2; k++) {
            const sp = new THREE.Sprite(
                new THREE.SpriteMaterial({
                    map: procTex.glowSprite,
                    transparent: true,
                    opacity: k === 0 ? 0.95 : 0.62,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                })
            );
            sp.position.set(campfirePos.x, campfirePos.y + 0.62 + k * 0.25, campfirePos.z);
            sp.scale.set(1.25 + k * 0.45, 1.45 + k * 0.55, 1);
            scene.add(sp);
            fireSprites.push(sp);
        }

        // 沿途溫暖火把石柱
        const lampCoords = [[-3.8, 2.5], [3.8, 2.5], [-4.2, -14.5], [4.2, -14.5], [-3.8, -33.5], [3.8, -33.5]];
        lampCoords.forEach(([lx, lz]) => {
            placeProp(P.DUNGEON + "column.gltf", lx, lz, 2.25, 0, 0, 0.42);
            const ly = getTerrainHeight(lx, lz) + 2.48;
            const flame = new THREE.Sprite(
                new THREE.SpriteMaterial({
                    map: procTex.glowSprite,
                    transparent: true,
                    opacity: 0.9,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                })
            );
            flame.position.set(lx, ly, lz);
            flame.scale.set(0.72, 0.85, 1);
            scene.add(flame);
            fireSprites.push(flame);
            const pt = new THREE.PointLight(0xffb85c, 1.1, 12, 1.6);
            pt.position.set(lx, ly + 0.2, lz);
            scene.add(pt);
            lanterns.push(pt);
        });

        // 訓練場木柵欄
        for (let i = 0; i < 4; i++) {
            placeProp(P.TOWN + "Prop_WoodenFence_Single.gltf", 15.0 + i * 2.2, 11.4, 1.15, 0, 0, 0.55);
            placeProp(P.TOWN + "Prop_WoodenFence_Single.gltf", 26.2, 0.8 + i * 2.2, 1.15, Math.PI / 2, 0, 0.55);
        }

        // ===== 6. 代數試煉神廟（KayKit 地城石台＋希卡藍光柱＋黃金寶箱） =====
        const sx = CFG.WORLD.SHRINE_POS.x;
        const sz = CFG.WORLD.SHRINE_POS.z;
        const sy = getTerrainHeight(sx, sz);

        // 原尺寸 4m×4m 地城石台，避免重疊閃爍
        for (let ix = -1; ix <= 1; ix++) {
            for (let iz = -1; iz <= 1; iz++) {
                const tile = Assets.cloneStatic(P.DUNGEON + "floor_tile_large.gltf", { castShadow: false });
                if (!tile) continue;
                tile.position.set(sx + ix * 4.02, sy - 0.02, sz + iz * 4.02);
                scene.add(tile);
            }
        }
        placeProp(P.DUNGEON + "stairs_wide.gltf", sx, sz + 8.6, 2.35, 0, -1.25, 0);

        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const px = sx + Math.cos(ang) * 7.8;
            const pz = sz + Math.sin(ang) * 7.8;
            placeProp(P.DUNGEON + "pillar_decorated.gltf", px, pz, 5.8, -ang, 0, 0.85);
            if (i === 1 || i === 4) {
                placeProp(P.DUNGEON + "banner_patternA_blue.gltf", px * 0.82, pz - 1.1, 3.6, 0, 0, 0);
            }
        }
        placeProp(P.DUNGEON + "chest_gold.gltf", sx + 3.8, sz - 1.8, 1.4, -0.5, 0, 0.85);
        placeProp(P.DUNGEON + "sword_shield_gold.gltf", sx, sz - 2.2, 4.2, 0, 0.4, 1.15);

        shrineBeam = new THREE.Mesh(
            new THREE.CylinderGeometry(1.05, 2.1, 68, 20, 1, true),
            new THREE.MeshBasicMaterial({
                color: 0x38e8ff,
                transparent: true,
                opacity: 0.24,
                side: THREE.DoubleSide,
                depthWrite: false,
                blending: THREE.AdditiveBlending
            })
        );
        shrineBeam.position.set(sx, sy + 34, sz - 2.2);
        scene.add(shrineBeam);

        const runeGeo = new THREE.RingGeometry(2.6, 3.18, 40);
        runeGeo.rotateX(-Math.PI / 2);
        shrineRune = new THREE.Mesh(
            runeGeo,
            new THREE.MeshBasicMaterial({
                color: 0x4ef0ff,
                transparent: true,
                opacity: 0.82,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            })
        );
        shrineRune.position.set(sx, sy + 0.35, sz - 2.2);
        scene.add(shrineRune);

        const shrLight = new THREE.PointLight(0x38e8ff, 2.4, 22, 1.3);
        shrLight.position.set(sx, sy + 4.4, sz - 1.4);
        scene.add(shrLight);

        // ===== 7. Quaternius 吉卜力手繪自然森林、岩石、蕨類、花草與蘑菇 =====
        const treeUrls = [
            P.NATURE + "CommonTree_1.gltf",
            P.NATURE + "CommonTree_2.gltf",
            P.NATURE + "CommonTree_3.gltf",
            P.NATURE + "TwistedTree_1.gltf",
            P.NATURE + "TwistedTree_2.gltf",
            P.NATURE + "Pine_1.gltf",
            P.NATURE + "Pine_2.gltf"
        ];
        const rockUrls = [
            P.NATURE + "Rock_Medium_1.gltf",
            P.NATURE + "Rock_Medium_2.gltf",
            P.NATURE + "Rock_Medium_3.gltf"
        ];
        const floraUrls = [
            P.NATURE + "Flower_3_Group.gltf",
            P.NATURE + "Flower_4_Group.gltf",
            P.NATURE + "Fern_1.gltf",
            P.NATURE + "Clover_1.gltf",
            P.NATURE + "Mushroom_Common.gltf"
        ];

        function isClearForNature(x, z, minEdge) {
            if (Math.hypot(x, z) > CFG.WORLD.PLAY_RADIUS - (minEdge || 0)) return false;
            if (Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z) < 17.5) return false;
            if (Math.hypot(x - CFG.WORLD.TRAINING_POS.x, z - CFG.WORLD.TRAINING_POS.z) < 9.5) return false;
            if (Math.hypot(x - sx, z - sz) < 13.8) return false;
            if (getPathDist(x, z) < 5.4) return false;
            if (Math.abs(z - getStreamZ(x)) < 6.0) return false;
            return true;
        }

        for (let i = 0; i < 60; i++) {
            const x = (rand() - 0.5) * 140;
            const z = (rand() - 0.5) * 140;
            if (!isClearForNature(x, z, 2)) continue;
            const url = treeUrls[Math.floor(rand() * treeUrls.length)];
            const h = 6.2 + rand() * 4.2;
            placeProp(url, x, z, h, rand() * Math.PI * 2, -0.22, 0.78);
        }

        for (let i = 0; i < 24; i++) {
            const x = (rand() - 0.5) * 142;
            const z = (rand() - 0.5) * 142;
            if (!isClearForNature(x, z, 0)) continue;
            const url = rockUrls[Math.floor(rand() * rockUrls.length)];
            const h = 1.4 + rand() * 2.2;
            placeProp(url, x, z, h, rand() * Math.PI * 2, -0.18, h * 0.58);
        }

        for (let i = 0; i < 42; i++) {
            const x = (rand() - 0.5) * 126;
            const z = (rand() - 0.5) * 126;
            if (!isClearForNature(x, z, 3.5)) continue;
            const url = rand() > 0.45 ? P.NATURE + "Bush_Common_Flowers.gltf" : P.NATURE + "Bush_Common.gltf";
            placeProp(url, x, z, 1.15 + rand() * 0.55, rand() * Math.PI * 2, -0.06, 0);
        }

        for (let i = 0; i < 72; i++) {
            const x = (rand() - 0.5) * 114;
            const z = (rand() - 0.5) * 114;
            if (Math.abs(z - getStreamZ(x)) < 5.0 || getPathDist(x, z) < 3.5) continue;
            if (Math.hypot(x - sx, z - sz) < 9.5) continue;
            const url = floraUrls[Math.floor(rand() * floraUrls.length)];
            placeProp(url, x, z, 0.55 + rand() * 0.35, rand() * Math.PI * 2, 0, 0, { castShadow: false });
        }

        // ===== 8. 連續雜訊雕刻環形遠山脈（推遠並放緩高度，告別灰綠浴缸牆）＋ 遠方 5** 魔王城 =====
        const mRingGeo = new THREE.RingGeometry(138, 215, 108, 12);
        mRingGeo.rotateX(-Math.PI / 2);
        const mrPos = mRingGeo.attributes.position;
        const mrCols = new Float32Array(mrPos.count * 3);
        const cMtnBase = new THREE.Color(0x527591);
        const cMtnMid = new THREE.Color(0x7696b0);
        const cMtnSnow = new THREE.Color(0xeef5fc);
        for (let i = 0; i < mrPos.count; i++) {
            const x = mrPos.getX(i);
            const z = mrPos.getZ(i);
            const r = Math.hypot(x, z);
            const ang = Math.atan2(z, x);
            const profile = Math.sin(((r - 138) / 77) * Math.PI);
            const ridge =
                Math.abs(Math.sin(ang * 3.0 + 0.4)) * 14 +
                Math.abs(Math.cos(ang * 7.0 - 0.8)) * 9 +
                Math.sin(ang * 13.0) * 3.5;
            const y = Math.max(0, profile * (10 + ridge) - 2);
            mrPos.setY(i, y);

            const snowStart = z < -50 && x > 25 ? 16 : 24;
            tmp.copy(cMtnBase).lerp(cMtnMid, smoothstep(2, 14, y)).lerp(cMtnSnow, smoothstep(snowStart, snowStart + 10, y));
            mrCols[i * 3] = tmp.r;
            mrCols[i * 3 + 1] = tmp.g;
            mrCols[i * 3 + 2] = tmp.b;
        }
        mRingGeo.setAttribute("color", new THREE.BufferAttribute(mrCols, 3));
        mRingGeo.computeVertexNormals();
        scene.add(
            new THREE.Mesh(
                mRingGeo,
                new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0.0 })
            )
        );

        // 正北遠方 5** 魔王城剪影
        const castleGroup = new THREE.Group();
        const cMat = new THREE.MeshStandardMaterial({ color: 0x312e4b, roughness: 0.88, emissive: 0x1b1136, emissiveIntensity: 0.35 });
        const keep = new THREE.Mesh(new THREE.BoxGeometry(16, 26, 14), cMat);
        keep.position.y = 13;
        castleGroup.add(keep);
        for (const [tx, tz, th] of [[-10, -4, 34], [10, -4, 32], [-8, 6, 22], [8, 6, 22], [0, -2, 46]]) {
            const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 3.0, th, 8), cMat);
            tower.position.set(tx, th / 2, tz);
            castleGroup.add(tower);
            const spire = new THREE.Mesh(new THREE.ConeGeometry(3.1, 12, 8), new THREE.MeshStandardMaterial({ color: 0x4d2552, roughness: 0.82 }));
            spire.position.set(tx, th + 5.8, tz);
            castleGroup.add(spire);
        }
        const evilGlow = new THREE.Mesh(
            new THREE.CylinderGeometry(0.8, 1.8, 72, 12, 1, true),
            new THREE.MeshBasicMaterial({ color: 0xc026d3, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
        );
        evilGlow.position.y = 58;
        castleGroup.add(evilGlow);
        castleGroup.position.set(-8, 12, -138);
        scene.add(castleGroup);

        // ===== 9. 手繪透空交叉草叢風吹草海（InstancedMesh） =====
        function buildGrass(count) {
            if (grassMesh) {
                scene.remove(grassMesh);
                grassMesh.geometry.dispose();
                grassMesh.material.dispose();
                grassMesh = null;
            }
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
                if (Math.hypot(x - sx, z - sz) < 8.8) continue;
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
            scene.add(grassMesh);
        }

        // ===== 10. 可愛野生動物群 =====
        const animalSpecs = [
            { url: P.CHAR + "animal-deer.glb", x: -16, z: -8, h: 1.9, speed: 3.4 },
            { url: P.CHAR + "animal-deer.glb", x: -24, z: -38, h: 1.85, speed: 3.2 },
            { url: P.CHAR + "animal-fox.glb", x: 14, z: -12, h: 0.95, speed: 4.5 },
            { url: P.CHAR + "animal-fox.glb", x: -18, z: -42, h: 0.95, speed: 4.2 },
            { url: P.CHAR + "animal-bunny.glb", x: 9, z: -4, h: 0.65, speed: 4.0 },
            { url: P.CHAR + "animal-bunny.glb", x: -11, z: -34, h: 0.65, speed: 4.1 },
            { url: P.CHAR + "animal-bunny.glb", x: 16, z: -38, h: 0.65, speed: 3.9 }
        ];
        animalSpecs.forEach((sp) => {
            const rig = Assets.cloneSkinned(sp.url);
            if (!rig) return;
            const root = Assets.normalizeToGround(rig.scene, sp.h, 0);
            root.position.set(sp.x, getTerrainHeight(sp.x, sp.z), sp.z);
            scene.add(root);
            const mixer = rig.animations.length ? new THREE.AnimationMixer(rig.scene) : null;
            const clips = {};
            rig.animations.forEach((c) => { clips[c.name.toLowerCase()] = c; });
            let active = null;
            function play(name) {
                if (!mixer) return;
                const c = clips[name] || clips.idle || rig.animations[0];
                if (!c || (active && active.getClip() === c)) return;
                const next = mixer.clipAction(c);
                next.reset().fadeIn(0.18).play();
                if (active) active.fadeOut(0.18);
                active = next;
            }
            play("idle");
            animals.push({
                root, mixer, play,
                homeX: sp.x, homeZ: sp.z, x: sp.x, z: sp.z,
                yaw: rand() * Math.PI * 2, targetX: sp.x, targetZ: sp.z,
                timer: 1 + rand() * 3, flee: 0, speed: sp.speed
            });
        });

        // ===== 11. 訓練場練習史萊姆 =====
        [[17.5, 2.2], [22.2, 1.8], [19.8, 6.4]].forEach(([mx, mz], idx) => {
            const rig = Assets.cloneSkinned(P.MON + "Green Blob.glb");
            let root = null;
            let mixer = null;
            if (rig) {
                root = Assets.normalizeToGround(rig.scene, 1.48, Math.PI);
                if (rig.animations.length) {
                    mixer = new THREE.AnimationMixer(rig.scene);
                    const idle = rig.animations.find((a) => /idle|bounce/i.test(a.name)) || rig.animations[0];
                    if (idle) mixer.clipAction(idle).play();
                }
            } else {
                const m = new THREE.Mesh(
                    new THREE.SphereGeometry(0.7, 14, 10),
                    new THREE.MeshStandardMaterial({ color: 0x52e078, roughness: 0.4 })
                );
                m.position.y = 0.65;
                root = new THREE.Group();
                root.add(m);
            }
            root.position.set(mx, getTerrainHeight(mx, mz), mz);
            scene.add(root);

            const mats = [];
            root.traverse((o) => {
                if (!o.isMesh) return;
                o.material = Array.isArray(o.material) ? o.material.map((mm) => mm.clone()) : o.material.clone();
                const arr = Array.isArray(o.material) ? o.material : [o.material];
                arr.forEach((mm) => mats.push({ mat: mm, origEmissive: mm.emissive ? mm.emissive.getHex() : 0 }));
            });

            slimes.push({
                id: idx, root, mixer, mats,
                homeX: mx, homeZ: mz, x: mx, z: mz, vx: 0, vz: 0,
                hp: 60, maxHp: 60, radius: 0.85, flash: 0, respawn: 0,
                alive: true, bobPhase: idx * 2.1
            });
        });

        pointsOfInterest.push(
            { x: -6.2, z: 16.2, r: 4.5, title: "🗡️ 勇者廣場紀念碑", sub: "北上踏過石徑與木橋前往「代數試煉神廟」｜東側為柏霖的「揮劍訓練場」" },
            { x: campfirePos.x, z: campfirePos.z, r: 4.5, title: "🔥 旅人營火", sub: "溫暖的火光劈啪作響。未來 M3 可於此休息回血與切換日夜！" },
            { x: CFG.WORLD.TRAINING_POS.x, z: CFG.WORLD.TRAINING_POS.z, r: 8.0, title: "⚔️ 訓練場史萊姆", sub: "對準練習史萊姆揮出 3 連斬（J / 左鍵 / 斬），體驗刀光與定格打擊感！" },
            { x: sx, z: sz, r: 9.5, title: "🏛️ 代數試煉神廟", sub: "希卡藍光柱衝破雲霄！M2 將在此解鎖 DSE 題庫與「林克時間」破防戰！" }
        );

        buildGrass(CFG.QUALITY_PRESETS[CFG.DEFAULT_QUALITY].grassCount);

        let worldTime = 0;
        let emberAcc = 0;

        function update(dt, playerPos) {
            worldTime += dt;
            if (grassUniforms) grassUniforms.uTime.value = worldTime;

            // 水面法線波紋雙向捲動（波光粼粼）
            procTex.waterNormal.offset.x += dt * 0.045;
            procTex.waterNormal.offset.y += dt * 0.018;

            // 柔光火燄精靈呼吸跳動
            for (let i = 0; i < fireSprites.length; i++) {
                const sp = fireSprites[i];
                const base = i < 2 ? 1.3 + i * 0.45 : 0.72;
                sp.material.opacity = (i === 1 ? 0.56 : 0.88) + Math.sin(worldTime * 13 + i * 1.9) * 0.1;
                const sy = base * (1.1 + Math.sin(worldTime * 15 + i * 2.3) * 0.12);
                sp.scale.set(base, sy, 1);
            }
            fireLight.intensity = 2.4 + Math.sin(worldTime * 12) * 0.45;
            emberAcc += dt;
            if (emberAcc > 0.16 && playerPos.distanceTo(campfirePos) < 42) {
                emberAcc = 0;
                vfx.spawnEmber(new THREE.Vector3(campfirePos.x + (Math.random() - 0.5) * 0.4, campfirePos.y + 0.75, campfirePos.z + (Math.random() - 0.5) * 0.4));
            }

            for (let i = 0; i < lanterns.length; i++) {
                lanterns[i].intensity = 1.0 + Math.sin(worldTime * 7.2 + i * 1.4) * 0.2;
            }

            if (shrineRune) {
                shrineRune.rotation.z += dt * 0.42;
                shrineRune.material.opacity = 0.65 + Math.sin(worldTime * 2.6) * 0.2;
            }
            if (shrineBeam) {
                shrineBeam.material.opacity = 0.2 + Math.sin(worldTime * 1.9) * 0.06;
            }

            for (let i = 0; i < animals.length; i++) {
                const a = animals[i];
                if (a.mixer) a.mixer.update(dt);
                const dPlayer = Math.hypot(a.x - playerPos.x, a.z - playerPos.z);
                if (dPlayer < 7.2 && a.flee <= 0) {
                    const ang = Math.atan2(a.x - playerPos.x, a.z - playerPos.z);
                    a.targetX = a.homeX + Math.sin(ang) * 9;
                    a.targetZ = a.homeZ + Math.cos(ang) * 9;
                    a.flee = 2.0;
                    a.play("run");
                }
                if (a.flee > 0) a.flee -= dt;
                a.timer -= dt;
                if (a.timer <= 0 && a.flee <= 0) {
                    a.timer = 2.5 + rand() * 3.5;
                    if (rand() > 0.4) {
                        const ang = rand() * Math.PI * 2;
                        const rr = 2 + rand() * 6;
                        a.targetX = a.homeX + Math.sin(ang) * rr;
                        a.targetZ = a.homeZ + Math.cos(ang) * rr;
                        a.play("walk");
                    } else {
                        a.targetX = a.x;
                        a.targetZ = a.z;
                        a.play(rand() > 0.5 ? "eat" : "idle");
                    }
                }
                const dx = a.targetX - a.x;
                const dz = a.targetZ - a.z;
                const dist = Math.hypot(dx, dz);
                if (dist > 0.4) {
                    const spd = a.flee > 0 ? a.speed : a.speed * 0.36;
                    a.x += (dx / dist) * spd * dt;
                    a.z += (dz / dist) * spd * dt;
                    a.yaw = Math.atan2(dx, dz);
                }
                a.root.position.set(a.x, getTerrainHeight(a.x, a.z), a.z);
                a.root.rotation.y = a.yaw;
            }

            for (let i = 0; i < slimes.length; i++) {
                const s = slimes[i];
                if (!s.alive) {
                    s.respawn -= dt;
                    if (s.respawn <= 0) {
                        s.alive = true;
                        s.hp = s.maxHp;
                        s.x = s.homeX;
                        s.z = s.homeZ;
                        s.vx = 0;
                        s.vz = 0;
                        s.root.visible = true;
                        s.root.scale.setScalar(1);
                        vfx.spawnBurst(new THREE.Vector3(s.x, getTerrainHeight(s.x, s.z) + 0.8, s.z), { color: 0x62ff9b, count: 10, speed: 3.6 });
                    }
                    continue;
                }
                if (s.mixer) s.mixer.update(dt);
                s.x += s.vx * dt;
                s.z += s.vz * dt;
                s.vx *= Math.pow(0.015, dt);
                s.vz *= Math.pow(0.015, dt);
                s.x += (s.homeX - s.x) * Math.min(1, dt * 1.4);
                s.z += (s.homeZ - s.z) * Math.min(1, dt * 1.4);

                const gy = getTerrainHeight(s.x, s.z);
                const bounce = Math.abs(Math.sin(worldTime * 3.1 + s.bobPhase)) * 0.14;
                s.root.position.set(s.x, gy + bounce, s.z);
                s.root.rotation.y = Math.atan2(playerPos.x - s.x, playerPos.z - s.z);

                if (s.flash > 0) {
                    s.flash -= dt;
                    const pulse = s.flash > 0 ? 1 : 0;
                    s.mats.forEach(({ mat, origEmissive }) => {
                        if (mat.emissive) mat.emissive.setHex(pulse ? 0xffffff : origEmissive);
                        if (mat.emissiveIntensity !== undefined) mat.emissiveIntensity = pulse ? 0.85 : 0;
                    });
                    s.root.scale.set(1 + s.flash * 0.6, 1 - s.flash * 0.45, 1 + s.flash * 0.6);
                } else {
                    s.root.scale.setScalar(1);
                }
            }
        }

        function resolveColliders(pos, radius) {
            for (let i = 0; i < colliders.length; i++) {
                const c = colliders[i];
                const dx = pos.x - c.x;
                const dz = pos.z - c.z;
                const minDist = radius + c.r;
                const dSq = dx * dx + dz * dz;
                if (dSq < minDist * minDist && dSq > 0.0001) {
                    const d = Math.sqrt(dSq);
                    const push = minDist - d;
                    pos.x += (dx / d) * push;
                    pos.z += (dz / d) * push;
                }
            }
            const r = Math.hypot(pos.x, pos.z);
            if (r > CFG.WORLD.PLAY_RADIUS) {
                const k = CFG.WORLD.PLAY_RADIUS / r;
                pos.x *= k;
                pos.z *= k;
            }
        }

        function findNearestPOI(pos) {
            let best = null;
            let bestD = Infinity;
            for (let i = 0; i < pointsOfInterest.length; i++) {
                const p = pointsOfInterest[i];
                const d = Math.hypot(pos.x - p.x, pos.z - p.z);
                if (d < p.r && d < bestD) {
                    best = p;
                    bestD = d;
                }
            }
            return best;
        }

        return {
            getTerrainHeight,
            getWalkableHeight,
            getStreamZ,
            resolveColliders,
            findNearestPOI,
            buildGrass,
            update,
            slimes,
            colliders,
            pointsOfInterest
        };
    }

    DQ.World = {
        getRequiredUrls,
        createWorld,
        getTerrainHeight,
        getWalkableHeight
    };
})();
