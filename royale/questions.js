// ============================================================================
// 咸魚遊戲 — 全校 S.1–S.6 分層數學題庫引擎（支援「年級＋課題鎖定」與「共享種子」）
// 同時輸出：1) 四選一 MC（解釋完整） 2) 極速是非題 3) 雙門選擇 4) 整數填答
//          5) 拍 7 跳大繩 6) 函數雷射陣 7) 大風吹 8) 蜂巢規則 9) 巨石斜坡 10) 足球 11) 湊24
// ============================================================================

(function (global) {
    const TOPICS = [
        { id: "num",   zh: "數與運算",     en: "Number" },
        { id: "alg",   zh: "代數與方程",   en: "Algebra" },
        { id: "geo",   zh: "幾何與求積",   en: "Geometry" },
        { id: "coord", zh: "坐標幾何",     en: "Coordinates" },
        { id: "trig",  zh: "三角學",       en: "Trigonometry" },
        { id: "stat",  zh: "統計概率數列", en: "Stats & Seq" }
    ];
    const GRADES = [
        { g: 0, label: "全校 S.1–S.6" },
        { g: 1, label: "S.1" },
        { g: 2, label: "S.2" },
        { g: 3, label: "S.3" },
        { g: 4, label: "S.4" },
        { g: 5, label: "S.5" },
        { g: 6, label: "S.6" }
    ];

    // 全域年級＋課題篩選（grade=0 代表全校不限；topics=[] 代表全課題）
    let _filter = { grade: 0, topics: [] };
    function setFilter(f) {
        if (!f || typeof f !== "object") return;
        const g = Math.max(0, Math.min(6, Number(f.grade) || 0));
        const t = Array.isArray(f.topics)
            ? f.topics.filter(id => TOPICS.some(x => x.id === id))
            : [];
        _filter = { grade: g, topics: t };
    }
    function getFilter() {
        return { grade: _filter.grade, topics: _filter.topics.slice() };
    }
    function effectiveGrade() {
        return _filter.grade > 0 ? _filter.grade : 6;
    }
    function allowsTopic(topicId) {
        return !_filter.topics.length || _filter.topics.includes(topicId);
    }
    function matchesBankItem(minG, maxG, topicId, relaxMax) {
        const g = _filter.grade;
        if (g > 0) {
            if ((minG || 1) > g) return false;
            if (!relaxMax && g > (maxG || 6)) return false;
        }
        if (_filter.topics.length && topicId && !_filter.topics.includes(topicId)) return false;
        return true;
    }
    function filterBank(list, getMeta) {
        if (!Array.isArray(list) || !list.length) return [];
        let pool = list.filter(it => {
            const m = getMeta(it);
            return matchesBankItem(m.minG, m.maxG, m.topic, false);
        });
        if (pool.length) return pool;
        // 僅放寬 maxG（永不突破 minG <= grade，絕不跨高年級出題！）
        pool = list.filter(it => {
            const m = getMeta(it);
            return matchesBankItem(m.minG, m.maxG, m.topic, true);
        });
        if (pool.length) return pool;
        // 若所選課題在該年級完全無題（例如 S.1 只勾了「三角學」），退回該年級全課題，仍絕不跨高年級！
        if (_filter.grade > 0) {
            pool = list.filter(it => (getMeta(it).minG || 1) <= _filter.grade);
            if (pool.length) return pool;
        }
        return list;
    }

    // ---------- 可重現的亂數（mulberry32） ----------
    function mulberry32(seed) {
        let a = seed >>> 0;
        return function () {
            a = (a + 0x6D2B79F5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    let _rng = Math.random;
    function setSeed(n) { _rng = (n === null || n === undefined) ? Math.random : mulberry32(n); }
    function makeRng(n) { return mulberry32(n); }

    function randInt(a, b) { return Math.floor(_rng() * (b - a + 1)) + a; }
    function pick(arr) { return arr[Math.floor(_rng() * arr.length)]; }
    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(_rng() * (i + 1));
            const t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
    }

    // 小工具：數字轉 Unicode 上標（消除裸 ^ 符號）
    function toSup(n) {
        const map = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹" };
        return String(n).split("").map(ch => map[ch] || ch).join("");
    }

    // 小工具：把合數分解為簡短乘式（用於質數題解釋）
    function factorHint(n) {
        for (let d = 2; d * d <= n; d++) {
            if (n % d === 0) return `${n}=${d}×${n / d}`;
        }
        return String(n);
    }

    // 1) 四選一快節奏 MC（給「🟦 真相玻璃橋」「🏃‍♂️ 障礙賽」「🧱 洞洞牆」「🏆 搶山丘」「⚖️ 拔河」）
    function makeMcQuestion(lang) {
        const isZh = lang !== "en";
        const gCap = effectiveGrade();
        const bank = global.ROYALE_Q_BANK && global.ROYALE_Q_BANK.mc;
        if (bank && bank.length && _rng() < 0.65) {
            const pool = filterBank(bank, it => ({ minG: it.minG, maxG: it.maxG, topic: it.topic }));
            if (pool.length) {
                const item = pick(pool);
                const correctText = item.opts[item.ans];
                const opts = shuffle(item.opts);
                const exp = isZh ? (item.expZh || `正確答案是 ${correctText}。`) : (item.expEn || `Correct answer: ${correctText}.`);
                return {
                    q: isZh ? item.zh : item.en,
                    opts,
                    ans: opts.indexOf(correctText),
                    exp,
                    topic: item.topic || "num",
                    minG: item.minG || 1
                };
            }
        }

        // 動態生成器：只納入符合目前年級＋課題的題型
        const allowedKinds = [];
        if (allowsTopic("num")) allowedKinds.push(0, 2, 4);        // 有向數、百分法、質數
        if (allowsTopic("alg")) allowedKinds.push(1);              // 一元一次方程
        if (gCap >= 2 && allowsTopic("geo")) allowedKinds.push(3, 6); // 畢氏定理、多邊形內角和
        if (gCap >= 2 && allowsTopic("num")) allowedKinds.push(5); // 指數律
        if (gCap >= 3 && allowsTopic("coord")) allowedKinds.push(7); // 斜率
        if (!allowedKinds.length) {
            allowedKinds.push(0, 1, 2, 4);
            if (gCap >= 2) allowedKinds.push(3, 5, 6);
            if (gCap >= 3) allowedKinds.push(7);
        }
        const kind = pick(allowedKinds);

        if (kind === 0) {
            const a = randInt(-9, 12), b = randInt(2, 9), c = randInt(-8, 10);
            const ansVal = a + b * c;
            const distractors = new Set([ansVal]);
            const alt = (a + b) * c;
            if (alt !== ansVal) distractors.add(alt);
            while (distractors.size < 4) distractors.add(ansVal + pick([-12, -6, -4, -2, -1, 1, 2, 4, 6, 10]));
            const opts = shuffle(Array.from(distractors).slice(0, 4)).map(String);
            return {
                q: isZh ? `計算：${a} + (${b}) × (${c}) = ?` : `Evaluate: ${a} + (${b}) × (${c}) = ?`,
                opts, ans: opts.indexOf(String(ansVal)),
                exp: isZh ? `先乘後加：${b}×(${c})=${b * c}，再加 ${a} 得 ${ansVal}。` : `Multiply first: ${b}×(${c})=${b * c}, then +${a} = ${ansVal}.`,
                topic: "num", minG: 1
            };
        }
        if (kind === 1) {
            const x = randInt(-6, 9);
            const m = randInt(2, 6);
            const k = randInt(-10, 12);
            const rhs = m * x + k;
            const kStr = k >= 0 ? `+ ${k}` : `- ${Math.abs(k)}`;
            const distractors = new Set([x]);
            while (distractors.size < 4) distractors.add(x + pick([-4, -3, -2, -1, 1, 2, 3, 4]));
            const opts = shuffle(Array.from(distractors).slice(0, 4)).map(v => `x = ${v}`);
            return {
                q: isZh ? `解方程：${m}x ${kStr} = ${rhs}` : `Solve: ${m}x ${kStr} = ${rhs}`,
                opts, ans: opts.indexOf(`x = ${x}`),
                exp: isZh ? `移項得 ${m}x = ${rhs - k}，除以 ${m} 得 x = ${x}。` : `${m}x = ${rhs - k}, so x = ${x}.`,
                topic: "alg", minG: 1
            };
        }
        if (kind === 2) {
            const price = pick([80, 120, 150, 200, 250, 300, 400, 500]);
            const pct = pick([10, 20, 25, 30, 40]);
            const ansVal = Math.round(price * (100 - pct) / 100);
            const distractors = new Set([ansVal, price - pct, Math.round(price * pct / 100), Math.round(price * (100 + pct) / 100)]);
            while (distractors.size < 4) distractors.add(ansVal + pick([-20, 15, 25, 30, 45]));
            const opts = shuffle(Array.from(distractors).slice(0, 4)).map(v => `$${v}`);
            return {
                q: isZh ? `原價 $${price}，現享 ${pct}% 折扣（${(100 - pct) / 10} 折），折後售價是多少？`
                        : `Original price $${price}, ${pct}% off. What is the sale price?`,
                opts, ans: opts.indexOf(`$${ansVal}`),
                exp: isZh ? `折後價 = $${price} × (1 − ${pct}%) = $${ansVal}。` : `Sale price = $${price} × (1 − ${pct}%) = $${ansVal}.`,
                topic: "num", minG: 1
            };
        }
        if (kind === 3) {
            const triples = [[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[7,24,25]];
            const [a, b, c] = pick(triples);
            const distractors = new Set([c, a + b, Math.abs(b - a), c + 2]);
            while (distractors.size < 4) distractors.add(c + pick([-1, 1, 3, 4]));
            const opts = shuffle(Array.from(distractors).slice(0, 4)).map(String);
            return {
                q: isZh ? `直角三角形兩條直角邊長為 ${a} 及 ${b}，求斜邊長度。`
                        : `A right-angled triangle has legs ${a} and ${b}. Find the hypotenuse.`,
                opts, ans: opts.indexOf(String(c)),
                exp: isZh ? `畢氏定理：√(${a}²+${b}²) = √${a * a + b * b} = ${c}。` : `Pythagoras: √(${a}²+${b}²) = ${c}.`,
                topic: "geo", minG: 2
            };
        }
        if (kind === 4) {
            const primes = [17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73];
            const comps  = [21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93];
            const p = pick(primes);
            const chosenC = shuffle(comps).slice(0, 3);
            const opts = shuffle([p].concat(chosenC)).map(String);
            const why = chosenC.map(factorHint).join("、");
            return {
                q: isZh ? "以下哪一個數字是「質數」(Prime Number)？" : "Which of the following is a Prime Number?",
                opts, ans: opts.indexOf(String(p)),
                exp: isZh ? `${p} 只有 1 與自身為因數；其餘為合數：${why}。` : `${p} is prime; others are composite: ${why}.`,
                topic: "num", minG: 1
            };
        }
        if (kind === 5) {
            const a = randInt(2, 5), b = randInt(2, 4), c = randInt(1, 3);
            const exp = a + b - c;
            const distractors = new Set([exp, a * b - c, a + b + c, Math.max(1, a + b - c - 2)]);
            while (distractors.size < 4) distractors.add(exp + randInt(1, 6));
            const opts = shuffle(Array.from(distractors).slice(0, 4)).map(e => `x${toSup(e)}`);
            return {
                q: isZh ? `化簡：x${toSup(a)} × x${toSup(b)} ÷ x${toSup(c)}` : `Simplify: x${toSup(a)} × x${toSup(b)} ÷ x${toSup(c)}`,
                opts, ans: opts.indexOf(`x${toSup(exp)}`),
                exp: isZh ? `同底乘加除減：${a}+${b}−${c} = ${exp}，故為 x${toSup(exp)}。` : `Same base: ${a}+${b}−${c} = ${exp}.`,
                topic: "num", minG: 2
            };
        }
        if (kind === 6) {
            const n = pick([3, 4, 5, 6, 8]);
            const ansVal = (n - 2) * 180;
            const opts = shuffle([ansVal, n * 180, (n - 1) * 180, (n - 2) * 90]).map(v => `${v}°`);
            return {
                q: isZh ? `一個 ${n} 邊形的內角和是多少度？` : `What is the angle sum of a ${n}-sided polygon?`,
                opts, ans: opts.indexOf(`${ansVal}°`),
                exp: isZh ? `內角和公式：(n−2)×180° = (${n}−2)×180° = ${ansVal}°。` : `(${n}−2)×180° = ${ansVal}°.`,
                topic: "geo", minG: 2
            };
        }
        const x1 = randInt(-3, 3), y1 = randInt(-3, 3);
        const dx = pick([1, 2, 3]), m = pick([-3, -2, -1, 1, 2, 3]);
        const x2 = x1 + dx, y2 = y1 + m * dx;
        const distractors = new Set([m, -m, m + 1, m - 1]);
        while (distractors.size < 4) distractors.add(m + pick([-2, 2, 3]));
        const opts = shuffle(Array.from(distractors).slice(0, 4)).map(String);
        return {
            q: isZh ? `求通過 (${x1}, ${y1}) 與 (${x2}, ${y2}) 的直線斜率。`
                    : `Find the slope of the line joining (${x1}, ${y1}) and (${x2}, ${y2}).`,
            opts, ans: opts.indexOf(String(m)),
            exp: isZh ? `斜率 = (${y2}−${y1})/(${x2}−${x1}) = ${y2 - y1}/${dx} = ${m}。` : `Slope = (${y2}−${y1})/(${x2}−${x1}) = ${m}.`,
            topic: "coord", minG: 3
        };
    }

    // 2) 極速是非題（木頭人／傳炸彈／入子彈）
    function makeTrueFalseQuestion(lang) {
        const isZh = lang !== "en";
        const gCap = effectiveGrade();
        const bank = global.ROYALE_Q_BANK && global.ROYALE_Q_BANK.tf;
        if (bank && bank.length && _rng() < 0.72) {
            const pool = filterBank(bank, it => ({ minG: it.minG, maxG: it.maxG, topic: it.topic }));
            if (pool.length) {
                const item = pick(pool);
                return {
                    text: isZh ? item.zh : item.en,
                    isTrue: !!item.isTrue,
                    exp: isZh ? (item.expZh || "") : (item.expEn || ""),
                    topic: item.topic || "num"
                };
            }
        }
        const isTrue = _rng() < 0.5;
        const allowedT = [0, 1, 2];
        if (gCap >= 2) allowedT.push(3);
        if (gCap >= 3) allowedT.push(4);
        const t = pick(allowedT);
        if (t === 0) {
            const a = randInt(2, 9), b = randInt(2, 9);
            const real = a * b;
            const shown = isTrue ? real : real + pick([-2, -1, 1, 2, 3]);
            return { text: `${a} × ${b} = ${shown}`, isTrue, exp: isZh ? `${a} × ${b} 正確值為 ${real}。` : `${a} × ${b} = ${real}.` };
        }
        if (t === 1) {
            const base = pick([2, 3, 4, 5]), exp = pick([2, 3]);
            const real = Math.pow(base, exp);
            const shown = isTrue ? real : base * exp;
            if (!isTrue && shown === real) return { text: `2³ = 6`, isTrue: false, exp: isZh ? `2³ = 2×2×2 = 8，不是 2×3 = 6。` : `2³ = 8, not 6.` };
            return { text: `${base}${toSup(exp)} = ${shown}`, isTrue, exp: isZh ? `${base}${toSup(exp)} = ${real}。` : `${base}${toSup(exp)} = ${real}.` };
        }
        if (t === 2) {
            const n = pick([2, 3, 5, 7, 11, 13, 17, 19, 23]);
            const c = pick([9, 15, 21, 27, 33, 39, 49, 51]);
            const v = isTrue ? n : c;
            return {
                text: isZh ? `${v} 是質數` : `${v} is a prime number`, isTrue,
                exp: isTrue ? (isZh ? `${v} 只有 1 和 ${v} 兩個正因數，是質數。` : `${v} is prime.`) : (isZh ? `${v} 是合數：${factorHint(v)}。` : `${v} is composite: ${factorHint(v)}.`)
            };
        }
        if (t === 3) {
            const sq = pick([4, 5, 6, 7, 8, 9, 11, 12]);
            const shown = isTrue ? sq : sq + pick([-1, 1, 2]);
            return { text: `√${sq * sq} = ${shown}`, isTrue, exp: isZh ? `√${sq * sq} = ${sq}。` : `√${sq * sq} = ${sq}.` };
        }
        const pairs = [
            { text: "sin 30° = 0.5", isTrue: true, minG: 3, exp: "特別角：sin 30° = 1/2 = 0.5。" },
            { text: "cos 60° = 0.5", isTrue: true, minG: 3, exp: "特別角：cos 60° = 1/2 = 0.5。" },
            { text: "tan 45° = 1", isTrue: true, minG: 3, exp: "特別角：tan 45° = 1。" },
            { text: "sin 90° = 0", isTrue: false, minG: 4, exp: "sin 90° = 1（cos 90° 才是 0）。" },
            { text: "(-3)² = -9", isTrue: false, minG: 1, exp: "(−3)² = +9。" },
            { text: "5⁰ = 1", isTrue: true, minG: 2, exp: "非零數的 0 次方恆為 1。" },
            { text: "log₁₀ 100 = 2", isTrue: true, minG: 4, exp: "因為 10² = 100。" },
            { text: "2³ × 2² = 2⁶", isTrue: false, minG: 2, exp: "同底相乘指數相加：2³⁺² = 2⁵。" }
        ].filter(p => p.minG <= gCap);
        return pick(pairs);
    }

    // 3) 雙門極速算式（給「🏃‍♂️ 公式障礙衝刺賽」撞擊門使用：左門 vs 右門！）
    function makeGateQuestion(lang) {
        const mc = makeMcQuestion(lang);
        const correct = mc.opts[mc.ans];
        const wrong = mc.opts.find((_, i) => i !== mc.ans);
        const leftIsCorrect = _rng() < 0.5;
        return {
            q: mc.q,
            leftText: leftIsCorrect ? correct : wrong,
            rightText: leftIsCorrect ? wrong : correct,
            correctSide: leftIsCorrect ? "left" : "right",
            correctText: correct,
            exp: mc.exp
        };
    }

    // 4) 整數填答救命題（給「👻 數學捉迷藏」被捉時輸入數字使用）
    function makeNumericQuestion(lang) {
        const isZh = lang !== "en";
        const gCap = effectiveGrade();
        const bank = global.ROYALE_Q_BANK && global.ROYALE_Q_BANK.num;
        if (bank && bank.length && _rng() < 0.65) {
            const pool = filterBank(bank, it => ({ minG: it.minG, maxG: it.maxG, topic: it.topic }));
            if (pool.length) {
                const item = pick(pool);
                return { q: isZh ? item.zh : item.en, ans: item.ans, exp: isZh ? (item.expZh || `答案是 ${item.ans}。`) : (item.expEn || `Answer: ${item.ans}.`) };
            }
        }
        const kinds = [0, 1, 2, 5, 6];
        if (gCap >= 2) kinds.push(3, 4);
        const kind = pick(kinds);
        if (kind === 0) {
            const a = randInt(3, 18), b = randInt(2, 9), c = randInt(2, 9);
            const sub = _rng() < 0.45;
            const ans = sub ? (a + b * c) : (a * b - c);
            return { q: sub ? `${a} + ${b} × ${c} = ?` : `${a} × ${b} − ${c} = ?`, ans, exp: isZh ? `先乘後加減，答案為 ${ans}。` : `Multiply before adding/subtracting: ${ans}.` };
        }
        if (kind === 1) {
            const a = randInt(2, 8), x = randInt(-6, 12), b = randInt(-15, 18);
            const rhs = a * x + b;
            const bStr = b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
            return { q: isZh ? `解方程：${a}x ${bStr} = ${rhs}，x = ?` : `Solve: ${a}x ${bStr} = ${rhs}, x = ?`, ans: x, exp: isZh ? `${a}x = ${rhs - b} ⇒ x = ${x}。` : `x = ${x}.` };
        }
        if (kind === 2) {
            const pct = pick([10, 15, 20, 25, 30, 40, 50, 75]);
            const base = pick([40, 60, 80, 100, 120, 160, 200, 300, 400]);
            const ans = Math.round(base * pct / 100);
            return { q: isZh ? `${base} 的 ${pct}% = ?` : `${pct}% of ${base} = ?`, ans, exp: isZh ? `${base} × ${pct/100} = ${ans}。` : `Answer: ${ans}.` };
        }
        if (kind === 3) {
            const pairs = [
                ["2³ + 5 = ?", 13], ["2⁴ + 3 = ?", 19], ["2⁵ = ?", 32], ["3³ − 7 = ?", 20],
                ["4² + 3² = ?", 25], ["5² − 3² = ?", 16], ["6² + 8² = ?", 100], ["7² − 9 = ?", 40],
                ["2⁶ = ?", 64], ["3⁴ = ?", 81], ["9² − 11 = ?", 70], ["10² − 35 = ?", 65]
            ];
            const [q, ans] = pick(pairs);
            return { q, ans, exp: isZh ? `計算乘方後得 ${ans}。` : `Answer: ${ans}.` };
        }
        if (kind === 4) {
            const triples = [[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]];
            const [a, b, c] = pick(triples);
            return { q: isZh ? `直角三角形兩直角邊為 ${a} 及 ${b}，斜邊 = ?` : `Right triangle legs ${a} & ${b}. Hypotenuse = ?`, ans: c, exp: isZh ? `√(${a}²+${b}²) = ${c}。` : `√(${a}²+${b}²) = ${c}.` };
        }
        if (kind === 5) {
            const A = randInt(25, 85), B = randInt(25, 80);
            const C = 180 - A - B;
            return { q: isZh ? `三角形兩內角為 ${A}° 及 ${B}°，第三角（度）= ?` : `Triangle angles ${A}° and ${B}°. 3rd angle = ?`, ans: C, exp: isZh ? `180° − ${A}° − ${B}° = ${C}°。` : `180° − ${A}° − ${B}° = ${C}°.` };
        }
        const a1 = randInt(2, 15), d = randInt(3, 9);
        const ans = a1 + 3 * d;
        return { q: isZh ? `等差數列下一項：${a1}, ${a1 + d}, ${a1 + 2 * d}, ?` : `Next term: ${a1}, ${a1 + d}, ${a1 + 2 * d}, ?`, ans, exp: isZh ? `每項加 ${d}：${a1 + 2 * d} + ${d} = ${ans}。` : `Common difference +${d}: ${ans}.` };
    }

    // 5) 拍 7 跳大繩題庫（逢 7 或 7 的倍數必跳！嚴守年級分層，S.1–S.2 絕不出 sin/cos/tan/log）
    function isClapSeven(n) {
        const v = Math.abs(Math.round(n));
        return (v > 0 && v % 7 === 0) || String(v).includes("7");
    }

    function makeSevenQuestion(lang, wave) {
        const w = wave || 1;
        const gCap = effectiveGrade();
        const wantSeven = _rng() < 0.52;
        const bank = global.ROYALE_Q_BANK && global.ROYALE_Q_BANK.seven;
        if (bank && bank.length && (w >= 2 || gCap >= 4) && _rng() < 0.55) {
            const filtered = filterBank(bank, it => ({ minG: it[2] || 1, maxG: it[3] || 6, topic: it[4] || "num" }));
            const pool = filtered.filter(([, v]) => isClapSeven(v) === wantSeven);
            if (pool.length) {
                const [text, val] = pick(pool);
                const sevenFlag = isClapSeven(val);
                return {
                    text, val, isSeven: sevenFlag,
                    exp: sevenFlag ? `${text} = ${val}（含 7 或 7 的倍數，必跳！）` : `${text} = ${val}（非 7 且非 7 的倍數，站穩！）`
                };
            }
        }

        // 第 7 圈起且 S.3 以上：才出現 sin/cos/tan
        if (gCap >= 3 && w >= 5 && _rng() < 0.55) {
            const trigSeven = [
                ["14 sin 30°", 7], ["28 cos 60°", 14], ["7 tan 45°", 7], ["21 tan 45°", 21],
                ["34 sin 30°", 17], ["54 sin 30°", 27], ["42 sin 30°", 21], ["56 cos 60°", 28],
                ["70 cos 60°", 35], ["14 cos 60° + 10", 17], ["√49 × tan 45°", 7], ["28 sin 30° + 7", 21]
            ];
            const trigSafe = [
                ["12 sin 30°", 6], ["16 cos 60°", 8], ["10 tan 45°", 10], ["18 sin 30°", 9],
                ["20 cos 60°", 10], ["24 sin 30°", 12], ["30 cos 60°", 15], ["32 sin 30°", 16],
                ["8 tan 45° + 5", 13], ["12 cos 60° + 12", 18], ["√36 × tan 45°", 6], ["40 cos 60°", 20]
            ];
            const [text, val] = pick(wantSeven ? trigSeven : trigSafe);
            const sf = isClapSeven(val);
            return { text, val, isSeven: sf, exp: `${text} = ${val}（${sf ? "逢 7 必跳" : "非 7 站穩"}）` };
        }

        // 第 3 圈起且 S.2 以上：開方與指數
        if (gCap >= 2 && w >= 3 && _rng() < 0.65) {
            const advSeven = [
                ["√49", 7], ["√196", 14], ["√441", 21], ["2³ − 1", 7], ["2⁴ − 2", 14],
                ["3³ − 10", 17], ["5² + 2", 27], ["4² + 5", 21], ["2⁵ − 4", 28],
                ["84 ÷ 3", 28], ["63 ÷ 3", 21], ["√64 − 1", 7], ["6² + 1", 37], ["7²", 49]
            ];
            const advSafe = [
                ["√36", 6], ["√64", 8], ["√81", 9], ["√144", 12], ["√169", 13],
                ["2⁴", 16], ["2⁵", 32], ["3³ − 3", 24], ["5² − 5", 20], ["4² + 3", 19],
                ["96 ÷ 4", 24], ["72 ÷ 3", 24], ["6² − 6", 30], ["√100 + 5", 15]
            ];
            const [text, val] = pick(wantSeven ? advSeven : advSafe);
            const sf = isClapSeven(val);
            return { text, val, isSeven: sf, exp: `${text} = ${val}（${sf ? "逢 7 必跳" : "非 7 站穩"}）` };
        }

        // S.1 / 前期：速算（S.5–S.6 避免單純給一個單位數）
        if (gCap <= 4 && _rng() < 0.35) {
            const numsSeven = [7, 14, 17, 21, 27, 28, 35, 37, 42, 47, 49, 56, 57, 63, 67, 70, 71, 73, 77];
            const numsSafe  = [6, 8, 9, 11, 12, 13, 15, 16, 18, 19, 22, 24, 25, 29, 31, 32, 36, 38, 41, 44, 48, 52, 54, 62, 64];
            const val = pick(wantSeven ? numsSeven : numsSafe);
            const sf = isClapSeven(val);
            return { text: String(val), val, isSeven: sf, exp: `${val}（${sf ? "含 7 或 7 的倍數" : "不含 7 且非 7 倍數"}）` };
        }
        const basicSeven = [
            ["6 × 7", 42], ["3 × 9", 27], ["50 − 15", 35], ["9 + 8", 17], ["4 × 7", 28],
            ["30 + 7", 37], ["8 × 7", 56], ["25 − 4", 21], ["100 − 23", 77], ["14 + 28", 42]
        ];
        const basicSafe = [
            ["6 × 6", 36], ["4 × 8", 32], ["50 − 12", 38], ["9 + 6", 15], ["3 × 8", 24],
            ["30 + 6", 36], ["9 × 6", 54], ["25 − 6", 19], ["100 − 36", 64], ["18 + 23", 41]
        ];
        const [text, val] = pick(wantSeven ? basicSeven : basicSafe);
        const sf = isClapSeven(val);
        return { text, val, isSeven: sf, exp: `${text} = ${val}（${sf ? "逢 7 必跳" : "非 7 站穩"}）` };
    }

    // 6) 函數雷射陣波次產生器（保留核心玩法，移除直接送分的「右上角／左半邊」方位詞！）
    function makeLaserWave(lang, wave) {
        const w = wave || 1;
        const gCap = effectiveGrade();
        const isZh = lang !== "en";
        const tier1 = [
            { titleZh: "x > 0", titleEn: "x > 0", hintZh: "避開滿足 x > 0 的區域！（參考即時坐標）", hintEn: "Avoid where x > 0! (Check live coordinates)", isDanger: (mx) => mx > 0 },
            { titleZh: "x < 0", titleEn: "x < 0", hintZh: "避開滿足 x < 0 的區域！（留於 x ≥ 0）", hintEn: "Avoid where x < 0! (Stay in x ≥ 0)", isDanger: (mx) => mx < 0 },
            { titleZh: "y > 0", titleEn: "y > 0", hintZh: "避開滿足 y > 0 的區域！（留於 y ≤ 0）", hintEn: "Avoid where y > 0! (Stay in y ≤ 0)", isDanger: (_, my) => my > 0 },
            { titleZh: "y < 0", titleEn: "y < 0", hintZh: "避開滿足 y < 0 的區域！（留於 y ≥ 0）", hintEn: "Avoid where y < 0! (Stay in y ≥ 0)", isDanger: (_, my) => my < 0 },
            { titleZh: "x > 1", titleEn: "x > 1", hintZh: "確保你的 x 坐標滿足 x ≤ 1！", hintEn: "Make sure your x satisfies x ≤ 1!", isDanger: (mx) => mx > 1 },
            { titleZh: "y < −1", titleEn: "y < −1", hintZh: "確保你的 y 坐標滿足 y ≥ −1！", hintEn: "Make sure your y satisfies y ≥ −1!", isDanger: (_, my) => my < -1 },
            { titleZh: "第一象限 (x>0, y>0)", titleEn: "Quadrant I (x>0, y>0)", hintZh: "撤出滿足 x > 0 且 y > 0 的區域！", hintEn: "Leave the region with x > 0 and y > 0!", isDanger: (mx, my) => mx > 0 && my > 0 },
            { titleZh: "第二象限 (x<0, y>0)", titleEn: "Quadrant II (x<0, y>0)", hintZh: "撤出滿足 x < 0 且 y > 0 的區域！", hintEn: "Leave the region with x < 0 and y > 0!", isDanger: (mx, my) => mx < 0 && my > 0 },
            { titleZh: "第三象限 (x<0, y<0)", titleEn: "Quadrant III (x<0, y<0)", hintZh: "撤出滿足 x < 0 且 y < 0 的區域！", hintEn: "Leave the region with x < 0 and y < 0!", isDanger: (mx, my) => mx < 0 && my < 0 },
            { titleZh: "第四象限 (x>0, y<0)", titleEn: "Quadrant IV (x>0, y<0)", hintZh: "撤出滿足 x > 0 且 y < 0 的區域！", hintEn: "Leave the region with x > 0 and y < 0!", isDanger: (mx, my) => mx > 0 && my < 0 }
        ];
        const tier2 = [
            { titleZh: "x ≥ −1", titleEn: "x ≥ −1", hintZh: "只有滿足 x < −1 的區域安全！", hintEn: "Only x < −1 is safe!", isDanger: (mx) => mx >= -1 },
            { titleZh: "y ≤ 1", titleEn: "y ≤ 1", hintZh: "只有滿足 y > 1 的區域安全！", hintEn: "Only y > 1 is safe!", isDanger: (_, my) => my <= 1 },
            { titleZh: "y > x", titleEn: "y > x", hintZh: "保持 y ≤ x 即可避開雷射！", hintEn: "Keep y ≤ x to stay safe!", isDanger: (mx, my) => my > mx },
            { titleZh: "y < −x", titleEn: "y < −x", hintZh: "保持 y ≥ −x 即可避開雷射！", hintEn: "Keep y ≥ −x to stay safe!", isDanger: (mx, my) => my < -mx },
            { titleZh: "|x| < 1.5", titleEn: "|x| < 1.5", hintZh: "避開滿足 −1.5 < x < 1.5 的直帶！", hintEn: "Avoid −1.5 < x < 1.5!", isDanger: (mx) => Math.abs(mx) < 1.5 },
            { titleZh: "|y| > 2", titleEn: "|y| > 2", hintZh: "保持 |y| ≤ 2 即可避開雷射！", hintEn: "Keep |y| ≤ 2 to stay safe!", isDanger: (_, my) => Math.abs(my) > 2 },
            { titleZh: "xy > 0", titleEn: "xy > 0", hintZh: "x 與 y 同號區域危險！找異號或坐標軸！", hintEn: "Same-sign x, y is danger! Find opposite signs!", isDanger: (mx, my) => mx * my > 0 }
        ];
        const tier3 = [
            { titleZh: "x + y > 1", titleEn: "x + y > 1", hintZh: "讓你的 x + y ≤ 1 即可避開！", hintEn: "Stay where x + y ≤ 1!", isDanger: (mx, my) => mx + my > 1 },
            { titleZh: "x + y < −1", titleEn: "x + y < −1", hintZh: "讓你的 x + y ≥ −1 即可避開！", hintEn: "Stay where x + y ≥ −1!", isDanger: (mx, my) => mx + my < -1 },
            { titleZh: "y > x + 1", titleEn: "y > x + 1", hintZh: "保持 y ≤ x + 1 即可避開！", hintEn: "Stay where y ≤ x + 1!", isDanger: (mx, my) => my > mx + 1 },
            { titleZh: "x − y > 1", titleEn: "x − y > 1", hintZh: "保持 x − y ≤ 1 即可避開！", hintEn: "Stay where x − y ≤ 1!", isDanger: (mx, my) => mx - my > 1 },
            { titleZh: "x² + y² < 5", titleEn: "x² + y² < 5", hintZh: "避開滿足 x² + y² < 5 的圓內範圍！", hintEn: "Leave the circle x² + y² < 5!", isDanger: (mx, my) => mx * mx + my * my < 5 },
            { titleZh: "x² + y² > 7", titleEn: "x² + y² > 7", hintZh: "留在滿足 x² + y² ≤ 7 的圓內範圍！", hintEn: "Stay inside x² + y² ≤ 7!", isDanger: (mx, my) => mx * mx + my * my > 7 }
        ];
        const pool = (w <= 2 || gCap <= 1) ? tier1 : ((w <= 4 || gCap <= 2) ? tier2 : tier3);
        const item = pick(pool);
        return {
            title: isZh ? item.titleZh : item.titleEn,
            hint: isZh ? item.hintZh : item.hintEn,
            titleZh: item.titleZh,
            titleEn: item.titleEn,
            hintZh: item.hintZh,
            hintEn: item.hintEn,
            isDanger: item.isDanger
        };
    }

    // 7) 數學大風吹題目產生器（按年級嚴格過濾，S.1 唔出 trig/log，S.5-6 唔出「三角形邊數」）
    function makeMingleQuestion(lang, maxN) {
        const cap = Math.max(2, Math.min(6, Number(maxN) || 6));
        const gCap = effectiveGrade();
        const isZh = lang !== "en";
        const bank = [
            { minG: 3, maxG: 6, targetN: 2, zh: "x² = 4 的正根", en: "Positive root of x² = 4", exp: "2² = 4 且為正數。" },
            { minG: 4, maxG: 6, targetN: 2, zh: "log₁₀ 100", en: "log₁₀ 100", exp: "10² = 100。" },
            { minG: 1, maxG: 4, targetN: 2, zh: "最小的質數", en: "Smallest prime number", exp: "2 是最小且唯一的偶質數。" },
            { minG: 3, maxG: 6, targetN: 2, zh: "4 sin 30°", en: "4 sin 30°", exp: "4 × 0.5 = 2。" },
            { minG: 1, maxG: 4, targetN: 2, zh: "5x − 3 = 7，x = ?", en: "5x − 3 = 7, x = ?", exp: "5x = 10 ⇒ x = 2。" },
            { minG: 2, maxG: 5, targetN: 3, zh: "√9", en: "√9", exp: "3² = 9。" },
            { minG: 1, maxG: 2, targetN: 3, zh: "三角形的邊數", en: "Sides of a triangle", exp: "三角形有 3 條邊。" },
            { minG: 1, maxG: 4, targetN: 3, zh: "2x + 1 = 7，x = ?", en: "2x + 1 = 7, x = ?", exp: "2x = 6 ⇒ x = 3。" },
            { minG: 3, maxG: 6, targetN: 3, zh: "3 tan 45°", en: "3 tan 45°", exp: "3 × 1 = 3。" },
            { minG: 4, maxG: 6, targetN: 3, zh: "log₂ 8", en: "log₂ 8", exp: "2³ = 8。" },
            { minG: 2, maxG: 5, targetN: 4, zh: "√16", en: "√16", exp: "4² = 16。" },
            { minG: 1, maxG: 3, targetN: 4, zh: "2²", en: "2²", exp: "2 × 2 = 4。" },
            { minG: 1, maxG: 5, targetN: 4, zh: "3x − 7 = 5，x = ?", en: "3x − 7 = 5, x = ?", exp: "3x = 12 ⇒ x = 4。" },
            { minG: 3, maxG: 6, targetN: 4, zh: "8 cos 60°", en: "8 cos 60°", exp: "8 × 0.5 = 4。" },
            { minG: 1, maxG: 2, targetN: 4, zh: "正方形的邊數", en: "Sides of a square", exp: "正方形有 4 條邊。" },
            { minG: 2, maxG: 5, targetN: 5, zh: "√25", en: "√25", exp: "5² = 25。" },
            { minG: 1, maxG: 5, targetN: 5, zh: "2x − 1 = 9，x = ?", en: "2x − 1 = 9, x = ?", exp: "2x = 10 ⇒ x = 5。" },
            { minG: 2, maxG: 6, targetN: 5, zh: "正五邊形的對角線數", en: "Diagonals of a pentagon", exp: "n(n−3)/2 = 5×2/2 = 5。" },
            { minG: 3, maxG: 6, targetN: 5, zh: "10 sin 30°", en: "10 sin 30°", exp: "10 × 0.5 = 5。" },
            { minG: 2, maxG: 6, targetN: 5, zh: "直角三角形股 3, 4 的斜邊", en: "Hypotenuse of 3-4 right Δ", exp: "√(3²+4²) = 5。" },
            { minG: 2, maxG: 5, targetN: 6, zh: "√36", en: "√36", exp: "6² = 36。" },
            { minG: 5, maxG: 6, targetN: 6, zh: "3!", en: "3!", exp: "3×2×1 = 6。" },
            { minG: 1, maxG: 5, targetN: 6, zh: "2x − 4 = 8，x = ?", en: "2x − 4 = 8, x = ?", exp: "2x = 12 ⇒ x = 6。" },
            { minG: 1, maxG: 2, targetN: 6, zh: "正六邊形的邊數", en: "Sides of a hexagon", exp: "正六邊形有 6 條邊。" },
            { minG: 3, maxG: 6, targetN: 6, zh: "12 cos 60°", en: "12 cos 60°", exp: "12 × 0.5 = 6。" }
        ];
        let pool = bank.filter(it => it.targetN <= cap && it.minG <= gCap && gCap <= it.maxG);
        if (!pool.length) pool = bank.filter(it => it.targetN <= cap && it.minG <= gCap);
        const chosen = pick(pool.length ? pool : bank.filter(it => it.minG <= gCap).slice(0, 5));
        return { text: isZh ? chosen.zh : chosen.en, targetN: chosen.targetN, exp: chosen.exp || "" };
    }

    // 8) 蜂巢大崩塌能量規則產生器
    function makeHexRule(lang, wave) {
        const isZh = lang !== "en";
        const isPrime = n => {
            if (n < 2) return false;
            for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
            return true;
        };
        const isSquare = n => {
            const r = Math.round(Math.sqrt(n));
            return r * r === n;
        };
        const rules = [
            { zh: "雙數格（Even）無敵！", en: "Even tiles are SAFE!", hintZh: "找出能被 2 整除的格！踩中安全並加速！", hintEn: "Find numbers divisible by 2 to stay solid!", match: n => n % 2 === 0 },
            { zh: "單數格（Odd）無敵！", en: "Odd tiles are SAFE!", hintZh: "找出不能被 2 整除的格！踩中安全並加速！", hintEn: "Find numbers NOT divisible by 2 to stay solid!", match: n => n % 2 === 1 },
            { zh: "3 的倍數格無敵！", en: "Multiples of 3 are SAFE!", hintZh: "找出可被 3 整除的格！踩中加速！", hintEn: "Find multiples of 3 (divisible by 3)!", match: n => n % 3 === 0 },
            { zh: "4 的倍數格無敵！", en: "Multiples of 4 are SAFE!", hintZh: "找出可被 4 整除的格！穩如泰山！", hintEn: "Find multiples of 4 (divisible by 4)!", match: n => n % 4 === 0 },
            { zh: "5 的倍數格無敵！", en: "Multiples of 5 are SAFE!", hintZh: "找出個位是 0 或 5 的倍數格！", hintEn: "Find multiples of 5 (ending in 0 or 5)!", match: n => n % 5 === 0 },
            { zh: "質數格（Prime）無敵！", en: "Prime tiles are SAFE!", hintZh: "找出只有 1 和自身兩個正因數的數！", hintEn: "Find numbers with exactly 2 factors: 1 & itself!", match: isPrime },
            { zh: "完全平方數格無敵！", en: "Perfect squares are SAFE!", hintZh: "找出可寫成整數平方（k²）的數！", hintEn: "Find numbers equal to k² for integer k!", match: isSquare },
            { zh: "大於 20 的格（n > 20）無敵！", en: "Tiles > 20 are SAFE!", hintZh: "留意嚴格大於 20 的數字（不含 20）！", hintEn: "Stand strictly above 20 (20 itself breaks)!", match: n => n > 20 },
            { zh: "小於 15 的格（n < 15）無敵！", en: "Tiles < 15 are SAFE!", hintZh: "留意嚴格小於 15 的數字（不含 15）！", hintEn: "Stand strictly below 15 (15 itself breaks)!", match: n => n < 15 }
        ];
        const pool = (wave || 1) <= 1 ? rules.slice(0, 5) : rules;
        const r = pick(pool);
        return { title: isZh ? r.zh : r.en, hint: isZh ? r.hintZh : r.hintEn, match: r.match };
    }

    // 9) 算式巨石斜坡規則產生器
    function makeBoulderWave(lang, wave) {
        const isZh = lang !== "en";
        const isPrime = n => {
            if (n < 2) return false;
            for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
            return true;
        };
        const mkExpr = v => {
            const k = randInt(0, 2);
            if (k === 0 || v < 0) return String(v);
            if (k === 1) {
                const d = randInt(2, 7);
                return `${v + d} − ${d}`;
            }
            if (v > 0 && v % 2 === 0 && v <= 40) return `${v / 2} × 2`;
            if (v >= 0 && Math.round(Math.sqrt(v)) ** 2 === v && v >= 4 && effectiveGrade() >= 2) return `√${v * v}`;
            return String(v);
        };
        const templates = [
            { zh: "偶數跑道安全！奇數掉巨石！", en: "EVEN lanes safe! ODD boulders!", safePool: [4, 6, 8, 12, 14, 16, 18, 22, 24, 28, 30], dangerPool: [3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 25, 27] },
            { zh: "奇數跑道安全！偶數掉巨石！", en: "ODD lanes safe! EVEN boulders!", safePool: [3, 5, 7, 9, 11, 13, 15, 19, 21, 23, 27], dangerPool: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 26] },
            { zh: "負數跑道安全！正數掉巨石！", en: "NEGATIVE lanes safe! POSITIVE boulders!", safePool: [-12, -9, -7, -6, -5, -4, -3, -2, -1], dangerPool: [1, 2, 3, 4, 5, 6, 8, 9, 12, 15] },
            { zh: "3 的倍數跑道安全！其餘掉巨石！", en: "Multiples of 3 safe! Others boulders!", safePool: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30], dangerPool: [4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20, 22, 23, 25] },
            { zh: "質數跑道安全！合成數掉巨石！", en: "PRIME lanes safe! Composites boulders!", safePool: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29], dangerPool: [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 27].filter(n => !isPrime(n)) },
            { zh: "大於 10 的跑道安全！其餘掉巨石！", en: "Values > 10 safe! Others boulders!", safePool: [11, 12, 14, 15, 16, 18, 20, 22, 24, 25], dangerPool: [2, 3, 4, 5, 6, 7, 8, 9, 10, -2, -4] },
            { zh: "完全平方數安全！其餘掉巨石！", en: "Perfect SQUARES safe! Others boulders!", safePool: [4, 9, 16, 25, 36], dangerPool: [3, 5, 6, 7, 8, 10, 12, 14, 15, 18, 20, 21, 24, 27, 30] }
        ];
        const pool = (wave || 1) <= 1 ? templates.slice(0, 4) : templates;
        const tpl = pick(pool);
        const safeCount = ((wave || 1) >= 4 || _rng() < 0.45) ? 1 : 2;
        const safeVals = shuffle(tpl.safePool).slice(0, safeCount);
        const dangerVals = shuffle(tpl.dangerPool).slice(0, 4 - safeCount);
        const items = shuffle([
            ...safeVals.map(v => ({ val: v, danger: false })),
            ...dangerVals.map(v => ({ val: v, danger: true }))
        ]);
        return {
            ruleText: isZh ? tpl.zh : tpl.en,
            lanes: items.map(it => mkExpr(it.val)),
            dangerLanes: items.map(it => it.danger)
        };
    }

    // 10) 數學足球規則產生器
    function makeSoccerRule(lang, wave) {
        const isZh = lang !== "en";
        const isPrime = n => {
            if (n < 2) return false;
            for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
            return true;
        };
        const isSquare = n => { const r = Math.round(Math.sqrt(n)); return r * r === n; };
        const rules = [
            { zh: "只有【偶數】球算分！", en: "Only EVEN balls score!", match: n => n % 2 === 0 },
            { zh: "只有【奇數】球算分！", en: "Only ODD balls score!", match: n => n % 2 === 1 },
            { zh: "只有【3 的倍數】球算分！", en: "Only multiples of 3 score!", match: n => n % 3 === 0 },
            { zh: "只有【4 的倍數】球算分！", en: "Only multiples of 4 score!", match: n => n % 4 === 0 },
            { zh: "只有【5 的倍數】球算分！", en: "Only multiples of 5 score!", match: n => n % 5 === 0 },
            { zh: "只有【質數】球算分！", en: "Only PRIME balls score!", match: isPrime },
            { zh: "只有【完全平方數】球算分！", en: "Only SQUARE numbers score!", match: isSquare },
            { zh: "只有【大於 20】的球算分！", en: "Only balls > 20 score!", match: n => n > 20 },
            { zh: "只有【小於 15】的球算分！", en: "Only balls < 15 score!", match: n => n < 15 }
        ];
        const pool = (wave || 1) <= 1 ? rules.slice(0, 5) : rules;
        const r = pick(pool);
        return { title: isZh ? r.zh : r.en, match: r.match };
    }

    // 11) 湊 24 搶牌大作戰目標產生器
    function makeCard24Target(lang) {
        const isZh = lang !== "en";
        const targets = [
            { zh: "兩張相乘 = 24", en: "Product = 24", match: (a, b) => a * b === 24 },
            { zh: "兩張相乘 = 36", en: "Product = 36", match: (a, b) => a * b === 36 },
            { zh: "兩張相乘 = 18", en: "Product = 18", match: (a, b) => a * b === 18 },
            { zh: "兩張相乘 = 20", en: "Product = 20", match: (a, b) => a * b === 20 },
            { zh: "兩張相乘 = 30", en: "Product = 30", match: (a, b) => a * b === 30 },
            { zh: "兩張相加 = 15", en: "Sum = 15", match: (a, b) => a + b === 15 },
            { zh: "兩張相加 = 17", en: "Sum = 17", match: (a, b) => a + b === 17 },
            { zh: "兩張相差 = 7",  en: "Difference = 7", match: (a, b) => Math.abs(a - b) === 7 }
        ];
        const t = pick(targets);
        return { text: isZh ? t.zh : t.en, match: t.match };
    }

    global.ROYALE_Q = {
        TOPICS, GRADES, setFilter, getFilter,
        makeMcQuestion, makeTrueFalseQuestion, makeGateQuestion, makeNumericQuestion,
        makeSevenQuestion, makeLaserWave, makeMingleQuestion, makeHexRule,
        makeBoulderWave, makeSoccerRule, makeCard24Target,
        setSeed, makeRng
    };
})(window);
