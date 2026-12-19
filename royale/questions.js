// ============================================================================
// Kenneth Mathsland Royale 3D — 全校中一至中六（S.1–S.6）快節奏數學題庫引擎
// 涵蓋：速算、質數倍數、分數百分法、簡易方程、指數律、畢氏定理、幾何角度、坐標與三角
// 同時輸出：1) 四選一 MC（真相玻璃橋） 2) 極速是非題（123木頭人） 3) 雙門選擇（障礙賽）
// ============================================================================

(function (global) {
    function randInt(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
    function shuffle(arr) { return arr.slice().sort(() => Math.random() - 0.5); }

    // 1) 四選一快節奏 MC（給「🟦 真相玻璃橋」使用）
    function makeMcQuestion(lang) {
        const isZh = lang !== "en";
        const kind = randInt(0, 7);

        if (kind === 0) {
            // 整數與負數四則運算 (S.1)
            const a = randInt(-9, 12), b = randInt(2, 9), c = randInt(-8, 10);
            const ansVal = a + b * c;
            const distractors = new Set([ansVal]);
            const alt = (a + b) * c;
            if (alt !== ansVal) distractors.add(alt);
            while (distractors.size < 4) distractors.add(ansVal + pick([-12, -6, -4, -2, -1, 1, 2, 4, 6, 10]));
            const opts = shuffle(Array.from(distractors).slice(0, 4)).map(String);
            return {
                q: isZh ? `計算：${a} + (${b}) × (${c}) = ?` : `Evaluate: ${a} + (${b}) × (${c}) = ?`,
                opts, ans: opts.indexOf(String(ansVal))
            };
        }
        if (kind === 1) {
            // 簡易一元一次方程 (S.1–S.2)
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
                opts, ans: opts.indexOf(`x = ${x}`)
            };
        }
        if (kind === 2) {
            // 百分數折扣／升跌幅 (S.1–S.3)
            const price = pick([80, 120, 150, 200, 250, 300, 400, 500]);
            const pct = pick([10, 20, 25, 30, 40]);
            const ansVal = Math.round(price * (100 - pct) / 100);
            const distractors = new Set([ansVal, price - pct, Math.round(price * pct / 100), Math.round(price * (100 + pct) / 100)]);
            while (distractors.size < 4) distractors.add(ansVal + pick([-20, 15, 25, 30, 45]));
            const opts = shuffle(Array.from(distractors).slice(0, 4)).map(v => `$${v}`);
            return {
                q: isZh ? `原價 $${price}，現享 ${pct}% 折扣（${(100 - pct) / 10} 折），折後售價是多少？`
                        : `Original price $${price}, ${pct}% off. What is the sale price?`,
                opts, ans: opts.indexOf(`$${ansVal}`)
            };
        }
        if (kind === 3) {
            // 畢氏定理直角三角形 (S.2–S.4)
            const triples = [[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[7,24,25]];
            const [a, b, c] = pick(triples);
            const distractors = new Set([c, a + b, Math.abs(b - a), c + 2]);
            while (distractors.size < 4) distractors.add(c + pick([-1, 1, 3, 4]));
            const opts = shuffle(Array.from(distractors).slice(0, 4)).map(String);
            return {
                q: isZh ? `直角三角形兩條直角邊長為 ${a} 及 ${b}，求斜邊長度。`
                        : `A right-angled triangle has legs ${a} and ${b}. Find the hypotenuse.`,
                opts, ans: opts.indexOf(String(c))
            };
        }
        if (kind === 4) {
            // 質數辨識 (S.1–S.6)
            const primes = [17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73];
            const comps  = [21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93];
            const p = pick(primes);
            const chosenC = shuffle(comps).slice(0, 3);
            const opts = shuffle([p, ...chosenC]).map(String);
            return {
                q: isZh ? "以下哪一個數字是「質數」(Prime Number)？" : "Which of the following is a Prime Number?",
                opts, ans: opts.indexOf(String(p))
            };
        }
        if (kind === 5) {
            // 指數律基礎 (S.3–S.6)
            const a = randInt(2, 5), b = randInt(2, 4), c = randInt(1, 3);
            const exp = a + b - c;
            const distractors = new Set([exp, a * b - c, a + b + c, Math.max(1, a + b - c - 2)]);
            while (distractors.size < 4) distractors.add(exp + randInt(1, 6));
            const opts = shuffle(Array.from(distractors).slice(0, 4)).map(e => `x^${e}`);
            return {
                q: isZh ? `化簡：x^${a} × x^${b} ÷ x^${c}` : `Simplify: x^${a} × x^${b} ÷ x^${c}`,
                opts, ans: opts.indexOf(`x^${exp}`)
            };
        }
        if (kind === 6) {
            // 多邊形內角和 (S.1–S.4)
            const n = pick([3, 4, 5, 6, 8]);
            const ansVal = (n - 2) * 180;
            const opts = shuffle([ansVal, n * 180, (n - 1) * 180, (n - 2) * 90]).map(v => `${v}°`);
            return {
                q: isZh ? `一個 ${n} 邊形的內角和是多少度？` : `What is the angle sum of a ${n}-sided polygon?`,
                opts, ans: opts.indexOf(`${ansVal}°`)
            };
        }
        // 直線斜率 (S.3–S.6)
        const x1 = randInt(-3, 3), y1 = randInt(-3, 3);
        const dx = pick([1, 2, 3]), m = pick([-3, -2, -1, 1, 2, 3]);
        const x2 = x1 + dx, y2 = y1 + m * dx;
        const distractors = new Set([m, -m, m + 1, m - 1]);
        while (distractors.size < 4) distractors.add(m + pick([-2, 2, 3]));
        const opts = shuffle(Array.from(distractors).slice(0, 4)).map(String);
        return {
            q: isZh ? `求通過 (${x1}, ${y1}) 與 (${x2}, ${y2}) 的直線斜率。`
                    : `Find the slope of the line joining (${x1}, ${y1}) and (${x2}, ${y2}).`,
            opts, ans: opts.indexOf(String(m))
        };
    }

    // 2) 極速是非題（給「🚦 數學 123 木頭人」使用：True = 急停不動 / False = 立刻起跳！）
    function makeTrueFalseQuestion(lang) {
        const isZh = lang !== "en";
        const isTrue = Math.random() < 0.5;
        const t = randInt(0, 4);
        if (t === 0) {
            const a = randInt(2, 9), b = randInt(2, 9);
            const shown = isTrue ? a * b : a * b + pick([-2, -1, 1, 2, 3]);
            return { text: `${a} × ${b} = ${shown}`, isTrue };
        }
        if (t === 1) {
            const base = pick([2, 3, 4, 5]), exp = pick([2, 3]);
            const real = Math.pow(base, exp);
            const shown = isTrue ? real : base * exp;
            if (shown === real) return { text: `2^3 = 6`, isTrue: false };
            return { text: `${base}^${exp} = ${shown}`, isTrue };
        }
        if (t === 2) {
            const n = pick([2, 3, 5, 7, 11, 13, 17, 19, 23]);
            const c = pick([9, 15, 21, 27, 33, 39, 49, 51]);
            const v = isTrue ? n : c;
            return { text: isZh ? `${v} 是質數` : `${v} is a prime number`, isTrue };
        }
        if (t === 3) {
            const sq = pick([4, 5, 6, 7, 8, 9, 11, 12]);
            const shown = isTrue ? sq : sq + pick([-1, 1, 2]);
            return { text: `√${sq * sq} = ${shown}`, isTrue };
        }
        const pairs = [
            { text: "sin 30° = 0.5", isTrue: true },
            { text: "cos 60° = 0.5", isTrue: true },
            { text: "tan 45° = 1", isTrue: true },
            { text: "sin 90° = 0", isTrue: false },
            { text: "(-3)² = -9", isTrue: false },
            { text: "5⁰ = 1", isTrue: true },
            { text: "log₁₀ 100 = 2", isTrue: true },
            { text: "2³ × 2² = 2⁶", isTrue: false }
        ];
        return pick(pairs);
    }

    // 3) 雙門極速算式（給「🏃‍♂️ 公式障礙衝刺賽」撞擊門使用：左門 vs 右門！）
    function makeGateQuestion(lang) {
        const mc = makeMcQuestion(lang);
        const correct = mc.opts[mc.ans];
        const wrong = mc.opts.find((_, i) => i !== mc.ans);
        const leftIsCorrect = Math.random() < 0.5;
        return {
            q: mc.q,
            leftText: leftIsCorrect ? correct : wrong,
            rightText: leftIsCorrect ? wrong : correct,
            correctSide: leftIsCorrect ? "left" : "right"
        };
    }

    global.ROYALE_Q = { makeMcQuestion, makeTrueFalseQuestion, makeGateQuestion };
})(window);
