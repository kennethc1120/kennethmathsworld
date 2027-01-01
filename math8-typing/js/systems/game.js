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
    let cloudConfirmedThisResult = false;
    let teacherTaskCompleted = false;
    let lastResultWasTeacher = false;
    let pendingCloudUpload = null;
    let pendingTeacherAction = null;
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
    let currentRunId = 0;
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

    function clearTeacherLockStorage() {
        ["math8_active_teacher_lock", "math8_teacher_lock"].forEach((k) => {
            try { sessionStorage.removeItem(k); } catch (_) {}
            try { localStorage.removeItem(k); } catch (_) {}
        });
    }

    function clearTeacherLock(cleanUrl) {
        clearTeacherLockStorage();
        teacherConfig = null;
        teacherTaskCompleted = false;
        if (curStageKey === "teacher_custom") {
            curStageKey = (lastNormalStageKey && lastNormalStageKey !== "teacher_custom") ? lastNormalStageKey : "stage1_5";
        }
        if (cleanUrl && window.location && window.location.search) {
            try { window.history.replaceState({}, "", window.location.pathname); } catch (_) {}
        }
        syncTeacherBanner();
    }

    function parseTeacherParams() {
        try {
            // 升級相容：清除任何舊版留低於 localStorage 的永久鎖定旗標
            ["math8_active_teacher_lock", "math8_teacher_lock"].forEach((k) => {
                try { localStorage.removeItem(k); } catch (_) {}
            });

            const params = new URLSearchParams(window.location.search || "");
            const rawFlav = params.get("flavours") || params.get("flavour") || "";
            const rawSpeed = (params.get("speed") || "").toLowerCase();
            const rawCount = params.get("count");
            const rawLimit = params.get("limit");
            const rawMode = (params.get("mode") || "").toLowerCase();
            const rawSource = (params.get("source") || "").toLowerCase();
            const rawLang = (params.get("lang") || "").toLowerCase();
            const rawStage = (params.get("stage") || "").toLowerCase();
            const rawTeacher = (params.get("teacher") || "").toLowerCase();
            const rawSig = (params.get("sig") || "").toUpperCase().trim();
            const rawStudent = (params.get("student") || params.get("sid") || "").trim().slice(0, 20);

            const mappedSpeed = rawSpeed === "relaxed" ? "slow" : rawSpeed;
            const hasTeacherSignal = Boolean(rawFlav || rawCount || rawLimit || rawSig || rawTeacher === "1" || rawTeacher === "true");
            const teacherOffAttempt = rawTeacher === "0" || rawTeacher === "false";

            // 若本分頁已有未完成之教師鎖定任務（sessionStorage），防止改網址參數繞過
            let activeLock = null;
            try {
                const rawLock = sessionStorage.getItem("math8_active_teacher_lock");
                if (rawLock) {
                    const parsedLock = JSON.parse(rawLock);
                    if (parsedLock && parsedLock.completed === true) {
                        clearTeacherLockStorage();
                    } else if (parsedLock && Array.isArray(parsedLock.flavours)) {
                        activeLock = parsedLock;
                    }
                }
            } catch (_) {}

            if (!hasTeacherSignal) {
                if (activeLock) {
                    const triedOverride = Boolean(rawSpeed || rawMode || rawSource || rawLang || rawStage || teacherOffAttempt);
                    speedKey = activeLock.speed || "normal";
                    mode = activeLock.mode || "arcade";
                    teacherConfig = Object.assign({}, activeLock, {
                        started: Boolean(activeLock.started),
                        tampered: triedOverride || Boolean(activeLock.tampered),
                        sigInvalid: false,
                        lockWarning: triedOverride
                            ? (activeLock.started
                                ? "⚠️ 老師任務進行中，無法透過修改網址進入其他模式或更改設定，已回退至原任務！"
                                : "⚠️ 老師指定任務（未開始）已鎖定設定，已拒絕更改並回退至原設定！")
                            : (activeLock.lockWarning || "")
                    });
                    return;
                }
                if (mappedSpeed && SPEED_PRESETS[mappedSpeed]) {
                    speedKey = mappedSpeed;
                }
                if (rawMode === "arcade" || rawMode === "practice") {
                    mode = rawMode;
                }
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
            let resolvedFlavours = flavIds.length ? flavIds : FLAVOURS.map((f) => f.id);
            let parsedCount = rawCount != null && rawCount !== "" ? Math.max(1, Math.min(77, Math.floor(Number(rawCount) || 10))) : 10;
            let parsedLimit = rawLimit != null && rawLimit !== "" ? Math.max(15, Math.min(3600, Math.floor(Number(rawLimit) || 0))) : 0;
            let resolvedSpeed = (mappedSpeed && SPEED_PRESETS[mappedSpeed]) ? mappedSpeed : "normal";
            let resolvedMode = (rawMode === "arcade" || rawMode === "practice") ? rawMode : "arcade";
            let resolvedSig = rawSig || signTeacherPayload(resolvedFlavours, resolvedSpeed, parsedCount, parsedLimit, resolvedMode);
            let resolvedStudent = rawStudent || (activeLock && activeLock.studentId) || "";
            let tampered = false;
            let sigInvalid = false;
            let lockWarning = "";
            const isStarted = Boolean(activeLock && activeLock.started);
            const stateLabel = isStarted ? "老師任務進行中" : "老師指定任務（未開始）";

            const flavDiff = activeLock && (resolvedFlavours.slice().sort().join(",") !== (activeLock.flavours || []).slice().sort().join(","));
            const paramDiff = activeLock && (
                flavDiff ||
                resolvedSpeed !== activeLock.speed ||
                resolvedMode !== activeLock.mode ||
                parsedCount !== activeLock.count ||
                parsedLimit !== (activeLock.limit || 0)
            );

            if (rawSig) {
                const expected = signTeacherPayload(resolvedFlavours, resolvedSpeed, parsedCount, parsedLimit, resolvedMode);
                if (rawSig !== expected) {
                    tampered = true;
                    if (activeLock) {
                        resolvedFlavours = (activeLock.flavours || resolvedFlavours).slice();
                        resolvedSpeed = activeLock.speed || "normal";
                        resolvedMode = activeLock.mode || "arcade";
                        parsedCount = activeLock.count || 10;
                        parsedLimit = activeLock.limit || 0;
                        resolvedSig = activeLock.sig || expected;
                        resolvedStudent = activeLock.studentId || resolvedStudent;
                        sigInvalid = false;
                        lockWarning = `⚠️ 偵測到連結參數被篡改，簽名不符，已拒絕更改並回退至原${stateLabel}設定！`;
                    } else {
                        sigInvalid = true;
                        // 保留被拒連結本身嘅速度／模式，令警告頁顯示一致（但 sigInvalid=true 禁止啟動）
                        lockWarning = "⚠️ 連結簽名無效（參數已被篡改），已拒絕啟動！請使用老師原裝連結。";
                    }
                } else if (rawSource || rawLang || rawStage || teacherOffAttempt) {
                    tampered = true;
                    resolvedFlavours = (activeLock.flavours || resolvedFlavours).slice();
                    resolvedSpeed = activeLock.speed || "normal";
                    resolvedMode = activeLock.mode || "arcade";
                    parsedCount = activeLock.count || 10;
                    parsedLimit = activeLock.limit || 0;
                    resolvedSig = activeLock.sig || expected;
                    resolvedStudent = activeLock.studentId || resolvedStudent;
                    lockWarning = `⚠️ ${stateLabel}，已拒絕額外覆蓋參數（source/lang/stage/teacher=0）並回退至原設定！`;
                } else if (activeLock && paramDiff) {
                    // 有效簽名的新老師連結：不誤報篡改，彈出切換確認框由學生決定是否取代舊任務
                    const incomingConfig = {
                        flavours: resolvedFlavours.slice(),
                        speed: resolvedSpeed,
                        count: parsedCount,
                        limit: parsedLimit,
                        mode: resolvedMode,
                        sig: rawSig,
                        studentId: rawStudent,
                        signed: true,
                        started: false,
                        completed: false,
                        tampered: false,
                        sigInvalid: false,
                        lockWarning: ""
                    };
                    pendingTeacherAction = { type: "switch", newConfig: incomingConfig };
                    resolvedFlavours = (activeLock.flavours || resolvedFlavours).slice();
                    resolvedSpeed = activeLock.speed || "normal";
                    resolvedMode = activeLock.mode || "arcade";
                    parsedCount = activeLock.count || 10;
                    parsedLimit = activeLock.limit || 0;
                    resolvedSig = activeLock.sig || expected;
                    resolvedStudent = activeLock.studentId || resolvedStudent;
                    tampered = false;
                    sigInvalid = false;
                    lockWarning = "";
                }
            } else if (paramDiff || (activeLock && (rawSource || rawLang || rawStage || teacherOffAttempt))) {
                tampered = true;
                resolvedFlavours = (activeLock.flavours || resolvedFlavours).slice();
                resolvedSpeed = activeLock.speed || "normal";
                resolvedMode = activeLock.mode || "arcade";
                parsedCount = activeLock.count || 10;
                parsedLimit = activeLock.limit || 0;
                resolvedSig = activeLock.sig || signTeacherPayload(resolvedFlavours, resolvedSpeed, parsedCount, parsedLimit, resolvedMode);
                resolvedStudent = activeLock.studentId || resolvedStudent;
                lockWarning = `⚠️ ${stateLabel}，已拒絕未簽名的設定更改並回退至原設定！`;
            }

            speedKey = resolvedSpeed;
            mode = resolvedMode;
            teacherConfig = {
                flavours: resolvedFlavours,
                speed: resolvedSpeed,
                count: parsedCount,
                limit: parsedLimit,
                mode: resolvedMode,
                sig: resolvedSig,
                studentId: resolvedStudent,
                signed: Boolean(rawSig && !tampered && !sigInvalid),
                started: isStarted,
                completed: false,
                tampered,
                sigInvalid,
                lockWarning
            };
            if (!sigInvalid) {
                try {
                    sessionStorage.setItem("math8_active_teacher_lock", JSON.stringify({
                        flavours: resolvedFlavours,
                        speed: resolvedSpeed,
                        count: parsedCount,
                        limit: parsedLimit,
                        mode: resolvedMode,
                        sig: resolvedSig,
                        studentId: resolvedStudent,
                        signed: teacherConfig.signed,
                        started: isStarted,
                        completed: false
                    }));
                } catch (_) {}
            }
        } catch (_) {
            teacherConfig = null;
        }
    }

    function applyTeacherLockUI() {
        const locked = isTeacherLocked();
        const sigInvalid = Boolean(teacherConfig && teacherConfig.sigInvalid);
        ["mode-seg", "speed-seg", "source-seg", "lang-seg"].forEach((id) => {
            const seg = $(id);
            if (!seg) return;
            seg.querySelectorAll(".seg-btn").forEach((x) => {
                x.disabled = locked;
                x.classList.toggle("locked", locked);
                if (id === "mode-seg") x.classList.toggle("active", x.dataset.mode === mode);
                if (id === "speed-seg") x.classList.toggle("active", x.dataset.speed === speedKey);
            });
        });
        ["btn-quick-start", "opt-grid", "stage-section", "flavour-section", "btn-open-leaderboard", "btn-lobby-teacher-link", "teacher-link-panel"].forEach((id) => {
            const el = $(id);
            if (!el) return;
            el.classList.toggle("teacher-locked-hidden", locked);
            if (el.tagName === "BUTTON") el.disabled = locked;
        });
        document.querySelectorAll(".stage-card, .flav-chip").forEach((el) => {
            el.disabled = locked || !assetsReady;
            el.classList.toggle("locked", locked);
        });
        const spBtn = $("btn-hud-speed");
        if (spBtn) {
            spBtn.disabled = locked;
            spBtn.classList.toggle("locked", locked);
            if (SPEED_PRESETS[speedKey]) {
                spBtn.textContent = (locked ? "🔒 " : "") + SPEED_PRESETS[speedKey].label;
            }
        }
        const langBtn = $("btn-hud-lang");
        if (langBtn) {
            langBtn.disabled = locked;
            langBtn.classList.toggle("locked", locked);
        }
        const tsBtn = $("btn-teacher-start");
        if (tsBtn) {
            if (sigInvalid) {
                tsBtn.disabled = true;
                tsBtn.textContent = "🚫 連結簽名無效，無法開始";
            } else {
                tsBtn.disabled = !assetsReady;
                tsBtn.textContent = "📋 開始老師指定任務";
            }
        }
    }

    function syncTeacherBanner() {
        const banner = $("teacher-banner");
        const sumEl = $("teacher-summary");
        const noteEl = $("teacher-lock-note");
        const idLine = $("teacher-id-line");
        if (!banner || !sumEl) return;
        if (!teacherConfig) {
            banner.classList.add("hidden");
            if (noteEl) noteEl.classList.add("hidden");
            if (idLine) idLine.classList.add("hidden");
            applyTeacherLockUI();
            return;
        }
        const fNames = teacherConfig.flavours.length === FLAVOURS.length
            ? "全 8 味"
            : teacherConfig.flavours.map((id) => flavourById(id).zh).join("、");
        const spdLabel = (SPEED_PRESETS[teacherConfig.speed] && SPEED_PRESETS[teacherConfig.speed].label) || teacherConfig.speed;
        const limitLabel = teacherConfig.limit > 0 ? `限時 ${teacherConfig.limit} 秒` : "不限時";
        const modeLabel = teacherConfig.mode === "practice" ? "特訓（不扣血）" : "街機生存";
        const badgeEl = $("teacher-banner-badge");
        if (badgeEl) {
            badgeEl.textContent = teacherConfig.started
                ? "👩‍🏫 老師指定任務（進行中・已鎖定設定）"
                : "👩‍🏫 老師指定任務（未開始）";
        }
        const sigTag = teacherConfig.sigInvalid ? "🚫 連結簽名無效" : (teacherConfig.signed ? "🔒 已簽名鎖定" : (teacherConfig.tampered ? "⚠️ 參數異常已保護" : "🔒 任務已鎖定"));
        sumEl.textContent = `${sigTag}｜課題：${fNames}｜速度：${spdLabel}｜題數：${teacherConfig.count} 題｜${limitLabel}｜節奏：${modeLabel}`;
        if (idLine) {
            const bound = getBoundIdentity();
            if (bound) {
                idLine.textContent = `👤 綁定身分：${bound.cls ? bound.cls + " " : ""}${bound.name}（${bound.id}）｜身分唔啱？${bound.source === "teacher_link" ? "請聯絡老師重發連結或按右方退出。" : "請先退出任務並返回 Mathsland 重新登入本人帳號。"}`;
                idLine.classList.remove("hidden");
            } else {
                idLine.textContent = "👤 未綁定校內身分｜若需交功課核實，請返回 Mathsland 登入 @tcss.edu.hk 帳號或向老師索取專屬連結。";
                idLine.classList.remove("hidden");
            }
        }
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

    function describeTeacherCfg(cfg) {
        if (!cfg) return "（無）";
        const fNames = (cfg.flavours || []).length === FLAVOURS.length
            ? "全 8 味"
            : (cfg.flavours || []).map((id) => flavourById(id).zh).join("、");
        const spdLabel = (SPEED_PRESETS[cfg.speed] && SPEED_PRESETS[cfg.speed].label) || cfg.speed;
        const modeLabel = cfg.mode === "practice" ? "特訓（不扣血）" : "街機生存";
        const limitLabel = cfg.limit > 0 ? `限時 ${cfg.limit} 秒` : "不限時";
        return `課題：${fNames}｜速度：${spdLabel}｜題數：${cfg.count} 題｜${limitLabel}｜節奏：${modeLabel}`;
    }

    function formatTeacherProgressText(ent) {
        const totalQ = Math.max(1, teacherRunList.length);
        const doneQ = Math.min(totalQ, teacherAnsweredCount);
        const curQ = Math.min(totalQ, doneQ + 1);
        if (ent && ent.problem && ent.problem.steps && ent.problem.steps.length > 1) {
            const st = ent.problem.steps[ent.stepIdx];
            const stLbl = (st && st.label) ? st.label : `(${String.fromCharCode(97 + ent.stepIdx)})`;
            return `👩‍🏫 已完成 ${doneQ}/${totalQ} 題 · 第 ${curQ} 題（${stLbl} ${ent.stepIdx + 1}/${ent.problem.steps.length}）`;
        }
        if (doneQ >= totalQ) return `👩‍🏫 已完成 ${totalQ}/${totalQ} 題`;
        return `👩‍🏫 已完成 ${doneQ}/${totalQ} 題 · 第 ${curQ} 題`;
    }

    function getWrongIdGuideText() {
        const bound = getBoundIdentity();
        if (bound && bound.source === "teacher_link") {
            return "👉 此身分由老師專屬連結帶入。如姓名／學號有誤，請聯絡老師重新發送正確連結，或按「退出／更換老師連結」返回主頁。";
        }
        if (bound && bound.source === "tcss") {
            return `👉 此身分來自目前登入的校內帳號（${bound.email}）。如非你本人（例如共用電腦），請先退出任務返回 Kenneth Mathsland 登出，再以你自己的 @tcss.edu.hk 帳號重新登入。`;
        }
        return "👉 目前未綁定校內登入身分。請返回 Kenneth Mathsland 登入你自己的 @tcss.edu.hk 帳號，或使用老師發給你的專屬連結。";
    }

    function openExitTeacherModal() {
        const modal = $("teacher-action-modal");
        const title = $("tam-title");
        const body = $("tam-body");
        const btnOk = $("btn-tam-confirm");
        const badge = $("tam-badge");
        pendingTeacherAction = { type: "exit" };
        if (badge) badge.textContent = "🚪 退出老師任務確認";
        if (title) title.textContent = "確認退出老師指定任務？";
        if (body) {
            body.innerHTML =
                `<div>退出後將解除老師任務鎖定並返回主頁。</div>` +
                `<div style="margin-top:6px;"><strong>進度處理：</strong>本場未完成的老師任務進度<strong>將會清除</strong>（已制霸的原書紀錄與本機最佳分不受影響）。</div>` +
                `<div style="margin-top:6px;">若老師發錯連結需要更換，退出後亦可直接開啟新連結。</div>`;
        }
        if (btnOk) btnOk.textContent = "✅ 確認退出並清除本場進度";
        if (modal) modal.classList.remove("hidden");
    }

    function openSwitchTeacherModal(newCfg) {
        const modal = $("teacher-action-modal");
        const title = $("tam-title");
        const body = $("tam-body");
        const btnOk = $("btn-tam-confirm");
        const badge = $("tam-badge");
        pendingTeacherAction = { type: "switch", newConfig: newCfg };
        if (badge) badge.textContent = "🔄 偵測到新老師任務連結";
        if (title) title.textContent = "是否切換到新的老師任務？";
        if (body) {
            body.innerHTML =
                `<div><strong>目前舊任務：</strong>${Render.escapeHtml(describeTeacherCfg(teacherConfig))}</div>` +
                `<div style="margin-top:8px;"><strong>新老師任務：</strong>${Render.escapeHtml(describeTeacherCfg(newCfg))}</div>` +
                `<div style="margin-top:8px;color:#fde68a;">切換後，原未完成任務進度<strong>將會清除</strong>，並改用新老師任務。按「取消」則保留舊任務。</div>`;
        }
        if (btnOk) btnOk.textContent = "✅ 切換至新任務";
        if (modal) modal.classList.remove("hidden");
    }

    function closeTeacherActionModal() {
        const modal = $("teacher-action-modal");
        if (modal) modal.classList.add("hidden");
        pendingTeacherAction = null;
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

    function getBoundIdentity() {
        if (teacherConfig && teacherConfig.studentId) {
            const tid = String(teacherConfig.studentId).trim().replace(/\s+/g, "_").slice(0, 20);
            if (tid) return { id: tid, name: String(teacherConfig.studentId).trim().slice(0, 24), cls: "", email: "", source: "teacher_link" };
        }
        const session = window.MathslandAuth && MathslandAuth.getSession ? MathslandAuth.getSession() : null;
        if (session && session.type === "tcss") {
            const emailPrefix = String(session.email || "").split("@")[0].trim();
            const id = (emailPrefix ? emailPrefix.toUpperCase() : String(session.name || "").replace(/\s+/g, "_")).slice(0, 20);
            if (id) return { id, name: String(session.name || emailPrefix).trim().slice(0, 24), cls: String(session.cls || ""), email: String(session.email || ""), source: "tcss" };
        }
        if (window.MATH8_INVITE_TESTER && window.MATH8_TESTER_NAME) {
            const nm = String(window.MATH8_TESTER_NAME).trim().slice(0, 24);
            if (nm) return { id: nm.replace(/\s+/g, "_").slice(0, 20), name: nm, cls: "", email: "", source: "invite" };
        }
        return null;
    }

    function getResolvedStudentId() {
        const bound = getBoundIdentity();
        if (bound) return bound.id;
        const inputEl = $("res-student-id");
        const manual = inputEl ? inputEl.value.trim() : "";
        if (manual) return manual.replace(/\s+/g, "_").slice(0, 20);
        return "";
    }

    function getResolvedStudentName() {
        const bound = getBoundIdentity();
        if (bound) return bound.name;
        const inputEl = $("res-student-id");
        const manual = inputEl ? inputEl.value.trim() : "";
        if (manual) return manual.slice(0, 24);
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
        const bound = getBoundIdentity();
        const rawSid = getResolvedStudentId();
        let sidPart = "未填學號";
        if (bound) {
            const clsP = (bound.cls || "").replace(/[^a-zA-Z0-9\u4e00-\u9fff]/g, "");
            const nameP = (bound.name || "").replace(/[^a-zA-Z0-9\u4e00-\u9fff]/g, "");
            const idP = (bound.id || "").replace(/[^a-zA-Z0-9\u4e00-\u9fff_-]/g, "");
            if (nameP && nameP.toUpperCase() !== idP.toUpperCase()) {
                sidPart = `${clsP ? clsP + "_" : ""}${nameP}`;
            } else {
                sidPart = `${clsP ? clsP + "_" : ""}${idP}`;
            }
        } else if (rawSid) {
            sidPart = rawSid.replace(/[^a-zA-Z0-9\u4e00-\u9fff_-]/g, "");
        }
        const probsDone = runStats ? (runStats.problemsCompleted || 0) : 0;
        const stepsDone = runStats ? (runStats.stepsCompleted || 0) : 0;
        const probTotal = curStageKey === "teacher_custom"
            ? Math.max(1, teacherRunList.length)
            : (curStageKey === "booklet_77" ? Math.max(1, bookletRunList.length) : Math.max(probsDone, 1));
        const core = `M8-${sidPart}-TOP${fNums}-${probsDone}Q${stepsDone}S-${acc}P-${rank}`;
        const idBindStr = bound ? `${bound.cls || ""}|${bound.name || ""}|${bound.id || ""}` : sidPart;
        const sig = fnv1a48(`${core}|${idBindStr}|${score}|${mode}|${speedKey}|${ymd}|${cleared ? 1 : 0}|M8V2`);
        return { code: `${core}-${sig}`, ymd, hasRealId: Boolean(rawSid), isBound: Boolean(bound), probsDone, stepsDone, probTotal };
    }

    function refreshCompletionCodeUI() {
        const codeInfo = buildCompletionCode(lastResultCleared, lastResultAcc, lastResultRank);
        lastCompletionCode = codeInfo.code;
        const codeEl = $("res-completion-code");
        const metaEl = $("res-code-meta");
        const lockNote = $("res-sid-lock-note");
        const tcbLabel = $("res-tcb-label");
        const sidInput = $("res-student-id");
        if (sidInput) {
            const bound = getBoundIdentity();
            if (bound) {
                sidInput.value = `${bound.cls ? bound.cls + " " : ""}${bound.name}（${bound.id}）`;
                sidInput.readOnly = true;
                sidInput.disabled = true;
            } else {
                sidInput.readOnly = false;
                sidInput.disabled = false;
            }
        }
        const wrongGuide = $("wrong-id-guide");
        if (wrongGuide) {
            wrongGuide.textContent = getWrongIdGuideText();
        }
        if (tcbLabel) {
            tcbLabel.textContent = codeInfo.isBound
                ? "📋 作業完成碼（已綁定身分，可截圖交功課）"
                : "📋 裝置完成紀錄碼（僅供本機核對，非交功課憑證）";
        }
        if (lockNote) {
            if (codeInfo.isBound) {
                lockNote.style.color = "#34d399";
                lockNote.textContent = "🔒 已由登入帳號／老師連結綁定身分（完成後不可修改）";
            } else {
                lockNote.style.color = "#fbbf24";
                lockNote.textContent = "⚠️ 未登入綁定身分：此碼只證明呢部裝置完成任務並防抄錯，唔係個人身分或交功課憑證";
            }
        }
        if (codeEl) codeEl.textContent = codeInfo.code;
        if (metaEl && runStats) {
            const spdLabel = (SPEED_PRESETS[speedKey] && SPEED_PRESETS[speedKey].label) || speedKey;
            const idNote = codeInfo.hasRealId ? "" : "｜⚠️ 請輸入學號／姓名";
            const progTxt = (lastResultCleared && codeInfo.probsDone >= codeInfo.probTotal && codeInfo.probTotal > 0)
                ? `${codeInfo.probTotal}題全完成（${codeInfo.stepsDone}小題）`
                : `完成 ${codeInfo.probsDone}/${codeInfo.probTotal} 題（${codeInfo.stepsDone}小題）`;
            metaEl.textContent = `${codeInfo.ymd}｜${mode === "practice" ? "特訓" : "街機"}｜${spdLabel}｜${progTxt}｜分數 ${score.toLocaleString()}${idNote}`;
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
            missed: false, grazed: false, isRescue: false, tutTimeLeft: 30.0, stepHistory: []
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
                label: formatTeacherProgressText(null)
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
        if ($("cloud-confirm-modal")) $("cloud-confirm-modal").classList.add("hidden");
        if ($("btn-reveal-ans")) $("btn-reveal-ans").classList.add("hidden");
        $("bullet-vignette").classList.remove("on");
        $("math-input").value = "";
        $("math-preview").innerHTML = Render.renderInputPreview("", "");
    }

    function startStage(stageKey) {
        if (!assetsReady) return;
        if (isTeacherLocked()) {
            if (teacherTaskCompleted && stageKey !== "teacher_custom") {
                clearTeacherLock(true);
            } else {
                if (teacherConfig && teacherConfig.sigInvalid) return;
                if (stageKey !== "teacher_custom") return;
            }
        }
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
            teacherTaskCompleted = false;
            if (teacherConfig) teacherConfig.started = true;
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
                    flavours: cfg.flavours, speed: speedKey, count: cfg.count, limit: cfg.limit || 0, mode,
                    sig: cfg.sig || "", studentId: cfg.studentId || "", signed: Boolean(cfg.signed),
                    started: true, completed: false
                }));
            } catch (_) {}
        }
        curStageKey = stageKey;
        currentRunId++;
        waveIdx = 0;
        hp = maxHp;
        score = 0;
        combo = 0;
        maxCombo = 0;
        if (mode !== "revenge") revengeQueue = [];
        fever = 0;
        bulletTimeLeft = 0;
        lockedId = null;
        rescueSpawnedThisRun = false;
        tutorialActive = shouldRunTutorial(stageKey);
        paused = false;
        playing = true;
        runStats = {
            correct: 0, attempts: 0, graze1M: 0, wrong: 0, skipped: 0, timeouts: 0,
            hintUsedCount: 0, hintedSteps: 0, revealedSteps: 0, independentCorrect: 0,
            problemsCompleted: 0, stepsCompleted: 0, errorReasons: {},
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
            id, problem: q, stepIdx: 0, enemy, startedAt: performance.now(), missed: false, grazed: false, isRescue: true, stepHistory: []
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
                missed: false, grazed: false, isRescue: false, stepHistory: []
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
        if (t === "factor") return "格式示範：a(a+b)(a-b)";
        if (t === "indices") return "格式示範：p^3/q^2";
        if (t === "subject") return "格式示範：y=ax+b";
        if (t === "ineq") return "格式示範：a<0 或 a>=1/2";
        if (t === "rounding") return "輸入數值（留意尾零）";
        if (t === "coord" || t === "coords") return "格式示範：(0, 0)";
        if (t === "equation") return "格式示範：y=mx+c";
        return "輸入答案按 Enter";
    }

    function extractProblemStem(problem) {
        if (!problem || !problem.steps || problem.steps.length <= 1) return { zh: "", en: "" };
        const p0 = problem.steps[0] || {};
        const p0Zh = String(p0.promptZh || "");
        const p0En = String(p0.promptEn || "");
        const mZh = p0Zh.match(/^([\s\S]+?)(?=(?:\n?\(a\)|先求))/);
        const mEn = p0En.match(/^([\s\S]+?)(?=(?:\n?\(a\)|First find))/i);
        return {
            zh: mZh ? mZh[1].trim() : "",
            en: mEn ? mEn[1].trim() : ""
        };
    }

    function formatFullStepPromptHtml(ent) {
        if (!ent || !ent.problem) return "";
        const step = ent.problem.steps[ent.stepIdx];
        if (!step) return "";
        const parts = [];
        if (ent.stepIdx > 0) {
            const stem = extractProblemStem(ent.problem);
            const stemZh = stem.zh;
            const stemEn = stem.en;
            const curZh = String(step.promptZh || "");
            const curEn = String(step.promptEn || "");
            let stemHtml = "";
            if (lang === "en") {
                if (stemEn && !curEn.includes(stemEn)) stemHtml = Render.renderPrompt(stemEn);
            } else if (lang === "bi") {
                const bits = [];
                if (stemZh && !curZh.includes(stemZh)) bits.push(Render.renderPrompt(stemZh));
                if (stemEn && !curEn.includes(stemEn)) bits.push(`<span style="color:#94a3b8;">${Render.renderPrompt(stemEn)}</span>`);
                stemHtml = bits.join("<br>");
            } else {
                if (stemZh && !curZh.includes(stemZh)) stemHtml = Render.renderPrompt(stemZh);
            }
            if (stemHtml) parts.push(`<div class="prompt-stem">${stemHtml}</div>`);

            const hist = Array.isArray(ent.stepHistory) ? ent.stepHistory : [];
            if (hist.length > 0) {
                const curLbl = step.label || `(${String.fromCharCode(97 + ent.stepIdx)})`;
                const itemsHtml = hist.map((h) => {
                    const hLbl = Render.escapeHtml(h.label || "");
                    const hAns = Render.escapeHtml(h.displayAnswer || "");
                    if (h.wasWrong) {
                        return `<span class="prev-step-item was-wrong">⚠️ ${hLbl} 正確答案：${hAns}，用呢個數做 ${Render.escapeHtml(curLbl)}</span>`;
                    }
                    return `<span class="prev-step-item">✅ ${hLbl} 答案：${hAns}</span>`;
                }).join("");
                parts.push(`<div class="prev-steps-bar">${itemsHtml}</div>`);
            }
        }
        parts.push(`<div class="prompt-cur">${formatPromptText(step)}</div>`);
        return parts.join("");
    }

    function updateRevealButtonUI(ent) {
        const btn = $("btn-reveal-ans");
        if (!btn) return;
        if (!ent || mode === "practice" || (ent.stepWrongCount || 0) < 1) {
            btn.classList.add("hidden");
            return;
        }
        const lv = ent.hintLevel || 0;
        if (lv === 0) btn.textContent = "💡 提示 L1（方法・70%分）";
        else if (lv === 1) btn.textContent = "💡 提示 L2（中間式・40%分）";
        else if (lv === 2) btn.textContent = "👀 提示 L3（睇答案・0分）";
        else btn.textContent = "📘 重看 L3 解答（0分）";
        btn.classList.remove("hidden");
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
            updateRevealButtonUI(null);
            return;
        }
        const f = flavourById(ent.problem.flavour);
        const step = ent.problem.steps[ent.stepIdx];
        $("active-flavour-tag").textContent = ent.isRescue ? `🆘 救援Bonus · ${f.zh}` : `${f.icon} 第 ${f.num} 味 · ${f.zh}`;
        $("active-step-tag").textContent = ent.problem.steps.length > 1
            ? `弱點 ${ent.stepIdx + 1}/${ent.problem.steps.length} · ${step.label || ""}`
            : (step.label || "");
        $("active-prompt-bar").innerHTML = formatFullStepPromptHtml(ent);
        $("math-input").placeholder = getSafePlaceholder(step);
        if (curStageKey === "teacher_custom") {
            $("hud-stage").textContent = formatTeacherProgressText(ent);
        }
        updateRevealButtonUI(ent);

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
            const isRevealedZero = wasAutoFilled || stepHintLv >= 3;
            ent.autoFilled = false;
            const elapsedMs = performance.now() - ent.startedAt;
            let isCrit = false;
            let gained = 0;

            runStats.stepsCompleted = (runStats.stepsCompleted || 0) + 1;
            if (isRevealedZero) {
                runStats.revealedSteps = (runStats.revealedSteps || 0) + 1;
                runStats.hintedSteps = (runStats.hintedSteps || 0) + 1;
            } else {
                if (stepHintLv > 0) runStats.hintedSteps = (runStats.hintedSteps || 0) + 1;
                else runStats.independentCorrect = (runStats.independentCorrect || 0) + 1;
                runStats.totalMs += elapsedMs;
                recordStat(fId, "exact");
                const basePts = ent.enemy.tier === "boss" ? 220 : (ent.enemy.tier === "elite" ? 150 : 100);
                if (stepHintLv === 0) {
                    combo++;
                    if (combo > maxCombo) maxCombo = combo;
                    isCrit = elapsedMs < 9500 || combo >= 3;
                    const btMult = bulletTimeLeft > 0 ? 2 : 1;
                    const comboMult = Math.min(3, 1 + Math.floor(combo / 3) * 0.25);
                    gained = Math.max(0, Math.round(basePts * (isCrit ? 1.3 : 1) * comboMult * btMult));
                } else if (stepHintLv === 1) {
                    gained = Math.max(1, Math.round(basePts * 0.70));
                } else if (stepHintLv === 2) {
                    gained = Math.max(1, Math.round(basePts * 0.40));
                } else {
                    gained = 0;
                }
                score = Math.max(0, score + gained);
                fever = Math.min(100, fever + (isCrit ? 22 : (stepHintLv >= 2 ? 6 : 15)));
            }

            // 記錄本小題結果供後續小題顯示（只有自動填入/逾時才標 ⚠️；用 L1/L2 提示答啱唔加警告）
            ent.stepHistory = Array.isArray(ent.stepHistory) ? ent.stepHistory : [];
            ent.stepHistory.push({
                label: step.label || `(${String.fromCharCode(97 + ent.stepIdx)})`,
                displayAnswer: getStepDisplayAnswer(step),
                wasWrong: Boolean(wasAutoFilled)
            });

            $("graze-banner").classList.add("hidden");
            if ($("btn-reveal-ans")) $("btn-reveal-ans").classList.add("hidden");
            inputEl.value = "";
            updatePreview();

            scene3d.fireBeamAt(ent.enemy, isRevealedZero ? 0x67e8f9 : (isCrit ? 0xfef08a : 0x38e8ff), isCrit);
            flashScreen(isCrit ? "hit-gold" : "hit-cyan");

            ent.stepIdx++;
            if (ent.stepIdx >= ent.problem.steps.length) {
                runStats.problemsCompleted = (runStats.problemsCompleted || 0) + 1;
                // 擊倒！示範填入、睇答案或任何一級提示均不計入原書制霸
                const usedHint = !!(ent.usedHintOnProblem || stepHintLv > 0);
                if (!isRevealedZero && !usedHint && !ent.problem.isVariant && ent.problem.id) {
                    save.bookletDone[ent.problem.id] = true;
                }
                if (curStageKey === "teacher_custom") {
                    teacherAnsweredCount++;
                    $("hud-stage").textContent = formatTeacherProgressText(null);
                }
                if (isRevealedZero) {
                    SFX.fire(false, 0);
                    showFxPop("📘 提示／示範過關 (+0 · 不計制霸)", "exact", ent);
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
                showFxPop(isRevealedZero ? "📘 提示破除弱點 (+0)" : `🔓 弱點破除！+${gained}`, "boss", ent);
                updateConsoleForLocked();
                refreshEnemyCard(ent);
            }
            persistSave();
            updateHud();
        } else if (res.status === "graze") {
            recordStat(fId, "graze");
            recordErrorReason(classifyErrorReason(step, res, false));
            ent.grazed = true;
            ent.stepWrongCount = (ent.stepWrongCount || 0) + 1;
            recordMistakeEntry(ent.problem);
            combo = 0;
            SFX.graze();
            scene3d.fireBeamAt(ent.enemy, 0xfbbf24, false);
            scene3d.knockbackEnemy(ent.enemy, 6.5);
            flashScreen("hit-amber");
            showFxPop("💥 擦傷 1M！補尾刀！", "graze", ent);
            const gFb = lang === "en" ? res.feedbackEn : res.feedbackZh;
            showBanner(`${gFb}（已錯 ${ent.stepWrongCount} 次）`, false);
            updateRevealButtonUI(ent);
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
                showBanner(`❌ 錯因：${reason}${fbText ? `（${fbText}）` : ""}｜請再試一次（已錯 ${ent.stepWrongCount} 次，或按「💡 提示」分層查看）`, true);
            }
            updateRevealButtonUI(ent);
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
            runStats.mistakes.push(Object.assign({}, problem, { _runId: currentRunId }));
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
        if ($("to-prompt")) $("to-prompt").innerHTML = formatFullStepPromptHtml(ent);
        if ($("to-method")) $("to-method").textContent = `💡 解題方法：${hints.l1}`;
        if ($("to-ans")) $("to-ans").innerHTML = `參考答案：${Render.renderInputPreview(dispAns, step.answerType)}`;
        const hasNextStep = ent.stepIdx + 1 < ent.problem.steps.length;
        if ($("btn-timeout-next")) {
            if (hp <= 0) {
                $("btn-timeout-next").textContent = "📊 查看結算";
            } else if (hasNextStep) {
                const nextLbl = ent.problem.steps[ent.stepIdx + 1].label || "下一小題";
                $("btn-timeout-next").textContent = `▶ 用正確答案繼續 ${nextLbl}`;
            } else {
                $("btn-timeout-next").textContent = "▶ 下一題";
            }
        }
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
        // 多小題 (a) 逾時：保留敵人並把 (a) 正確答案記入 stepHistory，直接用正確值繼續做 (b)
        if (ent && ent.stepIdx + 1 < ent.problem.steps.length) {
            const prevStep = ent.problem.steps[ent.stepIdx];
            ent.stepHistory = Array.isArray(ent.stepHistory) ? ent.stepHistory : [];
            ent.stepHistory.push({
                label: prevStep.label || `(${String.fromCharCode(97 + ent.stepIdx)})`,
                displayAnswer: getStepDisplayAnswer(prevStep),
                wasWrong: true,
                timedOut: true
            });
            ent.stepIdx++;
            scene3d.knockbackEnemy(ent.enemy, 32);
            ent.startedAt = performance.now();
            ent.hintLevel = 0;
            ent.stepWrongCount = 0;
            ent.revealedAnswer = false;
            ent.autoFilled = false;
            $("math-input").value = "";
            updatePreview();
            lockEntity(ent.id);
            refreshEnemyCard(ent);
            if (curStageKey === "teacher_custom") {
                $("hud-stage").textContent = formatTeacherProgressText(ent);
            }
            focusInputSafe();
            return;
        }
        if (ent) {
            if (curStageKey === "teacher_custom") {
                teacherAnsweredCount++;
                $("hud-stage").textContent = formatTeacherProgressText(null);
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

        const totalAccounted = runStats.attempts + (runStats.revealedSteps || 0);
        const indepOk = runStats.independentCorrect || 0;
        const acc = totalAccounted > 0 ? Math.round((indepOk / totalAccounted) * 100) : 0;
        const avgSec = runStats.correct > 0 ? (runStats.totalMs / runStats.correct / 1000).toFixed(1) + "s" : "-";
        const actuallySolved = runStats.correct > 0 && score > 0;
        const hintCount = runStats.hintUsedCount || 0;
        const hintedSteps = runStats.hintedSteps || 0;
        const revealedSteps = runStats.revealedSteps || 0;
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
        const accNoteEl = $("res-acc-note");
        if (accNoteEl) {
            accNoteEl.textContent = `正確率計法：獨立答對 ${indepOk} ÷ 總作答 ${totalAccounted} 小題（用過提示／睇答案不計入獨立答對；本場共 ${hintedSteps} 小題使用提示）｜提示計分：L1 70% 分・L2 40% 分・L3 0 分（不扣至負數，使用提示不計制霸）`;
        }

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
            if (hintCount > 0 || hintedSteps > 0) {
                const hChip = document.createElement("span");
                hChip.className = "err-chip hint";
                hChip.textContent = `💡 提示小題：${hintedSteps} 小題（含睇答案 ${revealedSteps} 小題，不計制霸）`;
                errSum.appendChild(hChip);
            }
            errWrap.classList.toggle("hidden", entries.length === 0 && hintCount === 0 && hintedSteps === 0);
        }

        // 錯題簿（按重複錯誤次數顯示）
        const mWrap = $("res-mistakes-wrap");
        const mList = $("res-mistakes-list");
        if (mWrap && mList) {
            mList.innerHTML = "";
            const mCounts = runStats.mistakeCounts || {};
            const sortedMistakes = (runStats.mistakes || []).filter((m) => m && m._runId === currentRunId).slice().sort((a, b) => (mCounts[b.id] || 1) - (mCounts[a.id] || 1));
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

        // 作業完成碼（綁定身分優先；未登入者明示只防抄錯、不預填舊值）
        lastResultWasTeacher = (curStageKey === "teacher_custom");
        cloudConfirmedThisResult = false;
        pendingCloudUpload = null;
        lastResultCleared = cleared;
        lastResultAcc = acc;
        lastResultRank = rank;
        const sidInput = $("res-student-id");
        if (sidInput) {
            const bound = getBoundIdentity();
            sidInput.value = bound ? bound.id : "";
        }
        refreshCompletionCodeUI();
        // P0：老師任務完成後立即清除鎖定儲存，避免之後開無參數主頁變成永久陷阱
        if (lastResultWasTeacher && cleared) {
            teacherTaskCompleted = true;
            clearTeacherLockStorage();
        }
        const backBtn = $("btn-back-lobby");
        const exitTeacherBtn = $("btn-exit-teacher");
        if (backBtn) {
            backBtn.textContent = lastResultWasTeacher
                ? (cleared ? "✅ 完成，返回主頁" : "🏠 返回任務大廳")
                : "🏠 返回大廳";
        }
        if (exitTeacherBtn) {
            exitTeacherBtn.classList.toggle("hidden", !lastResultWasTeacher);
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
        if (runStats.mistakes.length > 0 && (!isTeacherLocked() || teacherTaskCompleted)) {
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

    function executeCloudUpload(submittedName, isManualClick) {
        const statusEl = $("res-cloud-status");
        const session = window.MathslandAuth && MathslandAuth.getSession ? MathslandAuth.getSession() : null;
        const ep = window.MATHSLAND_AUTH_CONFIG && window.MATHSLAND_AUTH_CONFIG.logEndpoint;
        if (!session || session.type !== "tcss" || !ep) {
            statusEl.textContent = "💾 已儲存至本機（登入校內 @tcss.edu.hk 帳號可同步雲端）";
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

    function cancelCloudUploadModal() {
        const modal = $("cloud-confirm-modal");
        if (modal) modal.classList.add("hidden");
        const pending = pendingCloudUpload;
        pendingCloudUpload = null;
        const statusEl = $("res-cloud-status");
        if (statusEl) statusEl.textContent = "💾 已取消雲端上載（僅存本機）";
        if (pending && !pending.isManualClick) {
            const chk = $("chk-cloud-sync");
            if (chk) chk.checked = false;
            try { localStorage.setItem("math8_cloud_sync_optin", "0"); } catch (_) {}
        }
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
        if (!cloudConfirmedThisResult || isManualClick) {
            const modal = $("cloud-confirm-modal");
            const sumEl = $("cloud-confirm-summary");
            const probsDone = runStats ? (runStats.problemsCompleted || 0) : 0;
            const stepsDone = runStats ? (runStats.stepsCompleted || 0) : 0;
            const clsTxt = session.cls ? session.cls : "（未設定）";
            if (sumEl) {
                sumEl.innerHTML =
                    `<div><strong>姓名／學號：</strong>${Render.escapeHtml(submittedName)}</div>` +
                    `<div><strong>班別：</strong>${Render.escapeHtml(clsTxt)}</div>` +
                    `<div><strong>分數：</strong>${score.toLocaleString()} 分｜${probsDone} 題（${stepsDone} 小題）</div>` +
                    `<div><strong>正確率：</strong>${lastResultAcc}%</div>` +
                    `<div><strong>完成碼：</strong><span style="word-break:break-all;">${Render.escapeHtml(lastCompletionCode || "-")}</span></div>` +
                    `<div><strong>雲端帳號：</strong>${Render.escapeHtml(session.email)}</div>`;
            }
            pendingCloudUpload = { isManualClick, submittedName };
            if (modal) {
                modal.classList.remove("hidden");
                statusEl.textContent = "⏳ 等待你確認上載資料…";
                return;
            }
        }
        executeCloudUpload(submittedName, isManualClick);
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

    function getFirstStepMethod(problem, step, stepIdx) {
        const fl = (problem && problem.flavour) || (step && step.answerType) || "";
        const pr = String((step && step.promptZh) || "");
        const lbl = String((step && step.label) || "");
        const sIdx = typeof stepIdx === "number" ? stepIdx : 0;

        if (fl === "percent") {
            if (step && step.unit === "percent" || /求.*(?:盈利|虧蝕)百分率|虧蝕%|盈利%/.test(pr + lbl)) {
                if (/虧蝕/.test(pr + lbl)) {
                    return "第一步：先計虧蝕金額（成本 − 售價），再除以成本乘 100%：虧蝕百分率 = (成本 − 售價) ÷ 成本 × 100%。";
                }
                return "第一步：先計盈利金額（售價 − 成本），再除以成本乘 100%：盈利百分率 = (售價 − 成本) ÷ 成本 × 100%。";
            }
            if (/求售價/.test(pr) || /售價/.test(lbl)) {
                if (/成本/.test(pr)) {
                    return "第一步：已知成本與盈利／虧蝕百分率，直接用 售價 = 成本 × (1 + 盈利%)（或 1 − 虧蝕%）。";
                }
                return "第一步：已知標價與折扣，直接用 售價 = 標價 × (1 − 折扣%)。";
            }
            if (/求成本/.test(pr) || /成本/.test(lbl)) {
                if (/標價/.test(pr)) {
                    return "第一步：已知標價較成本高出百分率，用 成本 × (1 + 加成%) = 標價，即 成本 = 標價 ÷ (1 + 加成%)。";
                }
                return "第一步：已知售價與盈利／虧蝕百分率，用 成本 × (1 ± 百分率) = 售價，移項得 成本 = 售價 ÷ (1 ± 百分率)。";
            }
            if (/求標價/.test(pr) || /標價/.test(lbl)) {
                if (/虧蝕\s*HK\$/.test(pr)) {
                    return "第一步：設標價為 x，分別以 x 表示成本（x ÷ (1 + 加成%)）與售價（x × 折數），再按「成本 − 售價 = 虧蝕金額」列方程。";
                }
                if (/成本/.test(pr)) {
                    return "第一步：設標價為 x，分別寫出售價 = x × (1 − 折扣%) 與 售價 = 成本 × (1 + 盈利%)，令兩式相等解 x。";
                }
                return "第一步：已知售價與折扣，設標價為 x，用 x × (1 − 折扣%) = 售價，即 標價 = 售價 ÷ (1 − 折扣%)。";
            }
            if (/小童人數/.test(pr + lbl)) return "第一步：設小童人數為 n，按百分率差寫出成人人數，再利用兩人數之差列方程求 n。";
            if (/總人數/.test(pr + lbl)) return "第一步：用上一步求得的小童人數計算成人人數，再把兩者相加求總人數。";
            if (/美欣/.test(pr + lbl)) return "第一步：美欣較可力高出指定百分率，用 美欣得分 = 可力得分 × (1 + 高出%)。";
            if (/嘉倩/.test(pr + lbl)) return "第一步：可力較嘉倩低指定百分率，用 嘉倩得分 × (1 − 低於%) = 可力得分，即 嘉倩得分 = 可力得分 ÷ (1 − 低於%)。";
            if ((step && step.answerType === "verdict") || /誰的得分最高|最高分/.test(pr + lbl)) {
                return "第一步：直接比較前面算出的三人得分，找出數值最高的一位。";
            }
            return "第一步：先辨認本小題要求的新值或原值，找準基準量再列式。";
        }
        if (fl === "factor") {
            if (sIdx > 0 || /由此/.test(pr)) {
                return "第一步：把上一小題的因式分解結果直接代入原式，觀察能否抽出公因式或套用平方差公式 A² − B² = (A+B)(A−B)。";
            }
            const exprPart = (pr.split("：")[1] || pr).replace(/\$/g, "");
            if (!/\+/.test(exprPart) && /-/.test(exprPart) && /\^2/.test(exprPart)) {
                return "第一步：辨認兩項皆為完全平方且中間為減號，寫成 A² − B² 後套用平方差公式 (A+B)(A−B)。";
            }
            if (/[a-z]\^3/i.test(exprPart)) {
                return "第一步：先抽出各項共有的最高次公因式到括號外，再檢查括號內是否仍可分解。";
            }
            return "第一步：檢查首尾項是否為完全平方（套用 (A±B)²），否則用十字相乘法分解二次三項式。";
        }
        if (fl === "subject") {
            const v = (step && step.subjectVar) || "目標字母";
            if (/\\frac[\s\S]*\\frac/.test(pr)) {
                return `第一步：把含目標主項「${v}」的分式留在等號一邊，另一邊通分合併後取倒數解出 ${v}。`;
            }
            if (/\\frac/.test(pr)) {
                return `第一步：先將分母乘到等號另一邊去分母並展開括號，再把所有含「${v}」的項移到同一邊。`;
            }
            return `第一步：先展開括號，把含目標主項「${v}」的項集中到等號同一邊，再抽公因式除過去。`;
        }
        if (fl === "indices") {
            if (/\([^)]+\)\^/.test(pr)) {
                return "第一步：先套用 (aᵐ)ⁿ = aᵐⁿ 展開括號外的指數，把括號內每個字母的指數乘開。";
            }
            return "第一步：用同底數除法法則 aᵐ ÷ aⁿ = aᵐ⁻ⁿ 合併分子與分母指數，最後把負指數移到分母。";
        }
        if (fl === "rounding") {
            const modeTxt = /上捨入/.test(pr) ? "上捨入（只要目標位後有非零數字就進位）"
                : (/下捨入/.test(pr) ? "下捨入（直接捨去目標位後的數字）"
                    : "四捨五入（睇緊接下一位是否 ≥5）");
            const placeTxt = /有效數字/.test(pr) ? "從第一個非零數字起數出目標有效位數"
                : (/位小數/.test(pr) ? "從小數點後起數出目標小數位（必要時補尾零）"
                    : (/十位/.test(pr) ? "圈出十位數字" : "圈出個位（整數位）"));
            return `第一步：先${placeTxt}，再按「${modeTxt}」處理後面數字。`;
        }
        if (fl === "ineq") {
            if ((step && step.answerType === "intlist") || /整數|偶數|奇數/.test(pr)) {
                return "第一步：在數線上標出 (a) 的解（若有第二條不等式先解出並取交集），再逐一數出符合條件的整數。";
            }
            if (/複合|或|及/.test(pr)) {
                return "第一步：先分別解出兩條不等式（同乘除負數必須反轉不等號），再按「及（交集）」或「或（聯集）」合併範圍。";
            }
            return "第一步：先去分母並展開括號，未知數移左、常數移右；最後同除負係數時必須反轉不等號方向。";
        }
        if (fl === "variation") {
            if (step && step.answerType === "verdict") {
                return "第一步：檢查上一步求得的數量是否為合理正整數，若為小數或負數即代表不可能。";
            }
            if (sIdx > 0) {
                return "第一步：利用 (a) 求得的公式，代入本小題給出的新數值計算或解方程。";
            }
            return "第一步：按題目變分關係寫出設式，代入已知數據建立方程求出變分常數。";
        }
        if (fl === "coord") {
            if (step && step.answerType === "verdict") return "第一步：比較前面求出的兩條斜率（相等＝平行或共線；相乘為 −1＝垂直）。";
            if (/面積/.test(pr)) return "第一步：列出三角形各頂點坐標，找水平或垂直邊作底與高，套用 ½ × 底 × 高。";
            if (/斜率|m_/.test(pr + lbl)) return "第一步：套用斜率公式 m = (y₂ − y₁) ÷ (x₂ − x₁)，注意分子分母減法順序要一致。";
            if (/逆時針轉 90°/.test(pr)) return "第一步：繞原點逆時針轉 90° 規則為 (x, y) → (−y, x)。";
            if (/順時針轉 90°|逆時針轉 270°/.test(pr)) return "第一步：繞原點順時針轉 90°（即逆時針 270°）規則為 (x, y) → (y, −x)。";
            if (/180°/.test(pr)) return "第一步：繞原點轉 180° 規則為 (x, y) → (−x, −y)。";
            if (/x\$?\s*軸反射/.test(pr)) return "第一步：沿 x 軸反射時 x 不變、y 變號：(x, y) → (x, −y)。";
            if (/y\$?\s*軸反射/.test(pr)) return "第一步：沿 y 軸反射時 y 不變、x 變號：(x, y) → (−x, y)。";
            if (/平移/.test(pr)) return "第一步：左右平移改 x 坐標（右加左減），上下平移改 y 坐標（上加下減）。";
            return "第一步：先寫出對應的坐標變換規則或斜率公式，再逐個坐標代入。";
        }
        return "第一步：先辨認本小題的要求與已知條件，寫出對應關係式。";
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

        // L1：只俾本小題方法／第一步（嚴禁最終答案及未來小題數字）
        let l1 = getFirstStepMethod(problem, step, stepIdx);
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
        if (lv >= 3) ent.revealedAnswer = true;
        $("sol-prompt").innerHTML = formatFullStepPromptHtml(ent);
        const badge = lv === 1
            ? "提示第 1/3 級：本小題方法（本小題 70% 分，不計制霸）"
            : lv === 2
                ? "提示第 2/3 級：關鍵中間式（本小題 40% 分，不計制霸）"
                : "提示第 3/3 級：本小題完整解答（本小題 0 分，不計制霸）";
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
        if (ent.hintLevel >= 3) ent.revealedAnswer = true;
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
        updateRevealButtonUI(getLockedEntity());
        focusInputSafe();
    }

    function handleEscapeKey(e) {
        if ($("teacher-action-modal") && !$("teacher-action-modal").classList.contains("hidden")) {
            e.preventDefault();
            closeTeacherActionModal();
            return true;
        }
        if ($("cloud-confirm-modal") && !$("cloud-confirm-modal").classList.contains("hidden")) {
            e.preventDefault();
            cancelCloudUploadModal();
            return true;
        }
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
            if (isTeacherLocked()) return;
            const b = e.target.closest(".seg-btn");
            if (!b) return;
            source = b.dataset.source;
            $("source-seg").querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
        });
        $("lang-seg").addEventListener("click", (e) => {
            if (isTeacherLocked()) return;
            const b = e.target.closest(".seg-btn");
            if (!b) return;
            lang = b.dataset.lang;
            $("lang-seg").querySelectorAll(".seg-btn").forEach((x) => x.classList.toggle("active", x === b));
        });
        document.querySelectorAll(".stage-card").forEach((c) => {
            c.addEventListener("click", () => {
                if (isTeacherLocked()) return;
                startStage(c.dataset.stage);
            });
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
            if (isTeacherLocked()) return;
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
                openSolutionModal();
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
        if ($("btn-cloud-confirm-cancel")) {
            $("btn-cloud-confirm-cancel").addEventListener("click", cancelCloudUploadModal);
        }
        if ($("btn-cloud-confirm-ok")) {
            $("btn-cloud-confirm-ok").addEventListener("click", () => {
                const modal = $("cloud-confirm-modal");
                if (modal) modal.classList.add("hidden");
                const pending = pendingCloudUpload;
                pendingCloudUpload = null;
                if (!pending) return;
                cloudConfirmedThisResult = true;
                executeCloudUpload(pending.submittedName, pending.isManualClick);
            });
        }
        if ($("res-student-id")) {
            $("res-student-id").addEventListener("input", (e) => {
                const bound = getBoundIdentity();
                if (bound) {
                    e.target.value = `${bound.cls ? bound.cls + " " : ""}${bound.name}（${bound.id}）`;
                    return;
                }
                refreshCompletionCodeUI();
            });
        }
        if ($("btn-wrong-id-help")) {
            $("btn-wrong-id-help").addEventListener("click", () => {
                const g = $("wrong-id-guide");
                if (!g) return;
                g.textContent = getWrongIdGuideText();
                g.classList.toggle("hidden");
            });
        }
        if ($("btn-banner-exit-teacher")) {
            $("btn-banner-exit-teacher").addEventListener("click", openExitTeacherModal);
        }
        if ($("btn-pause-exit-teacher")) {
            $("btn-pause-exit-teacher").addEventListener("click", openExitTeacherModal);
        }
        if ($("btn-tam-cancel")) {
            $("btn-tam-cancel").addEventListener("click", closeTeacherActionModal);
        }
        if ($("btn-tam-confirm")) {
            $("btn-tam-confirm").addEventListener("click", () => {
                const act = pendingTeacherAction;
                closeTeacherActionModal();
                if (!act) return;
                if (act.type === "exit") {
                    clearTeacherLock(true);
                    returnToLobby();
                } else if (act.type === "switch" && act.newConfig) {
                    const nc = act.newConfig;
                    teacherConfig = Object.assign({}, nc);
                    speedKey = nc.speed || "normal";
                    mode = nc.mode || "arcade";
                    teacherTaskCompleted = false;
                    try {
                        sessionStorage.setItem("math8_active_teacher_lock", JSON.stringify({
                            flavours: nc.flavours,
                            speed: nc.speed,
                            count: nc.count,
                            limit: nc.limit || 0,
                            mode: nc.mode,
                            sig: nc.sig,
                            studentId: nc.studentId || "",
                            signed: true,
                            started: false,
                            completed: false
                        }));
                    } catch (_) {}
                    syncTeacherBanner();
                    renderLobby();
                }
            });
        }
        if ($("btn-lobby-teacher-link")) {
            $("btn-lobby-teacher-link").addEventListener("click", () => {
                if (isTeacherLocked()) return;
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
        if ($("btn-exit-teacher")) {
            $("btn-exit-teacher").addEventListener("click", () => {
                clearTeacherLock(true);
                returnToLobby();
            });
        }
        $("btn-open-leaderboard").addEventListener("click", () => {
            if (isTeacherLocked()) return;
            openLeaderboard();
        });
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
                if (!assetsReady || !teacherConfig || teacherConfig.sigInvalid) return;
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
        const peBtn = $("btn-pause-exit-teacher");
        if (peBtn) peBtn.classList.toggle("hidden", !isTeacherLocked());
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
        // P0：老師任務已完成後返回主頁，必須解除鎖定並清除 URL 參數，回復全部正常入口
        if (teacherTaskCompleted) {
            clearTeacherLock(true);
        }
        $("pause-modal").classList.add("hidden");
        $("result-modal").classList.add("hidden");
        if ($("cloud-confirm-modal")) $("cloud-confirm-modal").classList.add("hidden");
        if ($("teacher-action-modal")) $("teacher-action-modal").classList.add("hidden");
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
        window.Math8SelfTest = { buildStepHints, extractStepSolution, extractProblemStem, getFirstStepMethod, containsAnswerLeak, fnv1a48, signTeacherPayload, getProblemTemplateKey };

        if (window.MATH8_GATE_READY) {
            const gate = await window.MATH8_GATE_READY;
            if (!gate || !gate.ok) return;
        }

        scene3d = M8.createScene3D($("gl"));
        // P1-6：立即可開局，毋須等全部 17 個 GLB 下載完成（未載完模型自動用發光幾何體後備）
        assetsReady = true;
        renderLobby();
        if (pendingTeacherAction && pendingTeacherAction.type === "switch" && pendingTeacherAction.newConfig) {
            openSwitchTeacherModal(pendingTeacherAction.newConfig);
        }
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
