// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：不等式與線性規劃
DSE_MC_BANK.push(
    {
        id: "ineq49", topic: "ineq", section: "A", diff: 1,
        q: "Solve \\( 5 - 3x > 17 \\).",
        opts: ["\\( x < -4 \\)", "\\( x > -4 \\)", "\\( x < 4 \\)", "\\( x > 4 \\)"],
        ans: 0,
        trick: "兩邊同除以負數 \\( -3 \\) 時，不等號方向必須反轉。",
        explain: "\\( -3x > 12 \\Rightarrow x < -4 \\)。答案：\\( x < -4 \\)。"
    },
    {
        id: "ineq50", topic: "ineq", section: "A", diff: 1,
        q: "Find the greatest integer satisfying \\( 4x + 7 < 30 \\).",
        opts: ["\\( 6 \\)", "\\( 5 \\)", "\\( 4 \\)", "\\( 7 \\)"],
        ans: 1,
        trick: "先解出 \\( x < 5.75 \\)，再取小於 5.75 的最大整數。",
        explain: "\\( 4x < 23 \\Rightarrow x < 5.75 \\)，故最大整數為 \\( 5 \\)。答案：5。"
    },
    {
        id: "ineq51", topic: "ineq", section: "A", diff: 1,
        q: "Solve the compound inequality \\( 2x - 1 > 5 \\) and \\( x + 4 \\le 11 \\).",
        opts: ["\\( x > 3 \\)", "\\( x \\le 7 \\)", "\\( 3 < x \\le 7 \\)", "\\( 3 \\le x < 7 \\)"],
        ans: 2,
        trick: "「及 (and)」取兩個解集的交集（重疊部分）。",
        explain: "由 \\( 2x - 1 > 5 \\) 得 \\( x > 3 \\)；由 \\( x + 4 \\le 11 \\) 得 \\( x \\le 7 \\)。取交集得 \\( 3 < x \\le 7 \\)。答案：\\( 3 < x \\le 7 \\)。"
    },
    {
        id: "ineq52", topic: "ineq", section: "A", diff: 1,
        q: "Solve the compound inequality \\( 3x - 2 < 7 \\) or \\( x - 5 > 1 \\).",
        opts: ["\\( 3 < x < 6 \\)", "\\( x < 3 \\)", "\\( x > 6 \\)", "\\( x < 3 \\text{ or } x > 6 \\)"],
        ans: 3,
        trick: "「或 (or)」取兩個解集的聯集。",
        explain: "由 \\( 3x - 2 < 7 \\) 得 \\( x < 3 \\)；由 \\( x - 5 > 1 \\) 得 \\( x > 6 \\)。取聯集得 \\( x < 3 \\) 或 \\( x > 6 \\)。答案：\\( x < 3 \\) 或 \\( x > 6 \\)。"
    },
    {
        id: "ineq53", topic: "ineq", section: "A", diff: 1,
        q: "How many positive integers satisfy \\( 2(x - 3) \\le 9 - x \\)?",
        opts: ["\\( 5 \\)", "\\( 4 \\)", "\\( 6 \\)", "\\( 3 \\)"],
        ans: 0,
        trick: "注意題目問「正整數」，不包括 0。",
        explain: "\\( 2x - 6 \\le 9 - x \\Rightarrow 3x \\le 15 \\Rightarrow x \\le 5 \\)。正整數解為 \\( 1, 2, 3, 4, 5 \\)，共 5 個。答案：5。"
    },
    {
        id: "ineq54", topic: "ineq", section: "A", diff: 1,
        q: "Solve \\( \\dfrac{2x - 1}{3} \\ge \\dfrac{x + 4}{2} \\).",
        opts: ["\\( x \\ge 10 \\)", "\\( x \\ge 14 \\)", "\\( x \\le 14 \\)", "\\( x \\ge 13 \\)"],
        ans: 1,
        trick: "兩邊同乘正數 6 去分母，不等號方向不變。",
        explain: "\\( 2(2x - 1) \\ge 3(x + 4) \\Rightarrow 4x - 2 \\ge 3x + 12 \\Rightarrow x \\ge 14 \\)。答案：\\( x \\ge 14 \\)。"
    },
    {
        id: "ineq55", topic: "ineq", section: "A", diff: 1,
        q: "If \\( a < b < 0 \\), which of the following must be true?",
        opts: ["\\( ab < 0 \\)", "\\( \\dfrac{1}{a} < \\dfrac{1}{b} \\)", "\\( a^2 > b^2 \\)", "\\( a - b > 0 \\)"],
        ans: 2,
        trick: "代入特例 \\( a = -3, b = -2 \\) 即可秒殺檢驗。",
        explain: "因 \\( a < b < 0 \\)，兩數皆為負且 \\( |a| > |b| \\)，故 \\( a^2 > b^2 \\)。其餘選項代入 \\( a = -3, b = -2 \\) 均不成立。答案：\\( a^2 > b^2 \\)。"
    },
    {
        id: "ineq56", topic: "ineq", section: "A", diff: 1,
        q: "Solve \\( x^2 - 9 < 0 \\).",
        opts: ["\\( x < 3 \\)", "\\( x < -3 \\text{ or } x > 3 \\)", "\\( -3 \\le x \\le 3 \\)", "\\( -3 < x < 3 \\)"],
        ans: 3,
        trick: "二次不等式「小於取中間，大於取兩邊」。",
        explain: "\\( (x - 3)(x + 3) < 0 \\Rightarrow -3 < x < 3 \\)。答案：\\( -3 < x < 3 \\)。"
    },
    {
        id: "ineq57", topic: "ineq", section: "A", diff: 1,
        q: "Solve \\( x^2 - 5x + 6 \\ge 0 \\).",
        opts: ["\\( x \\le 2 \\text{ or } x \\ge 3 \\)", "\\( 2 \\le x \\le 3 \\)", "\\( x < 2 \\text{ or } x > 3 \\)", "\\( x \\le -3 \\text{ or } x \\ge -2 \\)"],
        ans: 0,
        trick: "因式分解後，大於等於 0 取兩側並包含端點。",
        explain: "\\( (x - 2)(x - 3) \\ge 0 \\Rightarrow x \\le 2 \\) 或 \\( x \\ge 3 \\)。答案：\\( x \\le 2 \\) 或 \\( x \\ge 3 \\)。"
    },
    {
        id: "ineq58", topic: "ineq", section: "A", diff: 1,
        q: "Find the least integer satisfying \\( 1 - \\dfrac{x}{2} < -3 \\).",
        opts: ["\\( 8 \\)", "\\( 9 \\)", "\\( 7 \\)", "\\( 10 \\)"],
        ans: 1,
        trick: "解出嚴格不等式 \\( x > 8 \\)，故最小整數為 9 而非 8。",
        explain: "\\( -\\dfrac{x}{2} < -4 \\Rightarrow x > 8 \\)，故最小整數為 \\( 9 \\)。答案：9。"
    },
    {
        id: "ineq59", topic: "ineq", section: "A", diff: 2,
        q: "Solve the compound inequality \\( 3(x + 1) > 2x + 5 \\) and \\( 4 - x \\ge 1 \\).",
        opts: ["\\( x > 2 \\)", "\\( x \\le 3 \\)", "\\( 2 < x \\le 3 \\)", "No solutions"],
        ans: 2,
        trick: "分別解出兩條不等式，再畫數線取交集。",
        explain: "由第一式得 \\( 3x + 3 > 2x + 5 \\Rightarrow x > 2 \\)；由第二式得 \\( x \\le 3 \\)。取交集得 \\( 2 < x \\le 3 \\)。答案：\\( 2 < x \\le 3 \\)。"
    },
    {
        id: "ineq60", topic: "ineq", section: "A", diff: 2,
        q: "Solve the compound inequality \\( \\dfrac{x + 5}{2} < 4 \\) or \\( 5 - 2x < 1 \\).",
        opts: ["\\( 2 < x < 3 \\)", "\\( x < 2 \\text{ or } x > 3 \\)", "No solutions", "All real numbers"],
        ans: 3,
        trick: "「\\( x < 3 \\) 或 \\( x > 2 \\)」的聯集覆蓋整條實數線。",
        explain: "由第一式得 \\( x < 3 \\)；由第二式得 \\( x > 2 \\)。兩者取聯集覆蓋所有實數。答案：所有實數。"
    },
    {
        id: "ineq61", topic: "ineq", section: "A", diff: 2,
        q: "Solve \\( 2x^2 - 7x + 3 < 0 \\).",
        opts: ["\\( \\dfrac{1}{2} < x < 3 \\)", "\\( x < \\dfrac{1}{2} \\text{ or } x > 3 \\)", "\\( -3 < x < -\\dfrac{1}{2} \\)", "\\( \\dfrac{1}{2} \\le x \\le 3 \\)"],
        ans: 0,
        trick: "十字相乘法因式分解為 \\( (2x - 1)(x - 3) < 0 \\)，小於 0 取兩根之間。",
        explain: "\\( (2x - 1)(x - 3) < 0 \\Rightarrow \\dfrac{1}{2} < x < 3 \\)。答案：\\( \\dfrac{1}{2} < x < 3 \\)。"
    },
    {
        id: "ineq62", topic: "ineq", section: "A", diff: 2,
        q: "Solve \\( x(x - 4) \\ge 5 \\).",
        opts: ["\\( -1 \\le x \\le 5 \\)", "\\( x \\le -1 \\text{ or } x \\ge 5 \\)", "\\( x \\le 1 \\text{ or } x \\ge 5 \\)", "\\( x \\le -5 \\text{ or } x \\ge 1 \\)"],
        ans: 1,
        trick: "先把 5 移至左邊化為標準式 \\( x^2 - 4x - 5 \\ge 0 \\)，切勿直接寫 \\( x \\ge 5 \\)。",
        explain: "\\( x^2 - 4x - 5 \\ge 0 \\Rightarrow (x - 5)(x + 1) \\ge 0 \\Rightarrow x \\le -1 \\) 或 \\( x \\ge 5 \\)。答案：\\( x \\le -1 \\) 或 \\( x \\ge 5 \\)。"
    },
    {
        id: "ineq63", topic: "ineq", section: "A", diff: 2,
        q: "How many integers satisfy \\( x^2 - 2x - 15 < 0 \\)?",
        opts: ["\\( 6 \\)", "\\( 8 \\)", "\\( 7 \\)", "\\( 9 \\)"],
        ans: 2,
        trick: "解出 \\( -3 < x < 5 \\)，數出由 \\( -2 \\) 到 \\( 4 \\) 的整數個數。",
        explain: "\\( (x - 5)(x + 3) < 0 \\Rightarrow -3 < x < 5 \\)。整數解為 \\( -2, -1, 0, 1, 2, 3, 4 \\)，共 7 個。答案：7。"
    },
    {
        id: "ineq64", topic: "ineq", section: "A", diff: 2,
        q: "Solve \\( -x^2 + 6x - 8 > 0 \\).",
        opts: ["\\( x < 2 \\text{ or } x > 4 \\)", "\\( -4 < x < -2 \\)", "\\( 2 \\le x \\le 4 \\)", "\\( 2 < x < 4 \\)"],
        ans: 3,
        trick: "先把兩邊同乘 \\( -1 \\) 使 \\( x^2 \\) 係數為正，並記得反轉不等號。",
        explain: "同乘 \\( -1 \\) 得 \\( x^2 - 6x + 8 < 0 \\Rightarrow (x - 2)(x - 4) < 0 \\Rightarrow 2 < x < 4 \\)。答案：\\( 2 < x < 4 \\)。"
    },
    {
        id: "ineq65", topic: "ineq", section: "A", diff: 2,
        q: "If the quadratic equation \\( x^2 + kx + 9 = 0 \\) has no real roots, find the range of values of \\( k \\).",
        opts: ["\\( -6 < k < 6 \\)", "\\( k < -6 \\text{ or } k > 6 \\)", "\\( -6 \\le k \\le 6 \\)", "\\( k < 6 \\)"],
        ans: 0,
        trick: "沒有實根即判別式 \\( \\Delta < 0 \\)。",
        explain: "\\( \\Delta = k^2 - 4(1)(9) < 0 \\Rightarrow k^2 - 36 < 0 \\Rightarrow -6 < k < 6 \\)。答案：\\( -6 < k < 6 \\)。"
    },
    {
        id: "ineq66", topic: "ineq", section: "A", diff: 2,
        q: "Which of the following points satisfies the system of inequalities \\( x + y \\le 5 \\), \\( 2x - y \\ge 1 \\), and \\( y \\ge 1 \\)?",
        opts: ["\\( (1, 2) \\)", "\\( (2, 2) \\)", "\\( (3, 3) \\)", "\\( (2, 0) \\)"],
        ans: 1,
        trick: "直接把四個選項的座標代入三條不等式檢驗。",
        explain: "代入 \\( (2, 2) \\)：\\( 2 + 2 = 4 \\le 5 \\)、\\( 2(2) - 2 = 2 \\ge 1 \\)、\\( 2 \\ge 1 \\)，全部滿足。答案：\\( (2, 2) \\)。"
    },
    {
        id: "ineq67", topic: "ineq", section: "A", diff: 2,
        q: "Solve \\( x^2 - 4x + 5 > 0 \\).",
        opts: ["No solutions", "\\( x > 2 \\)", "All real numbers", "\\( x \\neq 2 \\)"],
        ans: 2,
        trick: "配方法得 \\( (x - 2)^2 + 1 \\)，恆大於 0。",
        explain: "\\( x^2 - 4x + 5 = (x - 2)^2 + 1 \\ge 1 > 0 \\)，對所有實數 \\( x \\) 均成立。答案：所有實數。"
    },
    {
        id: "ineq68", topic: "ineq", section: "A", diff: 2,
        q: "Solve the compound inequality \\( \\dfrac{2x + 1}{3} > x - 1 \\) and \\( 3x - 2 > 7 \\).",
        opts: ["\\( x > 3 \\)", "\\( x < 4 \\)", "No solutions", "\\( 3 < x < 4 \\)"],
        ans: 3,
        trick: "分別解出 \\( x < 4 \\) 及 \\( x > 3 \\)，取交集。",
        explain: "第一式：\\( 2x + 1 > 3x - 3 \\Rightarrow x < 4 \\)。第二式：\\( 3x > 9 \\Rightarrow x > 3 \\)。取交集得 \\( 3 < x < 4 \\)。答案：\\( 3 < x < 4 \\)。"
    },
    {
        id: "ineq69", topic: "ineq", section: "A", diff: 2,
        q: "If \\( 2x^2 - 8x + k \\ge 0 \\) for all real values of \\( x \\), find the range of values of \\( k \\).",
        opts: ["\\( k \\ge 8 \\)", "\\( k > 8 \\)", "\\( k \\le 8 \\)", "\\( k \\ge 16 \\)"],
        ans: 0,
        trick: "開口向上且恆 \\( \\ge 0 \\)，條件為判別式 \\( \\Delta \\le 0 \\)。",
        explain: "因 \\( x^2 \\) 係數 \\( 2 > 0 \\)，需 \\( \\Delta = (-8)^2 - 4(2)(k) \\le 0 \\Rightarrow 64 - 8k \\le 0 \\Rightarrow k \\ge 8 \\)。答案：\\( k \\ge 8 \\)。"
    },
    {
        id: "ineq70", topic: "ineq", section: "A", diff: 2,
        q: "Find the maximum value of \\( P = 3x + 2y \\) subject to \\( x \\ge 0 \\), \\( y \\ge 0 \\), and \\( x + y \\le 4 \\).",
        opts: ["\\( 8 \\)", "\\( 12 \\)", "\\( 10 \\)", "\\( 20 \\)"],
        ans: 1,
        trick: "可行域為三角形，把三個頂點代入 \\( P \\) 比較即可。",
        explain: "可行域頂點為 \\( (0, 0), (4, 0), (0, 4) \\)。代入得 \\( P(0,0)=0, P(4,0)=12, P(0,4)=8 \\)，最大值為 \\( 12 \\)。答案：12。"
    },
    {
        id: "ineq71", topic: "ineq", section: "B", diff: 3,
        q: "Find the maximum value of \\( P = 2x + 5y \\) subject to \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( x + y \\le 6 \\), and \\( x + 2y \\le 8 \\).",
        opts: ["\\( 12 \\)", "\\( 18 \\)", "\\( 20 \\)", "\\( 30 \\)"],
        ans: 2,
        trick: "找出可行域四個頂點並逐一代入 \\( P = 2x + 5y \\)，別漏掉軸上的頂點 \\( (0, 4) \\)。",
        explain: "頂點為 \\( (0,0), (6,0), (4,2), (0,4) \\)。代入 \\( P \\) 分別得 \\( 0, 12, 18, 20 \\)，最大值為 \\( 20 \\)（於 \\( (0,4) \\) 取得）。答案：20。"
    },
    {
        id: "ineq72", topic: "ineq", section: "B", diff: 3,
        q: "Find the minimum value of \\( C = 4x + 3y \\) subject to \\( x \\ge 1 \\), \\( y \\ge 2 \\), and \\( x + y \\ge 5 \\).",
        opts: ["\\( 10 \\)", "\\( 18 \\)", "\\( 15 \\)", "\\( 16 \\)"],
        ans: 3,
        trick: "可行域向右上方無界，只需檢查下方兩個頂點 \\( (1, 4) \\) 與 \\( (3, 2) \\)。",
        explain: "可行域頂點為 \\( (1, 4) \\) 及 \\( (3, 2) \\)。代入得 \\( C(1,4) = 4 + 12 = 16 \\)，\\( C(3,2) = 12 + 6 = 18 \\)，最小值為 \\( 16 \\)。答案：16。"
    },
    {
        id: "ineq73", topic: "ineq", section: "B", diff: 3,
        q: "Consider the region bounded by \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( 2x + y \\le 10 \\), and \\( x + 2y \\le 8 \\). Find the maximum value of \\( 3x + 4y - 5 \\).",
        opts: ["\\( 15 \\)", "\\( 20 \\)", "\\( 11 \\)", "\\( 10 \\)"],
        ans: 0,
        trick: "聯立兩條斜線求交點 \\( (4, 2) \\)，再與其他頂點比較，別忘記最後減 5。",
        explain: "頂點為 \\( (0,0), (5,0), (4,2), (0,4) \\)。代入 \\( 3x + 4y - 5 \\) 分別得 \\( -5, 10, 15, 11 \\)，最大值為 \\( 15 \\)。答案：15。"
    },
    {
        id: "ineq74", topic: "ineq", section: "B", diff: 3,
        q: "Find the range of values of \\( x \\) satisfying both \\( x^2 - 5x - 6 < 0 \\) and \\( x^2 - 4x + 3 > 0 \\).",
        opts: ["\\( 1 < x < 3 \\)", "\\( -1 < x < 1 \\text{ or } 3 < x < 6 \\)", "\\( -1 < x < 6 \\)", "\\( x < -1 \\text{ or } x > 6 \\)"],
        ans: 1,
        trick: "畫數線找出 \\( (-1, 6) \\) 與 \\( (-\\infty, 1) \\cup (3, \\infty) \\) 的重疊區間。",
        explain: "由 \\( (x - 6)(x + 1) < 0 \\) 得 \\( -1 < x < 6 \\)；由 \\( (x - 1)(x - 3) > 0 \\) 得 \\( x < 1 \\) 或 \\( x > 3 \\)。取交集得 \\( -1 < x < 1 \\) 或 \\( 3 < x < 6 \\)。答案：\\( -1 < x < 1 \\) 或 \\( 3 < x < 6 \\)。"
    },
    {
        id: "ineq75", topic: "ineq", section: "B", diff: 3,
        q: "If \\( a > b \\) and \\( c < d \\), which of the following must be true?<br>I. \\( a - c > b - d \\)<br>II. \\( ac > bd \\)<br>III. \\( a + d > b + c \\)",
        opts: ["I only", "I and II only", "I and III only", "I, II and III"],
        ans: 2,
        trick: "同向不等式可以相加：\\( a > b \\) 與 \\( d > c \\) 相加得 III；與 \\( -c > -d \\) 相加得 I。",
        explain: "由 \\( a > b \\) 及 \\( d > c \\)：兩式相加得 \\( a + d > b + c \\)（III 正確）；將 \\( -c > -d \\) 與 \\( a > b \\) 相加得 \\( a - c > b - d \\)（I 正確）。II 反例：\\( a=2, b=1, c=-3, d=-1 \\)，\\( ac = -6 < -1 = bd \\)。答案：只有 I 及 III。"
    },
    {
        id: "ineq76", topic: "ineq", section: "B", diff: 3,
        q: "Find the range of values of \\( k \\) such that the straight line \\( y = 2x + k \\) intersects the parabola \\( y = x^2 - 4x + 7 \\) at two distinct points.",
        opts: ["\\( k < -2 \\)", "\\( k \\ge -2 \\)", "\\( k > 2 \\)", "\\( k > -2 \\)"],
        ans: 3,
        trick: "聯立方程消去 \\( y \\)，再令判別式 \\( \\Delta > 0 \\)。",
        explain: "聯立得 \\( x^2 - 6x + (7 - k) = 0 \\)。兩相異交點需 \\( \\Delta = (-6)^2 - 4(1)(7 - k) > 0 \\Rightarrow 36 - 28 + 4k > 0 \\Rightarrow k > -2 \\)。答案：\\( k > -2 \\)。"
    },
    {
        id: "ineq77", topic: "ineq", section: "B", diff: 3,
        q: "Let \\( R \\) be the region bounded by \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( x + y \\le 5 \\), and \\( 2x + y \\le 8 \\). If \\( (x, y) \\) is a point in \\( R \\), find the maximum value of \\( 3x + 2y \\).",
        opts: ["\\( 13 \\)", "\\( 12 \\)", "\\( 15 \\)", "\\( 14 \\)"],
        ans: 0,
        trick: "先解交點 \\( (3, 2) \\)，再把四個頂點代入目標函數。",
        explain: "頂點為 \\( (0,0), (4,0), (3,2), (0,5) \\)。代入 \\( 3x + 2y \\) 分別得 \\( 0, 12, 13, 10 \\)，最大值為 \\( 13 \\)。答案：13。"
    },
    {
        id: "ineq78", topic: "ineq", section: "B", diff: 3,
        q: "Solve \\( \\dfrac{x - 2}{x + 3} \\le 0 \\).",
        opts: ["\\( -3 \\le x \\le 2 \\)", "\\( -3 < x \\le 2 \\)", "\\( x < -3 \\text{ or } x \\ge 2 \\)", "\\( -2 \\le x < 3 \\)"],
        ans: 1,
        trick: "分式不等式等價於 \\( (x - 2)(x + 3) \\le 0 \\) 且分母 \\( x + 3 \\neq 0 \\)。",
        explain: "分子與分母異號（或分子為 0），得 \\( -3 \\le x \\le 2 \\)；但分母不可為 0，故 \\( x \\neq -3 \\)，即 \\( -3 < x \\le 2 \\)。答案：\\( -3 < x \\le 2 \\)。"
    },
    {
        id: "ineq79", topic: "ineq", section: "B", diff: 3,
        q: "Find the minimum value of \\( P = 2x - 3y + 10 \\) in the triangular region with vertices \\( A(1, 1) \\), \\( B(5, 2) \\), and \\( C(2, 6) \\).",
        opts: ["\\( 9 \\)", "\\( 14 \\)", "\\( -4 \\)", "\\( -14 \\)"],
        ans: 2,
        trick: "線性函數在多邊形區域的極值必於頂點取得，直接代入三點。",
        explain: "\\( P(1,1) = 2 - 3 + 10 = 9 \\)，\\( P(5,2) = 10 - 6 + 10 = 14 \\)，\\( P(2,6) = 4 - 18 + 10 = -4 \\)。最小值為 \\( -4 \\)。答案：-4。"
    },
    {
        id: "ineq80", topic: "ineq", section: "B", diff: 3,
        q: "If \\( kx^2 + 6x + (k + 8) > 0 \\) for all real values of \\( x \\), find the range of values of \\( k \\).",
        opts: ["\\( k > 0 \\)", "\\( k < -9 \\text{ or } k > 1 \\)", "\\( k \\ge 1 \\)", "\\( k > 1 \\)"],
        ans: 3,
        trick: "恆大於 0 必須同時滿足「開口向上 \\( k > 0 \\)」及「\\( \\Delta < 0 \\)」。",
        explain: "需 \\( k > 0 \\) 及 \\( \\Delta = 36 - 4k(k + 8) < 0 \\Rightarrow k^2 + 8k - 9 > 0 \\Rightarrow (k + 9)(k - 1) > 0 \\)。結合 \\( k > 0 \\) 得 \\( k > 1 \\)。答案：\\( k > 1 \\)。"
    },
    {
        id: "ineq81", topic: "ineq", section: "B", diff: 4,
        q: "Let \\( R \\) be the region bounded by \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( x + 2y \\le 10 \\), and \\( 2x + y \\le 11 \\). If the objective function \\( P = kx + y \\) (where \\( k > 0 \\)) attains its maximum value uniquely at \\( (4, 3) \\), find the range of values of \\( k \\).",
        opts: ["\\( \\dfrac{1}{2} < k < 2 \\)", "\\( \\dfrac{1}{2} \\le k \\le 2 \\)", "\\( 0 < k < \\dfrac{1}{2} \\)", "\\( k > 2 \\)"],
        ans: 0,
        trick: "目標直線的斜率 \\( -k \\) 必須嚴格介乎經過 \\( (4, 3) \\) 的兩條邊界線斜率 \\( -2 \\) 與 \\( -\\dfrac{1}{2} \\) 之間。",
        explain: "頂點為 \\( (0,5), (4,3), (5.5,0) \\)。要在 \\( (4,3) \\) 取得唯一最大值，需 \\( 4k + 3 > 5 \\)（得 \\( k > \\dfrac{1}{2} \\)）及 \\( 4k + 3 > 5.5k \\)（得 \\( k < 2 \\)）。故 \\( \\dfrac{1}{2} < k < 2 \\)。答案：\\( \\dfrac{1}{2} < k < 2 \\)。"
    },
    {
        id: "ineq82", topic: "ineq", section: "B", diff: 4,
        q: "Let \\( R \\) be the region bounded by \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( x + y \\le 5 \\), and \\( x + 3y \\le 10 \\). If \\( (x, y) \\) is a point in \\( R \\) where \\( x \\) and \\( y \\) are integers, find the maximum value of \\( 3x + 5y \\).",
        opts: ["\\( 20 \\)", "\\( 19 \\)", "\\( 18 \\)", "\\( 17 \\)"],
        ans: 1,
        trick: "最優頂點 \\( (2.5, 2.5) \\) 非整數點，必須檢查其附近在可行域內的整數點！",
        explain: "兩線交點為 \\( (2.5, 2.5) \\)，非整數點。檢驗可行域內鄰近整數點：\\( (3,2) \\to 19 \\)、\\( (1,3) \\to 18 \\)、\\( (4,1) \\to 17 \\)、\\( (2,2) \\to 16 \\)。故整數解最大值為 \\( 19 \\)。答案：19。"
    },
    {
        id: "ineq83", topic: "ineq", section: "B", diff: 4,
        q: "Find the range of values of \\( k \\) such that the quadratic equation \\( x^2 - 2kx + (k + 2) = 0 \\) has two distinct positive real roots.",
        opts: ["\\( k < -1 \\text{ or } k > 2 \\)", "\\( k > 0 \\)", "\\( k > 2 \\)", "\\( k \\ge 2 \\)"],
        ans: 2,
        trick: "兩相異正實根需同時滿足三條件：\\( \\Delta > 0 \\)、兩根之和 \\( > 0 \\)、兩根之積 \\( > 0 \\)。",
        explain: "(1) \\( \\Delta = 4k^2 - 4(k + 2) > 0 \\Rightarrow (k - 2)(k + 1) > 0 \\Rightarrow k < -1 \\) 或 \\( k > 2 \\)；(2) 兩根之和 \\( 2k > 0 \\Rightarrow k > 0 \\)；(3) 兩根之積 \\( k + 2 > 0 \\Rightarrow k > -2 \\)。取交集得 \\( k > 2 \\)。答案：\\( k > 2 \\)。"
    },
    {
        id: "ineq84", topic: "ineq", section: "B", diff: 4,
        q: "If there are exactly 3 integers satisfying the compound inequality \\( x > 2 \\) and \\( 2x - k \\le 5 \\), find the range of values of \\( k \\).",
        opts: ["\\( 5 < k \\le 7 \\)", "\\( 5 < k < 7 \\)", "\\( 5 \\le k \\le 7 \\)", "\\( 5 \\le k < 7 \\)"],
        ans: 3,
        trick: "該 3 個整數必為 3、4、5，故右端點 \\( \\dfrac{k + 5}{2} \\) 須滿足 \\( 5 \\le \\dfrac{k + 5}{2} < 6 \\)，仔細檢查等號！",
        explain: "不等式化為 \\( 2 < x \\le \\dfrac{k + 5}{2} \\)。恰有 3 個整數解（3, 4, 5）的條件為 \\( 5 \\le \\dfrac{k + 5}{2} < 6 \\Rightarrow 10 \\le k + 5 < 12 \\Rightarrow 5 \\le k < 7 \\)。答案：\\( 5 \\le k < 7 \\)。"
    },
    {
        id: "ineq85", topic: "ineq", section: "B", diff: 4,
        q: "Find the area of the feasible region defined by \\( x \\ge 1 \\), \\( y \\ge 1 \\), \\( x + y \\le 7 \\), and \\( 2x + y \\le 10 \\).",
        opts: ["\\( 10.25 \\)", "\\( 11.25 \\)", "\\( 9.5 \\)", "\\( 12.5 \\)"],
        ans: 0,
        trick: "求出四個頂點後，以 \\( x = 3 \\) 把區域分割為一個梯形與一個直角三角形求和。",
        explain: "四頂點為 \\( (1,1), (4.5,1), (3,4), (1,6) \\)。在 \\( x = 1 \\) 至 \\( 3 \\) 為梯形，面積 \\( = \\dfrac{(5 + 3) \\times 2}{2} = 8 \\)；在 \\( x = 3 \\) 至 \\( 4.5 \\) 為三角形，面積 \\( = \\dfrac{1.5 \\times 3}{2} = 2.25 \\)。總面積 \\( = 10.25 \\)。答案：10.25。"
    },
    {
        id: "ineq86", topic: "ineq", section: "B", diff: 4,
        q: "Let \\( a, b, c \\) be real numbers such that \\( a < b < 0 < c \\). Which of the following must be true?<br>I. \\( ab > bc \\)<br>II. \\( a + c < b + c \\)<br>III. \\( \\dfrac{1}{a} > \\dfrac{1}{b} \\)",
        opts: ["I and II only", "I, II and III", "II and III only", "I and III only"],
        ans: 1,
        trick: "I 比較正負號；II 兩邊同加 \\( c \\)；III 把 \\( a < b \\) 兩邊同除以正數 \\( ab \\)。",
        explain: "I：\\( ab > 0 > bc \\)（正確）。II：由 \\( a < b \\) 兩邊加 \\( c \\) 即得（正確）。III：因 \\( ab > 0 \\)，\\( a < b \\) 同除以 \\( ab \\) 得 \\( \\dfrac{1}{b} < \\dfrac{1}{a} \\)（正確）。答案：I、II 及 III。"
    },
    {
        id: "ineq87", topic: "ineq", section: "B", diff: 4,
        q: "Consider the feasible region defined by \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( x + y \\ge 4 \\), and \\( x + 2y \\le 10 \\). If the minimum value of \\( P = 2x + 3y + k \\) in the feasible region is \\( 15 \\), find the constant \\( k \\).",
        opts: ["\\( 3 \\)", "\\( 5 \\)", "\\( 7 \\)", "\\( -5 \\)"],
        ans: 2,
        trick: "先求 \\( 2x + 3y \\) 在四個頂點的最小值，再令最小值加 \\( k \\) 等於 15。",
        explain: "可行域頂點為 \\( (0,4), (0,5), (4,0), (10,0) \\)。代入 \\( 2x + 3y \\) 分別得 \\( 12, 15, 8, 20 \\)，最小值為 \\( 8 \\)。故 \\( 8 + k = 15 \\Rightarrow k = 7 \\)。答案：7。"
    },
    {
        id: "ineq88", topic: "ineq", section: "B", diff: 4,
        q: "If \\( x \\) is a real number, find the range of values of \\( y = \\dfrac{x^2 + 4x + 1}{x^2 + 1} \\).",
        opts: ["\\( -3 \\le y \\le 1 \\)", "\\( -1 < y < 3 \\)", "\\( y \\le -1 \\text{ or } y \\ge 3 \\)", "\\( -1 \\le y \\le 3 \\)"],
        ans: 3,
        trick: "交叉相乘化為關於 \\( x \\) 的二次方程，利用 \\( x \\) 為實數（\\( \\Delta \\ge 0 \\)）求 \\( y \\) 的範圍。",
        explain: "整理得 \\( (y - 1)x^2 - 4x + (y - 1) = 0 \\)。當 \\( y = 1 \\) 時有解 \\( x = 0 \\)；當 \\( y \\neq 1 \\) 時需 \\( \\Delta = 16 - 4(y - 1)^2 \\ge 0 \\Rightarrow (y - 1)^2 \\le 4 \\Rightarrow -1 \\le y \\le 3 \\)。綜合得 \\( -1 \\le y \\le 3 \\)。答案：\\( -1 \\le y \\le 3 \\)。"
    }
);
