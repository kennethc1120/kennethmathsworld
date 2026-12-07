// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：二次方程、函數與複數
DSE_MC_BANK.push(
    {
        id: "quad17", topic: "quad", section: "A", diff: 1,
        q: "Solve \\( (2x - 1)^2 = (2x - 1)(x + 4) \\).",
        opts: ["\\( x = \\dfrac{1}{2} \\) or \\( x = 5 \\)", "\\( x = 5 \\)", "\\( x = -\\dfrac{1}{2} \\) or \\( x = 5 \\)", "\\( x = \\dfrac{1}{2} \\) or \\( x = -5 \\)"],
        ans: 0,
        trick: "切勿兩邊直接約去 \\( (2x-1) \\)，否則會漏掉 \\( 2x-1=0 \\) 的根！應全部移到左邊抽公因式。",
        explain: "\\( (2x-1)^2 - (2x-1)(x+4) = 0 \\Rightarrow (2x-1)[(2x-1)-(x+4)] = 0 \\Rightarrow (2x-1)(x-5) = 0 \\)，故 \\( x = \\dfrac{1}{2} \\) 或 \\( x = 5 \\)。答案：A。"
    },
    {
        id: "quad18", topic: "quad", section: "A", diff: 1,
        q: "Find the equation of the axis of symmetry of the graph of \\( y = 3(x + 2)^2 - 5 \\).",
        opts: ["\\( x = 2 \\)", "\\( x = -2 \\)", "\\( y = -5 \\)", "\\( x = -5 \\)"],
        ans: 1,
        trick: "頂點式 \\( y = a(x-h)^2 + k \\) 的對稱軸為 \\( x = h \\)；括號內是 \\( x+2 \\)，即 \\( h = -2 \\)。",
        explain: "由頂點式 \\( y = 3(x - (-2))^2 - 5 \\) 可知頂點為 \\( (-2, -5) \\)，故對稱軸方程為 \\( x = -2 \\)。答案：B。"
    },
    {
        id: "quad19", topic: "quad", section: "A", diff: 1,
        q: "Simplify \\( (4 - 3i)(2 + i) \\).",
        opts: ["\\( 5 - 2i \\)", "\\( 11 + 2i \\)", "\\( 11 - 2i \\)", "\\( 5 + 2i \\)"],
        ans: 2,
        trick: "展開後記得 \\( i^2 = -1 \\)，所以 \\( -3i^2 = +3 \\)。",
        explain: "\\( (4 - 3i)(2 + i) = 8 + 4i - 6i - 3i^2 = 8 - 2i + 3 = 11 - 2i \\)。答案：C。"
    },
    {
        id: "quad20", topic: "quad", section: "A", diff: 1,
        q: "If the quadratic equation \\( x^2 + kx + 25 = 0 \\) has equal roots, where \\( k > 0 \\), find \\( k \\).",
        opts: ["\\( 5 \\)", "\\( 25 \\)", "\\( 50 \\)", "\\( 10 \\)"],
        ans: 3,
        trick: "重根（等根）⇒ \\( \\Delta = 0 \\)，即 \\( k^2 - 4(1)(25) = 0 \\)。",
        explain: "\\( \\Delta = k^2 - 4(1)(25) = k^2 - 100 = 0 \\)，得 \\( k = \\pm 10 \\)。因 \\( k > 0 \\)，故 \\( k = 10 \\)。答案：D。"
    },
    {
        id: "quad21", topic: "quad", section: "A", diff: 1,
        q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of the equation \\( 3x^2 + 6x - 12 = 0 \\), find \\( \\alpha + \\beta - \\alpha\\beta \\).",
        opts: ["\\( 2 \\)", "\\( -6 \\)", "\\( 6 \\)", "\\( -2 \\)"],
        ans: 0,
        trick: "先用根與係數關係：\\( \\alpha+\\beta = -\\frac{b}{a} \\)，\\( \\alpha\\beta = \\frac{c}{a} \\)，注意負負得正。",
        explain: "\\( \\alpha + \\beta = -\\dfrac{6}{3} = -2 \\)，\\( \\alpha\\beta = \\dfrac{-12}{3} = -4 \\)。所求 \\( = -2 - (-4) = 2 \\)。答案：A。"
    },
    {
        id: "quad22", topic: "quad", section: "A", diff: 1,
        q: "Let \\( f(x) = 2x^2 - 5x + 3 \\). Find \\( f(-2) \\).",
        opts: ["\\( 1 \\)", "\\( 21 \\)", "\\( -15 \\)", "\\( 5 \\)"],
        ans: 1,
        trick: "代入負數時記得加括號：\\( (-2)^2 = +4 \\)，\\( -5(-2) = +10 \\)。",
        explain: "\\( f(-2) = 2(-2)^2 - 5(-2) + 3 = 8 + 10 + 3 = 21 \\)。答案：B。"
    },
    {
        id: "quad23", topic: "quad", section: "A", diff: 2,
        q: "By completing the square, \\( 2x^2 - 12x + 7 \\) can be expressed as",
        opts: ["\\( 2(x - 3)^2 - 2 \\)", "\\( 2(x - 6)^2 - 65 \\)", "\\( 2(x - 3)^2 - 11 \\)", "\\( 2(x - 3)^2 + 25 \\)"],
        ans: 2,
        trick: "先抽公因式 \\(2\\)，在括號內配方減去 \\(3^2=9\\)，展開時別忘記 \\(9\\) 要乘以 \\(2\\)。",
        explain: "\\( 2x^2 - 12x + 7 = 2(x^2 - 6x) + 7 = 2[(x-3)^2 - 9] + 7 = 2(x-3)^2 - 18 + 7 = 2(x-3)^2 - 11 \\)。答案：C。"
    },
    {
        id: "quad24", topic: "quad", section: "A", diff: 2,
        q: "If the roots of a quadratic equation are \\( \\dfrac{1}{2} \\) and \\( -3 \\), which of the following can be the equation?",
        opts: ["\\( 2x^2 - 5x - 3 = 0 \\)", "\\( 2x^2 + 5x + 3 = 0 \\)", "\\( 2x^2 - 7x + 3 = 0 \\)", "\\( 2x^2 + 5x - 3 = 0 \\)"],
        ans: 3,
        trick: "直接用因式寫出 \\( (2x - 1)(x + 3) = 0 \\) 再展開，比算分數和與積更快！",
        explain: "以 \\( \\dfrac{1}{2} \\) 及 \\( -3 \\) 為根的方程可寫成 \\( (2x - 1)(x + 3) = 0 \\)，展開得 \\( 2x^2 + 5x - 3 = 0 \\)。答案：D。"
    },
    {
        id: "quad25", topic: "quad", section: "A", diff: 2,
        q: "If \\( z = \\dfrac{5 - i}{1 + i} \\), find the imaginary part of \\( z \\).",
        opts: ["\\( -3 \\)", "\\( 2 \\)", "\\( 3 \\)", "\\( -6 \\)"],
        ans: 0,
        trick: "有理化分母乘以 \\(1-i\\)；注意「虛部」是指實數係數 \\(b\\)，不含 \\(i\\)。",
        explain: "\\( z = \\dfrac{(5-i)(1-i)}{(1+i)(1-i)} = \\dfrac{5 - 5i - i + i^2}{2} = \\dfrac{4 - 6i}{2} = 2 - 3i \\)，故虛部為 \\( -3 \\)。答案：A。"
    },
    {
        id: "quad26", topic: "quad", section: "A", diff: 2, lockOrder: true,
        q: "<svg viewBox=\"0 0 260 200\" style=\"max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin-bottom:8px;\"><defs><marker id=\"arr26\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#94a3b8\"/></marker></defs><line x1=\"18\" y1=\"90\" x2=\"242\" y2=\"90\" stroke=\"#94a3b8\" stroke-width=\"1.5\" marker-end=\"url(#arr26)\"/><line x1=\"150\" y1=\"185\" x2=\"150\" y2=\"16\" stroke=\"#94a3b8\" stroke-width=\"1.5\" marker-end=\"url(#arr26)\"/><path d=\"M 24 53 Q 105 247 186 53\" fill=\"none\" stroke=\"#56ccf2\" stroke-width=\"2.5\"/><circle cx=\"105\" cy=\"150\" r=\"3.5\" fill=\"#ffd166\"/><circle cx=\"150\" cy=\"120\" r=\"3.5\" fill=\"#4ecca3\"/><text x=\"234\" y=\"106\" fill=\"#e2e8f0\" font-size=\"13\" font-style=\"italic\">x</text><text x=\"158\" y=\"24\" fill=\"#e2e8f0\" font-size=\"13\" font-style=\"italic\">y</text><text x=\"136\" y=\"105\" fill=\"#e2e8f0\" font-size=\"12\" font-style=\"italic\">O</text><text x=\"170\" y=\"42\" fill=\"#56ccf2\" font-size=\"12\">y = ax² + bx + c</text></svg><br>The figure shows the graph of \\( y = ax^2 + bx + c \\), where \\( a, b \\) and \\( c \\) are constants. Which of the following are true?<br>I. \\( a > 0 \\)<br>II. \\( b < 0 \\)<br>III. \\( ac < 0 \\)",
        opts: ["I only", "I and III only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "開口向上 \\(a>0\\)；頂點在 \\(y\\) 軸左方 ⇒ \\(-\\frac{b}{2a} < 0\\)，與 \\(a>0\\) 同號得 \\(b>0\\)；\\(y\\) 截距在原點下方 ⇒ \\(c<0\\)。",
        explain: "圖像開口向上，故 \\( a > 0 \\)（I 正確）。頂點在第三象限，對稱軸 \\( x = -\\dfrac{b}{2a} < 0 \\)，因 \\( a > 0 \\) 得 \\( b > 0 \\)（II 錯誤）。圖像與 \\( y \\) 軸交於原點下方，故 \\( c < 0 \\)，因此 \\( ac < 0 \\)（III 正確）。答案：B。"
    },
    {
        id: "quad27", topic: "quad", section: "A", diff: 2,
        q: "If the quadratic equation \\( x^2 - 4x + (k - 1) = 0 \\) has two distinct real roots, find the range of values of \\( k \\).",
        opts: ["\\( k \\le 5 \\)", "\\( k > 5 \\)", "\\( k < 5 \\)", "\\( k < 3 \\)"],
        ans: 2,
        trick: "兩個相異實根 ⇒ \\( \\Delta > 0 \\)（嚴格大於，不含等號）。",
        explain: "\\( \\Delta = (-4)^2 - 4(1)(k-1) = 16 - 4k + 4 = 20 - 4k > 0 \\)，解得 \\( k < 5 \\)。答案：C。"
    },
    {
        id: "quad28", topic: "quad", section: "A", diff: 2,
        q: "The length of a rectangle is \\( 5\\text{ cm} \\) longer than its width. If the area of the rectangle is \\( 84\\text{ cm}^2 \\), find the perimeter of the rectangle.",
        opts: ["\\( 7\\text{ cm} \\)", "\\( 12\\text{ cm} \\)", "\\( 19\\text{ cm} \\)", "\\( 38\\text{ cm} \\)"],
        ans: 3,
        trick: "算出長和闊後，記得題目問的是「周界」而不是長或闊！",
        explain: "設闊為 \\( w\\text{ cm} \\)，則長為 \\( (w+5)\\text{ cm} \\)。\\( w(w+5) = 84 \\Rightarrow w^2 + 5w - 84 = 0 \\Rightarrow (w+12)(w-7) = 0 \\)。因 \\( w > 0 \\)，\\( w = 7 \\)，長為 \\( 12\\text{ cm} \\)。周界 \\( = 2(7+12) = 38\\text{ cm} \\)。答案：D。"
    },
    {
        id: "quad29", topic: "quad", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{i^{15} - i^{18}}{1 - i} \\).",
        opts: ["\\( 1 \\)", "\\( -1 \\)", "\\( i \\)", "\\( -i \\)"],
        ans: 0,
        trick: "先化簡高次方：\\( i^{15} = i^3 = -i \\)，\\( i^{18} = i^2 = -1 \\)，分子正好與分母約分！",
        explain: "\\( i^{15} = i^{4(3)+3} = -i \\)，\\( i^{18} = i^{4(4)+2} = -1 \\)。原式 \\( = \\dfrac{-i - (-1)}{1 - i} = \\dfrac{1 - i}{1 - i} = 1 \\)。答案：A。"
    },
    {
        id: "quad30", topic: "quad", section: "A", diff: 2,
        q: "The graph of \\( y = ax^2 + bx + 6 \\) passes through \\( (1, 0) \\) and \\( (3, 0) \\). Find \\( a + b \\).",
        opts: ["\\( 10 \\)", "\\( -6 \\)", "\\( -10 \\)", "\\( 6 \\)"],
        ans: 1,
        trick: "已知兩個 \\(x\\) 截距 \\(1\\) 和 \\(3\\)，直接設 \\( y = a(x-1)(x-3) \\) 最快；或者代入 \\((1,0)\\) 立刻得 \\( a+b+6=0 \\)！",
        explain: "由於圖像通過 \\( (1, 0) \\)，代入得 \\( a(1)^2 + b(1) + 6 = 0 \\)，直接求得 \\( a + b = -6 \\)。（亦可由 \\( y = a(x-1)(x-3) \\) 比較常數項得 \\( a=2, b=-8 \\)。）答案：B。"
    },
    {
        id: "quad31", topic: "quad", section: "A", diff: 2,
        q: "Solve \\( x^4 - 13x^2 + 36 = 0 \\).",
        opts: ["\\( x = 2 \\) or \\( x = 3 \\)", "\\( x = 4 \\) or \\( x = 9 \\)", "\\( x = \\pm 2 \\) or \\( x = \\pm 3 \\)", "\\( x = \\pm 4 \\) or \\( x = \\pm 9 \\)"],
        ans: 2,
        trick: "把 \\( x^2 \\) 看成一個整體因式分解；開平方時別漏掉負根！",
        explain: "\\( (x^2 - 4)(x^2 - 9) = 0 \\Rightarrow x^2 = 4 \\) 或 \\( x^2 = 9 \\)，故 \\( x = \\pm 2 \\) 或 \\( x = \\pm 3 \\)。答案：C。"
    },
    {
        id: "quad32", topic: "quad", section: "A", diff: 2,
        q: "Let \\( \\alpha \\) and \\( \\beta \\) be the roots of \\( x^2 - 5x + 2 = 0 \\). Find the value of \\( \\alpha^2 + \\beta^2 \\).",
        opts: ["\\( 25 \\)", "\\( 29 \\)", "\\( 23 \\)", "\\( 21 \\)"],
        ans: 3,
        trick: "必背恆等式：\\( \\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta \\)。",
        explain: "\\( \\alpha + \\beta = 5 \\)，\\( \\alpha\\beta = 2 \\)。所求 \\( = 5^2 - 2(2) = 21 \\)。答案：D。"
    },
    {
        id: "quad33", topic: "quad", section: "B", diff: 3,
        q: "Let \\( k \\) be a real number. If \\( \\dfrac{k + 3i}{2 - i} + \\dfrac{1 - 2i}{i} \\) is a real number, find \\( k \\).",
        opts: ["\\( -1 \\)", "\\( 1 \\)", "\\( -6 \\)", "\\( -11 \\)"],
        ans: 0,
        trick: "分別化簡兩項成 \\( A + Bi \\)，再令總虛部為 \\(0\\)。注意 \\( \\frac{1}{i} = -i \\)。",
        explain: "\\( \\dfrac{k+3i}{2-i} = \\dfrac{(k+3i)(2+i)}{5} = \\dfrac{(2k-3) + (k+6)i}{5} \\)；\\( \\dfrac{1-2i}{i} = -i - 2 = -2 - i \\)。總虛部為 \\( \\dfrac{k+6}{5} - 1 = 0 \\)，解得 \\( k = -1 \\)。答案：A。"
    },
    {
        id: "quad34", topic: "quad", section: "B", diff: 3,
        q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of \\( 2x^2 - 3x - 4 = 0 \\), find the quadratic equation whose roots are \\( \\dfrac{1}{\\alpha} \\) and \\( \\dfrac{1}{\\beta} \\).",
        opts: ["\\( 4x^2 - 3x - 2 = 0 \\)", "\\( 4x^2 + 3x - 2 = 0 \\)", "\\( 4x^2 + 3x + 2 = 0 \\)", "\\( 2x^2 + 3x - 4 = 0 \\)"],
        ans: 1,
        trick: "倒數根秒殺法：把原方程係數前後反轉！\\( ax^2+bx+c=0 \\) 的倒數根方程是 \\( cx^2+bx+a=0 \\)。",
        explain: "將 \\( x \\) 換成 \\( \\dfrac{1}{x} \\) 得 \\( \\dfrac{2}{x^2} - \\dfrac{3}{x} - 4 = 0 \\)，兩邊乘以 \\( -x^2 \\) 得 \\( 4x^2 + 3x - 2 = 0 \\)。答案：B。"
    },
    {
        id: "quad35", topic: "quad", section: "B", diff: 3,
        q: "Let \\( \\alpha \\) and \\( \\beta \\) be distinct real numbers such that \\( \\alpha^2 - 4\\alpha - 7 = 0 \\) and \\( \\beta^2 - 4\\beta - 7 = 0 \\). Find the value of \\( \\alpha^2 + 4\\beta \\).",
        opts: ["\\( 9 \\)", "\\( 16 \\)", "\\( 23 \\)", "\\( -9 \\)"],
        ans: 2,
        trick: "\\( \\alpha, \\beta \\) 是同一方程 \\( x^2 - 4x - 7 = 0 \\) 的相異兩根！用 \\( \\alpha^2 = 4\\alpha + 7 \\) 降次。",
        explain: "\\( \\alpha, \\beta \\) 為 \\( x^2 - 4x - 7 = 0 \\) 的兩根，故 \\( \\alpha + \\beta = 4 \\) 且 \\( \\alpha^2 = 4\\alpha + 7 \\)。因此 \\( \\alpha^2 + 4\\beta = (4\\alpha + 7) + 4\\beta = 4(\\alpha + \\beta) + 7 = 4(4) + 7 = 23 \\)。答案：C。"
    },
    {
        id: "quad36", topic: "quad", section: "B", diff: 3,
        q: "If the straight line \\( y = 3x + k \\) does not intersect the graph of \\( y = 2x^2 - x + 5 \\), find the range of values of \\( k \\).",
        opts: ["\\( k > 3 \\)", "\\( k \\le 3 \\)", "\\( k < -3 \\)", "\\( k < 3 \\)"],
        ans: 3,
        trick: "不相交 ⇒ 聯立方程的 \\( \\Delta < 0 \\)。",
        explain: "聯立得 \\( 2x^2 - x + 5 = 3x + k \\Rightarrow 2x^2 - 4x + (5-k) = 0 \\)。不相交故 \\( \\Delta = (-4)^2 - 4(2)(5-k) = 16 - 40 + 8k < 0 \\)，解得 \\( k < 3 \\)。答案：D。"
    },
    {
        id: "quad37", topic: "quad", section: "B", diff: 3,
        q: "The graph of \\( y = f(x) \\) is obtained by translating the graph of \\( y = x^2 - 6x + 11 \\) upwards by \\( 3 \\) units and then reflecting the resulting graph in the \\( x \\)-axis. Find the vertex of the graph of \\( y = f(x) \\).",
        opts: ["\\( (3, -5) \\)", "\\( (-3, -5) \\)", "\\( (3, 5) \\)", "\\( (-3, 5) \\)"],
        ans: 0,
        trick: "直接追蹤頂點坐標！先配方找原頂點，向上移 \\(3\\) 單位，再沿 \\(x\\) 軸反射（\\(y\\) 變號）。",
        explain: "\\( y = x^2 - 6x + 11 = (x-3)^2 + 2 \\)，原頂點為 \\( (3, 2) \\)。向上平移 \\(3\\) 單位後為 \\( (3, 5) \\)；沿 \\(x\\) 軸反射後 \\(y\\) 坐標變號，得頂點 \\( (3, -5) \\)。答案：A。"
    },
    {
        id: "quad38", topic: "quad", section: "B", diff: 3,
        q: "If \\( 2 - 3i \\) is a root of the quadratic equation \\( x^2 + px + q = 0 \\), where \\( p \\) and \\( q \\) are real numbers, find \\( p + q \\).",
        opts: ["\\( 17 \\)", "\\( 9 \\)", "\\( 1 \\)", "\\( -9 \\)"],
        ans: 1,
        trick: "實係數方程的虛根必成共軛對出現，另一根為 \\( 2 + 3i \\)。",
        explain: "因 \\( p, q \\) 為實數，另一根為 \\( 2 + 3i \\)。根的和 \\( = -p = (2-3i)+(2+3i) = 4 \\Rightarrow p = -4 \\)；根的積 \\( = q = (2-3i)(2+3i) = 4 + 9 = 13 \\)。故 \\( p + q = -4 + 13 = 9 \\)。答案：B。"
    },
    {
        id: "quad39", topic: "quad", section: "B", diff: 3,
        q: "A wire of length \\( 40\\text{ cm} \\) is bent to form a rectangle and a square. If the side length of the square is \\( x\\text{ cm} \\) and the width of the rectangle is \\( x\\text{ cm} \\), find the maximum total area of the two figures.",
        opts: ["\\( 25\\text{ cm}^2 \\)", "\\( 48\\text{ cm}^2 \\)", "\\( 50\\text{ cm}^2 \\)", "\\( 100\\text{ cm}^2 \\)"],
        ans: 2,
        trick: "先用總周界 \\(40\\) 表達長方形的長，寫出總面積 \\(A(x)\\) 再配方求最大值。",
        explain: "正方形周界為 \\( 4x \\)，長方形周界為 \\( 40 - 4x \\)，故長方形的長為 \\( \\dfrac{40-4x}{2} - x = 20 - 3x \\)（其中 \\( 0 < x < \\dfrac{20}{3} \\)）。總面積 \\( A = x^2 + x(20-3x) = -2x^2 + 20x = -2(x-5)^2 + 50 \\)。當 \\( x = 5 \\) 時，最大總面積為 \\( 50\\text{ cm}^2 \\)。答案：C。"
    },
    {
        id: "quad40", topic: "quad", section: "B", diff: 3,
        q: "Let \\( z = (1 + 3i)^2 + \\dfrac{10}{3 + i} \\). Find \\( |z| \\).",
        opts: ["\\( 5 \\)", "\\( 10 \\)", "\\( 5\\sqrt{5} \\)", "\\( 5\\sqrt{2} \\)"],
        ans: 3,
        trick: "先將 \\(z\\) 化簡為 \\( a + bi \\) 的標準式，再計算模 \\( |z| = \\sqrt{a^2 + b^2} \\)。",
        explain: "\\( (1+3i)^2 = 1 + 6i - 9 = -8 + 6i \\)；\\( \\dfrac{10}{3+i} = \\dfrac{10(3-i)}{10} = 3 - i \\)。故 \\( z = (-8+6i) + (3-i) = -5 + 5i \\)，\\( |z| = \\sqrt{(-5)^2 + 5^2} = \\sqrt{50} = 5\\sqrt{2} \\)。答案：D。"
    },
    {
        id: "quad41", topic: "quad", section: "B", diff: 3,
        q: "If the vertex of the graph of \\( y = x^2 - 2kx + 3k + 1 \\) lies on the straight line \\( 2x + y = 7 \\), find the sum of all possible values of \\( k \\).",
        opts: ["\\( 5 \\)", "\\( -5 \\)", "\\( 6 \\)", "\\( -6 \\)"],
        ans: 0,
        trick: "先寫出頂點坐標（以 \\(k\\) 表示），代入直線方程得關於 \\(k\\) 的二次方程，再用根的和（注意檢驗判別式確保 \\(k\\) 為實數）。",
        explain: "\\( y = (x-k)^2 - k^2 + 3k + 1 \\)，頂點為 \\( (k, -k^2 + 3k + 1) \\)。代入 \\( 2x + y = 7 \\)：\\( 2k - k^2 + 3k + 1 = 7 \\Rightarrow k^2 - 5k + 6 = 0 \\)，解得 \\( k = 2 \\) 或 \\( 3 \\)（皆為實數），和為 \\( 5 \\)。答案：A。"
    },
    {
        id: "quad42", topic: "quad", section: "B", diff: 3, lockOrder: true,
        q: "Let \\( a, b \\) and \\( c \\) be positive real numbers. Which of the following statements about the quadratic equation \\( x^2 - (a + b)x + ab - c^2 = 0 \\) must be true?<br>I. The equation has two distinct real roots.<br>II. The sum of roots is positive.<br>III. Both roots are positive.",
        opts: ["I only", "I and II only", "I and III only", "I, II and III"],
        ans: 1,
        trick: "計算 \\( \\Delta \\) 並配成完全平方 \\( (a-b)^2 + 4c^2 \\)；根的積 \\( ab - c^2 \\) 可正可負，故兩根未必同為正數。",
        explain: "\\( \\Delta = (a+b)^2 - 4(ab - c^2) = (a-b)^2 + 4c^2 \\)。因 \\( c > 0 \\)，故 \\( \\Delta > 0 \\)，I 正確。根的和 \\( = a + b > 0 \\)，II 正確。根的積為 \\( ab - c^2 \\)，當 \\( c \\) 足夠大時積為負，兩根一正一負，故 III 未必正確。答案：B。"
    },
    {
        id: "quad43", topic: "quad", section: "B", diff: 4,
        q: "Let \\( \\alpha \\) and \\( \\beta \\) be the distinct real roots of the quadratic equation \\( x^2 - kx + (k + 3) = 0 \\), where \\( k \\) is a real constant. If \\( \\alpha^3 + \\beta^3 = -27 \\), find \\( k \\).",
        opts: ["\\( 3 \\)", "\\( -3 \\) or \\( 3 \\)", "\\( -3 \\)", "\\( -2 \\) or \\( 6 \\)"],
        ans: 2,
        trick: "5** 陷阱！算出 \\(k\\) 後必須檢驗「相異實根」條件 \\( \\Delta > 0 \\)，否則會誤選 \\( k = 3 \\)！",
        explain: "相異實根條件：\\( \\Delta = k^2 - 4(k+3) = (k-6)(k+2) > 0 \\)，即 \\( k < -2 \\) 或 \\( k > 6 \\)。由 \\( \\alpha+\\beta = k \\)、\\( \\alpha\\beta = k+3 \\)，得 \\( \\alpha^3 + \\beta^3 = (\\alpha+\\beta)^3 - 3\\alpha\\beta(\\alpha+\\beta) = k^3 - 3k(k+3) = -27 \\)，即 \\( k^3 - 3k^2 - 9k + 27 = (k-3)^2(k+3) = 0 \\)，故 \\( k = 3 \\)（捨去，因 \\( \\Delta < 0 \\)）或 \\( k = -3 \\)。答案：C。"
    },
    {
        id: "quad44", topic: "quad", section: "B", diff: 4,
        q: "Let \\( z \\) be a complex number such that \\( \\dfrac{z - 2i}{z + 4} \\) is a purely imaginary number. Find the maximum value of \\( |z| \\).",
        opts: ["\\( \\sqrt{5} \\)", "\\( 4 \\)", "\\( 5 \\)", "\\( 2\\sqrt{5} \\)"],
        ans: 3,
        trick: "幾何秒殺：設 \\( A(-4,0), B(0,2) \\)，純虛數即 \\( ZA \\perp ZB \\)，\\(z\\) 的軌跡是以 \\(AB\\) 為直徑的圓！圓心 \\( (-2,1) \\) 到原點距離剛好等於半徑 \\( \\sqrt{5} \\)，故最大距離為直徑 \\( 2\\sqrt{5} \\)。",
        explain: "設 \\( z = x + yi \\)（\\( z \\ne -4 \\)）。\\( \\dfrac{x + (y-2)i}{(x+4) + yi} \\) 為純虛數，故實部為 \\(0\\)：\\( x(x+4) + y(y-2) = 0 \\Rightarrow (x+2)^2 + (y-1)^2 = 5 \\)（且 \\( z \\ne -4, 2i \\)）。圓心 \\( C(-2, 1) \\)，半徑 \\( r = \\sqrt{5} \\)，且 \\( OC = \\sqrt{(-2)^2+1^2} = \\sqrt{5} \\)。故 \\( |z| \\) 的最大值為 \\( OC + r = 2\\sqrt{5} \\)（於 \\( z = -4 + 2i \\) 處取得）。答案：D。"
    },
    {
        id: "quad45", topic: "quad", section: "B", diff: 4,
        q: "The graph of \\( y = f(x) \\) is obtained by translating the graph of \\( y = x^2 - 4x + 7 \\) to the left by \\( 3 \\) units and downwards by \\( 1 \\) unit. If the straight line \\( y = mx - 1 \\) touches the graph of \\( y = f(x) \\), where \\( m > 0 \\), find \\( m \\).",
        opts: ["\\( 6 \\)", "\\( 2 \\)", "\\( 4 \\)", "\\( 10 \\)"],
        ans: 0,
        trick: "先寫出 \\( y = (x-2)^2 + 3 \\)，向左移 \\(3\\) 單位（\\(x \\to x+3\\)）、向下移 \\(1\\) 單位得 \\( f(x) = (x+1)^2 + 2 \\)，再與直線聯立令 \\( \\Delta = 0 \\)。",
        explain: "原函數 \\( y = (x-2)^2 + 3 \\)，平移後得 \\( f(x) = (x+1)^2 + 2 = x^2 + 2x + 3 \\)。與 \\( y = mx - 1 \\) 相切：\\( x^2 + 2x + 3 = mx - 1 \\Rightarrow x^2 + (2-m)x + 4 = 0 \\)。令 \\( \\Delta = (2-m)^2 - 16 = 0 \\)，得 \\( m - 2 = \\pm 4 \\)，即 \\( m = 6 \\) 或 \\( m = -2 \\)。因 \\( m > 0 \\)，故 \\( m = 6 \\)。答案：A。"
    },
    {
        id: "quad46", topic: "quad", section: "B", diff: 4,
        q: "The graph of \\( y = x^2 - 2kx - 3k^2 \\) (where \\( k > 0 \\)) cuts the \\( x \\)-axis at \\( A \\) and \\( B \\), and has vertex \\( V \\). If \\( \\angle AVB = 90^\\circ \\), find \\( k \\).",
        opts: ["\\( \\dfrac{1}{4} \\)", "\\( \\dfrac{1}{2} \\)", "\\( 1 \\)", "\\( 2 \\)"],
        ans: 1,
        trick: "因 \\( VA = VB \\) 且 \\( \\angle AVB = 90^\\circ \\)，\\( \\triangle VAB \\) 為等腰直角三角形，故頂點到 \\( x \\) 軸的高等於 \\( \\dfrac{1}{2}AB \\)！",
        explain: "因式分解得 \\( (x - 3k)(x + k) = 0 \\)，故 \\( A(-k, 0) \\)、\\( B(3k, 0) \\)，\\( AB = 4k \\)。頂點 \\( V(k, -4k^2) \\)，\\( V \\) 至 \\( x \\) 軸的距離為 \\( 4k^2 \\)。因 \\( \\triangle VAB \\) 為等腰直角三角形，斜邊上的高等於斜邊的一半：\\( 4k^2 = \\dfrac{1}{2}(4k) = 2k \\)。因 \\( k > 0 \\)，得 \\( k = \\dfrac{1}{2} \\)。（亦可用 \\( m_{VA} \\cdot m_{VB} = (-2k)(2k) = -1 \\) 求得。）答案：B。"
    },
    {
        id: "quad47", topic: "quad", section: "B", diff: 4,
        q: "Let \\( \\alpha \\) and \\( \\beta \\) be the roots of the equation \\( x^2 - 6x + k = 0 \\), where \\( k \\) is a real constant. If \\( |\\alpha| + |\\beta| = 10 \\), find all possible values of \\( k \\).",
        opts: ["\\( -16 \\) only", "\\( 25 \\) only", "\\( -16 \\) or \\( 25 \\)", "\\( -16 \\) or \\( 16 \\)"],
        ans: 2,
        trick: "5** 雙重情況！必須分「實根（一正一負）」與「共軛虛根」兩種情況討論，缺一不可！",
        explain: "情況一（實根，\\( \\Delta = 36 - 4k \\ge 0 \\Rightarrow k \\le 9 \\)）：若 \\( k \\ge 0 \\) 則兩根同為正，\\( |\\alpha|+|\\beta| = \\alpha+\\beta = 6 \\ne 10 \\)；故必為 \\( k < 0 \\)（一正一負），設 \\( \\alpha > 0 > \\beta \\)，則 \\( |\\alpha|+|\\beta| = \\alpha - \\beta = 10 \\)。聯立 \\( \\alpha + \\beta = 6 \\) 得 \\( \\alpha = 8, \\beta = -2 \\)，故 \\( k = \\alpha\\beta = -16 \\)。情況二（非實根，\\( k > 9 \\)）：兩根互為共軛複數，\\( |\\alpha| = |\\beta| = \\sqrt{k} \\)，故 \\( 2\\sqrt{k} = 10 \\Rightarrow k = 25 \\)。綜上，\\( k = -16 \\) 或 \\( 25 \\)。答案：C。"
    },
    {
        id: "quad48", topic: "quad", section: "B", diff: 4,
        q: "Let \\( \\alpha \\) and \\( \\beta \\) be the real roots of the quadratic equation \\( x^2 - 2kx + 2k^2 - 6k + 5 = 0 \\), where \\( k \\) is a real constant. Find the least possible value of \\( \\alpha^2 + \\alpha\\beta + \\beta^2 \\).",
        opts: ["\\( -\\dfrac{19}{2} \\)", "\\( -5 \\)", "\\( 1 \\)", "\\( 3 \\)"],
        ans: 3,
        trick: "5** 超深陷阱！先由實根條件 \\( \\Delta \\ge 0 \\) 求出 \\( k \\) 的定義域 \\( [1, 5] \\)，再看目標二次式 \\( 2k^2+6k-5 \\) 的頂點是否在定義域內！",
        explain: "實根條件：\\( \\Delta = 4k^2 - 4(2k^2 - 6k + 5) = -4(k^2 - 6k + 5) = -4(k-1)(k-5) \\ge 0 \\)，故 \\( 1 \\le k \\le 5 \\)。又 \\( \\alpha + \\beta = 2k \\)，\\( \\alpha\\beta = 2k^2 - 6k + 5 \\)，故 \\( \\alpha^2 + \\alpha\\beta + \\beta^2 = (\\alpha+\\beta)^2 - \\alpha\\beta = 4k^2 - (2k^2 - 6k + 5) = 2k^2 + 6k - 5 \\)。此二次式在 \\( k \\) 的對稱軸為 \\( k = -\\dfrac{3}{2} \\)，不在 \\( [1, 5] \\) 內，且在 \\( [1, 5] \\) 上嚴格遞增，故最小值在 \\( k = 1 \\) 時取得，為 \\( 2(1)^2 + 6(1) - 5 = 3 \\)。答案：D。"
    }
);
