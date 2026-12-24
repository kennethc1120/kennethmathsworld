// ============================================================================
// 咸魚遊戲 — 全校中一至中六（S.1–S.6）快節奏數學題庫引擎（支援「共享種子」）
// 涵蓋：速算、質數倍數、百分法、簡易方程、指數律、畢氏定理、幾何角度、坐標與三角
// 同時輸出：1) 四選一 MC（真相玻璃橋） 2) 極速是非題（123木頭人） 3) 雙門選擇（障礙賽）
// ⭐ 多人連線時，房主廣播同一個 seed，全房間的同學就會抽到「完全相同」的題目與答案。
// ============================================================================

(function (global) {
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
    // Fisher–Yates（不依賴各瀏覽器 sort 的實作差異，確保各裝置結果一致）
    function shuffle(arr) {
        const a = arr.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(_rng() * (i + 1));
            const t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
    }

    // 1) 四選一快節奏 MC（給「🟦 真相玻璃橋」與「🏃‍♂️ 公式障礙衝刺賽」使用）
    function makeMcQuestion(lang) {
        const isZh = lang !== "en";
        const bank = global.ROYALE_Q_BANK && global.ROYALE_Q_BANK.mc;
        if (bank && bank.length && _rng() < 0.58) {
            const item = pick(bank);
            const correctText = item.opts[item.ans];
            const opts = shuffle(item.opts);
            return { q: isZh ? item.zh : item.en, opts, ans: opts.indexOf(correctText) };
        }
        const kind = randInt(0, 7);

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
                opts, ans: opts.indexOf(String(ansVal))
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
                opts, ans: opts.indexOf(`x = ${x}`)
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
                opts, ans: opts.indexOf(`$${ansVal}`)
            };
        }
        if (kind === 3) {
            const triples = [[3,4,5],[5,12,13],[6,8,10],[8,15,17],[9,12,15],[7,24,25]];
            const t = pick(triples);
            const a = t[0], b = t[1], c = t[2];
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
            const primes = [17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73];
            const comps  = [21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93];
            const p = pick(primes);
            const chosenC = shuffle(comps).slice(0, 3);
            const opts = shuffle([p].concat(chosenC)).map(String);
            return {
                q: isZh ? "以下哪一個數字是「質數」(Prime Number)？" : "Which of the following is a Prime Number?",
                opts, ans: opts.indexOf(String(p))
            };
        }
        if (kind === 5) {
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
            const n = pick([3, 4, 5, 6, 8]);
            const ansVal = (n - 2) * 180;
            const opts = shuffle([ansVal, n * 180, (n - 1) * 180, (n - 2) * 90]).map(v => `${v}°`);
            return {
                q: isZh ? `一個 ${n} 邊形的內角和是多少度？` : `What is the angle sum of a ${n}-sided polygon?`,
                opts, ans: opts.indexOf(`${ansVal}°`)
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
            opts, ans: opts.indexOf(String(m))
        };
    }

    // 2) 極速是非題（給「🚦 數學 123 木頭人」使用：對 = 急停不動 / 錯 = 原地起跳！）
    function makeTrueFalseQuestion(lang) {
        const isZh = lang !== "en";
        const bank = global.ROYALE_Q_BANK && global.ROYALE_Q_BANK.tf;
        if (bank && bank.length && _rng() < 0.62) {
            const item = pick(bank);
            return { text: isZh ? item.zh : item.en, isTrue: !!item.isTrue };
        }
        const isTrue = _rng() < 0.5;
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
            if (!isTrue && shown === real) return { text: `2^3 = 6`, isTrue: false };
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
        const leftIsCorrect = _rng() < 0.5;
        return {
            q: mc.q,
            leftText: leftIsCorrect ? correct : wrong,
            rightText: leftIsCorrect ? wrong : correct,
            correctSide: leftIsCorrect ? "left" : "right"
        };
    }

    // 4) 整數填答救命題（給「👻 數學捉迷藏」被捉時輸入數字使用，答案必為整數）
    function makeNumericQuestion(lang) {
        const isZh = lang !== "en";
        const bank = global.ROYALE_Q_BANK && global.ROYALE_Q_BANK.num;
        if (bank && bank.length && _rng() < 0.58) {
            const item = pick(bank);
            return { q: isZh ? item.zh : item.en, ans: item.ans };
        }
        const kind = randInt(0, 6);
        if (kind === 0) {
            const a = randInt(3, 18), b = randInt(2, 9), c = randInt(2, 9);
            const sub = _rng() < 0.45;
            const ans = sub ? (a + b * c) : (a * b - c);
            return { q: sub ? `${a} + ${b} × ${c} = ?` : `${a} × ${b} − ${c} = ?`, ans };
        }
        if (kind === 1) {
            const a = randInt(2, 8), x = randInt(-6, 12), b = randInt(-15, 18);
            const rhs = a * x + b;
            const bStr = b >= 0 ? `+ ${b}` : `− ${Math.abs(b)}`;
            return { q: isZh ? `解方程：${a}x ${bStr} = ${rhs}，x = ?` : `Solve: ${a}x ${bStr} = ${rhs}, x = ?`, ans: x };
        }
        if (kind === 2) {
            const pct = pick([10, 15, 20, 25, 30, 40, 50, 75]);
            const base = pick([40, 60, 80, 100, 120, 160, 200, 300, 400]);
            const ans = Math.round(base * pct / 100);
            return { q: isZh ? `${base} 的 ${pct}% = ?` : `${pct}% of ${base} = ?`, ans };
        }
        if (kind === 3) {
            const pairs = [
                ["2³ + 5 = ?", 13], ["2⁴ + 3 = ?", 19], ["2⁵ = ?", 32], ["3³ − 7 = ?", 20],
                ["4² + 3² = ?", 25], ["5² − 3² = ?", 16], ["6² + 8² = ?", 100], ["7² − 9 = ?", 40],
                ["2⁶ = ?", 64], ["3⁴ = ?", 81], ["9² − 11 = ?", 70], ["10² − 35 = ?", 65]
            ];
            const [q, ans] = pick(pairs);
            return { q, ans };
        }
        if (kind === 4) {
            const triples = [[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]];
            const [a, b, c] = pick(triples);
            return {
                q: isZh ? `直角三角形兩直角邊為 ${a} 及 ${b}，斜邊 = ?` : `Right triangle legs ${a} & ${b}. Hypotenuse = ?`,
                ans: c
            };
        }
        if (kind === 5) {
            const A = randInt(25, 85), B = randInt(25, 80);
            const C = 180 - A - B;
            return {
                q: isZh ? `三角形兩內角為 ${A}° 及 ${B}°，第三角（度）= ?` : `Triangle angles ${A}° and ${B}°. 3rd angle = ?`,
                ans: C
            };
        }
        const a1 = randInt(2, 15), d = randInt(3, 9);
        const ans = a1 + 3 * d;
        return {
            q: isZh ? `等差數列下一項：${a1}, ${a1 + d}, ${a1 + 2 * d}, ?` : `Next term: ${a1}, ${a1 + d}, ${a1 + 2 * d}, ?`,
            ans
        };
    }

    // 5) 拍 7 跳大繩題庫（逢 7 或 7 的倍數必跳！非順序＋隨波數加入開方與 sin/cos/tan）
    function isClapSeven(n) {
        const v = Math.abs(Math.round(n));
        return (v > 0 && v % 7 === 0) || String(v).includes("7");
    }

    function makeSevenQuestion(lang, wave) {
        const w = wave || 1;
        const wantSeven = _rng() < 0.52;
        const bank = global.ROYALE_Q_BANK && global.ROYALE_Q_BANK.seven;
        if (bank && bank.length && w >= 3 && _rng() < 0.5) {
            const pool = bank.filter(([, v]) => isClapSeven(v) === wantSeven);
            if (pool.length) {
                const [text, val] = pick(pool);
                return { text, val, isSeven: isClapSeven(val) };
            }
        }

        // 第 7 圈起：高機率出現 sin / cos / tan 特別角公式
        if (w >= 7 && _rng() < 0.6) {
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
            return { text, val, isSeven: isClapSeven(val) };
        }

        // 第 4 圈起：開方、指數與進階速算
        if (w >= 4 && _rng() < 0.65) {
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
            return { text, val, isSeven: isClapSeven(val) };
        }

        // 第 1–3 圈（或隨機混出）：非順序數字＋簡單速算
        if (_rng() < 0.5) {
            const numsSeven = [7, 14, 17, 21, 27, 28, 35, 37, 42, 47, 49, 56, 57, 63, 67, 70, 71, 73, 77];
            const numsSafe  = [6, 8, 9, 11, 12, 13, 15, 16, 18, 19, 22, 24, 25, 29, 31, 32, 36, 38, 41, 44, 48, 52, 54, 62, 64];
            const val = pick(wantSeven ? numsSeven : numsSafe);
            return { text: String(val), val, isSeven: isClapSeven(val) };
        }
        const basicSeven = [
            ["6 × 7", 42], ["3 × 9", 27], ["50 − 15", 35], ["9 + 8", 17], ["4 × 7", 28],
            ["30 + 7", 37], ["8 × 7", 56], ["25 − 4", 21], ["√49", 7], ["100 − 23", 77]
        ];
        const basicSafe = [
            ["6 × 6", 36], ["4 × 8", 32], ["50 − 12", 38], ["9 + 6", 15], ["3 × 8", 24],
            ["30 + 6", 36], ["9 × 6", 54], ["25 − 6", 19], ["√64", 8], ["100 − 36", 64]
        ];
        const [text, val] = pick(wantSeven ? basicSeven : basicSafe);
        return { text, val, isSeven: isClapSeven(val) };
    }

    // 6) 函數雷射陣波次產生器（給「🔦 函數雷射陣」3D 坐標平面躲避戰使用）
    // 坐標範圍：mx ∈ [-4, 4]、my ∈ [-4, 4]（對應 3D 世界 x = mx * 3、z = -my * 3）
    function makeLaserWave(lang, wave) {
        const w = wave || 1;
        const isZh = lang !== "en";
        const tier1 = [
            { titleZh: "x > 0", titleEn: "x > 0", hintZh: "右半邊危險！快跑向左邊 (x < 0)！", hintEn: "Right half danger! Run left (x < 0)!", isDanger: (mx) => mx > 0 },
            { titleZh: "x < 0", titleEn: "x < 0", hintZh: "左半邊危險！快跑向右邊 (x > 0)！", hintEn: "Left half danger! Run right (x > 0)!", isDanger: (mx) => mx < 0 },
            { titleZh: "y > 0", titleEn: "y > 0", hintZh: "上半邊危險！快跑向下方 (y < 0)！", hintEn: "Top half danger! Run down (y < 0)!", isDanger: (_, my) => my > 0 },
            { titleZh: "y < 0", titleEn: "y < 0", hintZh: "下半邊危險！快跑向上方 (y > 0)！", hintEn: "Bottom half danger! Run up (y > 0)!", isDanger: (_, my) => my < 0 },
            { titleZh: "x > 1", titleEn: "x > 1", hintZh: "逃離 x = 1 右側區域！", hintEn: "Leave the region right of x = 1!", isDanger: (mx) => mx > 1 },
            { titleZh: "y < −1", titleEn: "y < −1", hintZh: "逃離 y = −1 下方區域！", hintEn: "Leave the region below y = −1!", isDanger: (_, my) => my < -1 },
            { titleZh: "第一象限 (x>0, y>0)", titleEn: "Quadrant I (x>0, y>0)", hintZh: "快撤出右上角第一象限！", hintEn: "Escape Quadrant I (top-right)!", isDanger: (mx, my) => mx > 0 && my > 0 },
            { titleZh: "第二象限 (x<0, y>0)", titleEn: "Quadrant II (x<0, y>0)", hintZh: "快撤出左上角第二象限！", hintEn: "Escape Quadrant II (top-left)!", isDanger: (mx, my) => mx < 0 && my > 0 },
            { titleZh: "第三象限 (x<0, y<0)", titleEn: "Quadrant III (x<0, y<0)", hintZh: "快撤出左下角第三象限！", hintEn: "Escape Quadrant III (bottom-left)!", isDanger: (mx, my) => mx < 0 && my < 0 },
            { titleZh: "第四象限 (x>0, y<0)", titleEn: "Quadrant IV (x>0, y<0)", hintZh: "快撤出右下角第四象限！", hintEn: "Escape Quadrant IV (bottom-right)!", isDanger: (mx, my) => mx > 0 && my < 0 }
        ];
        const tier2 = [
            { titleZh: "x ≥ −1", titleEn: "x ≥ −1", hintZh: "只有最左邊 x < −1 安全！", hintEn: "Only x < −1 on the far left is safe!", isDanger: (mx) => mx >= -1 },
            { titleZh: "y ≤ 1", titleEn: "y ≤ 1", hintZh: "只有最上方 y > 1 安全！", hintEn: "Only y > 1 at the top is safe!", isDanger: (_, my) => my <= 1 },
            { titleZh: "y > x", titleEn: "y > x", hintZh: "直線 y = x 上方危險，跑去右下！", hintEn: "Above line y = x is danger! Go bottom-right!", isDanger: (mx, my) => my > mx },
            { titleZh: "y < −x", titleEn: "y < −x", hintZh: "直線 y = −x 下方危險，跑去右上！", hintEn: "Below y = −x is danger! Go top-right!", isDanger: (mx, my) => my < -mx },
            { titleZh: "|x| < 1.5", titleEn: "|x| < 1.5", hintZh: "中央直帶危險！快閃去左右兩側！", hintEn: "Center vertical strip danger! Run to sides!", isDanger: (mx) => Math.abs(mx) < 1.5 },
            { titleZh: "|y| > 2", titleEn: "|y| > 2", hintZh: "上下邊緣危險！快回到中間帶！", hintEn: "Top & bottom edges danger! Go to middle!", isDanger: (_, my) => Math.abs(my) > 2 },
            { titleZh: "第一及第三象限 (xy > 0)", titleEn: "Q I & Q III (xy > 0)", hintZh: "x 與 y 同號區危險！快跑去左上或右下！", hintEn: "Same-sign region danger! Go Q II or Q IV!", isDanger: (mx, my) => mx * my > 0 }
        ];
        const tier3 = [
            { titleZh: "x + y > 1", titleEn: "x + y > 1", hintZh: "右上斜線上方危險！快往左下撤退！", hintEn: "Above x + y = 1 is danger! Retreat bottom-left!", isDanger: (mx, my) => mx + my > 1 },
            { titleZh: "x + y < −1", titleEn: "x + y < −1", hintZh: "左下斜線下方危險！快往右上撤退！", hintEn: "Below x + y = −1 is danger! Retreat top-right!", isDanger: (mx, my) => mx + my < -1 },
            { titleZh: "y > x + 1", titleEn: "y > x + 1", hintZh: "斜線 y = x + 1 上方危險！", hintEn: "Above line y = x + 1 is danger!", isDanger: (mx, my) => my > mx + 1 },
            { titleZh: "x − y > 1", titleEn: "x − y > 1", hintZh: "右下角 x − y > 1 危險！", hintEn: "Bottom-right x − y > 1 is danger!", isDanger: (mx, my) => mx - my > 1 },
            { titleZh: "x² + y² < 5", titleEn: "x² + y² < 5", hintZh: "圓心爆炸！快逃離原點半徑 √5 內！", hintEn: "Center blast! Leave circle radius √5!", isDanger: (mx, my) => mx * mx + my * my < 5 },
            { titleZh: "x² + y² > 7", titleEn: "x² + y² > 7", hintZh: "外圍雷射收縮！快衝向原點安全圈！", hintEn: "Outer ring closing in! Rush to origin!", isDanger: (mx, my) => mx * mx + my * my > 7 }
        ];
        const pool = w <= 2 ? tier1 : (w <= 4 ? tier2 : tier3);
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

    // 7) 數學大風吹題目產生器（答案 targetN ∈ [2, min(6, maxN)]）
    function makeMingleQuestion(lang, maxN) {
        const cap = Math.max(2, Math.min(6, Number(maxN) || 6));
        const isZh = lang !== "en";
        const bank = [
            { targetN: 2, zh: "x² = 4 的正根", en: "Positive root of x² = 4" },
            { targetN: 2, zh: "log₁₀ 100", en: "log₁₀ 100" },
            { targetN: 2, zh: "最小的質數", en: "Smallest prime number" },
            { targetN: 2, zh: "4 sin 30°", en: "4 sin 30°" },
            { targetN: 2, zh: "5x − 3 = 7，x = ?", en: "5x − 3 = 7, x = ?" },
            { targetN: 3, zh: "√9", en: "√9" },
            { targetN: 3, zh: "三角形的邊數", en: "Sides of a triangle" },
            { targetN: 3, zh: "2x + 1 = 7，x = ?", en: "2x + 1 = 7, x = ?" },
            { targetN: 3, zh: "3 tan 45°", en: "3 tan 45°" },
            { targetN: 3, zh: "log₂ 8", en: "log₂ 8" },
            { targetN: 4, zh: "√16", en: "√16" },
            { targetN: 4, zh: "2²", en: "2²" },
            { targetN: 4, zh: "3x − 7 = 5，x = ?", en: "3x − 7 = 5, x = ?" },
            { targetN: 4, zh: "8 cos 60°", en: "8 cos 60°" },
            { targetN: 4, zh: "正方形的邊數", en: "Sides of a square" },
            { targetN: 5, zh: "√25", en: "√25" },
            { targetN: 5, zh: "2x − 1 = 9，x = ?", en: "2x − 1 = 9, x = ?" },
            { targetN: 5, zh: "正五邊形的對角線數", en: "Diagonals of a pentagon" },
            { targetN: 5, zh: "10 sin 30°", en: "10 sin 30°" },
            { targetN: 5, zh: "直角三角形股 3, 4 的斜邊", en: "Hypotenuse of 3-4 right Δ" },
            { targetN: 6, zh: "√36", en: "√36" },
            { targetN: 6, zh: "3!", en: "3!" },
            { targetN: 6, zh: "2x − 4 = 8，x = ?", en: "2x − 4 = 8, x = ?" },
            { targetN: 6, zh: "正六邊形的邊數", en: "Sides of a hexagon" },
            { targetN: 6, zh: "12 cos 60°", en: "12 cos 60°" }
        ];
        const pool = bank.filter(it => it.targetN <= cap);
        const chosen = pick(pool.length ? pool : bank.slice(0, 5));
        return { text: isZh ? chosen.zh : chosen.en, targetN: chosen.targetN };
    }

    // 8) 蜂巢大崩塌能量規則產生器（針對 1..36 整數，安全格比例約 17%–50%）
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
            { zh: "雙數格（Even）無敵！", en: "Even tiles are SAFE!", hintZh: "2, 4, 6, 8... 踩著不會碎！", hintEn: "2, 4, 6, 8... stay solid!", match: n => n % 2 === 0 },
            { zh: "單數格（Odd）無敵！", en: "Odd tiles are SAFE!", hintZh: "1, 3, 5, 7... 踩著不會碎！", hintEn: "1, 3, 5, 7... stay solid!", match: n => n % 2 === 1 },
            { zh: "3 的倍數格無敵！", en: "Multiples of 3 are SAFE!", hintZh: "3, 6, 9, 12... 踩著加速！", hintEn: "3, 6, 9, 12... boost!", match: n => n % 3 === 0 },
            { zh: "4 的倍數格無敵！", en: "Multiples of 4 are SAFE!", hintZh: "4, 8, 12, 16... 穩如泰山！", hintEn: "4, 8, 12, 16... rock solid!", match: n => n % 4 === 0 },
            { zh: "5 的倍數格無敵！", en: "Multiples of 5 are SAFE!", hintZh: "5, 10, 15, 20... 快搶！", hintEn: "5, 10, 15, 20... grab fast!", match: n => n % 5 === 0 },
            { zh: "質數格（Prime）無敵！", en: "Prime tiles are SAFE!", hintZh: "2, 3, 5, 7, 11, 13, 17...", hintEn: "2, 3, 5, 7, 11, 13, 17...", match: isPrime },
            { zh: "完全平方數格無敵！", en: "Perfect squares are SAFE!", hintZh: "1, 4, 9, 16, 25, 36！", hintEn: "1, 4, 9, 16, 25, 36!", match: isSquare },
            { zh: "大於 20 的格（n > 20）無敵！", en: "Tiles > 20 are SAFE!", hintZh: "21 到 36 不會碎裂！", hintEn: "21 to 36 never break!", match: n => n > 20 },
            { zh: "小於 15 的格（n < 15）無敵！", en: "Tiles < 15 are SAFE!", hintZh: "1 到 14 不會碎裂！", hintEn: "1 to 14 never break!", match: n => n < 15 }
        ];
        // 前期優先出現直觀規則，第 2 波起開放全部
        const pool = (wave || 1) <= 1 ? rules.slice(0, 5) : rules;
        const r = pick(pool);
        return { title: isZh ? r.zh : r.en, hint: isZh ? r.hintZh : r.hintEn, match: r.match };
    }

    // 9) 算式巨石斜坡規則產生器（4 條跑道中 1–2 條安全，2–3 條滾下巨石）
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
            if (v >= 0 && Math.round(Math.sqrt(v)) ** 2 === v && v >= 4) return `√${v * v}`;
            return String(v);
        };
        const templates = [
            {
                zh: "偶數跑道安全！奇數掉巨石！",
                en: "EVEN lanes safe! ODD boulders!",
                safePool: [4, 6, 8, 12, 14, 16, 18, 22, 24, 28, 30],
                dangerPool: [3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 25, 27]
            },
            {
                zh: "奇數跑道安全！偶數掉巨石！",
                en: "ODD lanes safe! EVEN boulders!",
                safePool: [3, 5, 7, 9, 11, 13, 15, 19, 21, 23, 27],
                dangerPool: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 26]
            },
            {
                zh: "負數跑道安全！正數掉巨石！",
                en: "NEGATIVE lanes safe! POSITIVE boulders!",
                safePool: [-12, -9, -7, -6, -5, -4, -3, -2, -1],
                dangerPool: [1, 2, 3, 4, 5, 6, 8, 9, 12, 15]
            },
            {
                zh: "3 的倍數跑道安全！其餘掉巨石！",
                en: "Multiples of 3 safe! Others boulders!",
                safePool: [3, 6, 9, 12, 15, 18, 21, 24, 27, 30],
                dangerPool: [4, 5, 7, 8, 10, 11, 13, 14, 16, 17, 19, 20, 22, 23, 25]
            },
            {
                zh: "質數跑道安全！合成數掉巨石！",
                en: "PRIME lanes safe! Composites boulders!",
                safePool: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29],
                dangerPool: [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 27].filter(n => !isPrime(n))
            },
            {
                zh: "大於 10 的跑道安全！其餘掉巨石！",
                en: "Values > 10 safe! Others boulders!",
                safePool: [11, 12, 14, 15, 16, 18, 20, 22, 24, 25],
                dangerPool: [2, 3, 4, 5, 6, 7, 8, 9, 10, -2, -4]
            },
            {
                zh: "完全平方數安全！其餘掉巨石！",
                en: "Perfect SQUARES safe! Others boulders!",
                safePool: [4, 9, 16, 25, 36],
                dangerPool: [3, 5, 6, 7, 8, 10, 12, 14, 15, 18, 20, 21, 24, 27, 30]
            }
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

    // 10) 數學足球規則產生器（球上數字 1..36，符合規則的「好球」踢進對手龍門才得分）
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

    // 11) 湊 24 搶牌大作戰目標產生器（由 1..12 中選兩張牌配對達成目標）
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

    global.ROYALE_Q = { makeMcQuestion, makeTrueFalseQuestion, makeGateQuestion, makeNumericQuestion, makeSevenQuestion, makeLaserWave, makeMingleQuestion, makeHexRule, makeBoulderWave, makeSoccerRule, makeCard24Target, setSeed, makeRng };
})(window);
