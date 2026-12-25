(function () {
    "use strict";
    window.DSEQuest = window.DSEQuest || {};

    window.DSEQuest.MONSTERS = {
        green_blob: {
            id: "green_blob",
            name: "草原史萊姆",
            file: "Green Blob.glb",
            height: 1.45,
            radius: 0.85,
            hp: 55,
            atk: 8,
            speed: 3.1,
            aggroRange: 9.5,
            attackRange: 2.35,
            exp: 15,
            gold: 10,
            shields: 0,
            respawnSec: 22,
            topics: ["alg", "vary", "poly"],
            kind: "normal",
            mapColor: "#62ff9b"
        },
        pink_blob: {
            id: "pink_blob",
            name: "彈跳粉紅怪",
            file: "Pink Blob.glb",
            height: 1.55,
            radius: 0.9,
            hp: 72,
            atk: 11,
            speed: 3.6,
            aggroRange: 10.5,
            attackRange: 2.5,
            exp: 22,
            gold: 15,
            shields: 0,
            respawnSec: 22,
            topics: ["alg", "vary", "poly"],
            kind: "normal",
            mapColor: "#ff7eb6"
        },
        mushnub: {
            id: "mushnub",
            name: "毒菇小妖",
            file: "Mushnub.glb",
            height: 1.75,
            radius: 0.92,
            hp: 88,
            atk: 13,
            speed: 3.3,
            aggroRange: 11.0,
            attackRange: 2.65,
            exp: 28,
            gold: 18,
            shields: 0,
            respawnSec: 24,
            topics: ["alg", "vary", "poly"],
            kind: "normal",
            mapColor: "#ff6b6b"
        },
        mushnub_elite: {
            id: "mushnub_elite",
            name: "結界菇王",
            file: "Mushnub Evolved.glb",
            height: 2.5,
            radius: 1.25,
            hp: 170,
            atk: 18,
            speed: 3.0,
            aggroRange: 13.5,
            attackRange: 3.1,
            exp: 65,
            gold: 45,
            shields: 1,
            respawnSec: 32,
            topics: ["alg", "vary", "poly"],
            kind: "elite",
            mapColor: "#38e8ff"
        },
        orc_boss: {
            id: "orc_boss",
            name: "代數巨獸酋長",
            file: "Orc Enemy.glb",
            height: 3.85,
            radius: 1.65,
            hp: 340,
            atk: 24,
            speed: 3.4,
            aggroRange: 16.5,
            attackRange: 3.9,
            exp: 180,
            gold: 120,
            shields: 2,
            respawnSec: 45,
            topics: ["alg", "vary", "poly"],
            kind: "boss",
            mapColor: "#d946ef"
        }
    };

    window.DSEQuest.ZONE1_SPAWNS = [
        // 訓練場暖身（友善低攻）
        { type: "green_blob", x: 18.0, z: 2.2, friendly: true },
        { type: "green_blob", x: 22.6, z: 5.0, friendly: true },
        // 南草原巡邏小怪
        { type: "green_blob", x: -16.5, z: -6.5 },
        { type: "pink_blob",  x: 15.0,  z: -12.0 },
        { type: "pink_blob",  x: -22.0, z: -14.5 },
        { type: "mushnub",    x: 24.5,  z: -13.0 },
        { type: "mushnub",    x: -10.5, z: -12.5 },
        // 北草原藍色數學護盾精英
        { type: "mushnub_elite", x: -12.0, z: -38.0 },
        { type: "mushnub_elite", x: 13.0,  z: -39.0 },
        // 代數神廟守衛首領
        { type: "orc_boss", x: 0.0, z: -48.5 }
    ];
})();
