(function () {
    "use strict";
    window.DSEQuest = window.DSEQuest || {};

    const isMobileLike = (function () {
        const ua = (typeof navigator !== "undefined" && navigator.userAgent) || "";
        const coarse = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
        return /iPhone|iPad|iPod|Android|Mobile/i.test(ua) || (coarse && Math.min(window.innerWidth, window.innerHeight) < 900);
    })();

    const DQ = window.DSEQuest;
    const HERO_NAME_KEY = "dse_quest_hero_name";

    function sanitizeHeroName(raw) {
        return String(raw == null ? "" : raw).replace(/[<>]/g, "").trim().slice(0, 12);
    }

    let customHeroName = "";
    try { customHeroName = sanitizeHeroName(localStorage.getItem(HERO_NAME_KEY) || ""); } catch (_) {}

    DQ.getHeroName = function () {
        return customHeroName || DQ.CONFIG.HERO_NAME;
    };
    DQ.getHeroShortName = function () {
        return customHeroName || "柏霖";
    };
    DQ.getCustomHeroName = function () {
        return customHeroName;
    };
    DQ.setHeroName = function (raw, persist) {
        customHeroName = sanitizeHeroName(raw);
        if (persist !== false) {
            try {
                if (customHeroName) localStorage.setItem(HERO_NAME_KEY, customHeroName);
                else localStorage.removeItem(HERO_NAME_KEY);
            } catch (_) {}
        }
        return customHeroName;
    };

    window.DSEQuest.CONFIG = {
        GAME_TITLE: "DSE 討伐戰",
        HERO_NAME: "柏霖（Simon）",
        HERO_SHORT: "柏霖 Simon",
        IS_MOBILE: isMobileLike,

        PATHS: {
            HERO: "./models/hero/",
            PROPS: "./models/props/",
            RTS: "./models/env/rts/",
            QUEST_MON: "./models/monsters/",
            LANDMARKS: "./models/env/landmarks/",
            CHAR: "../royale/models/character/",
            MON: "../royale/models/monster/",
            NATURE: "./models/env/nature/",
            TOWN: "./models/env/town/",
            DUNGEON: "./models/env/dungeon/"
        },

        HERO_STYLE_ORDER: ["simon", "knight", "ranger", "mage", "rogue"],
        HERO_STYLES: {
            simon:  { id: "simon",  name: "數理勇者", file: "Simon_Hero.glb" },
            knight: { id: "knight", name: "騎士", file: "Knight.glb" },
            ranger: { id: "ranger", name: "遊俠", file: "Ranger.glb" },
            mage:   { id: "mage",   name: "法師", file: "Mage.glb" },
            rogue:  { id: "rogue",  name: "刺客", file: "Rogue_Hooded.glb" }
        },

        WEAPONS: {
            sword:    { id: "sword",    name: "賢者鐵劍", file: "Hero_Sword.glb",    fromHero: true, scale: 2.55, reach: 3.3,  arcColor: 0xffe47a, trailAccent: 0xff9f1c, dmg: 18 },
            spear:    { id: "spear",    name: "草原長矛", file: "Hero_Spear.glb",    fromHero: true, scale: 3.05, reach: 4.3,  arcColor: 0x38e8ff, trailAccent: 0x0284c7, dmg: 20 },
            bow:      { id: "bow",      name: "精靈長弓", file: "Hero_Bow.glb",      fromHero: true, scale: 2.75, reach: 10.5, arcColor: 0x34d399, trailAccent: 0xa7f3d0, dmg: 15 },
            axe:      { id: "axe",      name: "破盾戰斧", file: "Hero_Axe.glb",      fromHero: true, scale: 2.65, reach: 3.5,  arcColor: 0xff9f43, trailAccent: 0xf97316, dmg: 22 },
            claymore: { id: "claymore", name: "炎陽巨劍", file: "Hero_Claymore.glb", fromHero: true, scale: 2.70, reach: 3.9,  arcColor: 0xff5a5f, trailAccent: 0xfbbf24, dmg: 25 }
        },

        SHIELDS: {
            round:  { id: "round",  name: "圓",   file: "Hero_Shield_Round.glb",  fromHero: true, scale: 2.1 },
            rect:   { id: "rect",   name: "方",   file: "Hero_Shield_Rect.glb",   fromHero: true, scale: 2.0 },
            celtic: { id: "celtic", name: "金盾", file: "Hero_Shield_Golden.glb", fromHero: true, scale: 2.15 }
        },

        QUALITY_ORDER: ["auto", "high", "medium", "low"],
        QUALITY_PRESETS: {
            high: {
                key: "high",
                label: "高",
                targetFps: 60,
                pixelRatio: 2.0,
                shadows: true,
                shadowSize: 2048,
                grassCount: 1800,
                fogDensity: 0.0020,
                particleScale: 1.0,
                weatherEnabled: true,
                sunShaftsEnabled: true,
                bloomEnabled: true,
                lodCullDist: 145,
                far: 390
            },
            medium: {
                key: "medium",
                label: "中",
                targetFps: 60,
                pixelRatio: 1.25,
                shadows: true,
                shadowSize: 1024,
                grassCount: 750,
                fogDensity: 0.0024,
                particleScale: 0.68,
                weatherEnabled: true,
                sunShaftsEnabled: false,
                bloomEnabled: true,
                lodCullDist: 108,
                far: 300
            },
            low: {
                key: "low",
                label: "流暢 · 30fps",
                targetFps: 30,
                pixelRatio: 1.0,
                shadows: false,
                shadowSize: 0,
                grassCount: 220,
                fogDensity: 0.0031,
                particleScale: 0.35,
                weatherEnabled: false,
                sunShaftsEnabled: false,
                bloomEnabled: false,
                lodCullDist: 80,
                far: 235
            }
        },

        DEFAULT_QUALITY: "auto",

        WORLD: {
            SIZE: 184,
            HALF: 92,
            PLAY_RADIUS: 74,
            STREAM_Z: -24,
            BRIDGE_X: 0,
            SHRINE_POS: { x: 0, z: -56 },
            VILLAGE_POS: { x: 0, z: 14 },
            TRAINING_POS: { x: 20, z: 4 }
        },

        PLAYER: {
            WALK_SPEED: 7.4,
            SPRINT_SPEED: 12.2,
            SHIELD_SPEED: 4.1,
            ROLL_SPEED: 15.8,
            ROLL_DURATION: 0.36,
            JUMP_VEL: 10.6,
            GRAVITY: 26.0,
            RADIUS: 0.58,
            HEIGHT: 2.05,
            MAX_STAMINA: 100,
            SPRINT_DRAIN: 22,
            ROLL_COST: 24,
            STAMINA_REGEN: 30
        }
    };
})();
