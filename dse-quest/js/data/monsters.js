(function () {
    "use strict";
    window.DSEQuest = window.DSEQuest || {};

    window.DSEQuest.MONSTERS = {
        // ===== 新手教學專屬史萊姆 =====
        tutorial_slime: {
            id: "tutorial_slime", name: "教學史萊姆", file: "Green Blob.glb",
            height: 1.18, radius: 0.78, hp: 75, atk: 4, speed: 3.6, aggroRange: 14.0, attackRange: 2.3,
            exp: 35, gold: 35, shields: 0, respawnSec: 9999, topics: ["alg"], kind: "normal", tutorial: true, mapColor: "#38e8ff"
        },

        // ===== Zone 1：代數翠綠草原 =====
        green_blob: {
            id: "green_blob", name: "草原史萊姆", file: "Green Blob.glb",
            height: 1.45, radius: 0.85, hp: 55, atk: 6, speed: 3.1, aggroRange: 7.2, attackRange: 2.35,
            exp: 15, gold: 10, shields: 0, respawnSec: 22, topics: ["alg", "vary", "poly"], kind: "normal", mapColor: "#62ff9b"
        },
        pink_blob: {
            id: "pink_blob", name: "彈跳粉紅怪", file: "Pink Blob.glb",
            height: 1.55, radius: 0.9, hp: 72, atk: 8, speed: 3.6, aggroRange: 7.8, attackRange: 2.5,
            exp: 22, gold: 15, shields: 0, respawnSec: 22, topics: ["alg", "vary", "poly"], kind: "normal", mapColor: "#ff7eb6"
        },
        mushnub: {
            id: "mushnub", name: "毒菇小妖", file: "Mushnub.glb",
            height: 1.75, radius: 0.92, hp: 88, atk: 10, speed: 3.3, aggroRange: 8.2, attackRange: 2.65,
            exp: 28, gold: 18, shields: 0, respawnSec: 24, topics: ["alg", "vary", "poly"], kind: "normal", mapColor: "#ff6b6b"
        },
        mushnub_elite: {
            id: "mushnub_elite", name: "結界菇王", file: "Mushnub Evolved.glb",
            height: 2.5, radius: 1.25, hp: 170, atk: 15, speed: 3.0, aggroRange: 10.5, attackRange: 3.1,
            exp: 65, gold: 45, shields: 1, respawnSec: 32, topics: ["alg", "vary", "poly"], kind: "elite", mapColor: "#38e8ff"
        },
        orc_boss: {
            id: "orc_boss", name: "代數巨獸酋長", file: "Orc Enemy.glb", rotY: 0,
            height: 3.85, radius: 1.65, hp: 340, atk: 14, speed: 3.4, aggroRange: 16.5, attackRange: 3.9,
            exp: 180, gold: 120, shields: 2, respawnSec: 45, topics: ["alg", "vary", "poly"], kind: "boss", mapColor: "#d946ef"
        },
        forest_bandit: {
            id: "forest_bandit", name: "草原暗影賊", file: "Forest_Bandit.glb", fromQuestMon: true,
            height: 1.95, radius: 0.92, hp: 96, atk: 11, speed: 4.1, aggroRange: 9.2, attackRange: 2.6,
            exp: 36, gold: 24, shields: 0, respawnSec: 24, topics: ["alg", "vary", "poly"], kind: "normal", mapColor: "#22c55e"
        },

        // ===== Zone 2：幾何古代遺跡 =====
        cactoro: {
            id: "cactoro", name: "沙漠仙人掌", file: "Cactoro.glb",
            height: 1.85, radius: 0.92, hp: 95, atk: 14, speed: 3.2, aggroRange: 11.5, attackRange: 2.7,
            exp: 36, gold: 24, shields: 0, respawnSec: 24, topics: ["geo", "mens", "coord"], kind: "normal", mapColor: "#84cc16"
        },
        armabee: {
            id: "armabee", name: "遺跡武蜂", file: "Armabee.glb",
            height: 1.55, radius: 0.9, hp: 105, atk: 16, speed: 4.1, aggroRange: 12.5, attackRange: 2.8,
            exp: 42, gold: 26, shields: 0, respawnSec: 24, topics: ["geo", "mens", "coord"], kind: "normal", mapColor: "#facc15"
        },
        goleling: {
            id: "goleling", name: "浮空石像兵", file: "Goleling.glb",
            height: 1.9, radius: 1.0, hp: 128, atk: 17, speed: 3.4, aggroRange: 12.0, attackRange: 3.0,
            exp: 48, gold: 32, shields: 0, respawnSec: 26, topics: ["geo", "mens", "coord"], kind: "normal", mapColor: "#cbd5e1"
        },
        ruins_skeleton: {
            id: "ruins_skeleton", name: "遺跡斧骨兵", file: "Ruins_Skeleton.glb", fromQuestMon: true,
            height: 2.05, radius: 1.0, hp: 142, atk: 19, speed: 3.7, aggroRange: 12.5, attackRange: 3.1,
            exp: 56, gold: 38, shields: 0, respawnSec: 26, topics: ["geo", "mens", "coord"], kind: "normal", mapColor: "#e2e8f0"
        },
        armabee_elite: {
            id: "armabee_elite", name: "黃金結界蜂王", file: "Armabee Evolved.glb",
            height: 2.45, radius: 1.25, hp: 220, atk: 21, speed: 3.7, aggroRange: 14.0, attackRange: 3.2,
            exp: 85, gold: 60, shields: 1, respawnSec: 34, topics: ["geo", "mens", "coord"], kind: "elite", mapColor: "#38e8ff"
        },
        crystal_golem_boss: {
            id: "crystal_golem_boss", name: "水晶幾何巨像", file: "animal-crystal-golem.glb", fromChar: true, rotY: 0,
            height: 4.0, radius: 1.75, hp: 420, atk: 28, speed: 3.3, aggroRange: 17.5, attackRange: 4.1,
            exp: 240, gold: 160, shields: 2, respawnSec: 50, topics: ["geo", "mens", "coord"], kind: "boss", mapColor: "#d946ef"
        },

        // ===== Zone 3：三角與函數雪山 =====
        glub: {
            id: "glub", name: "極地寒靈", file: "Glub.glb",
            height: 1.75, radius: 0.92, hp: 135, atk: 18, speed: 3.6, aggroRange: 12.0, attackRange: 2.8,
            exp: 50, gold: 34, shields: 0, respawnSec: 24, topics: ["quad", "log", "trig"], kind: "normal", mapColor: "#7dd3fc"
        },
        hywirl: {
            id: "hywirl", name: "旋風精靈", file: "Hywirl.glb",
            height: 1.85, radius: 0.95, hp: 148, atk: 19, speed: 4.0, aggroRange: 12.5, attackRange: 2.9,
            exp: 56, gold: 38, shields: 0, respawnSec: 24, topics: ["quad", "log", "trig"], kind: "normal", mapColor: "#93c5fd"
        },
        ghost: {
            id: "ghost", name: "冰原幽魂", file: "Ghost.glb",
            height: 2.0, radius: 0.95, hp: 160, atk: 20, speed: 3.8, aggroRange: 13.0, attackRange: 3.0,
            exp: 62, gold: 40, shields: 0, respawnSec: 26, topics: ["quad", "log", "trig"], kind: "normal", mapColor: "#e2e8f0"
        },
        frost_sharky: {
            id: "frost_sharky", name: "極地冰鯊戰士", file: "Frost_Sharky.glb", fromQuestMon: true,
            height: 2.25, radius: 1.1, hp: 175, atk: 22, speed: 3.9, aggroRange: 13.5, attackRange: 3.2,
            exp: 72, gold: 48, shields: 0, respawnSec: 28, topics: ["quad", "log", "trig"], kind: "normal", mapColor: "#38bdf8"
        },
        glub_elite: {
            id: "glub_elite", name: "冰晶結界王", file: "Glub Evolved.glb",
            height: 2.65, radius: 1.3, hp: 260, atk: 24, speed: 3.5, aggroRange: 14.5, attackRange: 3.3,
            exp: 105, gold: 75, shields: 1, respawnSec: 34, topics: ["quad", "log", "trig"], kind: "elite", mapColor: "#38e8ff"
        },
        yeti_boss: {
            id: "yeti_boss", name: "極地函數雪怪", file: "Yeti.glb", rotY: 0,
            height: 4.15, radius: 1.8, hp: 500, atk: 32, speed: 3.6, aggroRange: 18.0, attackRange: 4.2,
            exp: 300, gold: 200, shields: 2, respawnSec: 50, topics: ["quad", "log", "trig"], kind: "boss", mapColor: "#d946ef"
        },

        // ===== Zone 4：數列與概率火山 =====
        spiky_blob: {
            id: "spiky_blob", name: "熔刺史萊姆", file: "Green Spiky Blob.glb",
            height: 1.7, radius: 0.95, hp: 170, atk: 22, speed: 3.6, aggroRange: 12.5, attackRange: 2.8,
            exp: 65, gold: 42, shields: 0, respawnSec: 24, topics: ["ineq", "seq", "stats", "prob"], kind: "normal", mapColor: "#fb923c"
        },
        ninja: {
            id: "ninja", name: "赤焰忍者", file: "Ninja.glb",
            height: 1.95, radius: 0.95, hp: 185, atk: 24, speed: 4.4, aggroRange: 14.0, attackRange: 3.0,
            exp: 75, gold: 48, shields: 0, respawnSec: 24, topics: ["ineq", "seq", "stats", "prob"], kind: "normal", mapColor: "#f87171"
        },
        alpaking: {
            id: "alpaking", name: "火山翼獸", file: "Alpaking.glb",
            height: 2.15, radius: 1.05, hp: 205, atk: 25, speed: 4.0, aggroRange: 14.0, attackRange: 3.1,
            exp: 82, gold: 54, shields: 0, respawnSec: 26, topics: ["ineq", "seq", "stats", "prob"], kind: "normal", mapColor: "#fbbf24"
        },
        shadow_zombie: {
            id: "shadow_zombie", name: "熔岩暗影怪", file: "Shadow_Zombie.glb", fromQuestMon: true,
            height: 2.0, radius: 1.05, hp: 220, atk: 26, speed: 3.5, aggroRange: 13.5, attackRange: 3.1,
            exp: 88, gold: 60, shields: 0, respawnSec: 28, topics: ["ineq", "seq", "stats", "prob"], kind: "normal", mapColor: "#a78bfa"
        },
        alpaking_elite: {
            id: "alpaking_elite", name: "烈焰結界獸王", file: "Alpaking Evolved.glb",
            height: 2.75, radius: 1.35, hp: 310, atk: 28, speed: 3.8, aggroRange: 15.0, attackRange: 3.5,
            exp: 130, gold: 90, shields: 1, respawnSec: 34, topics: ["ineq", "seq", "stats", "prob"], kind: "elite", mapColor: "#38e8ff"
        },
        wizard_boss: {
            id: "wizard_boss", name: "概率熔岩大法師", file: "Wizard.glb", rotY: 0,
            height: 4.05, radius: 1.7, hp: 560, atk: 35, speed: 3.5, aggroRange: 18.0, attackRange: 4.3,
            exp: 360, gold: 240, shields: 2, respawnSec: 50, topics: ["ineq", "seq", "stats", "prob"], kind: "boss", mapColor: "#d946ef"
        },

        // ===== Zone 5：終極 5** 魔王城（三段式終局遠征：4 先鋒 → 雙護法破封印 → 3 階段魔龍） =====
        ghost_skull_mini: {
            id: "ghost_skull_mini", name: "暗影代數騎士", file: "Ghost Skull.glb",
            height: 3.1, radius: 1.4, hp: 310, atk: 30, speed: 4.0, aggroRange: 14.0, attackRange: 3.4,
            exp: 180, gold: 130, shields: 1, respawnSec: 999, citadelGuardian: true,
            topics: ["alg","vary","poly","geo","mens","coord"],
            minDiff: 2, kind: "elite", mapColor: "#38e8ff"
        },
        citadel_mage_mini: {
            id: "citadel_mage_mini", name: "暗影微積魔導士", file: "Wizard.glb", rotY: 0,
            height: 3.2, radius: 1.4, hp: 310, atk: 30, speed: 3.6, aggroRange: 14.5, attackRange: 3.6,
            exp: 190, gold: 140, shields: 1, respawnSec: 999, citadelGuardian: true,
            topics: ["quad","log","trig","ineq","seq","stats","prob"],
            minDiff: 2, kind: "elite", mapColor: "#c084fc"
        },
        dragon_final: {
            id: "dragon_final", name: "終極 DSE 魔龍", file: "Dragon_FinalBoss.glb", fromQuestMon: true,
            height: 5.8, radius: 2.5, hp: 720, atk: 38, speed: 4.0, aggroRange: 26.0, attackRange: 5.2,
            exp: 650, gold: 550, shields: 3, maxPhases: 3, respawnSec: 90,
            topics: ["alg","vary","poly","geo","mens","coord","quad","log","trig","ineq","seq","stats","prob"],
            minDiff: 2, kind: "boss", mapColor: "#f43f5e"
        },
        // ===== 隱藏終極 Boss：Kenneth Chan（雪山神秘之劍 → 黑暗競技場） =====
        kenneth_chan: {
            id: "kenneth_chan", name: "Kenneth Chan", file: "Kenneth.glb", fromQuestMon: true,
            rotY: 0, height: 3.35, radius: 1.45, hp: 960, atk: 46, speed: 4.35, aggroRange: 30.0, attackRange: 4.4,
            exp: 900, gold: 800, shields: 2, maxPhases: 3, respawnSec: 9999,
            topics: ["alg","vary","poly","geo","mens","coord","quad","log","trig","ineq","seq","stats","prob"],
            minDiff: 3, kind: "boss", secretBoss: true, mapColor: "#f5d061"
        }
    };

    window.DSEQuest.ZONE_SPAWNS = {
        zone1: [
            { type: "tutorial_slime", x: 2.6, z: 2.8, tutorial: true },
            { type: "green_blob", x: 18.0, z: 2.2, friendly: true },
            { type: "green_blob", x: 22.6, z: 5.0, friendly: true },
            { type: "green_blob", x: -16.5, z: -6.5 },
            { type: "pink_blob",  x: 15.0,  z: -12.0 },
            { type: "pink_blob",  x: -22.0, z: -14.5 },
            { type: "mushnub",    x: 24.5,  z: -13.0 },
            { type: "mushnub",    x: -14.5, z: -13.5 },
            { type: "mushnub_elite", x: -12.0, z: -38.0 },
            { type: "mushnub_elite", x: 13.0,  z: -39.0 },
            { type: "forest_bandit", x: 18.5,  z: -31.5 },
            { type: "forest_bandit", x: -20.5, z: -29.0 },
            { type: "orc_boss", x: 0.0, z: -48.5 }
        ],
        zone2: [
            { type: "cactoro", x: -18.0, z: 20.0 },
            { type: "cactoro", x: 16.0,  z: 22.0 },
            { type: "armabee", x: -22.0, z: -6.0 },
            { type: "armabee", x: 20.0,  z: 4.0 },
            { type: "goleling", x: -6.0, z: -24.0 },
            { type: "goleling", x: 24.0, z: -18.0 },
            { type: "ruins_skeleton", x: -12.0, z: 10.0 },
            { type: "ruins_skeleton", x: 28.0,  z: -6.0 },
            { type: "armabee_elite", x: -8.0, z: 2.0 },
            { type: "armabee_elite", x: 8.0,  z: 6.0 },
            { type: "crystal_golem_boss", x: 40.0, z: -16.0 }
        ],
        zone3: [
            { type: "glub", x: 18.0, z: 18.0 },
            { type: "glub", x: -8.0, z: 14.0 },
            { type: "hywirl", x: 22.0, z: -8.0 },
            { type: "hywirl", x: -14.0, z: 2.0 },
            { type: "ghost", x: 6.0, z: -16.0 },
            { type: "ghost", x: -26.0, z: -10.0 },
            { type: "frost_sharky", x: 16.0, z: 8.0 },
            { type: "frost_sharky", x: -18.0, z: -22.0 },
            { type: "glub_elite", x: -16.0, z: -14.0 },
            { type: "glub_elite", x: 10.0,  z: -24.0 },
            { type: "yeti_boss", x: -34.0, z: -32.0 }
        ],
        zone4: [
            { type: "spiky_blob", x: -20.0, z: -38.0 },
            { type: "spiky_blob", x: 20.0,  z: -38.0 },
            { type: "ninja", x: -38.0, z: -12.0 },
            { type: "ninja", x: 38.0,  z: -10.0 },
            { type: "alpaking", x: -36.0, z: 22.0 },
            { type: "alpaking", x: 36.0,  z: 22.0 },
            { type: "shadow_zombie", x: -34.0, z: -26.0 },
            { type: "shadow_zombie", x: 34.0,  z: -24.0 },
            { type: "alpaking_elite", x: -33.0, z: 4.0 },
            { type: "alpaking_elite", x: 33.0,  z: 4.0 },
            { type: "wizard_boss", x: 0.0, z: 4.0 }
        ],
        zone5: [
            // 前段：城橋先鋒（4 隻小怪）
            { type: "ruins_skeleton", x: -3.2, z: 12.0 },
            { type: "shadow_zombie",  x:  3.2, z: 10.5 },
            { type: "ruins_skeleton", x: -3.4, z:  1.5 },
            { type: "shadow_zombie",  x:  3.4, z: -0.5 },
            // 中段：雙護法封印台（全數擊敗即解除紫色封印光牆）
            { type: "ghost_skull_mini",  x: -3.6, z: -11.5 },
            { type: "citadel_mage_mini", x:  3.6, z: -11.5 },
            // 終段：3 階段終極魔龍祭壇
            { type: "dragon_final", x: 0.0, z: -38.0 }
        ],
        zone_secret: [
            { type: "kenneth_chan", x: 0.0, z: -6.5 }
        ]
    };

    window.DSEQuest.ZONE1_SPAWNS = window.DSEQuest.ZONE_SPAWNS.zone1;
})();
