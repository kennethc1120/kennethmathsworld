// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：二次方程、函數與複數
DSE_MC_BANK.push(
  {
    id: "quad49", topic: "quad", section: "A", diff: 1,
    q: "Solve the equation \\( (x - 3)(2x + 5) = 0 \\).",
    opts: ["\\( x = 3 \\text{ or } -\\dfrac{5}{2} \\)", "\\( x = -3 \\text{ or } \\dfrac{5}{2} \\)", "\\( x = 3 \\text{ or } \\dfrac{5}{2} \\)", "\\( x = -3 \\text{ or } -\\dfrac{5}{2} \\)"],
    ans: 0,
    trick: "兩因式乘積為零，令每個括號分別等於 \\( 0 \\) 即可。",
    explain: "\\( x - 3 = 0 \\Rightarrow x = 3 \\)；\\( 2x + 5 = 0 \\Rightarrow x = -\\dfrac{5}{2} \\)。答案：A。"
  },
  {
    id: "quad50", topic: "quad", section: "A", diff: 1,
    q: "Solve the equation \\( x^{2} - 5x = 0 \\).",
    opts: ["\\( x = 5 \\text{ only} \\)", "\\( x = 0 \\text{ or } 5 \\)", "\\( x = 0 \\text{ or } -5 \\)", "\\( x = \\pm 5 \\)"],
    ans: 1,
    trick: "切勿兩邊同除 \\( x \\) 而漏掉 \\( x = 0 \\) 的根！必須抽公因式 \\( x \\)。",
    explain: "\\( x(x - 5) = 0 \\Rightarrow x = 0 \\) 或 \\( x = 5 \\)。答案：B。"
  },
  {
    id: "quad51", topic: "quad", section: "A", diff: 1,
    q: "Find the discriminant of the quadratic equation \\( 3x^{2} - 4x + 2 = 0 \\).",
    opts: ["\\( 8 \\)", "\\( 40 \\)", "\\( -8 \\)", "\\( -40 \\)"],
    ans: 2,
    trick: "判別式 \\( \\Delta = b^{2} - 4ac \\)，注意 \\( (-4)^{2} = +16 \\)。",
    explain: "\\( \\Delta = (-4)^{2} - 4(3)(2) = 16 - 24 = -8 \\)。答案：C。"
  },
  {
    id: "quad52", topic: "quad", section: "A", diff: 1,
    q: "If the quadratic equation \\( x^{2} - 6x + k = 0 \\) has equal real roots, find the value of \\( k \\).",
    opts: ["\\( 3 \\)", "\\( -9 \\)", "\\( 6 \\)", "\\( 9 \\)"],
    ans: 3,
    trick: "重根（等實根）條件為 \\( \\Delta = 0 \\)，或直接配方成 \\( (x - 3)^{2} = 0 \\)。",
    explain: "\\( \\Delta = (-6)^{2} - 4(1)(k) = 0 \\Rightarrow 36 - 4k = 0 \\Rightarrow k = 9 \\)。答案：D。"
  },
  {
    id: "quad53", topic: "quad", section: "A", diff: 1,
    q: "Find the coordinates of the vertex of the parabola \\( y = 2(x - 4)^{2} + 5 \\).",
    opts: ["\\( (4, 5) \\)", "\\( (-4, 5) \\)", "\\( (4, -5) \\)", "\\( (2, 5) \\)"],
    ans: 0,
    trick: "頂點式 \\( y = a(x - h)^{2} + k \\) 的頂點為 \\( (h, k) \\)，括號內記得變號。",
    explain: "對照頂點式，\\( h = 4, k = 5 \\)，故頂點坐標為 \\( (4, 5) \\)。答案：A。"
  },
  {
    id: "quad54", topic: "quad", section: "A", diff: 1,
    q: "Find the \\( y \\)-intercept of the graph of \\( y = -3(x + 2)^{2} + 7 \\).",
    opts: ["\\( 7 \\)", "\\( -5 \\)", "\\( -12 \\)", "\\( 19 \\)"],
    ans: 1,
    trick: "求 \\( y \\) 截距永遠是代 \\( x = 0 \\)，切勿誤看常數項 \\( 7 \\)！",
    explain: "代 \\( x = 0 \\)，得 \\( y = -3(0 + 2)^{2} + 7 = -12 + 7 = -5 \\)。答案：B。"
  },
  {
    id: "quad55", topic: "quad", section: "A", diff: 1,
    q: "Find the equation of the axis of symmetry of the graph of \\( y = x^{2} + 8x - 3 \\).",
    opts: ["\\( x = 4 \\)", "\\( x = -8 \\)", "\\( x = -4 \\)", "\\( x = 8 \\)"],
    ans: 2,
    trick: "對稱軸公式：\\( x = -\\dfrac{b}{2a} \\)。",
    explain: "對稱軸為 \\( x = -\\dfrac{8}{2(1)} = -4 \\)。答案：C。"
  },
  {
    id: "quad56", topic: "quad", section: "A", diff: 1,
    q: "Find the sum and product of the roots of \\( 2x^{2} - 7x + 6 = 0 \\).",
    opts: ["\\( \\text{Sum} = -\\dfrac{7}{2},\\; \\text{Product} = 3 \\)", "\\( \\text{Sum} = 7,\\; \\text{Product} = 6 \\)", "\\( \\text{Sum} = \\dfrac{7}{2},\\; \\text{Product} = -3 \\)", "\\( \\text{Sum} = \\dfrac{7}{2},\\; \\text{Product} = 3 \\)"],
    ans: 3,
    trick: "兩根之和 \\( = -\\dfrac{b}{a} \\)、兩根之積 \\( = \\dfrac{c}{a} \\)，切記除以 \\( a = 2 \\)！",
    explain: "兩根之和 \\( = -\\dfrac{-7}{2} = \\dfrac{7}{2} \\)；兩根之積 \\( = \\dfrac{6}{2} = 3 \\)。答案：D。"
  },
  {
    id: "quad57", topic: "quad", section: "A", diff: 1,
    q: "If the quadratic equation \\( x^{2} + 2kx + 16 = 0 \\) has two distinct real roots, find the range of values of \\( k \\).",
    opts: ["\\( k < -4 \\text{ or } k > 4 \\)", "\\( -4 < k < 4 \\)", "\\( k > 4 \\)", "\\( k \\le -4 \\text{ or } k \\ge 4 \\)"],
    ans: 0,
    trick: "兩個相異實根代表 \\( \\Delta > 0 \\)，解 \\( k^{2} > 16 \\) 時要取兩邊！",
    explain: "\\( \\Delta = (2k)^{2} - 4(1)(16) > 0 \\Rightarrow 4k^{2} > 64 \\Rightarrow k^{2} > 16 \\Rightarrow k < -4 \\) 或 \\( k > 4 \\)。答案：A。"
  },
  {
    id: "quad58", topic: "quad", section: "A", diff: 1,
    q: "Find the minimum value of the function \\( y = x^{2} - 6x + 14 \\).",
    opts: ["\\( 3 \\)", "\\( 5 \\)", "\\( 14 \\)", "\\( -5 \\)"],
    ans: 1,
    trick: "配方法：\\( x^{2} - 6x + 14 = (x - 3)^{2} + 5 \\)，常數項即為極小值。",
    explain: "\\( y = (x - 3)^{2} - 9 + 14 = (x - 3)^{2} + 5 \\)，故極小值為 \\( 5 \\)。答案：B。"
  },
  {
    id: "quad59", topic: "quad", section: "A", diff: 2,
    q: "Solve the equation \\( (x - 2)^{2} = 3(x - 2) \\).",
    opts: ["\\( x = 5 \\text{ only} \\)", "\\( x = 2 \\text{ or } 3 \\)", "\\( x = 2 \\text{ or } 5 \\)", "\\( x = -2 \\text{ or } 5 \\)"],
    ans: 2,
    trick: "切勿兩邊同約 \\( (x - 2) \\)！移項抽公因式 \\( (x - 2) \\) 才不會漏根。",
    explain: "\\( (x - 2)^{2} - 3(x - 2) = 0 \\Rightarrow (x - 2)(x - 5) = 0 \\Rightarrow x = 2 \\) 或 \\( 5 \\)。答案：C。"
  },
  {
    id: "quad60", topic: "quad", section: "A", diff: 2,
    q: "Find the range of values of \\( k \\) such that the quadratic equation \\( kx^{2} + 4x + 1 = 0 \\) has no real roots.",
    opts: ["\\( k < 4 \\)", "\\( k \\ge 4 \\)", "\\( 0 < k < 4 \\)", "\\( k > 4 \\)"],
    ans: 3,
    trick: "無實根條件為 \\( \\Delta < 0 \\)，同時留意 \\( k > 4 \\) 已自動保證 \\( k \\neq 0 \\)。",
    explain: "\\( \\Delta = 4^{2} - 4(k)(1) < 0 \\Rightarrow 16 - 4k < 0 \\Rightarrow k > 4 \\)。答案：D。"
  },
  {
    id: "quad61", topic: "quad", section: "A", diff: 2,
    q: "Form a quadratic equation in \\( x \\) whose roots are \\( -3 \\) and \\( \\dfrac{1}{2} \\).",
    opts: ["\\( 2x^{2} + 5x - 3 = 0 \\)", "\\( 2x^{2} - 5x - 3 = 0 \\)", "\\( 2x^{2} + 5x + 3 = 0 \\)", "\\( 2x^{2} - 7x + 3 = 0 \\)"],
    ans: 0,
    trick: "直接把兩根寫成因式乘積 \\( (x + 3)(2x - 1) = 0 \\) 展開最快。",
    explain: "\\( (x + 3)(2x - 1) = 0 \\Rightarrow 2x^{2} + 5x - 3 = 0 \\)。答案：A。"
  },
  {
    id: "quad62", topic: "quad", section: "A", diff: 2,
    q: "Let \\( y = -2x^{2} + 12x - 11 \\). Find the maximum value of \\( y \\) and the corresponding value of \\( x \\).",
    opts: ["\\( \\text{Max} = 7 \\text{ at } x = -3 \\)", "\\( \\text{Max} = 7 \\text{ at } x = 3 \\)", "\\( \\text{Max} = -11 \\text{ at } x = 3 \\)", "\\( \\text{Max} = 25 \\text{ at } x = 3 \\)"],
    ans: 1,
    trick: "先用 \\( x = -\\dfrac{b}{2a} \\) 找對稱軸，再代回原式求極大值，比配方更不易出錯！",
    explain: "當 \\( x = -\\dfrac{12}{2(-2)} = 3 \\) 時，\\( y_{\\max} = -2(3)^{2} + 12(3) - 11 = -18 + 36 - 11 = 7 \\)。答案：B。"
  },
  {
    id: "quad63", topic: "quad", section: "A", diff: 2,
    q: "The graph of \\( y = ax^{2} + bx + c \\) opens downwards, has a positive \\( y \\)-intercept, and its vertex lies in the second quadrant. Which of the following is true?",
    opts: ["\\( a < 0,\\; b > 0,\\; c > 0 \\)", "\\( a < 0,\\; b < 0,\\; c < 0 \\)", "\\( a < 0,\\; b < 0,\\; c > 0 \\)", "\\( a > 0,\\; b < 0,\\; c > 0 \\)"],
    ans: 2,
    trick: "開口向下 \\( \\Rightarrow a < 0 \\)；正 \\( y \\) 截距 \\( \\Rightarrow c > 0 \\)；頂點在 \\( y \\) 軸左邊（左同右異）\\( \\Rightarrow a, b \\) 同號！",
    explain: "開口向下得 \\( a < 0 \\)；正 \\( y \\) 截距得 \\( c > 0 \\)；頂點 \\( x = -\\dfrac{b}{2a} < 0 \\)，因 \\( a < 0 \\)，故 \\( b < 0 \\)。答案：C。"
  },
  {
    id: "quad64", topic: "quad", section: "A", diff: 2,
    q: "If the graph of \\( y = 2x^{2} - 8x + k \\) touches the \\( x \\)-axis, find the value of \\( k \\).",
    opts: ["\\( 4 \\)", "\\( 16 \\)", "\\( -8 \\)", "\\( 8 \\)"],
    ans: 3,
    trick: "圖像與 \\( x \\) 軸相切（touches）代表只有一個交點，即 \\( \\Delta = 0 \\)。",
    explain: "\\( \\Delta = (-8)^{2} - 4(2)(k) = 0 \\Rightarrow 64 - 8k = 0 \\Rightarrow k = 8 \\)。答案：D。"
  },
  {
    id: "quad65", topic: "quad", section: "A", diff: 2,
    q: "A rectangular garden is fenced on three sides by \\( 40\\text{ m} \\) of wire, with the fourth side against a straight wall. Find the maximum possible area of the garden.",
    opts: ["\\( 200\\text{ m}^{2} \\)", "\\( 100\\text{ m}^{2} \\)", "\\( 400\\text{ m}^{2} \\)", "\\( 160\\text{ m}^{2} \\)"],
    ans: 0,
    trick: "設垂直牆的闊度為 \\( x \\)，則平行牆的長度為 \\( 40 - 2x \\)，建立面積的二次函數配方求極大值。",
    explain: "面積 \\( A = x(40 - 2x) = -2x^{2} + 40x = -2(x - 10)^{2} + 200 \\)，故最大面積為 \\( 200\\text{ m}^{2} \\)。答案：A。"
  },
  {
    id: "quad66", topic: "quad", section: "A", diff: 2,
    q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of \\( x^{2} - 5x + 3 = 0 \\), find the value of \\( \\alpha^{2} + \\beta^{2} \\).",
    opts: ["\\( 25 \\)", "\\( 19 \\)", "\\( 31 \\)", "\\( 16 \\)"],
    ans: 1,
    trick: "韋達定理配恆等式 \\( \\alpha^{2} + \\beta^{2} = (\\alpha + \\beta)^{2} - 2\\alpha\\beta \\)。",
    explain: "\\( \\alpha + \\beta = 5 \\)、\\( \\alpha\\beta = 3 \\)，故 \\( \\alpha^{2} + \\beta^{2} = 5^{2} - 2(3) = 19 \\)。答案：B。"
  },
  {
    id: "quad67", topic: "quad", section: "A", diff: 2,
    q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of \\( 2x^{2} + 6x - 5 = 0 \\), find the value of \\( \\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} \\).",
    opts: ["\\( -\\dfrac{6}{5} \\)", "\\( \\dfrac{5}{6} \\)", "\\( \\dfrac{6}{5} \\)", "\\( -\\dfrac{5}{6} \\)"],
    ans: 2,
    trick: "通分為 \\( \\dfrac{\\alpha + \\beta}{\\alpha\\beta} \\)（其實即等於 \\( -\\dfrac{b}{c} \\) 秒殺！）。",
    explain: "\\( \\alpha + \\beta = -3 \\)、\\( \\alpha\\beta = -\\dfrac{5}{2} \\)，故 \\( \\dfrac{1}{\\alpha} + \\dfrac{1}{\\beta} = \\dfrac{-3}{-\\frac{5}{2}} = \\dfrac{6}{5} \\)。答案：C。"
  },
  {
    id: "quad68", topic: "quad", section: "A", diff: 2,
    q: "The graph of \\( y = x^{2} + px + q \\) passes through \\( (0, 5) \\) and has its vertex at \\( (2, k) \\). Find the value of \\( k \\).",
    opts: ["\\( 5 \\)", "\\( -3 \\)", "\\( 9 \\)", "\\( 1 \\)"],
    ans: 3,
    trick: "由 \\( y \\) 截距得 \\( q = 5 \\)，由頂點 \\( x \\) 坐標 \\( -\\dfrac{p}{2} = 2 \\) 得 \\( p = -4 \\)，再代 \\( x = 2 \\) 求 \\( k \\)。",
    explain: "因過 \\( (0, 5) \\) 得 \\( q = 5 \\)；頂點橫坐標 \\( -\\dfrac{p}{2} = 2 \\Rightarrow p = -4 \\)。故 \\( k = 2^{2} - 4(2) + 5 = 1 \\)。答案：D。"
  },
  {
    id: "quad69", topic: "quad", section: "A", diff: 2,
    q: "Which of the following statements about the graph of \\( y = (x - 3)^{2} - 4 \\) is/are true?<br>I. The graph cuts the \\( x \\)-axis at two distinct points.<br>II. The \\( y \\)-intercept of the graph is \\( -4 \\).<br>III. The minimum value of \\( y \\) is \\( -4 \\).",
    opts: ["I and III only", "I only", "II and III only", "I, II and III"],
    ans: 0,
    trick: "頂點 \\( (3, -4) \\) 在 \\( x \\) 軸下方且開口向上，必與 \\( x \\) 軸交於兩點；\\( y \\) 截距要代 \\( x = 0 \\) 計算！",
    explain: "I：\\( (x - 3)^{2} = 4 \\Rightarrow x = 1 \\) 或 \\( 5 \\)，正確；II：代 \\( x = 0 \\) 得 \\( y = 9 - 4 = 5 \\neq -4 \\)，錯誤；III：極小值為 \\( -4 \\)，正確。答案：A。"
  },
  {
    id: "quad70", topic: "quad", section: "A", diff: 2,
    q: "If \\( x^{2} + 4x + c > 0 \\) for all real values of \\( x \\), find the range of values of \\( c \\).",
    opts: ["\\( c < 4 \\)", "\\( c > 4 \\)", "\\( c \\ge 4 \\)", "\\( c > -4 \\)"],
    ans: 1,
    trick: "開口向上且恆大於 \\( 0 \\)，代表圖像整條浮在 \\( x \\) 軸上方，與 \\( x \\) 軸無交點，即 \\( \\Delta < 0 \\)。",
    explain: "因 \\( a = 1 > 0 \\)，恆正條件為 \\( \\Delta = 4^{2} - 4(1)(c) < 0 \\Rightarrow 16 < 4c \\Rightarrow c > 4 \\)。答案：B。"
  },
  {
    id: "quad71", topic: "quad", section: "B", diff: 3,
    q: "Express \\( \\dfrac{5 + i}{1 - 2i} \\) in the form \\( a + bi \\), where \\( a \\) and \\( b \\) are real numbers.",
    opts: ["\\( \\dfrac{7}{5} + \\dfrac{11}{5}i \\)", "\\( \\dfrac{3}{5} - \\dfrac{11}{5}i \\)", "\\( \\dfrac{3}{5} + \\dfrac{11}{5}i \\)", "\\( 1 + 2i \\)"],
    ans: 2,
    trick: "分子分母同乘分母的共軛複數 \\( 1 + 2i \\)，留意 \\( i^{2} = -1 \\)。",
    explain: "原式 \\( = \\dfrac{(5 + i)(1 + 2i)}{1^{2} + 2^{2}} = \\dfrac{5 + 11i + 2i^{2}}{5} = \\dfrac{3 + 11i}{5} = \\dfrac{3}{5} + \\dfrac{11}{5}i \\)。答案：C。"
  },
  {
    id: "quad72", topic: "quad", section: "B", diff: 3,
    q: "Find the value of \\( i^{2025} + i^{2026} + i^{2027} + i^{2028} + i^{2029} \\).",
    opts: ["\\( 0 \\)", "\\( -i \\)", "\\( 1 \\)", "\\( i \\)"],
    ans: 3,
    trick: "\\( i \\) 的任意連續四次方之和必為 \\( 0 \\)！前四項抵銷後只剩最後一項 \\( i^{2029} \\)。",
    explain: "\\( i^{2025} + i^{2026} + i^{2027} + i^{2028} = 0 \\)，餘下 \\( i^{2029} = i^{4 \\times 507 + 1} = i \\)。答案：D。"
  },
  {
    id: "quad73", topic: "quad", section: "B", diff: 3,
    q: "If \\( k \\) is a real number and the real part of \\( \\dfrac{k + 3i}{2 - i} \\) is \\( 1 \\), find \\( k \\).",
    opts: ["\\( 4 \\)", "\\( 1 \\)", "\\( -4 \\)", "\\( 7 \\)"],
    ans: 0,
    trick: "化實分母後只需抽出分子的實部，令其除以 \\( 5 \\) 等於 \\( 1 \\)。",
    explain: "\\( \\dfrac{(k + 3i)(2 + i)}{2^{2} + 1^{2}} = \\dfrac{(2k - 3) + (k + 6)i}{5} \\)，由 \\( \\dfrac{2k - 3}{5} = 1 \\) 得 \\( 2k = 8 \\Rightarrow k = 4 \\)。答案：A。"
  },
  {
    id: "quad74", topic: "quad", section: "B", diff: 3,
    q: "If \\( \\dfrac{a + 2i}{1 + i} = 3 - bi \\), where \\( a \\) and \\( b \\) are real numbers, find \\( a + b \\).",
    opts: ["\\( 3 \\)", "\\( 5 \\)", "\\( 4 \\)", "\\( 7 \\)"],
    ans: 1,
    trick: "直接把分母 \\( (1 + i) \\) 乘到右邊展開，比較實部與虛部比做複數除法快得多！",
    explain: "\\( a + 2i = (3 - bi)(1 + i) = (3 + b) + (3 - b)i \\)。由虛部 \\( 3 - b = 2 \\Rightarrow b = 1 \\)；由實部 \\( a = 3 + b = 4 \\)，故 \\( a + b = 5 \\)。答案：B。"
  },
  {
    id: "quad75", topic: "quad", section: "B", diff: 3,
    q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of \\( x^{2} - 4x + 6 = 0 \\), find the quadratic equation whose roots are \\( \\alpha + 1 \\) and \\( \\beta + 1 \\).",
    opts: ["\\( x^{2} - 6x + 7 = 0 \\)", "\\( x^{2} + 6x + 11 = 0 \\)", "\\( x^{2} - 6x + 11 = 0 \\)", "\\( x^{2} - 2x + 3 = 0 \\)"],
    ans: 2,
    trick: "求新兩根之和與積（或用代換法把原方程的 \\( x \\) 換成 \\( x - 1 \\)）。",
    explain: "\\( \\alpha + \\beta = 4, \\alpha\\beta = 6 \\)。新和 \\( = (\\alpha + 1) + (\\beta + 1) = 6 \\)；新積 \\( = \\alpha\\beta + (\\alpha + \\beta) + 1 = 11 \\)，故方程為 \\( x^{2} - 6x + 11 = 0 \\)。答案：C。"
  },
  {
    id: "quad76", topic: "quad", section: "B", diff: 3,
    q: "If \\( \\alpha \\) is a root of \\( x^{2} - 3x - 5 = 0 \\), find the value of \\( \\alpha^{3} - 3\\alpha^{2} - 5\\alpha + 7 \\).",
    opts: ["\\( 0 \\)", "\\( 12 \\)", "\\( -7 \\)", "\\( 7 \\)"],
    ans: 3,
    trick: "毋須解出 \\( \\alpha \\)！前三項抽 \\( \\alpha \\) 即出現 \\( \\alpha^{2} - 3\\alpha - 5 = 0 \\)！",
    explain: "\\( \\alpha^{3} - 3\\alpha^{2} - 5\\alpha + 7 = \\alpha(\\alpha^{2} - 3\\alpha - 5) + 7 = \\alpha(0) + 7 = 7 \\)。答案：D。"
  },
  {
    id: "quad77", topic: "quad", section: "B", diff: 3,
    q: "Let \\( z = \\dfrac{k - 4i}{1 + 2i} \\), where \\( k \\) is a real number. If \\( z \\) is a purely imaginary number, find \\( k \\).",
    opts: ["\\( 8 \\)", "\\( -8 \\)", "\\( -2 \\)", "\\( 2 \\)"],
    ans: 0,
    trick: "純虛數（purely imaginary）代表實部等於 \\( 0 \\)（且虛部不為 \\( 0 \\)）。",
    explain: "\\( z = \\dfrac{(k - 4i)(1 - 2i)}{5} = \\dfrac{(k - 8) + (-2k - 4)i}{5} \\)。實部為 \\( 0 \\Rightarrow k - 8 = 0 \\Rightarrow k = 8 \\)。答案：A。"
  },
  {
    id: "quad78", topic: "quad", section: "B", diff: 3,
    q: "If the roots of \\( x^{2} - kx + 9 = 0 \\) differ by \\( 8 \\), find the positive value of \\( k \\).",
    opts: ["\\( 8 \\)", "\\( 10 \\)", "\\( 12 \\)", "\\( 6 \\)"],
    ans: 1,
    trick: "用恆等式 \\( (\\alpha - \\beta)^{2} = (\\alpha + \\beta)^{2} - 4\\alpha\\beta \\) 直接代入和與積。",
    explain: "\\( (\\alpha - \\beta)^{2} = k^{2} - 4(9) = 8^{2} \\Rightarrow k^{2} = 100 \\)，因 \\( k > 0 \\)，得 \\( k = 10 \\)。答案：B。"
  },
  {
    id: "quad79", topic: "quad", section: "B", diff: 3,
    q: "The straight line \\( y = 2x + k \\) intersects the parabola \\( y = x^{2} - 2x + 5 \\) at two distinct points. Find the range of values of \\( k \\).",
    opts: ["\\( k < 1 \\)", "\\( k \\ge 1 \\)", "\\( k > 1 \\)", "\\( k > 5 \\)"],
    ans: 2,
    trick: "聯立兩方程化為一般式後，令判別式 \\( \\Delta > 0 \\)。",
    explain: "\\( x^{2} - 2x + 5 = 2x + k \\Rightarrow x^{2} - 4x + (5 - k) = 0 \\)。\\( \\Delta = 16 - 4(5 - k) > 0 \\Rightarrow 4k - 4 > 0 \\Rightarrow k > 1 \\)。答案：C。"
  },
  {
    id: "quad80", topic: "quad", section: "B", diff: 3,
    q: "If \\( 2 - 3i \\) is a root of the quadratic equation \\( x^{2} + px + q = 0 \\), where \\( p \\) and \\( q \\) are real numbers, find \\( p + q \\).",
    opts: ["\\( 17 \\)", "\\( -9 \\)", "\\( 5 \\)", "\\( 9 \\)"],
    ans: 3,
    trick: "實係數二次方程的虛根必成共軛對出現，另一根為 \\( 2 + 3i \\)，用韋達定理即求 \\( p, q \\)。",
    explain: "另一根為 \\( 2 + 3i \\)。兩根之和 \\( -p = 4 \\Rightarrow p = -4 \\)；兩根之積 \\( q = (2 - 3i)(2 + 3i) = 4 + 9 = 13 \\)，故 \\( p + q = 9 \\)。答案：D。"
  },
  {
    id: "quad81", topic: "quad", section: "B", diff: 4,
    q: "If \\( \\alpha \\neq \\beta \\) and \\( \\alpha^{2} - 5\\alpha + 2 = 0 \\), \\( \\beta^{2} - 5\\beta + 2 = 0 \\), find the value of \\( \\dfrac{\\alpha}{\\beta} + \\dfrac{\\beta}{\\alpha} \\).",
    opts: ["\\( \\dfrac{21}{2} \\)", "\\( \\dfrac{25}{2} \\)", "\\( \\dfrac{29}{2} \\)", "\\( \\dfrac{17}{2} \\)"],
    ans: 0,
    trick: "5** 同構方程必考題：\\( \\alpha \\neq \\beta \\) 且滿足同一條二次方程，代表它們正是 \\( x^{2} - 5x + 2 = 0 \\) 的兩根！",
    explain: "\\( \\alpha + \\beta = 5 \\)、\\( \\alpha\\beta = 2 \\)。原式 \\( = \\dfrac{\\alpha^{2} + \\beta^{2}}{\\alpha\\beta} = \\dfrac{5^{2} - 2(2)}{2} = \\dfrac{21}{2} \\)。答案：A。"
  },
  {
    id: "quad82", topic: "quad", section: "B", diff: 4,
    q: "If \\( 2\\alpha^{2} - 7\\alpha + 4 = 0 \\) and \\( 4\\beta^{2} - 7\\beta + 2 = 0 \\), where \\( \\alpha\\beta \\neq 1 \\), find the value of \\( \\alpha + \\dfrac{1}{\\beta} \\).",
    opts: ["\\( -\\dfrac{7}{2} \\)", "\\( \\dfrac{7}{2} \\)", "\\( 2 \\)", "\\( \\dfrac{7}{4} \\)"],
    ans: 1,
    trick: "留意兩式係數正好倒轉！把第二式兩邊同除 \\( \\beta^{2} \\)，即見 \\( \\alpha \\) 與 \\( \\dfrac{1}{\\beta} \\) 是同一條方程的兩相異根！",
    explain: "第二式除以 \\( \\beta^{2} \\) 得 \\( 2\\left(\\dfrac{1}{\\beta}\\right)^{2} - 7\\left(\\dfrac{1}{\\beta}\\right) + 4 = 0 \\)。因 \\( \\alpha \\neq \\dfrac{1}{\\beta} \\)，兩者為 \\( 2x^{2} - 7x + 4 = 0 \\) 之兩根，故和為 \\( \\dfrac{7}{2} \\)。答案：B。"
  },
  {
    id: "quad83", topic: "quad", section: "B", diff: 4,
    q: "Let \\( a \\) be a real number and \\( z = \\dfrac{a + i}{1 - ai} \\). Find the value of \\( z^{2026} \\).",
    opts: ["\\( 1 \\)", "\\( i \\)", "\\( -1 \\)", "\\( -i \\)"],
    ans: 2,
    trick: "先把分子寫成 \\( i(1 - ai) \\) 約分，或直接代特值 \\( a = 0 \\) 秒殺 \\( z = i \\)！",
    explain: "\\( z = \\dfrac{i(1 - ai)}{1 - ai} = i \\)，因此 \\( z^{2026} = i^{2026} = (i^{4})^{506} \\cdot i^{2} = -1 \\)。答案：C。"
  },
  {
    id: "quad84", topic: "quad", section: "B", diff: 4,
    q: "If the quadratic equation \\( x^{2} - (k + 2)x + 2k + 1 = 0 \\) has two distinct positive real roots, find the range of values of \\( k \\).",
    opts: ["\\( k > 4 \\)", "\\( k > -\\dfrac{1}{2} \\)", "\\( -\\dfrac{1}{2} < k < 0 \\)", "\\( -\\dfrac{1}{2} < k < 0 \\text{ or } k > 4 \\)"],
    ans: 3,
    trick: "兩相異正實根必須同時滿足三個條件：\\( \\Delta > 0 \\)、兩根之和 \\( > 0 \\)、兩根之積 \\( > 0 \\)，三者取交集！",
    explain: "\\( \\Delta = (k + 2)^{2} - 4(2k + 1) = k(k - 4) > 0 \\Rightarrow k < 0 \\) 或 \\( k > 4 \\)；和 \\( k + 2 > 0 \\Rightarrow k > -2 \\)；積 \\( 2k + 1 > 0 \\Rightarrow k > -\\dfrac{1}{2} \\)。取交集得 \\( -\\dfrac{1}{2} < k < 0 \\) 或 \\( k > 4 \\)。答案：D。"
  },
  {
    id: "quad85", topic: "quad", section: "B", diff: 4,
    q: "Find the range of values of \\( k \\) such that \\( kx^{2} + 2kx + 3 > 0 \\) for all real values of \\( x \\).",
    opts: ["\\( 0 \\le k < 3 \\)", "\\( 0 < k < 3 \\)", "\\( k < 3 \\)", "\\( k \\ge 0 \\)"],
    ans: 0,
    trick: "5** 經典陷阱：題目沒說它是「二次」式，必須另外檢驗 \\( k = 0 \\) 的情況！",
    explain: "當 \\( k = 0 \\) 時，\\( 3 > 0 \\) 恆成立；當 \\( k > 0 \\) 時需 \\( \\Delta = 4k^{2} - 12k < 0 \\Rightarrow 0 < k < 3 \\)。合併得 \\( 0 \\le k < 3 \\)。答案：A。"
  },
  {
    id: "quad86", topic: "quad", section: "B", diff: 4,
    q: "Let \\( \\alpha \\) and \\( \\beta \\) be the roots of \\( x^{2} - 3x + 5 = 0 \\). Find the value of \\( \\alpha^{3} + \\beta^{3} \\).",
    opts: ["\\( 18 \\)", "\\( -18 \\)", "\\( 72 \\)", "\\( -27 \\)"],
    ans: 1,
    trick: "即使方程沒有實根（\\( \\Delta < 0 \\)），韋達定理與立方和恆等式依然完全適用！",
    explain: "\\( \\alpha + \\beta = 3 \\)、\\( \\alpha\\beta = 5 \\)，故 \\( \\alpha^{3} + \\beta^{3} = (\\alpha + \\beta)^{3} - 3\\alpha\\beta(\\alpha + \\beta) = 27 - 3(5)(3) = -18 \\)。答案：B。"
  },
  {
    id: "quad87", topic: "quad", section: "B", diff: 4,
    q: "Let \\( f(x) = x^{2} - 2kx + k^{2} + 2k - 3 \\). As \\( k \\) varies over all real numbers, the vertex of the graph of \\( y = f(x) \\) moves along a straight line. Find the equation of this straight line.",
    opts: ["\\( y = 2x + 3 \\)", "\\( y = x - 3 \\)", "\\( y = 2x - 3 \\)", "\\( y = -2x - 3 \\)"],
    ans: 2,
    trick: "先把 \\( f(x) \\) 配成頂點式寫出頂點 \\( (x, y) \\) 的參數表示，再消去參數 \\( k \\)！",
    explain: "\\( f(x) = (x - k)^{2} + (2k - 3) \\)，故頂點為 \\( (k, 2k - 3) \\)。令 \\( x = k \\)，得軌跡方程 \\( y = 2x - 3 \\)。答案：C。"
  },
  {
    id: "quad88", topic: "quad", section: "B", diff: 4,
    q: "If \\( z = 1 + 2i \\), find the value of \\( z^{3} - 2z^{2} + 5z - 4 \\).",
    opts: ["\\( 4 \\)", "\\( 0 \\)", "\\( -4i \\)", "\\( -4 \\)"],
    ans: 3,
    trick: "5** 降次法：由 \\( z - 1 = 2i \\) 兩邊平方得 \\( z^{2} - 2z + 5 = 0 \\)，整組代換秒殺！",
    explain: "\\( z - 1 = 2i \\Rightarrow (z - 1)^{2} = -4 \\Rightarrow z^{2} - 2z + 5 = 0 \\)。因此原式 \\( = z(z^{2} - 2z + 5) - 4 = -4 \\)。答案：D。"
  }
);
