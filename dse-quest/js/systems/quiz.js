(function () {
    "use strict";
    const DQ = window.DSEQuest;
    const SFX = DQ.SFX;

    const LANG_KEY = "mathsland_dse_mc_lang_v1";
    const LINK_TIME_LIMIT = 20.0;

    function createQuizSystem(opts) {
        const o = opts || {};
        const onOpen = o.onOpen || (() => {});
        const onClose = o.onClose || (() => {});
        const onRetry = o.onRetry || (() => {});
        const getHints = o.getHints || (() => 0);
        const consumeHint = o.consumeHint || (() => false);

        const modal = document.getElementById("quiz-modal");
        const titleEl = document.getElementById("qz-title");
        const topicEl = document.getElementById("qz-topic");
        const timerBar = document.getElementById("qz-timer-fill");
        const timerText = document.getElementById("qz-timer-text");
        const svgEl = document.getElementById("qz-svg");
        const qEl = document.getElementById("qz-question");
        const optsEl = document.getElementById("qz-options");
        const hintBtn = document.getElementById("qz-hint-btn");
        const langBtn = document.getElementById("qz-lang-btn");
        const explainBox = document.getElementById("qz-explain");
        const expAnsEl = document.getElementById("qz-exp-ans");
        const expTrickEl = document.getElementById("qz-exp-trick");
        const expBodyEl = document.getElementById("qz-exp-body");
        const contBtn = document.getElementById("qz-continue-btn");
        const retryBtn = document.getElementById("qz-retry-btn");
        const DEFAULT_CONT_TEXT = (contBtn && contBtn.textContent) || "明白了，繼續戰鬥！";
        let lastQuizCfg = null;
        let gauntlet = null;

        let lang = "zh";
        try { lang = localStorage.getItem(LANG_KEY) || "zh"; } catch (_) {}

        let usedIds = new Set();
        let active = false;
        let answered = false;
        let isReviewMode = false;
        let activeLimit = LINK_TIME_LIMIT;
        let currentQ = null;
        let currentDisplayOpts = [];
        let correctDisplayIdx = 0;
        let currentCb = null;
        let remaining = LINK_TIME_LIMIT;
        let timerId = null;
        let lastTick = 0;
        let hintUsed = false;
        let wrongInSession = 0;   // 單次破防內累計連錯題數（滿 3 題扣 1 粒心）
        let usedRetry = false;    // 是否按過「再練 1 題」補考（補中無 Simon 減速暴擊）
        let retryTransitionLock = false;

        function getBank() {
            if (typeof DSE_MC_BANK !== "undefined" && Array.isArray(DSE_MC_BANK)) return DSE_MC_BANK;
            return Array.isArray(window.DSE_MC_BANK) ? window.DSE_MC_BANK : [];
        }

        function getTopics() {
            if (typeof DSE_MC_TOPICS !== "undefined" && DSE_MC_TOPICS) return DSE_MC_TOPICS;
            return window.DSE_MC_TOPICS || null;
        }

        function pickQuestion(topics, minDiff, maxDiff) {
            const bank = getBank();
            if (!bank.length) return null;
            const allowed = Array.isArray(topics) && topics.length ? topics : ["alg", "vary", "poly"];
            let pool = bank.filter((q) => allowed.includes(q.topic));
            if (!pool.length) pool = bank;
            const lo = Number(minDiff) || 1;
            const hi = Number(maxDiff) || 4;
            if (lo > 1 || hi < 4) {
                const banded = pool.filter((q) => {
                    const d = Number(q.diff) || 1;
                    return d >= lo && d <= hi;
                });
                if (banded.length >= 4) pool = banded;
                else if (lo >= 2) {
                    const hard = pool.filter((q) => (Number(q.diff) || 1) >= lo);
                    if (hard.length >= 4) pool = hard;
                }
            }
            const fresh = pool.filter((q) => !usedIds.has(q.id));
            const src = fresh.length ? fresh : pool;
            if (!fresh.length) usedIds.clear();
            const q = src[Math.floor(Math.random() * src.length)];
            usedIds.add(q.id);
            return q;
        }

        function getQText(q) {
            const zh = window.DSE_MC_ZH && window.DSE_MC_ZH[q.id];
            if (lang === "zh" && zh && zh.q) return zh.q;
            return q.q;
        }

        function getQOpts(q) {
            const zh = window.DSE_MC_ZH && window.DSE_MC_ZH[q.id];
            if (lang === "zh" && zh && Array.isArray(zh.opts) && zh.opts.length === q.opts.length) return zh.opts;
            const roman = {
                "I only": "只有 I", "II only": "只有 II", "III only": "只有 III",
                "I and II only": "只有 I 及 II", "I and III only": "只有 I 及 III",
                "II and III only": "只有 II 及 III", "I, II and III": "I、II 及 III"
            };
            return lang === "zh" ? q.opts.map((s) => roman[s] || s) : q.opts.slice();
        }

        function prepareOptions(q) {
            const rawOpts = getQOpts(q);
            const indices = rawOpts.map((_, i) => i);
            if (!q.lockOrder) {
                for (let i = indices.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    const t = indices[i]; indices[i] = indices[j]; indices[j] = t;
                }
            }
            return {
                displayOpts: indices.map((origIdx) => ({ text: rawOpts[origIdx], origIdx })),
                correctIdx: indices.indexOf(q.ans)
            };
        }

        // 統一由同一數據源（correctLetter）生成詳解內嘅選項字母，避免洗牌後「綠標 D、詳解寫答案：A/B」矛盾
        function syncExplainLetters(text, correctLetter) {
            if (!text) return "";
            const L = String(correctLetter || "A").toUpperCase();
            return String(text)
                .replace(/(正確答案|答案|故選|應選|因此選|所以選|選項)(\s*[：:為是]?\s*)[（(]?([A-D])[）)]?(?![a-zA-Z0-9])/g, `$1$2${L}`)
                .replace(/(^|[，。；：、\s])(選)(\s*[：:為是]?\s*)[（(]?([A-D])[）)]?(?=\s|[。；，）)]|$)/g, `$1$2$3${L}`)
                .replace(/\b(Answer|Ans|Option)(\s*[：:is]?\s*)[(]?([A-D])[)]?(?![a-zA-Z0-9])/gi, `$1$2${L}`)
                .replace(/(?:[。.]|\s)[（(]([A-D])[）)]\s*$/g, `（${L}）`);
        }

        function typeset(el) {
            if (window.MathJax && typeof window.MathJax.typesetPromise === "function") {
                window.MathJax.typesetPromise([el]).catch(() => {});
            }
        }

        function renderCurrent() {
            if (!currentQ || !modal) return;
            const topicsMap = getTopics();
            const tInfo = topicsMap && topicsMap[currentQ.topic];
            const dLabels = { 1: "★ 基礎", 2: "★★ 核心", 3: "★★★ 進階", 4: "★★★★ 5** 摘星" };
            const dTag = dLabels[Number(currentQ.diff) || 1] || "★ 基礎";
            let tName = tInfo ? `${tInfo.icon} ${tInfo.name}` : currentQ.topic.toUpperCase();
            if (currentQ.topic === "alg") {
                const rawTxt = String((currentQ.q_zh || "") + " " + (currentQ.q || ""));
                tName = /比例|ratio|:\s*\d/i.test(rawTxt)
                    ? `${tInfo ? tInfo.icon : "📐"} 代數與比例`
                    : `${tInfo ? tInfo.icon : "📐"} 指數、因式分解、主項與比例`;
            }
            if (topicEl) topicEl.textContent = `${tName} · ${dTag}`;
            if (langBtn) langBtn.textContent = lang === "zh" ? "🌐 繁中" : "🌐 EN";
            if (svgEl) {
                svgEl.innerHTML = currentQ.svg || "";
                svgEl.classList.toggle("hidden", !currentQ.svg);
            }
            if (qEl) qEl.innerHTML = getQText(currentQ);
            if (optsEl) {
                const letters = ["A", "B", "C", "D"];
                optsEl.innerHTML = "";
                currentDisplayOpts.forEach((opt, idx) => {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "qz-opt";
                    btn.dataset.idx = String(idx);
                    btn.innerHTML = `<span class="qz-letter">${letters[idx]}</span><span class="qz-opt-txt">${opt.text}</span>`;
                    btn.addEventListener("click", () => selectAnswer(idx));
                    optsEl.appendChild(btn);
                });
            }
            updateHintBtn();
            typeset(modal);
        }

        function updateHintBtn() {
            if (!hintBtn) return;
            const count = getHints();
            hintBtn.textContent = `💡 50/50 (${count})`;
            hintBtn.title = "快捷鍵 H";
            hintBtn.disabled = answered || hintUsed || count <= 0;
        }

        function startTimer() {
            stopTimer();
            remaining = activeLimit;
            lastTick = performance.now();
            updateTimerUI();
            timerId = setInterval(() => {
                if (!active || answered) return;
                const now = performance.now();
                const dt = (now - lastTick) / 1000;
                lastTick = now;
                remaining = Math.max(0, remaining - dt);
                updateTimerUI();
            }, 80);
        }

        function stopTimer() {
            if (timerId) {
                clearInterval(timerId);
                timerId = null;
            }
        }

        function updateTimerUI() {
            if (usedRetry && !gauntlet && !isReviewMode) {
                if (timerBar) {
                    timerBar.style.width = "0%";
                    timerBar.classList.remove("warn");
                    timerBar.classList.add("over");
                }
                if (timerText) {
                    timerText.textContent = "🔁 補考模式：答對正常破防（無 Simon 減速暴擊）";
                    timerText.classList.add("over");
                }
                return;
            }
            const pct = Math.max(0, Math.min(100, (remaining / activeLimit) * 100));
            if (timerBar) {
                timerBar.style.width = pct + "%";
                timerBar.classList.toggle("warn", remaining > 0 && remaining <= 6);
                timerBar.classList.toggle("over", remaining <= 0);
            }
            if (timerText) {
                timerText.textContent = remaining > 0
                    ? `⚡ Simon 減速暴擊倒數：${remaining.toFixed(1)}s`
                    : "⏳ 已超時：答對仍可正常攻擊破防！";
                timerText.classList.toggle("over", remaining <= 0);
            }
        }

        function computeTrialRank(correctCount, total, totalTime) {
            const n = Math.max(1, Number(total) || 5);
            const ok = Math.max(0, Number(correctCount) || 0);
            const t = Math.max(0, Number(totalTime) || 0);
            if (ok === n && t <= n * 13.0) return "S";
            if (ok === n || (ok >= n - 1 && t <= n * 16.0)) return "A";
            if (ok >= Math.ceil(n * 0.6)) return "B";
            return "C";
        }

        function restoreSingleQuizButtons() {
            if (retryBtn && retryBtn.classList) retryBtn.classList.remove("hidden");
            if (contBtn) contBtn.textContent = DEFAULT_CONT_TEXT;
        }

        function finish(result) {
            stopTimer();
            active = false;
            const wasReview = isReviewMode;
            isReviewMode = false;
            gauntlet = null;
            restoreSingleQuizButtons();
            if (modal) modal.classList.add("hidden");
            const cb = currentCb;
            currentCb = null;
            currentQ = null;
            const payload = Object.assign({}, result, { isReview: wasReview });
            onClose(payload);
            if (cb) cb(payload);
        }

        function advanceOrFinishGauntlet(stepRes) {
            if (!gauntlet) {
                finish(stepRes);
                return;
            }
            const item = {
                correct: !!stepRes.correct,
                linkTime: !!stepRes.linkTime,
                timeUsed: Math.max(0, Number(stepRes.timeUsed) || 0),
                q: stepRes.q,
                isReview: true
            };
            gauntlet.results.push(item);
            if (typeof gauntlet.onStepResult === "function") {
                try { gauntlet.onStepResult(item); } catch (_) {}
            }

            if (gauntlet.step < gauntlet.total) {
                const nextQ = pickQuestion(gauntlet.topics, gauntlet.minDiff, gauntlet.maxDiff);
                if (nextQ) {
                    gauntlet.step++;
                    currentQ = nextQ;
                    const prep = prepareOptions(nextQ);
                    currentDisplayOpts = prep.displayOpts;
                    correctDisplayIdx = prep.correctIdx;
                    answered = false;
                    hintUsed = false;
                    if (explainBox) explainBox.classList.add("hidden");
                    if (retryBtn && retryBtn.classList) retryBtn.classList.add("hidden");
                    if (titleEl) titleEl.textContent = `${gauntlet.baseTitle}（第 ${gauntlet.step}/${gauntlet.total} 題）`;
                    if (contBtn) contBtn.textContent = gauntlet.step < gauntlet.total ? "下一題 ➔" : "查看試煉評級 🏆";
                    renderCurrent();
                    startTimer();
                    return;
                }
            }

            const gDone = gauntlet;
            const correctCount = gDone.results.filter((r) => r.correct).length;
            const linkCount = gDone.results.filter((r) => r.linkTime).length;
            const totalTime = Math.round(gDone.results.reduce((s, r) => s + r.timeUsed, 0) * 100) / 100;
            const rank = computeTrialRank(correctCount, gDone.total, totalTime);
            finish({
                completed: true,
                isTrial: true,
                tierId: gDone.tierId,
                recordKey: gDone.recordKey,
                baseTitle: gDone.baseTitle,
                correctCount,
                total: gDone.total,
                linkCount,
                totalTime,
                rank,
                results: gDone.results.slice()
            });
        }

        function cancelReview() {
            if (!active || !isReviewMode) return false;
            stopTimer();
            active = false;
            isReviewMode = false;
            gauntlet = null;
            restoreSingleQuizButtons();
            currentCb = null;
            currentQ = null;
            if (modal) modal.classList.add("hidden");
            onClose({ cancelled: true });
            return true;
        }

        function getQuestionSummary(qId) {
            const bank = getBank();
            const q = bank.find((item) => item && String(item.id) === String(qId));
            if (!q) return null;
            return {
                id: q.id,
                topic: q.topic,
                diff: Number(q.diff) || 1,
                text: getQText(q)
            };
        }

        function selectAnswer(idx) {
            if (!active || answered || !currentQ) return;
            answered = true;
            stopTimer();
            SFX.unlock();

            const isCorrect = idx === correctDisplayIdx;
            const timeUsed = activeLimit - remaining;
            // 「再練 1 題」補中只算普通破防，不觸發 Simon 減速暴擊
            const linkTime = isCorrect && !usedRetry && remaining > 0;

            // 自動同步寫入錯題本與能力雷達圖
            try {
                if (window.MathslandAuth && typeof window.MathslandAuth.recordAnswer === "function") {
                    window.MathslandAuth.recordAnswer(currentQ, isCorrect);
                }
            } catch (_) {}

            const buttons = optsEl ? optsEl.querySelectorAll(".qz-opt") : [];
            buttons.forEach((b, bi) => {
                b.disabled = true;
                if (bi === correctDisplayIdx) b.classList.add("correct");
                else if (bi === idx && !isCorrect) b.classList.add("wrong");
            });
            updateHintBtn();

            if (isCorrect) {
                if (linkTime) SFX.linkTime();
                else if (SFX.correctAnswer) SFX.correctAnswer();
                if (SFX.shieldBreak) setTimeout(() => SFX.shieldBreak(), 45);
                setTimeout(() => {
                    const resObj = { correct: true, linkTime, usedRetry, wrongInSession, timeUsed, q: currentQ };
                    if (gauntlet) advanceOrFinishGauntlet(resObj);
                    else finish(resObj);
                }, 360);
                return;
            }

            // 答錯：展開「📘 解題筆記」；戰鬥破防模式內累計連錯，滿 3 題強制扣 1 粒心並結束本次破防
            if (SFX.wrongAnswer) SFX.wrongAnswer(); else SFX.wrong();
            if (!gauntlet && !isReviewMode) {
                wrongInSession++;
            }
            const strikeOut = !gauntlet && !isReviewMode && wrongInSession >= 3;
            if (gauntlet) {
                if (retryBtn && retryBtn.classList) retryBtn.classList.add("hidden");
                if (contBtn) contBtn.textContent = gauntlet.step < gauntlet.total ? "下一題 ➔" : "查看試煉評級 🏆";
            } else if (strikeOut) {
                if (retryBtn && retryBtn.classList) retryBtn.classList.add("hidden");
                if (contBtn) contBtn.textContent = "💔 連錯 3 題：承受反噬扣 1 粒心";
            } else if (!isReviewMode && contBtn) {
                contBtn.textContent = DEFAULT_CONT_TEXT;
            }
            if (explainBox) {
                const letters = ["A", "B", "C", "D"];
                const correctLetter = letters[correctDisplayIdx] || "A";
                const correctOptText = (currentDisplayOpts[correctDisplayIdx] && currentDisplayOpts[correctDisplayIdx].text) || "";
                const strikeWarn = (!gauntlet && !isReviewMode)
                    ? (strikeOut
                        ? `<div style="margin-top:6px;padding:6px 9px;border-radius:8px;background:rgba(220,38,38,0.28);border:1px solid #f87171;color:#fecaca;font-weight:900;">💔 單次破防容錯：已錯 3/3 次！將強制扣 1 粒心並返回戰鬥！</div>`
                        : `<div style="margin-top:6px;color:#fde047;font-weight:800;">⚠️ 單次破防容錯：已錯 ${wrongInSession}/3 次（同一次破防內連錯滿 3 次扣 1 粒心）</div>`)
                    : "";
                if (expAnsEl) expAnsEl.innerHTML = `正確答案：<strong>${correctLetter}</strong> · ${correctOptText}${strikeWarn}`;
                if (expTrickEl) expTrickEl.innerHTML = currentQ.trick ? `💡 <strong>秒殺技：</strong>${syncExplainLetters(currentQ.trick, correctLetter)}` : "";
                if (expBodyEl) {
                    const syncedBody = currentQ.explain ? syncExplainLetters(currentQ.explain, correctLetter) : "";
                    expBodyEl.innerHTML = syncedBody ? `📖 <strong>詳解：</strong>${syncedBody}` : "";
                }
                explainBox.classList.remove("hidden");
                typeset(explainBox);
            }
        }

        if (contBtn) {
            contBtn.addEventListener("click", () => {
                if (!answered) return;
                const wrongStrikeout = !gauntlet && !isReviewMode && wrongInSession >= 3;
                const resObj = { correct: false, linkTime: false, usedRetry, wrongStrikeout, wrongInSession, timeUsed: activeLimit - remaining, q: currentQ };
                if (gauntlet) advanceOrFinishGauntlet(resObj);
                else finish(resObj);
            });
        }

        if (retryBtn) {
            retryBtn.addEventListener("click", () => {
                if (!active || !currentQ) return;
                if (!gauntlet && !isReviewMode && wrongInSession >= 3) return;
                retryTransitionLock = true;
                try {
                    onRetry();
                    const drillTopic = [currentQ.topic];
                    const lo = (lastQuizCfg && lastQuizCfg.minDiff) || 1;
                    const hi = (lastQuizCfg && lastQuizCfg.maxDiff) || 2;
                    const nextQ = pickQuestion(drillTopic, lo, hi);
                    if (!nextQ) return;
                    if (!gauntlet && !isReviewMode) {
                        usedRetry = true;
                        if (titleEl) titleEl.textContent = `${(lastQuizCfg && lastQuizCfg.title) || "✨ DSE 數學破防挑戰"}（補考・無暴擊 · 錯 ${wrongInSession}/3）`;
                    }
                    currentQ = nextQ;
                    const prep = prepareOptions(nextQ);
                    currentDisplayOpts = prep.displayOpts;
                    correctDisplayIdx = prep.correctIdx;
                    answered = false;
                    hintUsed = false;
                    if (explainBox) explainBox.classList.add("hidden");
                    renderCurrent();
                    if (usedRetry && !gauntlet && !isReviewMode) {
                        stopTimer();
                        updateTimerUI();
                    } else {
                        startTimer();
                    }
                } finally {
                    if (typeof requestAnimationFrame === "function") {
                        requestAnimationFrame(() => { retryTransitionLock = false; });
                    } else {
                        setTimeout(() => { retryTransitionLock = false; }, 120);
                    }
                }
            });
        }

        if (hintBtn) {
            hintBtn.addEventListener("click", () => {
                if (!active || answered || hintUsed) return;
                if (!consumeHint()) return;
                hintUsed = true;
                SFX.equip();
                const wrongIndices = [];
                currentDisplayOpts.forEach((_, i) => {
                    if (i !== correctDisplayIdx) wrongIndices.push(i);
                });
                // 隨機刪去 2 個錯誤選項
                for (let i = wrongIndices.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    const t = wrongIndices[i]; wrongIndices[i] = wrongIndices[j]; wrongIndices[j] = t;
                }
                const drop = wrongIndices.slice(0, 2);
                const buttons = optsEl ? optsEl.querySelectorAll(".qz-opt") : [];
                drop.forEach((di) => {
                    if (buttons[di]) {
                        buttons[di].disabled = true;
                        buttons[di].classList.add("eliminated");
                    }
                });
                updateHintBtn();
            });
        }

        if (langBtn) {
            langBtn.addEventListener("click", () => {
                if (!active || answered || !currentQ) return;
                lang = lang === "zh" ? "en" : "zh";
                try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
                const rawOpts = getQOpts(currentQ);
                currentDisplayOpts = currentDisplayOpts.map((item) => ({ text: rawOpts[item.origIdx], origIdx: item.origIdx }));
                renderCurrent();
            });
        }

        // 全鍵盤作答：1–4 / A–D 選答案、H 用 50/50、Space/Enter 繼續、R 再練 1 題
        if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
            window.addEventListener("keydown", (e) => {
                if (!active || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
                const tag = (typeof document !== "undefined" && document.activeElement && document.activeElement.tagName) || "";
                if (tag === "INPUT" || tag === "TEXTAREA") return;
                const code = e.code;
                if (!answered) {
                    const keyMap = {
                        Digit1: 0, Numpad1: 0, KeyA: 0,
                        Digit2: 1, Numpad2: 1, KeyB: 1,
                        Digit3: 2, Numpad3: 2, KeyC: 2,
                        Digit4: 3, Numpad4: 3, KeyD: 3
                    };
                    if (Object.prototype.hasOwnProperty.call(keyMap, code)) {
                        const idx = keyMap[code];
                        const btns = optsEl ? optsEl.querySelectorAll(".qz-opt") : [];
                        const targetBtn = btns && btns[idx];
                        if (idx < currentDisplayOpts.length && (!targetBtn || (!targetBtn.disabled && (!targetBtn.classList || !targetBtn.classList.contains("eliminated"))))) {
                            e.preventDefault();
                            selectAnswer(idx);
                        }
                        return;
                    }
                    if (code === "KeyH" && hintBtn && !hintBtn.disabled) {
                        e.preventDefault();
                        if (typeof hintBtn.click === "function") hintBtn.click();
                    }
                } else {
                    const expVisible = explainBox && explainBox.classList && !explainBox.classList.contains("hidden");
                    if ((code === "Space" || code === "Enter" || code === "NumpadEnter") && expVisible && contBtn) {
                        e.preventDefault();
                        if (typeof contBtn.click === "function") contBtn.click();
                    } else if (!gauntlet && code === "KeyR" && expVisible && retryBtn) {
                        e.preventDefault();
                        if (typeof retryBtn.click === "function") retryBtn.click();
                    }
                }
            });
        }

        function openQuiz(cfg, cb) {
            if (active) return false;
            gauntlet = null;
            restoreSingleQuizButtons();
            const c = cfg || {};
            lastQuizCfg = c;
            isReviewMode = !!c.isReview;
            activeLimit = LINK_TIME_LIMIT + Math.max(0, Number(c.bonusSec) || 0);
            let q = null;
            if (c.questionId) {
                q = getBank().find((item) => item && String(item.id) === String(c.questionId)) || null;
            }
            if (!q) q = pickQuestion(c.topics, c.minDiff, c.maxDiff);
            if (!q) {
                isReviewMode = false;
                if (cb) cb({ correct: true, linkTime: false, timeUsed: 0, q: null, isReview: false });
                return false;
            }
            currentQ = q;
            const prep = prepareOptions(q);
            currentDisplayOpts = prep.displayOpts;
            correctDisplayIdx = prep.correctIdx;
            currentCb = cb || null;
            active = true;
            answered = false;
            hintUsed = false;
            wrongInSession = 0;
            usedRetry = false;

            if (titleEl) titleEl.textContent = c.title || "✨ DSE 數學破防挑戰";
            if (explainBox) explainBox.classList.add("hidden");
            if (modal) modal.classList.remove("hidden");

            renderCurrent();
            startTimer();
            onOpen();
            return true;
        }

        function openTrialGauntlet(cfg, cb) {
            if (active) return false;
            const c = cfg || {};
            const total = Math.max(1, Number(c.count) || 5);
            lastQuizCfg = c;
            isReviewMode = true;
            activeLimit = LINK_TIME_LIMIT + Math.max(0, Number(c.bonusSec) || 0);
            const q = pickQuestion(c.topics, c.minDiff, c.maxDiff);
            if (!q) {
                isReviewMode = false;
                return false;
            }
            gauntlet = {
                tierId: c.tierId || "zone_trial",
                recordKey: c.recordKey || c.tierId || "zone_trial",
                baseTitle: c.title || "🏆 5** 摘星限時試煉",
                total,
                step: 1,
                topics: c.topics,
                minDiff: c.minDiff,
                maxDiff: c.maxDiff,
                onStepResult: typeof c.onStepResult === "function" ? c.onStepResult : null,
                results: []
            };
            currentQ = q;
            const prep = prepareOptions(q);
            currentDisplayOpts = prep.displayOpts;
            correctDisplayIdx = prep.correctIdx;
            currentCb = cb || null;
            active = true;
            answered = false;
            hintUsed = false;
            wrongInSession = 0;
            usedRetry = false;

            if (titleEl) titleEl.textContent = `${gauntlet.baseTitle}（第 1/${total} 題）`;
            if (retryBtn && retryBtn.classList) retryBtn.classList.add("hidden");
            if (contBtn) contBtn.textContent = total > 1 ? "下一題 ➔" : "查看試煉評級 🏆";
            if (explainBox) explainBox.classList.add("hidden");
            if (modal) modal.classList.remove("hidden");

            renderCurrent();
            startTimer();
            onOpen();
            return true;
        }

        return {
            openQuiz,
            openTrialGauntlet,
            computeTrialRank,
            isOpen: () => active || retryTransitionLock,
            isReviewOpen: () => active && isReviewMode,
            cancelReview,
            getQuestionSummary,
            getCount: () => getBank().length,
            pickQuestion
        };
    }

    DQ.createQuizSystem = createQuizSystem;
})();
