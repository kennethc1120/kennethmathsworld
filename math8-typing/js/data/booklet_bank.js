(function (global) {
    "use strict";

    const FLAVOURS = [
        { id: "indices",   num: 1, icon: "⚡", zh: "指數",     en: "Laws of Indices",      color: "#38e8ff", stages: ["stage1_5", "stage2_6", "stage3_8"], defaultTier: "minion" },
        { id: "subject",   num: 2, icon: "🔁", zh: "主項變換", en: "Change of Subjects",   color: "#a78bfa", stages: ["stage1_5", "stage2_6", "stage3_8"], defaultTier: "elite"  },
        { id: "factor",    num: 3, icon: "🧩", zh: "因式分解", en: "Factorization",        color: "#f472b6", stages: ["stage1_5", "stage2_6", "stage3_8"], defaultTier: "elite"  },
        { id: "percent",   num: 4, icon: "💰", zh: "百分比",   en: "Percentage",           color: "#fbbf24", stages: ["stage1_5", "stage2_6", "stage3_8"], defaultTier: "boss"   },
        { id: "rounding",  num: 5, icon: "🎯", zh: "捨入法",   en: "Rounding",             color: "#34d399", stages: ["stage1_5", "stage3_8"],             defaultTier: "minion" },
        { id: "ineq",      num: 6, icon: "⚖️", zh: "不等式",   en: "Inequalities",         color: "#fb923c", stages: ["stage2_6", "stage3_8"],             defaultTier: "elite"  },
        { id: "variation", num: 7, icon: "📈", zh: "變分",     en: "Variation",            color: "#60a5fa", stages: ["stage2_6", "stage3_8"],             defaultTier: "boss"   },
        { id: "coord",     num: 8, icon: "🧭", zh: "坐標變換", en: "Coordinates",          color: "#e879f9", stages: ["stage3_8"],                         defaultTier: "boss"   }
    ];

    const BOOKLET_BANK = [
        // ==================== 第 1 味：指數 (12 題, pp. 3-5) ====================
        {
            id: "b_ind_1", flavour: "indices", qNo: 1, enemyTier: "minion", vars: ["x", "y"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "x^4/y^3", vars: ["x", "y"],
                promptZh: "化簡並以正指數表示：$\\frac{x^6 y^{-3}}{x^2}$",
                promptEn: "Simplify with positive indices: $\\frac{x^6 y^{-3}}{x^2}$",
                placeholder: "例：x^4/y^3",
                displayAnswer: "x^4/y^3"
            }],
            solutionZh: "x^{6-2} y^{-3}  [1M]\n= x^4 / y^3  [1M+1A]"
        },
        {
            id: "b_ind_2", flavour: "indices", qNo: 2, enemyTier: "minion", vars: ["x", "y"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "y^4/x^8", vars: ["x", "y"],
                promptZh: "化簡並以正指數表示：$\\frac{x^{-5}}{x^3 y^{-4}}$",
                promptEn: "Simplify with positive indices: $\\frac{x^{-5}}{x^3 y^{-4}}$",
                placeholder: "例：y^4/x^8",
                displayAnswer: "y^4/x^8"
            }],
            solutionZh: "x^{-5-3} / y^{-4}  [1M]\n= y^4 / x^8  [1M+1A]"
        },
        {
            id: "b_ind_3", flavour: "indices", qNo: 3, enemyTier: "minion", vars: ["x", "y"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "1/(x^3*y^2)", vars: ["x", "y"],
                promptZh: "化簡並以正指數表示：$\\frac{x^{-6} y^3}{x^{-3} y^5}$",
                promptEn: "Simplify with positive indices: $\\frac{x^{-6} y^3}{x^{-3} y^5}$",
                placeholder: "例：1/x^3y^2",
                displayAnswer: "1/(x^3y^2)"
            }],
            solutionZh: "x^{-6-(-3)} y^{3-5}  [1M]\n= x^{-3} y^{-2}\n= 1 / (x^3 y^2)  [1M+1A]"
        },
        {
            id: "b_ind_4", flavour: "indices", qNo: 4, enemyTier: "minion", vars: ["a", "b"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "a^10/b^10", vars: ["a", "b"],
                promptZh: "化簡並以正指數表示：$\\frac{a^5 b^{-4}}{a^{-5} b^6}$",
                promptEn: "Simplify with positive indices: $\\frac{a^5 b^{-4}}{a^{-5} b^6}$",
                placeholder: "例：a^10/b^10",
                displayAnswer: "a^10/b^10"
            }],
            solutionZh: "a^{5-(-5)} b^{-4-6}  [1M]\n= a^{10} b^{-10}\n= a^{10} / b^{10}  [1A]"
        },
        {
            id: "b_ind_5", flavour: "indices", qNo: 5, enemyTier: "minion", vars: ["m", "n"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "1/(m^20*n^20)", vars: ["m", "n"],
                promptZh: "化簡並以正指數表示：$\\frac{(m^5 n^3)^{-4}}{n^8}$",
                promptEn: "Simplify with positive indices: $\\frac{(m^5 n^3)^{-4}}{n^8}$",
                placeholder: "例：1/m^20n^20",
                displayAnswer: "1/(m^20n^20)"
            }],
            solutionZh: "m^{-20} n^{-12} / n^8  [1M]\n= m^{-20} n^{-12-8}  [1M]\n= m^{-20} n^{-20}\n= 1 / (m^{20} n^{20})  [1M+1A]"
        },
        {
            id: "b_ind_6", flavour: "indices", qNo: 6, enemyTier: "minion", vars: ["m", "n"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "n^10/m^6", vars: ["m", "n"],
                promptZh: "化簡並以正指數表示：$m^9 (\\frac{n^2}{m^3})^5$",
                promptEn: "Simplify with positive indices: $m^9 (\\frac{n^2}{m^3})^5$",
                placeholder: "例：n^10/m^6",
                displayAnswer: "n^10/m^6"
            }],
            solutionZh: "m^9 n^{10} / m^{15}  [1M]\n= m^{9-15} n^{10}  [1M]\n= m^{-6} n^{10}\n= n^{10} / m^6  [1A]"
        },
        {
            id: "b_ind_7", flavour: "indices", qNo: 7, enemyTier: "minion", vars: ["x", "y"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "y^11/x^6", vars: ["x", "y"],
                promptZh: "化簡並以正指數表示：$\\frac{y^5}{(x^2 y^{-2})^3}$",
                promptEn: "Simplify with positive indices: $\\frac{y^5}{(x^2 y^{-2})^3}$",
                placeholder: "例：y^11/x^6",
                displayAnswer: "y^11/x^6"
            }],
            solutionZh: "y^5 / (x^6 y^{-6})  [1M]\n= y^{5-(-6)} / x^6  [1M]\n= y^{11} / x^6  [1A]"
        },
        {
            id: "b_ind_8", flavour: "indices", qNo: 8, enemyTier: "minion", vars: ["x", "y"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "x^2/y^10", vars: ["x", "y"],
                promptZh: "化簡並以正指數表示：$\\frac{(x y^{-3})^2}{y^4}$",
                promptEn: "Simplify with positive indices: $\\frac{(x y^{-3})^2}{y^4}$",
                placeholder: "例：x^2/y^10",
                displayAnswer: "x^2/y^10"
            }],
            solutionZh: "x^2 y^{-6} / y^4  [1M]\n= x^2 y^{-6-4}  [1M]\n= x^2 y^{-10}\n= x^2 / y^{10}  [1A]"
        },
        {
            id: "b_ind_9", flavour: "indices", qNo: 9, enemyTier: "minion", vars: ["x", "y"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "y^8/x^2", vars: ["x", "y"],
                promptZh: "化簡並以正指數表示：$\\frac{x^{10} y^{12}}{(x^3 y)^4}$",
                promptEn: "Simplify with positive indices: $\\frac{x^{10} y^{12}}{(x^3 y)^4}$",
                placeholder: "例：y^8/x^2",
                displayAnswer: "y^8/x^2"
            }],
            solutionZh: "x^{10} y^{12} / (x^{12} y^4)  [1M]\n= x^{10-12} y^{12-4}  [1M]\n= x^{-2} y^8\n= y^8 / x^2  [1A]"
        },
        {
            id: "b_ind_10", flavour: "indices", qNo: 10, enemyTier: "minion", vars: ["x", "y"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "1/(x^5*y)", vars: ["x", "y"],
                promptZh: "化簡並以正指數表示：$\\frac{(x y^{-2})^{-2}}{x^3 y^5}$",
                promptEn: "Simplify with positive indices: $\\frac{(x y^{-2})^{-2}}{x^3 y^5}$",
                placeholder: "例：1/x^5y",
                displayAnswer: "1/(x^5y)"
            }],
            solutionZh: "x^{-2} y^4 / (x^3 y^5)  [1M]\n= x^{-2-3} y^{4-5}  [1M]\n= x^{-5} y^{-1}\n= 1 / (x^5 y)  [1M+1A]"
        },
        {
            id: "b_ind_11", flavour: "indices", qNo: 11, enemyTier: "minion", vars: ["x", "y"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "1/(x^2*y^2)", vars: ["x", "y"],
                promptZh: "化簡並以正指數表示：$\\frac{(x^5 y^{-5})^2}{(x^3 y^{-2})^4}$",
                promptEn: "Simplify with positive indices: $\\frac{(x^5 y^{-5})^2}{(x^3 y^{-2})^4}$",
                placeholder: "例：1/x^2y^2",
                displayAnswer: "1/(x^2y^2)"
            }],
            solutionZh: "x^{10} y^{-10} / (x^{12} y^{-8})  [1M]\n= x^{10-12} y^{-10-(-8)}  [1M]\n= x^{-2} y^{-2}\n= 1 / (x^2 y^2)  [1M+1A]"
        },
        {
            id: "b_ind_12", flavour: "indices", qNo: 12, enemyTier: "minion", vars: ["x", "y"],
            steps: [{
                label: "化簡", answerType: "indices", answer: "y^13/x^14", vars: ["x", "y"],
                promptZh: "化簡並以正指數表示：$\\frac{(x^{-2} y^3)^3}{(x^{-4} y^2)^{-2}}$",
                promptEn: "Simplify with positive indices: $\\frac{(x^{-2} y^3)^3}{(x^{-4} y^2)^{-2}}$",
                placeholder: "例：y^13/x^14",
                displayAnswer: "y^13/x^14"
            }],
            solutionZh: "x^{-6} y^9 / (x^8 y^{-4})  [1M]\n= x^{-6-8} y^{9-(-4)}  [1M]\n= x^{-14} y^{13}\n= y^{13} / x^{14}  [1A]"
        },

        // ==================== 第 2 味：主項變換 (10 題, pp. 6-8) ====================
        {
            id: "b_sub_1", flavour: "subject", qNo: 1, enemyTier: "elite", vars: ["p", "q"],
            steps: [{
                label: "主項 [p]", answerType: "subject", subjectVar: "p", answer: "(3+4q)/2", vars: ["p", "q"],
                promptZh: "令 $p$ 成為公式的主項：$2p+3 = 4(p-q)$",
                promptEn: "Make $p$ the subject: $2p+3 = 4(p-q)$",
                placeholder: "例：(3+4q)/2",
                displayAnswer: "p = (3+4q)/2"
            }],
            solutionZh: "2p + 3 = 4p - 4q  [1M]\n3 + 4q = 4p - 2p  [1M]\n2p = 3 + 4q\np = (3+4q)/2  [1A]"
        },
        {
            id: "b_sub_2", flavour: "subject", qNo: 2, enemyTier: "elite", vars: ["a", "b"],
            steps: [{
                label: "主項 [a]", answerType: "subject", subjectVar: "a", answer: "(b-6)/4", vars: ["a", "b"],
                promptZh: "令 $a$ 成為公式的主項：$\\frac{4a+b}{2} = b-3$",
                promptEn: "Make $a$ the subject: $\\frac{4a+b}{2} = b-3$",
                placeholder: "例：(b-6)/4",
                displayAnswer: "a = (b-6)/4"
            }],
            solutionZh: "4a + b = 2(b - 3)\n4a + b = 2b - 6  [1M]\n4a = b - 6  [1M]\na = (b-6)/4  [1A]"
        },
        {
            id: "b_sub_3", flavour: "subject", qNo: 3, enemyTier: "elite", vars: ["h", "k"],
            steps: [{
                label: "主項 [h]", answerType: "subject", subjectVar: "h", answer: "(9-4k)/7", vars: ["h", "k"],
                promptZh: "令 $h$ 成為公式的主項：$\\frac{9-5h-4k}{h} = 2$",
                promptEn: "Make $h$ the subject: $\\frac{9-5h-4k}{h} = 2$",
                placeholder: "例：(9-4k)/7",
                displayAnswer: "h = (9-4k)/7"
            }],
            solutionZh: "9 - 5h - 4k = 2h  [1M]\n9 - 4k = 2h + 5h  [1M]\n7h = 9 - 4k\nh = (9-4k)/7  [1A]"
        },
        {
            id: "b_sub_4", flavour: "subject", qNo: 4, enemyTier: "elite", vars: ["x", "y"],
            steps: [{
                label: "主項 [x]", answerType: "subject", subjectVar: "x", answer: "(3y-4)/y", vars: ["x", "y"],
                promptZh: "令 $x$ 成為公式的主項：$y = \\frac{4}{3-x}$",
                promptEn: "Make $x$ the subject: $y = \\frac{4}{3-x}$",
                placeholder: "例：(3y-4)/y",
                displayAnswer: "x = (3y-4)/y"
            }],
            solutionZh: "y(3 - x) = 4\n3y - xy = 4  [1M]\nxy = 3y - 4  [1M]\nx = (3y-4)/y  [1A]"
        },
        {
            id: "b_sub_5", flavour: "subject", qNo: 5, enemyTier: "elite", vars: ["a", "b"],
            steps: [{
                label: "主項 [a]", answerType: "subject", subjectVar: "a", answer: "(1-7b)/(2b)", vars: ["a", "b"],
                promptZh: "令 $a$ 成為公式的主項：$\\frac{b+1}{a+4} = 2b$",
                promptEn: "Make $a$ the subject: $\\frac{b+1}{a+4} = 2b$",
                placeholder: "例：(1-7b)/(2b)",
                displayAnswer: "a = (1-7b)/(2b)"
            }],
            solutionZh: "b + 1 = 2b(a + 4)\nb + 1 = 2ab + 8b  [1M]\n2ab = 1 - 7b  [1M]\na = (1-7b)/(2b)  [1A]"
        },
        {
            id: "b_sub_6", flavour: "subject", qNo: 6, enemyTier: "elite", vars: ["x", "y"],
            steps: [{
                label: "主項 [x]", answerType: "subject", subjectVar: "x", answer: "(2y)/(4+3y)", vars: ["x", "y"],
                promptZh: "令 $x$ 成為公式的主項：$\\frac{4x+y}{1-x} = 3y$",
                promptEn: "Make $x$ the subject: $\\frac{4x+y}{1-x} = 3y$",
                placeholder: "例：2y/(4+3y)",
                displayAnswer: "x = 2y/(4+3y)"
            }],
            solutionZh: "4x + y = 3y(1 - x)\n4x + y = 3y - 3xy  [1M]\n(4 + 3y)x = 2y  [1M]\nx = 2y/(4+3y)  [1A]"
        },
        {
            id: "b_sub_7", flavour: "subject", qNo: 7, enemyTier: "elite", vars: ["p", "q"],
            steps: [{
                label: "主項 [q]", answerType: "subject", subjectVar: "q", answer: "p/(7-3p)", vars: ["p", "q"],
                promptZh: "令 $q$ 成為公式的主項：$\\frac{7}{p} - \\frac{1}{q} = 3$",
                promptEn: "Make $q$ the subject: $\\frac{7}{p} - \\frac{1}{q} = 3$",
                placeholder: "例：p/(7-3p)",
                displayAnswer: "q = p/(7-3p)"
            }],
            solutionZh: "1/q = 7/p - 3  [1M]\n1/q = (7 - 3p)/p  [1M]\nq = p/(7-3p)  [1A]"
        },
        {
            id: "b_sub_8", flavour: "subject", qNo: 8, enemyTier: "elite", vars: ["h", "k"],
            steps: [{
                label: "主項 [k]", answerType: "subject", subjectVar: "k", answer: "(4h)/(2h-1)", vars: ["h", "k"],
                promptZh: "令 $k$ 成為公式的主項：$\\frac{1}{2h} + \\frac{2}{k} = 1$",
                promptEn: "Make $k$ the subject: $\\frac{1}{2h} + \\frac{2}{k} = 1$",
                placeholder: "例：4h/(2h-1)",
                displayAnswer: "k = 4h/(2h-1)"
            }],
            solutionZh: "2/k = 1 - 1/(2h)  [1M]\n2/k = (2h - 1)/(2h)  [1M]\nk = 4h/(2h-1)  [1A]"
        },
        {
            id: "b_sub_9", flavour: "subject", qNo: 9, enemyTier: "elite", vars: ["a", "b", "y"],
            steps: [{
                label: "主項 [b]", answerType: "subject", subjectVar: "b", answer: "(2a)/(y+1)", vars: ["a", "b", "y"],
                promptZh: "令 $b$ 成為公式的主項：$y = \\frac{2a-b}{b}$",
                promptEn: "Make $b$ the subject: $y = \\frac{2a-b}{b}$",
                placeholder: "例：2a/(y+1)",
                displayAnswer: "b = 2a/(y+1)"
            }],
            solutionZh: "by = 2a - b  [1M]\nby + b = 2a  [1M]\nb(y + 1) = 2a\nb = 2a/(y+1)  [1A]"
        },
        {
            id: "b_sub_10", flavour: "subject", qNo: 10, enemyTier: "elite", vars: ["m", "n", "x"],
            steps: [{
                label: "主項 [m]", answerType: "subject", subjectVar: "m", answer: "(2nx)/(1-3x)", vars: ["m", "n", "x"],
                promptZh: "令 $m$ 成為公式的主項：$x = \\frac{m}{3m+2n}$",
                promptEn: "Make $m$ the subject: $x = \\frac{m}{3m+2n}$",
                placeholder: "例：2nx/(1-3x)",
                displayAnswer: "m = 2nx/(1-3x)"
            }],
            solutionZh: "x(3m + 2n) = m  [1M]\n3mx + 2nx = m\n3mx - m = -2nx  [1M]\nm(3x - 1) = -2nx\nm = 2nx/(1-3x)  [1A]"
        },

        // ==================== 第 3 味：因式分解 (14 題, pp. 9-12) ====================
        {
            id: "b_fac_1", flavour: "factor", qNo: 1, enemyTier: "elite", vars: ["x", "y"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "9x^2-4y^2", answer: "(3x+2y)(3x-2y)", minFactors: 2, vars: ["x", "y"],
                    promptZh: "(a) 因式分解：$9x^2 - 4y^2$",
                    promptEn: "(a) Factorize: $9x^2 - 4y^2$",
                    placeholder: "例：(3x+2y)(3x-2y)", displayAnswer: "(3x+2y)(3x-2y)"
                },
                {
                    label: "(b)", answerType: "factor", original: "9x^2-4y^2+9x+6y", answer: "(3x+2y)(3x-2y+3)", minFactors: 2, vars: ["x", "y"],
                    promptZh: "(b) 由此因式分解：$9x^2 - 4y^2 + 9x + 6y$",
                    promptEn: "(b) Hence factorize: $9x^2 - 4y^2 + 9x + 6y$",
                    placeholder: "例：(3x+2y)(3x-2y+3)", displayAnswer: "(3x+2y)(3x-2y+3)"
                }
            ],
            solutionZh: "(a) (3x+2y)(3x-2y)  [1A]\n(b) (3x+2y)(3x-2y) + 3(3x+2y)  [1M]\n= (3x+2y)(3x-2y+3)  [1A]"
        },
        {
            id: "b_fac_2", flavour: "factor", qNo: 2, enemyTier: "elite", vars: ["m", "n"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "16m^2-9", answer: "(4m+3)(4m-3)", minFactors: 2, vars: ["m"],
                    promptZh: "(a) 因式分解：$16m^2 - 9$",
                    promptEn: "(a) Factorize: $16m^2 - 9$",
                    placeholder: "例：(4m+3)(4m-3)", displayAnswer: "(4m+3)(4m-3)"
                },
                {
                    label: "(b)", answerType: "factor", original: "-4mn+3n+16m^2-9", answer: "(4m-3)(4m-n+3)", minFactors: 2, vars: ["m", "n"],
                    promptZh: "(b) 由此因式分解：$-4mn + 3n + 16m^2 - 9$",
                    promptEn: "(b) Hence factorize: $-4mn + 3n + 16m^2 - 9$",
                    placeholder: "例：(4m-3)(4m-n+3)", displayAnswer: "(4m-3)(-n+4m+3)"
                }
            ],
            solutionZh: "(a) (4m+3)(4m-3)  [1A]\n(b) -n(4m-3) + (4m+3)(4m-3)  [1M]\n= (4m-3)(-n+4m+3)  [1A]"
        },
        {
            id: "b_fac_3", flavour: "factor", qNo: 3, enemyTier: "elite", vars: ["p", "q"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "p^2-10p+25", answer: "(p-5)^2", minFactors: 2, vars: ["p"],
                    promptZh: "(a) 因式分解：$p^2 - 10p + 25$",
                    promptEn: "(a) Factorize: $p^2 - 10p + 25$",
                    placeholder: "例：(p-5)^2", displayAnswer: "(p-5)^2"
                },
                {
                    label: "(b)", answerType: "factor", original: "pq^2-5q^2+p^2-10p+25", answer: "(p-5)(q^2+p-5)", minFactors: 2, vars: ["p", "q"],
                    promptZh: "(b) 由此因式分解：$pq^2 - 5q^2 + p^2 - 10p + 25$",
                    promptEn: "(b) Hence factorize: $pq^2 - 5q^2 + p^2 - 10p + 25$",
                    placeholder: "例：(p-5)(q^2+p-5)", displayAnswer: "(p-5)(q^2+p-5)"
                }
            ],
            solutionZh: "(a) (p-5)^2  [1A]\n(b) q^2(p-5) + (p-5)^2  [1M]\n= (p-5)(q^2+p-5)  [1A]"
        },
        {
            id: "b_fac_4", flavour: "factor", qNo: 4, enemyTier: "elite", vars: ["x", "y"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "4x^2+12xy+9y^2", answer: "(2x+3y)^2", minFactors: 2, vars: ["x", "y"],
                    promptZh: "(a) 因式分解：$4x^2 + 12xy + 9y^2$",
                    promptEn: "(a) Factorize: $4x^2 + 12xy + 9y^2$",
                    placeholder: "例：(2x+3y)^2", displayAnswer: "(2x+3y)^2"
                },
                {
                    label: "(b)", answerType: "factor", original: "4x^2+12xy+9y^2-8x-12y", answer: "(2x+3y)(2x+3y-4)", minFactors: 2, vars: ["x", "y"],
                    promptZh: "(b) 由此因式分解：$4x^2 + 12xy + 9y^2 - 8x - 12y$",
                    promptEn: "(b) Hence factorize: $4x^2 + 12xy + 9y^2 - 8x - 12y$",
                    placeholder: "例：(2x+3y)(2x+3y-4)", displayAnswer: "(2x+3y)(2x+3y-4)"
                }
            ],
            solutionZh: "(a) (2x+3y)^2  [1A]\n(b) (2x+3y)^2 - 4(2x+3y)  [1M]\n= (2x+3y)(2x+3y-4)  [1A]"
        },
        {
            id: "b_fac_5", flavour: "factor", qNo: 5, enemyTier: "elite", vars: ["m", "n"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "6m^2-13mn+6n^2", answer: "(3m-2n)(2m-3n)", minFactors: 2, vars: ["m", "n"],
                    promptZh: "(a) 因式分解：$6m^2 - 13mn + 6n^2$",
                    promptEn: "(a) Factorize: $6m^2 - 13mn + 6n^2$",
                    placeholder: "例：(3m-2n)(2m-3n)", displayAnswer: "(3m-2n)(2m-3n)"
                },
                {
                    label: "(b)", answerType: "factor", original: "6m^2-13mn+6n^2-9m+6n", answer: "(3m-2n)(2m-3n-3)", minFactors: 2, vars: ["m", "n"],
                    promptZh: "(b) 由此因式分解：$6m^2 - 13mn + 6n^2 - 9m + 6n$",
                    promptEn: "(b) Hence factorize: $6m^2 - 13mn + 6n^2 - 9m + 6n$",
                    placeholder: "例：(3m-2n)(2m-3n-3)", displayAnswer: "(3m-2n)(2m-3n-3)"
                }
            ],
            solutionZh: "(a) (3m-2n)(2m-3n)  [1A]\n(b) (3m-2n)(2m-3n) - 3(3m-2n)  [1M]\n= (3m-2n)(2m-3n-3)  [1A]"
        },
        {
            id: "b_fac_6", flavour: "factor", qNo: 6, enemyTier: "elite", vars: ["m", "n"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "2m^2-m-3", answer: "(2m-3)(m+1)", minFactors: 2, vars: ["m"],
                    promptZh: "(a) 因式分解：$2m^2 - m - 3$",
                    promptEn: "(a) Factorize: $2m^2 - m - 3$",
                    placeholder: "例：(2m-3)(m+1)", displayAnswer: "(2m-3)(m+1)"
                },
                {
                    label: "(b)", answerType: "factor", original: "2mn^2+2n^2+2m^2-m-3", answer: "(m+1)(2n^2+2m-3)", minFactors: 2, vars: ["m", "n"],
                    promptZh: "(b) 由此因式分解：$2mn^2 + 2n^2 + 2m^2 - m - 3$",
                    promptEn: "(b) Hence factorize: $2mn^2 + 2n^2 + 2m^2 - m - 3$",
                    placeholder: "例：(m+1)(2n^2+2m-3)", displayAnswer: "(m+1)(2n^2+2m-3)"
                }
            ],
            solutionZh: "(a) (2m-3)(m+1)  [1A]\n(b) 2n^2(m+1) + (2m-3)(m+1)  [1M]\n= (m+1)(2n^2+2m-3)  [1A]"
        },
        {
            id: "b_fac_7", flavour: "factor", qNo: 7, enemyTier: "elite", vars: ["r", "s"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "r^2+12r+36", answer: "(r+6)^2", minFactors: 2, vars: ["r"],
                    promptZh: "(a) 因式分解：$r^2 + 12r + 36$",
                    promptEn: "(a) Factorize: $r^2 + 12r + 36$",
                    placeholder: "例：(r+6)^2", displayAnswer: "(r+6)^2"
                },
                {
                    label: "(b)", answerType: "factor", original: "r^2+12r+36-s^2", answer: "(r+s+6)(r-s+6)", minFactors: 2, vars: ["r", "s"],
                    promptZh: "(b) 由此因式分解：$r^2 + 12r + 36 - s^2$",
                    promptEn: "(b) Hence factorize: $r^2 + 12r + 36 - s^2$",
                    placeholder: "例：(r+s+6)(r-s+6)", displayAnswer: "(r+s+6)(r-s+6)"
                }
            ],
            solutionZh: "(a) (r+6)^2  [1A]\n(b) (r+6)^2 - s^2  [1M]\n= (r+s+6)(r-s+6)  [1A]"
        },
        {
            id: "b_fac_8", flavour: "factor", qNo: 8, enemyTier: "elite", vars: ["p", "q", "r"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "p^2+14pq+49q^2", answer: "(p+7q)^2", minFactors: 2, vars: ["p", "q"],
                    promptZh: "(a) 因式分解：$p^2 + 14pq + 49q^2$",
                    promptEn: "(a) Factorize: $p^2 + 14pq + 49q^2$",
                    placeholder: "例：(p+7q)^2", displayAnswer: "(p+7q)^2"
                },
                {
                    label: "(b)", answerType: "factor", original: "p^2+14pq+49q^2-4r^2", answer: "(p+7q+2r)(p+7q-2r)", minFactors: 2, vars: ["p", "q", "r"],
                    promptZh: "(b) 由此因式分解：$p^2 + 14pq + 49q^2 - 4r^2$",
                    promptEn: "(b) Hence factorize: $p^2 + 14pq + 49q^2 - 4r^2$",
                    placeholder: "例：(p+7q+2r)(p+7q-2r)", displayAnswer: "(p+7q+2r)(p+7q-2r)"
                }
            ],
            solutionZh: "(a) (p+7q)^2  [1A]\n(b) (p+7q)^2 - 4r^2  [1M]\n= (p+7q+2r)(p+7q-2r)  [1A]"
        },
        {
            id: "b_fac_9", flavour: "factor", qNo: 9, enemyTier: "elite", vars: ["x", "y", "z"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "25x^2-40xy+16y^2", answer: "(5x-4y)^2", minFactors: 2, vars: ["x", "y"],
                    promptZh: "(a) 因式分解：$25x^2 - 40xy + 16y^2$",
                    promptEn: "(a) Factorize: $25x^2 - 40xy + 16y^2$",
                    placeholder: "例：(5x-4y)^2", displayAnswer: "(5x-4y)^2"
                },
                {
                    label: "(b)", answerType: "factor", original: "25x^2-40xy+16y^2-9z^2", answer: "(5x-4y+3z)(5x-4y-3z)", minFactors: 2, vars: ["x", "y", "z"],
                    promptZh: "(b) 由此因式分解：$25x^2 - 40xy + 16y^2 - 9z^2$",
                    promptEn: "(b) Hence factorize: $25x^2 - 40xy + 16y^2 - 9z^2$",
                    placeholder: "例：(5x-4y+3z)(5x-4y-3z)", displayAnswer: "(5x-4y+3z)(5x-4y-3z)"
                }
            ],
            solutionZh: "(a) (5x-4y)^2  [1A]\n(b) (5x-4y)^2 - 9z^2  [1M]\n= (5x-4y+3z)(5x-4y-3z)  [1A]"
        },
        {
            id: "b_fac_10", flavour: "factor", qNo: 10, enemyTier: "boss", vars: ["a", "b"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "a^3+3a^2b-4a^2", answer: "a^2(a+3b-4)", minFactors: 2, vars: ["a", "b"],
                    promptZh: "(a) 因式分解：$a^3 + 3a^2b - 4a^2$",
                    promptEn: "(a) Factorize: $a^3 + 3a^2b - 4a^2$",
                    placeholder: "例：a^2(a+3b-4)", displayAnswer: "a^2(a+3b-4)"
                },
                {
                    label: "(b)", answerType: "factor", original: "a^3+3a^2b-4a^2-a-3b+4", answer: "(a-1)(a+1)(a+3b-4)", minFactors: 3, vars: ["a", "b"],
                    promptZh: "(b) 由此因式分解：$a^3 + 3a^2b - 4a^2 - a - 3b + 4$",
                    promptEn: "(b) Hence factorize: $a^3 + 3a^2b - 4a^2 - a - 3b + 4$",
                    placeholder: "例：(a-1)(a+1)(a+3b-4)", displayAnswer: "(a-1)(a+1)(a+3b-4)"
                }
            ],
            solutionZh: "(a) a^2(a+3b-4)  [1A]\n(b) (a^2-1)(a+3b-4)  [1M]\n= (a-1)(a+1)(a+3b-4)  [1A]"
        },
        {
            id: "b_fac_11", flavour: "factor", qNo: 11, enemyTier: "boss", vars: ["x", "y"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "x^3-x^2y+2x^2", answer: "x^2(x-y+2)", minFactors: 2, vars: ["x", "y"],
                    promptZh: "(a) 因式分解：$x^3 - x^2y + 2x^2$",
                    promptEn: "(a) Factorize: $x^3 - x^2y + 2x^2$",
                    placeholder: "例：x^2(x-y+2)", displayAnswer: "x^2(x-y+2)"
                },
                {
                    label: "(b)", answerType: "factor", original: "x^3-x^2y+2x^2-9x+9y-18", answer: "(x-3)(x+3)(x-y+2)", minFactors: 3, vars: ["x", "y"],
                    promptZh: "(b) 由此因式分解：$x^3 - x^2y + 2x^2 - 9x + 9y - 18$",
                    promptEn: "(b) Hence factorize: $x^3 - x^2y + 2x^2 - 9x + 9y - 18$",
                    placeholder: "例：(x-3)(x+3)(x-y+2)", displayAnswer: "(x-3)(x+3)(x-y+2)"
                }
            ],
            solutionZh: "(a) x^2(x-y+2)  [1A]\n(b) (x^2-9)(x-y+2)  [1M]\n= (x-3)(x+3)(x-y+2)  [1A]"
        },
        {
            id: "b_fac_12", flavour: "factor", qNo: 12, enemyTier: "boss", vars: ["m", "n"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "m^3+3m^2n", answer: "m^2(m+3n)", minFactors: 2, vars: ["m", "n"],
                    promptZh: "(a) 因式分解：$m^3 + 3m^2n$",
                    promptEn: "(a) Factorize: $m^3 + 3m^2n$",
                    placeholder: "例：m^2(m+3n)", displayAnswer: "m^2(m+3n)"
                },
                {
                    label: "(b)", answerType: "factor", original: "m^3+3m^2n-mn^2-3n^3", answer: "(m+3n)(m+n)(m-n)", minFactors: 3, vars: ["m", "n"],
                    promptZh: "(b) 由此因式分解：$m^3 + 3m^2n - mn^2 - 3n^3$",
                    promptEn: "(b) Hence factorize: $m^3 + 3m^2n - mn^2 - 3n^3$",
                    placeholder: "例：(m+3n)(m+n)(m-n)", displayAnswer: "(m+3n)(m+n)(m-n)"
                }
            ],
            solutionZh: "(a) m^2(m+3n)  [1A]\n(b) (m+3n)(m^2-n^2)  [1M]\n= (m+3n)(m+n)(m-n)  [1A]"
        },
        {
            id: "b_fac_13", flavour: "factor", qNo: 13, enemyTier: "boss", vars: ["m", "a"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "m^2+6m+9", answer: "(m+3)^2", minFactors: 2, vars: ["m"],
                    promptZh: "(a) 因式分解：$m^2 + 6m + 9$",
                    promptEn: "(a) Factorize: $m^2 + 6m + 9$",
                    placeholder: "例：(m+3)^2", displayAnswer: "(m+3)^2"
                },
                {
                    label: "(b)", answerType: "factor", original: "m^2+6m+9-(a-4)^2", answer: "(m+a-1)(m-a+7)", minFactors: 2, vars: ["m", "a"],
                    promptZh: "(b) 由此因式分解：$m^2 + 6m + 9 - (a-4)^2$",
                    promptEn: "(b) Hence factorize: $m^2 + 6m + 9 - (a-4)^2$",
                    placeholder: "例：(m+a-1)(m-a+7)", displayAnswer: "(m+a-1)(m-a+7)"
                }
            ],
            solutionZh: "(a) (m+3)^2  [1A]\n(b) (m+3)^2 - (a-4)^2 = [(m+3)+(a-4)][(m+3)-(a-4)]  [1M]\n= (m+a-1)(m-a+7)  [1A]"
        },
        {
            id: "b_fac_14", flavour: "factor", qNo: 14, enemyTier: "boss", vars: ["m", "n"],
            steps: [
                {
                    label: "(a)", answerType: "factor", original: "4m^2-4mn+n^2", answer: "(2m-n)^2", minFactors: 2, vars: ["m", "n"],
                    promptZh: "(a) 因式分解：$4m^2 - 4mn + n^2$",
                    promptEn: "(a) Factorize: $4m^2 - 4mn + n^2$",
                    placeholder: "例：(2m-n)^2", displayAnswer: "(2m-n)^2"
                },
                {
                    label: "(b)", answerType: "factor", original: "(n-1)^2-4m^2+4mn-n^2", answer: "(2m-1)(2n-2m-1)", minFactors: 2, vars: ["m", "n"],
                    promptZh: "(b) 由此因式分解：$(n-1)^2 - 4m^2 + 4mn - n^2$",
                    promptEn: "(b) Hence factorize: $(n-1)^2 - 4m^2 + 4mn - n^2$",
                    placeholder: "例：(2m-1)(2n-2m-1)", displayAnswer: "(2m-1)(2n-2m-1)"
                }
            ],
            solutionZh: "(a) (2m-n)^2  [1A]\n(b) (n-1)^2 - (2m-n)^2  [1M]\n= [(n-1)+(2m-n)][(n-1)-(2m-n)]  [1M]\n= (2m-1)(2n-2m-1)  [1A]"
        },

        // ==================== 第 4 味：百分比 (8 題, pp. 13-16) ====================
        {
            id: "b_pct_1", flavour: "percent", qNo: 1, enemyTier: "boss", vars: [],
            steps: [
                {
                    label: "小童人數", answerType: "number", answer: 3200,
                    promptZh: "成人較小童少 5%，人數之差為 160。先求小童人數 $n$：",
                    promptEn: "Adults are 5% fewer than children; difference is 160. Find children $n$:",
                    placeholder: "輸入數字", displayAnswer: "3200"
                },
                {
                    label: "總人數", answerType: "number", answer: 6240,
                    promptZh: "再求該主題樂園的總人數：",
                    promptEn: "Hence find the total number of people in the theme park:",
                    placeholder: "輸入數字", displayAnswer: "6240"
                }
            ],
            solutionZh: "設小童人數為 n，成人為 0.95n  [1A]\nn - 0.95n = 160 => n = 3200  [1M]\n總人數 = 1.95(3200) = 6240  [1M+1A]"
        },
        {
            id: "b_pct_2", flavour: "percent", qNo: 2, enemyTier: "boss", vars: [],
            steps: [
                {
                    label: "(a) 美欣", answerType: "number", answer: 60,
                    promptZh: "美欣較可力高 25%，可力較嘉倩低 25%，已知可力得 48 分。(a) 求美欣得分：",
                    promptEn: "Amy is 25% higher than Benny (48); Benny is 25% lower than Cherry. (a) Find Amy's mark:",
                    placeholder: "輸入分數", displayAnswer: "60"
                },
                {
                    label: "(b1) 嘉倩", answerType: "number", answer: 64,
                    promptZh: "(b) 先求嘉倩的得分：",
                    promptEn: "(b) First find Cherry's mark:",
                    placeholder: "輸入分數", displayAnswer: "64"
                },
                {
                    label: "(b2) 最高分", answerType: "verdict", answer: "嘉倩", accept: ["嘉倩", "cherry"], quickChoices: ["美欣", "可力", "嘉倩", "Cherry"],
                    promptZh: "(b) 誰的得分最高？",
                    promptEn: "(b) Who has the highest mark?",
                    placeholder: "嘉倩 / Cherry", displayAnswer: "嘉倩 (Cherry)"
                }
            ],
            solutionZh: "(a) 美欣 = 48 × (1+25%) = 60  [1M+1A]\n(b) 嘉倩 = 48 ÷ (1-25%) = 64 > 60  [1M]\n∴ 嘉倩 (Cherry) 得分最高  [1A]"
        },
        {
            id: "b_pct_3", flavour: "percent", qNo: 3, enemyTier: "boss", vars: [],
            steps: [
                {
                    label: "(a) 成本", answerType: "number", answer: 165,
                    promptZh: "音樂盒標價 HK$264，較成本高 60%。(a) 求成本（港元）：",
                    promptEn: "Marked price of a music box is HK$264 (60% above cost). (a) Find the cost (HK$):",
                    placeholder: "例：165", displayAnswer: "HK$165"
                },
                {
                    label: "(b) 虧蝕%", answerType: "number", answer: 40, unit: "percent",
                    promptZh: "(b) 若以 HK$99 售出（已知成本 HK$165），求虧蝕百分率（%）：",
                    promptEn: "(b) If sold at HK$99 (cost HK$165), find the percentage loss (%):",
                    placeholder: "例：40%", displayAnswer: "40%"
                }
            ],
            solutionZh: "(a) 成本 = 264 ÷ (1+60%) = $165  [1M+1A]\n(b) 虧蝕百分率 = (165-99)/165 × 100% = 40%  [1M+1A]"
        },
        {
            id: "b_pct_4", flavour: "percent", qNo: 4, enemyTier: "boss", vars: [],
            steps: [
                {
                    label: "(a) 售價", answerType: "number", answer: 525,
                    promptZh: "水晶球標價 HK$750，七折（減 30%）出售。(a) 求售價（港元）：",
                    promptEn: "Marked price HK$750, sold at 30% discount. (a) Find the selling price (HK$):",
                    placeholder: "例：525", displayAnswer: "HK$525"
                },
                {
                    label: "(b) 成本", answerType: "number", answer: 500,
                    promptZh: "(b) 若盈利百分率為 5%（已知售價 HK$525），求成本（港元）：",
                    promptEn: "(b) If profit is 5% (selling price HK$525), find the cost (HK$):",
                    placeholder: "例：500", displayAnswer: "HK$500"
                }
            ],
            solutionZh: "(a) 售價 = 750 × (1-30%) = $525  [1M+1A]\n(b) 成本 = 525 ÷ (1+5%) = $500  [1M+1A]"
        },
        {
            id: "b_pct_5", flavour: "percent", qNo: 5, enemyTier: "boss", vars: [],
            steps: [
                {
                    label: "(a) 售價", answerType: "number", answer: 96,
                    promptZh: "工具箱成本 HK$60，盈利百分率 60%。(a) 求售價（港元）：",
                    promptEn: "Cost HK$60, profit 60%. (a) Find the selling price (HK$):",
                    placeholder: "例：96", displayAnswer: "HK$96"
                },
                {
                    label: "(b) 標價", answerType: "number", answer: 120,
                    promptZh: "(b) 若以標價八折（減 20%）售出（售價 HK$96），求標價（港元）：",
                    promptEn: "(b) If sold at 20% discount (selling price HK$96), find the marked price (HK$):",
                    placeholder: "例：120", displayAnswer: "HK$120"
                }
            ],
            solutionZh: "(a) 售價 = 60 × (1+60%) = $96  [1M+1A]\n(b) x × 80% = 96 => x = $120  [1M+1A]"
        },
        {
            id: "b_pct_6", flavour: "percent", qNo: 6, enemyTier: "boss", vars: [],
            steps: [
                {
                    label: "(a) 售價", answerType: "number", answer: 435,
                    promptZh: "手錶成本 HK$300，盈利百分率 45%。(a) 求售價（港元）：",
                    promptEn: "Watch cost HK$300, profit 45%. (a) Find the selling price (HK$):",
                    placeholder: "例：435", displayAnswer: "HK$435"
                },
                {
                    label: "(b) 標價", answerType: "number", answer: 580,
                    promptZh: "(b) 若以標價七五折（減 25%）售出（售價 HK$435），求標價（港元）：",
                    promptEn: "(b) If sold at 25% discount (selling price HK$435), find the marked price (HK$):",
                    placeholder: "例：580", displayAnswer: "HK$580"
                }
            ],
            solutionZh: "(a) 售價 = 300 × (1+45%) = $435  [1M+1A]\n(b) x × 75% = 435 => x = $580  [1M+1A]"
        },
        {
            id: "b_pct_7", flavour: "percent", qNo: 7, enemyTier: "elite", vars: [],
            steps: [{
                label: "標價", answerType: "number", answer: 1080,
                promptZh: "書架成本 HK$600，標價七五折（減 25%）出售後盈利 35%。求標價（港元）：",
                promptEn: "Cost HK$600. Sold at 25% discount with 35% profit. Find the marked price (HK$):",
                placeholder: "例：1080", displayAnswer: "HK$1080"
            }],
            solutionZh: "x(1-25%) = 600(1+35%)  [1M+1M+1A]\nx = 810 / 0.75 = $1080  [1A]"
        },
        {
            id: "b_pct_8", flavour: "percent", qNo: 8, enemyTier: "elite", vars: [],
            steps: [{
                label: "標價", answerType: "number", answer: 1625,
                promptZh: "手錶標價較成本高 30%，以標價六折售出並虧蝕 HK$275。求標價（港元）：",
                promptEn: "Marked price is 30% above cost. Sold at 40% discount, losing HK$275. Find the marked price (HK$):",
                placeholder: "例：1625", displayAnswer: "HK$1625"
            }],
            solutionZh: "成本 = 10x/13  [1M]，售價 = 3x/5  [1M]\n10x/13 - 3x/5 = 275 => 11x/65 = 275 => x = $1625  [1M+1A]"
        },

        // ==================== 第 5 味：估算–捨入法 (7 題 × 3 連射, pp. 17-18) ====================
        {
            id: "b_rnd_1", flavour: "rounding", qNo: 1, enemyTier: "minion", vars: [],
            steps: [
                { label: "(a)", answerType: "rounding", answer: "200", stepUnit: 100, promptZh: "將 123.45 **上捨入**至 1 位有效數字：", promptEn: "Round up 123.45 to 1 sig. fig.:", placeholder: "數字", displayAnswer: "200" },
                { label: "(b)", answerType: "rounding", answer: "123", stepUnit: 1, promptZh: "將 123.45 **四捨五入**至最接近的整數：", promptEn: "Round off 123.45 to nearest integer:", placeholder: "數字", displayAnswer: "123" },
                { label: "(c)", answerType: "rounding", answer: "123.4", stepUnit: 0.1, promptZh: "將 123.45 **下捨入**至 1 位小數：", promptEn: "Round down 123.45 to 1 d.p.:", placeholder: "數字", displayAnswer: "123.4" }
            ],
            solutionZh: "(a) 200  (b) 123  (c) 123.4"
        },
        {
            id: "b_rnd_2", flavour: "rounding", qNo: 2, enemyTier: "minion", vars: [],
            steps: [
                { label: "(a)", answerType: "rounding", answer: "5900", stepUnit: 100, promptZh: "將 5963.751 **下捨入**至 2 位有效數字：", promptEn: "Round down 5963.751 to 2 sig. fig.:", placeholder: "數字", displayAnswer: "5900" },
                { label: "(b)", answerType: "rounding", answer: "5970", stepUnit: 10, promptZh: "將 5963.751 **上捨入**至最接近的十位：", promptEn: "Round up 5963.751 to nearest ten:", placeholder: "數字", displayAnswer: "5970" },
                { label: "(c)", answerType: "rounding", answer: "5963.75", stepUnit: 0.01, promptZh: "將 5963.751 **四捨五入**至 2 位小數：", promptEn: "Round off 5963.751 to 2 d.p.:", placeholder: "數字", displayAnswer: "5963.75" }
            ],
            solutionZh: "(a) 5900  (b) 5970  (c) 5963.75\n（註：已修正原書中文誤寫「一位小數」，對齊英文 2 d.p. 與標準答案。）"
        },
        {
            id: "b_rnd_3", flavour: "rounding", qNo: 3, enemyTier: "minion", vars: [],
            steps: [
                { label: "(a)", answerType: "rounding", answer: "3000", stepUnit: 1000, promptZh: "將 3928.1706 **下捨入**至 1 位有效數字：", promptEn: "Round down 3928.1706 to 1 sig. fig.:", placeholder: "數字", displayAnswer: "3000" },
                { label: "(b)", answerType: "rounding", answer: "3929", stepUnit: 1, promptZh: "將 3928.1706 **上捨入**至最接近的整數：", promptEn: "Round up 3928.1706 to nearest integer:", placeholder: "數字", displayAnswer: "3929" },
                { label: "(c)", answerType: "rounding", answer: "3928.17", stepUnit: 0.01, promptZh: "將 3928.1706 **四捨五入**至 2 位小數：", promptEn: "Round off 3928.1706 to 2 d.p.:", placeholder: "數字", displayAnswer: "3928.17" }
            ],
            solutionZh: "(a) 3000  (b) 3929  (c) 3928.17"
        },
        {
            id: "b_rnd_4", flavour: "rounding", qNo: 4, enemyTier: "minion", vars: [],
            steps: [
                { label: "(a)", answerType: "rounding", answer: "308", stepUnit: 1, promptZh: "將 308.0946 **四捨五入**至最接近的整數：", promptEn: "Round off 308.0946 to nearest integer:", placeholder: "數字", displayAnswer: "308" },
                { label: "(b)", answerType: "rounding", answer: "300", stepUnit: 10, promptZh: "將 308.0946 **下捨入**至 2 位有效數字：", promptEn: "Round down 308.0946 to 2 sig. fig.:", placeholder: "數字", displayAnswer: "300" },
                { label: "(c)", answerType: "rounding", answer: "308.10", stepUnit: 0.01, promptZh: "將 308.0946 **上捨入**至 2 位小數（留意尾零！）：", promptEn: "Round up 308.0946 to 2 d.p. (keep trailing zero!):", placeholder: "例：308.10", displayAnswer: "308.10" }
            ],
            solutionZh: "(a) 308  (b) 300  (c) 308.10（必須保留尾零！）"
        },
        {
            id: "b_rnd_5", flavour: "rounding", qNo: 5, enemyTier: "minion", vars: [],
            steps: [
                { label: "(a)", answerType: "rounding", answer: "0.09", stepUnit: 0.01, promptZh: "將 0.0819154 **上捨入**至 1 位有效數字：", promptEn: "Round up 0.0819154 to 1 sig. fig.:", placeholder: "數字", displayAnswer: "0.09" },
                { label: "(b)", answerType: "rounding", answer: "0.08192", stepUnit: 0.00001, promptZh: "將 0.0819154 **四捨五入**至 4 位有效數字：", promptEn: "Round off 0.0819154 to 4 sig. fig.:", placeholder: "數字", displayAnswer: "0.08192" },
                { label: "(c)", answerType: "rounding", answer: "0.0819", stepUnit: 0.0001, promptZh: "將 0.0819154 **下捨入**至 4 位小數：", promptEn: "Round down 0.0819154 to 4 d.p.:", placeholder: "數字", displayAnswer: "0.0819" }
            ],
            solutionZh: "(a) 0.09  (b) 0.08192  (c) 0.0819"
        },
        {
            id: "b_rnd_6", flavour: "rounding", qNo: 6, enemyTier: "minion", vars: [],
            steps: [
                { label: "(a)", answerType: "rounding", answer: "0.0055", stepUnit: 0.0001, promptZh: "將 0.0054321 **上捨入**至 2 位有效數字：", promptEn: "Round up 0.0054321 to 2 sig. fig.:", placeholder: "數字", displayAnswer: "0.0055" },
                { label: "(b)", answerType: "rounding", answer: "0.00543", stepUnit: 0.00001, promptZh: "將 0.0054321 **四捨五入**至 3 位有效數字：", promptEn: "Round off 0.0054321 to 3 sig. fig.:", placeholder: "數字", displayAnswer: "0.00543" },
                { label: "(c)", answerType: "rounding", answer: "0.005", stepUnit: 0.001, promptZh: "將 0.0054321 **下捨入**至 3 位小數：", promptEn: "Round down 0.0054321 to 3 d.p.:", placeholder: "數字", displayAnswer: "0.005" }
            ],
            solutionZh: "(a) 0.0055  (b) 0.00543  (c) 0.005"
        },
        {
            id: "b_rnd_7", flavour: "rounding", qNo: 7, enemyTier: "minion", vars: [],
            steps: [
                { label: "(a)", answerType: "rounding", answer: "0.0091", stepUnit: 0.0001, promptZh: "將 0.00918273 **下捨入**至 2 位有效數字：", promptEn: "Round down 0.00918273 to 2 sig. fig.:", placeholder: "數字", displayAnswer: "0.0091" },
                { label: "(b)", answerType: "rounding", answer: "0", stepUnit: 1, promptZh: "將 0.00918273 **四捨五入**至最接近的整數：", promptEn: "Round off 0.00918273 to nearest integer:", placeholder: "數字", displayAnswer: "0" },
                { label: "(c)", answerType: "rounding", answer: "0.010", stepUnit: 0.001, promptZh: "將 0.00918273 **上捨入**至 3 位小數（留意尾零！）：", promptEn: "Round up 0.00918273 to 3 d.p. (keep trailing zero!):", placeholder: "例：0.010", displayAnswer: "0.010" }
            ],
            solutionZh: "(a) 0.0091  (b) 0  (c) 0.010（必須保留尾零！）"
        },

        // ==================== 第 6 味：不等式 (12 題, pp. 19-30) ====================
        {
            id: "b_inq_1", flavour: "ineq", qNo: 1, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "x<2", promptZh: "(a) 解不等式：$6(x+1) > \\frac{15x+6}{2}$", promptEn: "(a) Solve: $6(x+1) > \\frac{15x+6}{2}$", placeholder: "例：x<2", displayAnswer: "x < 2" },
                { label: "(b)", answerType: "intlist", answer: [-1, 0, 1], promptZh: "(b) 求同時滿足 (a) 及 $-3x-5 \\le 0$ 的所有整數：", promptEn: "(b) Find all integers satisfying (a) and $-3x-5 \\le 0$:", placeholder: "例：-1,0,1", displayAnswer: "-1, 0, 1" }
            ],
            solutionZh: "(a) 12x+12 > 15x+6 => -3x > -6 [1M] => x < 2 [1A]\n(b) -3x-5<=0 => x >= -5/3 [1A]，合起來 -5/3 <= x < 2 => -1, 0, 1 [1A]"
        },
        {
            id: "b_inq_2", flavour: "ineq", qNo: 2, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "x>-12", promptZh: "(a) 解不等式：$\\frac{2(6-x)}{3} < x+24$", promptEn: "(a) Solve: $\\frac{2(6-x)}{3} < x+24$", placeholder: "例：x>-12", displayAnswer: "x > -12" },
                { label: "(b)", answerType: "intlist", answer: [-10, -8, -6, -4], promptZh: "(b) 求同時滿足 (a) 及 $9-4x \\ge 25$ 的所有偶數：", promptEn: "(b) Find all even numbers satisfying (a) and $9-4x \\ge 25$:", placeholder: "逗號分隔", displayAnswer: "-10, -8, -6, -4" }
            ],
            solutionZh: "(a) 12-2x < 3x+72 => -5x < 60 [1M] => x > -12 [1A]\n(b) x <= -4 [1A]，故 -12 < x <= -4 => 偶數：-10, -8, -6, -4 [1A]"
        },
        {
            id: "b_inq_3", flavour: "ineq", qNo: 3, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "x>=2/3", promptZh: "(a) 解不等式：$\\frac{2-5x}{4} \\le \\frac{1-3x}{3}$", promptEn: "(a) Solve: $\\frac{2-5x}{4} \\le \\frac{1-3x}{3}$", placeholder: "例：x>=2/3", displayAnswer: "x ≥ 2/3" },
                { label: "(b)", answerType: "intlist", answer: [1, 3, 5], promptZh: "(b) 求同時滿足 (a) 及 $2x-9 < 12-x$ 的所有奇數：", promptEn: "(b) Find all odd numbers satisfying (a) and $2x-9 < 12-x$:", placeholder: "逗號分隔", displayAnswer: "1, 3, 5" }
            ],
            solutionZh: "(a) 6-15x <= 4-12x => -3x <= -2 [1M] => x >= 2/3 [1A]\n(b) x < 7 [1A]，故 2/3 <= x < 7 => 奇數：1, 3, 5 [1A]"
        },
        {
            id: "b_inq_4", flavour: "ineq", qNo: 4, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "all", partialBounds: ["x<10", "x>=-2"], quickChoices: ["所有實數", "x<10", "x>=-2"], promptZh: "(a) 解複合不等式：$2x-5 > 3(x-5)$ 或 $x+2 \\ge 0$", promptEn: "(a) Solve: $2x-5 > 3(x-5)$ or $x+2 \\ge 0$", placeholder: "提示：可填「所有實數」", displayAnswer: "所有實數 (All real numbers)" },
                { label: "(b)", answerType: "number", answer: 1, promptZh: "(b) 寫出滿足 (*) 的最小正整數：", promptEn: "(b) Write down the least positive integer:", placeholder: "整數", displayAnswer: "1" }
            ],
            solutionZh: "(a) x < 10 或 x >= -2 [1M+1A]，覆蓋整條數線 => 所有實數 [1A]\n(b) 最小正整數為 1 [1A]"
        },
        {
            id: "b_inq_5", flavour: "ineq", qNo: 5, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "x<=-11/2", partialBounds: ["x<-10"], promptZh: "(a) 解複合不等式：$4-7x \\ge 5(3-x)$ 或 $\\frac{x}{5}+2 < 0$", promptEn: "(a) Solve: $4-7x \\ge 5(3-x)$ or $\\frac{x}{5}+2 < 0$", placeholder: "例：x<=-11/2", displayAnswer: "x ≤ -11/2" },
                { label: "(b)", answerType: "number", answer: -6, promptZh: "(b) 寫出滿足 (a) 的最大整數：", promptEn: "(b) Write down the greatest integer:", placeholder: "整數", displayAnswer: "-6" }
            ],
            solutionZh: "(a) x <= -11/2 或 x < -10 [1A+1A]，合併得 x <= -11/2 [1M]\n(b) 最大整數為 -6 [1A]"
        },
        {
            id: "b_inq_6", flavour: "ineq", qNo: 6, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "x<=18/7", partialBounds: ["x<=9/2"], promptZh: "(a) 解複合不等式：$\\frac{4x}{3} \\ge 6(x-2)$ 及 $2x-5 \\le 4$", promptEn: "(a) Solve: $\\frac{4x}{3} \\ge 6(x-2)$ and $2x-5 \\le 4$", placeholder: "例：x<=18/7", displayAnswer: "x ≤ 18/7" },
                { label: "(b)", answerType: "number", answer: 2, promptZh: "(b) 寫出滿足 (a) 的最大整數：", promptEn: "(b) Write down the greatest integer:", placeholder: "整數", displayAnswer: "2" }
            ],
            solutionZh: "(a) x <= 18/7 及 x <= 9/2 [1A+1A]，取交集得 x <= 18/7 [1M]\n(b) 18/7 ≈ 2.57 => 最大整數為 2 [1A]"
        },
        {
            id: "b_inq_7", flavour: "ineq", qNo: 7, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "x>4", partialBounds: ["x>=3"], promptZh: "(a) 解複合不等式：$\\frac{x-1}{3} > \\frac{x}{4}$ 及 $3(2x-1) \\ge 15$", promptEn: "(a) Solve: $\\frac{x-1}{3} > \\frac{x}{4}$ and $3(2x-1) \\ge 15$", placeholder: "例：x>4", displayAnswer: "x > 4" },
                { label: "(b)", answerType: "number", answer: 5, promptZh: "(b) 寫出滿足 (a) 的最小整數：", promptEn: "(b) Write down the least integer:", placeholder: "整數", displayAnswer: "5" }
            ],
            solutionZh: "(a) x > 4 及 x >= 3 [1A+1A]，合併得 x > 4 [1M]\n(b) 最小整數為 5 [1A]"
        },
        {
            id: "b_inq_8", flavour: "ineq", qNo: 8, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "x>-6", partialBounds: ["x>-12"], promptZh: "(a) 解複合不等式：$\\frac{9x+12}{2} > 3(x-1)$ 及 $\\frac{x}{4}+3 > 0$", promptEn: "(a) Solve: $\\frac{9x+12}{2} > 3(x-1)$ and $\\frac{x}{4}+3 > 0$", placeholder: "例：x>-6", displayAnswer: "x > -6" },
                { label: "(b)", answerType: "number", answer: -5, promptZh: "(b) 寫出滿足 (a) 的最小整數：", promptEn: "(b) Write down the least integer:", placeholder: "整數", displayAnswer: "-5" }
            ],
            solutionZh: "(a) x > -6 及 x > -12 [1A+1A]，合併得 x > -6 [1M]\n(b) 最小整數為 -5 [1A]"
        },
        {
            id: "b_inq_9", flavour: "ineq", qNo: 9, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "x<17/3", partialBounds: ["x<8"], promptZh: "(a) 解複合不等式：$5(x-13) < 3-7x$ 及 $4(x-1) < 28$", promptEn: "(a) Solve: $5(x-13) < 3-7x$ and $4(x-1) < 28$", placeholder: "例：x<17/3", displayAnswer: "x < 17/3" },
                { label: "(b)", answerType: "number", answer: 5, promptZh: "(b) 有多少個**正整數**同時滿足 (a)？", promptEn: "(b) How many positive integers satisfy (a)?", placeholder: "個數", displayAnswer: "5" }
            ],
            solutionZh: "(a) x < 17/3 及 x < 8 [1A+1A]，合併得 x < 17/3 [1M]\n(b) 17/3 ≈ 5.67 => 正整數 1,2,3,4,5 共 5 個 [1A]"
        },
        {
            id: "b_inq_10", flavour: "ineq", qNo: 10, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "x<=9/2", partialBounds: ["x<7"], promptZh: "(a) 解複合不等式：$\\frac{2x}{3} \\ge \\frac{4x-3}{5}$ 及 $x-21 < 7-3x$", promptEn: "(a) Solve: $\\frac{2x}{3} \\ge \\frac{4x-3}{5}$ and $x-21 < 7-3x$", placeholder: "例：x<=9/2", displayAnswer: "x ≤ 9/2" },
                { label: "(b)", answerType: "number", answer: 4, promptZh: "(b) 有多少個**正整數**同時滿足 (a)？", promptEn: "(b) How many positive integers satisfy (a)?", placeholder: "個數", displayAnswer: "4" }
            ],
            solutionZh: "(a) x <= 9/2 及 x < 7 [1A+1A]，合併得 x <= 9/2 [1M]\n(b) 正整數 1,2,3,4 共 4 個 [1A]"
        },
        {
            id: "b_inq_11", flavour: "ineq", qNo: 11, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "x>-8", partialBounds: ["x>=-2"], promptZh: "(a) 解複合不等式：$\\frac{11-5x}{3} > 1-2x$ 或 $3x+8 \\ge 2$", promptEn: "(a) Solve: $\\frac{11-5x}{3} > 1-2x$ or $3x+8 \\ge 2$", placeholder: "例：x>-8", displayAnswer: "x > -8" },
                { label: "(b)", answerType: "number", answer: 7, promptZh: "(b) 有多少個**負整數**滿足 (a)？", promptEn: "(b) How many negative integers satisfy (a)?", placeholder: "個數", displayAnswer: "7" }
            ],
            solutionZh: "(a) x > -8 或 x >= -2 [1A+1A]，取聯集得 x > -8 [1M]\n(b) 負整數 -7,-6,-5,-4,-3,-2,-1 共 7 個 [1A]"
        },
        {
            id: "b_inq_12", flavour: "ineq", qNo: 12, enemyTier: "elite", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "ineq", var: "x", answer: "x>=-29/6", partialBounds: ["x>-6"], promptZh: "(a) 解複合不等式：$\\frac{3x+2}{5} \\le 3(x+4)$ 及 $2(x+10) > 2-x$", promptEn: "(a) Solve: $\\frac{3x+2}{5} \\le 3(x+4)$ and $2(x+10) > 2-x$", placeholder: "例：x>=-29/6", displayAnswer: "x ≥ -29/6" },
                { label: "(b)", answerType: "number", answer: 4, promptZh: "(b) 有多少個**負整數**同時滿足 (a)？", promptEn: "(b) How many negative integers satisfy (a)?", placeholder: "個數", displayAnswer: "4" }
            ],
            solutionZh: "(a) x >= -29/6 及 x > -6 [1A+1A]，合併得 x >= -29/6 [1M]\n(b) -29/6 ≈ -4.83 => 負整數 -4,-3,-2,-1 共 4 個 [1A]"
        },

        // ==================== 第 7 味：變分 (6 題 Boss, pp. 31-36) ====================
        {
            id: "b_var_1", flavour: "variation", qNo: 1, enemyTier: "boss", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "equation", vars: ["x"], answer: "(2/3)*sqrt(x)", promptZh: "已知 $y$ 隨 $\\sqrt{x}$ 正變。當 $x=36$ 時，$y=4$。\n(a) 以 $x$ 表示 $y$：", promptEn: "$y$ varies directly as $\\sqrt{x}$. When $x=36$, $y=4$.\n(a) Express $y$ in terms of $x$:", placeholder: "例：y=(2/3)sqrt(x)", displayAnswer: "y = (2/3)√x" },
                { label: "(b)", answerType: "number", answer: 2, promptZh: "（已得 $y=\\frac{2}{3}\\sqrt{x}$）\n(b) 若 $x$ 由 36 增加至 81，求 $y$ 值的增加量：", promptEn: "(From (a): $y=\\frac{2}{3}\\sqrt{x}$)\n(b) If $x$ increases from 36 to 81, find the change in $y$:", placeholder: "數字", displayAnswer: "2" }
            ],
            solutionZh: "(a) y = k√x => 4 = 6k => k = 2/3 [1M+1A] => y = (2/3)√x\n(b) 新值 = (2/3)√81 = 6 [1M]，增加 = 6 - 4 = 2 [1A]"
        },
        {
            id: "b_var_2", flavour: "variation", qNo: 2, enemyTier: "boss", vars: [],
            steps: [
                { label: "(a)", answerType: "number", answer: 25.5, promptZh: "賀卡製作成本 $C = as + bs^2$（$s$ 為周界）。\n當 $s=40$ 時 $C=13$；當 $s=80$ 時 $C=42$。\n(a) 求周界 60 cm 的成本（港元）：", promptEn: "Production cost $C = as + bs^2$ (perimeter $s$ cm).\nWhen $s=40$, $C=13$; when $s=80$, $C=42$.\n(a) Find the cost when $s=60$ (HK$):", placeholder: "例：25.5", displayAnswer: "HK$25.5" },
                { label: "(b)", answerType: "number", answer: 100, promptZh: "（已得 $C = \\frac{1}{8}s + \\frac{1}{200}s^2$）\n(b) 若成本為 HK$62.5，求賀卡周界（cm）：", promptEn: "(From (a): $C = \\frac{1}{8}s + \\frac{1}{200}s^2$)\n(b) If the cost is HK$62.5, find the perimeter $s$ (cm):", placeholder: "數字", displayAnswer: "100" }
            ],
            solutionZh: "(a) 解聯立方程得 a=1/8, b=1/200，C(60) = 60/8 + 3600/200 = $25.5\n(b) s^2 + 25s - 12500 = 0 => (s-100)(s+125)=0 => s = 100（捨去負值）"
        },
        {
            id: "b_var_3", flavour: "variation", qNo: 3, enemyTier: "boss", vars: [],
            steps: [
                { label: "(a)", answerType: "number", answer: 10000, promptZh: "保民售賣 $n$ 枚手錶的月收入為 HK$S（$S = a + bn$）。\n當 $n=3$ 時 $S=9040$；當 $n=30$ 時 $S=22000$。\n(a) 求售出 5 枚手錶的收入（港元）：", promptEn: "David's monthly income is HK$S for selling $n$ watches ($S = a + bn$).\nWhen $n=3$, $S=9040$; when $n=30$, $S=22000$.\n(a) Find his income when $n=5$ (HK$):", placeholder: "數字", displayAnswer: "HK$10000" },
                { label: "(b1)", answerType: "number", answer: 42.5, promptZh: "（已得 $S = 7600 + 480n$）\n(b) 設收入為 HK$28000，求對應的 $n$ 值：", promptEn: "(From (a): $S = 7600 + 480n$)\n(b) Set $S = 28000$ and solve for $n$:", placeholder: "例：42.5", displayAnswer: "42.5" },
                { label: "(b2)", answerType: "verdict", answer: "不可能", accept: ["不可能", "沒有可能", "no", "impossible", "否", "false"], quickChoices: ["可能", "不可能"], promptZh: "（求得 $n = 42.5$）\n(b) 該月收入有沒有可能是 HK$28000？", promptEn: "(Since $n = 42.5$)\n(b) Is an income of HK$28000 possible?", placeholder: "可能 / 不可能", displayAnswer: "不可能 (No)" }
            ],
            solutionZh: "(a) a=7600, b=480 => S(5) = 7600 + 480(5) = $10000\n(b) 7600 + 480n = 28000 => n = 42.5（不是整數）=> 沒有可能！"
        },
        {
            id: "b_var_4", flavour: "variation", qNo: 4, enemyTier: "boss", vars: [],
            steps: [
                { label: "(a)", answerType: "number", answer: 67, promptZh: "容器髹漆成本 $C = r + sA^2$（$A$ 為表面積）。\n當 $A=2$ 時 $C=19$；當 $A=5$ 時 $C=103$。\n(a) 求表面積 $4 m^2$ 的成本（港元）：", promptEn: "Painting cost $C = r + sA^2$ (surface area $A$ m²).\nWhen $A=2$, $C=19$; when $A=5$, $C=103$.\n(a) Find the cost when $A=4$ (HK$):", placeholder: "數字", displayAnswer: "HK$67" },
                { label: "(b)", answerType: "number", answer: 7, promptZh: "（已得 $C = 3 + 4A^2$）\n(b) 相似小容器體積為 (a) 的 $\\frac{1}{8}$ 倍，求其髹漆成本（港元）：", promptEn: "(From (a): $C = 3 + 4A^2$)\n(b) A similar smaller vessel has $\\frac{1}{8}$ the volume of (a). Find its painting cost (HK$):", placeholder: "提示：面積比為體積比開立方再平方", displayAnswer: "HK$7" }
            ],
            solutionZh: "(a) r=3, s=4 => C(4) = 3 + 4(16) = $67\n(b) 體積比 1/8 => 長度比 1/2 => 表面積比 1/4 => A = 1 => C = 3 + 4(1) = $7"
        },
        {
            id: "b_var_5", flavour: "variation", qNo: 5, enemyTier: "boss", vars: ["x"],
            steps: [
                { label: "(a)", answerType: "equation", vars: ["x"], answer: "7x+x^2", promptZh: "已知 $f(x) = hx + kx^2$。\n當 $x=5$ 時 $f(5)=60$；當 $x=8$ 時 $f(8)=120$。\n(a) 求 $f(x)$：", promptEn: "Given $f(x) = hx + kx^2$, with $f(5)=60$ and $f(8)=120$.\n(a) Find $f(x)$:", placeholder: "例：7x+x^2", displayAnswer: "f(x) = 7x + x^2" },
                { label: "(b)", answerType: "equation", mode: "roots", answer: [3, -10], promptZh: "（已得 $f(x) = 7x + x^2$）\n(b) 解方程 $f(x) = 30$（以逗號輸入兩個根）：", promptEn: "(From (a): $f(x) = 7x + x^2$)\n(b) Solve $f(x) = 30$ (enter both roots separated by a comma):", placeholder: "例：3, -10", displayAnswer: "3, -10" }
            ],
            solutionZh: "(a) h=7, k=1 => f(x) = 7x + x^2\n(b) x^2 + 7x - 30 = 0 => (x-3)(x+10)=0 => x = 3 或 -10"
        },
        {
            id: "b_var_6", flavour: "variation", qNo: 6, enemyTier: "boss", vars: [],
            steps: [
                { label: "(a)", answerType: "number", answer: 30, promptZh: "已知 $f(x) = rx^2 + s$。\n當 $x=-3$ 時 $f(-3)=9$；當 $x=6$ 時 $f(6)=90$。\n(a) 求 $f(4)$：", promptEn: "Given $f(x) = rx^2 + s$, with $f(-3)=9$ and $f(6)=90$.\n(a) Find $f(4)$:", placeholder: "數字", displayAnswer: "30" },
                { label: "(b)", answerType: "number", answer: 120, promptZh: "（已得 $f(x) = 3x^2 - 18$）\n(b) $P(4,p)$ 及 $Q(-4,q)$ 在圖像上，$R$ 在 $x$ 軸上。求 $\\triangle PQR$ 面積：", promptEn: "(From (a): $f(x) = 3x^2 - 18$)\n(b) $P(4,p)$ and $Q(-4,q)$ lie on the graph; $R$ is on the $x$-axis. Find the area of $\\triangle PQR$:", placeholder: "數字", displayAnswer: "120" }
            ],
            solutionZh: "(a) r=3, s=-18 => f(4) = 3(16)-18 = 30\n(b) p=30, q=30，底 PQ=8，高=30 => 面積 = 8×30/2 = 120"
        },

        // ==================== 第 8 味：坐標變換 (8 題 Boss, pp. 37-44) ====================
        {
            id: "b_crd_1", flavour: "coord", qNo: 1, enemyTier: "boss", vars: [],
            steps: [
                { label: "P'", answerType: "coords", answer: [4, -1], promptZh: "$P(-1,-4)$ 繞原點**逆時針轉 90°** 至 $P'$。求 $P'$：", promptEn: "$P(-1,-4)$ rotated 90° ACW about $O$ to $P'$. Find $P'$:", placeholder: "例：(4,-1)", displayAnswer: "(4, -1)" },
                { label: "Q'", answerType: "coords", answer: [1, -13], promptZh: "$Q(1,4)$ **向下平移 17 單位** 至 $Q'$。求 $Q'$：", promptEn: "$Q(1,4)$ translated down 17 units to $Q'$. Find $Q'$:", placeholder: "例：(1,-13)", displayAnswer: "(1, -13)" },
                { label: "斜率", answerType: "number", answer: 4, promptZh: "證明 $PQ \\parallel P'Q'$：輸入 $m_{PQ} = m_{P'Q'}$ 之值：", promptEn: "Prove $PQ \\parallel P'Q'$: enter the common slope value:", placeholder: "分數或整數", displayAnswer: "4" }
            ],
            solutionZh: "(a) P'(4,-1), Q'(1,-13) [1A+1A]\n(b) m_PQ = 8/2 = 4，m_P'Q' = 12/3 = 4 => 平行 [1M+1A]"
        },
        {
            id: "b_crd_2", flavour: "coord", qNo: 2, enemyTier: "boss", vars: [],
            steps: [
                { label: "P'", answerType: "coords", answer: [-2, 3], promptZh: "$P(-2,-3)$ 沿 **$x$ 軸反射** 至 $P'$。求 $P'$：", promptEn: "$P(-2,-3)$ reflected about $x$-axis to $P'$. Find $P'$:", placeholder: "例：(-2,3)", displayAnswer: "(-2, 3)" },
                { label: "Q'", answerType: "coords", answer: [4, 1], promptZh: "$Q(1,-4)$ 繞原點**逆時針轉 90°** 至 $Q'$。求 $Q'$：", promptEn: "$Q(1,-4)$ rotated 90° ACW about $O$ to $Q'$. Find $Q'$:", placeholder: "例：(4,1)", displayAnswer: "(4, 1)" },
                { label: "斜率", answerType: "number", answer: -1 / 3, promptZh: "證明 $PQ \\parallel P'Q'$：輸入斜率 $m_{PQ}$（可用分數）：", promptEn: "Enter the common slope $m_{PQ}$ (fraction allowed):", placeholder: "例：-1/3", displayAnswer: "-1/3" }
            ],
            solutionZh: "(a) P'(-2,3), Q'(4,1) [1A+1A]\n(b) m_PQ = -1/3，m_P'Q' = -2/6 = -1/3 => 平行 [1M+1A]"
        },
        {
            id: "b_crd_3", flavour: "coord", qNo: 3, enemyTier: "boss", vars: [],
            steps: [
                { label: "A'", answerType: "coords", answer: [-1, -8], promptZh: "$A(-1,2)$ **向下平移 10 單位** 至 $A'$。求 $A'$：", promptEn: "$A(-1,2)$ translated down 10 units to $A'$. Find $A'$:", placeholder: "例：(-1,-8)", displayAnswer: "(-1, -8)" },
                { label: "B'", answerType: "coords", answer: [5, -2], promptZh: "$B(2,5)$ 繞原點**順時針轉 90°** 至 $B'$。求 $B'$：", promptEn: "$B(2,5)$ rotated 90° CW about $O$ to $B'$. Find $B'$:", placeholder: "例：(5,-2)", displayAnswer: "(5, -2)" },
                { label: "結論", answerType: "verdict", answer: "平行", accept: ["平行", "是", "yes", "parallel", "true"], quickChoices: ["平行", "不平行"], promptZh: "$AB$ 是否平行於 $A'B'$？（$m_{AB}=1, m_{A'B'}=1$）", promptEn: "Is $AB$ parallel to $A'B'$?", placeholder: "平行 / 不平行", displayAnswer: "平行 (Yes)" }
            ],
            solutionZh: "(a) A'(-1,-8), B'(5,-2) [1A+1A]\n(b) m_AB = 3/3 = 1，m_A'B' = 6/6 = 1 => AB 平行於 A'B' [1M+1A]"
        },
        {
            id: "b_crd_4", flavour: "coord", qNo: 4, enemyTier: "boss", vars: [],
            steps: [
                { label: "P'", answerType: "coords", answer: [5, 3], promptZh: "$P(-3,5)$ 繞原點**逆時針轉 270°** 至 $P'$。求 $P'$：", promptEn: "$P(-3,5)$ rotated 270° ACW about $O$ to $P'$. Find $P'$:", placeholder: "例：(5,3)", displayAnswer: "(5, 3)" },
                { label: "Q'", answerType: "coords", answer: [-19, -7], promptZh: "$Q(2,-7)$ **向左平移 21 單位** 至 $Q'$。求 $Q'$：", promptEn: "$Q(2,-7)$ translated left 21 units to $Q'$. Find $Q'$:", placeholder: "例：(-19,-7)", displayAnswer: "(-19, -7)" },
                { label: "m_PQ", answerType: "number", answer: -12 / 5, promptZh: "證明 $PQ \\perp P'Q'$：先求斜率 $m_{PQ}$：", promptEn: "Find slope $m_{PQ}$ (fraction):", placeholder: "例：-12/5", displayAnswer: "-12/5" },
                { label: "m_P'Q'", answerType: "number", answer: 5 / 12, promptZh: "再求斜率 $m_{P'Q'}$：", promptEn: "Find slope $m_{P'Q'}$ (fraction):", placeholder: "例：5/12", displayAnswer: "5/12" }
            ],
            solutionZh: "(a) P'(5,3), Q'(-19,-7) [1A+1A]\n(b) m_PQ = -12/5，m_P'Q' = 5/12，相乘 = -1 => 垂直 [1M+1A]"
        },
        {
            id: "b_crd_5", flavour: "coord", qNo: 5, enemyTier: "boss", vars: [],
            steps: [
                { label: "P'", answerType: "coords", answer: [-4, -3], promptZh: "$P(-3,4)$ 繞原點**逆時針轉 90°** 至 $P'$。求 $P'$：", promptEn: "$P(-3,4)$ rotated 90° ACW about $O$ to $P'$. Find $P'$:", placeholder: "例：(-4,-3)", displayAnswer: "(-4, -3)" },
                { label: "Q'", answerType: "coords", answer: [9, 9], promptZh: "$Q(9,-9)$ 沿 **$x$ 軸反射** 至 $Q'$。求 $Q'$：", promptEn: "$Q(9,-9)$ reflected about $x$-axis to $Q'$. Find $Q'$:", placeholder: "例：(9,9)", displayAnswer: "(9, 9)" },
                { label: "m_PQ", answerType: "number", answer: -13 / 12, promptZh: "證明 $PQ \\perp P'Q'$：求 $m_{PQ}$：", promptEn: "Find slope $m_{PQ}$:", placeholder: "例：-13/12", displayAnswer: "-13/12" },
                { label: "m_P'Q'", answerType: "number", answer: 12 / 13, promptZh: "求 $m_{P'Q'}$：", promptEn: "Find slope $m_{P'Q'}$:", placeholder: "例：12/13", displayAnswer: "12/13" }
            ],
            solutionZh: "(a) P'(-4,-3), Q'(9,9) [1A+1A]\n(b) m_PQ = -13/12，m_P'Q' = 12/13，相乘 = -1 => 垂直 [1M+1A]"
        },
        {
            id: "b_crd_6", flavour: "coord", qNo: 6, enemyTier: "boss", vars: [],
            steps: [
                { label: "P'", answerType: "coords", answer: [-4, 1], promptZh: "$P(-1,-4)$ 繞原點**逆時針轉 270°** 至 $P'$。求 $P'$：", promptEn: "$P(-1,-4)$ rotated 270° ACW about $O$ to $P'$. Find $P'$:", placeholder: "例：(-4,1)", displayAnswer: "(-4, 1)" },
                { label: "Q'", answerType: "coords", answer: [6, -4], promptZh: "$Q(6,-2)$ **向下平移 2 單位** 至 $Q'$。求 $Q'$：", promptEn: "$Q(6,-2)$ translated down 2 units to $Q'$. Find $Q'$:", placeholder: "例：(6,-4)", displayAnswer: "(6, -4)" },
                { label: "m_OP'", answerType: "number", answer: -1 / 4, promptZh: "求斜率 $m_{OP'}$：", promptEn: "Find slope $m_{OP'}$:", placeholder: "例：-1/4", displayAnswer: "-1/4" },
                { label: "m_OQ'", answerType: "number", answer: -2 / 3, promptZh: "求斜率 $m_{OQ'}$：", promptEn: "Find slope $m_{OQ'}$:", placeholder: "例：-2/3", displayAnswer: "-2/3" },
                { label: "結論", answerType: "verdict", answer: "不共線", accept: ["不共線", "否", "no", "notcollinear", "false"], quickChoices: ["共線", "不共線"], promptZh: "$P', O, Q'$ 是否共線？", promptEn: "Are $P', O, Q'$ collinear?", placeholder: "共線 / 不共線", displayAnswer: "不共線 (No)" }
            ],
            solutionZh: "(a) P'(-4,1), Q'(6,-4)\n(b) m_OP' = -1/4 ≠ m_OQ' = -2/3 => 不共線"
        },
        {
            id: "b_crd_7", flavour: "coord", qNo: 7, enemyTier: "boss", vars: [],
            steps: [
                { label: "A'", answerType: "coords", answer: [3, 2], promptZh: "$A(-8,2)$ **向右平移 11 單位** 至 $A'$。求 $A'$：", promptEn: "$A(-8,2)$ translated right 11 units to $A'$. Find $A'$:", placeholder: "例：(3,2)", displayAnswer: "(3, 2)" },
                { label: "B'", answerType: "coords", answer: [-5, 4], promptZh: "$B(-4,-5)$ 繞原點**順時針轉 90°** 至 $B'$。求 $B'$：", promptEn: "$B(-4,-5)$ rotated 90° CW about $O$ to $B'$. Find $B'$:", placeholder: "例：(-5,4)", displayAnswer: "(-5, 4)" },
                { label: "b 值", answerType: "number", answer: 7, promptZh: "$C(0,b)$ 在正 $y$ 軸上，令 $A'C \\perp B'C$。求正數 $b$：", promptEn: "$C(0,b)$ on positive $y$-axis with $A'C \\perp B'C$. Find positive $b$:", placeholder: "數字", displayAnswer: "7" },
                { label: "結論", answerType: "verdict", answer: "可能", accept: ["可能", "有可能", "是", "yes", "possible", "true"], quickChoices: ["可能", "不可能"], promptZh: "$A'C$ 有沒有可能垂直於 $B'C$？", promptEn: "Is it possible for $A'C \\perp B'C$?", placeholder: "可能 / 不可能", displayAnswer: "可能 (Yes)" }
            ],
            solutionZh: "(a) A'(3,2), B'(-5,4) [1A+1A]\n(b) ((2-b)/3)·((4-b)/-5) = -1 [1M] => b^2 - 6b - 7 = 0 => b = 7 或 -1 [1A]\n(0,7) 在正 y 軸上 => 有可能 [1A]"
        },
        {
            id: "b_crd_8", flavour: "coord", qNo: 8, enemyTier: "boss", vars: [],
            steps: [
                { label: "Q", answerType: "coords", answer: [-10, -5], promptZh: "$P(10,-5)$ 沿 **$y$ 軸反射** 至 $Q$。求 $Q$：", promptEn: "$P(10,-5)$ reflected about $y$-axis to $Q$. Find $Q$:", placeholder: "例：(-10,-5)", displayAnswer: "(-10, -5)" },
                { label: "R", answerType: "coords", answer: [10, 5], promptZh: "$Q$ 繞原點**逆時針轉 180°** 至 $R$。求 $R$：", promptEn: "$Q$ rotated 180° ACW about $O$ to $R$. Find $R$:", placeholder: "例：(10,5)", displayAnswer: "(10, 5)" },
                { label: "面積", answerType: "number", answer: 100, promptZh: "求 $\\triangle PQR$ 的面積（平方單位）：", promptEn: "Find the area of $\\triangle PQR$:", placeholder: "數字", displayAnswer: "100" }
            ],
            solutionZh: "(a) Q(-10,-5), R(10,5) [1A+1A]\n(b) PQ = 20，PR = 10，PR ⊥ PQ [1M] => 面積 = 20×10/2 = 100 [1A]"
        }
    ];

    if (typeof window !== "undefined") {
        global.Math8 = global.Math8 || {};
        global.Math8.FLAVOURS = FLAVOURS;
        global.Math8.BOOKLET_BANK = BOOKLET_BANK;
    }
    if (typeof module !== "undefined" && module.exports) {
        module.exports = { FLAVOURS, BOOKLET_BANK };
    }
})(typeof window !== "undefined" ? window : globalThis);
