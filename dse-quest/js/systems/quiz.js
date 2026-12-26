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
        let lastQuizCfg = null;

        let lang = "zh";
        try { lang = localStorage.getItem(LANG_KEY) || "zh"; } catch (_) {}

        let usedIds = new Set();
        let active = false;
        let answered = false;
        let isReviewMode = false;
        let currentQ = null;
        let currentDisplayOpts = [];
        let correctDisplayIdx = 0;
        let currentCb = null;
        let remaining = LINK_TIME_LIMIT;
        let timerId = null;
        let lastTick = 0;
        let hintUsed = false;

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
            hintBtn.disabled = answered || hintUsed || count <= 0;
        }

        function startTimer() {
            stopTimer();
            remaining = LINK_TIME_LIMIT;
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
            const pct = Math.max(0, Math.min(100, (remaining / LINK_TIME_LIMIT) * 100));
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

        function finish(result) {
            stopTimer();
            active = false;
            const wasReview = isReviewMode;
            isReviewMode = false;
            if (modal) modal.classList.add("hidden");
            const cb = currentCb;
            currentCb = null;
            currentQ = null;
            const payload = Object.assign({}, result, { isReview: wasReview });
            onClose(payload);
            if (cb) cb(payload);
        }

        function cancelReview() {
            if (!active || !isReviewMode) return false;
            stopTimer();
            active = false;
            isReviewMode = false;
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
            const timeUsed = LINK_TIME_LIMIT - remaining;
            const linkTime = isCorrect && remaining > 0;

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
                else SFX.shieldBreak();
                setTimeout(() => finish({ correct: true, linkTime, timeUsed, q: currentQ }), 380);
                return;
            }

            // 答錯：展開「📘 解題筆記」讓學生看懂才繼續
            SFX.wrong();
            if (explainBox) {
                const letters = ["A", "B", "C", "D"];
                if (expAnsEl) expAnsEl.innerHTML = `正確答案：<strong>${letters[correctDisplayIdx]}</strong> · ${currentDisplayOpts[correctDisplayIdx].text}`;
                if (expTrickEl) expTrickEl.innerHTML = currentQ.trick ? `💡 <strong>秒殺技：</strong>${currentQ.trick}` : "";
                if (expBodyEl) expBodyEl.innerHTML = currentQ.explain ? `📖 <strong>詳解：</strong>${currentQ.explain}` : "";
                explainBox.classList.remove("hidden");
                typeset(explainBox);
            }
        }

        if (contBtn) {
            contBtn.addEventListener("click", () => {
                if (!answered) return;
                finish({ correct: false, linkTime: false, timeUsed: LINK_TIME_LIMIT - remaining, q: currentQ });
            });
        }

        if (retryBtn) {
            retryBtn.addEventListener("click", () => {
                if (!active || !currentQ) return;
                const drillTopic = [currentQ.topic];
                const lo = (lastQuizCfg && lastQuizCfg.minDiff) || 1;
                const hi = (lastQuizCfg && lastQuizCfg.maxDiff) || 2;
                const nextQ = pickQuestion(drillTopic, lo, hi);
                if (!nextQ) return;
                currentQ = nextQ;
                const prep = prepareOptions(nextQ);
                currentDisplayOpts = prep.displayOpts;
                correctDisplayIdx = prep.correctIdx;
                answered = false;
                hintUsed = false;
                if (explainBox) explainBox.classList.add("hidden");
                renderCurrent();
                startTimer();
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

        function openQuiz(cfg, cb) {
            if (active) return false;
            const c = cfg || {};
            lastQuizCfg = c;
            isReviewMode = !!c.isReview;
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

            if (titleEl) titleEl.textContent = c.title || "✨ DSE 數學破防挑戰";
            if (explainBox) explainBox.classList.add("hidden");
            if (modal) modal.classList.remove("hidden");

            renderCurrent();
            startTimer();
            onOpen();
            return true;
        }

        return {
            openQuiz,
            isOpen: () => active,
            isReviewOpen: () => active && isReviewMode,
            cancelReview,
            getQuestionSummary,
            getCount: () => getBank().length,
            pickQuestion
        };
    }

    DQ.createQuizSystem = createQuizSystem;
})();
