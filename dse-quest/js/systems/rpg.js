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

        // ===== 持久化進度狀態 =====
        let badges = [];           // e.g. ["alg"]
        let chestsOpened = [];     // e.g. ["shrine_alg", "east_forest", "west_stream"]
        let npcGifts = [];         // e.g. ["scout_starter"]
        let bossesDefeated = [];   // e.g. ["orc_boss"]
        let stats = { kills: 0, quizCorrect: 0, quizTotal: 0, linkTimeHits: 0 };

        // ===== DOM 元素 =====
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

        let activeModal = ""; // "" | "dialog" | "shop"
        let currentShopTab = "weapons";
        let time = 0;

        function setModalOpen(name) {
            activeModal = name || "";
            if (dialogModal) dialogModal.classList.toggle("hidden", activeModal !== "dialog");
            if (shopModal) shopModal.classList.toggle("hidden", activeModal !== "shop");
            onModalChange(!!activeModal);
        }

        function closeAllModals() {
            setModalOpen("");
        }

        if (dlgClose) dlgClose.addEventListener("click", closeAllModals);
        if (shopClose) shopClose.addEventListener("click", closeAllModals);
        shopTabs.forEach((btn) => {
            btn.addEventListener("click", () => {
                currentShopTab = btn.getAttribute("data-shop-tab") || "weapons";
                renderShop();
            });
        });

        function showBadgeCelebration(icon, title, sub) {
            if (!badgeToast) return;
            if (badgeToastTitle) badgeToastTitle.textContent = `${icon} ${title}`;
            if (badgeToastSub) badgeToastSub.textContent = sub;
            badgeToast.classList.remove("hidden");
            SFX.chime();
            setTimeout(() => badgeToast.classList.add("hidden"), 4200);
        }

        // ===== 建立 3 位村莊 3D NPC =====
        const npcDefs = [
            {
                id: "blacksmith",
                name: "鐵匠巴克",
                role: "鍛造師 · 裝備強化",
                avatar: "🔨",
                file: P.HERO + "Barbarian.glb",
                x: 6.0, z: 14.2, rotY: -Math.PI * 0.65, r: 4.4
            },
            {
                id: "elder",
                name: "村長歐幾里得",
                role: "草原長老 · 主線指引",
                avatar: "🧙",
                file: P.HERO + "Mage.glb",
                x: -3.4, z: 13.8, rotY: Math.PI * 0.72, r: 4.2
            },
            {
                id: "scout",
                name: "斥候阿朗",
                role: "先鋒斥候 · 破盾教學",
                avatar: "🏹",
                file: P.HERO + "Ranger.glb",
                x: 3.6, z: -13.5, rotY: Math.PI * 0.9, r: 4.6
            }
        ];

        const npcs = npcDefs.map((d) => {
            const rig = Assets.cloneSkinned(d.file);
            let root = new THREE.Group();
            if (rig) {
                const wrap = Assets.normalizeToGround(rig.scene, 2.02, 0);
                root.add(wrap);
            }
            const y = world.getWalkableHeight(d.x, d.z);
            root.position.set(d.x, y, d.z);
            root.rotation.y = d.rotY;
            scene.add(root);

            // 頭頂提示光環
            const ring = new THREE.Mesh(
                new THREE.RingGeometry(0.65, 0.86, 24).rotateX(-Math.PI / 2),
                new THREE.MeshBasicMaterial({
                    color: d.id === "blacksmith" ? 0xff9f43 : d.id === "elder" ? 0x38e8ff : 0x4dff9e,
                    transparent: true,
                    opacity: 0.6,
                    side: THREE.DoubleSide,
                    depthWrite: false
                })
            );
            ring.position.y = 0.08;
            root.add(ring);

            return Object.assign({}, d, { root, baseY: y, ring });
        });

        // ===== 建立 3 個 3D 互動寶箱 =====
        const chestDefs = [
            {
                id: "shrine_alg",
                name: "代數神廟黃金寶箱",
                x: CFG.WORLD.SHRINE_POS.x + 3.8,
                z: CFG.WORLD.SHRINE_POS.z - 1.8,
                rotY: -0.5,
                r: 4.2,
                requireBoss: "orc_boss",
                rewards: { gold: 150, hints: 2, potions: 2, badge: "alg" }
            },
            {
                id: "east_forest",
                name: "東林秘寶箱",
                x: 33.5, z: -7.5, rotY: -1.1, r: 3.8,
                rewards: { gold: 50, potions: 1 }
            },
            {
                id: "west_stream",
                name: "西溪秘寶箱",
                x: -31.5, z: -31.5, rotY: 0.8, r: 3.8,
                rewards: { gold: 60, hints: 1 }
            }
        ];

        const chests = chestDefs.map((d) => {
            const raw = Assets.cloneStatic(P.DUNGEON + "chest_gold.gltf");
            let root = new THREE.Group();
            if (raw) {
                root.add(Assets.normalizeToGround(raw, 1.38, d.rotY));
            } else {
                const box = new THREE.Mesh(
                    new THREE.BoxGeometry(1.1, 0.8, 0.75),
                    new THREE.MeshStandardMaterial({ color: 0xf5d061 })
                );
                box.position.y = 0.4;
                root.add(box);
            }
            const y = world.getWalkableHeight(d.x, d.z);
            root.position.set(d.x, y, d.z);
            scene.add(root);

            const ring = new THREE.Mesh(
                new THREE.RingGeometry(0.88, 1.18, 24).rotateX(-Math.PI / 2),
                new THREE.MeshBasicMaterial({
                    color: d.requireBoss ? 0xd946ef : 0xffd166,
                    transparent: true,
                    opacity: 0.78,
                    side: THREE.DoubleSide,
                    blending: THREE.AdditiveBlending,
                    depthWrite: false
                })
            );
            ring.position.y = 0.14;
            root.add(ring);

            return Object.assign({}, d, { root, ring });
        });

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
            });
        }

        // ===== NPC 對話 =====
        function openDialog(npc) {
            if (!npc) return;
            SFX.equip();
            const hasBossKill = bossesDefeated.includes("orc_boss");
            const hasAlgBadge = badges.includes("alg");
            let message = "";
            const actions = [];

            if (npc.id === "blacksmith") {
                openShop();
                return;
            }

            if (npc.id === "elder") {
                if (!hasBossKill) {
                    message = "柏霖（Simon），歡迎來到「代數翠綠草原」！\n\n北面神廟前的【代數巨獸酋長】正守住「代數賢者徽章」。建議你先喺草原打怪賺金幣，搵隔離嘅【鐵匠巴克】強化武器，再跨過木橋去挑戰首領！";
                } else if (!hasAlgBadge) {
                    message = "太叻啦柏霖！你已經擊敗咗【代數巨獸酋長】！\n\n神廟祭壇右邊嘅【黃金寶箱】封印已經解除，快啲返去打開領取「🌿 代數賢者徽章」啦！";
                } else {
                    message = "了不起！你已經集齊草原嘅「🌿 代數賢者徽章」！\n\n繼續喺草原刷怪練等、收集隱藏寶箱、強化武器至 +5，準備好迎接下一階段嘅【🏜️ 幾何古代遺跡】同【🏰 終極 5** 魔王城】！";
                }
                actions.push({
                    label: "🔥 營火休息回滿 HP/SP 並存檔",
                    cls: "primary",
                    onClick: () => {
                        player.healFull();
                        onSaveRequest(true);
                        closeAllModals();
                        vfx.spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z), { color: 0x4dff9e, count: 22, speed: 6 });
                        vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.5, player.pos.z), "🔥 已回滿狀態並雲端存檔！", "crit");
                    }
                });
            } else if (npc.id === "scout") {
                if (!npcGifts.includes("scout_starter")) {
                    npcGifts.push("scout_starter");
                    player.addRewards(0, 30, 1);
                    player.addConsumable("potion", 1);
                    onSaveRequest(true);
                    message = "前面過咗木橋就有藍色護盾嘅【結界菇王】！\n\n秘訣：砍護盾 2 下（或按 F / ✨破防）會彈出 DSE 數學題——20 秒內答中會觸發「⚡ 林克時間」2.5 倍暴擊同破防暈眩！呢份新手補給拎去用：\n\n🎁 獲得：🪙 30 G · 🧪 藥水 ×1 · 💡 50/50 提示卡 ×1！";
                } else {
                    message = "記住呀！遇到敵人紅光攻擊預告時「💨 翻滾閃避」會觸發完美閃避（SP+20）！草原東林同西溪仲藏住兩個秘寶箱，記得去搵！";
                }
            }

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

        // ===== 鐵匠舖與裝備強化 =====
        function renderShop() {
            const st = player.getStats();
            if (shopGoldEl) shopGoldEl.textContent = `🪙 ${st.gold} G`;
            shopTabs.forEach((b) => b.classList.toggle("active", b.getAttribute("data-shop-tab") === currentShopTab));
            if (!shopBodyEl) return;
            shopBodyEl.innerHTML = "";

            function makeCard(html, btnLabel, disabled, onClick) {
                const row = document.createElement("div");
                row.className = "shop-item";
                const info = document.createElement("div");
                info.className = "shop-item-info";
                info.innerHTML = html;
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "shop-btn";
                btn.textContent = btnLabel;
                btn.disabled = !!disabled;
                if (onClick) btn.addEventListener("click", onClick);
                row.appendChild(info);
                row.appendChild(btn);
                return row;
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
                    info.innerHTML = `
                        <div class="si-title">${w.icon} ${w.name} ${unlocked ? `<span class="si-lv">+${lv}${glow.label ? " · " + glow.label : ""}</span>` : `<span class="si-lock">未解鎖</span>`}</div>
                        <div class="si-sub">攻擊力 <strong>${dmg}</strong> · 射程 ${w.reach}m｜${w.desc}</div>`;
                    const acts = document.createElement("div");
                    acts.className = "si-acts";

                    if (!unlocked) {
                        const buyBtn = document.createElement("button");
                        buyBtn.type = "button";
                        buyBtn.className = "shop-btn gold";
                        buyBtn.textContent = `鍛造 ${w.unlockCost} G`;
                        buyBtn.disabled = st.gold < w.unlockCost;
                        buyBtn.addEventListener("click", () => {
                            if (player.unlockWeapon(w.id)) {
                                SFX.equip();
                                player.attachWeapon(w.id);
                                onSaveRequest(true);
                                renderShop();
                            }
                        });
                        acts.appendChild(buyBtn);
                    } else {
                        const eqBtn = document.createElement("button");
                        eqBtn.type = "button";
                        eqBtn.className = "shop-btn";
                        eqBtn.textContent = equipped ? "已裝備" : "裝備";
                        eqBtn.disabled = equipped;
                        eqBtn.addEventListener("click", () => {
                            SFX.equip();
                            player.attachWeapon(w.id);
                            onSaveRequest(false);
                            renderShop();
                        });
                        acts.appendChild(eqBtn);

                        const upBtn = document.createElement("button");
                        upBtn.type = "button";
                        upBtn.className = "shop-btn gold";
                        upBtn.textContent = upCost === null ? "已滿級" : `強化 ${upCost} G`;
                        upBtn.disabled = upCost === null || st.gold < upCost;
                        upBtn.addEventListener("click", () => {
                            if (player.upgradeWeapon(w.id)) {
                                SFX.shieldBreak();
                                onSaveRequest(true);
                                renderShop();
                            }
                        });
                        acts.appendChild(upBtn);
                    }
                    row.append(info, acts);
                    shopBodyEl.appendChild(row);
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
                    info.innerHTML = `
                        <div class="si-title">${s.icon} ${s.name} ${unlocked ? `<span class="si-lv">+${lv}</span>` : `<span class="si-lock">未解鎖</span>`}</div>
                        <div class="si-sub">格擋減傷 <strong>${blk}%</strong>｜${s.desc}</div>`;
                    const acts = document.createElement("div");
                    acts.className = "si-acts";

                    if (!unlocked) {
                        const buyBtn = document.createElement("button");
                        buyBtn.type = "button";
                        buyBtn.className = "shop-btn gold";
                        buyBtn.textContent = `鍛造 ${s.unlockCost} G`;
                        buyBtn.disabled = st.gold < s.unlockCost;
                        buyBtn.addEventListener("click", () => {
                            if (player.unlockShield(s.id)) {
                                SFX.equip();
                                player.attachShield(s.id);
                                onSaveRequest(true);
                                renderShop();
                            }
                        });
                        acts.appendChild(buyBtn);
                    } else {
                        const eqBtn = document.createElement("button");
                        eqBtn.type = "button";
                        eqBtn.className = "shop-btn";
                        eqBtn.textContent = equipped ? "已裝備" : "裝備";
                        eqBtn.disabled = equipped;
                        eqBtn.addEventListener("click", () => {
                            SFX.equip();
                            player.attachShield(s.id);
                            onSaveRequest(false);
                            renderShop();
                        });
                        acts.appendChild(eqBtn);

                        const upBtn = document.createElement("button");
                        upBtn.type = "button";
                        upBtn.className = "shop-btn gold";
                        upBtn.textContent = upCost === null ? "已滿級" : `強化 ${upCost} G`;
                        upBtn.disabled = upCost === null || st.gold < upCost;
                        upBtn.addEventListener("click", () => {
                            if (player.upgradeShield(s.id)) {
                                SFX.shieldBreak();
                                onSaveRequest(true);
                                renderShop();
                            }
                        });
                        acts.appendChild(upBtn);
                    }
                    row.append(info, acts);
                    shopBodyEl.appendChild(row);
                });
            } else if (currentShopTab === "items") {
                ITEMS.SHOP_CONSUMABLES.forEach((it) => {
                    const owned = it.id === "potion" ? st.potions : it.id === "hint" ? st.hints : st.elixirs;
                    shopBodyEl.appendChild(
                        makeCard(
                            `<div class="si-title">${it.icon} ${it.name} <span class="si-lv">持有 ×${owned}</span></div><div class="si-sub">${it.desc}</div>`,
                            `購買 ${it.cost} G`,
                            st.gold < it.cost,
                            () => {
                                if (player.spendGold(it.cost)) {
                                    player.addConsumable(it.id, 1);
                                    SFX.equip();
                                    onSaveRequest(true);
                                    renderShop();
                                }
                            }
                        )
                    );
                });
            } else if (currentShopTab === "badges") {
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
            SFX.equip();
            renderShop();
            setModalOpen("shop");
        }

        // ===== 開啟寶箱 =====
        function openChest(chest) {
            if (!chest) return false;
            if (chestsOpened.includes(chest.id)) {
                vfx.spawnFloatText(new THREE.Vector3(chest.x, world.getWalkableHeight(chest.x, chest.z) + 1.8, chest.z), "此寶箱已開啟", "info");
                return false;
            }
            if (chest.requireBoss && !bossesDefeated.includes(chest.requireBoss)) {
                SFX.warn();
                vfx.spawnFloatText(new THREE.Vector3(chest.x, world.getWalkableHeight(chest.x, chest.z) + 1.9, chest.z), "🔒 先擊敗「代數巨獸酋長」解除封印！", "info");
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
                showBadgeCelebration(info ? info.icon : "🏅", `獲得「${info ? info.name : rw.badge}」！`, `獎勵：🪙 ${rw.gold || 0} G · 💡×${rw.hints || 0} · 🧪×${rw.potions || 0}`);
            } else {
                const parts = [];
                if (rw.gold) parts.push(`🪙 ${rw.gold} G`);
                if (rw.hints) parts.push(`💡×${rw.hints}`);
                if (rw.potions) parts.push(`🧪×${rw.potions}`);
                vfx.spawnFloatText(cp, `🎁 獲得 ${parts.join(" · ")}`, "crit");
            }
            syncChestVisuals();
            onSaveRequest(true);
            return true;
        }

        // ===== 查詢最近互動對象（NPC / 寶箱 / 營火 / 神廟） =====
        function findNearestInteractable(pos) {
            for (let i = 0; i < chests.length; i++) {
                const c = chests[i];
                if (chestsOpened.includes(c.id)) continue;
                if (Math.hypot(pos.x - c.x, pos.z - c.z) < c.r) {
                    const locked = c.requireBoss && !bossesDefeated.includes(c.requireBoss);
                    return {
                        kind: "chest",
                        obj: c,
                        title: locked ? `🔒 ${c.name}` : `🎁 ${c.name}`,
                        sub: locked ? "需要先擊敗神廟前的「代數巨獸酋長」解除紫光封印！" : "按下即可開啟寶箱領取獎勵！",
                        btnLabel: locked ? "封印中" : "開啟寶箱"
                    };
                }
            }
            for (let i = 0; i < npcs.length; i++) {
                const n = npcs[i];
                if (Math.hypot(pos.x - n.x, pos.z - n.z) < n.r) {
                    return {
                        kind: "npc",
                        obj: n,
                        title: `${n.avatar} ${n.name}`,
                        sub: n.role,
                        btnLabel: n.id === "blacksmith" ? "打開鐵匠舖" : "對話"
                    };
                }
            }
            if (Math.hypot(pos.x - -4.2, pos.z - 6.4) < 4.2) {
                return {
                    kind: "campfire",
                    title: "🔥 旅人營火",
                    sub: "休息回滿 HP / SP，並立即同步進度至雲端",
                    btnLabel: "休息並存檔"
                };
            }
            if (Math.hypot(pos.x - CFG.WORLD.SHRINE_POS.x, pos.z - CFG.WORLD.SHRINE_POS.z) < 9.5) {
                return {
                    kind: "shrine",
                    title: "🏛️ 代數試煉神廟",
                    sub: "完成 1 題 DSE 代數試煉，全滿回復 HP/SP 並獲得 💡×1",
                    btnLabel: "開啟試煉"
                };
            }
            return null;
        }

        function interactWith(inter, triggerShrineFn) {
            if (!inter) return false;
            if (inter.kind === "chest") return openChest(inter.obj);
            if (inter.kind === "npc") { openDialog(inter.obj); return true; }
            if (inter.kind === "campfire") {
                player.healFull();
                onSaveRequest(true);
                vfx.spawnBurst(new THREE.Vector3(player.pos.x, player.pos.y + 1.2, player.pos.z), { color: 0x4dff9e, count: 22, speed: 6 });
                vfx.spawnFloatText(new THREE.Vector3(player.pos.x, player.pos.y + 2.5, player.pos.z), "🔥 已回滿狀態並存檔！", "crit");
                return true;
            }
            if (inter.kind === "shrine" && triggerShrineFn) {
                triggerShrineFn();
                return true;
            }
            return false;
        }

        function markBossDefeated(bossId) {
            if (!bossId || bossesDefeated.includes(bossId)) return;
            bossesDefeated.push(bossId);
            syncChestVisuals();
            if (bossId === "orc_boss") {
                showBadgeCelebration("🔓", "神廟黃金寶箱封印已解除！", "快去神廟祭壇右邊開啟寶箱，領取「🌿 代數賢者徽章」！");
            }
            onSaveRequest(true);
        }

        function recordKill() {
            stats.kills++;
            onSaveRequest(false);
        }

        function recordQuizResult(res) {
            stats.quizTotal++;
            if (res && res.correct) stats.quizCorrect++;
            if (res && res.linkTime) stats.linkTimeHits++;
            onSaveRequest(true);
        }

        function update(dt) {
            time += dt;
            for (let i = 0; i < npcs.length; i++) {
                const n = npcs[i];
                n.root.position.y = n.baseY + Math.sin(time * 2.2 + i * 1.3) * 0.04;
                if (n.ring) n.ring.material.opacity = 0.45 + Math.sin(time * 3 + i) * 0.18;
            }
            for (let i = 0; i < chests.length; i++) {
                const c = chests[i];
                if (c.ring && c.ring.visible) {
                    c.ring.rotation.z += dt * 1.2;
                }
            }
        }

        function exportState() {
            return {
                badges: badges.slice(),
                chestsOpened: chestsOpened.slice(),
                npcGifts: npcGifts.slice(),
                bossesDefeated: bossesDefeated.slice(),
                stats: Object.assign({}, stats)
            };
        }

        function importState(data) {
            if (!data || typeof data !== "object") return;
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
            syncChestVisuals();
        }

        syncChestVisuals();

        return {
            npcs,
            chests,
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
            isModalOpen: () => !!activeModal,
            getBadges: () => badges.slice()
        };
    }

    DQ.createRPGSystem = createRPGSystem;
})();
