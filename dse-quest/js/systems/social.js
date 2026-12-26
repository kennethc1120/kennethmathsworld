(function () {
    "use strict";
    window.DSEQuest = window.DSEQuest || {};

    const DQ = window.DSEQuest;

    // 預設安全快捷語句（禁止自由打字，100% 杜絕不雅文字）
    const SAFE_PHRASES = [
        "⚠️ 前面有藍色護盾精英，記得儲 SP！",
        "⚡ 20 秒內答中可觸發 Simon 減速 2.5× 暴擊！",
        "💡 遇到難題善用 50/50 提示卡穩過！",
        "🎁 呢區兩側森林藏有隱藏秘寶箱！",
        "🛡️ 首領出紅光預告時翻滾閃避最型！",
        "🔨 記得返村莊搵鐵匠Nathan強化武器發光！",
        "🔥 大家一齊加油，擊倒全校世界魔王！",
        "👑 DSE 5** 加油，勇者必勝！"
    ];

    function createSocialSystem(scene, world, vfx, saveSys) {
        const group = new THREE.Group();
        scene.add(group);

        const LOCAL_SIGNS_KEY = "dse_quest_signs_local_v1";
        const LOCAL_WB_KEY = "dse_quest_wb_local_v1";

        let currentZoneId = "zone1";
        let signs = [];
        let ghostMeshes = [];
        let sessionDemoDmg = 0;
        let worldBoss = {
            name: "期終考・微積分魔龍 Leviathan",
            hp: 10000,
            maxHp: 10000,
            participants: 1,
            myDmg: 0
        };
        let time = 0;

        const signModal = document.getElementById("sign-modal");
        const signList = document.getElementById("sign-phrase-list");
        const signClose = document.getElementById("sign-close-btn");

        if (signClose && signModal) {
            signClose.addEventListener("click", () => signModal.classList.add("hidden"));
        }

        function getEndpoint() {
            const cfg = window.MATHSLAND_AUTH_CONFIG || (window.MathslandAuth && window.MathslandAuth.config);
            return cfg && cfg.logEndpoint ? String(cfg.logEndpoint).trim() : "";
        }

        function readLocalSigns(zoneId) {
            try {
                const all = JSON.parse(localStorage.getItem(LOCAL_SIGNS_KEY) || "{}");
                return Array.isArray(all[zoneId]) ? all[zoneId] : [];
            } catch (_) {
                return [];
            }
        }

        function writeLocalSign(zoneId, sign) {
            try {
                const all = JSON.parse(localStorage.getItem(LOCAL_SIGNS_KEY) || "{}");
                const arr = Array.isArray(all[zoneId]) ? all[zoneId] : [];
                arr.unshift(sign);
                all[zoneId] = arr.slice(0, 20);
                localStorage.setItem(LOCAL_SIGNS_KEY, JSON.stringify(all));
            } catch (_) {}
        }

        function readLocalWB() {
            try {
                const d = JSON.parse(localStorage.getItem(LOCAL_WB_KEY) || "null");
                if (d && d.maxHp) return d;
            } catch (_) {}
            return null;
        }

        function saveLocalWB() {
            try { localStorage.setItem(LOCAL_WB_KEY, JSON.stringify(worldBoss)); } catch (_) {}
        }

        function defaultDemoSigns(zoneId) {
            if (zoneId === "zone1") {
                return [
                    { author: "5D Tim", x: 1.8, z: -18.5, phraseIdx: 1 },
                    { author: "5D Eric", x: 2.2, z: -42.0, phraseIdx: 4 }
                ];
            }
            if (zoneId === "zone2") return [{ author: "5D York", x: -26.0, z: 26.0, phraseIdx: 0 }, { author: "5D Tony", x: 12.0, z: 4.0, phraseIdx: 3 }];
            if (zoneId === "zone3") return [{ author: "5D Kevin", x: 26.0, z: 24.0, phraseIdx: 2 }, { author: "5D Ansel", x: -10.0, z: -8.0, phraseIdx: 4 }];
            if (zoneId === "zone4") return [{ author: "5D Luke", x: 0.0, z: -38.0, phraseIdx: 6 }, { author: "5D Daniel", x: -20.0, z: 4.0, phraseIdx: 0 }];
            return [{ author: "傳說Kingsley", x: 0.0, z: 8.0, phraseIdx: 7 }];
        }

        function clearVisuals() {
            while (group.children.length > 0) {
                const c = group.children.pop();
                if (c.traverse) {
                    c.traverse((o) => {
                        if (o.geometry && o.geometry.dispose) o.geometry.dispose();
                        if (o.material && o.material.dispose) o.material.dispose();
                    });
                }
            }
            ghostMeshes = [];
        }

        function rebuildVisuals() {
            clearVisuals();
            signs.forEach((s, idx) => {
                const gy = world.getWalkableHeight(s.x, s.z);
                const holder = new THREE.Group();
                holder.position.set(s.x, gy, s.z);

                // 地面發光符文路標
                const rune = new THREE.Mesh(
                    new THREE.RingGeometry(0.55, 0.85, 20).rotateX(-Math.PI / 2),
                    new THREE.MeshBasicMaterial({
                        color: 0x38e8ff,
                        transparent: true,
                        opacity: 0.78,
                        side: THREE.DoubleSide,
                        blending: THREE.AdditiveBlending,
                        depthWrite: false
                    })
                );
                rune.position.y = 0.09;
                holder.add(rune);

                // 半透明藍色「幽靈殘影」剪影
                const ghostMat = new THREE.MeshBasicMaterial({
                    color: 0x67e8f9,
                    transparent: true,
                    opacity: 0.24,
                    depthWrite: false
                });
                const body = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 1.15, 8), ghostMat);
                body.position.y = 0.7;
                const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), ghostMat);
                head.position.y = 1.55;
                holder.add(body, head);

                group.add(holder);
                ghostMeshes.push({ holder, rune, phase: idx * 1.1 });
            });
        }

        async function loadZone(zoneId) {
            currentZoneId = zoneId || "zone1";
            const localArr = readLocalSigns(currentZoneId);
            signs = localArr.length ? localArr : defaultDemoSigns(currentZoneId);
            const lwb = readLocalWB();
            if (lwb) worldBoss = Object.assign({}, worldBoss, lwb);
            rebuildVisuals();

            const ep = getEndpoint();
            if (!ep || typeof fetch !== "function") return;
            try {
                const ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
                const tid = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;
                const res = await fetch(ep + "?action=dse_quest_social_load&zoneId=" + encodeURIComponent(currentZoneId), {
                    signal: ctrl ? ctrl.signal : undefined
                });
                if (tid) clearTimeout(tid);
                const data = await res.json();
                if (data && data.ok) {
                    if (Array.isArray(data.signs) && data.signs.length) {
                        signs = data.signs.filter((x) => Number.isFinite(Number(x.x)) && Number.isFinite(Number(x.z)));
                        rebuildVisuals();
                    }
                    if (data.worldBoss && data.worldBoss.maxHp) {
                        worldBoss = Object.assign({}, worldBoss, data.worldBoss);
                        saveLocalWB();
                    }
                }
            } catch (_) {}
        }

        function postSign(phraseIdx, playerPos) {
            const safeIdx = Math.max(0, Math.min(SAFE_PHRASES.length - 1, Number(phraseIdx) || 0));
            const sess = saveSys ? saveSys.getSessionInfo() : { name: DQ.getHeroShortName ? DQ.getHeroShortName() : "柏霖", email: "guest", isCloud: false };
            const sign = {
                author: (DQ.getCustomHeroName && DQ.getCustomHeroName()) || sess.name || "柏霖",
                zoneId: currentZoneId,
                x: Math.round(playerPos.x * 10) / 10,
                z: Math.round(playerPos.z * 10) / 10,
                phraseIdx: safeIdx,
                createdAt: Date.now()
            };
            signs.unshift(sign);
            signs = signs.slice(0, 20);
            writeLocalSign(currentZoneId, sign);
            rebuildVisuals();

            vfx.spawnBurst(new THREE.Vector3(playerPos.x, playerPos.y + 0.5, playerPos.z), { color: 0x38e8ff, count: 16, speed: 5.0 });
            vfx.spawnFloatText(new THREE.Vector3(playerPos.x, playerPos.y + 2.4, playerPos.z), "🪧 已留下發光路標！", "info");

            const ep = getEndpoint();
            if (sess.isCloud && ep && typeof fetch === "function") {
                fetch(ep, {
                    method: "POST",
                    headers: { "Content-Type": "text/plain" },
                    body: JSON.stringify({
                        action: "dse_quest_sign_post",
                        email: sess.email,
                        author: sess.name,
                        zoneId: currentZoneId,
                        x: sign.x,
                        z: sign.z,
                        phraseIdx: safeIdx
                    })
                }).catch(() => {});
            }
            return sign;
        }

        function contributeWorldBoss(dmg) {
            const amount = Math.max(10, Math.min(500, Math.round(dmg || 40)));
            worldBoss.hp = Math.max(0, worldBoss.hp - amount);
            if (window.DSE_QUEST_LV1_DEMO) {
                sessionDemoDmg += amount;
                return amount;
            }
            worldBoss.myDmg = (worldBoss.myDmg || 0) + amount;
            saveLocalWB();

            const sess = saveSys ? saveSys.getSessionInfo() : { email: "guest", isCloud: false };
            const ep = getEndpoint();
            if (sess.isCloud && ep && typeof fetch === "function") {
                fetch(ep, {
                    method: "POST",
                    headers: { "Content-Type": "text/plain" },
                    body: JSON.stringify({
                        action: "dse_quest_worldboss_hit",
                        email: sess.email,
                        name: sess.name,
                        dmg: amount
                    })
                }).catch(() => {});
            }
            return amount;
        }

        function openSignComposer(playerPos, onOpen, onClose) {
            if (!signModal || !signList) return;
            signList.innerHTML = "";
            SAFE_PHRASES.forEach((phrase, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "sign-phrase-btn";
                btn.textContent = phrase;
                btn.addEventListener("click", () => {
                    postSign(idx, playerPos);
                    signModal.classList.add("hidden");
                    if (onClose) onClose();
                });
                signList.appendChild(btn);
            });
            signModal.classList.remove("hidden");
            if (onOpen) onOpen();
        }

        function findNearestSign(pos) {
            for (let i = 0; i < signs.length; i++) {
                const s = signs[i];
                if (Math.hypot(pos.x - s.x, pos.z - s.z) < 3.6) {
                    const phrase = SAFE_PHRASES[Math.max(0, Math.min(SAFE_PHRASES.length - 1, Number(s.phraseIdx) || 0))];
                    return {
                        kind: "sign",
                        title: `👻 ${s.author || "旅人"} 的殘影路標`,
                        sub: phrase,
                        btnLabel: "讚好路標"
                    };
                }
            }
            return null;
        }

        function update(dt) {
            time += dt;
            for (let i = 0; i < ghostMeshes.length; i++) {
                const g = ghostMeshes[i];
                g.rune.rotation.z += dt * 0.9;
                g.holder.children[1].position.y = 0.7 + Math.sin(time * 2.2 + g.phase) * 0.08;
                g.holder.children[2].position.y = 1.55 + Math.sin(time * 2.2 + g.phase) * 0.08;
            }
        }

        return {
            SAFE_PHRASES,
            loadZone,
            postSign,
            contributeWorldBoss,
            openSignComposer,
            findNearestSign,
            update,
            getSigns: () => signs.slice(),
            getWorldBoss: () => Object.assign({}, worldBoss, { sessionDmg: sessionDemoDmg, isDemo: !!window.DSE_QUEST_LV1_DEMO })
        };
    }

    DQ.createSocialSystem = createSocialSystem;
})();
