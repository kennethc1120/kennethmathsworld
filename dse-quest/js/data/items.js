(function () {
    "use strict";
    window.DSEQuest = window.DSEQuest || {};

    window.DSEQuest.ITEMS = {
        MAX_UPGRADE: 5,

        // 強化等級對應 3D 武器發光特效
        UPGRADE_GLOW: {
            0: { color: 0x000000, intensity: 0.0, label: "" },
            1: { color: 0xdbeafe, intensity: 0.16, label: "微銀" },
            2: { color: 0x93c5fd, intensity: 0.28, label: "蒼輝" },
            3: { color: 0x4ecca3, intensity: 0.40, label: "翡翠" },
            4: { color: 0x38e8ff, intensity: 0.56, label: "希卡" },
            5: { color: 0xffd166, intensity: 0.78, label: "聖金" }
        },

        WEAPONS: {
            sword: {
                id: "sword", name: "賢者鐵劍", icon: "⚔️",
                file: "Hero_Sword.glb", fromHero: true, scale: 2.55, reach: 3.3, arcColor: 0xffe47a,
                baseDmg: 18, dmgPerLv: 5, unlockCost: 0,
                upgradeCosts: [40, 70, 110, 160, 220],
                desc: "攻速均衡、適合 3 連斬連段"
            },
            spear: {
                id: "spear", name: "草原長矛", icon: "🔱",
                file: "Hero_Spear.glb", fromHero: true, scale: 3.05, reach: 4.3, arcColor: 0x62f2ff,
                baseDmg: 21, dmgPerLv: 6, unlockCost: 60,
                upgradeCosts: [45, 80, 125, 180, 240],
                desc: "超長攻擊距離，輕鬆風箏護盾精英"
            },
            bow: {
                id: "bow", name: "精靈長弓", icon: "🏹",
                file: "Hero_Bow.glb", fromHero: true, scale: 2.75, reach: 10.5, arcColor: 0x7dffb3,
                baseDmg: 17, dmgPerLv: 5, unlockCost: 80,
                upgradeCosts: [50, 85, 130, 190, 260],
                desc: "超遠射程，安全狙擊敵人破盾"
            },
            axe: {
                id: "axe", name: "破盾戰斧", icon: "🪓",
                file: "Hero_Axe.glb", fromHero: true, scale: 2.65, reach: 3.5, arcColor: 0xff9f43,
                baseDmg: 22, dmgPerLv: 6, unlockCost: 95,
                upgradeCosts: [50, 85, 130, 185, 250],
                desc: "重擊破盾特化，對護盾敵人削韌加倍"
            },
            claymore: {
                id: "claymore", name: "炎陽巨劍", icon: "🗡️",
                file: "Hero_Claymore.glb", fromHero: true, scale: 2.70, reach: 3.9, arcColor: 0xff5a5f,
                baseDmg: 25, dmgPerLv: 7, unlockCost: 110,
                upgradeCosts: [55, 95, 145, 205, 275],
                desc: "寬幅橫掃高傷害，專攻首領與群怪"
            }
        },

        SHIELDS: {
            round: {
                id: "round", name: "勇者圓盾", icon: "🛡️",
                file: "Hero_Shield_Round.glb", fromHero: true, scale: 2.1,
                baseBlock: 0.80, blockPerLv: 0.02, defPerLv: 2,
                unlockCost: 0, upgradeCosts: [35, 65, 100, 150, 210],
                desc: "輕便靈活，舉盾移動順暢"
            },
            rect: {
                id: "rect", name: "堅壁方盾", icon: "🧱",
                file: "Hero_Shield_Rect.glb", fromHero: true, scale: 2.0,
                baseBlock: 0.86, blockPerLv: 0.015, defPerLv: 3,
                unlockCost: 70, upgradeCosts: [45, 80, 120, 175, 240],
                desc: "極高減傷率，專剋首領重擊"
            },
            celtic: {
                id: "celtic", name: "凱爾特金盾", icon: "⚜️",
                file: "Hero_Shield_Golden.glb", fromHero: true, scale: 2.15,
                baseBlock: 0.90, blockPerLv: 0.015, defPerLv: 4,
                unlockCost: 120, upgradeCosts: [55, 95, 145, 210, 280],
                desc: "王者級黃金聖盾，最高格擋減傷與防禦加成"
            }
        },

        SHOP_CONSUMABLES: [
            { id: "potion", name: "回血藥水", icon: "🧪", cost: 25, desc: "回復 50% 最大 HP" },
            { id: "hint",   name: "50/50 提示卡", icon: "💡", cost: 35, desc: "答題剔除 2 個錯誤選項" },
            { id: "elixir", name: "元氣藥水", icon: "⚡", cost: 30, desc: "立即補滿數學能量 SP" }
        ],

        BADGES: [
            { id: "alg",  icon: "🌿", name: "代數賢者徽章", zone: "Zone 1 · 代數翠綠草原" },
            { id: "geo",  icon: "🏜️", name: "幾何賢者徽章", zone: "Zone 2 · 幾何古代遺跡" },
            { id: "trig", icon: "❄️", name: "三角賢者徽章", zone: "Zone 3 · 三角與函數雪山" },
            { id: "prob", icon: "🌋", name: "概率賢者徽章", zone: "Zone 4 · 數列與概率火山" }
        ],

        getWeaponDamage(weaponId, weaponLv, playerLv) {
            const spec = this.WEAPONS[weaponId] || this.WEAPONS.sword;
            const lv = Math.max(0, Math.min(this.MAX_UPGRADE, weaponLv || 0));
            const pBonus = Math.max(0, (playerLv || 1) - 1) * 2;
            return spec.baseDmg + lv * spec.dmgPerLv + pBonus;
        },

        getShieldBlockRate(shieldId, shieldLv) {
            const spec = this.SHIELDS[shieldId] || this.SHIELDS.round;
            const lv = Math.max(0, Math.min(this.MAX_UPGRADE, shieldLv || 0));
            return Math.min(0.95, spec.baseBlock + lv * spec.blockPerLv);
        },

        getWeaponUpgradeCost(weaponId, curLv) {
            const spec = this.WEAPONS[weaponId];
            if (!spec || curLv >= this.MAX_UPGRADE) return null;
            return spec.upgradeCosts[curLv] || 260;
        },

        getShieldUpgradeCost(shieldId, curLv) {
            const spec = this.SHIELDS[shieldId];
            if (!spec || curLv >= this.MAX_UPGRADE) return null;
            return spec.upgradeCosts[curLv] || 240;
        }
    };
})();
