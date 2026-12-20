// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：等差與等比數列
DSE_MC_BANK.push(
  {
    id: "seq89", topic: "seq", section: "A", diff: 1,
    q: "In a sequence of patterns, the 1st pattern consists of \\( 5 \\) dots. For any positive integer \\( n \\), the \\( (n+1) \\)th pattern is formed by adding \\( (3n + 1) \\) dots to the \\( n \\)th pattern. Find the number of dots in the 7th pattern.",
    opts: ["\\( 55 \\)", "\\( 69 \\)", "\\( 74 \\)", "\\( 96 \\)"],
    ans: 2,
    trick: "逐項加上增量 \\( 4, 7, 10, 13, 16, 19 \\)，直接列舉首 7 項最穩陣。",
    explain: "\\( a_1 = 5 \\)，\\( a_2 = 5 + 4 = 9 \\)，\\( a_3 = 9 + 7 = 16 \\)，\\( a_4 = 16 + 10 = 26 \\)，\\( a_5 = 26 + 13 = 39 \\)，\\( a_6 = 39 + 16 = 55 \\)，\\( a_7 = 55 + 19 = 74 \\)。答案：C。"
  },
  {
    id: "seq90", topic: "seq", section: "A", diff: 1,
    q: "Let \\( a_n \\) be the \\( n \\)th term of a sequence. If \\( a_1 = 3 \\), \\( a_2 = 7 \\) and \\( a_{n+2} = a_{n+1} + 2a_n \\) for any positive integer \\( n \\), find \\( a_5 \\).",
    opts: ["\\( 53 \\)", "\\( 47 \\)", "\\( 67 \\)", "\\( 41 \\)"],
    ans: 0,
    trick: "順序代入 \\( n = 1, 2, 3 \\) 逐一求出 \\( a_3, a_4, a_5 \\)。",
    explain: "\\( a_3 = 7 + 2(3) = 13 \\)；\\( a_4 = 13 + 2(7) = 27 \\)；\\( a_5 = 27 + 2(13) = 53 \\)。答案：A。"
  },
  {
    id: "seq91", topic: "seq", section: "A", diff: 1,
    q: "The \\( n \\)th term of a sequence is \\( T(n) = (-1)^n (2n - 3) \\). Find the 6th term of the sequence.",
    opts: ["\\( -9 \\)", "\\( -15 \\)", "\\( 15 \\)", "\\( 9 \\)"],
    ans: 3,
    trick: "將 \\( n = 6 \\) 直接代入通項，注意 \\( (-1)^6 = +1 \\)。",
    explain: "\\( T(6) = (-1)^6 (2 \\times 6 - 3) = 1 \\times 9 = 9 \\)。答案：D。"
  },
  {
    id: "seq92", topic: "seq", section: "A", diff: 1,
    q: "In an arithmetic sequence, the 4th term is \\( 23 \\) and the 10th term is \\( 5 \\). Find the 1st term of the sequence.",
    opts: ["\\( 29 \\)", "\\( 32 \\)", "\\( 35 \\)", "\\( 14 \\)"],
    ans: 1,
    trick: "先求公差 \\( d = \\dfrac{T_{10} - T_4}{10 - 4} = -3 \\)，再由 \\( T_4 \\) 倒推首項。",
    explain: "\\( d = \\dfrac{5 - 23}{10 - 4} = -3 \\)。故首項 \\( a = T_4 - 3d = 23 - 3(-3) = 32 \\)。答案：B。"
  },
  {
    id: "seq93", topic: "seq", section: "A", diff: 1,
    q: "In a geometric sequence, the 2nd term is \\( -6 \\) and the 5th term is \\( 48 \\). Find the 4th term of the sequence.",
    opts: ["\\( 24 \\)", "\\( -12 \\)", "\\( -24 \\)", "\\( -36 \\)"],
    ans: 2,
    trick: "\\( r^3 = \\dfrac{T_5}{T_2} = -8 \\Rightarrow r = -2 \\)，再用 \\( T_4 = \\dfrac{T_5}{r} \\) 秒殺。",
    explain: "\\( r^3 = \\dfrac{48}{-6} = -8 \\Rightarrow r = -2 \\)。因此 \\( T_4 = \\dfrac{48}{-2} = -24 \\)。答案：C。"
  },
  {
    id: "seq94", topic: "seq", section: "A", diff: 1,
    q: "Find the sum of the first \\( 15 \\) terms of the arithmetic sequence \\( -11, -7, -3, \\ldots \\).",
    opts: ["\\( 255 \\)", "\\( 240 \\)", "\\( 270 \\)", "\\( 285 \\)"],
    ans: 0,
    trick: "首項 \\( a = -11 \\)、公差 \\( d = 4 \\)，直接代入 \\( S_n = \\dfrac{n}{2}[2a + (n-1)d] \\)。",
    explain: "\\( S_{15} = \\dfrac{15}{2}[2(-11) + (15 - 1)(4)] = \\dfrac{15}{2}(-22 + 56) = \\dfrac{15}{2}(34) = 255 \\)。答案：A。"
  },
  {
    id: "seq95", topic: "seq", section: "A", diff: 1,
    q: "Find the sum to infinity of the geometric sequence \\( 20, -12, 7.2, \\ldots \\).",
    opts: ["\\( 50 \\)", "\\( 16 \\)", "\\( \\dfrac{25}{4} \\)", "\\( \\dfrac{25}{2} \\)"],
    ans: 3,
    trick: "注意公比為負數 \\( r = -\\dfrac{3}{5} \\)，代 \\( S_\\infty = \\dfrac{a}{1 - r} \\) 時分母變加號。",
    explain: "公比 \\( r = \\dfrac{-12}{20} = -\\dfrac{3}{5} \\)。因 \\( |r| < 1 \\)，故 \\( S_\\infty = \\dfrac{20}{1 - (-\\frac{3}{5})} = \\dfrac{20}{\\frac{8}{5}} = \\dfrac{25}{2} \\)。答案：D。"
  },
  {
    id: "seq96", topic: "seq", section: "A", diff: 2,
    q: "Consider the arithmetic sequence \\( 85, 79, 73, \\ldots \\). Find the smallest positive integer \\( n \\) such that the \\( n \\)th term of the sequence is negative.",
    opts: ["\\( 15 \\)", "\\( 16 \\)", "\\( 14 \\)", "\\( 17 \\)"],
    ans: 1,
    trick: "寫出通項 \\( T(n) = 91 - 6n < 0 \\)，解不等式取最小整數。",
    explain: "\\( a = 85 \\)、\\( d = -6 \\)，故 \\( T(n) = 85 + (n-1)(-6) = 91 - 6n \\)。設 \\( 91 - 6n < 0 \\Rightarrow n > \\dfrac{91}{6} \\approx 15.17 \\)，故最小正整數 \\( n = 16 \\)。答案：B。"
  },
  {
    id: "seq97", topic: "seq", section: "A", diff: 2,
    q: "Let \\( a_n \\) be the \\( n \\)th term of a sequence. If \\( a_2 = 4 \\), \\( a_4 = 26 \\) and \\( a_{n+2} = 2a_{n+1} + a_n \\) for any positive integer \\( n \\), find \\( a_1 \\).",
    opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( 3 \\)", "\\( 5 \\)"],
    ans: 2,
    trick: "用 \\( a_1 \\) 表達 \\( a_3 = 2a_2 + a_1 \\)，再代入 \\( a_4 = 2a_3 + a_2 \\) 解一次方程。",
    explain: "\\( a_3 = 2(4) + a_1 = 8 + a_1 \\)。代入 \\( a_4 = 2a_3 + a_2 \\) 得 \\( 26 = 2(8 + a_1) + 4 = 20 + 2a_1 \\Rightarrow 2a_1 = 6 \\Rightarrow a_1 = 3 \\)。答案：C。"
  },
  {
    id: "seq98", topic: "seq", section: "A", diff: 2,
    q: "The sum of the first \\( n \\) terms of a sequence is \\( 2n^2 + 5n \\). Which of the following is/are true?<br>I. The 1st term of the sequence is \\( 7 \\).<br>II. The sequence is an arithmetic sequence with common difference \\( 4 \\).<br>III. The 8th term of the sequence is \\( 37 \\).",
    opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
    ans: 0,
    trick: "記住口訣：若 \\( S_n = An^2 + Bn \\)，則必為等差數列且公差 \\( d = 2A \\)，再用 \\( T_n = S_n - S_{n-1} \\) 驗算。",
    explain: "\\( T_1 = S_1 = 2(1)^2 + 5(1) = 7 \\)，故 I 正確。\\( T_n = S_n - S_{n-1} = (2n^2 + 5n) - [2(n-1)^2 + 5(n-1)] = 4n + 3 \\)，公差為 \\( 4 \\)，故 II 正確。\\( T_8 = 4(8) + 3 = 35 \\ne 37 \\)，故 III 錯誤。答案：A。"
  },
  {
    id: "seq99", topic: "seq", section: "A", diff: 2,
    q: "If \\( k + 1 \\), \\( 2k - 1 \\) and \\( 3k + 1 \\) are three consecutive terms of a geometric sequence, where \\( k \\ne 0 \\), find \\( k \\).",
    opts: ["\\( 2 \\)", "\\( 4 \\)", "\\( 6 \\)", "\\( 8 \\)"],
    ans: 3,
    trick: "利用等比中項性質 \\( (\\text{中項})^2 = \\text{首項} \\times \\text{尾項} \\)，常數項互消直接抽 \\( k \\)。",
    explain: "\\( (2k - 1)^2 = (k + 1)(3k + 1) \\Rightarrow 4k^2 - 4k + 1 = 3k^2 + 4k + 1 \\Rightarrow k^2 - 8k = 0 \\Rightarrow k(k - 8) = 0 \\)。因 \\( k \\ne 0 \\)，故 \\( k = 8 \\)。答案：D。"
  },
  {
    id: "seq100", topic: "seq", section: "A", diff: 2,
    q: "Find the sum of all integers between \\( 1 \\) and \\( 100 \\) that leave a remainder of \\( 2 \\) when divided by \\( 5 \\).",
    opts: ["\\( 950 \\)", "\\( 990 \\)", "\\( 1010 \\)", "\\( 1040 \\)"],
    ans: 1,
    trick: "首項 \\( 2 \\)、尾項 \\( 97 \\)、公差 \\( 5 \\)，項數 \\( n = \\dfrac{97 - 2}{5} + 1 = 20 \\)（切勿漏加 1）。",
    explain: "符合條件的數列為 \\( 2, 7, 12, \\ldots, 97 \\)，共有 \\( \\dfrac{97 - 2}{5} + 1 = 20 \\) 項。總和 \\( = \\dfrac{20}{2}(2 + 97) = 990 \\)。答案：B。"
  },
  {
    id: "seq101", topic: "seq", section: "A", diff: 2,
    q: "In a sequence of figures, the 1st figure consists of \\( 4 \\) dots. For any positive integer \\( n \\), the \\( (n+1) \\)th figure is formed by adding \\( 5 \\) dots to the \\( n \\)th figure. If the \\( k \\)th figure consists of \\( 119 \\) dots, find \\( k \\).",
    opts: ["\\( 22 \\)", "\\( 23 \\)", "\\( 24 \\)", "\\( 25 \\)"],
    ans: 2,
    trick: "此為首項 \\( 4 \\)、公差 \\( 5 \\) 的等差數列，解 \\( 4 + 5(k-1) = 119 \\)。",
    explain: "第 \\( k \\) 個圖案的點子數為 \\( 4 + 5(k - 1) = 119 \\Rightarrow 5(k - 1) = 115 \\Rightarrow k - 1 = 23 \\Rightarrow k = 24 \\)。答案：C。"
  },
  {
    id: "seq102", topic: "seq", section: "A", diff: 2,
    q: "Find the sum of the first \\( 7 \\) terms of the geometric sequence \\( 3, -6, 12, -24, \\ldots \\).",
    opts: ["\\( 129 \\)", "\\( -129 \\)", "\\( 127 \\)", "\\( 387 \\)"],
    ans: 0,
    trick: "公比 \\( r = -2 \\)，注意 \\( (-2)^7 = -128 \\)，且分母 \\( 1 - (-2) = 3 \\) 剛好與首項約去。",
    explain: "\\( S_7 = \\dfrac{3[1 - (-2)^7]}{1 - (-2)} = \\dfrac{3[1 - (-128)]}{3} = 129 \\)。答案：A。"
  },
  {
    id: "seq103", topic: "seq", section: "A", diff: 3,
    q: "Consider the arithmetic sequence \\( 52, 47, 42, \\ldots \\). Find the greatest value of the sum of the first \\( n \\) terms of the sequence.",
    opts: ["\\( 294 \\)", "\\( 295 \\)", "\\( 296 \\)", "\\( 297 \\)"],
    ans: 3,
    trick: "首 \\( n \\) 項和最大必出現在最後一個正項，先找 \\( T(n) > 0 \\) 的最大整數 \\( n \\)。",
    explain: "\\( T(n) = 52 + (n-1)(-5) = 57 - 5n \\)。由 \\( 57 - 5n > 0 \\) 得 \\( n < 11.4 \\)，故首 \\( 11 \\) 項皆為正數，且 \\( T(11) = 2 \\)。最大值 \\( S_{11} = \\dfrac{11}{2}(52 + 2) = 297 \\)。答案：D。"
  },
  {
    id: "seq104", topic: "seq", section: "A", diff: 3,
    q: "Consider the arithmetic sequence \\( 43, 39, 35, \\ldots \\). Find the least positive integer \\( n \\) such that the sum of the first \\( n \\) terms of the sequence is negative.",
    opts: ["\\( 22 \\)", "\\( 23 \\)", "\\( 24 \\)", "\\( 12 \\)"],
    ans: 1,
    trick: "解 \\( S_n = n(45 - 2n) < 0 \\)，因 \\( n > 0 \\)，直接解 \\( 45 - 2n < 0 \\) 即可。",
    explain: "\\( S_n = \\dfrac{n}{2}[2(43) + (n - 1)(-4)] = n(45 - 2n) \\)。設 \\( n(45 - 2n) < 0 \\)，因 \\( n > 0 \\) 得 \\( 2n > 45 \\Rightarrow n > 22.5 \\)，故最小正整數 \\( n = 23 \\)。答案：B。"
  },
  {
    id: "seq105", topic: "seq", section: "A", diff: 3,
    q: "In an arithmetic sequence, the sum of the 2nd term and the 5th term is \\( 26 \\), while the sum of the 3rd term and the 7th term is \\( 38 \\). Find the sum of the first \\( 10 \\) terms of the sequence.",
    opts: ["\\( 190 \\)", "\\( 200 \\)", "\\( 210 \\)", "\\( 220 \\)"],
    ans: 2,
    trick: "兩式相減即時消去 \\( 2a \\) 求出 \\( 3d = 12 \\Rightarrow d = 4 \\)，再求 \\( S_{10} \\)。",
    explain: "\\( T_2 + T_5 = 2a + 5d = 26 \\) 及 \\( T_3 + T_7 = 2a + 8d = 38 \\)。兩式相減得 \\( 3d = 12 \\Rightarrow d = 4 \\)，代回得 \\( 2a = 6 \\)。故 \\( S_{10} = \\dfrac{10}{2}(2a + 9d) = 5(6 + 36) = 210 \\)。答案：C。"
  },
  {
    id: "seq106", topic: "seq", section: "A", diff: 3,
    q: "A ball is dropped vertically from a height of \\( 16\\text{ m} \\) onto a horizontal floor. Each time it hits the floor, it rebounds to \\( \\dfrac{3}{4} \\) of its previous height. Find the total distance travelled by the ball before it comes to rest.",
    opts: ["\\( 112\\text{ m} \\)", "\\( 64\\text{ m} \\)", "\\( 96\\text{ m} \\)", "\\( 128\\text{ m} \\)"],
    ans: 0,
    trick: "彈球總路程 \\( = h + 2 \\times \\dfrac{hr}{1 - r} \\)，記住首次下落只計一次，其後每次彈起加下落計兩次。",
    explain: "總路程 \\( = 16 + 2(12 + 9 + \\ldots) = 16 + 2 \\times \\dfrac{12}{1 - \\frac{3}{4}} = 16 + 2(48) = 112\\text{ m} \\)。答案：A。"
  },
  {
    id: "seq107", topic: "seq", section: "A", diff: 3,
    q: "Three positive geometric means are inserted between \\( 3 \\) and \\( 243 \\). Find the sum of these three geometric means.",
    opts: ["\\( 108 \\)", "\\( 120 \\)", "\\( 363 \\)", "\\( 117 \\)"],
    ans: 3,
    trick: "插入 3 個數後共 5 項，故 \\( 3r^4 = 243 \\Rightarrow r = 3 \\)，切勿把首尾兩項計入總和。",
    explain: "設該 5 項為 \\( 3, 3r, 3r^2, 3r^3, 243 \\)，則 \\( 3r^4 = 243 \\Rightarrow r^4 = 81 \\Rightarrow r = 3 \\)（因全為正數）。三個等比中項為 \\( 9, 27, 81 \\)，其和 \\( = 9 + 27 + 81 = 117 \\)。答案：D。"
  },
  {
    id: "seq108", topic: "seq", section: "A", diff: 3,
    q: "Find the sum of all integers from \\( 1 \\) to \\( 100 \\) inclusive that are not divisible by \\( 3 \\).",
    opts: ["\\( 3317 \\)", "\\( 3367 \\)", "\\( 3383 \\)", "\\( 3400 \\)"],
    ans: 1,
    trick: "用「全部整數和」減去「3 的倍數和」，兩者均用等差求和公式計最快。",
    explain: "\\( 1 \\) 至 \\( 100 \\) 的總和 \\( = \\dfrac{100(1 + 100)}{2} = 5050 \\)。其中 \\( 3 \\) 的倍數為 \\( 3, 6, \\ldots, 99 \\)，共 \\( 33 \\) 項，總和 \\( = \\dfrac{33(3 + 99)}{2} = 1683 \\)。所求總和 \\( = 5050 - 1683 = 3367 \\)。答案：B。"
  },
  {
    id: "seq109", topic: "seq", section: "B", diff: 3,
    q: "Let \\( a_n \\) be the \\( n \\)th term of a geometric sequence of positive terms with common ratio \\( r \\ne 1 \\). Which of the following must be arithmetic sequences?<br>I. \\( \\log a_1, \\log a_2, \\log a_3, \\ldots \\)<br>II. \\( \\log(a_1^2), \\log(a_2^2), \\log(a_3^2), \\ldots \\)<br>III. \\( \\log(a_1 + 1), \\log(a_2 + 1), \\log(a_3 + 1), \\ldots \\)",
    opts: ["I only", "II only", "I and II only", "I, II and III"],
    ans: 2,
    trick: "等比取 \\( \\log \\) 必變等差；但真數先加常數再取 \\( \\log \\) 會破壞固定公差。",
    explain: "I：\\( \\log a_{n+1} - \\log a_n = \\log\\dfrac{a_{n+1}}{a_n} = \\log r \\)（常數），正確。II：\\( \\log(a_{n+1}^2) - \\log(a_n^2) = 2\\log r \\)（常數），正確。III：取 \\( a_n = 2^n \\)，得 \\( \\log 3, \\log 5, \\log 9 \\)，因 \\( \\log 5 - \\log 3 = \\log\\dfrac{5}{3} \\ne \\log\\dfrac{9}{5} = \\log 9 - \\log 5 \\)，錯誤。答案：C。"
  },
  {
    id: "seq110", topic: "seq", section: "B", diff: 3,
    q: "If \\( x_1, x_2, x_3, \\ldots \\) is an arithmetic sequence with non-zero common difference \\( d \\), which of the following must be geometric sequences?<br>I. \\( 2^{x_1}, 2^{x_2}, 2^{x_3}, \\ldots \\)<br>II. \\( 3^{-x_1}, 3^{-x_2}, 3^{-x_3}, \\ldots \\)<br>III. \\( x_1^2, x_2^2, x_3^2, \\ldots \\)",
    opts: ["I and II only", "I only", "II and III only", "I, II and III"],
    ans: 0,
    trick: "等差放在指數位置（\\( k^{a x_n + b} \\)）必變等比；等差平方則既非等差亦非等比。",
    explain: "I：相鄰兩項之比為 \\( \\dfrac{2^{x_{n+1}}}{2^{x_n}} = 2^{x_{n+1}-x_n} = 2^d \\)（常數），正確。II：相鄰兩項之比為 \\( \\dfrac{3^{-x_{n+1}}}{3^{-x_n}} = 3^{-d} \\)（常數），正確。III：取 \\( 1, 2, 3 \\)，平方後為 \\( 1, 4, 9 \\)，非等比數列，錯誤。答案：A。"
  },
  {
    id: "seq111", topic: "seq", section: "B", diff: 3,
    q: "In a geometric sequence of positive terms, the sum of the first \\( 2 \\) terms is \\( 15 \\) and the sum of the first \\( 4 \\) terms is \\( 75 \\). Find the 1st term of the sequence.",
    opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 5 \\)"],
    ans: 3,
    trick: "利用因式分解 \\( \\dfrac{S_4}{S_2} = \\dfrac{1 - r^4}{1 - r^2} = 1 + r^2 \\)，即時求出 \\( r \\)。",
    explain: "\\( S_2 = a(1 + r) = 15 \\)，\\( S_4 = a(1 + r)(1 + r^2) = 75 \\)。兩式相除得 \\( 1 + r^2 = 5 \\Rightarrow r^2 = 4 \\)。因各項皆正，故 \\( r = 2 \\)，代回得 \\( a(1 + 2) = 15 \\Rightarrow a = 5 \\)。答案：D。"
  },
  {
    id: "seq112", topic: "seq", section: "B", diff: 3,
    q: "In a geometric sequence, the 2nd term is \\( -12 \\) and the sum to infinity is \\( 16 \\). Find the common ratio of the sequence.",
    opts: ["\\( -\\dfrac{1}{4} \\)", "\\( -\\dfrac{1}{2} \\)", "\\( \\dfrac{1}{2} \\)", "\\( -\\dfrac{3}{4} \\)"],
    ans: 1,
    trick: "聯立 \\( ar = -12 \\) 與 \\( \\dfrac{a}{1-r} = 16 \\)，解二次方程後緊記捨去 \\( |r| \\ge 1 \\) 的根。",
    explain: "由 \\( \\dfrac{a}{1 - r} = 16 \\) 得 \\( a = 16(1 - r) \\)。代入 \\( ar = -12 \\) 得 \\( 16r(1 - r) = -12 \\Rightarrow 4r^2 - 4r - 3 = 0 \\Rightarrow (2r - 3)(2r + 1) = 0 \\)。故 \\( r = \\dfrac{3}{2} \\)（捨去，因 \\( |r| < 1 \\)）或 \\( r = -\\dfrac{1}{2} \\)。答案：B。"
  },
  {
    id: "seq113", topic: "seq", section: "B", diff: 3,
    q: "At the beginning of each year, Peter deposits \\( \\$10\\,000 \\) into a bank account that pays interest at \\( 5\\% \\) per annum compounded yearly. Find the total amount in the account at the end of the 10th year, correct to the nearest dollar.",
    opts: ["\\( \\$125\\,779 \\)", "\\( \\$128\\,008 \\)", "\\( \\$132\\,068 \\)", "\\( \\$162\\,889 \\)"],
    ans: 2,
    trick: "「年初存款、第 10 年底提款」代表最後一筆錢亦生息 1 年，首項為 \\( 10000(1.05) \\) 而非 \\( 10000 \\)。",
    explain: "總額 \\( = 10000(1.05)^{10} + 10000(1.05)^9 + \\ldots + 10000(1.05) = \\dfrac{10000(1.05)(1.05^{10} - 1)}{1.05 - 1} = 210000(1.05^{10} - 1) \\approx \\$132\\,068 \\)。答案：C。"
  },
  {
    id: "seq114", topic: "seq", section: "B", diff: 3,
    q: "Three distinct non-zero numbers \\( a, b, c \\) form an arithmetic sequence in that order, while \\( a, c, b \\) form a geometric sequence in that order. Find the common ratio of the geometric sequence.",
    opts: ["\\( -\\dfrac{1}{2} \\)", "\\( \\dfrac{1}{2} \\)", "\\( -2 \\)", "\\( 2 \\)"],
    ans: 0,
    trick: "設等比數列為 \\( a, ar, ar^2 \\)，代入等差條件 \\( 2b = a + c \\) 約去 \\( a \\)，注意三數互異故 \\( r \\ne 1 \\)。",
    explain: "因 \\( a, c, b \\) 成等比數列，設 \\( c = ar \\) 及 \\( b = ar^2 \\)。又 \\( a, b, c \\) 成等差數列，故 \\( 2b = a + c \\Rightarrow 2ar^2 = a + ar \\)。因 \\( a \\ne 0 \\)，得 \\( 2r^2 - r - 1 = 0 \\Rightarrow (2r + 1)(r - 1) = 0 \\)。因三數互異，\\( r \\ne 1 \\)，故 \\( r = -\\dfrac{1}{2} \\)。答案：A。"
  },
  {
    id: "seq115", topic: "seq", section: "B", diff: 4,
    q: "Let \\( T(n) = 2^{3n - 10} \\) be the \\( n \\)th term of a geometric sequence. Find the least positive integer \\( n \\) such that \\( T(1) \\cdot T(2) \\cdot \\ldots \\cdot T(n) > 2^{100} \\).",
    opts: ["\\( 9 \\)", "\\( 10 \\)", "\\( 11 \\)", "\\( 12 \\)"],
    ans: 3,
    trick: "連乘化為指數相加，指數本身是等差數列，直接對指數總和解二次不等式！",
    explain: "\\( T(1)\\cdots T(n) = 2^{\\sum_{k=1}^n (3k - 10)} \\)。指數之和 \\( = \\dfrac{n}{2}[(-7) + (3n - 10)] = \\dfrac{n(3n - 17)}{2} \\)。設 \\( \\dfrac{n(3n - 17)}{2} > 100 \\Rightarrow 3n^2 - 17n - 200 > 0 \\)。代入 \\( n = 11 \\) 得 \\( -24 < 0 \\)；代入 \\( n = 12 \\) 得 \\( 28 > 0 \\)。故最小正整數 \\( n = 12 \\)。答案：D。"
  },
  {
    id: "seq116", topic: "seq", section: "B", diff: 4,
    q: "Let \\( a_1, a_2, a_3, \\ldots \\) be a geometric sequence. If \\( a_1 + a_2 + a_3 + \\ldots = 12 \\) and \\( a_1^2 + a_2^2 + a_3^2 + \\ldots = 48 \\), find the common ratio of the sequence.",
    opts: ["\\( \\dfrac{1}{3} \\)", "\\( \\dfrac{1}{2} \\)", "\\( \\dfrac{2}{3} \\)", "\\( \\dfrac{1}{4} \\)"],
    ans: 1,
    trick: "平方後的數列首項為 \\( a^2 \\)、公比為 \\( r^2 \\)，把 \\( \\left(\\dfrac{a}{1-r}\\right)^2 \\) 除以 \\( \\dfrac{a^2}{1-r^2} \\) 秒消 \\( a \\)！",
    explain: "由題意得 \\( \\dfrac{a}{1 - r} = 12 \\) 及 \\( \\dfrac{a^2}{1 - r^2} = 48 \\)。將首式平方除以次式：\\( \\dfrac{1 - r^2}{(1 - r)^2} = \\dfrac{144}{48} = 3 \\Rightarrow \\dfrac{1 + r}{1 - r} = 3 \\Rightarrow 1 + r = 3 - 3r \\Rightarrow 4r = 2 \\Rightarrow r = \\dfrac{1}{2} \\)。答案：B。"
  },
  {
    id: "seq117", topic: "seq", section: "B", diff: 4,
    q: "John borrows \\( \\$P \\) from a bank at an interest rate of \\( 6\\% \\) per annum compounded monthly. He repays \\( \\$5000 \\) at the end of each month starting from the end of the 1st month, and settles the loan completely after \\( 24 \\) months. Express \\( P \\) in terms of a formula.",
    opts: ["\\( 1\\,000\\,000(1.005^{24} - 1) \\)", "\\( 1\\,000\\,000(1 - 1.06^{-24}) \\)", "\\( 1\\,000\\,000(1 - 1.005^{-24}) \\)", "\\( 1\\,005\\,000(1 - 1.005^{-24}) \\)"],
    ans: 2,
    trick: "按月複息月利率 \\( r = 0.5\\% = 0.005 \\)，用「借款終值 = 還款等比終值」列出方程再兩邊同除 \\( 1.005^{24} \\)。",
    explain: "月利率為 \\( \\dfrac{6\\%}{12} = 0.005 \\)。24 個月後欠款歸零：\\( P(1.005)^{24} = 5000(1 + 1.005 + \\ldots + 1.005^{23}) = 5000 \\cdot \\dfrac{1.005^{24} - 1}{0.005} = 1\\,000\\,000(1.005^{24} - 1) \\)。兩邊同除以 \\( 1.005^{24} \\) 得 \\( P = 1\\,000\\,000(1 - 1.005^{-24}) \\)。答案：C。"
  },
  {
    id: "seq118", topic: "seq", section: "B", diff: 4,
    q: "Let \\( x_n \\) be the \\( n \\)th term of an arithmetic sequence with \\( x_1 = 2 \\) and common difference \\( 3 \\). Find the value of \\( \\dfrac{1}{x_1 x_2} + \\dfrac{1}{x_2 x_3} + \\dfrac{1}{x_3 x_4} + \\ldots + \\dfrac{1}{x_{19} x_{20}} \\).",
    opts: ["\\( \\dfrac{19}{118} \\)", "\\( \\dfrac{57}{118} \\)", "\\( \\dfrac{10}{59} \\)", "\\( \\dfrac{19}{112} \\)"],
    ans: 0,
    trick: "裂項相消神技：\\( \\dfrac{1}{x_k x_{k+1}} = \\dfrac{1}{d}\\left(\\dfrac{1}{x_k} - \\dfrac{1}{x_{k+1}}\\right) \\)，中間項全消只餘頭尾！",
    explain: "因公差 \\( d = 3 \\)，故 \\( \\dfrac{1}{x_k x_{k+1}} = \\dfrac{1}{3}\\left(\\dfrac{1}{x_k} - \\dfrac{1}{x_{k+1}}\\right) \\)。原式 \\( = \\dfrac{1}{3}\\left(\\dfrac{1}{x_1} - \\dfrac{1}{x_{20}}\\right) \\)。又 \\( x_{20} = 2 + 19(3) = 59 \\)，故原式 \\( = \\dfrac{1}{3}\\left(\\dfrac{1}{2} - \\dfrac{1}{59}\\right) = \\dfrac{1}{3} \\cdot \\dfrac{57}{118} = \\dfrac{19}{118} \\)。答案：A。"
  },
  {
    id: "seq119", topic: "seq", section: "B", diff: 4,
    q: "Let \\( a_n \\) be the \\( n \\)th term of an arithmetic sequence with \\( a_1 < 0 \\) and common difference \\( d > 0 \\), and let \\( S_n = a_1 + a_2 + \\ldots + a_n \\). If \\( S_7 = S_{15} \\), which of the following must be true?<br>I. \\( a_{12} = 0 \\)<br>II. \\( S_n \\) attains its minimum value when \\( n = 11 \\).<br>III. \\( S_{22} = 0 \\)",
    opts: ["I only", "II only", "I and III only", "II and III only"],
    ans: 3,
    trick: "5** 必考陷阱：\\( S_7 = S_{15} \\) 代表 \\( a_8 + \\ldots + a_{15} = 0 \\)，即 \\( a_{11} + a_{12} = 0 \\)，故 \\( a_{11} < 0 < a_{12} \\)，絕非 \\( a_{12} = 0 \\)！",
    explain: "由 \\( S_{15} - S_7 = 0 \\) 得 \\( a_8 + a_9 + \\ldots + a_{15} = 4(a_{11} + a_{12}) = 0 \\Rightarrow a_{11} + a_{12} = 0 \\)。因 \\( d > 0 \\)，故 \\( a_{11} < 0 < a_{12} \\)，I 錯誤。因首 11 項為負、第 12 項起為正，\\( S_n \\) 於 \\( n = 11 \\) 取最小值，II 正確。又 \\( S_{22} = 11(a_1 + a_{22}) = 11(a_{11} + a_{12}) = 0 \\)，III 正確。答案：D。"
  },
  {
    id: "seq120", topic: "seq", section: "B", diff: 4,
    q: "An equilateral triangle \\( T_1 \\) has side length \\( 8\\text{ cm} \\). The midpoints of the three sides of \\( T_1 \\) are joined to form a second equilateral triangle \\( T_2 \\). This process is continued indefinitely to form equilateral triangles \\( T_1, T_2, T_3, \\ldots \\). Find the sum of the areas of all these equilateral triangles.",
    opts: ["\\( 32\\sqrt{3}\\text{ cm}^2 \\)", "\\( \\dfrac{64\\sqrt{3}}{3}\\text{ cm}^2 \\)", "\\( \\dfrac{32\\sqrt{3}}{3}\\text{ cm}^2 \\)", "\\( 64\\sqrt{3}\\text{ cm}^2 \\)"],
    ans: 1,
    trick: "邊長公比為 \\( \\dfrac{1}{2} \\)，面積公比必為平方 \\( \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4} \\)，切勿誤用 \\( \\dfrac{1}{2} \\)！",
    explain: "\\( T_1 \\) 的面積為 \\( \\dfrac{\\sqrt{3}}{4}(8^2) = 16\\sqrt{3}\\text{ cm}^2 \\)。因相鄰三角形邊長比為 \\( 1 : 2 \\)，面積比為 \\( 1 : 4 \\)，即公比 \\( r = \\dfrac{1}{4} \\)。總面積 \\( = \\dfrac{16\\sqrt{3}}{1 - \\frac{1}{4}} = \\dfrac{64\\sqrt{3}}{3}\\text{ cm}^2 \\)。答案：B。"
  }
);
