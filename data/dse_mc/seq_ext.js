// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：等差與等比數列
DSE_MC_BANK.push(
    {
        id: "seq17", topic: "seq", section: "A", diff: 1,
        q: "In an arithmetic sequence, the 1st term is \\( 7 \\) and the common difference is \\( 4 \\). Which term of the sequence is \\( 119 \\)?",
        opts: ["28th term", "29th term", "30th term", "31st term"],
        ans: 1,
        trick: "代 \\( T_n = a + (n-1)d = 119 \\)，算出 \\( n-1 \\) 後記得加 1。",
        explain: "\\( 7 + (n-1)(4) = 119 \\Rightarrow 4(n-1) = 112 \\Rightarrow n-1 = 28 \\Rightarrow n = 29 \\)。"
    },
    {
        id: "seq18", topic: "seq", section: "A", diff: 1,
        q: "Consider the arithmetic sequence \\( 85, 79, 73, 67, \\ldots \\). Find the first negative term of the sequence.",
        opts: ["\\( -1 \\)", "\\( -3 \\)", "\\( -5 \\)", "\\( -7 \\)"],
        ans: 2,
        trick: "\\( T_n = 91 - 6n < 0 \\)，找出最小的整數 \\( n \\) 再代回通項。",
        explain: "\\( a = 85,\\ d = -6 \\)。\\( T_n = 85 - 6(n-1) = 91 - 6n < 0 \\Rightarrow n > 15.17 \\)，取 \\( n = 16 \\)，\\( T_{16} = 91 - 96 = -5 \\)。"
    },
    {
        id: "seq19", topic: "seq", section: "A", diff: 1,
        q: "Find the sum of the first 5 terms of the geometric sequence \\( 4, -8, 16, -32, \\ldots \\).",
        opts: ["\\( 44 \\)", "\\( -44 \\)", "\\( 124 \\)", "\\( -20 \\)"],
        ans: 0,
        trick: "項數只有 5 項，直接寫出第 5 項 \\( 64 \\) 相加最快最準。",
        explain: "首 5 項為 \\( 4, -8, 16, -32, 64 \\)，總和 \\( = 4 - 8 + 16 - 32 + 64 = 44 \\)（或 \\( S_5 = \\frac{4(1-(-2)^5)}{1-(-2)} = 44 \\)）。"
    },
    {
        id: "seq20", topic: "seq", section: "A", diff: 1,
        q: "The first term and the common ratio of a geometric sequence are \\( 24 \\) and \\( -\\frac{1}{5} \\) respectively. Find the sum to infinity of the sequence.",
        opts: ["\\( 30 \\)", "\\( -20 \\)", "\\( 120 \\)", "\\( 20 \\)"],
        ans: 3,
        trick: "負公比時 \\( 1 - r = 1 - (-\\frac{1}{5}) = \\frac{6}{5} \\)，切勿寫成 \\( \\frac{4}{5} \\)。",
        explain: "\\( S_\\infty = \\frac{24}{1 - (-\\frac{1}{5})} = \\frac{24}{\\frac{6}{5}} = 20 \\)。"
    },
    {
        id: "seq21", topic: "seq", section: "A", diff: 1,
        q: "There are 18 rows of seats in a lecture hall. The first row has 20 seats, and each subsequent row has 3 more seats than the previous row. Find the total number of seats in the lecture hall.",
        opts: ["\\( 846 \\)", "\\( 819 \\)", "\\( 792 \\)", "\\( 71 \\)"],
        ans: 1,
        trick: "等差數列求和 \\( S_{18} = \\frac{18}{2}[2(20) + 17(3)] \\)，括號內是 \\( 17 \\times 3 \\) 而非 \\( 18 \\times 3 \\)。",
        explain: "\\( a = 20,\\ d = 3,\\ n = 18 \\)。\\( S_{18} = 9(40 + 51) = 9 \\times 91 = 819 \\)。"
    },
    {
        id: "seq22", topic: "seq", section: "A", diff: 1,
        q: "How many terms are there in the arithmetic sequence \\( -13, -8, -3, \\ldots, 142 \\)?",
        opts: ["\\( 30 \\)", "\\( 31 \\)", "\\( 32 \\)", "\\( 33 \\)"],
        ans: 2,
        trick: "項數 \\( n = \\frac{\\text{尾項}-\\text{首項}}{d} + 1 \\)，別忘記加 1。",
        explain: "\\( d = 5 \\)，\\( -13 + 5(n-1) = 142 \\Rightarrow 5(n-1) = 155 \\Rightarrow n-1 = 31 \\Rightarrow n = 32 \\)。"
    },
    {
        id: "seq23", topic: "seq", section: "A", diff: 2,
        q: "The sum of the first 12 terms of an arithmetic sequence is \\( 390 \\). If the 1st term is \\( 5 \\), find the 12th term.",
        opts: ["\\( 60 \\)", "\\( 65 \\)", "\\( 55 \\)", "\\( 32.5 \\)"],
        ans: 0,
        trick: "直接用頭尾項公式 \\( S_n = \\frac{n}{2}(a + T_n) \\)，一步到位免求公差。",
        explain: "\\( \\frac{12}{2}(5 + T_{12}) = 390 \\Rightarrow 6(5 + T_{12}) = 390 \\Rightarrow 5 + T_{12} = 65 \\Rightarrow T_{12} = 60 \\)。"
    },
    {
        id: "seq24", topic: "seq", section: "A", diff: 2,
        q: "If \\( k-2 \\), \\( k+4 \\) and \\( 5k+2 \\) are three consecutive terms of a geometric sequence, find all possible values of \\( k \\).",
        opts: ["\\( 5 \\text{ only} \\)", "\\( -1 \\text{ only} \\)", "\\( 5 \\text{ or } -1 \\)", "\\( -5 \\text{ or } 1 \\)"],
        ans: 2,
        trick: "等比中項 \\( (k+4)^2 = (k-2)(5k+2) \\)，兩個根都要檢查有否出現零項。",
        explain: "\\( k^2 + 8k + 16 = 5k^2 - 8k - 4 \\Rightarrow 4k^2 - 16k - 20 = 0 \\Rightarrow (k-5)(k+1) = 0 \\)。當 \\( k=5 \\) 得 \\( 3, 9, 27 \\)；當 \\( k=-1 \\) 得 \\( -3, 3, -3 \\)，皆成立。"
    },
    {
        id: "seq25", topic: "seq", section: "A", diff: 2,
        q: "The sum of the first \\( n \\) terms of a sequence is \\( 3n^2 - 2n \\). Find the common difference of the sequence.",
        opts: ["\\( 1 \\)", "\\( 3 \\)", "\\( 7 \\)", "\\( 6 \\)"],
        ans: 3,
        trick: "若 \\( S_n = An^2 + Bn \\)，公差必為 \\( 2A \\)（或直接算 \\( T_1 = S_1,\\ T_2 = S_2 - S_1 \\)）。",
        explain: "\\( T_1 = S_1 = 3 - 2 = 1 \\)；\\( S_2 = 12 - 4 = 8 \\Rightarrow T_2 = 8 - 1 = 7 \\)。公差 \\( d = T_2 - T_1 = 6 \\)。"
    },
    {
        id: "seq26", topic: "seq", section: "A", diff: 2,
        q: "In a pattern, the 1st figure consists of 5 dots. For any positive integer \\( n \\), the \\( (n+1) \\)th figure is formed by adding \\( (2n+3) \\) dots to the \\( n \\)th figure. Find the number of dots in the 8th figure.",
        opts: ["\\( 65 \\)", "\\( 82 \\)", "\\( 101 \\)", "\\( 19 \\)"],
        ans: 1,
        trick: "由第 1 圖到第 8 圖共加 7 次，所加點數成等差數列 \\( 5, 7, 9, \\ldots, 17 \\)。",
        explain: "第 8 圖點數 \\( = 5 + (5 + 7 + 9 + 11 + 13 + 15 + 17) = 5 + \\frac{7}{2}(5+17) = 5 + 77 = 82 \\)。"
    },
    {
        id: "seq27", topic: "seq", section: "A", diff: 2,
        q: "In a geometric sequence, the 3rd term is \\( 36 \\) and the 6th term is \\( -\\frac{9}{2} \\). Find the 1st term.",
        opts: ["\\( -144 \\)", "\\( 72 \\)", "\\( 288 \\)", "\\( 144 \\)"],
        ans: 3,
        trick: "\\( r^3 = \\frac{T_6}{T_3} = -\\frac{1}{8} \\Rightarrow r = -\\frac{1}{2} \\)，再由 \\( a = \\frac{T_3}{r^2} \\) 逆推。",
        explain: "\\( r^3 = \\frac{-9/2}{36} = -\\frac{1}{8} \\Rightarrow r = -\\frac{1}{2} \\)。\\( T_3 = a\\left(-\\frac{1}{2}\\right)^2 = \\frac{a}{4} = 36 \\Rightarrow a = 144 \\)。"
    },
    {
        id: "seq28", topic: "seq", section: "A", diff: 2, lockOrder: true,
        q: "Let \\( a_1, a_2, a_3, \\ldots \\) be an arithmetic sequence with common difference \\( d \\neq 0 \\). Which of the following must be arithmetic sequences?<br>I. \\( 3a_1 + 1,\\ 3a_2 + 1,\\ 3a_3 + 1,\\ \\ldots \\)<br>II. \\( a_1,\\ a_3,\\ a_5,\\ \\ldots \\)<br>III. \\( a_1^2,\\ a_2^2,\\ a_3^2,\\ \\ldots \\)",
        opts: ["I only", "I and II only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "線性變換與等距抽項保留等差性；平方會破壞等差（可用 \\( 1, 2, 3 \\) 試 III）。",
        explain: "I：相鄰項差為 \\( 3d \\)（常數），正確。II：相鄰項差為 \\( 2d \\)（常數），正確。III：取 \\( 1, 2, 3 \\) 得 \\( 1, 4, 9 \\)，非等差，錯誤。答案：I and II only。"
    },
    {
        id: "seq29", topic: "seq", section: "A", diff: 2,
        q: "Find the sum of all integers between \\( 50 \\) and \\( 200 \\) inclusive that are divisible by \\( 7 \\).",
        opts: ["\\( 2520 \\)", "\\( 2590 \\)", "\\( 2646 \\)", "\\( 2772 \\)"],
        ans: 2,
        trick: "先找最小倍數 \\( 56 = 7\\times 8 \\) 與最大倍數 \\( 196 = 7\\times 28 \\)，項數為 \\( 28 - 8 + 1 = 21 \\)。",
        explain: "首項 \\( 56 \\)，尾項 \\( 196 \\)，項數 \\( 21 \\)。總和 \\( = \\frac{21}{2}(56 + 196) = 21 \\times 126 = 2646 \\)。"
    },
    {
        id: "seq30", topic: "seq", section: "A", diff: 2,
        q: "The value of a machine depreciates by \\( 10\\% \\) each year. If its initial value is \\( \\$50\\,000 \\), find the total depreciation of the machine in the first 4 years.",
        opts: ["\\(\\$17\\,195\\)", "\\(\\$32\\,805\\)", "\\(\\$20\\,000\\)", "\\(\\$13\\,550\\)"],
        ans: 0,
        trick: "總折舊額 = 原值 − 4 年後價值 \\( = 50\\,000(1 - 0.9^4) \\)，別誤答 4 年後價值 \\( 32\\,805 \\)。",
        explain: "4 年後價值 \\( = 50\\,000(0.9)^4 = 32\\,805 \\)，總折舊額 \\( = 50\\,000 - 32\\,805 = \\$17\\,195 \\)。"
    },
    {
        id: "seq31", topic: "seq", section: "A", diff: 2,
        q: "In a geometric sequence, the 2nd term is \\( 18 \\) and the 3rd term is \\( 12 \\). Find the sum to infinity of the sequence.",
        opts: ["\\( 27 \\)", "\\( 54 \\)", "\\( 81 \\)", "\\( 16.2 \\)"],
        ans: 2,
        trick: "先由 \\( r = \\frac{T_3}{T_2} = \\frac{2}{3} \\) 求出首項 \\( a = \\frac{18}{2/3} = 27 \\)，別誤用 \\( 18 \\) 作首項。",
        explain: "\\( r = \\frac{12}{18} = \\frac{2}{3} \\)，\\( a = \\frac{18}{2/3} = 27 \\)。\\( S_\\infty = \\frac{27}{1 - 2/3} = 81 \\)。"
    },
    {
        id: "seq32", topic: "seq", section: "A", diff: 2,
        q: "The 1st term and the common difference of an arithmetic sequence are \\( 45 \\) and \\( -6 \\) respectively. If the sum of the first \\( n \\) terms of the sequence is \\( 0 \\), find \\( n \\).",
        opts: ["\\( 8 \\)", "\\( 15 \\)", "\\( 17 \\)", "\\( 16 \\)"],
        ans: 3,
        trick: "\\( S_n = 0 \\) 等價於 \\( 2a + (n-1)d = 0 \\)，即 \\( 90 - 6(n-1) = 0 \\)。",
        explain: "\\( \\frac{n}{2}[2(45) + (n-1)(-6)] = 0 \\Rightarrow 90 - 6n + 6 = 0 \\Rightarrow 6n = 96 \\Rightarrow n = 16 \\)。"
    },
    {
        id: "seq33", topic: "seq", section: "B", diff: 3,
        q: "In an arithmetic sequence, the 5th term is three times the 2nd term, and the sum of the first 10 terms is \\( 200 \\). Find the 1st term of the sequence.",
        opts: ["\\( 2 \\)", "\\( 4 \\)", "\\( 3 \\)", "\\( 1 \\)"],
        ans: 0,
        trick: "由 \\( a + 4d = 3(a + d) \\) 先得 \\( d = 2a \\)，再代入 \\( S_{10} = 5(2a + 9d) \\)。",
        explain: "\\( a + 4d = 3a + 3d \\Rightarrow d = 2a \\)。\\( S_{10} = 5(2a + 18a) = 100a = 200 \\Rightarrow a = 2 \\)。"
    },
    {
        id: "seq34", topic: "seq", section: "B", diff: 3,
        q: "For the geometric sequence \\( 3, 6, 12, 24, \\ldots \\), find the least value of \\( n \\) such that the sum of the first \\( n \\) terms is greater than \\( 5000 \\).",
        opts: ["\\( 10 \\)", "\\( 11 \\)", "\\( 12 \\)", "\\( 13 \\)"],
        ans: 1,
        trick: "記熟 \\( 2^{10} = 1024,\\ 2^{11} = 2048 \\)，比對 \\( 3(2^n - 1) > 5000 \\)。",
        explain: "\\( S_n = \\frac{3(2^n - 1)}{2 - 1} = 3(2^n - 1) > 5000 \\Rightarrow 2^n > 1667.67 \\)。因 \\( 2^{10} = 1024 \\) 及 \\( 2^{11} = 2048 \\)，最小整數 \\( n = 11 \\)。"
    },
    {
        id: "seq35", topic: "seq", section: "B", diff: 3,
        q: "The sum to infinity of a geometric sequence is \\( 16 \\), and the sum to infinity of the squares of its terms is \\( \\frac{256}{3} \\). Find the common ratio of the sequence.",
        opts: ["\\( \\frac{1}{4} \\)", "\\( \\frac{1}{3} \\)", "\\( \\frac{1}{2} \\)", "\\( \\frac{2}{3} \\)"],
        ans: 2,
        trick: "各項平方成新等比數列（首項 \\( a^2 \\)、公比 \\( r^2 \\)），把 \\( a = 16(1-r) \\) 代入並約去 \\( 1-r \\)。",
        explain: "\\( \\frac{a}{1-r} = 16 \\) 且 \\( \\frac{a^2}{1-r^2} = \\frac{256}{3} \\)。代入 \\( a = 16(1-r) \\) 得 \\( \\frac{256(1-r)^2}{(1-r)(1+r)} = \\frac{256}{3} \\Rightarrow \\frac{1-r}{1+r} = \\frac{1}{3} \\Rightarrow r = \\frac{1}{2} \\)。"
    },
    {
        id: "seq36", topic: "seq", section: "B", diff: 3,
        q: "Three numbers form an increasing arithmetic sequence with sum \\( 24 \\). If \\( 1 \\), \\( 4 \\) and \\( 13 \\) are added to the 1st, 2nd and 3rd numbers respectively, the resulting three numbers form a geometric sequence. Find the common difference of the arithmetic sequence.",
        opts: ["\\( 3 \\)", "\\( 4 \\)", "\\( 5 \\)", "\\( 6 \\)"],
        ans: 0,
        trick: "設三數為 \\( 8-d,\\ 8,\\ 8+d \\)，遞增代表 \\( d > 0 \\)。",
        explain: "中間數 \\( = \\frac{24}{3} = 8 \\)，三數為 \\( 8-d, 8, 8+d \\)。新三數為 \\( 9-d, 12, 21+d \\)，故 \\( 12^2 = (9-d)(21+d) \\Rightarrow d^2 + 12d - 45 = 0 \\Rightarrow d = 3 \\) 或 \\( -15 \\)（捨去，因遞增）。"
    },
    {
        id: "seq37", topic: "seq", section: "B", diff: 3,
        q: "Find the maximum value of the sum of the first \\( n \\) terms of the arithmetic sequence \\( 47, 43, 39, \\ldots \\).",
        opts: ["\\( 297 \\)", "\\( 299 \\)", "\\( 300 \\)", "\\( 304 \\)"],
        ans: 2,
        trick: "求最後一個非負項 \\( T_n \\ge 0 \\) 的項數，累加到該項即得最大和。",
        explain: "\\( T_n = 47 - 4(n-1) = 51 - 4n \\ge 0 \\Rightarrow n \\le 12.75 \\)。取 \\( n = 12 \\)，\\( T_{12} = 3 \\)。最大和 \\( = S_{12} = \\frac{12}{2}(47 + 3) = 300 \\)。"
    },
    {
        id: "seq38", topic: "seq", section: "B", diff: 3,
        q: "A square \\( S_1 \\) has side length \\( 12\\text{ cm} \\). A second square \\( S_2 \\) is inscribed in \\( S_1 \\) by joining the midpoints of the four sides of \\( S_1 \\). This process is repeated indefinitely to form squares \\( S_1, S_2, S_3, \\ldots \\). Find the sum of the areas of all the squares.",
        opts: ["\\( 144\\text{ cm}^2 \\)", "\\( 216\\text{ cm}^2 \\)", "\\( 576\\text{ cm}^2 \\)", "\\( 288\\text{ cm}^2 \\)"],
        ans: 3,
        trick: "中點正方形的面積是原來的一半，故公比 \\( r = \\frac{1}{2} \\)。",
        explain: "\\( S_1 \\) 面積 \\( = 12^2 = 144\\text{ cm}^2 \\)，之後每個正方形面積為前一個的 \\( \\frac{1}{2} \\)。總面積 \\( = \\frac{144}{1 - 1/2} = 288\\text{ cm}^2 \\)。"
    },
    {
        id: "seq39", topic: "seq", section: "B", diff: 3,
        q: "The sum of the first \\( n \\) terms of a sequence is given by \\( S_n = 5(3^n - 1) \\). Find the 4th term of the sequence.",
        opts: ["\\( 135 \\)", "\\( 400 \\)", "\\( 405 \\)", "\\( 270 \\)"],
        ans: 3,
        trick: "\\( T_4 = S_4 - S_3 \\)，切勿誤代 \\( n = 4 \\) 入 \\( S_n \\)。",
        explain: "\\( S_4 = 5(81 - 1) = 400 \\)，\\( S_3 = 5(27 - 1) = 130 \\)，\\( T_4 = 400 - 130 = 270 \\)。"
    },
    {
        id: "seq40", topic: "seq", section: "B", diff: 3, lockOrder: true,
        q: "The sum of the first \\( n \\) terms of a sequence is \\( S_n = 2^{n+1} - 2 \\). Which of the following are true?<br>I. The 1st term of the sequence is \\( 2 \\).<br>II. The sequence is a geometric sequence.<br>III. \\( T_5 = 32 \\).",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 3,
        trick: "算 \\( T_1 = S_1 \\) 及 \\( T_n = S_n - S_{n-1} \\)，並驗證 \\( n=1 \\) 是否符合同一通項公式。",
        explain: "\\( T_1 = S_1 = 2^2 - 2 = 2 \\)（I 正確）。當 \\( n \\ge 2 \\)，\\( T_n = (2^{n+1}-2)-(2^n-2) = 2^n \\)，且 \\( 2^1 = T_1 \\)，故對所有 \\( n \\ge 1 \\) 皆有 \\( T_n = 2^n \\)，為等比數列（II 正確）。\\( T_5 = 2^5 = 32 \\)（III 正確）。"
    },
    {
        id: "seq41", topic: "seq", section: "B", diff: 3,
        q: "The \\( n \\)th term of a sequence is given by \\( T_n = 2n + 3^n \\). Find the sum of the first 5 terms of the sequence.",
        opts: ["\\( 393 \\)", "\\( 363 \\)", "\\( 253 \\)", "\\( 390 \\)"],
        ans: 0,
        trick: "拆成「等差數列和 \\( \\sum 2n \\)」加「等比數列和 \\( \\sum 3^n \\)」分開計算。",
        explain: "\\( \\sum_{n=1}^5 2n = 2+4+6+8+10 = 30 \\)；\\( \\sum_{n=1}^5 3^n = \\frac{3(3^5 - 1)}{3 - 1} = 363 \\)。總和 \\( = 30 + 363 = 393 \\)。"
    },
    {
        id: "seq42", topic: "seq", section: "B", diff: 3,
        q: "In a geometric sequence, the sum of the first 4 terms is \\( 45 \\) and the sum of the first 8 terms is \\( 765 \\). Find the common ratio of the sequence, given that it is positive.",
        opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 16 \\)"],
        ans: 0,
        trick: "利用因式分解 \\( \\frac{S_8}{S_4} = \\frac{r^8 - 1}{r^4 - 1} = r^4 + 1 \\)，一秒得出 \\( r^4 \\)。",
        explain: "\\( \\frac{S_8}{S_4} = r^4 + 1 = \\frac{765}{45} = 17 \\Rightarrow r^4 = 16 \\)。因公比為正，\\( r = 2 \\)。"
    },
    {
        id: "seq43", topic: "seq", section: "B", diff: 4,
        q: "Let \\( a_1, a_2, a_3, \\ldots \\) be an arithmetic sequence with positive terms and \\( a_5 = 12 \\). If \\( \\log_2 a_3 + \\log_2 a_7 = 7 \\), find the common difference of the sequence.",
        opts: ["\\( 2 \\)", "\\( -2 \\)", "\\( 4 \\)", "\\( 8 \\)"],
        ans: 0,
        trick: "對數相加變相乘得 \\( a_3 a_7 = 128 \\)，配合 \\( a_3 + a_7 = 2a_5 = 24 \\) 解二次方程；因無限項皆為正，\\( d \\ge 0 \\)。",
        explain: "\\( a_3 + a_7 = 2a_5 = 24 \\)，且 \\( \\log_2(a_3 a_7) = 7 \\Rightarrow a_3 a_7 = 128 \\)。解 \\( x^2 - 24x + 128 = 0 \\) 得 \\( \\{a_3, a_7\\} = \\{8, 16\\} \\)。因所有項皆為正數，公差必非負，故 \\( a_3 = 8,\\ a_7 = 16 \\)，\\( 4d = 16 - 8 \\Rightarrow d = 2 \\)。"
    },
    {
        id: "seq44", topic: "seq", section: "B", diff: 4,
        q: "An equilateral triangle \\( \\Delta_1 \\) has side length \\( 16\\text{ cm} \\). A second equilateral triangle \\( \\Delta_2 \\) is formed by joining the midpoints of the three sides of \\( \\Delta_1 \\), and a circle \\( C_1 \\) is inscribed in \\( \\Delta_2 \\). Next, an equilateral triangle \\( \\Delta_3 \\) is formed by joining the midpoints of \\( \\Delta_2 \\), and a circle \\( C_2 \\) is inscribed in \\( \\Delta_3 \\). This process is repeated indefinitely. Find the sum of the areas of all the circles \\( C_1, C_2, C_3, \\ldots \\) in terms of \\( \\pi \\).",
        opts: ["\\( \\frac{32\\pi}{3}\\text{ cm}^2 \\)", "\\( \\frac{64\\pi}{9}\\text{ cm}^2 \\)", "\\( \\frac{256\\pi}{9}\\text{ cm}^2 \\)", "\\( \\frac{128\\pi}{3}\\text{ cm}^2 \\)"],
        ans: 1,
        trick: "注意 \\( C_1 \\) 內切於 \\( \\Delta_2 \\)（邊長 8），等邊三角形內切圓半徑 \\( r = \\frac{s}{2\\sqrt{3}} \\)，面積公比為 \\( (\\frac{1}{2})^2 = \\frac{1}{4} \\)。",
        explain: "\\( \\Delta_2 \\) 邊長為 \\( 8\\text{ cm} \\)，故 \\( C_1 \\) 半徑 \\( r_1 = \\frac{8}{2\\sqrt{3}} = \\frac{4}{\\sqrt{3}}\\text{ cm} \\)，面積 \\( A_1 = \\pi r_1^2 = \\frac{16\\pi}{3}\\text{ cm}^2 \\)。各圓相似比為 \\( \\frac{1}{2} \\)，面積公比為 \\( \\frac{1}{4} \\)。總面積 \\( = \\frac{16\\pi/3}{1 - 1/4} = \\frac{64\\pi}{9}\\text{ cm}^2 \\)。"
    },
    {
        id: "seq45", topic: "seq", section: "B", diff: 4,
        q: "The 1st, 4th and 10th terms of a non-constant arithmetic sequence are the 1st, 2nd and 3rd terms of a geometric sequence respectively. If the sum of the first 3 terms of the geometric sequence is \\( 63 \\), find the 6th term of the arithmetic sequence.",
        opts: ["\\( 9 \\)", "\\( 18 \\)", "\\( 24 \\)", "\\( 48 \\)"],
        ans: 2,
        trick: "用 \\( (a+3d)^2 = a(a+9d) \\) 及 \\( d \\neq 0 \\) 得出 \\( a = 3d \\)，即等比三項為 \\( 3d, 6d, 12d \\)。",
        explain: "\\( (a+3d)^2 = a(a+9d) \\Rightarrow 9d^2 = 3ad \\)。因 \\( d \\neq 0 \\)，\\( a = 3d \\)。等比首三項為 \\( 3d, 6d, 12d \\)，其和 \\( 21d = 63 \\Rightarrow d = 3 \\)，\\( a = 9 \\)。等差第 6 項 \\( T_6 = 9 + 5(3) = 24 \\)。"
    },
    {
        id: "seq46", topic: "seq", section: "B", diff: 4,
        q: "The sum of the first \\( n \\) terms of a sequence is \\( S_n = 3n^2 + kn \\), where \\( k \\) is a constant. If the 1st, 3rd and 11th terms of the sequence form a geometric sequence, find the sum of the first 10 terms of the sequence.",
        opts: ["\\( 300 \\)", "\\( 310 \\)", "\\( 320 \\)", "\\( 330 \\)"],
        ans: 1,
        trick: "由 \\( T_n = S_n - S_{n-1} = 6n - 3 + k \\) 表示出 \\( T_1, T_3, T_{11} \\)，再用等比中項求 \\( k \\)。",
        explain: "\\( T_n = (3n^2 + kn) - [3(n-1)^2 + k(n-1)] = 6n - 3 + k \\)。\\( T_1 = k+3,\\ T_3 = k+15,\\ T_{11} = k+63 \\)。由 \\( (k+15)^2 = (k+3)(k+63) \\) 得 \\( 30k + 225 = 66k + 189 \\Rightarrow k = 1 \\)。故 \\( S_{10} = 3(10)^2 + 1(10) = 310 \\)。"
    },
    {
        id: "seq47", topic: "seq", section: "B", diff: 4, lockOrder: true,
        q: "Let \\( x_1, x_2, x_3, \\ldots \\) be a sequence of positive numbers such that \\( \\log_3 x_n = 2n - 5 \\) for all positive integers \\( n \\). Which of the following are true?<br>I. \\( x_1, x_2, x_3, \\ldots \\) is a geometric sequence.<br>II. \\( x_1 + x_2 + \\cdots + x_n < \\frac{9^n}{243} \\) for all positive integers \\( n \\).<br>III. \\( x_1 x_2 \\cdots x_9 = 3^{45} \\).",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "還原 \\( x_n = 3^{2n-5} = \\frac{1}{27}\\cdot 9^{n-1} \\)，小心比較 II 中的分母 \\( 216 \\) 與 \\( 243 \\)。",
        explain: "\\( x_n = 3^{2n-5} \\)，公比為 \\( 9 \\)（I 正確）。\\( x_1+\\cdots+x_n = \\frac{1}{27}\\cdot\\frac{9^n-1}{8} = \\frac{9^n-1}{216} \\)；當 \\( n=1 \\) 時左式為 \\( \\frac{1}{27} \\)，右式為 \\( \\frac{9}{243} = \\frac{1}{27} \\)，不成立嚴格小於（II 錯誤）。\\( x_1\\cdots x_9 = 3^{\\sum_{n=1}^9 (2n-5)} = 3^{\\frac{9}{2}(-3+13)} = 3^{45} \\)（III 正確）。答案：I and III only。"
    },
    {
        id: "seq48", topic: "seq", section: "B", diff: 4,
        q: "Let \\( \\alpha \\) and \\( \\beta \\) be the roots of \\( x^2 - 12x + k = 0 \\), and let \\( \\gamma \\) and \\( \\delta \\) be the roots of \\( x^2 - 48x + m = 0 \\). If \\( \\alpha, \\beta, \\gamma, \\delta \\) form an increasing geometric sequence in that order, find \\( m - k \\).",
        opts: ["\\( 448 \\)", "\\( 512 \\)", "\\( 544 \\)", "\\( 480 \\)"],
        ans: 3,
        trick: "兩根之和 \\( \\alpha+\\beta = 12 \\) 與 \\( \\gamma+\\delta = 48 \\) 相除即得 \\( r^2 = 4 \\)，遞增故 \\( r = 2 \\)。",
        explain: "設該等比數列為 \\( a, ar, ar^2, ar^3 \\)。\\( a(1+r) = 12 \\) 且 \\( ar^2(1+r) = 48 \\)，相除得 \\( r^2 = 4 \\)。因數列遞增，\\( r = 2 \\)，從而 \\( a = 4 \\)，四項為 \\( 4, 8, 16, 32 \\)。故 \\( k = 4\\times 8 = 32 \\)，\\( m = 16\\times 32 = 512 \\)，\\( m - k = 480 \\)。"
    }
);
