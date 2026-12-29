(function (global) {
    "use strict";

    // 全形字元與常用符號標準化
    function normalizeInput(raw) {
        return String(raw == null ? "" : raw)
            .replace(/\u3000/g, " ")
            .replace(/[（【［｛{]/g, "(")
            .replace(/[）】］｝}]/g, ")")
            .replace(/＋/g, "+")
            .replace(/[－−–—]/g, "-")
            .replace(/[×·•＊]/g, "*")
            .replace(/[÷／]/g, "/")
            .replace(/＝/g, "=")
            .replace(/＾/g, "^")
            .replace(/≤/g, "<=")
            .replace(/≥/g, ">=")
            .replace(/≠/g, "!=")
            .replace(/[＜]/g, "<")
            .replace(/[＞]/g, ">")
            .replace(/[，、；;]/g, ",")
            .replace(/．/g, ".")
            .replace(/√/g, "sqrt")
            .replace(/％/g, "%")
            .replace(/＄/g, "$")
            .replace(/[\uFF10-\uFF19]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
            .replace(/[\uFF21-\uFF3A]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
            .replace(/[\uFF41-\uFF5A]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
            .replace(/\s+/g, " ")
            .trim();
    }

    function compactExpr(s) {
        return normalizeInput(s).replace(/\s+/g, "");
    }

    // ------------------------------------------------------------------
    // 安全代數表達式 Tokenizer & Recursive-Descent Parser（無 eval）
    // ------------------------------------------------------------------
    function tokenizeExpr(raw) {
        const s = compactExpr(raw);
        if (!s) return [];
        const rawTokens = [];
        let i = 0;
        while (i < s.length) {
            const ch = s[i];
            if (/[0-9.]/.test(ch)) {
                let num = "";
                let dots = 0;
                while (i < s.length && /[0-9.]/.test(s[i])) {
                    if (s[i] === ".") dots++;
                    if (dots > 1) return null;
                    num += s[i++];
                }
                const v = parseFloat(num);
                if (!Number.isFinite(v)) return null;
                rawTokens.push({ type: "num", val: v });
                continue;
            }
            if (/[a-zA-Z]/.test(ch)) {
                if (s.slice(i, i + 4).toLowerCase() === "sqrt" && (s[i + 4] === "(" || /[0-9a-zA-Z]/.test(s[i + 4] || ""))) {
                    rawTokens.push({ type: "fn", val: "sqrt" });
                    i += 4;
                    continue;
                }
                rawTokens.push({ type: "var", val: ch.toLowerCase() });
                i++;
                continue;
            }
            if (ch === "+" || ch === "-" || ch === "*" || ch === "/" || ch === "^") {
                rawTokens.push({ type: "op", val: ch });
                i++;
                continue;
            }
            if (ch === "(" || ch === ")") {
                rawTokens.push({ type: "paren", val: ch });
                i++;
                continue;
            }
            return null;
        }

        // 補上隱式乘號：3x -> 3*x, xy -> x*y, 2( -> 2*(, )( -> )*(, )x -> )*x, x( -> x*(, 2sqrt -> 2*sqrt
        const out = [];
        for (let k = 0; k < rawTokens.length; k++) {
            const cur = rawTokens[k];
            if (out.length > 0) {
                const prev = out[out.length - 1];
                const prevIsVal = prev.type === "num" || prev.type === "var" || (prev.type === "paren" && prev.val === ")");
                const curIsVal = cur.type === "var" || cur.type === "num" || cur.type === "fn" || (cur.type === "paren" && cur.val === "(");
                if (prevIsVal && curIsVal) {
                    out.push({ type: "op", val: "*" });
                }
            }
            out.push(cur);
        }
        return out;
    }

    function parseExprAST(raw) {
        const tokens = tokenizeExpr(raw);
        if (!tokens || !tokens.length) return null;
        let pos = 0;

        function peek() { return tokens[pos] || null; }
        function consume() { return tokens[pos++]; }

        function parseAdd() {
            let left = parseMul();
            if (!left) return null;
            while (peek() && peek().type === "op" && (peek().val === "+" || peek().val === "-")) {
                const op = consume().val;
                const right = parseMul();
                if (!right) return null;
                left = { type: "bin", op, left, right };
            }
            return left;
        }

        function parseMul() {
            let left = parseUnary();
            if (!left) return null;
            while (peek() && peek().type === "op" && (peek().val === "*" || peek().val === "/")) {
                const op = consume().val;
                const right = parseUnary();
                if (!right) return null;
                left = { type: "bin", op, left, right };
            }
            return left;
        }

        function parseUnary() {
            const tk = peek();
            if (tk && tk.type === "op" && (tk.val === "+" || tk.val === "-")) {
                const op = consume().val;
                const arg = parseUnary();
                if (!arg) return null;
                return op === "-" ? { type: "neg", arg } : arg;
            }
            return parsePow();
        }

        function parsePow() {
            let base = parsePrimary();
            if (!base) return null;
            if (peek() && peek().type === "op" && peek().val === "^") {
                consume();
                const exp = parseUnary();
                if (!exp) return null;
                base = { type: "bin", op: "^", left: base, right: exp };
            }
            return base;
        }

        function parsePrimary() {
            const tk = peek();
            if (!tk) return null;
            if (tk.type === "num") {
                consume();
                return { type: "num", val: tk.val };
            }
            if (tk.type === "var") {
                consume();
                return { type: "var", val: tk.val };
            }
            if (tk.type === "fn" && tk.val === "sqrt") {
                consume();
                const arg = parsePrimary();
                if (!arg) return null;
                return { type: "fn", name: "sqrt", arg };
            }
            if (tk.type === "paren" && tk.val === "(") {
                consume();
                const inside = parseAdd();
                if (!inside) return null;
                const close = peek();
                if (!close || close.type !== "paren" || close.val !== ")") return null;
                consume();
                return inside;
            }
            return null;
        }

        const ast = parseAdd();
        if (!ast || pos !== tokens.length) return null;
        return ast;
    }

    function evalAST(node, env) {
        if (!node) return NaN;
        if (node.type === "num") return node.val;
        if (node.type === "var") {
            return Object.prototype.hasOwnProperty.call(env, node.val) ? env[node.val] : NaN;
        }
        if (node.type === "neg") return -evalAST(node.arg, env);
        if (node.type === "fn" && node.name === "sqrt") {
            const v = evalAST(node.arg, env);
            return v < 0 ? NaN : Math.sqrt(v);
        }
        if (node.type === "bin") {
            const l = evalAST(node.left, env);
            const r = evalAST(node.right, env);
            if (!Number.isFinite(l) || !Number.isFinite(r)) return NaN;
            if (node.op === "+") return l + r;
            if (node.op === "-") return l - r;
            if (node.op === "*") return l * r;
            if (node.op === "/") return Math.abs(r) < 1e-12 ? NaN : l / r;
            if (node.op === "^") {
                if (l === 0 && r < 0) return NaN;
                if (l < 0 && Math.abs(r - Math.round(r)) > 1e-9) return NaN;
                return Math.pow(l, r);
            }
        }
        return NaN;
    }

    function collectVars(node, out) {
        if (!node) return;
        if (node.type === "var") out.add(node.val);
        else if (node.type === "neg" || node.type === "fn") collectVars(node.arg, out);
        else if (node.type === "bin") {
            collectVars(node.left, out);
            collectVars(node.right, out);
        }
    }

    // 7 組非退化無理感測試點
    const SAMPLE_SEEDS = [
        [1.7321, 2.3173, 3.1931, 4.1297, 2.8113],
        [2.6181, 1.4142, 3.7139, 1.9183, 4.6317],
        [3.1415, 2.7182, 1.6181, 5.0731, 2.0937],
        [4.2361, 3.3166, 2.2361, 1.8321, 3.5193],
        [1.3879, 4.5131, 2.4917, 3.6213, 1.5479],
        [5.1237, 1.9473, 3.0819, 2.7193, 4.0211],
        [2.1739, 3.8917, 4.4123, 2.5179, 1.6893]
    ];

    function areExprsEquivalent(exprA, exprB, varsHint) {
        const astA = parseExprAST(exprA);
        const astB = parseExprAST(exprB);
        if (!astA || !astB) return false;
        const vSet = new Set((varsHint || []).map((v) => String(v).toLowerCase()));
        collectVars(astA, vSet);
        collectVars(astB, vSet);
        const vars = Array.from(vSet).sort();

        // 若含未知多餘變數直接判不等價（避免如用 k 代替 x）
        if (varsHint && varsHint.length) {
            const allowed = new Set(varsHint.map((v) => String(v).toLowerCase()));
            const usedA = new Set();
            collectVars(astA, usedA);
            for (const u of usedA) {
                if (!allowed.has(u)) return false;
            }
        }

        let valid = 0;
        let matched = 0;
        for (let s = 0; s < SAMPLE_SEEDS.length; s++) {
            const env = {};
            for (let vi = 0; vi < vars.length; vi++) {
                env[vars[vi]] = SAMPLE_SEEDS[s][vi % SAMPLE_SEEDS[s].length] + (vi >= 5 ? 0.13 * vi : 0);
            }
            const va = evalAST(astA, env);
            const vb = evalAST(astB, env);
            if (!Number.isFinite(va) || !Number.isFinite(vb)) continue;
            // 排除極端大值防止浮點溢位（允許指數題如 m^18*n^18 正常比對）
            if (Math.abs(va) > 1e120 || Math.abs(vb) > 1e120) continue;
            valid++;
            const scale = Math.max(1, Math.abs(va), Math.abs(vb));
            if (Math.abs(va - vb) <= 1e-5 * scale) matched++;
            else return false;
        }
        return valid >= (vars.length === 0 ? 1 : 4) && matched === valid;
    }

    // 指數專用頂層分子/分母切分（令 1/x^3y^2 等價於 1/(x^3*y^2)）
    function wrapIndicesFraction(expr) {
        const s = compactExpr(expr);
        let depth = 0;
        let slashIdx = -1;
        let slashCount = 0;
        for (let i = 0; i < s.length; i++) {
            if (s[i] === "(") depth++;
            else if (s[i] === ")") depth = Math.max(0, depth - 1);
            else if (s[i] === "/" && depth === 0) {
                slashCount++;
                if (slashIdx === -1) slashIdx = i;
            }
        }
        if (slashCount === 1) {
            const num = s.slice(0, slashIdx);
            const den = s.slice(slashIdx + 1);
            if (num && den) return `(${num})/(${den})`;
        }
        return s;
    }

    // 數算因式分解乘積項數（支援 (a-1)(a+1)(a+3b-4), (p-5)^2, a^2(a+3b-4)）
    function countFactorGroups(expr) {
        const s = compactExpr(expr);
        const ast = parseExprAST(s);
        if (!ast) return 0;

        function countNode(node) {
            if (!node) return 0;
            if (node.type === "neg") return countNode(node.arg);
            if (node.type === "bin" && node.op === "*") {
                return countNode(node.left) + countNode(node.right);
            }
            if (node.type === "bin" && node.op === "^") {
                if (node.right.type === "num" && node.right.val >= 2 && Number.isInteger(node.right.val)) {
                    // (expr)^2 當作 2 個括號因式；單變數 x^2 視作單項公因式群組 1
                    if (node.left.type === "var") return 1;
                    return node.right.val;
                }
                return 1;
            }
            if (node.type === "num") return 0; // 常數因子另行處理
            return 1;
        }

        return countNode(ast);
    }

    // 若用戶輸入 (a-1)*(a+1) 或 a^2(a+3b-4)，判斷頂層有否出現「因式結構」
    function hasFactorStructure(expr) {
        const s = compactExpr(expr);
        if (s.includes("(") && s.includes(")")) return true;
        if (/\*/.test(s)) return true;
        return false;
    }

    // 檢查括號內有否二次方但可再分解（例如 (a^2-1)(a+3b-4) -> countFactorGroups 只得 2 而 minFactors 為 3）
    function parseNumericValue(raw) {
        let s = normalizeInput(raw)
            .replace(/^(?:hk\$\s*|\$\s*)/i, "")
            .replace(/,\s*/g, "")
            .replace(/(港元|元|厘米|平方單位|單位|個|人|枚|歲|cm|m\^2|m2|units?|hkd)$/i, "")
            .trim();
        if (!s) return NaN;
        const ast = parseExprAST(s);
        if (!ast) return NaN;
        const vs = new Set();
        collectVars(ast, vs);
        if (vs.size > 0) return NaN;
        return evalAST(ast, {});
    }

    // 不等式區間解析
    function parseSingleIneq(seg, targetVar) {
        const s = compactExpr(seg);
        const m = s.match(/^(.+?)(<=|>=|<|>)(.+)$/);
        if (!m) return null;
        const lhs = m[1];
        const op = m[2];
        const rhs = m[3];
        const v = (targetVar || "x").toLowerCase();

        // v op num
        if (lhs.toLowerCase() === v) {
            const num = parseNumericValue(rhs);
            if (!Number.isFinite(num)) return null;
            if (op === "<") return { low: -Infinity, lowInc: false, high: num, highInc: false };
            if (op === "<=") return { low: -Infinity, lowInc: false, high: num, highInc: true };
            if (op === ">") return { low: num, lowInc: false, high: Infinity, highInc: false };
            if (op === ">=") return { low: num, lowInc: true, high: Infinity, highInc: false };
        }
        // num op v
        if (rhs.toLowerCase() === v) {
            const num = parseNumericValue(lhs);
            if (!Number.isFinite(num)) return null;
            if (op === "<") return { low: num, lowInc: false, high: Infinity, highInc: false };
            if (op === "<=") return { low: num, lowInc: true, high: Infinity, highInc: false };
            if (op === ">") return { low: -Infinity, lowInc: false, high: num, highInc: false };
            if (op === ">=") return { low: -Infinity, lowInc: false, high: num, highInc: true };
        }
        return null;
    }

    function parseCompoundIneq(raw, targetVar) {
        const norm = normalizeInput(raw);
        if (!norm) return null;
        const v = (targetVar || "x").toLowerCase();
        // 支援「x >= -5/3 and x < 2」或「x >= -5/3 及 x < 2」
        if (/(\band\b|及)/i.test(norm)) {
            const parts = norm.split(/\band\b|及/i).map((p) => p.trim()).filter(Boolean);
            if (parts.length === 2) {
                const i1 = parseSingleIneq(parts[0], v);
                const i2 = parseSingleIneq(parts[1], v);
                if (i1 && i2) {
                    const low = Math.max(i1.low, i2.low);
                    const lowInc = i1.low > i2.low ? i1.lowInc : (i2.low > i1.low ? i2.lowInc : (i1.lowInc && i2.lowInc));
                    const high = Math.min(i1.high, i2.high);
                    const highInc = i1.high < i2.high ? i1.highInc : (i2.high < i1.high ? i2.highInc : (i1.highInc && i2.highInc));
                    if (low < high || (closeNum(low, high) && lowInc && highInc)) {
                        return { low, lowInc, high, highInc };
                    }
                    return null;
                }
            }
        }
        const s = compactExpr(norm);
        if (!s) return null;
        // 連鎖不等式 a <= x < b
        const chain = s.match(/^([^<>=]+)(<=|>=|<|>)([^<>=]+)(<=|>=|<|>)([^<>=]+)$/);
        if (chain && chain[3].toLowerCase() === v) {
            const i1 = parseSingleIneq(`${chain[1]}${chain[2]}${chain[3]}`, v);
            const i2 = parseSingleIneq(`${chain[3]}${chain[4]}${chain[5]}`, v);
            if (!i1 || !i2) return null;
            return {
                low: Math.max(i1.low, i2.low),
                lowInc: i1.low > i2.low ? i1.lowInc : (i2.low > i1.low ? i2.lowInc : (i1.lowInc && i2.lowInc)),
                high: Math.min(i1.high, i2.high),
                highInc: i1.high < i2.high ? i1.highInc : (i2.high < i1.high ? i2.highInc : (i1.highInc && i2.highInc))
            };
        }
        return parseSingleIneq(s, v);
    }

    function closeNum(a, b) {
        if (!Number.isFinite(a) && !Number.isFinite(b)) return a === b;
        if (!Number.isFinite(a) || !Number.isFinite(b)) return false;
        return Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
    }

    function intervalsEqual(a, b) {
        return closeNum(a.low, b.low) && closeNum(a.high, b.high) && a.lowInc === b.lowInc && a.highInc === b.highInc;
    }

    function flipIntervalDir(inv) {
        if (inv.low === -Infinity && Number.isFinite(inv.high)) {
            return { low: inv.high, lowInc: inv.highInc, high: Infinity, highInc: false };
        }
        if (inv.high === Infinity && Number.isFinite(inv.low)) {
            return { low: -Infinity, lowInc: false, high: inv.low, highInc: inv.lowInc };
        }
        return null;
    }

    function grade(rawInput, stepSpec) {
        const raw = normalizeInput(rawInput);
        const type = stepSpec.answerType;
        if (!raw) {
            return { status: "wrong", feedbackZh: "請先輸入答案再開火！", feedbackEn: "Type your answer before firing!" };
        }

        // 1. 第 1 味：指數
        if (type === "indices") {
            const uWrapped = wrapIndicesFraction(raw);
            const aWrapped = wrapIndicesFraction(stepSpec.answer);
            const vars = stepSpec.vars || [];
            if (areExprsEquivalent(uWrapped, aWrapped, vars)) {
                const cRaw = compactExpr(raw);
                // 負指數檢查
                if (/\^\(?-\d/.test(cRaw)) {
                    return {
                        status: "graze",
                        feedbackZh: "💥 擦傷（1M）！數值等價，但仲有負指數！題目要求以正指數表示。",
                        feedbackEn: "💥 GRAZE (1M)! Equivalent value, but negative indices remain! Express with positive indices."
                    };
                }
                // 未合併相同底數變數檢查（例：x^6/(x^2y^3)）
                const letters = cRaw.toLowerCase().match(/[a-z]/g) || [];
                const seen = new Set();
                let dup = false;
                for (const l of letters) {
                    if (seen.has(l)) { dup = true; break; }
                    seen.add(l);
                }
                if (dup) {
                    return {
                        status: "graze",
                        feedbackZh: "💥 擦傷（1M）！未完全化簡，相同變數出現咗超過一次！",
                        feedbackEn: "💥 GRAZE (1M)! Not fully simplified — same variable appears more than once!"
                    };
                }
                return { status: "exact", feedbackZh: "🎯 完美爆頭！", feedbackEn: "🎯 CRITICAL HIT!" };
            }
            return {
                status: "wrong",
                feedbackZh: "❌ 偏離目標！再檢查一次指數乘除與括號次方。",
                feedbackEn: "❌ Missed! Check your index laws and power of a product."
            };
        }

        // 2. 第 2 味：主項變換
        if (type === "subject") {
            const subj = String(stepSpec.subjectVar || "x").toLowerCase();
            let rhs = raw;
            if (raw.includes("=")) {
                const sides = raw.split("=");
                if (sides.length !== 2) {
                    return { status: "wrong", feedbackZh: "❌ 格式錯誤：只可出現一個等號。", feedbackEn: "❌ Invalid format: use at most one '='." };
                }
                const l = compactExpr(sides[0]).toLowerCase();
                const r = compactExpr(sides[1]).toLowerCase();
                if (l === subj) rhs = sides[1];
                else if (r === subj) rhs = sides[0];
                else {
                    return {
                        status: "graze",
                        feedbackZh: `💥 擦傷（1M）！左邊唔係主項 [${subj}]，請把 [${subj}] 單獨放一邊！`,
                        feedbackEn: `💥 GRAZE (1M)! Isolate [${subj}] on one side!`
                    };
                }
            }
            const rhsCompact = compactExpr(rhs).toLowerCase();
            const ast = parseExprAST(rhsCompact);
            if (!ast) {
                return { status: "wrong", feedbackZh: "❌ 數式無法解析，請檢查括號是否成對。", feedbackEn: "❌ Cannot parse expression — check parentheses." };
            }
            const used = new Set();
            collectVars(ast, used);
            if (used.has(subj)) {
                return {
                    status: "graze",
                    feedbackZh: `💥 擦傷（1M）！右邊仍然含有 [${subj}]！先把含 [${subj}] 的項移去同一邊再抽公因式。`,
                    feedbackEn: `💥 GRAZE (1M)! RHS still contains [${subj}]! Move all [${subj}] terms to one side and factorize.`
                };
            }
            if (areExprsEquivalent(rhsCompact, stepSpec.answer, stepSpec.vars || [])) {
                return { status: "exact", feedbackZh: "🎯 主項成功突破！", feedbackEn: "🎯 Subject isolated!" };
            }
            if (areExprsEquivalent(`-(${rhsCompact})`, stepSpec.answer, stepSpec.vars || [])) {
                return {
                    status: "wrong",
                    feedbackZh: "❌ 整體正負號反轉咗！移項或同除負係數時，分子或分母各項都要一齊變號。",
                    feedbackEn: "❌ Overall sign is flipped! Check signs when transposing or dividing by a negative."
                };
            }
            if (areExprsEquivalent(`1/(${rhsCompact})`, stepSpec.answer, stepSpec.vars || [])) {
                return {
                    status: "wrong",
                    feedbackZh: "❌ 分子同分母掉轉咗（取咗倒數）！請再核對主項係數應在分子還是分母。",
                    feedbackEn: "❌ Numerator and denominator are inverted (reciprocal)!"
                };
            }
            return {
                status: "wrong",
                feedbackZh: "❌ 移項或正負號出錯，再試一次！",
                feedbackEn: "❌ Sign or transposition error. Try again!"
            };
        }

    function gcdInt(a, b) {
        let x = Math.abs(Math.round(a));
        let y = Math.abs(Math.round(b));
        while (y) { const t = x % y; x = y; y = t; }
        return x;
    }

    function splitTopTerms(expr) {
        const s = compactExpr(expr);
        const terms = [];
        let depth = 0, start = 0;
        for (let i = 0; i < s.length; i++) {
            const ch = s[i];
            if (ch === "(") depth++;
            else if (ch === ")") depth = Math.max(0, depth - 1);
            else if ((ch === "+" || ch === "-") && depth === 0 && i > start) {
                terms.push(s.slice(start, i));
                start = i;
            }
        }
        if (start < s.length) terms.push(s.slice(start));
        return terms.map((t) => t.replace(/^\+/, "")).filter(Boolean);
    }

    function extractTopAdditiveGroups(expr) {
        const s = compactExpr(expr);
        const groups = [];
        let i = 0;
        while (i < s.length) {
            if (s[i] === "(") {
                let depth = 1, j = i + 1;
                while (j < s.length && depth > 0) {
                    if (s[j] === "(") depth++;
                    else if (s[j] === ")") depth--;
                    j++;
                }
                const inner = s.slice(i + 1, j - 1);
                if (inner && /[+\-]/.test(inner)) groups.push(inner);
                i = j;
            } else {
                i++;
            }
        }
        return groups;
    }

    function groupHasCommonFactor(groupStr) {
        const terms = splitTopTerms(groupStr);
        if (terms.length < 2) return false;
        let numGcd = 0;
        let commonVars = null;
        for (let i = 0; i < terms.length; i++) {
            const t = terms[i].replace(/^-/, "");
            const m = t.match(/^(\d+)?/);
            const coef = m && m[1] ? parseInt(m[1], 10) : 1;
            if (!Number.isFinite(coef) || coef <= 0) return false;
            numGcd = i === 0 ? coef : gcdInt(numGcd, coef);
            const vars = new Set((t.match(/[a-zA-Z]/g) || []).map((c) => c.toLowerCase()));
            if (commonVars === null) commonVars = vars;
            else commonVars = new Set([...commonVars].filter((v) => vars.has(v)));
        }
        if (numGcd > 1) return true;
        if (commonVars && commonVars.size > 0) return true;
        return false;
    }

    function groupIsDiffOfSquares(groupStr) {
        const terms = splitTopTerms(groupStr);
        if (terms.length !== 2) return false;
        const a = terms[0];
        const b = terms[1];
        // 一正一負且兩個都是完全平方項（例如 x^2-1, 4m^2-9n^2）
        const isPosA = !a.startsWith("-");
        const isNegB = b.startsWith("-");
        if (!(isPosA && isNegB)) return false;
        const isSqTerm = (raw) => {
            const t = raw.replace(/^[+\-]/, "");
            const m = t.match(/^(\d+)?\*?(.*)$/);
            const coef = m && m[1] ? parseInt(m[1], 10) : 1;
            const rt = Math.sqrt(coef);
            if (!Number.isInteger(rt)) return false;
            const rest = (m && m[2]) || "";
            if (!rest) return true;
            // 變數部分每個指數須為偶數
            const parts = rest.match(/[a-zA-Z](\^\d+)?/g);
            if (!parts || parts.join("").length !== rest.replace(/\*/g, "").length) return false;
            return parts.every((p) => {
                const em = p.match(/\^(\d+)$/);
                return !!em && parseInt(em[1], 10) % 2 === 0;
            });
        };
        return isSqTerm(a) && isSqTerm(b);
    }

    function hasUnextractedFactor(expr) {
        const groups = extractTopAdditiveGroups(expr);
        for (let i = 0; i < groups.length; i++) {
            if (groupHasCommonFactor(groups[i])) return "common";
            if (groupIsDiffOfSquares(groups[i])) return "dos";
        }
        return "";
    }

    // 3. 第 3 味：因式分解
        if (type === "factor") {
            const cRaw = compactExpr(raw);
            if (areExprsEquivalent(cRaw, stepSpec.answer, stepSpec.vars || [])) {
                if (!hasFactorStructure(cRaw)) {
                    return {
                        status: "graze",
                        feedbackZh: "💥 擦傷（1M）！你輸入嘅係原式／未分解形態，請寫成因式乘積！",
                        feedbackEn: "💥 GRAZE (1M)! Not factorized yet — write it as a product of factors!"
                    };
                }
                const fCount = countFactorGroups(cRaw);
                const minF = stepSpec.minFactors || 2;
                const unex = hasUnextractedFactor(cRaw);
                if (fCount < minF || unex) {
                    return {
                        status: "graze",
                        feedbackZh: unex === "common"
                            ? "💥 擦傷（1M）！括號入面仲有公因式未抽盡，請徹底抽出來！"
                            : "💥 擦傷（1M）！方向啱咗，但仲可以繼續因式分解（留意平方差 a²-b² 或十字相乘）！",
                        feedbackEn: "💥 GRAZE (1M)! Partially factorized — extract all common factors and factorize completely!"
                    };
                }
                return { status: "exact", feedbackZh: "🎯 完全因式分解爆擊！", feedbackEn: "🎯 Completely factorized!" };
            }
            return {
                status: "wrong",
                feedbackZh: "❌ 展開後唔等於原式，再檢查係數與正負號！",
                feedbackEn: "❌ Not algebraically equivalent to the expression."
            };
        }

        // 4. 第 4/7/8 味：數值／百分比／分數
        if (type === "number") {
            const target = Number(stepSpec.answer);
            const hasPct = raw.includes("%");
            const cleaned = raw.replace(/%/g, "");
            const val = parseNumericValue(cleaned);
            if (!Number.isFinite(val)) {
                return { status: "wrong", feedbackZh: "❌ 請輸入有效數字或分數（例如 165 或 -12/5）。", feedbackEn: "❌ Enter a valid number or fraction." };
            }
            if (Math.abs(val - target) <= 1e-6 * Math.max(1, Math.abs(target))) {
                return { status: "exact", feedbackZh: "🎯 精準命中！", feedbackEn: "🎯 Exact hit!" };
            }
            if (stepSpec.unit === "percent" && !hasPct && Math.abs(val * 100 - target) <= 1e-5) {
                return {
                    status: "graze",
                    feedbackZh: "💥 擦傷（1M）！數值啱，但記得乘 100% 以百分數作答！",
                    feedbackEn: "💥 GRAZE (1M)! Remember to express your answer as a percentage (×100%)!"
                };
            }
            const pr = String(stepSpec.promptZh || "");
            if (/(成本|售價|標價|折|盈利|虧蝕|百分)/.test(pr)) {
                const near = (a, b) => Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 1e-3 * Math.max(1, Math.abs(b));
                const costM = pr.match(/成本[^0-9$]*?(?:HK\$|\$)?\s*(\d+(?:\.\d+)?)/);
                const sellM = pr.match(/(?:售價[^0-9$]*?(?:HK\$|\$)?\s*(\d+(?:\.\d+)?))|(?:以\s*(?:HK\$|\$)?\s*(\d+(?:\.\d+)?)\s*售出)/);
                const markM = pr.match(/標價[^0-9$]*?(?:HK\$|\$)?\s*(\d+(?:\.\d+)?)/);
                const cost = costM ? parseFloat(costM[1]) : NaN;
                const sell = sellM ? parseFloat(sellM[1] || sellM[2]) : NaN;
                const mark = markM ? parseFloat(markM[1]) : NaN;
                const pcts = Array.from(pr.matchAll(/(\d+(?:\.\d+)?)\s*%/g), (m) => parseFloat(m[1]));
                const p = pcts.length ? pcts[pcts.length - 1] : NaN;

                if (stepSpec.unit === "percent" && Number.isFinite(cost) && Number.isFinite(sell) && sell > 0) {
                    const wrongDenPct = Math.abs(sell - cost) / sell * 100;
                    if (Math.abs(val - wrongDenPct) <= 0.6) {
                        return {
                            status: "wrong",
                            feedbackZh: "❌ 基準（分母）用錯咗！你用咗「售價」做分母，盈利／虧蝕百分率嘅分母必須係「成本」。",
                            feedbackEn: "❌ Wrong denominator! You divided by selling price — profit/loss percentage must divide by cost."
                        };
                    }
                    if (cost > 0 && near(val, sell / cost * 100)) {
                        return {
                            status: "wrong",
                            feedbackZh: "❌ 你計咗「售價 ÷ 成本 × 100%」，忘記先用（成本與售價之差）求盈利／虧蝕差額！",
                            feedbackEn: "❌ You calculated selling price ÷ cost × 100% — subtract cost first to get the profit/loss amount!"
                        };
                    }
                    if (near(val, Math.abs(sell - cost))) {
                        return {
                            status: "wrong",
                            feedbackZh: "❌ 你輸入咗盈利／虧蝕「金額」，題目要求係「百分率（%）」，要除以成本再乘 100%！",
                            feedbackEn: "❌ That's the dollar amount, not the percentage! Divide by cost and multiply by 100%."
                        };
                    }
                }
                if (Number.isFinite(p)) {
                    if (Number.isFinite(cost) && Number.isFinite(sell) && near(val, cost * (1 - p / 100))) {
                        return {
                            status: "wrong",
                            feedbackZh: "❌ 唔係把成本直接打折！請分清「成本、標價、售價」三者關係再列式。",
                            feedbackEn: "❌ Don't apply the discount directly to cost! Separate cost, marked price, and selling price."
                        };
                    }
                    if (Number.isFinite(sell) && /求標價/.test(pr) && near(val, sell * (1 - p / 100))) {
                        return {
                            status: "wrong",
                            feedbackZh: "❌ 方向搞反咗！已知售價求原標價要用「售價 ÷ (1 − 折扣%)」，唔係把售價再打折（乘折數）！",
                            feedbackEn: "❌ Wrong direction! Marked price = selling price ÷ (1 − discount%), not multiplying again."
                        };
                    }
                    if (Number.isFinite(cost) && /求售價/.test(pr)) {
                        if (near(val, cost / (1 + p / 100)) || near(val, cost / (1 - p / 100))) {
                            return {
                                status: "wrong",
                                feedbackZh: "❌ 方向搞反咗！已知成本求售價應該用「乘」，唔係「除」。",
                                feedbackEn: "❌ Wrong direction! Multiply cost by (1 ± %) to get selling price, don't divide."
                            };
                        }
                        if (/盈利/.test(pr) && near(val, cost * (1 - p / 100))) {
                            return {
                                status: "wrong",
                                feedbackZh: "❌ 加減方向搞反咗！盈利要用 (1 + 百分率)，唔係 (1 − 百分率)。",
                                feedbackEn: "❌ Wrong sign! Profit uses (1 + %), not (1 − %)."
                            };
                        }
                        if (near(val, cost * (p / 100))) {
                            return {
                                status: "wrong",
                                feedbackZh: "❌ 你計出嚟嘅只係盈利／虧蝕「金額」，未加／減返成本求售價！",
                                feedbackEn: "❌ That's only the profit/loss amount — add or subtract it with cost to get selling price."
                            };
                        }
                    }
                    if (Number.isFinite(mark) && /求成本/.test(pr)) {
                        if (near(val, mark * (1 - p / 100))) {
                            return {
                                status: "wrong",
                                feedbackZh: `❌ 唔可以把標價直接減去 ${p}%！標價較成本高 ${p}%，求成本要用「標價 ÷ (1 + ${p}%)」。`,
                                feedbackEn: `❌ Don't subtract ${p}% directly from marked price! Use marked price ÷ (1 + ${p}%).`
                            };
                        }
                        if (near(val, mark * (1 + p / 100))) {
                            return {
                                status: "wrong",
                                feedbackZh: "❌ 方向搞反咗！已知標價求成本要用「除 (1 + 加成%)」，唔係「乘」。",
                                feedbackEn: "❌ Wrong direction! Divide marked price by (1 + markup%), don't multiply."
                            };
                        }
                    }
                }
            }
            return { status: "wrong", feedbackZh: "❌ 計算結果有誤，再核對一次！", feedbackEn: "❌ Wrong value. Check your calculation!" };
        }

        // 5. 第 5 味：估算–捨入法（嚴格檢查尾零）
        if (type === "rounding") {
            const ansStr = String(stepSpec.answer).trim();
            const clean = raw.replace(/,/g, "").replace(/\s+/g, "");
            if (!/^-?\d+(\.\d+)?$/.test(clean)) {
                return { status: "wrong", feedbackZh: "❌ 請輸入純數字（例如 308.10 或 0.010）。", feedbackEn: "❌ Enter a plain decimal/integer." };
            }
            if (clean === ansStr) {
                return { status: "exact", feedbackZh: "🎯 尾零與進位完美！", feedbackEn: "🎯 Exact rounding & trailing zeros!" };
            }
            const uNum = parseFloat(clean);
            const aNum = parseFloat(ansStr);
            if (Math.abs(uNum - aNum) < 1e-12) {
                return {
                    status: "graze",
                    feedbackZh: `💥 擦傷（1M）！數值啱咗，但尾零唔啱！留意題目要求保留嘅小數位或有效數字。`,
                    feedbackEn: `💥 GRAZE (1M)! Value matches, but trailing zeros don't match required precision!`
                };
            }
            const origMatch = stepSpec.originalNum != null
                ? Number(stepSpec.originalNum)
                : (() => {
                    const m = String(stepSpec.promptZh || "").match(/將\s*(-?\d+(?:\.\d+)?)/);
                    return m ? parseFloat(m[1]) : NaN;
                })();
            const unit = Number(stepSpec.stepUnit || 0);
            if (Number.isFinite(origMatch) && unit > 0) {
                const eps = unit * 0.05;
                const floorVal = Math.floor(origMatch / unit + 1e-12) * unit;
                const ceilVal = Math.ceil(origMatch / unit - 1e-12) * unit;
                const isOppositeBracket = Math.abs(ceilVal - floorVal) > eps && (
                    (Math.abs(aNum - floorVal) <= eps && Math.abs(uNum - ceilVal) <= eps) ||
                    (Math.abs(aNum - ceilVal) <= eps && Math.abs(uNum - floorVal) <= eps)
                );
                if (isOppositeBracket) {
                    return {
                        status: "graze",
                        feedbackZh: "💥 擦傷（1M）！進位方向差咗 1 格！睇清楚係「上捨入 / 下捨入 / 四捨五入」。",
                        feedbackEn: "💥 GRAZE (1M)! Off by 1 unit — check round up / round down / round off!"
                    };
                }
            }
            return {
                status: "wrong",
                feedbackZh: "❌ 捨入結果唔正確，請重新核對目標位值及捨入方式（上捨入／下捨入／四捨五入）！",
                feedbackEn: "❌ Incorrect rounding. Recheck the target place value and rounding mode!"
            };
        }

        // 6. 第 6 味：複合不等式
        if (type === "ineq") {
            const lowRaw = compactExpr(raw).toLowerCase();
            if (stepSpec.answer === "all") {
                const allKey = lowRaw.replace(/\./g, "");
                if (/^(所有實數|全部實數|任意實數|任何實數|實數|allrealnumbers?|allrealnos?|allreals?|allreal[a-z]|anyrealnumbers?|anyreal|[a-z]isanyrealnumber|[a-z]isallrealnumbers?|all|r)$/.test(allKey)) {
                    return { status: "exact", feedbackZh: "🎯 洞察全數線！所有實數！", feedbackEn: "🎯 All real numbers!" };
                }
                const partials = stepSpec.partialBounds || [];
                const uInv = parseCompoundIneq(raw, stepSpec.var || "x");
                if (uInv) {
                    for (const pb of partials) {
                        const pInv = parseCompoundIneq(pb, stepSpec.var || "x");
                        if (pInv && intervalsEqual(uInv, pInv)) {
                            return {
                                status: "graze",
                                feedbackZh: "💥 擦傷（1M）！解啱其中一條，但呢題係「或」，兩段覆蓋晒成條數線，答案係「所有實數」！",
                                feedbackEn: "💥 GRAZE (1M)! You solved one part — since it's OR, the union is 'All real numbers'!"
                            };
                        }
                    }
                }
                return { status: "wrong", feedbackZh: "❌ 提示：畫出數線睇下「或」會唔會覆蓋全部實數？", feedbackEn: "❌ Try sketching both ranges on a number line." };
            }

            const targetVar = stepSpec.var || "x";
            const tInv = parseCompoundIneq(stepSpec.answer, targetVar);
            const uInv = parseCompoundIneq(raw, targetVar);
            if (!uInv) {
                return { status: "wrong", feedbackZh: `❌ 請用不等式作答（例如 ${targetVar}<2 或 ${targetVar}>=-5/3）。`, feedbackEn: `❌ Enter an inequality such as ${targetVar}<2.` };
            }
            if (tInv && intervalsEqual(uInv, tInv)) {
                return { status: "exact", feedbackZh: "🎯 不等式精準擊殺！", feedbackEn: "🎯 Inequality nailed!" };
            }
            // 同邊界但漏/多等號
            if (tInv && closeNum(uInv.low, tInv.low) && closeNum(uInv.high, tInv.high)) {
                return {
                    status: "graze",
                    feedbackZh: "💥 擦傷（1M）！臨界值啱咗，但留意有冇等號（≤ / ≥ vs < / >）！",
                    feedbackEn: "💥 GRAZE (1M)! Right boundary, wrong strict/inclusive sign (≤/≥ vs </>)!"
                };
            }
            // 同邊界但方向反轉
            const flipped = tInv ? flipIntervalDir(tInv) : null;
            if (flipped && closeNum(uInv.low, flipped.low) && closeNum(uInv.high, flipped.high)) {
                return {
                    status: "graze",
                    feedbackZh: "💥 擦傷（1M）！臨界值啱咗，但唔等號方向反轉咗！乘除負數記得反號！",
                    feedbackEn: "💥 GRAZE (1M)! Right boundary, flipped inequality sign! Flip when dividing by a negative!"
                };
            }
            // 解中其中一條但未合併
            const partials = stepSpec.partialBounds || [];
            for (const pb of partials) {
                const pInv = parseCompoundIneq(pb, targetVar);
                if (pInv && intervalsEqual(uInv, pInv)) {
                    return {
                        status: "graze",
                        feedbackZh: "💥 擦傷（1M）！解啱其中一條，記得合併「及 / 或」取最終範圍！",
                        feedbackEn: "💥 GRAZE (1M)! One inequality solved — now combine with AND/OR!"
                    };
                }
            }
            if (tInv && (
                (Number.isFinite(tInv.high) && Number.isFinite(uInv.high) && closeNum(uInv.high, -tInv.high)) ||
                (Number.isFinite(tInv.low) && Number.isFinite(uInv.low) && closeNum(uInv.low, -tInv.low)) ||
                (Number.isFinite(tInv.high) && Number.isFinite(uInv.low) && closeNum(uInv.low, -tInv.high)) ||
                (Number.isFinite(tInv.low) && Number.isFinite(uInv.high) && closeNum(uInv.high, -tInv.low))
            )) {
                return {
                    status: "wrong",
                    feedbackZh: "❌ 臨界值正負號出錯（多咗或漏咗負號）！移項或同除負數時請再核對正負號。",
                    feedbackEn: "❌ Boundary value has the wrong sign! Recheck signs during transposition."
                };
            }
            return { status: "wrong", feedbackZh: "❌ 範圍有誤，再檢查通分與移項正負號！", feedbackEn: "❌ Wrong range. Check fractions and signs!" };
        }

        // 7. 整數清單（如 -1, 0, 1）
        if (type === "intlist") {
            const parts = raw.replace(/(及|和|and)/gi, ",").split(/[,\s]+/).filter(Boolean);
            if (!parts.length || parts.some((p) => !/^-?\d+$/.test(p))) {
                return { status: "wrong", feedbackZh: "❌ 請用逗號分隔整數（例如 -1, 0, 1）。", feedbackEn: "❌ Enter integers separated by commas." };
            }
            const uSet = new Set(parts.map((p) => parseInt(p, 10)));
            const tSet = new Set((stepSpec.answer || []).map((n) => parseInt(n, 10)));
            let diff = 0;
            for (const v of uSet) if (!tSet.has(v)) diff++;
            for (const v of tSet) if (!uSet.has(v)) diff++;
            if (diff === 0) return { status: "exact", feedbackZh: "🎯 全部整數一粒唔漏！", feedbackEn: "🎯 All integers exact!" };
            if (diff === 1) {
                return {
                    status: "graze",
                    feedbackZh: "💥 擦傷（1M）！只差 1 個整數！檢查端點等號同有冇漏 0／負數。",
                    feedbackEn: "💥 GRAZE (1M)! Off by 1 integer! Check endpoints and zero."
                };
            }
            return { status: "wrong", feedbackZh: "❌ 整數列表不正確，再對照不等式範圍！", feedbackEn: "❌ Incorrect integer list." };
        }

        // 8. 方程／函數式／雙根
        if (type === "equation") {
            if (stepSpec.mode === "roots") {
                const cleaned = raw
                    .replace(/f\s*\(\s*x\s*\)\s*=/gi, "")
                    .replace(/[xy]\s*=/gi, "")
                    .replace(/(或|及|and|or)/gi, ",")
                    .trim();
                const parts = cleaned.split(/[,\s]+/).filter(Boolean);
                const uRoots = [];
                for (const p of parts) {
                    const v = parseNumericValue(p);
                    if (!Number.isFinite(v)) {
                        return { status: "wrong", feedbackZh: "❌ 請用逗號輸入兩個根（例如 3, -10）。", feedbackEn: "❌ Enter both roots separated by a comma." };
                    }
                    if (!uRoots.some((r) => Math.abs(r - v) < 1e-6)) uRoots.push(v);
                }
                const tRoots = (stepSpec.answer || []).map(Number).sort((a, b) => a - b);
                uRoots.sort((a, b) => a - b);
                if (uRoots.length === tRoots.length && uRoots.every((r, i) => Math.abs(r - tRoots[i]) < 1e-5)) {
                    return { status: "exact", feedbackZh: "🎯 雙根全中爆擊！", feedbackEn: "🎯 Both roots hit!" };
                }
                if (uRoots.length === 1 && tRoots.length === 2 && tRoots.some((tr) => Math.abs(tr - uRoots[0]) < 1e-5)) {
                    return {
                        status: "graze",
                        feedbackZh: "💥 擦傷（1M）！計啱其中 1 個根，呢條二次方程有 2 個解！",
                        feedbackEn: "💥 GRAZE (1M)! Found 1 root — quadratic has 2 roots!"
                    };
                }
                return { status: "wrong", feedbackZh: "❌ 根值有誤，再檢查十字相乘／正負號！", feedbackEn: "❌ Incorrect roots." };
            }
            // 表達式模式：接受 y=... / f(x)=... / 任意非自變數左邊（如 P=...、W=...）或純右式
            let rhs = raw;
            const eqIdx = raw.indexOf("=");
            if (eqIdx !== -1 && raw.indexOf("=", eqIdx + 1) === -1) {
                const lhs = compactExpr(raw.slice(0, eqIdx));
                const allowedVars = new Set((stepSpec.vars || ["x"]).map((v) => String(v).toLowerCase()));
                if (/^f\([a-z]\)$/i.test(lhs) || (/^[a-z]$/i.test(lhs) && !allowedVars.has(lhs.toLowerCase()))) {
                    rhs = raw.slice(eqIdx + 1).trim();
                }
            }
            if (areExprsEquivalent(rhs, stepSpec.answer, stepSpec.vars || ["x"])) {
                return { status: "exact", feedbackZh: "🎯 函數關係式命中！", feedbackEn: "🎯 Equation exact!" };
            }
            return { status: "wrong", feedbackZh: "❌ 關係式有誤，再檢查變分常數！", feedbackEn: "❌ Wrong equation — check variation constants." };
        }

        // 9. 坐標 (x, y)
        if (type === "coords") {
            const cleaned = raw.replace(/^[a-z]'?\s*=?\s*/i, "").replace(/^\(/, "").replace(/\)$/, "").trim();
            const parts = cleaned.split(",").map((s) => s.trim()).filter(Boolean);
            if (parts.length !== 2) {
                return { status: "wrong", feedbackZh: "❌ 請輸入坐標格式，例如 (4, -1) 或 4,-1。", feedbackEn: "❌ Enter coordinates as (x, y)." };
            }
            const ux = parseNumericValue(parts[0]);
            const uy = parseNumericValue(parts[1]);
            const [ax, ay] = stepSpec.answer;
            if (!Number.isFinite(ux) || !Number.isFinite(uy)) {
                return { status: "wrong", feedbackZh: "❌ 坐標必須為數字。", feedbackEn: "❌ Coordinates must be numeric." };
            }
            if (Math.abs(ux - ax) < 1e-6 && Math.abs(uy - ay) < 1e-6) {
                return { status: "exact", feedbackZh: "🎯 坐標精準鎖定！", feedbackEn: "🎯 Exact coordinates!" };
            }
            const swapped = Math.abs(ux - ay) < 1e-6 && Math.abs(uy - ax) < 1e-6;
            const signFlip = (Math.abs(ux - ax) < 1e-6 && Math.abs(uy + ay) < 1e-6) ||
                (Math.abs(ux + ax) < 1e-6 && Math.abs(uy - ay) < 1e-6) ||
                (Math.abs(ux + ax) < 1e-6 && Math.abs(uy + ay) < 1e-6) ||
                (Math.abs(Math.abs(ux) - Math.abs(ay)) < 1e-6 && Math.abs(Math.abs(uy) - Math.abs(ax)) < 1e-6);
            if (swapped || signFlip) {
                return {
                    status: "graze",
                    feedbackZh: "💥 擦傷（1M）！數字啱但正負號或 x/y 調轉咗，再檢查平移／反射／旋轉口訣！",
                    feedbackEn: "💥 GRAZE (1M)! Check sign or x/y swap for the transformation!"
                };
            }
            return { status: "wrong", feedbackZh: "❌ 坐標錯誤，再核對一次變換方向與角度！", feedbackEn: "❌ Wrong coordinates." };
        }

        // 10. 結論判斷
        if (type === "verdict") {
            const norm = compactExpr(raw).toLowerCase();
            const accepts = (stepSpec.accept || []).map((a) => compactExpr(a).toLowerCase());
            if (accepts.includes(norm)) {
                return { status: "exact", feedbackZh: "🎯 判斷完全正確！", feedbackEn: "🎯 Correct verdict!" };
            }
            return { status: "wrong", feedbackZh: "❌ 結論唔啱，再睇清楚題目要求或剛才嘅計算結果！", feedbackEn: "❌ Incorrect verdict. Check your previous calculation!" };
        }

        return { status: "wrong", feedbackZh: "❌ 未知題型。", feedbackEn: "❌ Unknown answer type." };
    }

    const api = {
        normalizeInput,
        compactExpr,
        areExprsEquivalent,
        countFactorGroups,
        parseNumericValue,
        parseCompoundIneq,
        grade
    };

    if (typeof window !== "undefined") {
        global.Math8 = global.Math8 || {};
        global.Math8.Grader = api;
    }
    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(typeof window !== "undefined" ? window : globalThis);
