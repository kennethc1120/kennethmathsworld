// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：二次方程、二次函數圖像與複數
DSE_MC_BANK.push(
  {
    id: "quad89", topic: "quad", section: "A", diff: 1,
    q: "Express \\( y = x^{2} - 10x + 18 \\) in the form \\( y = (x - h)^{2} + k \\).",
    opts: ["\\( y = (x - 5)^{2} + 7 \\)", "\\( y = (x + 5)^{2} - 7 \\)", "\\( y = (x - 5)^{2} - 7 \\)", "\\( y = (x - 10)^{2} - 82 \\)"],
    ans: 2,
    trick: "配方法：加上並減去一次項係數一半的平方 \\( \\left(\\dfrac{10}{2}\\right)^{2} = 25 \\)。",
    explain: "\\( y = (x^{2} - 10x + 25) - 25 + 18 = (x - 5)^{2} - 7 \\)。答案：C。"
  },
  {
    id: "quad90", topic: "quad", section: "A", diff: 1,
    q: "Solve the equation \\( (x + 4)^{2} = 5(x + 4) \\).",
    opts: ["\\( x = -4 \\text{ or } 1 \\)", "\\( x = 1 \\text{ only} \\)", "\\( x = -4 \\text{ or } 5 \\)", "\\( x = 4 \\text{ or } 1 \\)"],
    ans: 0,
    trick: "切勿兩邊同除 \\( (x + 4) \\) 而遺失根 \\( x = -4 \\)！必須全部移到左邊抽公因式。",
    explain: "\\( (x + 4)^{2} - 5(x + 4) = 0 \\Rightarrow (x + 4)(x + 4 - 5) = 0 \\Rightarrow (x + 4)(x - 1) = 0 \\Rightarrow x = -4 \\) 或 \\( 1 \\)。答案：A。"
  },
  {
    id: "quad91", topic: "quad", section: "A", diff: 1,
    q: "Find the number of \\( x \\)-intercepts of the graph of \\( y = 4x^{2} - 12x + 9 \\).",
    opts: ["\\( 0 \\)", "\\( 1 \\)", "\\( 2 \\)", "\\( 3 \\)"],
    ans: 1,
    trick: "計算判別式 \\( \\Delta = b^{2} - 4ac \\)：\\( \\Delta > 0 \\) 有 \\( 2 \\) 個，\\( \\Delta = 0 \\) 有 \\( 1 \\) 個，\\( \\Delta < 0 \\) 則為 \\( 0 \\) 個。",
    explain: "\\( \\Delta = (-12)^{2} - 4(4)(9) = 144 - 144 = 0 \\)（即 \\( y = (2x - 3)^{2} \\)），故圖像與 \\( x \\) 軸只有 \\( 1 \\) 個交點。答案：B。"
  },
  {
    id: "quad92", topic: "quad", section: "A", diff: 1,
    q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of \\( 3x^{2} + 9x - 7 = 0 \\), find the value of \\( (\\alpha + 2)(\\beta + 2) \\).",
    opts: ["\\( \\dfrac{13}{3} \\)", "\\( -\\dfrac{25}{3} \\)", "\\( -\\dfrac{5}{3} \\)", "\\( -\\dfrac{13}{3} \\)"],
    ans: 3,
    trick: "展開成 \\( \\alpha\\beta + 2(\\alpha + \\beta) + 4 \\)，再代入韋達定理 \\( \\alpha + \\beta = -\\dfrac{b}{a},\\; \\alpha\\beta = \\dfrac{c}{a} \\)。",
    explain: "\\( \\alpha + \\beta = -\\dfrac{9}{3} = -3 \\)，\\( \\alpha\\beta = -\\dfrac{7}{3} \\)。故 \\( (\\alpha + 2)(\\beta + 2) = \\alpha\\beta + 2(\\alpha + \\beta) + 4 = -\\dfrac{7}{3} + 2(-3) + 4 = -\\dfrac{13}{3} \\)。答案：D。"
  },
  {
    id: "quad93", topic: "quad", section: "A", diff: 1,
    q: "Find the coordinates of the vertex of the graph of \\( y = -x^{2} + 6x - 4 \\).",
    opts: ["\\( (3, 5) \\)", "\\( (-3, 5) \\)", "\\( (3, -13) \\)", "\\( (6, -4) \\)"],
    ans: 0,
    trick: "先用公式 \\( x = -\\dfrac{b}{2a} \\) 秒算頂點橫坐標，再代回原式求縱坐標！",
    explain: "頂點 \\( x = -\\dfrac{6}{2(-1)} = 3 \\)，代入得 \\( y = -(3)^{2} + 6(3) - 4 = -9 + 18 - 4 = 5 \\)，故頂點為 \\( (3, 5) \\)。答案：A。"
  },
  {
    id: "quad94", topic: "quad", section: "A", diff: 1,
    q: "If the quadratic equation \\( 2x^{2} + kx + 8 = 0 \\) has equal real roots and \\( k > 0 \\), find the value of \\( k \\).",
    opts: ["\\( 4 \\)", "\\( 16 \\)", "\\( 8 \\)", "\\( 4\\sqrt{2} \\)"],
    ans: 2,
    trick: "等實根即 \\( \\Delta = 0 \\)，留意題目限定 \\( k > 0 \\)。",
    explain: "\\( \\Delta = k^{2} - 4(2)(8) = 0 \\Rightarrow k^{2} = 64 \\)。因 \\( k > 0 \\)，故 \\( k = 8 \\)。答案：C。"
  },
  {
    id: "quad95", topic: "quad", section: "A", diff: 1,
    q: "Form a quadratic equation in \\( x \\) whose roots are \\( \\dfrac{2}{3} \\) and \\( -4 \\).",
    opts: ["\\( 3x^{2} - 10x - 8 = 0 \\)", "\\( 3x^{2} + 10x - 8 = 0 \\)", "\\( 3x^{2} + 10x + 8 = 0 \\)", "\\( 3x^{2} - 14x - 8 = 0 \\)"],
    ans: 1,
    trick: "直接由因式 \\( (3x - 2)(x + 4) = 0 \\) 展開最快捷，毋須處理分數！",
    explain: "以 \\( \\dfrac{2}{3} \\) 及 \\( -4 \\) 為根的方程為 \\( (3x - 2)(x + 4) = 0 \\Rightarrow 3x^{2} + 10x - 8 = 0 \\)。答案：B。"
  },
  {
    id: "quad96", topic: "quad", section: "A", diff: 2,
    q: "If the quadratic equation \\( x^{2} - 4x + (k - 1) = 0 \\) has real roots, find the range of values of \\( k \\).",
    opts: ["\\( k < 5 \\)", "\\( k \\ge 5 \\)", "\\( k \\le 3 \\)", "\\( k \\le 5 \\)"],
    ans: 3,
    trick: "DSE 必考字眼：「real roots（實根）」包含等實根，必須用 \\( \\Delta \\ge 0 \\) 而非 \\( > 0 \\)！",
    explain: "\\( \\Delta = (-4)^{2} - 4(1)(k - 1) \\ge 0 \\Rightarrow 16 - 4k + 4 \\ge 0 \\Rightarrow 4k \\le 20 \\Rightarrow k \\le 5 \\)。答案：D。"
  },
  {
    id: "quad97", topic: "quad", section: "A", diff: 2,
    q: "The graph of \\( y = 2(x - 1)^{2} + 3 \\) is translated \\( 4 \\) units to the left and \\( 5 \\) units downwards. Find the equation of the new graph.",
    opts: ["\\( y = 2(x + 3)^{2} - 2 \\)", "\\( y = 2(x - 5)^{2} - 2 \\)", "\\( y = 2(x + 3)^{2} + 8 \\)", "\\( y = 2(x - 5)^{2} + 8 \\)"],
    ans: 0,
    trick: "平移口訣「左加右減、上加下減」，或直接把頂點 \\( (1, 3) \\) 左移 \\( 4 \\)、下移 \\( 5 \\) 至 \\( (-3, -2) \\)！",
    explain: "原頂點 \\( (1, 3) \\) 向左平移 \\( 4 \\) 單位及向下平移 \\( 5 \\) 單位後成為 \\( (1 - 4, 3 - 5) = (-3, -2) \\)，故新方程為 \\( y = 2(x + 3)^{2} - 2 \\)。答案：A。"
  },
  {
    id: "quad98", topic: "quad", section: "A", diff: 2,
    q: "If the graph of \\( y = x^{2} - 4x + 7 \\) is reflected about the \\( x \\)-axis, find the coordinates of the vertex of the resulting graph.",
    opts: ["\\( (-2, 3) \\)", "\\( (-2, -3) \\)", "\\( (2, -3) \\)", "\\( (2, 3) \\)"],
    ans: 2,
    trick: "先配方求原頂點，沿 \\( x \\) 軸反射會令 \\( y \\) 坐標變號而 \\( x \\) 坐標不變！",
    explain: "\\( y = (x - 2)^{2} + 3 \\)，原頂點為 \\( (2, 3) \\)。沿 \\( x \\) 軸反射後，新頂點坐標為 \\( (2, -3) \\)。答案：C。"
  },
  {
    id: "quad99", topic: "quad", section: "A", diff: 2,
    q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of \\( x^{2} - 7x + 9 = 0 \\), find the value of \\( (\\alpha - \\beta)^{2} \\).",
    opts: ["\\( 31 \\)", "\\( 13 \\)", "\\( 85 \\)", "\\( 40 \\)"],
    ans: 1,
    trick: "牢記恆等式 \\( (\\alpha - \\beta)^{2} = (\\alpha + \\beta)^{2} - 4\\alpha\\beta \\)（減 \\( 4\\alpha\\beta \\) 不是 \\( 2\\alpha\\beta \\)！）。",
    explain: "\\( \\alpha + \\beta = 7 \\)，\\( \\alpha\\beta = 9 \\)，故 \\( (\\alpha - \\beta)^{2} = (\\alpha + \\beta)^{2} - 4\\alpha\\beta = 7^{2} - 4(9) = 49 - 36 = 13 \\)。答案：B。"
  },
  {
    id: "quad100", topic: "quad", section: "A", diff: 2,
    q: "Find the \\( x \\)-coordinates of the points of intersection of the straight line \\( y = 3x - 2 \\) and the parabola \\( y = x^{2} - x + 1 \\).",
    opts: ["\\( -1 \\text{ and } -3 \\)", "\\( -1 \\text{ and } 3 \\)", "\\( 1 \\text{ and } -3 \\)", "\\( 1 \\text{ and } 3 \\)"],
    ans: 3,
    trick: "聯立消去 \\( y \\)，移項成標準二次方程後十字相乘分解。",
    explain: "\\( x^{2} - x + 1 = 3x - 2 \\Rightarrow x^{2} - 4x + 3 = 0 \\Rightarrow (x - 1)(x - 3) = 0 \\Rightarrow x = 1 \\) 或 \\( x = 3 \\)。答案：D。"
  },
  {
    id: "quad101", topic: "quad", section: "A", diff: 2,
    q: "The graph of \\( y = ax^{2} + bx + c \\) opens upwards, cuts the negative \\( y \\)-axis, and has its vertex in the fourth quadrant. Which of the following must be true?<br>I. \\( a > 0 \\)<br>II. \\( ab > 0 \\)<br>III. \\( c < 0 \\)",
    opts: ["I only", "I and II only", "I and III only", "I, II and III"],
    ans: 2,
    trick: "開口向上 \\( \\Rightarrow a > 0 \\)；對稱軸口訣「左同右異」：頂點在第四象限（\\( y \\) 軸右方），故 \\( a, b \\) 異號即 \\( ab < 0 \\)！",
    explain: "開口向上得 \\( a > 0 \\)（I 正確）；交負 \\( y \\) 軸得 \\( c < 0 \\)（III 正確）；頂點在第四象限，故 \\( -\\dfrac{b}{2a} > 0 \\)，因 \\( a > 0 \\) 得 \\( b < 0 \\)，從而 \\( ab < 0 \\)（II 錯誤）。答案：C。"
  },
  {
    id: "quad102", topic: "quad", section: "A", diff: 2,
    q: "If the straight line \\( y = 4x + k \\) touches the parabola \\( y = x^{2} + 2x + 5 \\), find the value of \\( k \\).",
    opts: ["\\( 4 \\)", "\\( 6 \\)", "\\( -4 \\)", "\\( 5 \\)"],
    ans: 0,
    trick: "相切代表聯立方程只有一個重根，即判別式 \\( \\Delta = 0 \\)。",
    explain: "聯立得 \\( x^{2} + 2x + 5 = 4x + k \\Rightarrow x^{2} - 2x + (5 - k) = 0 \\)。由相切條件 \\( \\Delta = (-2)^{2} - 4(1)(5 - k) = 0 \\Rightarrow 4 - 20 + 4k = 0 \\Rightarrow k = 4 \\)。答案：A。"
  },
  {
    id: "quad103", topic: "quad", section: "A", diff: 3,
    q: "If the quadratic equation \\( x^{2} + (k - 2)x + 4 = 0 \\) has no real roots, find the range of values of \\( k \\).",
    opts: ["\\( k < -2 \\text{ or } k > 6 \\)", "\\( -2 < k < 6 \\)", "\\( -6 < k < 2 \\)", "\\( -2 \\le k \\le 6 \\)"],
    ans: 1,
    trick: "沒有實根即 \\( \\Delta < 0 \\)，利用平方差 \\( (k - 2)^{2} - 4^{2} < 0 \\) 迅速分解求區間！",
    explain: "\\( \\Delta = (k - 2)^{2} - 16 < 0 \\Rightarrow (k - 2 - 4)(k - 2 + 4) < 0 \\Rightarrow (k - 6)(k + 2) < 0 \\Rightarrow -2 < k < 6 \\)。答案：B。"
  },
  {
    id: "quad104", topic: "quad", section: "A", diff: 3,
    q: "The graph of \\( y = a(x - h)^{2} + k \\) opens downwards and does not intersect the \\( x \\)-axis. Its vertex lies in the third quadrant. Which of the following must be true?<br>I. \\( a < 0 \\)<br>II. \\( h < 0 \\)<br>III. \\( ak > 0 \\)",
    opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
    ans: 3,
    trick: "頂點坐標直接讀出為 \\( (h, k) \\)，在第三象限即 \\( h < 0 \\) 且 \\( k < 0 \\)；負負得正故 \\( ak > 0 \\)！",
    explain: "開口向下得 \\( a < 0 \\)（I 正確）；頂點 \\( (h, k) \\) 在第三象限，故 \\( h < 0 \\)（II 正確）且 \\( k < 0 \\)；因此 \\( ak > 0 \\)（III 正確）。答案：D。"
  },
  {
    id: "quad105", topic: "quad", section: "A", diff: 3,
    q: "A cinema sells tickets at \\( \\$80 \\) each and averages \\( 200 \\) spectators per show. For every \\( \\$5 \\) increase in the ticket price, the number of spectators decreases by \\( 10 \\). Find the maximum possible revenue per show.",
    opts: ["\\( \\$16\\,200 \\)", "\\( \\$16\\,000 \\)", "\\( \\$16\\,500 \\)", "\\( \\$18\\,000 \\)"],
    ans: 0,
    trick: "設加價次數為 \\( x \\)，收入 \\( R = (80 + 5x)(200 - 10x) \\)，找兩根 \\( -16 \\) 與 \\( 20 \\) 的中點 \\( x = 2 \\) 代入即秒殺！",
    explain: "設加價 \\( x \\) 次，收入 \\( R = (80 + 5x)(200 - 10x) = 50(16 + x)(20 - x) = -50(x - 2)^{2} + 16\\,200 \\)，故最高收入為 \\( \\$16\\,200 \\)。答案：A。"
  },
  {
    id: "quad106", topic: "quad", section: "A", diff: 3,
    q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of \\( 2x^{2} - 5x + 4 = 0 \\), form a quadratic equation in \\( x \\) whose roots are \\( \\dfrac{1}{\\alpha} \\) and \\( \\dfrac{1}{\\beta} \\).",
    opts: ["\\( 4x^{2} + 5x + 2 = 0 \\)", "\\( 2x^{2} + 5x + 4 = 0 \\)", "\\( 4x^{2} - 5x + 2 = 0 \\)", "\\( 4x^{2} - 5x - 2 = 0 \\)"],
    ans: 2,
    trick: "倒數根秒殺神技：把原方程的係數次序完全倒轉（\\( ax^{2} + bx + c = 0 \\to cx^{2} + bx + a = 0 \\)）！",
    explain: "\\( \\alpha + \\beta = \\dfrac{5}{2} \\)，\\( \\alpha\\beta = 2 \\)。新兩根之和 \\( = \\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{\\alpha + \\beta}{\\alpha\\beta} = \\dfrac{5}{4} \\)，新兩根之積 \\( = \\dfrac{1}{\\alpha\\beta} = \\dfrac{1}{2} \\)，方程為 \\( x^{2} - \\dfrac{5}{4}x + \\dfrac{1}{2} = 0 \\Rightarrow 4x^{2} - 5x + 2 = 0 \\)。答案：C。"
  },
  {
    id: "quad107", topic: "quad", section: "A", diff: 3,
    q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of \\( x^{2} - 4x + 2 = 0 \\), find the value of \\( \\dfrac{1}{\\alpha^{2}} + \\dfrac{1}{\\beta^{2}} \\).",
    opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 6 \\)"],
    ans: 1,
    trick: "通分得 \\( \\dfrac{\\alpha^{2} + \\beta^{2}}{(\\alpha\\beta)^{2}} = \\dfrac{(\\alpha + \\beta)^{2} - 2\\alpha\\beta}{(\\alpha\\beta)^{2}} \\)，一步代入韋達定理。",
    explain: "\\( \\alpha + \\beta = 4 \\)，\\( \\alpha\\beta = 2 \\)。原式 \\( = \\dfrac{(\\alpha + \\beta)^{2} - 2\\alpha\\beta}{(\\alpha\\beta)^{2}} = \\dfrac{4^{2} - 2(2)}{2^{2}} = \\dfrac{12}{4} = 3 \\)。答案：B。"
  },
  {
    id: "quad108", topic: "quad", section: "A", diff: 3,
    q: "The straight line \\( y = 2x + 1 \\) intersects the parabola \\( y = x^{2} - 4x + 7 \\) at points \\( A \\) and \\( B \\). Find the coordinates of the midpoint of \\( AB \\).",
    opts: ["\\( (6, 13) \\)", "\\( (3, 4) \\)", "\\( (-3, -5) \\)", "\\( (3, 7) \\)"],
    ans: 3,
    trick: "毋須解出 \\( A, B \\) 的根號坐標！中點橫坐標為 \\( \\dfrac{\\alpha + \\beta}{2} \\)，再代回直線方程即得縱坐標！",
    explain: "聯立得 \\( x^{2} - 4x + 7 = 2x + 1 \\Rightarrow x^{2} - 6x + 6 = 0 \\)。兩交點橫坐標之和為 \\( 6 \\)，故中點橫坐標 \\( x = \\dfrac{6}{2} = 3 \\)，代入直線得 \\( y = 2(3) + 1 = 7 \\)，中點為 \\( (3, 7) \\)。答案：D。"
  },
  {
    id: "quad109", topic: "quad", section: "B", diff: 3,
    q: "Find the imaginary part of \\( \\dfrac{7 - 4i}{2 + i} + i^{2027} \\).",
    opts: ["\\( -4 \\)", "\\( -4i \\)", "\\( -2 \\)", "\\( 2 \\)"],
    ans: 0,
    trick: "經典陷阱：複數 \\( a + bi \\) 的「虛部（imaginary part）」是實數 \\( b \\)，絕對不含 \\( i \\)！",
    explain: "\\( \\dfrac{(7 - 4i)(2 - i)}{2^{2} + 1^{2}} = \\dfrac{14 - 7i - 8i - 4}{5} = \\dfrac{10 - 15i}{5} = 2 - 3i \\)。又 \\( i^{2027} = i^{4(506)+3} = i^{3} = -i \\)，故原式 \\( = (2 - 3i) - i = 2 - 4i \\)，其虛部為 \\( -4 \\)。答案：A。"
  },
  {
    id: "quad110", topic: "quad", section: "B", diff: 3,
    q: "Evaluate \\( i + 2i^{2} + 3i^{3} + 4i^{4} + 5i^{5} + 6i^{6} + 7i^{7} + 8i^{8} \\).",
    opts: ["\\( 4 + 4i \\)", "\\( -4 - 4i \\)", "\\( 4 - 4i \\)", "\\( -4 + 4i \\)"],
    ans: 2,
    trick: "每連續 \\( 4 \\) 項為一組：\\( (i - 2 - 3i + 4) = 2 - 2i \\)，下一組結果完全相同，直接乘 \\( 2 \\) 秒殺！",
    explain: "前四項：\\( i - 2 - 3i + 4 = 2 - 2i \\)；後四項：\\( 5i - 6 - 7i + 8 = 2 - 2i \\)。合計 \\( = (2 - 2i) + (2 - 2i) = 4 - 4i \\)。答案：C。"
  },
  {
    id: "quad111", topic: "quad", section: "B", diff: 3,
    q: "If \\( k \\) is a real number such that \\( \\dfrac{k + 6i}{3 - 2i} \\) is a real number, find the value of \\( k \\).",
    opts: ["\\( 9 \\)", "\\( -9 \\)", "\\( 4 \\)", "\\( -4 \\)"],
    ans: 1,
    trick: "分子分母同乘共軛複數 \\( 3 + 2i \\) 後令虛部為 \\( 0 \\)；或直接看實虛部成比例 \\( \\dfrac{k}{3} = \\dfrac{6}{-2} \\) 秒殺！",
    explain: "\\( \\dfrac{(k + 6i)(3 + 2i)}{3^{2} + 2^{2}} = \\dfrac{(3k - 12) + (2k + 18)i}{13} \\)。因結果為實數，虛部為零：\\( 2k + 18 = 0 \\Rightarrow k = -9 \\)。答案：B。"
  },
  {
    id: "quad112", topic: "quad", section: "B", diff: 3,
    q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of \\( x^{2} - 3x - 2 = 0 \\), form a quadratic equation in \\( x \\) whose roots are \\( \\alpha^{2} \\) and \\( \\beta^{2} \\).",
    opts: ["\\( x^{2} - 5x + 4 = 0 \\)", "\\( x^{2} - 13x - 4 = 0 \\)", "\\( x^{2} + 13x + 4 = 0 \\)", "\\( x^{2} - 13x + 4 = 0 \\)"],
    ans: 3,
    trick: "先算新兩根之和 \\( \\alpha^{2} + \\beta^{2} \\) 與新兩根之積 \\( (\\alpha\\beta)^{2} \\)，留意積一定是正數 \\( (-2)^{2} = +4 \\)！",
    explain: "\\( \\alpha + \\beta = 3 \\)，\\( \\alpha\\beta = -2 \\)。\\( \\alpha^{2} + \\beta^{2} = 3^{2} - 2(-2) = 13 \\)，\\( \\alpha^{2}\\beta^{2} = (-2)^{2} = 4 \\)，故新方程為 \\( x^{2} - 13x + 4 = 0 \\)。答案：D。"
  },
  {
    id: "quad113", topic: "quad", section: "B", diff: 3,
    q: "If \\( x \\) and \\( y \\) are real numbers such that \\( (2 + i)x + (1 - 3i)y = 5 - 8i \\), find the value of \\( x - y \\).",
    opts: ["\\( -2 \\)", "\\( 2 \\)", "\\( 4 \\)", "\\( -4 \\)"],
    ans: 0,
    trick: "把左邊分成實部與虛部，分別與右邊的 \\( 5 \\) 及 \\( -8 \\) 相等，列出二元一次聯立方程。",
    explain: "比較實部得 \\( 2x + y = 5 \\)；比較虛部得 \\( x - 3y = -8 \\)。解聯立方程得 \\( x = 1,\\; y = 3 \\)，故 \\( x - y = 1 - 3 = -2 \\)。答案：A。"
  },
  {
    id: "quad114", topic: "quad", section: "B", diff: 3,
    q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of \\( x^{2} + 4x + 2 = 0 \\), find the value of \\( \\alpha^{3} + \\beta^{3} \\).",
    opts: ["\\( -88 \\)", "\\( -40 \\)", "\\( 40 \\)", "\\( -56 \\)"],
    ans: 1,
    trick: "運用立方和公式 \\( \\alpha^{3} + \\beta^{3} = (\\alpha + \\beta)^{3} - 3\\alpha\\beta(\\alpha + \\beta) \\)，留意正負號！",
    explain: "\\( \\alpha + \\beta = -4 \\)，\\( \\alpha\\beta = 2 \\)。故 \\( \\alpha^{3} + \\beta^{3} = (-4)^{3} - 3(2)(-4) = -64 + 24 = -40 \\)。答案：B。"
  },
  {
    id: "quad115", topic: "quad", section: "B", diff: 4,
    q: "If \\( \\alpha \\ne \\beta \\) and \\( \\alpha^{2} - 5\\alpha + 3 = 0 \\) and \\( \\beta^{2} - 5\\beta + 3 = 0 \\), find the value of \\( \\alpha^{2} + 5\\beta \\).",
    opts: ["\\( 19 \\)", "\\( 28 \\)", "\\( 22 \\)", "\\( 25 \\)"],
    ans: 2,
    trick: "5** 降次神技：先用 \\( \\alpha^{2} = 5\\alpha - 3 \\) 把非對稱式化為對稱式 \\( 5(\\alpha + \\beta) - 3 \\)！",
    explain: "因 \\( \\alpha \\ne \\beta \\)，故 \\( \\alpha, \\beta \\) 為 \\( x^{2} - 5x + 3 = 0 \\) 的兩根，得 \\( \\alpha + \\beta = 5 \\)。又 \\( \\alpha^{2} = 5\\alpha - 3 \\)，故 \\( \\alpha^{2} + 5\\beta = 5\\alpha - 3 + 5\\beta = 5(\\alpha + \\beta) - 3 = 5(5) - 3 = 22 \\)。答案：C。"
  },
  {
    id: "quad116", topic: "quad", section: "B", diff: 4,
    q: "Let \\( u = \\dfrac{a + 3i}{1 - i} \\) and \\( v = \\dfrac{a - 3i}{1 + i} \\), where \\( a \\) is a real number. Which of the following must be true?<br>I. \\( u + v \\) is a real number.<br>II. The imaginary part of \\( u - v \\) is \\( a - 3 \\).<br>III. \\( uv = \\dfrac{a^{2} + 9}{2} \\).",
    opts: ["I only", "I and II only", "II and III only", "I and III only"],
    ans: 3,
    trick: "觀察到 \\( v = \\bar{u} \\)（共軛複數），或直接代 \\( a = 1 \\) 秒算 \\( u = -1 + 2i,\\; v = -1 - 2i \\) 驗證！",
    explain: "\\( u = \\dfrac{(a + 3i)(1 + i)}{2} = \\dfrac{(a - 3) + (a + 3)i}{2} \\)，\\( v = \\dfrac{(a - 3) - (a + 3)i}{2} \\)。故 \\( u + v = a - 3 \\)（實數，I 正確）；\\( u - v = (a + 3)i \\)，虛部為 \\( a + 3 \\)（II 錯誤）；\\( uv = \\dfrac{(a + 3i)(a - 3i)}{(1 - i)(1 + i)} = \\dfrac{a^{2} + 9}{2} \\)（III 正確）。答案：D。"
  },
  {
    id: "quad117", topic: "quad", section: "B", diff: 4,
    q: "Find the range of values of \\( k \\) such that \\( kx^{2} - 4kx + (k - 3) < 0 \\) for all real numbers \\( x \\).",
    opts: ["\\( -1 < k \\le 0 \\)", "\\( -1 < k < 0 \\)", "\\( k < -1 \\)", "\\( -1 \\le k \\le 0 \\)"],
    ans: 0,
    trick: "5** 必中陷阱：題目沒說「二次式」，必須單獨檢查 \\( k = 0 \\)！代入 \\( k = 0 \\) 得 \\( -3 < 0 \\) 恆成立！",
    explain: "情況 1：當 \\( k = 0 \\)，不等式化為 \\( -3 < 0 \\)，對所有實數 \\( x \\) 成立，故 \\( k = 0 \\) 符合條件。情況 2：當 \\( k \\ne 0 \\)，須 \\( k < 0 \\) 且 \\( \\Delta = (-4k)^{2} - 4k(k - 3) = 12k^{2} + 12k = 12k(k + 1) < 0 \\)，解得 \\( -1 < k < 0 \\)。合併兩種情況得 \\( -1 < k \\le 0 \\)。答案：A。"
  },
  {
    id: "quad118", topic: "quad", section: "B", diff: 4,
    q: "Let \\( k \\) be a real constant with \\( k \\ne 6 \\). If the quadratic equations \\( x^{2} + kx + 6 = 0 \\) and \\( x^{2} + 6x + k = 0 \\) have a common real root, find the value of \\( k \\).",
    opts: ["\\( -5 \\)", "\\( -7 \\)", "\\( 7 \\)", "\\( -6 \\)"],
    ans: 1,
    trick: "5** 公共根必殺技：設公共根為 \\( r \\)，兩式相減即時消去 \\( r^{2} \\) 求出 \\( r = 1 \\)！",
    explain: "設公共根為 \\( r \\)，則 \\( r^{2} + kr + 6 = 0 \\) 及 \\( r^{2} + 6r + k = 0 \\)。兩式相減得 \\( (k - 6)r + (6 - k) = 0 \\Rightarrow (k - 6)(r - 1) = 0 \\)。因 \\( k \\ne 6 \\)，故 \\( r = 1 \\)。代回首式得 \\( 1 + k + 6 = 0 \\Rightarrow k = -7 \\)。答案：B。"
  },
  {
    id: "quad119", topic: "quad", section: "B", diff: 4,
    q: "If \\( \\beta \\) is a non-real root of the equation \\( x^{2} + 2x + 4 = 0 \\), find the value of \\( \\beta^{6} + 3\\beta^{3} + 5 \\).",
    opts: ["\\( 45 \\)", "\\( -35 \\)", "\\( 93 \\)", "\\( 29 \\)"],
    ans: 2,
    trick: "5** 立方差降次：將 \\( \\beta^{2} + 2\\beta + 4 = 0 \\) 兩邊乘以 \\( (\\beta - 2) \\)，一秒得出 \\( \\beta^{3} = 8 \\)！",
    explain: "因 \\( \\beta^{2} + 2\\beta + 4 = 0 \\)，兩邊同乘 \\( (\\beta - 2) \\) 得 \\( \\beta^{3} - 8 = 0 \\Rightarrow \\beta^{3} = 8 \\)。故 \\( \\beta^{6} + 3\\beta^{3} + 5 = (\\beta^{3})^{2} + 3\\beta^{3} + 5 = 8^{2} + 3(8) + 5 = 64 + 24 + 5 = 93 \\)。答案：C。"
  },
  {
    id: "quad120", topic: "quad", section: "B", diff: 4,
    q: "The straight line \\( y = x + k \\) intersects the parabola \\( y = x^{2} - 3x + 5 \\) at two distinct points \\( A \\) and \\( B \\). If \\( AB = 4\\sqrt{2} \\), find the value of \\( k \\).",
    opts: ["\\( 1 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 5 \\)"],
    ans: 3,
    trick: "5** 弦長公式：直線斜率 \\( m = 1 \\)，故 \\( AB = \\sqrt{1 + m^{2}}|\\alpha - \\beta| = \\sqrt{2}|\\alpha - \\beta| \\)！",
    explain: "聯立得 \\( x^{2} - 4x + (5 - k) = 0 \\)，設兩根為 \\( \\alpha, \\beta \\)，則 \\( \\alpha + \\beta = 4 \\)、\\( \\alpha\\beta = 5 - k \\)。因 \\( A, B \\) 在 \\( y = x + k \\) 上，\\( AB^{2} = 2(\\alpha - \\beta)^{2} = 2[(\\alpha + \\beta)^{2} - 4\\alpha\\beta] = 2[16 - 4(5 - k)] = 32 \\Rightarrow 16 - 4(5 - k) = 16 \\Rightarrow k = 5 \\)。答案：D。"
  }
);
