(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const CFG = DQ.CONFIG;
    const P = CFG.PATHS;
    const Assets = DQ.Assets;
    const SFX = DQ.SFX;
    const ITEMS = DQ.ITEMS;

    function createRPGSystem(scene, world, player, vfx, callbacks) {
        const cb = callbacks || {};
        const onModalChange = cb.onModalChange || (() => {});
        const onSaveRequest = cb.onSaveRequest || (() => {});

        const group = new THREE.Group();
        scene.add(group);

        let badges = [];
        let chestsOpened = [];
        let npcGifts = [];
        let bossesDefeated = [];
        let clearedCitadel = false;
        let currentZoneId = "zone1";
        let previewStyleId = null;
        let savedStyleBeforePreview = null;
        let tutorialStep = 0; // 0: 斬教學史萊姆2下 -> 1: F破防答淺題 -> 2: 開新手寶箱 -> 3: 開鐵匠舖 -> 4: 完成
        let stats = { kills: 0, quizCorrect: 0, quizTotal: 0, linkTimeHits: 0 };
        let topicStats = {};
        let wrongIds = [];

        let npcs = [];
        let chests = [];

        const dialogModal = document.getElementById("dialog-modal");
        const dlgAvatar = document.getElementById("dlg-avatar");
        const dlgName = document.getElementById("dlg-name");
        const dlgRole = document.getElementById("dlg-role");
        const dlgText = document.getElementById("dlg-text");
        const dlgActions = document.getElementById("dlg-actions");
        const dlgClose = document.getElementById("dlg-close-btn");

        const shopModal = document.getElementById("shop-modal");
        const shopGoldEl = document.getElementById("shop-gold");
        const shopBodyEl = document.getElementById("shop-body");
        const shopClose = document.getElementById("shop-close-btn");
        const shopTabs = document.querySelectorAll ? Array.from(document.querySelectorAll("[data-shop-tab]")) : [];

        const badgeToast = document.getElementById("badge-toast");
        const badgeToastTitle = document.getElementById("bt-title");
        const badgeToastSub = document.getElementById("bt-sub");
        const labelLayer = document.getElementById("enemy-hud-layer");
        const tagProj = new THREE.Vector3();

        let activeModal = "";
        let currentShopTab = "weapons";
        let time = 0;

        function setModalOpen(name) {
            activeModal = name || "";
            if (dialogModal) dialogModal.classList.toggle("hidden", activeModal !== "dialog");
            if (shopModal) {
                shopModal.classList.toggle("hidden", activeModal !== "shop");
                shopModal.classList.toggle("style-preview-mode", activeModal === "shop" && currentShopTab === "styles");
            }
            onModalChange(!!activeModal);
        }

        function revertUnconfirmedStyle() {
            const revertId = savedStyleBeforePreview;
            savedStyleBeforePreview = null;
            previewStyleId = null;
            if (revertId && player && player.switchHeroStyle) {
                // 無條件呼叫以遞增序號並取消任何尚未完成的非同步預覽載入
                player.switchHeroStyle(revertId);
            }
        }

        function closeAllModals() { revertUnconfirmedStyle(); setModalOpen(""); }
        if (dlgClose) dlgClose.addEventListener("click", closeAllModals);
        if (shopClose) shopClose.addEventListener("click", closeAllModals);
        shopTabs.forEach((btn) => {
            btn.addEventListener("click", () => {
                const nextTab = btn.getAttribute("data-shop-tab") || "weapons";
                if (currentShopTab === "styles" && nextTab !== "styles") revertUnconfirmedStyle();
                currentShopTab = nextTab;
                if (shopModal) shopModal.classList.toggle("style-preview-mode", currentShopTab === "styles");
                renderShop();
            });
        });

        function showBadgeCelebration(icon, title, sub) {
            if (!badgeToast) return;
            if (badgeToastTitle) badgeToastTitle.textContent = `${icon} ${title}`;
            if (badgeToastSub) badgeToastSub.textContent = sub;
            badgeToast.classList.remove("hidden");
            SFX.chime();
            setTimeout(() => badgeToast.classList.add("hidden"), 4400);
        }

        const ZONE_NPCS = {
            zone1: [
                { id: "blacksmith", name: "鐵匠Nathan", role: "鍛造師 · 裝備強化", avatar: "🔨", file: P.HERO + "Barbarian.glb", x: 5.4, z: 10.2, rotY: -1.35, r: 3.8 },
                { id: "elder", name: "村長Hugo", role: "草原長老 · 主線指引", avatar: "🧙", file: P.HERO + "Mage.glb", x: -5.0, z: 11.8, rotY: 1.35, r: 3.8 },
                { id: "scout", name: "斥候Joyce", role: "先鋒斥候 · 破盾教學", avatar: "🏹", file: P.HERO + "Ranger.glb", x: 3.6, z: -13.5, rotY: Math.PI * 0.9, r: 4.0 }
            ],
            zone2: [{ id: "sage", name: "探險家 智敏", role: "回血補給 · 鍛造傳送", avatar: "🧭", file: P.HERO + "Ranger.glb", x: -33.0, z: 29.5, rotY: 0.65, r: 5.2 }],
            zone3: [{ id: "sage", name: "博士・馬田", role: "回血補給 · 鍛造傳送", avatar: "🪓", file: P.HERO + "Barbarian.glb", x: 29.0, z: 25.5, rotY: -0.65, r: 5.2 }],
            zone4: [{ id: "sage", name: "特效師Kenny", role: "回血補給 · 鍛造傳送", avatar: "🗡️", file: P.HERO + "Rogue_Hooded.glb", x: 5.5, z: -46.0, rotY: -0.35, r: 5.2 }],
            zone5: [{ id: "sage", name: "莊子Kaka", role: "最終決戰補給", avatar: "🔮", file: P.HERO + "Mage.glb", x: -4.4, z: 18.2, rotY: 0.45, r: 5.2 }]
        };

        const ZONE_CHESTS = {
            zone1: [
                { id: "starter_chest", name: "新手補給寶箱", x: -1.6, z: 4.6, rotY: 0.35, r: 3.7, rewards: { gold: 45, potions: 1, hints: 2 } },
                { id: "shrine_alg", name: "代數神廟黃金寶箱", x: 3.8, z: -57.8, rotY: -0.5, r: 5.5, requireBoss: "orc_boss", rewards: { gold: 150, hints: 2, potions: 2, badge: "alg" } },
                { id: "east_forest", name: "東林秘寶箱", x: 33.5, z: -7.5, rotY: -1.1, r: 5.5, rewards: { gold: 50, potions: 1 } },
                { id: "west_stream", name: "西溪秘寶箱", x: -31.5, z: -31.5, rotY: 0.8, r: 5.5, rewards: { gold: 60, hints: 1 } }
            ],
            zone2: [
                { id: "shrine_geo", name: "幾何神廟黃金寶箱", x: 46.0, z: -26.0, rotY: -0.65, r: 5.5, requireBoss: "crystal_golem_boss", rewards: { gold: 220, hints: 2, potions: 2, badge: "geo" } },
                { id: "desert_nw", name: "西北沙丘秘寶箱", x: -36.0, z: -34.0, rotY: 0.8, r: 5.5, rewards: { gold: 90, hints: 1 } },
                { id: "desert_se", name: "東南古柱秘寶箱", x: 32.0, z: 34.0, rotY: -0.9, r: 5.5, rewards: { gold: 100, potions: 1 } }
            ],
            zone3: [
                { id: "shrine_trig", name: "三角神廟黃金寶箱", x: -40.0, z: -44.0, rotY: 0.7, r: 5.5, requireBoss: "yeti_boss", rewards: { gold: 280, hints: 2, potions: 2, badge: "trig" } },
                { id: "snow_lake_island", name: "冰湖雪島秘寶箱", x: 4.0, z: 2.0, rotY: 0.2, r: 5.5, rewards: { gold: 120, hints: 2 } },
                { id: "snow_ne_valley", name: "東北松谷秘寶箱", x: 42.0, z: -26.0, rotY: -0.8, r: 5.5, rewards: { gold: 110, potions: 2 } }
            ],
            zone4: [
                { id: "shrine_prob", name: "概率神廟黃金寶箱", x: -4.5, z: 48.0, rotY: 2.6, r: 5.5, requireBoss: "wizard_boss", rewards: { gold: 340, hints: 3, potions: 2, badge: "prob" } },
                { id: "lava_west_rim", name: "西熔崖秘寶箱", x: -44.0, z: -14.0, rotY: 0.9, r: 5.5, rewards: { gold: 140, hints: 2 } },
                { id: "lava_east_rim", name: "東黑曜石秘寶箱", x: 44.0, z: 18.0, rotY: -1.1, r: 5.5, rewards: { gold: 150, potions: 2 } }
            ],
            zone5: []
        };

        function clearEntities() {
            while (group.children.length > 0) group.remove(group.children[0]);
            npcs.forEach((n) => { if (n.tagEl && n.tagEl.parentNode) n.tagEl.parentNode.removeChild(n.tagEl); });
            chests.forEach((c) => { if (c.tagEl && c.tagEl.parentNode) c.tagEl.parentNode.removeChild(c.tagEl); });
            npcs = [];
            chests = [];
        }

        function syncChestVisuals() {
            chests.forEach((c) => {
                const opened = chestsOpened.includes(c.id);
                const locked = c.requireBoss && !bossesDefeated.includes(c.requireBoss);
                if (c.ring) {
                    c.ring.visible = !opened;
                    if (!opened && c.ring.material && c.ring.material.color) {
                        c.ring.material.color.setHex(locked ? 0xd946ef : 0xffd166);
                    }
                }
                c.root.scale.setScalar(opened ? 0.88 : 1.0);
                c.root.rotation.x = opened ? -0.18 : 0;
                if (c.beam) c.beam.visible = !opened;
                if (c.tagEl) {
                    c.tagEl.classList.toggle("locked", !!locked);
                    if (opened) c.tagEl.classList.add("hidden");
                    else c.tagEl.textContent = locked ? `🔒 ${c.name}（先擊敗首領）` : `🎁 ${c.name} [E]`;
                }
            });
        }

        function createWorldTag(cls, text) {
            if (!labelLayer || typeof document.createElement !== "function") return null;
            const el = document.createElement("div");
            el.className = "world-tag hidden " + cls;
            el.textContent = text;
            labelLayer.appendChild(el);
            return el;
        }

        function loadZone(zoneId) {
            currentZoneId = zoneId || "zone1";
            clearEntities();

            const nDefs = ZONE_NPCS[currentZoneId] || [];
            npcs = nDefs.map((d) => {
                const rig = Assets.cloneSkinned(d.file, { rimLight: true });
                const root = new THREE.Group();
                if (rig) {
                    if (DQ.Player && DQ.Player.applyIdlePose) DQ.Player.applyIdlePose(rig.scene);
                    root.add(Assets.normalizeToGround(rig.scene, 2.02, 0));
                }
                const y = world.getWalkableHeight(d.x, d.z);
                root.position.set(d.x, y, d.z);
                root.rotation.y = d.rotY;
                group.add(root);

                const ring = new THREE.Mesh(
                    new THREE.RingGeometry(0.65, 0.86, 24).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: d.id === "blacksmith" ? 0xff9f43 : d.id === "scout" ? 0x4dff9e : 0x38e8ff, transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false })
                );
                ring.position.y = 0.08;
                root.add(ring);
                const tagEl = createWorldTag("npc", `${d.avatar} ${d.name} [E]`);
                return Object.assign({}, d, { root, baseY: y, ring, tagEl });
            });

            const cDefs = ZONE_CHESTS[currentZoneId] || [];
            chests = cDefs.map((d) => {
                const raw = Assets.cloneStatic(P.DUNGEON + "chest_gold.gltf");
                const root = new THREE.Group();
                if (raw) root.add(Assets.normalizeToGround(raw, 1.38, d.rotY));
                else {
                    const b = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.8, 0.75), new THREE.MeshStandardMaterial({ color: 0xf5d061 }));
                    b.position.y = 0.4; root.add(b);
                }
                const y = world.getWalkableHeight(d.x, d.z);
                root.position.set(d.x, y, d.z);
                group.add(root);
                if (typeof world.addCollider === "function") world.addCollider(d.x, d.z, 0.85);

                const ring = new THREE.Mesh(
                    new THREE.RingGeometry(0.88, 1.18, 24).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({ color: d.requireBoss ? 0xd946ef : 0xf59e0b, transparent: true, opacity: 0.52, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
                );
                ring.position.y = 0.14;
                root.add(ring);

                const beam = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.06, 0.46, 2.4, 12, 1, true),
                    new THREE.MeshBasicMaterial({ color: d.requireBoss ? 0xd946ef : 0xf59e0b, transparent: true, opacity: 0.09, side: THREE.FrontSide, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })
                );
                beam.position.y = 1.45;
                root.add(beam);

                const tagEl = createWorldTag("chest", `🎁 ${d.name} [E]`);
                return Object.assign({}, d, { root, baseY: y, ring, beam, tagEl });
            });
            syncChestVisuals();
        }

        function openDialog(npc) {
            if (!npc) return;
            SFX.equip();
            if (npc.id === "blacksmith") { openShop(); return; }

            let message = "";
            const actions = [];
            if (npc.id === "elder") {
                const heroShort = DQ.getHeroShortName ? DQ.getHeroShortName() : "柏霖";
                const hasBossKill = bossesDefeated.includes("orc_boss");
                const hasAlgBadge = badges.includes("alg");
                const betaNote = (window.DSE_QUEST_UNLOCK_ALL_ZONES && badges.length < 4)
                    ? "\n\n（🔑 目前為封測預覽模式，已開放全部 5 區供測試；正式版需集齊 4 枚賢者徽章才可進入魔王城。）"
                    : "";
                if (!hasBossKill) {
                    message = `${heroShort}，歡迎來到「代數翠綠草原」！\n\n🎄 呢場勇者冒險係獻給「2026–27 年度 5D 班聖誕天才匯演」嘅精彩演出！北面神廟前的【代數巨獸酋長】正守住「代數賢者徽章」。集齊四大王國的 4 枚賢者徽章，即可開啟【🏰 終極 5** 魔王城】！${betaNote}`;
                } else if (!hasAlgBadge) {
                    message = `太叻啦 ${heroShort}！你已經擊敗【代數巨獸酋長】，為 5D 班聖誕天才匯演打響頭炮！\n\n快去神廟右邊開啟【黃金寶箱】領取「🌿 代數賢者徽章」，然後點右上「🗺️ 世界地圖」前往其餘三大王國！${betaNote}`;
                } else {
                    message = `目前賢者徽章進度：${badges.length} / 4！5D 班聖誕天才匯演勇者團全力進發！\n\n點右上角「🗺️ 世界地圖」即可自由傳送去幾何遺跡、三角雪山、概率火山或終極魔王城！${betaNote}`;
                }
            } else if (npc.id === "scout") {
                if (!npcGifts.includes("scout_starter")) {
                    npcGifts.push("scout_starter");
                    player.addRewards(0, 30, 1);
                    player.addConsumable("potion", 1);
                    onSaveRequest(true);
                    message = "前面過咗木橋就有藍色護盾嘅【結界菇王】！\n\n砍護盾 2 下（或按 F / ✨破防）彈出 DSE 數學題，20 秒內答中觸發「⚡ Simon 減速」2.5 倍暴擊！\n\n🎁 首次見面禮：🪙 30 G · 🧪 藥水 ×1 · 💡 提示卡 ×1！";
                } else {
                    message = "遇到敵人紅光預告時翻滾閃避會觸發完美閃避（SP+20）！草原東林同西溪仲藏住秘寶箱——5D 班聖誕天才匯演嘅舞台靠你點燃全場啦！";
                }
            } else {
                const zCfg = DQ.ZONES && DQ.ZONES[currentZoneId];
                const isBetaCitadel = currentZoneId === "zone5" && badges.length < 4;
                const finaleDedication = currentZoneId === "zone5"
                    ? "\n\n🎄 2026–27 年度 5D 班聖誕天才匯演最終章——一齊見證摘星 5** 嘅奇蹟吧！"
                    : "";
                message = (isBetaCitadel
                    ? `歡迎來到終極 5** 魔王城（🔑 封測預覽模式，目前徽章 ${badges.length}/4）！\n\n正式版需先集齊四大王國賢者徽章才可挑戰魔龍。我可隨時幫你回血存檔與強化裝備！`
                    : `歡迎踏入【${(zCfg && zCfg.name) || "試煉領域"}】！\n\n目前賢者徽章進度：${badges.length} / 4（推薦 ${zCfg && zCfg.recLevel ? zCfg.recLevel : "LV 1+"}）。我隨時幫你補滿狀態、存檔同鍛造強化裝備！`) + finaleDedication;
                actions.push({
                    label: "🔨 打開遠程鐵匠舖",
                    cls: "",
                    onClick: () => { openShop("weapons"); }
                });
            }

            actions.unshift({
                label: "🔥 休息回滿 HP/SP 並雲端存檔",
                cls: "primary",
                onClick: () => {
                    player.healFull();
                    onSaveRequest(true);
                    closeAllModals();
                    vfx.spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z), { color: 0x4dff9e, count: 22, speed: 6 });
                    vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.5, player.pos.z), "🔥 已回滿狀態並存檔！", "crit");
                }
            });

            if (dlgAvatar) dlgAvatar.textContent = npc.avatar;
            if (dlgName) dlgName.textContent = npc.name;
            if (dlgRole) dlgRole.textContent = npc.role;
            if (dlgText) dlgText.textContent = message;
            if (dlgActions) {
                dlgActions.innerHTML = "";
                actions.forEach((a) => {
                    const b = document.createElement("button");
                    b.type = "button";
                    b.className = "dlg-action-btn " + (a.cls || "");
                    b.textContent = a.label;
                    b.addEventListener("click", a.onClick);
                    dlgActions.appendChild(b);
                });
            }
            setModalOpen("dialog");
        }

        function renderShop() {
            const st = player.getStats();
            if (shopGoldEl) shopGoldEl.textContent = `🪙 ${st.gold} G`;
            shopTabs.forEach((b) => b.classList.toggle("active", b.getAttribute("data-shop-tab") === currentShopTab));
            if (!shopBodyEl) return;
            shopBodyEl.innerHTML = "";

            function makeBtn(label, cls, disabled, fn) {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "shop-btn" + (cls ? " " + cls : "");
                btn.textContent = label;
                btn.disabled = !!disabled;
                if (fn) btn.addEventListener("click", fn);
                return btn;
            }

            if (currentShopTab === "weapons") {
                Object.values(ITEMS.WEAPONS).forEach((w) => {
                    const unlocked = st.unlockedWeapons.includes(w.id);
                    const lv = st.weaponLevels[w.id] || 0;
                    const dmg = ITEMS.getWeaponDamage(w.id, lv, st.level);
                    const upCost = ITEMS.getWeaponUpgradeCost(w.id, lv);
                    const glow = ITEMS.UPGRADE_GLOW[lv] || ITEMS.UPGRADE_GLOW[0];
                    const equipped = st.weaponId === w.id;
                    const row = document.createElement("div");
                    row.className = "shop-item" + (equipped ? " equipped" : "");
                    const info = document.createElement("div");
                    info.className = "shop-item-info";
                    info.innerHTML = `<div class="si-title">${w.icon} ${w.name} ${unlocked ? `<span class="si-lv">+${lv}${glow.label ? " · " + glow.label : ""}</span>` : `<span class="si-lock">未解鎖</span>`}</div><div class="si-sub">攻擊力 <strong>${dmg}</strong> · 射程 ${w.reach}m｜${w.desc}</div>`;
                    const acts = document.createElement("div");
                    acts.className = "si-acts";
                    if (!unlocked) {
                        acts.appendChild(makeBtn(`鍛造 ${w.unlockCost} G`, "gold", st.gold < w.unlockCost, () => {
                            if (player.unlockWeapon(w.id)) { SFX.equip(); player.attachWeapon(w.id); onSaveRequest(true); renderShop(); }
                        }));
                    } else {
                        acts.appendChild(makeBtn(equipped ? "已裝備" : "裝備", "", equipped, () => { SFX.equip(); player.attachWeapon(w.id); onSaveRequest(false); renderShop(); }));
                        acts.appendChild(makeBtn(upCost === null ? "已滿級" : `強化 ${upCost} G`, "gold", upCost === null || st.gold < upCost, () => {
                            if (player.upgradeWeapon(w.id)) { SFX.shieldBreak(); onSaveRequest(true); renderShop(); }
                        }));
                    }
                    row.append(info, acts); shopBodyEl.appendChild(row);
                });
            } else if (currentShopTab === "shields") {
                Object.values(ITEMS.SHIELDS).forEach((s) => {
                    const unlocked = st.unlockedShields.includes(s.id);
                    const lv = st.shieldLevels[s.id] || 0;
                    const blk = Math.round(ITEMS.getShieldBlockRate(s.id, lv) * 100);
                    const upCost = ITEMS.getShieldUpgradeCost(s.id, lv);
                    const equipped = st.shieldId === s.id;
                    const row = document.createElement("div");
                    row.className = "shop-item" + (equipped ? " equipped" : "");
                    const info = document.createElement("div");
                    info.className = "shop-item-info";
                    info.innerHTML = `<div class="si-title">${s.icon} ${s.name} ${unlocked ? `<span class="si-lv">+${lv}</span>` : `<span class="si-lock">未解鎖</span>`}</div><div class="si-sub">格擋減傷 <strong>${blk}%</strong>｜${s.desc}</div>`;
                    const acts = document.createElement("div");
                    acts.className = "si-acts";
                    if (!unlocked) {
                        acts.appendChild(makeBtn(`鍛造 ${s.unlockCost} G`, "gold", st.gold < s.unlockCost, () => {
                            if (player.unlockShield(s.id)) { SFX.equip(); player.attachShield(s.id); onSaveRequest(true); renderShop(); }
                        }));
                    } else {
                        acts.appendChild(makeBtn(equipped ? "已裝備" : "裝備", "", equipped, () => { SFX.equip(); player.attachShield(s.id); onSaveRequest(false); renderShop(); }));
                        acts.appendChild(makeBtn(upCost === null ? "已滿級" : `強化 ${upCost} G`, "gold", upCost === null || st.gold < upCost, () => {
                            if (player.upgradeShield(s.id)) { SFX.shieldBreak(); onSaveRequest(true); renderShop(); }
                        }));
                    }
                    row.append(info, acts); shopBodyEl.appendChild(row);
                });
            } else if (currentShopTab === "items") {
                ITEMS.SHOP_CONSUMABLES.forEach((it) => {
                    const owned = it.id === "potion" ? st.potions : it.id === "hint" ? st.hints : st.elixirs;
                    const row = document.createElement("div");
                    row.className = "shop-item";
                    const info = document.createElement("div");
                    info.className = "shop-item-info";
                    info.innerHTML = `<div class="si-title">${it.icon} ${it.name} <span class="si-lv">持有 ×${owned}</span></div><div class="si-sub">${it.desc}</div>`;
                    row.append(info, makeBtn(`購買 ${it.cost} G`, "gold", st.gold < it.cost, () => {
                        if (player.spendGold(it.cost)) { player.addConsumable(it.id, 1); SFX.equip(); onSaveRequest(true); renderShop(); }
                    }));
                    shopBodyEl.appendChild(row);
                });
            } else if (currentShopTab === "styles") {
                if (!savedStyleBeforePreview) savedStyleBeforePreview = st.heroStyleId || "knight";
                if (shopModal) shopModal.classList.add("style-preview-mode");
                const heroShort = DQ.getHeroShortName ? DQ.getHeroShortName() : "柏霖";
                const STYLE_META = [
                    { id: "knight", icon: "🛡️", name: "王國騎士", color: "linear-gradient(135deg,#38bdf8,#6366f1)", swatch: "#60a5fa", role: "均衡冒險者", desc: `${heroShort}預設造型 · 銀甲披風均衡冒險者（左側即時 3D 預覽）`, req: "初始解鎖", unlocked: true },
                    { id: "ranger", icon: "🏹", name: "翡翠遊俠", color: "linear-gradient(135deg,#10b981,#0f766e)", swatch: "#34d399", role: "遠程斥候", desc: "森林斥候披風 · 左側顯示真實 3D 角色", req: "初始解鎖", unlocked: true },
                    { id: "mage", icon: "🧙", name: "星輝法師", color: "linear-gradient(135deg,#a855f7,#ec4899)", swatch: "#e879f9", role: "奧術學者", desc: "奧術學徒長袍 · 左側顯示真實 3D 角色", req: "擊倒 5 隻魔物", unlocked: stats.kills >= 5 || !!(window.DSE_QUEST_UNLOCK_ALL_ZONES) },
                    { id: "rogue", icon: "🗡️", name: "暗影刺客", color: "linear-gradient(135deg,#334155,#f59e0b)", swatch: "#fbbf24", role: "夜行先鋒", desc: "兜帽夜行衣 · 左側顯示真實 3D 角色", req: "1 枚賢者徽章", unlocked: badges.length >= 1 || !!(window.DSE_QUEST_UNLOCK_ALL_ZONES) }
                ];
                if (!previewStyleId || !STYLE_META.some((x) => x.id === previewStyleId)) {
                    previewStyleId = st.heroStyleId || "knight";
                }
                const sel = STYLE_META.find((x) => x.id === previewStyleId) || STYLE_META[0];
                const isCommitted = savedStyleBeforePreview === sel.id;

                const previewCard = document.createElement("div");
                previewCard.className = "style-preview-card";
                const statusBadge = isCommitted
                    ? `<span class="si-lv">✅ 目前穿戴中</span>`
                    : `<span class="si-lock" style="background:rgba(56,189,248,0.22);color:#7dd3fc;">👁️ 3D 預覽中（關閉將還原）</span>`;
                previewCard.innerHTML = `<div class="sp-avatar" style="background:${sel.color};">${sel.icon}</div><div class="sp-meta"><div class="sp-title">${sel.name} ${statusBadge}</div><div class="sp-desc">${sel.desc}</div><div class="sp-req">${sel.role} · 解鎖條件：${sel.req} ｜ 主色系：<span class="sp-dot" style="background:${sel.swatch};"></span></div></div>`;
                const confirmWrap = document.createElement("div");
                confirmWrap.className = "sp-confirm";
                confirmWrap.appendChild(makeBtn(
                    isCommitted ? "已穿戴中" : sel.unlocked ? "✅ 確認換裝" : "🔒 未解鎖",
                    sel.unlocked && !isCommitted ? "gold" : "",
                    isCommitted || !sel.unlocked,
                    async () => {
                        await player.switchHeroStyle(sel.id);
                        savedStyleBeforePreview = sel.id;
                        SFX.equip();
                        onSaveRequest(false);
                        vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.4, player.pos.z), `✨ 已換裝為「${sel.name}」！`, "crit");
                        renderShop();
                    }
                ));
                previewCard.appendChild(confirmWrap);
                shopBodyEl.appendChild(previewCard);

                STYLE_META.forEach((sm) => {
                    const equipped = savedStyleBeforePreview === sm.id;
                    const selected = previewStyleId === sm.id;
                    const row = document.createElement("div");
                    row.className = "shop-item" + (selected ? " equipped" : "");
                    row.style.cursor = "pointer";
                    const info = document.createElement("div");
                    info.className = "shop-item-info";
                    info.innerHTML = `<div class="si-title"><span class="sp-dot" style="background:${sm.swatch};margin-right:5px;"></span>${sm.icon} ${sm.name} ${equipped ? `<span class="si-lv">穿戴中</span>` : sm.unlocked ? `<span class="si-lv">已解鎖</span>` : `<span class="si-lock">未解鎖</span>`}</div><div class="si-sub">${sm.role}｜${sm.req}</div>`;
                    const acts = document.createElement("div");
                    acts.className = "si-acts";
                    const doPreview = async () => {
                        previewStyleId = sm.id;
                        if (player && player.switchHeroStyle) await player.switchHeroStyle(sm.id);
                        renderShop();
                    };
                    acts.appendChild(makeBtn(selected ? "預覽中" : "3D 預覽", selected ? "" : "primary", false, doPreview));
                    row.addEventListener("click", doPreview);
                    row.append(info, acts);
                    shopBodyEl.appendChild(row);
                });
            } else {
                ITEMS.BADGES.forEach((b) => {
                    const got = badges.includes(b.id);
                    const row = document.createElement("div");
                    row.className = "shop-item" + (got ? " equipped" : "");
                    row.innerHTML = `<div class="shop-item-info"><div class="si-title">${got ? b.icon : "🔒"} ${b.name}</div><div class="si-sub">${b.zone}</div></div><span class="si-lv">${got ? "已獲得" : "未獲得"}</span>`;
                    shopBodyEl.appendChild(row);
                });
            }
        }

        function openShop(tab) {
            if (tab) currentShopTab = tab;
            if (currentShopTab === "styles" && !savedStyleBeforePreview && player && player.getStats) {
                const curId = player.getStats().heroStyleId || "knight";
                savedStyleBeforePreview = curId;
                previewStyleId = curId;
            }
            if (tutorialStep === 3) {
                tutorialStep = 4;
                showBadgeCelebration("🎉", "新手試煉完成！", "北上過木橋討伐「代數巨獸酋長」，奪取第一枚賢者徽章！");
                onSaveRequest(true);
            }
            SFX.equip();
            renderShop();
            setModalOpen("shop");
        }

        function openChest(chest) {
            if (!chest) return false;
            if (chestsOpened.includes(chest.id)) {
                vfx.spawnFloatText(new THREE.Vector3(chest.x, world.getWalkableHeight(chest.x, chest.z) + 1.8, chest.z), "此寶箱已開啟", "info");
                return false;
            }
            if (chest.requireBoss && !bossesDefeated.includes(chest.requireBoss)) {
                SFX.warn();
                const bossInfo = DQ.MONSTERS[chest.requireBoss];
                vfx.spawnFloatText(new THREE.Vector3(chest.x, world.getWalkableHeight(chest.x, chest.z) + 1.9, chest.z), `🔒 先擊敗「${bossInfo ? bossInfo.name : "區域首領"}」解除封印！`, "info");
                return false;
            }
            chestsOpened.push(chest.id);
            const rw = chest.rewards || {};
            if (rw.gold) player.addRewards(0, rw.gold, 0);
            if (rw.hints) player.addConsumable("hint", rw.hints);
            if (rw.potions) player.addConsumable("potion", rw.potions);

            const cp = new THREE.Vector3(chest.x, world.getWalkableHeight(chest.x, chest.z) + 1.3, chest.z);
            vfx.spawnBurst(cp, { color: 0xffd166, count: 28, speed: 7.5, size: 0.22 });
            SFX.chime();
            if (rw.badge && !badges.includes(rw.badge)) {
                badges.push(rw.badge);
                const info = ITEMS.BADGES.find((b) => b.id === rw.badge);
                showBadgeCelebration(info ? info.icon : "🏅", `獲得「${info ? info.name : rw.badge}」！`, `賢者徽章 ${badges.length}/4 · 🪙 ${rw.gold || 0}G · 💡×${rw.hints || 0}`);
            } else if (chest.id === "starter_chest" && tutorialStep <= 2) {
                tutorialStep = 3;
                showBadgeCelebration("🎁", "領取新手補給成功！", "下一步：去村莊搵「🔨 鐵匠Nathan」強化武器發光！");
            } else {
                vfx.spawnFloatText(cp, `🎁 獲得 🪙 ${rw.gold || 0}G` + (rw.hints ? ` · 💡×${rw.hints}` : "") + (rw.potions ? ` · 🧪×${rw.potions}` : ""), "crit");
            }
            syncChestVisuals();
            onSaveRequest(true);
            return true;
        }

        function findNearestInteractable(pos) {
            let best = null, bestD = Infinity;
            for (let i = 0; i < chests.length; i++) {
                const c = chests[i];
                if (chestsOpened.includes(c.id)) continue;
                const d = Math.hypot(pos.x - c.x, pos.z - c.z);
                if (d < c.r && d < bestD) {
                    const locked = c.requireBoss && !bossesDefeated.includes(c.requireBoss);
                    const bName = locked && DQ.MONSTERS[c.requireBoss] ? DQ.MONSTERS[c.requireBoss].name : "首領";
                    bestD = d;
                    best = { kind: "chest", obj: c, title: locked ? `🔒 ${c.name}` : `🎁 ${c.name}`, sub: locked ? `需先擊敗「${bName}」解除封印！` : "按 E 或點下方按鈕開啟寶箱！", btnLabel: locked ? "封印中" : "開啟寶箱" };
                }
            }
            for (let i = 0; i < npcs.length; i++) {
                const n = npcs[i];
                const d = Math.hypot(pos.x - n.x, pos.z - n.z);
                if (d < n.r && d < bestD) {
                    bestD = d;
                    best = { kind: "npc", obj: n, title: `${n.avatar} ${n.name}`, sub: n.role, btnLabel: n.id === "blacksmith" ? "打開鐵匠舖" : "對話" };
                }
            }
            const cf = typeof world.getCampfirePos === "function"
                ? world.getCampfirePos()
                : (currentZoneId === "zone1" ? { x: -4.2, z: 6.4 } : null);
            if (cf) {
                const df = Math.hypot(pos.x - cf.x, pos.z - cf.z);
                if (df < 2.9 && df < bestD) {
                    bestD = df;
                    best = {
                        kind: "campfire",
                        title: currentZoneId === "zone5" ? "🔮 星穹聖火盆" : "🔥 旅人營火",
                        sub: "休息回滿 HP / SP，並立即儲存進度",
                        btnLabel: "休息並存檔"
                    };
                }
            }
            if (best) return best;
            const zCfg = DQ.ZONES && DQ.ZONES[currentZoneId];
            if (zCfg && zCfg.id !== "zone5" && Math.hypot(pos.x - zCfg.shrinePos.x, pos.z - zCfg.shrinePos.z) < 9.5) {
                return { kind: "shrine", title: `🏛️ ${zCfg.name}神廟`, sub: "完成 1 題試煉，全滿回復 HP/SP ＋ 送 💡×1", btnLabel: "開啟試煉" };
            }
            return null;
        }

        function interactWith(inter, triggerShrineFn) {
            if (!inter) return false;
            if (inter.kind === "chest") return openChest(inter.obj);
            if (inter.kind === "npc") { openDialog(inter.obj); return true; }
            if (inter.kind === "campfire") {
                player.healFull(); onSaveRequest(true);
                vfx.spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z), { color: 0x4dff9e, count: 22, speed: 6 });
                vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.5, player.pos.z), "🔥 已回滿狀態並存檔！", "crit");
                return true;
            }
            if (inter.kind === "sign") {
                SFX.equip();
                vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.3, player.pos.z), "👍 已讚好同學路標！", "info");
                return true;
            }
            if (inter.kind === "shrine" && triggerShrineFn) { triggerShrineFn(); return true; }
            return false;
        }

        function markBossDefeated(bossId) {
            if (!bossId) return;
            if (!bossesDefeated.includes(bossId)) bossesDefeated.push(bossId);
            if (bossId === "dragon_final") clearedCitadel = true;
            syncChestVisuals();
            const linkedChest = chests.find((c) => c.requireBoss === bossId && !chestsOpened.includes(c.id));
            if (linkedChest) {
                showBadgeCelebration("🔓", `${linkedChest.name}已解封！`, "快去神廟祭壇右邊開啟寶箱奪取賢者徽章！");
            }
            onSaveRequest(true);
        }

        function recordKill() { stats.kills++; onSaveRequest(false); }
        function recordQuizResult(res) {
            stats.quizTotal++;
            if (res && res.correct) stats.quizCorrect++;
            if (res && res.linkTime) stats.linkTimeHits++;
            if (res && res.q && res.q.topic) {
                const tid = String(res.q.topic);
                if (!topicStats[tid]) topicStats[tid] = { ok: 0, total: 0 };
                topicStats[tid].total++;
                if (res.correct) topicStats[tid].ok++;
            }
            if (res && res.q && res.q.id) {
                const qid = String(res.q.id);
                if (!res.correct) {
                    wrongIds = wrongIds.filter((id) => id !== qid);
                    wrongIds.push(qid);
                    if (wrongIds.length > 30) wrongIds = wrongIds.slice(-30);
                } else if (res.isReview && wrongIds.includes(qid)) {
                    wrongIds = wrongIds.filter((id) => id !== qid);
                    player.addRewards(15, 10, 0);
                }
            }
            onSaveRequest(true);
        }

        function update(dt) {
            time += dt;
            const cam = vfx.camera || window.__dqCam;
            const pPos = player && player.pos;
            const winW = (typeof window !== "undefined" && window.innerWidth) || 1280;
            const winH = (typeof window !== "undefined" && window.innerHeight) || 720;

            for (let i = 0; i < npcs.length; i++) {
                const n = npcs[i];
                n.root.position.y = n.baseY + Math.sin(time * 2.2 + i * 1.3) * 0.04;
                if (n.ring) n.ring.material.opacity = 0.45 + Math.sin(time * 3 + i) * 0.18;
                if (n.tagEl && cam && pPos) {
                    const d = Math.hypot(pPos.x - n.x, pPos.z - n.z);
                    if (d > 22 || !n.root || !n.root.visible) n.tagEl.classList.add("hidden");
                    else {
                        tagProj.set(n.x, n.root.position.y + 2.45, n.z).project(cam);
                        if (tagProj.z < -1 || tagProj.z > 1 || tagProj.x < -0.98 || tagProj.x > 0.98 || tagProj.y < -0.95 || tagProj.y > 0.98) {
                            n.tagEl.classList.add("hidden");
                        } else {
                            n.tagEl.classList.remove("hidden");
                            n.tagEl.style.left = (tagProj.x * 0.5 + 0.5) * winW + "px";
                            n.tagEl.style.top = (-tagProj.y * 0.5 + 0.5) * winH + "px";
                        }
                    }
                }
            }
            for (let i = 0; i < chests.length; i++) {
                const c = chests[i];
                if (c.ring && c.ring.visible) c.ring.rotation.z += dt * 1.2;
                if (c.tagEl && cam && pPos) {
                    if (chestsOpened.includes(c.id)) { c.tagEl.classList.add("hidden"); continue; }
                    const d = Math.hypot(pPos.x - c.x, pPos.z - c.z);
                    if (d > 22 || !c.root || !c.root.visible) c.tagEl.classList.add("hidden");
                    else {
                        const baseY = c.root.position ? c.root.position.y : (c.baseY !== undefined ? c.baseY : world.getWalkableHeight(c.x, c.z));
                        tagProj.set(c.x, baseY + 1.95, c.z).project(cam);
                        if (tagProj.z < -1 || tagProj.z > 1 || tagProj.x < -0.98 || tagProj.x > 0.98 || tagProj.y < -0.95 || tagProj.y > 0.98) {
                            c.tagEl.classList.add("hidden");
                        } else {
                            c.tagEl.classList.remove("hidden");
                            c.tagEl.style.left = (tagProj.x * 0.5 + 0.5) * winW + "px";
                            c.tagEl.style.top = (-tagProj.y * 0.5 + 0.5) * winH + "px";
                        }
                    }
                }
            }
        }

        function exportState() {
            return {
                currentZone: currentZoneId,
                heroName: DQ.getCustomHeroName ? DQ.getCustomHeroName() : "",
                clearedCitadel,
                tutorialStep,
                badges: badges.slice(),
                chestsOpened: chestsOpened.slice(),
                npcGifts: npcGifts.slice(),
                bossesDefeated: bossesDefeated.slice(),
                stats: Object.assign({}, stats),
                topicStats: JSON.parse(JSON.stringify(topicStats)),
                wrongIds: wrongIds.slice()
            };
        }

        function importState(data) {
            if (!data || typeof data !== "object") return;
            if (typeof data.heroName === "string" && data.heroName.trim() && DQ.setHeroName && !(DQ.getCustomHeroName && DQ.getCustomHeroName())) {
                DQ.setHeroName(data.heroName, true);
            }
            if (data.currentZone && DQ.ZONES && DQ.ZONES[data.currentZone]) currentZoneId = data.currentZone;
            if (data.clearedCitadel) clearedCitadel = true;
            if (typeof data.tutorialStep === "number") tutorialStep = Math.max(0, Math.min(4, Math.round(data.tutorialStep)));
            if (Array.isArray(data.badges)) badges = Array.from(new Set(data.badges));
            if (Array.isArray(data.chestsOpened)) chestsOpened = Array.from(new Set(data.chestsOpened));
            if (Array.isArray(data.npcGifts)) npcGifts = Array.from(new Set(data.npcGifts));
            if (Array.isArray(data.bossesDefeated)) bossesDefeated = Array.from(new Set(data.bossesDefeated));
            if (data.stats && typeof data.stats === "object") {
                stats = {
                    kills: Number(data.stats.kills) || 0,
                    quizCorrect: Number(data.stats.quizCorrect) || 0,
                    quizTotal: Number(data.stats.quizTotal) || 0,
                    linkTimeHits: Number(data.stats.linkTimeHits) || 0
                };
            }
            if (typeof data.tutorialStep !== "number" && (badges.length > 0 || stats.kills >= 3)) {
                tutorialStep = 4;
            }
            if (data.topicStats && typeof data.topicStats === "object") {
                const clean = {};
                Object.keys(data.topicStats).forEach((k) => {
                    const e = data.topicStats[k];
                    if (e && typeof e === "object") {
                        clean[k] = { ok: Math.max(0, Number(e.ok) || 0), total: Math.max(0, Number(e.total) || 0) };
                    }
                });
                topicStats = clean;
            }
            if (Array.isArray(data.wrongIds)) {
                wrongIds = Array.from(new Set(data.wrongIds.map(String))).slice(-30);
            }
            syncChestVisuals();
        }

        loadZone("zone1");

        return {
            get npcs() { return npcs; },
            get chests() { return chests; },
            loadZone,
            update,
            openDialog,
            openShop,
            openChest,
            closeAllModals,
            findNearestInteractable,
            interactWith,
            markBossDefeated,
            recordKill,
            recordQuizResult,
            exportState,
            importState,
            getTutorialStep: () => tutorialStep,
            advanceTutorial: (nextStep) => {
                if (typeof nextStep === "number" && nextStep > tutorialStep) {
                    tutorialStep = Math.min(4, nextStep);
                    onSaveRequest(false);
                }
            },
            skipTutorial: () => { tutorialStep = 4; onSaveRequest(false); },
            getZoneExploration: () => {
                const total = chests.length;
                const opened = chests.filter((c) => chestsOpened.includes(c.id)).length;
                return { opened, total };
            },
            isModalOpen: () => !!activeModal,
            isStylePreviewOpen: () => activeModal === "shop" && currentShopTab === "styles",
            getBadges: () => badges.slice(),
            hasClearedCitadel: () => clearedCitadel,
            getWrongIds: () => wrongIds.slice(),
            getTopicStats: () => JSON.parse(JSON.stringify(topicStats))
        };
    }

    DQ.createRPGSystem = createRPGSystem;
})();
