// Kenneth Mathsland — DSE MC 變體題庫：指數與對數
DSE_MC_TOPICS.log = { id: "log", name: "指數與對數", en: "Exponential & Logarithmic Functions", icon: "📈", color: "#34d399", desc: "指數方程、對數律、對數方程與圖像" };
DSE_MC_BANK.push(
    {
        id: "log01", topic: "log", section: "A", diff: 1,
        q: "Let \\( \\log 2 = a \\) and \\( \\log 3 = b \\). Express \\( \\log 18 \\) in terms of \\( a \\) and \\( b \\).",
        opts: ["\\( 2a + b \\)", "\\( 2ab \\)", "\\( a + 2b \\)", "\\( a + b^2 \\)"],
        ans: 2,
        trick: "先分解 \\( 18 = 2 \\times 3^2 \\)，乘變加，冪變係數。",
        explain: "\\( \\log 18 = \\log 2 + \\log 3^2 = \\log 2 + 2\\log 3 = a + 2b \\)。答案：\\( a + 2b \\)。"
    },
    {
        id: "log02", topic: "log", section: "A", diff: 1,
        q: "Simplify \\( \\log_3 36 - \\log_3 4 \\).",
        opts: ["\\( 2 \\)", "\\( 9 \\)", "\\( \\log_3 32 \\)", "\\( 3 \\)"],
        ans: 0,
        trick: "對數相減＝真數相除。",
        explain: "\\( \\log_3 36 - \\log_3 4 = \\log_3 \\frac{36}{4} = \\log_3 9 = 2 \\)。"
    },
    {
        id: "log03", topic: "log", section: "A", diff: 1,
        q: "Solve \\( 3^{2x-1} = 27 \\).",
        opts: ["\\( 1 \\)", "\\( \\frac{3}{2} \\)", "\\( 2 \\)", "\\( \\frac{5}{2} \\)"],
        ans: 2,
        trick: "把 27 寫成 \\( 3^3 \\)，比較指數。",
        explain: "\\( 3^{2x-1} = 3^3 \\)，故 \\( 2x - 1 = 3 \\)，\\( x = 2 \\)。"
    },
    {
        id: "log04", topic: "log", section: "A", diff: 2,
        q: "Solve \\( \\log_2 (x-1) + \\log_2 (x+1) = 3 \\).",
        opts: ["\\( \\pm 3 \\)", "\\( -3 \\)", "\\( \\sqrt{10} \\)", "\\( 3 \\)"],
        ans: 3,
        trick: "解完必須檢查真數大於 0，捨去無效根。",
        explain: "\\( \\log_2 (x^2 - 1) = 3 \\)，\\( x^2 - 1 = 8 \\)，\\( x = \\pm 3 \\)。但 \\( x - 1 > 0 \\) 需 \\( x > 1 \\)，故捨去 \\( -3 \\)，\\( x = 3 \\)。"
    },
    {
        id: "log05", topic: "log", section: "A", diff: 1,
        q: "Find the value of \\( \\log_8 32 \\).",
        opts: ["\\( 4 \\)", "\\( \\frac{3}{5} \\)", "\\( 24 \\)", "\\( \\frac{5}{3} \\)"],
        ans: 3,
        trick: "兩數都是 2 的冪，用換底或設 \\( 8^y = 32 \\)。",
        explain: "\\( \\log_8 32 = \\frac{\\log_2 32}{\\log_2 8} = \\frac{5}{3} \\)。"
    },
    {
        id: "log06", topic: "log", section: "A", diff: 1,
        q: "The graph of \\( y = 2^x \\) is reflected in the y-axis. Which of the following is the equation of the image?",
        opts: ["\\( y = 2^{-x} \\)", "\\( y = -2^x \\)", "\\( y = \\log_2 x \\)", "\\( y = -2^{-x} \\)"],
        ans: 0,
        trick: "對 y 軸反射：x 換成 \\( -x \\)；對 x 軸反射才是 y 換成 \\( -y \\)。",
        explain: "對 y 軸反射，以 \\( -x \\) 代 \\( x \\)，得 \\( y = 2^{-x} \\)。"
    },
    {
        id: "log07", topic: "log", section: "A", diff: 2,
        q: "Given \\( \\log 2 = 0.3010 \\) and \\( \\log 3 = 0.4771 \\). Find the number of digits of \\( 6^{20} \\).",
        opts: ["\\( 14 \\)", "\\( 15 \\)", "\\( 16 \\)", "\\( 17 \\)"],
        ans: 2,
        trick: "位數＝\\( \\lfloor \\log N \\rfloor + 1 \\)，別忘記加 1。",
        explain: "\\( \\log 6^{20} = 20(0.3010 + 0.4771) = 15.562 \\)。位數為 \\( 15 + 1 = 16 \\)。"
    },
    {
        id: "log08", topic: "log", section: "A", diff: 1,
        q: "The half-life of a radioactive substance is 8 days. Initially there are 80 g of the substance. Find the mass of the substance remaining after 24 days.",
        opts: ["\\( 20 \\text{ g} \\)", "\\( 10 \\text{ g} \\)", "\\( 26.7 \\text{ g} \\)", "\\( 40 \\text{ g} \\)"],
        ans: 1,
        trick: "先算經過幾個半衰期：\\( 24 \\div 8 = 3 \\)。",
        explain: "剩餘質量 \\( = 80 \\times \\left(\\frac{1}{2}\\right)^3 = 10 \\) g。"
    },
    {
        id: "log09", topic: "log", section: "A", diff: 2,
        q: "The population of a town is 5000 now and increases by 4% every year. Find the population after 3 years, correct to the nearest integer.",
        opts: ["\\( 5624 \\)", "\\( 5600 \\)", "\\( 15600 \\)", "\\( 20000 \\)"],
        ans: 0,
        trick: "複合增長用 \\( 1.04^3 \\)，不是 \\( 1 + 3 \\times 0.04 \\)。",
        explain: "人口 \\( = 5000 \\times 1.04^3 = 5000 \\times 1.124864 = 5624.32 \\approx 5624 \\)。"
    },
    {
        id: "log10", topic: "log", section: "A", diff: 2,
        q: "The graph of \\( y = \\log_2 (x - 3) \\) cuts the x-axis at the point",
        opts: ["\\( (1, 0) \\)", "\\( (3, 0) \\)", "\\( (4, 0) \\)", "\\( (-2, 0) \\)"],
        ans: 2,
        trick: "x 軸截點即 \\( y = 0 \\)，真數 \\( = 1 \\)。",
        explain: "令 \\( y = 0 \\)：\\( x - 3 = 2^0 = 1 \\)，\\( x = 4 \\)。截點為 \\( (4, 0) \\)。"
    },
    {
        id: "log11", topic: "log", section: "A", diff: 2,
        q: "Solve \\( 2^{2x} - 5 \\cdot 2^x + 4 = 0 \\).",
        opts: ["\\( x = 1 \\) or \\( 4 \\)", "\\( x = 0 \\) or \\( 2 \\)", "\\( x = 0 \\) or \\( 4 \\)", "\\( x = 1 \\) or \\( 2 \\)"],
        ans: 1,
        trick: "設 \\( u = 2^x \\) 變二次式，解出 u 後別忘了還原成 x。",
        explain: "設 \\( u = 2^x \\)：\\( u^2 - 5u + 4 = 0 \\)，\\( u = 1 \\) 或 \\( 4 \\)。即 \\( 2^x = 1 \\) 或 \\( 4 \\)，\\( x = 0 \\) 或 \\( 2 \\)。"
    },
    {
        id: "log12", topic: "log", section: "A", diff: 2,
        q: "Consider the graph of \\( y = \\left(\\frac{1}{3}\\right)^x \\). Which of the following is/are true?<br>I. The graph passes through \\( (0, 1) \\).<br>II. y decreases as x increases.<br>III. The graph cuts the x-axis.",
        opts: ["I only", "I and II only", "I and III only", "II and III only"],
        ans: 1, lockOrder: true,
        trick: "指數函數永遠 \\( y > 0 \\)，不會與 x 軸相交；底 \\( < 1 \\) 則遞減。",
        explain: "I：\\( x = 0 \\) 時 \\( y = 1 \\)，真。II：底 \\( \\frac{1}{3} < 1 \\)，遞減，真。III：\\( y > 0 \\)，不與 x 軸相交，假。答案：I and II only。"
    },
    {
        id: "log13", topic: "log", section: "B", diff: 3,
        q: "Consider the graph of \\( y = \\log_{1/2} x \\). Which of the following is/are true?<br>I. It is the reflection of the graph of \\( y = \\log_2 x \\) in the x-axis.<br>II. It cuts the x-axis at \\( (-1, 0) \\).<br>III. The y-axis is an asymptote of the graph.",
        opts: ["I only", "I and II only", "II and III only", "I and III only"],
        ans: 3, lockOrder: true,
        trick: "\\( \\log_{1/2} x = -\\log_2 x \\)；對數圖像必過 \\( (1,0) \\)，漸近線為 y 軸。",
        explain: "I：\\( \\log_{1/2} x = \\frac{\\log_2 x}{\\log_2 (1/2)} = -\\log_2 x \\)，真。II：截點為 \\( (1, 0) \\)，假。III：真。答案：I and III only。"
    },
    {
        id: "log14", topic: "log", section: "B", diff: 3,
        q: "Let \\( \\alpha \\) and \\( \\beta \\) be the roots of \\( (\\log_3 x)^2 - 3\\log_3 x + 2 = 0 \\). Find \\( \\alpha + \\beta \\).",
        opts: ["\\( 12 \\)", "\\( 3 \\)", "\\( 27 \\)", "\\( 9 \\)"],
        ans: 0,
        trick: "設 \\( u = \\log_3 x \\) 解出後，要還原成 x 才相加。",
        explain: "設 \\( u = \\log_3 x \\)：\\( u^2 - 3u + 2 = 0 \\)，\\( u = 1 \\) 或 \\( 2 \\)。故 \\( x = 3 \\) 或 \\( 9 \\)，和 \\( = 12 \\)。（3 是 u 之和，27 是 x 之積。）"
    },
    {
        id: "log15", topic: "log", section: "B", diff: 3,
        q: "Let \\( \\log 2 = a \\) and \\( \\log 3 = b \\). Express \\( \\log_6 20 \\) in terms of \\( a \\) and \\( b \\).",
        opts: ["\\( \\frac{a+b}{1+a} \\)", "\\( \\frac{1+a}{a+b} \\)", "\\( \\frac{1+a}{ab} \\)", "\\( 1 + \\frac{a}{a+b} \\)"],
        ans: 1,
        trick: "換成常用對數：\\( \\log_6 20 = \\frac{\\log 20}{\\log 6} \\)，注意 \\( \\log 10 = 1 \\)。",
        explain: "\\( \\log 20 = \\log 2 + \\log 10 = a + 1 \\)，\\( \\log 6 = a + b \\)。故 \\( \\log_6 20 = \\frac{1+a}{a+b} \\)。"
    },
    {
        id: "log16", topic: "log", section: "B", diff: 3,
        q: "A sum of money is deposited at an interest rate of 5% per annum, compounded yearly. Find the least number of complete years for the sum to more than double. (Given \\( \\log 2 = 0.3010 \\) and \\( \\log 1.05 = 0.0212 \\).)",
        opts: ["\\( 14 \\)", "\\( 20 \\)", "\\( 40 \\)", "\\( 15 \\)"],
        ans: 3,
        trick: "解 \\( 1.05^n > 2 \\) 得 \\( n > 14.2 \\)，要向上取整，不是四捨五入。",
        explain: "\\( 1.05^n > 2 \\)，\\( n \\log 1.05 > \\log 2 \\)，\\( n > \\frac{0.3010}{0.0212} \\approx 14.2 \\)。最少 15 年。"
    }
);
