// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：三角學（2D/3D 與三角方程）
DSE_MC_BANK.push(
    {
        id: "trig17", topic: "trig", section: "A", diff: 1,
        q: "Simplify \\( \\dfrac{\\sin\\theta}{\\tan\\theta} + \\cos\\theta \\).",
        opts: ["\\( 2\\cos\\theta \\)", "\\( 2\\sin\\theta \\)", "\\( 1 \\)", "\\( \\dfrac{1}{\\cos\\theta} \\)"],
        ans: 0,
        trick: "先將 \\( \\tan\\theta \\) 化為 \\( \\dfrac{\\sin\\theta}{\\cos\\theta} \\)，約去 \\( \\sin\\theta \\) 即可。",
        explain: "\\( \\dfrac{\\sin\\theta}{\\tan\\theta}+\\cos\\theta = \\dfrac{\\sin\\theta}{\\frac{\\sin\\theta}{\\cos\\theta}}+\\cos\\theta = \\cos\\theta+\\cos\\theta = 2\\cos\\theta \\)。答案：A。"
    },
    {
        id: "trig18", topic: "trig", section: "A", diff: 1,
        q: "In the figure, a ladder of length 15 m leans against a vertical wall. The foot of the ladder is 9 m away from the wall on horizontal ground. Find the angle of elevation of the top of the ladder from its foot, correct to the nearest degree.",
        svg: `<svg viewBox="0 0 240 175" width="240" height="175" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <line x1="60" y1="20" x2="60" y2="145" stroke="#94a3b8" stroke-width="2.5"/>
        <line x1="35" y1="145" x2="210" y2="145" stroke="#94a3b8" stroke-width="2.5"/>
        <rect x="60" y="133" width="12" height="12" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="60" y1="35" x2="175" y2="145" stroke="#56ccf2" stroke-width="3"/>
        <path d="M 148 145 A 27 27 0 0 1 156 127" fill="none" stroke="#ffd166" stroke-width="1.8"/>
        <text x="134" y="137" fill="#ffd166" font-size="12" font-style="italic">θ</text>
        <text x="122" y="82" fill="#4ecca3" font-size="12" font-weight="bold">15 m</text>
        <text x="108" y="162" fill="#4ecca3" font-size="12" font-weight="bold">9 m</text>
    </svg>`,
        opts: ["\\( 37^\\circ \\)", "\\( 53^\\circ \\)", "\\( 31^\\circ \\)", "\\( 59^\\circ \\)"],
        ans: 1,
        trick: "已知鄰邊（9 m）與斜邊（15 m），應使用 \\( \\cos\\theta = \\dfrac{9}{15} \\)，切勿誤用 sin 或 tan。",
        explain: "設仰角為 \\( \\theta \\)，則 \\( \\cos\\theta = \\dfrac{9}{15} = 0.6 \\Rightarrow \\theta \\approx 53.1^\\circ \\approx 53^\\circ \\)。答案：B。（\\( 37^\\circ \\) 是餘角；\\( 31^\\circ \\) 誤用 \\( \\tan^{-1}\\tfrac{9}{15} \\)。）"
    },
    {
        id: "trig19", topic: "trig", section: "A", diff: 1,
        q: "Solve \\( \\sqrt{3}\\tan x + 1 = 0 \\), where \\( 0^\\circ \\le x \\le 360^\\circ \\).",
        opts: ["\\( 30^\\circ \\) or \\( 210^\\circ \\)", "\\( 120^\\circ \\) or \\( 300^\\circ \\)", "\\( 150^\\circ \\) or \\( 330^\\circ \\)", "\\( 60^\\circ \\) or \\( 240^\\circ \\)"],
        ans: 2,
        trick: "\\( \\tan x = -\\dfrac{1}{\\sqrt{3}} \\) 為負 ⇒ 第二、四象限，參考角為 \\( 30^\\circ \\)。",
        explain: "\\( \\tan x = -\\dfrac{1}{\\sqrt{3}} \\)，參考角為 \\( 30^\\circ \\)。因 \\( \\tan x < 0 \\) 在第二、四象限，故 \\( x = 180^\\circ-30^\\circ = 150^\\circ \\) 或 \\( 360^\\circ-30^\\circ = 330^\\circ \\)。答案：C。"
    },
    {
        id: "trig20", topic: "trig", section: "A", diff: 1,
        q: "Find the exact value of \\( \\sin 60^\\circ \\cos 30^\\circ + \\tan 45^\\circ \\sin 30^\\circ \\).",
        opts: ["\\( \\dfrac{3}{4} \\)", "\\( \\dfrac{\\sqrt{3}+1}{2} \\)", "\\( 1 \\)", "\\( \\dfrac{5}{4} \\)"],
        ans: 3,
        trick: "熟記特別角：\\( \\sin 60^\\circ=\\cos 30^\\circ=\\dfrac{\\sqrt{3}}{2} \\)，\\( \\tan 45^\\circ=1 \\)，\\( \\sin 30^\\circ=\\dfrac{1}{2} \\)。",
        explain: "原式 \\( = \\left(\\dfrac{\\sqrt{3}}{2}\\right)\\left(\\dfrac{\\sqrt{3}}{2}\\right) + 1\\cdot\\dfrac{1}{2} = \\dfrac{3}{4} + \\dfrac{1}{2} = \\dfrac{5}{4} \\)。答案：D。"
    },
    {
        id: "trig21", topic: "trig", section: "A", diff: 1,
        q: "In the figure, the compass bearing of \\( Q \\) from \\( P \\) is \\( \\text{S}35^\\circ\\text{W} \\). Find the true bearing of \\( P \\) from \\( Q \\).",
        svg: `<svg viewBox="0 0 220 175" width="220" height="175" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <line x1="140" y1="25" x2="140" y2="120" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="140" y1="55" x2="78" y2="143" stroke="#56ccf2" stroke-width="2.5"/>
        <path d="M 140 82 A 27 27 0 0 1 124 77" fill="none" stroke="#ffd166" stroke-width="1.5"/>
        <text x="112" y="96" fill="#ffd166" font-size="11">35°</text>
        <text x="135" y="18" fill="#94a3b8" font-size="12" font-weight="bold">N</text>
        <text x="135" y="135" fill="#94a3b8" font-size="12" font-weight="bold">S</text>
        <text x="148" y="55" fill="#e2e8f0" font-size="13" font-weight="bold">P</text>
        <text x="64" y="152" fill="#e2e8f0" font-size="13" font-weight="bold">Q</text>
    </svg>`,
        opts: ["\\( 035^\\circ \\)", "\\( 055^\\circ \\)", "\\( 145^\\circ \\)", "\\( 215^\\circ \\)"],
        ans: 0,
        trick: "\\( Q \\) 在 \\( P \\) 的南偏西 \\( 35^\\circ \\)，即 \\( P \\) 在 \\( Q \\) 的北偏東 \\( 35^\\circ \\)，真方位角為 \\( 035^\\circ \\)。",
        explain: "由 \\( P \\) 測得 \\( Q \\) 的真方位角為 \\( 180^\\circ+35^\\circ=215^\\circ \\)，故由 \\( Q \\) 測得 \\( P \\) 的真方位角為 \\( 215^\\circ-180^\\circ=035^\\circ \\)。答案：A。"
    },
    {
        id: "trig22", topic: "trig", section: "A", diff: 1,
        q: "In \\( \\triangle ABC \\), \\( AB = 12\\text{ cm} \\), \\( \\angle ABC = 150^\\circ \\) and the area of \\( \\triangle ABC \\) is \\( 24\\text{ cm}^2 \\). Find \\( BC \\).",
        opts: ["4 cm", "8 cm", "\\( \\dfrac{8\\sqrt{3}}{3}\\text{ cm} \\)", "16 cm"],
        ans: 1,
        trick: "三角形面積公式 \\( \\dfrac{1}{2}ab\\sin C \\)，且 \\( \\sin 150^\\circ = \\sin 30^\\circ = \\dfrac{1}{2} \\)。",
        explain: "\\( \\dfrac{1}{2}(12)(BC)\\sin 150^\\circ = 24 \\Rightarrow 6(BC)\\left(\\dfrac{1}{2}\\right) = 24 \\Rightarrow 3\\cdot BC = 24 \\Rightarrow BC = 8\\text{ cm} \\)。答案：B。"
    },
    {
        id: "trig23", topic: "trig", section: "A", diff: 2,
        q: "If \\( \\sin\\theta = -\\dfrac{5}{13} \\) and \\( \\theta \\) lies in Quadrant III, find the value of \\( \\dfrac{\\cos\\theta}{\\tan\\theta} \\).",
        opts: ["\\( \\dfrac{144}{65} \\)", "\\( -\\dfrac{5}{13} \\)", "\\( -\\dfrac{144}{65} \\)", "\\( \\dfrac{65}{144} \\)"],
        ans: 2,
        trick: "第三象限中 sin 與 cos 均為負，tan 為正；用 5-12-13 直角三角形求值。",
        explain: "因 \\( \\theta \\) 在第三象限，\\( \\cos\\theta = -\\dfrac{12}{13} \\)，\\( \\tan\\theta = \\dfrac{-5/13}{-12/13} = \\dfrac{5}{12} \\)。故 \\( \\dfrac{\\cos\\theta}{\\tan\\theta} = \\dfrac{-12/13}{5/12} = -\\dfrac{144}{65} \\)。答案：C。"
    },
    {
        id: "trig24", topic: "trig", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{\\cos(90^\\circ+\\theta)\\tan(180^\\circ-\\theta)}{\\sin(360^\\circ-\\theta)} \\).",
        opts: ["\\( \\tan\\theta \\)", "\\( \\sin\\theta \\)", "\\( -\\cos\\theta \\)", "\\( -\\tan\\theta \\)"],
        ans: 3,
        trick: "先假設 \\( \\theta \\) 為銳角判斷象限正負，\\( 90^\\circ+\\theta \\) 需轉函數（cos 變 sin）。",
        explain: "\\( \\cos(90^\\circ+\\theta) = -\\sin\\theta \\)，\\( \\tan(180^\\circ-\\theta) = -\\tan\\theta \\)，\\( \\sin(360^\\circ-\\theta) = -\\sin\\theta \\)。原式 \\( = \\dfrac{(-\\sin\\theta)(-\\tan\\theta)}{-\\sin\\theta} = -\\tan\\theta \\)。答案：D。"
    },
    {
        id: "trig25", topic: "trig", section: "A", diff: 2,
        q: "Find the minimum value of \\( \\dfrac{12}{5 - 2\\cos^2\\theta} \\) for \\( 0^\\circ \\le \\theta \\le 360^\\circ \\).",
        opts: ["\\( \\dfrac{12}{5} \\)", "\\( 4 \\)", "\\( \\dfrac{12}{7} \\)", "\\( 2 \\)"],
        ans: 0,
        trick: "\\( 0 \\le \\cos^2\\theta \\le 1 \\)（平方不會是負數！）；要令正分數最小，分母需最大。",
        explain: "因 \\( 0 \\le \\cos^2\\theta \\le 1 \\)，分母 \\( 5 - 2\\cos^2\\theta \\) 的最大值在 \\( \\cos^2\\theta = 0 \\) 時取得，為 \\( 5 \\)。故原式最小值為 \\( \\dfrac{12}{5} \\)。答案：A。（\\( \\dfrac{12}{7} \\) 誤把 \\( \\cos^2\\theta \\) 取為 \\( -1 \\)；4 為最大值。）"
    },
    {
        id: "trig26", topic: "trig", section: "A", diff: 2,
        q: "Consider the function \\( y = 2 - 4\\cos 3x \\) for \\( 0^\\circ \\le x \\le 360^\\circ \\). Which of the following statements is/are true?<br>I. The maximum value of \\( y \\) is 6.<br>II. The period of the function is \\( 120^\\circ \\).<br>III. The graph passes through \\( (60^\\circ, -2) \\).",
        opts: ["I only", "I and II only", "II and III only", "I, II and III"],
        ans: 1, lockOrder: true,
        trick: "遇到負號 \\( -4\\cos 3x \\) 時，當 \\( \\cos 3x = -1 \\) 才取最大值；代點時別漏了負號。",
        explain: "I：\\( -1 \\le \\cos 3x \\le 1 \\)，最大值 \\( = 2 - 4(-1) = 6 \\)（正確）。II：週期 \\( = \\dfrac{360^\\circ}{3} = 120^\\circ \\)（正確）。III：當 \\( x = 60^\\circ \\) 時，\\( y = 2 - 4\\cos 180^\\circ = 2 - 4(-1) = 6 \\ne -2 \\)（錯誤）。答案：B。"
    },
    {
        id: "trig27", topic: "trig", section: "A", diff: 2,
        q: "In the figure, \\( ABCD \\) is a quadrilateral with \\( AB = 5\\text{ cm} \\), \\( BC = 6\\text{ cm} \\), \\( CD = 4\\text{ cm} \\), \\( DA = 7\\text{ cm} \\) and \\( \\angle ABC = 60^\\circ \\). Find \\( \\cos\\angle ADC \\).",
        svg: `<svg viewBox="0 0 240 175" width="240" height="175" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="55,140 165,140 185,40 40,65" fill="rgba(86,204,242,0.10)" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="40" y1="65" x2="165" y2="140" stroke="#ff6b9d" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="135" y="133" fill="#ffd166" font-size="11">60°</text>
        <text x="26" y="62" fill="#e2e8f0" font-size="13" font-weight="bold">A</text>
        <text x="44" y="156" fill="#e2e8f0" font-size="13" font-weight="bold">B</text>
        <text x="168" y="156" fill="#e2e8f0" font-size="13" font-weight="bold">C</text>
        <text x="188" y="38" fill="#e2e8f0" font-size="13" font-weight="bold">D</text>
        <text x="26" y="108" fill="#4ecca3" font-size="11">5 cm</text>
        <text x="102" y="156" fill="#4ecca3" font-size="11">6 cm</text>
        <text x="180" y="96" fill="#4ecca3" font-size="11">4 cm</text>
        <text x="108" y="44" fill="#4ecca3" font-size="11">7 cm</text>
    </svg>`,
        opts: ["\\( \\dfrac{1}{14} \\)", "\\( \\dfrac{15}{28} \\)", "\\( \\dfrac{17}{28} \\)", "\\( -\\dfrac{17}{28} \\)"],
        ans: 2,
        trick: "連接對角線 \\( AC \\)，先在 \\( \\triangle ABC \\) 用餘弦公式求 \\( AC^2 \\)，再在 \\( \\triangle ADC \\) 求 \\( \\cos\\angle ADC \\)。",
        explain: "在 \\( \\triangle ABC \\) 中，\\( AC^2 = 5^2+6^2-2(5)(6)\\cos 60^\\circ = 25+36-30 = 31 \\)。在 \\( \\triangle ADC \\) 中，\\( \\cos\\angle ADC = \\dfrac{4^2+7^2-31}{2(4)(7)} = \\dfrac{34}{56} = \\dfrac{17}{28} \\)。答案：C。"
    },
    {
        id: "trig28", topic: "trig", section: "A", diff: 2,
        q: "In the figure, \\( \\triangle PQR \\) has \\( \\angle P = 45^\\circ \\), \\( \\angle Q = 75^\\circ \\) and \\( PQ = 10\\text{ cm} \\). Find the area of \\( \\triangle PQR \\), correct to 3 significant figures.",
        svg: `<svg viewBox="0 0 240 165" width="240" height="165" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="35,135 195,135 152,35" fill="rgba(78,204,163,0.12)" stroke="#56ccf2" stroke-width="2.5"/>
        <text x="58" y="130" fill="#ffd166" font-size="11">45°</text>
        <text x="166" y="130" fill="#ffd166" font-size="11">75°</text>
        <text x="22" y="150" fill="#e2e8f0" font-size="13" font-weight="bold">P</text>
        <text x="198" y="150" fill="#e2e8f0" font-size="13" font-weight="bold">Q</text>
        <text x="148" y="28" fill="#e2e8f0" font-size="13" font-weight="bold">R</text>
        <text x="102" y="152" fill="#4ecca3" font-size="12">10 cm</text>
    </svg>`,
        opts: ["\\( 35.4\\text{ cm}^2 \\)", "\\( 43.3\\text{ cm}^2 \\)", "\\( 48.3\\text{ cm}^2 \\)", "\\( 39.4\\text{ cm}^2 \\)"],
        ans: 3,
        trick: "先求第三角 \\( \\angle R = 60^\\circ \\)，再用正弦公式求 \\( PR \\)，最後用 \\( \\dfrac{1}{2}PQ\\cdot PR\\sin 45^\\circ \\)。",
        explain: "\\( \\angle R = 180^\\circ-45^\\circ-75^\\circ = 60^\\circ \\)。由正弦公式，\\( PR = \\dfrac{10\\sin 75^\\circ}{\\sin 60^\\circ} \\approx 11.154\\text{ cm} \\)。面積 \\( = \\dfrac{1}{2}(10)(11.154)\\sin 45^\\circ \\approx 39.4\\text{ cm}^2 \\)。答案：D。"
    },
    {
        id: "trig29", topic: "trig", section: "A", diff: 2,
        q: "Town \\( B \\) is 24 km due east of Town \\( A \\). Town \\( C \\) is 10 km due north of Town \\( B \\). Find the true bearing of \\( A \\) from \\( C \\), correct to the nearest degree.",
        svg: `<svg viewBox="0 0 240 165" width="240" height="165" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <line x1="185" y1="15" x2="185" y2="65" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <polygon points="45,130 185,130 185,65" fill="rgba(86,204,242,0.10)" stroke="#56ccf2" stroke-width="2.5"/>
        <rect x="175" y="120" width="10" height="10" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <text x="180" y="13" fill="#94a3b8" font-size="11" font-weight="bold">N</text>
        <text x="32" y="144" fill="#e2e8f0" font-size="13" font-weight="bold">A</text>
        <text x="190" y="144" fill="#e2e8f0" font-size="13" font-weight="bold">B</text>
        <text x="191" y="68" fill="#e2e8f0" font-size="13" font-weight="bold">C</text>
        <text x="104" y="148" fill="#4ecca3" font-size="12">24 km</text>
        <text x="192" y="102" fill="#4ecca3" font-size="12">10 km</text>
    </svg>`,
        opts: ["\\( 247^\\circ \\)", "\\( 067^\\circ \\)", "\\( 203^\\circ \\)", "\\( 293^\\circ \\)"],
        ans: 0,
        trick: "「由 C 測得 A」：從 C 的正北順時針量度至 CA，等於 \\( 180^\\circ + \\angle BCA \\)。",
        explain: "在直角 \\( \\triangle ABC \\) 中，\\( \\tan\\angle BCA = \\dfrac{24}{10} = 2.4 \\Rightarrow \\angle BCA \\approx 67.4^\\circ \\)。因 B 在 C 的正南，A 在 C 的西南方，故真方位角 \\( = 180^\\circ + 67.4^\\circ \\approx 247^\\circ \\)。答案：A。（\\( 067^\\circ \\) 是由 A 測得 C。）"
    },
    {
        id: "trig30", topic: "trig", section: "A", diff: 2,
        q: "How many solutions does the equation \\( 2\\sin^2 x + 3\\sin x - 2 = 0 \\) have for \\( 0^\\circ \\le x \\le 360^\\circ \\)?",
        opts: ["1", "2", "3", "4"],
        ans: 1,
        trick: "因式分解後謹記檢查 \\( -1 \\le \\sin x \\le 1 \\)，超範圍的根必須捨去。",
        explain: "\\( (2\\sin x - 1)(\\sin x + 2) = 0 \\)。\\( \\sin x = \\dfrac{1}{2} \\) 有 2 個解（\\( 30^\\circ, 150^\\circ \\)）；\\( \\sin x = -2 \\) 無實解（捨去）。共 2 個解。答案：B。"
    },
    {
        id: "trig31", topic: "trig", section: "A", diff: 2,
        q: "Two vertical buildings \\( AB \\) and \\( CD \\) stand on horizontal ground, where \\( B \\) and \\( D \\) are on the ground and \\( BD = 30\\text{ m} \\). The height of \\( AB \\) is \\( 45\\text{ m} \\). From the top \\( A \\) of building \\( AB \\), the angle of depression of the top \\( C \\) of building \\( CD \\) is \\( 28^\\circ \\). Find the height of building \\( CD \\), correct to 3 significant figures.",
        svg: `<svg viewBox="0 0 250 175" width="250" height="175" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <line x1="25" y1="150" x2="225" y2="150" stroke="#94a3b8" stroke-width="2"/>
        <rect x="50" y="30" width="18" height="120" fill="rgba(86,204,242,0.15)" stroke="#56ccf2" stroke-width="2"/>
        <rect x="175" y="75" width="18" height="75" fill="rgba(78,204,163,0.15)" stroke="#4ecca3" stroke-width="2"/>
        <line x1="68" y1="30" x2="210" y2="30" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
        <line x1="68" y1="30" x2="175" y2="75" stroke="#ffd166" stroke-width="2"/>
        <path d="M 102 30 A 34 34 0 0 1 99 43" fill="none" stroke="#ffd166" stroke-width="1.5"/>
        <text x="106" y="45" fill="#ffd166" font-size="11">28°</text>
        <text x="46" y="24" fill="#e2e8f0" font-size="12" font-weight="bold">A</text>
        <text x="46" y="165" fill="#e2e8f0" font-size="12" font-weight="bold">B</text>
        <text x="172" y="69" fill="#e2e8f0" font-size="12" font-weight="bold">C</text>
        <text x="172" y="165" fill="#e2e8f0" font-size="12" font-weight="bold">D</text>
        <text x="18" y="96" fill="#56ccf2" font-size="11">45 m</text>
        <text x="106" y="165" fill="#4ecca3" font-size="11">30 m</text>
    </svg>`,
        opts: ["16.0 m", "61.0 m", "29.0 m", "23.9 m"],
        ans: 2,
        trick: "\\( 30\\tan 28^\\circ \\) 只是兩座樓的高度差，要用 45 m 減去它。",
        explain: "兩樓高度差 \\( = 30\\tan 28^\\circ \\approx 15.95\\text{ m} \\)，故 \\( CD = 45 - 15.95 \\approx 29.0\\text{ m} \\)。答案：C。（16.0 m 只是高度差；61.0 m 誤用加法。）"
    },
    {
        id: "trig32", topic: "trig", section: "A", diff: 2,
        q: "The figure shows a cube \\( ABCDEFGH \\) of side \\( 6\\text{ cm} \\), with horizontal base \\( ABCD \\). Find the angle between the line \\( AG \\) and the vertical plane \\( BCGF \\), correct to the nearest \\( 0.1^\\circ \\).",
        svg: `<svg viewBox="0 0 260 190" width="260" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="165,155 215,120 215,40 165,75" fill="rgba(78,204,163,0.12)" stroke="none"/>
        <polygon points="65,155 165,155 165,75 65,75" fill="none" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="165" y1="155" x2="215" y2="120" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="165" y1="75" x2="215" y2="40" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="65" y1="75" x2="115" y2="40" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="115" y1="40" x2="215" y2="40" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="215" y1="120" x2="215" y2="40" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="65" y1="155" x2="115" y2="120" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="115" y1="120" x2="215" y2="120" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="115" y1="120" x2="115" y2="40" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="65" y1="155" x2="215" y2="40" stroke="#ffd166" stroke-width="2"/>
        <line x1="165" y1="155" x2="215" y2="40" stroke="#ff6b9d" stroke-width="1.6" stroke-dasharray="3 3"/>
        <text x="52" y="168" fill="#e2e8f0" font-size="12" font-weight="bold">A</text>
        <text x="166" y="170" fill="#e2e8f0" font-size="12" font-weight="bold">B</text>
        <text x="220" y="125" fill="#e2e8f0" font-size="12" font-weight="bold">C</text>
        <text x="103" y="132" fill="#e2e8f0" font-size="12" font-weight="bold">D</text>
        <text x="52" y="74" fill="#e2e8f0" font-size="12" font-weight="bold">E</text>
        <text x="167" y="72" fill="#e2e8f0" font-size="12" font-weight="bold">F</text>
        <text x="220" y="42" fill="#e2e8f0" font-size="12" font-weight="bold">G</text>
        <text x="106" y="34" fill="#e2e8f0" font-size="12" font-weight="bold">H</text>
        <text x="106" y="172" fill="#4ecca3" font-size="11">6 cm</text>
    </svg>`,
        opts: ["\\( 45.0^\\circ \\)", "\\( 54.7^\\circ \\)", "\\( 30.0^\\circ \\)", "\\( 35.3^\\circ \\)"],
        ans: 3,
        trick: "線 \\( AG \\) 與平面 \\( BCGF \\) 的夾角：垂線為 \\( AB \\)（\\( \\perp \\) 平面 \\( BCGF \\)），故投影為 \\( BG \\)，所求為 \\( \\angle AGB \\)。",
        explain: "因 \\( AB \\perp \\text{平面 } BCGF \\)，\\( AG \\) 在平面 \\( BCGF \\) 上的投影為 \\( BG \\)。\\( BG = \\sqrt{6^2+6^2} = 6\\sqrt{2}\\text{ cm} \\)，故 \\( \\tan\\angle AGB = \\dfrac{6}{6\\sqrt{2}} = \\dfrac{1}{\\sqrt{2}} \\Rightarrow \\angle AGB \\approx 35.3^\\circ \\)。答案：D。"
    },
    {
        id: "trig33", topic: "trig", section: "B", diff: 3,
        q: "The figure shows a right triangular prism \\( ABCDEF \\) resting on a horizontal rectangular base \\( BCFE \\), where \\( \\angle ABC = \\angle DEF = 90^\\circ \\), \\( AB = 5\\text{ cm} \\), \\( BC = 12\\text{ cm} \\) and \\( BE = 8\\text{ cm} \\). Find \\( \\tan\\theta \\), where \\( \\theta \\) is the angle between the line \\( AF \\) and the base \\( BCFE \\).",
        svg: `<svg viewBox="0 0 260 180" width="260" height="180" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="50,145 160,145 215,105 105,105" fill="rgba(78,204,163,0.10)" stroke="none"/>
        <line x1="50" y1="145" x2="160" y2="145" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="160" y1="145" x2="215" y2="105" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="50" y1="145" x2="50" y2="65" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="50" y1="65" x2="160" y2="145" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="50" y1="65" x2="105" y2="25" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="105" y1="25" x2="215" y2="105" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="50" y1="145" x2="105" y2="105" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="105" y1="105" x2="215" y2="105" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="105" y1="105" x2="105" y2="25" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="50" y1="65" x2="215" y2="105" stroke="#ffd166" stroke-width="2"/>
        <line x1="50" y1="145" x2="215" y2="105" stroke="#ff6b9d" stroke-width="1.6" stroke-dasharray="3 3"/>
        <text x="36" y="66" fill="#e2e8f0" font-size="12" font-weight="bold">A</text>
        <text x="36" y="156" fill="#e2e8f0" font-size="12" font-weight="bold">B</text>
        <text x="162" y="160" fill="#e2e8f0" font-size="12" font-weight="bold">C</text>
        <text x="102" y="18" fill="#e2e8f0" font-size="12" font-weight="bold">D</text>
        <text x="90" y="114" fill="#e2e8f0" font-size="12" font-weight="bold">E</text>
        <text x="220" y="110" fill="#e2e8f0" font-size="12" font-weight="bold">F</text>
        <text x="16" y="108" fill="#4ecca3" font-size="11">5 cm</text>
        <text x="96" y="162" fill="#4ecca3" font-size="11">12 cm</text>
        <text x="195" y="135" fill="#4ecca3" font-size="11">8 cm</text>
    </svg>`,
        opts: ["\\( \\dfrac{5\\sqrt{13}}{52} \\)", "\\( \\dfrac{5}{12} \\)", "\\( \\dfrac{5}{8} \\)", "\\( \\dfrac{4\\sqrt{13}}{5} \\)"],
        ans: 0,
        trick: "\\( AB \\perp \\text{底面 } BCFE \\)，所以 \\( AF \\) 在底面的投影是對角線 \\( BF \\)，不是 \\( BC \\) 或 \\( BE \\)。",
        explain: "\\( \\theta = \\angle AFB \\)。在長方形 \\( BCFE \\) 中，\\( BF = \\sqrt{12^2+8^2} = \\sqrt{208} = 4\\sqrt{13}\\text{ cm} \\)。故 \\( \\tan\\theta = \\dfrac{AB}{BF} = \\dfrac{5}{4\\sqrt{13}} = \\dfrac{5\\sqrt{13}}{52} \\)。答案：A。"
    },
    {
        id: "trig34", topic: "trig", section: "B", diff: 3,
        q: "Solve \\( 2\\tan x \\sin x = 3 \\) for \\( 0^\\circ \\le x \\le 360^\\circ \\).",
        opts: ["\\( 30^\\circ \\) or \\( 150^\\circ \\)", "\\( 60^\\circ \\) or \\( 300^\\circ \\)", "\\( 60^\\circ \\), \\( 120^\\circ \\), \\( 240^\\circ \\) or \\( 300^\\circ \\)", "\\( 120^\\circ \\) or \\( 240^\\circ \\)"],
        ans: 1,
        trick: "將 \\( \\tan x \\) 寫成 \\( \\dfrac{\\sin x}{\\cos x} \\)，再把 \\( \\sin^2 x \\) 換成 \\( 1 - \\cos^2 x \\) 化為 \\( \\cos x \\) 的二次方程。",
        explain: "\\( 2\\cdot\\dfrac{\\sin^2 x}{\\cos x} = 3 \\Rightarrow 2(1-\\cos^2 x) = 3\\cos x \\Rightarrow 2\\cos^2 x + 3\\cos x - 2 = 0 \\Rightarrow (2\\cos x - 1)(\\cos x + 2) = 0 \\)。\\( \\cos x = -2 \\) 捨去；\\( \\cos x = \\dfrac{1}{2} \\Rightarrow x = 60^\\circ \\) 或 \\( 300^\\circ \\)。答案：B。"
    },
    {
        id: "trig35", topic: "trig", section: "B", diff: 3,
        q: "A vertical flagpole \\( TF \\) stands on horizontal ground at \\( F \\). From a point \\( A \\) due south of \\( F \\), the angle of elevation of \\( T \\) is \\( 45^\\circ \\). From a point \\( B \\) on a bearing of \\( 120^\\circ \\) from \\( F \\), the angle of elevation of \\( T \\) is \\( 30^\\circ \\). If \\( AB = 21\\text{ m} \\), find the height of the flagpole, correct to 3 significant figures.",
        opts: ["8.77 m", "10.5 m", "13.9 m", "24.2 m"],
        ans: 2,
        trick: "在水平面 \\( \\triangle AFB \\) 中，\\( A \\) 在 \\( 180^\\circ \\) 而 \\( B \\) 在 \\( 120^\\circ \\)，夾角 \\( \\angle AFB = 60^\\circ \\)，再用餘弦公式。",
        explain: "設高為 \\( h \\)，則 \\( FA = h \\)，\\( FB = \\dfrac{h}{\\tan 30^\\circ} = \\sqrt{3}h \\)。因 \\( \\angle AFB = 180^\\circ - 120^\\circ = 60^\\circ \\)，由餘弦公式：\\( 21^2 = h^2 + 3h^2 - 2(h)(\\sqrt{3}h)\\cos 60^\\circ = (4-\\sqrt{3})h^2 \\)，\\( h = \\sqrt{\\dfrac{441}{4-\\sqrt{3}}} \\approx 13.9\\text{ m} \\)。答案：C。（8.77 m 誤取 \\( \\angle AFB = 120^\\circ \\)。）"
    },
    {
        id: "trig36", topic: "trig", section: "B", diff: 3,
        q: "Find the sum of all the solutions of \\( 2\\sin^2 x - \\sin x - 1 = 0 \\) for \\( 0^\\circ \\le x \\le 360^\\circ \\).",
        opts: ["\\( 450^\\circ \\)", "\\( 540^\\circ \\)", "\\( 720^\\circ \\)", "\\( 630^\\circ \\)"],
        ans: 3,
        trick: "\\( \\sin x = 1 \\) 在 \\( 0^\\circ \\le x \\le 360^\\circ \\) 內只有 \\( 90^\\circ \\) 一個解，別誤以為有兩個解。",
        explain: "\\( (2\\sin x + 1)(\\sin x - 1) = 0 \\)。\\( \\sin x = -\\dfrac{1}{2} \\)：\\( x = 210^\\circ, 330^\\circ \\)；\\( \\sin x = 1 \\)：\\( x = 90^\\circ \\)。總和 \\( = 210^\\circ + 330^\\circ + 90^\\circ = 630^\\circ \\)。答案：D。"
    },
    {
        id: "trig37", topic: "trig", section: "B", diff: 3,
        q: "In \\( \\triangle ABC \\), \\( AB = 12\\text{ cm} \\), \\( \\angle BAC = 30^\\circ \\) and \\( BC = k\\text{ cm} \\). If two distinct triangles \\( ABC \\) can be formed, which of the following is a possible value of \\( k \\)?",
        opts: ["9", "6", "12", "5"],
        ans: 0,
        trick: "兩解條件（模糊情況）：\\( AB\\sin A < BC < AB \\)，即 \\( 6 < k < 12 \\)。",
        explain: "由 \\( B \\) 向 \\( AC \\) 作垂線，高 \\( h = 12\\sin 30^\\circ = 6\\text{ cm} \\)。要形成兩個不同三角形，需 \\( 6 < k < 12 \\)，選項中只有 9 符合。答案：A。（\\( k=6 \\) 或 \\( 12 \\) 各只有 1 個；\\( k=5 \\) 無解。）"
    },
    {
        id: "trig38", topic: "trig", section: "B", diff: 3,
        q: "The figure shows a rectangular block \\( ABCDEFGH \\) with a horizontal base \\( ABCD \\). It is given that \\( AB = 8\\text{ cm} \\), \\( BC = 6\\text{ cm} \\) and \\( CG = 6\\text{ cm} \\). Find \\( \\tan\\theta \\), where \\( \\theta \\) is the angle between the plane \\( BDG \\) and the base \\( ABCD \\).",
        svg: `<svg viewBox="0 0 270 190" width="270" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="175,155 110,120 220,40" fill="rgba(255,209,102,0.14)" stroke="#ffd166" stroke-width="2"/>
        <polygon points="60,155 175,155 175,75 60,75" fill="none" stroke="#56ccf2" stroke-width="2"/>
        <line x1="175" y1="155" x2="220" y2="120" stroke="#56ccf2" stroke-width="2"/>
        <line x1="175" y1="75" x2="220" y2="40" stroke="#56ccf2" stroke-width="2"/>
        <line x1="60" y1="75" x2="105" y2="40" stroke="#56ccf2" stroke-width="2"/>
        <line x1="105" y1="40" x2="220" y2="40" stroke="#56ccf2" stroke-width="2"/>
        <line x1="220" y1="120" x2="220" y2="40" stroke="#56ccf2" stroke-width="2"/>
        <line x1="60" y1="155" x2="105" y2="120" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="105" y1="120" x2="220" y2="120" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="105" y1="120" x2="105" y2="40" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="220" y1="120" x2="152" y2="143" stroke="#ff6b9d" stroke-width="1.5" stroke-dasharray="3 3"/>
        <line x1="220" y1="40" x2="152" y2="143" stroke="#ff6b9d" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="46" y="168" fill="#e2e8f0" font-size="12" font-weight="bold">A</text>
        <text x="176" y="170" fill="#e2e8f0" font-size="12" font-weight="bold">B</text>
        <text x="225" y="125" fill="#e2e8f0" font-size="12" font-weight="bold">C</text>
        <text x="95" y="132" fill="#e2e8f0" font-size="12" font-weight="bold">D</text>
        <text x="46" y="74" fill="#e2e8f0" font-size="12" font-weight="bold">E</text>
        <text x="177" y="72" fill="#e2e8f0" font-size="12" font-weight="bold">F</text>
        <text x="225" y="42" fill="#e2e8f0" font-size="12" font-weight="bold">G</text>
        <text x="96" y="34" fill="#e2e8f0" font-size="12" font-weight="bold">H</text>
        <text x="110" y="172" fill="#4ecca3" font-size="11">8 cm</text>
        <text x="202" y="148" fill="#4ecca3" font-size="11">6 cm</text>
        <text x="226" y="85" fill="#4ecca3" font-size="11">6 cm</text>
    </svg>`,
        opts: ["\\( \\dfrac{3}{4} \\)", "\\( \\dfrac{5}{4} \\)", "\\( 1 \\)", "\\( \\dfrac{4}{5} \\)"],
        ans: 1,
        trick: "兩面交線為 \\( BD \\)；由 \\( C \\) 向 \\( BD \\) 作垂線 \\( CH \\)，則所求角為 \\( \\angle GHC \\)。用面積法求 \\( CH \\) 最快！",
        explain: "設 \\( H \\) 在 \\( BD \\) 上且 \\( CH \\perp BD \\)，因 \\( GC \\perp \\text{底面} \\)，故 \\( GH \\perp BD \\)，所求為 \\( \\angle GHC \\)。\\( BD = \\sqrt{8^2+6^2} = 10 \\)，由面積法 \\( CH = \\dfrac{6\\times 8}{10} = 4.8\\text{ cm} \\)，故 \\( \\tan\\theta = \\dfrac{6}{4.8} = \\dfrac{5}{4} \\)。答案：B。"
    },
    {
        id: "trig39", topic: "trig", section: "B", diff: 3,
        q: "In the figure, \\( ABCD \\) is a cyclic quadrilateral with \\( AB = 5\\text{ cm} \\), \\( BC = 8\\text{ cm} \\), \\( CD = 6\\text{ cm} \\) and \\( DA = 7\\text{ cm} \\). Find \\( \\cos\\angle ABC \\).",
        svg: `<svg viewBox="0 0 220 190" width="220" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <circle cx="110" cy="95" r="70" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
        <polygon points="48,63 72,154 176,118 148,36" fill="rgba(86,204,242,0.10)" stroke="#56ccf2" stroke-width="2.2"/>
        <text x="34" y="60" fill="#e2e8f0" font-size="12" font-weight="bold">A</text>
        <text x="64" y="170" fill="#e2e8f0" font-size="12" font-weight="bold">B</text>
        <text x="180" y="124" fill="#e2e8f0" font-size="12" font-weight="bold">C</text>
        <text x="152" y="32" fill="#e2e8f0" font-size="12" font-weight="bold">D</text>
        <text x="35" y="114" fill="#4ecca3" font-size="11">5 cm</text>
        <text x="128" y="152" fill="#4ecca3" font-size="11">8 cm</text>
        <text x="172" y="75" fill="#4ecca3" font-size="11">6 cm</text>
        <text x="95" y="42" fill="#4ecca3" font-size="11">7 cm</text>
    </svg>`,
        opts: ["\\( -\\dfrac{1}{41} \\)", "\\( \\dfrac{1}{4} \\)", "\\( \\dfrac{1}{41} \\)", "\\( \\dfrac{87}{164} \\)"],
        ans: 2,
        trick: "圓內接四邊形對角互補：\\( \\cos\\angle ADC = -\\cos\\angle ABC \\)，在兩個三角形中分別用餘弦公式列 \\( AC^2 \\)。",
        explain: "\\( AC^2 = 5^2+8^2-2(5)(8)\\cos\\angle ABC = 89-80\\cos\\angle ABC \\)；又 \\( AC^2 = 6^2+7^2-2(6)(7)\\cos(180^\\circ-\\angle ABC) = 85+84\\cos\\angle ABC \\)。聯立得 \\( 164\\cos\\angle ABC = 4 \\Rightarrow \\cos\\angle ABC = \\dfrac{1}{41} \\)。答案：C。"
    },
    {
        id: "trig40", topic: "trig", section: "B", diff: 3,
        q: "A triangular piece of paper \\( ABC \\) has \\( AB = 10\\text{ cm} \\), \\( AC = 10\\text{ cm} \\) and \\( \\angle BAC = 120^\\circ \\). It is folded along the altitude \\( AD \\) (where \\( D \\) lies on \\( BC \\)) such that the planes \\( ABD \\) and \\( ACD \\) are perpendicular to each other. Find \\( BC \\) after folding, correct to 3 significant figures.",
        opts: ["17.3 cm", "14.1 cm", "8.66 cm", "12.2 cm"],
        ans: 3,
        trick: "\\( BD \\perp AD \\) 且 \\( CD \\perp AD \\)，故摺疊後 \\( \\angle BDC = 90^\\circ \\) 為兩平面夾角。",
        explain: "摺前 \\( \\angle BAD = 60^\\circ \\)，故 \\( BD = CD = 10\\sin 60^\\circ = 5\\sqrt{3}\\text{ cm} \\)。摺成直二面角後 \\( \\angle BDC = 90^\\circ \\)，所以 \\( BC = \\sqrt{(5\\sqrt{3})^2 + (5\\sqrt{3})^2} = \\sqrt{150} \\approx 12.2\\text{ cm} \\)。答案：D。"
    },
    {
        id: "trig41", topic: "trig", section: "B", diff: 3,
        q: "For \\( 0^\\circ \\le x \\le 360^\\circ \\), how many points of intersection are there between the graphs of \\( y = 2\\sin x \\) and \\( y = 1 - \\cos^2 x \\)?",
        opts: ["3", "2", "4", "1"],
        ans: 0,
        trick: "將 \\( 1 - \\cos^2 x \\) 化為 \\( \\sin^2 x \\) 解方程；注意區間端點 \\( 0^\\circ \\) 和 \\( 360^\\circ \\) 均包含在內。",
        explain: "\\( 2\\sin x = \\sin^2 x \\Rightarrow \\sin x(\\sin x - 2) = 0 \\)。\\( \\sin x = 2 \\) 無解；\\( \\sin x = 0 \\) 在 \\( 0^\\circ \\le x \\le 360^\\circ \\) 內有 \\( x = 0^\\circ, 180^\\circ, 360^\\circ \\)，共 3 個交點。答案：A。"
    },
    {
        id: "trig42", topic: "trig", section: "B", diff: 3,
        q: "A vertical tower \\( TP \\) of height \\( 20\\text{ m} \\) stands on horizontal ground at \\( P \\). \\( A \\) and \\( B \\) are two points on a straight horizontal road such that \\( PA = 30\\text{ m} \\), \\( PB = 40\\text{ m} \\) and \\( \\angle APB = 90^\\circ \\). A car travels along the road from \\( A \\) to \\( B \\). Find the greatest angle of elevation of \\( T \\) from the car, correct to the nearest \\( 0.1^\\circ \\).",
        opts: ["\\( 33.7^\\circ \\)", "\\( 39.8^\\circ \\)", "\\( 26.6^\\circ \\)", "\\( 21.8^\\circ \\)"],
        ans: 1,
        trick: "仰角最大 ⇔ 車與 \\( P \\) 的水平距離最短（即 \\( P \\) 到 \\( AB \\) 的垂直距離）。",
        explain: "在直角 \\( \\triangle APB \\) 中，\\( AB = \\sqrt{30^2+40^2} = 50\\text{ m} \\)。\\( P \\) 到 \\( AB \\) 的最短距離 \\( d = \\dfrac{30\\times 40}{50} = 24\\text{ m} \\)。最大仰角 \\( = \\tan^{-1}\\dfrac{20}{24} \\approx 39.8^\\circ \\)。答案：B。"
    },
    {
        id: "trig43", topic: "trig", section: "B", diff: 4,
        q: "In the figure, \\( V\\text{-}ABC \\) is a tetrahedron where \\( \\triangle ABC \\) is an equilateral triangle of side \\( 12\\text{ cm} \\) and \\( VA = VB = VC = 10\\text{ cm} \\). Find the cosine of the angle between the planes \\( VAB \\) and \\( VBC \\).",
        svg: `<svg viewBox="0 0 250 185" width="250" height="185" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="50,145 160,155 210,115" fill="rgba(78,204,163,0.10)" stroke="none"/>
        <line x1="50" y1="145" x2="160" y2="155" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="160" y1="155" x2="210" y2="115" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="50" y1="145" x2="210" y2="115" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="130" y1="25" x2="50" y2="145" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="130" y1="25" x2="160" y2="155" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="130" y1="25" x2="210" y2="115" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="50" y1="145" x2="145" y2="90" stroke="#ffd166" stroke-width="1.8"/>
        <line x1="210" y1="115" x2="145" y2="90" stroke="#ffd166" stroke-width="1.8"/>
        <text x="126" y="18" fill="#e2e8f0" font-size="13" font-weight="bold">V</text>
        <text x="36" y="156" fill="#e2e8f0" font-size="13" font-weight="bold">A</text>
        <text x="158" y="172" fill="#e2e8f0" font-size="13" font-weight="bold">B</text>
        <text x="214" y="120" fill="#e2e8f0" font-size="13" font-weight="bold">C</text>
        <text x="148" y="88" fill="#ffd166" font-size="12" font-weight="bold">M</text>
        <text x="86" y="164" fill="#4ecca3" font-size="11">12 cm</text>
        <text x="64" y="80" fill="#4ecca3" font-size="11">10 cm</text>
    </svg>`,
        opts: ["\\( \\dfrac{1}{3} \\)", "\\( \\dfrac{7}{16} \\)", "\\( \\dfrac{7}{32} \\)", "\\( \\dfrac{1}{2} \\)"],
        ans: 2,
        trick: "🔥5** 魔王題：\\( \\triangle VAB \\cong \\triangle VCB \\)，從 \\( A \\) 與 \\( C \\) 向公共稜 \\( VB \\) 作垂線必交於同一點 \\( M \\)，用等積法求 \\( AM \\) 再在 \\( \\triangle AMC \\) 用餘弦公式。",
        explain: "設 \\( M \\) 在 \\( VB \\) 上使 \\( AM \\perp VB \\)，由對稱性 \\( CM \\perp VB \\)，所求為 \\( \\angle AMC \\)。在等腰 \\( \\triangle VAB \\) 中，底 \\( AB=12 \\) 上的高為 \\( \\sqrt{10^2-6^2}=8 \\)，面積 \\( =48 \\)。故 \\( \\dfrac{1}{2}(10)(AM)=48 \\Rightarrow AM=CM=9.6 \\)。在 \\( \\triangle AMC \\) 中，\\( \\cos\\angle AMC = \\dfrac{9.6^2+9.6^2-12^2}{2(9.6)^2} = 1 - \\dfrac{(5/4)^2}{2} = \\dfrac{7}{32} \\)。答案：C。"
    },
    {
        id: "trig44", topic: "trig", section: "B", diff: 4,
        q: "A vertical lighthouse \\( TH \\) of height \\( 20\\text{ m} \\) stands on a small island at \\( H \\). A ship sails along a straight course from \\( A \\) to \\( B \\). At \\( A \\), the ship is due west of \\( H \\) and the angle of elevation of \\( T \\) is \\( 30^\\circ \\). At \\( B \\), the ship is on a bearing of \\( 150^\\circ \\) from \\( H \\) and the angle of elevation of \\( T \\) is \\( 60^\\circ \\). Find the greatest angle of elevation of \\( T \\) from the ship as it sails from \\( A \\) to \\( B \\), correct to the nearest \\( 0.1^\\circ \\).",
        opts: ["\\( 60.0^\\circ \\)", "\\( 60.4^\\circ \\)", "\\( 54.7^\\circ \\)", "\\( 67.4^\\circ \\)"],
        ans: 3,
        trick: "🔥5** 魔王題：先求 \\( HA, HB \\) 及夾角 \\( \\angle AHB = 120^\\circ \\)，再用「餘弦公式求 \\( AB \\) + 面積法求 \\( H \\) 到 \\( AB \\) 的最短距離 \\( d \\)」。",
        explain: "\\( HA = \\dfrac{20}{\\tan 30^\\circ} = 20\\sqrt{3} \\)，\\( HB = \\dfrac{20}{\\tan 60^\\circ} = \\dfrac{20}{\\sqrt{3}} \\)，\\( \\angle AHB = 270^\\circ-150^\\circ = 120^\\circ \\)（鈍角，故垂足必在線段 \\( AB \\) 上）。\\( AB^2 = 1200 + \\dfrac{400}{3} - 2(20\\sqrt{3})\\left(\\dfrac{20}{\\sqrt{3}}\\right)\\left(-\\dfrac{1}{2}\\right) = \\dfrac{5200}{3} \\Rightarrow AB = \\dfrac{20\\sqrt{39}}{3} \\)。\\( \\triangle AHB \\) 面積 \\( = \\dfrac{1}{2}(20\\sqrt{3})\\left(\\dfrac{20}{\\sqrt{3}}\\right)\\sin 120^\\circ = 100\\sqrt{3} \\)，故最短距離 \\( d = \\dfrac{200\\sqrt{3}}{20\\sqrt{39}/3} = \\dfrac{30}{\\sqrt{13}} \\)。最大仰角 \\( = \\tan^{-1}\\left(\\dfrac{20}{30/\\sqrt{13}}\\right) = \\tan^{-1}\\left(\\dfrac{2\\sqrt{13}}{3}\\right) \\approx 67.4^\\circ \\)。答案：D。"
    },
    {
        id: "trig45", topic: "trig", section: "B", diff: 4,
        q: "Let \\( \\alpha \\) and \\( \\beta \\) be the real roots of the quadratic equation \\( x^2 - (3\\sin\\theta)x + 2\\sin^2\\theta + \\sin\\theta = 0 \\), where \\( 0^\\circ \\le \\theta < 360^\\circ \\). If \\( \\alpha^2 + \\beta^2 = 3 \\), how many possible values of \\( \\theta \\) are there?",
        opts: ["2", "3", "1", "4"],
        ans: 0,
        trick: "🔥5** 魔王題：韋達定理算出兩個 \\( \\sin\\theta \\) 值都在 \\( [-1,1] \\) 內，但題目寫明「real roots」，必須用 \\( \\Delta \\ge 0 \\) 驗根！",
        explain: "\\( \\alpha+\\beta = 3\\sin\\theta \\)，\\( \\alpha\\beta = 2\\sin^2\\theta+\\sin\\theta \\)。由 \\( \\alpha^2+\\beta^2 = (\\alpha+\\beta)^2-2\\alpha\\beta = 3 \\) 得 \\( 5\\sin^2\\theta - 2\\sin\\theta - 3 = 0 \\Rightarrow (5\\sin\\theta+3)(\\sin\\theta-1) = 0 \\)。檢查判別式 \\( \\Delta = 9\\sin^2\\theta - 4(2\\sin^2\\theta+\\sin\\theta) = \\sin\\theta(\\sin\\theta-4) \\ge 0 \\)：當 \\( \\sin\\theta = 1 \\) 時 \\( \\Delta = -3 < 0 \\)（無實根，捨去！）；當 \\( \\sin\\theta = -\\dfrac{3}{5} \\) 時 \\( \\Delta > 0 \\)，在 \\( 0^\\circ \\le \\theta < 360^\\circ \\) 有 2 個解。答案：A。"
    },
    {
        id: "trig46", topic: "trig", section: "B", diff: 4,
        q: "In the figure, a circle is inscribed in \\( \\triangle ABC \\), touching \\( AB \\), \\( BC \\) and \\( CA \\) at \\( P \\), \\( Q \\) and \\( R \\) respectively. It is given that \\( AP = 4\\text{ cm} \\), \\( BP = 6\\text{ cm} \\) and \\( \\angle ABC = 60^\\circ \\). Find the area of \\( \\triangle ABC \\).",
        svg: `<svg viewBox="0 0 240 175" width="240" height="175" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="35,145 205,145 120,28" fill="rgba(86,204,242,0.08)" stroke="#56ccf2" stroke-width="2.2"/>
        <circle cx="114" cy="108" r="37" fill="rgba(78,204,163,0.10)" stroke="#4ecca3" stroke-width="1.8"/>
        <circle cx="84" cy="77" r="3" fill="#ffd166"/>
        <circle cx="114" cy="145" r="3" fill="#ffd166"/>
        <circle cx="144" cy="77" r="3" fill="#ffd166"/>
        <text x="115" y="20" fill="#e2e8f0" font-size="13" font-weight="bold">A</text>
        <text x="20" y="156" fill="#e2e8f0" font-size="13" font-weight="bold">B</text>
        <text x="208" y="156" fill="#e2e8f0" font-size="13" font-weight="bold">C</text>
        <text x="70" y="75" fill="#ffd166" font-size="11" font-weight="bold">P</text>
        <text x="110" y="160" fill="#ffd166" font-size="11" font-weight="bold">Q</text>
        <text x="148" y="75" fill="#ffd166" font-size="11" font-weight="bold">R</text>
        <text x="52" y="138" fill="#4ecca3" font-size="11">60°</text>
        <text x="90" y="48" fill="#4ecca3" font-size="11">4 cm</text>
        <text x="48" y="108" fill="#4ecca3" font-size="11">6 cm</text>
    </svg>`,
        opts: ["\\( 20\\sqrt{3}\\text{ cm}^2 \\)", "\\( 40\\sqrt{3}\\text{ cm}^2 \\)", "\\( 25\\sqrt{3}\\text{ cm}^2 \\)", "\\( 80\\sqrt{3}\\text{ cm}^2 \\)"],
        ans: 1,
        trick: "🔥5** 魔王題：圓外切線等長設 \\( CQ = CR = x \\)，再用餘弦公式解出 \\( x \\)，最後求面積。",
        explain: "由切線性質，\\( AR = AP = 4 \\)，\\( BQ = BP = 6 \\)。設 \\( CQ = CR = x \\)，則 \\( AB = 10 \\)，\\( BC = 6+x \\)，\\( AC = 4+x \\)。在 \\( \\triangle ABC \\) 用餘弦公式：\\( (4+x)^2 = 10^2+(6+x)^2-2(10)(6+x)\\cos 60^\\circ \\Rightarrow 16+8x+x^2 = 76+2x+x^2 \\Rightarrow 6x = 60 \\Rightarrow x = 10 \\)。故 \\( BC = 16\\text{ cm} \\)，面積 \\( = \\dfrac{1}{2}(10)(16)\\sin 60^\\circ = 40\\sqrt{3}\\text{ cm}^2 \\)。答案：B。"
    },
    {
        id: "trig47", topic: "trig", section: "B", diff: 4,
        q: "In the figure, \\( OABC \\) is a tetrahedron such that \\( OA = 6\\text{ cm} \\), \\( OB = 8\\text{ cm} \\), \\( OC = 12\\text{ cm} \\) and \\( \\angle AOB = \\angle BOC = \\angle COA = 90^\\circ \\). Find the angle between \\( OC \\) and the plane \\( ABC \\), correct to the nearest \\( 0.1^\\circ \\).",
        svg: `<svg viewBox="0 0 240 185" width="240" height="185" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="45,150 195,140 85,25" fill="rgba(86,204,242,0.10)" stroke="#56ccf2" stroke-width="2.2"/>
        <line x1="85" y1="115" x2="45" y2="150" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="85" y1="115" x2="195" y2="140" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="85" y1="115" x2="85" y2="25" stroke="#ffd166" stroke-width="2"/>
        <line x1="85" y1="115" x2="128" y2="144" stroke="#ff6b9d" stroke-width="1.5" stroke-dasharray="3 3"/>
        <line x1="85" y1="25" x2="128" y2="144" stroke="#ff6b9d" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="72" y="114" fill="#e2e8f0" font-size="12" font-weight="bold">O</text>
        <text x="32" y="160" fill="#e2e8f0" font-size="12" font-weight="bold">A</text>
        <text x="200" y="146" fill="#e2e8f0" font-size="12" font-weight="bold">B</text>
        <text x="80" y="18" fill="#e2e8f0" font-size="12" font-weight="bold">C</text>
        <text x="126" y="160" fill="#ff6b9d" font-size="11" font-weight="bold">H</text>
        <text x="48" y="132" fill="#4ecca3" font-size="11">6 cm</text>
        <text x="142" y="122" fill="#4ecca3" font-size="11">8 cm</text>
        <text x="90" y="70" fill="#ffd166" font-size="11">12 cm</text>
    </svg>`,
        opts: ["\\( 68.2^\\circ \\)", "\\( 26.6^\\circ \\)", "\\( 21.8^\\circ \\)", "\\( 33.7^\\circ \\)"],
        ans: 2,
        trick: "🔥5** 魔王題：先在底面 \\( \\triangle OAB \\) 作高 \\( OH \\perp AB \\)，則 \\( AB \\perp \\text{平面 } OCH \\)，故 \\( OC \\) 在平面 \\( ABC \\) 的投影沿 \\( CH \\)，所求為 \\( \\angle OCH \\)。",
        explain: "在直角 \\( \\triangle OAB \\) 中，\\( AB = \\sqrt{6^2+8^2} = 10 \\)，高 \\( OH = \\dfrac{6\\times 8}{10} = 4.8\\text{ cm} \\)。因 \\( OC \\perp AB \\) 且 \\( OH \\perp AB \\)，故 \\( AB \\perp \\text{平面 } OCH \\)，即平面 \\( OCH \\perp \\text{平面 } ABC \\)，所求線面角為 \\( \\angle OCH \\)。\\( \\tan\\angle OCH = \\dfrac{4.8}{12} = 0.4 \\Rightarrow \\angle OCH \\approx 21.8^\\circ \\)。答案：C。（\\( 68.2^\\circ \\) 是平面 \\( ABC \\) 與 \\( OAB \\) 的夾角。）"
    },
    {
        id: "trig48", topic: "trig", section: "B", diff: 4,
        q: "Let \\( f(\\theta) = \\dfrac{\\sin^2\\theta + 4\\cos\\theta + 7}{\\cos\\theta + 2} \\) for \\( 0^\\circ \\le \\theta \\le 180^\\circ \\). Find the maximum value of \\( f(\\theta) \\).",
        opts: ["\\( 3 \\)", "\\( \\dfrac{11}{3} \\)", "\\( \\dfrac{7}{2} \\)", "\\( 4 \\)"],
        ans: 3,
        trick: "🔥5** 魔王題：將 \\( \\sin^2\\theta = 1 - \\cos^2\\theta \\)，並設 \\( u = \\cos\\theta + 2 \\in [1, 3] \\)，化為 \\( 8 - \\left(u + \\dfrac{4}{u}\\right) \\) 再配完全平方。",
        explain: "設 \\( u = \\cos\\theta + 2 \\)，則 \\( 1 \\le u \\le 3 \\) 且 \\( \\cos\\theta = u - 2 \\)。分子 \\( = 1 - (u-2)^2 + 4(u-2) + 7 = -u^2 + 8u - 4 \\)，故 \\( f(\\theta) = -u + 8 - \\dfrac{4}{u} = 4 - \\left(\\sqrt{u} - \\dfrac{2}{\\sqrt{u}}\\right)^2 \\le 4 \\)。當 \\( u = 2 \\)（即 \\( \\cos\\theta = 0 \\)，\\( \\theta = 90^\\circ \\)）時等號成立，最大值為 \\( 4 \\)。答案：D。（只代入端點 \\( \\cos\\theta = \\pm 1 \\) 會誤選 3 或 \\( \\dfrac{11}{3} \\)。）"
    }
);
