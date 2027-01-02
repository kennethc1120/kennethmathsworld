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
        if (activeZoneId === "zone_secret") return 0.0;
        if (activeZoneId === "zone5") return 0.5;

        // Zone 2：金色沙漠沙丘 + 風蝕沙脊 + 西南綠洲盆地 + 中央鬥獸場 + 東方抬高太陽神廟
        if (activeZoneId === "zone2") {
            let h = Math.sin(x * 0.055 + z * 0.03) * 1.45 + Math.cos(z * 0.045 - x * 0.025) * 0.85
                + Math.sin(x * 0.14 - z * 0.09) * 0.42 + Math.cos((x + z) * 0.11) * 0.28 + 0.5;
            // 西南綠洲盆地 (-34, 22)
            const dOasis = Math.hypot(x + 34, z - 22);
            if (dOasis < 15.5) h += (-1.1 - h) * (1 - smoothstep(6.2, 15.5, dOasis));
            // 出生營地觀景高台 (-35, 36)（居高臨下俯瞰綠洲、市集、鬥獸場與太陽聖殿）
            const dCamp = Math.hypot(x + 35, z - 36);
            h = h + (2.2 - h) * (1 - smoothstep(7.5, 14.5, dCamp));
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

        // Zone 3：高海拔冰峰雪山 + 層疊雪脊 + 中央結冰湖泊與雪島 + 東南木營 + 西北極光高峰神廟
        if (activeZoneId === "zone3") {
            let h = Math.sin(x * 0.045) * Math.cos(z * 0.045) * 2.1
                + Math.sin(x * 0.12 + z * 0.08) * 0.55 + Math.cos(z * 0.15 - x * 0.07) * 0.38 + 1.2;
            // 中央結冰湖 (4, 2), rx=19, rz=15
            const dLake = Math.hypot((x - 4) / 19, (z - 2) / 15);
            if (dLake < 1.35) {
                const lakeH = 0.15;
                h = h + (lakeH - h) * (1 - smoothstep(0.88, 1.35, dLake));
            }
            // 湖中小雪島 (4, 2)
            const dIslet = Math.hypot(x - 4, z - 2);
            if (dIslet < 7.5) h += (1.25 - h) * (1 - smoothstep(3.2, 7.5, dIslet));
            // 東南觀景高崖營地 (34, 30) 俯瞰結冰湖谷與西北極地觀測塔
            const dCamp = Math.hypot(x - 34, z - 30);
            h = h + (3.0 - h) * (1 - smoothstep(7.5, 15.0, dCamp));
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
        if (activeZoneId === "zone_secret") return 0.0;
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
            P.TOWN + "Prop_WoodenFence_Single.gltf",
            P.LANDMARKS + "Skyline_MountainRing.glb"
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
                P.PROPS + "Prop_Potion.glb", P.PROPS + "Prop_Scroll.glb", P.PROPS + "Prop_OpenBook.glb",
                P.PROPS + "Prop_CoinPouch.glb", P.PROPS + "Prop_Hammer.glb",
                P.RTS + "RTS_Windmill.glb", P.RTS + "RTS_MarketStalls.glb",
                P.RTS + "RTS_Farm.glb", P.RTS + "RTS_WatchTower.glb",
                P.QUEST_MON + "Forest_Bandit.glb",
                P.CHAR + "animal-deer.glb", P.CHAR + "animal-fox.glb", P.CHAR + "animal-bunny.glb",
                P.MON + "Green Blob.glb", P.MON + "Pink Blob.glb", P.MON + "Mushnub.glb",
                P.MON + "Mushnub Evolved.glb", P.MON + "Orc Enemy.glb"
            ]);
        }
        const zExtras = [];
        if (zoneId === "zone2") {
            zExtras.push(
                P.HERO + "NPC_Explorer_Anne.glb",
                P.RTS + "RTS_Temple.glb", P.RTS + "RTS_GoldRocks.glb",
                P.LANDMARKS + "Ruins_OasisPalace.glb",
                P.LANDMARKS + "Ruins_PalmTree.glb",
                P.LANDMARKS + "Ruins_MarketTent.glb",
                P.LANDMARKS + "Ruins_MushroomRock.glb",
                P.NATURE + "DeadTree_1.gltf", P.NATURE + "DeadTree_2.gltf",
                P.DUNGEON + "wall_broken.gltf", P.DUNGEON + "rubble_large.gltf",
                P.DUNGEON + "barrel_large_decorated.gltf", P.DUNGEON + "crates_stacked.gltf",
                P.CHAR + "animal-eagle.glb", P.CHAR + "animal-crab.glb"
            );
        } else if (zoneId === "zone_secret") {
            return [P.QUEST_MON + "Kenneth.glb"];
        } else if (zoneId === "zone3") {
            zExtras.push(
                P.HERO + "Barbarian.glb",
                P.PROPS + "boss_sword.glb",
                P.RTS + "RTS_WatchTower.glb", P.RTS + "RTS_Mine.glb",
                P.LANDMARKS + "Snow_Pine.glb",
                P.LANDMARKS + "Snow_WatchTower.glb",
                P.LANDMARKS + "Snow_ExposedCliff.glb",
                P.NATURE + "DeadTree_1.gltf", P.NATURE + "DeadTree_2.gltf",
                P.TOWN + "Wall_Plaster_Door_Flat.gltf", P.TOWN + "Door_1_Flat.gltf",
                P.TOWN + "Wall_Plaster_Window_Wide_Flat.gltf", P.TOWN + "Wall_Plaster_WoodGrid.gltf",
                P.TOWN + "Wall_Plaster_Straight.gltf", P.TOWN + "Roof_RoundTiles_4x4.gltf",
                P.TOWN + "Prop_Chimney.gltf",
                P.DUNGEON + "barrel_large_decorated.gltf", P.DUNGEON + "crates_stacked.gltf",
                P.CHAR + "animal-polar.glb", P.CHAR + "animal-penguin.glb"
            );
        } else if (zoneId === "zone4") {
            zExtras.push(
                P.HERO + "NPC_Bard_Henry.glb",
                P.RTS + "RTS_Mine.glb", P.RTS + "RTS_GoldRocks.glb", P.RTS + "RTS_CastleGate.glb",
                P.LANDMARKS + "Volcano_RuinedGate.glb",
                P.LANDMARKS + "Volcano_AltarSpire.glb",
                P.NATURE + "DeadTree_1.gltf", P.NATURE + "DeadTree_2.gltf", P.NATURE + "DeadTree_3.gltf",
                P.DUNGEON + "wall_broken.gltf", P.DUNGEON + "wall_cracked.gltf", P.DUNGEON + "rubble_large.gltf",
                P.DUNGEON + "barrel_large_decorated.gltf", P.DUNGEON + "crates_stacked.gltf"
            );
        } else if (zoneId === "zone5") {
            zExtras.push(
                P.HERO + "Mage.glb",
                P.RTS + "RTS_CastleGate.glb", P.RTS + "RTS_StoneTower.glb",
                P.LANDMARKS + "Citadel_CathedralRuins.glb",
                P.LANDMARKS + "Citadel_BridgeArch.glb",
                P.DUNGEON + "wall_broken.gltf",
                P.DUNGEON + "rubble_large.gltf"
            );
        }
        // 加入該區怪物模型
        const spawns = (DQ.ZONE_SPAWNS && DQ.ZONE_SPAWNS[zoneId]) || [];
        spawns.forEach((sp) => {
            const tpl = DQ.MONSTERS && DQ.MONSTERS[sp.type];
            if (tpl) zExtras.push((tpl.fromQuestMon ? P.QUEST_MON : (tpl.fromChar ? P.CHAR : P.MON)) + tpl.file);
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
        let buntingGroups = [];
        let spinningProps = [];
        let waterfallMeshes = [];
        let auroraMeshes = [];
        let sunShafts = [];
        let waterShaderUniforms = null;
        let campfirePos = null;
        let challengePillarPos = null;
        let secretSwordGroup = null;
        let secretSwordPos = null;
        let citadelSealActive = false;
        let citadelSealMesh = null;
        let grassUniforms = null;
        let grassMesh = null;
        let flowerMesh = null;
        let shrubMesh = null;
        let shrineRune = null;
        let shrineBeam = null;
        let fireLight = null;
        let weatherPts = null;
        let dynamicDisposables = [];
        let mistUniformsList = [];
        let instBatches = null;
        let lodEntries = [];
        let lodTimer = 0;
        let visualQualityKey = (CFG.QUALITY_PRESETS[CFG.DEFAULT_QUALITY] ? CFG.DEFAULT_QUALITY : "medium");
        let currentGrassCount = (CFG.QUALITY_PRESETS[visualQualityKey] || CFG.QUALITY_PRESETS.medium).grassCount;
        const BATCHABLE_RE = /(Pebble_Round|Flower_|Clover_|Fern_|Mushroom_|Bush_|Rock_Medium|RockPath_|CommonTree_|TwistedTree_|Pine_|DeadTree_|Snow_Pine|Snow_ExposedCliff|Ruins_PalmTree|Ruins_MushroomRock|rubble_large)/i;
        const NO_SHADOW_RE = /(Pebble_Round|Flower_|Clover_|Fern_|Mushroom_|Bush_|RockPath_|rubble_large)/i;
        const SMALL_CLUTTER_RE = /(Pebble_Round|Flower_|Clover_|Fern_|Mushroom_|Bush_)/i;
        const INST_OCC_RE = /(CommonTree_|TwistedTree_|Pine_|DeadTree_|Snow_Pine|Snow_ExposedCliff|Ruins_PalmTree|Ruins_MushroomRock)/i;
        const instOccUniforms = {
            uOccCam: { value: new THREE.Vector3() },
            uOccTarget: { value: new THREE.Vector3() },
            uOccEnabled: { value: 0.0 }
        };
        const terrainCloudUniform = { value: 0 };
        const windTimeUniform = { value: 0 };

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

        function addContactAO(x, z, rx, rz, opacity) {
            if (!procTex || !procTex.aoMap) return null;
            const mat = new THREE.MeshBasicMaterial({
                map: procTex.aoMap,
                transparent: true,
                opacity: opacity !== undefined ? opacity : 0.45,
                depthWrite: false
            });
            const disc = new THREE.Mesh(new THREE.PlaneGeometry(rx || 2.0, rz || rx || 2.0).rotateX(-Math.PI / 2), mat);
            disc.position.set(x, getTerrainHeight(x, z) + 0.03, z);
            zoneGroup.add(trackDyn(disc));
            return disc;
        }

        function placeProp(url, x, z, targetH, rotY, yOffset, colliderR, opts) {
            // 自動 InstancedMesh 批次合併：將大量重複樹、石、花、草、碎石合併 draw call！
            if (instBatches && BATCHABLE_RE.test(url || "") && Assets.has && Assets.has(url)) {
                const noShadow = NO_SHADOW_RE.test(url || "") || (opts && opts.castShadow === false);
                const key = url + (noShadow ? "|ns" : "|cs");
                let bucket = instBatches.get(key);
                if (!bucket) {
                    bucket = { url, castShadow: !noShadow, receiveShadow: true, isSmall: SMALL_CLUTTER_RE.test(url || ""), items: [] };
                    instBatches.set(key, bucket);
                }
                const y = getWalkableHeight(x, z) + (yOffset || 0);
                bucket.items.push({ x, y, z, targetH, rotY: rotY || 0 });
                if (colliderR && colliderR > 0) {
                    addCollider(x, z, colliderR);
                    if (colliderR >= 0.55) addContactAO(x, z, colliderR * 3.0, colliderR * 3.0, 0.48);
                }
                return null;
            }
            const raw = Assets.cloneStatic(url, opts);
            if (!raw) return null;
            const g = Assets.normalizeToGround(raw, targetH, rotY || 0);
            const y = getWalkableHeight(x, z) + (yOffset || 0);
            g.position.set(x, y, z);
            zoneGroup.add(g);
            if (colliderR && colliderR > 0) {
                addCollider(x, z, colliderR);
                const isPineProp = /Pine_1|Pine_2|Snow_Pine/i.test(url || "");
                if (isPineProp) {
                    const aoR = Math.max(colliderR * 3.8, (targetH || 6) * 0.42);
                    addContactAO(x, z, aoR, aoR, 0.58);
                } else if (colliderR >= 0.55) {
                    addContactAO(x, z, colliderR * 3.1, colliderR * 3.1, 0.50);
                }
            } else if (/Pine_1|Pine_2|Snow_Pine/i.test(url || "")) {
                const aoR = Math.max(2.4, (targetH || 6) * 0.42);
                addContactAO(x, z, aoR, aoR, 0.58);
            }
            const wantOcc = (colliderR >= 0.35) || /(pillar|column|wall_|arch|gate|lamp|lantern|torch|tower|tree|pine|palm|windmill|temple|shrine|tent|stall|flag|banner|bunting|chest|barrel|crate|ramp|slope|sign|fence|sword_shield)/i.test(url || "");
            if (wantOcc) {
                const baseOccR = Math.max(colliderR || 0.85, targetH >= 4.2 ? targetH * 0.34 : (colliderR || 0.85) * 1.15);
                const effOccR = /Tree|Pine|Palm/i.test(url || "") ? Math.max(baseOccR, 2.6) : baseOccR;
                occluderMeshes.push({ root: g, x, z, r: effOccR });
            } else if (NO_SHADOW_RE.test(url || "") && (!opts || opts.castShadow === undefined)) {
                g.traverse((o) => { if (o.isMesh) o.castShadow = false; });
            }
            return g;
        }

        function flushInstancedBatches() {
            if (!instBatches) return;
            const _dummy = new THREE.Object3D();
            const _m = new THREE.Matrix4();
            const _subPos = new THREE.Vector3();
            const _subQuat = new THREE.Quaternion();
            const _subScale = new THREE.Vector3();
            const _box = new THREE.Box3();
            const _size = new THREE.Vector3();
            const _center = new THREE.Vector3();

            instBatches.forEach((bucket) => {
                if (!bucket.items.length) return;
                const proto = Assets.cloneStatic(bucket.url, { castShadow: bucket.castShadow, receiveShadow: bucket.receiveShadow });
                if (!proto) return;
                proto.updateMatrixWorld(true);
                _box.setFromObject(proto);
                _box.getSize(_size);
                _box.getCenter(_center);
                const rawH = Math.max(0.001, _size.y);
                const cx = _center.x, cz = _center.z, minY = _box.min.y;

                const isSnowPine = /Snow_Pine/i.test(bucket.url);
                const pineDeepGreen = isSnowPine ? new THREE.Color(0x2f5a56) : null;
                const pineSnowSoft = isSnowPine ? new THREE.Color(0xe6f0fa) : null;
                const subMeshes = [];
                proto.traverse((o) => {
                    if (o.isMesh && o.geometry) {
                        o.updateMatrixWorld(true);
                        let m = o.material;
                        // 柔化 Snow_Pine 硬青藍葉底與純白雪頂，令雪松融入冷藍雪山氣氛
                        if (isSnowPine && m && typeof m.clone === "function") {
                            const fixPineMat = (src) => {
                                if (!src || !src.isMeshStandardMaterial) return src;
                                const cm = src.clone();
                                if (cm.color) {
                                    const cr = cm.color.r, cg = cm.color.g, cb = cm.color.b;
                                    if (cb > cr * 1.15 && cg > cr * 1.08) {
                                        cm.color.lerp(pineDeepGreen, 0.58);
                                        cm.roughness = 0.88;
                                        cm.metalness = 0.02;
                                    } else if (cr > 0.88 && cg > 0.88 && cb > 0.88) {
                                        cm.color.copy(pineSnowSoft);
                                        cm.roughness = 0.90;
                                    }
                                }
                                return cm;
                            };
                            m = Array.isArray(m) ? m.map(fixPineMat) : fixPineMat(m);
                        }
                        subMeshes.push({ geo: o.geometry, mat: m, localMat: o.matrixWorld.clone() });
                    }
                });
                if (!subMeshes.length) return;

                const count = bucket.items.length;
                const enableInstOcc = INST_OCC_RE.test(bucket.url);
                const isTreeBucket = /Tree|Pine|Palm/i.test(bucket.url);
                const occRadius = /(ExposedCliff|MushroomRock)/i.test(bucket.url) ? 3.2 : 2.8;
                function patchInstOccMat(mat) {
                    if (!mat || typeof mat.clone !== "function" || typeof mat.onBeforeCompile !== "function") return mat;
                    const cm = mat.clone();
                    const prevCompile = cm.onBeforeCompile;
                    const protoKey = THREE.Material && THREE.Material.prototype && THREE.Material.prototype.customProgramCacheKey;
                    const prevKey = (typeof cm.customProgramCacheKey === "function" && cm.customProgramCacheKey !== protoKey)
                        ? cm.customProgramCacheKey
                        : null;
                    cm.onBeforeCompile = function (shader, r) {
                        if (typeof prevCompile === "function") prevCompile.call(this, shader, r);
                        if (!shader || !shader.vertexShader || !shader.fragmentShader) return;
                        shader.uniforms.uOccCam = instOccUniforms.uOccCam;
                        shader.uniforms.uOccTarget = instOccUniforms.uOccTarget;
                        shader.uniforms.uOccEnabled = instOccUniforms.uOccEnabled;
                        shader.uniforms.uOccRadius = { value: occRadius };
                        if (isTreeBucket) shader.uniforms.uWindTime = windTimeUniform;
                        if (shader.vertexShader.includes("#include <common>") && shader.vertexShader.includes("#include <begin_vertex>")) {
                            shader.vertexShader = shader.vertexShader
                                .replace(
                                    "#include <common>",
                                    `#include <common>
                                    uniform vec3 uOccCam;
                                    uniform vec3 uOccTarget;
                                    uniform float uOccEnabled;
                                    uniform float uOccRadius;
                                    ${isTreeBucket ? "uniform float uWindTime;" : ""}
                                    varying float vDqOccFade;`
                                )
                                .replace(
                                    "#include <begin_vertex>",
                                    `#include <begin_vertex>
                                    vDqOccFade = 1.0;
                                    #ifdef USE_INSTANCING
                                        vec2 _oWp = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xz;
                                        ${isTreeBucket ? `
                                        {
                                            float _wMask = smoothstep(0.85, 3.8, transformed.y);
                                            float _wSw = sin(uWindTime * 1.55 + _oWp.x * 0.22 + _oWp.y * 0.19) * 0.055 * _wMask;
                                            transformed.x += _wSw;
                                            transformed.z += _wSw * 0.6;
                                        }` : ""}
                                        if (uOccEnabled > 0.5) {
                                            vec2 _oA = uOccTarget.xz;
                                            vec2 _oB = uOccCam.xz;
                                            vec2 _oAB = _oB - _oA;
                                            float _oLenSq = dot(_oAB, _oAB);
                                            if (_oLenSq > 0.001) {
                                                float _oT = clamp(dot(_oWp - _oA, _oAB) / _oLenSq, 0.0, 0.98);
                                                vec2 _oP = _oA + _oAB * _oT;
                                                float _oD = length(_oWp - _oP);
                                                float _oSoft = smoothstep(uOccRadius * 0.32, uOccRadius * 1.18, _oD);
                                                vDqOccFade = mix(0.18, 1.0, _oSoft);
                                            }
                                        }
                                    #endif`
                                );
                        }
                        if (shader.fragmentShader.includes("#include <common>") && shader.fragmentShader.includes("#include <dithering_fragment>")) {
                            shader.fragmentShader = shader.fragmentShader
                                .replace(
                                    "#include <common>",
                                    `#include <common>
                                    varying float vDqOccFade;
                                    float dqBayer4(vec2 p) {
                                        vec2 m = mod(floor(p), 4.0);
                                        vec2 m2 = mod(m, 2.0);
                                        vec2 h2 = floor(m * 0.5);
                                        float i0 = (m2.x < 0.5) ? (m2.y < 0.5 ? 0.0 : 3.0) : (m2.y < 0.5 ? 2.0 : 1.0);
                                        float i1 = (h2.x < 0.5) ? (h2.y < 0.5 ? 0.0 : 3.0) : (h2.y < 0.5 ? 2.0 : 1.0);
                                        return (i0 * 4.0 + i1) / 16.0;
                                    }`
                                )
                                .replace(
                                    "#include <dithering_fragment>",
                                    `if (vDqOccFade < 0.99 && dqBayer4(gl_FragCoord.xy) > vDqOccFade) discard;
                                    #include <dithering_fragment>`
                                );
                        }
                    };
                    cm.customProgramCacheKey = function () {
                        const base = prevKey ? prevKey.call(this) : "dq_std";
                        return (base || "dq_std") + "_instocc_" + occRadius + (isTreeBucket ? "_wind" : "");
                    };
                    dynamicDisposables.push(cm);
                    return cm;
                }
                subMeshes.forEach((sm) => {
                    const instMat = enableInstOcc
                        ? (Array.isArray(sm.mat) ? sm.mat.map(patchInstOccMat) : patchInstOccMat(sm.mat))
                        : sm.mat;
                    const im = new THREE.InstancedMesh(sm.geo, instMat, count);
                    im.castShadow = bucket.castShadow;
                    im.receiveShadow = bucket.receiveShadow;
                    const smMat = sm.localMat;
                    for (let i = 0; i < count; i++) {
                        const it = bucket.items[i];
                        const s = it.targetH / rawH;
                        // Transform = Translate(it.x, it.y, it.z) * RotateY(it.rotY) * Scale(s) * Translate(-cx, -minY, -cz) * smMat
                        _dummy.position.set(it.x, it.y, it.z);
                        _dummy.rotation.set(0, it.rotY, 0);
                        _dummy.scale.set(s, s, s);
                        _dummy.updateMatrix();
                        _m.makeTranslation(-cx, -minY, -cz);
                        _m.multiply(smMat);
                        _m.premultiply(_dummy.matrix);
                        im.setMatrixAt(i, _m);
                    }
                    im.instanceMatrix.needsUpdate = true;
                    // Compute bounding sphere for frustum culling
                    try { im.computeBoundingSphere(); } catch (_) {}
                    zoneGroup.add(im);
                    dynamicDisposables.push(im);
                    if (bucket.isSmall) {
                        lodEntries.push({ obj: im, isSmall: true });
                    }
                });
            });
            instBatches = null;
        }

        function clearZoneGroup() {
            while (zoneGroup.children.length > 0) {
                const c = zoneGroup.children.pop();
                if (c === grassMesh) grassMesh = null;
                if (c === flowerMesh) flowerMesh = null;
                if (c === shrubMesh) shrubMesh = null;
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
            mistUniformsList = [];
            colliders = [];
            occluderMeshes = [];
            pointsOfInterest = [];
            animals = [];
            fireSprites = [];
            lanterns = [];
            castleRings = [];
            buntingGroups = [];
            spinningProps = [];
            waterfallMeshes = [];
            citadelSealMesh = null;
            citadelSealActive = false;
            auroraMeshes = [];
            sunShafts = [];
            waterShaderUniforms = null;
            campfirePos = null;
            challengePillarPos = null;
            secretSwordGroup = null;
            secretSwordPos = null;
            shrineRune = null;
            shrineBeam = null;
            fireLight = null;
            weatherPts = null;
            instBatches = null;
            lodEntries = [];
            lodTimer = 0;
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
            grassMesh.frustumCulled = false;
            const dummy = new THREE.Object3D();
            const gColor = new THREE.Color();
            let placed = 0;
            const gr = mulberry32(8877);
            for (let i = 0; i < count * 2 && placed < count; i++) {
                const x = (gr() - 0.5) * 128;
                const z = (gr() - 0.5) * 128;
                if (Math.hypot(x, z) > 64) continue;
                if (getPathDist(x, z) < 3.85) continue;
                if (Math.abs(z - getStreamZ(x)) < 4.5) continue;
                if (Math.hypot(x - CFG.WORLD.VILLAGE_POS.x, z - CFG.WORLD.VILLAGE_POS.z) < 10.6) continue;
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

        // 雙層 LOD 植物：雙色野花叢 ＋ 村邊／岸邊過渡矮灌木（僅 +2 draw calls，按畫質自動調節密度）
        function buildFloraLOD(grassCount) {
            if (flowerMesh) {
                zoneGroup.remove(flowerMesh);
                if (flowerMesh.geometry) flowerMesh.geometry.dispose();
                if (flowerMesh.material) flowerMesh.material.dispose();
                flowerMesh = null;
            }
            if (shrubMesh) {
                zoneGroup.remove(shrubMesh);
                if (shrubMesh.geometry) shrubMesh.geometry.dispose();
                if (shrubMesh.material) shrubMesh.material.dispose();
                shrubMesh = null;
            }
            if (activeZoneId !== "zone1" && activeZoneId !== "zone2") return;

            const isDesert = activeZoneId === "zone2";
            const flowerCount = Math.min(320, Math.max(36, Math.round((grassCount || 750) * 0.18)));
            const shrubCount = Math.min(90, Math.max(12, Math.round((grassCount || 750) * 0.05)));

            // Layer 1：低面數雙色野花叢（InstancedMesh + 柔和微風擺動）
            const fGeo = new THREE.OctahedronGeometry(0.18, 0);
            fGeo.scale(1.15, 0.52, 1.15);
            fGeo.translate(0, 0.24, 0);
            const fMat = new THREE.MeshStandardMaterial({
                color: 0xffffff,
                roughness: 0.72,
                metalness: 0.0
            });
            if (typeof fMat.onBeforeCompile === "function") {
                fMat.onBeforeCompile = (shader) => {
                    shader.uniforms.uWindTime = windTimeUniform;
                    shader.vertexShader = shader.vertexShader
                        .replace("#include <common>", "#include <common>\nuniform float uWindTime;")
                        .replace(
                            "#include <begin_vertex>",
                            `#include <begin_vertex>
                            #ifdef USE_INSTANCING
                                float _fw = sin(uWindTime * 2.1 + instanceMatrix[3][0] * 0.45 + instanceMatrix[3][2] * 0.4) * 0.045;
                                transformed.x += _fw;
                                transformed.z += _fw * 0.5;
                            #endif`
                        );
                };
            }
            flowerMesh = new THREE.InstancedMesh(fGeo, fMat, flowerCount);
            const dummy = new THREE.Object3D();
            const fCol = new THREE.Color();
            const palette = isDesert
                ? [0xf59e0b, 0xfb7185, 0xfef3c7, 0xd9f99d]
                : [0xfde047, 0x7dd3fc, 0xf9a8d4, 0xfffbeb];
            const fr = mulberry32(isDesert ? 4421 : 3319);
            let fPlaced = 0;
            for (let i = 0; i < flowerCount * 4 && fPlaced < flowerCount; i++) {
                const x = (fr() - 0.5) * 108;
                const z = (fr() - 0.5) * 108;
                if (Math.hypot(x, z) > 58) continue;
                if (!isDesert) {
                    if (getPathDist(x, z) < 3.6 || Math.abs(z - getStreamZ(x)) < 4.2) continue;
                    if (Math.hypot(x, z + 56) < 8.5 || Math.hypot(x, z - 14) < 7.2) continue;
                } else {
                    const dOasis = Math.hypot(x + 34, z - 22);
                    if (dOasis < 10.6 || dOasis > 24.0) continue;
                }
                const y = getTerrainHeight(x, z) - 0.02;
                dummy.position.set(x, y, z);
                dummy.rotation.set(0, fr() * Math.PI * 2, (fr() - 0.5) * 0.2);
                const sc = 0.72 + fr() * 0.68;
                dummy.scale.set(sc, sc * (0.85 + fr() * 0.45), sc);
                dummy.updateMatrix();
                flowerMesh.setMatrixAt(fPlaced, dummy.matrix);
                fCol.setHex(palette[Math.floor(fr() * palette.length)]);
                flowerMesh.setColorAt(fPlaced, fCol);
                fPlaced++;
            }
            flowerMesh.count = fPlaced;
            flowerMesh.instanceMatrix.needsUpdate = true;
            if (flowerMesh.instanceColor) flowerMesh.instanceColor.needsUpdate = true;
            flowerMesh.castShadow = false;
            flowerMesh.receiveShadow = true;
            zoneGroup.add(flowerMesh);

            // Layer 2：低面數過渡矮灌木（沿村邊／河岸／綠洲自然分布）
            const sGeo = new THREE.DodecahedronGeometry(0.45, 0);
            sGeo.scale(1.22, 0.72, 1.15);
            sGeo.translate(0, 0.24, 0);
            const sMat = new THREE.MeshStandardMaterial({
                color: 0xffffff,
                roughness: 0.90,
                metalness: 0.0
            });
            shrubMesh = new THREE.InstancedMesh(sGeo, sMat, shrubCount);
            const sCol = new THREE.Color();
            const sr = mulberry32(isDesert ? 6611 : 5507);
            let sPlaced = 0;
            for (let i = 0; i < shrubCount * 6 && sPlaced < shrubCount; i++) {
                let x = 0, z = 0;
                if (!isDesert) {
                    if (sPlaced < Math.floor(shrubCount * 0.4)) {
                        // 沿石板大道兩側與村屋邊緣過渡
                        const side = sr() > 0.5 ? 1 : -1;
                        x = side * (5.05 + sr() * 1.45);
                        z = -18 + sr() * 22;
                    } else {
                        const side = sr() > 0.5 ? 1 : -1;
                        x = (sr() - 0.5) * 90;
                        z = getStreamZ(x) + side * (4.4 + sr() * 2.2);
                    }
                    if (Math.abs(x) < 3.9 || Math.hypot(x, z - 14) < 8.4) continue;
                } else {
                    const ang = sr() * Math.PI * 2;
                    const rad = 11.4 + sr() * 5.8;
                    x = -34 + Math.cos(ang) * rad;
                    z = 22 + Math.sin(ang) * rad;
                }
                const y = getTerrainHeight(x, z) - 0.06;
                dummy.position.set(x, y, z);
                dummy.rotation.set(0, sr() * Math.PI * 2, 0);
                const sc = 0.72 + sr() * 0.65;
                dummy.scale.set(sc, sc * (0.78 + sr() * 0.42), sc);
                dummy.updateMatrix();
                shrubMesh.setMatrixAt(sPlaced, dummy.matrix);
                sCol.setHSL(isDesert ? (0.21 + sr() * 0.05) : (0.28 + sr() * 0.06), isDesert ? 0.34 : 0.48, isDesert ? (0.26 + sr() * 0.08) : (0.20 + sr() * 0.08));
                shrubMesh.setColorAt(sPlaced, sCol);
                sPlaced++;
            }
            shrubMesh.count = sPlaced;
            shrubMesh.instanceMatrix.needsUpdate = true;
            if (shrubMesh.instanceColor) shrubMesh.instanceColor.needsUpdate = true;
            shrubMesh.castShadow = false;
            shrubMesh.receiveShadow = true;
            zoneGroup.add(shrubMesh);
        }

        function buildWeather(kind) {
            if (!kind || kind === "none") return;
            const cnt = CFG.IS_MOBILE ? 120 : ((kind === "arcane" || kind === "ember") ? 360 : 260);
            const posArr = new Float32Array(cnt * 3);
            for (let i = 0; i < cnt; i++) {
                posArr[i * 3] = (Math.random() - 0.5) * 116;
                posArr[i * 3 + 1] = 0.6 + Math.random() * 26;
                posArr[i * 3 + 2] = (Math.random() - 0.5) * 116;
            }
            const geo = new THREE.BufferGeometry();
            geo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
            const cfgMap = {
                pollen: { col: 0xfff5c0, size: 0.34, opacity: 0.55, add: true },
                dust:   { col: 0xfde68a, size: 0.42, opacity: 0.46, add: false },
                snow:   { col: 0xf0f9ff, size: 0.42, opacity: 0.82, add: false },
                ember:  { col: 0xff8c42, size: 0.38, opacity: 0.84, add: true },
                arcane: { col: 0xa5b4fc, size: 0.50, opacity: 0.84, add: true }
            };
            const wc = cfgMap[kind] || cfgMap.pollen;
            const mat = new THREE.PointsMaterial({
                color: wc.col,
                map: procTex && procTex.glowSprite ? procTex.glowSprite : undefined,
                size: wc.size,
                transparent: true,
                opacity: wc.opacity,
                depthWrite: false,
                blending: wc.add && THREE.AdditiveBlending ? THREE.AdditiveBlending : (THREE.NormalBlending || 1)
            });
            weatherPts = new THREE.Points(geo, mat);
            weatherPts.userData = { kind };
            const qPreset = CFG.QUALITY_PRESETS[visualQualityKey] || CFG.QUALITY_PRESETS.medium;
            weatherPts.visible = qPreset.weatherEnabled !== false;
            zoneGroup.add(trackDyn(weatherPts));
        }

        function enhanceTerrainMaterial(mat, zCfg) {
            if (CFG.IS_MOBILE || !mat || typeof mat.onBeforeCompile !== "function") return mat;
            const cliffHex = (zCfg && zCfg.terrain && zCfg.terrain.cliff) !== undefined ? zCfg.terrain.cliff : 0x4a5d73;
            const cloudStr = (zCfg && (zCfg.biome === "plains" || zCfg.biome === "desert" || zCfg.biome === "snow")) ? 0.11 : 0.0;
            mat.onBeforeCompile = (shader) => {
                if (!shader || !shader.vertexShader || !shader.fragmentShader) return;
                if (!shader.fragmentShader.includes("#include <color_fragment>")) return;
                shader.uniforms.uCliffColor = { value: new THREE.Color(cliffHex) };
                shader.uniforms.uCloudTime = terrainCloudUniform;
                shader.uniforms.uCloudStrength = { value: cloudStr };
                shader.vertexShader = shader.vertexShader
                    .replace(
                        "#include <common>",
                        `#include <common>
                        varying vec3 vDqWorldPos;
                        varying vec3 vDqWorldNormal;`
                    )
                    .replace(
                        "#include <worldpos_vertex>",
                        `#include <worldpos_vertex>
                        vec4 dqWp = modelMatrix * vec4(transformed, 1.0);
                        vDqWorldPos = dqWp.xyz;
                        vDqWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
                    );
                shader.fragmentShader = shader.fragmentShader
                    .replace(
                        "#include <common>",
                        `#include <common>
                        uniform vec3 uCliffColor;
                        uniform float uCloudTime;
                        uniform float uCloudStrength;
                        varying vec3 vDqWorldPos;
                        varying vec3 vDqWorldNormal;`
                    )
                    .replace(
                        "#include <color_fragment>",
                        `#include <color_fragment>
                        {
                            // 去重複（Anti-tiling）：旋轉多頻噪音＋細微色差，打散沙／草／石板平鋪重複感
                            vec2 rq = vec2(vDqWorldPos.x * 0.866 - vDqWorldPos.z * 0.5, vDqWorldPos.x * 0.5 + vDqWorldPos.z * 0.866);
                            float macroN = sin(vDqWorldPos.x * 0.055) * cos(vDqWorldPos.z * 0.055);
                            float rotN = sin(rq.x * 0.14 + cos(rq.y * 0.11) * 1.3) * cos(rq.y * 0.13 - sin(rq.x * 0.09) * 1.1);
                            float microN = sin(vDqWorldPos.x * 0.31 + vDqWorldPos.z * 0.23) * cos(vDqWorldPos.z * 0.29 - vDqWorldPos.x * 0.17);
                            float toneVar = 1.0 + macroN * 0.07 + rotN * 0.048 + microN * 0.036;
                            vec3 warmShift = vec3(1.0 + rotN * 0.025, 1.0, 1.0 - rotN * 0.025);
                            diffuseColor.rgb *= toneVar * warmShift;
                            // 緩慢移動嘅柔邊雲影（純 Shader 運算，幾乎零 FPS 負擔）
                            if (uCloudStrength > 0.001) {
                                vec2 cp = vDqWorldPos.xz * 0.022 + vec2(uCloudTime * 0.045, uCloudTime * 0.022);
                                float cloudShad = smoothstep(0.32, 0.85, sin(cp.x + sin(cp.y * 0.8)) * cos(cp.y - cos(cp.x * 0.7)) * 0.5 + 0.5);
                                diffuseColor.rgb *= (1.0 - cloudShad * uCloudStrength);
                            }
                            float slope = 1.0 - clamp(abs(vDqWorldNormal.y), 0.0, 1.0);
                            float rockMask = smoothstep(0.16, 0.44, slope);
                            float strata = 0.88 + 0.12 * sin(vDqWorldPos.y * 2.8 + vDqWorldPos.x * 0.25);
                            diffuseColor.rgb = mix(diffuseColor.rgb, uCliffColor * strata, rockMask * 0.82);
                            float valleyShade = smoothstep(-1.4, 2.2, vDqWorldPos.y);
                            diffuseColor.rgb *= mix(0.88, 1.02, valleyShade);
                        }`
                    );
            };
            mat.customProgramCacheKey = () => "dq_terrain_" + ((zCfg && zCfg.id) || "zone1");
            return mat;
        }

        function createZoneWaterMaterial(zCfg) {
            const fallback = new THREE.MeshStandardMaterial({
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
            if (typeof THREE.ShaderMaterial !== "function") return fallback;

            const kind = zCfg.waterKind || "stream";
            const mode = kind === "lava_moat" ? 3 : kind === "ice_lake" ? 2 : kind === "oasis" ? 1 : 0;
            const fogColor = (scene.fog && scene.fog.color) ? scene.fog.color.clone() : new THREE.Color(zCfg.sky.fog);
            const fogDensity = (scene.fog && scene.fog.density) ? scene.fog.density : 0.0034;

            waterShaderUniforms = {
                uTime: { value: worldTime || 0 },
                uMode: { value: mode },
                uWaterColor: { value: new THREE.Color(zCfg.water.color) },
                uDeepColor: { value: new THREE.Color(zCfg.water.emissive) },
                uSkyColor: { value: new THREE.Color(zCfg.sky.horizon) },
                uSunColor: { value: new THREE.Color(zCfg.sky.sun) },
                uFogColor: { value: fogColor },
                uFogDensity: { value: fogDensity },
                uOpacity: { value: zCfg.water.opacity }
            };

            return new THREE.ShaderMaterial({
                uniforms: waterShaderUniforms,
                transparent: kind !== "lava_moat",
                depthWrite: kind === "lava_moat",
                side: THREE.DoubleSide,
                vertexShader: `
                    varying vec2 vUv;
                    varying vec3 vWorldPos;
                    varying float vFogDepth;
                    void main() {
                        vUv = uv;
                        vec4 wp = modelMatrix * vec4(position, 1.0);
                        vWorldPos = wp.xyz;
                        vec4 mv = viewMatrix * wp;
                        vFogDepth = -mv.z;
                        gl_Position = projectionMatrix * mv;
                    }
                `,
                fragmentShader: `
                    uniform float uTime;
                    uniform float uMode;
                    uniform vec3 uWaterColor;
                    uniform vec3 uDeepColor;
                    uniform vec3 uSkyColor;
                    uniform vec3 uSunColor;
                    uniform vec3 uFogColor;
                    uniform float uFogDensity;
                    uniform float uOpacity;
                    varying vec2 vUv;
                    varying vec3 vWorldPos;
                    varying float vFogDepth;

                    void main() {
                        vec3 viewDir = normalize(cameraPosition - vWorldPos);
                        vec3 col = uWaterColor;
                        float alpha = uOpacity;

                        if (uMode > 2.5) {
                            // 火山熾熱熔岩護城河：雙重域扭曲裂紋岩漿（無規律圓點）+ 冷卻黑曜石 + HDR 輝光
                            vec2 p = vWorldPos.xz * 0.16;
                            float t = uTime * 0.35;
                            vec2 q = vec2(
                                sin(p.x * 1.3 + p.y * 0.9 + t) + cos(p.y * 1.7 - p.x * 0.6 - t * 0.8),
                                cos(p.x * 1.1 - p.y * 1.4 + t * 0.7) + sin(p.y * 1.6 + p.x * 0.8 - t * 0.9)
                            ) * 0.55;
                            vec2 r = p + q;
                            float n1 = sin(r.x * 2.7 + sin(r.y * 2.1 + t)) * cos(r.y * 2.5 + cos(r.x * 1.9 - t));
                            float n2 = sin(r.x * 5.8 - r.y * 4.3 + t * 1.4) * 0.5 + 0.5;
                            // 尖銳狹窄的高溫裂縫遮罩（像真實冷卻熔岩殼上的熾熱岩漿紋）
                            float crack = 1.0 - smoothstep(0.0, 0.28, abs(n1 + (n2 - 0.5) * 0.38));
                            float pool = smoothstep(0.58, 0.96, 0.5 + 0.5 * n1) * 0.55;
                            float hot = clamp(crack + pool, 0.0, 1.0);
                            float pulse = 0.88 + 0.16 * sin(uTime * 2.4 + r.x * 1.5 - r.y * 1.2);
                            vec3 crust = mix(vec3(0.09, 0.05, 0.06), vec3(0.22, 0.08, 0.06), n2 * 0.6);
                            vec3 magma = mix(vec3(0.95, 0.14, 0.02), vec3(1.55, 0.78, 0.14), hot * hot) * pulse;
                            col = mix(crust, magma, hot);
                            alpha = 1.0;
                        } else if (uMode > 1.5) {
                            // 雪山結冰湖泊：冰晶光澤 + 斜向冰裂反光
                            vec2 p = vWorldPos.xz * 0.18;
                            float crack = abs(sin(p.x * 2.4 + p.y * 1.6) * cos(p.y * 3.1 - p.x * 1.2));
                            float sheen = pow(max(1.0 - max(viewDir.y, 0.0), 0.0), 2.4);
                            float ridge = smoothstep(0.02, 0.08, 1.0 - crack);
                            col = mix(uDeepColor * 1.15, uWaterColor, 0.68);
                            col = mix(col, vec3(0.88, 0.96, 1.0), ridge * 0.32 + sheen * 0.42);
                            col += uSkyColor * sheen * 0.2;
                            alpha = 0.9;
                        } else {
                            // 草原溪流 (uMode==0) / 沙漠綠洲 (uMode==1)：雙層流動波紋 + 太陽閃耀高光 + 清晰岸邊浪花
                            vec2 p = vWorldPos.xz;
                            float w1 = sin(p.x * 0.54 + uTime * 1.85 + sin(p.y * 0.38 - uTime * 0.7) * 1.35);
                            float w2 = cos(p.y * 0.62 - uTime * 1.45 + cos(p.x * 0.44 + uTime * 0.6) * 1.25);
                            float w3 = sin((p.x + p.y) * 1.15 + uTime * 2.4) * 0.35;
                            float ripple = (w1 + w2) * 0.45 + w3;

                            float edge = uMode > 0.5
                                ? clamp(length(vUv - 0.5) * 2.0, 0.0, 1.0)
                                : clamp(abs(vUv.y - 0.5) * 2.0, 0.0, 1.0);
                            float depth = 1.0 - smoothstep(0.32, 0.96, edge);
                            vec3 shallowCol = vec3(0.28, 0.84, 0.86);
                            col = mix(shallowCol, uWaterColor * 1.18, smoothstep(0.10, 0.48, depth));
                            col = mix(col, uDeepColor * 1.48, smoothstep(0.45, 0.92, depth) * 0.72);

                            // 淺水柔光焦散紋（Caustics）
                            float caust = sin(p.x * 1.8 + uTime * 1.6 + w2 * 1.2) * cos(p.y * 1.9 - uTime * 1.3 + w1 * 1.1);
                            col += vec3(0.80, 0.98, 1.0) * smoothstep(0.58, 0.94, caust * 0.5 + 0.5) * (1.0 - depth) * 0.16;

                            vec3 nApprox = normalize(vec3(ripple * 0.22, 1.0, (w2 - w1 + w3) * 0.22));
                            float fresnel = pow(1.0 - clamp(dot(nApprox, viewDir), 0.0, 1.0), 2.5);
                            col = mix(col, uSkyColor, fresnel * 0.52);

                            float sunSpec = pow(max(dot(reflect(-normalize(vec3(0.58, 0.46, 0.67)), nApprox), viewDir), 0.0), 34.0);
                            col += uSunColor * sunSpec * 0.85;
                            float glint = smoothstep(0.84, 0.97, 0.5 + 0.5 * ripple) * 0.16;
                            col += vec3(0.95, 0.99, 1.0) * glint;

                            // 雙層岸邊浪花過渡（主白浪線＋跟隨波紋副泡沫帶）
                            float foamPrimary = smoothstep(0.72, 0.92, edge + ripple * 0.08);
                            float foamTrail = smoothstep(0.54, 0.62, edge + ripple * 0.09) * (1.0 - smoothstep(0.62, 0.70, edge + ripple * 0.09));
                            col = mix(col, vec3(0.94, 0.99, 1.0), clamp(foamPrimary * 0.62 + foamTrail * 0.30, 0.0, 0.72));
                            alpha = mix(0.32, max(0.80, uOpacity), 1.0 - smoothstep(0.82, 1.0, edge));
                        }

                        // 指數霧氣融合（FogExp2）
                        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
                        col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
                        gl_FragColor = vec4(col, alpha);
                    }
                `
            });
        }

        function buildSunShafts(zCfg) {
            if (CFG.IS_MOBILE || typeof THREE.ShaderMaterial !== "function") return;
            const shaftSpecs = {
                zone1: [[-5.5, 1.0], [0.0, -24.0], [0.0, -56.0]],
                zone2: [[-34.0, 22.0], [0.0, 4.0], [50.0, -22.0]],
                zone3: [],
                zone4: [[-10.0, -12.0], [10.0, 8.0], [0.0, 4.0]],
                zone5: [[-9.0, -14.0], [9.0, -14.0], [-6.5, -36.0], [6.5, -36.0], [0.0, -42.0]]
            };
            const list = shaftSpecs[activeZoneId] || [];
            if (!list.length) return;
            const shaftColor = zCfg.biome === "citadel" ? 0xa5b4fc : zCfg.biome === "volcano" ? 0xff9248 : zCfg.biome === "snow" ? 0xe0f2fe : 0xffe8b0;
            const baseOpacity = zCfg.biome === "citadel" ? 0.095 : zCfg.biome === "volcano" ? 0.082 : 0.062;

            list.forEach(([sx, sz], idx) => {
                const mat = new THREE.ShaderMaterial({
                    transparent: true,
                    depthWrite: false,
                    side: THREE.DoubleSide,
                    blending: THREE.AdditiveBlending,
                    uniforms: {
                        uColor: { value: new THREE.Color(shaftColor) },
                        uOpacity: { value: baseOpacity },
                        uTime: { value: 0 }
                    },
                    vertexShader: `
                        varying vec2 vUv;
                        void main() {
                            vUv = uv;
                            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                        }
                    `,
                    fragmentShader: `
                        uniform vec3 uColor;
                        uniform float uOpacity;
                        uniform float uTime;
                        varying vec2 vUv;
                        void main() {
                            float vFade = smoothstep(0.0, 0.25, vUv.y) * (1.0 - smoothstep(0.62, 1.0, vUv.y));
                            float edge = sin(vUv.x * 3.14159265);
                            float streak = 0.82 + 0.18 * sin(vUv.x * 18.0 + uTime * 0.6);
                            gl_FragColor = vec4(uColor, vFade * pow(max(edge, 0.0), 1.4) * streak * uOpacity);
                        }
                    `
                });
                const geo = new THREE.CylinderGeometry(3.6, 8.8, 44, 16, 1, true);
                const mesh = new THREE.Mesh(geo, mat);
                mesh.position.set(sx, getTerrainHeight(sx, sz) + 19.5, sz);
                mesh.rotation.z = -0.34;
                mesh.rotation.x = 0.24;
                mesh.userData = { phase: idx * 1.9, baseOpacity };
                const qPreset = CFG.QUALITY_PRESETS[visualQualityKey] || CFG.QUALITY_PRESETS.medium;
                mesh.visible = qPreset.sunShaftsEnabled !== false;
                zoneGroup.add(trackDyn(mesh));
                sunShafts.push(mesh);
            });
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
                    occluderMeshes.push({ root: g, x: wx, z: wz, r: Math.max(1.25, colR * 1.15) });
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
            if (zCfg.id === "zone1" && P.PROPS) {
                placeLocal(P.PROPS + "Prop_OpenBook.glb", -2.35, 3.85, 0.16, 0.25, 0.05, 0, { castShadow: false });
                placeLocal(P.PROPS + "Prop_Scroll.glb", 2.35, 3.85, 0.14, -0.35, 0.05, 0, { castShadow: false });
            }

            const beamCol = zCfg.biome === "desert" ? 0xfbbf24 : zCfg.biome === "volcano" ? 0xff5a1f : zCfg.biome === "citadel" ? 0xd946ef : 0x38e8ff;
            shrineBeam = new THREE.Mesh(
                new THREE.CylinderGeometry(0.72, 1.45, 68, 20, 1, true),
                new THREE.MeshBasicMaterial({ color: beamCol, transparent: true, opacity: 0.11, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })
            );
            shrineBeam.position.set(0, 34, -2.2);
            shrGroup.add(trackDyn(shrineBeam));

            const runeGeo = new THREE.RingGeometry(2.6, 3.18, 40).rotateX(-Math.PI / 2);
            shrineRune = new THREE.Mesh(
                runeGeo,
                new THREE.MeshBasicMaterial({ color: beamCol, transparent: true, opacity: 0.82, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
            );
            shrineRune.position.set(0, 0.35, -2.2);
            shrGroup.add(trackDyn(shrineRune));

            const shrLight = new THREE.PointLight(beamCol, 2.4, 22, 1.3);
            shrLight.position.set(0, 4.4, -1.4);
            shrGroup.add(shrLight);

            // 升級 #3：神廟旁「⚔️ 首領挑戰碑」（獲徽章後可互動重戰 Boss 挑戰 5** 限時評級）
            if (zCfg.id !== "zone5") {
                const pxL = -5.2, pzL = 5.0;
                const [cpWx, cpWz] = toWorld(pxL, pzL);
                challengePillarPos = new THREE.Vector3(cpWx, getTerrainHeight(cpWx, cpWz), cpWz);
                const pillarGrp = new THREE.Group();
                pillarGrp.position.set(pxL, 0.02, pzL);
                const stoneBase = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.68, 0.84, 0.34, 6),
                    new THREE.MeshStandardMaterial({ color: 0x3b4256, roughness: 0.78, metalness: 0.2 })
                );
                stoneBase.position.y = 0.17;
                pillarGrp.add(stoneBase);
                const obelisk = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.42, 0),
                    new THREE.MeshStandardMaterial({ color: 0xf5d061, emissive: 0xd97706, emissiveIntensity: 0.72, roughness: 0.25, metalness: 0.65 })
                );
                obelisk.scale.set(0.85, 2.05, 0.85);
                obelisk.position.y = 1.42;
                pillarGrp.add(obelisk);
                spinningProps.push({ obj: obelisk, rx: 0, ry: 0.9, rz: 0, bob: true, baseY: 1.42 });
                const cpRing = new THREE.Mesh(
                    new THREE.RingGeometry(0.88, 1.08, 24).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.62, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                cpRing.position.y = 0.08;
                pillarGrp.add(cpRing);
                shrGroup.add(trackDyn(pillarGrp));
                addCollider(cpWx, cpWz, 0.78);
            }
        }

        function buildDistantCastle() {
            const castleGroup = new THREE.Group();
            const cMat = new THREE.MeshStandardMaterial({ color: 0x4b446d, roughness: 0.86, metalness: 0.08, emissive: 0x1a1033, emissiveIntensity: 0.3 });
            const roofDarkMat = new THREE.MeshStandardMaterial({ color: 0x5c245e, roughness: 0.72, metalness: 0.15 });
            const winGlowMat = new THREE.MeshBasicMaterial({ color: 0xe879f9 });

            Promise.all([
                Assets.loadTexture(P.TOWN + "T_UnevenBrick_BaseColor.webp", true),
                Assets.loadTexture(P.TOWN + "T_UnevenBrick_Normal.webp", false)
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
                    new THREE.MeshBasicMaterial({ color: ri === 0 ? 0xc026d3 : 0x7e22ce, transparent: true, opacity: 0.34 - ri * 0.08, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
                );
                ring.rotation.x = Math.PI / 2 + (ri === 0 ? 0.16 : -0.18);
                ring.position.y = 42 + ri * 7;
                castleGroup.add(ring);
                castleRings.push(ring);
            }
            const evilGlow = new THREE.Mesh(
                new THREE.CylinderGeometry(0.9, 2.1, 74, 12, 1, true),
                new THREE.MeshBasicMaterial({ color: 0xc026d3, transparent: true, opacity: 0.15, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })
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
            instBatches = new Map();

            // 共用：條紋布篷市集補給攤（供第 1、2、4 關使用）
            function buildMarketStall(sx, sz, rotY, colorA, colorB) {
                const st = new THREE.Group();
                const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4a21, roughness: 0.85 });
                const matA = new THREE.MeshStandardMaterial({ color: colorA, roughness: 0.62 });
                const matB = new THREE.MeshStandardMaterial({ color: colorB, roughness: 0.62 });
                const counter = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.02, 1.55), woodMat);
                counter.position.set(0, 0.51, 0); counter.castShadow = true; counter.receiveShadow = true; st.add(counter);
                [[-1.55, -0.65], [1.55, -0.65], [-1.55, 0.65], [1.55, 0.65]].forEach(([px, pz]) => {
                    const ph = pz < 0 ? 2.85 : 2.35;
                    const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, ph, 0.14), woodMat);
                    post.position.set(px, ph * 0.5, pz); post.castShadow = true; st.add(post);
                });
                const strips = 7;
                const sw = 3.85 / strips;
                for (let i = 0; i < strips; i++) {
                    const m = i % 2 === 0 ? matA : matB;
                    const plank = new THREE.Mesh(new THREE.BoxGeometry(sw, 0.09, 2.05), m);
                    plank.position.set(-1.925 + sw * (i + 0.5), 2.58, 0.08);
                    plank.rotation.x = 0.28; plank.castShadow = true; st.add(plank);
                    const val = new THREE.Mesh(new THREE.ConeGeometry(sw * 0.56, 0.36, 3), m);
                    val.rotation.x = Math.PI;
                    val.position.set(-1.925 + sw * (i + 0.5), 2.18, 1.05);
                    st.add(val);
                }
                const jarColors = [0x38bdf8, 0xfbbf24, 0xf43f5e, 0x34d399];
                for (let j = 0; j < 4; j++) {
                    const jar = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.12, 0.15, 0.34, 8),
                        new THREE.MeshStandardMaterial({ color: jarColors[j], emissive: jarColors[j], emissiveIntensity: 0.35, roughness: 0.25 })
                    );
                    jar.position.set(-0.95 + j * 0.62, 1.2, 0.15); st.add(jar);
                }
                const lnt = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.11, 0),
                    new THREE.MeshStandardMaterial({ color: 0xffdf8e, emissive: 0xe68a00, emissiveIntensity: 0.75, roughness: 0.25 })
                );
                lnt.position.set(1.42, 1.98, 0.85); st.add(lnt);
                const gPos = getTerrainHeight(sx, sz);
                st.rotation.y = rotY;
                st.position.set(sx, gPos, sz);
                zoneGroup.add(trackDyn(st));
                addCollider(sx, sz, 1.45);
                addContactAO(sx, sz, 4.6, 3.0, 0.56);
                occluderMeshes.push({ root: st, x: sx, z: sz, r: 1.8 });
            }

            // 共用：暖琥珀石環營火（供第 1–4 關營地使用，含石底座平台、交叉木柴、碰撞與 Contact AO）
            function buildCampfireRing(cx, cz, lightHex, intensity) {
                campfirePos = new THREE.Vector3(cx, getTerrainHeight(cx, cz), cz);
                // 升級 #4：平穩石底座平台（斜坡亦穩固貼合地面）
                const baseMat = new THREE.MeshStandardMaterial({ color: 0x4b4844, roughness: 0.92, metalness: 0.06 });
                const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.12, 0.28, 12), baseMat);
                baseDisc.position.set(campfirePos.x, campfirePos.y - 0.04, campfirePos.z);
                zoneGroup.add(trackDyn(baseDisc));
                // 炭火餘燼床
                const emberBed = new THREE.Mesh(
                    new THREE.CircleGeometry(0.56, 12).rotateX(-Math.PI / 2),
                    new THREE.MeshStandardMaterial({ color: 0x2a140d, emissive: 0xff4500, emissiveIntensity: 0.85, roughness: 0.95 })
                );
                emberBed.position.set(campfirePos.x, campfirePos.y + 0.11, campfirePos.z);
                zoneGroup.add(trackDyn(emberBed));
                // 3 根立體交叉木柴
                const logMat = new THREE.MeshStandardMaterial({ color: 0x4f311c, roughness: 0.94, metalness: 0.02 });
                const logGeo = new THREE.CylinderGeometry(0.08, 0.095, 0.94, 7);
                for (let li = 0; li < 3; li++) {
                    const log = new THREE.Mesh(logGeo, logMat);
                    const ang = (li / 3) * Math.PI * 2 + 0.35;
                    log.position.set(
                        campfirePos.x + Math.cos(ang) * 0.10,
                        campfirePos.y + 0.25,
                        campfirePos.z + Math.sin(ang) * 0.10
                    );
                    log.rotation.order = "YXZ";
                    log.rotation.y = ang;
                    log.rotation.z = Math.PI / 2 - 0.44;
                    zoneGroup.add(trackDyn(log));
                }
                for (let i = 0; i < 6; i++) {
                    const a = (i / 6) * Math.PI * 2;
                    placeProp(P.NATURE + "Pebble_Round_2.gltf", campfirePos.x + Math.cos(a) * 0.72, campfirePos.z + Math.sin(a) * 0.72, 0.32, a, 0.02, 0);
                }
                addCollider(campfirePos.x, campfirePos.z, 0.9);
                addContactAO(campfirePos.x, campfirePos.z, 2.5, 2.5, 0.44);
                // P1：發光上限 — 營火光暈柔和唔洗掉旁邊角色輪廓
                fireLight = new THREE.PointLight(lightHex || 0xff9b3e, Math.min(1.25, intensity || 1.25), 11, 1.8);
                fireLight.position.set(campfirePos.x, campfirePos.y + 1.15, campfirePos.z);
                zoneGroup.add(fireLight);
                // 3D 立體分層火焰錐（取代圓盤貼圖），搭配極淡微光環境暈
                const outerFlame = new THREE.Mesh(
                    new THREE.ConeGeometry(0.36, 0.96, 8),
                    new THREE.MeshBasicMaterial({ color: 0xff6b1a, transparent: true, opacity: 0.80, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                outerFlame.position.set(campfirePos.x, campfirePos.y + 0.56, campfirePos.z);
                outerFlame.userData = { isFlameCone: true, baseScale: 1.0, phase: 0 };
                zoneGroup.add(trackDyn(outerFlame));
                fireSprites.push(outerFlame);

                const innerFlame = new THREE.Mesh(
                    new THREE.ConeGeometry(0.20, 0.68, 7),
                    new THREE.MeshBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.90, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                innerFlame.position.set(campfirePos.x, campfirePos.y + 0.44, campfirePos.z);
                innerFlame.userData = { isFlameCone: true, baseScale: 0.85, phase: 1.7 };
                zoneGroup.add(trackDyn(innerFlame));
                fireSprites.push(innerFlame);

                const softAmb = new THREE.Sprite(new THREE.SpriteMaterial({
                    map: procTex.glowSprite,
                    color: 0xff9f40,
                    transparent: true,
                    opacity: 0.14,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                }));
                softAmb.position.set(campfirePos.x, campfirePos.y + 0.65, campfirePos.z);
                softAmb.scale.set(1.15, 1.15, 1);
                softAmb.userData = { isCampAmb: true };
                zoneGroup.add(softAmb);
                fireSprites.push(softAmb);
            }

            // ===== 隱藏區域：黑暗競技場（Kenneth Chan 終焉對決） =====
            if (activeZoneId === "zone_secret") {
                const abyssS = new THREE.Mesh(
                    new THREE.PlaneGeometry(320, 320).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: 0x020205 })
                );
                abyssS.position.y = -0.35;
                zoneGroup.add(trackDyn(abyssS));

                const arenaDisk = new THREE.Mesh(
                    new THREE.CylinderGeometry(22.0, 23.0, 0.7, 48),
                    new THREE.MeshStandardMaterial({ color: 0x0b0b14, roughness: 0.42, metalness: 0.35 })
                );
                arenaDisk.position.y = -0.35;
                arenaDisk.receiveShadow = true;
                zoneGroup.add(trackDyn(arenaDisk));

                // 金色幾何魔法陣（同心圓＋內接六芒三角）
                const goldLineMat = new THREE.MeshBasicMaterial({ color: 0xf5d061, transparent: true, opacity: 0.72, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
                const goldDimMat = new THREE.MeshBasicMaterial({ color: 0xd97706, transparent: true, opacity: 0.42, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
                [[5.4, 5.65, goldLineMat], [10.8, 11.05, goldDimMat], [16.2, 16.48, goldLineMat], [19.4, 19.85, goldLineMat]].forEach(([rIn, rOut, mt]) => {
                    const ring = new THREE.Mesh(new THREE.RingGeometry(rIn, rOut, 64).rotateX(-Math.PI / 2), mt);
                    ring.position.y = 0.03;
                    zoneGroup.add(trackDyn(ring));
                });
                const triMat = new THREE.LineBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.65 });
                [0, Math.PI / 3].forEach((offset) => {
                    const pts = [];
                    for (let k = 0; k <= 3; k++) {
                        const a = offset + (k / 3) * Math.PI * 2;
                        pts.push(new THREE.Vector3(Math.cos(a) * 16.2, 0.04, Math.sin(a) * 16.2));
                    }
                    const geo = new THREE.BufferGeometry().setFromPoints(pts);
                    zoneGroup.add(trackDyn(new THREE.Line(geo, triMat)));
                });

                // 頂置戲劇聚光燈錐（零額外陰影貼圖，確保 iPhone 穩定）
                const spotCone = new THREE.Mesh(
                    new THREE.CylinderGeometry(2.2, 12.2, 28, 28, 1, true),
                    new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.075, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
                );
                spotCone.position.set(0, 14, -2);
                zoneGroup.add(trackDyn(spotCone));
                const spotCore = new THREE.PointLight(0xfde68a, 2.35, 38, 1.15);
                spotCore.position.set(0, 16, -2);
                zoneGroup.add(spotCore);
                const heroRim = new THREE.PointLight(0xc084fc, 0.85, 22, 1.5);
                heroRim.position.set(0, 5.5, 14);
                zoneGroup.add(heroRim);

                // 外環懸浮幾何微粒（輕量 96 粒）
                const dustPos = new Float32Array(96 * 3);
                for (let di = 0; di < 96; di++) {
                    const a = rand() * Math.PI * 2;
                    const rr = 6 + rand() * 19;
                    dustPos[di * 3] = Math.cos(a) * rr;
                    dustPos[di * 3 + 1] = 0.8 + rand() * 12;
                    dustPos[di * 3 + 2] = Math.sin(a) * rr;
                }
                const dustGeo = new THREE.BufferGeometry();
                dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
                const dustPts = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xfde68a, size: 0.22, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
                zoneGroup.add(trackDyn(dustPts));
                weatherPts = dustPts;
                return;
            }

            // ===== Zone 5：終極 5** 魔王城星穹大殿 =====
            if (activeZoneId === "zone5") {
                const abyss = new THREE.Mesh(
                    new THREE.PlaneGeometry(340, 340).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: 0x0c061d })
                );
                abyss.position.y = -18;
                zoneGroup.add(trackDyn(abyss));

                // 320 顆紫白星穹星空粒子
                const starPos = new Float32Array(320 * 3);
                for (let si = 0; si < 320; si++) {
                    const sr = 75 + rand() * 80;
                    const sa = rand() * Math.PI * 2;
                    starPos[si * 3] = Math.cos(sa) * sr;
                    starPos[si * 3 + 1] = -12 + rand() * 90;
                    starPos[si * 3 + 2] = Math.sin(sa) * sr - 18;
                }
                const starGeo = new THREE.BufferGeometry();
                starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
                const stars = new THREE.Points(
                    starGeo,
                    new THREE.PointsMaterial({ color: 0xe9d5ff, size: 0.55, transparent: true, opacity: 0.82, depthWrite: false, fog: false })
                );
                zoneGroup.add(trackDyn(stars));

                // 6 座環繞虛空的浮空結晶尖塔島
                const rockMat5 = new THREE.MeshStandardMaterial({ color: 0x2a1b42, roughness: 0.88, metalness: 0.12 });
                const cryMat5 = new THREE.MeshStandardMaterial({ color: 0xe879f9, emissive: 0xa855f7, emissiveIntensity: 1.1, roughness: 0.2, metalness: 0.3 });
                [[-28, -10, 6], [28, -8, 8], [-34, -36, 10], [34, -38, 9], [-22, -62, 13], [24, -60, 12]].forEach(([ix, iz, py]) => {
                    const grp = new THREE.Group();
                    const base = new THREE.Mesh(new THREE.ConeGeometry(3.2, 5.5, 7), rockMat5);
                    base.rotation.x = Math.PI;
                    base.position.y = -2.2;
                    grp.add(base);
                    const cry = new THREE.Mesh(new THREE.OctahedronGeometry(1.15, 0), cryMat5);
                    cry.position.y = 1.65;
                    grp.add(cry);
                    grp.position.set(ix, py, iz);
                    zoneGroup.add(trackDyn(grp));
                    spinningProps.push({ obj: grp, rx: 0, ry: 0.18, rz: 0, bob: true, baseY: py });
                });

                // 終極 5** 歌德魔王城主殿立面（位於王座圓陣後方 z = -58）
                // 方案 B：魔王城入口拱門與雙石塔
                if (P.RTS) {
                    placeProp(P.RTS + "RTS_CastleGate.glb", 0.0, 12.0, 8.5, 0, -0.05, 0);
                    addCollider(-5.2, 12.0, 1.5);
                    addCollider(5.2, 12.0, 1.5);
                    placeProp(P.RTS + "RTS_StoneTower.glb", -18.0, -20.0, 12.0, 0, -0.1, 0);
                    placeProp(P.RTS + "RTS_StoneTower.glb", 18.0, -20.0, 12.0, 0, -0.1, 0);
                }
                const citGroup = new THREE.Group();
                const citStone = new THREE.MeshStandardMaterial({ color: 0x2d1f47, roughness: 0.86, metalness: 0.12 });
                const citRoof = new THREE.MeshStandardMaterial({ color: 0x4c1d95, roughness: 0.72, metalness: 0.2 });
                const citWinMat = new THREE.MeshBasicMaterial({ color: 0xf0abfc, fog: false });
                const keep5 = new THREE.Mesh(new THREE.BoxGeometry(18, 24, 8), citStone);
                keep5.position.y = 12;
                citGroup.add(keep5);
                [-11, 11].forEach((tx) => {
                    const tw = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 3.3, 32, 10), citStone);
                    tw.position.set(tx, 16, 1.5);
                    citGroup.add(tw);
                    const sp5 = new THREE.Mesh(new THREE.ConeGeometry(3.5, 11, 10), citRoof);
                    sp5.position.set(tx, 37.5, 1.5);
                    citGroup.add(sp5);
                });
                [-5, 0, 5].forEach((wx) => {
                    const win5 = new THREE.Mesh(new THREE.BoxGeometry(1.8, 5.5, 0.35), citWinMat);
                    win5.position.set(wx, 14.5, 4.1);
                    citGroup.add(win5);
                });
                const starEmblem = new THREE.Mesh(
                    new THREE.OctahedronGeometry(2.1, 0),
                    new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 1.15, metalness: 0.8, roughness: 0.2 })
                );
                starEmblem.position.set(0, 29, 4.0);
                citGroup.add(starEmblem);
                spinningProps.push({ obj: starEmblem, rx: 0, ry: 0.75, rz: 0.15, bob: true, baseY: 29 });
                citGroup.position.set(0, 0.4, -58);
                zoneGroup.add(trackDyn(citGroup));

                // 星穹聖火盆（與莊子Kaka對稱，按 E 回滿 HP/SP 並存檔）
                const brazier = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 0.9, 8), new THREE.MeshStandardMaterial({ color: 0x4c1d95, roughness: 0.65, metalness: 0.25 }));
                brazier.position.set(4.4, 0.87, 18.2);
                zoneGroup.add(trackDyn(brazier));
                addCollider(4.4, 18.2, 0.85);
                campfirePos = new THREE.Vector3(4.4, 0.42, 18.2);
                fireLight = new THREE.PointLight(0xd946ef, 2.0, 14, 1.4);
                fireLight.position.set(4.4, 1.8, 18.2);
                zoneGroup.add(fireLight);
                [0xf0abfc, 0xfbbf24].forEach((hex, k) => {
                    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
                        map: procTex.glowSprite,
                        color: hex,
                        transparent: true,
                        opacity: k === 0 ? 0.78 : 0.48,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false
                    }));
                    sp.position.set(4.4, 1.55 + k * 0.25, 18.2);
                    sp.scale.set(1.2 + k * 0.4, 1.4 + k * 0.45, 1);
                    zoneGroup.add(sp);
                    fireSprites.push(sp);
                });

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
                    placeProp(P.DUNGEON + "pillar_decorated.gltf", wx, wz, 7.2, -ang, 0, 0);
                    if (i % 2 === 0) {
                        placeProp(P.DUNGEON + "wall_arched.gltf", wx, wz, 5.4, -ang + Math.PI / 2, 0, 0);
                    }
                }
                // ===== 第三期地標：哥德式破敗時之聖殿 ＋ 3 座長橋尖拱門 =====
                placeProp(P.LANDMARKS + "Citadel_CathedralRuins.glb", 0, -56, 28.0, 0, -0.2, 0, { castShadow: false });
                [14, 2, -10].forEach((az) => {
                    placeProp(P.LANDMARKS + "Citadel_BridgeArch.glb", 0, az, 9.2, 0, 0, 0, { castShadow: false });
                });
                // 雙護法紫色封印光牆（z = -14.8，擊敗左右雙護法後解除！）
                const sealGroup = new THREE.Group();
                const sealWall = new THREE.Mesh(
                    new THREE.BoxGeometry(11.6, 5.6, 0.45),
                    new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false })
                );
                sealWall.position.set(0, 2.8, -14.8);
                sealGroup.add(sealWall);
                for (let sy = 1.0; sy <= 4.6; sy += 1.2) {
                    const bar = new THREE.Mesh(
                        new THREE.BoxGeometry(11.6, 0.14, 0.56),
                        new THREE.MeshBasicMaterial({ color: 0xf0abfc, transparent: true, opacity: 0.85 })
                    );
                    bar.position.set(0, sy, -14.8);
                    sealGroup.add(bar);
                }
                zoneGroup.add(trackDyn(sealGroup));
                citadelSealMesh = sealGroup;
                citadelSealActive = true;

                // P1：魔王城邊界過渡 — 破敗石欄杆、碎石、分層紫霧牆、浮島碎片環
                const parapetMat5 = new THREE.MeshStandardMaterial({ color: 0x352554, roughness: 0.86, metalness: 0.12 });
                const capMat5 = new THREE.MeshStandardMaterial({ color: 0x4c3673, roughness: 0.78, metalness: 0.16 });
                for (let z = 24; z >= -14; z -= 2.8) {
                    for (const side of [-1, 1]) {
                        // 留少量破敗缺口營造遺跡感
                        if (Math.abs(z - 10) < 1.2 && side === -1) continue;
                        if (Math.abs(z + 4) < 1.2 && side === 1) continue;
                        const px = side * 5.95;
                        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.95, 2.2), parapetMat5);
                        rail.position.set(px, 0.92, z);
                        zoneGroup.add(trackDyn(rail));
                        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.18, 2.32), capMat5);
                        cap.position.set(px, 1.46, z);
                        zoneGroup.add(trackDyn(cap));
                        if (Math.abs(z - 18) < 1.5 || Math.abs(z + 8) < 1.5) {
                            placeProp(P.DUNGEON + "wall_broken.gltf", side * 6.1, z, 2.4, Math.PI / 2, 0, 0, { castShadow: false });
                        }
                    }
                }
                // 出生點後方南緣低石欄杆與雙角柱
                [-3.8, -1.2, 1.2, 3.8].forEach((bx) => {
                    const sRail = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.98, 0.48), parapetMat5);
                    sRail.position.set(bx, 0.94, 25.9);
                    zoneGroup.add(trackDyn(sRail));
                    const sCap = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.18, 0.60), capMat5);
                    sCap.position.set(bx, 1.50, 25.9);
                    zoneGroup.add(trackDyn(sCap));
                });
                [-5.8, 5.8].forEach((cx) => {
                    placeProp(P.DUNGEON + "pillar_decorated.gltf", cx, 25.9, 3.4, 0, 0, 0.6, { castShadow: false });
                });
                // 圓形大殿邊緣破牆、碎石與外傾黑曜石塊（避開北橋入口）
                for (let i = 0; i < 16; i++) {
                    const ang = (i / 16) * Math.PI * 2;
                    const wx = Math.cos(ang) * 20.4;
                    const wz = -34 + Math.sin(ang) * 20.4;
                    if (wz > -16.8 && Math.abs(wx) < 6.4) continue;
                    placeProp(i % 2 === 0 ? P.DUNGEON + "wall_broken.gltf" : P.DUNGEON + "rubble_large.gltf", wx, wz, i % 2 === 0 ? 2.5 : 1.5, -ang + Math.PI / 2, -0.08, 0, { castShadow: false });
                    const rimRock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95 + (i % 3) * 0.35, 0), rockMat5);
                    rimRock.position.set(Math.cos(ang) * 21.6, -0.35 + (i % 2) * 0.3, -34 + Math.sin(ang) * 21.6);
                    rimRock.rotation.set(0.28 * Math.sin(ang), ang, 0.28 * Math.cos(ang));
                    zoneGroup.add(trackDyn(rimRock));
                }
                // 兩層深淵紫霧牆（環繞大殿＋長橋兩側）
                if (typeof THREE.ShaderMaterial === "function") {
                    const makeMistMat = (hexA, hexB, op, speed) => {
                        const mu = {
                            uTime: { value: 0 },
                            uColA: { value: new THREE.Color(hexA) },
                            uColB: { value: new THREE.Color(hexB) },
                            uOpacity: { value: op },
                            uSpeed: { value: speed }
                        };
                        mistUniformsList.push(mu);
                        return new THREE.ShaderMaterial({
                            uniforms: mu,
                            transparent: true,
                            depthWrite: false,
                            side: THREE.DoubleSide,
                            vertexShader: `
                                varying vec2 vUv;
                                void main() {
                                    vUv = uv;
                                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                                }
                            `,
                            fragmentShader: `
                                uniform float uTime;
                                uniform vec3 uColA;
                                uniform vec3 uColB;
                                uniform float uOpacity;
                                uniform float uSpeed;
                                varying vec2 vUv;
                                void main() {
                                    float vFade = smoothstep(0.0, 0.28, vUv.y) * (1.0 - smoothstep(0.55, 1.0, vUv.y));
                                    float w1 = sin(vUv.x * 24.0 + uTime * uSpeed) * 0.5 + 0.5;
                                    float w2 = cos(vUv.x * 13.0 - uTime * uSpeed * 0.7 + vUv.y * 6.0) * 0.5 + 0.5;
                                    float wisp = mix(0.45, 1.0, w1 * 0.6 + w2 * 0.4);
                                    vec3 col = mix(uColA, uColB, w2 * 0.7 + (1.0 - vUv.y) * 0.3);
                                    gl_FragColor = vec4(col, vFade * wisp * uOpacity);
                                }
                            `
                        });
                    };
                    const arenaMist1 = new THREE.Mesh(new THREE.CylinderGeometry(24.5, 24.5, 18, 40, 1, true), makeMistMat(0x4c1d95, 0x7e22ce, 0.34, 0.45));
                    arenaMist1.position.set(0, -2.5, -34);
                    zoneGroup.add(trackDyn(arenaMist1));
                    const arenaMist2 = new THREE.Mesh(new THREE.CylinderGeometry(30.0, 30.0, 20, 40, 1, true), makeMistMat(0x2e1065, 0x6b21a8, 0.28, -0.32));
                    arenaMist2.position.set(0, -1.8, -34);
                    zoneGroup.add(trackDyn(arenaMist2));
                    [[-9.5, 0.30, 0.4], [9.5, 0.30, -0.4], [-13.5, 0.22, -0.25], [13.5, 0.22, 0.25]].forEach(([mx, op, sp]) => {
                        const brMist = new THREE.Mesh(new THREE.PlaneGeometry(44, 16), makeMistMat(0x4c1d95, 0x7e22ce, op, sp));
                        brMist.rotation.y = Math.PI / 2;
                        brMist.position.set(mx, -1.8, 6);
                        zoneGroup.add(trackDyn(brMist));
                    });
                }
                // 32 塊緩慢浮沉的玄武岩／黑曜石浮島碎片（橋兩側＋大殿外環）
                const slabMat5 = new THREE.MeshStandardMaterial({ color: 0x3b2a5a, roughness: 0.82, metalness: 0.14 });
                for (let fi = 0; fi < 32; fi++) {
                    const fGrp = new THREE.Group();
                    const sc = 1.0 + rand() * 1.8;
                    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.9 * sc, 1.45 * sc, 6), rockMat5);
                    cone.rotation.x = Math.PI;
                    cone.position.y = -0.65 * sc;
                    fGrp.add(cone);
                    const slab = new THREE.Mesh(new THREE.CylinderGeometry(0.95 * sc, 0.82 * sc, 0.35 * sc, 6), slabMat5);
                    slab.position.y = 0.08 * sc;
                    fGrp.add(slab);
                    let fx, fz;
                    if (fi < 20) {
                        const fa = (fi / 20) * Math.PI * 2 + (rand() - 0.5) * 0.18;
                        const fr = 22.5 + rand() * 14.5;
                        fx = Math.cos(fa) * fr;
                        fz = -34 + Math.sin(fa) * fr;
                    } else {
                        const side = fi % 2 === 0 ? -1 : 1;
                        fx = side * (8.0 + rand() * 10.0);
                        fz = 22 - ((fi - 20) / 11) * 38;
                    }
                    const fy = -3.8 + rand() * 6.6;
                    fGrp.position.set(fx, fy, fz);
                    fGrp.rotation.y = rand() * Math.PI * 2;
                    zoneGroup.add(trackDyn(fGrp));
                    spinningProps.push({ obj: fGrp, rx: 0, ry: (rand() - 0.5) * 0.18, rz: 0, bob: true, baseY: fy });
                }
                // 頭頂雙層巨型災厄光環
                for (let ri = 0; ri < 2; ri++) {
                    const ring = new THREE.Mesh(
                        new THREE.TorusGeometry(22 + ri * 7, 1.1, 8, 40),
                        new THREE.MeshBasicMaterial({ color: ri === 0 ? 0xd946ef : 0x7e22ce, transparent: true, opacity: 0.42 - ri * 0.1, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
                    );
                    ring.rotation.x = Math.PI / 2 + (ri === 0 ? 0.1 : -0.12);
                    ring.position.set(0, 26 + ri * 6, -34);
                    zoneGroup.add(trackDyn(ring));
                    castleRings.push(ring);
                }
                // 終極 5** 魔王城紫金星雲映照
                [[0, -34], [-14, -22], [14, -22]].forEach(([lx, lz]) => {
                    const lp = new THREE.PointLight(0xc084fc, 2.1, 34, 1.5);
                    lp.position.set(lx, 4.5, lz);
                    zoneGroup.add(lp);
                    lanterns.push(lp);
                });
                buildWeather(zCfg.weather);
                // 全關卡共用 360° 遠景山脈剪影環（按地貌自動上色，消除地圖邊緣空洞感）
            const skyRingColors = {
                plains: 0x4b779e,
                desert: 0x9b6b43,
                snow: 0x5c7ca8,
                volcano: 0x2f181f,
                citadel: 0x1d1136
            };
            const skyRingRaw = Assets.cloneStatic(P.LANDMARKS + "Skyline_MountainRing.glb", { castShadow: false, receiveShadow: false });
            if (skyRingRaw) {
                const ringTint = skyRingColors[zCfg.biome] || 0x4b779e;
                skyRingRaw.traverse((o) => {
                    if (o.isMesh && o.material) {
                        const m = Array.isArray(o.material) ? o.material.map((mm) => mm.clone()) : o.material.clone();
                        const arr = Array.isArray(m) ? m : [m];
                        arr.forEach((mm) => {
                            if (mm.color && typeof mm.color.setHex === "function") mm.color.setHex(ringTint);
                            mm.fog = true;
                            mm.roughness = 0.95;
                            mm.metalness = 0.0;
                        });
                        o.material = m;
                        o.castShadow = false;
                        o.receiveShadow = false;
                    }
                });
                skyRingRaw.position.set(0, -2.5, 0);
                zoneGroup.add(trackDyn(skyRingRaw));

                // 第二層外圍霧化遠山剪影環（向天際色溫空氣透視漸層融合，層次分明）
                const outerRing = skyRingRaw.clone(true);
                const outerTint = new THREE.Color(ringTint).lerp(new THREE.Color(zCfg.sky.horizon || zCfg.sky.fog), 0.62);
                outerRing.traverse((o) => {
                    if (o.isMesh && o.material) {
                        const m = Array.isArray(o.material) ? o.material.map((mm) => mm.clone()) : o.material.clone();
                        const arr = Array.isArray(m) ? m : [m];
                        arr.forEach((mm) => {
                            if (mm.color && typeof mm.color.copy === "function") mm.color.copy(outerTint);
                            mm.fog = true;
                            mm.roughness = 0.98;
                            mm.metalness = 0.0;
                        });
                        o.material = m;
                    }
                });
                outerRing.scale.set(1.42, 1.62, 1.42);
                outerRing.rotation.y = 0.52;
                outerRing.position.set(0, -6.0, 0);
                zoneGroup.add(trackDyn(outerRing));

                // 第三層極遠地平線剪影環（82% 融向天際色溫，建立三層空氣透視）
                const farRing = skyRingRaw.clone(true);
                const farTint = new THREE.Color(ringTint).lerp(new THREE.Color(zCfg.sky.horizon || zCfg.sky.fog), 0.82);
                farRing.traverse((o) => {
                    if (o.isMesh && o.material) {
                        const m = Array.isArray(o.material) ? o.material.map((mm) => mm.clone()) : o.material.clone();
                        const arr = Array.isArray(m) ? m : [m];
                        arr.forEach((mm) => {
                            if (mm.color && typeof mm.color.copy === "function") mm.color.copy(farTint);
                            mm.fog = true;
                            mm.roughness = 0.99;
                            mm.metalness = 0.0;
                        });
                        o.material = m;
                    }
                });
                farRing.scale.set(1.85, 2.05, 1.85);
                farRing.rotation.y = 1.18;
                farRing.position.set(0, -10.5, 0);
                zoneGroup.add(trackDyn(farRing));
            }

            // 合併全部批次實例化物體（大幅減少 draw calls）
            flushInstancedBatches();

            buildSunShafts(zCfg);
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
                    const patch = 0.5 + 0.5 * Math.sin(x * 0.27 + z * 0.19) * Math.cos(x * 0.13 - z * 0.23);
                    tmp.lerp(c2, (patch - 0.5) * 0.35);
                    tmp.lerp(cPath, roadMask);
                    const dStream = Math.abs(z - getStreamZ(x));
                    if (dStream < 5.8) tmp.lerp(cBank, (1 - smoothstep(2.3, 5.8, dStream)) * 0.85);
                } else if (activeZoneId === "zone2") {
                    // 遺跡沙地層次：非週期大尺度沙紋旋轉疊加（減少重複感）＋暖赭低谷／淺金沙脊
                    const duneBand = 0.5 + 0.5 * Math.sin(x * 0.19 + z * 0.11 + Math.sin(z * 0.065 + x * 0.04) * 2.4);
                    const duneCross = 0.5 + 0.5 * Math.cos(x * 0.075 - z * 0.13 + Math.sin(x * 0.05) * 1.6);
                    tmp.lerp(c2, (duneBand * 0.65 + duneCross * 0.35) * 0.48);
                    // 遺跡沙地層次：暖赭低谷、日曬淺金沙脊與風蝕紅砂岩條紋
                    const warmOchre = new THREE.Color(0xb67e3e);
                    const paleCrest = new THREE.Color(0xefd49f);
                    const redStreak = new THREE.Color(0x9c6738);
                    const patch2 = 0.5 + 0.5 * Math.cos(x * 0.14 - z * 0.18);
                    tmp.lerp(warmOchre, patch2 * 0.30);
                    const crest2 = Math.max(0, Math.sin(x * 0.19 - z * 0.11 + 0.6));
                    tmp.lerp(paleCrest, crest2 * 0.26);
                    const streak2 = Math.sin(x * 0.09 + z * 0.26) * Math.cos(x * 0.17 - z * 0.08);
                    if (streak2 > 0.22) tmp.lerp(redStreak, (streak2 - 0.22) * 0.45);
                    // 營地 (-35,36) → 鬥獸場 (0,4) → 太陽神廟 (50,-22) 古石板步道色帶
                    const t1 = Math.max(0, Math.min(1, ((x + 35) * 35 + (z - 36) * -32) / (35 * 35 + 32 * 32)));
                    const dRoad1 = Math.hypot(x - (-35 + 35 * t1), z - (36 - 32 * t1));
                    const t2 = Math.max(0, Math.min(1, (x * 50 + (z - 4) * -26) / (50 * 50 + 26 * 26)));
                    const dRoad2 = Math.hypot(x - 50 * t2, z - (4 - 26 * t2));
                    const dRoad = Math.min(dRoad1, dRoad2);
                    if (dRoad < 5.6) tmp.lerp(cPath, (1 - smoothstep(1.8, 5.6, dRoad)) * 0.72);
                    const dOasis = Math.hypot(x + 34, z - 22);
                    if (dOasis < 14.5) tmp.lerp(cBank, (1 - smoothstep(7.5, 14.5, dOasis)) * 0.82);
                    const dCol = Math.hypot(x, z - 4);
                    if (dCol < 16.5) tmp.lerp(cPath, (1 - smoothstep(11.5, 16.5, dCol)) * 0.75);
                } else if (activeZoneId === "zone3") {
                    const drift = 0.5 + 0.5 * Math.sin(x * 0.19 - z * 0.14);
                    tmp.lerp(c1, (1 - drift) * 0.60);
                    // 多尺度淡藍雪影與冰青反光色帶，大幅減少雪山前景純白平坦感
                    const paleBlueShad = new THREE.Color(0x7da4d4);
                    const icyCyanBand = new THREE.Color(0x88ccf0);
                    const shadPocket = 0.5 + 0.5 * Math.sin(x * 0.24 + z * 0.17) * Math.cos(x * 0.13 - z * 0.21);
                    if (shadPocket > 0.52) tmp.lerp(paleBlueShad, (shadPocket - 0.52) * 0.78);
                    const cyanBand = 0.5 + 0.5 * Math.cos(x * 0.11 + z * 0.23);
                    if (cyanBand > 0.66) tmp.lerp(icyCyanBand, (cyanBand - 0.66) * 0.55);
                    // 冰藍陰影谷地與裸露深灰頁岩斑塊，消除雪山一片純白
                    const slatePatch = Math.sin(x * 0.15 + z * 0.11) * Math.cos(x * 0.09 - z * 0.17);
                    if (slatePatch > 0.28) tmp.lerp(cCliff, (slatePatch - 0.28) * 0.85);
                    // 營地 (34,30) 與雙線雪道 (-16,-14) / (10,-24) → 極光高峰 (-44,-40) 頁岩踏徑
                    const ts1 = Math.max(0, Math.min(1, ((x - 34) * -16 + (z - 30) * -22) / (16 * 16 + 22 * 22)));
                    const ds1 = Math.hypot(x - (34 - 16 * ts1), z - (30 - 22 * ts1));
                    const ts2 = Math.max(0, Math.min(1, ((x + 16) * -28 + (z + 14) * -26) / (28 * 28 + 26 * 26)));
                    const ds2 = Math.hypot(x - (-16 - 28 * ts2), z - (-14 - 26 * ts2));
                    const ts3 = Math.max(0, Math.min(1, ((x - 10) * -54 + (z + 24) * -16) / (54 * 54 + 16 * 16)));
                    const ds3 = Math.hypot(x - (10 - 54 * ts3), z - (-24 - 16 * ts3));
                    const dSnowRoad = Math.min(ds1, ds2, ds3);
                    if (dSnowRoad < 5.0) tmp.lerp(cPath, (1 - smoothstep(1.6, 5.0, dSnowRoad)) * 0.64);
                    const dLake = Math.hypot((x - 4) / 19, (z - 2) / 15);
                    if (dLake < 1.25 && dLake > 0.82) tmp.lerp(cBank, (1 - smoothstep(0.95, 1.25, dLake)) * 0.78);
                } else if (activeZoneId === "zone4") {
                    const dC = Math.hypot(x, z - 4);
                    if (dC > 18.0 && dC < 32.5) tmp.lerp(cBank, 0.78);
                    else if (dC <= 18.0) tmp.lerp(cPath, 0.52);
                    const crack = 0.5 + 0.5 * Math.sin(x * 0.28 + Math.cos(z * 0.22) * 1.4);
                    if (crack > 0.86 && dC > 30) tmp.lerp(cBank, (crack - 0.86) * 2.8);
                }

                const rad = Math.hypot(x, z);
                if (rad > 66 || y > 5.0) tmp.lerp(cCliff, Math.max(smoothstep(66, 78, rad), smoothstep(4.4, 8.2, y)));

                colors[i * 3] = tmp.r;
                colors[i * 3 + 1] = tmp.g;
                colors[i * 3 + 2] = tmp.b;
            }
            tGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
            tGeo.computeVertexNormals();

            const groundMap = zCfg.biome === "plains" ? procTex.grassMap
                : zCfg.biome === "desert" ? (procTex.sandMap || procTex.rockMap)
                : zCfg.biome === "snow" ? (procTex.snowMap || procTex.rockMap)
                : (procTex.rockMap || procTex.grassMap);
            const groundNormal = zCfg.biome === "plains" ? procTex.grassNormal
                : zCfg.biome === "desert" ? (procTex.sandNormal || procTex.rockNormal)
                : zCfg.biome === "snow" ? (procTex.snowNormal || procTex.rockNormal)
                : (procTex.rockNormal || procTex.grassNormal);
            const nScale = zCfg.biome === "plains" ? 0.72 : (zCfg.biome === "desert" ? 1.05 : (zCfg.biome === "snow" ? 0.82 : 0.65));
            const terrainMat = enhanceTerrainMaterial(
                new THREE.MeshStandardMaterial({
                    vertexColors: true,
                    map: groundMap,
                    normalMap: groundNormal,
                    normalScale: new THREE.Vector2(nScale, nScale),
                    roughness: 0.9,
                    metalness: 0.0,
                    envMapIntensity: 0.5
                }),
                zCfg
            );
            const terrain = new THREE.Mesh(tGeo, terrainMat);
            terrain.receiveShadow = true;
            zoneGroup.add(trackDyn(terrain));

            const waterMat = createZoneWaterMaterial(zCfg);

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

            // 遠景環形高聳阿爾卑斯山脈（清晰立體岩峰＋雪線，並為魔王城留出山谷隘口）
            const mRingGeo = new THREE.RingGeometry(94, 206, 128, 16);
            mRingGeo.rotateX(-Math.PI / 2);
            const mrPos = mRingGeo.attributes.position;
            const mrCols = new Float32Array(mrPos.count * 3);
            const isSnowBiome = zCfg.biome === "snow";
            const cMB = new THREE.Color(activeZoneId === "zone1" ? 0x4d6b57 : isSnowBiome ? 0x2c425e : zCfg.terrain.cliff);
            const cMM = new THREE.Color(activeZoneId === "zone1" ? 0x7b8ea3 : isSnowBiome ? 0x4c6f96 : zCfg.terrain.cliff);
            const cMT = new THREE.Color(isSnowBiome ? 0xdbeafe : zCfg.biome === "desert" ? 0xdca86a : zCfg.biome === "volcano" ? 0x7c2814 : 0xe8f1fa);
            if (activeZoneId !== "zone1" && !isSnowBiome) cMM.lerp(cMT, 0.35);
            for (let i = 0; i < mrPos.count; i++) {
                const x = mrPos.getX(i), z = mrPos.getZ(i);
                const r = Math.hypot(x, z), ang = Math.atan2(z, x);
                const uR = Math.max(0, Math.min(1, (r - 94) / 112));
                const sinR = Math.max(0, Math.sin(uR * Math.PI));
                const profile = Math.pow(sinR, 0.78);
                const ridge = Math.abs(Math.sin(ang * 3 + 0.4)) * 32 + Math.abs(Math.cos(ang * 7 - 0.8)) * 22 + Math.abs(Math.sin(ang * 13 + 1.1)) * 11;
                let y = Math.max(0, profile * (28 + ridge) - 1.2);
                if (activeZoneId === "zone1") {
                    const dCas = Math.hypot(x + 8, z + 138);
                    if (dCas < 28) {
                        const tCas = smoothstep(9, 28, dCas);
                        y = 11.5 * (1 - tCas) + y * tCas;
                    }
                }
                if (!Number.isFinite(y)) y = 0;
                mrPos.setY(i, y);
                tmp.copy(cMB).lerp(cMM, smoothstep(6, 36, y));
                tmp.lerp(cMT, smoothstep(isSnowBiome ? 42 : 48, 74, y));
                if (isSnowBiome) {
                    tmp.multiplyScalar(0.88 + 0.14 * Math.sin(ang * 11.0 + r * 0.04));
                }
                mrCols[i * 3] = tmp.r; mrCols[i * 3 + 1] = tmp.g; mrCols[i * 3 + 2] = tmp.b;
            }
            mRingGeo.setAttribute("color", new THREE.BufferAttribute(mrCols, 3));
            mRingGeo.computeVertexNormals();
            zoneGroup.add(trackDyn(new THREE.Mesh(
                mRingGeo,
                new THREE.MeshStandardMaterial({
                    vertexColors: true,
                    roughness: 0.9,
                    metalness: 0.02,
                    emissive: activeZoneId === "zone1" ? 0x1e2f42 : isSnowBiome ? 0x162842 : 0x000000,
                    emissiveIntensity: activeZoneId === "zone1" ? 0.22 : isSnowBiome ? 0.16 : 0.0
                })
            )));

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
                // 寬闊慶典石板廣場（-8..8, 3..21）＋ 直通木橋石板大道（-2..2, -19..2），隨機重疊／旋轉／微偏移與大地色差打散格線
                function placeCobbleTile(tx, tz) {
                    const tile = Assets.cloneStatic(P.TOWN + "Floor_UnevenBrick.gltf", { castShadow: false });
                    if (!tile) return;
                    const jx = tx + (rand() - 0.5) * 0.26;
                    const jz = tz + (rand() - 0.5) * 0.26;
                    tile.position.set(jx, getTerrainHeight(jx, jz) + 0.042 + (rand() - 0.5) * 0.010, jz);
                    tile.rotation.y = Math.floor(rand() * 4) * (Math.PI / 2) + (rand() - 0.5) * 0.12;
                    const sx = 1.09 + rand() * 0.08;
                    const sz = 1.09 + rand() * 0.08;
                    tile.scale.set(sx, 1.0, sz);
                    const shade = 0.82 + rand() * 0.22;
                    const warmShift = (rand() - 0.5) * 0.06;
                    tile.traverse((o) => {
                        if (o.isMesh && o.material && !Array.isArray(o.material) && o.material.color) {
                            o.material = o.material.clone();
                            o.material.polygonOffset = true;
                            o.material.polygonOffsetFactor = -1;
                            o.material.polygonOffsetUnits = -1;
                            o.material.color.setRGB(
                                Math.min(1, Math.max(0, o.material.color.r * (shade + warmShift))),
                                Math.min(1, Math.max(0, o.material.color.g * shade)),
                                Math.min(1, Math.max(0, o.material.color.b * (shade - warmShift)))
                            );
                            dynamicDisposables.push(o.material);
                        }
                    });
                    zoneGroup.add(tile);
                }
                for (let ix = -4; ix <= 4; ix++) {
                    for (let iz = -5; iz <= 3; iz++) {
                        if (Math.hypot(ix * 0.85, iz) > 4.6) continue;
                        placeCobbleTile(ix * 2.02, 13.5 + iz * 2.02);
                    }
                }
                for (let ix = -1; ix <= 1; ix++) {
                    for (let z = 2; z >= -18; z -= 2.02) {
                        if (Math.abs(z - bz) < 4.5) continue;
                        placeCobbleTile(ix * 2.02, z);
                    }
                }
                // 兩側自然風化石路緣石壆＋碎石／酢漿草過渡，壓深石色融入石板路
                const curbMat = new THREE.MeshStandardMaterial({
                    color: 0x5c574e,
                    map: procTex.rockMap || null,
                    normalMap: procTex.rockNormal || null,
                    normalScale: new THREE.Vector2(0.7, 0.7),
                    roughness: 0.94,
                    metalness: 0.02
                });
                let curbIdx = 0;
                for (let z = 2; z >= -18; z -= 2.6) {
                    for (const side of [-3.55, 3.55]) {
                        curbIdx++;
                        const ch = 0.14 + (curbIdx % 3) * 0.02;
                        const cx = side + (rand() - 0.5) * 0.08;
                        const curb = new THREE.Mesh(new THREE.BoxGeometry(0.44, ch, 2.16), curbMat);
                        curb.position.set(cx, getTerrainHeight(cx, z) + ch * 0.42, z);
                        curb.rotation.y = (rand() - 0.5) * 0.07;
                        curb.receiveShadow = true;
                        zoneGroup.add(trackDyn(curb));
                        if (curbIdx % 2 === 0) {
                            const outDir = side < 0 ? -0.45 : 0.45;
                            placeProp(P.NATURE + (curbIdx % 4 === 0 ? "Pebble_Round_1.gltf" : "Pebble_Round_2.gltf"), cx + outDir, z + (rand() - 0.5) * 1.1, 0.26 + rand() * 0.16, rand() * Math.PI * 2, -0.02, 0, { castShadow: false });
                        } else if (curbIdx % 3 === 1) {
                            const outDir = side < 0 ? -0.58 : 0.58;
                            placeProp(P.NATURE + "Clover_1.gltf", cx + outDir, z + (rand() - 0.5) * 1.0, 0.36 + rand() * 0.18, rand() * Math.PI * 2, 0, 0, { castShadow: false });
                        }
                    }
                }

                // 雙層木結構奇幻小鎮連排房屋（石牆底＋木格二樓＋小露台＋花槽＋Contact AO）
                function buildCottage(cx, cz, rotY, twoStory) {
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
                    if (twoStory) {
                        const upper = new THREE.Group();
                        upper.position.y = 2.95;
                        upper.scale.setScalar(1.04);
                        [
                            ["Wall_Plaster_WoodGrid.gltf", -1, 2, 0], ["Wall_Plaster_Window_Wide_Flat.gltf", 1, 2, 0],
                            ["Wall_Plaster_Window_Wide_Flat.gltf", -1, -2, Math.PI], ["Wall_Plaster_WoodGrid.gltf", 1, -2, Math.PI],
                            ["Wall_Plaster_WoodGrid.gltf", -2, -1, -Math.PI / 2], ["Wall_Plaster_Window_Wide_Flat.gltf", -2, 1, -Math.PI / 2],
                            ["Wall_Plaster_Window_Wide_Flat.gltf", 2, -1, Math.PI / 2], ["Wall_Plaster_WoodGrid.gltf", 2, 1, Math.PI / 2]
                        ].forEach(([f, x, z, ry]) => {
                            const m = Assets.cloneStatic(P.TOWN + f);
                            if (m) { m.position.set(x, 0, z); m.rotation.y = ry; upper.add(m); }
                        });
                        house.add(upper);
                        // 正面木質小露台
                        const balDeck = Assets.cloneStatic(P.TOWN + "Floor_WoodDark.gltf", { castShadow: false });
                        if (balDeck) { balDeck.position.set(0.8, 3.02, 2.55); balDeck.scale.set(1.1, 1, 0.52); house.add(balDeck); }
                        const balRail = Assets.cloneStatic(P.TOWN + "Prop_WoodenFence_Single.gltf");
                        if (balRail) { balRail.position.set(0.8, 3.05, 3.0); balRail.scale.set(1.15, 0.85, 0.85); house.add(balRail); }
                        const flw = Assets.cloneStatic(P.NATURE + "Flower_3_Group.gltf", { castShadow: false });
                        if (flw) { flw.position.set(0.8, 3.12, 2.65); flw.scale.setScalar(1.25); house.add(flw); }
                        const roof = Assets.cloneStatic(P.TOWN + "Roof_RoundTiles_4x4.gltf"); if (roof) { roof.position.set(0, 5.88, 0); roof.scale.setScalar(1.06); house.add(roof); }
                        const ch = Assets.cloneStatic(P.TOWN + "Prop_Chimney.gltf"); if (ch) { ch.position.set(1.15, 6.6, -0.8); house.add(ch); }
                        const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false }));
                        glow.position.set(1.0, 4.35, 2.45); glow.scale.set(0.68, 0.68, 1); house.add(glow);
                    } else {
                        const roof = Assets.cloneStatic(P.TOWN + "Roof_RoundTiles_4x4.gltf"); if (roof) { roof.position.set(0, 3.05, 0); house.add(roof); }
                        const ch = Assets.cloneStatic(P.TOWN + "Prop_Chimney.gltf"); if (ch) { ch.position.set(1.15, 3.8, -0.8); house.add(ch); }
                    }
                    const vn = Assets.cloneStatic(P.TOWN + "Prop_Vine1.gltf"); if (vn) { vn.position.set(1.2, 0.2, 2.18); house.add(vn); }
                    house.rotation.y = rotY; house.scale.setScalar(1.08);
                    house.position.set(cx, getTerrainHeight(cx, cz) - 0.14, cz);
                    zoneGroup.add(house); addCollider(cx, cz, 3.15);
                    addContactAO(cx, cz, 7.8, 7.8, 0.62);
                    occluderMeshes.push({ root: house, x: cx, z: cz, r: 3.5 });
                }
                buildCottage(-11.4, 18.8, 0.35, true);
                buildCottage(-11.2, 8.2, 1.48, true);
                buildCottage(-11.5, -4.6, 1.55, false);
                buildCottage(11.6, 19.2, -0.42, true);
                buildCottage(11.8, 9.8, -1.52, true);
                buildCottage(11.4, -4.2, -1.48, true);

                // 橫跨街道嘅 5D 聖誕慶典五彩三角掛旗（Bunting Garlands，以繩索中點為樞紐自然微擺）
                function buildBunting(x1, z1, x2, z2, yBase) {
                    const bg = new THREE.Group();
                    const midX = (x1 + x2) * 0.5;
                    const midZ = (z1 + z2) * 0.5;
                    bg.position.set(midX, yBase, midZ);
                    const colors = [0xef4444, 0xfacc15, 0x14b8a6, 0xfffbeb, 0xf97316];
                    const count = 11;
                    const ropeMat = new THREE.MeshBasicMaterial({ color: 0x5b4636 });
                    const flagGeo = new THREE.ConeGeometry(0.32, 0.62, 3);
                    for (let i = 0; i < count; i++) {
                        const t = (i + 0.5) / count;
                        const px = x1 + (x2 - x1) * t - midX;
                        const pz = z1 + (z2 - z1) * t - midZ;
                        const sag = Math.sin(t * Math.PI) * 0.82;
                        const py = -sag;
                        const flag = new THREE.Mesh(
                            flagGeo,
                            new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.65, side: THREE.DoubleSide })
                        );
                        flag.rotation.x = Math.PI;
                        flag.rotation.z = (t - 0.5) * 0.16;
                        flag.position.set(px, py - 0.28, pz);
                        bg.add(flag);
                        if (i < count - 1) {
                            const segLen = Math.hypot(x2 - x1, z2 - z1) / count;
                            const seg = new THREE.Mesh(new THREE.BoxGeometry(segLen * 1.05, 0.04, 0.04), ropeMat);
                            seg.position.set(px + (x2 - x1) / (count * 2), py, pz + (z2 - z1) / (count * 2));
                            seg.rotation.y = -Math.atan2(z2 - z1, x2 - x1);
                            bg.add(seg);
                        }
                    }
                    zoneGroup.add(trackDyn(bg));
                    buntingGroups.push(bg);
                    occluderMeshes.push({ root: bg, x: midX, z: midZ, r: 2.2 });
                }
                buildBunting(-9.2, 16.2, 9.2, 16.2, 8.2);
                buildBunting(-9.0, 10.0, 9.4, 10.0, 8.0);
                buildBunting(-9.0, 3.2, 9.0, 3.2, 7.9);
                buildBunting(-9.2, -3.8, 9.2, -3.8, 7.8);

                buildMarketStall(8.3, 10.2, -Math.PI / 2, 0x0ea5e9, 0xf8fafc); // 鐵匠 Nathan 藍白市集攤
                buildMarketStall(-8.6, 15.2, Math.PI * 0.38, 0xdc2626, 0xfef3c7); // 紅白果蔬補給攤

                // 廣場左前方地標：金色數學渾天儀水晶噴泉（參考圖 2 右側核心地標）
                function buildArmillaryFountain(fx, fz) {
                    const f = new THREE.Group();
                    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xb5a48b, roughness: 0.9, metalness: 0.02 });
                    const goldMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.86, roughness: 0.2, emissive: 0x78350f, emissiveIntensity: 0.22 });
                    const waterDiscMat = new THREE.MeshStandardMaterial({ color: 0x2299d4, normalMap: procTex.waterNormal, roughness: 0.14, metalness: 0.22, emissive: 0x0369a1, emissiveIntensity: 0.16, transparent: true, opacity: 0.84 });
                    const base1 = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.65, 0.65, 8), stoneMat);
                    base1.position.y = 0.32; base1.castShadow = true; base1.receiveShadow = true; f.add(base1);
                    const pool1 = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 2.05, 0.12, 8), waterDiscMat);
                    pool1.position.y = 0.62; f.add(pool1);
                    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.62, 1.4, 8), stoneMat);
                    stem.position.y = 1.3; stem.castShadow = true; f.add(stem);
                    const basin2 = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 0.72, 0.42, 8), stoneMat);
                    basin2.position.y = 2.05; basin2.castShadow = true; f.add(basin2);
                    const pool2 = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.08, 0.08, 8), waterDiscMat);
                    pool2.position.y = 2.24; f.add(pool2);
                    // 4 道半透明流動水幕
                    const wfMat = new THREE.MeshBasicMaterial({ color: 0x93ddfd, transparent: true, opacity: 0.46, side: THREE.DoubleSide, depthWrite: false });
                    for (let i = 0; i < 4; i++) {
                        const ang = (i / 4) * Math.PI * 2;
                        const wf = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 1.65), wfMat.clone());
                        wf.position.set(Math.cos(ang) * 1.15, 1.4, Math.sin(ang) * 1.15);
                        wf.rotation.y = -ang + Math.PI / 2;
                        f.add(wf);
                        waterfallMeshes.push(wf);
                    }
                    // 三層旋轉金色渾天儀圓環 + 中央發光藍水晶（配合 Bloom 超吸睛）
                    const armPivot = new THREE.Group();
                    armPivot.position.y = 4.25;
                    [[1.38, 0.08, 0.2, 0.3], [1.1, 0.065, -0.5, 0.9], [0.82, 0.055, 0.85, -0.4]].forEach(([rad, tube, rx, ry], idx) => {
                        const ring = new THREE.Mesh(new THREE.TorusGeometry(rad, tube, 10, 32), goldMat);
                        ring.rotation.x = rx; ring.rotation.y = ry;
                        armPivot.add(ring);
                        spinningProps.push({ obj: ring, rx: idx === 1 ? 0.45 : 0.15, ry: idx === 0 ? 0.55 : -0.75, rz: 0.25 });
                    });
                    const crystal = new THREE.Mesh(
                        new THREE.OctahedronGeometry(0.52, 0),
                        new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 1.15, roughness: 0.12, metalness: 0.25 })
                    );
                    armPivot.add(crystal);
                    spinningProps.push({ obj: crystal, rx: 0, ry: 1.1, rz: 0, bob: true, baseY: 0 });
                    f.add(armPivot);
                    const fLight = new THREE.PointLight(0x7dd3fc, 0.32, 9, 1.8);
                    fLight.position.y = 4.0; f.add(fLight);
                    f.position.set(fx, getTerrainHeight(fx, fz), fz);
                    zoneGroup.add(trackDyn(f));
                    addCollider(fx, fz, 2.15);
                    addContactAO(fx, fz, 6.4, 6.4, 0.56);
                    occluderMeshes.push({ root: f, x: fx, z: fz, r: 2.3 });
                    pointsOfInterest.push({ x: fx, z: fz, r: 5.5, title: "⛲ 星象水晶噴泉", sub: "5D 班聖誕天才匯演廣場地標・金色數學渾天儀！" });
                }
                buildArmillaryFountain(-6.6, 0.4);

                // 北面溪流旁旋轉大木水車（參考圖 2 背景靈魂物件）
                function buildWatermill(wx, wz) {
                    const wm = new THREE.Group();
                    const stoneMat = new THREE.MeshStandardMaterial({ color: 0x8b8680, roughness: 0.9 });
                    const woodMat = new THREE.MeshStandardMaterial({ color: 0x6b3f1d, roughness: 0.85 });
                    const pier = new THREE.Mesh(new THREE.BoxGeometry(1.5, 4.2, 2.2), stoneMat);
                    pier.position.set(-1.35, 1.8, 0); pier.castShadow = true; wm.add(pier);
                    const wheel = new THREE.Group();
                    wheel.position.set(0, 2.6, 0);
                    const rim1 = new THREE.Mesh(new THREE.TorusGeometry(2.85, 0.14, 8, 24), woodMat);
                    rim1.rotation.y = Math.PI / 2; rim1.position.x = -0.35; wheel.add(rim1);
                    const rim2 = rim1.clone(); rim2.position.x = 0.35; wheel.add(rim2);
                    for (let i = 0; i < 12; i++) {
                        const a = (i / 12) * Math.PI * 2;
                        const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.14, 5.7, 0.14), woodMat);
                        spoke.rotation.x = a; wheel.add(spoke);
                        const paddle = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.12, 0.58), woodMat);
                        paddle.position.set(0, Math.cos(a) * 2.85, Math.sin(a) * 2.85);
                        paddle.rotation.x = -a; wheel.add(paddle);
                    }
                    wm.add(wheel);
                    spinningProps.push({ obj: wheel, rx: 0.55, ry: 0, rz: 0 });
                    wm.position.set(wx, getTerrainHeight(wx, wz) - 0.6, wz);
                    zoneGroup.add(trackDyn(wm));
                    addCollider(wx, wz, 2.0);
                    occluderMeshes.push({ root: wm, x: wx, z: wz, r: 2.6 });
                }
                buildWatermill(-9.5, -22.2);

                placeProp(P.TOWN + "Prop_Wagon.gltf", 7.8, 17.5, 1.95, -0.68, 0, 1.75);
                placeProp(P.DUNGEON + "barrel_large_decorated.gltf", -8.2, 12.6, 1.15, 0.3, 0, 0.65);
                placeProp(P.DUNGEON + "crates_stacked.gltf", 7.6, 12.2, 1.65, 0.4, 0, 0.95);
                placeProp(P.DUNGEON + "sword_shield_gold.gltf", -6.2, 16.2, 2.25, 0.55, 0.55, 0.95);
                placeProp(P.DUNGEON + "pillar_decorated.gltf", -6.2, 16.2, 0.85, 0, 0, 1.0);

                // 方案 A：RPG 道具升級包 — 鐵匠舖與村長書齋立體擺設（無碰撞）
                if (P.PROPS) {
                    placeProp(P.PROPS + "Prop_Hammer.glb", 6.7, 10.6, 1.05, -0.45, 0, 0);
                    placeProp(P.PROPS + "Prop_CoinPouch.glb", 6.2, 9.3, 0.48, 0.35, 0, 0, { castShadow: false });
                    placeProp(P.PROPS + "Prop_Potion.glb", 6.6, 9.5, 0.52, 0.15, 0, 0, { castShadow: false });
                    placeProp(P.PROPS + "Prop_OpenBook.glb", -6.1, 11.2, 0.16, 0.4, 0, 0, { castShadow: false });
                    placeProp(P.PROPS + "Prop_Scroll.glb", -5.9, 10.7, 0.13, -0.5, 0, 0, { castShadow: false });
                }
                // 方案 B：RTS 王國村莊擴建（風車、市集攤檔、農莊、瞭望塔）
                if (P.RTS) {
                    placeProp(P.RTS + "RTS_Windmill.glb", -24.0, 18.5, 11.5, 0.45, -0.12, 3.2);
                    placeProp(P.RTS + "RTS_MarketStalls.glb", 11.8, 14.5, 3.6, -0.65, -0.05, 2.2);
                    placeProp(P.RTS + "RTS_Farm.glb", -17.5, 24.5, 5.8, 0.25, -0.08, 2.8);
                    placeProp(P.RTS + "RTS_WatchTower.glb", 13.8, -18.0, 8.8, -0.4, -0.08, 1.9);
                }

                buildCampfireRing(-4.2, 6.4, 0xff9b3e, 1.95);

                // 中世紀木柱吊燈籠 ＋ 花槽（石座＋深橡木方柱＋斜木撐＋鍛鐵吊籠暖燈，取代現代灰鐵街燈）
                const stoneBaseMat = new THREE.MeshStandardMaterial({ color: 0x7c7468, roughness: 0.94, metalness: 0.02 });
                const timberMat = new THREE.MeshStandardMaterial({ color: 0x5a381e, roughness: 0.88, metalness: 0.04 });
                const ironCageMat = new THREE.MeshStandardMaterial({ color: 0x262930, metalness: 0.55, roughness: 0.52 });
                const bulbMat = new THREE.MeshStandardMaterial({ color: 0xffd479, emissive: 0xe67e00, emissiveIntensity: 0.85, roughness: 0.22 });
                [[-4.1, 2.6], [4.1, 2.6], [-4.1, -6.8], [4.1, -6.8], [-4.1, -15.8], [4.1, -15.8]].forEach(([lx, lz]) => {
                    const lamp = new THREE.Group();
                    const dirIn = lx < 0 ? 1 : -1;
                    // 粗糙六角石墩基座
                    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 0.42, 6), stoneBaseMat);
                    plinth.position.y = 0.21; plinth.castShadow = true; plinth.receiveShadow = true; lamp.add(plinth);
                    // 深橡木主方柱＋頂部尖帽
                    const post = new THREE.Mesh(new THREE.BoxGeometry(0.20, 3.25, 0.20), timberMat);
                    post.position.y = 1.88; post.castShadow = true; post.receiveShadow = true; lamp.add(post);
                    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.16, 4), ironCageMat);
                    cap.rotation.y = Math.PI / 4; cap.position.y = 3.58; lamp.add(cap);
                    // 伸出橫木臂＋45° 斜木支撐
                    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.13, 0.13), timberMat);
                    arm.position.set(dirIn * 0.42, 3.26, 0); arm.castShadow = true; lamp.add(arm);
                    const brace = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.10, 0.10), timberMat);
                    brace.position.set(dirIn * 0.26, 2.98, 0);
                    brace.rotation.z = dirIn * (Math.PI / 4);
                    brace.castShadow = true; lamp.add(brace);
                    // 鍛鐵吊鏈＋中世紀四角吊燈籠
                    const hangX = dirIn * 0.78;
                    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.24, 6), ironCageMat);
                    chain.position.set(hangX, 3.08, 0); lamp.add(chain);
                    const hood = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.18, 4), ironCageMat);
                    hood.rotation.y = Math.PI / 4; hood.position.set(hangX, 2.92, 0); lamp.add(hood);
                    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.26, 0.18), bulbMat);
                    glass.position.set(hangX, 2.71, 0); lamp.add(glass);
                    const tray = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.06, 0.26), ironCageMat);
                    tray.position.set(hangX, 2.56, 0); lamp.add(tray);
                    [[-0.095, -0.095], [0.095, -0.095], [-0.095, 0.095], [0.095, 0.095]].forEach(([bx, bz]) => {
                        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.28, 0.026), ironCageMat);
                        bar.position.set(hangX + bx, 2.71, bz); lamp.add(bar);
                    });

                    lamp.position.set(lx, getTerrainHeight(lx, lz), lz);
                    zoneGroup.add(trackDyn(lamp));
                    addCollider(lx, lz, 0.4);
                    addContactAO(lx, lz, 1.4, 1.4, 0.44);
                    occluderMeshes.push({ root: lamp, x: lx, z: lz, r: 0.85 });
                    const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, color: 0xffcf75, transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending, depthWrite: false }));
                    fl.position.set(lx + hangX, getTerrainHeight(lx, lz) + 2.71, lz); fl.scale.set(0.28, 0.28, 1);
                    fl.userData = { isLampHalo: true };
                    zoneGroup.add(fl); fireSprites.push(fl);
                    const pt = new THREE.PointLight(0xffc978, 0.85, 10, 1.6);
                    pt.position.set(lx + hangX, getTerrainHeight(lx, lz) + 2.68, lz); zoneGroup.add(pt); lanterns.push(pt);
                    placeProp(P.NATURE + "Flower_3_Group.gltf", lx - dirIn * 0.55, lz, 0.55, rand() * Math.PI * 2, 0, 0, { castShadow: false });
                });

                buildDistantCastle();
                // 遠景山腳層疊松林剪影（參考圖 1 山谷氛圍）
                const fPines = [P.NATURE + "Pine_1.gltf", P.NATURE + "Pine_2.gltf"];
                for (let pi = 0; pi < 28; pi++) {
                    const ang = (pi / 28) * Math.PI * 2 + (rand() - 0.5) * 0.1;
                    const rr = 82 + rand() * 18;
                    const px = Math.cos(ang) * rr, pz = Math.sin(ang) * rr;
                    if (pz > 20 && Math.abs(px) < 25) continue;
                    placeProp(fPines[pi % fPines.length], px, pz, 11 + rand() * 6, rand() * Math.PI * 2, -0.85, 0, { castShadow: false });
                }

                const treeUrls = [P.NATURE + "CommonTree_1.gltf", P.NATURE + "CommonTree_2.gltf", P.NATURE + "CommonTree_3.gltf", P.NATURE + "TwistedTree_1.gltf", P.NATURE + "TwistedTree_2.gltf", P.NATURE + "Pine_1.gltf", P.NATURE + "Pine_2.gltf"];
                for (let i = 0; i < 58; i++) {
                    const x = (rand() - 0.5) * 140, z = (rand() - 0.5) * 140;
                    if (Math.hypot(x, z) > 72 || Math.hypot(x, z - 14) < 19.5 || (Math.abs(x) < 16.5 && z > -10 && z < 24) || Math.hypot(x - 20, z - 4) < 9.5 || Math.hypot(x, z + 56) < 13.8 || getPathDist(x, z) < 5.4 || Math.abs(z - getStreamZ(x)) < 6.5) continue;
                    placeProp(treeUrls[Math.floor(rand() * treeUrls.length)], x, z, 6.2 + rand() * 4.2, rand() * Math.PI * 2, -0.45, 0.78);
                }
                for (let i = 0; i < 24; i++) {
                    const x = (rand() - 0.5) * 142, z = (rand() - 0.5) * 142;
                    if (Math.hypot(x, z) > 72 || Math.hypot(x, z - 14) < 19.5 || (Math.abs(x) < 15.5 && z > -9 && z < 24) || getPathDist(x, z) < 5.4 || Math.abs(z - getStreamZ(x)) < 6.0) continue;
                    const h = 1.4 + rand() * 2.2;
                    placeProp(P.NATURE + `Rock_Medium_${1 + (i % 3)}.gltf`, x, z, h, rand() * Math.PI * 2, -0.18, h * 0.58);
                }
                for (let i = 0; i < 42; i++) {
                    const x = (rand() - 0.5) * 124, z = (rand() - 0.5) * 124;
                    if (Math.hypot(x, z) > 68 || Math.hypot(x, z - 14) < 17.5 || getPathDist(x, z) < 4.5 || Math.abs(z - getStreamZ(x)) < 5.5) continue;
                    placeProp(rand() > 0.45 ? P.NATURE + "Bush_Common_Flowers.gltf" : P.NATURE + "Bush_Common.gltf", x, z, 1.15 + rand() * 0.5, rand() * Math.PI * 2, -0.06, 0);
                }
                // 隱藏神秘之劍（雪山大屋後方 (24.0, 54.0)，未達條件時保持 hidden === false！）
                const swX = 24.0, swZ = 54.0;
                const swY = getTerrainHeight(swX, swZ);
                secretSwordPos = new THREE.Vector3(swX, swY, swZ);
                secretSwordGroup = new THREE.Group();
                secretSwordGroup.position.set(swX, swY, swZ);
                secretSwordGroup.visible = false;
                // 小雪石冢底座
                const swMound = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.68, 1.25, 0.42, 10),
                    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.90, metalness: 0.02 })
                );
                swMound.position.y = 0.08;
                secretSwordGroup.add(swMound);
                // 劍身本體（boss_sword.glb 頂部刀尖位於 -Z/+Y 側，轉正為劍尖插入雪地、劍柄朝上）
                const swRaw = Assets.cloneStatic(P.PROPS + "boss_sword.glb");
                if (swRaw) {
                    const swHolder = new THREE.Group();
                    swRaw.rotation.set(-0.78, 0.0, 0.14);
                    swHolder.add(swRaw);
                    const swNorm = Assets.normalizeToGround(swHolder, 2.95, 0.4);
                    swNorm.position.set(0, -0.22, 0);
                    secretSwordGroup.add(swNorm);
                } else {
                    const fbBlade = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.4, 0.08), new THREE.MeshStandardMaterial({ color: 0xf5d061, emissive: 0xd97706, emissiveIntensity: 0.7, metalness: 0.85, roughness: 0.2 }));
                    fbBlade.position.y = 1.25;
                    secretSwordGroup.add(fbBlade);
                }
                // 柔和金光符紋圈＋暖金光暈
                const swRing = new THREE.Mesh(
                    new THREE.RingGeometry(1.05, 1.28, 32).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.68, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                swRing.position.y = 0.16;
                secretSwordGroup.add(swRing);
                const swGlow = new THREE.Sprite(new THREE.SpriteMaterial({
                    map: procTex.glowSprite,
                    color: 0xfde68a,
                    transparent: true,
                    opacity: 0.36,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                }));
                swGlow.position.y = 1.55;
                swGlow.scale.set(2.4, 2.9, 1);
                secretSwordGroup.add(swGlow);
                const swLight = new THREE.PointLight(0xfde68a, 1.55, 11, 1.6);
                swLight.position.y = 1.7;
                secretSwordGroup.add(swLight);
                zoneGroup.add(trackDyn(secretSwordGroup));

                spawnZoneAnimals([
                    [P.CHAR + "animal-deer.glb", -16, -8, 1.9, 3.4], [P.CHAR + "animal-fox.glb", 14, -12, 0.95, 4.5], [P.CHAR + "animal-bunny.glb", 9, -4, 0.65, 4.0]
                ]);
                buildGrass(currentGrassCount);
                buildFloraLOD(currentGrassCount);
                buildWeather(zCfg.weather);
            } else if (activeZoneId === "zone2") {
                // ===== Zone 2：幾何古代遺跡（西南綠洲營地 + 中央圓形鬥獸場 + 東方太陽神廟大道） =====
                // 西南綠洲探險營地（開闊平坦高台內側，與綠洲水邊及帳篷保持安全淨空）
                buildCampfireRing(-37.8, 35.4, 0xffb347, 1.95);
                placeProp(P.DUNGEON + "crates_stacked.gltf", -25.0, 36.2, 1.5, 0.5, 0, 0.9);
                placeProp(P.DUNGEON + "barrel_large_decorated.gltf", -29.2, 39.4, 1.1, 0.2, 0, 0.6);

                // 中央圓形鬥獸場 (0, 4) — 歐幾里得黃金星晷祭壇
                const sundial = new THREE.Group();
                const sdStone = new THREE.MeshStandardMaterial({ color: 0xc89d5c, roughness: 0.88 });
                const sdGold = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.82, roughness: 0.24 });
                const sdBase1 = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.05, 0.55, 6), sdStone);
                sdBase1.position.y = 0.28; sdBase1.receiveShadow = true; sundial.add(sdBase1);
                const sdBase2 = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.35, 0.9, 6), sdStone);
                sdBase2.position.y = 0.95; sdBase2.castShadow = true; sundial.add(sdBase2);
                const sdRing = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.08, 10, 32), sdGold);
                sdRing.position.y = 3.4; sundial.add(sdRing);
                const sdCore = new THREE.Mesh(
                    new THREE.IcosahedronGeometry(0.72, 0),
                    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 1.05, roughness: 0.15, metalness: 0.3 })
                );
                sdCore.position.y = 3.4; sundial.add(sdCore);
                sundial.position.set(0, getTerrainHeight(0, 4), 4);
                zoneGroup.add(trackDyn(sundial));
                addCollider(0, 4, 1.65);
                addContactAO(0, 4, 4.8, 4.8, 0.45);
                spinningProps.push({ obj: sdRing, rx: 0.35, ry: 0.55, rz: 0.18 });
                spinningProps.push({ obj: sdCore, rx: 0, ry: -0.9, rz: 0, bob: true, baseY: 3.4 });
                pointsOfInterest.push({ x: 0, z: 4, r: 5.5, title: "📐 歐幾里得星晷祭壇", sub: "幾何古代遺跡中樞・黃金多面體日晷！" });

                // 雙子砂岩金字塔遠景天際線
                const pyrMat = new THREE.MeshStandardMaterial({ color: 0xc6924e, roughness: 0.92, metalness: 0.02 });
                [[-66, -68, 18, 24], [70, -60, 22, 30]].forEach(([px, pz, rad, ht]) => {
                    const pyr = new THREE.Mesh(new THREE.ConeGeometry(rad, ht, 4), pyrMat);
                    pyr.rotation.y = Math.PI / 4;
                    pyr.position.set(px, ht * 0.44, pz);
                    zoneGroup.add(trackDyn(pyr));
                });

                // ===== 第一期地標：格魯德風・太陽綠洲聖殿 ＋ 雙瀑布 ＋ 棕櫚市集 ＋ 掛旗蘑菇岩 =====
                const palaceRot = -Math.PI * 0.65;
                placeProp(P.LANDMARKS + "Ruins_OasisPalace.glb", 55.5, -25.5, 15.5, palaceRot, -0.35, 0, { castShadow: false });
                // 聖殿雙塔流動青綠瀑布水帶（掛於左右塔槽前方）
                const wfMat = new THREE.MeshBasicMaterial({
                    color: 0x38e8d8,
                    transparent: true,
                    opacity: 0.48,
                    side: THREE.DoubleSide,
                    depthWrite: false
                });
                const pRightX = Math.cos(palaceRot), pRightZ = -Math.sin(palaceRot);
                const pFwdX = Math.sin(palaceRot), pFwdZ = Math.cos(palaceRot);
                [-9.4, 9.4].forEach((sideOff) => {
                    const wfGeo = new THREE.PlaneGeometry(1.55, 10.6);
                    const wf = new THREE.Mesh(wfGeo, wfMat.clone());
                    const wfx = 55.5 + pRightX * sideOff + pFwdX * 3.1;
                    const wfz = -25.5 + pRightZ * sideOff + pFwdZ * 3.1;
                    wf.position.set(wfx, getTerrainHeight(55.5, -25.5) + 6.4, wfz);
                    wf.rotation.y = palaceRot;
                    zoneGroup.add(trackDyn(wf));
                    waterfallMeshes.push(wf);
                });
                pointsOfInterest.push({ x: 50, z: -22, r: 9.0, title: "🏛️ 太陽綠洲聖殿", sub: "幾何古代遺跡終點・雙塔水渠神殿！" });

                // 2 座標誌性掛旗砂岩蘑菇岩柱（參考圖 5 綠洲岸邊剪影）
                placeProp(P.LANDMARKS + "Ruins_MushroomRock.glb", -46.0, 20.0, 9.2, 0.55, -0.25, 2.2);
                placeProp(P.LANDMARKS + "Ruins_MushroomRock.glb", -25.5, 10.5, 7.8, -0.85, -0.25, 1.9);

                // 4 座格魯德彩布市集帳篷（沿觀景台與中軸大道兩側排開）
                [
                    [-28.5, 36.2, -2.35],
                    [-21.2, 27.6, -2.28],
                    [-14.8, 21.8, -2.22],
                    [-30.4, 42.5, -2.50]
                ].forEach(([tx, tz, tr]) => {
                    placeProp(P.LANDMARKS + "Ruins_MarketTent.glb", tx, tz, 4.4, tr, -0.05, 1.8);
                });

                // 14 棵綠洲棕櫚樹（環繞碧藍綠洲池、市集大道與太陽聖殿前庭）
                [
                    [-43.5, 24.5, 8.8, 0.2], [-42.2, 14.8, 7.6, 1.4], [-35.5, 11.2, 8.4, 2.5],
                    [-28.0, 14.6, 7.8, 0.8], [-22.8, 19.2, 8.2, 3.1], [-24.5, 28.0, 7.4, 1.9],
                    [-18.4, 18.8, 8.6, 0.5], [-12.2, 14.6, 7.9, 2.1], [-8.8, 19.8, 8.4, 4.2],
                    [19.5, -1.8, 8.2, 1.1],  [24.2, -13.4, 7.8, 2.8], [32.8, -8.8, 8.9, 0.4],
                    [39.8, -24.5, 9.4, 3.6], [46.5, -10.5, 8.6, 1.7]
                ].forEach(([px, pz, ph, pr]) => {
                    placeProp(P.LANDMARKS + "Ruins_PalmTree.glb", px, pz, ph, pr, -0.38, 0.65);
                });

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
                // 沙漠枯木與岩堆（避開綠洲、鬥獸場與神廟；已移除衝突嘅紅色 TwistedTree）
                const dTrees = [P.NATURE + "DeadTree_1.gltf", P.NATURE + "DeadTree_2.gltf"];
                for (let i = 0; i < 34; i++) {
                    const x = (rand() - 0.5) * 136, z = (rand() - 0.5) * 136;
                    if (Math.hypot(x, z) > 70 || Math.hypot(x + 34, z - 22) < 12 || Math.hypot(x + 38, z - 34) < 10 || Math.hypot(x, z - 4) < 19 || Math.hypot(x - 50, z + 22) < 16) continue;
                    placeProp(dTrees[Math.floor(rand() * dTrees.length)], x, z, 5.4 + rand() * 3.2, rand() * Math.PI * 2, -0.2, 0.72);
                }
                // 綠洲畔改為高大翠綠棕櫚樹（取代原紅樹）
                [[-44, 18], [-25, 16], [-38, 13]].forEach(([ox, oz]) => placeProp(P.LANDMARKS + "Ruins_PalmTree.glb", ox, oz, 8.6 + rand() * 1.4, rand() * Math.PI * 2, -0.38, 0.65));
                for (let i = 0; i < 24; i++) {
                    const x = (rand() - 0.5) * 138, z = (rand() - 0.5) * 138;
                    if (Math.hypot(x, z) > 70 || Math.hypot(x, z - 4) < 18 || Math.hypot(x + 34, z - 22) < 11 || Math.hypot(x + 35, z - 36) < 10.5) continue;
                    const h = 1.6 + rand() * 2.5;
                    placeProp(P.NATURE + `Rock_Medium_${1 + (i % 3)}.gltf`, x, z, h, rand() * Math.PI * 2, -0.18, h * 0.55);
                }
                // 遺跡地面層次：可行走砂岩碎石群、低矮岩石與乾草叢（前景加密減少平坦感）
                for (let i = 0; i < 32; i++) {
                    const x = -38 + rand() * 26;
                    const z = 16 + rand() * 24;
                    if (Math.hypot(x + 36, z - 38) < 3.5 || Math.hypot(x + 34, z - 22) < 10.5 || Math.hypot(x + 35, z - 36) < 10.5) continue;
                    placeProp(P.NATURE + (i % 2 === 0 ? "Pebble_Round_1.gltf" : "Pebble_Round_2.gltf"), x, z, 0.28 + rand() * 0.24, rand() * Math.PI * 2, -0.02, 0, { castShadow: false });
                }
                for (let i = 0; i < 10; i++) {
                    const x = -38 + rand() * 26;
                    const z = 16 + rand() * 24;
                    if (Math.hypot(x + 36, z - 38) < 4.5 || Math.hypot(x + 34, z - 22) < 11.2 || Math.hypot(x + 35, z - 36) < 10.5) continue;
                    const h = 0.55 + rand() * 0.55;
                    placeProp(P.NATURE + `Rock_Medium_${1 + (i % 3)}.gltf`, x, z, h, rand() * Math.PI * 2, -0.08, h * 0.5);
                }
                for (let i = 0; i < 18; i++) {
                    const t = i / 17;
                    const x = (i < 10) ? (-28 + t * 38 + (rand() - 0.5) * 10) : ((rand() - 0.5) * 108);
                    const z = (i < 10) ? (30 - t * 32 + (rand() - 0.5) * 10) : ((rand() - 0.5) * 108);
                    if (Math.hypot(x, z) > 68 || Math.hypot(x + 34, z - 22) < 10.5) continue;
                    placeProp(P.NATURE + (i % 2 === 0 ? "Pebble_Round_1.gltf" : "Pebble_Round_2.gltf"), x, z, 0.36 + rand() * 0.24, rand() * Math.PI * 2, -0.02, 0, { castShadow: false });
                }
                // 實例化乾枯沙漠草叢（入口高台、沙徑邊緣與綠洲外環）
                {
                    const dryGeo = createGrassTuftGeometry();
                    const dryMat = new THREE.MeshStandardMaterial({
                        map: procTex.grassTuftMap,
                        alphaTest: 0.36,
                        side: THREE.DoubleSide,
                        roughness: 0.92,
                        metalness: 0.0
                    });
                    const dryCount = 200;
                    const dryMesh = new THREE.InstancedMesh(dryGeo, dryMat, dryCount);
                    const dd = new THREE.Object3D();
                    const dCol = new THREE.Color();
                    let placedDry = 0;
                    for (let i = 0; i < 420 && placedDry < dryCount; i++) {
                        const nearEntry = i < 240;
                        const x = nearEntry ? (-42 + rand() * 32) : ((rand() - 0.5) * 96);
                        const z = nearEntry ? (14 + rand() * 28) : ((rand() - 0.5) * 96);
                        if (Math.hypot(x, z) > 66 || Math.hypot(x + 34, z - 22) < 10.2 || Math.hypot(x + 36, z - 38) < 3.0) continue;
                        dd.position.set(x, getTerrainHeight(x, z) - 0.04, z);
                        dd.rotation.set(0, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
                        const sc = 0.65 + rand() * 0.65;
                        dd.scale.set(sc, sc * (0.58 + rand() * 0.42), sc);
                        dd.updateMatrix();
                        dryMesh.setMatrixAt(placedDry, dd.matrix);
                        dCol.setHSL(0.10 + rand() * 0.03, 0.36, 0.46 + rand() * 0.16);
                        dryMesh.setColorAt(placedDry, dCol);
                        placedDry++;
                    }
                    dryMesh.count = placedDry;
                    dryMesh.instanceMatrix.needsUpdate = true;
                    if (dryMesh.instanceColor) dryMesh.instanceColor.needsUpdate = true;
                    dryMesh.receiveShadow = true;
                    zoneGroup.add(trackDyn(dryMesh));
                }
                for (let i = 0; i < 8; i++) {
                    const ang = (i / 8) * Math.PI * 2 + 0.35;
                    const rad = 26 + rand() * 28;
                    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad;
                    if (Math.hypot(x + 34, z - 22) < 12 || Math.hypot(x + 38, z - 34) < 11 || Math.hypot(x, z - 4) < 18 || Math.hypot(x - 50, z + 22) < 15) continue;
                    const isRubble = i % 2 === 0;
                    placeProp(isRubble ? P.DUNGEON + "rubble_large.gltf" : P.NATURE + `Rock_Medium_${1 + (i % 3)}.gltf`, x, z, isRubble ? 1.2 + rand() * 0.6 : 1.0 + rand() * 0.7, rand() * Math.PI * 2, -0.1, 0.75);
                }
                // 隱藏神秘之劍（雪山大屋後方 (24.0, 54.0)，未達條件時保持 hidden === false！）
                const swX = 24.0, swZ = 54.0;
                const swY = getTerrainHeight(swX, swZ);
                secretSwordPos = new THREE.Vector3(swX, swY, swZ);
                secretSwordGroup = new THREE.Group();
                secretSwordGroup.position.set(swX, swY, swZ);
                secretSwordGroup.visible = false;
                // 小雪石冢底座
                const swMound = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.68, 1.25, 0.42, 10),
                    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.90, metalness: 0.02 })
                );
                swMound.position.y = 0.08;
                secretSwordGroup.add(swMound);
                // 劍身本體（boss_sword.glb 頂部刀尖位於 -Z/+Y 側，轉正為劍尖插入雪地、劍柄朝上）
                const swRaw = Assets.cloneStatic(P.PROPS + "boss_sword.glb");
                if (swRaw) {
                    const swHolder = new THREE.Group();
                    swRaw.rotation.set(-0.78, 0.0, 0.14);
                    swHolder.add(swRaw);
                    const swNorm = Assets.normalizeToGround(swHolder, 2.95, 0.4);
                    swNorm.position.set(0, -0.22, 0);
                    secretSwordGroup.add(swNorm);
                } else {
                    const fbBlade = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.4, 0.08), new THREE.MeshStandardMaterial({ color: 0xf5d061, emissive: 0xd97706, emissiveIntensity: 0.7, metalness: 0.85, roughness: 0.2 }));
                    fbBlade.position.y = 1.25;
                    secretSwordGroup.add(fbBlade);
                }
                // 柔和金光符紋圈＋暖金光暈
                const swRing = new THREE.Mesh(
                    new THREE.RingGeometry(1.05, 1.28, 32).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.68, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                swRing.position.y = 0.16;
                secretSwordGroup.add(swRing);
                const swGlow = new THREE.Sprite(new THREE.SpriteMaterial({
                    map: procTex.glowSprite,
                    color: 0xfde68a,
                    transparent: true,
                    opacity: 0.36,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                }));
                swGlow.position.y = 1.55;
                swGlow.scale.set(2.4, 2.9, 1);
                secretSwordGroup.add(swGlow);
                const swLight = new THREE.PointLight(0xfde68a, 1.55, 11, 1.6);
                swLight.position.y = 1.7;
                secretSwordGroup.add(swLight);
                zoneGroup.add(trackDyn(secretSwordGroup));

                spawnZoneAnimals([
                    [P.CHAR + "animal-eagle.glb", -14, -18, 1.5, 4.2], [P.CHAR + "animal-crab.glb", -27, 25, 0.85, 3.2]
                ]);
                // 方案 B：沙漠神廟與金礦岩
                if (P.RTS) {
                    placeProp(P.RTS + "RTS_Temple.glb", -22.0, -26.0, 10.5, 0.55, -0.1, 3.6);
                    placeProp(P.RTS + "RTS_GoldRocks.glb", -14.5, -22.0, 2.4, 0.3, -0.06, 1.2);
                    placeProp(P.RTS + "RTS_GoldRocks.glb", 22.0, 14.0, 2.4, -0.8, -0.06, 1.2);
                }
                // 幾何遺跡夕陽暖金與綠洲波光補光
                [[0, 4], [-34, 22]].forEach(([lx, lz], idx) => {
                    const lp = new THREE.PointLight(idx === 0 ? 0xfbbf24 : 0x2dd4bf, 1.6, 28, 1.5);
                    lp.position.set(lx, 3.5, lz);
                    zoneGroup.add(lp);
                    lanterns.push(lp);
                });
                buildFloraLOD(currentGrassCount);
                buildWeather(zCfg.weather);
            } else if (activeZoneId === "zone3") {
                // ===== Zone 3：三角與函數雪山（東南木營 + 中央冰晶湖泊 + 雙線雪道登西北極光峰） =====
                // 東南雪山木營（營火＋覆雪高山研究木屋）
                buildCampfireRing(37.6, 27.2, 0xff9b3e, 2.0);
                const lodge = new THREE.Group();
                [
                    ["Wall_Plaster_Door_Flat.gltf", -1, 2, 0], ["Wall_Plaster_Window_Wide_Flat.gltf", 1, 2, 0],
                    ["Wall_Plaster_WoodGrid.gltf", -1, -2, Math.PI], ["Wall_Plaster_Window_Wide_Flat.gltf", 1, -2, Math.PI],
                    ["Wall_Plaster_Window_Wide_Flat.gltf", -2, -1, -Math.PI / 2], ["Wall_Plaster_Straight.gltf", -2, 1, -Math.PI / 2],
                    ["Wall_Plaster_WoodGrid.gltf", 2, -1, Math.PI / 2], ["Wall_Plaster_Window_Wide_Flat.gltf", 2, 1, Math.PI / 2]
                ].forEach(([f, x, z, ry]) => {
                    const m = Assets.cloneStatic(P.TOWN + f);
                    if (m) { m.position.set(x, 0, z); m.rotation.y = ry; lodge.add(m); }
                });
                const lDoor = Assets.cloneStatic(P.TOWN + "Door_1_Flat.gltf"); if (lDoor) { lDoor.position.set(-1.5, 0, 2.02); lodge.add(lDoor); }
                const lRoof = Assets.cloneStatic(P.TOWN + "Roof_RoundTiles_4x4.gltf"); if (lRoof) { lRoof.position.set(0, 3.02, 0); lodge.add(lRoof); }
                const lChim = Assets.cloneStatic(P.TOWN + "Prop_Chimney.gltf"); if (lChim) { lChim.position.set(1.15, 3.78, -0.8); lodge.add(lChim); }
                const snowCap = new THREE.Mesh(
                    new THREE.ConeGeometry(3.55, 1.55, 4),
                    new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.85 })
                );
                snowCap.rotation.y = Math.PI / 4;
                snowCap.position.set(0, 4.38, 0);
                lodge.add(snowCap);
                const lGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, color: 0xffcf75, transparent: true, opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false }));
                lGlow.position.set(1.0, 1.75, 2.25); lGlow.scale.set(0.82, 0.82, 1); lodge.add(lGlow);
                lodge.rotation.y = 0.58;
                lodge.position.set(24.8, getTerrainHeight(24.8, 32.6) - 0.14, 32.6);
                zoneGroup.add(lodge);
                addCollider(24.8, 32.6, 3.1);
                addContactAO(24.8, 32.6, 7.2, 7.2, 0.44);
                occluderMeshes.push({ root: lodge, x: 24.8, z: 32.6, r: 3.5 });
                // P1：雪山前景微閃雪粒與深灰岩層裝飾（搭配下方 18 個腳印與枯樹，告別大片平白前景）
                [[29.5, 23.0, 1.5], [40.2, 18.5, 1.8], [26.8, 17.5, 1.4]].forEach(([rx, rz, rs], ri) => {
                    placeProp(P.NATURE + "Rock_Medium_1.gltf", rx, rz, rs, ri * 1.4, -0.05, 0, { castShadow: false });
                });
                if (typeof THREE.Points === "function") {
                    const spGeo = new THREE.BufferGeometry();
                    const spArr = [];
                    for (let si = 0; si < 96; si++) {
                        const sx = 18 + rand() * 34;
                        const sz = 4 + rand() * 36;
                        spArr.push(sx, getTerrainHeight(sx, sz) + 0.09, sz);
                    }
                    spGeo.setAttribute("position", new THREE.Float32BufferAttribute(spArr, 3));
                    const spPts = new THREE.Points(spGeo, new THREE.PointsMaterial({ color: 0xe0f2fe, size: 0.26, transparent: true, opacity: 0.72, depthWrite: false }));
                    zoneGroup.add(trackDyn(spPts));
                }
                placeProp(P.DUNGEON + "crates_stacked.gltf", 41.5, 25.0, 1.6, 0.4, 0, 0.95);
                placeProp(P.DUNGEON + "barrel_large_decorated.gltf", 41.0, 22.8, 1.15, 0.2, 0, 0.65);
                for (let fi = 0; fi < 3; fi++) placeProp(P.TOWN + "Prop_WoodenFence_Single.gltf", 38 + fi * 3.0, 29.5, 1.25, 0.2, 0, 0.8);
                pointsOfInterest.push(
                    { x: 4, z: 2, r: 14, title: "❄️ 冰晶鏡湖", sub: "湖面已完全結冰，可安心步行滑行！湖心雪島藏有秘寶箱！" }
                );

                // 冰湖中心小雪島 (4, -1.2) 的三角函數冰晶星盤尖塔（保留 (4, 2) 寶箱空間）
                const astro = new THREE.Group();
                const astroSpire = new THREE.Mesh(
                    new THREE.OctahedronGeometry(0.95, 0),
                    new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x38bdf8, emissiveIntensity: 1.05, roughness: 0.14, metalness: 0.28 })
                );
                astroSpire.scale.set(0.75, 1.85, 0.75);
                astroSpire.position.y = 2.6;
                astro.add(astroSpire);
                const ringMat3 = new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.78, roughness: 0.22 });
                const ar1 = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.06, 8, 32), ringMat3);
                ar1.position.y = 2.6; ar1.rotation.x = 0.55; astro.add(ar1);
                const ar2 = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.06, 8, 32), ringMat3);
                ar2.position.y = 2.6; ar2.rotation.y = Math.PI / 2; ar2.rotation.x = -0.45; astro.add(ar2);
                astro.position.set(4.0, getWalkableHeight(4.0, -1.2), -1.2);
                zoneGroup.add(trackDyn(astro));
                addCollider(4.0, -1.2, 0.9);
                spinningProps.push({ obj: ar1, rx: 0.35, ry: 0.65, rz: 0 });
                spinningProps.push({ obj: ar2, rx: -0.28, ry: 0, rz: 0.55 });
                spinningProps.push({ obj: astroSpire, rx: 0, ry: 0.85, rz: 0, bob: true, baseY: 2.6 });

                // 雙線火炬雪道引導登上西北極光峰 (-44, -40)
                [[-10, -8], [-22, -20], [-30, -28], [16, -12], [2, -26], [-20, -34]].forEach(([tx, tz], idx) => {
                    placeProp(P.DUNGEON + "column.gltf", tx, tz, 2.6, 0, 0, 0.45);
                    placeProp(P.DUNGEON + "torch_lit.gltf", tx + 0.8, tz + 0.6, 2.1, 0, 0, 0);
                    if (idx % 2 === 0) placeProp(P.DUNGEON + "banner_patternA_blue.gltf", tx - 1.2, tz, 3.4, 0.6, 0, 0);
                });
                // ===== 第二期地標：西北極地三角觀測塔 ＋ 塔頂暖金航標燈（防遠霧洗白） =====
                placeProp(P.LANDMARKS + "Snow_WatchTower.glb", -49, -46, 19.5, Math.PI * 0.25, -0.2, 2.2);
                const towerBeaconY = getTerrainHeight(-49, -46) + 18.8;
                const towerBeacon = new THREE.Mesh(
                    new THREE.SphereGeometry(0.75, 10, 8),
                    new THREE.MeshBasicMaterial({ color: 0xffe49e, fog: false })
                );
                towerBeacon.position.set(-49, towerBeaconY, -46);
                zoneGroup.add(trackDyn(towerBeacon));
                const towerHalo = new THREE.Sprite(new THREE.SpriteMaterial({
                    map: procTex.glowSprite,
                    color: 0xffd275,
                    transparent: true,
                    opacity: 0.72,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false,
                    fog: false
                }));
                towerHalo.position.set(-49, towerBeaconY, -46);
                towerHalo.scale.set(5.2, 5.2, 1);
                zoneGroup.add(trackDyn(towerHalo));
                pointsOfInterest.push({ x: -49, z: -46, r: 9.0, title: "🗼 極地三角觀測塔", sub: "雪山最高遠景地標・三角函數觀測站！" });

                // P1：雪山入口前景層次 — 反光冰面斑塊、腳印路徑、枯樹、側松、岩石與冰晶簇
                const iceSheetMat = new THREE.MeshStandardMaterial({
                    color: 0xa5e6ff,
                    roughness: 0.08,
                    metalness: 0.34,
                    transparent: true,
                    opacity: 0.54,
                    depthWrite: false,
                    polygonOffset: true,
                    polygonOffsetFactor: -2,
                    polygonOffsetUnits: -2
                });
                [[29.5, 25.0, 2.6, 1.8], [24.2, 20.5, 3.8, 2.4], [19.5, 16.2, 4.0, 2.6], [31.8, 20.2, 2.8, 2.1], [26.5, 28.5, 2.4, 1.7]].forEach(([ix, iz, rx, rz], idx) => {
                    const sheet = new THREE.Mesh(new THREE.CircleGeometry(1.0, 20).rotateX(-Math.PI / 2), iceSheetMat);
                    sheet.scale.set(rx, 1, rz);
                    sheet.rotation.y = idx * 0.7 + 0.3;
                    sheet.position.set(ix, getTerrainHeight(ix, iz) + 0.05, iz);
                    sheet.receiveShadow = true;
                    zoneGroup.add(trackDyn(sheet));
                });
                // 18 個沿雪徑向西北延伸的凹陷腳印
                const fpMat = new THREE.MeshBasicMaterial({ color: 0x5c7aa3, transparent: true, opacity: 0.56, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
                const fpGeo = new THREE.CircleGeometry(0.28, 8).rotateX(-Math.PI / 2);
                for (let fi = 0; fi < 18; fi++) {
                    const t = fi / 17;
                    const cx = 33.2 + (18.5 - 33.2) * t;
                    const cz = 29.2 + (15.5 - 29.2) * t;
                    const side = fi % 2 === 0 ? 1 : -1;
                    const fx = cx + side * 0.32;
                    const fz = cz - side * 0.30;
                    const fp = new THREE.Mesh(fpGeo, fpMat);
                    fp.scale.set(0.75, 1, 1.35);
                    fp.rotation.y = Math.atan2(18.5 - 33.2, 15.5 - 29.2);
                    fp.position.set(fx, getTerrainHeight(fx, fz) + 0.045, fz);
                    zoneGroup.add(trackDyn(fp));
                }
                // 前景枯樹與兩側覆雪冷杉（保留出生點 (34,30) 與路徑淨空）
                [[27.5, 21.8, 5.2, 0.4, "DeadTree_1.gltf"], [21.2, 27.6, 4.6, 1.7, "DeadTree_2.gltf"], [32.5, 18.0, 5.8, 2.5, "DeadTree_1.gltf"], [16.5, 23.0, 4.9, 0.9, "DeadTree_2.gltf"], [28.0, 14.2, 5.5, 3.1, "DeadTree_1.gltf"]].forEach(([tx, tz, th, tr, tf]) => {
                    placeProp(P.NATURE + tf, tx, tz, th, tr, -0.15, 0.55);
                });
                [[39.2, 20.5, 8.2, 0.5], [25.0, 17.5, 7.6, 1.9], [19.8, 25.2, 8.0, 2.8]].forEach(([px, pz, ph, pr]) => {
                    placeProp(P.LANDMARKS + "Snow_Pine.glb", px, pz, ph, pr, -0.42, 0.72);
                });
                [[26.2, 29.6, 1.15], [26.8, 26.2, 1.4], [22.4, 22.8, 1.65], [18.8, 19.6, 1.2], [31.6, 23.4, 0.95]].forEach(([rx, rz, rh], idx) => {
                    placeProp(P.NATURE + `Rock_Medium_${1 + (idx % 3)}.gltf`, rx, rz, rh, idx * 1.1, -0.12, rh * 0.5);
                });
                for (let pi = 0; pi < 16; pi++) {
                    const px = 18.5 + rand() * 14.5;
                    const pz = 16.5 + rand() * 13.0;
                    if (Math.hypot(px - 34, pz - 30) < 3.6) continue;
                    placeProp(P.NATURE + (pi % 2 === 0 ? "Pebble_Round_1.gltf" : "Pebble_Round_2.gltf"), px, pz, 0.28 + rand() * 0.22, rand() * Math.PI * 2, -0.02, 0, { castShadow: false });
                }

                // 茂密覆雪冷杉松林（取代純綠草地松）
                for (let i = 0; i < 56; i++) {
                    const x = (rand() - 0.5) * 140, z = (rand() - 0.5) * 140;
                    if (Math.hypot(x, z) > 72) continue;
                    if (Math.hypot((x - 4) / 21, (z - 2) / 17) < 1.05) continue;
                    if (Math.hypot(x - 34, z - 30) < 13 || Math.hypot(x - 42, z - 38) < 11 || Math.hypot(x + 44, z + 40) < 14) continue;
                    if (Math.hypot(x - 24.0, z - 54.0) < 6.5) continue;
                    placeProp(P.LANDMARKS + "Snow_Pine.glb", x, z, 6.4 + rand() * 4.4, rand() * Math.PI * 2, -0.42, 0.78);
                }
                // 10 座露岩雪崖塊（打破大面積純白平地感）
                for (let i = 0; i < 10; i++) {
                    const ang = (i / 10) * Math.PI * 2 + 0.15;
                    const rad = 32 + rand() * 26;
                    const x = Math.cos(ang) * rad, z = Math.sin(ang) * rad;
                    if (Math.hypot((x - 4) / 22, (z - 2) / 18) < 1.06) continue;
                    if (Math.hypot(x - 34, z - 30) < 14 || Math.hypot(x + 44, z + 40) < 15) continue;
                    if (Math.hypot(x - 24.0, z - 54.0) < 7.0) continue;
                    placeProp(P.LANDMARKS + "Snow_ExposedCliff.glb", x, z, 5.2 + rand() * 3.8, rand() * Math.PI * 2, -0.25, 2.2);
                }
                for (let i = 0; i < 20; i++) {
                    const x = (rand() - 0.5) * 138, z = (rand() - 0.5) * 138;
                    if (Math.hypot(x, z) > 70 || Math.hypot((x - 4) / 20, (z - 2) / 16) < 1.02) continue;
                    if (Math.hypot(x - 24.0, z - 54.0) < 6.0) continue;
                    const h = 1.6 + rand() * 2.4;
                    placeProp(P.NATURE + `Rock_Medium_${1 + (i % 3)}.gltf`, x, z, h, rand() * Math.PI * 2, -0.18, h * 0.55);
                }
                // 雪山地面層次：沿路霜石與程序化冰晶簇，打破大面積純白平地感
                for (let i = 0; i < 20; i++) {
                    const ang = (i / 20) * Math.PI * 2;
                    const x = (i < 12) ? (4 + Math.cos(ang) * (20 + rand() * 8)) : ((rand() - 0.5) * 106);
                    const z = (i < 12) ? (2 + Math.sin(ang) * (16 + rand() * 7)) : ((rand() - 0.5) * 106);
                    if (Math.hypot(x, z) > 68 || Math.hypot((x - 4) / 18.5, (z - 2) / 14.5) < 0.98) continue;
                    placeProp(P.NATURE + (i % 2 === 0 ? "Pebble_Round_1.gltf" : "Pebble_Round_2.gltf"), x, z, 0.34 + rand() * 0.26, rand() * Math.PI * 2, -0.02, 0, { castShadow: false });
                }
                const iceCrystalMat = new THREE.MeshStandardMaterial({
                    color: 0x7dd3fc,
                    emissive: 0x0284c7,
                    emissiveIntensity: 0.42,
                    roughness: 0.16,
                    metalness: 0.24
                });
                const iceCrystalGeo = new THREE.OctahedronGeometry(0.48, 0);
                for (let i = 0; i < 12; i++) {
                    const isFg = i < 2;
                    const fgCoords = [[26.2, 23.8], [31.2, 22.8]];
                    const ang = (i / 10) * Math.PI * 2 + 0.22;
                    const rad = 26 + rand() * 26;
                    const cx = isFg ? fgCoords[i][0] : Math.cos(ang) * rad;
                    const cz = isFg ? fgCoords[i][1] : Math.sin(ang) * rad;
                    if (!isFg) {
                        if (Math.hypot((cx - 4) / 21, (cz - 2) / 17) < 1.04) continue;
                        if (Math.hypot(cx - 34, cz - 30) < 12 || Math.hypot(cx + 44, cz + 40) < 14) continue;
                    }
                    const cluster = new THREE.Group();
                    for (let k = 0; k < 3; k++) {
                        const shard = new THREE.Mesh(iceCrystalGeo, iceCrystalMat);
                        const sy = k === 0 ? (1.8 + rand() * 0.9) : (1.0 + rand() * 0.65);
                        shard.scale.set(0.62 + k * 0.08, sy, 0.62 + k * 0.08);
                        shard.position.set((k - 1) * 0.45, sy * 0.32, (rand() - 0.5) * 0.45);
                        shard.rotation.set((rand() - 0.5) * 0.28, rand() * Math.PI, (rand() - 0.5) * 0.28);
                        cluster.add(shard);
                    }
                    cluster.position.set(cx, getTerrainHeight(cx, cz) - 0.06, cz);
                    zoneGroup.add(trackDyn(cluster));
                    addCollider(cx, cz, 0.72);
                }
                // 隱藏神秘之劍（雪山大屋後方 (24.0, 54.0)，未達條件時保持 hidden === false！）
                const swX = 24.0, swZ = 54.0;
                const swY = getTerrainHeight(swX, swZ);
                secretSwordPos = new THREE.Vector3(swX, swY, swZ);
                secretSwordGroup = new THREE.Group();
                secretSwordGroup.position.set(swX, swY, swZ);
                secretSwordGroup.visible = false;
                // 小雪石冢底座
                const swMound = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.68, 1.25, 0.42, 10),
                    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.90, metalness: 0.02 })
                );
                swMound.position.y = 0.08;
                secretSwordGroup.add(swMound);
                // 劍身本體（boss_sword.glb 頂部刀尖位於 -Z/+Y 側，轉正為劍尖插入雪地、劍柄朝上）
                const swRaw = Assets.cloneStatic(P.PROPS + "boss_sword.glb");
                if (swRaw) {
                    const swHolder = new THREE.Group();
                    swRaw.rotation.set(-0.78, 0.0, 0.14);
                    swHolder.add(swRaw);
                    const swNorm = Assets.normalizeToGround(swHolder, 2.95, 0.4);
                    swNorm.position.set(0, -0.22, 0);
                    secretSwordGroup.add(swNorm);
                } else {
                    const fbBlade = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.4, 0.08), new THREE.MeshStandardMaterial({ color: 0xf5d061, emissive: 0xd97706, emissiveIntensity: 0.7, metalness: 0.85, roughness: 0.2 }));
                    fbBlade.position.y = 1.25;
                    secretSwordGroup.add(fbBlade);
                }
                // 柔和金光符紋圈＋暖金光暈
                const swRing = new THREE.Mesh(
                    new THREE.RingGeometry(1.05, 1.28, 32).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.68, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })
                );
                swRing.position.y = 0.16;
                secretSwordGroup.add(swRing);
                const swGlow = new THREE.Sprite(new THREE.SpriteMaterial({
                    map: procTex.glowSprite,
                    color: 0xfde68a,
                    transparent: true,
                    opacity: 0.36,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                }));
                swGlow.position.y = 1.55;
                swGlow.scale.set(2.4, 2.9, 1);
                secretSwordGroup.add(swGlow);
                const swLight = new THREE.PointLight(0xfde68a, 1.55, 11, 1.6);
                swLight.position.y = 1.7;
                secretSwordGroup.add(swLight);
                zoneGroup.add(trackDyn(secretSwordGroup));

                spawnZoneAnimals([
                    [P.CHAR + "animal-polar.glb", -24, 18, 1.55, 3.2], [P.CHAR + "animal-penguin.glb", 14, 12, 0.9, 3.6]
                ]);
                // 方案 B：雪山瞭望塔與礦坑
                if (P.RTS) {
                    placeProp(P.RTS + "RTS_WatchTower.glb", 24.0, 32.0, 8.8, -0.7, -0.08, 1.9);
                    placeProp(P.RTS + "RTS_Mine.glb", 34.0, -16.0, 6.8, -1.2, -0.1, 2.8);
                }
                // 雪山三層柔邊羽化極光天幕絲帶（四邊 smoothstep 淡出，零硬邊長方形）
                [0x10b981, 0x0ea5e9, 0x8b5cf6].forEach((col, idx) => {
                    const aurOp = 0.18 + (idx === 1 ? 0.04 : idx === 0 ? 0.0 : -0.02);
                    const aurMat = typeof THREE.ShaderMaterial === "function"
                        ? new THREE.ShaderMaterial({
                            transparent: true,
                            side: THREE.DoubleSide,
                            blending: THREE.AdditiveBlending,
                            depthWrite: false,
                            fog: false,
                            uniforms: {
                                uColor: { value: new THREE.Color(col) },
                                uColorTop: { value: new THREE.Color(idx === 0 ? 0x38bdf8 : idx === 1 ? 0xa78bfa : 0x34d399) },
                                uTime: { value: 0 },
                                uPhase: { value: idx * 2.15 },
                                uOpacity: { value: aurOp }
                            },
                            vertexShader: `
                                varying vec2 vUv;
                                void main() {
                                    vUv = uv;
                                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                                }
                            `,
                            fragmentShader: `
                                uniform vec3 uColor;
                                uniform vec3 uColorTop;
                                uniform float uTime;
                                uniform float uPhase;
                                uniform float uOpacity;
                                varying vec2 vUv;
                                void main() {
                                    float xFade = smoothstep(0.0, 0.24, vUv.x) * (1.0 - smoothstep(0.76, 1.0, vUv.x));
                                    float wave = sin(vUv.x * 14.0 + uTime * 0.45 + uPhase) * 0.08 + sin(vUv.x * 27.0 - uTime * 0.32 + uPhase * 1.4) * 0.04;
                                    float y = clamp(vUv.y + wave, 0.0, 1.0);
                                    float yFade = smoothstep(0.0, 0.28, y) * (1.0 - smoothstep(0.48, 0.96, y));
                                    float curtain = 0.55 + 0.45 * (sin(vUv.x * 28.0 + uTime * 0.55 + uPhase) * 0.5 + 0.5);
                                    float ribbon = 0.65 + 0.35 * (cos(vUv.x * 46.0 - uTime * 0.72 + uPhase * 0.8) * 0.5 + 0.5);
                                    float alpha = xFade * yFade * curtain * ribbon * uOpacity;
                                    vec3 grad = mix(uColor, uColorTop, smoothstep(0.15, 0.85, y));
                                    gl_FragColor = vec4(grad, alpha);
                                }
                            `
                        })
                        : new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.06, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
                    const aur = new THREE.Mesh(
                        new THREE.CylinderGeometry(98, 98, 28, 48, 1, true, -0.68, 1.36),
                        aurMat
                    );
                    aur.position.set((idx - 1) * 12, 50 + idx * 5, -14);
                    aur.rotation.y = Math.PI + (idx - 1) * 0.24;
                    aur.userData = { baseOpacity: aurOp, phase: idx * 1.7 };
                    zoneGroup.add(trackDyn(aur));
                    auroraMeshes.push(aur);
                });
                [[4, 2], [-34, -32]].forEach(([lx, lz]) => {
                    const lp = new THREE.PointLight(0x7dd3fc, 1.5, 28, 1.5);
                    lp.position.set(lx, 3.0, lz);
                    zoneGroup.add(lp);
                    lanterns.push(lp);
                });
                buildWeather(zCfg.weather);
            } else {
                // ===== Zone 4：數列與概率火山（北營地 + 環形熔岩護城河 + 三座石橋 + 中央火山口魔王祭壇） =====
                // ===== 第三期地標：黑曜石破門 ＋ 熔岩尖塔祭壇 =====
                placeProp(P.LANDMARKS + "Volcano_RuinedGate.glb", 0, -39, 10.5, 0, -0.15, 0);
                placeProp(P.LANDMARKS + "Volcano_AltarSpire.glb", 0, 15.5, 13.5, Math.PI, -0.15, 1.8);
                // 北方迎賓雙柱門（左右立柱敞開視線，直望南方熔岩火山口！）
                placeProp(P.DUNGEON + "pillar_decorated.gltf", -4.2, -40, 5.8, 0, -0.1, 0.75);
                placeProp(P.DUNGEON + "pillar_decorated.gltf", 4.2, -40, 5.8, 0, -0.1, 0.75);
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
                // 特效師Kenny 火藥前哨營地（營火＋赤黑條紋篷＋物資箱）
                buildCampfireRing(-4.4, -47.2, 0xff6b2b, 2.05);
                // 方案 B：火山礦坑、金礦岩與石門拱門（colR: 0 可自由穿過）
                if (P.RTS) {
                    placeProp(P.RTS + "RTS_Mine.glb", -40.0, 26.0, 6.8, 0.8, -0.1, 2.8);
                    placeProp(P.RTS + "RTS_GoldRocks.glb", -34.0, 22.0, 2.4, 0.4, -0.06, 1.2);
                    placeProp(P.RTS + "RTS_GoldRocks.glb", 34.0, -32.0, 2.4, -0.6, -0.06, 1.2);
                    placeProp(P.RTS + "RTS_CastleGate.glb", 0.0, -36.0, 8.5, 0, -0.05, 0);
                    addCollider(-4.8, -36.0, 2.2);
                    addCollider(4.8, -36.0, 2.2);
                    addCollider(-8.8, -36.0, 2.2);
                    addCollider(8.8, -36.0, 2.2);
                }
                buildMarketStall(9.4, -47.2, -1.9, 0xb91c1c, 0x27272a);
                placeProp(P.DUNGEON + "crates_stacked.gltf", 7.5, -49.6, 1.5, 0.35, 0, 0.9);
                placeProp(P.DUNGEON + "barrel_large_decorated.gltf", 8.8, -50.2, 1.1, 0.1, 0, 0.6);

                // 4 座黑曜石熔岩晶簇地標
                const obMat4 = new THREE.MeshStandardMaterial({ color: 0x1c1418, roughness: 0.72, metalness: 0.28 });
                const magMat4 = new THREE.MeshStandardMaterial({ color: 0xff7b29, emissive: 0xff5500, emissiveIntensity: 1.25, roughness: 0.22 });
                [[-15, -24], [15, -24], [-26, 20], [26, 20]].forEach(([cx, cz]) => {
                    const cl = new THREE.Group();
                    [[-0.35, 0.22, 0.2], [0.35, -0.18, -0.25], [0, 0.32, 0.14]].forEach(([ox, rx, rz]) => {
                        const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.48, 2.6, 6), obMat4);
                        pil.position.set(ox, 1.1, 0); pil.rotation.set(rx, 0, rz); pil.castShadow = true; cl.add(pil);
                    });
                    const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), magMat4);
                    shard.scale.set(0.7, 1.65, 0.7); shard.position.set(0, 1.9, 0); cl.add(shard);
                    cl.position.set(cx, getTerrainHeight(cx, cz), cz);
                    zoneGroup.add(trackDyn(cl));
                    addCollider(cx, cz, 0.95);
                });

                // 遠景南方噴發巨型活火山錐
                const volcCone = new THREE.Mesh(
                    new THREE.ConeGeometry(34, 62, 16, 1, true),
                    new THREE.MeshStandardMaterial({ color: 0x24191e, roughness: 0.92 })
                );
                volcCone.position.set(0, 29, 128);
                zoneGroup.add(trackDyn(volcCone));
                const volcRim = new THREE.Mesh(
                    new THREE.TorusGeometry(6.8, 1.1, 8, 24),
                    new THREE.MeshBasicMaterial({ color: 0xff4500, fog: false })
                );
                volcRim.rotation.x = Math.PI / 2;
                volcRim.position.set(0, 58, 128);
                zoneGroup.add(trackDyn(volcRim));

                // 熔岩護城河紅橙火光映照與火山口輝光
                [[0, -20], [0, 28], [-24, 4], [24, 4]].forEach(([lx, lz]) => {
                    const lp = new THREE.PointLight(0xff4500, 2.5, 36, 1.5);
                    lp.position.set(lx, 2.5, lz);
                    zoneGroup.add(lp);
                    lanterns.push(lp);
                    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: procTex.glowSprite, color: 0xff4500, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false }));
                    sp.position.set(lx, 0.9, lz);
                    sp.scale.set(7.0, 4.4, 1);
                    zoneGroup.add(sp);
                });
                buildWeather(zCfg.weather);
            }

            // 全關卡共用 360° 遠景山脈剪影環（按地貌自動上色，消除地圖邊緣空洞感）
            const skyRingColors = {
                plains: 0x4b779e,
                desert: 0x9b6b43,
                snow: 0x5c7ca8,
                volcano: 0x2f181f,
                citadel: 0x1d1136
            };
            const skyRingRaw = Assets.cloneStatic(P.LANDMARKS + "Skyline_MountainRing.glb", { castShadow: false, receiveShadow: false });
            if (skyRingRaw) {
                const ringTint = skyRingColors[zCfg.biome] || 0x4b779e;
                skyRingRaw.traverse((o) => {
                    if (o.isMesh && o.material) {
                        const m = Array.isArray(o.material) ? o.material.map((mm) => mm.clone()) : o.material.clone();
                        const arr = Array.isArray(m) ? m : [m];
                        arr.forEach((mm) => {
                            if (mm.color && typeof mm.color.setHex === "function") mm.color.setHex(ringTint);
                            mm.fog = true;
                            mm.roughness = 0.95;
                            mm.metalness = 0.0;
                        });
                        o.material = m;
                        o.castShadow = false;
                        o.receiveShadow = false;
                    }
                });
                skyRingRaw.position.set(0, -2.5, 0);
                zoneGroup.add(trackDyn(skyRingRaw));

                // 第二層外圍霧化遠山剪影環（向天際色溫空氣透視漸層融合，層次分明）
                const outerRing = skyRingRaw.clone(true);
                const outerTint = new THREE.Color(ringTint).lerp(new THREE.Color(zCfg.sky.horizon || zCfg.sky.fog), 0.62);
                outerRing.traverse((o) => {
                    if (o.isMesh && o.material) {
                        const m = Array.isArray(o.material) ? o.material.map((mm) => mm.clone()) : o.material.clone();
                        const arr = Array.isArray(m) ? m : [m];
                        arr.forEach((mm) => {
                            if (mm.color && typeof mm.color.copy === "function") mm.color.copy(outerTint);
                            mm.fog = true;
                            mm.roughness = 0.98;
                            mm.metalness = 0.0;
                        });
                        o.material = m;
                    }
                });
                outerRing.scale.set(1.42, 1.62, 1.42);
                outerRing.rotation.y = 0.52;
                outerRing.position.set(0, -6.0, 0);
                zoneGroup.add(trackDyn(outerRing));

                // 第三層極遠地平線剪影環（82% 融向天際色溫，建立三層空氣透視）
                const farRing = skyRingRaw.clone(true);
                const farTint = new THREE.Color(ringTint).lerp(new THREE.Color(zCfg.sky.horizon || zCfg.sky.fog), 0.82);
                farRing.traverse((o) => {
                    if (o.isMesh && o.material) {
                        const m = Array.isArray(o.material) ? o.material.map((mm) => mm.clone()) : o.material.clone();
                        const arr = Array.isArray(m) ? m : [m];
                        arr.forEach((mm) => {
                            if (mm.color && typeof mm.color.copy === "function") mm.color.copy(farTint);
                            mm.fog = true;
                            mm.roughness = 0.99;
                            mm.metalness = 0.0;
                        });
                        o.material = m;
                    }
                });
                farRing.scale.set(1.85, 2.05, 1.85);
                farRing.rotation.y = 1.18;
                farRing.position.set(0, -10.5, 0);
                zoneGroup.add(trackDyn(farRing));
            }

            // 合併全部批次實例化物體（大幅減少 draw calls）
            flushInstancedBatches();

            buildSunShafts(zCfg);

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
            terrainCloudUniform.value = worldTime;
            windTimeUniform.value = worldTime;
            if (grassUniforms) grassUniforms.uTime.value = worldTime;
            if (waterShaderUniforms) waterShaderUniforms.uTime.value = worldTime;
            procTex.waterNormal.offset.x += dt * 0.045;
            procTex.waterNormal.offset.y += dt * 0.018;

            for (let i = 0; i < mistUniformsList.length; i++) {
                if (mistUniformsList[i] && mistUniformsList[i].uTime) mistUniformsList[i].uTime.value = worldTime;
            }
            for (let i = 0; i < fireSprites.length; i++) {
                const sp = fireSprites[i];
                if (sp.userData && sp.userData.isLampHalo) {
                    const ls = 0.28 + Math.sin(worldTime * 9 + i * 1.7) * 0.015;
                    sp.material.opacity = 0.14 + Math.sin(worldTime * 11 + i * 1.9) * 0.02;
                    sp.scale.set(ls, ls, 1);
                    continue;
                }
                if (sp.userData && sp.userData.isFlameCone) {
                    const ph = sp.userData.phase || 0;
                    const fy = 0.90 + Math.sin(worldTime * 14.5 + ph) * 0.18 + Math.cos(worldTime * 27.0 + ph) * 0.08;
                    const fxz = 0.92 + Math.sin(worldTime * 11.3 + ph) * 0.10;
                    sp.scale.set(fxz, fy, fxz);
                    sp.rotation.z = Math.sin(worldTime * 9.5 + ph) * 0.09;
                    sp.rotation.x = Math.cos(worldTime * 8.1 + ph) * 0.07;
                    continue;
                }
                if (sp.userData && sp.userData.isCampAmb) {
                    const as = 1.08 + Math.sin(worldTime * 8.4) * 0.10;
                    sp.scale.set(as, as, 1);
                    sp.material.opacity = 0.12 + Math.sin(worldTime * 12.2) * 0.03;
                    continue;
                }
                const base = i < 2 ? 1.1 + i * 0.35 : 0.65;
                sp.material.opacity = (i === 0 ? 0.45 : 0.30) + Math.sin(worldTime * 13 + i * 1.9) * 0.06;
                sp.scale.set(base, base * (1.05 + Math.sin(worldTime * 15 + i * 2.3) * 0.10), 1);
            }
            if (fireLight && campfirePos) {
                const flick = Math.sin(worldTime * 11.7) * 0.16 + Math.sin(worldTime * 23.4 + 1.3) * 0.09 + Math.cos(worldTime * 6.3) * 0.06;
                fireLight.intensity = Math.max(0.75, 1.15 + flick);
                fireLight.distance = 10.5 + flick * 2.6;
                emberAcc += dt;
                if (emberAcc > 0.16 && playerPos.distanceTo(campfirePos) < 42) {
                    emberAcc = 0;
                    vfx.spawnEmber(new THREE.Vector3(campfirePos.x + (Math.random() - 0.5) * 0.4, campfirePos.y + 0.75, campfirePos.z + (Math.random() - 0.5) * 0.4));
                }
            }
            for (let i = 0; i < lanterns.length; i++) lanterns[i].intensity = 1.0 + Math.sin(worldTime * 7.2 + i * 1.4) * 0.2;
            if (shrineRune) { shrineRune.rotation.z += dt * 0.42; shrineRune.material.opacity = 0.65 + Math.sin(worldTime * 2.6) * 0.2; }
            if (shrineBeam) shrineBeam.material.opacity = 0.10 + Math.sin(worldTime * 1.9) * 0.035;
            for (let i = 0; i < castleRings.length; i++) castleRings[i].rotation.z += dt * (i === 0 ? 0.35 : -0.22);
            for (let i = 0; i < buntingGroups.length; i++) {
                buntingGroups[i].rotation.x = Math.sin(worldTime * 1.9 + i * 1.1) * 0.042 + Math.sin(worldTime * 3.7 + i * 2.3) * 0.016;
                buntingGroups[i].rotation.z = Math.cos(worldTime * 1.3 + i * 0.9) * 0.018;
            }
            for (let i = 0; i < spinningProps.length; i++) {
                const sp = spinningProps[i];
                if (!sp.obj) continue;
                sp.obj.rotation.x += (sp.rx || 0) * dt;
                sp.obj.rotation.y += (sp.ry || 0) * dt;
                sp.obj.rotation.z += (sp.rz || 0) * dt;
                if (sp.bob) sp.obj.position.y = (sp.baseY || 0) + Math.sin(worldTime * 2.4) * 0.14;
            }
            for (let i = 0; i < waterfallMeshes.length; i++) {
                const wf = waterfallMeshes[i];
                if (wf && wf.material) wf.material.opacity = 0.42 + Math.sin(worldTime * 9.0 + i * 1.6) * 0.08;
            }
            for (let i = 0; i < auroraMeshes.length; i++) {
                const au = auroraMeshes[i];
                if (!au || !au.material) continue;
                if (au.material.uniforms) {
                    if (au.material.uniforms.uTime) au.material.uniforms.uTime.value = worldTime;
                    if (au.material.uniforms.uOpacity) {
                        const ud = au.userData || {};
                        const baseOp = ud.baseOpacity !== undefined ? ud.baseOpacity : 0.18;
                        au.material.uniforms.uOpacity.value = baseOp + Math.sin(worldTime * 0.65 + (ud.phase || i * 1.7)) * 0.03;
                    }
                } else {
                    au.material.opacity = 0.05 + Math.sin(worldTime * 0.8 + i * 1.7) * 0.02;
                }
            }
            for (let i = 0; i < sunShafts.length; i++) {
                const sh = sunShafts[i];
                if (sh && sh.material && sh.material.uniforms) {
                    const ud = sh.userData || {};
                    const baseOp = ud.baseOpacity !== undefined ? ud.baseOpacity : 0.055;
                    if (sh.material.uniforms.uOpacity) {
                        sh.material.uniforms.uOpacity.value = baseOp + Math.sin(worldTime * 0.7 + (ud.phase || 0)) * (baseOp * 0.24);
                    }
                    if (sh.material.uniforms.uTime) {
                        sh.material.uniforms.uTime.value = worldTime;
                    }
                }
            }

            if (weatherPts) {
                const pos = weatherPts.geometry.attributes.position;
                const wk = weatherPts.userData.kind;
                const isUp = wk === "ember" || wk === "arcane";
                const vy = wk === "ember" ? 2.6 : wk === "arcane" ? 0.95 : wk === "pollen" ? -0.35 : wk === "dust" ? -0.55 : -2.2;
                const windX = wk === "dust" ? 2.4 : wk === "pollen" ? 0.55 : 0.3;
                for (let i = 0; i < pos.count; i++) {
                    let x = pos.getX(i) + (windX + Math.sin(worldTime * 0.9 + i * 0.73) * 0.45) * dt;
                    let y = pos.getY(i) + vy * dt;
                    let z = pos.getZ(i) + Math.cos(worldTime * 0.7 + i * 0.51) * 0.32 * dt;
                    if (isUp && y > 26) y = 0.6;
                    if (!isUp && y < 0.3) y = 26;
                    if (x > 58) x = -58; else if (x < -58) x = 58;
                    if (z > 58) z = -58; else if (z < -58) z = 58;
                    pos.setXYZ(i, x, y, z);
                }
                pos.needsUpdate = true;
            }

            if (lodEntries.length && playerPos) {
                lodTimer += dt;
                if (lodTimer >= 0.35) {
                    lodTimer = 0;
                    const qPreset = CFG.QUALITY_PRESETS[visualQualityKey] || CFG.QUALITY_PRESETS.medium;
                    const showSmall = (qPreset.lodCullDist || 108) >= 95;
                    for (let i = 0; i < lodEntries.length; i++) {
                        const le = lodEntries[i];
                        if (le && le.obj && le.isSmall) le.obj.visible = showSmall;
                    }
                }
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

        function applyVisualQuality(key) {
            const preset = CFG.QUALITY_PRESETS[key] || CFG.QUALITY_PRESETS.medium;
            visualQualityKey = preset.key;
            if (weatherPts) weatherPts.visible = preset.weatherEnabled !== false;
            for (let i = 0; i < sunShafts.length; i++) {
                if (sunShafts[i]) sunShafts[i].visible = preset.sunShaftsEnabled !== false;
            }
            if (activeZoneId === "zone1") {
                buildGrass(preset.grassCount);
                buildFloraLOD(preset.grassCount);
            } else if (activeZoneId === "zone2") {
                currentGrassCount = preset.grassCount;
                buildFloraLOD(preset.grassCount);
            } else {
                currentGrassCount = preset.grassCount;
            }
            return preset;
        }

        function clampZone4Lava(pos) {
            // 熔岩護城河安全邊界：視覺 Ring(18.0, 32.0)，僅允許踏上西／東／南 3 座石橋
            const dxC = pos.x, dzC = pos.z - 4;
            const rC = Math.hypot(dxC, dzC);
            if (rC > 17.4 && rC < 32.6) {
                const onSideBridge = Math.abs(dzC) < 2.8 && Math.abs(dxC) > 16.5;
                const onSouthBridge = Math.abs(dxC) < 2.8 && pos.z > 18.0;
                if (!onSideBridge && !onSouthBridge) {
                    const targetR = rC < 25.0 ? 17.4 : 32.6;
                    const k = targetR / Math.max(0.001, rC);
                    pos.x = dxC * k;
                    pos.z = 4 + dzC * k;
                }
            }
        }

        function resolveColliders(pos, radius) {
            if (activeZoneId === "zone_secret") {
                const dS = Math.hypot(pos.x, pos.z);
                if (dS > 19.2) {
                    const k = 19.2 / dS;
                    pos.x *= k;
                    pos.z *= k;
                }
                return;
            }
            if (activeZoneId === "zone5") {
                // 雙護法紫色封印光牆擋板（解除前不可越過 z = -14.2 進入魔王圓殿）
                if (citadelSealActive && pos.z < -14.2 && pos.z > -16.8 && Math.abs(pos.x) <= 6.2) {
                    pos.z = -14.2;
                }
                // 限制於石橋 + 圓形大殿範圍內，並收內至 18.8 避免貼邊卡入外圍柱／碎石
                const inBridge = Math.abs(pos.x) <= 5.4 && pos.z >= -16 && pos.z <= 26;
                const dArena = Math.hypot(pos.x, pos.z + 34);
                if (!inBridge && dArena > 18.8) {
                    const k = 18.8 / dArena;
                    pos.x *= k;
                    pos.z = -34 + (pos.z + 34) * k;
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
                return;
            }
            if (activeZoneId === "zone1") {
                // 溪流防走水面空氣牆（水寬 14m，岸線 ±5.0m 內禁止主角及怪物踏上河面，須經木橋 |x| <= 2.75 過河）
                const isMonster = (radius || 0) >= 0.7;
                const bridgeHalf = isMonster ? 2.55 : 2.75;
                const bankMargin = isMonster ? 5.35 : 4.85;
                if (Math.abs(pos.x) > bridgeHalf) {
                    const sz = getStreamZ(pos.x);
                    const dS = pos.z - sz;
                    if (Math.abs(dS) < bankMargin) {
                        pos.z = sz + (dS >= 0 ? bankMargin : -bankMargin);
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
                clampZone4Lava(pos);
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
            if (activeZoneId === "zone4") {
                // 圓形碰撞體推擠後再夾緊一次熔岩護城河邊界，防止主角或怪物被推落熔岩
                clampZone4Lava(pos);
            }
            if (activeZoneId === "zone1") {
                // 圓形碰撞體（尤其水車）推擠後再夾緊一次溪流空氣牆，防止被推上河岸斜坡浮空卡位
                const isMonster = (radius || 0) >= 0.7;
                const bridgeHalf = isMonster ? 2.55 : 2.75;
                const bankMargin = isMonster ? 5.35 : 5.15;
                if (Math.abs(pos.x) > bridgeHalf) {
                    const sz = getStreamZ(pos.x);
                    const dS = pos.z - sz;
                    if (Math.abs(dS) < bankMargin) {
                        pos.z = sz + (dS >= 0 ? bankMargin : -bankMargin);
                    }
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
            if (activeZoneId === "zone5" || activeZoneId === "zone_secret") return { kind: "void" };
            return { kind: "stream" };
        }

        return {
            getTerrainHeight,
            getWalkableHeight,
            getStreamZ,
            addCollider,
            resolveColliders,
            clampOutOfWater: (pos, radius) => {
                if (!pos) return;
                const r = Number(radius) || 0.7;
                const zCfg = DQ.ZONES && DQ.ZONES[activeZoneId];
                if (!zCfg) return;
                if (activeZoneId === "zone1") {
                    const sz = getStreamZ(pos.x);
                    const bridgeHalfW = 3.6;
                    const minDist = 5.2 + r;
                    if (Math.abs(pos.x) >= bridgeHalfW && Math.abs(pos.z - sz) < minDist) {
                        pos.z = sz + (pos.z >= sz ? minDist : -minDist);
                    }
                } else if (activeZoneId === "zone2" && zCfg.oasis) {
                    const dx = pos.x - zCfg.oasis.x;
                    const dz = pos.z - zCfg.oasis.z;
                    const d = Math.hypot(dx, dz);
                    const minR = zCfg.oasis.r + 1.2 + r;
                    if (d < minR) {
                        const nx = d > 0.001 ? dx / d : 1;
                        const nz = d > 0.001 ? dz / d : 0;
                        pos.x = zCfg.oasis.x + nx * minR;
                        pos.z = zCfg.oasis.z + nz * minR;
                    }
                } else if (activeZoneId === "zone3" && zCfg.lake) {
                    const rx = zCfg.lake.rx + 0.9 + r;
                    const rz = zCfg.lake.rz + 0.9 + r;
                    const dx = pos.x - zCfg.lake.x;
                    const dz = pos.z - zCfg.lake.z;
                    const nd = Math.hypot(dx / rx, dz / rz);
                    if (nd < 1.0) {
                        const inv = nd > 0.001 ? 1 / nd : 1;
                        pos.x = zCfg.lake.x + dx * inv;
                        pos.z = zCfg.lake.z + dz * inv;
                    }
                } else if (activeZoneId === "zone4" && zCfg.caldera) {
                    clampZone4Lava(pos);
                }
            },
            findNearestPOI,
            buildGrass,
            loadZone,
            update,
            getCurrentZone: () => activeZoneId,
            setCitadelSealOpen: (open) => {
                citadelSealActive = !open;
                if (citadelSealMesh) citadelSealMesh.visible = citadelSealActive;
            },
            isCitadelSealOpen: () => !citadelSealActive,
            getCampfirePos: () => (campfirePos ? { x: campfirePos.x, y: campfirePos.y, z: campfirePos.z } : null),
            getChallengePillarPos: () => (challengePillarPos ? { x: challengePillarPos.x, y: challengePillarPos.y, z: challengePillarPos.z } : null),
            setSecretSwordVisible: (vis) => { if (secretSwordGroup) secretSwordGroup.visible = !!vis; },
            getSecretSwordPos: () => (secretSwordPos ? { x: secretSwordPos.x, y: secretSwordPos.y, z: secretSwordPos.z } : null),
            getMinimapMeta,
            getVisualStats: () => ({
                qualityKey: visualQualityKey,
                hasWaterShader: !!waterShaderUniforms,
                waterTime: waterShaderUniforms ? waterShaderUniforms.uTime.value : 0,
                weatherKind: weatherPts && weatherPts.userData ? weatherPts.userData.kind : "none",
                weatherVisible: !!(weatherPts && weatherPts.visible),
                sunShaftCount: sunShafts.length,
                sunShaftsVisible: sunShafts.some((s) => s && s.visible)
            }),
            applyVisualQuality,
            setCameraOcclusion: (camPos, targetPos, enabled) => {
                if (camPos && instOccUniforms.uOccCam) instOccUniforms.uOccCam.value.copy(camPos);
                if (targetPos && instOccUniforms.uOccTarget) instOccUniforms.uOccTarget.value.copy(targetPos);
                instOccUniforms.uOccEnabled.value = enabled ? 1.0 : 0.0;
            },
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
