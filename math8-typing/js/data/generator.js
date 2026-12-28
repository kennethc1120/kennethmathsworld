(function (global) {
    "use strict";

    let seqId = 1;
    function uid(prefix) { return `gen_${prefix}_${Date.now().toString(36)}_${seqId++}`; }
    function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
    function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
    function gcd(a, b) {
        a = Math.abs(Math.round(a));
        b = Math.abs(Math.round(b));
        while (b) { const t = a % b; a = b; b = t; }
        return a || 1;
    }
    function fmtFrac(num, den) {
        if (den < 0) { num = -num; den = -den; }
        const g = gcd(num, den);
        num /= g; den /= g;
        if (den === 1) return String(num);
        return `${num}/${den}`;
    }
    function fmtTexFrac(num, den) {
        if (den < 0) { num = -num; den = -den; }
        const g = gcd(num, den);
        num /= g; den /= g;
        if (den === 1) return String(num);
        return num < 0 ? `-\\frac{${-num}}{${den}}` : `\\frac{${num}}{${den}}`;
    }
    function fmtSigned(c, v, first) {
        if (c === 0) return first ? "0" : "";
        const sign = c < 0 ? (first ? "-" : " - ") : (first ? "" : " + ");
        const ac = Math.abs(c);
        const coeff = (v && ac === 1) ? "" : String(ac);
        return `${sign}${coeff}${v || ""}`;
    }
    function linStr(a, v, b) {
        const p1 = fmtSigned(a, v, true);
        if (b === 0) return p1;
        return p1 + fmtSigned(b, "", false);
    }

    // ------------------------------------------------------------------
    // 第 1 味：指數
    // ------------------------------------------------------------------
    function genIndices() {
        const [v1, v2] = pick([["x", "y"], ["a", "b"], ["m", "n"], ["p", "q"]]);
        const p1 = randInt(-4, 5) || 2;
        const q1 = randInt(-4, 5) || -3;
        const k1 = pick([-2, -1, 2, 3]);
        const p2 = randInt(-3, 4) || 3;
        const q2 = randInt(-3, 4) || -2;
        const k2 = pick([-2, 1, 2, 3]);

        const e1 = p1 * k1 - p2 * k2;
        const e2 = q1 * k1 - q2 * k2;
        if ((e1 === 0 && e2 === 0) || Math.abs(e1) > 18 || Math.abs(e2) > 18) return genIndices();

        const numParts = [];
        const denParts = [];
        function pushPow(v, e) {
            if (e > 0) numParts.push(e === 1 ? v : `${v}^${e}`);
            else if (e < 0) denParts.push(e === -1 ? v : `${v}^${-e}`);
        }
        pushPow(v1, e1);
        pushPow(v2, e2);

        const numAns = numParts.length ? numParts.join("*") : "1";
        const ans = denParts.length ? (denParts.length > 1 ? `${numAns}/(${denParts.join("*")})` : `${numAns}/${denParts[0]}`) : numAns;
        const disp = denParts.length ? (denParts.length > 1 ? `${numParts.join("") || "1"}/(${denParts.join("")})` : `${numParts.join("") || "1"}/${denParts[0]}`) : numParts.join("");

        const fmtPow = (v, e) => (e === 1 ? v : `${v}^{${e}}`);
        const texNum = k1 === 1 ? `${fmtPow(v1, p1)} ${fmtPow(v2, q1)}` : `(${fmtPow(v1, p1)} ${fmtPow(v2, q1)})^{${k1}}`;
        const texDen = k2 === 1 ? `${fmtPow(v1, p2)} ${fmtPow(v2, q2)}` : `(${fmtPow(v1, p2)} ${fmtPow(v2, q2)})^{${k2}}`;
        return {
            id: uid("ind"), flavour: "indices", isVariant: true, enemyTier: "minion", vars: [v1, v2],
            steps: [{
                label: "化簡", answerType: "indices", answer: ans, vars: [v1, v2],
                promptZh: `化簡並以正指數表示：$\\frac{${texNum}}{${texDen}}$`,
                promptEn: `Simplify with positive indices: $\\frac{${texNum}}{${texDen}}$`,
                placeholder: `例：${v2}^4/${v1}^3`, displayAnswer: disp
            }],
            solutionZh: `分子：${fmtPow(v1, p1 * k1)} ${fmtPow(v2, q1 * k1)}，分母：${fmtPow(v1, p2 * k2)} ${fmtPow(v2, q2 * k2)} [1M]\n相減得 ${fmtPow(v1, e1)} ${fmtPow(v2, e2)} [1M] => ${disp} [1A]`
        };
    }

    // ------------------------------------------------------------------
    // 第 2 味：主項變換
    // ------------------------------------------------------------------
    function genSubject() {
        const type = pick([0, 1, 2]);
        if (type === 0) {
            // (a*x + b*y)/(c - x) = d*y  [x]
            const [s, o] = pick([["x", "y"], ["p", "q"], ["a", "b"]]);
            const a = randInt(2, 6);
            const b = randInt(1, 5);
            const c = randInt(1, 4);
            const d = randInt(2, 5);
            const rhsNum = `${c * d - b}${o}`;
            const numTex = `${a}${s}+${b}${o}`;
            const denTex = c === 1 ? `1-${s}` : `${c}-${s}`;
            const ans = `(${c * d - b}*${o})/(${a}+${d}*${o})`;
            const disp = `${s} = (${c * d - b}${o})/(${a}+${d}${o})`;
            if (c * d - b === 0) return genSubject();
            return {
                id: uid("sub"), flavour: "subject", isVariant: true, enemyTier: "elite", vars: [s, o],
                steps: [{
                    label: `主項 [${s}]`, answerType: "subject", subjectVar: s, answer: ans, vars: [s, o],
                    promptZh: `令 $${s}$ 成為公式的主項：$\\frac{${numTex}}{${denTex}} = ${d}${o}$`,
                    promptEn: `Make $${s}$ the subject: $\\frac{${numTex}}{${denTex}} = ${d}${o}$`,
                    placeholder: `例：${disp}`, displayAnswer: disp
                }],
                solutionZh: `${numTex} = ${d}${o}(${denTex}) = ${c * d}${o} - ${d}${s}${o} [1M]\n(${a} + ${d}${o})${s} = ${rhsNum} [1M]\n${disp} [1A]`
            };
        }
        if (type === 1) {
            // a*p + b = c*(p - q)  [p]
            const [s, o] = pick([["p", "q"], ["x", "y"], ["m", "n"]]);
            const a = randInt(2, 5);
            const c = a + randInt(1, 4);
            const b = randInt(1, 9);
            const d = randInt(2, 5);
            const diff = c - a;
            const ans = `(${b}+${c * d}*${o})/${diff}`;
            const disp = `${s} = (${b}+${c * d}${o})/${diff}`;
            return {
                id: uid("sub"), flavour: "subject", isVariant: true, enemyTier: "elite", vars: [s, o],
                steps: [{
                    label: `主項 [${s}]`, answerType: "subject", subjectVar: s, answer: ans, vars: [s, o],
                    promptZh: `令 $${s}$ 成為公式的主項：$${a}${s}+${b} = ${c}(${s}-${d}${o})$`,
                    promptEn: `Make $${s}$ the subject: $${a}${s}+${b} = ${c}(${s}-${d}${o})$`,
                    placeholder: `例：(${b}+${c * d}${o})/${diff}`, displayAnswer: disp
                }],
                solutionZh: `${a}${s}+${b} = ${c}${s}-${c * d}${o} [1M]\n${diff}${s} = ${b}+${c * d}${o} [1M]\n${disp} [1A]`
            };
        }
        // m/p - 1/q = k  [q]
        const [p, q] = pick([["p", "q"], ["h", "k"], ["a", "b"]]);
        const m = randInt(3, 9);
        const k = randInt(2, 5);
        const ans = `${p}/(${m}-${k}*${p})`;
        const disp = `${q} = ${p}/(${m}-${k}${p})`;
        return {
            id: uid("sub"), flavour: "subject", isVariant: true, enemyTier: "elite", vars: [p, q],
            steps: [{
                label: `主項 [${q}]`, answerType: "subject", subjectVar: q, answer: ans, vars: [p, q],
                promptZh: `令 $${q}$ 成為公式的主項：$\\frac{${m}}{${p}} - \\frac{1}{${q}} = ${k}$`,
                promptEn: `Make $${q}$ the subject: $\\frac{${m}}{${p}} - \\frac{1}{${q}} = ${k}$`,
                placeholder: `例：${p}/(${m}-${k}${p})`, displayAnswer: disp
            }],
            solutionZh: `1/${q} = (${m}-${k}${p})/${p} [1M+1M]\n${disp} [1A]`
        };
    }

    // ------------------------------------------------------------------
    // 第 3 味：因式分解 (a) -> (b)
    // ------------------------------------------------------------------
    function genFactor() {
        const mode = pick([0, 1, 2]);
        if (mode === 0) {
            // (a) a^2 x^2 - b^2 y^2 -> (b) + c(a x + b y)
            const [x, y] = pick([["x", "y"], ["m", "n"], ["p", "q"]]);
            const a = randInt(2, 5);
            let b = randInt(1, 5);
            while (gcd(a, b) !== 1) b = randInt(1, 5);
            const c = pick([-5, -4, -3, -2, 2, 3, 4, 5]);
            const origA = `${a * a}${x}^2 - ${b * b}${y}^2`;
            const ansA = `(${a}${x}+${b}${y})(${a}${x}-${b}${y})`;
            const linTerm = `${fmtSigned(c * a, x, false)}${fmtSigned(c * b, y, false)}`;
            const origB = `${origA}${linTerm}`;
            const ansB = `(${a}${x}+${b}${y})(${a}${x}-${b}${y}${c > 0 ? "+" + c : c})`;
            return {
                id: uid("fac"), flavour: "factor", isVariant: true, enemyTier: "elite", vars: [x, y],
                steps: [
                    { label: "(a)", answerType: "factor", original: origA, answer: ansA, minFactors: 2, vars: [x, y], promptZh: `(a) 因式分解：$${origA}$`, promptEn: `(a) Factorize: $${origA}$`, placeholder: "括號乘積", displayAnswer: ansA },
                    { label: "(b)", answerType: "factor", original: origB, answer: ansB, minFactors: 2, vars: [x, y], promptZh: `(b) 由此因式分解：$${origB}$`, promptEn: `(b) Hence factorize: $${origB}$`, placeholder: "括號乘積", displayAnswer: ansB }
                ],
                solutionZh: `(a) ${ansA} [1A]\n(b) ${ansA} ${c > 0 ? "+" : ""}${c}(${a}${x}+${b}${y}) [1M]\n= ${ansB} [1A]`
            };
        }
        if (mode === 1) {
            // (a) (ax + b)^2 -> (b) (ax + b)^2 - c^2 z^2
            const [x, y] = pick([["r", "s"], ["p", "q"], ["x", "y"]]);
            const a = randInt(1, 3);
            let b = randInt(2, 7);
            while (gcd(a, b) !== 1) b = randInt(2, 7);
            const c = randInt(1, 4);
            const sgn = pick([1, -1]);
            const bS = sgn * b;
            const t1 = a === 1 ? `${x}^2` : `${a * a}${x}^2`;
            const t2 = fmtSigned(2 * a * bS, x, false);
            const origA = `${t1}${t2} + ${b * b}`;
            const base = `${a === 1 ? "" : a}${x}${bS > 0 ? "+" + bS : bS}`;
            const ansA = `(${base})^2`;
            const c2 = c === 1 ? "" : String(c * c);
            const cz = c === 1 ? y : `${c}${y}`;
            const origB = `${origA} - ${c2}${y}^2`;
            const ansB = `(${base}+${cz})(${base}-${cz})`;
            return {
                id: uid("fac"), flavour: "factor", isVariant: true, enemyTier: "elite", vars: [x, y],
                steps: [
                    { label: "(a)", answerType: "factor", original: origA, answer: ansA, minFactors: 2, vars: [x], promptZh: `(a) 因式分解：$${origA}$`, promptEn: `(a) Factorize: $${origA}$`, placeholder: `例：(${base})^2`, displayAnswer: ansA },
                    { label: "(b)", answerType: "factor", original: origB, answer: ansB, minFactors: 2, vars: [x, y], promptZh: `(b) 由此因式分解：$${origB}$`, promptEn: `(b) Hence factorize: $${origB}$`, placeholder: "平方差分解", displayAnswer: ansB }
                ],
                solutionZh: `(a) ${ansA} [1A]\n(b) (${base})^2 - ${c2}${y}^2 [1M] = ${ansB} [1A]`
            };
        }
        // (a) x^3 + kx^2y -> (b) x^3 + kx^2y - r^2 x - k r^2 y
        const [x, y] = pick([["m", "n"], ["x", "y"], ["a", "b"]]);
        const k = randInt(2, 5);
        const r = randInt(1, 4);
        const r2 = r * r;
        const origA = `${x}^3 + ${k}${x}^2${y}`;
        const ansA = `${x}^2(${x}+${k}${y})`;
        const rx = r2 === 1 ? x : `${r2}${x}`;
        const origB = `${origA} - ${rx} - ${k * r2}${y}`;
        const ansB = `(${x}+${k}${y})(${x}+${r})(${x}-${r})`;
        return {
            id: uid("fac"), flavour: "factor", isVariant: true, enemyTier: "boss", vars: [x, y],
            steps: [
                { label: "(a)", answerType: "factor", original: origA, answer: ansA, minFactors: 2, vars: [x, y], promptZh: `(a) 因式分解：$${origA}$`, promptEn: `(a) Factorize: $${origA}$`, placeholder: `例：${ansA}`, displayAnswer: ansA },
                { label: "(b)", answerType: "factor", original: origB, answer: ansB, minFactors: 3, vars: [x, y], promptZh: `(b) 由此因式分解：$${origB}$`, promptEn: `(b) Hence factorize: $${origB}$`, placeholder: "記得拆埋平方差！", displayAnswer: ansB }
            ],
            solutionZh: `(a) ${ansA} [1A]\n(b) (${x}+${k}${y})(${x}^2-${r2}) [1M] = ${ansB} [1A]`
        };
    }

    // ------------------------------------------------------------------
    // 第 4 味：百分比
    // ------------------------------------------------------------------
    function genPercent() {
        const mode = pick([0, 1]);
        if (mode === 0) {
            const cost = randInt(2, 12) * 50;
            const markup = pick([20, 25, 40, 50, 60]);
            const marked = Math.round(cost * (1 + markup / 100));
            const disc = pick([10, 20, 25, 30, 40]);
            const sell = Math.round(marked * (1 - disc / 100));
            const profitPct = Math.round(((sell - cost) / cost) * 10000) / 100;
            if (!Number.isInteger(profitPct) || profitPct === 0) return genPercent();
            const label = profitPct > 0 ? "盈利百分率" : "虧蝕百分率";
            const labelEn = profitPct > 0 ? "percentage profit" : "percentage loss";
            const absPct = Math.abs(profitPct);
            return {
                id: uid("pct"), flavour: "percent", isVariant: true, enemyTier: "boss", vars: [],
                steps: [
                    { label: "(a) 成本", answerType: "number", answer: cost, promptZh: `貨品標價 HK$${marked}，較成本高 ${markup}%。(a) 求成本（港元）：`, promptEn: `Marked price HK$${marked} (${markup}% above cost). (a) Find cost (HK$):`, placeholder: "數字", displayAnswer: `HK$${cost}` },
                    { label: `(b) ${label}`, answerType: "number", answer: absPct, unit: "percent", promptZh: `(b) 若以 HK$${sell} 售出（已知成本 HK$${cost}），求${label}（%）：`, promptEn: `(b) If sold at HK$${sell} (cost HK$${cost}), find ${labelEn} (%):`, placeholder: "例：20%", displayAnswer: `${absPct}%` }
                ],
                solutionZh: `(a) 成本 = ${marked} ÷ (1+${markup}%) = $${cost} [1M+1A]\n(b) ${label} = |${sell}-${cost}|/${cost} × 100% = ${absPct}% [1M+1A]`
            };
        }
        const cost = randInt(2, 10) * 60;
        const profit = pick([20, 25, 35, 40, 50]);
        const sell = Math.round(cost * (1 + profit / 100));
        const disc = pick([20, 25, 40]);
        const marked = sell / (1 - disc / 100);
        if (!Number.isInteger(marked)) return genPercent();
        return {
            id: uid("pct"), flavour: "percent", isVariant: true, enemyTier: "boss", vars: [],
            steps: [
                { label: "(a) 售價", answerType: "number", answer: sell, promptZh: `書包成本 HK$${cost}，盈利百分率 ${profit}%。(a) 求售價（港元）：`, promptEn: `Bag cost HK$${cost}, profit ${profit}%. (a) Find selling price (HK$):`, placeholder: "數字", displayAnswer: `HK$${sell}` },
                { label: "(b) 標價", answerType: "number", answer: marked, promptZh: `(b) 若以標價減 ${disc}% 售出（售價 HK$${sell}），求標價（港元）：`, promptEn: `(b) Sold at ${disc}% discount (selling price HK$${sell}). Find marked price (HK$):`, placeholder: "數字", displayAnswer: `HK$${marked}` }
            ],
            solutionZh: `(a) 售價 = ${cost} × (1+${profit}%) = $${sell} [1M+1A]\n(b) 標價 = ${sell} ÷ (1-${disc}%) = $${marked} [1M+1A]`
        };
    }

    // ------------------------------------------------------------------
    // 第 5 味：捨入法（精準尾零）
    // ------------------------------------------------------------------
    function roundWithMode(val, unit, mode) {
        const scaled = val / unit;
        let r;
        if (mode === "up") r = Math.ceil(scaled - 1e-12);
        else if (mode === "down") r = Math.floor(scaled + 1e-12);
        else r = Math.round(scaled + 1e-12);
        return r * unit;
    }

    function genRounding() {
        const trap = pick(["trailing_dp", "small_sf", "large_sf"]);
        if (trap === "trailing_dp") {
            const intPart = randInt(10, 499);
            const dec = randInt(1, 8) * 10 + 9; // .x9xx -> 上捨入變 .(x+1)0
            const tail = randInt(11, 89);
            const numStr = `${intPart}.${String(dec).padStart(2, "0")}${tail}`;
            const val = parseFloat(numStr);
            const upVal = (Math.ceil(val * 100 - 1e-12) / 100).toFixed(2);
            const offInt = String(Math.round(val));
            const down1 = (Math.floor(val * 10 + 1e-12) / 10).toFixed(1);
            return {
                id: uid("rnd"), flavour: "rounding", isVariant: true, enemyTier: "minion", vars: [],
                steps: [
                    { label: "(a)", answerType: "rounding", answer: offInt, stepUnit: 1, promptZh: `將 ${numStr} **四捨五入**至最接近的整數：`, promptEn: `Round off ${numStr} to nearest integer:`, placeholder: "整數", displayAnswer: offInt },
                    { label: "(b)", answerType: "rounding", answer: down1, stepUnit: 0.1, promptZh: `將 ${numStr} **下捨入**至 1 位小數：`, promptEn: `Round down ${numStr} to 1 d.p.:`, placeholder: "數字", displayAnswer: down1 },
                    { label: "(c)", answerType: "rounding", answer: upVal, stepUnit: 0.01, promptZh: `將 ${numStr} **上捨入**至 2 位小數（留意尾零！）：`, promptEn: `Round up ${numStr} to 2 d.p. (keep trailing zero!):`, placeholder: "例：308.10", displayAnswer: upVal }
                ],
                solutionZh: `(a) ${offInt}  (b) ${down1}  (c) ${upVal}`
            };
        }
        if (trap === "small_sf") {
            const z = pick([2, 3]);
            const d1 = randInt(1, 8);
            const d2 = randInt(1, 8);
            const d3 = randInt(1, 9);
            const d4 = randInt(1, 9);
            const numStr = `0.${"0".repeat(z)}${d1}${d2}${d3}${d4}`;
            const val = parseFloat(numStr);
            const u2 = Math.pow(10, -(z + 2));
            const up2 = roundWithMode(val, u2, "up").toFixed(z + 2);
            const dn1 = roundWithMode(val, Math.pow(10, -(z + 1)), "down").toFixed(z + 1);
            const off2 = roundWithMode(val, u2, "off").toFixed(z + 2);
            return {
                id: uid("rnd"), flavour: "rounding", isVariant: true, enemyTier: "minion", vars: [],
                steps: [
                    { label: "(a)", answerType: "rounding", answer: dn1, stepUnit: Math.pow(10, -(z + 1)), promptZh: `將 ${numStr} **下捨入**至 1 位有效數字：`, promptEn: `Round down ${numStr} to 1 sig. fig.:`, placeholder: "小數", displayAnswer: dn1 },
                    { label: "(b)", answerType: "rounding", answer: up2, stepUnit: u2, promptZh: `將 ${numStr} **上捨入**至 2 位有效數字：`, promptEn: `Round up ${numStr} to 2 sig. fig.:`, placeholder: "小數", displayAnswer: up2 },
                    { label: "(c)", answerType: "rounding", answer: off2, stepUnit: u2, promptZh: `將 ${numStr} **四捨五入**至 2 位有效數字：`, promptEn: `Round off ${numStr} to 2 sig. fig.:`, placeholder: "小數", displayAnswer: off2 }
                ],
                solutionZh: `(a) ${dn1}  (b) ${up2}  (c) ${off2}`
            };
        }
        const a = randInt(1, 8);
        const b = randInt(1, 8);
        const c = randInt(1, 9);
        const d = randInt(1, 9);
        const dec = randInt(10, 89);
        const numStr = `${a}${b}${c}${d}.${dec}`;
        const val = parseFloat(numStr);
        const dn2 = String(Math.floor(val / 100) * 100);
        const up10 = String(Math.ceil(val / 10) * 10);
        const intVal = Number(`${a}${b}${c}${d}`);
        const tenths = intVal * 10 + Math.floor(dec / 10) + ((dec % 10) >= 5 ? 1 : 0);
        const off1dp = (tenths / 10).toFixed(1);
        return {
            id: uid("rnd"), flavour: "rounding", isVariant: true, enemyTier: "minion", vars: [],
            steps: [
                { label: "(a)", answerType: "rounding", answer: dn2, stepUnit: 100, promptZh: `將 ${numStr} **下捨入**至 2 位有效數字：`, promptEn: `Round down ${numStr} to 2 sig. fig.:`, placeholder: "整數", displayAnswer: dn2 },
                { label: "(b)", answerType: "rounding", answer: up10, stepUnit: 10, promptZh: `將 ${numStr} **上捨入**至最接近的十位：`, promptEn: `Round up ${numStr} to nearest ten:`, placeholder: "整數", displayAnswer: up10 },
                { label: "(c)", answerType: "rounding", answer: off1dp, stepUnit: 0.1, promptZh: `將 ${numStr} **四捨五入**至 1 位小數：`, promptEn: `Round off ${numStr} to 1 d.p.:`, placeholder: "數字", displayAnswer: off1dp }
            ],
            solutionZh: `(a) ${dn2}  (b) ${up10}  (c) ${off1dp}`
        };
    }

    // ------------------------------------------------------------------
    // 第 6 味：複合不等式
    // ------------------------------------------------------------------
    function genIneq() {
        const k = randInt(2, 5);
        const m = randInt(2, 5);
        const bound1Num = randInt(-9, 9);
        const bound1Den = pick([1, 2, 3]);
        const b1 = bound1Num / bound1Den;
        // 負係數不等式，逼學生反號
        // -k*x + c1 > m*x + d1  <=> -(k+m)x > d1 - c1
        const c1 = randInt(3, 12);
        if (((k + m) * bound1Num) % bound1Den !== 0) return genIneq();
        const d1 = c1 - ((k + m) * bound1Num) / bound1Den;
        const op1 = pick(["<", "<="]); // 負係數反號後變 > / >=
        const solOp = op1 === "<" ? ">" : ">=";
        const ans1Str = `x${solOp}${fmtFrac(bound1Num, bound1Den)}`;
        const disp1 = `x ${solOp === ">" ? ">" : "≥"} ${fmtFrac(bound1Num, bound1Den)}`;

        const shift = randInt(2, 4);
        const b2 = Math.floor(b1) + shift;
        const p2 = randInt(2, 4);
        const r2 = randInt(1, 6);
        const s2 = p2 * b2 + r2;
        const ints = [];
        const start = solOp === ">=" && bound1Den === 1 ? bound1Num : Math.floor(b1) + 1;
        for (let v = start; v < b2; v++) ints.push(v);
        if (ints.length < 2 || ints.length > 5) return genIneq();

        const lhs1 = `${linStr(-k, "x", c1)}`;
        const rhs1 = `${linStr(m, "x", d1)}`;
        const opTex = op1 === "<" ? "<" : "\\le";
        return {
            id: uid("inq"), flavour: "ineq", isVariant: true, enemyTier: "elite", vars: ["x"],
            steps: [
                {
                    label: "(a)", answerType: "ineq", var: "x", answer: ans1Str,
                    promptZh: `(a) 解不等式：$${lhs1} ${opTex} ${rhs1}$`,
                    promptEn: `(a) Solve: $${lhs1} ${opTex} ${rhs1}$`,
                    placeholder: "記得乘除負數要反號！", displayAnswer: disp1
                },
                {
                    label: "(b)", answerType: "intlist", answer: ints,
                    promptZh: `(b) 求同時滿足 (a) 及 $${p2}x + ${r2} < ${s2}$ 的所有整數：`,
                    promptEn: `(b) Find all integers satisfying (a) and $${p2}x + ${r2} < ${s2}$:`,
                    placeholder: "逗號分隔整數", displayAnswer: ints.join(", ")
                }
            ],
            solutionZh: `(a) -${k + m}x ${op1} ${d1 - c1} [1M] => ${disp1} [1A]\n(b) x < ${b2} [1A] => 整數：${ints.join(", ")} [1A]`
        };
    }

    // ------------------------------------------------------------------
    // 第 7 味：部分變分
    // ------------------------------------------------------------------
    function genVariation() {
        const mode = pick([0, 1]);
        if (mode === 0) {
            // f(x) = a + b x^2, integer a, b
            const a = pick([-12, -8, -5, 3, 5, 7, 10]);
            const b = randInt(2, 5);
            const x1 = 1, x2 = 3, x3 = 4;
            const y1 = a + b * x1 * x1;
            const y2 = a + b * x2 * x2;
            const y3 = a + b * x3 * x3;
            const expr = `${b}x^2${a >= 0 ? "+" + a : a}`;
            return {
                id: uid("var"), flavour: "variation", isVariant: true, enemyTier: "boss", vars: ["x"],
                steps: [
                    { label: "(a)", answerType: "equation", vars: ["x"], answer: expr, promptZh: `$f(x)$ 一部分為常數，一部分隨 $x^2$ 正變。若 $f(${x1})=${y1}, f(${x2})=${y2}$，求 $f(x)$：`, promptEn: `$f(x)$ is partly constant and partly varies as $x^2$. Given $f(${x1})=${y1}, f(${x2})=${y2}$, find $f(x)$:`, placeholder: "例：3x^2-5", displayAnswer: `f(x) = ${expr}` },
                    { label: "(b)", answerType: "number", answer: y3, promptZh: `(b) 求 $f(${x3})$ 之值：`, promptEn: `(b) Find $f(${x3})$:`, placeholder: "數字", displayAnswer: String(y3) }
                ],
                solutionZh: `(a) 設 f(x) = a + bx^2 => 解得 a=${a}, b=${b} => f(x) = ${expr}\n(b) f(${x3}) = ${y3}`
            };
        }
        // f(x) = h x + k x^2 with nice roots r1 > 0, r2 < 0
        const k = randInt(1, 2);
        const r1 = randInt(2, 5);
        const r2 = -randInt(r1 + 2, 10);
        // k(x-r1)(x-r2) = k x^2 - k(r1+r2)x + k*r1*r2
        const h = -k * (r1 + r2);
        const c = -k * r1 * r2; // positive!
        const y2 = h * 2 + k * 4;
        const y5 = h * 5 + k * 25;
        const expr = `${h}x+${k === 1 ? "" : k}x^2`;
        return {
            id: uid("var"), flavour: "variation", isVariant: true, enemyTier: "boss", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "equation", vars: ["x"], answer: expr, promptZh: `$f(x) = hx + kx^2$，$f(2)=${y2}, f(5)=${y5}$。(a) 求 $f(x)$：`, promptEn: `$f(x) = hx + kx^2$, $f(2)=${y2}, f(5)=${y5}$. (a) Find $f(x)$:`, placeholder: "例：7x+x^2", displayAnswer: `f(x) = ${expr}` },
                { label: "(b)", answerType: "equation", mode: "roots", answer: [r1, r2], promptZh: `(b) 解方程 $f(x) = ${c}$（逗號輸入兩根）：`, promptEn: `(b) Solve $f(x) = ${c}$ (comma-separated roots):`, placeholder: "例：3, -8", displayAnswer: `${r1}, ${r2}` }
            ],
            solutionZh: `(a) h=${h}, k=${k} => f(x) = ${expr}\n(b) ${k}x^2 + ${h}x - ${c} = 0 => x = ${r1} 或 ${r2}`
        };
    }

    // ------------------------------------------------------------------
    // 第 8 味：坐標變換
    // ------------------------------------------------------------------
    function genCoord() {
        const px = randInt(-9, 9) || 3;
        const py = randInt(-9, 9) || -4;
        const t1 = pick([
            { zh: "沿 **$x$ 軸反射**", en: "reflected about the $x$-axis", fn: ([x, y]) => [x, -y] },
            { zh: "沿 **$y$ 軸反射**", en: "reflected about the $y$-axis", fn: ([x, y]) => [-x, y] },
            { zh: "繞原點**逆時針轉 90°**", en: "rotated 90° ACW about $O$", fn: ([x, y]) => [-y, x] },
            { zh: "繞原點**順時針轉 90°**", en: "rotated 90° CW about $O$", fn: ([x, y]) => [y, -x] },
            { zh: "繞原點**轉 180°**", en: "rotated 180° about $O$", fn: ([x, y]) => [-x, -y] }
        ]);
        const [qx, qy] = t1.fn([px, py]);
        const dx = randInt(-8, 8) || 5;
        const dy = randInt(-8, 8) || -6;
        const rx = qx + dx;
        const ry = qy + dy;
        const dirZh = dx >= 0 ? `向右 ${dx}` : `向左 ${-dx}`;
        const vertZh = dy >= 0 ? `向上 ${dy}` : `向下 ${-dy}`;
        const dirEn = dx >= 0 ? `right ${dx}` : `left ${-dx}`;
        const vertEn = dy >= 0 ? `up ${dy}` : `down ${-dy}`;
        // 避免垂線斜率無限大
        if (rx === px) return genCoord();
        const slopeVal = (ry - py) / (rx - px);
        const slopeStr = fmtFrac(ry - py, rx - px);
        return {
            id: uid("crd"), flavour: "coord", isVariant: true, enemyTier: "boss", vars: [],
            steps: [
                { label: "Q", answerType: "coords", answer: [qx, qy], promptZh: `$P(${px},${py})$ ${t1.zh} 至 $Q$。求 $Q$：`, promptEn: `$P(${px},${py})$ ${t1.en} to $Q$. Find $Q$:`, placeholder: "例：(4,-1)", displayAnswer: `(${qx}, ${qy})` },
                { label: "R", answerType: "coords", answer: [rx, ry], promptZh: `$Q$ ${dirZh}、${vertZh} 單位至 $R$。求 $R$：`, promptEn: `$Q$ translated ${dirEn}, ${vertEn} units to $R$. Find $R$:`, placeholder: "例：(9,-7)", displayAnswer: `(${rx}, ${ry})` },
                { label: "斜率", answerType: "number", answer: slopeVal, promptZh: "求線段 $PR$ 的斜率（可用分數）：", promptEn: "Find the slope of $PR$ (fraction allowed):", placeholder: "例：-2/3", displayAnswer: slopeStr }
            ],
            solutionZh: `Q(${qx},${qy}) [1A]，R(${rx},${ry}) [1A]\nm_PR = (${ry}-${py})/(${rx}-${px}) = ${slopeStr} [1M+1A]`
        };
    }

    function generate(flavourId) {
        switch (flavourId) {
            case "indices": return genIndices();
            case "subject": return genSubject();
            case "factor": return genFactor();
            case "percent": return genPercent();
            case "rounding": return genRounding();
            case "ineq": return genIneq();
            case "variation": return genVariation();
            case "coord": return genCoord();
            default: return genIndices();
        }
    }

    const api = { generate };

    if (typeof window !== "undefined") {
        global.Math8 = global.Math8 || {};
        global.Math8.Generator = api;
    }
    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(typeof window !== "undefined" ? window : globalThis);
