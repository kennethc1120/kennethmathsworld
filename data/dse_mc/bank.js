// Kenneth Mathsland — HKDSE Paper 2 變體題庫（按課題分類）
// 之後新增課題只要在 DSE_MC_TOPICS 加入分類，並在 DSE_MC_BANK 加入題目即可自動生效！

const DSE_MC_TOPICS = {
    coord: {
        id: "coord",
        name: "直線、圓方程與軌跡",
        en: "Lines, Circles & Locus",
        icon: "📐",
        color: "#56ccf2",
        desc: "斜率垂直、截距判號、圓心半徑、切線判別式與軌跡方程"
    },
    stats: {
        id: "stats",
        name: "統計學（箱形圖／標準差）",
        en: "Statistics & Dispersion",
        icon: "📊",
        color: "#ffd166",
        desc: "箱形圖判讀、IQR、數據線性變換、方差／標準差與標準分"
    },
    prob: {
        id: "prob",
        name: "排列組合與概率",
        en: "Permutation, Combination & Prob.",
        icon: "🎲",
        color: "#ff6b9d",
        desc: "基本與條件概率、期望值、nCr 選委、相鄰與不相鄰排列"
    }
};

// 內建輕量 SVG 圖形產生器（幾何坐標 / 箱形圖）
const DSE_MC_SVG = {
    lineQ134: `<svg viewBox="0 0 240 160" width="240" height="160" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <line x1="20" y1="78" x2="220" y2="78" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="110" y1="15" x2="110" y2="145" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="212" y="72" fill="#94a3b8" font-size="12" font-style="italic">x</text>
        <text x="116" y="24" fill="#94a3b8" font-size="12" font-style="italic">y</text>
        <text x="97" y="92" fill="#94a3b8" font-size="11">O</text>
        <line x1="45" y1="142" x2="205" y2="28" stroke="#56ccf2" stroke-width="3"/>
        <text x="150" y="42" fill="#ffd166" font-size="12" font-weight="bold">ax + by = 1</text>
    </svg>`,
    boxPlot1: `<svg viewBox="0 0 300 110" width="300" height="110" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(255,209,102,0.35);">
        <line x1="25" y1="82" x2="275" y2="82" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="45" y1="32" x2="45" y2="62" stroke="#ffd166" stroke-width="2.5"/>
        <line x1="45" y1="47" x2="95" y2="47" stroke="#ffd166" stroke-width="2"/>
        <rect x="95" y="28" width="100" height="38" fill="rgba(78,204,163,0.22)" stroke="#4ecca3" stroke-width="2.5"/>
        <line x1="145" y1="28" x2="145" y2="66" stroke="#ff6b9d" stroke-width="3"/>
        <line x1="195" y1="47" x2="255" y2="47" stroke="#ffd166" stroke-width="2"/>
        <line x1="255" y1="32" x2="255" y2="62" stroke="#ffd166" stroke-width="2.5"/>
        <text x="45" y="98" fill="#e2e8f0" font-size="12" text-anchor="middle">12</text>
        <text x="95" y="98" fill="#4ecca3" font-size="12" text-anchor="middle">20</text>
        <text x="145" y="98" fill="#ff6b9d" font-size="12" text-anchor="middle">28</text>
        <text x="195" y="98" fill="#4ecca3" font-size="12" text-anchor="middle">36</text>
        <text x="255" y="98" fill="#e2e8f0" font-size="12" text-anchor="middle">50</text>
    </svg>`,
    boxPlot2: `<svg viewBox="0 0 300 110" width="300" height="110" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(255,209,102,0.35);">
        <line x1="25" y1="82" x2="275" y2="82" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="42" y1="32" x2="42" y2="62" stroke="#ffd166" stroke-width="2.5"/>
        <line x1="42" y1="47" x2="90" y2="47" stroke="#ffd166" stroke-width="2"/>
        <rect x="90" y="28" width="96" height="38" fill="rgba(86,204,242,0.22)" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="122" y1="28" x2="122" y2="66" stroke="#ff6b9d" stroke-width="3"/>
        <line x1="186" y1="47" x2="258" y2="47" stroke="#ffd166" stroke-width="2"/>
        <line x1="258" y1="32" x2="258" y2="62" stroke="#ffd166" stroke-width="2.5"/>
        <text x="42" y="98" fill="#e2e8f0" font-size="12" text-anchor="middle">15</text>
        <text x="90" y="98" fill="#56ccf2" font-size="12" text-anchor="middle">25</text>
        <text x="122" y="98" fill="#ff6b9d" font-size="12" text-anchor="middle">30</text>
        <text x="186" y="98" fill="#56ccf2" font-size="12" text-anchor="middle">42</text>
        <text x="258" y="98" fill="#e2e8f0" font-size="12" text-anchor="middle">60</text>
    </svg>`
};

const DSE_MC_BANK = [
    // =========================================================================
    // 📐 課題 1：直線、圓方程與軌跡 (coord) — 16 題
    // =========================================================================
    {
        id: "c01", topic: "coord", section: "A", diff: 1,
        q: "Find the slope and the y-intercept of the straight line \\( 3x - 4y + 12 = 0 \\).",
        opts: ["Slope \\( = \\frac{3}{4} \\), y-int \\( = 3 \\)", "Slope \\( = -\\frac{3}{4} \\), y-int \\( = 3 \\)", "Slope \\( = \\frac{3}{4} \\), y-int \\( = -3 \\)", "Slope \\( = \\frac{4}{3} \\), y-int \\( = 4 \\)"],
        ans: 0,
        trick: "轉成斜截式 y = mx + c，或速記公式：斜率 = -A/B，y-截距 = -C/B。",
        explain: "移項得 \\( 4y = 3x + 12 \\Rightarrow y = \\frac{3}{4}x + 3 \\)，故斜率為 \\( \\frac{3}{4} \\)，y-截距為 3。"
    },
    {
        id: "c02", topic: "coord", section: "A", diff: 1,
        q: "If the straight line \\( 2x + ky - 5 = 0 \\) is perpendicular to \\( 3x - 2y + 7 = 0 \\), find \\( k \\).",
        opts: ["\\( 3 \\)", "\\( -3 \\)", "\\( \\frac{4}{3} \\)", "\\( -\\frac{4}{3} \\)"],
        ans: 0,
        trick: "兩直線 A₁x + B₁y + C₁ = 0 與 A₂x + B₂y + C₂ = 0 垂直 ⇔ A₁A₂ + B₁B₂ = 0（比計斜率更快！）。",
        explain: "由 \\( A_1A_2 + B_1B_2 = 0 \\) 得 \\( 2(3) + k(-2) = 0 \\Rightarrow 2k = 6 \\Rightarrow k = 3 \\)。"
    },
    {
        id: "c03", topic: "coord", section: "A", diff: 2, lockOrder: true,
        svg: DSE_MC_SVG.lineQ134,
        q: "The figure shows the graph of \\( ax + by = 1 \\). Which of the following must be true?<br>I. \\( a > 0 \\)<br>II. \\( b > 0 \\)<br>III. \\( -\\frac{a}{b} > 0 \\)",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "DSE 必考判號題！直接代 x=0 求 y-截距、代 y=0 求 x-截距，再睇正負號秒殺。",
        explain: "由圖知 x-截距 \\( \\frac{1}{a} > 0 \\Rightarrow a > 0 \\)（I 對）；y-截距 \\( \\frac{1}{b} < 0 \\Rightarrow b < 0 \\)（II 錯）；直線斜率 \\( -\\frac{a}{b} > 0 \\)（III 對）。"
    },
    {
        id: "c04", topic: "coord", section: "A", diff: 2,
        q: "Find the centre and the radius of the circle \\( x^2 + y^2 - 6x + 8y - 11 = 0 \\).",
        opts: ["Centre \\( (3, -4) \\), radius \\( 6 \\)", "Centre \\( (-3, 4) \\), radius \\( 6 \\)", "Centre \\( (3, -4) \\), radius \\( 36 \\)", "Centre \\( (6, -8) \\), radius \\( \\sqrt{11} \\)"],
        ans: 0,
        trick: "圓心 = (-D/2, -E/2)（除 -2），半徑 r = √(h² + k² - F)，小心最後要開方！",
        explain: "圓心 \\( (3, -4) \\)，半徑 \\( r = \\sqrt{3^2 + (-4)^2 - (-11)} = \\sqrt{36} = 6 \\)。"
    },
    {
        id: "c05", topic: "coord", section: "A", diff: 2,
        q: "Find the area of the circle \\( 2x^2 + 2y^2 + 8x - 12y + 6 = 0 \\) in terms of \\( \\pi \\).",
        opts: ["\\( 10\\pi \\)", "\\( 16\\pi \\)", "\\( 20\\pi \\)", "\\( 46\\pi \\)"],
        ans: 0,
        trick: "DSE 頭號陷阱：x² 和 y² 前面有係數 2，必須先全式除以 2 才能套用圓心半徑公式！",
        explain: "除以 2 得 \\( x^2 + y^2 + 4x - 6y + 3 = 0 \\)，圓心 \\( (-2, 3) \\)，\\( r^2 = 4 + 9 - 3 = 10 \\)，面積 \\( = \\pi r^2 = 10\\pi \\)。"
    },
    {
        id: "c06", topic: "coord", section: "A", diff: 2,
        q: "Let \\( A(1, 5) \\) and \\( B(5, 1) \\). A moving point \\( P \\) maintains an equal distance from \\( A \\) and \\( B \\). Find the equation of the locus of \\( P \\).",
        opts: ["\\( x - y = 0 \\)", "\\( x + y - 6 = 0 \\)", "\\( x + y = 0 \\)", "\\( x - y - 4 = 0 \\)"],
        ans: 0,
        trick: "PA = PB 的軌跡必為 AB 的垂直平分線！用中點 (3,3) 直接代入選項可秒刪兩三個答案。",
        explain: "AB 中點為 \\( (3, 3) \\)，AB 斜率為 \\( -1 \\)，垂直平分線斜率為 1，方程為 \\( y - 3 = 1(x - 3) \\Rightarrow x - y = 0 \\)。"
    },
    {
        id: "c07", topic: "coord", section: "A", diff: 2,
        q: "A moving point \\( P \\) maintains a fixed distance of 5 from \\( Q(-2, 3) \\). Find the equation of the locus of \\( P \\).",
        opts: ["\\( x^2 + y^2 + 4x - 6y - 12 = 0 \\)", "\\( x^2 + y^2 - 4x + 6y - 12 = 0 \\)", "\\( x^2 + y^2 + 4x - 6y + 12 = 0 \\)", "\\( x^2 + y^2 + 4x - 6y - 25 = 0 \\)"],
        ans: 0,
        trick: "定點定距 = 圓！圓心 (-2, 3) 對應 +4x - 6y，常數項 = h² + k² - r² = 4 + 9 - 25 = -12。",
        explain: "\\( (x+2)^2 + (y-3)^2 = 5^2 \\Rightarrow x^2 + y^2 + 4x - 6y + 13 - 25 = 0 \\Rightarrow x^2 + y^2 + 4x - 6y - 12 = 0 \\)。"
    },
    {
        id: "c08", topic: "coord", section: "A", diff: 2,
        q: "Given parallel lines \\( L_1: 3x - 4y + 5 = 0 \\) and \\( L_2: 3x - 4y - 15 = 0 \\). If \\( P \\) is equidistant from \\( L_1 \\) and \\( L_2 \\), find the locus of \\( P \\).",
        opts: ["\\( 3x - 4y - 5 = 0 \\)", "\\( 3x - 4y + 10 = 0 \\)", "\\( 3x - 4y - 10 = 0 \\)", "\\( 4x + 3y - 5 = 0 \\)"],
        ans: 0,
        trick: "與兩平行線等距的軌跡，直接把兩常數項取平均：(5 + (-15)) / 2 = -5，3 秒出答案！",
        explain: "平行中線的常數項為 \\( \\frac{5 + (-15)}{2} = -5 \\)，故軌跡為 \\( 3x - 4y - 5 = 0 \\)。"
    },
    {
        id: "c09", topic: "coord", section: "A", diff: 2,
        q: "Consider the circle \\( C: x^2 + y^2 - 2x - 6y - 6 = 0 \\) and the point \\( A(4, 1) \\). Which of the following is true?",
        opts: ["\\( A \\) lies inside \\( C \\)", "\\( A \\) lies on \\( C \\)", "\\( A \\) lies outside \\( C \\)", "\\( A \\) is the centre of \\( C \\)"],
        ans: 0,
        trick: "直接把點 (4, 1) 代入圓方程左邊：< 0 在圓內，= 0 在圓上，> 0 在圓外！",
        explain: "代入 \\( (4, 1) \\)：\\( 4^2 + 1^2 - 2(4) - 6(1) - 6 = 16 + 1 - 8 - 6 - 6 = -3 < 0 \\)，故點 A 位於圓 C 之內。"
    },
    {
        id: "c10", topic: "coord", section: "A", diff: 2,
        q: "\\( A(2, -1) \\) and \\( B(8, 7) \\) are the end points of a diameter of circle \\( C \\). Find the equation of \\( C \\).",
        opts: ["\\( x^2 + y^2 - 10x - 6y + 9 = 0 \\)", "\\( x^2 + y^2 - 10x - 6y - 9 = 0 \\)", "\\( x^2 + y^2 + 10x + 6y + 9 = 0 \\)", "\\( x^2 + y^2 - 5x - 3y + 9 = 0 \\)"],
        ans: 0,
        trick: "先求中點 (5, 3) 即得 -10x - 6y；再把 A(2, -1) 代入選項驗算等於 0 即秒殺！",
        explain: "圓心 \\( (5, 3) \\)，\\( r^2 = (5-2)^2 + (3+1)^2 = 25 \\)，故 \\( (x-5)^2 + (y-3)^2 = 25 \\Rightarrow x^2 + y^2 - 10x - 6y + 9 = 0 \\)。"
    },
    {
        id: "c11", topic: "coord", section: "A", diff: 2,
        q: "Let \\( A(0, 0) \\) and \\( B(6, 0) \\). A moving point \\( P \\) satisfies \\( PA \\perp PB \\) (\\( P \\neq A, B \\)). What is the equation of the locus of \\( P \\)?",
        opts: ["\\( x^2 + y^2 - 6x = 0 \\)", "\\( x^2 + y^2 - 6y = 0 \\)", "\\( x^2 + y^2 - 36 = 0 \\)", "\\( x = 3 \\)"],
        ans: 0,
        trick: "PA ⊥ PB（半圓上的圓周角 = 90°）⇔ 以 AB 為直徑的圓！圓心 (3,0)、半徑 3。",
        explain: "直徑為 AB，圓心 \\( (3, 0) \\)、半徑 3，方程為 \\( (x-3)^2 + y^2 = 9 \\Rightarrow x^2 + y^2 - 6x = 0 \\)（不包括 A、B）。"
    },
    {
        id: "c12", topic: "coord", section: "B", diff: 3,
        q: "If the straight line \\( y = x + k \\) is a tangent to the circle \\( x^2 + y^2 = 18 \\), find \\( k \\).",
        opts: ["\\( \\pm 6 \\)", "\\( \\pm 3\\sqrt{2} \\)", "\\( \\pm 9 \\)", "\\( \\pm 18 \\)"],
        ans: 0,
        trick: "相切 ⇔ 聯立後 Δ = 0，或用「圓心到直線距離 = 半徑」：|k| / √2 = √18 ⇒ |k| = 6！",
        explain: "代入得 \\( 2x^2 + 2kx + (k^2 - 18) = 0 \\)，\\( \\Delta = 4k^2 - 8(k^2 - 18) = 0 \\Rightarrow 4k^2 = 144 \\Rightarrow k = \\pm 6 \\)。"
    },
    {
        id: "c13", topic: "coord", section: "B", diff: 3,
        q: "Find the range of values of \\( k \\) such that \\( y = 2x + k \\) intersects \\( x^2 + y^2 = 5 \\) at two distinct points.",
        opts: ["\\( -5 < k < 5 \\)", "\\( -\\sqrt{5} < k < \\sqrt{5} \\)", "\\( k < -5 \\text{ or } k > 5 \\)", "\\( -25 < k < 25 \\)"],
        ans: 0,
        trick: "圓心 (0,0) 到 2x - y + k = 0 的距離 < 半徑 √5 ⇒ |k|/√5 < √5 ⇒ |k| < 5！",
        explain: "由點線距公式 \\( \\frac{|k|}{\\sqrt{2^2+(-1)^2}} < \\sqrt{5} \\Rightarrow |k| < 5 \\Rightarrow -5 < k < 5 \\)。"
    },
    {
        id: "c14", topic: "coord", section: "B", diff: 3,
        q: "Find the shortest distance from the origin \\( O(0, 0) \\) to the circle \\( x^2 + y^2 - 8x - 6y + 21 = 0 \\).",
        opts: ["\\( 3 \\)", "\\( 5 \\)", "\\( 7 \\)", "\\( 2 \\)"],
        ans: 0,
        trick: "點到圓的最短距離 =（點到圓心距離）- 半徑！先睇 3-4-5 畢氏數即刻算出圓心距 = 5。",
        explain: "圓心 \\( (4, 3) \\)，半徑 \\( r = \\sqrt{16+9-21} = 2 \\)；圓心至原點距離為 \\( \\sqrt{4^2+3^2} = 5 \\)，最短距離 \\( = 5 - 2 = 3 \\)。"
    },
    {
        id: "c15", topic: "coord", section: "B", diff: 3,
        q: "The straight line \\( 3x + 4y - 24 = 0 \\) cuts the x-axis and y-axis at \\( A \\) and \\( B \\) respectively. Find the circumcentre of \\( \\triangle OAB \\).",
        opts: ["\\( (4, 3) \\)", "\\( (3, 4) \\)", "\\( (0, 0) \\)", "\\( (8, 6) \\)"],
        ans: 0,
        trick: "直角三角形的外心（Circumcentre）必為斜邊中點！垂心（Orthocentre）才是直角頂點 O。",
        explain: "\\( A(8, 0) \\)、\\( B(0, 6) \\)，\\( \\angle AOB = 90^\\circ \\)，故外心為斜邊 AB 中點 \\( (4, 3) \\)。"
    },
    {
        id: "c16", topic: "coord", section: "B", diff: 3,
        q: "Find the distance between the centres of \\( C_1: x^2 + y^2 - 4x - 2y - 4 = 0 \\) and \\( C_2: x^2 + y^2 + 2x + 6y + 6 = 0 \\).",
        opts: ["\\( 5 \\)", "\\( 7 \\)", "\\( \\sqrt{13} \\)", "\\( 10 \\)"],
        ans: 0,
        trick: "兩圓心各除 -2 得 (2, 1) 與 (-1, -3)，差值 (3, 4) 又是 3-4-5 直角三角形！",
        explain: "圓心分別為 \\( (2, 1) \\) 及 \\( (-1, -3) \\)，距離 \\( = \\sqrt{(2-(-1))^2 + (1-(-3))^2} = \\sqrt{9+16} = 5 \\)。"
    },

    // =========================================================================
    // 📊 課題 2：統計學：箱形圖、標準差與離差 (stats) — 16 題
    // =========================================================================
    {
        id: "s01", topic: "stats", section: "A", diff: 1,
        q: "Find the mean and the median of the data set \\( \\{4, 7, 7, 9, 13\\} \\).",
        opts: ["Mean \\( = 8 \\), Median \\( = 7 \\)", "Mean \\( = 7 \\), Median \\( = 8 \\)", "Mean \\( = 8 \\), Median \\( = 8 \\)", "Mean \\( = 7 \\), Median \\( = 7 \\)"],
        ans: 0,
        trick: "數據已由小至大排好，正中間第 3 個數就是中位數 7；總和 40 ÷ 5 = 8。",
        explain: "平均數 \\( = \\frac{4+7+7+9+13}{5} = 8 \\)，中位數為第 3 項 \\( = 7 \\)。"
    },
    {
        id: "s02", topic: "stats", section: "A", diff: 1,
        q: "Find the inter-quartile range (IQR) of \\( \\{2, 5, 6, 8, 10, 12, 15\\} \\).",
        opts: ["\\( 7 \\)", "\\( 6 \\)", "\\( 8 \\)", "\\( 13 \\)"],
        ans: 0,
        trick: "奇數項（7 個）先抽走中間的 8，左半 {2,5,6} 中位數 Q₁=5，右半 {10,12,15} 中位數 Q₃=12。",
        explain: "\\( Q_1 = 5 \\)，\\( Q_3 = 12 \\)，四分位數間距 \\( \\text{IQR} = Q_3 - Q_1 = 12 - 5 = 7 \\)。"
    },
    {
        id: "s03", topic: "stats", section: "A", diff: 1,
        svg: DSE_MC_SVG.boxPlot1,
        q: "From the box-and-whisker diagram above, find the range and the inter-quartile range (IQR).",
        opts: ["Range \\( = 38 \\), IQR \\( = 16 \\)", "Range \\( = 38 \\), IQR \\( = 28 \\)", "Range \\( = 50 \\), IQR \\( = 16 \\)", "Range \\( = 16 \\), IQR \\( = 38 \\)"],
        ans: 0,
        trick: "分佈域 = 尾減頭（50 - 12）；IQR = 盒右減盒左（36 - 20）。",
        explain: "分佈域 \\( = 50 - 12 = 38 \\)；四分位數間距 \\( = 36 - 20 = 16 \\)。"
    },
    {
        id: "s04", topic: "stats", section: "A", diff: 2,
        svg: DSE_MC_SVG.boxPlot2,
        q: "The box-and-whisker diagram shows the test scores of 40 students. At least how many students scored between 25 and 42 (inclusive)?",
        opts: ["\\( 20 \\)", "\\( 10 \\)", "\\( 30 \\)", "\\( 17 \\)"],
        ans: 0,
        trick: "箱形圖的「盒子」（Q₁ 至 Q₃）固定涵蓋中間 50% 的數據！40 × 50% = 20。",
        explain: "25 為下四分位數 \\( Q_1 \\)，42 為上四分位數 \\( Q_3 \\)，中間佔 50%，故至少有 \\( 40 \\times 50\\% = 20 \\) 人。"
    },
    {
        id: "s05", topic: "stats", section: "A", diff: 1,
        q: "If 5 is added to every datum of a data set, how do the mean and standard deviation change?",
        opts: ["Mean +5, SD unchanged", "Mean +5, SD +5", "Mean unchanged, SD +5", "Both unchanged"],
        ans: 0,
        trick: "全體加減常數：集中趨勢（平均數/中位數）跟住加減，離差（分佈域/IQR/標準差）完全不變！",
        explain: "平移數據只會改變位置（平均數 +5），不會改變數據的分散程度（標準差不變）。"
    },
    {
        id: "s06", topic: "stats", section: "A", diff: 2,
        q: "The variance of a data set is 9. If every datum is multiplied by 2 and then decreased by 3, find the new variance.",
        opts: ["\\( 36 \\)", "\\( 18 \\)", "\\( 15 \\)", "\\( 9 \\)"],
        ans: 0,
        trick: "DSE 高頻陷阱！新標準差 = |a|σ，但「新方差 = a² × 舊方差」（要平方！），減 3 不影響方差。",
        explain: "乘以 2 後方差變為 \\( 2^2 \\times 9 = 36 \\)，減 3 不影響離差，故新方差為 36。"
    },
    {
        id: "s07", topic: "stats", section: "A", diff: 2,
        q: "A data set has standard deviation 4. Each datum \\( x \\) is transformed to \\( y = -3x + 10 \\). Find the new standard deviation.",
        opts: ["\\( 12 \\)", "\\( -12 \\)", "\\( 22 \\)", "\\( 36 \\)"],
        ans: 0,
        trick: "標準差永遠 ≥ 0！乘以 -3 時要取絕對值 |-3| × 4 = 12，常數 +10 無視。",
        explain: "新標準差 \\( = |-3| \\times 4 = 12 \\)。"
    },
    {
        id: "s08", topic: "stats", section: "A", diff: 2,
        q: "The mean of \\( \\{3, 5, 6, x, y\\} \\) is 6. Find the mean of \\( \\{3, 5, 6, x, y, 12\\} \\).",
        opts: ["\\( 7 \\)", "\\( 6.5 \\)", "\\( 8 \\)", "\\( 9 \\)"],
        ans: 0,
        trick: "不用求 x 和 y！直接用「前 5 個數總和 = 5 × 6 = 30」，加 12 再除以 6。",
        explain: "原總和 \\( = 5 \\times 6 = 30 \\)，加入 12 後總和 \\( = 42 \\)，新平均數 \\( = \\frac{42}{6} = 7 \\)。"
    },
    {
        id: "s09", topic: "stats", section: "A", diff: 2,
        q: "The mode of the data set \\( \\{2, 3, 3, 5, 5, 5, 6, a, b\\} \\) is 3. Find the values of \\( a \\) and \\( b \\).",
        opts: ["\\( a = 3, b = 3 \\)", "\\( a = 3, b = 5 \\)", "\\( a = 2, b = 3 \\)", "\\( a = 5, b = 5 \\)"],
        ans: 0,
        trick: "現有 3 個「5」和 2 個「3」，要讓「3」成為唯一眾數，必須有 4 個「3」，所以 a 和 b 都是 3！",
        explain: "眾數為 3 代表 3 出現次數必須超過 5（3 次），因此 \\( a = b = 3 \\)（共 4 次）。"
    },
    {
        id: "s10", topic: "stats", section: "A", diff: 2,
        q: "The ordered data set \\( \\{2, 4, 6, 8, x, 14, 16, 20\\} \\) has a median of 10. Find \\( x \\).",
        opts: ["\\( 12 \\)", "\\( 10 \\)", "\\( 11 \\)", "\\( 13 \\)"],
        ans: 0,
        trick: "偶數項（8 個）的中位數是第 4 與第 5 項的平均：(8 + x)/2 = 10。",
        explain: "\\( \\frac{8 + x}{2} = 10 \\Rightarrow 8 + x = 20 \\Rightarrow x = 12 \\)。"
    },
    {
        id: "s11", topic: "stats", section: "A", diff: 2, lockOrder: true,
        q: "Let \\( A = \\{a, b, c, d\\} \\) and \\( B = \\{a+4, b+4, c+4, d+4\\} \\). Which of the following are equal for \\( A \\) and \\( B \\)?<br>I. Range<br>II. Median<br>III. Standard deviation",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "所有「離差指標」（Range / IQR / SD）在全體 +4 後皆不變；中位數則會 +4。",
        explain: "平移不影響分佈域（I）及標準差（III），但中位數會增加 4（II 錯）。"
    },
    {
        id: "s12", topic: "stats", section: "B", diff: 3,
        q: "In a test, the mean is 64 and the standard deviation is 8. If Amy's standard score is \\( -1.5 \\), find her actual mark.",
        opts: ["\\( 52 \\)", "\\( 76 \\)", "\\( 56 \\)", "\\( 48 \\)"],
        ans: 0,
        trick: "標準分公式：x = μ + zσ，直接心算 64 - 1.5 × 8 = 64 - 12 = 52！",
        explain: "由 \\( z = \\frac{x - \\mu}{\\sigma} \\) 得 \\( x = 64 + (-1.5)(8) = 52 \\)。"
    },
    {
        id: "s13", topic: "stats", section: "B", diff: 3,
        q: "A datum equal to the mean \\( \\mu \\) is added to a data set (with SD \\( > 0 \\)). How do the mean and standard deviation change?",
        opts: ["Mean unchanged, SD decreases", "Mean unchanged, SD increases", "Both remain unchanged", "Mean increases, SD decreases"],
        ans: 0,
        trick: "把平均數加進數據裡，數據整體更集中向中心，所以標準差必「變小」，平均數不變！",
        explain: "加入 \\( \\mu \\) 後離差平方和 \\( \\sum(x-\\mu)^2 \\) 不變，但分母 \\( n \\) 增加，故標準差變小。"
    },
    {
        id: "s14", topic: "stats", section: "B", diff: 3, lockOrder: true,
        q: "Compare \\( X = \\{10, 12, 14, 16, 18\\} \\) and \\( Y = \\{10, 11, 14, 17, 18\\} \\). Which of the following must be true?<br>I. Mean of \\( X \\) = Mean of \\( Y \\)<br>II. Median of \\( X \\) = Median of \\( Y \\)<br>III. SD of \\( X \\) > SD of \\( Y \\)",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 0,
        trick: "不用按計算機！Y 中的 11 和 17 比 X 中的 12 和 16 更遠離中心 14，所以 Y 的標準差較大（III 錯）。",
        explain: "兩組平均數與中位數均為 14（I、II 對）；Y 的數據較分散至兩端，故 \\( \\text{SD}(Y) > \\text{SD}(X) \\)（III 錯）。"
    },
    {
        id: "s15", topic: "stats", section: "B", diff: 3,
        q: "If the variance of \\( \\{x_1, x_2, x_3, x_4\\} \\) is 5, find the variance of \\( \\{2x_1 - 1, 2x_2 - 1, 2x_3 - 1, 2x_4 - 1\\} \\).",
        opts: ["\\( 20 \\)", "\\( 10 \\)", "\\( 9 \\)", "\\( 19 \\)"],
        ans: 0,
        trick: "方差乘以倍數的平方（2² = 4），常數 -1 完全無關：4 × 5 = 20。",
        explain: "新方差 \\( = 2^2 \\times 5 = 20 \\)。"
    },
    {
        id: "s16", topic: "stats", section: "B", diff: 3,
        q: "In a test, Tom scores 82 (standard score \\( +2 \\)) and Ben scores 58 (standard score \\( -1 \\)). Find the standard deviation of the test.",
        opts: ["\\( 8 \\)", "\\( 12 \\)", "\\( 6 \\)", "\\( 24 \\)"],
        ans: 0,
        trick: "DSE 秒殺技：兩人的「分數差 ÷ 標準分差」= 標準差！(82 - 58) ÷ (2 - (-1)) = 24 ÷ 3 = 8。",
        explain: "\\( (82 - 58) = (2 - (-1))\\sigma \\Rightarrow 24 = 3\\sigma \\Rightarrow \\sigma = 8 \\)。"
    },

    // =========================================================================
    // 🎲 課題 3：排列組合與概率 (prob) — 16 題
    // =========================================================================
    {
        id: "p01", topic: "prob", section: "A", diff: 1,
        q: "Two fair dice are thrown. Find the probability that the sum of the two numbers is 8.",
        opts: ["\\( \\frac{5}{36} \\)", "\\( \\frac{1}{6} \\)", "\\( \\frac{1}{9} \\)", "\\( \\frac{7}{36} \\)"],
        ans: 0,
        trick: "兩粒骰子總和為 7 最多（6 種），每偏離 1 就少 1 種：和為 8 有 5 種，即 5/36！",
        explain: "符合條件有 (2,6), (3,5), (4,4), (5,3), (6,2) 共 5 種，概率 \\( = \\frac{5}{36} \\)。"
    },
    {
        id: "p02", topic: "prob", section: "A", diff: 1,
        q: "A bag contains 4 red balls and 6 blue balls. One ball is drawn at random. Find the probability that it is NOT red.",
        opts: ["\\( \\frac{3}{5} \\)", "\\( \\frac{2}{5} \\)", "\\( \\frac{2}{3} \\)", "\\( \\frac{1}{2} \\)"],
        ans: 0,
        trick: "非紅即藍，6 ÷ 10 = 3/5。",
        explain: "非紅球有 6 個，總共 10 個，概率 \\( = \\frac{6}{10} = \\frac{3}{5} \\)。"
    },
    {
        id: "p03", topic: "prob", section: "A", diff: 1,
        q: "Two fair coins and a fair die are tossed together. Find the probability of getting two heads and a '6'.",
        opts: ["\\( \\frac{1}{24} \\)", "\\( \\frac{1}{12} \\)", "\\( \\frac{1}{8} \\)", "\\( \\frac{1}{36} \\)"],
        ans: 0,
        trick: "獨立事件直接相乘：(1/2) × (1/2) × (1/6) = 1/24。",
        explain: "各事件獨立，概率 \\( = \\frac{1}{2} \\times \\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{24} \\)。"
    },
    {
        id: "p04", topic: "prob", section: "A", diff: 2,
        q: "A fair die is rolled. You win $30 if a '6' turns up, $12 if a '2' or '4' turns up, and $0 otherwise. Find the expected winnings.",
        opts: ["\\( \\$9 \\)", "\\( \\$7 \\)", "\\( \\$11 \\)", "\\( \\$14 \\)"],
        ans: 0,
        trick: "期望值 = ∑(獎金 × 概率)：30(1/6) + 12(2/6) = 5 + 4 = $9。",
        explain: "期望值 \\( = 30 \\times \\frac{1}{6} + 12 \\times \\frac{2}{6} + 0 = 5 + 4 = \\$9 \\)。"
    },
    {
        id: "p05", topic: "prob", section: "A", diff: 2,
        q: "Two cards are drawn randomly WITHOUT replacement from 5 cards numbered 1, 2, 3, 4, 5. Find the probability that their sum is even.",
        opts: ["\\( \\frac{2}{5} \\)", "\\( \\frac{3}{5} \\)", "\\( \\frac{1}{2} \\)", "\\( \\frac{3}{10} \\)"],
        ans: 0,
        trick: "兩數和為偶 ⇔「兩奇」或「兩偶」！(C³₂ + C²₂) / C⁵₂ = (3 + 1) / 10 = 2/5。",
        explain: "奇數 3 張、偶數 2 張，總組合 \\( C^5_2 = 10 \\)；兩奇或兩偶共 \\( C^3_2 + C^2_2 = 4 \\) 種，概率 \\( = \\frac{4}{10} = \\frac{2}{5} \\)。"
    },
    {
        id: "p06", topic: "prob", section: "A", diff: 2,
        q: "How many 3-digit EVEN numbers can be formed using the digits 1, 2, 3, 4, 5 without repetition?",
        opts: ["\\( 24 \\)", "\\( 60 \\)", "\\( 30 \\)", "\\( 12 \\)"],
        ans: 0,
        trick: "有條件的位置先填！個位必須為偶數（2 或 4，2 種），剩下兩位 4 × 3 = 12，共 24。",
        explain: "個位有 2 選（2 或 4），其餘兩位有 \\( 4 \\times 3 = 12 \\) 種，共 \\( 2 \\times 12 = 24 \\) 個。"
    },
    {
        id: "p07", topic: "prob", section: "A", diff: 2,
        q: "The probabilities of rain on Saturday and Sunday are 0.3 and 0.4 respectively (independent). Find the probability that it rains on AT LEAST ONE day.",
        opts: ["\\( 0.58 \\)", "\\( 0.70 \\)", "\\( 0.12 \\)", "\\( 0.42 \\)"],
        ans: 0,
        trick: "見「至少一個 (at least one)」即刻用反面：1 - P(兩天都不下雨) = 1 - 0.7 × 0.6 = 0.58！",
        explain: "\\( P(\\text{至少一天}) = 1 - (1 - 0.3)(1 - 0.4) = 1 - 0.42 = 0.58 \\)。"
    },
    {
        id: "p08", topic: "prob", section: "A", diff: 2,
        q: "From 4 boys and 3 girls, 2 students are selected at random. Find the probability of selecting 1 boy and 1 girl.",
        opts: ["\\( \\frac{4}{7} \\)", "\\( \\frac{12}{49} \\)", "\\( \\frac{2}{7} \\)", "\\( \\frac{3}{7} \\)"],
        ans: 0,
        trick: "用組合最穩陣：(C⁴₁ × C³₁) / C⁷₂ = 12 / 21 = 4/7。",
        explain: "概率 \\( = \\frac{C^4_1 \\times C^3_1}{C^7_2} = \\frac{12}{21} = \\frac{4}{7} \\)。"
    },
    {
        id: "p09", topic: "prob", section: "B", diff: 3,
        q: "A committee of 4 is formed from 5 boys and 4 girls. How many committees contain AT LEAST 1 girl?",
        opts: ["\\( 121 \\)", "\\( 126 \\)", "\\( 120 \\)", "\\( 105 \\)"],
        ans: 0,
        trick: "「全部選法 - 全男班」比逐個情況加起快 3 倍！C⁹₄ - C⁵₄ = 126 - 5 = 121。",
        explain: "總選法 \\( C^9_4 = 126 \\)，全男選法 \\( C^5_4 = 5 \\)，故至少 1 女有 \\( 126 - 5 = 121 \\) 種。"
    },
    {
        id: "p10", topic: "prob", section: "B", diff: 3,
        q: "5 boys and 2 girls stand in a row. How many arrangements are there if the 2 girls MUST stand next to each other?",
        opts: ["\\( 1440 \\)", "\\( 720 \\)", "\\( 5040 \\)", "\\( 240 \\)"],
        ans: 0,
        trick: "「相鄰」用捆綁法！把 2 女綁成 1 份（連同 5 男共 6 份排 6!），再記得乘回 2 女互調 2!。",
        explain: "6 個單位全排列 \\( 6! = 720 \\)，兩女生內部排列 \\( 2! = 2 \\)，總數 \\( = 720 \\times 2 = 1440 \\)。"
    },
    {
        id: "p11", topic: "prob", section: "B", diff: 3,
        q: "4 boys and 3 girls stand in a row. How many arrangements are there if NO two girls stand next to each other?",
        opts: ["\\( 1440 \\)", "\\( 288 \\)", "\\( 720 \\)", "\\( 5040 \\)"],
        ans: 0,
        trick: "「不相鄰」用插空法！先排 4 男（4! = 24），產生 5 個空位插 3 女（P⁵₃ = 60）。",
        explain: "4 男排 \\( 4! = 24 \\) 種，5 個空位選 3 個排女生 \\( P^5_3 = 60 \\) 種，總數 \\( = 24 \\times 60 = 1440 \\)。"
    },
    {
        id: "p12", topic: "prob", section: "B", diff: 3,
        q: "A bag has 3 red and 5 white balls. Two balls are drawn randomly without replacement. Find the probability that they are of DIFFERENT colours.",
        opts: ["\\( \\frac{15}{28} \\)", "\\( \\frac{15}{56} \\)", "\\( \\frac{15}{64} \\)", "\\( \\frac{13}{28} \\)"],
        ans: 0,
        trick: "一紅一白 = (C³₁ × C⁵₁) / C⁸₂ = 15/28（用逐粒抽記住要乘 2：紅白 + 白紅！）。",
        explain: "概率 \\( = \\frac{C^3_1 C^5_1}{C^8_2} = \\frac{15}{28} \\)。"
    },
    {
        id: "p13", topic: "prob", section: "B", diff: 3,
        q: "Given \\( P(A) = 0.5 \\), \\( P(B) = 0.4 \\) and \\( P(A \\cap B) = 0.2 \\). Find \\( P(A \\cup B) \\) and \\( P(A \\mid B) \\).",
        opts: ["\\( 0.7 \\) and \\( 0.5 \\)", "\\( 0.9 \\) and \\( 0.5 \\)", "\\( 0.7 \\) and \\( 0.4 \\)", "\\( 0.7 \\) and \\( 0.2 \\)"],
        ans: 0,
        trick: "P(A∪B) = P(A)+P(B)-P(A∩B)；條件概率 P(A|B) = P(A∩B) / P(B)（分母是直線後面那個！）。",
        explain: "\\( P(A \\cup B) = 0.5 + 0.4 - 0.2 = 0.7 \\)；\\( P(A \\mid B) = \\frac{0.2}{0.4} = 0.5 \\)。"
    },
    {
        id: "p14", topic: "prob", section: "B", diff: 3,
        q: "Amy and Ben shoot a target independently with probabilities 0.6 and 0.5 respectively. Given that AT LEAST ONE hits the target, find the probability that Amy hits it.",
        opts: ["\\( \\frac{3}{4} \\)", "\\( \\frac{3}{5} \\)", "\\( \\frac{1}{2} \\)", "\\( \\frac{5}{8} \\)"],
        ans: 0,
        trick: "條件概率分母 = P(至少一人中) = 1 - 0.4×0.5 = 0.8；分子 = P(Amy中) = 0.6，相除即 3/4！",
        explain: "\\( P(\\text{至少一人中}) = 1 - 0.4 \\times 0.5 = 0.8 \\)，故所求條件概率 \\( = \\frac{0.6}{0.8} = \\frac{3}{4} \\)。"
    },
    {
        id: "p15", topic: "prob", section: "B", diff: 3,
        q: "A fair coin is tossed 4 times. Find the probability of getting EXACTLY 3 heads.",
        opts: ["\\( \\frac{1}{4} \\)", "\\( \\frac{3}{16} \\)", "\\( \\frac{1}{16} \\)", "\\( \\frac{3}{8} \\)"],
        ans: 0,
        trick: "二項分佈速算：C⁴₃ × (1/2)⁴ = 4 / 16 = 1/4。",
        explain: "4 次中選 3 次為正面有 \\( C^4_3 = 4 \\) 種，總結果 \\( 2^4 = 16 \\)，概率 \\( = \\frac{4}{16} = \\frac{1}{4} \\)。"
    },
    {
        id: "p16", topic: "prob", section: "B", diff: 3,
        q: "2 different Math books and 4 different English books are placed randomly in a row. Find the probability that the 2 Math books are NOT next to each other.",
        opts: ["\\( \\frac{2}{3} \\)", "\\( \\frac{1}{3} \\)", "\\( \\frac{5}{6} \\)", "\\( \\frac{1}{2} \\)"],
        ans: 0,
        trick: "算反面超快！相鄰概率 = (5! × 2!) / 6! = 2/6 = 1/3，所以不相鄰 = 1 - 1/3 = 2/3！",
        explain: "相鄰概率 \\( = \\frac{5! \\times 2!}{6!} = \\frac{1}{3} \\)，故不相鄰概率 \\( = 1 - \\frac{1}{3} = \\frac{2}{3} \\)。"
    }
];
