// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：指數、因式分解與主項變換
DSE_MC_BANK.push(
    {
        id: "alg17", topic: "alg", section: "A", diff: 1,
        q: "Simplify \\( \\dfrac{(2a^{2}b^{-1})^{3}}{4a^{-2}b^{3}} \\) and express the answer with positive indices.",
        opts: ["\\( \\dfrac{2a^{8}}{b^{6}} \\)", "\\( \\dfrac{2a^{4}}{b^{6}} \\)", "\\( \\dfrac{3a^{8}}{2b^{6}} \\)", "\\( \\dfrac{a^{8}}{2b^{6}} \\)"],
        ans: 0,
        trick: "先把括號外的 3 次方乘入每一項（包括係數 \\( 2^{3}=8 \\)），相除時指數相減，注意減負數變加。",
        explain: "原式 \\( = \\dfrac{8a^{6}b^{-3}}{4a^{-2}b^{3}} = 2a^{6-(-2)}b^{-3-3} = 2a^{8}b^{-6} = \\dfrac{2a^{8}}{b^{6}} \\)。答案：A。"
    },
    {
        id: "alg18", topic: "alg", section: "A", diff: 1,
        q: "Evaluate \\( 16^{\\frac{3}{4}} \\times 9^{-\\frac{1}{2}} \\).",
        opts: ["\\( 24 \\)", "\\( \\dfrac{8}{3} \\)", "\\( -\\dfrac{8}{3} \\)", "\\( 4 \\)"],
        ans: 1,
        trick: "分數指數先把底數化為質數乘方：\\( 16=2^{4} \\)、\\( 9=3^{2} \\)；負指數代表倒數而非負號。",
        explain: "\\( 16^{\\frac{3}{4}} = (2^{4})^{\\frac{3}{4}} = 2^{3} = 8 \\)，\\( 9^{-\\frac{1}{2}} = (3^{2})^{-\\frac{1}{2}} = 3^{-1} = \\dfrac{1}{3} \\)。乘積 \\( = 8 \\times \\dfrac{1}{3} = \\dfrac{8}{3} \\)。答案：B。"
    },
    {
        id: "alg19", topic: "alg", section: "A", diff: 1,
        q: "Factorize \\( 8x^{2} - 14x - 15 \\).",
        opts: ["\\( (2x + 5)(4x - 3) \\)", "\\( (4x - 5)(2x + 3) \\)", "\\( (2x - 5)(4x + 3) \\)", "\\( (4x + 5)(2x - 3) \\)"],
        ans: 2,
        trick: "十字相乘後必定要檢查交叉項之和是否等於 \\( -14x \\)。",
        explain: "\\( (2x-5)(4x+3) = 8x^{2} + 6x - 20x - 15 = 8x^{2} - 14x - 15 \\)。答案：C。"
    },
    {
        id: "alg20", topic: "alg", section: "A", diff: 1,
        q: "Make \\( k \\) the subject of the formula \\( \\dfrac{1}{a} + \\dfrac{1}{k} = \\dfrac{1}{b} \\).",
        opts: ["\\( k = b - a \\)", "\\( k = \\dfrac{ab}{b - a} \\)", "\\( k = \\dfrac{a - b}{ab} \\)", "\\( k = \\dfrac{ab}{a - b} \\)"],
        ans: 3,
        trick: "切勿逐項取倒數！先把 \\( \\dfrac{1}{k} \\) 孤立並通分，最後才取倒數。",
        explain: "\\( \\dfrac{1}{k} = \\dfrac{1}{b} - \\dfrac{1}{a} = \\dfrac{a - b}{ab} \\)，兩邊取倒數得 \\( k = \\dfrac{ab}{a - b} \\)。答案：D。"
    },
    {
        id: "alg21", topic: "alg", section: "A", diff: 1,
        q: "Factorize \\( 3a^{3} - 12ab^{2} \\).",
        opts: ["\\( 3a(a - 2b)(a + 2b) \\)", "\\( 3a(a - 4b)(a + 4b) \\)", "\\( 3a(a - 2b)^{2} \\)", "\\( 3a(a + 2b)^{2} \\)"],
        ans: 0,
        trick: "先抽公因式 \\( 3a \\)，再用平方差 \\( a^{2}-(2b)^{2} \\) 徹底分解。",
        explain: "\\( 3a^{3} - 12ab^{2} = 3a(a^{2} - 4b^{2}) = 3a(a - 2b)(a + 2b) \\)。答案：A。"
    },
    {
        id: "alg22", topic: "alg", section: "A", diff: 1,
        q: "\\( \\left(-\\dfrac{1}{3}\\right)^{2025} \\times 3^{2027} = \\)",
        opts: ["\\( 9 \\)", "\\( -9 \\)", "\\( -3 \\)", "\\( -\\dfrac{1}{9} \\)"],
        ans: 1,
        trick: "2025 是奇數，負號保留；同指數 \\( (-\\frac{1}{3} \\times 3)^{2025} = -1 \\)，再乘剩下的 \\( 3^{2} \\)。",
        explain: "原式 \\( = -\\dfrac{1}{3^{2025}} \\times 3^{2027} = -3^{2027-2025} = -3^{2} = -9 \\)。答案：B。"
    },
    {
        id: "alg23", topic: "alg", section: "A", diff: 2,
        q: "Factorize \\( 4x^{2} - 9y^{2} + 6y - 1 \\).",
        opts: ["\\( (2x - 3y - 1)(2x + 3y + 1) \\)", "\\( (2x - 3y - 1)(2x + 3y - 1) \\)", "\\( (2x - 3y + 1)(2x + 3y - 1) \\)", "\\( (2x + 3y + 1)(2x - 3y + 1) \\)"],
        ans: 2,
        trick: "四項分組：見 \\( 9y^{2} \\)、\\( 6y \\)、\\( 1 \\)，先抽出負號組成完全平方 \\( (3y-1)^{2} \\)。",
        explain: "原式 \\( = 4x^{2} - (9y^{2} - 6y + 1) = (2x)^{2} - (3y - 1)^{2} = (2x - 3y + 1)(2x + 3y - 1) \\)。答案：C。"
    },
    {
        id: "alg24", topic: "alg", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{x^{2}}{x - 2} + \\dfrac{4}{2 - x} \\).",
        opts: ["\\( x - 2 \\)", "\\( \\dfrac{x^{2} + 4}{x - 2} \\)", "\\( -(x + 2) \\)", "\\( x + 2 \\)"],
        ans: 3,
        trick: "利用 \\( 2 - x = -(x - 2) \\) 統一分母，再用平方差約分。",
        explain: "原式 \\( = \\dfrac{x^{2}}{x - 2} - \\dfrac{4}{x - 2} = \\dfrac{x^{2} - 4}{x - 2} = \\dfrac{(x - 2)(x + 2)}{x - 2} = x + 2 \\)。答案：D。"
    },
    {
        id: "alg25", topic: "alg", section: "A", diff: 2,
        q: "Make \\( x \\) the subject of the formula \\( y = \\sqrt{\\dfrac{3x - 2}{x + 1}} \\) (where \\( y > 0 \\)).",
        opts: ["\\( x = \\dfrac{y^{2} + 2}{3 - y^{2}} \\)", "\\( x = \\dfrac{y^{2} - 2}{3 - y^{2}} \\)", "\\( x = \\dfrac{y^{2} + 2}{y^{2} - 3} \\)", "\\( x = \\dfrac{y + 2}{3 - y} \\)"],
        ans: 0,
        trick: "先兩邊平方去根號，交叉相乘後把含 \\( x \\) 的項移到同一邊。",
        explain: "\\( y^{2} = \\dfrac{3x - 2}{x + 1} \\Rightarrow xy^{2} + y^{2} = 3x - 2 \\Rightarrow y^{2} + 2 = x(3 - y^{2}) \\Rightarrow x = \\dfrac{y^{2} + 2}{3 - y^{2}} \\)。答案：A。"
    },
    {
        id: "alg26", topic: "alg", section: "A", diff: 2,
        q: "If \\( (x + 3)(2x - a) \\equiv bx^{2} + x - 15 \\), where \\( a \\) and \\( b \\) are constants, find \\( a \\) and \\( b \\).",
        opts: ["\\( a = -5,\\ b = 2 \\)", "\\( a = 5,\\ b = 2 \\)", "\\( a = 5,\\ b = -2 \\)", "\\( a = 7,\\ b = 2 \\)"],
        ans: 1,
        trick: "先比常數項 \\( -3a = -15 \\) 即可秒求 \\( a \\)，再比 \\( x^{2} \\) 係數得 \\( b \\)。",
        explain: "左邊展開得 \\( 2x^{2} + (6 - a)x - 3a \\)。比較係數：\\( b = 2 \\)，且 \\( -3a = -15 \\Rightarrow a = 5 \\)（驗算 \\( x \\) 項：\\( 6 - 5 = 1 \\) 吻合）。答案：B。"
    },
    {
        id: "alg27", topic: "alg", section: "A", diff: 2,
        q: "If \\( 3^{x} = a \\) and \\( 5^{x} = b \\), express \\( 45^{x} \\) in terms of \\( a \\) and \\( b \\).",
        opts: ["\\( 2ab \\)", "\\( ab^{2} \\)", "\\( a^{2}b \\)", "\\( 9a + b \\)"],
        ans: 2,
        trick: "把 45 質因數分解：\\( 45 = 3^{2} \\times 5 \\)。",
        explain: "\\( 45^{x} = (3^{2} \\times 5)^{x} = (3^{x})^{2} \\times 5^{x} = a^{2}b \\)。答案：C。"
    },
    {
        id: "alg28", topic: "alg", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{4}{\\sqrt{7} - \\sqrt{3}} - \\sqrt{28} \\).",
        opts: ["\\( \\sqrt{7} - \\sqrt{3} \\)", "\\( 3\\sqrt{7} + \\sqrt{3} \\)", "\\( \\sqrt{3} + \\sqrt{7} \\)", "\\( \\sqrt{3} - \\sqrt{7} \\)"],
        ans: 3,
        trick: "分母有理化乘共軛式 \\( \\sqrt{7}+\\sqrt{3} \\)，同時化簡 \\( \\sqrt{28}=2\\sqrt{7} \\)。",
        explain: "\\( \\dfrac{4(\\sqrt{7}+\\sqrt{3})}{7-3} - 2\\sqrt{7} = \\sqrt{7} + \\sqrt{3} - 2\\sqrt{7} = \\sqrt{3} - \\sqrt{7} \\)。答案：D。"
    },
    {
        id: "alg29", topic: "alg", section: "A", diff: 2,
        q: "Express \\( 1.3\\dot{4}\\dot{5} \\) as a fraction in its lowest terms.",
        opts: ["\\( \\dfrac{74}{55} \\)", "\\( \\dfrac{1345}{999} \\)", "\\( \\dfrac{148}{111} \\)", "\\( \\dfrac{67}{50} \\)"],
        ans: 0,
        trick: "小數點後有 1 位不循環、2 位循環，乘 \\( 1000 \\) 與 \\( 10 \\) 相減（分母為 990）。",
        explain: "設 \\( x = 1.34545\\ldots \\)，則 \\( 1000x = 1345.4545\\ldots \\)，\\( 10x = 13.4545\\ldots \\)。相減得 \\( 990x = 1332 \\)，約分（同除以 18）得 \\( x = \\dfrac{74}{55} \\)。答案：A。"
    },
    {
        id: "alg30", topic: "alg", section: "A", diff: 2,
        q: "Which of the following are identities?<br>I. \\( (x - y)^{2} \\equiv (y - x)^{2} \\)<br>II. \\( (x + y)^{3} \\equiv x^{3} + y^{3} \\)<br>III. \\( x^{2} - 4y^{2} \\equiv (x - 2y)(x + 2y) \\)",
        opts: ["I only", "I and III only", "II and III only", "I, II and III"],
        ans: 1,
        lockOrder: true,
        trick: "II 是最常見錯誤：代 \\( x=1, y=1 \\) 即知 \\( 2^{3}=8 \\ne 2 \\)。",
        explain: "I：\\( (x-y)^{2}=[-(y-x)]^{2}=(y-x)^{2} \\)，成立。II：\\( (x+y)^{3}=x^{3}+3x^{2}y+3xy^{2}+y^{3} \\ne x^{3}+y^{3} \\)，不成立。III：平方差恆等式，成立。答案：B。"
    },
    {
        id: "alg31", topic: "alg", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{x^{2} - 9}{2x^{2} - 5x - 3} \\div \\dfrac{x + 3}{2x + 1} \\).",
        opts: ["\\( \\dfrac{x + 3}{x - 3} \\)", "\\( \\dfrac{1}{2x + 1} \\)", "\\( 1 \\)", "\\( \\dfrac{(x + 3)^{2}}{(2x + 1)^{2}} \\)"],
        ans: 2,
        trick: "除轉乘倒數，全部因式分解後直接約分。",
        explain: "原式 \\( = \\dfrac{(x-3)(x+3)}{(2x+1)(x-3)} \\times \\dfrac{2x+1}{x+3} = 1 \\)。答案：C。"
    },
    {
        id: "alg32", topic: "alg", section: "A", diff: 2,
        q: "For any positive integer \\( n \\), which of the following is/are true?<br>I. \\( 3^{n+1} + 3^{n} = 4 \\times 3^{n} \\)<br>II. \\( 2^{n} \\times 5^{n} = 10^{2n} \\)<br>III. \\( \\dfrac{6^{n}}{2^{n}} = 3^{n} \\)",
        opts: ["I only", "III only", "I and II only", "I and III only"],
        ans: 3,
        lockOrder: true,
        trick: "不同底但同指數相乘時，指數不相加：\\( a^{n}b^{n}=(ab)^{n} \\)。",
        explain: "I：\\( 3^{n}(3+1) = 4 \\times 3^{n} \\)，正確。II：\\( 2^{n} \\times 5^{n} = 10^{n} \\ne 10^{2n} \\)，錯。III：\\( \\left(\\dfrac{6}{2}\\right)^{n} = 3^{n} \\)，正確。答案：D。"
    },
    {
        id: "alg33", topic: "alg", section: "B", diff: 3,
        q: "If \\( 2^{x+1} + 2^{x-1} = 40 \\), find the value of \\( 4^{x} \\).",
        opts: ["\\( 256 \\)", "\\( 16 \\)", "\\( 64 \\)", "\\( 4 \\)"],
        ans: 0,
        trick: "抽出 \\( 2^{x} \\)（或 \\( 2^{x-1} \\)）先求 \\( 2^{x} \\)，注意題目問的是 \\( 4^{x} = (2^{x})^{2} \\)！",
        explain: "\\( 2^{x}\\left(2 + \\dfrac{1}{2}\\right) = 40 \\Rightarrow \\dfrac{5}{2} \\cdot 2^{x} = 40 \\Rightarrow 2^{x} = 16 \\)。故 \\( 4^{x} = (2^{x})^{2} = 16^{2} = 256 \\)。答案：A。"
    },
    {
        id: "alg34", topic: "alg", section: "B", diff: 3,
        q: "Factorize \\( a^{3} - 8b^{3} - a + 2b \\).",
        opts: ["\\( (a - 2b)(a^{2} - 2ab + 4b^{2} - 1) \\)", "\\( (a - 2b)(a^{2} + 2ab + 4b^{2} - 1) \\)", "\\( (a - 2b)(a^{2} + 4ab + 4b^{2} - 1) \\)", "\\( (a - 2b)(a^{2} + 2ab + 4b^{2} + 1) \\)"],
        ans: 1,
        trick: "前兩項用立方差 \\( A^{3}-B^{3}=(A-B)(A^{2}+AB+B^{2}) \\)，後兩項抽負號。",
        explain: "原式 \\( = (a^{3} - 8b^{3}) - (a - 2b) = (a - 2b)(a^{2} + 2ab + 4b^{2}) - (a - 2b) = (a - 2b)(a^{2} + 2ab + 4b^{2} - 1) \\)。答案：B。"
    },
    {
        id: "alg35", topic: "alg", section: "B", diff: 3,
        q: "If \\( x - \\dfrac{1}{x} = 3 \\), find the value of \\( x^{3} - \\dfrac{1}{x^{3}} \\).",
        opts: ["\\( 18 \\)", "\\( 27 \\)", "\\( 36 \\)", "\\( 30 \\)"],
        ans: 2,
        trick: "用恆等式 \\( (a-b)^{3} = a^{3}-b^{3}-3ab(a-b) \\)，這裡 \\( ab = 1 \\)。",
        explain: "\\( x^{3} - \\dfrac{1}{x^{3}} = \\left(x - \\dfrac{1}{x}\\right)^{3} + 3\\left(x - \\dfrac{1}{x}\\right) = 3^{3} + 3(3) = 27 + 9 = 36 \\)。答案：C。"
    },
    {
        id: "alg36", topic: "alg", section: "B", diff: 3,
        q: "Make \\( m \\) the subject of the formula \\( k = \\dfrac{2m - n}{m + 3n} - 1 \\).",
        opts: ["\\( m = \\dfrac{n(3k + 4)}{k - 1} \\)", "\\( m = \\dfrac{n(3k + 2)}{1 - k} \\)", "\\( m = \\dfrac{n(3k - 2)}{1 - k} \\)", "\\( m = \\dfrac{n(3k + 4)}{1 - k} \\)"],
        ans: 3,
        trick: "先把 \\( -1 \\) 移到左邊變成 \\( k+1 \\)，再交叉相乘會更不易出錯。",
        explain: "\\( k + 1 = \\dfrac{2m - n}{m + 3n} \\Rightarrow (k + 1)(m + 3n) = 2m - n \\Rightarrow m(k + 1 - 2) = -n - 3n(k + 1) \\Rightarrow m(k - 1) = -n(3k + 4) \\Rightarrow m = \\dfrac{n(3k + 4)}{1 - k} \\)。答案：D。"
    },
    {
        id: "alg37", topic: "alg", section: "B", diff: 3,
        q: "If \\( x = \\dfrac{1}{2 - \\sqrt{3}} \\), find the value of \\( x^{2} - 4x + 5 \\).",
        opts: ["\\( 4 \\)", "\\( 2 \\)", "\\( 6 \\)", "\\( 4 + 4\\sqrt{3} \\)"],
        ans: 0,
        trick: "先有理化得 \\( x = 2 + \\sqrt{3} \\)，移項 \\( x - 2 = \\sqrt{3} \\) 再平方消去根號！",
        explain: "\\( x = \\dfrac{2 + \\sqrt{3}}{4 - 3} = 2 + \\sqrt{3} \\)。故 \\( (x - 2)^{2} = (\\sqrt{3})^{2} \\Rightarrow x^{2} - 4x + 4 = 3 \\Rightarrow x^{2} - 4x + 5 = 4 \\)。答案：A。"
    },
    {
        id: "alg38", topic: "alg", section: "B", diff: 3,
        q: "Simplify \\( \\dfrac{1}{x(x+1)} + \\dfrac{1}{(x+1)(x+2)} + \\dfrac{1}{(x+2)(x+3)} \\).",
        opts: ["\\( \\dfrac{1}{x(x+3)} \\)", "\\( \\dfrac{3}{x(x+3)} \\)", "\\( \\dfrac{3}{(x+1)(x+2)} \\)", "\\( \\dfrac{2x+3}{x(x+3)} \\)"],
        ans: 1,
        trick: "裂項相消：\\( \\dfrac{1}{k(k+1)} = \\dfrac{1}{k} - \\dfrac{1}{k+1} \\)，中間項全抵銷！",
        explain: "原式 \\( = \\left(\\dfrac{1}{x} - \\dfrac{1}{x+1}\\right) + \\left(\\dfrac{1}{x+1} - \\dfrac{1}{x+2}\\right) + \\left(\\dfrac{1}{x+2} - \\dfrac{1}{x+3}\\right) = \\dfrac{1}{x} - \\dfrac{1}{x+3} = \\dfrac{3}{x(x+3)} \\)。答案：B。"
    },
    {
        id: "alg39", topic: "alg", section: "B", diff: 3,
        q: "If \\( x^{3} + ax^{2} + bx + 6 \\equiv (x - 1)(x + 2)(x + c) \\), where \\( a, b, c \\) are constants, find \\( a + b \\).",
        opts: ["\\( -5 \\)", "\\( -3 \\)", "\\( -7 \\)", "\\( 5 \\)"],
        ans: 2,
        trick: "求 \\( a + b \\) 不用展開右邊！直接代入 \\( x = 1 \\)，右邊因有 \\( (x-1) \\) 而變成 0！",
        explain: "代入 \\( x = 1 \\)：\\( 1^{3} + a(1)^{2} + b(1) + 6 = (1 - 1)(1 + 2)(1 + c) = 0 \\Rightarrow a + b = -7 \\)。答案：C。"
    },
    {
        id: "alg40", topic: "alg", section: "B", diff: 3,
        q: "Simplify \\( \\sqrt{a \\sqrt{a \\sqrt{a}}} \\) (where \\( a > 0 \\)) and express the answer in index form.",
        opts: ["\\( a^{\\frac{3}{8}} \\)", "\\( a^{\\frac{3}{4}} \\)", "\\( a^{\\frac{5}{8}} \\)", "\\( a^{\\frac{7}{8}} \\)"],
        ans: 3,
        trick: "數每個 \\( a \\) 頭上有幾重根號：分別開了 1 次、2 次、3 次方根，指數相加。",
        explain: "原式 \\( = a^{\\frac{1}{2}} \\cdot a^{\\frac{1}{4}} \\cdot a^{\\frac{1}{8}} = a^{\\frac{4+2+1}{8}} = a^{\\frac{7}{8}} \\)。答案：D。"
    },
    {
        id: "alg41", topic: "alg", section: "B", diff: 3,
        q: "Let \\( x \\) and \\( y \\) be non-zero real numbers such that \\( \\dfrac{x}{y} + \\dfrac{y}{x} = 2 \\). Which of the following must be true?<br>I. \\( x = y \\)<br>II. \\( x^{2} + y^{2} = 2xy \\)<br>III. \\( \\dfrac{x^{2}}{y^{2}} + \\dfrac{y^{2}}{x^{2}} = 4 \\)",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 0,
        lockOrder: true,
        trick: "通分整理出完全平方 \\( (x-y)^{2}=0 \\)；III 忘記減 2 是經典陷阱。",
        explain: "\\( \\dfrac{x^{2}+y^{2}}{xy} = 2 \\Rightarrow x^{2}-2xy+y^{2} = 0 \\Rightarrow (x-y)^{2} = 0 \\Rightarrow x = y \\)，故 I 與 II 必成立。III：\\( \\dfrac{x^{2}}{y^{2}} + \\dfrac{y^{2}}{x^{2}} = \\left(\\dfrac{x}{y}+\\dfrac{y}{x}\\right)^{2} - 2 = 2^{2} - 2 = 2 \\ne 4 \\)。答案：A。"
    },
    {
        id: "alg42", topic: "alg", section: "B", diff: 3,
        q: "Factorize \\( x^{4} + 4y^{4} \\).",
        opts: ["\\( (x^{2} + 2y^{2})^{2} \\)", "\\( (x^{2} - 2xy + 2y^{2})(x^{2} + 2xy + 2y^{2}) \\)", "\\( (x^{2} - 2y^{2})(x^{2} + 2y^{2}) \\)", "\\( (x^{2} - 4xy + 2y^{2})(x^{2} + 4xy + 2y^{2}) \\)"],
        ans: 1,
        trick: "配方法補項：加上並減去 \\( 4x^{2}y^{2} \\)，湊成平方差。",
        explain: "\\( x^{4} + 4y^{4} = (x^{4} + 4x^{2}y^{2} + 4y^{4}) - 4x^{2}y^{2} = (x^{2} + 2y^{2})^{2} - (2xy)^{2} = (x^{2} - 2xy + 2y^{2})(x^{2} + 2xy + 2y^{2}) \\)。答案：B。"
    },
    {
        id: "alg43", topic: "alg", section: "B", diff: 4,
        q: "Let \\( a, b, c \\) be real numbers such that \\( a + b + c = 0 \\) and \\( a^{2} + b^{2} + c^{2} = 10 \\). Find the value of \\( a^{4} + b^{4} + c^{4} \\).",
        opts: ["\\( 25 \\)", "\\( 75 \\)", "\\( 50 \\)", "\\( 100 \\)"],
        ans: 2,
        trick: "先由 \\( (a+b+c)^{2} \\) 求 \\( ab+bc+ca \\)，再平方求 \\( a^{2}b^{2}+b^{2}c^{2}+c^{2}a^{2} \\)（其中 \\( 2abc(a+b+c)=0 \\)！）。",
        explain: "由 \\( (a+b+c)^{2} = 0 \\) 得 \\( 10 + 2(ab+bc+ca) = 0 \\Rightarrow ab+bc+ca = -5 \\)。再平方：\\( a^{2}b^{2}+b^{2}c^{2}+c^{2}a^{2} + 2abc(a+b+c) = 25 \\Rightarrow a^{2}b^{2}+b^{2}c^{2}+c^{2}a^{2} = 25 \\)。因此 \\( a^{4}+b^{4}+c^{4} = (a^{2}+b^{2}+c^{2})^{2} - 2(a^{2}b^{2}+b^{2}c^{2}+c^{2}a^{2}) = 100 - 50 = 50 \\)。答案：C。"
    },
    {
        id: "alg44", topic: "alg", section: "B", diff: 4,
        q: "Let \\( \\alpha = \\sqrt{5 + 2\\sqrt{6}} \\) and \\( \\beta = \\sqrt{5 - 2\\sqrt{6}} \\). Find the value of \\( \\alpha^{3} + \\beta^{3} \\).",
        opts: ["\\( 10\\sqrt{3} \\)", "\\( 20\\sqrt{3} \\)", "\\( 22\\sqrt{2} \\)", "\\( 18\\sqrt{3} \\)"],
        ans: 3,
        trick: "雙重根號化簡（\\( 5=3+2, 6=3\\times2 \\)）或直接求 \\( \\alpha+\\beta \\) 與 \\( \\alpha\\beta \\) 後用立方和。",
        explain: "因 \\( 5 \\pm 2\\sqrt{6} = (\\sqrt{3} \\pm \\sqrt{2})^{2} \\) 且 \\( \\sqrt{3} > \\sqrt{2} \\)，故 \\( \\alpha = \\sqrt{3}+\\sqrt{2} \\)、\\( \\beta = \\sqrt{3}-\\sqrt{2} \\)。得 \\( \\alpha+\\beta = 2\\sqrt{3} \\)、\\( \\alpha\\beta = 1 \\)。因此 \\( \\alpha^{3}+\\beta^{3} = (\\alpha+\\beta)^{3} - 3\\alpha\\beta(\\alpha+\\beta) = (2\\sqrt{3})^{3} - 3(1)(2\\sqrt{3}) = 24\\sqrt{3} - 6\\sqrt{3} = 18\\sqrt{3} \\)。答案：D。"
    },
    {
        id: "alg45", topic: "alg", section: "B", diff: 4,
        q: "If \\( x, y, z \\) are distinct non-zero real numbers such that \\( x + \\dfrac{1}{y} = y + \\dfrac{1}{z} = z + \\dfrac{1}{x} \\), find the value of \\( x^{2}y^{2}z^{2} \\).",
        opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( 4 \\)", "\\( \\dfrac{1}{2} \\)"],
        ans: 0,
        trick: "兩兩相減把常數消去，三條差式左右相乘即可約去 \\( (x-y)(y-z)(z-x) \\)（亦可用特值 \\( x=2, y=-1, z=\\frac{1}{2} \\) 秒殺）。",
        explain: "由題設得 \\( x-y = \\dfrac{1}{z}-\\dfrac{1}{y} = \\dfrac{y-z}{yz} \\)，同理 \\( y-z = \\dfrac{z-x}{zx} \\)、\\( z-x = \\dfrac{x-y}{xy} \\)。三式相乘得 \\( (x-y)(y-z)(z-x) = \\dfrac{(y-z)(z-x)(x-y)}{x^{2}y^{2}z^{2}} \\)。因 \\( x, y, z \\) 互異，約去非零因子得 \\( x^{2}y^{2}z^{2} = 1 \\)。答案：A。"
    },
    {
        id: "alg46", topic: "alg", section: "B", diff: 4,
        q: "Make \\( x \\) the subject of the formula \\( y = \\dfrac{a}{b + \\dfrac{c}{x - d}} \\).",
        opts: ["\\( x = \\dfrac{ad + bdy + cy}{a - by} \\)", "\\( x = \\dfrac{ad - bdy + cy}{a - by} \\)", "\\( x = \\dfrac{ad - bdy - cy}{a - by} \\)", "\\( x = \\dfrac{ad - bdy + cy}{a + by} \\)"],
        ans: 1,
        trick: "由外向內逐層剝洋蔥：先兩邊取倒數（或移項），把分母中的 \\( x-d \\) 一步步解放出來。",
        explain: "\\( b + \\dfrac{c}{x - d} = \\dfrac{a}{y} \\Rightarrow \\dfrac{c}{x - d} = \\dfrac{a - by}{y} \\Rightarrow x - d = \\dfrac{cy}{a - by} \\Rightarrow x = d + \\dfrac{cy}{a - by} = \\dfrac{ad - bdy + cy}{a - by} \\)。答案：B。"
    },
    {
        id: "alg47", topic: "alg", section: "B", diff: 4,
        q: "If \\( 2^{x} = 3^{y} = 12^{z} \\) and \\( xyz \\ne 0 \\), express \\( \\dfrac{1}{z} \\) in terms of \\( x \\) and \\( y \\).",
        opts: ["\\( \\dfrac{x + y}{xy} \\)", "\\( \\dfrac{2x + y}{xy} \\)", "\\( \\dfrac{x + 2y}{xy} \\)", "\\( \\dfrac{2}{x + y} \\)"],
        ans: 2,
        trick: "連等指數設 \\( = k \\)，把底數 \\( 2, 3, 12 \\) 表成 \\( k \\) 的分數次方，利用 \\( 12 = 2^{2} \\times 3 \\)。",
        explain: "設 \\( 2^{x} = 3^{y} = 12^{z} = k \\)，則 \\( 2 = k^{\\frac{1}{x}} \\)、\\( 3 = k^{\\frac{1}{y}} \\)、\\( 12 = k^{\\frac{1}{z}} \\)。因 \\( 12 = 2^{2} \\times 3 \\)，故 \\( k^{\\frac{1}{z}} = k^{\\frac{2}{x}} \\cdot k^{\\frac{1}{y}} = k^{\\frac{2}{x}+\\frac{1}{y}} \\)，得 \\( \\dfrac{1}{z} = \\dfrac{2}{x} + \\dfrac{1}{y} = \\dfrac{x + 2y}{xy} \\)。答案：C。"
    },
    {
        id: "alg48", topic: "alg", section: "B", diff: 4,
        q: "If \\( x - y = 3 \\) and \\( y - z = -5 \\), find the value of \\( x^{2} + y^{2} + z^{2} - xy - yz - zx \\).",
        opts: ["\\( 38 \\)", "\\( 17 \\)", "\\( 29 \\)", "\\( 19 \\)"],
        ans: 3,
        trick: "5** 必背輪換配方：\\( x^{2}+y^{2}+z^{2}-xy-yz-zx = \\dfrac{1}{2}[(x-y)^{2}+(y-z)^{2}+(z-x)^{2}] \\)（亦可設 \\( z=0 \\) 秒殺）。",
        explain: "由兩式相加得 \\( x - z = -2 \\)，故 \\( z - x = 2 \\)。原式 \\( = \\dfrac{1}{2}[(x-y)^{2} + (y-z)^{2} + (z-x)^{2}] = \\dfrac{1}{2}[3^{2} + (-5)^{2} + 2^{2}] = \\dfrac{38}{2} = 19 \\)。答案：D。"
    }
);
