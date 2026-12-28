(function () {
    "use strict";

    const M8 = window.Math8;
    const Render = M8.Render;
    const Grader = M8.Grader;
    const FLAVOURS = M8.FLAVOURS;
    const BOOKLET = M8.BOOKLET_BANK;
    const Gen = M8.Generator;
    const SFX = M8.SFX;

    const SPEED_PRESETS = {
        slow:   { key: "slow",   mult: 0.62, label: "🐢 慢速" },
        normal: { key: "normal", mult: 1.0,  label: "⚖️ 標準" },
        fast:   { key: "fast",   mult: 1.55, label: "⚡ 急速" }
    };
    const SPEED_ORDER = ["slow", "normal", "fast"];

    const STAGE_DEFS = {
        stage1_5:   { label: "STAGE 1 · 統測", flavours: ["indices", "subject", "factor", "percent", "rounding"], waves: [
            { count: 3, maxSim: 1, boss: false, speed: 0.92 },
            { count: 4, maxSim: 2, boss: false, speed: 1.0 },
            { count: 2, maxSim: 1, boss: true,  speed: 0.9 }
        ]},
        stage2_6:   { label: "STAGE 2 · 上考", flavours: ["indices", "subject", "factor", "percent", "ineq", "variation"], waves: [
            { count: 3, maxSim: 1, boss: false, speed: 0.92 },
            { count: 4, maxSim: 2, boss: false, speed: 1.0 },
            { count: 2, maxSim: 1, boss: true,  speed: 0.88 }
        ]},
        stage3_8:   { label: "STAGE 3 · 年終", flavours: ["indices", "subject", "factor", "percent", "rounding", "ineq", "variation", "coord"], waves: [
            { count: 3, maxSim: 1, boss: false, speed: 0.92 },
            { count: 4, maxSim: 2, boss: false, speed: 1.0 },
            { count: 3, maxSim: 1, boss: true,  speed: 0.88 },
            { count: 1, maxSim: 1, boss: true,  speed: 0.82, finale: true }
        ]},
        booklet_77: { label: "📖 全書 77 題", flavours: FLAVOURS.map((f) => f.id), sequential: true }
    };

    function computeEnemySpeed(prob, waveMult) {
        const steps = (prob && prob.steps && prob.steps.length) || 1;
        const f = prob && prob.flavour;
        let base = 0.55;
        if (f === "indices" && steps === 1) base = 0.68;
        else if (f === "subject" || (f === "percent" && steps === 1)) base = 0.55;
        else if (f === "rounding" || f === "variation" || f === "coord" || steps >= 3) base = 0.35;
        else if (steps === 2) base = 0.44;
        return base * (waveMult != null ? waveMult : 1.0);
    }

    const $ = (id) => document.getElementById(id);

    function getSaveKey() {
        if (window.MATH8_INVITE_TESTER && window.MATH8_INVITE_CODE) {
            const c6 = String(window.MATH8_INVITE_CODE).slice(0, 6);
            const t = String(window.MATH8_TESTER_NAME || "tester").replace(/[^a-zA-Z0-9_\u4e00-\u9fff]/g, "").slice(0, 12);
            return `math8_invite_${c6}_${t || "guest"}`;
        }
        return "math8_typing_save_v1";
    }

    function defaultSave() {
        return {
            bestScores: {},
            bookletDone: {},
            flavourStats: {},
            totalGraze1M: 0,
            totalCorrect: 0,
            totalAttempts: 0,
            bestArcadeScore: 0,
            updatedAt: ""
        };
    }

    function loadSave() {
        try {
            const raw = localStorage.getItem(getSaveKey());
            if (!raw) return defaultSave();
            const parsed = JSON.parse(raw);
            return Object.assign(defaultSave(), parsed);
        } catch (_) {
            return defaultSave();
        }
    }

    function persistSave() {
        save.updatedAt = new Date().toISOString();
        try { localStorage.setItem(getSaveKey(), JSON.stringify(save)); } catch (_) {}
    }

    const save = loadSave();
    const isMobileViewport = window.innerWidth <= 820 ||
        Boolean(window.matchMedia && window.matchMedia("(pointer: coarse)").matches && window.innerWidth <= 1024);

    // 狀態變數
    let scene3d = null;
    let assetsReady = false;
    let mode = "arcade";       // arcade | practice
    let source = "mixed";      // mixed | booklet | variant
    let lang = "zh";           // zh | en | bi
    let speedKey = "normal";
    try {
        const savedSpd = localStorage.getItem("math8_speed");
        if (savedSpd && SPEED_PRESETS[savedSpd]) speedKey = savedSpd;
    } catch (_) {}
    let lastTypeAt = 0;
    let padOpen = isMobileViewport;

    let playing = false;
    let paused = false;
    let curStageKey = "stage1_5";
    let lastNormalStageKey = "stage1_5";
    let lastRevengeSnapshot = [];
    let bookletRunList = [];
    let teacherConfig = null;
    let teacherRunList = [];
    let runTimeLeft = 0;
    let tutorialActive = false;
    let lastCompletionCode = "";
    let curStageFlavours = [];
    let waveIdx = 0;
    let waveQueue = [];
    let maxSim = 2;
    let spawnCooldown = 0;
    let rescueSpawnedThisRun = false;

    let hp = 5;
    const maxHp = 5;
    let score = 0;
    let combo = 0;
    let maxCombo = 0;
    let fever = 0;
    let bulletTimeLeft = 0;

    let activeEntities = []; // { id, problem, stepIdx, enemy, startedAt, missed, grazed, isRescue }
    let lockedId = null;
    let seqUid = 1;
    let revengeQueue = [];

    let runStats = null;
    let lastTs = 0;
    let graceBannerTimer = null;

    function flavourById(id) {
        return FLAVOURS.find((f) => f.id === id) || FLAVOURS[0];
    }

    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function formatPromptText(step) {
        const zh = Render.renderPrompt(step.promptZh || "");
        const en = Render.renderPrompt(step.promptEn || "");
        if (lang === "en") return en || zh;
        if (lang === "bi") return `${zh}<div style="font-size:0.86em;color:#b7c9e6;margin-top:2px;">${en}</div>`;
        return zh;
    }

    function getStepDisplayAnswer(step) {
        if (!step) return "";
        if (step.displayAnswer) return String(step.displayAnswer);
        return Array.isArray(step.answer) ? step.answer.join(", ") : String(step.answer || "");
    }

    function classifyErrorReason(step, res, isTimeout) {
        if (isTimeout) return "超時未作答";
        const fb = String((res && res.feedbackZh) || "");
        const t = String((step && step.answerType) || "");
        const st = String((res && res.status) || "");
        if (/尾零|有效數字|小數位|捨入|進位/i.test(fb) || (t === "rounding" && st === "graze")) {
            return "漏尾零 / 捨入精準度";
        }
        if (/公因式|平方差|未拆|因式/i.test(fb) || (t === "factor" && st === "graze")) {
            return "公因式 / 平方差未拆盡";
        }
        if (/不等號|負數|方向|等號/i.test(fb) || t === "ineq") {
            return "不等號方向 / 邊界錯誤";
        }
        if (t === "indices") return "指數律化簡錯誤";
        if (t === "subject") return "主項移項 / 符號錯誤";
        if (st === "graze") return "1M 擦傷未完全化簡";
        return "計算或格式錯誤";
    }

    function recordErrorReason(reason) {
        if (!runStats || !reason) return;
        runStats.errorReasons = runStats.errorReasons || {};
        runStats.errorReasons[reason] = (runStats.errorReasons[reason] || 0) + 1;
    }

    function formatTimer(sec) {
        const s = Math.max(0, Math.ceil(Number(sec) || 0));
        const mm = String(Math.floor(s / 60)).padStart(2, "0");
        const ss = String(s % 60).padStart(2, "0");
        return `⏱ ${mm}:${ss}`;
    }

    function parseTeacherParams() {
        try {
            const params = new URLSearchParams(window.location.search || "");
            const rawFlav = params.get("flavours") || params.get("flavour") || "";
            const rawSpeed = (params.get("speed") || "").toLowerCase();
            const rawCount = params.get("count");
            const rawLimit = params.get("limit");
            const rawMode = (params.get("mode") || "").toLowerCase();
            const rawTeacher = (params.get("teacher") || "").toLowerCase();

            const mappedSpeed = rawSpeed === "relaxed" ? "slow" : rawSpeed;
            if (mappedSpeed && SPEED_PRESETS[mappedSpeed]) {
                speedKey = mappedSpeed;
            }
            if (rawMode === "arcade" || rawMode === "practice") {
                mode = rawMode;
            }

            const hasTeacherSignal = Boolean(rawFlav || rawCount || rawLimit || rawTeacher === "1" || rawTeacher === "true");
            if (!hasTeacherSignal) {
                teacherConfig = null;
                return;
            }

            const flavIds = [];
            if (rawFlav) {
                rawFlav.split(",").forEach((tok) => {
                    const t = tok.trim().toLowerCase();
                    if (!t) return;
                    const num = Number(t);
                    let match = null;
                    if (Number.isInteger(num) && num >= 1 && num <= 8) {
                        match = FLAVOURS.find((f) => f.num === num);
                    } else {
                        match = FLAVOURS.find((f) => f.id === t);
                    }
                    if (match && !flavIds.includes(match.id)) flavIds.push(match.id);
                });
            }
            const parsedCount = rawCount != null && rawCount !== "" ? Math.max(1, Math.min(77, Math.floor(Number(rawCount) || 10))) : 10;
            const parsedLimit = rawLimit != null && rawLimit !== "" ? Math.max(15, Math.min(3600, Math.floor(Number(rawLimit) || 0))) : 0;

            teacherConfig = {
                flavours: flavIds.length ? flavIds : FLAVOURS.map((f) => f.id),
                speed: SPEED_PRESETS[speedKey] ? speedKey : "normal",
                count: parsedCount,
                limit: parsedLimit,
                mode
            };
        } catch (_) {
            teacherConfig = null;
        }
    }

    function syncTeacherBanner() {
        const banner = $("teacher-banner");
        const sumEl = $("teacher-summary");
        if (!banner || !sumEl) return;
        if (!teacherConfig) {
            banner.classList.add("hidden");
            return;
        }
        const fNames = teacherConfig.flavours.length === FLAVOURS.length
            ? "全 8 味"
            : teacherConfig.flavours.map((id) => flavourById(id).zh).join("、");
        const spdLabel = (SPEED_PRESETS[teacherConfig.speed] && SPEED_PRESETS[teacherConfig.speed].label) || teacherConfig.speed;
        const limitLabel = teacherConfig.limit > 0 ? `限時 ${teacherConfig.limit} 秒` : "不限時";
        const modeLabel = teacherConfig.mode === "practice" ? "特訓（不扣血）" : "街機生存";
        sumEl.textContent = `課題：${fNames}｜速度：${spdLabel}｜題數：${teacherConfig.count} 題｜${limitLabel}｜節奏：${modeLabel}`;
        banner.classList.remove("hidden");

        const mSeg = $("mode-seg");
        if (mSeg) mSeg.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x.dataset.mode === mode));
        const sSeg = $("speed-seg");
        if (sSeg) sSeg.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x.dataset.speed === speedKey));
    }

    function syncA11yUI() {
        const isLg = document.body.classList.contains("large-font");
        const isCb = document.body.classList.contains("colorblind-mode");
        const volPct = Math.round(((SFX.getVolume ? SFX.getVolume() : 1) || 0) * 100);
        ["btn-opt-font", "btn-pause-font"].forEach((id) => {
            const el = $(id);
            if (el) el.textContent = isLg ? "🔤 字體：大字" : "🔤 字體：標準";
        });
        ["btn-opt-cb", "btn-pause-cb"].forEach((id) => {
            const el = $(id);
            if (el) el.textContent = isCb ? "👁️ 色弱模式：開" : "👁️ 色弱模式：關";
        });
        ["vol-slider", "pause-vol-slider"].forEach((id) => {
            const el = $(id);
            if (el) el.value = String(volPct);
        });
        ["vol-val", "pause-vol-val"].forEach((id) => {
            const el = $(id);
            if (el) el.textContent = `${volPct}%`;
        });
    }

    function initA11yPrefs() {
        try {
            if (localStorage.getItem("math8_font_lg") === "1") document.body.classList.add("large-font");
            if (localStorage.getItem("math8_cb") === "1") document.body.classList.add("colorblind-mode");
        } catch (_) {}
        syncA11yUI();
    }

    function toggleLargeFont() {
        const on = document.body.classList.toggle("large-font");
        try { localStorage.setItem("math8_font_lg", on ? "1" : "0"); } catch (_) {}
        syncA11yUI();
    }

    function toggleColorblind() {
        const on = document.body.classList.toggle("colorblind-mode");
        try { localStorage.setItem("math8_cb", on ? "1" : "0"); } catch (_) {}
        syncA11yUI();
    }

    function setMasterVolumePct(pct) {
        const v = Math.max(0, Math.min(1, Number(pct) / 100));
        if (SFX.setVolume) SFX.setVolume(v);
        syncA11yUI();
    }

    function fnv1a16(str) {
        let h = 0x811c9dc5;
        for (let i = 0; i < str.length; i++) {
            h ^= str.charCodeAt(i);
            h = Math.imul(h, 0x01000193) >>> 0;
        }
        return ((h ^ (h >>> 16)) & 0xffff).toString(16).toUpperCase().padStart(4, "0");
    }

    function buildCompletionCode(cleared, acc, rank) {
        const now = new Date();
        const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
        let fNums = "1-8";
        if (curStageKey === "teacher_custom" && teacherConfig) {
            fNums = teacherConfig.flavours.map((id) => flavourById(id).num).sort((a, b) => a - b).join("");
        } else if (curStageKey.startsWith("single_")) {
            fNums = String(flavourById(curStageKey.slice(7)).num);
        } else if (STAGE_DEFS[curStageKey]) {
            fNums = STAGE_DEFS[curStageKey].flavours.map((id) => flavourById(id).num).sort((a, b) => a - b).join("");
        }
        const targetTotal = curStageKey === "teacher_custom"
            ? teacherRunList.length
            : (curStageKey === "booklet_77" ? bookletRunList.length : Math.max(runStats.attempts, runStats.correct));
        const core = `M8-F${fNums}-${runStats.correct}of${targetTotal}-${acc}P-${rank}`;
        const sig = fnv1a16(`${core}|${score}|${mode}|${ymd}|${cleared ? 1 : 0}`);
        return { code: `${core}-${sig}`, ymd };
    }

    function shouldRunTutorial(stageKey) {
        try {
            if (localStorage.getItem("math8_tut_done_v1") === "1") return false;
        } catch (_) {
            return false;
        }
        return stageKey !== "teacher_custom" && stageKey !== "revenge" && stageKey !== "booklet_77";
    }

    function spawnTutorialMonster() {
        const tutProb = {
            id: "tut_factor_01",
            flavour: "factor",
            qNo: 0,
            enemyTier: "minion",
            isTutorial: true,
            isVariant: true,
            vars: ["x"],
            steps: [{
                label: "30 秒新手教學",
                promptZh: "【新手教學】因式分解 $x^2 - 9$（輸入 (x+3)(x-3) 按 Enter 開火；也可先試打 x^2-9 體驗擦傷提示）",
                promptEn: "[30s Tutorial] Factorize $x^2 - 9$ (Type (x+3)(x-3) and press Enter)",
                answerType: "factor",
                answer: "(x+3)(x-3)",
                displayAnswer: "(x+3)(x-3)",
                vars: ["x"]
            }],
            solutionZh: "平方差公式：x² − 9 = (x+3)(x−3)。"
        };
        const id = "ent_tut_" + (seqUid++);
        const card = createEnemyCard(id, tutProb, false);
        const enemy = scene3d.spawnEnemy({
            id, tier: "minion", x: 0, z: -26, speed: 0.45, cardEl: card
        });
        const ent = {
            id, problem: tutProb, stepIdx: 0, enemy, startedAt: performance.now(),
            missed: false, grazed: false, isRescue: false, tutTimeLeft: 30.0
        };
        activeEntities.push(ent);
        lockEntity(id);
        $("hud-stage").textContent = "🎓 30s 新手教學";
        showBanner("🎓 新手教學（30秒）：直接打字輸入 (x+3)(x-3) 按 Enter 開火！", false);
    }

    function finishTutorial(msg) {
        try { localStorage.setItem("math8_tut_done_v1", "1"); } catch (_) {}
        tutorialActive = false;
        activeEntities.forEach((e) => {
            if (e.problem && e.problem.isTutorial) scene3d.killEnemy(e.enemy);
        });
        activeEntities = activeEntities.filter((e) => !(e.problem && e.problem.isTutorial));
        lockedId = null;
        $("math-input").value = "";
        updatePreview();
        if (msg) showBanner(msg, false);
        loadNextWave();
    }

    // ------------------------------------------------------------------
    // 大廳渲染
    // ------------------------------------------------------------------
    function renderLobby() {
        const doneCount = Object.keys(save.bookletDone || {}).length;
        ["stage1_5", "stage2_6", "stage3_8"].forEach((k) => {
            const el = $("meta-" + k);
            if (el) el.textContent = `最佳：${(save.bestScores && save.bestScores[k]) || 0}`;
        });
        const bEl = $("meta-booklet_77");
        if (bEl) bEl.textContent = `已制霸：${doneCount} / ${BOOKLET.length}`;

        const badge = $("tester-badge");
        if (badge) {
            const session = window.MathslandAuth && MathslandAuth.getSession ? MathslandAuth.getSession() : null;
            if (session && session.name) {
                badge.textContent = `🎓 ${String(session.name).slice(0, 14)}`;
            } else {
                badge.textContent = "🔥 全校開放挑戰";
            }
        }

        const fGrid = $("flavour-grid");
        fGrid.innerHTML = "";
        FLAVOURS.forEach((f) => {
            const st = (save.flavourStats && save.flavourStats[f.id]) || { ok: 0, att: 0, graze: 0 };
            const totalBook = BOOKLET.filter((q) => q.flavour === f.id).length;
            const doneBook = BOOKLET.filter((q) => q.flavour === f.id && save.bookletDone[q.id]).length;
            const acc = st.att > 0 ? Math.round((st.ok / st.att) * 100) + "%" : "未挑戰";
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "flav-chip";
            btn.disabled = !assetsReady;
            btn.dataset.stage = "single_" + f.id;
            btn.innerHTML = `<div class="flav-chip-top">${f.icon} ${f.num}. ${f.zh}</div><div class="flav-chip-sub">原書 ${doneBook}/${totalBook} · 正確率 ${acc}</div>`;
            btn.addEventListener("click", () => startStage("single_" + f.id));
            fGrid.appendChild(btn);
        });

        document.querySelectorAll(".stage-card").forEach((c) => {
            c.disabled = !assetsReady;
        });
        const qsBtn = $("btn-quick-start");
        if (qsBtn) qsBtn.disabled = !assetsReady;
        const tsBtn = $("btn-teacher-start");
        if (tsBtn) tsBtn.disabled = !assetsReady;
        syncTeacherBanner();
    }

    // ------------------------------------------------------------------
    // 題目隊列建立
    // ------------------------------------------------------------------
    function pickProblem(flavourId, preferBoss) {
        const bookPool = BOOKLET.filter((q) => q.flavour === flavourId);
        const bossPool = bookPool.filter((q) => q.enemyTier === "boss" || q.steps.length >= 2);
        const chosenBook = (preferBoss && bossPool.length ? bossPool : bookPool);
        if (source === "booklet" && chosenBook.length) {
            return chosenBook[Math.floor(Math.random() * chosenBook.length)];
        }
        if (source === "variant") {
            return Gen.generate(flavourId);
        }
        // mixed: 55% 原書 / 45% 無限變體
        if (Math.random() < 0.55 && chosenBook.length) {
            return chosenBook[Math.floor(Math.random() * chosenBook.length)];
        }
        return Gen.generate(flavourId);
    }

    function buildWaveQueue(stageKey, wIdx) {
        if (stageKey === "revenge") {
            const list = revengeQueue.slice();
            revengeQueue = [];
            return { items: list, maxSim: 1, speed: mode === "practice" ? 0.5 : 0.85, label: "🔁 錯題復仇戰" };
        }
        if (stageKey === "teacher_custom") {
            const base = teacherRunList;
            const start = wIdx * 5;
            if (start >= base.length) return null;
            return {
                items: base.slice(start, start + 5),
                maxSim: 1,
                speed: mode === "practice" ? 0.55 : 0.9,
                label: `👩‍🏫 老師任務 (${Math.min(base.length, start + 5)}/${base.length})`
            };
        }
        if (stageKey === "booklet_77") {
            // 使用開局快照清單，避免答對 Q1 後即時縮表導致跳過 Q6 或變分母
            const base = bookletRunList.length ? bookletRunList : BOOKLET;
            const start = wIdx * 5;
            if (start >= base.length) return null;
            return {
                items: base.slice(start, start + 5),
                maxSim: 1,
                speed: 0.9,
                label: `📖 原書制霸 (${Math.min(base.length, start + 5)}/${base.length})`
            };
        }
        if (stageKey.startsWith("single_")) {
            const fid = stageKey.slice(7);
            const f = flavourById(fid);
            if (wIdx >= 3) return null;
            const cnt = wIdx === 2 ? 2 : 3;
            const items = [];
            if (source === "booklet" || source === "mixed") {
                const b = shuffle(BOOKLET.filter((q) => q.flavour === fid));
                for (let i = 0; i < cnt; i++) {
                    items.push(source === "booklet" ? b[i % b.length] : (i % 2 === 0 ? b[i % b.length] : Gen.generate(fid)));
                }
            } else {
                for (let i = 0; i < cnt; i++) items.push(Gen.generate(fid));
            }
            return {
                items,
                maxSim: mode === "practice" ? 1 : (wIdx === 1 ? 2 : 1),
                speed: wIdx === 2 ? 0.88 : 0.95,
                label: `${f.icon} ${f.zh} · W${wIdx + 1}/3`
            };
        }
        const def = STAGE_DEFS[stageKey];
        if (!def || wIdx >= def.waves.length) return null;
        const w = def.waves[wIdx];
        const items = [];
        if (w.finale) {
            // 年終全席終極 Boss：第 8 味坐標或第 7 味變分壓軸！
            items.push(pickProblem(Math.random() < 0.5 ? "coord" : "variation", true));
        } else {
            const pool = shuffle(def.flavours);
            for (let i = 0; i < w.count; i++) {
                const fid = pool[i % pool.length];
                items.push(pickProblem(fid, w.boss));
            }
        }
        return {
            items,
            maxSim: mode === "practice" ? 1 : w.maxSim,
            speed: mode === "practice" ? 0.48 : w.speed,
            label: `${def.label} · W${wIdx + 1}/${def.waves.length}`
        };
    }

    // ------------------------------------------------------------------
    // 開局與生成敵人
    // ------------------------------------------------------------------
    function resetTransientUI() {
        clearTimeout(graceBannerTimer);
        $("graze-banner").classList.add("hidden");
        $("solution-modal").classList.add("hidden");
        $("bullet-vignette").classList.remove("on");
        $("math-input").value = "";
        $("math-preview").innerHTML = Render.renderInputPreview("", "");
    }

    function startStage(stageKey) {
        if (!assetsReady) return;
        if (stageKey === "revenge") {
            if (revengeQueue.length > 0) lastRevengeSnapshot = revengeQueue.slice();
            else if (lastRevengeSnapshot.length > 0) revengeQueue = lastRevengeSnapshot.slice();
            else stageKey = lastNormalStageKey || "stage1_5";
        } else {
            lastNormalStageKey = stageKey;
        }
        if (stageKey === "booklet_77") {
            const pending = BOOKLET.filter((q) => !save.bookletDone[q.id]);
            bookletRunList = (pending.length ? pending : BOOKLET).slice();
        }
        runTimeLeft = 0;
        if (stageKey === "teacher_custom") {
            const cfg = teacherConfig || { flavours: FLAVOURS.map((f) => f.id), count: 10, limit: 0 };
            const pool = shuffle(cfg.flavours);
            teacherRunList = [];
            for (let i = 0; i < cfg.count; i++) {
                teacherRunList.push(pickProblem(pool[i % pool.length], false));
            }
            runTimeLeft = cfg.limit || 0;
        }
        curStageKey = stageKey;
        waveIdx = 0;
        hp = maxHp;
        score = 0;
        combo = 0;
        maxCombo = 0;
        fever = 0;
        bulletTimeLeft = 0;
        lockedId = null;
        rescueSpawnedThisRun = false;
        tutorialActive = shouldRunTutorial(stageKey);
        paused = false;
        playing = true;
        runStats = {
            correct: 0, attempts: 0, graze1M: 0, wrong: 0, skipped: 0, timeouts: 0,
            hintUsedCount: 0, errorReasons: {},
            totalMs: 0, mistakes: [], byFlavour: {}
        };
        FLAVOURS.forEach((f) => {
            runStats.byFlavour[f.id] = { ok: 0, att: 0, graze: 0, timeout: 0 };
        });

        clearActive();
        resetTransientUI();
        $("title-overlay").classList.add("hidden");
        $("result-modal").classList.add("hidden");
        $("pause-modal").classList.add("hidden");
        $("hud").classList.remove("hidden");
        $("typing-console").classList.remove("hidden");
        $("hud-practice").classList.toggle("hidden", mode !== "practice");
        $("btn-show-sol").classList.toggle("hidden", mode !== "practice");
        $("btn-skip-q").classList.toggle("hidden", mode !== "practice");

        syncPadVisibility();
        updateHud();
        if (SFX.duckBGM) SFX.duckBGM(false);
        if (SFX.startBGM) SFX.startBGM();
        if (tutorialActive) {
            spawnTutorialMonster();
        } else {
            loadNextWave();
        }
    }

    function clearActive() {
        scene3d.clearAll();
        activeEntities = [];
        lockedId = null;
        $("target-layer").innerHTML = "";
        $("boss-hud").classList.add("hidden");
    }

    function loadNextWave() {
        const w = buildWaveQueue(curStageKey, waveIdx);
        if (!w || !w.items.length) {
            finishRun(true);
            return;
        }
        waveQueue = w.items.slice();
        maxSim = w.maxSim;
        waveSpeed = w.speed;
        $("hud-stage").textContent = w.label;
        spawnCooldown = 0.2;
        spawnFromQueue();
    }

    let waveSpeed = 1.0;

    function pickLaneX() {
        const lanes = [-3.0, 0, 3.0];
        const used = activeEntities.filter((e) => !e.enemy.dead).map((e) => e.enemy.targetX);
        const free = lanes.filter((lx) => !used.some((ux) => Math.abs(ux - lx) < 1.2));
        if (free.length) return free[Math.floor(Math.random() * free.length)];
        return (Math.random() - 0.5) * 4.4;
    }

    function spawnRescueHostage() {
        const q = pickProblem(Math.random() < 0.5 ? "indices" : "rounding", false);
        const id = "ent_" + (seqUid++);
        const card = createEnemyCard(id, q, true);
        const enemy = scene3d.spawnEnemy({
            id, tier: "rescue", x: pickLaneX(), z: -26, speed: 1.05, cardEl: card, data: { rescue: true }
        });
        activeEntities.push({
            id, problem: q, stepIdx: 0, enemy, startedAt: performance.now(), missed: false, grazed: false, isRescue: true
        });
        if (!lockedId) lockEntity(id);
    }

    function spawnFromQueue() {
        const alive = activeEntities.filter((a) => !a.enemy.dead);
        while (alive.length < maxSim && waveQueue.length > 0) {
            const prob = waveQueue.shift();
            const id = "ent_" + (seqUid++);
            const isBoss = prob.enemyTier === "boss";
            const laneX = isBoss && alive.length === 0 ? 0 : pickLaneX();
            const card = createEnemyCard(id, prob, false);
            const enemy = scene3d.spawnEnemy({
                id,
                tier: prob.enemyTier || "minion",
                x: laneX,
                z: isBoss ? -33 : -33 - Math.random() * 3,
                speed: computeEnemySpeed(prob, waveSpeed),
                cardEl: card
            });
            const ent = {
                id, problem: prob, stepIdx: 0, enemy, startedAt: performance.now(),
                missed: false, grazed: false, isRescue: false
            };
            activeEntities.push(ent);
            alive.push(ent);
            if (!lockedId || isBoss) lockEntity(id);
        }
    }

    function createEnemyCard(id, prob, isRescue) {
        const el = document.createElement("div");
        el.className = "enemy-card" + (prob.enemyTier === "boss" ? " boss" : "") + (isRescue ? " rescue" : "");
        el.dataset.id = id;
        el.addEventListener("click", () => {
            lockEntity(id);
            focusInputSafe();
        });
        $("target-layer").appendChild(el);
        return el;
    }

    function refreshEnemyCard(ent) {
        if (!ent || !ent.enemy || !ent.enemy.cardEl) return;
        const el = ent.enemy.cardEl;
        const f = flavourById(ent.problem.flavour);
        const step = ent.problem.steps[ent.stepIdx];
        const dist = Math.max(0, ent.enemy.root.position.z * -1).toFixed(0);
        const pips = ent.problem.steps.length > 1
            ? `<div class="ec-pips">${ent.problem.steps.map((_, i) => `<span class="ec-pip ${i < ent.stepIdx ? "done" : (i === ent.stepIdx ? "active" : "")}"></span>`).join("")}</div>`
            : "";
        const prefix = ent.problem && ent.problem.isTutorial
            ? `🎓 教學 ${Math.max(0, Math.ceil(ent.tutTimeLeft || 0))}s`
            : (ent.isRescue ? "🆘 救人質 +1❤️" : `${f.icon} ${f.zh}${ent.problem.qNo ? ` Q${ent.problem.qNo}` : " 變體"}`);
        el.classList.toggle("locked", ent.id === lockedId);
        el.classList.toggle("danger", !ent.isRescue && mode === "arcade" && ent.enemy.root.position.z > -5.5);
        el.innerHTML = `<div class="ec-head"><span>${ent.id === lockedId ? '<span class="ec-lock-dot">◆</span>' : ""}${prefix}</span><span class="ec-dist">${dist}m</span></div><div class="ec-body">${formatPromptText(step)}</div>${pips}`;
    }

    function getLockedEntity() {
        return activeEntities.find((e) => e.id === lockedId && !e.enemy.dead) || null;
    }

    function autoLockNearest() {
        const alive = activeEntities.filter((e) => !e.enemy.dead);
        if (!alive.length) {
            lockedId = null;
            updateConsoleForLocked();
            return;
        }
        alive.sort((a, b) => b.enemy.root.position.z - a.enemy.root.position.z);
        lockEntity(alive[0].id);
    }

    function lockEntity(id) {
        lockedId = id;
        updateConsoleForLocked();
        activeEntities.forEach((e) => refreshEnemyCard(e));
    }

    function cycleTarget() {
        const alive = activeEntities.filter((e) => !e.enemy.dead);
        if (alive.length <= 1) return;
        const idx = alive.findIndex((e) => e.id === lockedId);
        const next = alive[(idx + 1) % alive.length];
        lockEntity(next.id);
        focusInputSafe();
    }

    function getSafePlaceholder(step) {
        const t = (step && step.answerType) || "";
        if (t === "factor") return "例：a(a+b)(a-b)（格式示範，非本題答案）";
        if (t === "indices") return "例：p^3/q^2（格式示範，非本題答案）";
        if (t === "subject") return "例：y=ax+b（格式示範，非本題答案）";
        if (t === "ineq") return "例：a<0 或 a>=1/2（格式示範，非本題答案）";
        if (t === "rounding") return "輸入數值（留意尾零與位值）";
        if (t === "coord") return "例：(0, 0)（格式示範，非本題答案）";
        if (t === "equation") return "例：y=mx+c（格式示範，非本題答案）";
        return "輸入答案後按 Enter 開火…";
    }

    function updateConsoleForLocked() {
        const ent = getLockedEntity();
        const bossHud = $("boss-hud");
        if (!ent) {
            $("active-prompt-bar").textContent = "等待下一波魔物現身…";
            $("active-flavour-tag").textContent = "備戰中";
            $("active-step-tag").textContent = "";
            $("kp-vars").innerHTML = "";
            $("kp-verdicts").innerHTML = "";
            bossHud.classList.add("hidden");
            return;
        }
        const f = flavourById(ent.problem.flavour);
        const step = ent.problem.steps[ent.stepIdx];
        $("active-flavour-tag").textContent = ent.isRescue ? `🆘 救援Bonus · ${f.zh}` : `${f.icon} 第 ${f.num} 味 · ${f.zh}`;
        $("active-step-tag").textContent = ent.problem.steps.length > 1
            ? `弱點 ${ent.stepIdx + 1}/${ent.problem.steps.length} · ${step.label || ""}`
            : (step.label || "");
        $("active-prompt-bar").innerHTML = formatPromptText(step);
        $("math-input").placeholder = getSafePlaceholder(step);

        // 動態更新變數鍵與結論快捷鍵
        const varWrap = $("kp-vars");
        varWrap.innerHTML = "";
        (step.vars || ent.problem.vars || []).forEach((v) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "kp-key var";
            b.textContent = v;
            b.addEventListener("click", () => insertText(v));
            varWrap.appendChild(b);
        });
        if (step.answerType === "subject" || step.answerType === "equation") {
            const eq = document.createElement("button");
            eq.type = "button";
            eq.className = "kp-key op";
            eq.textContent = "=";
            eq.addEventListener("click", () => insertText("="));
            varWrap.appendChild(eq);
        }
        if (step.answerType === "equation" || String(step.answer).includes("sqrt")) {
            const sq = document.createElement("button");
            sq.type = "button";
            sq.className = "kp-key op";
            sq.textContent = "√(";
            sq.addEventListener("click", () => insertText("sqrt("));
            varWrap.appendChild(sq);
        }
        if (step.unit === "percent") {
            const pc = document.createElement("button");
            pc.type = "button";
            pc.className = "kp-key op";
            pc.textContent = "%";
            pc.addEventListener("click", () => insertText("%"));
            varWrap.appendChild(pc);
        }

        const verdWrap = $("kp-verdicts");
        verdWrap.innerHTML = "";
        (step.quickChoices || []).forEach((ch) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = "kp-key verdict";
            b.textContent = ch;
            b.addEventListener("click", () => {
                $("math-input").value = ch;
                updatePreview();
                submitAnswer();
            });
            verdWrap.appendChild(b);
        });

        // Boss HUD
        if (ent.enemy.tier === "boss") {
            bossHud.classList.remove("hidden");
            $("boss-name").textContent = `🐉 ${f.zh} Boss${ent.problem.qNo ? ` Q${ent.problem.qNo}` : " · 終極變體"}`;
            const pct = Math.max(0, (1 - ent.stepIdx / ent.problem.steps.length) * 100);
            $("boss-hp-fill").style.width = pct + "%";
            $("boss-steps").innerHTML = ent.problem.steps.map((s, i) =>
                `<span class="boss-step-pill ${i < ent.stepIdx ? "done" : (i === ent.stepIdx ? "active" : "")}">${s.label || (i + 1)}</span>`
            ).join("");
        } else {
            bossHud.classList.add("hidden");
        }
        updatePreview();
    }

    // ------------------------------------------------------------------
    // 批改與開火
    // ------------------------------------------------------------------
    function flashScreen(cls) {
        const el = $("flash-overlay");
        el.className = cls;
        setTimeout(() => { el.className = ""; }, 160);
    }

    function showFxPop(text, cls, ent) {
        const pos = ent && ent.enemy ? scene3d.getScreenPos(ent.enemy) : { x: window.innerWidth / 2, y: window.innerHeight * 0.42 };
        const el = document.createElement("div");
        el.className = "fx-pop " + cls;
        el.textContent = text;
        el.style.left = Math.max(80, Math.min(window.innerWidth - 80, pos.x)) + "px";
        el.style.top = Math.max(90, Math.min(window.innerHeight - 200, pos.y - 18)) + "px";
        $("fx-layer").appendChild(el);
        setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); }, 950);
    }

    function showBanner(msg, isWrong) {
        const b = $("graze-banner");
        b.textContent = msg;
        b.classList.remove("hidden", "wrong");
        if (isWrong) b.classList.add("wrong");
        clearTimeout(graceBannerTimer);
        graceBannerTimer = setTimeout(() => { b.classList.add("hidden"); }, isWrong ? 2200 : 4800);
    }

    function recordStat(flavourId, status) {
        runStats.attempts++;
        save.totalAttempts++;
        const rf = runStats.byFlavour[flavourId] || (runStats.byFlavour[flavourId] = { ok: 0, att: 0, graze: 0 });
        rf.att++;
        save.flavourStats[flavourId] = save.flavourStats[flavourId] || { ok: 0, att: 0, graze: 0 };
        save.flavourStats[flavourId].att++;

        if (status === "exact") {
            runStats.correct++;
            save.totalCorrect++;
            rf.ok++;
            save.flavourStats[flavourId].ok++;
        } else if (status === "graze") {
            runStats.graze1M++;
            save.totalGraze1M++;
            rf.graze++;
            save.flavourStats[flavourId].graze++;
        } else {
            runStats.wrong++;
        }
    }

    function submitAnswer() {
        if (!playing || paused) return;
        const ent = getLockedEntity();
        if (!ent) return;
        const inputEl = $("math-input");
        const val = inputEl.value.trim();
        if (!val) {
            inputEl.classList.remove("shake");
            void inputEl.offsetWidth;
            inputEl.classList.add("shake");
            showBanner("✏️ 請先輸入答案再按 Enter 開火！", false);
            focusInputSafe();
            return;
        }
        const step = ent.problem.steps[ent.stepIdx];
        const res = Grader.grade(val, step);
        const fId = ent.problem.flavour;

        if (ent.problem && ent.problem.isTutorial) {
            if (res.status === "exact") {
                SFX.fire(true, 1);
                scene3d.fireBeamAt(ent.enemy, 0x38e8ff, true);
                flashScreen("hit-gold");
                showFxPop("🎓 教學完成！正式開戰！", "crit", ent);
                finishTutorial("🎓 教學完成！第 1 波魔物現身！");
            } else if (res.status === "graze") {
                SFX.graze();
                scene3d.fireBeamAt(ent.enemy, 0xfbbf24, false);
                showFxPop("💥 擦傷 1M！補尾刀！", "graze", ent);
                showBanner(lang === "en" ? res.feedbackEn : res.feedbackZh, false);
            } else {
                SFX.wrong();
                inputEl.classList.remove("shake");
                void inputEl.offsetWidth;
                inputEl.classList.add("shake");
                showBanner(`🎓 教學提示：請輸入 (x+3)(x-3) 按 Enter 開火！（${classifyErrorReason(step, res, false)}）`, true);
            }
            focusInputSafe();
            return;
        }

        if (res.status === "exact") {
            const wasAutoFilled = !!ent.autoFilled;
            ent.autoFilled = false;
            const elapsedMs = performance.now() - ent.startedAt;
            let isCrit = false;
            let gained = 0;

            if (!wasAutoFilled) {
                runStats.totalMs += elapsedMs;
                recordStat(fId, "exact");
                combo++;
                if (combo > maxCombo) maxCombo = combo;
                isCrit = elapsedMs < 9500 || combo >= 3;
                const btMult = bulletTimeLeft > 0 ? 2 : 1;
                const comboMult = Math.min(3, 1 + Math.floor(combo / 3) * 0.25);
                const basePts = ent.enemy.tier === "boss" ? 220 : (ent.enemy.tier === "elite" ? 150 : 100);
                gained = Math.round(basePts * (isCrit ? 1.3 : 1) * comboMult * btMult);
                score += gained;
                fever = Math.min(100, fever + (isCrit ? 22 : 15));
            }

            $("graze-banner").classList.add("hidden");
            inputEl.value = "";
            updatePreview();

            scene3d.fireBeamAt(ent.enemy, wasAutoFilled ? 0x67e8f9 : (isCrit ? 0xfef08a : 0x38e8ff), isCrit);
            flashScreen(isCrit ? "hit-gold" : "hit-cyan");

            ent.stepIdx++;
            if (ent.stepIdx >= ent.problem.steps.length) {
                // 擊倒！示範填入或使用過提示均不計入原書制霸
                const usedHint = (ent.hintLevel || 0) > 0;
                if (!wasAutoFilled && !usedHint && !ent.problem.isVariant && ent.problem.id) {
                    save.bookletDone[ent.problem.id] = true;
                }
                if (wasAutoFilled) {
                    SFX.fire(false, 0);
                    showFxPop("📘 示範擊破 (+0)", "exact", ent);
                } else if (usedHint) {
                    SFX.fire(false, 0);
                    showFxPop(`💡 提示 Lv${ent.hintLevel} 過關 (+${gained} · 不計制霸)`, "exact", ent);
                } else if (ent.isRescue) {
                    hp = Math.min(maxHp, hp + 1);
                    SFX.rescue();
                    showFxPop(`🆘 +1 ❤️ (+${gained})`, "heal", ent);
                } else if (ent.enemy.tier === "boss") {
                    SFX.bossBreak();
                    showFxPop(`💥 BOSS BREAK! +${gained}`, "boss", ent);
                } else {
                    SFX.fire(isCrit, combo);
                    showFxPop(`${isCrit ? "⚡ CRIT! " : ""}+${gained}`, isCrit ? "crit" : "exact", ent);
                }
                scene3d.killEnemy(ent.enemy);
                activeEntities = activeEntities.filter((e) => e.id !== ent.id);
                // 低血量時有機率派一次救援精靈
                if (mode === "arcade" && hp <= 3 && !rescueSpawnedThisRun && Math.random() < 0.45) {
                    rescueSpawnedThisRun = true;
                    spawnRescueHostage();
                }
                autoLockNearest();
                spawnFromQueue();
            } else {
                // Boss 破一個弱點，大幅擊退並展開下一段
                SFX.bossBreak();
                scene3d.knockbackEnemy(ent.enemy, 12);
                ent.startedAt = performance.now();
                showFxPop(wasAutoFilled ? "📘 示範破除弱點 (+0)" : `🔓 弱點破除！+${gained}`, "boss", ent);
                updateConsoleForLocked();
                refreshEnemyCard(ent);
            }
            persistSave();
            updateHud();
        } else if (res.status === "graze") {
            recordStat(fId, "graze");
            recordErrorReason(classifyErrorReason(step, res, false));
            ent.grazed = true;
            if (!runStats.mistakes.some((m) => m.id === ent.problem.id)) {
                runStats.mistakes.push(ent.problem);
            }
            SFX.graze();
            scene3d.fireBeamAt(ent.enemy, 0xfbbf24, false);
            scene3d.knockbackEnemy(ent.enemy, 6.5);
            flashScreen("hit-amber");
            showFxPop("💥 擦傷 1M！補尾刀！", "graze", ent);
            showBanner(lang === "en" ? res.feedbackEn : res.feedbackZh, false);
            persistSave();
            updateHud();
        } else {
            const reason = classifyErrorReason(step, res, false);
            recordStat(fId, "wrong");
            recordErrorReason(reason);
            ent.missed = true;
            if (!runStats.mistakes.some((m) => m.id === ent.problem.id)) {
                runStats.mistakes.push(ent.problem);
            }
            combo = 0;
            SFX.wrong();
            inputEl.classList.remove("shake");
            void inputEl.offsetWidth;
            inputEl.classList.add("shake");
            flashScreen("hit-red");
            const ansHint = getStepDisplayAnswer(step);
            const fbText = lang === "en" ? (res.feedbackEn || "") : (res.feedbackZh || "");
            showBanner(`❌ 錯因：${reason}${fbText ? `（${fbText}）` : ""}｜參考答案：${ansHint}`, true);
            persistSave();
            updateHud();
        }
        focusInputSafe();
    }

    function handleEnemyReached(ent) {
        if (ent.problem && ent.problem.isTutorial) {
            finishTutorial("🎓 教學時間到！正式開始第 1 波！");
            return;
        }
        if (ent.isRescue) {
            scene3d.killEnemy(ent.enemy);
            activeEntities = activeEntities.filter((e) => e.id !== ent.id);
            autoLockNearest();
            spawnFromQueue();
            return;
        }
        const fId = ent.problem.flavour;
        const step = ent.problem.steps[ent.stepIdx];
        runStats.attempts++;
        runStats.timeouts = (runStats.timeouts || 0) + 1;
        const rf = runStats.byFlavour[fId] || (runStats.byFlavour[fId] = { ok: 0, att: 0, graze: 0, timeout: 0 });
        rf.att++;
        rf.timeout = (rf.timeout || 0) + 1;
        save.totalAttempts++;
        save.flavourStats[fId] = save.flavourStats[fId] || { ok: 0, att: 0, graze: 0 };
        save.flavourStats[fId].att++;
        recordErrorReason("超時未作答");

        hp = Math.max(0, hp - 1);
        combo = 0;
        if (!runStats.mistakes.some((m) => m.id === ent.problem.id)) {
            runStats.mistakes.push(ent.problem);
        }
        SFX.playerHurt();
        scene3d.triggerShake(0.45);
        flashScreen("hit-red");
        showFxPop("💔 -1 HP！", "hurt", ent);
        showBanner(`⏰ 超時未作答！參考答案：${getStepDisplayAnswer(step)}（已自動加入錯題本）`, true);
        scene3d.knockbackEnemy(ent.enemy, 16);
        persistSave();
        updateHud();
        if (hp <= 0) finishRun(false);
    }

    function activateBulletTime() {
        if (fever < 100 || bulletTimeLeft > 0 || !playing || paused) return;
        fever = 0;
        bulletTimeLeft = 6.5;
        SFX.bulletTime();
        $("bullet-vignette").classList.add("on");
        showFxPop("⚡ 子彈時間！分數 2×", "crit", null);
        updateHud();
        focusInputSafe();
    }

    function updateHud() {
        $("hearts-row").textContent = "❤️".repeat(hp) + "🖤".repeat(Math.max(0, maxHp - hp));
        $("hud-score").textContent = score.toLocaleString();
        const cEl = $("hud-combo");
        if (combo >= 2) {
            cEl.textContent = `🔥 x${combo}`;
            cEl.classList.remove("hidden");
        } else {
            cEl.classList.add("hidden");
        }
        $("fever-fill").style.width = (bulletTimeLeft > 0 ? (bulletTimeLeft / 6.5) * 100 : fever) + "%";
        const fb = $("btn-bullet-time");
        if (bulletTimeLeft > 0) {
            fb.textContent = `⚡ ${bulletTimeLeft.toFixed(1)}s`;
            fb.disabled = true;
        } else {
            fb.textContent = "⚡ 子彈時間";
            fb.disabled = fever < 100;
        }
        $("btn-hud-lang").textContent = lang === "zh" ? "🌐 繁" : (lang === "en" ? "🌐 EN" : "🌐 雙");
        const spBtn = $("btn-hud-speed");
        if (spBtn && SPEED_PRESETS[speedKey]) spBtn.textContent = SPEED_PRESETS[speedKey].label;
        const timerEl = $("hud-timer");
        if (timerEl) {
            if (runTimeLeft > 0) {
                timerEl.classList.remove("hidden");
                timerEl.textContent = formatTimer(runTimeLeft);
            } else {
                timerEl.classList.add("hidden");
            }
        }
    }

    // ------------------------------------------------------------------
    // 結算與雲端同步
    // ------------------------------------------------------------------
    function finishRun(cleared) {
        playing = false;
        paused = false;
        tutorialActive = false;
        runTimeLeft = 0;
        bulletTimeLeft = 0;
        $("bullet-vignette").classList.remove("on");
        $("typing-console").classList.add("hidden");
        $("hud").classList.add("hidden");
        if ($("hud-timer")) $("hud-timer").classList.add("hidden");
        $("target-layer").innerHTML = "";
        $("boss-hud").classList.add("hidden");

        if (cleared) SFX.stageClear();
        else SFX.gameOver();
        if (SFX.duckBGM) SFX.duckBGM(true);

        const acc = runStats.attempts > 0 ? Math.round((runStats.correct / runStats.attempts) * 100) : 0;
        const avgSec = runStats.correct > 0 ? (runStats.totalMs / runStats.correct / 1000).toFixed(1) + "s" : "-";
        const actuallySolved = runStats.correct > 0 && score > 0;
        const hintCount = runStats.hintUsedCount || 0;
        let rank = "D";
        if (actuallySolved) {
            if (cleared && acc >= 90 && hintCount === 0) rank = "S";
            else if (cleared && acc >= 75) rank = "A";
            else if (cleared && acc >= 55) rank = "B";
            else rank = "C";
        }

        if (mode === "arcade" && curStageKey !== "revenge" && curStageKey !== "teacher_custom") {
            const prev = (save.bestScores && save.bestScores[curStageKey]) || 0;
            if (score > prev) save.bestScores[curStageKey] = score;
            if (score > (save.bestArcadeScore || 0)) save.bestArcadeScore = score;
        }
        persistSave();

        if (cleared && !actuallySolved) {
            $("res-badge").textContent = "PRACTICE END";
            $("res-title").textContent = "特訓結束（尚未自行答對題目）";
        } else {
            $("res-badge").textContent = cleared ? "STAGE CLEAR" : "DEFENSE BREACHED";
            $("res-title").textContent = cleared ? "防線大勝利！" : "防線失守，再接再厲！";
        }
        $("btn-play-again").textContent = curStageKey === "revenge" ? "🔄 返回原關再戰" : "🔄 再戰一場";
        const rankEl = $("res-rank");
        rankEl.textContent = rank;
        rankEl.classList.toggle("rank-d", rank === "D");
        $("res-score").textContent = score.toLocaleString();
        $("res-acc").textContent = acc + "%";
        $("res-combo").textContent = maxCombo;
        $("res-graze").textContent = runStats.graze1M;
        $("res-speed").textContent = avgSec;

        // 錯因與提示統計
        const errWrap = $("res-error-wrap");
        const errSum = $("res-error-summary");
        if (errWrap && errSum) {
            errSum.innerHTML = "";
            const entries = Object.entries(runStats.errorReasons || {}).sort((a, b) => b[1] - a[1]);
            entries.forEach(([reason, cnt]) => {
                const chip = document.createElement("span");
                chip.className = "err-chip";
                chip.textContent = `${reason} ×${cnt}`;
                errSum.appendChild(chip);
            });
            if (hintCount > 0) {
                const hChip = document.createElement("span");
                hChip.className = "err-chip hint";
                hChip.textContent = `💡 使用提示：${hintCount} 題（不計制霸）`;
                errSum.appendChild(hChip);
            }
            errWrap.classList.toggle("hidden", entries.length === 0 && hintCount === 0);
        }

        // 作業完成碼（免登入可截圖交功課）
        const codeInfo = buildCompletionCode(cleared, acc, rank);
        lastCompletionCode = codeInfo.code;
        const codeEl = $("res-completion-code");
        const metaEl = $("res-code-meta");
        if (codeEl) codeEl.textContent = codeInfo.code;
        if (metaEl) {
            const spdLabel = (SPEED_PRESETS[speedKey] && SPEED_PRESETS[speedKey].label) || speedKey;
            metaEl.textContent = `${codeInfo.ymd}｜${mode === "practice" ? "特訓" : "街機"}｜${spdLabel}｜分數 ${score.toLocaleString()}｜答對 ${runStats.correct}/${runStats.attempts}`;
        }
        const copyBtn = $("btn-copy-code");
        if (copyBtn) copyBtn.textContent = "📋 複製完成碼";

        const bd = $("res-breakdown");
        bd.innerHTML = "";
        FLAVOURS.forEach((f) => {
            const st = runStats.byFlavour[f.id];
            if (!st || st.att === 0) return;
            const pct = Math.round((st.ok / st.att) * 100);
            const row = document.createElement("div");
            row.className = "rb-row";
            const toTxt = st.timeout ? ` · ${st.timeout}超時` : "";
            row.innerHTML = `<span>${f.icon} ${f.zh}</span><div class="rb-track"><div class="rb-fill" style="width:${pct}%;background:${pct >= 75 ? "#34d399" : (pct >= 50 ? "#fbbf24" : "#f43f8e")};"></div></div><span style="text-align:right;">${pct}% · ${st.graze}傷${toTxt}</span>`;
            bd.appendChild(row);
        });
        if (!bd.children.length) {
            const empty = document.createElement("div");
            empty.className = "sub-copy";
            empty.textContent = "本場尚未完成任何題目作答（建議先試「快速開始」或「慢速特訓」）。";
            bd.appendChild(empty);
        }

        const revBtn = $("btn-revenge");
        if (runStats.mistakes.length > 0) {
            revBtn.classList.remove("hidden");
            revBtn.textContent = `🔁 錯題復仇戰 (${runStats.mistakes.length})`;
            revengeQueue = runStats.mistakes.slice();
        } else {
            revBtn.classList.add("hidden");
        }

        $("result-modal").classList.remove("hidden");
        syncCloudSave();
    }

    function syncCloudSave() {
        const statusEl = $("res-cloud-status");
        if (window.MATH8_INVITE_TESTER) {
            statusEl.textContent = "🔑 封測邀請模式（進度僅存本機）";
            return;
        }
        const session = window.MathslandAuth && MathslandAuth.getSession ? MathslandAuth.getSession() : null;
        const ep = window.MATHSLAND_AUTH_CONFIG && window.MATHSLAND_AUTH_CONFIG.logEndpoint;
        if (!session || session.type !== "tcss" || !ep) {
            statusEl.textContent = "💾 已儲存至本機（登入校內帳號可同步雲端）";
            return;
        }
        statusEl.textContent = "☁️ 正在同步至雲端…";
        fetch(ep, {
            method: "POST",
            headers: { "Content-Type": "text/plain" },
            body: JSON.stringify({
                action: "math8_save",
                email: session.email,
                name: session.name || session.email,
                cls: session.cls || "",
                bestArcadeScore: save.bestArcadeScore || 0,
                bookletDoneCount: Object.keys(save.bookletDone || {}).length,
                totalGraze1M: save.totalGraze1M || 0,
                totalCorrect: save.totalCorrect || 0,
                totalAttempts: save.totalAttempts || 0,
                saveJson: JSON.stringify({
                    bestScores: save.bestScores,
                    bookletDone: save.bookletDone,
                    flavourStats: save.flavourStats
                })
            })
        }).then((r) => r.json()).then((data) => {
            if (data && data.ok) {
                const t = new Date();
                const hh = String(t.getHours()).padStart(2, "0");
                const mm = String(t.getMinutes()).padStart(2, "0");
                statusEl.textContent = `☁️ 雲端已同步 ${hh}:${mm}`;
            } else {
                statusEl.textContent = "💾 本機已保存（雲端待同步）";
            }
        }).catch(() => {
            statusEl.textContent = "💾 本機已保存（雲端暫時無法連線）";
        });
    }

    function openLeaderboard() {
        $("leaderboard-modal").classList.remove("hidden");
        const body = $("lb-body");
        body.innerHTML = `<div class="sub-copy">正在讀取全校排行榜…</div>`;
        const ep = window.MATHSLAND_AUTH_CONFIG && window.MATHSLAND_AUTH_CONFIG.logEndpoint;
        if (!ep) {
            body.innerHTML = `<div class="sub-copy">尚未設定雲端端點。</div>`;
            return;
        }
        fetch(ep + "?action=math8_leaderboard")
            .then((r) => r.json())
            .then((data) => {
                const rows = (data && data.rows) || [];
                if (!rows.length) {
                    body.innerHTML = `<div class="sub-copy">暫時未有街機紀錄，快搶第一名！</div>`;
                    return;
                }
                body.innerHTML = `<div class="lb-row head"><span>#</span><span>學生</span><span>班別</span><span>最高分</span><span>原書題</span></div>` +
                    rows.map((r, i) => `<div class="lb-row"><span class="lb-rank">${i + 1}</span><span>${Render.escapeHtml(r.name)}</span><span>${Render.escapeHtml(r.cls || "-")}</span><span style="color:#fef08a;font-weight:800;">${Number(r.bestArcadeScore || 0).toLocaleString()}</span><span>${r.bookletDoneCount || 0}/77</span></div>`).join("");
            })
            .catch(() => {
                body.innerHTML = `<div class="sub-copy">讀取排行榜失敗（可能尚未部署新版 GAS）。</div>`;
            });
    }

    // ------------------------------------------------------------------
    // 輸入、小鍵盤、解答彈窗
    // ------------------------------------------------------------------
    function insertText(txt) {
        const el = $("math-input");
        const start = el.selectionStart != null ? el.selectionStart : el.value.length;
        const end = el.selectionEnd != null ? el.selectionEnd : el.value.length;
        el.value = el.value.slice(0, start) + txt + el.value.slice(end);
        const pos = start + txt.length;
        try { el.setSelectionRange(pos, pos); } catch (_) {}
        SFX.keyClick();
        updatePreview();
        focusInputSafe();
    }

    function updatePreview() {
        const ent = getLockedEntity();
        const type = ent ? ent.problem.steps[ent.stepIdx].answerType : "";
        $("math-preview").innerHTML = Render.renderInputPreview($("math-input").value, type);
    }

    function syncPadVisibility() {
        $("math-keypad").classList.toggle("hidden", !padOpen);
        $("math-input").setAttribute("inputmode", padOpen ? "none" : "text");
    }

    function focusInputSafe() {
        if (!playing || paused) return;
        const el = $("math-input");
        if (document.activeElement !== el) {
            try { el.focus({ preventScroll: true }); } catch (_) {}
        }
    }

    function renderSolutionTier(ent) {
        const step = ent.problem.steps[ent.stepIdx];
        const dispAns = step.displayAnswer || (Array.isArray(step.answer) ? step.answer.join(", ") : String(step.answer));
        const rawSol = String(ent.problem.solutionZh || "");
        const lines = rawSol.split(/\n+/).map((s) => s.trim()).filter(Boolean);
        const lv = ent.hintLevel || 1;
        $("sol-prompt").innerHTML = formatPromptText(step);
        const badge = lv === 1 ? "提示第 1/3 級：第一步（此題不計制霸）" : lv === 2 ? "提示第 2/3 級：關鍵一步（此題不計制霸）" : "提示第 3/3 級：完整解答（此題不計制霸）";
        $("sol-ans").innerHTML = lv >= 3
            ? `<div><small>${badge}</small></div>參考答案：${Render.renderInputPreview(dispAns, step.answerType)}`
            : `<div><small>${badge}</small></div><em>提示中尚未顯示最終答案，可按下方「下一級提示」查看。</em>`;
        const shown = lv === 1 ? (lines.slice(0, 1).join("\n") || "先辨認題型，抽出第一步。") : lv === 2 ? (lines.slice(0, Math.max(2, Math.ceil(lines.length * 0.5))).join("\n") || rawSol) : rawSol;
        $("sol-body").innerHTML = Render.renderSolution ? Render.renderSolution(shown) : Render.escapeHtml(shown);
        const nextBtn = $("btn-sol-fill");
        if (nextBtn) {
            if (lv < 3) {
                nextBtn.textContent = `💡 下一級提示 (${lv + 1}/3)`;
                nextBtn.dataset.mode = "next";
            } else {
                nextBtn.textContent = "✍️ 填入答案（+0）";
                nextBtn.dataset.mode = "fill";
            }
        }
    }

    function openSolutionModal() {
        const ent = getLockedEntity();
        if (!ent) return;
        paused = true;
        if (SFX.duckBGM) SFX.duckBGM(true);
        if (!ent.hintLevel) ent.hintLevel = 1;
        if (!ent.hintCounted && runStats) {
            ent.hintCounted = true;
            runStats.hintUsedCount = (runStats.hintUsedCount || 0) + 1;
        }
        renderSolutionTier(ent);
        $("solution-modal").classList.remove("hidden");
    }

    function closeSolutionModal() {
        $("solution-modal").classList.add("hidden");
        paused = false;
        if (SFX.duckBGM) SFX.duckBGM(false);
        focusInputSafe();
    }

    function handleEscapeKey(e) {
        if (!$("solution-modal").classList.contains("hidden")) {
            e.preventDefault();
            closeSolutionModal();
            return true;
        }
        if (!$("leaderboard-modal").classList.contains("hidden")) {
            e.preventDefault();
            $("leaderboard-modal").classList.add("hidden");
            return true;
        }
        if (playing) {
            e.preventDefault();
            togglePause();
            return true;
        }
        return false;
    }

    // ------------------------------------------------------------------
    // 主循環
    // ------------------------------------------------------------------
    function tick(ts) {
        requestAnimationFrame(tick);
        if (!lastTs) lastTs = ts;
        const dt = Math.min(0.05, (ts - lastTs) / 1000);
        lastTs = ts;

        if (!scene3d) return;

        let timeScale = (SPEED_PRESETS[speedKey] ? SPEED_PRESETS[speedKey].mult : 1.0);
        if (bulletTimeLeft > 0 && playing && !paused) {
            bulletTimeLeft = Math.max(0, bulletTimeLeft - dt);
            timeScale = 0.28;
            if (bulletTimeLeft === 0) $("bullet-vignette").classList.remove("on");
            updateHud();
        } else if (playing && !paused && performance.now() - lastTypeAt < 2500) {
            // 輸入計算期間自動溫和減速 35%，唔會打字途中被衝撞
            timeScale *= 0.65;
        }

        const reached = scene3d.update(dt, {
            timeScale,
            unfocusedScale: 0.38,
            scrolling: playing && !paused,
            paused: !playing || paused,
            practice: mode === "practice",
            stopZ: mode === "practice" ? -4.5 : 0.6,
            lockedId
        });

        if (playing && !paused) {
            // 老師任務模式限時倒數
            if (runTimeLeft > 0) {
                runTimeLeft = Math.max(0, runTimeLeft - dt);
                const timerEl = $("hud-timer");
                if (timerEl) {
                    timerEl.classList.remove("hidden");
                    timerEl.textContent = formatTimer(runTimeLeft);
                }
                if (runTimeLeft <= 0) {
                    finishRun(true);
                    return;
                }
            }

            // 30 秒新手教學魔物倒數
            const tutEnt = activeEntities.find((a) => a.problem && a.problem.isTutorial && !a.enemy.dead);
            if (tutEnt) {
                tutEnt.tutTimeLeft = Math.max(0, (tutEnt.tutTimeLeft || 0) - dt);
                refreshEnemyCard(tutEnt);
                if (tutEnt.tutTimeLeft <= 0) {
                    finishTutorial("🎓 教學時間到！正式開始第 1 波！");
                    return;
                }
            }

            if (reached.length) {
                reached.forEach((eObj) => {
                    const ent = activeEntities.find((a) => a.enemy === eObj);
                    if (ent) handleEnemyReached(ent);
                });
            }

            // 更新所有浮動題目卡位置（按實際卡片闊度 clamp，並在多怪接近時垂直錯開防疊）
            const consoleTop = $("typing-console").getBoundingClientRect().top || (window.innerHeight - 220);
            const visibleCards = [];
            activeEntities.forEach((ent) => {
                if (ent.enemy.dead || !ent.enemy.cardEl) return;
                const sp = scene3d.getScreenPos(ent.enemy);
                const el = ent.enemy.cardEl;
                if (!sp.visible) {
                    el.style.display = "none";
                    return;
                }
                el.style.display = "block";
                const cardW = el.offsetWidth || (ent.enemy.tier === "boss" ? 360 : 260);
                const halfW = Math.min(window.innerWidth * 0.47, cardW * 0.5 + 10);
                const safeX = Math.max(halfW, Math.min(window.innerWidth - halfW, sp.x));
                const safeY = Math.max(110, Math.min(consoleTop - 22, sp.y));
                visibleCards.push({ ent, el, halfW, x: safeX, y: safeY });
            });
            visibleCards.sort((a, b) => (a.ent.id === lockedId ? -1 : (b.ent.id === lockedId ? 1 : (b.ent.enemy.root.position.z - a.ent.enemy.root.position.z))));
            const placed = [];
            visibleCards.forEach((c) => {
                let y = c.y;
                for (let pi = 0; pi < placed.length; pi++) {
                    const p = placed[pi];
                    if (Math.abs(c.x - p.x) < (c.halfW + p.halfW - 8) && Math.abs(y - p.y) < 84) {
                        y = Math.max(96, p.y - 88);
                    }
                }
                placed.push({ x: c.x, y, halfW: c.halfW });
                c.el.style.left = c.x + "px";
                c.el.style.top = y + "px";
                c.el.style.zIndex = c.ent.id === lockedId ? "12" : "6";
                const distEl = c.el.querySelector(".ec-dist");
                if (distEl) distEl.textContent = Math.max(0, Math.round(-c.ent.enemy.root.position.z)) + "m";
                c.el.classList.toggle("danger", !c.ent.isRescue && mode === "arcade" && c.ent.enemy.root.position.z > -5.5);
            });

            // 波次推進（教學期間唔推進第 1 波）
            spawnCooldown -= dt;
            if (!tutorialActive && spawnCooldown <= 0 && activeEntities.filter((a) => !a.enemy.dead).length === 0) {
                if (waveQueue.length > 0) {
                    spawnFromQueue();
                } else {
                    waveIdx++;
                    loadNextWave();
                }
            }
        }
    }

    // ------------------------------------------------------------------
    // 初始化與事件綁定
    // ------------------------------------------------------------------
    function bindEvents() {
        $("mode-seg").addEventListener("click", (e) => {
            const b = e.target.closest(".seg-btn");
            if (!b) return;
            mode = b.dataset.mode;
            $("mode-seg").querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
        });
        const spdSeg = $("speed-seg");
        if (spdSeg) {
            spdSeg.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x.dataset.speed === speedKey));
            spdSeg.addEventListener("click", (e) => {
                const b = e.target.closest(".seg-btn");
                if (!b || !SPEED_PRESETS[b.dataset.speed]) return;
                speedKey = b.dataset.speed;
                try { localStorage.setItem("math8_speed", speedKey); } catch (_) {}
                spdSeg.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
                updateHud();
            });
        }
        $("btn-hud-speed").addEventListener("click", () => {
            const idx = SPEED_ORDER.indexOf(speedKey);
            speedKey = SPEED_ORDER[(idx + 1) % SPEED_ORDER.length];
            try { localStorage.setItem("math8_speed", speedKey); } catch (_) {}
            if (spdSeg) spdSeg.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x.dataset.speed === speedKey));
            updateHud();
        });
        $("source-seg").addEventListener("click", (e) => {
            const b = e.target.closest(".seg-btn");
            if (!b) return;
            source = b.dataset.source;
            $("source-seg").querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
        });
        $("lang-seg").addEventListener("click", (e) => {
            const b = e.target.closest(".seg-btn");
            if (!b) return;
            lang = b.dataset.lang;
            $("lang-seg").querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
        });
        document.querySelectorAll(".stage-card").forEach((c) => {
            c.addEventListener("click", () => startStage(c.dataset.stage));
        });

        $("math-input").addEventListener("input", () => {
            lastTypeAt = performance.now();
            SFX.keyClick();
            updatePreview();
        });
        $("math-input").addEventListener("keydown", (e) => {
            if (e.key === "Enter") { e.preventDefault(); submitAnswer(); }
            else if (e.key === "Tab") { e.preventDefault(); cycleTarget(); }
            else if (e.key === " " && !$("math-input").value.trim() && fever >= 100) { e.preventDefault(); activateBulletTime(); }
            else if (e.key === "Escape") { handleEscapeKey(e); }
        });

        window.addEventListener("keydown", (e) => {
            if (e.key === "Escape") { handleEscapeKey(e); return; }
            if (!playing || paused) return;
            if (document.activeElement === $("math-input")) return;
            if (e.key === "Tab") { e.preventDefault(); cycleTarget(); return; }
            if (e.key === " " && fever >= 100) { e.preventDefault(); activateBulletTime(); return; }
            if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
                focusInputSafe();
            }
        });

        $("btn-fire").addEventListener("click", submitAnswer);
        $("btn-bullet-time").addEventListener("click", activateBulletTime);
        $("btn-toggle-pad").addEventListener("click", () => {
            padOpen = !padOpen;
            syncPadVisibility();
            if (!padOpen) focusInputSafe();
        });
        $("math-keypad").addEventListener("click", (e) => {
            const k = e.target.closest(".kp-key");
            if (!k || (!k.dataset.ins && !k.dataset.act)) return;
            lastTypeAt = performance.now();
            if (k.dataset.ins) insertText(k.dataset.ins);
            else if (k.dataset.act === "back") {
                const el = $("math-input");
                el.value = el.value.slice(0, -1);
                SFX.keyClick();
                updatePreview();
            } else if (k.dataset.act === "clear") {
                $("math-input").value = "";
                SFX.keyClick();
                updatePreview();
            }
        });

        $("btn-hud-lang").addEventListener("click", () => {
            lang = lang === "zh" ? "en" : (lang === "en" ? "bi" : "zh");
            updateHud();
            updateConsoleForLocked();
            activeEntities.forEach((e) => refreshEnemyCard(e));
        });
        const bgmBtn = $("btn-hud-bgm");
        if (bgmBtn && SFX.toggleBGM) {
            const syncBgmBtn = () => { bgmBtn.textContent = SFX.isBgmMuted() ? "🎵關" : "🎵"; };
            syncBgmBtn();
            bgmBtn.addEventListener("click", () => {
                SFX.toggleBGM();
                syncBgmBtn();
            });
        }
        $("btn-hud-mute").addEventListener("click", () => {
            const m = SFX.toggleMute();
            $("btn-hud-mute").textContent = m ? "🔇" : "🔊";
        });
        $("btn-hud-mute").textContent = SFX.isMuted() ? "🔇" : "🔊";

        $("btn-hud-pause").addEventListener("click", togglePause);
        $("btn-resume").addEventListener("click", togglePause);
        $("btn-restart").addEventListener("click", () => { $("pause-modal").classList.add("hidden"); startStage(curStageKey); });
        $("btn-quit").addEventListener("click", returnToLobby);

        $("btn-show-sol").addEventListener("click", openSolutionModal);
        $("btn-sol-close").addEventListener("click", closeSolutionModal);
        $("btn-sol-fill").addEventListener("click", () => {
            const ent = getLockedEntity();
            if (!ent) return;
            if ((ent.hintLevel || 1) < 3) {
                ent.hintLevel = (ent.hintLevel || 1) + 1;
                renderSolutionTier(ent);
                return;
            }
            const step = ent.problem.steps[ent.stepIdx];
            ent.autoFilled = true;
            $("math-input").value = Array.isArray(step.answer) ? step.answer.join(", ") : String(step.answer);
            updatePreview();
            closeSolutionModal();
        });
        $("btn-skip-q").addEventListener("click", () => {
            const ent = getLockedEntity();
            if (!ent) return;
            if (runStats) runStats.skipped = (runStats.skipped || 0) + 1;
            scene3d.killEnemy(ent.enemy);
            activeEntities = activeEntities.filter((e) => e.id !== ent.id);
            $("math-input").value = "";
            autoLockNearest();
            spawnFromQueue();
        });

        $("btn-revenge").addEventListener("click", () => startStage("revenge"));
        $("btn-play-again").addEventListener("click", () => startStage(curStageKey === "revenge" ? (lastNormalStageKey || "stage1_5") : curStageKey));
        $("btn-back-lobby").addEventListener("click", returnToLobby);
        $("btn-open-leaderboard").addEventListener("click", openLeaderboard);
        $("btn-lb-close").addEventListener("click", () => $("leaderboard-modal").classList.add("hidden"));

        const qsBtn = $("btn-quick-start");
        if (qsBtn) {
            qsBtn.addEventListener("click", () => {
                if (!assetsReady) return;
                mode = "arcade";
                speedKey = "slow";
                const mSeg = $("mode-seg");
                if (mSeg) mSeg.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x.dataset.mode === mode));
                if (spdSeg) spdSeg.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x.dataset.speed === speedKey));
                startStage("stage1_5");
            });
        }
        const tsBtn = $("btn-teacher-start");
        if (tsBtn) {
            tsBtn.addEventListener("click", () => {
                if (!assetsReady || !teacherConfig) return;
                mode = teacherConfig.mode || mode;
                speedKey = teacherConfig.speed || speedKey;
                startStage("teacher_custom");
            });
        }
        const copyBtn = $("btn-copy-code");
        if (copyBtn) {
            copyBtn.addEventListener("click", () => {
                const text = lastCompletionCode || ($("res-completion-code") && $("res-completion-code").textContent) || "";
                if (!text) return;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(text).then(() => {
                        copyBtn.textContent = "✅ 已複製完成碼！";
                    }).catch(() => {
                        copyBtn.textContent = "✅ 請截圖保存";
                    });
                } else {
                    copyBtn.textContent = "✅ 請截圖保存";
                }
            });
        }
        ["btn-opt-font", "btn-pause-font"].forEach((id) => {
            const el = $(id);
            if (el) el.addEventListener("click", toggleLargeFont);
        });
        ["btn-opt-cb", "btn-pause-cb"].forEach((id) => {
            const el = $(id);
            if (el) el.addEventListener("click", toggleColorblind);
        });
        ["vol-slider", "pause-vol-slider"].forEach((id) => {
            const el = $(id);
            if (el) el.addEventListener("input", () => setMasterVolumePct(el.value));
        });
    }

    function togglePause() {
        if (!playing) return;
        paused = !paused;
        $("pause-modal").classList.toggle("hidden", !paused);
        if (SFX.duckBGM) SFX.duckBGM(paused);
        if (!paused) focusInputSafe();
    }

    function returnToLobby() {
        playing = false;
        paused = false;
        tutorialActive = false;
        runTimeLeft = 0;
        bulletTimeLeft = 0;
        clearActive();
        resetTransientUI();
        if (SFX.stopBGM) SFX.stopBGM();
        $("pause-modal").classList.add("hidden");
        $("result-modal").classList.add("hidden");
        $("hud").classList.add("hidden");
        $("hud-timer").classList.add("hidden");
        $("typing-console").classList.add("hidden");
        $("title-overlay").classList.remove("hidden");
        renderLobby();
    }

    async function init() {
        initA11yPrefs();
        parseTeacherParams();
        bindEvents();
        renderLobby();
        requestAnimationFrame(tick);

        if (window.MATH8_GATE_READY) {
            const gate = await window.MATH8_GATE_READY;
            if (!gate || !gate.ok) return;
        }
        renderLobby();

        scene3d = M8.createScene3D($("gl"));
        await scene3d.preloadModels((ratio) => {
            $("load-fill").style.width = Math.max(8, Math.round(ratio * 100)) + "%";
            $("load-text").textContent = `載入 3D 魔物模型中… ${Math.round(ratio * 100)}%`;
        });
        assetsReady = true;
        $("load-area").classList.add("hidden");
        renderLobby();
    }

    init();
})();
