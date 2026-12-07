// Kenneth Mathsland — DSE MC 變體題庫：指數、因式分解與主項變換
DSE_MC_TOPICS.alg = { id: "alg", name: "指數、因式分解與主項變換", en: "Indices, Factorization & Change of Subject", icon: "🧮", color: "#4ecca3", desc: "指數律、因式分解、代數分式、主項變換與恆等式" };
DSE_MC_BANK.push(
    {
        id: "alg01", topic: "alg", section: "A", diff: 1,
        q: "Simplify \\( \\dfrac{(x^{3}y^{-2})^{2}}{x^{-1}y^{3}} \\) and express the answer with positive indices.",
        opts: ["\\( \\dfrac{x^{7}}{y^{7}} \\)", "\\( \\dfrac{x^{5}}{y^{7}} \\)", "\\( \\dfrac{x^{7}}{y} \\)", "\\( \\dfrac{x^{5}}{y} \\)"],
        ans: 0,
        trick: "先把括號外的指數乘入，再相除時指數相減；減負數要變加。",
        explain: "原式 \\( = \\dfrac{x^{6}y^{-4}}{x^{-1}y^{3}} = x^{6-(-1)}y^{-4-3} = x^{7}y^{-7} = \\dfrac{x^{7}}{y^{7}} \\)。答案：A。"
    },
    {
        id: "alg02", topic: "alg", section: "A", diff: 1,
        q: "Evaluate \\( 8^{\\frac{2}{3}} \\times 27^{-\\frac{1}{3}} \\).",
        opts: ["\\( 12 \\)", "\\( \\dfrac{4}{3} \\)", "\\( \\dfrac{3}{4} \\)", "\\( -12 \\)"],
        ans: 1,
        trick: "分數指數：分母是開方、分子是乘方；負指數是倒數，不是負數。",
        explain: "\\( 8^{2/3} = (\\sqrt[3]{8})^{2} = 4 \\)，\\( 27^{-1/3} = \\dfrac{1}{3} \\)。乘積 \\( = \\dfrac{4}{3} \\)。答案：B。"
    },
    {
        id: "alg03", topic: "alg", section: "A", diff: 1,
        q: "Factorize \\( 6x^{2} + x - 12 \\).",
        opts: ["\\( (2x-3)(3x+4) \\)", "\\( (2x+3)(3x+4) \\)", "\\( (2x+3)(3x-4) \\)", "\\( (3x+3)(2x-4) \\)"],
        ans: 2,
        trick: "十字相乘後一定要還原展開檢查中間項 \\( x \\) 的係數。",
        explain: "\\( 6x^{2}+x-12 = (2x+3)(3x-4) \\)，因 \\( -8x + 9x = x \\)。其餘選項展開後 x 項分別為 \\( -x \\)、\\( 17x \\)、\\( -6x \\)。答案：C。"
    },
    {
        id: "alg04", topic: "alg", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{1}{x-3} - \\dfrac{6}{x^{2}-9} \\).",
        opts: ["\\( \\dfrac{1}{x-3} \\)", "\\( -\\dfrac{5}{x^{2}-9} \\)", "\\( \\dfrac{x-9}{x^{2}-9} \\)", "\\( \\dfrac{1}{x+3} \\)"],
        ans: 3,
        trick: "先因式分解分母 \\( x^2-9=(x-3)(x+3) \\)，通分後分子可約分。",
        explain: "原式 \\( = \\dfrac{(x+3)-6}{(x-3)(x+3)} = \\dfrac{x-3}{(x-3)(x+3)} = \\dfrac{1}{x+3} \\)。答案：D。"
    },
    {
        id: "alg05", topic: "alg", section: "A", diff: 2,
        q: "Make \\( x \\) the subject of the formula \\( y = \\dfrac{2x+1}{x-3} \\).",
        opts: ["\\( x = \\dfrac{3y-1}{y-2} \\)", "\\( x = \\dfrac{3y+1}{y-2} \\)", "\\( x = \\dfrac{3y+1}{y+2} \\)", "\\( x = \\dfrac{3y+1}{2-y} \\)"],
        ans: 1,
        trick: "交叉相乘後，把含 \\( x \\) 的項放同一邊再提取公因式。",
        explain: "\\( y(x-3)=2x+1 \\Rightarrow xy-3y=2x+1 \\Rightarrow x(y-2)=3y+1 \\Rightarrow x=\\dfrac{3y+1}{y-2} \\)。答案：B。"
    },
    {
        id: "alg06", topic: "alg", section: "A", diff: 2,
        q: "If \\( 2x^{2} - 3x + 5 \\equiv 2(x-1)^{2} + p(x-1) + q \\), find \\( p \\) and \\( q \\).",
        opts: ["\\( p = 1,\\ q = 4 \\)", "\\( p = -7,\\ q = -4 \\)", "\\( p = 1,\\ q = 3 \\)", "\\( p = -3,\\ q = 0 \\)"],
        ans: 0,
        trick: "右邊展開後逐項比較係數；常數項別漏了 \\( -p \\)。",
        explain: "右邊 \\( = 2x^{2} + (p-4)x + (2-p+q) \\)。比較 x 項：\\( p-4=-3 \\Rightarrow p=1 \\)。常數項：\\( 2-1+q=5 \\Rightarrow q=4 \\)。答案：A。"
    },
    {
        id: "alg07", topic: "alg", section: "A", diff: 2,
        q: "Rationalize the denominator of \\( \\dfrac{6}{\\sqrt{5}-\\sqrt{2}} \\).",
        opts: ["\\( 2\\sqrt{5} - 2\\sqrt{2} \\)", "\\( 6(\\sqrt{5}+\\sqrt{2}) \\)", "\\( 2\\sqrt{3} \\)", "\\( 2\\sqrt{5} + 2\\sqrt{2} \\)"],
        ans: 3,
        trick: "分母乘共軛式：\\( (a-b)(a+b)=a^2-b^2 \\)，這裡分母變成 \\( 5-2=3 \\)。",
        explain: "\\( \\dfrac{6(\\sqrt5+\\sqrt2)}{(\\sqrt5)^2-(\\sqrt2)^2} = \\dfrac{6(\\sqrt5+\\sqrt2)}{3} = 2\\sqrt5+2\\sqrt2 \\)。答案：D。"
    },
    {
        id: "alg08", topic: "alg", section: "A", diff: 2,
        q: "Express \\( 0.2\\dot{1}\\dot{6} \\) as a fraction in its lowest terms.",
        opts: ["\\( \\dfrac{12}{55} \\)", "\\( \\dfrac{214}{999} \\)", "\\( \\dfrac{107}{495} \\)", "\\( \\dfrac{27}{125} \\)"],
        ans: 2,
        trick: "設 \\( x \\) 後乘 10 與 1000，使循環部分對齊相減。",
        explain: "設 \\( x=0.2161616\\ldots \\)。\\( 1000x=216.1616\\ldots \\)，\\( 10x=2.1616\\ldots \\)，相減得 \\( 990x=214 \\)，\\( x=\\dfrac{214}{990}=\\dfrac{107}{495} \\)。答案：C。"
    },
    {
        id: "alg09", topic: "alg", section: "A", diff: 2,
        q: "Let \\( 2^{x}=p \\) and \\( 2^{y}=q \\). Express \\( 8^{x} \\div 4^{y} \\) in terms of \\( p \\) and \\( q \\).",
        opts: ["\\( \\dfrac{p^{3}}{q} \\)", "\\( \\dfrac{p^{3}}{q^{2}} \\)", "\\( \\dfrac{3p}{2q} \\)", "\\( p^{3}q^{2} \\)"],
        ans: 1,
        trick: "先把底統一成 2：\\( 8=2^3 \\)、\\( 4=2^2 \\)。",
        explain: "\\( 8^{x}\\div4^{y}=2^{3x}\\div2^{2y}=(2^{x})^{3}\\div(2^{y})^{2}=\\dfrac{p^{3}}{q^{2}} \\)。答案：B。"
    },
    {
        id: "alg10", topic: "alg", section: "A", diff: 2,
        q: "Which of the following are identities?<br>I. \\( (a+b)^{2}-(a-b)^{2} \\equiv 4ab \\)<br>II. \\( a^{3}+b^{3} \\equiv (a+b)(a^{2}+b^{2}) \\)<br>III. \\( \\dfrac{1}{a}+\\dfrac{1}{b} \\equiv \\dfrac{a+b}{ab} \\)",
        opts: ["I only", "I and II only", "I and III only", "II and III only"],
        ans: 2,
        lockOrder: true,
        trick: "II 是常見陷阱：立方和是 \\( (a+b)(a^2-ab+b^2) \\)。",
        explain: "I：左邊 \\( =(a^2+2ab+b^2)-(a^2-2ab+b^2)=4ab \\)，成立。II：\\( (a+b)(a^2+b^2)=a^3+a^2b+ab^2+b^3 \\ne a^3+b^3 \\)，不成立。III：通分得 \\( \\dfrac{b+a}{ab} \\)，成立。答案：C。"
    },
    {
        id: "alg11", topic: "alg", section: "A", diff: 2,
        q: "Which of the following is/are true?<br>I. \\( 2^{n+2}-2^{n}=3\\times2^{n} \\)<br>II. \\( (a^{2})^{3}=a^{5} \\)<br>III. \\( 4^{n}\\times3^{n}=7^{n} \\)",
        opts: ["I only", "III only", "I and II only", "II and III only"],
        ans: 0,
        lockOrder: true,
        trick: "指數相加減只適用於「同底相乘除」，不同底相乘要用 \\( a^nb^n=(ab)^n \\)。",
        explain: "I：\\( 2^n(4-1)=3\\times2^n \\)，正確。II：\\( (a^2)^3=a^6 \\)，錯。III：\\( 4^n3^n=12^n \\)，錯。答案：A。"
    },
    {
        id: "alg12", topic: "alg", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{x^{2}-x-6}{x^{2}-4} \\times \\dfrac{x+2}{x-3} \\).",
        opts: ["\\( \\dfrac{x-2}{x+2} \\)", "\\( 1 \\)", "\\( \\dfrac{(x+2)^{2}}{x-2} \\)", "\\( \\dfrac{x+2}{x-2} \\)"],
        ans: 3,
        trick: "先全部因式分解再約分，不要先展開。",
        explain: "\\( \\dfrac{(x-3)(x+2)}{(x-2)(x+2)}\\times\\dfrac{x+2}{x-3}=\\dfrac{x+2}{x-2} \\)。答案：D。"
    },
    {
        id: "alg13", topic: "alg", section: "B", diff: 3,
        q: "Factorize \\( m^{2}-n^{2}-6m+9 \\).",
        opts: ["\\( (m-n+3)(m+n-3) \\)", "\\( (m-n-3)(m+n+3) \\)", "\\( (m-n-3)(m+n-3) \\)", "\\( (m-3-n^{2})(m-3+n^{2}) \\)"],
        ans: 2,
        trick: "重組成 \\( (m-3)^2-n^2 \\)，再用平方差。",
        explain: "原式 \\( =(m^2-6m+9)-n^2=(m-3)^2-n^2=(m-3-n)(m-3+n)=(m-n-3)(m+n-3) \\)。答案：C。"
    },
    {
        id: "alg14", topic: "alg", section: "B", diff: 3,
        q: "Make \\( v \\) the subject of the formula \\( \\dfrac{1}{u}+\\dfrac{1}{v}=\\dfrac{1}{f} \\).",
        opts: ["\\( v=\\dfrac{uf}{u-f} \\)", "\\( v=\\dfrac{uf}{f-u} \\)", "\\( v=f-u \\)", "\\( v=\\dfrac{uf}{u+f} \\)"],
        ans: 0,
        trick: "先求 \\( \\frac1v \\)，通分後再取倒數；不要把各項直接倒轉。",
        explain: "\\( \\dfrac1v=\\dfrac1f-\\dfrac1u=\\dfrac{u-f}{uf} \\)，所以 \\( v=\\dfrac{uf}{u-f} \\)。答案：A。"
    },
    {
        id: "alg15", topic: "alg", section: "B", diff: 3,
        q: "If \\( x^{3}+x^{2}-8x+k \\equiv (x-2)(x^{2}+px+q) \\), find \\( p \\), \\( q \\) and \\( k \\).",
        opts: ["\\( p=3,\\ q=-2,\\ k=-4 \\)", "\\( p=-1,\\ q=-6,\\ k=12 \\)", "\\( p=3,\\ q=-14,\\ k=28 \\)", "\\( p=3,\\ q=-2,\\ k=4 \\)"],
        ans: 3,
        trick: "展開右邊：\\( x^3+(p-2)x^2+(q-2p)x-2q \\)，逐項比較，注意常數項 \\( k=-2q \\)。",
        explain: "\\( p-2=1 \\Rightarrow p=3 \\)；\\( q-2p=-8 \\Rightarrow q=-2 \\)；\\( k=-2q=4 \\)。答案：D。"
    },
    {
        id: "alg16", topic: "alg", section: "B", diff: 3,
        q: "Let \\( x=\\dfrac{\\sqrt{7}+\\sqrt{3}}{\\sqrt{7}-\\sqrt{3}} \\). Find \\( x+\\dfrac{1}{x} \\).",
        opts: ["\\( \\dfrac{5}{2} \\)", "\\( 5 \\)", "\\( 10 \\)", "\\( 5+\\sqrt{21} \\)"],
        ans: 1,
        trick: "\\( \\frac1x \\) 就是分子分母對調；兩式通分，分母是 \\( 7-3=4 \\)。",
        explain: "\\( x=\\dfrac{(\\sqrt7+\\sqrt3)^2}{4}=\\dfrac{5+\\sqrt{21}}{2} \\)，\\( \\dfrac1x=\\dfrac{(\\sqrt7-\\sqrt3)^2}{4}=\\dfrac{5-\\sqrt{21}}{2} \\)。相加得 \\( 5 \\)。答案：B。"
    }
);
