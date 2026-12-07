// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：不等式與線性規劃
DSE_MC_BANK.push(
    {
        id: "ineq17", topic: "ineq", section: "A", diff: 1,
        q: "Solve \\( \\dfrac{2 - 3x}{5} \\ge x + 2 \\).",
        opts: ["\\( x \\le -1 \\)", "\\( x \\ge -1 \\)", "\\( x \\le 1 \\)", "\\( x \\ge -\\dfrac{3}{2} \\)"],
        ans: 0,
        trick: "先兩邊乘以 5 去分母，再留意除以負數時不等號必須反向。",
        explain: "兩邊同乘 \\( 5 \\)：\\( 2 - 3x \\ge 5x + 10 \\)，移項得 \\( -8x \\ge 8 \\)，除以 \\( -8 \\) 後不等號反向，得 \\( x \\le -1 \\)。"
    },
    {
        id: "ineq18", topic: "ineq", section: "A", diff: 1,
        q: "Which of the following inequalities is represented by the number line below?",
        svg: `<svg viewBox="0 0 300 90" width="300" height="90" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<line x1="20" y1="54" x2="280" y2="54" stroke="#94a3b8" stroke-width="1.5"/>
<polygon points="280,54 272,50 272,58" fill="#94a3b8"/>
<line x1="50" y1="49" x2="50" y2="59" stroke="#94a3b8" stroke-width="1.2"/>
<line x1="75" y1="49" x2="75" y2="59" stroke="#94a3b8" stroke-width="1.2"/>
<line x1="100" y1="49" x2="100" y2="59" stroke="#94a3b8" stroke-width="1.2"/>
<line x1="125" y1="49" x2="125" y2="59" stroke="#94a3b8" stroke-width="1.2"/>
<line x1="150" y1="49" x2="150" y2="59" stroke="#94a3b8" stroke-width="1.2"/>
<line x1="175" y1="49" x2="175" y2="59" stroke="#94a3b8" stroke-width="1.2"/>
<line x1="200" y1="49" x2="200" y2="59" stroke="#94a3b8" stroke-width="1.2"/>
<line x1="225" y1="49" x2="225" y2="59" stroke="#94a3b8" stroke-width="1.2"/>
<line x1="250" y1="49" x2="250" y2="59" stroke="#94a3b8" stroke-width="1.2"/>
<text x="93" y="75" fill="#e2e8f0" font-size="12">-2</text>
<text x="146" y="75" fill="#e2e8f0" font-size="12">0</text>
<text x="221" y="75" fill="#e2e8f0" font-size="12">3</text>
<line x1="100" y1="28" x2="100" y2="54" stroke="#56ccf2" stroke-width="1.5" stroke-dasharray="3,2"/>
<line x1="225" y1="28" x2="225" y2="54" stroke="#56ccf2" stroke-width="1.5" stroke-dasharray="3,2"/>
<line x1="100" y1="28" x2="225" y2="28" stroke="#56ccf2" stroke-width="3"/>
<circle cx="100" cy="28" r="5" fill="#0d1630" stroke="#56ccf2" stroke-width="2.5"/>
<circle cx="225" cy="28" r="5" fill="#56ccf2"/>
</svg>`,
        opts: ["\\( -2 \\le x < 3 \\)", "\\( x < -2 \\) or \\( x \\ge 3 \\)", "\\( -2 < x \\le 3 \\)", "\\( x \\le -2 \\) or \\( x > 3 \\)"],
        ans: 2,
        trick: "空心圓代表不含該點（< 或 >），實心圓代表包含該點（≤ 或 ≥）。",
        explain: "線段位於 \\( -2 \\) 與 \\( 3 \\) 之間，\\( -2 \\) 處為空心圓，\\( 3 \\) 處為實心圓，故為 \\( -2 < x \\le 3 \\)。"
    },
    {
        id: "ineq19", topic: "ineq", section: "A", diff: 1,
        q: "Solve \\( (x - 4)(2x + 3) \\le 0 \\).",
        opts: ["\\( x \\le -\\dfrac{3}{2} \\) or \\( x \\ge 4 \\)", "\\( -\\dfrac{3}{2} \\le x \\le 4 \\)", "\\( -4 \\le x \\le \\dfrac{3}{2} \\)", "\\( x \\le -4 \\) or \\( x \\ge \\dfrac{3}{2} \\)"],
        ans: 1,
        trick: "先找兩個根 \\( -\\frac{3}{2} \\) 和 \\( 4 \\)；二次項係數為正，「≤0」取兩根之間。",
        explain: "對應方程的根為 \\( x = 4 \\) 及 \\( x = -\\frac{3}{2} \\)。拋物線開口向上，小於或等於 0 取兩根之間：\\( -\\frac{3}{2} \\le x \\le 4 \\)。"
    },
    {
        id: "ineq20", topic: "ineq", section: "A", diff: 1,
        q: "If \\( a < b < 0 \\), which of the following MUST be true?",
        opts: ["\\( a^2 < b^2 \\)", "\\( \\dfrac{1}{a} < \\dfrac{1}{b} \\)", "\\( ab < b^2 \\)", "\\( a^2 > ab \\)"],
        ans: 3,
        trick: "可用特值法（如 \\( a = -3,\\ b = -1 \\)）迅速排除錯誤選項。",
        explain: "由 \\( a < b \\) 且 \\( a < 0 \\)，兩邊同乘以負數 \\( a \\) 須將不等號反向，得 \\( a^2 > ab \\)。其餘選項可用 \\( a = -3,\\ b = -1 \\) 檢驗均不成立。"
    },
    {
        id: "ineq21", topic: "ineq", section: "A", diff: 1,
        q: "Find the range of values of \\( x \\) satisfying \\( 4x - 5 > 7 \\) or \\( 2 - x \\ge 6 \\).",
        opts: ["\\( x \\le -4 \\) or \\( x > 3 \\)", "\\( -4 \\le x < 3 \\)", "\\( x \\le -4 \\)", "\\( x > 3 \\)"],
        ans: 0,
        trick: "「或」取聯集，把兩段解集合併即可。",
        explain: "\\( 4x > 12 \\Rightarrow x > 3 \\)；\\( -x \\ge 4 \\Rightarrow x \\le -4 \\)。取聯集得 \\( x \\le -4 \\) 或 \\( x > 3 \\)。"
    },
    {
        id: "ineq22", topic: "ineq", section: "A", diff: 1,
        q: "How many positive integers satisfy \\( x^2 - 5x - 14 < 0 \\)?",
        opts: ["5", "7", "6", "8"],
        ans: 2,
        trick: "題目問「正整數」，千萬別數進 0 和負數，也別包含端點 7！",
        explain: "\\( (x - 7)(x + 2) < 0 \\Rightarrow -2 < x < 7 \\)。其中的正整數為 \\( 1, 2, 3, 4, 5, 6 \\)，共 6 個。"
    },
    {
        id: "ineq23", topic: "ineq", section: "A", diff: 2,
        q: "Find the greatest integer satisfying both \\( \\dfrac{3x - 1}{2} < x + 2 \\) and \\( 5 - 2x \\le 11 \\).",
        opts: ["3", "4", "5", "-3"],
        ans: 1,
        trick: "分別解出兩條不等式後取交集，特別留意嚴格小於「<」不含端點。",
        explain: "第一式：\\( 3x - 1 < 2x + 4 \\Rightarrow x < 5 \\)。第二式：\\( -2x \\le 6 \\Rightarrow x \\ge -3 \\)。交集為 \\( -3 \\le x < 5 \\)，最大整數為 4。"
    },
    {
        id: "ineq24", topic: "ineq", section: "A", diff: 2,
        lockOrder: true,
        q: "If \\( x \\) and \\( y \\) are non-zero real numbers such that \\( x > y \\), which of the following must be true?<br>I. \\( x^3 > y^3 \\)<br>II. \\( x^2 > y^2 \\)<br>III. \\( \\dfrac{1}{x} < \\dfrac{1}{y} \\)",
        opts: ["I and II only", "I and III only", "II and III only", "I only"],
        ans: 3,
        trick: "一正一負（例如 \\( x = 1,\\ y = -2 \\)）最容易戳破 II 和 III。",
        explain: "I：立方函數嚴格遞增，必成立。II：若 \\( x = 1,\\ y = -2 \\)，\\( x^2 = 1 < 4 = y^2 \\)，錯。III：若 \\( x = 1,\\ y = -2 \\)，\\( 1 > -\\frac{1}{2} \\)，錯。答案：I only。"
    },
    {
        id: "ineq25", topic: "ineq", section: "A", diff: 2,
        q: "Solve \\( 6 + x - x^2 \\ge 0 \\).",
        opts: ["\\( -2 \\le x \\le 3 \\)", "\\( x \\le -2 \\) or \\( x \\ge 3 \\)", "\\( -3 \\le x \\le 2 \\)", "\\( x \\le -3 \\) or \\( x \\ge 2 \\)"],
        ans: 0,
        trick: "先把 \\( x^2 \\) 係數變正（乘以 \\( -1 \\) 並反向），避免口訣用反。",
        explain: "兩邊乘以 \\( -1 \\) 得 \\( x^2 - x - 6 \\le 0 \\)，即 \\( (x - 3)(x + 2) \\le 0 \\)，故 \\( -2 \\le x \\le 3 \\)。"
    },
    {
        id: "ineq26", topic: "ineq", section: "A", diff: 2,
        q: "The figure shows the graph of \\( y = ax^2 + bx + c \\). Solve \\( ax^2 + bx + c > 0 \\).",
        svg: `<svg viewBox="0 0 280 220" width="280" height="220" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<line x1="20" y1="170" x2="265" y2="170" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="110" y1="210" x2="110" y2="15" stroke="#94a3b8" stroke-width="1.5"/>
<polyline fill="none" stroke="#56ccf2" stroke-width="2.5" points="47.5,218.75 53.75,193.4 60,170 66.25,148.4 72.5,128.75 78.75,110.9 85,95 91.25,80.9 97.5,68.75 103.75,58.4 110,50 116.25,43.4 122.5,38.75 128.75,35.9 135,35 141.25,35.9 147.5,38.75 153.75,43.4 160,50 166.25,58.4 172.5,68.75 178.75,80.9 185,95 191.25,110.9 197.5,128.75 203.75,148.4 210,170 216.25,193.4 222.5,218.75"/>
<circle cx="60" cy="170" r="3.5" fill="#ffd166"/>
<circle cx="210" cy="170" r="3.5" fill="#ffd166"/>
<text x="255" y="185" fill="#e2e8f0" font-size="13">x</text>
<text x="116" y="20" fill="#e2e8f0" font-size="13">y</text>
<text x="96" y="186" fill="#e2e8f0" font-size="12">O</text>
<text x="48" y="187" fill="#ffd166" font-size="12">-2</text>
<text x="206" y="187" fill="#ffd166" font-size="12">4</text>
<text x="142" y="26" fill="#e2e8f0" font-size="11">y = ax² + bx + c</text>
</svg>`,
        opts: ["\\( x < -2 \\) or \\( x > 4 \\)", "\\( -4 < x < 2 \\)", "\\( -2 < x < 4 \\)", "\\( x < 1 \\)"],
        ans: 2,
        trick: "直接看圖！\\( y > 0 \\) 就是拋物線位於 \\( x \\) 軸上方的部分。",
        explain: "從圖中可見拋物線與 \\( x \\) 軸交於 \\( (-2, 0) \\) 及 \\( (4, 0) \\)，且在 \\( -2 < x < 4 \\) 時圖像位於 \\( x \\) 軸上方（\\( y > 0 \\)）。"
    },
    {
        id: "ineq27", topic: "ineq", section: "A", diff: 2,
        q: "The figure shows the shaded region (including the boundary) representing the solution of a system of inequalities. Find the least value of \\( P = 3x + 4y \\) in the region.",
        svg: `<svg viewBox="0 0 280 240" width="280" height="240" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<polygon points="75,60 180,60 180,165 110,130" fill="#4ecca3" fill-opacity="0.3" stroke="#4ecca3" stroke-width="2"/>
<line x1="40" y1="215" x2="40" y2="15" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="25" y1="200" x2="260" y2="200" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="40" y1="60" x2="230" y2="60" stroke="#56ccf2" stroke-width="1.2" stroke-dasharray="4,3"/>
<line x1="180" y1="200" x2="180" y2="25" stroke="#56ccf2" stroke-width="1.2" stroke-dasharray="4,3"/>
<line x1="60" y1="30" x2="145" y2="200" stroke="#ffd166" stroke-width="1.2" stroke-dasharray="4,3"/>
<line x1="40" y1="95" x2="250" y2="200" stroke="#ff6b9d" stroke-width="1.2" stroke-dasharray="4,3"/>
<text x="248" y="216" fill="#e2e8f0" font-size="13">x</text>
<text x="48" y="20" fill="#e2e8f0" font-size="13">y</text>
<text x="24" y="216" fill="#e2e8f0" font-size="12">O</text>
<text x="58" y="50" fill="#e2e8f0" font-size="12">(1, 4)</text>
<text x="184" y="53" fill="#e2e8f0" font-size="12">(4, 4)</text>
<text x="186" y="168" fill="#e2e8f0" font-size="12">(4, 1)</text>
<text x="68" y="142" fill="#e2e8f0" font-size="12">(2, 2)</text>
</svg>`,
        opts: ["16", "14", "19", "28"],
        ans: 1,
        trick: "線性規劃的極值必在頂點取得，逐一將四個頂點代入 \\( P \\) 比較即可。",
        explain: "四個頂點代入 \\( P = 3x + 4y \\)：\\( (1,4) \\to 19 \\)，\\( (4,4) \\to 28 \\)，\\( (4,1) \\to 16 \\)，\\( (2,2) \\to 14 \\)。最小值為 14。"
    },
    {
        id: "ineq28", topic: "ineq", section: "A", diff: 2,
        q: "The length and the width of a rectangle are \\( (2x + 3)\\text{ cm} \\) and \\( (x - 1)\\text{ cm} \\) respectively. If the perimeter of the rectangle is at most \\( 34\\text{ cm} \\), find the range of values of \\( x \\).",
        opts: ["\\( x \\le 5 \\)", "\\( 1 \\le x \\le 5 \\)", "\\( -\\dfrac{3}{2} < x \\le 5 \\)", "\\( 1 < x \\le 5 \\)"],
        ans: 3,
        trick: "幾何題隱含條件：邊長必須大於 0！別漏了 \\( x - 1 > 0 \\)。",
        explain: "周界條件：\\( 2[(2x + 3) + (x - 1)] \\le 34 \\Rightarrow 3x + 2 \\le 17 \\Rightarrow x \\le 5 \\)。又闊度須為正數：\\( x - 1 > 0 \\Rightarrow x > 1 \\)。故 \\( 1 < x \\le 5 \\)。"
    },
    {
        id: "ineq29", topic: "ineq", section: "A", diff: 2,
        q: "If the solution of \\( ax^2 + bx + 12 > 0 \\) is \\( -2 < x < 3 \\), find the values of \\( a \\) and \\( b \\).",
        opts: ["\\( a = -2,\\ b = 2 \\)", "\\( a = 2,\\ b = -2 \\)", "\\( a = -2,\\ b = -2 \\)", "\\( a = 2,\\ b = 2 \\)"],
        ans: 0,
        trick: "「>0」的解是兩根之間，代表拋物線開口向下（\\( a < 0 \\)）！先寫 \\( (x+2)(x-3) < 0 \\) 再乘以 \\( -2 \\)。",
        explain: "由 \\( -2 < x < 3 \\) 得 \\( (x + 2)(x - 3) < 0 \\)，即 \\( x^2 - x - 6 < 0 \\)。兩邊同乘 \\( -2 \\) 得 \\( -2x^2 + 2x + 12 > 0 \\)，故 \\( a = -2,\\ b = 2 \\)。"
    },
    {
        id: "ineq30", topic: "ineq", section: "A", diff: 2,
        q: "The figure shows a shaded region (including the boundary). Which of the following systems of inequalities represents the shaded region?",
        svg: `<svg viewBox="0 0 280 230" width="280" height="230" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<polygon points="40,195 220,195 160,105 40,45" fill="#56ccf2" fill-opacity="0.3" stroke="#56ccf2" stroke-width="2"/>
<line x1="40" y1="210" x2="40" y2="15" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="25" y1="195" x2="265" y2="195" stroke="#94a3b8" stroke-width="1.5"/>
<text x="252" y="211" fill="#e2e8f0" font-size="13">x</text>
<text x="48" y="20" fill="#e2e8f0" font-size="13">y</text>
<text x="24" y="211" fill="#e2e8f0" font-size="12">O</text>
<text x="206" y="213" fill="#e2e8f0" font-size="12">(6, 0)</text>
<text x="165" y="103" fill="#e2e8f0" font-size="12">(4, 3)</text>
<text x="5" y="48" fill="#e2e8f0" font-size="12">(0, 5)</text>
</svg>`,
        opts: ["\\( x \\ge 0,\\ y \\ge 0,\\ 3x + 2y \\ge 18,\\ x + 2y \\le 10 \\)", "\\( x \\ge 0,\\ y \\ge 0,\\ 2x + 3y \\le 18,\\ 2x + y \\le 10 \\)", "\\( x \\ge 0,\\ y \\ge 0,\\ 3x + 2y \\le 18,\\ x + 2y \\le 10 \\)", "\\( x \\ge 0,\\ y \\ge 0,\\ 3x + 2y \\le 18,\\ x + 2y \\ge 10 \\)"],
        ans: 2,
        trick: "分別求兩條斜邊的直線方程，再代入區域內一點 \\( (1, 1) \\) 檢驗不等號方向。",
        explain: "過 \\( (6,0) \\) 與 \\( (4,3) \\) 的直線為 \\( 3x + 2y = 18 \\)；過 \\( (0,5) \\) 與 \\( (4,3) \\) 的直線為 \\( x + 2y = 10 \\)。代入 \\( (1,1) \\)：\\( 5 \\le 18 \\) 及 \\( 3 \\le 10 \\)，故選 C。"
    },
    {
        id: "ineq31", topic: "ineq", section: "A", diff: 2,
        q: "Solve \\( 4x^2 - 12x + 9 > 0 \\).",
        opts: ["All real numbers", "All real numbers except \\( \\dfrac{3}{2} \\)", "\\( x > \\dfrac{3}{2} \\)", "No real solutions"],
        ans: 1,
        trick: "先配方或因式分解成完全平方 \\( (2x - 3)^2 > 0 \\)，留意等號是否成立。",
        explain: "\\( 4x^2 - 12x + 9 = (2x - 3)^2 \\)。任何實數的平方都大於或等於 0，僅當 \\( x = \\frac{3}{2} \\) 時為 0，故解為除 \\( \\frac{3}{2} \\) 外的所有實數。"
    },
    {
        id: "ineq32", topic: "ineq", section: "A", diff: 2,
        q: "Find the range of values of \\( x \\) such that \\( 2x + 5 < x + 1 \\le 3x + 7 \\).",
        opts: ["\\( -4 < x \\le -3 \\)", "\\( x < -4 \\) or \\( x \\ge -3 \\)", "\\( x \\ge -3 \\)", "No real solutions"],
        ans: 3,
        trick: "拆成兩條不等式並取「交集」（必須同時成立），若無重疊區域則無實數解。",
        explain: "由 \\( 2x + 5 < x + 1 \\) 得 \\( x < -4 \\)；由 \\( x + 1 \\le 3x + 7 \\) 得 \\( x \\ge -3 \\)。兩者沒有交集，故無實數解。"
    },
    {
        id: "ineq33", topic: "ineq", section: "B", diff: 3,
        q: "If \\( x^2 + (k - 2)x + k + 1 > 0 \\) for all real numbers \\( x \\), find the range of values of \\( k \\).",
        opts: ["\\( 0 < k < 8 \\)", "\\( 0 \\le k \\le 8 \\)", "\\( k < 0 \\) or \\( k > 8 \\)", "\\( k > 8 \\)"],
        ans: 0,
        trick: "開口向上且恆大於 0，代表圖像與 \\( x \\) 軸無交點，即判別式 \\( \\Delta < 0 \\)（嚴格小於 0）。",
        explain: "\\( \\Delta = (k - 2)^2 - 4(1)(k + 1) < 0 \\Rightarrow k^2 - 8k < 0 \\Rightarrow k(k - 8) < 0 \\)，故 \\( 0 < k < 8 \\)。"
    },
    {
        id: "ineq34", topic: "ineq", section: "B", diff: 3,
        q: "The figure shows the shaded region (including the boundary) representing the solution of a system of inequalities. Find the least value of \\( P = 2x - 3y + 10 \\) in the region.",
        svg: `<svg viewBox="0 0 280 240" width="280" height="240" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<polygon points="63,154 175,182 147,42 63,70" fill="#ff6b9d" fill-opacity="0.3" stroke="#ff6b9d" stroke-width="2"/>
<line x1="35" y1="220" x2="35" y2="15" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="20" y1="210" x2="260" y2="210" stroke="#94a3b8" stroke-width="1.5"/>
<text x="248" y="226" fill="#e2e8f0" font-size="13">x</text>
<text x="43" y="20" fill="#e2e8f0" font-size="13">y</text>
<text x="20" y="226" fill="#e2e8f0" font-size="12">O</text>
<text x="22" y="158" fill="#e2e8f0" font-size="12">(1, 2)</text>
<text x="180" y="186" fill="#e2e8f0" font-size="12">(5, 1)</text>
<text x="152" y="42" fill="#e2e8f0" font-size="12">(4, 6)</text>
<text x="22" y="72" fill="#e2e8f0" font-size="12">(1, 5)</text>
</svg>`,
        opts: ["0", "6", "-3", "17"],
        ans: 2,
        trick: "注意目標函數中 \\( y \\) 的係數為負，並含常數項 \\( +10 \\)，直接代入四個頂點最穩陣。",
        explain: "四個頂點代入 \\( P = 2x - 3y + 10 \\)：\\( (1,2) \\to 6 \\)，\\( (5,1) \\to 17 \\)，\\( (4,6) \\to 0 \\)，\\( (1,5) \\to -3 \\)。最小值為 \\( -3 \\)。"
    },
    {
        id: "ineq35", topic: "ineq", section: "B", diff: 3,
        q: "Solve \\( \\dfrac{2x - 1}{x + 3} > 1 \\).",
        opts: ["\\( x > 4 \\)", "\\( x < -3 \\) or \\( x > 4 \\)", "\\( -3 < x < 4 \\)", "\\( x \\le -3 \\) or \\( x > 4 \\)"],
        ans: 1,
        trick: "切勿直接乘以 \\( x + 3 \\)（不知正負）！移項通分化成 \\( \\frac{x-4}{x+3} > 0 \\) 再解。",
        explain: "\\( \\frac{2x - 1}{x + 3} - 1 > 0 \\Rightarrow \\frac{x - 4}{x + 3} > 0 \\)，即 \\( (x - 4)(x + 3) > 0 \\) 且 \\( x \\ne -3 \\)，故 \\( x < -3 \\) 或 \\( x > 4 \\)。"
    },
    {
        id: "ineq36", topic: "ineq", section: "B", diff: 3,
        q: "If the quadratic equation \\( (k - 1)x^2 + 4x + k - 1 = 0 \\) has real roots, find the range of values of \\( k \\).",
        opts: ["\\( -1 \\le k \\le 3 \\)", "\\( -1 < k < 3 \\)", "\\( k \\le -1 \\) or \\( k \\ge 3 \\)", "\\( -1 \\le k \\le 3 \\) and \\( k \\ne 1 \\)"],
        ans: 3,
        trick: "題目寫明「quadratic equation（二次方程）」，因此 \\( x^2 \\) 係數 \\( k - 1 \\ne 0 \\)！",
        explain: "二次方程須滿足 \\( k - 1 \\ne 0 \\Rightarrow k \\ne 1 \\)。又實根條件為 \\( \\Delta = 16 - 4(k - 1)^2 \\ge 0 \\Rightarrow (k - 1)^2 \\le 4 \\Rightarrow -1 \\le k \\le 3 \\)。結合得 \\( -1 \\le k \\le 3 \\) 且 \\( k \\ne 1 \\)。"
    },
    {
        id: "ineq37", topic: "ineq", section: "B", diff: 3,
        q: "Find the number of integers satisfying both \\( x^2 - 3x - 10 \\le 0 \\) and \\( \\dfrac{x + 1}{2} > 1 \\).",
        opts: ["4", "3", "5", "6"],
        ans: 0,
        trick: "先分別解出兩條不等式再取交集，注意「>」不含 1。",
        explain: "\\( (x - 5)(x + 2) \\le 0 \\Rightarrow -2 \\le x \\le 5 \\)；\\( x + 1 > 2 \\Rightarrow x > 1 \\)。交集為 \\( 1 < x \\le 5 \\)，整數為 \\( 2, 3, 4, 5 \\)，共 4 個。"
    },
    {
        id: "ineq38", topic: "ineq", section: "B", diff: 3,
        q: "A bakery makes \\( x \\) chocolate cakes and \\( y \\) strawberry cakes each day. Each chocolate cake requires \\( 200\\text{ g} \\) of flour and \\( 100\\text{ g} \\) of sugar, while each strawberry cake requires \\( 150\\text{ g} \\) of flour and \\( 150\\text{ g} \\) of sugar. The bakery has at most \\( 3000\\text{ g} \\) of flour and \\( 2100\\text{ g} \\) of sugar available each day. If the profits on each chocolate cake and each strawberry cake are \\( \\$30 \\) and \\( \\$25 \\) respectively, find the maximum daily profit.",
        opts: ["\\$450", "\\$460", "\\$470", "\\$480"],
        ans: 2,
        trick: "先將兩條限制式約簡：\\( 4x + 3y \\le 60 \\) 與 \\( 2x + 3y \\le 42 \\)，相減即得交點！",
        explain: "限制式為 \\( x, y \\ge 0 \\)、\\( 4x + 3y \\le 60 \\)、\\( 2x + 3y \\le 42 \\)。可行域頂點為 \\( (0,0) \\)、\\( (15,0) \\)、\\( (9,8) \\)、\\( (0,14) \\)。目標函數 \\( P = 30x + 25y \\) 分別為 0、450、470、350，最大值為 \\( \\$470 \\)。"
    },
    {
        id: "ineq39", topic: "ineq", section: "B", diff: 3,
        lockOrder: true,
        q: "The figure shows a shaded region \\( R \\) (including the boundary) with vertices \\( (0, 2) \\), \\( (4, 0) \\), \\( (6, 3) \\) and \\( (2, 5) \\). Let \\( P = x + 3y \\), where \\( (x, y) \\) is a point in \\( R \\). Which of the following is/are true?<br>I. The greatest value of \\( P \\) is \\( 17 \\).<br>II. The least value of \\( P \\) is \\( 6 \\).<br>III. \\( P \\) can take the value \\( 10 \\) at infinitely many points in \\( R \\).",
        svg: `<svg viewBox="0 0 280 220" width="280" height="220" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<polygon points="40,130 160,190 220,100 100,40" fill="#ffd166" fill-opacity="0.28" stroke="#ffd166" stroke-width="2"/>
<line x1="40" y1="205" x2="40" y2="15" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="25" y1="190" x2="265" y2="190" stroke="#94a3b8" stroke-width="1.5"/>
<text x="252" y="206" fill="#e2e8f0" font-size="13">x</text>
<text x="48" y="20" fill="#e2e8f0" font-size="13">y</text>
<text x="24" y="206" fill="#e2e8f0" font-size="12">O</text>
<text x="4" y="134" fill="#e2e8f0" font-size="12">(0, 2)</text>
<text x="150" y="208" fill="#e2e8f0" font-size="12">(4, 0)</text>
<text x="225" y="104" fill="#e2e8f0" font-size="12">(6, 3)</text>
<text x="94" y="32" fill="#e2e8f0" font-size="12">(2, 5)</text>
</svg>`,
        opts: ["I only", "I and III only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "只要 \\( 10 \\) 嚴格介於 \\( P \\) 的最小值與最大值之間，等值線 \\( P = 10 \\) 必穿過區域內部，含無窮多點。",
        explain: "四頂點之 \\( P \\) 值為：\\( (0,2)\\to 6 \\)、\\( (4,0)\\to 4 \\)、\\( (6,3)\\to 15 \\)、\\( (2,5)\\to 17 \\)。故最大值為 17（I 對），最小值為 4（II 錯）。因 \\( 4 < 10 < 17 \\)，直線 \\( x + 3y = 10 \\) 穿過區域 \\( R \\) 形成一條線段，上有無窮多點（III 對）。"
    },
    {
        id: "ineq40", topic: "ineq", section: "B", diff: 3,
        q: "If \\( x \\) is a real number such that \\( x^2 - 6x + 5 < 0 \\) and \\( x^2 - 4x + 3 \\ge 0 \\), find the range of values of \\( x \\).",
        opts: ["\\( 1 < x \\le 3 \\)", "\\( 3 < x < 5 \\)", "\\( 1 \\le x < 5 \\)", "\\( 3 \\le x < 5 \\)"],
        ans: 3,
        trick: "分別因式分解並在數線上畫出交集，特別留意端點 3 是實心還是空心。",
        explain: "\\( (x - 1)(x - 5) < 0 \\Rightarrow 1 < x < 5 \\)；\\( (x - 1)(x - 3) \\ge 0 \\Rightarrow x \\le 1 \\) 或 \\( x \\ge 3 \\)。取交集得 \\( 3 \\le x < 5 \\)。"
    },
    {
        id: "ineq41", topic: "ineq", section: "B", diff: 3,
        q: "If \\( -2 < x \\le 4 \\) and \\( -3 \\le y < 1 \\), find the range of values of \\( 2x - y \\).",
        opts: ["\\( -5 < 2x - y \\le 11 \\)", "\\( -5 \\le 2x - y < 11 \\)", "\\( -1 < 2x - y \\le 7 \\)", "\\( -7 < 2x - y \\le 9 \\)"],
        ans: 0,
        trick: "求 \\( 2x - y \\) 的範圍，應先將 \\( y \\) 變號成 \\( -y \\) 的範圍再相加，切勿直接相減！",
        explain: "\\( -4 < 2x \\le 8 \\) 且 \\( -1 < -y \\le 3 \\)。兩式同向相加，得 \\( -5 < 2x - y \\le 11 \\)。"
    },
    {
        id: "ineq42", topic: "ineq", section: "B", diff: 3,
        q: "If \\( a < 0 \\), solve \\( x^2 - (a + 3)x + 3a > 0 \\).",
        opts: ["\\( a < x < 3 \\)", "\\( x < 3 \\) or \\( x > a \\)", "\\( x < a \\) or \\( x > 3 \\)", "\\( x < -3 \\) or \\( x > -a \\)"],
        ans: 2,
        trick: "十字相乘得 \\( (x - a)(x - 3) > 0 \\)，因 \\( a < 0 \\)，故較小根為 \\( a \\)、較大根為 \\( 3 \\)。",
        explain: "\\( (x - a)(x - 3) > 0 \\)，兩根為 \\( a \\) 與 \\( 3 \\)。由於 \\( a < 0 < 3 \\)，且開口向上「>0」取兩根之外，故 \\( x < a \\) 或 \\( x > 3 \\)。"
    },
    {
        id: "ineq43", topic: "ineq", section: "B", diff: 4,
        q: "The figure shows the shaded region (including the boundary) representing the solution of \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( 2x + y \\le 10 \\) and \\( x + 2y \\le 9 \\). If \\( x \\) and \\( y \\) are **integers**, find the greatest value of \\( P = 4x + 3y \\).",
        svg: `<svg viewBox="0 0 280 230" width="280" height="230" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<polygon points="40,195 190,195 150,115 40,60" fill="#56ccf2" fill-opacity="0.3" stroke="#56ccf2" stroke-width="2"/>
<line x1="40" y1="210" x2="40" y2="15" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="25" y1="195" x2="265" y2="195" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="122" y1="25" x2="200" y2="215" stroke="#ffd166" stroke-width="1.4"/>
<line x1="25" y1="52.5" x2="260" y2="170" stroke="#4ecca3" stroke-width="1.4"/>
<text x="252" y="211" fill="#e2e8f0" font-size="13">x</text>
<text x="48" y="20" fill="#e2e8f0" font-size="13">y</text>
<text x="24" y="211" fill="#e2e8f0" font-size="12">O</text>
<text x="178" y="212" fill="#e2e8f0" font-size="12">(5, 0)</text>
<text x="4" y="64" fill="#e2e8f0" font-size="11">(0, 4.5)</text>
<text x="128" y="34" fill="#ffd166" font-size="11">2x + y = 10</text>
<text x="195" y="132" fill="#4ecca3" font-size="11">x + 2y = 9</text>
</svg>`,
        opts: ["21", "22", "23", "25"],
        ans: 1,
        trick: "5** 必考整點優化！兩線交點 \\( (\\frac{11}{3}, \\frac{8}{3}) \\) 非整數，先算其 \\( P = 22\\frac{2}{3} \\)，再檢查附近的整數點是否可達 \\( P = 22 \\)。",
        explain: "聯立 \\( 2x + y = 10 \\) 與 \\( x + 2y = 9 \\) 得交點 \\( (\\frac{11}{3}, \\frac{8}{3}) \\)，此時 \\( P = \\frac{68}{3} = 22\\frac{2}{3} \\)。因 \\( x, y \\) 須為整數，\\( P \\) 必為整數且 \\( P \\le 22 \\)。檢驗附近整數點：\\( (4, 2) \\) 滿足 \\( 8+2\\le 10 \\) 及 \\( 4+4\\le 9 \\)，得 \\( P = 4(4) + 3(2) = 22 \\)。故最大值為 22。"
    },
    {
        id: "ineq44", topic: "ineq", section: "B", diff: 4,
        q: "The figure shows a shaded quadrilateral region \\( R \\) (including the boundary) with vertices \\( A(1, 2) \\), \\( B(4, 1) \\), \\( C(5, 4) \\) and \\( D(2, 5) \\). If \\( (x, y) \\) is a point in \\( R \\), find the greatest value of \\( \\dfrac{y + 1}{x + 1} \\).",
        svg: `<svg viewBox="0 0 280 230" width="280" height="230" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<polygon points="75,135 165,165 195,75 105,45" fill="#4ecca3" fill-opacity="0.3" stroke="#4ecca3" stroke-width="2"/>
<line x1="45" y1="210" x2="45" y2="15" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="25" y1="195" x2="260" y2="195" stroke="#94a3b8" stroke-width="1.5"/>
<text x="248" y="211" fill="#e2e8f0" font-size="13">x</text>
<text x="53" y="20" fill="#e2e8f0" font-size="13">y</text>
<text x="28" y="211" fill="#e2e8f0" font-size="12">O</text>
<text x="52" y="130" fill="#e2e8f0" font-size="11">A(1, 2)</text>
<text x="166" y="182" fill="#e2e8f0" font-size="11">B(4, 1)</text>
<text x="200" y="77" fill="#e2e8f0" font-size="11">C(5, 4)</text>
<text x="98" y="37" fill="#e2e8f0" font-size="11">D(2, 5)</text>
</svg>`,
        opts: ["\\( \\dfrac{2}{5} \\)", "\\( \\dfrac{5}{6} \\)", "\\( \\dfrac{3}{2} \\)", "\\( 2 \\)"],
        ans: 3,
        trick: "幾何意義秒殺：\\( \\frac{y+1}{x+1} = \\frac{y - (-1)}{x - (-1)} \\) 即點 \\( (-1, -1) \\) 與區域內一點 \\( (x, y) \\) 連線的斜率！",
        explain: "所求即定點 \\( P(-1, -1) \\) 連至 \\( R \\) 內一點的斜率，極值必在頂點取得。四頂點斜率分別為：\\( PA: \\frac{3}{2} \\)、\\( PB: \\frac{2}{5} \\)、\\( PC: \\frac{5}{6} \\)、\\( PD: \\frac{6}{3} = 2 \\)。故最大值為 2。"
    },
    {
        id: "ineq45", topic: "ineq", section: "B", diff: 4,
        q: "If the inequality \\( x^2 - (k + 3)x + 3k < 0 \\) has **exactly 3** integer solutions, find the range of values of \\( k \\).",
        opts: ["\\( -1 \\le k < 0 \\) or \\( 6 < k \\le 7 \\)", "\\( -1 < k \\le 0 \\) or \\( 6 \\le k < 7 \\)", "\\( 6 < k \\le 7 \\)", "\\( -1 < k < 0 \\) or \\( 6 < k < 7 \\)"],
        ans: 0,
        trick: "因式分解為 \\( (x - 3)(x - k) < 0 \\)，分 \\( k > 3 \\) 與 \\( k < 3 \\) 兩種情況討論，再用端點代入檢驗等號！",
        explain: "不等式即 \\( (x - 3)(x - k) < 0 \\)。若 \\( k > 3 \\)，解為 \\( 3 < x < k \\)，恰有 3 個整數解（4, 5, 6）故 \\( 6 < k \\le 7 \\)；若 \\( k < 3 \\)，解為 \\( k < x < 3 \\)，恰有 3 個整數解（0, 1, 2）故 \\( -1 \\le k < 0 \\)。合併得 \\( -1 \\le k < 0 \\) 或 \\( 6 < k \\le 7 \\)。"
    },
    {
        id: "ineq46", topic: "ineq", section: "B", diff: 4,
        q: "If \\( (a - 2)x^2 + 2(a - 2)x + 3 > 0 \\) holds for **all** real numbers \\( x \\), find the range of values of \\( a \\).",
        opts: ["\\( 2 < a < 5 \\)", "\\( 2 < a \\le 5 \\)", "\\( 2 \\le a < 5 \\)", "\\( a < 2 \\) or \\( a > 5 \\)"],
        ans: 2,
        trick: "題目沒說是「二次」不等式！先檢查 \\( a = 2 \\) 時是否恆成立（\\( 3 > 0 \\) 成立！）。",
        explain: "當 \\( a = 2 \\) 時，不等式化為 \\( 3 > 0 \\)，對所有實數 \\( x \\) 恆成立。當 \\( a \\ne 2 \\) 時，須滿足開口向上 \\( a - 2 > 0 \\) 及 \\( \\Delta = 4(a - 2)^2 - 12(a - 2) < 0 \\)，解得 \\( 2 < a < 5 \\)。合併得 \\( 2 \\le a < 5 \\)。"
    },
    {
        id: "ineq47", topic: "ineq", section: "B", diff: 4,
        q: "Solve \\( \\log_{\\frac{1}{2}}(x^2 - 2x - 3) > -2 \\).",
        opts: ["\\( 1 - 2\\sqrt{2} < x < 1 + 2\\sqrt{2} \\)", "\\( 1 - 2\\sqrt{2} < x < -1 \\) or \\( 3 < x < 1 + 2\\sqrt{2} \\)", "\\( x < -1 \\) or \\( x > 3 \\)", "\\( 3 < x < 1 + 2\\sqrt{2} \\)"],
        ans: 1,
        trick: "雙重陷阱：對數底數 \\( \\frac{1}{2} < 1 \\) 解不等式要反向，且真數必須 \\( > 0 \\)！",
        explain: "真數大於 0：\\( x^2 - 2x - 3 > 0 \\Rightarrow x < -1 \\) 或 \\( x > 3 \\)。又底數 \\( \\frac{1}{2} < 1 \\)，故 \\( x^2 - 2x - 3 < (\\frac{1}{2})^{-2} = 4 \\Rightarrow x^2 - 2x - 7 < 0 \\Rightarrow 1 - 2\\sqrt{2} < x < 1 + 2\\sqrt{2} \\)。兩者取交集得 \\( 1 - 2\\sqrt{2} < x < -1 \\) 或 \\( 3 < x < 1 + 2\\sqrt{2} \\)。"
    },
    {
        id: "ineq48", topic: "ineq", section: "B", diff: 4,
        q: "Consider the system of inequalities: \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( x + y \\le 6 \\) and \\( 2x - y \\le 6 \\). Let \\( R \\) be the region representing the solution of the system (including the boundary). If the greatest value of \\( P = kx + 3y \\) in \\( R \\) is \\( 18 \\), find the range of values of \\( k \\).",
        opts: ["\\( k = 3 \\)", "\\( k \\le 6 \\)", "\\( 0 \\le k \\le 3 \\)", "\\( k \\le 3 \\)"],
        ans: 3,
        trick: "頂點 \\( (0, 6) \\) 處 \\( P = 18 \\) 與 \\( k \\) 無關！只要其餘頂點的 \\( P \\) 值不超過 18，最大值即為 18（留意 \\( k \\) 可為負數）。",
        explain: "區域 \\( R \\) 的頂點為 \\( (0,0) \\)、\\( (3,0) \\)、\\( (4,2) \\) 及 \\( (0,6) \\)，對應 \\( P \\) 值為 \\( 0 \\)、\\( 3k \\)、\\( 4k + 6 \\) 及 \\( 18 \\)。要使最大值為 18，須同時滿足 \\( 3k \\le 18 \\) 與 \\( 4k + 6 \\le 18 \\)，即 \\( k \\le 6 \\) 且 \\( k \\le 3 \\)，故 \\( k \\le 3 \\)。"
    }
);
