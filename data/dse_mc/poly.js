// Kenneth Mathsland — DSE MC 變體題庫：多項式、餘式與因式定理
DSE_MC_TOPICS.poly = { id: "poly", name: "多項式、餘式與因式定理", en: "Polynomials, Remainder & Factor Theorem", icon: "📏", color: "#a78bfa", desc: "多項式運算、除法、餘式定理與因式定理" };
DSE_MC_BANK.push(
    {
        id: "poly01", topic: "poly", section: "A", diff: 1,
        q: "What is the degree of the polynomial \\( (x^3 - 2x)(x^2 + 5)^2 \\) ?",
        opts: ["\\( 5 \\)", "\\( 7 \\)", "\\( 8 \\)", "\\( 12 \\)"],
        ans: 1,
        trick: "乘積的次數 = 各因式次數相加：\\( 3 + 2\\times 2 \\)。",
        explain: "\\( (x^2+5)^2 \\) 的次數為 4，\\( x^3-2x \\) 的次數為 3，故總次數為 \\( 3+4=7 \\)。答案：\\( 7 \\)。"
    },
    {
        id: "poly02", topic: "poly", section: "A", diff: 1,
        q: "Simplify \\( (2x^2 - 3x + 1) - (x^2 - 5x - 4) \\).",
        opts: ["\\( x^2 - 8x - 3 \\)", "\\( x^2 + 2x - 3 \\)", "\\( x^2 + 2x + 5 \\)", "\\( x^2 - 8x + 5 \\)"],
        ans: 2,
        trick: "減去括號要把每一項變號，尤其是負號項變正。",
        explain: "\\( 2x^2-3x+1-x^2+5x+4 = x^2+2x+5 \\)。答案：\\( x^2+2x+5 \\)。"
    },
    {
        id: "poly03", topic: "poly", section: "A", diff: 1,
        q: "When \\( x^3 - 2x^2 + 3x - 4 \\) is divided by \\( x - 2 \\), the remainder is",
        opts: ["\\( 2 \\)", "\\( -26 \\)", "\\( -4 \\)", "\\( 6 \\)"],
        ans: 0,
        trick: "除以 \\( x-a \\)，餘式 = \\( f(a) \\)；別代入 \\( -2 \\)。",
        explain: "\\( f(2)=8-8+6-4=2 \\)。答案：\\( 2 \\)。"
    },
    {
        id: "poly04", topic: "poly", section: "A", diff: 2,
        q: "Find the remainder when \\( 2x^3 + x^2 - 5 \\) is divided by \\( 2x + 1 \\).",
        opts: ["\\( -\\dfrac{9}{2} \\)", "\\( -4 \\)", "\\( 5 \\)", "\\( -5 \\)"],
        ans: 3,
        trick: "除數 \\( 2x+1 \\) 的根是 \\( x=-\\frac{1}{2} \\)，代入此值。",
        explain: "\\( f(-\\tfrac12)=2(-\\tfrac18)+\\tfrac14-5=-\\tfrac14+\\tfrac14-5=-5 \\)。答案：\\( -5 \\)。"
    },
    {
        id: "poly05", topic: "poly", section: "A", diff: 2,
        q: "If \\( x - 3 \\) is a factor of \\( x^3 - kx^2 + 2x + 3 \\), find \\( k \\).",
        opts: ["\\( 2 \\)", "\\( 4 \\)", "\\( 8 \\)", "\\( -4 \\)"],
        ans: 1,
        trick: "因式定理：\\( f(3)=0 \\)，解出 \\( k \\)。",
        explain: "\\( f(3)=27-9k+6+3=36-9k=0 \\)，故 \\( k=4 \\)。答案：\\( 4 \\)。"
    },
    {
        id: "poly06", topic: "poly", section: "A", diff: 2,
        q: "When \\( x^2 + ax + b \\) is divided by \\( x - 1 \\) and by \\( x + 2 \\), the remainders are \\( 4 \\) and \\( -5 \\) respectively. Find \\( a \\) and \\( b \\).",
        opts: ["\\( a = -4,\\ b = 7 \\)", "\\( a = 3,\\ b = 0 \\)", "\\( a = 4,\\ b = -1 \\)", "\\( a = 2,\\ b = 1 \\)"],
        ans: 2,
        trick: "兩個餘式各列一條方程，再聯立；可把選項代入驗證。",
        explain: "\\( 1+a+b=4 \\) 即 \\( a+b=3 \\)；\\( 4-2a+b=-5 \\) 即 \\( -2a+b=-9 \\)。相減得 \\( 3a=12 \\)，\\( a=4 \\)，\\( b=-1 \\)。"
    },
    {
        id: "poly07", topic: "poly", section: "A", diff: 2,
        q: "Factorize \\( x^3 - 3x^2 - 4x + 12 \\).",
        opts: ["\\( (x-3)(x-2)(x+2) \\)", "\\( (x+3)(x-2)(x+2) \\)", "\\( (x-3)(x^2+4) \\)", "\\( (x-3)(x-2)^2 \\)"],
        ans: 0,
        trick: "四項分組：前兩項提 \\( x^2 \\)，後兩項提 \\( -4 \\)。",
        explain: "\\( x^2(x-3)-4(x-3)=(x-3)(x^2-4)=(x-3)(x-2)(x+2) \\)。"
    },
    {
        id: "poly08", topic: "poly", section: "A", diff: 2,
        q: "If \\( a(x+1)^2 + b(x+1) + c \\equiv 2x^2 + 7x + 1 \\), find \\( a \\), \\( b \\) and \\( c \\).",
        opts: ["\\( a=2,\\ b=7,\\ c=1 \\)", "\\( a=2,\\ b=3,\\ c=1 \\)", "\\( a=2,\\ b=3,\\ c=4 \\)", "\\( a=2,\\ b=3,\\ c=-4 \\)"],
        ans: 3,
        trick: "展開後比較係數；常數項是 \\( a+b+c \\)，不是 \\( c \\)。",
        explain: "展開得 \\( ax^2+(2a+b)x+(a+b+c) \\)。故 \\( a=2 \\)，\\( 4+b=7 \\Rightarrow b=3 \\)，\\( 2+3+c=1 \\Rightarrow c=-4 \\)。"
    },
    {
        id: "poly09", topic: "poly", section: "A", diff: 2,
        q: "Find the quotient when \\( x^3 + 2x^2 - 5x + 1 \\) is divided by \\( x - 1 \\).",
        opts: ["\\( x^2 + 3x + 2 \\)", "\\( x^2 + 3x - 2 \\)", "\\( x^2 + x - 6 \\)", "\\( x^2 - 3x - 2 \\)"],
        ans: 1,
        trick: "用綜合除法（係數 1, 2, −5, 1，除數根 1），最後一個數才是餘式。",
        explain: "綜合除法：1, 3, −2, 餘 −1。商 \\( x^2+3x-2 \\)，餘式 \\( -1 \\)。驗算：\\( (x-1)(x^2+3x-2)-1=x^3+2x^2-5x+1 \\)。"
    },
    {
        id: "poly10", topic: "poly", section: "A", diff: 2,
        q: "What is the H.C.F. of \\( x^2 - 9 \\) and \\( x^2 + x - 6 \\)?",
        opts: ["\\( x - 3 \\)", "\\( x - 2 \\)", "\\( x + 3 \\)", "\\( (x+3)(x-3)(x-2) \\)"],
        ans: 2,
        trick: "先因式分解，再取共同因式；最後一項是 L.C.M.，不是 H.C.F.。",
        explain: "\\( x^2-9=(x-3)(x+3) \\)，\\( x^2+x-6=(x+3)(x-2) \\)。共同因式為 \\( x+3 \\)。"
    },
    {
        id: "poly11", topic: "poly", section: "A", diff: 2,
        q: "What is the L.C.M. of \\( x^2 - 4x + 4 \\) and \\( x^2 - 4 \\)?",
        opts: ["\\( (x-2)(x+2) \\)", "\\( (x-2)^2(x+2)^2 \\)", "\\( (x-2)^3(x+2) \\)", "\\( (x-2)^2(x+2) \\)"],
        ans: 3,
        trick: "L.C.M. 取每個因式的最高次冪，不是全部相乘。",
        explain: "\\( x^2-4x+4=(x-2)^2 \\)，\\( x^2-4=(x-2)(x+2) \\)。L.C.M. \\( =(x-2)^2(x+2) \\)。"
    },
    {
        id: "poly12", topic: "poly", section: "A", diff: 2,
        q: "Let \\( f(x) = x^3 - x^2 - 4x + 4 \\). Which of the following is/are true?<br>I. \\( x - 1 \\) is a factor of \\( f(x) \\).<br>II. \\( x + 1 \\) is a factor of \\( f(x) \\).<br>III. \\( x^2 - 4 \\) is a factor of \\( f(x) \\).",
        opts: ["I only", "I and II only", "I and III only", "II and III only"],
        ans: 2,
        lockOrder: true,
        trick: "先分解 \\( f(x) \\)，再逐項核對；或代入 \\( f(1), f(-1) \\)。",
        explain: "\\( f(x)=x^2(x-1)-4(x-1)=(x-1)(x-2)(x+2) \\)。I 對；II 錯（\\( f(-1)=6\\ne0 \\)）；III 對，因 \\( (x-2)(x+2)=x^2-4 \\)。答案：I and III only。"
    },
    {
        id: "poly13", topic: "poly", section: "B", diff: 3,
        q: "If \\( x^3 + px^2 + qx - 6 \\) is divisible by both \\( x - 1 \\) and \\( x + 2 \\), find \\( p \\) and \\( q \\).",
        opts: ["\\( p = 4,\\ q = 1 \\)", "\\( p = 1,\\ q = 4 \\)", "\\( p = -4,\\ q = 9 \\)", "\\( p = 2,\\ q = 3 \\)"],
        ans: 0,
        trick: "兩個因式各給一條方程；注意 \\( f(-2) \\) 的符號。",
        explain: "\\( f(1)=1+p+q-6=0 \\Rightarrow p+q=5 \\)。\\( f(-2)=-8+4p-2q-6=0 \\Rightarrow 2p-q=7 \\)。相加得 \\( 3p=12 \\)，\\( p=4 \\)，\\( q=1 \\)。"
    },
    {
        id: "poly14", topic: "poly", section: "B", diff: 3,
        q: "When a polynomial \\( f(x) \\) is divided by \\( x - 1 \\), the remainder is \\( 3 \\). When \\( f(x) \\) is divided by \\( x + 2 \\), the remainder is \\( 9 \\). Find the remainder when \\( f(x) \\) is divided by \\( (x-1)(x+2) \\).",
        opts: ["\\( 2x + 1 \\)", "\\( -2x + 5 \\)", "\\( x + 2 \\)", "\\( 4x - 1 \\)"],
        ans: 1,
        trick: "除數是二次式，餘式設為 \\( ax+b \\)，再用 \\( f(1), f(-2) \\) 列方程。",
        explain: "餘式 \\( ax+b \\)：\\( f(1)=a+b=3 \\)，\\( f(-2)=-2a+b=9 \\)。相減得 \\( 3a=-6 \\)，\\( a=-2 \\)，\\( b=5 \\)。餘式為 \\( -2x+5 \\)。"
    },
    {
        id: "poly15", topic: "poly", section: "B", diff: 3,
        q: "Let \\( f(x) = x^3 + 2x^2 - 5x - 6 \\). Which of the following is/are true?<br>I. \\( f(x) \\) is divisible by \\( x^2 + x - 6 \\).<br>II. \\( f(x) + 6 \\) is divisible by \\( x \\).<br>III. The remainder when \\( f(x) \\) is divided by \\( x - 1 \\) is \\( 8 \\).",
        opts: ["I only", "I and II only", "I and III only", "II and III only"],
        ans: 1,
        lockOrder: true,
        trick: "先分解 \\( f(x) \\)；III 用 \\( f(1) \\) 檢查符號。",
        explain: "\\( f(x)=(x+1)(x-2)(x+3) \\)，而 \\( x^2+x-6=(x-2)(x+3) \\)，I 對。\\( f(x)+6=x^3+2x^2-5x=x(x^2+2x-5) \\)，II 對。\\( f(1)=1+2-5-6=-8\\ne 8 \\)，III 錯。答案：I and II only。"
    },
    {
        id: "poly16", topic: "poly", section: "B", diff: 3,
        q: "Let \\( f(x) = 2x^3 + ax^2 + bx - 6 \\). It is known that \\( f(x) \\) is divisible by \\( x - 2 \\) and the remainder is \\( -18 \\) when \\( f(x) \\) is divided by \\( x + 1 \\). Find \\( a \\) and \\( b \\).",
        opts: ["\\( a = 5,\\ b = -5 \\)", "\\( a = -5,\\ b = -5 \\)", "\\( a = -3,\\ b = 1 \\)", "\\( a = -5,\\ b = 5 \\)"],
        ans: 3,
        trick: "整除 ⇒ \\( f(2)=0 \\)；餘式 \\( -18 \\) ⇒ \\( f(-1)=-18 \\)。",
        explain: "\\( f(2)=16+4a+2b-6=0 \\Rightarrow 2a+b=-5 \\)。\\( f(-1)=-2+a-b-6=-18 \\Rightarrow a-b=-10 \\)。相加得 \\( 3a=-15 \\)，\\( a=-5 \\)，\\( b=5 \\)。"
    }
);
