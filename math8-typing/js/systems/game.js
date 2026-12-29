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
        slow:   { key: "slow",   mult: 0.65, label: "🐢 慢速" },
        normal: { key: "normal", mult: 1.25, label: "⚖️ 標準" },
        fast:   { key: "fast",   mult: 2.75, label: "⚡ 急速" }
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
    let teacherAnsweredCount = 0;
    let runTimeLeft = 0;
    let timeoutPendingEnt = null;
    let lastResultCleared = false;
    let lastResultAcc = 0;
    let lastResultRank = "D";
    let tutorialActive = false;
    let lastCompletionCode = "";
    let lastTemplateKeys = [];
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

    function fnv1a48(str) {
        let h1 = 0x811c9dc5;
        let h2 = 0x9e3779b1;
        for (let i = 0; i < str.length; i++) {
            const ch = str.charCodeAt(i);
            h1 ^= ch;
            h1 = Math.imul(h1, 0x01000193) >>> 0;
            h2 ^= (ch + i * 31) & 0xff;
            h2 = Math.imul(h2, 0x01000193) >>> 0;
        }
        const p1 = ((h1 ^ (h1 >>> 16)) >>> 0).toString(16).toUpperCase().padStart(8, "0").slice(-8);
        const p2 = (((h2 ^ (h2 >>> 13)) >>> 0) & 0xffff).toString(16).toUpperCase().padStart(4, "0");
        return p1 + p2; // 12-hex-char unsigned 48-bit checksum
    }

    function signTeacherPayload(flavoursArr, speed, count, limit, mVal) {
        const fKey = (flavoursArr || []).slice().sort().join(",");
        return fnv1a48(`M8TLOCK|${fKey}|${speed}|${count}|${limit}|${mVal}|v2`).slice(0, 8);
    }

    function buildSignedTeacherUrl(flavoursArr, speed, count, limit, mVal) {
        const fList = (flavoursArr && flavoursArr.length ? flavoursArr : FLAVOURS.map((f) => f.id));
        const fNums = fList.map((id) => flavourById(id).num).sort((a, b) => a - b);
        const sig = signTeacherPayload(fList, speed, count, limit, mVal);
        const qs = new URLSearchParams();
        qs.set("teacher", "1");
        qs.set("flavours", fNums.join(","));
        qs.set("speed", speed);
        qs.set("count", String(count));
        if (limit > 0) qs.set("limit", String(limit));
        qs.set("mode", mVal);
        qs.set("sig", sig);
        const base = window.location.origin + window.location.pathname;
        return `${base}?${qs.toString()}`;
    }

    function isTeacherLocked() {
        return Boolean(teacherConfig || curStageKey === "teacher_custom");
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
            const rawSig = (params.get("sig") || "").toUpperCase().trim();

            const mappedSpeed = rawSpeed === "relaxed" ? "slow" : rawSpeed;
            const hasTeacherSignal = Boolean(rawFlav || rawCount || rawLimit || rawSig || rawTeacher === "1" || rawTeacher === "true");

            // 若本分頁已有已啟動之教師鎖定任務，防止 URL 改 speed=slow 繞過
            let activeLock = null;
            try {
                const rawLock = sessionStorage.getItem("math8_active_teacher_lock");
                if (rawLock) activeLock = JSON.parse(rawLock);
            } catch (_) {}

            if (!hasTeacherSignal) {
                if (mappedSpeed && SPEED_PRESETS[mappedSpeed] && !activeLock) {
                    speedKey = mappedSpeed;
                }
                if ((rawMode === "arcade" || rawMode === "practice") && !activeLock) {
                    mode = rawMode;
                }
                teacherConfig = activeLock || null;
                if (teacherConfig) {
                    speedKey = teacherConfig.speed || "normal";
                    mode = teacherConfig.mode || "arcade";
                }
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
            const resolvedFlavours = flavIds.length ? flavIds : FLAVOURS.map((f) => f.id);
            const parsedCount = rawCount != null && rawCount !== "" ? Math.max(1, Math.min(77, Math.floor(Number(rawCount) || 10))) : 10;
            const parsedLimit = rawLimit != null && rawLimit !== "" ? Math.max(15, Math.min(3600, Math.floor(Number(rawLimit) || 0))) : 0;
            let resolvedSpeed = (mappedSpeed && SPEED_PRESETS[mappedSpeed]) ? mappedSpeed : "normal";
            let resolvedMode = (rawMode === "arcade" || rawMode === "practice") ? rawMode : "arcade";
            let tampered = false;
            let lockWarning = "";

            if (rawSig) {
                const expected = signTeacherPayload(resolvedFlavours, resolvedSpeed, parsedCount, parsedLimit, resolvedMode);
                if (rawSig !== expected) {
                    tampered = true;
                    resolvedSpeed = activeLock ? (activeLock.speed || "normal") : "normal";
                    resolvedMode = activeLock ? (activeLock.mode || "arcade") : "arcade";
                    lockWarning = "⚠️ 偵測到連結參數被修改，簽名不符，已鎖定任務設定（無法降速）";
                }
            } else if (activeLock && (resolvedSpeed !== activeLock.speed || resolvedMode !== activeLock.mode)) {
                tampered = true;
                resolvedSpeed = activeLock.speed || "normal";
                resolvedMode = activeLock.mode || "arcade";
                lockWarning = "⚠️ 教師任務進行中，已拒絕未簽名的速度／模式更改";
            }

            speedKey = resolvedSpeed;
            mode = resolvedMode;
            teacherConfig = {
                flavours: resolvedFlavours,
                speed: resolvedSpeed,
                count: parsedCount,
                limit: parsedLimit,
                mode: resolvedMode,
                sig: rawSig || signTeacherPayload(resolvedFlavours, resolvedSpeed, parsedCount, parsedLimit, resolvedMode),
                signed: Boolean(rawSig && !tampered),
                tampered,
                lockWarning
            };
        } catch (_) {
            teacherConfig = null;
        }
    }

    function applyTeacherLockUI() {
        const locked = isTeacherLocked();
        const mSeg = $("mode-seg");
        if (mSeg) {
            mSeg.querySelectorAll(".seg-btn").forEach((x) => {
                x.disabled = locked;
                x.classList.toggle("locked", locked);
                x.classList.toggle("active", x.dataset.mode === mode);
            });
        }
        const sSeg = $("speed-seg");
        if (sSeg) {
            sSeg.querySelectorAll(".seg-btn").forEach((x) => {
                x.disabled = locked;
                x.classList.toggle("locked", locked);
                x.classList.toggle("active", x.dataset.speed === speedKey);
            });
        }
        const spBtn = $("btn-hud-speed");
        if (spBtn) {
            spBtn.disabled = locked;
            spBtn.classList.toggle("locked", locked);
            if (SPEED_PRESETS[speedKey]) {
                spBtn.textContent = (locked ? "🔒 " : "") + SPEED_PRESETS[speedKey].label;
            }
        }
    }

    function syncTeacherBanner() {
        const banner = $("teacher-banner");
        const sumEl = $("teacher-summary");
        const noteEl = $("teacher-lock-note");
        if (!banner || !sumEl) return;
        if (!teacherConfig) {
            banner.classList.add("hidden");
            if (noteEl) noteEl.classList.add("hidden");
            applyTeacherLockUI();
            return;
        }
        const fNames = teacherConfig.flavours.length === FLAVOURS.length
            ? "全 8 味"
            : teacherConfig.flavours.map((id) => flavourById(id).zh).join("、");
        const spdLabel = (SPEED_PRESETS[teacherConfig.speed] && SPEED_PRESETS[teacherConfig.speed].label) || teacherConfig.speed;
        const limitLabel = teacherConfig.limit > 0 ? `限時 ${teacherConfig.limit} 秒` : "不限時";
        const modeLabel = teacherConfig.mode === "practice" ? "特訓（不扣血）" : "街機生存";
        const sigTag = teacherConfig.signed ? "🔒 已簽名鎖定" : (teacherConfig.tampered ? "⚠️ 參數異常已保護" : "🔒 任務已鎖定");
        sumEl.textContent = `${sigTag}｜課題：${fNames}｜速度：${spdLabel}｜題數：${teacherConfig.count} 題｜${limitLabel}｜節奏：${modeLabel}`;
        if (noteEl) {
            if (teacherConfig.lockWarning) {
                noteEl.textContent = teacherConfig.lockWarning;
                noteEl.classList.remove("hidden");
            } else {
                noteEl.classList.add("hidden");
            }
        }
        banner.classList.remove("hidden");
        applyTeacherLockUI();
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

    function getResolvedStudentId() {
        const inputEl = $("res-student-id");
        const manual = inputEl ? inputEl.value.trim() : "";
        if (manual) return manual.replace(/\s+/g, "_").slice(0, 20);
        const session = window.MathslandAuth && MathslandAuth.getSession ? MathslandAuth.getSession() : null;
        if (session && session.type === "tcss") {
            const emailPrefix = String(session.email || "").split("@")[0].trim();
            if (emailPrefix) return emailPrefix.toUpperCase().slice(0, 20);
            if (session.name) return String(session.name).replace(/\s+/g, "_").slice(0, 20);
        }
        try {
            const savedSid = (localStorage.getItem("math8_student_id") || "").trim();
            if (savedSid) return savedSid.replace(/\s+/g, "_").slice(0, 20);
        } catch (_) {}
        return "";
    }

    function getResolvedStudentName() {
        const inputEl = $("res-student-id");
        const manual = inputEl ? inputEl.value.trim() : "";
        if (manual) return manual.slice(0, 24);
        const session = window.MathslandAuth && MathslandAuth.getSession ? MathslandAuth.getSession() : null;
        if (session && session.name) return String(session.name).trim().slice(0, 24);
        try {
            const savedSid = (localStorage.getItem("math8_student_id") || "").trim();
            if (savedSid) return savedSid.slice(0, 24);
        } catch (_) {}
        return "";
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
        const rawSid = getResolvedStudentId();
        const sidPart = rawSid ? rawSid.replace(/[^a-zA-Z0-9\u4e00-\u9fff_-]/g, "") : "未填學號";
        const targetTotal = curStageKey === "teacher_custom"
            ? Math.max(1, teacherRunList.length)
            : (curStageKey === "booklet_77" ? bookletRunList.length : Math.max(runStats ? runStats.attempts : 0, runStats ? runStats.correct : 0));
        const okCnt = runStats ? runStats.correct : 0;
        const core = `M8-${sidPart}-TOP${fNums}-${okCnt}of${targetTotal}-${acc}P-${rank}`;
        const sig = fnv1a48(`${core}|${score}|${mode}|${speedKey}|${ymd}|${cleared ? 1 : 0}|M8V2`);
        return { code: `${core}-${sig}`, ymd, hasRealId: Boolean(rawSid) };
    }

    function refreshCompletionCodeUI() {
        const codeInfo = buildCompletionCode(lastResultCleared, lastResultAcc, lastResultRank);
        lastCompletionCode = codeInfo.code;
        const codeEl = $("res-completion-code");
        const metaEl = $("res-code-meta");
        if (codeEl) codeEl.textContent = codeInfo.code;
        if (metaEl && runStats) {
            const spdLabel = (SPEED_PRESETS[speedKey] && SPEED_PRESETS[speedKey].label) || speedKey;
            const idNote = codeInfo.hasRealId ? "" : "｜⚠️ 請輸入真實學號／姓名";
            metaEl.textContent = `${codeInfo.ymd}｜${mode === "practice" ? "特訓" : "街機"}｜${spdLabel}｜分數 ${score.toLocaleString()}｜答對 ${runStats.correct}/${runStats.attempts}${idNote}`;
        }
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
    // 題目隊列建立（防 Boss 同模板連打）
    // ------------------------------------------------------------------
    function getProblemTemplateKey(prob) {
        if (!prob) return "";
        const idBase = String(prob.id || "").replace(/_\d+$/, "");
        const stepSig = (prob.steps || []).map((s) => `${s.answerType || ""}:${s.label || ""}`).join(",");
        return `${prob.flavour || ""}|${idBase}|${stepSig}`;
    }

    function pickProblem(flavourId, preferBoss, avoidKeys, avoidIds) {
        const bookPool = BOOKLET.filter((q) => q.flavour === flavourId);
        const bossPool = bookPool.filter((q) => q.enemyTier === "boss" || q.steps.length >= 2);
        const chosenBook = (preferBoss && bossPool.length ? bossPool : bookPool);
        const avoidK = avoidKeys || new Set();
        const avoidI = avoidIds || new Set();

        let best = null;
        for (let attempt = 0; attempt < 12; attempt++) {
            let cand = null;
            if (source === "booklet" && chosenBook.length) {
                cand = chosenBook[Math.floor(Math.random() * chosenBook.length)];
            } else if (source === "variant") {
                cand = Gen.generate(flavourId);
            } else if (Math.random() < 0.55 && chosenBook.length) {
                cand = chosenBook[Math.floor(Math.random() * chosenBook.length)];
            } else {
                cand = Gen.generate(flavourId);
            }
            best = cand;
            if (!cand) continue;
            const tk = getProblemTemplateKey(cand);
            if (!avoidI.has(cand.id) && !avoidK.has(tk)) break;
            if (attempt >= 8 && !avoidI.has(cand.id)) break;
        }
        if (best) {
            if (avoidIds) avoidIds.add(best.id);
            if (avoidKeys) avoidKeys.add(getProblemTemplateKey(best));
            lastTemplateKeys.push(getProblemTemplateKey(best));
            if (lastTemplateKeys.length > 4) lastTemplateKeys.shift();
        }
        return best;
    }

    function buildWaveQueue(stageKey, wIdx) {
        const waveAvoidKeys = new Set(lastTemplateKeys.slice(-2));
        const waveAvoidIds = new Set();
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
                label: `👩‍🏫 老師任務 (${Math.min(base.length, teacherAnsweredCount + 1)}/${base.length})`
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
                    items.push(source === "booklet" ? b[i % b.length] : (i % 2 === 0 ? b[i % b.length] : pickProblem(fid, wIdx === 2, waveAvoidKeys, waveAvoidIds)));
                }
            } else {
                for (let i = 0; i < cnt; i++) items.push(pickProblem(fid, wIdx === 2, waveAvoidKeys, waveAvoidIds));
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
            items.push(pickProblem(Math.random() < 0.5 ? "coord" : "variation", true, waveAvoidKeys, waveAvoidIds));
        } else {
            const pool = shuffle(def.flavours);
            for (let i = 0; i < w.count; i++) {
                const fid = pool[i % pool.length];
                items.push(pickProblem(fid, w.boss, waveAvoidKeys, waveAvoidIds));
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
        if ($("timeout-modal")) $("timeout-modal").classList.add("hidden");
        if ($("btn-reveal-ans")) $("btn-reveal-ans").classList.add("hidden");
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
        teacherAnsweredCount = 0;
        timeoutPendingEnt = null;
        lastTemplateKeys = [];
        if (stageKey === "teacher_custom") {
            const cfg = teacherConfig || { flavours: FLAVOURS.map((f) => f.id), count: 10, limit: 0, speed: "normal", mode: "arcade" };
            speedKey = cfg.speed || speedKey;
            mode = cfg.mode || mode;
            const pool = shuffle(cfg.flavours);
            const tAvoidK = new Set();
            const tAvoidI = new Set();
            teacherRunList = [];
            for (let i = 0; i < cfg.count; i++) {
                teacherRunList.push(pickProblem(pool[i % pool.length], false, tAvoidK, tAvoidI));
            }
            runTimeLeft = cfg.limit || 0;
            try {
                sessionStorage.setItem("math8_active_teacher_lock", JSON.stringify({
                    flavours: cfg.flavours, speed: speedKey, count: cfg.count, limit: cfg.limit || 0, mode
                }));
            } catch (_) {}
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
            totalMs: 0, mistakes: [], mistakeCounts: {}, byFlavour: {}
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

        applyTeacherLockUI();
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
        if ($("btn-reveal-ans")) {
            $("btn-reveal-ans").classList.toggle("hidden", !((ent.stepWrongCount || 0) >= 1 && !ent.revealedAnswer));
        }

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
            const wasAutoFilled = !!ent.autoFilled || !!ent.revealedAnswer;
            const stepHintLv = ent.hintLevel || 0;
            ent.autoFilled = false;
            const elapsedMs = performance.now() - ent.startedAt;
            let isCrit = false;
            let gained = 0;

            if (!wasAutoFilled) {
                runStats.totalMs += elapsedMs;
                recordStat(fId, "exact");
                combo++;
                if (combo > maxCombo) maxCombo = combo;
                isCrit = stepHintLv === 0 && (elapsedMs < 9500 || combo >= 3);
                const btMult = bulletTimeLeft > 0 ? 2 : 1;
                const comboMult = Math.min(3, 1 + Math.floor(combo / 3) * 0.25);
                const basePts = ent.enemy.tier === "boss" ? 220 : (ent.enemy.tier === "elite" ? 150 : 100);
                gained = Math.round(basePts * (isCrit ? 1.3 : 1) * comboMult * btMult);
                if (stepHintLv === 2) gained = Math.round(gained * 0.5);
                else if (stepHintLv >= 3) gained = 0;
                score += gained;
                fever = Math.min(100, fever + (isCrit ? 22 : (stepHintLv >= 2 ? 6 : 15)));
            }

            $("graze-banner").classList.add("hidden");
            if ($("btn-reveal-ans")) $("btn-reveal-ans").classList.add("hidden");
            inputEl.value = "";
            updatePreview();

            scene3d.fireBeamAt(ent.enemy, wasAutoFilled ? 0x67e8f9 : (isCrit ? 0xfef08a : 0x38e8ff), isCrit);
            flashScreen(isCrit ? "hit-gold" : "hit-cyan");

            ent.stepIdx++;
            if (ent.stepIdx >= ent.problem.steps.length) {
                // 擊倒！示範填入、睇答案或任何一級提示均不計入原書制霸
                const usedHint = !!(ent.usedHintOnProblem || stepHintLv > 0);
                if (!wasAutoFilled && !usedHint && !ent.problem.isVariant && ent.problem.id) {
                    save.bookletDone[ent.problem.id] = true;
                }
                if (curStageKey === "teacher_custom") {
                    teacherAnsweredCount++;
                    $("hud-stage").textContent = `👩‍🏫 老師任務 (${Math.min(teacherRunList.length, teacherAnsweredCount + 1)}/${teacherRunList.length})`;
                }
                if (wasAutoFilled) {
                    SFX.fire(false, 0);
                    showFxPop("📘 示範擊破 (+0)", "exact", ent);
                } else if (usedHint) {
                    SFX.fire(false, 0);
                    showFxPop(`💡 提示過關 (+${gained} · 不計制霸)`, "exact", ent);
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
                // Boss 破一個弱點：重置本小題提示/答錯狀態（但保留整題 usedHintOnProblem 標記）
                SFX.bossBreak();
                scene3d.knockbackEnemy(ent.enemy, 12);
                ent.startedAt = performance.now();
                ent.hintLevel = 0;
                ent.stepWrongCount = 0;
                ent.revealedAnswer = false;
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
            recordMistakeEntry(ent.problem);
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
            ent.stepWrongCount = (ent.stepWrongCount || 0) + 1;
            recordMistakeEntry(ent.problem);
            combo = 0;
            SFX.wrong();
            inputEl.classList.remove("shake");
            void inputEl.offsetWidth;
            inputEl.classList.add("shake");
            flashScreen("hit-red");
            const fbText = lang === "en" ? (res.feedbackEn || "") : (res.feedbackZh || "");
            if (ent.revealedAnswer) {
                showBanner(`❌ 錯因：${reason}${fbText ? `（${fbText}）` : ""}｜參考答案：${getStepDisplayAnswer(step)}`, true);
            } else {
                // P0-2：答錯先只俾診斷，唔即刻洩漏參考答案！
                showBanner(`❌ 錯因：${reason}${fbText ? `（${fbText}）` : ""}｜請再試一次（已錯 ${ent.stepWrongCount} 次，或按「👀 睇答案」扣分查看）`, true);
                if ($("btn-reveal-ans")) $("btn-reveal-ans").classList.remove("hidden");
            }
            persistSave();
            updateHud();
        }
        focusInputSafe();
    }

    function recordMistakeEntry(problem) {
        if (!runStats || !problem) return;
        const pid = problem.id || `tmp_${problem.flavour}_${problem.qNo || 0}`;
        runStats.mistakeCounts = runStats.mistakeCounts || {};
        runStats.mistakeCounts[pid] = (runStats.mistakeCounts[pid] || 0) + 1;
        if (!runStats.mistakes.some((m) => m.id === problem.id)) {
            runStats.mistakes.push(problem);
        }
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
        if (timeoutPendingEnt) return; // 已有逾時彈窗等待學生按「下一題」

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
        recordMistakeEntry(ent.problem);

        hp = Math.max(0, hp - 1);
        combo = 0;
        SFX.playerHurt();
        scene3d.triggerShake(0.45);
        flashScreen("hit-red");
        showFxPop("💔 -1 HP！", "hurt", ent);
        persistSave();
        updateHud();

        // P0-3：逾時改為暫停彈窗（顯示一句方法 + 答案 + 「下一題」掣）
        timeoutPendingEnt = ent;
        paused = true;
        if (SFX.duckBGM) SFX.duckBGM(true);
        const hints = buildStepHints(ent.problem, ent.stepIdx);
        const dispAns = getStepDisplayAnswer(step);
        if ($("to-prompt")) $("to-prompt").innerHTML = formatPromptText(step);
        if ($("to-method")) $("to-method").textContent = `💡 解題方法：${hints.l1}`;
        if ($("to-ans")) $("to-ans").innerHTML = `參考答案：${Render.renderInputPreview(dispAns, step.answerType)}`;
        if ($("btn-timeout-next")) $("btn-timeout-next").textContent = hp <= 0 ? "📊 查看結算" : "▶ 下一題";
        if ($("timeout-modal")) $("timeout-modal").classList.remove("hidden");
    }

    function confirmTimeoutNext() {
        const ent = timeoutPendingEnt;
        timeoutPendingEnt = null;
        if ($("timeout-modal")) $("timeout-modal").classList.add("hidden");
        paused = false;
        if (SFX.duckBGM) SFX.duckBGM(false);
        if (hp <= 0) {
            finishRun(false);
            return;
        }
        if (ent) {
            if (curStageKey === "teacher_custom") {
                teacherAnsweredCount++;
                $("hud-stage").textContent = `👩‍🏫 老師任務 (${Math.min(teacherRunList.length, teacherAnsweredCount + 1)}/${teacherRunList.length})`;
            }
            scene3d.killEnemy(ent.enemy);
            activeEntities = activeEntities.filter((e) => e.id !== ent.id);
        }
        $("math-input").value = "";
        updatePreview();
        autoLockNearest();
        spawnFromQueue();
        focusInputSafe();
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
        if (spBtn && SPEED_PRESETS[speedKey]) {
            spBtn.textContent = (isTeacherLocked() ? "🔒 " : "") + SPEED_PRESETS[speedKey].label;
        }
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

        // 錯題簿（按重複錯誤次數顯示）
        const mWrap = $("res-mistakes-wrap");
        const mList = $("res-mistakes-list");
        if (mWrap && mList) {
            mList.innerHTML = "";
            const mCounts = runStats.mistakeCounts || {};
            const sortedMistakes = (runStats.mistakes || []).slice().sort((a, b) => (mCounts[b.id] || 1) - (mCounts[a.id] || 1));
            sortedMistakes.forEach((m) => {
                const f = flavourById(m.flavour);
                const cnt = mCounts[m.id] || 1;
                const firstPrompt = String((m.steps && m.steps[0] && m.steps[0].promptZh) || "").replace(/\$/g, "").slice(0, 38);
                const row = document.createElement("div");
                row.className = "mistake-item";
                row.innerHTML = `<span class="mistake-item-text">${f.icon} ${f.zh}${m.qNo ? ` Q${m.qNo}` : " 變體"} · ${Render.escapeHtml(firstPrompt)}</span><span class="mistake-count-pill">錯 ×${cnt} 次</span>`;
                mList.appendChild(row);
            });
            mWrap.classList.toggle("hidden", sortedMistakes.length === 0);
        }

        // 作業完成碼（接真實學號 + 12 位十六進制校驗碼）
        lastResultCleared = cleared;
        lastResultAcc = acc;
        lastResultRank = rank;
        const sidInput = $("res-student-id");
        if (sidInput && !sidInput.value.trim()) {
            const existingSid = getResolvedStudentId();
            if (existingSid) sidInput.value = existingSid;
        }
        refreshCompletionCodeUI();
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
        syncCloudSave(false);
    }

    function isCloudSyncOptedIn() {
        try { return localStorage.getItem("math8_cloud_sync_optin") === "1"; } catch (_) { return false; }
    }

    function syncCloudSave(isManualClick) {
        const statusEl = $("res-cloud-status");
        const chk = $("chk-cloud-sync");
        if (chk) chk.checked = isCloudSyncOptedIn();

        if (window.MATH8_INVITE_TESTER) {
            statusEl.textContent = "🔑 封測邀請模式（進度僅存本機）";
            return;
        }
        const optedIn = Boolean(isManualClick || isCloudSyncOptedIn());
        if (!optedIn) {
            statusEl.textContent = "💾 僅存本機（未開啟雲端自動同步；可勾選開關或按「立即上傳戰績」）";
            return;
        }
        const submittedName = getResolvedStudentName();
        if (!submittedName) {
            statusEl.textContent = "💾 僅存本機（請先填寫真實學號／姓名才可上傳雲端）";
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
                name: submittedName,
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

    // ------------------------------------------------------------------
    // P0-1：真三級分小題提示引擎（嚴格隔離當前小題、絕不洩漏最終答案及後續小題數字）
    // ------------------------------------------------------------------
    function _extractStepMarker(lbl, idx) {
        const raw = String(lbl || "").trim();
        const m = raw.match(/^\(\s*(?:[a-d]|i{1,3}|iv)\s*\)/i);
        return m ? m[0].replace(/\s+/g, "").toLowerCase() : `(${String.fromCharCode(97 + idx)})`;
    }

    function extractStepSolution(problem, stepIdx) {
        const rawSol = String((problem && problem.solutionZh) || "").trim();
        if (!rawSol) return "";
        const steps = (problem && problem.steps) || [];
        if (steps.length <= 1) return rawSol;

        const markers = steps.map((s, i) => _extractStepMarker(s && s.label, i));
        const curMarker = markers[stepIdx];
        const escapedLabel = curMarker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

        // 支援多行及單行 `(a) ... (b) ... (c) ...` 切片，兼容 `(a) 售價` 等帶中文標籤
        const reStart = new RegExp(`(?:^|[\\s\\n])${escapedLabel}\\s*`, "i");
        const mStart = reStart.exec(rawSol);
        let slice = "";
        if (mStart) {
            const startPos = mStart.index + mStart[0].length;
            let endPos = rawSol.length;
            for (let j = stepIdx + 1; j < markers.length; j++) {
                const mk = markers[j].replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                const reNext = new RegExp(`(?:^|[\\s\\n])${mk}(?=\\s|$)`, "i");
                const mNext = reNext.exec(rawSol.slice(startPos));
                if (mNext) {
                    endPos = Math.min(endPos, startPos + mNext.index);
                }
            }
            slice = rawSol.slice(startPos, endPos).trim();
        } else {
            const lines = rawSol.split(/\n+/).map((s) => s.trim()).filter(Boolean);
            slice = lines[stepIdx] || "";
        }

        // 額外硬防線：只要仲有後續小題，無條件斬走任何後續 `(b)`/`(c)`/`(d)`/`(ii)`/`(iii)` 之後內容
        if (stepIdx < steps.length - 1) {
            const futMarkers = new Set();
            for (let j = stepIdx + 1; j < markers.length; j++) futMarkers.add(markers[j]);
            if (curMarker === "(a)") { futMarkers.add("(b)"); futMarkers.add("(c)"); futMarkers.add("(d)"); }
            if (curMarker === "(b)") { futMarkers.add("(c)"); futMarkers.add("(d)"); }
            if (curMarker === "(i)") { futMarkers.add("(ii)"); futMarkers.add("(iii)"); }
            if (curMarker === "(ii)") { futMarkers.add("(iii)"); }
            futMarkers.forEach((fm) => {
                const escFut = fm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                const idxFut = slice.search(new RegExp(`(?:^|[\\s\\n])${escFut}(?:\\s|$)`, "i"));
                if (idxFut >= 0) slice = slice.slice(0, idxFut).trim();
            });
        }
        return slice;
    }

    function _normAnsKey(s) {
        return String(s || "").toLowerCase().replace(/[\s$%,*()^_{}\[\]\\]/g, "");
    }

    function _collectAnswerTokens(step) {
        const out = new Set();
        const add = (v) => {
            if (v == null) return;
            const str = String(v).trim();
            if (!str) return;
            out.add(str);
            const stripped = str.replace(/[$,\s%]/g, "");
            if (stripped && stripped.length >= 1) out.add(stripped);
            // 若答案係單純數字/負數，收集其數字本體
            const numMatch = stripped.match(/^-?\d+(?:\.\d+)?$/);
            if (numMatch) out.add(numMatch[0]);
        };
        if (step) {
            add(step.displayAnswer);
            if (Array.isArray(step.answer)) step.answer.forEach(add);
            else add(step.answer);
        }
        return Array.from(out).sort((a, b) => b.length - a.length);
    }

    function _collectFutureNumbers(problem, stepIdx) {
        const steps = (problem && problem.steps) || [];
        if (stepIdx >= steps.length - 1) return [];
        const curStep = steps[stepIdx] || {};
        const curPrompt = `${curStep.promptZh || ""} ${curStep.displayAnswer || ""} ${Array.isArray(curStep.answer) ? curStep.answer.join(" ") : (curStep.answer || "")}`;
        const futureNums = new Set();
        for (let j = stepIdx + 1; j < steps.length; j++) {
            const fs = steps[j];
            const src = `${fs.promptZh || ""} ${fs.displayAnswer || ""} ${Array.isArray(fs.answer) ? fs.answer.join(" ") : (fs.answer || "")}`;
            const matches = src.match(/\$?\d+(?:\.\d+)?%?/g) || [];
            matches.forEach((tok) => {
                const bare = tok.replace(/[$,%]/g, "");
                if (bare.length >= 2 && !curPrompt.includes(bare)) futureNums.add(bare);
                if (tok.includes("$") && !curPrompt.includes(tok)) futureNums.add(tok);
                if (tok.includes("%") && !curPrompt.includes(tok)) futureNums.add(tok);
            });
        }
        return Array.from(futureNums).sort((a, b) => b.length - a.length);
    }

    function containsAnswerLeak(text, step, futureTokens) {
        const raw = String(text || "");
        if (!raw) return false;
        const normText = _normAnsKey(raw);
        // 1. 檢查未來小題獨有數字
        if (futureTokens && futureTokens.length) {
            for (const ft of futureTokens) {
                if (raw.includes(ft)) return true;
            }
        }
        // 2. 檢查本小題最終答案
        const ansList = _collectAnswerTokens(step);
        for (const ans of ansList) {
            if (!ans) continue;
            // 短單數字用詞邊界比對（例如避免 1 誤殺 1M/100）
            if (/^-?\d+(?:\.\d+)?%?$/.test(ans)) {
                const esc = ans.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                const re = new RegExp(`(?<![\\d.])${esc}(?![\\d.])`);
                if (re.test(raw)) return true;
            } else {
                const nk = _normAnsKey(ans);
                if (nk.length >= 2 && normText.includes(nk)) return true;
            }
        }
        return false;
    }

    function getFirstStepMethod(problem, step) {
        const fl = (problem && problem.flavour) || (step && step.answerType) || "";
        const pr = String((step && step.promptZh) || "");
        if (fl === "percent") {
            if (/成本/.test(pr)) return "先分清「成本、標價、售價」關係：若已知標價求成本，請用 成本 = 標價 ÷ (1 + 加成%)。";
            if (/標價/.test(pr)) return "若已知售價與折扣，求原標價請用：標價 = 售價 ÷ (1 − 折扣%)。";
            if (/售價/.test(pr)) return "若已知成本與盈利／虧蝕百分率，請用：售價 = 成本 × (1 ± 百分率)。";
            return "先找基準量（通常是成本或標價），再計算差額占基準量的百分比：|差額| ÷ 基準量 × 100%。";
        }
        if (fl === "indices") return "先展開括號外指數 (aᵐ)ⁿ = aᵐⁿ，再用同底數乘除合併指數，最後把負指數移至分母。";
        if (fl === "subject") return "先去分母並展開括號，把所有含目標主項的項移到同一邊，抽出公因式後再除過去。";
        if (fl === "factor") return "先檢查有冇最大公因式（數字與字母都要抽盡），再考慮完全平方或平方差公式 x²−y²=(x+y)(x−y)。";
        if (fl === "rounding") return "先圈出目標位值（小數點後第 n 位或第 n 位有效數字），睇緊接下一位數字決定捨去／進位／四捨五入，注意尾零。";
        if (fl === "ineq") return "把未知數移到左邊、常數移到右邊；兩邊同乘或同除負數時必須反轉不等號方向！";
        if (fl === "variation") return "按題意先寫出變分公式（如部分變分 f(x) = a + bx²），代入已知條件列聯立方程求常數。";
        if (fl === "coord") return "先畫出草圖或記低坐標變換規則（平移／反射／旋轉 90°），再代入斜率或距離公式。";
        return "先辨認題型與已知條件，寫出第一步關係式。";
    }

    function getFallbackIntermediate(problem, step) {
        const fl = (problem && problem.flavour) || (step && step.answerType) || "";
        if (fl === "percent") return "列出「已知數 ÷ (1 ± 百分率)」或「|差額| ÷ 基準量」，再換算成百分率（尚未顯示最終數值）。";
        if (fl === "indices") return "分別化簡分子同分母各字母嘅指數，再計算（分子指數 − 分母指數），保留未化簡中間式（尚未顯示最終答案）。";
        if (fl === "subject") return "展開後將含主項的項放左邊，抽取主項成「(係數式) × 主項 = 右邊式」（尚未顯示最終答案）。";
        if (fl === "factor") return "先寫出抽公因式或套用公式後嘅中間括號形式，並檢查每個括號仲有冇得再拆（尚未顯示最終答案）。";
        if (fl === "rounding") return "檢查目標位值下一位是否 ≥5，以及是否需要補尾零保持有效數字位數（尚未顯示最終數值）。";
        if (fl === "ineq") return "合併同類項成 ax < b 形式，再留意除數 a 係咪負數決定反唔反號（尚未顯示最終答案）。";
        if (fl === "variation") return "先將兩組已知數據代入設式，相減消去常數項求第二個常數（尚未顯示最終結果）。";
        if (fl === "coord") return "逐點套用變換公式求出新點坐標，再代入斜率／方程公式（尚未顯示最終答案）。";
        return "將已知數代入公式列好算式，再自行完成最後一步計算（尚未顯示最終答案）。";
    }

    function stripFinalAnswerFromStep(stepSol, step, futureTokens) {
        if (!stepSol) return "";
        const rawLines = stepSol.split(/\n+/).map((s) => s.trim()).filter(Boolean);
        const kept = [];
        for (let i = 0; i < rawLines.length; i++) {
            let line = rawLines[i];
            // 去除 [1A] 評分標記
            if (/\[1A\]/i.test(line) && !/\[1M\]/i.test(line) && rawLines.length > 1) continue;
            // 若該行係「算式 = 答案」或「=> 答案」，只保留左半邊中間式
            if (line.includes("=>")) {
                line = line.split("=>")[0].trim();
            }
            const eqParts = line.split("=");
            if (eqParts.length >= 2) {
                const lastPart = eqParts[eqParts.length - 1];
                if (/\[1A\]/i.test(lastPart) || containsAnswerLeak(lastPart, step, [])) {
                    line = eqParts.slice(0, -1).join("=").trim() + " = ?";
                }
            }
            line = line.replace(/\[1M\+1A\]|\[1A\]/gi, "[1M]").trim();
            if (!line || line === "= ?" || line === "=") continue;
            if (containsAnswerLeak(line, step, futureTokens)) continue;
            kept.push(line);
        }
        return kept.join("\n").trim();
    }

    function buildStepHints(problem, stepIdx) {
        const step = (problem && problem.steps && problem.steps[stepIdx]) || {};
        const stepSol = extractStepSolution(problem, stepIdx);
        const futureTokens = _collectFutureNumbers(problem, stepIdx);

        // L1：只俾方法／第一步（嚴禁最終答案及未來小題數字）
        let l1 = getFirstStepMethod(problem, step);
        if (containsAnswerLeak(l1, step, futureTokens)) {
            l1 = "先辨認題型與已知條件，列出第一步關係式（尚未顯示最終答案）。";
        }

        // L2：只俾關鍵中間式（嚴禁最終答案及未來小題數字）
        let l2 = stripFinalAnswerFromStep(stepSol, step, futureTokens);
        if (!l2 || containsAnswerLeak(l2, step, futureTokens)) {
            l2 = getFallbackIntermediate(problem, step);
        }

        // L3：本小題完整解（仍然嚴禁劇透後續小題）
        let l3 = stepSol || String((problem && problem.solutionZh) || "");
        if (futureTokens.length && containsAnswerLeak(l3, { answer: "" }, futureTokens)) {
            l3 = l3.split(/\n+/).filter((ln) => !containsAnswerLeak(ln, { answer: "" }, futureTokens)).join("\n").trim();
        }
        if (!l3) l3 = getStepDisplayAnswer(step);

        return { l1, l2, l3 };
    }

    function renderSolutionTier(ent) {
        const step = ent.problem.steps[ent.stepIdx];
        const dispAns = getStepDisplayAnswer(step);
        const hints = buildStepHints(ent.problem, ent.stepIdx);
        const lv = ent.hintLevel || 1;
        $("sol-prompt").innerHTML = formatPromptText(step);
        const badge = lv === 1
            ? "提示第 1/3 級：第一步方法（此題不計制霸）"
            : lv === 2
                ? "提示第 2/3 級：關鍵中間式（答對分數減半，不計制霸）"
                : "提示第 3/3 級：本小題完整解答（自動填入 +0，不計制霸）";
        $("sol-ans").innerHTML = lv >= 3
            ? `<div><small>${badge}</small></div>參考答案：${Render.renderInputPreview(dispAns, step.answerType)}`
            : `<div><small>${badge}</small></div><em>尚未顯示本小題最終答案（亦不會劇透後續小題）。</em>`;
        const shown = lv === 1 ? hints.l1 : lv === 2 ? hints.l2 : hints.l3;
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
        ent.usedHintOnProblem = true;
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
        if ($("timeout-modal") && !$("timeout-modal").classList.contains("hidden")) {
            e.preventDefault();
            return true; // 逾時暫停彈窗必須按「下一題」掣先繼續
        }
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
            // 輸入計算期間：慢速／標準溫和減速 35%，急速保留高張力（只減 12%）
            timeScale *= (speedKey === "fast" ? 0.88 : 0.65);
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
            if (isTeacherLocked()) return;
            const b = e.target.closest(".seg-btn");
            if (!b) return;
            mode = b.dataset.mode;
            $("mode-seg").querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
        });
        const spdSeg = $("speed-seg");
        if (spdSeg) {
            spdSeg.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x.dataset.speed === speedKey));
            spdSeg.addEventListener("click", (e) => {
                if (isTeacherLocked()) return;
                const b = e.target.closest(".seg-btn");
                if (!b || !SPEED_PRESETS[b.dataset.speed]) return;
                speedKey = b.dataset.speed;
                try { localStorage.setItem("math8_speed", speedKey); } catch (_) {}
                spdSeg.querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
                updateHud();
            });
        }
        $("btn-hud-speed").addEventListener("click", () => {
            if (isTeacherLocked()) return;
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
        if ($("btn-reveal-ans")) {
            $("btn-reveal-ans").addEventListener("click", () => {
                const ent = getLockedEntity();
                if (!ent) return;
                const step = ent.problem.steps[ent.stepIdx];
                ent.revealedAnswer = true;
                ent.usedHintOnProblem = true;
                ent.hintLevel = 3;
                if (!ent.hintCounted && runStats) {
                    ent.hintCounted = true;
                    runStats.hintUsedCount = (runStats.hintUsedCount || 0) + 1;
                }
                const hints = buildStepHints(ent.problem, ent.stepIdx);
                $("btn-reveal-ans").classList.add("hidden");
                showBanner(`👀 方法：${hints.l1}｜參考答案：${getStepDisplayAnswer(step)}（已扣分／不計制霸）`, false);
                focusInputSafe();
            });
        }
        if ($("btn-timeout-next")) {
            $("btn-timeout-next").addEventListener("click", confirmTimeoutNext);
        }
        if ($("chk-cloud-sync")) {
            $("chk-cloud-sync").checked = isCloudSyncOptedIn();
            $("chk-cloud-sync").addEventListener("change", (e) => {
                try { localStorage.setItem("math8_cloud_sync_optin", e.target.checked ? "1" : "0"); } catch (_) {}
                syncCloudSave(false);
            });
        }
        if ($("btn-sync-cloud")) {
            $("btn-sync-cloud").addEventListener("click", () => syncCloudSave(true));
        }
        if ($("res-student-id")) {
            $("res-student-id").addEventListener("input", (e) => {
                const v = e.target.value.trim().slice(0, 20);
                try { localStorage.setItem("math8_student_id", v); } catch (_) {}
                refreshCompletionCodeUI();
            });
        }
        if ($("btn-lobby-teacher-link")) {
            $("btn-lobby-teacher-link").addEventListener("click", () => {
                const panel = $("teacher-link-panel");
                const inp = $("teacher-link-input");
                if (!panel || !inp) return;
                const flavs = (teacherConfig && teacherConfig.flavours) || STAGE_DEFS.stage1_5.flavours;
                const cnt = (teacherConfig && teacherConfig.count) || 10;
                const lim = (teacherConfig && teacherConfig.limit) || 0;
                inp.value = buildSignedTeacherUrl(flavs, speedKey, cnt, lim, mode);
                panel.classList.remove("hidden");
            });
        }
        if ($("btn-copy-teacher-link")) {
            $("btn-copy-teacher-link").addEventListener("click", () => {
                const inp = $("teacher-link-input");
                const btn = $("btn-copy-teacher-link");
                if (!inp || !inp.value) return;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(inp.value).then(() => { btn.textContent = "✅ 已複製鎖定連結"; }).catch(() => { inp.select(); });
                } else { inp.select(); }
            });
        }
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
                if (isTeacherLocked()) {
                    startStage("teacher_custom");
                    return;
                }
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
        // 暴露純邏輯測試勾子（供自動化驗收檢查提示零洩漏與簽名鎖定）
        window.Math8SelfTest = { buildStepHints, extractStepSolution, containsAnswerLeak, fnv1a48, signTeacherPayload, getProblemTemplateKey };

        if (window.MATH8_GATE_READY) {
            const gate = await window.MATH8_GATE_READY;
            if (!gate || !gate.ok) return;
        }

        scene3d = M8.createScene3D($("gl"));
        // P1-6：立即可開局，毋須等全部 17 個 GLB 下載完成（未載完模型自動用發光幾何體後備）
        assetsReady = true;
        renderLobby();
        requestAnimationFrame(tick);

        scene3d.preloadModels((ratio) => {
            const fill = $("load-fill");
            const txt = $("load-text");
            if (fill) fill.style.width = Math.max(8, Math.round(ratio * 100)) + "%";
            if (txt) txt.textContent = `背景預載 3D 魔物模型中… ${Math.round(ratio * 100)}%（已可直接開局）`;
        }).then(() => {
            const la = $("load-area");
            if (la) la.classList.add("hidden");
        }).catch(() => {
            const la = $("load-area");
            if (la) la.classList.add("hidden");
        });
    }

    init();
})();
