// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：指數、因式分解與主項變換
DSE_MC_BANK.push(
  {
    id: "alg49", topic: "alg", section: "A", diff: 1,
    q: "Simplify \\( \\dfrac{(3x^{-2}y^{3})^{2}}{9x^{-5}y^{4}} \\) and express the answer with positive indices.",
    opts: ["\\( \\dfrac{y^{2}}{x^{9}} \\)", "\\( xy^{2} \\)", "\\( \\dfrac{3y^{2}}{x} \\)", "\\( \\dfrac{x}{y^{2}} \\)"],
    ans: 1,
    trick: "先處理分子括號外的平方（\\( 3^{2}=9 \\)），相除時指數相減，留意 \\( -4-(-5)=+1 \\)。",
    explain: "原式 \\( = \\dfrac{9x^{-4}y^{6}}{9x^{-5}y^{4}} = x^{-4-(-5)}y^{6-4} = xy^{2} \\)。答案：B。"
  },
  {
    id: "alg50", topic: "alg", section: "A", diff: 1,
    q: "Evaluate \\( 27^{\\frac{2}{3}} \\times 4^{-\\frac{3}{2}} \\).",
    opts: ["\\( \\dfrac{9}{8} \\)", "\\( \\dfrac{3}{8} \\)", "\\( -\\dfrac{9}{8} \\)", "\\( 72 \\)"],
    ans: 0,
    trick: "先把底數化為質數乘方：\\( 27=3^{3} \\)、\\( 4=2^{2} \\)；負指數代表倒數而非負號。",
    explain: "\\( 27^{\\frac{2}{3}} = (3^{3})^{\\frac{2}{3}} = 3^{2} = 9 \\)，\\( 4^{-\\frac{3}{2}} = (2^{2})^{-\\frac{3}{2}} = 2^{-3} = \\dfrac{1}{8} \\)，乘積 \\( = \\dfrac{9}{8} \\)。答案：A。"
  },
  {
    id: "alg51", topic: "alg", section: "A", diff: 1,
    q: "Factorize \\( 12x^{2} - 7x - 10 \\).",
    opts: ["\\( (3x - 2)(4x + 5) \\)", "\\( (4x + 2)(3x - 5) \\)", "\\( (6x + 5)(2x - 2) \\)", "\\( (3x + 2)(4x - 5) \\)"],
    ans: 3,
    trick: "十字相乘後檢查中項：\\( 3(-5) + 2(4) = -15 + 8 = -7 \\)。",
    explain: "\\( (3x + 2)(4x - 5) = 12x^{2} - 15x + 8x - 10 = 12x^{2} - 7x - 10 \\)。答案：D。"
  },
  {
    id: "alg52", topic: "alg", section: "A", diff: 1,
    q: "Make \\( b \\) the subject of the formula \\( A = \\dfrac{1}{2}(a + b)h \\).",
    opts: ["\\( b = \\dfrac{2A + ah}{h} \\)", "\\( b = \\dfrac{A - 2ah}{h} \\)", "\\( b = \\dfrac{2A - ah}{h} \\)", "\\( b = \\dfrac{2A - a}{h} \\)"],
    ans: 2,
    trick: "先兩邊乘 \\( 2 \\) 再除以 \\( h \\)，最後減 \\( a \\) 並通分。",
    explain: "\\( 2A = (a + b)h \\Rightarrow a + b = \\dfrac{2A}{h} \\Rightarrow b = \\dfrac{2A}{h} - a = \\dfrac{2A - ah}{h} \\)。答案：C。"
  },
  {
    id: "alg53", topic: "alg", section: "A", diff: 1,
    q: "Factorize \\( 5p^{2} - 45q^{2} \\).",
    opts: ["\\( 5(p - 3q)(p + 3q) \\)", "\\( 5(p - 9q)(p + 9q) \\)", "\\( 5(p - 3q)^{2} \\)", "\\( (5p - 3q)(p + 15q) \\)"],
    ans: 0,
    trick: "因式分解第一步永遠是抽公因式 \\( 5 \\)，再用平方差公式。",
    explain: "\\( 5p^{2} - 45q^{2} = 5(p^{2} - 9q^{2}) = 5(p - 3q)(p + 3q) \\)。答案：A。"
  },
  {
    id: "alg54", topic: "alg", section: "A", diff: 1,
    q: "\\( \\left(-\\dfrac{1}{2}\\right)^{2026} \\times 2^{2029} = \\)",
    opts: ["\\( -8 \\)", "\\( 4 \\)", "\\( 8 \\)", "\\( -4 \\)"],
    ans: 2,
    trick: "\\( 2026 \\) 是偶數，負號會變正；再把同底數的指數相加。",
    explain: "原式 \\( = \\dfrac{1}{2^{2026}} \\times 2^{2029} = 2^{2029-2026} = 2^{3} = 8 \\)。答案：C。"
  },
  {
    id: "alg55", topic: "alg", section: "A", diff: 1,
    q: "Simplify \\( \\dfrac{2}{x + 1} - \\dfrac{1}{x - 2} \\).",
    opts: ["\\( \\dfrac{x - 3}{(x + 1)(x - 2)} \\)", "\\( \\dfrac{x - 5}{(x + 1)(x - 2)} \\)", "\\( \\dfrac{x + 5}{(x + 1)(x - 2)} \\)", "\\( \\dfrac{3x - 3}{(x + 1)(x - 2)} \\)"],
    ans: 1,
    trick: "通分後分子減去整個 \\( (x+1) \\)，切記變號：\\( -(x+1) = -x-1 \\)。",
    explain: "原式 \\( = \\dfrac{2(x - 2) - (x + 1)}{(x + 1)(x - 2)} = \\dfrac{2x - 4 - x - 1}{(x + 1)(x - 2)} = \\dfrac{x - 5}{(x + 1)(x - 2)} \\)。答案：B。"
  },
  {
    id: "alg56", topic: "alg", section: "A", diff: 1,
    q: "If \\( A \\) and \\( B \\) are constants such that \\( 3(x + 2) + A \\equiv Bx - 4 \\), find \\( A \\) and \\( B \\).",
    opts: ["\\( A = -10, B = -3 \\)", "\\( A = 2, B = 3 \\)", "\\( A = -6, B = 3 \\)", "\\( A = -10, B = 3 \\)"],
    ans: 3,
    trick: "展開左邊後，分別比較 \\( x \\) 項係數及常數項。",
    explain: "左式 \\( = 3x + (6 + A) \\equiv Bx - 4 \\)，故 \\( B = 3 \\) 及 \\( 6 + A = -4 \\Rightarrow A = -10 \\)。答案：D。"
  },
  {
    id: "alg57", topic: "alg", section: "A", diff: 1,
    q: "Simplify \\( (2x - 3y)^{2} - (2x + 3y)^{2} \\).",
    opts: ["\\( -24xy \\)", "\\( 24xy \\)", "\\( -12xy \\)", "\\( 8x^{2} + 18y^{2} \\)"],
    ans: 0,
    trick: "直接用 \\( (a-b)^{2}-(a+b)^{2} = -4ab \\) 秒殺！",
    explain: "原式 \\( = -4(2x)(3y) = -24xy \\)。答案：A。"
  },
  {
    id: "alg58", topic: "alg", section: "A", diff: 1,
    q: "If \\( m = \\dfrac{3n - 4}{n + 2} \\), then \\( n = \\)",
    opts: ["\\( \\dfrac{2m - 4}{3 - m} \\)", "\\( \\dfrac{4 - 2m}{m - 3} \\)", "\\( \\dfrac{2m + 4}{m - 3} \\)", "\\( \\dfrac{2m + 4}{3 - m} \\)"],
    ans: 3,
    trick: "先乘去分母，把含 \\( n \\) 的項集中到同一邊再抽出 \\( n \\)。",
    explain: "\\( m(n + 2) = 3n - 4 \\Rightarrow mn + 2m = 3n - 4 \\Rightarrow 2m + 4 = n(3 - m) \\Rightarrow n = \\dfrac{2m + 4}{3 - m} \\)。答案：D。"
  },
  {
    id: "alg59", topic: "alg", section: "A", diff: 2,
    q: "Factorize \\( 9a^{2} - b^{2} + 4b - 4 \\).",
    opts: ["\\( (3a - b - 2)(3a + b + 2) \\)", "\\( (3a - b + 2)(3a + b - 2) \\)", "\\( (3a - b - 2)(3a + b - 2) \\)", "\\( (3a + b + 2)(3a - b + 2) \\)"],
    ans: 1,
    trick: "後三項抽負號組成完全平方 \\( -(b-2)^{2} \\)，再用平方差分解。",
    explain: "原式 \\( = (3a)^{2} - (b^{2} - 4b + 4) = (3a)^{2} - (b - 2)^{2} = (3a - b + 2)(3a + b - 2) \\)。答案：B。"
  },
  {
    id: "alg60", topic: "alg", section: "A", diff: 2,
    q: "Factorize \\( x^{2} - 4xy + 4y^{2} - 3x + 6y \\).",
    opts: ["\\( (x - 2y)(x + 2y - 3) \\)", "\\( (x + 2y)(x - 2y - 3) \\)", "\\( (x - 2y)(x - 2y - 3) \\)", "\\( (x - 2y)(x - 2y + 3) \\)"],
    ans: 2,
    trick: "前三項是完全平方 \\( (x-2y)^{2} \\)，後兩項抽 \\( -3 \\) 亦見 \\( (x-2y) \\)。",
    explain: "原式 \\( = (x - 2y)^{2} - 3(x - 2y) = (x - 2y)(x - 2y - 3) \\)。答案：C。"
  },
  {
    id: "alg61", topic: "alg", section: "A", diff: 2,
    q: "Simplify \\( \\dfrac{2^{n+3} - 2^{n+1}}{2^{n+2} + 2^{n}} \\).",
    opts: ["\\( \\dfrac{6}{5} \\)", "\\( \\dfrac{3}{5} \\)", "\\( \\dfrac{4}{5} \\)", "\\( 2 \\)"],
    ans: 0,
    trick: "分子分母同抽 \\( 2^{n} \\)（或直接代 \\( n=0 \\) 驗證！）。",
    explain: "原式 \\( = \\dfrac{2^{n}(2^{3} - 2^{1})}{2^{n}(2^{2} + 1)} = \\dfrac{8 - 2}{4 + 1} = \\dfrac{6}{5} \\)。答案：A。"
  },
  {
    id: "alg62", topic: "alg", section: "A", diff: 2,
    q: "If \\( a \\) and \\( b \\) are constants such that \\( x(x - a) + b \\equiv (x - 3)(x + 5) + 7 \\), find \\( a \\) and \\( b \\).",
    opts: ["\\( a = 2, b = -8 \\)", "\\( a = -2, b = -22 \\)", "\\( a = 2, b = 8 \\)", "\\( a = -2, b = -8 \\)"],
    ans: 3,
    trick: "展開左右兩邊比較係數，留意左邊是 \\( -ax \\) 的負號。",
    explain: "右式 \\( = x^{2} + 2x - 15 + 7 = x^{2} + 2x - 8 \\)；左式 \\( = x^{2} - ax + b \\)，故 \\( -a = 2 \\Rightarrow a = -2 \\)，\\( b = -8 \\)。答案：D。"
  },
  {
    id: "alg63", topic: "alg", section: "A", diff: 2,
    q: "Make \\( x \\) the subject of the formula \\( \\dfrac{a}{x} - \\dfrac{b}{y} = c \\).",
    opts: ["\\( x = \\dfrac{cy + b}{ay} \\)", "\\( x = \\dfrac{ay}{cy + b} \\)", "\\( x = \\dfrac{ay}{cy - b} \\)", "\\( x = \\dfrac{a}{c} + \\dfrac{ay}{b} \\)"],
    ans: 1,
    trick: "先孤立 \\( \\dfrac{a}{x} \\) 並通分，再交叉相乘求 \\( x \\)。",
    explain: "\\( \\dfrac{a}{x} = c + \\dfrac{b}{y} = \\dfrac{cy + b}{y} \\Rightarrow x = \\dfrac{ay}{cy + b} \\)。答案：B。"
  },
  {
    id: "alg64", topic: "alg", section: "A", diff: 2,
    q: "Simplify \\( \\dfrac{x^{2} - 9}{x^{2} + 5x + 6} \\div \\dfrac{x^{2} - x - 6}{x^{2} + 3x + 2} \\).",
    opts: ["\\( \\dfrac{x - 3}{x + 2} \\)", "\\( \\dfrac{x + 3}{x + 2} \\)", "\\( \\dfrac{x + 1}{x + 2} \\)", "\\( 1 \\)"],
    ans: 2,
    trick: "除轉乘並把四個二次式全部因式分解，逐一約簡公因式。",
    explain: "原式 \\( = \\dfrac{(x - 3)(x + 3)}{(x + 2)(x + 3)} \\times \\dfrac{(x + 1)(x + 2)}{(x - 3)(x + 2)} = \\dfrac{x + 1}{x + 2} \\)。答案：C。"
  },
  {
    id: "alg65", topic: "alg", section: "A", diff: 2,
    q: "Simplify \\( \\dfrac{4}{\\sqrt{7} + \\sqrt{5}} - \\dfrac{4}{\\sqrt{7} - \\sqrt{5}} \\).",
    opts: ["\\( -4\\sqrt{5} \\)", "\\( 4\\sqrt{5} \\)", "\\( 4\\sqrt{7} \\)", "\\( -4\\sqrt{7} \\)"],
    ans: 0,
    trick: "直接通分，分母為平方差 \\( 7 - 5 = 2 \\)，分子中 \\( \\sqrt{7} \\) 會消去。",
    explain: "原式 \\( = \\dfrac{4(\\sqrt{7} - \\sqrt{5}) - 4(\\sqrt{7} + \\sqrt{5})}{(\\sqrt{7})^{2} - (\\sqrt{5})^{2}} = \\dfrac{-8\\sqrt{5}}{2} = -4\\sqrt{5} \\)。答案：A。"
  },
  {
    id: "alg66", topic: "alg", section: "A", diff: 2,
    q: "Convert the recurring decimal \\( 0.3\\dot{2}\\dot{7} \\) into a fraction in its lowest terms.",
    opts: ["\\( \\dfrac{327}{990} \\)", "\\( \\dfrac{109}{330} \\)", "\\( \\dfrac{9}{25} \\)", "\\( \\dfrac{18}{55} \\)"],
    ans: 3,
    trick: "用 \\( 1000x - 10x \\) 消去循環節：\\( 990x = 327 - 3 = 324 \\)，再約至最簡。",
    explain: "設 \\( x = 0.3\\dot{2}\\dot{7} \\)，則 \\( 1000x - 10x = 327 - 3 = 324 \\Rightarrow x = \\dfrac{324}{990} = \\dfrac{18}{55} \\)。答案：D。"
  },
  {
    id: "alg67", topic: "alg", section: "A", diff: 2,
    q: "Let \\( 3^{x} = a \\) and \\( 3^{y} = b \\). Express \\( 27^{x} \\times 9^{-y} \\) in terms of \\( a \\) and \\( b \\).",
    opts: ["\\( a^{3}b^{2} \\)", "\\( \\dfrac{a^{3}}{b^{2}} \\)", "\\( \\dfrac{3a}{2b} \\)", "\\( \\dfrac{a^{2}}{b^{3}} \\)"],
    ans: 1,
    trick: "把 \\( 27 \\) 寫成 \\( 3^{3} \\)、\\( 9 \\) 寫成 \\( 3^{2} \\)，再對調指數位置。",
    explain: "\\( 27^{x} \\times 9^{-y} = (3^{3})^{x} \\times (3^{2})^{-y} = (3^{x})^{3}(3^{y})^{-2} = \\dfrac{a^{3}}{b^{2}} \\)。答案：B。"
  },
  {
    id: "alg68", topic: "alg", section: "A", diff: 2,
    q: "Which of the following are identities?<br>I. \\( (a - b)^{3} \\equiv a^{3} - b^{3} \\)<br>II. \\( a^{2} - b^{2} \\equiv (a - b)(a + b) \\)<br>III. \\( (a + b)^{2} - 2ab \\equiv a^{2} + b^{2} \\)",
    opts: ["I only", "II only", "II and III only", "I and III only"],
    ans: 2,
    trick: "I 少了中間項 \\( -3a^{2}b + 3ab^{2} \\)（代 \\( a=2, b=1 \\) 即知不成立）；II 與 III 均為基本恆等式。",
    explain: "I 不成立（如 \\( a=2, b=1 \\) 時左 \\( =1 \\neq 7= \\) 右）；II 為平方差恆等式；III 展開 \\( (a^{2}+2ab+b^{2})-2ab = a^{2}+b^{2} \\) 成立。答案：C。"
  },
  {
    id: "alg69", topic: "alg", section: "A", diff: 2,
    q: "Factorize \\( 8x^{3} + 27y^{3} \\).",
    opts: ["\\( (2x + 3y)(4x^{2} - 6xy + 9y^{2}) \\)", "\\( (2x + 3y)(4x^{2} + 6xy + 9y^{2}) \\)", "\\( (2x + 3y)(4x^{2} - 12xy + 9y^{2}) \\)", "\\( (2x - 3y)(4x^{2} + 6xy + 9y^{2}) \\)"],
    ans: 0,
    trick: "立方和公式 \\( A^{3}+B^{3} = (A+B)(A^{2}-AB+B^{2}) \\)，注意中項是 \\( -AB \\) 而非 \\( -2AB \\)。",
    explain: "\\( 8x^{3} + 27y^{3} = (2x)^{3} + (3y)^{3} = (2x + 3y)(4x^{2} - 6xy + 9y^{2}) \\)。答案：A。"
  },
  {
    id: "alg70", topic: "alg", section: "A", diff: 2,
    q: "If \\( x + \\dfrac{1}{x} = 5 \\), find the value of \\( x^{2} + \\dfrac{1}{x^{2}} \\).",
    opts: ["\\( 25 \\)", "\\( 27 \\)", "\\( 21 \\)", "\\( 23 \\)"],
    ans: 3,
    trick: "兩邊平方，中間交叉項 \\( 2 \\cdot x \\cdot \\dfrac{1}{x} = 2 \\)，移項相減即可。",
    explain: "\\( x^{2} + \\dfrac{1}{x^{2}} = \\left(x + \\dfrac{1}{x}\\right)^{2} - 2 = 5^{2} - 2 = 23 \\)。答案：D。"
  },
  {
    id: "alg71", topic: "alg", section: "B", diff: 3,
    q: "If \\( a + b = 7 \\) and \\( ab = 10 \\), find the value of \\( a^{3} + b^{3} \\).",
    opts: ["\\( 343 \\)", "\\( 133 \\)", "\\( 203 \\)", "\\( 153 \\)"],
    ans: 1,
    trick: "用恆等式 \\( a^{3}+b^{3} = (a+b)^{3} - 3ab(a+b) \\)，或直接看出 \\( a, b \\) 為 \\( 2, 5 \\)。",
    explain: "\\( a^{3} + b^{3} = (a + b)^{3} - 3ab(a + b) = 7^{3} - 3(10)(7) = 343 - 210 = 133 \\)。答案：B。"
  },
  {
    id: "alg72", topic: "alg", section: "B", diff: 3,
    q: "Solve the exponential equation \\( 9^{x} - 4 \\cdot 3^{x+1} + 27 = 0 \\).",
    opts: ["\\( x = 3 \\text{ or } 9 \\)", "\\( x = 0 \\text{ or } 2 \\)", "\\( x = 1 \\text{ or } 2 \\)", "\\( x = 1 \\text{ or } 3 \\)"],
    ans: 2,
    trick: "設 \\( u = 3^{x} \\)，留意 \\( 3^{x+1} = 3u \\)，化為二次方程後切記解回 \\( x \\)。",
    explain: "設 \\( u = 3^{x} > 0 \\)，原式化為 \\( u^{2} - 12u + 27 = 0 \\Rightarrow (u - 3)(u - 9) = 0 \\)，故 \\( 3^{x} = 3 \\) 或 \\( 9 \\)，得 \\( x = 1 \\) 或 \\( 2 \\)。答案：C。"
  },
  {
    id: "alg73", topic: "alg", section: "B", diff: 3,
    q: "Make \\( k \\) the subject of the formula \\( p = \\sqrt{\\dfrac{k + 3}{k - 1}} \\).",
    opts: ["\\( k = \\dfrac{p^{2} + 3}{p^{2} - 1} \\)", "\\( k = \\dfrac{p^{2} - 3}{p^{2} - 1} \\)", "\\( k = \\dfrac{p^{2} + 3}{1 - p^{2}} \\)", "\\( k = \\dfrac{p + 3}{p - 1} \\)"],
    ans: 0,
    trick: "先兩邊平方去根號，乘去分母後把 \\( k \\) 移到同側抽出。",
    explain: "\\( p^{2} = \\dfrac{k + 3}{k - 1} \\Rightarrow p^{2}k - p^{2} = k + 3 \\Rightarrow k(p^{2} - 1) = p^{2} + 3 \\Rightarrow k = \\dfrac{p^{2} + 3}{p^{2} - 1} \\)。答案：A。"
  },
  {
    id: "alg74", topic: "alg", section: "B", diff: 3,
    q: "If \\( 2^{x} = 5^{y} = 100 \\), find the value of \\( \\dfrac{1}{x} + \\dfrac{1}{y} \\).",
    opts: ["\\( 2 \\)", "\\( 1 \\)", "\\( \\dfrac{1}{10} \\)", "\\( \\dfrac{1}{2} \\)"],
    ans: 3,
    trick: "把 \\( 2 \\) 和 \\( 5 \\) 表成 \\( 100 \\) 的分數次方，兩式相乘即出現 \\( 2 \\times 5 = 10 \\)！",
    explain: "\\( 2 = 100^{\\frac{1}{x}} \\)、\\( 5 = 100^{\\frac{1}{y}} \\)，相乘得 \\( 10 = 100^{\\frac{1}{x}+\\frac{1}{y}} = 10^{2(\\frac{1}{x}+\\frac{1}{y})} \\)，故 \\( \\dfrac{1}{x} + \\dfrac{1}{y} = \\dfrac{1}{2} \\)。答案：D。"
  },
  {
    id: "alg75", topic: "alg", section: "B", diff: 3,
    q: "Simplify \\( \\sqrt{11 - 6\\sqrt{2}} \\).",
    opts: ["\\( 3 + \\sqrt{2} \\)", "\\( 3 - \\sqrt{2} \\)", "\\( \\sqrt{2} - 3 \\)", "\\( 9 - \\sqrt{2} \\)"],
    ans: 1,
    trick: "把 \\( 6\\sqrt{2} \\) 寫成 \\( 2\\sqrt{18} \\)，找兩數和為 \\( 11 \\)、積為 \\( 18 \\)（即 \\( 9 \\) 與 \\( 2 \\)），注意結果必須為正。",
    explain: "\\( 11 - 6\\sqrt{2} = 9 + 2 - 2\\sqrt{9 \\times 2} = (3 - \\sqrt{2})^{2} \\)；因 \\( 3 > \\sqrt{2} \\)，開方得 \\( 3 - \\sqrt{2} \\)。答案：B。"
  },
  {
    id: "alg76", topic: "alg", section: "B", diff: 3,
    q: "If \\( x = \\dfrac{\\sqrt{5} - 1}{2} \\), find the value of \\( x^{2} + x + 1 \\).",
    opts: ["\\( 1 \\)", "\\( \\sqrt{5} \\)", "\\( 2 \\)", "\\( 3 \\)"],
    ans: 2,
    trick: "先移項令根號孤立再平方，可直接得到 \\( x^{2} + x \\) 的值，免去繁複代入！",
    explain: "\\( 2x + 1 = \\sqrt{5} \\Rightarrow 4x^{2} + 4x + 1 = 5 \\Rightarrow x^{2} + x = 1 \\)，故 \\( x^{2} + x + 1 = 2 \\)。答案：C。"
  },
  {
    id: "alg77", topic: "alg", section: "B", diff: 3,
    q: "Factorize \\( x^{4} + 4x^{2} + 16 \\).",
    opts: ["\\( (x^{2} + 2x + 4)(x^{2} - 2x + 4) \\)", "\\( (x^{2} + 4x + 4)(x^{2} - 4x + 4) \\)", "\\( (x^{2} + 2)(x^{2} + 8) \\)", "\\( (x^{2} + 4)^{2} \\)"],
    ans: 0,
    trick: "拆項配完全平方：補 \\( +4x^{2} \\) 再減 \\( 4x^{2} \\)，湊成平方差公式。",
    explain: "\\( x^{4} + 4x^{2} + 16 = (x^{4} + 8x^{2} + 16) - 4x^{2} = (x^{2} + 4)^{2} - (2x)^{2} = (x^{2} + 2x + 4)(x^{2} - 2x + 4) \\)。答案：A。"
  },
  {
    id: "alg78", topic: "alg", section: "B", diff: 3,
    q: "Find the value of \\( \\dfrac{1}{\\sqrt{1} + \\sqrt{2}} + \\dfrac{1}{\\sqrt{2} + \\sqrt{3}} + \\cdots + \\dfrac{1}{\\sqrt{15} + \\sqrt{16}} \\).",
    opts: ["\\( 4 \\)", "\\( 5 \\)", "\\( 15 \\)", "\\( 3 \\)"],
    ans: 3,
    trick: "把每一項有理化，化為裂項相消（Telescoping Sum）：只剩尾項減首項。",
    explain: "\\( \\dfrac{1}{\\sqrt{k} + \\sqrt{k+1}} = \\sqrt{k+1} - \\sqrt{k} \\)，故總和 \\( = (\\sqrt{2} - \\sqrt{1}) + (\\sqrt{3} - \\sqrt{2}) + \\cdots + (\\sqrt{16} - \\sqrt{15}) = \\sqrt{16} - 1 = 3 \\)。答案：D。"
  },
  {
    id: "alg79", topic: "alg", section: "B", diff: 3,
    q: "If \\( a^{2} + b^{2} + c^{2} = 14 \\) and \\( a + b + c = 6 \\), find the value of \\( ab + bc + ca \\).",
    opts: ["\\( 22 \\)", "\\( 11 \\)", "\\( 10 \\)", "\\( 25 \\)"],
    ans: 1,
    trick: "直接運用三項完全平方公式：\\( (a+b+c)^{2} = a^{2}+b^{2}+c^{2}+2(ab+bc+ca) \\)。",
    explain: "\\( 6^{2} = 14 + 2(ab + bc + ca) \\Rightarrow 2(ab + bc + ca) = 22 \\Rightarrow ab + bc + ca = 11 \\)。答案：B。"
  },
  {
    id: "alg80", topic: "alg", section: "B", diff: 3,
    q: "If \\( x - \\dfrac{1}{x} = 3 \\), find the value of \\( x^{3} - \\dfrac{1}{x^{3}} \\).",
    opts: ["\\( 18 \\)", "\\( 27 \\)", "\\( 36 \\)", "\\( 30 \\)"],
    ans: 2,
    trick: "用 \\( a^{3} - b^{3} = (a - b)^{3} + 3ab(a - b) \\)，其中 \\( ab = 1 \\)。",
    explain: "\\( x^{3} - \\dfrac{1}{x^{3}} = \\left(x - \\dfrac{1}{x}\\right)^{3} + 3\\left(x - \\dfrac{1}{x}\\right) = 3^{3} + 3(3) = 27 + 9 = 36 \\)。答案：C。"
  },
  {
    id: "alg81", topic: "alg", section: "B", diff: 4,
    q: "Let \\( a = 2^{60} \\), \\( b = 3^{45} \\) and \\( c = 5^{30} \\). Arrange \\( a \\), \\( b \\) and \\( c \\) in ascending order.",
    opts: ["\\( a < c < b \\)", "\\( a < b < c \\)", "\\( c < a < b \\)", "\\( c < b < a \\)"],
    ans: 0,
    trick: "把三個指數化為最大公因數 \\( 15 \\) 次方，直接比較括號內的底數！",
    explain: "\\( a = (2^{4})^{15} = 16^{15} \\)、\\( b = (3^{3})^{15} = 27^{15} \\)、\\( c = (5^{2})^{15} = 25^{15} \\)，因 \\( 16 < 25 < 27 \\)，故 \\( a < c < b \\)。答案：A。"
  },
  {
    id: "alg82", topic: "alg", section: "B", diff: 4,
    q: "If \\( x \\) is a real number such that \\( x^{2} - 4x + 1 = 0 \\), find the value of \\( x^{4} + \\dfrac{1}{x^{4}} \\).",
    opts: ["\\( 196 \\)", "\\( 192 \\)", "\\( 254 \\)", "\\( 194 \\)"],
    ans: 3,
    trick: "兩邊同除 \\( x \\) 先得 \\( x + \\dfrac{1}{x} = 4 \\)，再連續兩次平方減 \\( 2 \\)！",
    explain: "\\( x + \\dfrac{1}{x} = 4 \\Rightarrow x^{2} + \\dfrac{1}{x^{2}} = 4^{2} - 2 = 14 \\Rightarrow x^{4} + \\dfrac{1}{x^{4}} = 14^{2} - 2 = 194 \\)。答案：D。"
  },
  {
    id: "alg83", topic: "alg", section: "B", diff: 4,
    q: "If \\( a, b, c \\) are non-zero real numbers such that \\( a + b + c = 0 \\), find the value of \\( \\dfrac{a^{3} + b^{3} + c^{3}}{abc} \\).",
    opts: ["\\( 0 \\)", "\\( 3 \\)", "\\( 1 \\)", "\\( -3 \\)"],
    ans: 1,
    trick: "5** 必背恆等式：若 \\( a+b+c=0 \\)，必有 \\( a^{3}+b^{3}+c^{3} = 3abc \\)（MC 亦可代 \\( a=1, b=1, c=-2 \\) 秒殺）。",
    explain: "因 \\( a + b + c = 0 \\)，\\( a^{3} + b^{3} + c^{3} - 3abc = (a + b + c)(a^{2} + b^{2} + c^{2} - ab - bc - ca) = 0 \\)，故比值為 \\( 3 \\)。答案：B。"
  },
  {
    id: "alg84", topic: "alg", section: "B", diff: 4,
    q: "If \\( x = \\sqrt[3]{2 + \\sqrt{5}} + \\sqrt[3]{2 - \\sqrt{5}} \\), find the value of \\( x^{3} + 3x \\).",
    opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( 4 \\)", "\\( 3 \\)"],
    ans: 2,
    trick: "設兩立方根為 \\( u, v \\)，用 \\( (u+v)^{3} = u^{3} + v^{3} + 3uv(u+v) \\)，其中 \\( uv = \\sqrt[3]{4-5} = -1 \\)。",
    explain: "設 \\( u = \\sqrt[3]{2+\\sqrt{5}} \\)、\\( v = \\sqrt[3]{2-\\sqrt{5}} \\)，則 \\( u^{3}+v^{3}=4 \\) 且 \\( uv = -1 \\)。\\( x^{3} = 4 + 3(-1)x \\Rightarrow x^{3} + 3x = 4 \\)。答案：C。"
  },
  {
    id: "alg85", topic: "alg", section: "B", diff: 4,
    q: "Find the number of digits in \\( 4^{15} \\times 5^{28} \\).",
    opts: ["\\( 29 \\)", "\\( 28 \\)", "\\( 30 \\)", "\\( 31 \\)"],
    ans: 0,
    trick: "把 \\( 2 \\) 和 \\( 5 \\) 配對湊出 \\( 10 \\) 的冪，化為科學記數法 \\( k \\times 10^{n} \\)，位數為 \\( n + 1 \\)。",
    explain: "\\( 4^{15} \\times 5^{28} = 2^{30} \\times 5^{28} = 2^{2} \\times (2 \\times 5)^{28} = 4 \\times 10^{28} \\)，共有 \\( 28 + 1 = 29 \\) 位數。答案：A。"
  },
  {
    id: "alg86", topic: "alg", section: "B", diff: 4,
    q: "If \\( 2^{a} = 3 \\), \\( 3^{b} = 5 \\) and \\( 5^{c} = 16 \\), find the value of \\( abc \\).",
    opts: ["\\( 3 \\)", "\\( 8 \\)", "\\( 16 \\)", "\\( 4 \\)"],
    ans: 3,
    trick: "由後往前逐層代入底數，把 \\( 16 \\) 化成 \\( 2 \\) 的乘方。",
    explain: "\\( 2^{abc} = ((2^{a})^{b})^{c} = (3^{b})^{c} = 5^{c} = 16 = 2^{4} \\)，故 \\( abc = 4 \\)。答案：D。"
  },
  {
    id: "alg87", topic: "alg", section: "B", diff: 4,
    q: "If \\( a \\) and \\( b \\) are rational numbers such that \\( \\dfrac{a + b\\sqrt{3}}{2 - \\sqrt{3}} = 5 + 3\\sqrt{3} \\), find \\( a + b \\).",
    opts: ["\\( 0 \\)", "\\( 2 \\)", "\\( 1 \\)", "\\( 8 \\)"],
    ans: 1,
    trick: "把分母乘到右邊展開，再利用有理部與無理部分別相等求 \\( a, b \\)。",
    explain: "\\( a + b\\sqrt{3} = (5 + 3\\sqrt{3})(2 - \\sqrt{3}) = 10 - 5\\sqrt{3} + 6\\sqrt{3} - 9 = 1 + \\sqrt{3} \\)，故 \\( a = 1, b = 1 \\)，\\( a + b = 2 \\)。答案：B。"
  },
  {
    id: "alg88", topic: "alg", section: "B", diff: 4,
    q: "For \\( x > 0 \\), simplify \\( \\dfrac{1}{1 + x^{a-b}} + \\dfrac{1}{1 + x^{b-a}} \\).",
    opts: ["\\( 0 \\)", "\\( 2 \\)", "\\( 1 \\)", "\\( x^{a+b} \\)"],
    ans: 2,
    trick: "把負指數改寫為分式，或把第二項分子分母同乘 \\( x^{a-b} \\)（MC 亦可代 \\( a=b=0 \\) 秒殺）。",
    explain: "原式 \\( = \\dfrac{1}{1 + \\frac{x^{a}}{x^{b}}} + \\dfrac{1}{1 + \\frac{x^{b}}{x^{a}}} = \\dfrac{x^{b}}{x^{b} + x^{a}} + \\dfrac{x^{a}}{x^{a} + x^{b}} = 1 \\)。答案：C。"
  }
);
