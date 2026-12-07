// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：多項式、餘式與因式定理
DSE_MC_BANK.push(
    {
        id: "poly17", topic: "poly", section: "A", diff: 1,
        q: "Find the coefficient of \\( x^2 \\) in the expansion of \\( (2x - 3)(x^2 + 4x - 5) \\).",
        opts: ["\\( 5 \\)", "\\( 11 \\)", "\\( -22 \\)", "\\( -11 \\)"],
        ans: 0,
        trick: "只抽出產生 \\( x^2 \\) 的乘積：\\( (2x)(4x) + (-3)(x^2) \\)。",
        explain: "\\( x^2 \\) 項為 \\( 2x(4x) - 3(x^2) = 8x^2 - 3x^2 = 5x^2 \\)，故係數為 \\( 5 \\)。"
    },
    {
        id: "poly18", topic: "poly", section: "A", diff: 1,
        q: "Find the remainder when \\( 3x^3 - 2x^2 + x - 7 \\) is divided by \\( x + 1 \\).",
        opts: ["\\( -5 \\)", "\\( -9 \\)", "\\( -13 \\)", "\\( -11 \\)"],
        ans: 2,
        trick: "除以 \\( x+1 \\) 即代入 \\( x=-1 \\)，注意偶次方與奇次方的符號。",
        explain: "\\( f(-1) = 3(-1)^3 - 2(-1)^2 + (-1) - 7 = -3 - 2 - 1 - 7 = -13 \\)。"
    },
    {
        id: "poly19", topic: "poly", section: "A", diff: 1,
        q: "What is the constant term in the expansion of \\( (2x^2 - 3x + 4)^2 (x - 2) \\)?",
        opts: ["\\( -8 \\)", "\\( 32 \\)", "\\( -16 \\)", "\\( -32 \\)"],
        ans: 3,
        trick: "常數項即代入 \\( x=0 \\) 的數值。",
        explain: "代入 \\( x=0 \\)，常數項 \\( = (4)^2(-2) = 16 \\times (-2) = -32 \\)。"
    },
    {
        id: "poly20", topic: "poly", section: "A", diff: 1,
        q: "If \\( x + 2 \\) is a factor of \\( x^3 + kx^2 - 5x + 6 \\), find \\( k \\).",
        opts: ["\\( 2 \\)", "\\( -2 \\)", "\\( -1 \\)", "\\( 3 \\)"],
        ans: 1,
        trick: "因式定理：\\( f(-2) = 0 \\)，注意 \\( -5(-2) = +10 \\)。",
        explain: "\\( f(-2) = (-2)^3 + k(-2)^2 - 5(-2) + 6 = -8 + 4k + 10 + 6 = 4k + 8 = 0 \\)，故 \\( k = -2 \\)。"
    },
    {
        id: "poly21", topic: "poly", section: "A", diff: 1,
        q: "Find the H.C.F. of \\( 12x^3y^2 \\), \\( 18x^2y^4 \\) and \\( 24x^4y^3 \\).",
        opts: ["\\( 6x^2y^2 \\)", "\\( 72x^4y^4 \\)", "\\( 6x^4y^4 \\)", "\\( 3x^2y^2 \\)"],
        ans: 0,
        trick: "H.C.F. 數字取最大公因數，未知數取最低次冪。",
        explain: "12、18、24 的最大公因數為 6；\\( x \\) 的最低次冪為 \\( x^2 \\)，\\( y \\) 的最低次冪為 \\( y^2 \\)，故 H.C.F. 為 \\( 6x^2y^2 \\)。"
    },
    {
        id: "poly22", topic: "poly", section: "A", diff: 1,
        q: "If \\( 3x^2 - 5x + 4 \\equiv a(x - 1)^2 + b(x - 1) + c \\), find \\( c \\).",
        opts: ["\\( 4 \\)", "\\( -2 \\)", "\\( 2 \\)", "\\( 12 \\)"],
        ans: 2,
        trick: "恆等式可直接代 \\( x=1 \\)，含 \\( (x-1) \\) 的項全部歸零。",
        explain: "將 \\( x=1 \\) 代入恆等式：\\( 3(1)^2 - 5(1) + 4 = c \\)，得 \\( c = 2 \\)。"
    },
    {
        id: "poly23", topic: "poly", section: "A", diff: 2,
        q: "Find the remainder when \\( 9x^3 - 6x^2 + 3x + 2 \\) is divided by \\( 3x - 2 \\).",
        opts: ["\\( 0 \\)", "\\( 2 \\)", "\\( -\\dfrac{16}{3} \\)", "\\( 4 \\)"],
        ans: 3,
        trick: "除數 \\( 3x-2 \\) 的根為 \\( x=\\frac{2}{3} \\)；留意前兩項 \\( 9x^3-6x^2 = 3x^2(3x-2) \\) 會自動消去。",
        explain: "\\( f\\left(\\tfrac{2}{3}\\right) = 9\\left(\\tfrac{8}{27}\\right) - 6\\left(\\tfrac{4}{9}\\right) + 3\\left(\\tfrac{2}{3}\\right) + 2 = \\tfrac{8}{3} - \\tfrac{8}{3} + 2 + 2 = 4 \\)。"
    },
    {
        id: "poly24", topic: "poly", section: "A", diff: 2,
        q: "When a polynomial \\( f(x) \\) is divided by \\( 2x^2 - x + 3 \\), the quotient and the remainder are \\( x + 2 \\) and \\( 4x - 5 \\) respectively. Find \\( f(x) \\).",
        opts: ["\\( 2x^3 + 3x^2 - 3x + 11 \\)", "\\( 2x^3 + 3x^2 + 5x + 1 \\)", "\\( 2x^3 + 5x^2 + 5x + 1 \\)", "\\( 2x^3 + 3x^2 + x + 1 \\)"],
        ans: 1,
        trick: "被除式 = 除式 × 商式 + 餘式；可代 \\( x=1 \\) 驗算：\\( 4(3)-1=11 \\)。",
        explain: "\\( f(x) = (2x^2 - x + 3)(x + 2) + (4x - 5) = 2x^3 + 3x^2 + x + 6 + 4x - 5 = 2x^3 + 3x^2 + 5x + 1 \\)。"
    },
    {
        id: "poly25", topic: "poly", section: "A", diff: 2,
        q: "Find the L.C.M. of \\( x^2 - 1 \\), \\( x^2 - 2x + 1 \\) and \\( x^3 - 1 \\).",
        opts: ["\\( (x-1)^2(x+1)(x^2+x+1) \\)", "\\( (x-1)(x+1)(x^2+x+1) \\)", "\\( x - 1 \\)", "\\( (x-1)^4(x+1)(x^2+x+1) \\)"],
        ans: 0,
        trick: "先各自分解因式（含立方差公式），L.C.M. 取每個因式的最高次冪。",
        explain: "\\( x^2-1=(x-1)(x+1) \\)，\\( x^2-2x+1=(x-1)^2 \\)，\\( x^3-1=(x-1)(x^2+x+1) \\)。故 L.C.M. \\( = (x-1)^2(x+1)(x^2+x+1) \\)。"
    },
    {
        id: "poly26", topic: "poly", section: "A", diff: 2,
        q: "Let \\( f(x) = x^3 + ax^2 + bx + 6 \\). When \\( f(x) \\) is divided by \\( x - 1 \\) and \\( x + 3 \\), the remainders are \\( 12 \\) and \\( 0 \\) respectively. Find \\( a \\) and \\( b \\).",
        opts: ["\\( a = 2,\\ b = 3 \\)", "\\( a = -3,\\ b = 8 \\)", "\\( a = 3,\\ b = 2 \\)", "\\( a = 4,\\ b = 1 \\)"],
        ans: 2,
        trick: "由 \\( f(1)=12 \\) 得 \\( a+b=5 \\)，再由 \\( f(-3)=0 \\) 列第二條方程聯立。",
        explain: "\\( f(1)=1+a+b+6=12 \\Rightarrow a+b=5 \\)；\\( f(-3)=-27+9a-3b+6=0 \\Rightarrow 3a-b=7 \\)。兩式相加得 \\( 4a=12 \\)，\\( a=3 \\)，\\( b=2 \\)。"
    },
    {
        id: "poly27", topic: "poly", section: "A", diff: 2,
        q: "Factorize \\( 2x^3 - 3x^2 - 8x + 12 \\) completely.",
        opts: ["\\( (2x + 3)(x - 2)(x + 2) \\)", "\\( (2x - 3)(x - 2)^2 \\)", "\\( (2x - 3)(x^2 + 4) \\)", "\\( (2x - 3)(x - 2)(x + 2) \\)"],
        ans: 3,
        trick: "四項兩兩分組：前兩項抽 \\( x^2 \\)，後兩項抽 \\( -4 \\)，別忘了繼續分解 \\( x^2-4 \\)。",
        explain: "\\( 2x^3 - 3x^2 - 8x + 12 = x^2(2x - 3) - 4(2x - 3) = (2x - 3)(x^2 - 4) = (2x - 3)(x - 2)(x + 2) \\)。"
    },
    {
        id: "poly28", topic: "poly", section: "A", diff: 2,
        q: "If \\( (x + 2)(x - k) + 5 \\equiv x^2 + px - 3 \\), where \\( k \\) and \\( p \\) are constants, find \\( p \\).",
        opts: ["\\( 4 \\)", "\\( -2 \\)", "\\( 2 \\)", "\\( 6 \\)"],
        ans: 1,
        trick: "展開左式後，先比較常數項求 \\( k \\)，再比較 \\( x \\) 項係數求 \\( p \\)。",
        explain: "左式 \\( = x^2 + (2 - k)x - 2k + 5 \\)。比較常數項：\\( -2k + 5 = -3 \\Rightarrow k = 4 \\)。故 \\( p = 2 - k = 2 - 4 = -2 \\)。"
    },
    {
        id: "poly29", topic: "poly", section: "A", diff: 2,
        q: "Let \\( f(x) = x^3 - kx^2 + 3x - 2 \\). If \\( f(x) \\) leaves the same remainder when divided by \\( x - 1 \\) and by \\( x + 2 \\), find \\( k \\).",
        opts: ["\\( -6 \\)", "\\( 6 \\)", "\\( -\\dfrac{14}{3} \\)", "\\( -2 \\)"],
        ans: 0,
        trick: "餘數相同即 \\( f(1) = f(-2) \\)，直接列一次方程解 \\( k \\)。",
        explain: "\\( f(1) = 1 - k + 3 - 2 = 2 - k \\)；\\( f(-2) = -8 - 4k - 6 - 2 = -16 - 4k \\)。由 \\( 2 - k = -16 - 4k \\)，得 \\( 3k = -18 \\)，\\( k = -6 \\)。"
    },
    {
        id: "poly30", topic: "poly", section: "A", diff: 2,
        q: "Let \\( f(x) = 2x^3 + 5x^2 - x - 6 \\). Which of the following is/are true?<br>I. \\( x - 1 \\) is a factor of \\( f(x) \\).<br>II. \\( 2x + 3 \\) is a factor of \\( f(x) \\).<br>III. The remainder when \\( f(x) \\) is divided by \\( x + 1 \\) is \\( 2 \\).",
        opts: ["I only", "I and III only", "I and II only", "II and III only"],
        ans: 2,
        lockOrder: true,
        trick: "先用 \\( f(1)=0 \\) 除出二次商式再分解；III 代入 \\( f(-1) \\) 核對。",
        explain: "\\( f(1)=2+5-1-6=0 \\)，I 對。除以 \\( x-1 \\) 得 \\( 2x^2+7x+6=(2x+3)(x+2) \\)，故 II 對。\\( f(-1)=-2+5+1-6=-2 \\neq 2 \\)，III 錯。答案：I and II only。"
    },
    {
        id: "poly31", topic: "poly", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{x^2 - 5x + 6}{x^2 - 9} \\div \\dfrac{x - 2}{x^2 + 3x} \\).",
        opts: ["\\( \\dfrac{1}{x} \\)", "\\( x + 3 \\)", "\\( \\dfrac{x(x-2)^2}{(x+3)^2} \\)", "\\( x \\)"],
        ans: 3,
        trick: "除轉乘並倒數，分子分母全部分解因式再約簡（或代 \\( x=4 \\) 速測）。",
        explain: "原式 \\( = \\dfrac{(x-2)(x-3)}{(x-3)(x+3)} \\times \\dfrac{x(x+3)}{x-2} = x \\)。"
    },
    {
        id: "poly32", topic: "poly", section: "A", diff: 2,
        q: "Find the quotient when \\( 4x^3 - 2x^2 + 6x - 1 \\) is divided by \\( 2x - 1 \\).",
        opts: ["\\( 2x^2 + 3x \\)", "\\( 2x^2 + 3 \\)", "\\( 4x^2 + 6 \\)", "\\( 2x^2 - 3 \\)"],
        ans: 1,
        trick: "觀察分組：\\( 4x^3 - 2x^2 = 2x^2(2x-1) \\)，\\( 6x - 1 = 3(2x-1) + 2 \\)。",
        explain: "\\( 4x^3 - 2x^2 + 6x - 1 = 2x^2(2x - 1) + 3(2x - 1) + 2 = (2x - 1)(2x^2 + 3) + 2 \\)，故商式為 \\( 2x^2 + 3 \\)。"
    },
    {
        id: "poly33", topic: "poly", section: "B", diff: 3,
        q: "When a polynomial \\( f(x) \\) is divided by \\( x + 1 \\) and \\( x - 3 \\), the remainders are \\( -5 \\) and \\( 7 \\) respectively. Find the remainder when \\( f(x) \\) is divided by \\( x^2 - 2x - 3 \\).",
        opts: ["\\( 3x - 2 \\)", "\\( 3x + 2 \\)", "\\( -3x + 4 \\)", "\\( 2x - 3 \\)"],
        ans: 0,
        trick: "除數 \\( x^2-2x-3 = (x+1)(x-3) \\)，設餘式為 \\( ax+b \\) 再代入 \\( -1 \\) 與 \\( 3 \\)。",
        explain: "設餘式為 \\( ax + b \\)。\\( f(-1) = -a + b = -5 \\)，\\( f(3) = 3a + b = 7 \\)。兩式相減得 \\( 4a = 12 \\)，\\( a = 3 \\)，\\( b = -2 \\)。餘式為 \\( 3x - 2 \\)。"
    },
    {
        id: "poly34", topic: "poly", section: "B", diff: 3,
        q: "If \\( x^2 - x - 6 \\) is a factor of \\( 2x^3 + ax^2 + bx + 12 \\), find \\( a \\) and \\( b \\).",
        opts: ["\\( a = 4,\\ b = -10 \\)", "\\( a = -4,\\ b = 10 \\)", "\\( a = -4,\\ b = -10 \\)", "\\( a = -2,\\ b = -12 \\)"],
        ans: 2,
        trick: "比較首項與常數項可直接寫出商式 \\( 2x - 2 \\)，展開即可秒殺 \\( a, b \\)。",
        explain: "設 \\( 2x^3 + ax^2 + bx + 12 = (x^2 - x - 6)(2x + c) \\)。比較常數項得 \\( -6c = 12 \\Rightarrow c = -2 \\)。展開 \\( (x^2 - x - 6)(2x - 2) = 2x^3 - 4x^2 - 10x + 12 \\)，故 \\( a = -4,\\ b = -10 \\)。"
    },
    {
        id: "poly35", topic: "poly", section: "B", diff: 3,
        q: "The H.C.F. and L.C.M. of two polynomials are \\( x - 2 \\) and \\( (x - 2)^2(x + 1)(x - 3) \\) respectively. If one of the polynomials is \\( x^2 - x - 2 \\), find the other polynomial.",
        opts: ["\\( x^2 - 5x + 6 \\)", "\\( x^3 - 7x^2 + 16x - 12 \\)", "\\( x^3 - x^2 - 8x + 12 \\)", "\\( x^3 - 4x^2 + x + 6 \\)"],
        ans: 1,
        trick: "利用「兩多項式之積 = H.C.F. × L.C.M.」，把 \\( x^2-x-2 \\) 分解為 \\( (x-2)(x+1) \\) 後相除。",
        explain: "另一多項式 \\( = \\dfrac{(x-2) \\cdot (x-2)^2(x+1)(x-3)}{(x-2)(x+1)} = (x-2)^2(x-3) = (x^2-4x+4)(x-3) = x^3 - 7x^2 + 16x - 12 \\)。"
    },
    {
        id: "poly36", topic: "poly", section: "B", diff: 3,
        q: "When a polynomial \\( P(x) \\) is divided by \\( 2x - 1 \\), the remainder is \\( 5 \\). Find the remainder when \\( x^2 P(x) + 3x - 1 \\) is divided by \\( 2x - 1 \\).",
        opts: ["\\( \\dfrac{11}{4} \\)", "\\( \\dfrac{3}{4} \\)", "\\( 4 \\)", "\\( \\dfrac{7}{4} \\)"],
        ans: 3,
        trick: "由題意得 \\( P\\left(\\frac{1}{2}\\right) = 5 \\)，直接代入新多項式的 \\( x = \\frac{1}{2} \\)。",
        explain: "所求餘數 \\( = \\left(\\tfrac{1}{2}\\right)^2 P\\left(\\tfrac{1}{2}\\right) + 3\\left(\\tfrac{1}{2}\\right) - 1 = \\tfrac{1}{4}(5) + \\tfrac{3}{2} - 1 = \\tfrac{7}{4} \\)。"
    },
    {
        id: "poly37", topic: "poly", section: "B", diff: 3,
        q: "Let \\( f(x) = x^3 - 5x^2 + 9x - 5 \\). How many distinct real roots does the equation \\( f(x) = 0 \\) have?",
        opts: ["\\( 1 \\)", "\\( 0 \\)", "\\( 2 \\)", "\\( 3 \\)"],
        ans: 0,
        trick: "先試 \\( x=1 \\) 找出一個實根並因式分解，再用判別式 \\( \\Delta \\) 檢查二次因式。",
        explain: "\\( f(1)=1-5+9-5=0 \\)，故 \\( f(x)=(x-1)(x^2-4x+5) \\)。對於 \\( x^2-4x+5=0 \\)，\\( \\Delta = (-4)^2 - 4(1)(5) = -4 < 0 \\)，無實根。故只有 \\( 1 \\) 個相異實根。"
    },
    {
        id: "poly38", topic: "poly", section: "B", diff: 3,
        q: "Let \\( f(x) \\) be a polynomial. When \\( f(x) \\) is divided by \\( x - 2 \\), the quotient is \\( Q(x) \\) and the remainder is \\( -3 \\). If \\( Q(x) \\) is divisible by \\( x + 1 \\), find the remainder when \\( f(x) \\) is divided by \\( x + 1 \\).",
        opts: ["\\( 0 \\)", "\\( 3 \\)", "\\( -3 \\)", "\\( 9 \\)"],
        ans: 2,
        trick: "寫出除法算式 \\( f(x) = (x-2)Q(x) - 3 \\)，再利用 \\( Q(-1)=0 \\) 代入 \\( x=-1 \\)。",
        explain: "\\( f(x) = (x - 2)Q(x) - 3 \\)。因 \\( x+1 \\) 整除 \\( Q(x) \\)，故 \\( Q(-1) = 0 \\)。因此 \\( f(-1) = (-3)(0) - 3 = -3 \\)。"
    },
    {
        id: "poly39", topic: "poly", section: "B", diff: 3,
        q: "Let \\( f(x) = x^3 + kx^2 - x - 6 \\), where \\( k \\) is a constant. If \\( f(x) \\) is divisible by \\( x - 2 \\), which of the following is/are true?<br>I. \\( k = 0 \\)<br>II. \\( f(x) \\) is divisible by \\( x + 3 \\).<br>III. All roots of the equation \\( f(x) = 0 \\) are integers.",
        opts: ["None of them", "I only", "I and II only", "I and III only"],
        ans: 1,
        lockOrder: true,
        trick: "先由 \\( f(2)=0 \\) 求 \\( k \\)，再除出二次因式並檢查 \\( \\Delta \\)。",
        explain: "\\( f(2)=8+4k-2-6=4k=0 \\Rightarrow k=0 \\)，I 對。\\( f(x)=x^3-x-6=(x-2)(x^2+2x+3) \\)。\\( f(-3)=-30\\neq 0 \\)，II 錯。\\( x^2+2x+3=0 \\) 的 \\( \\Delta=4-12=-8<0 \\)，無實根，III 錯。答案：I only。"
    },
    {
        id: "poly40", topic: "poly", section: "B", diff: 3,
        q: "Find the remainder when \\( x^{2025} - 3x^{100} + 2x + 5 \\) is divided by \\( x + 1 \\).",
        opts: ["\\( 5 \\)", "\\( 1 \\)", "\\( 3 \\)", "\\( -1 \\)"],
        ans: 3,
        trick: "代入 \\( x=-1 \\)：奇數次方得 \\( -1 \\)，偶數次方得 \\( +1 \\)。",
        explain: "餘數 \\( = (-1)^{2025} - 3(-1)^{100} + 2(-1) + 5 = -1 - 3 - 2 + 5 = -1 \\)。"
    },
    {
        id: "poly41", topic: "poly", section: "B", diff: 3,
        q: "If \\( x^2 + kx - 6 \\) and \\( x^2 + 2x - 3k \\) have a common factor of the form \\( x - a \\), where \\( k \\neq 2 \\), find \\( k \\).",
        opts: ["\\( 1 \\)", "\\( -1 \\)", "\\( 3 \\)", "\\( -3 \\)"],
        ans: 0,
        trick: "設公因式為 \\( x-a \\)，把 \\( x=a \\) 代入兩式相減消去 \\( a^2 \\)。",
        explain: "由 \\( a^2 + ka - 6 = 0 \\) 及 \\( a^2 + 2a - 3k = 0 \\)，兩式相減得 \\( (k-2)a + 3(k-2) = 0 \\Rightarrow (k-2)(a+3)=0 \\)。因 \\( k\\neq 2 \\)，得 \\( a=-3 \\)。代回首式：\\( 9 - 3k - 6 = 0 \\Rightarrow k = 1 \\)。"
    },
    {
        id: "poly42", topic: "poly", section: "B", diff: 3,
        q: "When \\( x^3 + px^2 + qx - 12 \\) is divided by \\( x^2 + 3x - 4 \\), the remainder is \\( 2x - 4 \\). Find \\( p \\) and \\( q \\).",
        opts: ["\\( p = 1,\\ q = 0 \\)", "\\( p = 5,\\ q = 2 \\)", "\\( p = 5,\\ q = 4 \\)", "\\( p = 3,\\ q = -2 \\)"],
        ans: 2,
        trick: "設商式為 \\( x+c \\)，比較常數項求出 \\( c \\) 後展開；亦可用 \\( x=1 \\) 及 \\( x=-4 \\) 代入驗證。",
        explain: "設 \\( x^3 + px^2 + qx - 12 = (x^2 + 3x - 4)(x + c) + (2x - 4) \\)。常數項：\\( -4c - 4 = -12 \\Rightarrow c = 2 \\)。展開得 \\( x^3 + 5x^2 + 4x - 12 \\)，故 \\( p = 5,\\ q = 4 \\)。"
    },
    {
        id: "poly43", topic: "poly", section: "B", diff: 4,
        q: "Let \\( f(x) \\) be a cubic polynomial. When \\( f(x) \\) is divided by \\( x^2 - 2x + 1 \\), the remainder is \\( 3x - 1 \\). When \\( f(x) \\) is divided by \\( x + 1 \\), the remainder is \\( -12 \\). If the leading coefficient of \\( f(x) \\) is \\( 2 \\), find \\( f(2) \\).",
        opts: ["\\( 5 \\)", "\\( 9 \\)", "\\( 7 \\)", "\\( 13 \\)"],
        ans: 1,
        trick: "除數為完全平方 \\( (x-1)^2 \\)，直接設 \\( f(x) = (x-1)^2(2x+c) + (3x-1) \\)，再用 \\( f(-1)=-12 \\) 秒殺 \\( c \\)。",
        explain: "設 \\( f(x) = (x-1)^2(2x+c) + 3x - 1 \\)。代入 \\( x=-1 \\)：\\( (-2)^2(-2+c) - 4 = -12 \\Rightarrow 4(c-2) = -8 \\Rightarrow c = 0 \\)。故 \\( f(x) = 2x(x-1)^2 + 3x - 1 \\)，因此 \\( f(2) = 2(2)(1)^2 + 6 - 1 = 9 \\)。"
    },
    {
        id: "poly44", topic: "poly", section: "B", diff: 4,
        q: "When a polynomial \\( P(x) \\) is divided by \\( x^2 - 1 \\), the remainder is \\( 4x + 1 \\). When \\( P(x) \\) is divided by \\( x - 2 \\), the remainder is \\( 15 \\). Find the remainder when \\( P(x) \\) is divided by \\( (x^2 - 1)(x - 2) \\).",
        opts: ["\\( 2x^2 + 4x + 1 \\)", "\\( x^2 + 4x + 3 \\)", "\\( 2x^2 + 2x + 3 \\)", "\\( 2x^2 + 4x - 1 \\)"],
        ans: 3,
        trick: "5** 餘式神技：設三次除式的餘式為 \\( a(x^2-1) + 4x + 1 \\)，只需一條方程 \\( P(2)=15 \\) 即可解出 \\( a \\)！",
        explain: "設 \\( P(x) = (x^2-1)(x-2)Q(x) + R(x) \\)。因 \\( P(x) \\) 除以 \\( x^2-1 \\) 餘 \\( 4x+1 \\)，故可設 \\( R(x) = a(x^2-1) + 4x + 1 \\)。由 \\( P(2)=15 \\) 得 \\( 3a + 9 = 15 \\Rightarrow a = 2 \\)。故餘式 \\( R(x) = 2(x^2-1) + 4x + 1 = 2x^2 + 4x - 1 \\)。"
    },
    {
        id: "poly45", topic: "poly", section: "B", diff: 4,
        q: "Let \\( f(x) = x^3 + (k - 2)x^2 - (2k + 3)x + 6 \\), where \\( k \\) is a real constant. If the equation \\( f(x) = 0 \\) has three distinct real roots, find the range of values of \\( k \\).",
        opts: ["\\( k \\neq -\\dfrac{1}{2} \\)", "All real numbers", "\\( k > -\\dfrac{1}{2} \\)", "\\( k \\neq \\dfrac{1}{2} \\)"],
        ans: 0,
        trick: "先試 \\( x=2 \\) 分解出 \\( (x-2)(x^2+kx-3) \\)。陷阱：除檢查 \\( \\Delta > 0 \\) 外，還要確保 \\( x=2 \\) 不是二次式的根（否則變重根）！",
        explain: "\\( f(2) = 8 + 4(k-2) - 2(2k+3) + 6 = 0 \\)，故 \\( f(x) = (x-2)(x^2+kx-3) \\)。對於 \\( x^2+kx-3=0 \\)，\\( \\Delta = k^2 + 12 > 0 \\) 恆成立；但為免有重根 \\( x=2 \\)，須 \\( 2^2 + 2k - 3 \\neq 0 \\)，即 \\( k \\neq -\\dfrac{1}{2} \\)。"
    },
    {
        id: "poly46", topic: "poly", section: "B", diff: 4,
        q: "Let \\( f(x) = (x - a)(x - b)(x - c) \\), where \\( a < b < c \\) are integers. When \\( f(x) \\) is divided by \\( x - 2 \\), the remainder is \\( -6 \\). Which of the following must be true?<br>I. \\( c > 2 \\)<br>II. \\( a < 2 \\)<br>III. \\( a + b + c \\) is an even integer.",
        opts: ["I only", "II only", "I and III only", "I, II and III"],
        ans: 2,
        lockOrder: true,
        trick: "由 \\( (2-a)(2-b)(2-c) = -6 \\) 及整數奇偶性分析：積為 \\( -6 \\)（只含一個因數 2），故三個整數必為「一偶兩奇」！反例 \\( (3,4,5) \\) 可推翻 II。",
        explain: "依題意 \\( (2-a)(2-b)(2-c) = -6 < 0 \\)。若 \\( c \\le 2 \\)，則三個因式皆 \\( \\ge 0 \\)，乘積不可能為負，故 \\( c > 2 \\)（I 對）。取 \\( a=3, b=4, c=5 \\) 得 \\( (-1)(-2)(-3)=-6 \\)，故 II 錯。因 \\( -6 \\) 只含一個質因數 2，\\( 2-a, 2-b, 2-c \\) 必為「一偶兩奇」，從而 \\( a, b, c \\) 亦為「一偶兩奇」，其和必為偶數（III 對）。答案：I and III only。"
    },
    {
        id: "poly47", topic: "poly", section: "B", diff: 4,
        q: "Find the remainder when \\( (x - 1)^{2025} + (x - 2)^{2024} + 2x \\) is divided by \\( x^2 - 3x + 2 \\).",
        opts: ["\\( 2x - 1 \\)", "\\( -2x + 5 \\)", "\\( 3x \\)", "\\( 2x + 1 \\)"],
        ans: 3,
        trick: "除數 \\( x^2-3x+2 = (x-1)(x-2) \\)，設餘式為 \\( ax+b \\)，分別代入 \\( x=1 \\) 及 \\( x=2 \\) 消去高次項。",
        explain: "設餘式為 \\( ax + b \\)。代入 \\( x=1 \\)：\\( 0 + (-1)^{2024} + 2 = a + b \\Rightarrow a + b = 3 \\)。代入 \\( x=2 \\)：\\( 1^{2025} + 0 + 4 = 2a + b \\Rightarrow 2a + b = 5 \\)。相減得 \\( a = 2,\\ b = 1 \\)，餘式為 \\( 2x + 1 \\)。"
    },
    {
        id: "poly48", topic: "poly", section: "B", diff: 4,
        q: "Let \\( P(x) = x^3 + ax^2 + bx + 6 \\) and \\( Q(x) = x^3 + cx^2 + dx - 12 \\), where \\( a, b, c, d \\) are constants. If the H.C.F. of \\( P(x) \\) and \\( Q(x) \\) is \\( x^2 + x - 6 \\), find the coefficient of \\( x^2 \\) in the L.C.M. of \\( P(x) \\) and \\( Q(x) \\).",
        opts: ["\\( -9 \\)", "\\( -7 \\)", "\\( -5 \\)", "\\( 7 \\)"],
        ans: 1,
        trick: "由 H.C.F. 及常數項 \\( 6, -12 \\) 直接寫出 \\( P(x)=(x^2+x-6)(x-1) \\) 及 \\( Q(x)=(x^2+x-6)(x+2) \\)，L.C.M. 為 \\( (x^2+x-6)(x-1)(x+2) \\)。",
        explain: "因 H.C.F. 為 \\( x^2+x-6 \\)，比較常數項得 \\( P(x) = (x^2+x-6)(x-1) \\)，\\( Q(x) = (x^2+x-6)(x+2) \\)。故 L.C.M. \\( = (x^2+x-6)(x-1)(x+2) = (x^2+x-6)(x^2+x-2) \\)。其 \\( x^2 \\) 項係數為 \\( 1(-2) + 1(1) + (-6)(1) = -7 \\)。"
    }
);
