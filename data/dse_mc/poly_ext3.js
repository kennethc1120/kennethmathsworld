// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：多項式、餘式與因式定理、H.C.F. 與 L.C.M.
DSE_MC_BANK.push(
  {
    id: "poly89", topic: "poly", section: "A", diff: 1,
    q: "Find the remainder when \\( f(x) = 3x^{3} - 4x^{2} + 2x + 5 \\) is divided by \\( x - 1 \\).",
    opts: ["\\( 4 \\)", "\\( 6 \\)", "\\( 10 \\)", "\\( -6 \\)"],
    ans: 1,
    trick: "除以 \\( x - 1 \\) 的餘數就是各係數之和 \\( f(1) \\)。",
    explain: "\\( f(1) = 3(1)^{3} - 4(1)^{2} + 2(1) + 5 = 3 - 4 + 2 + 5 = 6 \\)。答案：B。"
  },
  {
    id: "poly90", topic: "poly", section: "A", diff: 1,
    q: "If \\( x + 2 \\) is a factor of \\( x^{3} + kx^{2} - 3x - 10 \\), find the value of \\( k \\).",
    opts: ["\\( 3 \\)", "\\( -3 \\)", "\\( 1 \\)", "\\( -1 \\)"],
    ans: 0,
    trick: "因式定理：\\( x + 2 \\) 是因式代表 \\( f(-2) = 0 \\)，注意 \\( (-2)^{3} = -8 \\) 而 \\( (-2)^{2} = +4 \\)。",
    explain: "\\( (-2)^{3} + k(-2)^{2} - 3(-2) - 10 = 0 \\Rightarrow -8 + 4k + 6 - 10 = 0 \\Rightarrow 4k = 12 \\Rightarrow k = 3 \\)。答案：A。"
  },
  {
    id: "poly91", topic: "poly", section: "A", diff: 1,
    q: "Find the remainder when \\( 9x^{2} - 6x + 7 \\) is divided by \\( 3x + 1 \\).",
    opts: ["\\( 4 \\)", "\\( 6 \\)", "\\( 8 \\)", "\\( 10 \\)"],
    ans: 3,
    trick: "令 \\( 3x + 1 = 0 \\) 得 \\( x = -\\dfrac{1}{3} \\)，代入原式時小心 \\( -6\\left(-\\dfrac{1}{3}\\right) = +2 \\)。",
    explain: "餘數 \\( = 9\\left(-\\dfrac{1}{3}\\right)^{2} - 6\\left(-\\dfrac{1}{3}\\right) + 7 = 1 + 2 + 7 = 10 \\)。答案：D。"
  },
  {
    id: "poly92", topic: "poly", section: "A", diff: 1,
    q: "Find the H.C.F. of \\( 12a^{3}b^{2}c \\), \\( 18a^{2}b^{4} \\) and \\( 30a^{4}b^{3}c^{2} \\).",
    opts: ["\\( 6a^{2}b^{2}c \\)", "\\( 6a^{4}b^{4}c^{2} \\)", "\\( 6a^{2}b^{2} \\)", "\\( 180a^{4}b^{4}c^{2} \\)"],
    ans: 2,
    trick: "H.C.F. 取共同因子的最低次方：第二項不含 \\( c \\)，故結果一定不含 \\( c \\)！",
    explain: "系數 \\( 12, 18, 30 \\) 的最大公因數為 \\( 6 \\)；\\( a \\) 的最低次為 \\( a^{2} \\)，\\( b \\) 的最低次為 \\( b^{2} \\)，\\( c \\) 非共同因式，故 H.C.F. \\( = 6a^{2}b^{2} \\)。答案：C。"
  },
  {
    id: "poly93", topic: "poly", section: "A", diff: 1,
    q: "Find the L.C.M. of \\( 4x^{2}y \\), \\( 6xy^{3}z \\) and \\( 8x^{3}z^{2} \\).",
    opts: ["\\( 24x^{3}y^{3}z^{2} \\)", "\\( 24xyz \\)", "\\( 48x^{3}y^{3}z^{2} \\)", "\\( 2x^{3}y^{3}z^{2} \\)"],
    ans: 0,
    trick: "L.C.M. 必須包含所有出現過的字母，並取各字母的最高次方。",
    explain: "系數 \\( 4, 6, 8 \\) 的最小公倍數為 \\( 24 \\)；\\( x, y, z \\) 的最高次分別為 \\( x^{3}, y^{3}, z^{2} \\)，故 L.C.M. \\( = 24x^{3}y^{3}z^{2} \\)。答案：A。"
  },
  {
    id: "poly94", topic: "poly", section: "A", diff: 1,
    q: "When a polynomial \\( f(x) \\) is divided by \\( 2x - 3 \\), the quotient is \\( x^{2} + x - 1 \\) and the remainder is \\( 4 \\). Find \\( f(2) \\).",
    opts: ["\\( 5 \\)", "\\( 13 \\)", "\\( 9 \\)", "\\( 7 \\)"],
    ans: 2,
    trick: "運用除法算式 \\( f(x) = (2x - 3)(x^{2} + x - 1) + 4 \\)，直接代 \\( x = 2 \\) 而毋須展開！",
    explain: "\\( f(x) = (2x - 3)(x^{2} + x - 1) + 4 \\)，代入 \\( x = 2 \\) 得 \\( f(2) = (4 - 3)(4 + 2 - 1) + 4 = 1 \\times 5 + 4 = 9 \\)。答案：C。"
  },
  {
    id: "poly95", topic: "poly", section: "A", diff: 1,
    q: "Find the coefficient of \\( x \\) in the expansion of \\( (3x^{2} - 2x + 5)(4x - 3) \\).",
    opts: ["\\( 14 \\)", "\\( 26 \\)", "\\( -14 \\)", "\\( -26 \\)"],
    ans: 1,
    trick: "只抽出相乘得 \\( x \\) 的兩對項：\\( (-2x)(-3) \\) 及 \\( (5)(4x) \\)。",
    explain: "展開式中 \\( x \\) 的係數為 \\( (-2)(-3) + (5)(4) = 6 + 20 = 26 \\)。答案：B。"
  },
  {
    id: "poly96", topic: "poly", section: "A", diff: 2,
    q: "Find the remainder when \\( x^{2026} - 2x^{2025} + 3x - 4 \\) is divided by \\( x + 1 \\).",
    opts: ["\\( -8 \\)", "\\( -2 \\)", "\\( 2 \\)", "\\( -4 \\)"],
    ans: 3,
    trick: "代 \\( x = -1 \\)：\\( (-1)^{\\text{偶}} = +1 \\)、\\( (-1)^{\\text{奇}} = -1 \\)，小心減負變加！",
    explain: "餘數 \\( = (-1)^{2026} - 2(-1)^{2025} + 3(-1) - 4 = 1 - 2(-1) - 3 - 4 = 1 + 2 - 3 - 4 = -4 \\)。答案：D。"
  },
  {
    id: "poly97", topic: "poly", section: "A", diff: 2,
    q: "Find the H.C.F. of \\( 3x^{2} - 12 \\), \\( x^{2} - 4x + 4 \\) and \\( 2x^{2} - 5x + 2 \\).",
    opts: ["\\( x + 2 \\)", "\\( x - 2 \\)", "\\( (x - 2)^{2} \\)", "\\( 2x - 1 \\)"],
    ans: 1,
    trick: "先將三個多項式各自因式分解，再找出三者共有的因式。",
    explain: "\\( 3x^{2} - 12 = 3(x - 2)(x + 2) \\)，\\( x^{2} - 4x + 4 = (x - 2)^{2} \\)，\\( 2x^{2} - 5x + 2 = (2x - 1)(x - 2) \\)。三者的公因式為 \\( x - 2 \\)。答案：B。"
  },
  {
    id: "poly98", topic: "poly", section: "A", diff: 2,
    q: "Find the L.C.M. of \\( x^{2} - 1 \\), \\( x^{2} + 2x + 1 \\) and \\( x^{3} - x \\).",
    opts: ["\\( x(x - 1)(x + 1)^{2} \\)", "\\( x(x - 1)(x + 1) \\)", "\\( x(x - 1)^{2}(x + 1)^{2} \\)", "\\( (x - 1)(x + 1)^{2} \\)"],
    ans: 0,
    trick: "把三式徹底因式分解，留意 \\( x^{3} - x = x(x - 1)(x + 1) \\) 包含因子 \\( x \\)。",
    explain: "\\( x^{2} - 1 = (x - 1)(x + 1) \\)，\\( x^{2} + 2x + 1 = (x + 1)^{2} \\)，\\( x^{3} - x = x(x - 1)(x + 1) \\)。取各因式最高次得 L.C.M. \\( = x(x - 1)(x + 1)^{2} \\)。答案：A。"
  },
  {
    id: "poly99", topic: "poly", section: "A", diff: 2,
    q: "Simplify \\( \\dfrac{x^{2} - 5x + 6}{x^{2} - 9} \\times \\dfrac{x^{2} + 5x + 6}{x^{2} - x - 2} \\).",
    opts: ["\\( \\dfrac{x - 2}{x + 1} \\)", "\\( \\dfrac{x + 2}{x - 1} \\)", "\\( \\dfrac{x + 2}{x + 1} \\)", "\\( \\dfrac{x + 3}{x + 1} \\)"],
    ans: 2,
    trick: "先將四個二次式全部因式分解，再上下約去相同因子。",
    explain: "原式 \\( = \\dfrac{(x - 2)(x - 3)}{(x - 3)(x + 3)} \\times \\dfrac{(x + 2)(x + 3)}{(x - 2)(x + 1)} = \\dfrac{x + 2}{x + 1} \\)。答案：C。"
  },
  {
    id: "poly100", topic: "poly", section: "A", diff: 2,
    q: "When \\( f(x) = 2x^{3} + ax^{2} + bx - 3 \\) is divided by \\( x - 1 \\), the remainder is \\( 4 \\). When \\( f(x) \\) is divided by \\( x + 1 \\), the remainder is \\( -2 \\). Find the value of \\( a \\).",
    opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)"],
    ans: 3,
    trick: "寫出 \\( f(1) \\) 與 \\( f(-1) \\) 後直接兩式相加，即可消去奇次項 \\( b \\) 秒殺 \\( a \\)！",
    explain: "\\( f(1) = 2 + a + b - 3 = 4 \\Rightarrow a + b = 5 \\)；\\( f(-1) = -2 + a - b - 3 = -2 \\Rightarrow a - b = 3 \\)。兩式相加得 \\( 2a = 8 \\Rightarrow a = 4 \\)。答案：D。"
  },
  {
    id: "poly101", topic: "poly", section: "A", diff: 2,
    q: "If \\( x^{3} - 3x^{2} + kx + 5 \\) leaves the same remainder when divided by \\( x - 3 \\) and by \\( x + 2 \\), find the value of \\( k \\).",
    opts: ["\\( 4 \\)", "\\( -4 \\)", "\\( -2 \\)", "\\( 2 \\)"],
    ans: 1,
    trick: "直接設 \\( f(3) = f(-2) \\)，兩邊的常數 \\( +5 \\) 可即時約去！",
    explain: "\\( f(3) = 27 - 27 + 3k + 5 = 3k + 5 \\)；\\( f(-2) = -8 - 12 - 2k + 5 = -2k - 15 \\)。令 \\( 3k + 5 = -2k - 15 \\Rightarrow 5k = -20 \\Rightarrow k = -4 \\)。答案：B。"
  },
  {
    id: "poly102", topic: "poly", section: "A", diff: 2,
    q: "Which of the following polynomials is divisible by \\( x + 2 \\)?",
    opts: ["\\( x^{5} - 32 \\)", "\\( x^{5} + 32 \\)", "\\( x^{6} + 64 \\)", "\\( x^{4} + 16 \\)"],
    ans: 1,
    trick: "代 \\( x = -2 \\) 檢驗哪個選項等於 \\( 0 \\)：奇次方 \\( (-2)^{5} = -32 \\)，加上 \\( 32 \\) 即為零！",
    explain: "把 \\( x = -2 \\) 代入 \\( x^{5} + 32 \\) 得 \\( (-2)^{5} + 32 = -32 + 32 = 0 \\)，故 \\( x^{5} + 32 \\) 可被 \\( x + 2 \\) 整除。答案：B。"
  },
  {
    id: "poly103", topic: "poly", section: "A", diff: 3,
    q: "When a polynomial \\( f(x) \\) is divided by \\( x - 1 \\), the remainder is \\( -5 \\). Find the remainder when \\( f(2x - 1) + 3x \\) is divided by \\( x - 1 \\).",
    opts: ["\\( -2 \\)", "\\( -8 \\)", "\\( -5 \\)", "\\( 2 \\)"],
    ans: 0,
    trick: "把 \\( x = 1 \\) 直接代入新多項式 \\( f(2x - 1) + 3x \\)，括號內剛好變成 \\( f(1) \\)！",
    explain: "由題意知 \\( f(1) = -5 \\)。所求餘數為把 \\( x = 1 \\) 代入 \\( f(2x - 1) + 3x \\)，得 \\( f(2(1) - 1) + 3(1) = f(1) + 3 = -5 + 3 = -2 \\)。答案：A。"
  },
  {
    id: "poly104", topic: "poly", section: "A", diff: 3,
    q: "Let \\( f(x) = 2x^{3} + kx^{2} - 5x + 6 \\). If \\( f(x) \\) is divisible by \\( x - 2 \\), find the remainder when \\( f(x) \\) is divided by \\( x + 2 \\).",
    opts: ["\\( 12 \\)", "\\( -6 \\)", "\\( -12 \\)", "\\( 0 \\)"],
    ans: 2,
    trick: "先由 \\( f(2) = 0 \\) 求 \\( k \\)，再代入 \\( x = -2 \\) 求餘數。",
    explain: "\\( f(2) = 16 + 4k - 10 + 6 = 0 \\Rightarrow 4k = -12 \\Rightarrow k = -3 \\)。故 \\( f(x) = 2x^{3} - 3x^{2} - 5x + 6 \\)，於是 \\( f(-2) = 2(-8) - 3(4) - 5(-2) + 6 = -16 - 12 + 10 + 6 = -12 \\)。答案：C。"
  },
  {
    id: "poly105", topic: "poly", section: "A", diff: 3,
    q: "Let \\( n \\) be a positive odd integer and \\( a \\ne 0 \\). Which of the following must be divisible by \\( x + a \\)?<br>I. \\( x^{n} + a^{n} \\)<br>II. \\( x^{n} - a^{n} \\)<br>III. \\( x^{2n} - a^{2n} \\)",
    opts: ["I only", "I and II only", "II and III only", "I and III only"],
    ans: 3,
    trick: "代 \\( x = -a \\) 並緊記 \\( n \\) 為奇數（\\( (-a)^{n} = -a^{n} \\)）而 \\( 2n \\) 為偶數（\\( (-a)^{2n} = +a^{2n} \\)）！",
    explain: "代入 \\( x = -a \\)：I 得 \\( -a^{n} + a^{n} = 0 \\)（可整除）；II 得 \\( -a^{n} - a^{n} = -2a^{n} \\ne 0 \\)（不可）；III 得 \\( (-a)^{2n} - a^{2n} = a^{2n} - a^{2n} = 0 \\)（可整除）。故 I 及 III 正確。答案：D。"
  },
  {
    id: "poly106", topic: "poly", section: "A", diff: 3,
    q: "Simplify \\( \\dfrac{3}{x^{2} - x - 6} - \\dfrac{2}{x^{2} + x - 2} \\).",
    opts: ["\\( \\dfrac{x + 3}{(x - 3)(x + 2)(x - 1)} \\)", "\\( \\dfrac{x - 9}{(x - 3)(x + 2)(x - 1)} \\)", "\\( \\dfrac{x - 3}{(x - 3)(x + 2)(x - 1)} \\)", "\\( \\dfrac{5x - 9}{(x - 3)(x + 2)(x - 1)} \\)"],
    ans: 0,
    trick: "先分解兩個分母找最小公分母（L.C.M.），通分相減時小心負負得正：\\( -2(-3) = +6 \\)。",
    explain: "原式 \\( = \\dfrac{3}{(x - 3)(x + 2)} - \\dfrac{2}{(x + 2)(x - 1)} = \\dfrac{3(x - 1) - 2(x - 3)}{(x - 3)(x + 2)(x - 1)} = \\dfrac{x + 3}{(x - 3)(x + 2)(x - 1)} \\)。答案：A。"
  },
  {
    id: "poly107", topic: "poly", section: "A", diff: 3,
    q: "When a polynomial \\( P(x) \\) is divided by \\( x - 3 \\) and \\( x + 1 \\), the remainders are \\( 7 \\) and \\( -5 \\) respectively. Find the remainder when \\( P(x) \\) is divided by \\( x^{2} - 2x - 3 \\).",
    opts: ["\\( 3x + 2 \\)", "\\( 2x + 1 \\)", "\\( 3x - 2 \\)", "\\( -3x + 16 \\)"],
    ans: 2,
    trick: "除式為二次式 \\( (x - 3)(x + 1) \\)，設餘式為 \\( ax + b \\)；也可直接把 \\( x = 3 \\) 及 \\( x = -1 \\) 代入選項秒殺！",
    explain: "因 \\( x^{2} - 2x - 3 = (x - 3)(x + 1) \\)，設餘式為 \\( R(x) = ax + b \\)。由 \\( 3a + b = 7 \\) 及 \\( -a + b = -5 \\)，相減得 \\( 4a = 12 \\Rightarrow a = 3 \\)，從而 \\( b = -2 \\)，餘式為 \\( 3x - 2 \\)。答案：C。"
  },
  {
    id: "poly108", topic: "poly", section: "A", diff: 3,
    q: "When \\( f(x) = 3x^{3} + kx^{2} - 5x + 4 \\) is divided by \\( x^{2} - 2x + 1 \\), the remainder is \\( 2x - 1 \\). Find the value of \\( k \\).",
    opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( -2 \\)", "\\( -1 \\)"],
    ans: 3,
    trick: "注意到 \\( x^{2} - 2x + 1 = (x - 1)^{2} \\)，直接令 \\( x = 1 \\)，得 \\( f(1) = R(1) \\) 一秒求 \\( k \\)！",
    explain: "因 \\( f(x) = (x - 1)^{2}Q(x) + 2x - 1 \\)，代入 \\( x = 1 \\) 得 \\( 3(1) + k(1) - 5(1) + 4 = 2(1) - 1 \\Rightarrow k + 2 = 1 \\Rightarrow k = -1 \\)。答案：D。"
  },
  {
    id: "poly109", topic: "poly", section: "B", diff: 3,
    q: "The H.C.F. and L.C.M. of two monic polynomials \\( P(x) \\) and \\( Q(x) \\) are \\( x - 2 \\) and \\( (x - 2)^{2}(x + 1)(x - 3) \\) respectively. If \\( P(x) = (x - 2)^{2}(x + 1) \\), find \\( Q(x) \\).",
    opts: ["\\( x^{2} - 4x + 3 \\)", "\\( x^{2} - 5x + 6 \\)", "\\( x^{2} - x - 6 \\)", "\\( x^{2} - 2x - 3 \\)"],
    ans: 1,
    trick: "利用恆等關係 \\( P(x) \\cdot Q(x) = \\text{H.C.F.} \\times \\text{L.C.M.} \\)，約去 \\( P(x) \\) 即得 \\( Q(x) \\)。",
    explain: "\\( Q(x) = \\dfrac{(x - 2) \\cdot (x - 2)^{2}(x + 1)(x - 3)}{(x - 2)^{2}(x + 1)} = (x - 2)(x - 3) = x^{2} - 5x + 6 \\)。答案：B。"
  },
  {
    id: "poly110", topic: "poly", section: "B", diff: 3,
    q: "Let \\( f(x) = x^{3} - 4x^{2} + x + 6 \\). Which of the following statements about \\( f(x) \\) are true?<br>I. \\( x + 1 \\) is a factor of \\( f(x) \\).<br>II. All roots of \\( f(x) = 0 \\) are integers.<br>III. When \\( f(x) \\) is divided by \\( x - 4 \\), the remainder is \\( 10 \\).",
    opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
    ans: 3,
    trick: "驗出 \\( f(-1) = 0 \\) 後做長除法把三次式徹底分解，即可一次過判斷 II 與 III！",
    explain: "\\( f(-1) = -1 - 4 - 1 + 6 = 0 \\)（I 正確）。分解得 \\( f(x) = (x + 1)(x^{2} - 5x + 6) = (x + 1)(x - 2)(x - 3) \\)，根為 \\( -1, 2, 3 \\) 均為整數（II 正確）。\\( f(4) = 5 \\times 2 \\times 1 = 10 \\)（III 正確）。答案：D。"
  },
  {
    id: "poly111", topic: "poly", section: "B", diff: 3,
    q: "If \\( 2x^{3} + ax^{2} + bx - 6 \\) is divisible by \\( 2x^{2} - x - 3 \\), find the value of \\( a - b \\).",
    opts: ["\\( 8 \\)", "\\( -2 \\)", "\\( 2 \\)", "\\( -8 \\)"],
    ans: 0,
    trick: "比較首項 \\( 2x^{3} \\div 2x^{2} = x \\) 與常數項 \\( (-6) \\div (-3) = +2 \\)，直接寫出商式為 \\( x + 2 \\) 展開秒殺！",
    explain: "商式必為 \\( x + 2 \\)，故 \\( (2x^{2} - x - 3)(x + 2) = 2x^{3} + 3x^{2} - 5x - 6 \\)。比較係數得 \\( a = 3,\\; b = -5 \\)，因此 \\( a - b = 3 - (-5) = 8 \\)。答案：A。"
  },
  {
    id: "poly112", topic: "poly", section: "B", diff: 3,
    q: "When a polynomial \\( f(x) \\) is divided by \\( 3x - 2 \\), the remainder is \\( 5 \\). When \\( f(x) \\) is divided by \\( x + 1 \\), the remainder is \\( -5 \\). Find the remainder when \\( f(x) \\) is divided by \\( 3x^{2} + x - 2 \\).",
    opts: ["\\( 6x - 1 \\)", "\\( 3x + 3 \\)", "\\( 6x + 1 \\)", "\\( 5x + 1 \\)"],
    ans: 2,
    trick: "因 \\( 3x^{2} + x - 2 = (3x - 2)(x + 1) \\)，代入 \\( x = \\dfrac{2}{3} \\) 得 \\( 5 \\) 且代入 \\( x = -1 \\) 得 \\( -5 \\) 即可直接驗選項！",
    explain: "設餘式為 \\( ax + b \\)，由 \\( \\dfrac{2}{3}a + b = 5 \\) 及 \\( -a + b = -5 \\)，相減得 \\( \\dfrac{5}{3}a = 10 \\Rightarrow a = 6 \\)，從而 \\( b = 1 \\)，故餘式為 \\( 6x + 1 \\)。答案：C。"
  },
  {
    id: "poly113", topic: "poly", section: "B", diff: 3,
    q: "Simplify \\( \\dfrac{x^{3} - 8}{x^{2} - 4} \\div \\dfrac{x^{2} + 2x + 4}{x^{2} + 4x + 4} \\).",
    opts: ["\\( x - 2 \\)", "\\( x + 2 \\)", "\\( \\dfrac{x + 2}{x - 2} \\)", "\\( \\dfrac{1}{x + 2} \\)"],
    ans: 1,
    trick: "套用立方差公式 \\( x^{3} - 8 = (x - 2)(x^{2} + 2x + 4) \\)，除號轉乘並倒數後大部分因子會整齊約消。",
    explain: "原式 \\( = \\dfrac{(x - 2)(x^{2} + 2x + 4)}{(x - 2)(x + 2)} \\times \\dfrac{(x + 2)^{2}}{x^{2} + 2x + 4} = x + 2 \\)。答案：B。"
  },
  {
    id: "poly114", topic: "poly", section: "B", diff: 3,
    q: "If the H.C.F. of \\( x^{2} + px - 12 \\) and \\( x^{2} + 2x + q \\) is \\( x + 4 \\), find the value of \\( p + q \\).",
    opts: ["\\( -9 \\)", "\\( 7 \\)", "\\( -7 \\)", "\\( 9 \\)"],
    ans: 2,
    trick: "\\( x + 4 \\) 是兩者的公因式，即把 \\( x = -4 \\) 代入兩個二次式都必須等於 \\( 0 \\)。",
    explain: "代入 \\( x = -4 \\)：\\( 16 - 4p - 12 = 0 \\Rightarrow p = 1 \\)；\\( 16 - 8 + q = 0 \\Rightarrow q = -8 \\)。故 \\( p + q = 1 + (-8) = -7 \\)。答案：C。"
  },
  {
    id: "poly115", topic: "poly", section: "B", diff: 4,
    q: "Find the remainder when \\( x^{8} - 256 \\) is divided by \\( x^{2} - 3x + 2 \\).",
    opts: ["\\( 255x - 510 \\)", "\\( 255x + 510 \\)", "\\( 256x - 512 \\)", "\\( -255x + 510 \\)"],
    ans: 0,
    trick: "5** 速算：除式為 \\( (x - 1)(x - 2) \\)，而 \\( x = 2 \\) 令 \\( 2^{8} - 256 = 0 \\)，故餘式必含因子 \\( (x - 2) \\)！",
    explain: "設 \\( x^{8} - 256 = (x - 1)(x - 2)Q(x) + ax + b \\)。代 \\( x = 2 \\) 得 \\( 2a + b = 0 \\)；代 \\( x = 1 \\) 得 \\( a + b = 1 - 256 = -255 \\)。解得 \\( a = 255,\\; b = -510 \\)，餘式為 \\( 255x - 510 \\)。答案：A。"
  },
  {
    id: "poly116", topic: "poly", section: "B", diff: 4,
    q: "Let \\( f(x) \\) be a cubic polynomial with leading coefficient \\( 1 \\). If \\( f(1) = 1 \\), \\( f(2) = 4 \\) and \\( f(3) = 9 \\), find \\( f(5) \\).",
    opts: ["\\( 25 \\)", "\\( 31 \\)", "\\( 43 \\)", "\\( 49 \\)"],
    ans: 3,
    trick: "5** 構造法神技：觀察到 \\( f(k) = k^{2} \\)，設 \\( g(x) = f(x) - x^{2} \\)，則 \\( 1, 2, 3 \\) 全是 \\( g(x) \\) 的根！",
    explain: "設 \\( g(x) = f(x) - x^{2} \\)，則 \\( g(x) \\) 為首項係數 \\( 1 \\) 的三次多項式且 \\( g(1) = g(2) = g(3) = 0 \\)，故 \\( f(x) = (x - 1)(x - 2)(x - 3) + x^{2} \\)。因此 \\( f(5) = 4 \\times 3 \\times 2 + 5^{2} = 24 + 25 = 49 \\)。答案：D。"
  },
  {
    id: "poly117", topic: "poly", section: "B", diff: 4,
    q: "Let \\( f(x) \\) be a polynomial. When \\( f(x) \\) is divided by \\( x - 2 \\), the remainder is \\( 3 \\). Let \\( g(x) = (x - 1)f(x) - 3 \\). Which of the following must be true?<br>I. \\( g(x) \\) is divisible by \\( x - 2 \\).<br>II. When \\( g(x) \\) is divided by \\( x - 1 \\), the remainder is \\( -3 \\).<br>III. When \\( f(x)g(x) \\) is divided by \\( x - 2 \\), the remainder is \\( 9 \\).",
    opts: ["I only", "I and II only", "II and III only", "I, II and III"],
    ans: 1,
    trick: "把已知 \\( f(2) = 3 \\) 逐一代入 \\( g(2) \\)、\\( g(1) \\) 及 \\( f(2)g(2) \\)，切勿把 III 誤當成 \\( f(2) \\times 3 \\)！",
    explain: "已知 \\( f(2) = 3 \\)。I：\\( g(2) = (2 - 1)f(2) - 3 = 3 - 3 = 0 \\)（正確）；II：\\( g(1) = 0 \\cdot f(1) - 3 = -3 \\)（正確）；III：\\( f(2)g(2) = 3 \\times 0 = 0 \\ne 9 \\)（錯誤）。答案：B。"
  },
  {
    id: "poly118", topic: "poly", section: "B", diff: 4,
    q: "If \\( (x - 1)^{2} \\) is a factor of \\( x^{4} + ax^{2} + bx + 2 \\), find the value of \\( a - b \\).",
    opts: ["\\( 1 \\)", "\\( -1 \\)", "\\( 3 \\)", "\\( -3 \\)"],
    ans: 0,
    trick: "5** 重因式代換技：令 \\( x = t + 1 \\)，則展開式中常數項與 \\( t \\) 的係數必須同時為 \\( 0 \\)！",
    explain: "令 \\( x = t + 1 \\)，則 \\( (t + 1)^{4} + a(t + 1)^{2} + b(t + 1) + 2 \\) 能被 \\( t^{2} \\) 整除。常數項：\\( 1 + a + b + 2 = 0 \\Rightarrow a + b = -3 \\)；\\( t \\) 係數：\\( 4 + 2a + b = 0 \\Rightarrow 2a + b = -4 \\)。兩式相減得 \\( a = -1 \\)，故 \\( b = -2 \\)，\\( a - b = -1 - (-2) = 1 \\)。答案：A。"
  },
  {
    id: "poly119", topic: "poly", section: "B", diff: 4,
    q: "When a polynomial \\( P(x) \\) is divided by \\( (x - 1)(x - 2) \\), the remainder is \\( 2x + 3 \\). When \\( P(x) \\) is divided by \\( x - 3 \\), the remainder is \\( 15 \\). Find the remainder when \\( P(x) \\) is divided by \\( (x - 1)(x - 2)(x - 3) \\).",
    opts: ["\\( 3x^{2} - 9x + 11 \\)", "\\( 2x^{2} - 4x + 7 \\)", "\\( 3x^{2} - 7x + 9 \\)", "\\( 3x^{2} - 7x + 3 \\)"],
    ans: 2,
    trick: "5** 階梯設餘式法：直接設餘式為 \\( k(x - 1)(x - 2) + 2x + 3 \\)，只需代 \\( x = 3 \\) 一步求 \\( k \\)！",
    explain: "設 \\( P(x) = (x - 1)(x - 2)(x - 3)Q(x) + k(x - 1)(x - 2) + 2x + 3 \\)。代入 \\( x = 3 \\)：\\( P(3) = k(2)(1) + 9 = 15 \\Rightarrow k = 3 \\)。餘式 \\( = 3(x^{2} - 3x + 2) + 2x + 3 = 3x^{2} - 7x + 9 \\)。答案：C。"
  },
  {
    id: "poly120", topic: "poly", section: "B", diff: 4,
    q: "Find the remainder when \\( x^{2025} + x^{2024} + x^{2023} + 5x^{2} - 2x + 4 \\) is divided by \\( x^{2} + x + 1 \\).",
    opts: ["\\( 7x + 1 \\)", "\\( -7x + 1 \\)", "\\( -2x + 4 \\)", "\\( -7x - 1 \\)"],
    ans: 3,
    trick: "5** 抽公因式秒殺：前三項剛好等於 \\( x^{2023}(x^{2} + x + 1) \\)，可直接消去，只餘下 \\( 5x^{2} - 2x + 4 \\)！",
    explain: "原式 \\( = x^{2023}(x^{2} + x + 1) + 5(x^{2} + x + 1) - 7x - 1 = (x^{2023} + 5)(x^{2} + x + 1) + (-7x - 1) \\)，故餘式為 \\( -7x - 1 \\)。答案：D。"
  }
);
