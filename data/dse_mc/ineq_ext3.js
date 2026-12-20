// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：不等式與線性規劃
DSE_MC_BANK.push(
    {
        id: "ineq89", topic: "ineq", section: "A", diff: 1,
        q: "Solve the compound inequality \\( 3x + 4 > 1 \\) and \\( 2x - 5 \\le 3 \\).",
        opts: ["\\( -1 < x \\le 4 \\)", "\\( -1 \\le x < 4 \\)", "\\( x > -1 \\)", "\\( x \\le 4 \\)"],
        ans: 0,
        trick: "分別解兩條不等式，再按「及 (and)」取交集。",
        explain: "由 \\( 3x + 4 > 1 \\) 得 \\( x > -1 \\)；由 \\( 2x - 5 \\le 3 \\) 得 \\( x \\le 4 \\)。取交集得 \\( -1 < x \\le 4 \\)。答案：A。"
    },
    {
        id: "ineq90", topic: "ineq", section: "A", diff: 1,
        q: "Solve the compound inequality \\( 4 - x < 1 \\) or \\( 2x + 7 \\le 1 \\).",
        opts: ["\\( -3 \\le x < 3 \\)", "\\( x \\le -3 \\text{ or } x > 3 \\)", "\\( x < -3 \\text{ or } x \\ge 3 \\)", "\\( x > 3 \\)"],
        ans: 1,
        trick: "移項解 \\( 4 - x < 1 \\) 得 \\( x > 3 \\)，按「或 (or)」取聯集。",
        explain: "由 \\( 4 - x < 1 \\) 得 \\( x > 3 \\)；由 \\( 2x + 7 \\le 1 \\) 得 \\( x \\le -3 \\)。取聯集得 \\( x \\le -3 \\) 或 \\( x > 3 \\)。答案：B。"
    },
    {
        id: "ineq91", topic: "ineq", section: "A", diff: 1,
        q: "How many integers satisfy the compound inequality \\( -2 < 2x - 4 \\le 6 \\)?",
        opts: ["\\( 3 \\)", "\\( 5 \\)", "\\( 4 \\)", "\\( 6 \\)"],
        ans: 2,
        trick: "三邊同時加 4 再除以 2，留意左端點不含等號而右端點含等號。",
        explain: "三邊加 4 得 \\( 2 < 2x \\le 10 \\)，再除以 2 得 \\( 1 < x \\le 5 \\)。整數解為 \\( 2, 3, 4, 5 \\)，共 4 個。答案：C。"
    },
    {
        id: "ineq92", topic: "ineq", section: "A", diff: 1,
        q: "Solve \\( (x - 4)(x + 2) \\le 0 \\).",
        opts: ["\\( x \\le -2 \\text{ or } x \\ge 4 \\)", "\\( -4 \\le x \\le 2 \\)", "\\( -2 < x < 4 \\)", "\\( -2 \\le x \\le 4 \\)"],
        ans: 3,
        trick: "二次項係數為正且「小於等於 0」，解集在兩根之間並包含端點。",
        explain: "兩根為 \\( -2 \\) 及 \\( 4 \\)，因開口向上且 \\( \\le 0 \\)，故解為 \\( -2 \\le x \\le 4 \\)。答案：D。"
    },
    {
        id: "ineq93", topic: "ineq", section: "A", diff: 1,
        q: "Solve \\( x^2 - 7x + 10 > 0 \\).",
        opts: ["\\( 2 < x < 5 \\)", "\\( x < 2 \\text{ or } x > 5 \\)", "\\( x \\le 2 \\text{ or } x \\ge 5 \\)", "\\( x < -5 \\text{ or } x > -2 \\)"],
        ans: 1,
        trick: "先因式分解為 \\( (x - 2)(x - 5) > 0 \\)，「大於 0 取兩邊」。",
        explain: "\\( (x - 2)(x - 5) > 0 \\Rightarrow x < 2 \\) 或 \\( x > 5 \\)。答案：B。"
    },
    {
        id: "ineq94", topic: "ineq", section: "A", diff: 1,
        q: "Find the least integer satisfying the compound inequality \\( 5x - 3 > 12 \\) and \\( \\dfrac{x + 7}{2} > 4 \\).",
        opts: ["\\( 4 \\)", "\\( 3 \\)", "\\( 2 \\)", "\\( 5 \\)"],
        ans: 0,
        trick: "「同大取大」：\\( x > 3 \\) 及 \\( x > 1 \\) 的交集為 \\( x > 3 \\)。",
        explain: "由第一式得 \\( x > 3 \\)；由第二式得 \\( x > 1 \\)。取交集得 \\( x > 3 \\)，故最小整數為 \\( 4 \\)。答案：A。"
    },
    {
        id: "ineq95", topic: "ineq", section: "A", diff: 1,
        q: "Solve \\( 2x^2 + 5x - 3 \\le 0 \\).",
        opts: ["\\( -\\dfrac{1}{2} \\le x \\le 3 \\)", "\\( x \\le -3 \\text{ or } x \\ge \\dfrac{1}{2} \\)", "\\( -3 \\le x \\le \\dfrac{1}{2} \\)", "\\( -3 < x < \\dfrac{1}{2} \\)"],
        ans: 2,
        trick: "十字相乘得 \\( (2x - 1)(x + 3) \\le 0 \\)，小心根的正負號。",
        explain: "\\( (2x - 1)(x + 3) \\le 0 \\)，兩根為 \\( -3 \\) 及 \\( \\dfrac{1}{2} \\)，故 \\( -3 \\le x \\le \\dfrac{1}{2} \\)。答案：C。"
    },
    {
        id: "ineq96", topic: "ineq", section: "A", diff: 2,
        q: "Solve the compound inequality \\( \\dfrac{3x + 1}{2} < 5 \\) and \\( 7 - 2x \\ge 13 \\).",
        opts: ["\\( x < 3 \\)", "\\( -3 \\le x < 3 \\)", "\\( x \\le -3 \\)", "No solutions"],
        ans: 2,
        trick: "「及 (and)」遇上同方向「同小取小」：\\( x < 3 \\) 與 \\( x \\le -3 \\) 交集為 \\( x \\le -3 \\)。",
        explain: "由第一式得 \\( 3x + 1 < 10 \\Rightarrow x < 3 \\)；由第二式得 \\( -2x \\ge 6 \\Rightarrow x \\le -3 \\)。取交集得 \\( x \\le -3 \\)。答案：C。"
    },
    {
        id: "ineq97", topic: "ineq", section: "A", diff: 2,
        q: "Solve the compound inequality \\( 2(x - 3) > x - 1 \\) or \\( 5 - x < 4 \\).",
        opts: ["\\( x > 5 \\)", "\\( 1 < x < 5 \\)", "All real numbers", "\\( x > 1 \\)"],
        ans: 3,
        trick: "「或 (or)」遇上同方向取較寬範圍：\\( x > 5 \\) 或 \\( x > 1 \\) 的聯集為 \\( x > 1 \\)。",
        explain: "由第一式得 \\( 2x - 6 > x - 1 \\Rightarrow x > 5 \\)；由第二式得 \\( x > 1 \\)。取聯集得 \\( x > 1 \\)。答案：D。"
    },
    {
        id: "ineq98", topic: "ineq", section: "A", diff: 2,
        q: "How many integers satisfy \\( x^2 - 4x - 12 < 0 \\)?",
        opts: ["\\( 7 \\)", "\\( 8 \\)", "\\( 9 \\)", "\\( 6 \\)"],
        ans: 0,
        trick: "嚴格不等式 \\( -2 < x < 6 \\) 的整數解數目為 \\( 5 - (-1) + 1 = 7 \\)（切勿忘記 0）。",
        explain: "\\( (x - 6)(x + 2) < 0 \\Rightarrow -2 < x < 6 \\)。整數解為 \\( -1, 0, 1, 2, 3, 4, 5 \\)，共 7 個。答案：A。"
    },
    {
        id: "ineq99", topic: "ineq", section: "A", diff: 2,
        q: "Solve \\( (2 - x)(x + 5) \\ge 0 \\).",
        opts: ["\\( x \\le -5 \\text{ or } x \\ge 2 \\)", "\\( -5 \\le x \\le 2 \\)", "\\( -2 \\le x \\le 5 \\)", "\\( -5 < x < 2 \\)"],
        ans: 1,
        trick: "注意 \\( (2 - x) \\) 的 \\( x \\) 係數為負！兩邊乘 \\( -1 \\) 變 \\( (x - 2)(x + 5) \\le 0 \\)！",
        explain: "兩邊同乘 \\( -1 \\) 並反轉不等號得 \\( (x - 2)(x + 5) \\le 0 \\)，故解為 \\( -5 \\le x \\le 2 \\)。答案：B。"
    },
    {
        id: "ineq100", topic: "ineq", section: "A", diff: 2,
        q: "If \\( x^2 + kx + 9 > 0 \\) for all real values of \\( x \\), find the range of values of \\( k \\).",
        opts: ["\\( -6 < k < 6 \\)", "\\( -6 \\le k \\le 6 \\)", "\\( k < -6 \\text{ or } k > 6 \\)", "\\( k > 6 \\)"],
        ans: 0,
        trick: "開口向上恆大於 0 等價於圖像不觸及 \\( x \\) 軸，即 \\( \\Delta < 0 \\)（不含等號）。",
        explain: "因二次項係數 \\( 1 > 0 \\)，恆大於 0 需 \\( \\Delta = k^2 - 4(1)(9) < 0 \\Rightarrow k^2 - 36 < 0 \\Rightarrow -6 < k < 6 \\)。答案：A。"
    },
    {
        id: "ineq101", topic: "ineq", section: "A", diff: 2,
        q: "Find the maximum value of \\( P = 4x + 3y \\) in the triangular region with vertices \\( A(1, 2) \\), \\( B(6, 1) \\), and \\( C(3, 7) \\).",
        opts: ["\\( 27 \\)", "\\( 33 \\)", "\\( 30 \\)", "\\( 35 \\)"],
        ans: 1,
        trick: "線性目標函數的極值必於多邊形頂點取得，直接代入三個頂點比較。",
        explain: "代入三頂點：\\( P(1, 2) = 10 \\)，\\( P(6, 1) = 27 \\)，\\( P(3, 7) = 12 + 21 = 33 \\)。故最大值為 \\( 33 \\)。答案：B。"
    },
    {
        id: "ineq102", topic: "ineq", section: "A", diff: 2,
        q: "Which of the following points lies in the region defined by \\( x + 2y \\le 8 \\), \\( 2x - y \\ge 2 \\), and \\( y \\ge 1 \\)?",
        opts: ["\\( (4, 3) \\)", "\\( (1, 2) \\)", "\\( (2, 0) \\)", "\\( (3, 2) \\)"],
        ans: 3,
        trick: "直接把四個選項坐標代入三條約束不等式篩選即可秒殺。",
        explain: "檢驗各點：\\( (4, 3) \\) 不滿足 \\( 4 + 6 \\le 8 \\)；\\( (1, 2) \\) 不滿足 \\( 2 - 2 \\ge 2 \\)；\\( (2, 0) \\) 不滿足 \\( y \\ge 1 \\)；\\( (3, 2) \\) 滿足 \\( 3 + 4 = 7 \\le 8 \\)、\\( 6 - 2 = 4 \\ge 2 \\) 及 \\( 2 \\ge 1 \\)。答案：D。"
    },
    {
        id: "ineq103", topic: "ineq", section: "A", diff: 3,
        q: "Find the number of integers satisfying both \\( x^2 - 3x - 10 \\le 0 \\) and \\( 2x + 1 > 0 \\).",
        opts: ["\\( 5 \\)", "\\( 7 \\)", "\\( 6 \\)", "\\( 8 \\)"],
        ans: 2,
        trick: "取交集得 \\( -\\dfrac{1}{2} < x \\le 5 \\)，別漏數 0！",
        explain: "由 \\( (x - 5)(x + 2) \\le 0 \\) 得 \\( -2 \\le x \\le 5 \\)；由 \\( 2x + 1 > 0 \\) 得 \\( x > -\\dfrac{1}{2} \\)。取交集得 \\( -\\dfrac{1}{2} < x \\le 5 \\)，整數解為 \\( 0, 1, 2, 3, 4, 5 \\)，共 6 個。答案：C。"
    },
    {
        id: "ineq104", topic: "ineq", section: "A", diff: 3,
        q: "If \\( -x^2 + 2kx - (k + 6) < 0 \\) for all real values of \\( x \\), find the range of values of \\( k \\).",
        opts: ["\\( -2 < k < 3 \\)", "\\( k < -2 \\text{ or } k > 3 \\)", "\\( -3 < k < 2 \\)", "\\( -2 \\le k \\le 3 \\)"],
        ans: 0,
        trick: "開口向下（\\( -1 < 0 \\)）恆小於 0 亦是要求 \\( \\Delta < 0 \\)，切勿誤寫成 \\( \\Delta > 0 \\)！",
        explain: "二次項係數為 \\( -1 < 0 \\)（開口向下），故恆小於 0 等價於 \\( \\Delta < 0 \\)：\\( (2k)^2 - 4(-1)[-(k + 6)] < 0 \\Rightarrow 4k^2 - 4k - 24 < 0 \\Rightarrow (k - 3)(k + 2) < 0 \\Rightarrow -2 < k < 3 \\)。答案：A。"
    },
    {
        id: "ineq105", topic: "ineq", section: "A", diff: 3,
        q: "Find the range of values of \\( m \\) such that the quadratic equation \\( mx^2 - 4x + (m - 3) = 0 \\) has no real roots.",
        opts: ["\\( -1 < m < 4 \\)", "\\( m < -1 \\text{ or } m > 4 \\)", "\\( m \\le -1 \\text{ or } m \\ge 4 \\)", "\\( m > 4 \\)"],
        ans: 1,
        trick: "無實根即 \\( \\Delta < 0 \\)，兩邊同除以 \\( -4 \\) 時記得反轉不等號。",
        explain: "無實根需 \\( \\Delta = (-4)^2 - 4m(m - 3) < 0 \\Rightarrow 16 - 4m^2 + 12m < 0 \\Rightarrow m^2 - 3m - 4 > 0 \\Rightarrow (m - 4)(m + 1) > 0 \\)，故 \\( m < -1 \\) 或 \\( m > 4 \\)（已自動滿足 \\( m \\neq 0 \\)）。答案：B。"
    },
    {
        id: "ineq106", topic: "ineq", section: "A", diff: 3,
        q: "Solve \\( x^2 - 6x + 9 \\le 0 \\).",
        opts: ["No solutions", "All real numbers", "\\( x \\le 3 \\)", "\\( x = 3 \\)"],
        ans: 3,
        trick: "完全平方 \\( (x - 3)^2 \\) 永不小於 0，故 \\( \\le 0 \\) 僅在取等號處有唯一解！",
        explain: "原式即 \\( (x - 3)^2 \\le 0 \\)。由於實數的平方必滿足 \\( (x - 3)^2 \\ge 0 \\)，故只有 \\( (x - 3)^2 = 0 \\)，即 \\( x = 3 \\)。答案：D。"
    },
    {
        id: "ineq107", topic: "ineq", section: "A", diff: 3,
        q: "If \\( a \\) and \\( b \\) are real numbers such that \\( a < b < 0 \\), which of the following must be true?<br>I. \\( a^2 > ab \\)<br>II. \\( \\dfrac{a}{b} > 1 \\)<br>III. \\( (a - b)^2 > 0 \\)",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 3,
        trick: "乘以或除以負數時不等號反轉；亦可代 \\( a = -3, b = -2 \\) 速檢。",
        explain: "由 \\( a < b < 0 \\)：I 兩邊同乘負數 \\( a \\) 得 \\( a^2 > ab \\)（正確）；II 兩邊同除負數 \\( b \\) 得 \\( \\dfrac{a}{b} > 1 \\)（正確）；III 因 \\( a - b < 0 \\)，其平方必嚴格大於 0（正確）。答案：D。"
    },
    {
        id: "ineq108", topic: "ineq", section: "A", diff: 3,
        q: "The solution of the compound inequality \\( 3x - 2 < 2(x + 1) \\) or \\( x + k \\ge 5 \\) is all real numbers. Find the range of values of \\( k \\).",
        opts: ["\\( k \\ge 1 \\)", "\\( k > 1 \\)", "\\( k \\le 1 \\)", "\\( k < 1 \\)"],
        ans: 0,
        trick: "畫數線檢查端點重合情況：\\( x < 4 \\) 或 \\( x \\ge 4 \\) 恰好無縫覆蓋所有實數，故可取等號！",
        explain: "由第一式得 \\( x < 4 \\)；由第二式得 \\( x \\ge 5 - k \\)。兩者聯集覆蓋全部實數的條件為 \\( 5 - k \\le 4 \\Rightarrow k \\ge 1 \\)（當 \\( k = 1 \\) 時，\\( x < 4 \\) 或 \\( x \\ge 4 \\) 為所有實數）。答案：A。"
    },
    {
        id: "ineq109", topic: "ineq", section: "B", diff: 3,
        q: "Let \\( R \\) be the feasible region bounded by \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( x + y \\le 6 \\), and \\( x + 3y \\le 12 \\). Find the maximum value of \\( P = 2x + 5y - 3 \\) in \\( R \\).",
        opts: ["\\( 17 \\)", "\\( 18 \\)", "\\( 21 \\)", "\\( 20 \\)"],
        ans: 1,
        trick: "聯立兩條斜線求交點 \\( (3, 3) \\)，代入全部四個頂點比較，別漏減常數 3。",
        explain: "聯立 \\( x + y = 6 \\) 與 \\( x + 3y = 12 \\) 得交點 \\( (3, 3) \\)。四頂點為 \\( (0,0), (6,0), (3,3), (0,4) \\)，代入 \\( P = 2x + 5y - 3 \\) 分別得 \\( -3, 9, 18, 17 \\)，故最大值為 \\( 18 \\)。答案：B。"
    },
    {
        id: "ineq110", topic: "ineq", section: "B", diff: 3,
        q: "Let \\( R \\) be the feasible region bounded by \\( x \\ge 1 \\), \\( y \\ge 2 \\), \\( x + y \\le 9 \\), and \\( 2x - y \\le 6 \\). Find the minimum value of \\( Q = 3x - 2y + 7 \\) in \\( R \\).",
        opts: ["\\( 6 \\)", "\\( -13 \\)", "\\( -6 \\)", "\\( 14 \\)"],
        ans: 2,
        trick: "要使 \\( 3x - 2y + 7 \\) 最小，應令 \\( x \\) 盡可能小且 \\( y \\) 盡可能大，優先檢查左上頂點 \\( (1, 8) \\)！",
        explain: "求出可行域四頂點：\\( (1, 2), (1, 8), (4, 2), (5, 4) \\)。代入 \\( Q = 3x - 2y + 7 \\) 分別得 \\( 6, -6, 15, 14 \\)，故最小值為 \\( -6 \\)。答案：C。"
    },
    {
        id: "ineq111", topic: "ineq", section: "B", diff: 3,
        q: "A quadrilateral region \\( R \\) has vertices \\( O(0, 0) \\), \\( A(4, 0) \\), \\( B(3, 5) \\), and \\( C(0, 4) \\). Which of the following systems of inequalities defines the region \\( R \\)?",
        opts: [
            "\\( x \\ge 0, \\; y \\ge 0, \\; 5x + y \\le 20, \\; 3y - x \\le 12 \\)",
            "\\( x \\ge 0, \\; y \\ge 0, \\; 5x + y \\ge 20, \\; 3y - x \\le 12 \\)",
            "\\( x \\ge 0, \\; y \\ge 0, \\; 5x + y \\le 20, \\; 3y - x \\ge 12 \\)",
            "\\( x \\ge 0, \\; y \\ge 0, \\; x + 5y \\le 20, \\; 3y - x \\le 12 \\)"
        ],
        ans: 0,
        trick: "先求邊 \\( AB \\) 與 \\( BC \\) 的直線方程，再代入原點 \\( (0, 0) \\) 判斷不等號方向！",
        explain: "直線 \\( AB \\) 過 \\( (4, 0) \\) 及 \\( (3, 5) \\)，方程為 \\( 5x + y = 20 \\)；直線 \\( BC \\) 過 \\( (0, 4) \\) 及 \\( (3, 5) \\)，方程為 \\( 3y - x = 12 \\)。因原點 \\( (0, 0) \\) 在區域內，代入得 \\( 0 \\le 20 \\) 及 \\( 0 \\le 12 \\)，故選 A。答案：A。"
    },
    {
        id: "ineq112", topic: "ineq", section: "B", diff: 3,
        q: "Find the range of values of \\( k \\) such that \\( (k - 2)x^2 + 4x + (k + 1) > 0 \\) for all real values of \\( x \\).",
        opts: ["\\( k < -2 \\text{ or } k > 3 \\)", "\\( k > 2 \\)", "\\( k \\ge 3 \\)", "\\( k > 3 \\)"],
        ans: 3,
        trick: "必須同時滿足「開口向上 \\( k - 2 > 0 \\)」及「\\( \\Delta < 0 \\)」，記得驗證 \\( k = 2 \\) 不合。",
        explain: "若 \\( k = 2 \\)，得 \\( 4x + 3 > 0 \\) 非對所有實數成立。故須 \\( k - 2 > 0 \\)（即 \\( k > 2 \\)）且 \\( \\Delta = 16 - 4(k - 2)(k + 1) < 0 \\Rightarrow k^2 - k - 6 > 0 \\Rightarrow k < -2 \\) 或 \\( k > 3 \\)。取交集得 \\( k > 3 \\)。答案：D。"
    },
    {
        id: "ineq113", topic: "ineq", section: "B", diff: 3,
        q: "A bakery makes \\( x \\) loaves of bread and \\( y \\) cakes daily. Each loaf requires 2 hours of labour and each cake requires 3 hours of labour, with at most 24 hours of labour available. At least 3 loaves and at least 2 cakes must be made daily, and the total number of items cannot exceed 10. If the profit is $30 per loaf and $50 per cake, find the maximum daily profit.",
        opts: ["$380", "$390", "$340", "$400"],
        ans: 1,
        trick: "列出四條約束 \\( x \\ge 3, y \\ge 2, 2x + 3y \\le 24, x + y \\le 10 \\)，四個頂點均為整數點！",
        explain: "約束條件為 \\( x \\ge 3, y \\ge 2, 2x + 3y \\le 24, x + y \\le 10 \\)。求得四頂點：\\( (3, 2), (3, 6), (6, 4), (8, 2) \\)。代入利潤 \\( P = 30x + 50y \\) 分別得 \\( 190, 390, 380, 340 \\)，最大每日利潤為 $390。答案：B。"
    },
    {
        id: "ineq114", topic: "ineq", section: "B", diff: 3,
        q: "Find the range of values of \\( x \\) satisfying both \\( x^2 - 2x - 15 \\le 0 \\) and \\( x^2 - 4 > 0 \\).",
        opts: [
            "\\( -3 \\le x \\le -2 \\text{ or } 2 \\le x \\le 5 \\)",
            "\\( -2 < x < 2 \\)",
            "\\( -3 \\le x < -2 \\text{ or } 2 < x \\le 5 \\)",
            "\\( -3 < x < -2 \\text{ or } 2 < x < 5 \\)"
        ],
        ans: 2,
        trick: "細心區分實心點（\\( -3, 5 \\)）與空心點（\\( -2, 2 \\)），畫數線取交集。",
        explain: "由 \\( (x - 5)(x + 3) \\le 0 \\) 得 \\( -3 \\le x \\le 5 \\)；由 \\( (x - 2)(x + 2) > 0 \\) 得 \\( x < -2 \\) 或 \\( x > 2 \\)。取交集得 \\( -3 \\le x < -2 \\) 或 \\( 2 < x \\le 5 \\)。答案：C。"
    },
    {
        id: "ineq115", topic: "ineq", section: "B", diff: 4,
        q: "Let \\( R \\) be the feasible region bounded by \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( x + y \\le 8 \\), and \\( 3x + y \\le 18 \\). If the objective function \\( P = 2x + ky \\) (where \\( k > 0 \\)) attains its maximum value at \\( (5, 3) \\) (not necessarily uniquely), find the range of values of \\( k \\).",
        opts: ["\\( \\dfrac{2}{3} < k < 2 \\)", "\\( \\dfrac{2}{3} \\le k \\le 2 \\)", "\\( \\dfrac{1}{2} \\le k \\le \\dfrac{3}{2} \\)", "\\( k \\ge 2 \\)"],
        ans: 1,
        trick: "「不必然唯一」表示目標值在 \\( (5, 3) \\) 可大於或等於相鄰兩頂點 \\( (6, 0) \\) 與 \\( (0, 8) \\)，端點含等號！",
        explain: "可行域頂點為 \\( (0,0), (6,0), (5,3), (0,8) \\)。要在 \\( (5, 3) \\) 取得最大值，需 \\( P(5,3) \\ge P(6,0) \\Rightarrow 10 + 3k \\ge 12 \\Rightarrow k \\ge \\dfrac{2}{3} \\)，且 \\( P(5,3) \\ge P(0,8) \\Rightarrow 10 + 3k \\ge 8k \\Rightarrow k \\le 2 \\)。故 \\( \\dfrac{2}{3} \\le k \\le 2 \\)。答案：B。"
    },
    {
        id: "ineq116", topic: "ineq", section: "B", diff: 4,
        q: "Let \\( R \\) be the triangular region with vertices \\( A(1, 2) \\), \\( B(5, 1) \\), and \\( C(3, 6) \\). If \\( P = kx - y \\) attains its maximum value uniquely at \\( B(5, 1) \\) and its minimum value uniquely at \\( C(3, 6) \\), find the range of values of \\( k \\).",
        opts: ["\\( -\\dfrac{1}{4} < k < 2 \\)", "\\( -\\dfrac{5}{2} < k < 2 \\)", "\\( -\\dfrac{1}{4} \\le k \\le 2 \\)", "\\( 0 < k < 2 \\)"],
        ans: 0,
        trick: "將題目條件直接寫成 \\( P(C) < P(A) < P(B) \\)，列兩條一次不等式即秒殺！",
        explain: "三個頂點值分別為 \\( P(A) = k - 2 \\)、\\( P(B) = 5k - 1 \\)、\\( P(C) = 3k - 6 \\)。唯一最大值於 \\( B \\) 且唯一最小值於 \\( C \\) 等價於 \\( P(C) < P(A) < P(B) \\)：由 \\( 3k - 6 < k - 2 \\) 得 \\( k < 2 \\)；由 \\( k - 2 < 5k - 1 \\) 得 \\( k > -\\dfrac{1}{4} \\)。故 \\( -\\dfrac{1}{4} < k < 2 \\)。答案：A。"
    },
    {
        id: "ineq117", topic: "ineq", section: "B", diff: 4,
        q: "Let \\( k \\) be a real constant. If there are exactly 2 integers satisfying both \\( x^2 - 6x + 5 < 0 \\) and \\( x > k \\), find the range of values of \\( k \\).",
        opts: ["\\( 2 < k \\le 3 \\)", "\\( 2 < k < 3 \\)", "\\( 2 \\le k < 3 \\)", "\\( 1 \\le k < 3 \\)"],
        ans: 2,
        trick: "該 2 個整數必為 3 與 4！檢查端點：\\( k = 2 \\) 時解為 \\( 2 < x < 5 \\)（含 3, 4，合）；\\( k = 3 \\) 時只含 4（不合）。",
        explain: "由 \\( (x - 1)(x - 5) < 0 \\) 得 \\( 1 < x < 5 \\)，其中的整數為 \\( 2, 3, 4 \\)。要使加上 \\( x > k \\) 後恰剩 2 個整數解（即 3 及 4），需 \\( 2 \\le k < 3 \\)。答案：C。"
    },
    {
        id: "ineq118", topic: "ineq", section: "B", diff: 4,
        q: "Let \\( R \\) be the feasible region bounded by \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( 3x + 2y \\le 14 \\), and \\( x + 2y \\le 9 \\). If \\( (x, y) \\) is a point in \\( R \\) where \\( x \\) and \\( y \\) are integers, find the maximum value of \\( P = 4x + 5y \\).",
        opts: ["\\( 26 \\)", "\\( 23 \\)", "\\( 22 \\)", "\\( 24 \\)"],
        ans: 3,
        trick: "5** 超級陷阱！交點 \\( (2.5, 3.25) \\) 非整數，最優整數點並非最接近的 \\( (2, 3) \\)，而是邊界上的 \\( (1, 4) \\)！",
        explain: "兩斜線交點為 \\( (2.5, 3.25) \\)，非整數點。逐一檢查各 \\( x \\) 對應可行域內最大整數 \\( y \\)：\\( (0,4) \\to 20 \\)、\\( (1,4) \\to 24 \\)、\\( (2,3) \\to 23 \\)、\\( (3,2) \\to 22 \\)、\\( (4,1) \\to 21 \\)。故整數解最大值為 \\( 24 \\)。答案：D。"
    },
    {
        id: "ineq119", topic: "ineq", section: "B", diff: 4,
        q: "Let \\( k \\) be a positive constant. If the area of the region bounded by \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( x + y \\le k \\), and \\( y \\le 4 \\) is \\( 24 \\), find the value of \\( k \\).",
        opts: ["\\( 6 \\)", "\\( 7 \\)", "\\( 10 \\)", "\\( 8 \\)"],
        ans: 3,
        trick: "若 \\( k \\le 4 \\)，三角形最大面積僅 \\( 8 < 24 \\)，故 \\( k > 4 \\)，區域為上底 \\( k - 4 \\)、下底 \\( k \\)、高 4 的梯形。",
        explain: "因若 \\( k \\le 4 \\) 面積至多為 \\( \\dfrac{4^2}{2} = 8 < 24 \\)，故必有 \\( k > 4 \\)。該區域為梯形，頂點為 \\( (0,0), (k,0), (k - 4, 4), (0,4) \\)，面積 \\( = \\dfrac{[k + (k - 4)] \\times 4}{2} = 24 \\Rightarrow 2(2k - 4) = 24 \\Rightarrow 2k - 4 = 12 \\Rightarrow k = 8 \\)。答案：D。"
    },
    {
        id: "ineq120", topic: "ineq", section: "B", diff: 4,
        q: "Let \\( a, b \\) and \\( c \\) be real constants such that the solution of \\( ax^2 + bx + c \\le 0 \\) is \\( 2 \\le x \\le 5 \\). Solve the inequality \\( cx^2 + bx + a > 0 \\).",
        opts: [
            "\\( \\dfrac{1}{5} < x < \\dfrac{1}{2} \\)",
            "\\( x < -\\dfrac{1}{2} \\text{ or } x > -\\dfrac{1}{5} \\)",
            "\\( x < \\dfrac{1}{5} \\text{ or } x > \\dfrac{1}{2} \\)",
            "\\( x < 2 \\text{ or } x > 5 \\)"
        ],
        ans: 2,
        trick: "由解集反推 \\( a > 0 \\) 且 \\( b = -7a, c = 10a \\)（倒數係數方程的兩根正是原兩根的倒數 \\( \\dfrac{1}{2}, \\dfrac{1}{5} \\)！）。",
        explain: "由 \\( ax^2 + bx + c \\le 0 \\) 的解為 \\( 2 \\le x \\le 5 \\)，知 \\( a > 0 \\) 且 \\( ax^2 + bx + c = a(x - 2)(x - 5) = a(x^2 - 7x + 10) \\)，故 \\( b = -7a, c = 10a \\)。代入 \\( cx^2 + bx + a > 0 \\) 得 \\( a(10x^2 - 7x + 1) > 0 \\)。因 \\( a > 0 \\)，即 \\( (5x - 1)(2x - 1) > 0 \\)，解得 \\( x < \\dfrac{1}{5} \\) 或 \\( x > \\dfrac{1}{2} \\)。答案：C。"
    }
);
