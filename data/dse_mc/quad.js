// Kenneth Mathsland — DSE MC 變體題庫：二次方程、函數與複數
DSE_MC_TOPICS.quad = { id: "quad", name: "二次方程、函數與複數", en: "Quadratic Equations, Functions & Complex Numbers", icon: "🎢", color: "#ff9f43", desc: "判別式、根與係數、二次函數圖像與複數" };
DSE_MC_BANK.push(
    {
        id: "quad01", topic: "quad", section: "A", diff: 1,
        q: "Solve \\( x^2 - 5x - 14 = 0 \\).",
        opts: ["\\( x = 7 \\) or \\( x = -2 \\)", "\\( x = -7 \\) or \\( x = 2 \\)", "\\( x = 7 \\) or \\( x = 2 \\)", "\\( x = -7 \\) or \\( x = -2 \\)"],
        ans: 0,
        trick: "十字相乘：積為 \\(-14\\)、和為 \\(-5\\) 的兩數是 \\(-7\\) 和 \\(2\\)，根的符號要反過來。",
        explain: "\\( x^2 - 5x - 14 = (x-7)(x+2) = 0 \\)，故 \\( x = 7 \\) 或 \\( x = -2 \\)。答案：A。"
    },
    {
        id: "quad02", topic: "quad", section: "A", diff: 2,
        q: "If the quadratic equation \\( x^2 - 6x + k = 0 \\) has no real roots, find the range of values of \\( k \\).",
        opts: ["\\( k < 9 \\)", "\\( k > 9 \\)", "\\( k > 3 \\)", "\\( k < -9 \\)"],
        ans: 1,
        trick: "無實根 ⇒ \\( \\Delta < 0 \\)；解不等式 \\(36 - 4k < 0\\) 時除以負數要變號。",
        explain: "\\( \\Delta = (-6)^2 - 4(1)(k) = 36 - 4k < 0 \\)，所以 \\( k > 9 \\)。答案：B。"
    },
    {
        id: "quad03", topic: "quad", section: "A", diff: 2,
        q: "Let \\( \\alpha \\) and \\( \\beta \\) be the roots of \\( 2x^2 - 7x + 4 = 0 \\). Find \\( \\alpha^2\\beta + \\alpha\\beta^2 \\).",
        opts: ["\\( \\dfrac{7}{2} \\)", "\\( 14 \\)", "\\( -7 \\)", "\\( 7 \\)"],
        ans: 3,
        trick: "先因式分解：\\( \\alpha^2\\beta + \\alpha\\beta^2 = \\alpha\\beta(\\alpha+\\beta) \\)；根的和是 \\(-b/a\\)，積是 \\(c/a\\)。",
        explain: "\\( \\alpha + \\beta = \\dfrac{7}{2} \\)，\\( \\alpha\\beta = \\dfrac{4}{2} = 2 \\)。所求 \\( = 2 \\times \\dfrac{7}{2} = 7 \\)。答案：D。"
    },
    {
        id: "quad04", topic: "quad", section: "A", diff: 1,
        q: "The roots of a quadratic equation are \\( -3 \\) and \\( 5 \\). The equation is",
        opts: ["\\( x^2 - 2x - 15 = 0 \\)", "\\( x^2 + 2x - 15 = 0 \\)", "\\( x^2 - 2x + 15 = 0 \\)", "\\( x^2 + 2x + 15 = 0 \\)"],
        ans: 0,
        trick: "方程為 \\( x^2 - (\\text{和})x + (\\text{積}) = 0 \\)；和 \\(=2\\)，積 \\(=-15\\)。",
        explain: "和 \\( = -3 + 5 = 2 \\)，積 \\( = -15 \\)，方程為 \\( x^2 - 2x - 15 = 0 \\)。答案：A。"
    },
    {
        id: "quad05", topic: "quad", section: "A", diff: 1,
        q: "By completing the square, \\( x^2 + 8x + 3 \\) can be expressed as",
        opts: ["\\( (x+4)^2 + 3 \\)", "\\( (x+8)^2 - 61 \\)", "\\( (x+4)^2 - 13 \\)", "\\( (x+4)^2 - 19 \\)"],
        ans: 2,
        trick: "配方：加減「一次項係數一半」的平方 \\(4^2 = 16\\)，常數項是 \\(3 - 16\\)。",
        explain: "\\( x^2 + 8x + 3 = (x^2 + 8x + 16) + 3 - 16 = (x+4)^2 - 13 \\)。答案：C。"
    },
    {
        id: "quad06", topic: "quad", section: "A", diff: 2,
        q: "Find the coordinates of the vertex of the graph of \\( y = -2x^2 + 12x - 7 \\).",
        opts: ["\\( (3, -11) \\)", "\\( (-3, 11) \\)", "\\( (3, 25) \\)", "\\( (3, 11) \\)"],
        ans: 3,
        trick: "對稱軸 \\( x = -\\dfrac{b}{2a} \\)，再代回原式求 \\(y\\)；開口向下所以頂點是最高點。",
        explain: "\\( x = -\\dfrac{12}{2(-2)} = 3 \\)，\\( y = -2(9) + 36 - 7 = 11 \\)。頂點 \\( (3, 11) \\)。答案：D。"
    },
    {
        id: "quad07", topic: "quad", section: "A", diff: 2,
        q: "The graph of \\( y = ax^2 + bx + c \\) opens downwards, cuts the \\( y \\)-axis at a point above the origin, and has its vertex in the first quadrant. Which of the following are true?<br>I. \\( ab < 0 \\)<br>II. \\( ac > 0 \\)<br>III. \\( b^2 - 4ac > 0 \\)",
        opts: ["I only", "II only", "I and III only", "II and III only"],
        ans: 2, lockOrder: true,
        trick: "開口向下 \\(a<0\\)；交 y 軸於正處 \\(c>0\\)；頂點在 y 軸右方 ⇒ \\(-b/2a>0\\) ⇒ \\(b>0\\)。",
        explain: "\\( a<0 \\)，\\( c>0 \\)，\\( -\\dfrac{b}{2a} > 0 \\) 故 \\( b>0 \\)。I：\\( ab<0 \\) 正確。II：\\( ac<0 \\)，錯。III：最高點在 x 軸上方且開口向下，圖像與 x 軸交於兩點，\\( \\Delta>0 \\) 正確。答案：C。"
    },
    {
        id: "quad08", topic: "quad", section: "A", diff: 1,
        q: "Simplify \\( i^{2025} + i^{2026} \\).",
        opts: ["\\( -1 + i \\)", "\\( 1 + i \\)", "\\( 1 - i \\)", "\\( -1 - i \\)"],
        ans: 0,
        trick: "\\( i^n \\) 每 4 次一循環，把指數除以 4 看餘數。",
        explain: "\\( 2025 = 4(506)+1 \\)，\\( i^{2025} = i \\)；\\( 2026 = 4(506)+2 \\)，\\( i^{2026} = -1 \\)。和為 \\( -1 + i \\)。答案：A。"
    },
    {
        id: "quad09", topic: "quad", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{3 + 4i}{1 - 2i} \\).",
        opts: ["\\( -1 - 2i \\)", "\\( -1 + 2i \\)", "\\( \\dfrac{11}{5} + 2i \\)", "\\( \\dfrac{11 - 2i}{5} \\)"],
        ans: 1,
        trick: "分子分母同乘分母的共軛 \\(1+2i\\)，別忘了 \\( i^2 = -1 \\)。",
        explain: "\\( \\dfrac{(3+4i)(1+2i)}{(1-2i)(1+2i)} = \\dfrac{3 + 6i + 4i - 8}{5} = \\dfrac{-5+10i}{5} = -1 + 2i \\)。答案：B。"
    },
    {
        id: "quad10", topic: "quad", section: "A", diff: 2,
        q: "Let \\( p \\) and \\( q \\) be real numbers. If \\( (p + 2i)(3 - i) = 14 + qi \\), find \\( p + q \\).",
        opts: ["\\( 2 \\)", "\\( 4 \\)", "\\( 6 \\)", "\\( 10 \\)"],
        ans: 2,
        trick: "先展開成 \\(A + Bi\\)，再比較實部與虛部；最後要問的是 \\(p+q\\)，不是單獨一個。",
        explain: "\\( (p+2i)(3-i) = 3p - pi + 6i + 2 = (3p+2) + (6-p)i \\)。比較：\\( 3p+2 = 14 \\) 得 \\( p=4 \\)；\\( q = 6 - 4 = 2 \\)。\\( p+q = 6 \\)。答案：C。"
    },
    {
        id: "quad11", topic: "quad", section: "A", diff: 2,
        q: "Let \\( f(x) = x^2 - 3x + 1 \\). Then \\( f(x+1) - f(x) = \\)",
        opts: ["\\( 2x + 1 \\)", "\\( 2x + 2 \\)", "\\( -2 \\)", "\\( 2x - 2 \\)"],
        ans: 3,
        trick: "\\( f(x+1) \\) 是把每個 \\(x\\) 換成 \\((x+1)\\)，\\((x+1)^2\\) 要完整展開。",
        explain: "\\( f(x+1) = (x+1)^2 - 3(x+1) + 1 = x^2 - x - 1 \\)。相減：\\( (x^2 - x - 1) - (x^2 - 3x + 1) = 2x - 2 \\)。答案：D。"
    },
    {
        id: "quad12", topic: "quad", section: "A", diff: 2,
        q: "If the equation \\( 2x^2 - kx + 8 = 0 \\) has real roots, then",
        opts: ["\\( -8 \\le k \\le 8 \\)", "\\( k \\le -8 \\) or \\( k \\ge 8 \\)", "\\( k < -8 \\) or \\( k > 8 \\)", "\\( k \\ge 8 \\)"],
        ans: 1,
        trick: "「有實根」是 \\( \\Delta \\ge 0 \\)（含等號）；\\( k^2 \\ge 64 \\) 要分兩邊。",
        explain: "\\( \\Delta = k^2 - 4(2)(8) = k^2 - 64 \\ge 0 \\)，故 \\( k \\le -8 \\) 或 \\( k \\ge 8 \\)。答案：B。"
    },
    {
        id: "quad13", topic: "quad", section: "B", diff: 3,
        q: "If the straight line \\( y = 2x + k \\) touches the graph of \\( y = x^2 - 2x + 3 \\), find \\( k \\).",
        opts: ["\\( 1 \\)", "\\( -1 \\)", "\\( -3 \\)", "\\( 3 \\)"],
        ans: 1,
        trick: "相切 ⇒ 聯立後的二次方程 \\( \\Delta = 0 \\)。移項時小心符號。",
        explain: "\\( x^2 - 2x + 3 = 2x + k \\Rightarrow x^2 - 4x + (3-k) = 0 \\)。\\( \\Delta = 16 - 4(3-k) = 4 + 4k = 0 \\)，故 \\( k = -1 \\)。答案：B。"
    },
    {
        id: "quad14", topic: "quad", section: "B", diff: 3,
        q: "The roots of \\( x^2 - 6x + k = 0 \\) are \\( \\alpha \\) and \\( \\beta \\), where \\( \\alpha - \\beta = 2 \\). Find \\( k \\).",
        opts: ["\\( 8 \\)", "\\( 4 \\)", "\\( 9 \\)", "\\( 16 \\)"],
        ans: 0,
        trick: "利用 \\( \\alpha+\\beta = 6 \\) 與 \\( \\alpha-\\beta = 2 \\) 解出兩根，再求積 \\(k = \\alpha\\beta\\)。",
        explain: "\\( \\alpha+\\beta = 6 \\)，\\( \\alpha-\\beta = 2 \\)，得 \\( \\alpha = 4 \\)，\\( \\beta = 2 \\)。\\( k = \\alpha\\beta = 8 \\)。答案：A。"
    },
    {
        id: "quad15", topic: "quad", section: "B", diff: 3,
        q: "Let \\( a \\) be a real number. If \\( \\dfrac{1 + 2i}{a + i} \\) is a purely imaginary number, find \\( a \\).",
        opts: ["\\( 2 \\)", "\\( \\dfrac{1}{2} \\)", "\\( -2 \\)", "\\( -\\dfrac{1}{2} \\)"],
        ans: 2,
        trick: "純虛數 ⇒ 實部為 0（虛部不為 0）。乘以 \\(a-i\\) 有理化後看實部。",
        explain: "\\( \\dfrac{(1+2i)(a-i)}{a^2+1} = \\dfrac{(a+2) + (2a-1)i}{a^2+1} \\)。實部為 0：\\( a = -2 \\)，此時虛部 \\( 2a-1 = -5 \\ne 0 \\)。答案：C。"
    },
    {
        id: "quad16", topic: "quad", section: "B", diff: 3,
        q: "The maximum value of the function \\( y = -x^2 + 6x + k \\) is \\( 7 \\). Find \\( k \\).",
        opts: ["\\( -16 \\)", "\\( 2 \\)", "\\( 16 \\)", "\\( -2 \\)"],
        ans: 3,
        trick: "配方：\\( y = -(x-3)^2 + 9 + k \\)，最大值就是 \\(9 + k\\)。",
        explain: "\\( y = -(x^2 - 6x) + k = -(x-3)^2 + 9 + k \\)。最大值 \\( 9 + k = 7 \\)，故 \\( k = -2 \\)。答案：D。"
    }
);
