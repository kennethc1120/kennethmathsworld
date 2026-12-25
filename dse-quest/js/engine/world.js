(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;
    const P = CFG.PATHS;
    const Assets = DQ.Assets;

    // 確定性偽隨機，令每次地形花草分佈一致又自然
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
        // 由新手村 (0,14) 經木橋 (0,-24) 直通神廟 (0,-56) 的主要道路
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

        // 新手村廣場平坦區 (0, 14)
        const dVil = Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z);
        h = h + (0.6 - h) * (1 - smoothstep(11, 22, dVil));

        // 訓練場平坦區 (20, 4)
        const dTrain = Math.hypot(x - CFG.WORLD.TRAINING_POS.x, z - CFG.WORLD.TRAINING_POS.z);
        h = h + (0.55 - h) * (1 - smoothstep(7.5, 14, dTrain));

        // 神廟高地 (0, -56)
        const dShr = Math.hypot(x - CFG.WORLD.SHRINE_POS.x, z - CFG.WORLD.SHRINE_POS.z);
        const shrLift = 3.25 * (1 - smoothstep(9.5, 22, dShr));
        h = h * smoothstep(8, 18, dShr) + shrLift;

        // 主要道路稍微壓平，行得更舒服
        const pd = getPathDist(x, z);
        if (pd < 5.5 && dShr > 12) {
            const roadTarget = z < -28 ? 0.55 + (1 - smoothstep(0, 26, Math.abs(z + 56))) * 2.7 : 0.55;
            h = h + (roadTarget - h) * (1 - smoothstep(2.2, 5.5, pd)) * 0.65;
        }

        // 小溪河道
        const sz = getStreamZ(x);
        const dStream = Math.abs(z - sz);
        if (dStream < 7.2) {
            const carve = (1 - smoothstep(2.6, 7.2, dStream)) * 2.25;
            h -= carve;
        }

        // 外圍高原懸崖圍界
        const r = Math.hypot(x, z);
        if (r > 66) {
            h += smoothstep(66, 89, r) * 14.5;
        }

        return h;
    }

    function getWalkableHeight(x, z) {
        const th = getTerrainHeight(x, z);
        // 木橋橋面高度 (橫跨 z ≈ -24, x ≈ 0)
        const bz = getStreamZ(0);
        if (Math.abs(x) < 2.95 && Math.abs(z - bz) < 6.4) {
            const t = 1 - Math.pow((z - bz) / 6.4, 2);
            const deck = 0.62 + Math.max(0, t) * 0.42;
            return Math.max(th, deck);
        }
        return th;
    }

    function getRequiredUrls() {
        return [
            // Nature
            P.NATURE + "tree_oak.glb",
            P.NATURE + "tree_detailed.glb",
            P.NATURE + "tree_default.glb",
            P.NATURE + "tree_fat.glb",
            P.NATURE + "tree_pineDefaultA.glb",
            P.NATURE + "rock_largeA.glb",
            P.NATURE + "rock_largeB.glb",
            P.NATURE + "rock_largeC.glb",
            P.NATURE + "rock_tallA.glb",
            P.NATURE + "plant_bushDetailed.glb",
            P.NATURE + "flower_yellowA.glb",
            P.NATURE + "flower_redA.glb",
            P.NATURE + "flower_purpleA.glb",
            P.NATURE + "bridge_woodRound.glb",
            P.NATURE + "campfire_stones.glb",
            P.NATURE + "sign.glb",
            P.NATURE + "statue_obelisk.glb",
            P.NATURE + "lily_large.glb",
            // Town
            P.TOWN + "fountain-round-detail.glb",
            P.TOWN + "lantern.glb",
            P.TOWN + "stall-green.glb",
            P.TOWN + "stall-red.glb",
            P.TOWN + "cart.glb",
            P.TOWN + "fence.glb",
            P.TOWN + "wall-door.glb",
            P.TOWN + "wall-window-shutters.glb",
            P.TOWN + "wall-block.glb",
            P.TOWN + "roof-high-gable.glb",
            // Dungeon / Shrine
            P.DUNGEON + "floor_tile_large.gltf",
            P.DUNGEON + "stairs_wide.gltf",
            P.DUNGEON + "pillar_decorated.gltf",
            P.DUNGEON + "chest_gold.gltf",
            P.DUNGEON + "banner_patternA_blue.gltf",
            // Wild Animals & Practice Slimes
            P.CHAR + "animal-deer.glb",
            P.CHAR + "animal-fox.glb",
            P.CHAR + "animal-bunny.glb",
            P.MON + "Green Blob.glb"
        ];
    }

    function createWorld(scene, vfx) {
        const rand = mulberry32(20261225);
        const colliders = [];
        const pointsOfInterest = [];
        const animals = [];
        const slimes = [];
        const lanterns = [];
        let campfirePos = null;
        let grassUniforms = null;
        let grassMesh = null;
        let waterMesh = null;
        let shrineRune = null;
        let shrineBeam = null;

        function addCollider(x, z, r) {
            colliders.push({ x, z, r });
        }

        function placeProp(url, x, z, targetH, rotY, yOffset, colliderR) {
            const raw = Assets.cloneStatic(url);
            if (!raw) return null;
            const g = Assets.normalizeToGround(raw, targetH, rotY || 0);
            const y = getWalkableHeight(x, z) + (yOffset || 0);
            g.position.set(x, y, z);
            scene.add(g);
            if (colliderR && colliderR > 0) addCollider(x, z, colliderR);
            return g;
        }

        // ===== 1. 建立連續起伏地形（頂點色：草地／日照金綠／沙路／河岸） =====
        const segs = 104;
        const tGeo = new THREE.PlaneGeometry(CFG.WORLD.SIZE, CFG.WORLD.SIZE, segs, segs);
        tGeo.rotateX(-Math.PI / 2);
        const pos = tGeo.attributes.position;
        const colors = new Float32Array(pos.count * 3);
        const cGrass1 = new THREE.Color(0x5da949);
        const cGrass2 = new THREE.Color(0x7ac352);
        const cPath = new THREE.Color(0xd9c28c);
        const cCliff = new THREE.Color(0x7c867f);
        const cBank = new THREE.Color(0xbfa978);
        const tmp = new THREE.Color();

        for (let i = 0; i < pos.count; i++) {
            const x = pos.getX(i);
            const z = pos.getZ(i);
            const y = getTerrainHeight(x, z);
            pos.setY(i, y);

            const n = 0.5 + 0.5 * Math.sin(x * 0.09 + Math.cos(z * 0.08) * 1.4);
            tmp.copy(cGrass1).lerp(cGrass2, n);

            // 主要小路與村莊廣場
            const pd = getPathDist(x, z);
            const dVil = Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z);
            const dTrain = Math.hypot(x - CFG.WORLD.TRAINING_POS.x, z - CFG.WORLD.TRAINING_POS.z);
            const roadMask = Math.max(
                pd < 4.2 ? 1 - smoothstep(1.9, 4.2, pd) : 0,
                dVil < 11.5 ? (1 - smoothstep(5.5, 11.5, dVil)) * 0.85 : 0,
                dTrain < 7.8 ? (1 - smoothstep(4.2, 7.8, dTrain)) * 0.72 : 0
            );
            tmp.lerp(cPath, roadMask);

            // 溪邊沙岸
            const dStream = Math.abs(z - getStreamZ(x));
            if (dStream < 5.6) {
                tmp.lerp(cBank, (1 - smoothstep(2.4, 5.6, dStream)) * 0.82);
            }

            // 外圈岩崖
            const rad = Math.hypot(x, z);
            if (rad > 66 || y > 5.2) {
                tmp.lerp(cCliff, Math.max(smoothstep(66, 78, rad), smoothstep(4.5, 8.5, y)));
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
                roughness: 0.94,
                metalness: 0.0
            })
        );
        terrain.receiveShadow = true;
        scene.add(terrain);

        // ===== 2. 動態青藍小溪水面 =====
        const wGeo = new THREE.PlaneGeometry(CFG.WORLD.SIZE, 13.5, 70, 6);
        wGeo.rotateX(-Math.PI / 2);
        const wPos = wGeo.attributes.position;
        for (let i = 0; i < wPos.count; i++) {
            const x = wPos.getX(i);
            const zLocal = wPos.getZ(i);
            wPos.setZ(i, getStreamZ(x) + zLocal);
            wPos.setY(i, -0.35);
        }
        wGeo.computeVertexNormals();
        const waterMat = new THREE.MeshStandardMaterial({
            color: 0x38bfe8,
            roughness: 0.16,
            metalness: 0.15,
            transparent: true,
            opacity: 0.78,
            emissive: 0x105b78,
            emissiveIntensity: 0.28
        });
        waterMesh = new THREE.Mesh(wGeo, waterMat);
        waterMesh.receiveShadow = true;
        scene.add(waterMesh);

        // 荷葉裝飾
        for (let i = -52; i <= 52; i += 9) {
            if (Math.abs(i) < 6) continue;
            const lx = i + (rand() - 0.5) * 4;
            const lz = getStreamZ(lx) + (rand() - 0.5) * 3.2;
            const lily = Assets.cloneStatic(P.NATURE + "lily_large.glb", { castShadow: false });
            if (lily) {
                const g = Assets.normalizeToGround(lily, 0.22, rand() * Math.PI * 2);
                g.scale.setScalar(1.3 + rand() * 0.6);
                g.position.set(lx, -0.31, lz);
                scene.add(g);
            }
        }

        // ===== 3. 木橋橫跨小溪 =====
        const bridgeRaw = Assets.cloneStatic(P.NATURE + "bridge_woodRound.glb");
        if (bridgeRaw) {
            const b = new THREE.Group();
            b.add(bridgeRaw);
            b.updateMatrixWorld(true);
            const bb = new THREE.Box3().setFromObject(bridgeRaw);
            const bSize = new THREE.Vector3();
            bb.getSize(bSize);
            // 對齊橋面長邊至 Z 軸
            if (bSize.x > bSize.z) {
                bridgeRaw.rotation.y = Math.PI / 2;
                b.updateMatrixWorld(true);
                bb.setFromObject(bridgeRaw);
                bb.getSize(bSize);
            }
            const sx = 5.4 / Math.max(0.01, bSize.x);
            const sz = 12.8 / Math.max(0.01, bSize.z);
            const sy = 1.65 / Math.max(0.01, bSize.y);
            bridgeRaw.scale.set(sx, sy, sz);
            b.updateMatrixWorld(true);
            const bb2 = new THREE.Box3().setFromObject(bridgeRaw);
            const bc = new THREE.Vector3();
            bb2.getCenter(bc);
            bridgeRaw.position.x -= bc.x;
            bridgeRaw.position.z -= bc.z;
            bridgeRaw.position.y -= bb2.min.y;
            b.position.set(0, -0.52, getStreamZ(0));
            scene.add(b);
        }

        // ===== 4. 新手村（噴泉、可愛木屋、攤販、營火、路標） =====
        placeProp(P.TOWN + "fountain-round-detail.glb", 0, 15, 2.75, 0, -0.04, 2.05);

        // 可愛模組化木屋組裝 helper
        function buildCottage(cx, cz, rotY) {
            const house = new THREE.Group();
            const doorW = Assets.cloneStatic(P.TOWN + "wall-door.glb");
            const winW1 = Assets.cloneStatic(P.TOWN + "wall-window-shutters.glb");
            const winW2 = Assets.cloneStatic(P.TOWN + "wall-window-shutters.glb");
            const backW = Assets.cloneStatic(P.TOWN + "wall-block.glb");
            const roof = Assets.cloneStatic(P.TOWN + "roof-high-gable.glb");
            if (!doorW || !roof) return;

            const box = new THREE.Box3().setFromObject(doorW);
            const wSize = new THREE.Vector3();
            box.getSize(wSize);
            const unit = Math.max(0.5, wSize.x);
            const scale = 4.2 / unit;

            const inner = new THREE.Group();
            const half = unit * 0.5;
            doorW.position.set(0, 0, half);
            inner.add(doorW);
            if (backW) { backW.position.set(0, 0, -half); backW.rotation.y = Math.PI; inner.add(backW); }
            if (winW1) { winW1.position.set(-half, 0, 0); winW1.rotation.y = -Math.PI / 2; inner.add(winW1); }
            if (winW2) { winW2.position.set(half, 0, 0); winW2.rotation.y = Math.PI / 2; inner.add(winW2); }

            const rBox = new THREE.Box3().setFromObject(roof);
            const rSize = new THREE.Vector3();
            rBox.getSize(rSize);
            roof.scale.set((unit * 1.18) / Math.max(0.1, rSize.x), scale * 0.28 + 0.85, (unit * 1.24) / Math.max(0.1, rSize.z));
            roof.position.set(0, wSize.y * 0.96, 0);
            inner.add(roof);

            inner.scale.setScalar(scale);
            house.add(inner);
            house.rotation.y = rotY || 0;
            house.position.set(cx, getTerrainHeight(cx, cz) - 0.12, cz);
            scene.add(house);
            addCollider(cx, cz, 2.85);
        }

        buildCottage(-12.5, 19.5, 0.45);
        buildCottage(-13.5, 6.2, 1.35);
        buildCottage(11.8, 22.0, -0.58);

        placeProp(P.TOWN + "stall-red.glb", -8.5, 12.2, 2.9, 1.1, 0, 1.6);
        placeProp(P.TOWN + "stall-green.glb", 8.2, 15.2, 2.9, -1.2, 0, 1.6);
        placeProp(P.TOWN + "cart.glb", 6.2, 21.8, 2.0, -0.7, 0, 1.35);

        // 營火＋動態火光
        campfirePos = new THREE.Vector3(-4.2, getTerrainHeight(-4.2, 6.4), 6.4);
        placeProp(P.NATURE + "campfire_stones.glb", campfirePos.x, campfirePos.z, 0.95, 0.4, 0, 0.95);
        const fireLight = new THREE.PointLight(0xff9b40, 2.1, 14, 1.5);
        fireLight.position.set(campfirePos.x, campfirePos.y + 1.3, campfirePos.z);
        scene.add(fireLight);
        const flame = new THREE.Mesh(
            new THREE.ConeGeometry(0.32, 0.95, 6),
            new THREE.MeshBasicMaterial({ color: 0xffa630, transparent: true, opacity: 0.9 })
        );
        flame.position.set(campfirePos.x, campfirePos.y + 0.55, campfirePos.z);
        scene.add(flame);

        // 路燈群
        const lampCoords = [
            [-3.8, 2.5], [3.8, 2.5], [-4.2, -14.5], [4.2, -14.5], [-3.8, -33.5], [3.8, -33.5]
        ];
        lampCoords.forEach(([lx, lz]) => {
            placeProp(P.TOWN + "lantern.glb", lx, lz, 3.1, 0, 0, 0.35);
            const pt = new THREE.PointLight(0xffe094, 0.8, 10, 1.8);
            pt.position.set(lx, getTerrainHeight(lx, lz) + 2.8, lz);
            scene.add(pt);
            lanterns.push(pt);
        });

        // 村口路標
        placeProp(P.NATURE + "sign.glb", 3.6, 8.2, 1.55, -0.4, 0, 0.35);

        // 訓練場木柵欄
        for (let i = 0; i < 4; i++) {
            placeProp(P.TOWN + "fence.glb", 14.5 + i * 3.1, 11.4, 1.25, 0, 0, 0.6);
            placeProp(P.TOWN + "fence.glb", 26.2, 0.8 + i * 2.8, 1.25, Math.PI / 2, 0, 0.6);
        }

        // ===== 5. 代數試煉神廟（Shrine of Algebra） =====
        const sx = CFG.WORLD.SHRINE_POS.x;
        const sz = CFG.WORLD.SHRINE_POS.z;
        const sy = getTerrainHeight(sx, sz);

        // 鋪設石台與石階
        for (let ix = -1; ix <= 1; ix++) {
            for (let iz = -1; iz <= 1; iz++) {
                placeProp(P.DUNGEON + "floor_tile_large.gltf", sx + ix * 4.4, sz + iz * 4.4, 0.45, 0, -0.18, 0);
            }
        }
        placeProp(P.DUNGEON + "stairs_wide.gltf", sx, sz + 8.6, 2.35, 0, -1.25, 0);

        // 六根遺跡石柱＋藍旗幟
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const px = sx + Math.cos(ang) * 7.8;
            const pz = sz + Math.sin(ang) * 7.8;
            placeProp(P.DUNGEON + "pillar_decorated.gltf", px, pz, 5.8, -ang, 0, 0.85);
            if (i === 1 || i === 4) {
                placeProp(P.DUNGEON + "banner_patternA_blue.gltf", px * 0.82, pz - 1.1, 3.6, 0, 0, 0);
            }
        }
        placeProp(P.NATURE + "statue_obelisk.glb", sx, sz - 2.2, 7.2, 0, 0, 1.25);
        placeProp(P.DUNGEON + "chest_gold.gltf", sx + 3.8, sz - 1.8, 1.35, -0.5, 0, 0.85);

        // 希卡藍神廟光柱與旋轉符文環
        const beamMat = new THREE.MeshBasicMaterial({
            color: 0x38e8ff,
            transparent: true,
            opacity: 0.24,
            side: THREE.DoubleSide,
            depthWrite: false,
            blending: THREE.AdditiveBlending
        });
        shrineBeam = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 2.2, 58, 18, 1, true), beamMat);
        shrineBeam.position.set(sx, sy + 29, sz - 2.2);
        scene.add(shrineBeam);

        const runeGeo = new THREE.RingGeometry(2.6, 3.15, 36);
        runeGeo.rotateX(-Math.PI / 2);
        shrineRune = new THREE.Mesh(
            runeGeo,
            new THREE.MeshBasicMaterial({
                color: 0x4ef0ff,
                transparent: true,
                opacity: 0.78,
                side: THREE.DoubleSide,
                blending: THREE.AdditiveBlending,
                depthWrite: false
            })
        );
        shrineRune.position.set(sx, sy + 0.35, sz - 2.2);
        scene.add(shrineRune);

        const shrLight = new THREE.PointLight(0x38e8ff, 1.9, 18, 1.4);
        shrLight.position.set(sx, sy + 4.2, sz - 1.6);
        scene.add(shrLight);

        // ===== 6. 自然森林、岩石、花叢 =====
        const treeUrls = [
            P.NATURE + "tree_oak.glb",
            P.NATURE + "tree_detailed.glb",
            P.NATURE + "tree_default.glb",
            P.NATURE + "tree_fat.glb",
            P.NATURE + "tree_pineDefaultA.glb"
        ];
        const rockUrls = [
            P.NATURE + "rock_largeA.glb",
            P.NATURE + "rock_largeB.glb",
            P.NATURE + "rock_largeC.glb",
            P.NATURE + "rock_tallA.glb"
        ];
        const flowerUrls = [
            P.NATURE + "flower_yellowA.glb",
            P.NATURE + "flower_redA.glb",
            P.NATURE + "flower_purpleA.glb"
        ];

        function isClearForNature(x, z, minEdge) {
            if (Math.hypot(x, z) > CFG.WORLD.PLAY_RADIUS - (minEdge || 0)) return false;
            if (Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z) < 16.5) return false;
            if (Math.hypot(x - CFG.WORLD.TRAINING_POS.x, z - CFG.WORLD.TRAINING_POS.z) < 9.5) return false;
            if (Math.hypot(x - sx, z - sz) < 13.5) return false;
            if (getPathDist(x, z) < 5.2) return false;
            if (Math.abs(z - getStreamZ(x)) < 5.8) return false;
            return true;
        }

        for (let i = 0; i < 68; i++) {
            const x = (rand() - 0.5) * 140;
            const z = (rand() - 0.5) * 140;
            if (!isClearForNature(x, z, 2)) continue;
            const url = treeUrls[Math.floor(rand() * treeUrls.length)];
            const h = 5.4 + rand() * 3.4;
            placeProp(url, x, z, h, rand() * Math.PI * 2, -0.15, 0.72);
        }

        for (let i = 0; i < 24; i++) {
            const x = (rand() - 0.5) * 142;
            const z = (rand() - 0.5) * 142;
            if (!isClearForNature(x, z, 0)) continue;
            const url = rockUrls[Math.floor(rand() * rockUrls.length)];
            const h = 1.6 + rand() * 2.4;
            placeProp(url, x, z, h, rand() * Math.PI * 2, -0.18, h * 0.55);
        }

        for (let i = 0; i < 36; i++) {
            const x = (rand() - 0.5) * 124;
            const z = (rand() - 0.5) * 124;
            if (!isClearForNature(x, z, 4)) continue;
            placeProp(P.NATURE + "plant_bushDetailed.glb", x, z, 1.05 + rand() * 0.45, rand() * Math.PI * 2, -0.05, 0);
        }

        for (let i = 0; i < 55; i++) {
            const x = (rand() - 0.5) * 110;
            const z = (rand() - 0.5) * 110;
            if (Math.abs(z - getStreamZ(x)) < 5.0 || getPathDist(x, z) < 3.6) continue;
            if (Math.hypot(x - sx, z - sz) < 9.5) continue;
            const url = flowerUrls[Math.floor(rand() * flowerUrls.length)];
            placeProp(url, x, z, 0.55 + rand() * 0.25, rand() * Math.PI * 2, 0, 0);
        }

        // ===== 7. 遠方大世界地標剪影（魔王城 / 雪山峰 / 遺跡巨環） =====
        const castleGroup = new THREE.Group();
        const castleMat = new THREE.MeshStandardMaterial({ color: 0x3b3859, roughness: 0.9, emissive: 0x20153d, emissiveIntensity: 0.35 });
        const keep = new THREE.Mesh(new THREE.BoxGeometry(18, 28, 16), castleMat);
        keep.position.y = 14;
        castleGroup.add(keep);
        for (const [tx, tz, th] of [[-11, -5, 36], [11, -5, 34], [-9, 7, 24], [9, 7, 24], [0, -2, 46]]) {
            const tower = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.3, th, 7), castleMat);
            tower.position.set(tx, th / 2, tz);
            castleGroup.add(tower);
            const spire = new THREE.Mesh(new THREE.ConeGeometry(3.4, 11, 7), new THREE.MeshStandardMaterial({ color: 0x5c2b59, roughness: 0.8 }));
            spire.position.set(tx, th + 5.2, tz);
            castleGroup.add(spire);
        }
        const evilGlow = new THREE.Mesh(
            new THREE.CylinderGeometry(0.9, 1.8, 70, 10, 1, true),
            new THREE.MeshBasicMaterial({ color: 0xd946ef, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
        );
        evilGlow.position.y = 58;
        castleGroup.add(evilGlow);
        castleGroup.position.set(-8, 10, -148);
        scene.add(castleGroup);

        // 東北雪山峰
        for (const [mx, mz, mr, mh] of [[86, -118, 34, 58], [118, -96, 28, 44], [58, -135, 25, 36]]) {
            const mtn = new THREE.Mesh(
                new THREE.ConeGeometry(mr, mh, 7),
                new THREE.MeshStandardMaterial({ color: 0x7c93ab, roughness: 0.95 })
            );
            mtn.position.set(mx, mh * 0.42, mz);
            scene.add(mtn);
            const cap = new THREE.Mesh(
                new THREE.ConeGeometry(mr * 0.45, mh * 0.42, 7),
                new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.85 })
            );
            cap.position.set(mx, mh * 0.72, mz);
            scene.add(cap);
        }

        // 西北古代遺跡巨環
        const ruins = new THREE.Mesh(
            new THREE.TorusGeometry(18, 2.2, 8, 22, Math.PI * 1.15),
            new THREE.MeshStandardMaterial({ color: 0xc2a36b, roughness: 0.92 })
        );
        ruins.position.set(-96, 12, -98);
        ruins.rotation.y = 0.75;
        scene.add(ruins);

        // ===== 8. 風吹草海（InstancedMesh + 輕量 Vertex Wind Shader） =====
        function buildGrass(count) {
            if (grassMesh) {
                scene.remove(grassMesh);
                grassMesh.geometry.dispose();
                grassMesh.material.dispose();
                grassMesh = null;
            }
            const bladeGeo = new THREE.ConeGeometry(0.11, 0.72, 3, 1);
            bladeGeo.translate(0, 0.36, 0);
            grassUniforms = { uTime: { value: 0 } };
            const gMat = new THREE.MeshStandardMaterial({
                color: 0x62ba4a,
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
                            float sway = sin(uTime * 2.1 + instanceMatrix[3][0] * 0.35 + instanceMatrix[3][2] * 0.27) * 0.19;
                            float tip = clamp(position.y / 0.72, 0.0, 1.0);
                            transformed.x += sway * tip * tip;
                        #endif`
                    );
            };
            grassMesh = new THREE.InstancedMesh(bladeGeo, gMat, count);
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
                if (Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z) < 7.5) continue;
                if (Math.hypot(x - sx, z - sz) < 8.5) continue;
                const y = getTerrainHeight(x, z) - 0.04;
                dummy.position.set(x, y, z);
                dummy.rotation.set(0, gr() * Math.PI * 2, (gr() - 0.5) * 0.18);
                dummy.scale.set(0.8 + gr() * 0.65, 0.65 + gr() * 0.85, 0.8 + gr() * 0.65);
                dummy.updateMatrix();
                grassMesh.setMatrixAt(placed, dummy.matrix);
                gColor.setHSL(0.24 + gr() * 0.05, 0.52 + gr() * 0.14, 0.42 + gr() * 0.16);
                grassMesh.setColorAt(placed, gColor);
                placed++;
            }
            grassMesh.count = placed;
            grassMesh.instanceMatrix.needsUpdate = true;
            if (grassMesh.instanceColor) grassMesh.instanceColor.needsUpdate = true;
            grassMesh.receiveShadow = true;
            scene.add(grassMesh);
        }

        // ===== 9. 可愛野生動物群（鹿 / 狐狸 / 兔） =====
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
                homeX: sp.x, homeZ: sp.z,
                x: sp.x, z: sp.z,
                yaw: rand() * Math.PI * 2,
                targetX: sp.x, targetZ: sp.z,
                timer: 1 + rand() * 3,
                flee: 0,
                speed: sp.speed
            });
        });

        // ===== 10. 訓練場練習史萊姆（M1 測試 3 連揮劍打擊感） =====
        const slimeCoords = [
            [17.5, 2.2], [22.2, 1.8], [19.8, 6.4]
        ];
        slimeCoords.forEach(([mx, mz], idx) => {
            const rig = Assets.cloneSkinned(P.MON + "Green Blob.glb");
            let root = null;
            let mixer = null;
            if (rig) {
                root = Assets.normalizeToGround(rig.scene, 1.45, Math.PI);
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
                id: idx,
                root, mixer, mats,
                homeX: mx, homeZ: mz,
                x: mx, z: mz,
                vx: 0, vz: 0,
                hp: 60, maxHp: 60,
                radius: 0.85,
                flash: 0,
                respawn: 0,
                alive: true,
                bobPhase: idx * 2.1
            });
        });

        // ===== 11. 互動興趣點 (POI) =====
        pointsOfInterest.push(
            { x: 3.6, z: 8.2, r: 4.5, title: "🪧 草原路標", sub: "北上跨過木橋前往「代數試煉神廟」｜東側為柏霖的「揮劍訓練場」" },
            { x: campfirePos.x, z: campfirePos.z, r: 4.5, title: "🔥 旅人營火", sub: "溫暖的火光正劈啪作響。未來 M3 可於此休息回血並切換時間！" },
            { x: CFG.WORLD.TRAINING_POS.x, z: CFG.WORLD.TRAINING_POS.z, r: 8.0, title: "⚔️ 訓練場史萊姆", sub: "對準練習史萊姆揮出 3 連斬（J / 左鍵 / 斬），感受刀光與定格打擊感！" },
            { x: sx, z: sz, r: 9.5, title: "🏛️ 代數試煉神廟", sub: "希卡藍光柱衝破雲霄！M2 將在此解鎖 DSE 題庫與「林克時間」破防戰！" }
        );

        buildGrass(CFG.QUALITY_PRESETS[CFG.DEFAULT_QUALITY].grassCount);

        let worldTime = 0;
        let emberAcc = 0;

        function update(dt, playerPos) {
            worldTime += dt;
            if (grassUniforms) grassUniforms.uTime.value = worldTime;

            // 水面微閃
            waterMat.emissiveIntensity = 0.24 + Math.sin(worldTime * 2.2) * 0.08;

            // 營火閃爍 + 火星
            flame.scale.y = 0.88 + Math.sin(worldTime * 14) * 0.14;
            flame.scale.x = 0.92 + Math.cos(worldTime * 11) * 0.08;
            fireLight.intensity = 1.9 + Math.sin(worldTime * 12) * 0.35;
            emberAcc += dt;
            if (emberAcc > 0.18 && playerPos.distanceTo(campfirePos) < 42) {
                emberAcc = 0;
                vfx.spawnEmber(new THREE.Vector3(campfirePos.x + (Math.random() - 0.5) * 0.4, campfirePos.y + 0.7, campfirePos.z + (Math.random() - 0.5) * 0.4));
            }

            // 路燈微呼吸
            for (let i = 0; i < lanterns.length; i++) {
                lanterns[i].intensity = 0.72 + Math.sin(worldTime * 3.1 + i) * 0.12;
            }

            // 神廟光柱與符文旋轉
            if (shrineRune) {
                shrineRune.rotation.z += dt * 0.42;
                shrineRune.material.opacity = 0.65 + Math.sin(worldTime * 2.6) * 0.2;
            }
            if (shrineBeam) {
                shrineBeam.material.opacity = 0.2 + Math.sin(worldTime * 1.9) * 0.06;
            }

            // 野生動物簡易漫步與避開主角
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

            // 訓練史萊姆物理回彈與重生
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
                // 輕微往原點彈回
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
            // 地圖圓形高崖邊界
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
