// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：多項式、餘式與因式定理
DSE_MC_BANK.push(
  {
    id: "poly49", topic: "poly", section: "A", diff: 1,
    q: "Find the remainder when \\( f(x) = 2x^{3} - 5x^{2} + 3x - 7 \\) is divided by \\( x - 2 \\).",
    opts: ["\\( -5 \\)", "\\( 5 \\)", "\\( -11 \\)", "\\( 11 \\)"],
    ans: 0,
    trick: "餘式定理：除以 \\( x - 2 \\) 的餘數就是 \\( f(2) \\)。",
    explain: "\\( f(2) = 2(2)^{3} - 5(2)^{2} + 3(2) - 7 = 16 - 20 + 6 - 7 = -5 \\)。答案：A。"
  },
  {
    id: "poly50", topic: "poly", section: "A", diff: 1,
    q: "Find the remainder when \\( P(x) = x^{3} + 4x^{2} - 2x + 1 \\) is divided by \\( x + 1 \\).",
    opts: ["\\( 4 \\)", "\\( 6 \\)", "\\( 0 \\)", "\\( -2 \\)"],
    ans: 1,
    trick: "除以 \\( x + 1 \\) 要代 \\( x = -1 \\)，留意奇次方保留負號、偶次方變正。",
    explain: "\\( P(-1) = (-1)^{3} + 4(-1)^{2} - 2(-1) + 1 = -1 + 4 + 2 + 1 = 6 \\)。答案：B。"
  },
  {
    id: "poly51", topic: "poly", section: "A", diff: 1,
    q: "If \\( x - 3 \\) is a factor of \\( x^{3} - 2x^{2} + kx - 15 \\), find the value of \\( k \\).",
    opts: ["\\( -2 \\)", "\\( 4 \\)", "\\( 2 \\)", "\\( -4 \\)"],
    ans: 2,
    trick: "因式定理：\\( x - 3 \\) 是因式代表 \\( f(3) = 0 \\)。",
    explain: "\\( 3^{3} - 2(3)^{2} + 3k - 15 = 0 \\Rightarrow 27 - 18 + 3k - 15 = 0 \\Rightarrow 3k = 6 \\Rightarrow k = 2 \\)。答案：C。"
  },
  {
    id: "poly52", topic: "poly", section: "A", diff: 1,
    q: "Find the remainder when \\( 4x^{2} - 6x + 5 \\) is divided by \\( 2x - 1 \\).",
    opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( 9 \\)", "\\( 3 \\)"],
    ans: 3,
    trick: "令 \\( 2x - 1 = 0 \\) 得 \\( x = \\dfrac{1}{2} \\)，直接代入多項式即得餘數。",
    explain: "餘數 \\( = 4\\left(\\dfrac{1}{2}\\right)^{2} - 6\\left(\\dfrac{1}{2}\\right) + 5 = 1 - 3 + 5 = 3 \\)。答案：D。"
  },
  {
    id: "poly53", topic: "poly", section: "A", diff: 1,
    q: "Find the coefficient of \\( x^{2} \\) in the expansion of \\( (2x - 3)(x^{2} + 4x - 1) \\).",
    opts: ["\\( 11 \\)", "\\( 5 \\)", "\\( -5 \\)", "\\( -11 \\)"],
    ans: 1,
    trick: "毋須全部展開，只抽出能乘出 \\( x^{2} \\) 的兩組配對即可。",
    explain: "\\( x^{2} \\) 項為 \\( (2x)(4x) + (-3)(x^{2}) = 8x^{2} - 3x^{2} = 5x^{2} \\)，係數為 \\( 5 \\)。答案：B。"
  },
  {
    id: "poly54", topic: "poly", section: "A", diff: 1,
    q: "If \\( 2x + 1 \\) is a factor of \\( 2x^{3} + 5x^{2} + kx - 3 \\), find the value of \\( k \\).",
    opts: ["\\( 4 \\)", "\\( -2 \\)", "\\( 2 \\)", "\\( -4 \\)"],
    ans: 3,
    trick: "代 \\( x = -\\dfrac{1}{2} \\) 令多項式等於 \\( 0 \\)。",
    explain: "\\( 2\\left(-\\dfrac{1}{2}\\right)^{3} + 5\\left(-\\dfrac{1}{2}\\right)^{2} - \\dfrac{k}{2} - 3 = 0 \\Rightarrow -\\dfrac{1}{4} + \\dfrac{5}{4} - 3 = \\dfrac{k}{2} \\Rightarrow k = -4 \\)。答案：D。"
  },
  {
    id: "poly55", topic: "poly", section: "A", diff: 1,
    q: "Find the quotient when \\( 2x^{2} + 7x - 5 \\) is divided by \\( x + 4 \\).",
    opts: ["\\( 2x - 1 \\)", "\\( 2x + 1 \\)", "\\( 2x + 15 \\)", "\\( 2x - 3 \\)"],
    ans: 0,
    trick: "用長除法或觀察首項 \\( 2x \\) 與一次項：\\( (x + 4)(2x + c) \\) 的 \\( x \\) 項係數為 \\( 8 + c = 7 \\)。",
    explain: "\\( 2x^{2} + 7x - 5 = (x + 4)(2x - 1) - 1 \\)，故商式為 \\( 2x - 1 \\)。答案：A。"
  },
  {
    id: "poly56", topic: "poly", section: "A", diff: 1,
    q: "Find the H.C.F. of \\( 6x^{2}y^{3} \\) and \\( 9x^{3}y^{2} \\).",
    opts: ["\\( 18x^{3}y^{3} \\)", "\\( 3x^{3}y^{3} \\)", "\\( 3x^{2}y^{2} \\)", "\\( 18x^{2}y^{2} \\)"],
    ans: 2,
    trick: "H.C.F.（最大公因式）取係數的最大公因數，以及共同變數的「較小」指數。",
    explain: "\\( 6 \\) 與 \\( 9 \\) 的 H.C.F. 為 \\( 3 \\)；\\( x \\) 取較小次方 \\( x^{2} \\)，\\( y \\) 取較小次方 \\( y^{2} \\)，故 H.C.F. \\( = 3x^{2}y^{2} \\)。答案：C。"
  },
  {
    id: "poly57", topic: "poly", section: "A", diff: 1,
    q: "Find the L.C.M. of \\( 4a^{2}b \\) and \\( 6ab^{3} \\).",
    opts: ["\\( 12a^{2}b^{3} \\)", "\\( 2ab \\)", "\\( 24a^{3}b^{4} \\)", "\\( 12ab \\)"],
    ans: 0,
    trick: "L.C.M.（最小公倍式）取係數的最小公倍數，以及所有變數的「較大」指數。",
    explain: "\\( 4 \\) 與 \\( 6 \\) 的 L.C.M. 為 \\( 12 \\)；\\( a \\) 取 \\( a^{2} \\)，\\( b \\) 取 \\( b^{3} \\)，故 L.C.M. \\( = 12a^{2}b^{3} \\)。答案：A。"
  },
  {
    id: "poly58", topic: "poly", section: "A", diff: 1,
    q: "If \\( f(x) = x^{2025} - 3x^{2024} + 5 \\), find the remainder when \\( f(x) \\) is divided by \\( x + 1 \\).",
    opts: ["\\( 9 \\)", "\\( 1 \\)", "\\( 7 \\)", "\\( 3 \\)"],
    ans: 1,
    trick: "高次多項式除 \\( x + 1 \\) 只須代 \\( x = -1 \\)，判斷指數奇偶即可。",
    explain: "\\( f(-1) = (-1)^{2025} - 3(-1)^{2024} + 5 = -1 - 3(1) + 5 = 1 \\)。答案：B。"
  },
  {
    id: "poly59", topic: "poly", section: "A", diff: 2,
    q: "Let \\( f(x) = x^{3} + ax^{2} + bx - 6 \\). If \\( f(x) \\) is divisible by both \\( x - 1 \\) and \\( x + 2 \\), find \\( a \\) and \\( b \\).",
    opts: ["\\( a = 1, b = 4 \\)", "\\( a = 4, b = -1 \\)", "\\( a = 4, b = 1 \\)", "\\( a = -4, b = 1 \\)"],
    ans: 2,
    trick: "由 \\( f(1) = 0 \\) 與 \\( f(-2) = 0 \\) 建立聯立方程求解。",
    explain: "\\( f(1) = 1 + a + b - 6 = 0 \\Rightarrow a + b = 5 \\)；\\( f(-2) = -8 + 4a - 2b - 6 = 0 \\Rightarrow 2a - b = 7 \\)。相加得 \\( 3a = 12 \\Rightarrow a = 4, b = 1 \\)。答案：C。"
  },
  {
    id: "poly60", topic: "poly", section: "A", diff: 2,
    q: "Find the H.C.F. of \\( x^{2} - 4 \\), \\( x^{2} - 4x + 4 \\) and \\( x^{2} + x - 6 \\).",
    opts: ["\\( x + 2 \\)", "\\( (x - 2)^{2} \\)", "\\( x + 3 \\)", "\\( x - 2 \\)"],
    ans: 3,
    trick: "先把三條二次式完全因式分解，找出三者共有的因式。",
    explain: "\\( x^{2}-4=(x-2)(x+2) \\)、\\( x^{2}-4x+4=(x-2)^{2} \\)、\\( x^{2}+x-6=(x-2)(x+3) \\)，故 H.C.F. 為 \\( x - 2 \\)。答案：D。"
  },
  {
    id: "poly61", topic: "poly", section: "A", diff: 2,
    q: "Find the L.C.M. of \\( x^{2} - 9 \\), \\( x^{2} - 6x + 9 \\) and \\( x^{2} + 3x \\).",
    opts: ["\\( x(x - 3)^{2}(x + 3) \\)", "\\( x(x - 3)(x + 3) \\)", "\\( (x - 3)^{2}(x + 3) \\)", "\\( x(x - 3)(x + 3)^{2} \\)"],
    ans: 0,
    trick: "各自因式分解後，每個不同因式取最高次方。",
    explain: "三式分別為 \\( (x-3)(x+3) \\)、\\( (x-3)^{2} \\) 及 \\( x(x+3) \\)，故 L.C.M. \\( = x(x - 3)^{2}(x + 3) \\)。答案：A。"
  },
  {
    id: "poly62", topic: "poly", section: "A", diff: 2,
    q: "When a polynomial \\( f(x) \\) is divided by \\( x - 2 \\), the remainder is \\( 5 \\). Find the remainder when \\( f(x + 1) \\) is divided by \\( x - 1 \\).",
    opts: ["\\( 6 \\)", "\\( 5 \\)", "\\( 4 \\)", "\\( 2 \\)"],
    ans: 1,
    trick: "除以 \\( x - 1 \\) 即把 \\( x = 1 \\) 代入 \\( f(x + 1) \\)，變成 \\( f(2) \\)！",
    explain: "已知 \\( f(2) = 5 \\)。\\( f(x + 1) \\) 除以 \\( x - 1 \\) 的餘數為 \\( f(1 + 1) = f(2) = 5 \\)。答案：B。"
  },
  {
    id: "poly63", topic: "poly", section: "A", diff: 2,
    q: "When \\( f(x) = x^{3} + kx^{2} - 5x + 2 \\) is divided by \\( x - 2 \\) and \\( x + 1 \\), the remainders are equal. Find the value of \\( k \\).",
    opts: ["\\( -2 \\)", "\\( 3 \\)", "\\( 2 \\)", "\\( 6 \\)"],
    ans: 2,
    trick: "直接列式 \\( f(2) = f(-1) \\) 即可解出 \\( k \\)。",
    explain: "\\( f(2) = 8 + 4k - 10 + 2 = 4k \\)；\\( f(-1) = -1 + k + 5 + 2 = k + 6 \\)。由 \\( 4k = k + 6 \\) 得 \\( k = 2 \\)。答案：C。"
  },
  {
    id: "poly64", topic: "poly", section: "A", diff: 2,
    q: "Factorize \\( x^{3} - 3x^{2} - 4x + 12 \\) completely.",
    opts: ["\\( (x + 3)(x - 2)(x + 2) \\)", "\\( (x - 3)(x - 2)^{2} \\)", "\\( (x - 3)(x + 2)^{2} \\)", "\\( (x - 3)(x - 2)(x + 2) \\)"],
    ans: 3,
    trick: "兩兩分組抽公因式，再把 \\( x^{2} - 4 \\) 用平方差徹底分解。",
    explain: "\\( x^{3} - 3x^{2} - 4x + 12 = x^{2}(x - 3) - 4(x - 3) = (x - 3)(x^{2} - 4) = (x - 3)(x - 2)(x + 2) \\)。答案：D。"
  },
  {
    id: "poly65", topic: "poly", section: "A", diff: 2,
    q: "If \\( f(x) = 3x^{3} + ax^{2} + bx + 4 \\) is divisible by \\( x + 1 \\), and leaves a remainder of \\( 10 \\) when divided by \\( x - 1 \\), find \\( a \\).",
    opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( -1 \\)", "\\( 3 \\)"],
    ans: 0,
    trick: "將 \\( f(-1) = 0 \\) 與 \\( f(1) = 10 \\) 兩式相加，可直接消去 \\( b \\)！",
    explain: "\\( f(-1) = -3 + a - b + 4 = 0 \\Rightarrow a - b = -1 \\)；\\( f(1) = 3 + a + b + 4 = 10 \\Rightarrow a + b = 3 \\)。兩式相加得 \\( 2a = 2 \\Rightarrow a = 1 \\)。答案：A。"
  },
  {
    id: "poly66", topic: "poly", section: "A", diff: 2,
    q: "Let \\( f(x) = (x - 2)(x^{2} + 3x + k) + 5 \\). If the remainder when \\( f(x) \\) is divided by \\( x + 1 \\) is \\( -7 \\), find \\( k \\).",
    opts: ["\\( -6 \\)", "\\( 6 \\)", "\\( 2 \\)", "\\( 4 \\)"],
    ans: 1,
    trick: "毋須展開！直接把 \\( x = -1 \\) 代入原式等於 \\( -7 \\)。",
    explain: "\\( f(-1) = (-3)(1 - 3 + k) + 5 = -7 \\Rightarrow -3(k - 2) = -12 \\Rightarrow k - 2 = 4 \\Rightarrow k = 6 \\)。答案：B。"
  },
  {
    id: "poly67", topic: "poly", section: "A", diff: 2,
    q: "Which of the following is a factor of \\( 2x^{3} - 3x^{2} - 8x - 3 \\)?",
    opts: ["\\( x + 3 \\)", "\\( x - 1 \\)", "\\( x - 3 \\)", "\\( x - 2 \\)"],
    ans: 2,
    trick: "把四個選項的根逐一代入，令多項式等於 \\( 0 \\) 者即為答案。",
    explain: "設 \\( f(x) = 2x^{3} - 3x^{2} - 8x - 3 \\)，代入 \\( x = 3 \\) 得 \\( f(3) = 2(27) - 3(9) - 24 - 3 = 54 - 27 - 27 = 0 \\)，故 \\( x - 3 \\) 為因式。答案：C。"
  },
  {
    id: "poly68", topic: "poly", section: "A", diff: 2,
    q: "If \\( x^{3} + px^{2} + qx - 12 \\) is divisible by \\( x - 2 \\), find the value of \\( 2p + q \\).",
    opts: ["\\( 4 \\)", "\\( -2 \\)", "\\( 6 \\)", "\\( 2 \\)"],
    ans: 3,
    trick: "不用分別求出 \\( p \\) 和 \\( q \\)，直接代 \\( x = 2 \\) 即可出現 \\( 2p + q \\)！",
    explain: "由因式定理，\\( 2^{3} + p(2)^{2} + q(2) - 12 = 0 \\Rightarrow 4p + 2q = 4 \\Rightarrow 2p + q = 2 \\)。答案：D。"
  },
  {
    id: "poly69", topic: "poly", section: "A", diff: 2,
    q: "When \\( f(x) \\) is divided by \\( x^{2} - 9 \\), the quotient is \\( 2x + 1 \\) and the remainder is \\( 3x - 4 \\). Find the remainder when \\( f(x) \\) is divided by \\( x + 3 \\).",
    opts: ["\\( -13 \\)", "\\( 5 \\)", "\\( -5 \\)", "\\( 13 \\)"],
    ans: 0,
    trick: "因為 \\( x + 3 \\) 是 \\( x^{2} - 9 \\) 的因式，只需把 \\( x = -3 \\) 代入餘式 \\( 3x - 4 \\) 即可！",
    explain: "\\( f(x) = (x^{2} - 9)(2x + 1) + (3x - 4) \\)，故 \\( f(-3) = 0 + 3(-3) - 4 = -13 \\)。答案：A。"
  },
  {
    id: "poly70", topic: "poly", section: "A", diff: 2,
    q: "Find the degree of the polynomial \\( (2x^{3} - 5x + 1)^{2} - 4x^{6} + 3x^{4} \\).",
    opts: ["\\( 6 \\)", "\\( 4 \\)", "\\( 5 \\)", "\\( 3 \\)"],
    ans: 1,
    trick: "切勿只看 \\( (2x^{3})^{2} = 4x^{6} \\)！它會與後面的 \\( -4x^{6} \\) 完全抵銷，要檢查次高項。",
    explain: "\\( (2x^{3} - 5x + 1)^{2} = 4x^{6} - 20x^{4} + 4x^{3} + 25x^{2} - 10x + 1 \\)，減去 \\( 4x^{6} \\) 再加 \\( 3x^{4} \\) 後最高次項為 \\( -17x^{4} \\)，故次數為 \\( 4 \\)。答案：B。"
  },
  {
    id: "poly71", topic: "poly", section: "B", diff: 3,
    q: "When a polynomial \\( f(x) \\) is divided by \\( x - 1 \\) and \\( x + 2 \\), the remainders are \\( 4 \\) and \\( -5 \\) respectively. Find the remainder when \\( f(x) \\) is divided by \\( (x - 1)(x + 2) \\).",
    opts: ["\\( 3x - 1 \\)", "\\( x + 3 \\)", "\\( 3x + 1 \\)", "\\( -3x + 7 \\)"],
    ans: 2,
    trick: "除式為二次式，設餘式 \\( R(x) = ax + b \\)，代 \\( x = 1 \\) 與 \\( x = -2 \\)（MC 可直接把兩值代入四個選項驗算！）。",
    explain: "設餘式為 \\( ax + b \\)。\\( a + b = 4 \\) 且 \\( -2a + b = -5 \\)，相減得 \\( 3a = 9 \\Rightarrow a = 3, b = 1 \\)，故餘式為 \\( 3x + 1 \\)。答案：C。"
  },
  {
    id: "poly72", topic: "poly", section: "B", diff: 3,
    q: "When a polynomial \\( P(x) \\) is divided by \\( 2x - 1 \\), the remainder is \\( 3 \\). When \\( P(x) \\) is divided by \\( x + 2 \\), the remainder is \\( -7 \\). Find the remainder when \\( P(x) \\) is divided by \\( 2x^{2} + 3x - 2 \\).",
    opts: ["\\( 4x - 1 \\)", "\\( 2x + 2 \\)", "\\( 5x + 3 \\)", "\\( 4x + 1 \\)"],
    ans: 3,
    trick: "先因式分解 \\( 2x^{2} + 3x - 2 = (2x - 1)(x + 2) \\)，再把 \\( x = \\dfrac{1}{2} \\) 及 \\( x = -2 \\) 代入選項秒殺。",
    explain: "設餘式為 \\( ax + b \\)。\\( \\dfrac{1}{2}a + b = 3 \\) 及 \\( -2a + b = -7 \\)，相減得 \\( \\dfrac{5}{2}a = 10 \\Rightarrow a = 4, b = 1 \\)，故餘式為 \\( 4x + 1 \\)。答案：D。"
  },
  {
    id: "poly73", topic: "poly", section: "B", diff: 3,
    q: "Let \\( f(x) = 2x^{3} + kx^{2} - 11x - 6 \\). If \\( f(x) \\) is divisible by \\( 2x + 1 \\), how many distinct real roots does the equation \\( f(x) = 0 \\) have?",
    opts: ["\\( 3 \\)", "\\( 0 \\)", "\\( 1 \\)", "\\( 2 \\)"],
    ans: 0,
    trick: "先求 \\( k \\)，再除以 \\( 2x + 1 \\) 得到二次商式，檢查其判別式及會否與 \\( -\\dfrac{1}{2} \\) 重根。",
    explain: "\\( f(-\\frac{1}{2}) = -\\frac{1}{4} + \\frac{k}{4} + \\frac{11}{2} - 6 = 0 \\Rightarrow k = 3 \\)。\\( f(x) = (2x + 1)(x^{2} + x - 6) = (2x + 1)(x + 3)(x - 2) \\)，共有 \\( 3 \\) 個相異實根。答案：A。"
  },
  {
    id: "poly74", topic: "poly", section: "B", diff: 3,
    q: "Let \\( f(x) = 2x^{3} - 3x^{2} - 4x - 1 \\). Which of the following statements about \\( f(x) \\) is/are true?<br>I. \\( 2x + 1 \\) is a factor of \\( f(x) \\).<br>II. All roots of \\( f(x) = 0 \\) are rational numbers.<br>III. When \\( f(x) \\) is divided by \\( x - 1 \\), the remainder is \\( -6 \\).",
    opts: ["I only", "I and III only", "I and II only", "II and III only"],
    ans: 1,
    trick: "先驗 \\( f(-\\frac{1}{2}) = 0 \\) 得 I 正確，再因式分解出二次式檢查判別式是否完全平方數。",
    explain: "\\( f(x) = (2x + 1)(x^{2} - 2x - 1) \\)，故 I 正確；\\( x^{2} - 2x - 1 = 0 \\) 的根為 \\( 1 \\pm \\sqrt{2} \\)（無理數），故 II 錯誤；\\( f(1) = 2 - 3 - 4 - 1 = -6 \\)，故 III 正確。答案：B。"
  },
  {
    id: "poly75", topic: "poly", section: "B", diff: 3,
    q: "When \\( x^{3} + ax^{2} + bx + c \\) is divided by \\( x^{2} - 1 \\), the remainder is \\( 2x + 3 \\). Find the value of \\( a + c \\).",
    opts: ["\\( 1 \\)", "\\( 4 \\)", "\\( 3 \\)", "\\( 6 \\)"],
    ans: 2,
    trick: "利用 \\( x^{2} - 1 = (x - 1)(x + 1) \\)，分別代 \\( x = 1 \\) 與 \\( x = -1 \\)，再將兩式相加消去 \\( b \\)。",
    explain: "代 \\( x = 1 \\) 得 \\( 1 + a + b + c = 5 \\Rightarrow a + b + c = 4 \\)；代 \\( x = -1 \\) 得 \\( -1 + a - b + c = 1 \\Rightarrow a - b + c = 2 \\)。兩式相加得 \\( 2(a + c) = 6 \\Rightarrow a + c = 3 \\)。答案：C。"
  },
  {
    id: "poly76", topic: "poly", section: "B", diff: 3,
    q: "If the H.C.F. of \\( x^{2} + ax - 6 \\) and \\( x^{2} - 2x + b \\) is \\( x - 3 \\), find the value of \\( a + b \\).",
    opts: ["\\( 4 \\)", "\\( -2 \\)", "\\( 2 \\)", "\\( -4 \\)"],
    ans: 3,
    trick: "\\( x - 3 \\) 同時是兩條二次式的因式，故把 \\( x = 3 \\) 分別代入兩式均等於 \\( 0 \\)。",
    explain: "\\( 9 + 3a - 6 = 0 \\Rightarrow a = -1 \\)；\\( 9 - 6 + b = 0 \\Rightarrow b = -3 \\)。因此 \\( a + b = -4 \\)。答案：D。"
  },
  {
    id: "poly77", topic: "poly", section: "B", diff: 3,
    q: "Let \\( f(x) \\) be a polynomial. If \\( f(x) \\) is divisible by \\( x - 3 \\), which of the following must be a factor of \\( f(2x + 1) \\)?",
    opts: ["\\( x - 1 \\)", "\\( x - 3 \\)", "\\( x - 2 \\)", "\\( x + 1 \\)"],
    ans: 0,
    trick: "已知 \\( f(3) = 0 \\)，令括號內 \\( 2x + 1 = 3 \\) 解出對應的 \\( x \\) 值！",
    explain: "因 \\( f(3) = 0 \\)，當 \\( 2x + 1 = 3 \\)（即 \\( x = 1 \\)）時 \\( f(2x + 1) = f(3) = 0 \\)，故 \\( x - 1 \\) 必為因式。答案：A。"
  },
  {
    id: "poly78", topic: "poly", section: "B", diff: 3,
    q: "When \\( f(x) = x^{4} - 3x^{3} + kx^{2} + 5x - 2 \\) is divided by \\( x^{2} - x - 2 \\), the remainder is \\( ax \\) (where \\( a \\) is a constant). Find \\( k \\).",
    opts: ["\\( -1 \\)", "\\( 1 \\)", "\\( 2 \\)", "\\( 3 \\)"],
    ans: 1,
    trick: "\\( x^{2} - x - 2 = (x - 2)(x + 1) \\)，餘式無常數項代表 \\( f(2) = 2a \\) 且 \\( f(-1) = -a \\)，即 \\( f(2) + 2f(-1) = 0 \\)。",
    explain: "\\( f(2) = 16 - 24 + 4k + 10 - 2 = 4k \\)；\\( f(-1) = 1 + 3 + k - 5 - 2 = k - 3 \\)。由 \\( 4k + 2(k - 3) = 0 \\) 得 \\( 6k = 6 \\Rightarrow k = 1 \\)。答案：B。"
  },
  {
    id: "poly79", topic: "poly", section: "B", diff: 3,
    q: "Let \\( g(x) = x^{3} - 6x^{2} + 11x - 6 \\). Find the remainder when \\( g(x) \\) is divided by \\( x - 4 \\).",
    opts: ["\\( 0 \\)", "\\( 12 \\)", "\\( 6 \\)", "\\( -6 \\)"],
    ans: 2,
    trick: "直接代 \\( x = 4 \\) 計算，或認出 \\( g(x) = (x - 1)(x - 2)(x - 3) \\)。",
    explain: "\\( g(4) = 4^{3} - 6(4)^{2} + 11(4) - 6 = 64 - 96 + 44 - 6 = 6 \\)。答案：C。"
  },
  {
    id: "poly80", topic: "poly", section: "B", diff: 3,
    q: "Let \\( f(x) = 3x^{2} - 2x + 1 \\) and \\( g(x) = 2x + k \\). If the coefficient of \\( x^{2} \\) in \\( f(x) \\cdot g(x) \\) is \\( 0 \\), find \\( k \\).",
    opts: ["\\( -\\dfrac{4}{3} \\)", "\\( \\dfrac{3}{4} \\)", "\\( \\dfrac{2}{3} \\)", "\\( \\dfrac{4}{3} \\)"],
    ans: 3,
    trick: "只需抽出 \\( x^{2} \\) 項係數令其等於 \\( 0 \\)。",
    explain: "\\( x^{2} \\) 項係數為 \\( 3k + (-2)(2) = 3k - 4 = 0 \\Rightarrow k = \\dfrac{4}{3} \\)。答案：D。"
  },
  {
    id: "poly81", topic: "poly", section: "B", diff: 4,
    q: "Let \\( f(x) \\) be a cubic polynomial. If \\( f(1) = f(2) = f(3) = 5 \\) and \\( f(4) = 17 \\), find \\( f(0) \\).",
    opts: ["\\( -7 \\)", "\\( 7 \\)", "\\( -12 \\)", "\\( 17 \\)"],
    ans: 0,
    trick: "5** 構造法：\\( f(x) - 5 \\) 有三個根 \\( 1, 2, 3 \\)，直接設 \\( f(x) = a(x - 1)(x - 2)(x - 3) + 5 \\)！",
    explain: "設 \\( f(x) = a(x - 1)(x - 2)(x - 3) + 5 \\)。由 \\( f(4) = 6a + 5 = 17 \\) 得 \\( a = 2 \\)，故 \\( f(0) = 2(-1)(-2)(-3) + 5 = -7 \\)。答案：A。"
  },
  {
    id: "poly82", topic: "poly", section: "B", diff: 4,
    q: "Find the remainder when \\( x^{100} + 2x^{51} - 3x^{2} + 4 \\) is divided by \\( x^{2} - 1 \\).",
    opts: ["\\( 2x - 2 \\)", "\\( 2x + 2 \\)", "\\( 4x \\)", "\\( 2 \\)"],
    ans: 1,
    trick: "設餘式 \\( ax + b \\)，分別代 \\( x = 1 \\) 與 \\( x = -1 \\)，留意高次方的奇偶性。",
    explain: "設 \\( f(x) = x^{100} + 2x^{51} - 3x^{2} + 4 \\)。\\( f(1) = 1 + 2 - 3 + 4 = 4 \\Rightarrow a + b = 4 \\)；\\( f(-1) = 1 - 2 - 3 + 4 = 0 \\Rightarrow -a + b = 0 \\)。解得 \\( a = 2, b = 2 \\)，餘式為 \\( 2x + 2 \\)。答案：B。"
  },
  {
    id: "poly83", topic: "poly", section: "B", diff: 4,
    q: "When a polynomial \\( f(x) \\) is divided by \\( (x - 1)^{2} \\), the remainder is \\( 3x + 2 \\). When \\( f(x) \\) is divided by \\( x - 2 \\), the remainder is \\( 12 \\). Find the remainder when \\( f(x) \\) is divided by \\( (x - 1)^{2}(x - 2) \\).",
    opts: ["\\( 4x^{2} + 3x + 2 \\)", "\\( 4x^{2} - 8x + 6 \\)", "\\( 4x^{2} - 5x + 6 \\)", "\\( 3x^{2} - 5x + 6 \\)"],
    ans: 2,
    trick: "5** 巧妙設餘式：設 \\( R(x) = a(x - 1)^{2} + 3x + 2 \\)，只需代 \\( x = 2 \\) 一個條件即可求出 \\( a \\)！",
    explain: "設餘式 \\( R(x) = a(x - 1)^{2} + 3x + 2 \\)。由 \\( f(2) = 12 \\) 得 \\( a(1)^{2} + 6 + 2 = 12 \\Rightarrow a = 4 \\)，展開得 \\( R(x) = 4(x^{2} - 2x + 1) + 3x + 2 = 4x^{2} - 5x + 6 \\)。答案：C。"
  },
  {
    id: "poly84", topic: "poly", section: "B", diff: 4,
    q: "Let \\( f(x) = x^{3} + px^{2} + qx + r \\), where \\( p, q, r \\) are real numbers. If \\( f(x) \\) is divisible by \\( x^{2} + 1 \\) and \\( f(1) = 6 \\), find \\( p + r \\).",
    opts: ["\\( 2 \\)", "\\( 6 \\)", "\\( 3 \\)", "\\( 4 \\)"],
    ans: 3,
    trick: "直接把 \\( f(x) \\) 寫成 \\( (x^{2} + 1)(x + k) \\)，對比係數即見 \\( p = r = k \\)！",
    explain: "設 \\( f(x) = (x^{2} + 1)(x + k) = x^{3} + kx^{2} + x + k \\)，則 \\( p = r = k \\)。由 \\( f(1) = 2(1 + k) = 6 \\) 得 \\( k = 2 \\)，故 \\( p + r = 4 \\)。答案：D。"
  },
  {
    id: "poly85", topic: "poly", section: "B", diff: 4,
    q: "If \\( x^{2} + x + 1 \\) is a factor of \\( x^{4} + ax^{2} + b \\), find the value of \\( a + b \\).",
    opts: ["\\( 2 \\)", "\\( 0 \\)", "\\( 1 \\)", "\\( 3 \\)"],
    ans: 0,
    trick: "設 \\( x^{4} + ax^{2} + b = (x^{2} + x + 1)(x^{2} + cx + b) \\)，比較 \\( x^{3} \\) 與 \\( x \\) 項的零係數。",
    explain: "由 \\( x^{3} \\) 項係數 \\( c + 1 = 0 \\Rightarrow c = -1 \\)；由 \\( x \\) 項係數 \\( b + c = 0 \\Rightarrow b = 1 \\)；由 \\( x^{2} \\) 項係數 \\( a = b + c + 1 = 1 \\)，故 \\( a + b = 2 \\)。答案：A。"
  },
  {
    id: "poly86", topic: "poly", section: "B", diff: 4,
    q: "Let \\( P(x) \\) be a polynomial such that \\( P(x) = (x - 2)Q(x) + 3 \\), where \\( Q(x) \\) is a polynomial leaving a remainder of \\( -4 \\) when divided by \\( x + 1 \\). Find the remainder when \\( P(x) \\) is divided by \\( (x - 2)(x + 1) \\).",
    opts: ["\\( -4x - 5 \\)", "\\( -4x + 11 \\)", "\\( 4x - 5 \\)", "\\( -4x + 3 \\)"],
    ans: 1,
    trick: "把 \\( Q(x) = (x + 1)S(x) - 4 \\) 代入 \\( P(x) \\) 展開，多出來的線性部分就是餘式！",
    explain: "\\( P(x) = (x - 2)[(x + 1)S(x) - 4] + 3 = (x - 2)(x + 1)S(x) - 4(x - 2) + 3 \\)，故餘式為 \\( -4x + 11 \\)。答案：B。"
  },
  {
    id: "poly87", topic: "poly", section: "B", diff: 4,
    q: "Let \\( f(x) = 2x^{3} + ax^{2} + bx + c \\). Given that \\( f(x) \\) is divisible by \\( x^{2} - 3x + 2 \\) and \\( f(0) = -4 \\), find \\( a + b \\).",
    opts: ["\\( -2 \\)", "\\( 6 \\)", "\\( 2 \\)", "\\( -6 \\)"],
    ans: 2,
    trick: "不用分別解 \\( a, b \\)！先由 \\( f(0) = c = -4 \\)，再因 \\( x - 1 \\) 是 \\( x^{2} - 3x + 2 \\) 的因式，代 \\( f(1) = 0 \\) 秒殺！",
    explain: "由 \\( f(0) = -4 \\) 得 \\( c = -4 \\)。又 \\( x^{2} - 3x + 2 = (x - 1)(x - 2) \\)，故 \\( f(1) = 2 + a + b - 4 = 0 \\Rightarrow a + b = 2 \\)。答案：C。"
  },
  {
    id: "poly88", topic: "poly", section: "B", diff: 4,
    q: "Let \\( P(x) \\) be a polynomial of degree \\( 4 \\) with leading coefficient \\( 1 \\) such that \\( P(1) = 2 \\), \\( P(2) = 4 \\), \\( P(3) = 6 \\) and \\( P(4) = 8 \\). Find \\( P(5) \\).",
    opts: ["\\( 10 \\)", "\\( 24 \\)", "\\( 36 \\)", "\\( 34 \\)"],
    ans: 3,
    trick: "觀察規律 \\( P(k) = 2k \\)，故 \\( P(x) - 2x \\) 有四個根 \\( 1, 2, 3, 4 \\)！",
    explain: "設 \\( P(x) = (x - 1)(x - 2)(x - 3)(x - 4) + 2x \\)，代入 \\( x = 5 \\) 得 \\( P(5) = 4 \\times 3 \\times 2 \\times 1 + 10 = 34 \\)。答案：D。"
  }
);
