// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：指數與對數
DSE_MC_BANK.push(
    {
        id: "log49", topic: "log", section: "A", diff: 1,
        q: "Simplify \\( (3x^2 y^{-1})^3 \\) and express the answer with positive indices.",
        opts: ["\\( \\dfrac{27x^6}{y^3} \\)", "\\( \\dfrac{9x^6}{y^3} \\)", "\\( \\dfrac{27x^5}{y^3} \\)", "\\( 27x^6 y^3 \\)"],
        ans: 0,
        trick: "括號內每一項（包括係數 3）都要取三次方，指數相乘。",
        explain: "\\( (3x^2 y^{-1})^3 = 3^3 x^{2 \\times 3} y^{-1 \\times 3} = 27x^6 y^{-3} = \\dfrac{27x^6}{y^3} \\)。答案：\\( \\dfrac{27x^6}{y^3} \\)。"
    },
    {
        id: "log50", topic: "log", section: "A", diff: 1,
        q: "Evaluate \\( \\left(\\dfrac{8}{27}\\right)^{-\\frac{2}{3}} \\).",
        opts: ["\\( \\dfrac{4}{9} \\)", "\\( \\dfrac{9}{4} \\)", "\\( -\\dfrac{4}{9} \\)", "\\( \\dfrac{3}{2} \\)"],
        ans: 1,
        trick: "負指數先把分數倒轉，再取立方根後平方。",
        explain: "\\( \\left(\\dfrac{8}{27}\\right)^{-\\frac{2}{3}} = \\left(\\dfrac{27}{8}\\right)^{\\frac{2}{3}} = \\left(\\dfrac{3}{2}\\right)^2 = \\dfrac{9}{4} \\)。答案：\\( \\dfrac{9}{4} \\)。"
    },
    {
        id: "log51", topic: "log", section: "A", diff: 1,
        q: "Solve \\( 4^{x - 1} = 32 \\).",
        opts: ["\\( 3 \\)", "\\( 4 \\)", "\\( \\dfrac{7}{2} \\)", "\\( \\dfrac{5}{2} \\)"],
        ans: 2,
        trick: "把兩邊化為相同底數 2，再比較指數。",
        explain: "\\( (2^2)^{x - 1} = 2^5 \\Rightarrow 2^{2x - 2} = 2^5 \\Rightarrow 2x - 2 = 5 \\Rightarrow x = \\dfrac{7}{2} \\)。答案：\\( \\dfrac{7}{2} \\)。"
    },
    {
        id: "log52", topic: "log", section: "A", diff: 1,
        q: "Evaluate \\( \\log_2 32 - \\log_3 \\dfrac{1}{9} \\).",
        opts: ["\\( 3 \\)", "\\( 1 \\)", "\\( 6 \\)", "\\( 7 \\)"],
        ans: 3,
        trick: "注意 \\( \\log_3 \\dfrac{1}{9} = -2 \\)，減負數變加正數。",
        explain: "\\( \\log_2 2^5 - \\log_3 3^{-2} = 5 - (-2) = 7 \\)。答案：7。"
    },
    {
        id: "log53", topic: "log", section: "A", diff: 1,
        q: "Simplify \\( \\dfrac{(a^2 b)^3}{a^4 b^5} \\).",
        opts: ["\\( \\dfrac{a^2}{b^2} \\)", "\\( a^2 b^2 \\)", "\\( \\dfrac{a}{b^2} \\)", "\\( \\dfrac{a^2}{b^4} \\)"],
        ans: 0,
        trick: "先展開分子，再同底相除指數相減。",
        explain: "\\( \\dfrac{a^6 b^3}{a^4 b^5} = a^{6 - 4} b^{3 - 5} = a^2 b^{-2} = \\dfrac{a^2}{b^2} \\)。答案：\\( \\dfrac{a^2}{b^2} \\)。"
    },
    {
        id: "log54", topic: "log", section: "A", diff: 1,
        q: "If \\( \\log_4 x = \\dfrac{3}{2} \\), find \\( x \\).",
        opts: ["\\( 6 \\)", "\\( 8 \\)", "\\( 16 \\)", "\\( 2 \\)"],
        ans: 1,
        trick: "利用對數定義：\\( \\log_a x = y \\iff x = a^y \\)。",
        explain: "\\( x = 4^{\\frac{3}{2}} = (\\sqrt{4})^3 = 2^3 = 8 \\)。答案：8。"
    },
    {
        id: "log55", topic: "log", section: "A", diff: 1,
        q: "Simplify \\( 2^{n + 2} - 2^n \\).",
        opts: ["\\( 2^2 \\)", "\\( 2^{n + 1} \\)", "\\( 3 \\cdot 2^n \\)", "\\( 4 \\cdot 2^n \\)"],
        ans: 2,
        trick: "抽出公因式 \\( 2^n \\)，切勿把指數直接相減。",
        explain: "\\( 2^{n + 2} - 2^n = 2^n (2^2 - 1) = 3 \\cdot 2^n \\)。答案：\\( 3 \\cdot 2^n \\)。"
    },
    {
        id: "log56", topic: "log", section: "A", diff: 1,
        q: "Evaluate \\( \\log 25 + \\log 40 \\).",
        opts: ["\\( 2 \\)", "\\( 10 \\)", "\\( 65 \\)", "\\( 3 \\)"],
        ans: 3,
        trick: "同底對數相加等於真數相乘：\\( \\log A + \\log B = \\log(AB) \\)。",
        explain: "\\( \\log 25 + \\log 40 = \\log(25 \\times 40) = \\log 1000 = 3 \\)。答案：3。"
    },
    {
        id: "log57", topic: "log", section: "A", diff: 1,
        q: "Solve \\( 3^{2x} = \\dfrac{1}{81} \\).",
        opts: ["\\( -2 \\)", "\\( -4 \\)", "\\( 2 \\)", "\\( -\\dfrac{1}{2} \\)"],
        ans: 0,
        trick: "把 \\( \\dfrac{1}{81} \\) 寫成 \\( 3^{-4} \\)。",
        explain: "\\( 3^{2x} = 3^{-4} \\Rightarrow 2x = -4 \\Rightarrow x = -2 \\)。答案：-2。"
    },
    {
        id: "log58", topic: "log", section: "A", diff: 1,
        q: "Simplify \\( \\sqrt[3]{x^2} \\cdot x^{-\\frac{1}{6}} \\), where \\( x > 0 \\).",
        opts: ["\\( x^{\\frac{1}{3}} \\)", "\\( x^{\\frac{1}{2}} \\)", "\\( x^{\\frac{5}{6}} \\)", "\\( x^{-\\frac{1}{9}} \\)"],
        ans: 1,
        trick: "把根式化為分數指數 \\( x^{\\frac{2}{3}} \\)，再同底相乘指數相加。",
        explain: "\\( x^{\\frac{2}{3}} \\cdot x^{-\\frac{1}{6}} = x^{\\frac{4}{6} - \\frac{1}{6}} = x^{\\frac{3}{6}} = x^{\\frac{1}{2}} \\)。答案：\\( x^{\\frac{1}{2}} \\)。"
    },
    {
        id: "log59", topic: "log", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{9^{n + 1} \\cdot 3^{n - 2}}{27^n} \\).",
        opts: ["\\( 3 \\)", "\\( 9 \\)", "\\( 1 \\)", "\\( 3^n \\)"],
        ans: 2,
        trick: "全部化為以 3 為底的冪。",
        explain: "\\( \\dfrac{3^{2(n + 1)} \\cdot 3^{n - 2}}{3^{3n}} = \\dfrac{3^{2n + 2 + n - 2}}{3^{3n}} = \\dfrac{3^{3n}}{3^{3n}} = 1 \\)。答案：1。"
    },
    {
        id: "log60", topic: "log", section: "A", diff: 2,
        q: "If \\( \\log 2 = a \\) and \\( \\log 3 = b \\), express \\( \\log 72 \\) in terms of \\( a \\) and \\( b \\).",
        opts: ["\\( 2a + 3b \\)", "\\( 6ab \\)", "\\( a^3 + b^2 \\)", "\\( 3a + 2b \\)"],
        ans: 3,
        trick: "先把 72 作質因數分解：\\( 72 = 2^3 \\times 3^2 \\)。",
        explain: "\\( \\log 72 = \\log(2^3 \\times 3^2) = 3\\log 2 + 2\\log 3 = 3a + 2b \\)。答案：\\( 3a + 2b \\)。"
    },
    {
        id: "log61", topic: "log", section: "A", diff: 2,
        q: "If \\( \\log 2 = a \\), express \\( \\log 50 \\) in terms of \\( a \\).",
        opts: ["\\( 2 - a \\)", "\\( 1 - a \\)", "\\( 2 + a \\)", "\\( 5a \\)"],
        ans: 0,
        trick: "把 50 寫成 \\( \\dfrac{100}{2} \\)，利用 \\( \\log 100 = 2 \\)。",
        explain: "\\( \\log 50 = \\log \\dfrac{100}{2} = \\log 100 - \\log 2 = 2 - a \\)。答案：\\( 2 - a \\)。"
    },
    {
        id: "log62", topic: "log", section: "A", diff: 2,
        q: "Solve \\( \\log_2 (x - 1) + \\log_2 (x + 1) = 3 \\).",
        opts: ["\\( -3 \\text{ or } 3 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( \\sqrt{7} \\)"],
        ans: 1,
        trick: "解對數方程必須驗根，確保真數大於 0。",
        explain: "\\( \\log_2 [(x - 1)(x + 1)] = 3 \\Rightarrow x^2 - 1 = 2^3 = 8 \\Rightarrow x^2 = 9 \\Rightarrow x = 3 \\) 或 \\( -3 \\)（捨去，因 \\( x - 1 > 0 \\)）。答案：3。"
    },
    {
        id: "log63", topic: "log", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{\\log 81 - \\log 9}{\\log 27} \\).",
        opts: ["\\( \\dfrac{1}{3} \\)", "\\( 3 \\)", "\\( \\dfrac{2}{3} \\)", "\\( \\dfrac{8}{3} \\)"],
        ans: 2,
        trick: "全部化為 \\( \\log 3 \\) 的倍數，切勿把對數直接相減或約簡真數。",
        explain: "\\( \\dfrac{4\\log 3 - 2\\log 3}{3\\log 3} = \\dfrac{2\\log 3}{3\\log 3} = \\dfrac{2}{3} \\)。答案：\\( \\dfrac{2}{3} \\)。"
    },
    {
        id: "log64", topic: "log", section: "A", diff: 2,
        q: "Which of the following numbers is the greatest?",
        opts: ["\\( 2^{300} \\)", "\\( 5^{100} \\)", "\\( 6^{100} \\)", "\\( 3^{200} \\)"],
        ans: 3,
        trick: "把所有數化為相同指數 100，再比較底數大小。",
        explain: "\\( 2^{300} = (2^3)^{100} = 8^{100} \\)，\\( 3^{200} = (3^2)^{100} = 9^{100} \\)。比較底數 \\( 9 > 8 > 6 > 5 \\)，故 \\( 3^{200} \\) 最大。答案：\\( 3^{200} \\)。"
    },
    {
        id: "log65", topic: "log", section: "A", diff: 2,
        q: "Solve \\( 2^{2x} - 6(2^x) + 8 = 0 \\).",
        opts: ["\\( 1 \\text{ or } 2 \\)", "\\( 2 \\text{ or } 4 \\)", "\\( 1 \\text{ or } 3 \\)", "\\( 0 \\text{ or } 2 \\)"],
        ans: 0,
        trick: "設 \\( u = 2^x \\) 化為二次方程，解出 \\( u \\) 後別忘記求 \\( x \\)。",
        explain: "設 \\( u = 2^x \\)，得 \\( u^2 - 6u + 8 = 0 \\Rightarrow (u - 2)(u - 4) = 0 \\Rightarrow 2^x = 2 \\) 或 \\( 4 \\)，故 \\( x = 1 \\) 或 \\( 2 \\)。答案：1 或 2。"
    },
    {
        id: "log66", topic: "log", section: "A", diff: 2,
        q: "Convert the binary number \\( 101101_2 \\) to a denary number.",
        opts: ["\\( 43 \\)", "\\( 45 \\)", "\\( 47 \\)", "\\( 53 \\)"],
        ans: 1,
        trick: "由右至左位值為 \\( 1, 2, 4, 8, 16, 32 \\)，把位值為 1 的相加。",
        explain: "\\( 101101_2 = 1 \\times 2^5 + 0 \\times 2^4 + 1 \\times 2^3 + 1 \\times 2^2 + 0 \\times 2^1 + 1 \\times 2^0 = 32 + 8 + 4 + 1 = 45 \\)。答案：45。"
    },
    {
        id: "log67", topic: "log", section: "A", diff: 2,
        q: "Convert the hexadecimal number \\( \\text{2A}_{16} \\) to a denary number.",
        opts: ["\\( 210 \\)", "\\( 38 \\)", "\\( 42 \\)", "\\( 44 \\)"],
        ans: 2,
        trick: "十六進制中 \\( \\text{A} = 10 \\)，十位乘以 16。",
        explain: "\\( \\text{2A}_{16} = 2 \\times 16 + 10 = 32 + 10 = 42 \\)。答案：42。"
    },
    {
        id: "log68", topic: "log", section: "A", diff: 2,
        q: "If \\( 3^x = 5 \\), find the value of \\( 9^{x + 1} \\).",
        opts: ["\\( 45 \\)", "\\( 75 \\)", "\\( 135 \\)", "\\( 225 \\)"],
        ans: 3,
        trick: "把 \\( 9^{x + 1} \\) 拆成 \\( 9 \\cdot (3^x)^2 \\)，無需先求 \\( x \\)。",
        explain: "\\( 9^{x + 1} = 9^x \\cdot 9 = (3^2)^x \\cdot 9 = (3^x)^2 \\cdot 9 = 5^2 \\times 9 = 225 \\)。答案：225。"
    },
    {
        id: "log69", topic: "log", section: "A", diff: 2,
        q: "Evaluate \\( \\log_3 5 \\cdot \\log_5 7 \\cdot \\log_7 9 \\).",
        opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 1 \\)", "\\( 9 \\)"],
        ans: 0,
        trick: "使用換底公式，分子分母連鎖約簡。",
        explain: "\\( \\dfrac{\\log 5}{\\log 3} \\cdot \\dfrac{\\log 7}{\\log 5} \\cdot \\dfrac{\\log 9}{\\log 7} = \\dfrac{\\log 9}{\\log 3} = \\log_3 9 = 2 \\)。答案：2。"
    },
    {
        id: "log70", topic: "log", section: "A", diff: 2,
        q: "Which of the following statements about the graph of \\( y = 2^{-x} \\) is/are true?<br>I. It passes through \\( (0, 1) \\).<br>II. As \\( x \\) increases, \\( y \\) decreases.<br>III. It intersects the \\( x \\)-axis at \\( (1, 0) \\).",
        opts: ["I only", "I and II only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "\\( y = 2^{-x} = \\left(\\dfrac{1}{2}\\right)^x \\) 恆正，永不與 \\( x \\) 軸相交。",
        explain: "I：當 \\( x = 0 \\)，\\( y = 2^0 = 1 \\)（正確）。II：底數 \\( \\dfrac{1}{2} < 1 \\)，故為嚴格遞減函數（正確）。III：\\( 2^{-x} > 0 \\) 恆成立，不與 \\( x \\) 軸相交（錯誤）。答案：只有 I 及 II。"
    },
    {
        id: "log71", topic: "log", section: "B", diff: 3,
        q: "Express \\( 2^{10} + 2^7 + 2^3 + 5 \\) as a binary number.",
        opts: ["\\( 1001001101_2 \\)", "\\( 10001001101_2 \\)", "\\( 10010001101_2 \\)", "\\( 10010001011_2 \\)"],
        ans: 2,
        trick: "把 \\( 5 \\) 寫成 \\( 2^2 + 2^0 \\)，再按 \\( 2^{10} \\) 至 \\( 2^0 \\) 共 11 位逐一填 1 或 0。",
        explain: "\\( 2^{10} + 2^7 + 2^3 + 2^2 + 2^0 \\) 在第 10、7、3、2、0 位為 1，其餘為 0，共 11 位數，即 \\( 10010001101_2 \\)。答案：\\( 10010001101_2 \\)。"
    },
    {
        id: "log72", topic: "log", section: "B", diff: 3,
        q: "Express \\( 11 \\times 16^5 + 14 \\times 16^2 + 10 \\) as a hexadecimal number.",
        opts: ["\\( \\text{B0E0A}_{16} \\)", "\\( \\text{A00E0B}_{16} \\)", "\\( \\text{B00EA0}_{16} \\)", "\\( \\text{B00E0A}_{16} \\)"],
        ans: 3,
        trick: "記住 \\( 10 = \\text{A}, 11 = \\text{B}, 14 = \\text{E} \\)，並補齊缺失的 0 位（共 6 位）。",
        explain: "由 \\( 16^5 \\) 至 \\( 16^0 \\) 各位數字依次為 \\( 11(\\text{B}), 0, 0, 14(\\text{E}), 0, 10(\\text{A}) \\)，即 \\( \\text{B00E0A}_{16} \\)。答案：\\( \\text{B00E0A}_{16} \\)。"
    },
    {
        id: "log73", topic: "log", section: "B", diff: 3,
        q: "The graph of \\( \\log_2 y \\) against \\( \\log_2 x \\) is a straight line with slope \\( 3 \\) and vertical intercept \\( -2 \\). Express \\( y \\) in terms of \\( x \\).",
        opts: ["\\( y = \\dfrac{x^3}{4} \\)", "\\( y = 4x^3 \\)", "\\( y = x^3 - 2 \\)", "\\( y = \\dfrac{3x}{4} \\)"],
        ans: 0,
        trick: "先寫直線方程 \\( \\log_2 y = 3\\log_2 x - 2 \\)，再把 \\( -2 \\) 寫成 \\( \\log_2 \\dfrac{1}{4} \\)。",
        explain: "\\( \\log_2 y = 3\\log_2 x - 2 = \\log_2 x^3 - \\log_2 4 = \\log_2 \\dfrac{x^3}{4} \\)，故 \\( y = \\dfrac{x^3}{4} \\)。答案：\\( y = \\dfrac{x^3}{4} \\)。"
    },
    {
        id: "log74", topic: "log", section: "B", diff: 3,
        q: "The graph of \\( \\log_4 y \\) against \\( x \\) is a straight line passing through \\( (0, 1) \\) and \\( (2, 4) \\). Express \\( y \\) in terms of \\( x \\).",
        opts: ["\\( y = 4 \\cdot 6^x \\)", "\\( y = 4 \\cdot 8^x \\)", "\\( y = 8 \\cdot 4^x \\)", "\\( y = 4 \\cdot 2^x \\)"],
        ans: 1,
        trick: "先求斜率與縱截距寫出 \\( \\log_4 y = mx + c \\)，再化為指數形式 \\( y = 4^{mx + c} \\)。",
        explain: "斜率 \\( = \\dfrac{4 - 1}{2 - 0} = \\dfrac{3}{2} \\)，縱截距 \\( = 1 \\)。故 \\( \\log_4 y = \\dfrac{3}{2}x + 1 \\Rightarrow y = 4^{\\frac{3}{2}x + 1} = 4 \\cdot (4^{\\frac{3}{2}})^x = 4 \\cdot 8^x \\)。答案：\\( y = 4 \\cdot 8^x \\)。"
    },
    {
        id: "log75", topic: "log", section: "B", diff: 3,
        q: "Solve \\( \\log_4 x + \\log_2 x = 9 \\).",
        opts: ["\\( 8 \\)", "\\( 32 \\)", "\\( 64 \\)", "\\( 128 \\)"],
        ans: 2,
        trick: "利用換底公式把 \\( \\log_4 x \\) 化為 \\( \\dfrac{1}{2}\\log_2 x \\)。",
        explain: "\\( \\dfrac{1}{2}\\log_2 x + \\log_2 x = 9 \\Rightarrow \\dfrac{3}{2}\\log_2 x = 9 \\Rightarrow \\log_2 x = 6 \\Rightarrow x = 2^6 = 64 \\)。答案：64。"
    },
    {
        id: "log76", topic: "log", section: "B", diff: 3,
        q: "If \\( a \\) and \\( b \\) are positive numbers not equal to 1 such that \\( a^2 = b^3 \\), find the value of \\( \\log_a b + \\log_b a \\).",
        opts: ["\\( \\dfrac{5}{6} \\)", "\\( 1 \\)", "\\( \\dfrac{5}{2} \\)", "\\( \\dfrac{13}{6} \\)"],
        ans: 3,
        trick: "把 \\( b \\) 寫成 \\( a^{\\frac{2}{3}} \\)，直接讀出 \\( \\log_a b = \\dfrac{2}{3} \\) 及 \\( \\log_b a = \\dfrac{3}{2} \\)。",
        explain: "由 \\( a^2 = b^3 \\) 得 \\( b = a^{\\frac{2}{3}} \\)，故 \\( \\log_a b = \\dfrac{2}{3} \\) 且 \\( \\log_b a = \\dfrac{3}{2} \\)。所求和 \\( = \\dfrac{2}{3} + \\dfrac{3}{2} = \\dfrac{13}{6} \\)。答案：\\( \\dfrac{13}{6} \\)。"
    },
    {
        id: "log77", topic: "log", section: "B", diff: 3,
        q: "The sound intensity level \\( L \\) (in dB) is given by \\( L = 10\\log\\left(\\dfrac{I}{I_0}\\right) \\), where \\( I \\) is the sound intensity and \\( I_0 \\) is a constant. If the sound intensity level of Sound A is 20 dB higher than that of Sound B, how many times is the sound intensity of Sound A as great as that of Sound B?",
        opts: ["\\( 100 \\)", "\\( 20 \\)", "\\( 2 \\)", "\\( 1000 \\)"],
        ans: 0,
        trick: "分貝每增加 10 dB，聲強增至 10 倍；增加 20 dB 即 \\( 10^2 = 100 \\) 倍。",
        explain: "\\( L_A - L_B = 10\\log\\dfrac{I_A}{I_B} = 20 \\Rightarrow \\log\\dfrac{I_A}{I_B} = 2 \\Rightarrow \\dfrac{I_A}{I_B} = 10^2 = 100 \\)。答案：100。"
    },
    {
        id: "log78", topic: "log", section: "B", diff: 3,
        q: "If \\( 2^x = 3^y = 6^z \\), where \\( x, y, z \\) are non-zero real numbers, express \\( \\dfrac{1}{x} + \\dfrac{1}{y} \\) in terms of \\( z \\).",
        opts: ["\\( z \\)", "\\( \\dfrac{1}{z} \\)", "\\( \\dfrac{2}{z} \\)", "\\( z^2 \\)"],
        ans: 1,
        trick: "設三者均等於 \\( k \\)，則 \\( 2 = k^{\\frac{1}{x}}, 3 = k^{\\frac{1}{y}}, 6 = k^{\\frac{1}{z}} \\)，再用 \\( 2 \\times 3 = 6 \\)。",
        explain: "設 \\( 2^x = 3^y = 6^z = k \\)。則 \\( k^{\\frac{1}{x}} \\cdot k^{\\frac{1}{y}} = 2 \\times 3 = 6 = k^{\\frac{1}{z}} \\)，比較指數得 \\( \\dfrac{1}{x} + \\dfrac{1}{y} = \\dfrac{1}{z} \\)。答案：\\( \\dfrac{1}{z} \\)。"
    },
    {
        id: "log79", topic: "log", section: "B", diff: 3,
        q: "Solve \\( (\\log_3 x)^2 - 5\\log_3 x + 6 = 0 \\).",
        opts: ["\\( 2 \\text{ or } 3 \\)", "\\( 6 \\text{ or } 9 \\)", "\\( 9 \\text{ or } 27 \\)", "\\( 8 \\text{ or } 27 \\)"],
        ans: 2,
        trick: "設 \\( u = \\log_3 x \\) 因式分解，解出 \\( u = 2, 3 \\) 後再還原為 \\( x = 3^u \\)。",
        explain: "\\( (\\log_3 x - 2)(\\log_3 x - 3) = 0 \\Rightarrow \\log_3 x = 2 \\) 或 \\( 3 \\)，解得 \\( x = 3^2 = 9 \\) 或 \\( x = 3^3 = 27 \\)。答案：9 或 27。"
    },
    {
        id: "log80", topic: "log", section: "B", diff: 3,
        q: "If \\( a \\) and \\( b \\) are positive constants such that the graph of \\( y = a^x \\) is obtained by reflecting the graph of \\( y = b^x \\) about the \\( y \\)-axis, which of the following must be true?",
        opts: ["\\( a + b = 0 \\)", "\\( a + b = 1 \\)", "\\( a - b = 1 \\)", "\\( ab = 1 \\)"],
        ans: 3,
        trick: "沿 \\( y \\) 軸反射即把 \\( x \\) 換成 \\( -x \\)。",
        explain: "\\( y = b^x \\) 沿 \\( y \\) 軸反射得 \\( y = b^{-x} = \\left(\\dfrac{1}{b}\\right)^x \\)。故 \\( a = \\dfrac{1}{b} \\)，即 \\( ab = 1 \\)。答案：\\( ab = 1 \\)。"
    },
    {
        id: "log81", topic: "log", section: "B", diff: 4,
        q: "Let \\( a > 1 \\) and \\( b > 1 \\). If \\( (\\log_a b)^2 + (\\log_b a)^2 = 14 \\), find the value of \\( \\log_a b + \\log_b a \\).",
        opts: ["\\( 4 \\)", "\\( \\sqrt{14} \\)", "\\( 16 \\)", "\\( 2\\sqrt{3} \\)"],
        ans: 0,
        trick: "利用 \\( \\log_a b \\cdot \\log_b a = 1 \\) 與完全平方公式。",
        explain: "因 \\( a, b > 1 \\)，\\( \\log_a b > 0 \\) 且 \\( \\log_b a > 0 \\)。\\( (\\log_a b + \\log_b a)^2 = (\\log_a b)^2 + (\\log_b a)^2 + 2(\\log_a b)(\\log_b a) = 14 + 2 = 16 \\)，故所求值為 \\( 4 \\)。答案：4。"
    },
    {
        id: "log82", topic: "log", section: "B", diff: 4,
        q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of the equation \\( (\\log x)^2 - 4\\log x + 2 = 0 \\), find the value of \\( \\alpha\\beta \\).",
        opts: ["\\( 100 \\)", "\\( 10\\,000 \\)", "\\( 4 \\)", "\\( 2 \\)"],
        ans: 1,
        trick: "兩根之和是 \\( \\log \\alpha + \\log \\beta = 4 \\)，再合併為 \\( \\log(\\alpha\\beta) = 4 \\)。",
        explain: "設 \\( u = \\log x \\)，則方程 \\( u^2 - 4u + 2 = 0 \\) 的兩根為 \\( \\log \\alpha \\) 及 \\( \\log \\beta \\)。由韋達定理，\\( \\log \\alpha + \\log \\beta = 4 \\Rightarrow \\log(\\alpha\\beta) = 4 \\Rightarrow \\alpha\\beta = 10^4 = 10\\,000 \\)。答案：10 000。"
    },
    {
        id: "log83", topic: "log", section: "B", diff: 4,
        q: "Let \\( a > b > 1 \\). Which of the following must be true?<br>I. \\( \\log_a b < 1 \\)<br>II. \\( \\log_b a > 1 \\)<br>III. \\( \\log_a (ab) > \\log_b (ab) \\)",
        opts: ["I only", "II only", "I and II only", "I, II and III"],
        ans: 2,
        trick: "把 III 拆成 \\( 1 + \\log_a b \\) 與 \\( 1 + \\log_b a \\)，立即比較出大小。",
        explain: "因 \\( a > b > 1 \\)，\\( \\log_a b < \\log_a a = 1 \\)（I 正確）；\\( \\log_b a > \\log_b b = 1 \\)（II 正確）。III：\\( \\log_a(ab) = 1 + \\log_a b < 2 < 1 + \\log_b a = \\log_b(ab) \\)（錯誤）。答案：只有 I 及 II。"
    },
    {
        id: "log84", topic: "log", section: "B", diff: 4,
        q: "If \\( x \\) and \\( y \\) are positive real numbers such that \\( \\log_2 x + \\log_2 y = 6 \\), find the minimum value of \\( x + y \\).",
        opts: ["\\( 8 \\)", "\\( 12 \\)", "\\( 32 \\)", "\\( 16 \\)"],
        ans: 3,
        trick: "先得 \\( xy = 64 \\)，再利用 \\( (\\sqrt{x} - \\sqrt{y})^2 \\ge 0 \\)（即 \\( x + y \\ge 2\\sqrt{xy} \\)）。",
        explain: "由 \\( \\log_2(xy) = 6 \\) 得 \\( xy = 2^6 = 64 \\)。因 \\( x, y > 0 \\)，\\( x + y = (\\sqrt{x} - \\sqrt{y})^2 + 2\\sqrt{xy} \\ge 2\\sqrt{64} = 16 \\)（當 \\( x = y = 8 \\) 時取等號）。答案：16。"
    },
    {
        id: "log85", topic: "log", section: "B", diff: 4,
        q: "Find the least integer \\( n \\) such that \\( (1.25)^n > 100 \\). (Given \\( \\log 2 \\approx 0.3010 \\).)",
        opts: ["\\( 21 \\)", "\\( 20 \\)", "\\( 22 \\)", "\\( 19 \\)"],
        ans: 0,
        trick: "利用 \\( 1.25 = \\dfrac{10}{8} \\) 求 \\( \\log 1.25 = 1 - 3\\log 2 \\)，兩邊取對數求解。",
        explain: "兩邊取常用對數：\\( n\\log(1.25) > 2 \\)。因 \\( \\log 1.25 = \\log\\dfrac{10}{8} = 1 - 3\\log 2 \\approx 0.0970 \\)，故 \\( n > \\dfrac{2}{0.0970} \\approx 20.6 \\)，最小整數 \\( n = 21 \\)。答案：21。"
    },
    {
        id: "log86", topic: "log", section: "B", diff: 4,
        q: "If \\( 2^x + 2^{-x} = 5 \\), find the value of \\( 8^x + 8^{-x} \\).",
        opts: ["\\( 125 \\)", "\\( 110 \\)", "\\( 115 \\)", "\\( 140 \\)"],
        ans: 1,
        trick: "利用立方和恆等式 \\( a^3 + b^3 = (a + b)^3 - 3ab(a + b) \\)，其中 \\( ab = 1 \\)。",
        explain: "設 \\( a = 2^x, b = 2^{-x} \\)，則 \\( a + b = 5 \\) 且 \\( ab = 1 \\)。故 \\( 8^x + 8^{-x} = a^3 + b^3 = (a + b)^3 - 3ab(a + b) = 5^3 - 3(1)(5) = 125 - 15 = 110 \\)。答案：110。"
    },
    {
        id: "log87", topic: "log", section: "B", diff: 4,
        q: "How many digits does the integer \\( 2^{50} \\) have? (Given \\( \\log 2 \\approx 0.3010 \\).)",
        opts: ["\\( 15 \\)", "\\( 17 \\)", "\\( 16 \\)", "\\( 50 \\)"],
        ans: 2,
        trick: "正整數 \\( N \\) 的位數為 \\( \\lfloor \\log N \\rfloor + 1 \\)。",
        explain: "\\( \\log(2^{50}) = 50\\log 2 \\approx 50 \\times 0.30103 = 15.05 \\)，故 \\( 10^{15} < 2^{50} < 10^{16} \\)，共有 \\( 15 + 1 = 16 \\) 位數字。答案：16。"
    },
    {
        id: "log88", topic: "log", section: "B", diff: 4,
        q: "If \\( \\log_4 a = \\log_6 b = \\log_9 (a + b) \\), where \\( a > 0 \\) and \\( b > 0 \\), find the value of \\( \\dfrac{b}{a} \\).",
        opts: ["\\( \\dfrac{3}{2} \\)", "\\( \\dfrac{\\sqrt{5} - 1}{2} \\)", "\\( \\dfrac{1 + \\sqrt{3}}{2} \\)", "\\( \\dfrac{1 + \\sqrt{5}}{2} \\)"],
        ans: 3,
        trick: "設三者均等於 \\( k \\)，得 \\( 4^k + 6^k = 9^k \\)，兩邊同除以 \\( 4^k \\) 化為關於 \\( \\dfrac{b}{a} = \\left(\\dfrac{3}{2}\\right)^k \\) 的二次方程。",
        explain: "設三個對數均為 \\( k \\)，則 \\( a = 4^k, b = 6^k, a + b = 9^k \\)，故 \\( 4^k + 6^k = 9^k \\)。同除以 \\( 4^k \\) 並設 \\( r = \\dfrac{b}{a} = \\left(\\dfrac{3}{2}\\right)^k > 0 \\)，得 \\( 1 + r = r^2 \\Rightarrow r^2 - r - 1 = 0 \\)，解得 \\( r = \\dfrac{1 + \\sqrt{5}}{2} \\)。答案：\\( \\dfrac{1 + \\sqrt{5}}{2} \\)。"
    }
);
