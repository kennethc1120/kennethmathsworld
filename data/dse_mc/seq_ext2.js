// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：等差與等比數列
DSE_MC_BANK.push(
  {
    id: "seq49", topic: "seq", section: "A", diff: 1,
    q: "In a sequence of patterns, the 1st pattern consists of 3 dots. For any positive integer \\( n \\), the \\( (n+1) \\)th pattern is formed by adding \\( (2n + 3) \\) dots to the \\( n \\)th pattern. Find the number of dots in the 6th pattern.",
    opts: ["\\( 35 \\)", "\\( 48 \\)", "\\( 50 \\)", "\\( 63 \\)"],
    ans: 1,
    trick: "逐項加上增量 \\( 5, 7, 9, 11, 13 \\)，直接列出首 6 項最快最安全。",
    explain: "\\( a_1 = 3 \\)，\\( a_2 = 3+5 = 8 \\)，\\( a_3 = 8+7 = 15 \\)，\\( a_4 = 15+9 = 24 \\)，\\( a_5 = 24+11 = 35 \\)，\\( a_6 = 35+13 = 48 \\)。"
  },
  {
    id: "seq50", topic: "seq", section: "A", diff: 1,
    q: "Let \\( a_n \\) be the \\( n \\)th term of a sequence. If \\( a_1 = 2 \\), \\( a_2 = 5 \\) and \\( a_{n+2} = 2a_{n+1} - a_n + 1 \\) for any positive integer \\( n \\), find \\( a_5 \\).",
    opts: ["\\( 20 \\)", "\\( 14 \\)", "\\( 21 \\)", "\\( 27 \\)"],
    ans: 0,
    trick: "順序代入 \\( n = 1, 2, 3 \\) 逐一求出 \\( a_3, a_4, a_5 \\)。",
    explain: "\\( a_3 = 2(5)-2+1 = 9 \\)；\\( a_4 = 2(9)-5+1 = 14 \\)；\\( a_5 = 2(14)-9+1 = 20 \\)。"
  },
  {
    id: "seq51", topic: "seq", section: "A", diff: 1,
    q: "In an arithmetic sequence, the 3rd term is \\( 14 \\) and the 8th term is \\( 39 \\). Find the 1st term of the sequence.",
    opts: ["\\( 2 \\)", "\\( 5 \\)", "\\( 9 \\)", "\\( 4 \\)"],
    ans: 3,
    trick: "兩項相減得 \\( 5d = 39 - 14 = 25 \\)，求得 \\( d \\) 再倒推首項。",
    explain: "\\( d = \\dfrac{39 - 14}{8 - 3} = 5 \\)，故 \\( a = T_3 - 2d = 14 - 10 = 4 \\)。"
  },
  {
    id: "seq52", topic: "seq", section: "A", diff: 1,
    q: "In a geometric sequence of positive terms, the 2nd term is \\( 12 \\) and the 4th term is \\( 108 \\). Find the 5th term.",
    opts: ["\\( 216 \\)", "\\( 162 \\)", "\\( 324 \\)", "\\( 432 \\)"],
    ans: 2,
    trick: "\\( r^2 = \\dfrac{T_4}{T_2} = 9 \\)，因各項為正數，取 \\( r = 3 \\)。",
    explain: "\\( r^2 = \\dfrac{108}{12} = 9 \\Rightarrow r = 3 \\)（因全為正項）。故 \\( T_5 = 108 \\times 3 = 324 \\)。"
  },
  {
    id: "seq53", topic: "seq", section: "A", diff: 1,
    q: "Find the sum of all multiples of \\( 4 \\) between \\( 10 \\) and \\( 90 \\).",
    opts: ["\\( 1000 \\)", "\\( 950 \\)", "\\( 1040 \\)", "\\( 960 \\)"],
    ans: 0,
    trick: "首項為 \\( 12 \\)，尾項為 \\( 88 \\)，項數 \\( n = \\dfrac{88-12}{4} + 1 = 20 \\)。",
    explain: "數列為 \\( 12, 16, \\ldots, 88 \\)，共 \\( 20 \\) 項，總和 \\( = \\dfrac{20}{2}(12 + 88) = 1000 \\)。"
  },
  {
    id: "seq54", topic: "seq", section: "A", diff: 1,
    q: "Find the sum to infinity of the geometric sequence \\( 18, 12, 8, \\ldots \\).",
    opts: ["\\( 36 \\)", "\\( 45 \\)", "\\( 54 \\)", "\\( 72 \\)"],
    ans: 2,
    trick: "公比 \\( r = \\dfrac{12}{18} = \\dfrac{2}{3} \\)，代 \\( S_\\infty = \\dfrac{a}{1-r} \\)。",
    explain: "\\( S_\\infty = \\dfrac{18}{1 - \\frac{2}{3}} = \\dfrac{18}{\\frac{1}{3}} = 54 \\)。"
  },
  {
    id: "seq55", topic: "seq", section: "A", diff: 1,
    q: "If \\( 3k - 2 \\), \\( 5k + 1 \\) and \\( 9k - 4 \\) are three consecutive terms of an arithmetic sequence, find \\( k \\).",
    opts: ["\\( 2 \\)", "\\( 4 \\)", "\\( 3 \\)", "\\( 5 \\)"],
    ans: 1,
    trick: "利用等差中項性質：\\( 2(\\text{中項}) = \\text{首項} + \\text{尾項} \\)。",
    explain: "\\( 2(5k+1) = (3k-2) + (9k-4) \\Rightarrow 10k + 2 = 12k - 6 \\Rightarrow 2k = 8 \\Rightarrow k = 4 \\)。"
  },
  {
    id: "seq56", topic: "seq", section: "A", diff: 1,
    q: "If \\( x - 2 \\), \\( x + 1 \\) and \\( x + 7 \\) are three consecutive terms of a geometric sequence, find \\( x \\).",
    opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 5 \\)"],
    ans: 3,
    trick: "利用等比中項性質：\\( (x+1)^2 = (x-2)(x+7) \\)，展開後 \\( x^2 \\) 會自動消去。",
    explain: "\\( x^2 + 2x + 1 = x^2 + 5x - 14 \\Rightarrow 3x = 15 \\Rightarrow x = 5 \\)。"
  },
  {
    id: "seq57", topic: "seq", section: "A", diff: 1,
    q: "The sum of the first \\( n \\) terms of a sequence is \\( 3n^2 - 2n \\). Find the 6th term of the sequence.",
    opts: ["\\( 33 \\)", "\\( 29 \\)", "\\( 96 \\)", "\\( 31 \\)"],
    ans: 3,
    trick: "直接用 \\( T_6 = S_6 - S_5 \\)，無須先求通項公式。",
    explain: "\\( S_6 = 3(36) - 12 = 96 \\)，\\( S_5 = 3(25) - 10 = 65 \\)，故 \\( T_6 = 96 - 65 = 31 \\)。"
  },
  {
    id: "seq58", topic: "seq", section: "A", diff: 1,
    q: "Find the sum of the first 6 terms of the geometric sequence \\( 5, -10, 20, -40, \\ldots \\).",
    opts: ["\\( -105 \\)", "\\( 105 \\)", "\\( -315 \\)", "\\( 215 \\)"],
    ans: 0,
    trick: "公比 \\( r = -2 \\)，注意 \\( (-2)^6 = +64 \\) 而分母 \\( 1 - (-2) = 3 \\)。",
    explain: "\\( S_6 = \\dfrac{5(1 - (-2)^6)}{1 - (-2)} = \\dfrac{5(1 - 64)}{3} = \\dfrac{-315}{3} = -105 \\)。"
  },
  {
    id: "seq59", topic: "seq", section: "A", diff: 2,
    q: "In a sequence of patterns, the 1st pattern consists of 4 matches. For any positive integer \\( n \\), the \\( (n+1) \\)th pattern is formed by adding 3 matches to the \\( n \\)th pattern. If the \\( k \\)th pattern consists of 73 matches, find \\( k \\).",
    opts: ["\\( 22 \\)", "\\( 23 \\)", "\\( 24 \\)", "\\( 25 \\)"],
    ans: 2,
    trick: "等差數列 \\( a = 4,\\ d = 3 \\)，解 \\( 4 + 3(k-1) = 73 \\)。",
    explain: "\\( 3(k-1) = 69 \\Rightarrow k - 1 = 23 \\Rightarrow k = 24 \\)。"
  },
  {
    id: "seq60", topic: "seq", section: "A", diff: 2,
    q: "Let \\( a_n \\) be the \\( n \\)th term of a sequence. If \\( a_3 = 11 \\), \\( a_5 = 29 \\) and \\( a_{n+2} = a_{n+1} + a_n \\) for any positive integer \\( n \\), find \\( a_1 \\).",
    opts: ["\\( 1 \\)", "\\( 4 \\)", "\\( 3 \\)", "\\( 2 \\)"],
    ans: 1,
    trick: "由 \\( a_5 = a_4 + a_3 \\) 逆向逐項推回 \\( a_4 \\rightarrow a_2 \\rightarrow a_1 \\)。",
    explain: "\\( a_4 = 29 - 11 = 18 \\)；\\( a_2 = a_4 - a_3 = 18 - 11 = 7 \\)；\\( a_1 = a_3 - a_2 = 11 - 7 = 4 \\)。"
  },
  {
    id: "seq61", topic: "seq", section: "A", diff: 2,
    q: "The 1st term and the common difference of an arithmetic sequence are \\( 24 \\) and \\( -4 \\) respectively. If the sum of the first \\( n \\) terms is \\( 72 \\), find \\( n \\).",
    opts: ["\\( 4 \\) or \\( 9 \\)", "\\( 4 \\) only", "\\( 6 \\) or \\( 8 \\)", "\\( 3 \\) or \\( 10 \\)"],
    ans: 0,
    trick: "因公差為負，數列後段轉負數，令 \\( S_n = 72 \\) 的正整數解可有兩個。",
    explain: "\\( \\dfrac{n}{2}[48 - 4(n-1)] = 72 \\Rightarrow n(26 - 2n) = 72 \\Rightarrow n^2 - 13n + 36 = 0 \\Rightarrow (n-4)(n-9) = 0 \\)，故 \\( n = 4 \\) 或 \\( 9 \\)。"
  },
  {
    id: "seq62", topic: "seq", section: "A", diff: 2,
    q: "Four arithmetic means are inserted between \\( 7 \\) and \\( 32 \\). Find the sum of these four arithmetic means.",
    opts: ["\\( 72 \\)", "\\( 84 \\)", "\\( 117 \\)", "\\( 78 \\)"],
    ans: 3,
    trick: "等差數列首尾對稱配對，四個等差中項的平均值等於 \\( \\dfrac{7+32}{2} \\)。",
    explain: "總和 \\( = 4 \\times \\dfrac{7 + 32}{2} = 78 \\)（或求得 \\( d = 5 \\)，四項為 \\( 12, 17, 22, 27 \\)，和為 \\( 78 \\)）。"
  },
  {
    id: "seq63", topic: "seq", section: "A", diff: 2,
    q: "In a geometric sequence, the 1st term is \\( 16 \\) and the sum to infinity is \\( 10 \\). Find the 3rd term of the sequence.",
    opts: ["\\( -5.76 \\)", "\\( 5.76 \\)", "\\( 9.6 \\)", "\\( 3.456 \\)"],
    ans: 1,
    trick: "首項比無限項之和大，表示公比 \\( r \\) 為負數；而第 3 項 \\( ar^2 \\) 必為正數。",
    explain: "\\( \\dfrac{16}{1-r} = 10 \\Rightarrow 1 - r = 1.6 \\Rightarrow r = -0.6 \\)。故 \\( T_3 = 16(-0.6)^2 = 5.76 \\)。"
  },
  {
    id: "seq64", topic: "seq", section: "A", diff: 2,
    q: "Consider the arithmetic sequence \\( 47, 43, 39, \\ldots \\). Find the greatest value of the sum of the first \\( n \\) terms of the sequence.",
    opts: ["\\( 297 \\)", "\\( 299 \\)", "\\( 300 \\)", "\\( 303 \\)"],
    ans: 2,
    trick: "把所有正數項相加即得最大總和，先解 \\( T_n \\ge 0 \\) 找出最後一個正項。",
    explain: "\\( T_n = 51 - 4n \\ge 0 \\Rightarrow n \\le 12.75 \\)，取 \\( n = 12 \\)，\\( T_{12} = 3 \\)。最大總和 \\( S_{12} = \\dfrac{12}{2}(47+3) = 300 \\)。"
  },
  {
    id: "seq65", topic: "seq", section: "A", diff: 2,
    q: "A factory produces 1200 toys in the 1st month. Thereafter, the monthly production increases by 150 toys each month. Find the total number of toys produced in the first 2 years.",
    opts: ["\\( 70200 \\)", "\\( 72000 \\)", "\\( 35100 \\)", "\\( 4650 \\)"],
    ans: 0,
    trick: "首 2 年即 \\( n = 24 \\) 個月，小心別誤代 \\( n = 12 \\) 或 \\( n = 2 \\)。",
    explain: "\\( S_{24} = \\dfrac{24}{2}[2(1200) + 23(150)] = 12(2400 + 3450) = 70200 \\)。"
  },
  {
    id: "seq66", topic: "seq", section: "A", diff: 2,
    q: "The first swing of a pendulum travels an arc length of \\( 30\\text{ cm} \\). Each subsequent swing travels \\( 80\\% \\) of the arc length of the previous swing. Find the total distance travelled by the pendulum before it comes to rest.",
    opts: ["\\( 120\\text{ cm} \\)", "\\( 180\\text{ cm} \\)", "\\( 270\\text{ cm} \\)", "\\( 150\\text{ cm} \\)"],
    ans: 3,
    trick: "鐘擺每次擺動都是單程弧長，直接代 \\( S_\\infty = \\dfrac{a}{1-r} \\)，不用乘 2。",
    explain: "\\( a = 30,\\ r = 0.8 \\)，總路程 \\( = \\dfrac{30}{1 - 0.8} = 150\\text{ cm} \\)。"
  },
  {
    id: "seq67", topic: "seq", section: "A", diff: 2,
    q: "Let \\( a_n \\) be the \\( n \\)th term of an arithmetic sequence. Which of the following must be arithmetic sequences?<br>I. \\( 3a_1 + 2, 3a_2 + 2, 3a_3 + 2, \\ldots \\)<br>II. \\( a_1^2, a_2^2, a_3^2, \\ldots \\)<br>III. \\( a_1 + a_2, a_2 + a_3, a_3 + a_4, \\ldots \\)",
    opts: ["I only", "I and III only", "I and II only", "I, II and III"],
    ans: 1,
    trick: "檢驗相鄰兩項之差是否為常數：I 的公差為 \\( 3d \\)，III 的公差為 \\( 2d \\)，II 則否。",
    explain: "設原公差為 \\( d \\)。I 的公差為 \\( 3d \\)（正確）；II 取 \\( 1, 2, 3 \\) 平方得 \\( 1, 4, 9 \\) 非等差（錯誤）；III 中 \\( (a_{n+1}+a_{n+2}) - (a_n+a_{n+1}) = 2d \\)（正確）。"
  },
  {
    id: "seq68", topic: "seq", section: "A", diff: 2,
    q: "In a geometric sequence of positive terms, \\( T_2 T_8 = 36 \\). Find \\( T_5 \\).",
    opts: ["\\( 18 \\)", "\\( 12 \\)", "\\( 6 \\)", "\\( 9 \\)"],
    ans: 2,
    trick: "足標和 \\( 2 + 8 = 5 + 5 \\)，故 \\( T_2 T_8 = T_5^2 \\)。",
    explain: "\\( T_2 T_8 = (ar)(ar^7) = (ar^4)^2 = T_5^2 = 36 \\)。因各項為正，\\( T_5 = 6 \\)。"
  },
  {
    id: "seq69", topic: "seq", section: "A", diff: 2,
    q: "In an arithmetic sequence, the 5th term is \\( 19 \\) and the 12th term is \\( 47 \\). Find the sum from the 5th term to the 12th term inclusive.",
    opts: ["\\( 264 \\)", "\\( 231 \\)", "\\( 297 \\)", "\\( 528 \\)"],
    ans: 0,
    trick: "第 5 項至第 12 項共有 \\( 12 - 5 + 1 = 8 \\) 項，直接用頭尾項求和公式。",
    explain: "項數 \\( = 12 - 5 + 1 = 8 \\)，總和 \\( = \\dfrac{8}{2}(19 + 47) = 4 \\times 66 = 264 \\)。"
  },
  {
    id: "seq70", topic: "seq", section: "A", diff: 2,
    q: "Express the recurring decimal \\( 0.\\dot{3}\\dot{6} \\) as a fraction in its simplest form.",
    opts: ["\\( \\dfrac{3}{8} \\)", "\\( \\dfrac{9}{25} \\)", "\\( \\dfrac{36}{100} \\)", "\\( \\dfrac{4}{11} \\)"],
    ans: 3,
    trick: "\\( 0.\\dot{3}\\dot{6} = 0.36 + 0.0036 + \\cdots \\)，首項 \\( 0.36 \\)、公比 \\( 0.01 \\)。",
    explain: "\\( 0.\\dot{3}\\dot{6} = \\dfrac{0.36}{1 - 0.01} = \\dfrac{36}{99} = \\dfrac{4}{11} \\)。"
  },
  {
    id: "seq71", topic: "seq", section: "B", diff: 3,
    q: "Let \\( a_n \\) be the \\( n \\)th term of an arithmetic sequence. If \\( a_4 = 10 \\) and \\( a_9 = 25 \\), find the least value of \\( k \\) such that \\( a_1 + a_2 + \\cdots + a_k > 600 \\).",
    opts: ["\\( 19 \\)", "\\( 20 \\)", "\\( 21 \\)", "\\( 22 \\)"],
    ans: 2,
    trick: "先求 \\( a_1 = 1,\\ d = 3 \\)，列 \\( S_k > 600 \\) 並直接代入選項檢驗最快。",
    explain: "\\( 5d = 15 \\Rightarrow d = 3 \\)，\\( a_1 = 1 \\)。\\( S_k = \\dfrac{k(3k-1)}{2} \\)。代 \\( k = 20 \\) 得 \\( 590 \\le 600 \\)；代 \\( k = 21 \\) 得 \\( 651 > 600 \\)，故最小 \\( k = 21 \\)。"
  },
  {
    id: "seq72", topic: "seq", section: "B", diff: 3,
    q: "For a geometric sequence, the sum of the first 3 terms is \\( 14 \\) and the sum of the first 6 terms is \\( 126 \\). Find the common ratio of the sequence.",
    opts: ["\\( 2 \\)", "\\( -2 \\)", "\\( 3 \\)", "\\( 4 \\)"],
    ans: 0,
    trick: "兩式相除利用平方差：\\( \\dfrac{S_6}{S_3} = \\dfrac{1 - r^6}{1 - r^3} = 1 + r^3 \\)。",
    explain: "\\( 1 + r^3 = \\dfrac{126}{14} = 9 \\Rightarrow r^3 = 8 \\Rightarrow r = 2 \\)。"
  },
  {
    id: "seq73", topic: "seq", section: "B", diff: 3,
    q: "Let \\( x_1, x_2, x_3, \\ldots \\) be a geometric sequence of positive terms with common ratio \\( 100 \\). If \\( \\log x_1 = 3 \\), find \\( \\log x_1 + \\log x_2 + \\cdots + \\log x_{10} \\).",
    opts: ["\\( 110 \\)", "\\( 120 \\)", "\\( 130 \\)", "\\( 240 \\)"],
    ans: 1,
    trick: "等比數列取對數後變等差數列，首項為 \\( 3 \\)，公差為 \\( \\log 100 = 2 \\)。",
    explain: "\\( \\log x_n \\) 為等差數列，\\( a = 3,\\ d = \\log 100 = 2 \\)。首 10 項之和 \\( = \\dfrac{10}{2}[2(3) + 9(2)] = 5 \\times 24 = 120 \\)。"
  },
  {
    id: "seq74", topic: "seq", section: "B", diff: 3,
    q: "The 1st term, the 4th term and the 10th term of a non-constant arithmetic sequence form a geometric sequence. If the 1st term is \\( 6 \\), find the common difference of the arithmetic sequence.",
    opts: ["\\( 1 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 2 \\)"],
    ans: 3,
    trick: "代 \\( (6 + 3d)^2 = 6(6 + 9d) \\)，展開後因數列非「常數數列」，捨去 \\( d = 0 \\)。",
    explain: "\\( 36 + 36d + 9d^2 = 36 + 54d \\Rightarrow 9d^2 - 18d = 0 \\Rightarrow 9d(d - 2) = 0 \\)。因 \\( d \\ne 0 \\)，得 \\( d = 2 \\)。"
  },
  {
    id: "seq75", topic: "seq", section: "B", diff: 3,
    q: "In a geometric sequence, the 1st term is \\( 5 \\) and the common ratio is \\( 1.2 \\). Find the least integer \\( n \\) such that the \\( n \\)th term is greater than \\( 500 \\).",
    opts: ["\\( 25 \\)", "\\( 26 \\)", "\\( 27 \\)", "\\( 28 \\)"],
    ans: 2,
    trick: "小心第 \\( n \\) 項指數是 \\( n - 1 \\)：\\( 5(1.2)^{n-1} > 500 \\)，算完 \\( n-1 \\) 記得加 1。",
    explain: "\\( (1.2)^{n-1} > 100 \\Rightarrow n - 1 > \\dfrac{\\log 100}{\\log 1.2} \\approx 25.26 \\)，故 \\( n > 26.26 \\)，最小整數 \\( n = 27 \\)。"
  },
  {
    id: "seq76", topic: "seq", section: "B", diff: 3,
    q: "The sum to infinity of a geometric sequence is \\( 24 \\), and the sum to infinity of the squares of its terms is \\( 192 \\). Find the common ratio of the sequence.",
    opts: ["\\( \\dfrac{1}{2} \\)", "\\( \\dfrac{1}{3} \\)", "\\( \\dfrac{2}{3} \\)", "\\( \\dfrac{1}{4} \\)"],
    ans: 0,
    trick: "平方數列首項 \\( a^2 \\)、公比 \\( r^2 \\)，將 \\( S_\\infty^2 = \\dfrac{a^2}{(1-r)^2} \\) 與平方和相除即消去 \\( a \\)。",
    explain: "\\( \\dfrac{a}{1-r} = 24 \\) 且 \\( \\dfrac{a^2}{1-r^2} = 192 \\)。兩式相除得 \\( \\dfrac{1-r}{1+r} = \\dfrac{192}{576} = \\dfrac{1}{3} \\Rightarrow 3 - 3r = 1 + r \\Rightarrow r = \\dfrac{1}{2} \\)。"
  },
  {
    id: "seq77", topic: "seq", section: "B", diff: 3,
    q: "The sum of the first \\( n \\) terms of a sequence is \\( 2n^2 - 5n \\). Which of the following is/are true?<br>I. The sequence is an arithmetic sequence.<br>II. The common difference of the sequence is \\( 4 \\).<br>III. \\( 101 \\) is a term of the sequence.",
    opts: ["I and II only", "I, II and III", "I and III only", "II and III only"],
    ans: 1,
    trick: "當 \\( S_n = An^2 + Bn \\)（無常數項），數列必為等差數列且公差 \\( d = 2A \\)。",
    explain: "\\( T_n = S_n - S_{n-1} = 4n - 7 \\)（且 \\( T_1 = -3 = S_1 \\)），故為等差數列且 \\( d = 4 \\)（I、II 正確）。令 \\( 4n - 7 = 101 \\Rightarrow n = 27 \\) 為正整數（III 正確）。"
  },
  {
    id: "seq78", topic: "seq", section: "B", diff: 3,
    q: "In a convergent geometric sequence, the sum to infinity of all odd-numbered terms (\\( T_1 + T_3 + T_5 + \\cdots \\)) is \\( 15 \\) and the sum to infinity of all even-numbered terms (\\( T_2 + T_4 + T_6 + \\cdots \\)) is \\( 9 \\). Find the 1st term of the sequence.",
    opts: ["\\( 6 \\)", "\\( 12 \\)", "\\( 14.4 \\)", "\\( 9.6 \\)"],
    ans: 3,
    trick: "偶數項之和 \\( = r \\times \\) 奇數項之和，一步求出公比 \\( r = \\dfrac{9}{15} = \\dfrac{3}{5} \\)。",
    explain: "\\( r = \\dfrac{9}{15} = \\dfrac{3}{5} \\)，全數列無限項之和 \\( S_\\infty = 15 + 9 = 24 \\)，故 \\( a = S_\\infty(1 - r) = 24 \\times \\dfrac{2}{5} = 9.6 \\)。"
  },
  {
    id: "seq79", topic: "seq", section: "B", diff: 3,
    q: "At the beginning of each year, Mary deposits \\( \\$10000 \\) into a bank account at an interest rate of \\( 5\\% \\) per annum, compounded yearly. Find the total amount in her account at the end of the 10th year, correct to the nearest dollar.",
    opts: ["\\( \\$125779 \\)", "\\( \\$131080 \\)", "\\( \\$132068 \\)", "\\( \\$162889 \\)"],
    ans: 2,
    trick: "年初存款至第 10 年底共計 10 次複息，首項為 \\( 10000(1.05) \\) 而非 \\( 10000 \\)。",
    explain: "總額 \\( = 10000(1.05 + 1.05^2 + \\cdots + 1.05^{10}) = 10000(1.05)\\dfrac{1.05^{10}-1}{0.05} \\approx \\$132068 \\)。"
  },
  {
    id: "seq80", topic: "seq", section: "B", diff: 3,
    q: "The ratio of the sum of the first \\( n \\) terms of two arithmetic sequences is \\( (3n + 1) : (2n + 5) \\). Find the ratio of their 7th terms.",
    opts: ["\\( 40 : 31 \\)", "\\( 22 : 19 \\)", "\\( 37 : 29 \\)", "\\( 43 : 33 \\)"],
    ans: 0,
    trick: "求第 \\( k \\) 項之比，直接把 \\( n = 2k - 1 \\) 代入前 \\( n \\) 項和之比！此處代 \\( n = 13 \\)。",
    explain: "\\( \\dfrac{T_7}{T'_7} = \\dfrac{a + 6d}{a' + 6d'} = \\dfrac{\\frac{13}{2}(2a + 12d)}{\\frac{13}{2}(2a' + 12d')} = \\dfrac{S_{13}}{S'_{13}} = \\dfrac{3(13) + 1}{2(13) + 5} = \\dfrac{40}{31} \\)。"
  },
  {
    id: "seq81", topic: "seq", section: "B", diff: 4,
    q: "Let \\( a_n \\) be the \\( n \\)th term of an arithmetic sequence. If \\( a_1 = -25 \\) and \\( a_7 = -1 \\), find \\( |a_1| + |a_2| + \\cdots + |a_{20}| \\).",
    opts: ["\\( 260 \\)", "\\( 442 \\)", "\\( 440 \\)", "\\( 351 \\)"],
    ans: 1,
    trick: "先分開負項與正項：前 7 項全負、第 8 至 20 項全正，將兩部分絕對值分別求和相加。",
    explain: "\\( d = \\dfrac{-1 - (-25)}{6} = 4 \\)，故 \\( a_7 = -1 \\)、\\( a_8 = 3 \\)、\\( a_{20} = 51 \\)。前 7 項絕對值和 \\( = \\dfrac{7}{2}(25+1) = 91 \\)；後 13 項和 \\( = \\dfrac{13}{2}(3+51) = 351 \\)；總和 \\( = 91 + 351 = 442 \\)。"
  },
  {
    id: "seq82", topic: "seq", section: "B", diff: 4,
    q: "A square \\( S_1 \\) has side length \\( 8\\text{ cm} \\). A second square \\( S_2 \\) is formed by joining the midpoints of the sides of \\( S_1 \\), a third square \\( S_3 \\) is formed by joining the midpoints of the sides of \\( S_2 \\), and so on indefinitely. Find the sum of the perimeters of all the squares.",
    opts: ["\\( 64\\text{ cm} \\)", "\\( (32 + 32\\sqrt{2})\\text{ cm} \\)", "\\( 128\\text{ cm} \\)", "\\( (64 + 32\\sqrt{2})\\text{ cm} \\)"],
    ans: 3,
    trick: "每層邊長（及周界）公比為 \\( \\dfrac{1}{\\sqrt{2}} \\)（面積公比才是 \\( \\dfrac{1}{2} \\)），切勿混淆！",
    explain: "\\( P_1 = 32 \\)，公比 \\( r = \\dfrac{1}{\\sqrt{2}} \\)。總周界 \\( = \\dfrac{32}{1 - \\frac{1}{\\sqrt{2}}} = \\dfrac{32\\sqrt{2}}{\\sqrt{2}-1} = 32\\sqrt{2}(\\sqrt{2}+1) = (64 + 32\\sqrt{2})\\text{ cm} \\)。"
  },
  {
    id: "seq83", topic: "seq", section: "B", diff: 4,
    q: "Let \\( T_n \\) be the \\( n \\)th term of a geometric sequence with \\( T_1 = 2^{10} \\) and common ratio \\( \\dfrac{1}{2} \\). Find the greatest value of the product \\( T_1 T_2 T_3 \\cdots T_n \\).",
    opts: ["\\( 2^{45} \\)", "\\( 2^{50} \\)", "\\( 2^{55} \\)", "\\( 2^{66} \\)"],
    ans: 2,
    trick: "連乘所有大於或等於 1 的項即得最大積：指數由 \\( 10 \\) 遞減至 \\( 0 \\) 相加。",
    explain: "\\( T_k = 2^{11-k} \\)，當 \\( k \\le 11 \\) 時 \\( T_k \\ge 1 \\)。最大積為 \\( 2^{10 + 9 + \\cdots + 1 + 0} = 2^{55} \\)。"
  },
  {
    id: "seq84", topic: "seq", section: "B", diff: 4,
    q: "Let \\( a_n \\) be the \\( n \\)th term of a geometric sequence with \\( a_1 > 0 \\) and common ratio \\( r < -1 \\). Which of the following must be true?<br>I. \\( a_1 + a_3 + a_5 > 0 \\)<br>II. \\( a_2 + a_4 + a_6 < 0 \\)<br>III. \\( a_1 + a_2 + a_3 + a_4 + a_5 + a_6 > 0 \\)",
    opts: ["I and II only", "I only", "II only", "I, II and III"],
    ans: 0,
    trick: "可設特例 \\( a_1 = 1,\\ r = -2 \\) 速判，\\( S_6 = 1 - 2 + 4 - 8 + 16 - 32 = -21 < 0 \\)。",
    explain: "因 \\( a_1 > 0,\\ r < -1 \\)，所有奇數項皆正（I 正確）、偶數項皆負（II 正確）。\\( S_6 = a_1(1+r)(1+r^2+r^4) \\)，因 \\( 1+r < 0 \\)，故 \\( S_6 < 0 \\)（III 錯誤）。"
  },
  {
    id: "seq85", topic: "seq", section: "B", diff: 4,
    q: "Let \\( x_n \\) be the \\( n \\)th term of a sequence such that \\( x_1 = 3 \\) and \\( x_{n+1} = 2x_n + 1 \\) for all positive integers \\( n \\). Find \\( x_{10} \\).",
    opts: ["\\( 1023 \\)", "\\( 2047 \\)", "\\( 2048 \\)", "\\( 4095 \\)"],
    ans: 1,
    trick: "兩邊同時加 1：\\( x_{n+1} + 1 = 2(x_n + 1) \\)，轉化為等比數列！",
    explain: "令 \\( y_n = x_n + 1 \\)，則 \\( y_1 = 4 \\) 且 \\( y_{n+1} = 2y_n \\)，故 \\( y_{10} = 4 \\cdot 2^9 = 2048 \\)，\\( x_{10} = 2048 - 1 = 2047 \\)。"
  },
  {
    id: "seq86", topic: "seq", section: "B", diff: 4,
    q: "Let \\( p, q, r \\) be three distinct real numbers forming a geometric sequence. If \\( p, 2q, 3r \\) form an arithmetic sequence, find the common ratio of the geometric sequence.",
    opts: ["\\( \\dfrac{1}{2} \\)", "\\( 3 \\)", "\\( \\dfrac{1}{3} \\)", "\\( -\\dfrac{1}{3} \\)"],
    ans: 2,
    trick: "設 \\( q = pt,\\ r = pt^2 \\) 代入等差中項公式，記得因三數互異，要捨去 \\( t = 1 \\)。",
    explain: "\\( 2(2q) = p + 3r \\Rightarrow 4pt = p + 3pt^2 \\Rightarrow 3t^2 - 4t + 1 = 0 \\Rightarrow (3t - 1)(t - 1) = 0 \\)。因 \\( p, q, r \\) 互異，\\( t \\ne 1 \\)，故 \\( t = \\dfrac{1}{3} \\)。"
  },
  {
    id: "seq87", topic: "seq", section: "B", diff: 4,
    q: "Peter borrows \\( \\$100000 \\) from a bank at an interest rate of \\( 12\\% \\) per annum, compounded monthly. He repays \\( \\$X \\) at the end of each month and pays off the loan completely in 12 months. Find \\( X \\) correct to the nearest dollar.",
    opts: ["\\( 8333 \\)", "\\( 8792 \\)", "\\( 9390 \\)", "\\( 8885 \\)"],
    ans: 3,
    trick: "月利率 \\( 1\\% \\)，列出第 12 個月底本利和等於各期還款複利總和的等式。",
    explain: "\\( 100000(1.01)^{12} = X(1 + 1.01 + \\cdots + 1.01^{11}) = X \\cdot \\dfrac{1.01^{12} - 1}{0.01} \\)，解得 \\( X = \\dfrac{1000(1.01)^{12}}{1.01^{12} - 1} \\approx 8885 \\)。"
  },
  {
    id: "seq88", topic: "seq", section: "B", diff: 4,
    q: "Find the value of \\( \\dfrac{1}{2} + \\dfrac{2}{4} + \\dfrac{3}{8} + \\dfrac{4}{16} + \\cdots \\).",
    opts: ["\\( 2 \\)", "\\( \\dfrac{3}{2} \\)", "\\( 4 \\)", "\\( 1 \\)"],
    ans: 0,
    trick: "差比數列求和法：將原式 \\( S \\) 乘以公比 \\( \\dfrac{1}{2} \\) 後錯位相減。",
    explain: "設 \\( S = \\dfrac{1}{2} + \\dfrac{2}{4} + \\dfrac{3}{8} + \\cdots \\)，則 \\( \\dfrac{1}{2}S = \\dfrac{1}{4} + \\dfrac{2}{8} + \\dfrac{3}{16} + \\cdots \\)。相減得 \\( \\dfrac{1}{2}S = \\dfrac{1}{2} + \\dfrac{1}{4} + \\dfrac{1}{8} + \\cdots = 1 \\Rightarrow S = 2 \\)。"
  }
);
