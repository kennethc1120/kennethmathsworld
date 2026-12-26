(function (global) {
    "use strict";

    function escapeHtml(str) {
        return String(str == null ? "" : str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    }

    function readBraced(s, start) {
        if (s[start] !== "{") return null;
        let depth = 0;
        for (let i = start; i < s.length; i++) {
            if (s[i] === "{") depth++;
            else if (s[i] === "}") {
                depth--;
                if (depth === 0) return { content: s.slice(start + 1, i), end: i + 1 };
            }
        }
        return { content: s.slice(start + 1), end: s.length };
    }

    function readParen(s, start) {
        if (s[start] !== "(") return null;
        let depth = 0;
        for (let i = start; i < s.length; i++) {
            if (s[i] === "(") depth++;
            else if (s[i] === ")") {
                depth--;
                if (depth === 0) return { content: s.slice(start + 1, i), end: i + 1 };
            }
        }
        return { content: s.slice(start + 1), end: s.length };
    }

    function normalizeLightOperators(raw) {
        return String(raw == null ? "" : raw)
            .replace(/\\left/g, "")
            .replace(/\\right/g, "")
            .replace(/\\cdot/g, "·")
            .replace(/\\times/g, "×")
            .replace(/\\div/g, "÷")
            .replace(/\\le(?:q)?\b/g, "≤")
            .replace(/\\ge(?:q)?\b/g, "≥")
            .replace(/\\ne(?:q)?\b/g, "≠")
            .replace(/\\pm/g, "±")
            .replace(/\\triangle/g, "△")
            .replace(/\\perp/g, "⊥")
            .replace(/\\parallel/g, "∥")
            .replace(/\\propto/g, "∝")
            .replace(/\\therefore/g, "∴")
            .replace(/\\degree|\\circ/g, "°")
            .replace(/<=/g, "≤")
            .replace(/>=/g, "≥")
            .replace(/!=/g, "≠")
            .replace(/\+-/g, "±")
            .replace(/\*/g, "·");
    }

    // 遞迴渲染輕量 TeX 片段（支援 \frac, \sqrt, ^{}, ^x, _{}, _x）
    function renderTexCore(input) {
        let s = normalizeLightOperators(input);
        let out = "";
        let i = 0;
        while (i < s.length) {
            if (s.startsWith("\\frac", i)) {
                let j = i + 5;
                while (j < s.length && s[j] === " ") j++;
                const num = readBraced(s, j);
                if (num) {
                    j = num.end;
                    while (j < s.length && s[j] === " ") j++;
                    const den = readBraced(s, j);
                    if (den) {
                        out += `<span class="m-frac"><span class="m-num">${renderTexCore(num.content)}</span><span class="m-den">${renderTexCore(den.content)}</span></span>`;
                        i = den.end;
                        continue;
                    }
                }
            }
            if (s.startsWith("\\sqrt", i) || s.startsWith("sqrt(", i)) {
                if (s.startsWith("\\sqrt", i)) {
                    let j = i + 5;
                    while (j < s.length && s[j] === " ") j++;
                    const rad = readBraced(s, j);
                    if (rad) {
                        out += `<span class="m-sqrt"><span class="m-rad">√</span><span class="m-radicand">${renderTexCore(rad.content)}</span></span>`;
                        i = rad.end;
                        continue;
                    }
                } else {
                    const rad = readParen(s, i + 4);
                    if (rad) {
                        out += `<span class="m-sqrt"><span class="m-rad">√</span><span class="m-radicand">${renderTexCore(rad.content)}</span></span>`;
                        i = rad.end;
                        continue;
                    }
                }
            }
            if (s[i] === "√") {
                if (s[i + 1] === "(") {
                    const rad = readParen(s, i + 1);
                    if (rad) {
                        out += `<span class="m-sqrt"><span class="m-rad">√</span><span class="m-radicand">${renderTexCore(rad.content)}</span></span>`;
                        i = rad.end;
                        continue;
                    }
                } else if (s[i + 1] === "{") {
                    const rad = readBraced(s, i + 1);
                    if (rad) {
                        out += `<span class="m-sqrt"><span class="m-rad">√</span><span class="m-radicand">${renderTexCore(rad.content)}</span></span>`;
                        i = rad.end;
                        continue;
                    }
                } else {
                    const m = s.slice(i + 1).match(/^([a-zA-Z0-9]+)/);
                    if (m) {
                        out += `<span class="m-sqrt"><span class="m-rad">√</span><span class="m-radicand">${escapeHtml(m[1])}</span></span>`;
                        i += 1 + m[1].length;
                        continue;
                    }
                }
            }
            if (s[i] === "^") {
                if (s[i + 1] === "{") {
                    const g = readBraced(s, i + 1);
                    if (g) {
                        out += `<sup>${renderTexCore(g.content)}</sup>`;
                        i = g.end;
                        continue;
                    }
                } else if (s[i + 1] === "(") {
                    const g = readParen(s, i + 1);
                    if (g) {
                        out += `<sup>${renderTexCore(g.content)}</sup>`;
                        i = g.end;
                        continue;
                    }
                } else {
                    const m = s.slice(i + 1).match(/^(-?\d+|[a-zA-Z])/);
                    if (m) {
                        out += `<sup>${escapeHtml(m[1])}</sup>`;
                        i += 1 + m[1].length;
                        continue;
                    }
                    out += `<span class="m-box"></span>`;
                    i++;
                    continue;
                }
            }
            if (s[i] === "_") {
                if (s[i + 1] === "{") {
                    const g = readBraced(s, i + 1);
                    if (g) {
                        out += `<sub>${renderTexCore(g.content)}</sub>`;
                        i = g.end;
                        continue;
                    }
                } else {
                    const m = s.slice(i + 1).match(/^([a-zA-Z0-9']+)/);
                    if (m) {
                        out += `<sub>${escapeHtml(m[1])}</sub>`;
                        i += 1 + m[1].length;
                        continue;
                    }
                }
            }
            out += escapeHtml(s[i]);
            i++;
        }
        return out;
    }

    function splitTopLevelSlash(str) {
        let depth = 0;
        let idx = -1;
        for (let i = 0; i < str.length; i++) {
            const c = str[i];
            if (c === "(" || c === "{") depth++;
            else if (c === ")" || c === "}") depth = Math.max(0, depth - 1);
            else if (c === "/" && depth === 0) {
                idx = i;
                break;
            }
        }
        if (idx === -1) return null;
        return [str.slice(0, idx), str.slice(idx + 1)];
    }

    function stripOuterParens(s) {
        const t = s.trim();
        if (t.length < 2 || t[0] !== "(" || t[t.length - 1] !== ")") return t;
        let depth = 0;
        for (let i = 0; i < t.length; i++) {
            if (t[i] === "(") depth++;
            else if (t[i] === ")") {
                depth--;
                if (depth === 0 && i < t.length - 1) return t;
            }
        }
        return t.slice(1, -1);
    }

    function convertSimpleFractions(raw) {
        // 先轉換已標記好的 \frac，若沒有則檢查整段或不等式兩側的簡單 a/b 分數
        const s = String(raw || "").trim();
        if (!s || s.includes("\\frac")) return s;
        // 若含不等號或等號，分別處理各段
        const relMatch = s.match(/^(.*?)(<=|>=|<|>|=|≤|≥|≠)(.*)$/);
        if (relMatch) {
            return `${convertSimpleFractions(relMatch[1])} ${relMatch[2]} ${convertSimpleFractions(relMatch[3])}`;
        }
        const pair = splitTopLevelSlash(s);
        if (pair) {
            const num = stripOuterParens(pair[0]);
            const den = stripOuterParens(pair[1]);
            if (den.length === 0) {
                return `\\frac{${num || " "}}{\\Box}`;
            }
            return `\\frac{${num || " "}}{${den}}`;
        }
        return s;
    }

    function addReadableSpacing(raw) {
        // 僅在二元關係／運算符兩側加微距，避免 x^{-2} 或 (-1,-4) 被誤加空白
        return String(raw == null ? "" : raw)
            .replace(/\s*=\s*/g, " = ")
            .replace(/\s*≤\s*/g, " ≤ ")
            .replace(/\s*≥\s*/g, " ≥ ")
            .replace(/\s*≠\s*/g, " ≠ ")
            .replace(/([a-zA-Z0-9\)}'])\s*\+\s*/g, "$1 + ")
            .replace(/([a-zA-Z0-9\)}'])\s*-\s*(?=[a-zA-Z0-9\\(])/g, "$1 - ")
            .replace(/([a-zA-Z0-9\)}'])\s*<\s*(?=[a-zA-Z0-9\\(-])/g, "$1 < ")
            .replace(/([a-zA-Z0-9\)}'])\s*>\s*(?=[a-zA-Z0-9\\(-])/g, "$1 > ");
    }

    function renderMath(expr) {
        const s = String(expr == null ? "" : expr).trim();
        if (!s) return "";
        const pre = s.includes("\\frac") ? s : convertSimpleFractions(s);
        const spaced = addReadableSpacing(pre);
        const rendered = renderTexCore(spaced).replace(/\\Box/g, '<span class="m-box"></span>');
        return `<span class="m-math">${rendered}</span>`;
    }

    function renderProse(str) {
        return escapeHtml(str)
            .replace(/\*\*([^*]+)\*\*/g, '<strong class="m-em">$1</strong>')
            .replace(/\n/g, "<br>");
    }

    function renderPrompt(text) {
        let s = String(text == null ? "" : text);
        // 保護明確貨幣符號（\$、HK$、（$）、($)），切勿誤傷以數字開頭的數學式如 $9x^2 - 4y^2$！
        const DOLLAR_TOKEN = "\u0000CUR\u0000";
        s = s
            .replace(/\\\$/g, DOLLAR_TOKEN)
            .replace(/HK\$/gi, "HK" + DOLLAR_TOKEN)
            .replace(/([（(])\s*\$\s*([）)])/g, "$1" + DOLLAR_TOKEN + "$2");

        const parts = s.split(/(\$[^$]+\$)/g);
        let html = "";
        for (let i = 0; i < parts.length; i++) {
            const p = parts[i];
            if (p.length >= 2 && p[0] === "$" && p[p.length - 1] === "$") {
                html += renderMath(p.slice(1, -1));
            } else {
                html += escapeHtml(p).replace(/\n/g, "<br>");
            }
        }
        // 在數學片段轉換後再渲染 **...**，以支援如 **$x$ 軸反射**
        html = html.replace(/\*\*([\s\S]+?)\*\*/g, '<strong class="m-em">$1</strong>');
        return html.replace(/\u0000CUR\u0000/g, "$");
    }

    function renderInputPreview(raw, answerType) {
        const s = String(raw == null ? "" : raw).trim();
        if (!s) return `<span class="pv-placeholder">輸入答案後按 Enter 開火…</span>`;
        if (answerType === "verdict") {
            return `<span style="color:#a7f3d0;font-weight:900;">${escapeHtml(s)}</span>`;
        }
        if (answerType === "intlist") {
            const norm = s.replace(/[，、]/g, ", ");
            return `<span class="m-math" style="color:#fef08a;">${escapeHtml(norm)}</span>`;
        }
        if (answerType === "rounding" || answerType === "number") {
            return `<span class="m-math">${escapeHtml(s)}</span>`;
        }
        // 支援複合不等式（如 -5/3 <= x < 2）
        if (answerType === "ineq") {
            const tokens = s.split(/(<=|>=|<|>|≤|≥|\band\b|\bor\b|及|或)/i);
            let out = "";
            for (let i = 0; i < tokens.length; i++) {
                const tk = tokens[i].trim();
                if (!tk) continue;
                if (/^(<=|>=|<|>|≤|≥)$/.test(tk)) {
                    out += ` ${escapeHtml(normalizeLightOperators(tk))} `;
                } else if (/^(and|or|及|或)$/i.test(tk)) {
                    out += ` <span style="font-family:var(--font-ui);font-size:0.85em;color:#67e8f9;">${escapeHtml(tk)}</span> `;
                } else {
                    out += renderMath(tk);
                }
            }
            return out || escapeHtml(s);
        }
        // 指數／主項：即時將 a/b 轉垂直分數
        if (answerType === "indices" || answerType === "subject") {
            return renderMath(s.replace(/×/g, "*"));
        }
        return renderMath(s.replace(/\*/g, "·"));
    }

    function renderSolution(text) {
        const lines = String(text == null ? "" : text).split(/\r?\n/);
        return lines.map((line) => {
            const trimmed = line.trim();
            if (!trimmed) return "";
            if (trimmed.includes("$")) {
                return renderPrompt(trimmed).replace(/\[(\d+[MA](?:\+\d+[MA])*)\]/g, '<span class="sol-mark">[$1]</span>');
            }
            const marks = [];
            const masked = trimmed.replace(/\[\d+[MA](?:\+\d+[MA])*\]/g, (m) => {
                const idx = marks.push(m) - 1;
                return `\u0000MK${idx}\u0000`;
            });
            let html = renderTexCore(masked)
                .replace(/=&gt;/g, "⇒")
                .replace(/\s*=>\s*/g, " ⇒ ");
            marks.forEach((m, idx) => {
                html = html.replace(`\u0000MK${idx}\u0000`, `<span class="sol-mark">${escapeHtml(m)}</span>`);
            });
            return html;
        }).join("<br>");
    }

    const api = {
        escapeHtml,
        renderMath,
        renderPrompt,
        renderInputPreview,
        renderSolution
    };

    if (typeof window !== "undefined") {
        global.Math8 = global.Math8 || {};
        global.Math8.Render = api;
    }
    if (typeof module !== "undefined" && module.exports) {
        module.exports = api;
    }
})(typeof window !== "undefined" ? window : globalThis);
