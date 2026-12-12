// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：三角學（2D/3D 與三角方程）
DSE_MC_BANK.push(
    {
        id: "trig49", topic: "trig", section: "A", diff: 1,
        q: "Simplify \\( \\dfrac{\\cos\\theta}{\\tan\\theta} + \\sin\\theta \\).",
        opts: ["\\( \\sin\\theta \\)", "\\( \\cos\\theta \\)", "\\( \\dfrac{1}{\\sin\\theta} \\)", "\\( \\dfrac{1}{\\cos\\theta} \\)"],
        ans: 2,
        trick: "將 \\( \\tan\\theta \\) 化為 \\( \\dfrac{\\sin\\theta}{\\cos\\theta} \\)，通分後利用 \\( \\cos^2\\theta + \\sin^2\\theta = 1 \\)。",
        explain: "原式 \\( = \\dfrac{\\cos^2\\theta}{\\sin\\theta} + \\sin\\theta = \\dfrac{\\cos^2\\theta + \\sin^2\\theta}{\\sin\\theta} = \\dfrac{1}{\\sin\\theta} \\)。答案：\\( \\dfrac{1}{\\sin\\theta} \\)。"
    },
    {
        id: "trig50", topic: "trig", section: "A", diff: 1,
        q: "Find the exact value of \\( \\sin^2 60^\\circ + \\cos^2 45^\\circ - \\tan 45^\\circ \\).",
        opts: ["\\( \\dfrac{1}{4} \\)", "\\( \\dfrac{3}{4} \\)", "\\( \\dfrac{5}{4} \\)", "\\( -\\dfrac{1}{4} \\)"],
        ans: 0,
        trick: "代入特別角：\\( \\sin 60^\\circ = \\dfrac{\\sqrt{3}}{2} \\)，\\( \\cos 45^\\circ = \\dfrac{\\sqrt{2}}{2} \\)，\\( \\tan 45^\\circ = 1 \\)。",
        explain: "原式 \\( = \\left(\\dfrac{\\sqrt{3}}{2}\\right)^2 + \\left(\\dfrac{\\sqrt{2}}{2}\\right)^2 - 1 = \\dfrac{3}{4} + \\dfrac{1}{2} - 1 = \\dfrac{1}{4} \\)。答案：\\( \\dfrac{1}{4} \\)。"
    },
    {
        id: "trig51", topic: "trig", section: "A", diff: 1,
        q: "From the top of a vertical cliff 40 m above sea level, the angle of depression of a boat is \\( 30^\\circ \\). Find the horizontal distance of the boat from the base of the cliff.",
        opts: ["\\( 20 \\) m", "\\( 40 \\) m", "\\( \\dfrac{40\\sqrt{3}}{3} \\) m", "\\( 40\\sqrt{3} \\) m"],
        ans: 3,
        trick: "俯角等於仰角（內錯角）；用 \\( \\tan 30^\\circ = \\dfrac{40}{d} \\) 求水平距離 \\( d \\)。",
        explain: "\\( \\tan 30^\\circ = \\dfrac{40}{d} \\Rightarrow d = \\dfrac{40}{1/\\sqrt{3}} = 40\\sqrt{3} \\) m。答案：\\( 40\\sqrt{3} \\) m。"
    },
    {
        id: "trig52", topic: "trig", section: "A", diff: 1,
        q: "If \\( \\sin\\theta < 0 \\) and \\( \\tan\\theta > 0 \\), in which quadrant does \\( \\theta \\) lie?",
        opts: ["Quadrant II", "Quadrant III", "Quadrant IV", "Quadrant I"],
        ans: 1,
        trick: "用 CAST 法則：\\( \\tan\\theta > 0 \\) 在 I、III 象限；\\( \\sin\\theta < 0 \\) 在 III、IV 象限。",
        explain: "同時滿足 \\( \\sin\\theta < 0 \\) 及 \\( \\tan\\theta > 0 \\) 的只有第三象限（Quadrant III）。答案：Quadrant III。"
    },
    {
        id: "trig53", topic: "trig", section: "A", diff: 1,
        q: "Solve \\( 2\\cos x + 1 = 0 \\) for \\( 0^\\circ \\le x \\le 360^\\circ \\).",
        opts: ["\\( 120^\\circ \\) or \\( 240^\\circ \\)", "\\( 60^\\circ \\) or \\( 300^\\circ \\)", "\\( 150^\\circ \\) or \\( 210^\\circ \\)", "\\( 120^\\circ \\) or \\( 300^\\circ \\)"],
        ans: 0,
        trick: "\\( \\cos x = -\\dfrac{1}{2} < 0 \\) ⇒ 第 II、III 象限，參考角 \\( 60^\\circ \\)。",
        explain: "\\( \\cos x = -\\dfrac{1}{2} \\)，參考角為 \\( 60^\\circ \\)，故 \\( x = 180^\\circ - 60^\\circ = 120^\\circ \\) 或 \\( 180^\\circ + 60^\\circ = 240^\\circ \\)。答案：\\( 120^\\circ \\) or \\( 240^\\circ \\)。"
    },
    {
        id: "trig54", topic: "trig", section: "A", diff: 1,
        q: "The true bearing of \\( B \\) from \\( A \\) is \\( 130^\\circ \\). Find the compass bearing of \\( A \\) from \\( B \\).",
        opts: ["\\( \\text{N}40^\\circ\\text{W} \\)", "\\( \\text{S}50^\\circ\\text{W} \\)", "\\( \\text{N}50^\\circ\\text{W} \\)", "\\( \\text{N}50^\\circ\\text{E} \\)"],
        ans: 2,
        trick: "真方位角 \\( 130^\\circ \\) 即 \\( \\text{S}50^\\circ\\text{E} \\)，相反方向將 S↔N、E↔W 對調即得 \\( \\text{N}50^\\circ\\text{W} \\)。",
        explain: "\\( B \\) 在 \\( A \\) 的 \\( 130^\\circ \\)，即南偏東 \\( 180^\\circ - 130^\\circ = 50^\\circ \\)（\\( \\text{S}50^\\circ\\text{E} \\)）。因此 \\( A \\) 在 \\( B \\) 的 \\( \\text{N}50^\\circ\\text{W} \\)。答案：\\( \\text{N}50^\\circ\\text{W} \\)。"
    },
    {
        id: "trig55", topic: "trig", section: "A", diff: 1,
        q: "Simplify \\( \\sin(90^\\circ - \\theta)\\tan\\theta \\).",
        opts: ["\\( \\cos\\theta \\)", "\\( \\tan\\theta \\)", "\\( \\dfrac{1}{\\sin\\theta} \\)", "\\( \\sin\\theta \\)"],
        ans: 3,
        trick: "餘角公式 \\( \\sin(90^\\circ - \\theta) = \\cos\\theta \\)，再乘 \\( \\dfrac{\\sin\\theta}{\\cos\\theta} \\)。",
        explain: "\\( \\sin(90^\\circ - \\theta)\\tan\\theta = \\cos\\theta \\cdot \\dfrac{\\sin\\theta}{\\cos\\theta} = \\sin\\theta \\)。答案：\\( \\sin\\theta \\)。"
    },
    {
        id: "trig56", topic: "trig", section: "A", diff: 1,
        q: "If \\( \\sin\\theta = \\dfrac{5}{13} \\) and \\( \\theta \\) is an acute angle, find \\( \\tan\\theta \\).",
        opts: ["\\( \\dfrac{12}{13} \\)", "\\( \\dfrac{5}{12} \\)", "\\( \\dfrac{12}{5} \\)", "\\( \\dfrac{13}{12} \\)"],
        ans: 1,
        trick: "畫直角三角形，利用畢氏三元數 (5, 12, 13) 立得鄰邊為 12。",
        explain: "鄰邊 \\( = \\sqrt{13^2 - 5^2} = 12 \\)，故 \\( \\tan\\theta = \\dfrac{5}{12} \\)。答案：\\( \\dfrac{5}{12} \\)。"
    },
    {
        id: "trig57", topic: "trig", section: "A", diff: 1,
        q: "The inclination of a straight road is \\( 15^\\circ \\). If a car travels 200 m up along the road, find the vertical rise of the car, correct to the nearest metre.",
        opts: ["\\( 52 \\) m", "\\( 54 \\) m", "\\( 193 \\) m", "\\( 75 \\) m"],
        ans: 0,
        trick: "沿斜路行駛 200 m 是斜邊，垂直上升高度是對邊，應用 \\( 200\\sin 15^\\circ \\)。",
        explain: "垂直上升高度 \\( = 200\\sin 15^\\circ \\approx 200 \\times 0.2588 = 51.76 \\approx 52 \\) m。答案：52 m。"
    },
    {
        id: "trig58", topic: "trig", section: "A", diff: 1,
        q: "Find the maximum value of \\( 5 - 3\\sin\\theta \\).",
        opts: ["\\( 2 \\)", "\\( 5 \\)", "\\( 8 \\)", "\\( 15 \\)"],
        ans: 2,
        trick: "減數愈小，差愈大：當 \\( \\sin\\theta = -1 \\) 時取得最大值！",
        explain: "因 \\( -1 \\le \\sin\\theta \\le 1 \\)，故 \\( 5 - 3\\sin\\theta \\) 的最大值為 \\( 5 - 3(-1) = 8 \\)。答案：8。"
    },
    {
        id: "trig59", topic: "trig", section: "A", diff: 2,
        q: "Simplify \\( \\dfrac{\\sin(180^\\circ + \\theta)}{\\cos(90^\\circ + \\theta)} \\).",
        opts: ["\\( -1 \\)", "\\( \\tan\\theta \\)", "\\( -\\tan\\theta \\)", "\\( 1 \\)"],
        ans: 3,
        trick: "化簡誘導公式：\\( \\sin(180^\\circ+\\theta) = -\\sin\\theta \\)，\\( \\cos(90^\\circ+\\theta) = -\\sin\\theta \\)。",
        explain: "\\( \\dfrac{\\sin(180^\\circ + \\theta)}{\\cos(90^\\circ + \\theta)} = \\dfrac{-\\sin\\theta}{-\\sin\\theta} = 1 \\)。答案：1。"
    },
    {
        id: "trig60", topic: "trig", section: "A", diff: 2,
        q: "How many roots does the equation \\( 2\\sin^2 x - \\sin x - 1 = 0 \\) have for \\( 0^\\circ \\le x < 360^\\circ \\)?",
        opts: ["\\( 3 \\)", "\\( 2 \\)", "\\( 4 \\)", "\\( 1 \\)"],
        ans: 0,
        trick: "因式分解後注意：\\( \\sin x = 1 \\) 在 \\( [0^\\circ, 360^\\circ) \\) 內只有 1 個根（\\( 90^\\circ \\)），切勿誤算為 2 個！",
        explain: "\\( (2\\sin x + 1)(\\sin x - 1) = 0 \\Rightarrow \\sin x = -\\dfrac{1}{2} \\)（\\( 210^\\circ, 330^\\circ \\)，2 個根）或 \\( \\sin x = 1 \\)（\\( 90^\\circ \\)，1 個根）。共 3 個根。答案：3。"
    },
    {
        id: "trig61", topic: "trig", section: "A", diff: 2,
        q: "In \\( \\triangle ABC \\), \\( AB = 5 \\) cm, \\( AC = 8 \\) cm and \\( \\angle BAC = 60^\\circ \\). Find \\( BC \\).",
        opts: ["\\( 6 \\) cm", "\\( 7 \\) cm", "\\( \\sqrt{89} \\) cm", "\\( \\sqrt{129} \\) cm"],
        ans: 1,
        trick: "已知兩邊及其夾角，直接用餘弦公式（Cosine Formula）。",
        explain: "\\( BC^2 = 5^2 + 8^2 - 2(5)(8)\\cos 60^\\circ = 25 + 64 - 40 = 49 \\Rightarrow BC = 7 \\) cm。答案：7 cm。"
    },
    {
        id: "trig62", topic: "trig", section: "A", diff: 2,
        q: "In \\( \\triangle ABC \\), \\( AB = 12 \\) cm, \\( \\angle ACB = 45^\\circ \\) and \\( \\angle ABC = 60^\\circ \\). Find \\( AC \\).",
        opts: ["\\( 4\\sqrt{6} \\) cm", "\\( 6\\sqrt{2} \\) cm", "\\( 6\\sqrt{6} \\) cm", "\\( 12\\sqrt{3} \\) cm"],
        ans: 2,
        trick: "已知兩角及一邊，使用正弦公式（Sine Formula）並有理化分母。",
        explain: "\\( \\dfrac{AC}{\\sin 60^\\circ} = \\dfrac{12}{\\sin 45^\\circ} \\Rightarrow AC = 12 \\times \\dfrac{\\sqrt{3}/2}{\\sqrt{2}/2} = \\dfrac{12\\sqrt{3}}{\\sqrt{2}} = 6\\sqrt{6} \\) cm。答案：\\( 6\\sqrt{6} \\) cm。"
    },
    {
        id: "trig63", topic: "trig", section: "A", diff: 2,
        q: "In \\( \\triangle PQR \\), \\( PQ = 3 \\) cm, \\( QR = 5 \\) cm and \\( PR = 7 \\) cm. Find the largest interior angle of \\( \\triangle PQR \\).",
        opts: ["\\( 60^\\circ \\)", "\\( 90^\\circ \\)", "\\( 105^\\circ \\)", "\\( 120^\\circ \\)"],
        ans: 3,
        trick: "大邊對大角：最大角為邊長 7 cm 的對角 \\( \\angle PQR \\)，用餘弦公式求之。",
        explain: "\\( \\cos\\angle PQR = \\dfrac{3^2 + 5^2 - 7^2}{2(3)(5)} = \\dfrac{-15}{30} = -\\dfrac{1}{2} \\Rightarrow \\angle PQR = 120^\\circ \\)。答案：\\( 120^\\circ \\)。"
    },
    {
        id: "trig64", topic: "trig", section: "A", diff: 2,
        q: "For the function \\( y = 4\\cos(2x) + 1 \\) (where \\( x \\) is in degrees), find its minimum value and period.",
        opts: ["Minimum value \\( = -3 \\), period \\( = 180^\\circ \\)", "Minimum value \\( = -3 \\), period \\( = 720^\\circ \\)", "Minimum value \\( = -4 \\), period \\( = 180^\\circ \\)", "Minimum value \\( = 1 \\), period \\( = 180^\\circ \\)"],
        ans: 0,
        trick: "\\( y = a\\cos(bx)+c \\) 的最小值為 \\( c - |a| \\)，週期為 \\( \\dfrac{360^\\circ}{b} \\)。",
        explain: "最小值 \\( = 1 - 4 = -3 \\)；週期 \\( = \\dfrac{360^\\circ}{2} = 180^\\circ \\)。答案：Minimum value \\( = -3 \\), period \\( = 180^\\circ \\)。"
    },
    {
        id: "trig65", topic: "trig", section: "A", diff: 2,
        q: "Town \\( B \\) is 12 km due east of Town \\( A \\), and Town \\( C \\) is 16 km due south of Town \\( B \\). Find the true bearing of \\( C \\) from \\( A \\), correct to the nearest degree.",
        opts: ["\\( 127^\\circ \\)", "\\( 143^\\circ \\)", "\\( 053^\\circ \\)", "\\( 323^\\circ \\)"],
        ans: 1,
        trick: "由 \\( A \\) 望 \\( C \\) 在東南方向，真方位角為 \\( 90^\\circ + \\angle BAC \\)。",
        explain: "在直角 \\( \\triangle ABC \\) 中，\\( \\tan\\angle BAC = \\dfrac{16}{12} = \\dfrac{4}{3} \\Rightarrow \\angle BAC \\approx 53.1^\\circ \\)。真方位角 \\( = 90^\\circ + 53.1^\\circ \\approx 143^\\circ \\)。答案：\\( 143^\\circ \\)。"
    },
    {
        id: "trig66", topic: "trig", section: "A", diff: 2,
        q: "Find the greatest value of \\( \\dfrac{12}{5 - 2\\cos^2\\theta} \\).",
        opts: ["\\( \\dfrac{12}{7} \\)", "\\( \\dfrac{12}{5} \\)", "\\( 4 \\)", "\\( 6 \\)"],
        ans: 2,
        trick: "\\( 0 \\le \\cos^2\\theta \\le 1 \\)，要使分數最大，分母須最小，取 \\( \\cos^2\\theta = 1 \\)。",
        explain: "當 \\( \\cos^2\\theta = 1 \\) 時，分母取最小值 \\( 5 - 2(1) = 3 \\)，故最大分數值為 \\( \\dfrac{12}{3} = 4 \\)。答案：4。"
    },
    {
        id: "trig67", topic: "trig", section: "A", diff: 2,
        q: "Simplify \\( \\cos(180^\\circ - \\theta)\\sin(270^\\circ - \\theta) + \\sin(180^\\circ - \\theta)\\cos(90^\\circ - \\theta) \\).",
        opts: ["\\( -1 \\)", "\\( 0 \\)", "\\( \\cos^2\\theta - \\sin^2\\theta \\)", "\\( 1 \\)"],
        ans: 3,
        trick: "逐項化簡（或代入 \\( \\theta = 30^\\circ \\) 秒殺驗算）！",
        explain: "原式 \\( = (-\\cos\\theta)(-\\cos\\theta) + (\\sin\\theta)(\\sin\\theta) = \\cos^2\\theta + \\sin^2\\theta = 1 \\)。答案：1。"
    },
    {
        id: "trig68", topic: "trig", section: "A", diff: 2,
        q: "How many roots does the equation \\( \\tan x = \\sqrt{3}\\sin x \\) have for \\( 0^\\circ \\le x < 360^\\circ \\)?",
        opts: ["\\( 4 \\)", "\\( 2 \\)", "\\( 3 \\)", "\\( 5 \\)"],
        ans: 0,
        trick: "切勿兩邊直接約去 \\( \\sin x \\)！移項抽公因式 \\( \\sin x \\) 才不會漏掉 \\( \\sin x = 0 \\) 的根。",
        explain: "\\( \\dfrac{\\sin x}{\\cos x} - \\sqrt{3}\\sin x = 0 \\Rightarrow \\sin x\\left(\\dfrac{1}{\\cos x} - \\sqrt{3}\\right) = 0 \\)。得 \\( \\sin x = 0 \\)（\\( 0^\\circ, 180^\\circ \\)，2 個根）或 \\( \\cos x = \\dfrac{1}{\\sqrt{3}} \\)（第 I、IV 象限，2 個根），共 4 個根。答案：4。"
    },
    {
        id: "trig69", topic: "trig", section: "A", diff: 2,
        q: "If \\( \\tan\\theta = -\\dfrac{3}{4} \\) and \\( 90^\\circ < \\theta < 180^\\circ \\), find the value of \\( \\sin\\theta + \\cos\\theta \\).",
        opts: ["\\( \\dfrac{7}{5} \\)", "\\( -\\dfrac{1}{5} \\)", "\\( \\dfrac{1}{5} \\)", "\\( -\\dfrac{7}{5} \\)"],
        ans: 1,
        trick: "\\( \\theta \\) 在第二象限：\\( \\sin\\theta > 0 \\)，\\( \\cos\\theta < 0 \\)，配合 (3, 4, 5) 直角三角形。",
        explain: "第二象限內 \\( \\sin\\theta = \\dfrac{3}{5} \\)，\\( \\cos\\theta = -\\dfrac{4}{5} \\)。故 \\( \\sin\\theta + \\cos\\theta = \\dfrac{3}{5} - \\dfrac{4}{5} = -\\dfrac{1}{5} \\)。答案：\\( -\\dfrac{1}{5} \\)。"
    },
    {
        id: "trig70", topic: "trig", section: "A", diff: 2,
        q: "From a point \\( A \\) on horizontal ground, the angle of elevation of the top \\( T \\) of a vertical tower \\( BT \\) is \\( 30^\\circ \\). After walking 20 m directly towards the tower to a point \\( C \\) on \\( AB \\), the angle of elevation of \\( T \\) becomes \\( 60^\\circ \\). Find the height of the tower.",
        opts: ["\\( 10 \\) m", "\\( 20\\sqrt{3} \\) m", "\\( 10\\sqrt{3} \\) m", "\\( 15 \\) m"],
        ans: 2,
        trick: "外角等於兩內對角之和 ⇒ \\( \\angle ATC = 60^\\circ - 30^\\circ = 30^\\circ \\)，故 \\( \\triangle ATC \\) 等腰，\\( TC = 20 \\) m！",
        explain: "\\( \\angle ATC = 60^\\circ - 30^\\circ = 30^\\circ = \\angle TAC \\Rightarrow TC = AC = 20 \\) m。塔高 \\( TB = 20\\sin 60^\\circ = 10\\sqrt{3} \\) m。答案：\\( 10\\sqrt{3} \\) m。"
    },
    {
        id: "trig71", topic: "trig", section: "B", diff: 3,
        q: "In a cuboid \\( ABCDEFGH \\) with rectangular base \\( ABCD \\), \\( AB = 6 \\) cm, \\( BC = 8 \\) cm and vertical edge \\( CG = 10 \\) cm. Find the angle between the space diagonal \\( AG \\) and the plane \\( ABCD \\).",
        opts: ["\\( 30^\\circ \\)", "\\( 37^\\circ \\)", "\\( 60^\\circ \\)", "\\( 45^\\circ \\)"],
        ans: 3,
        trick: "直線與平面的夾角 = 直線與其在平面上投影（\\( AC \\)）的夾角 \\( \\angle GAC \\)。",
        explain: "底面對角線 \\( AC = \\sqrt{6^2 + 8^2} = 10 \\) cm。\\( \\tan\\angle GAC = \\dfrac{CG}{AC} = \\dfrac{10}{10} = 1 \\Rightarrow \\angle GAC = 45^\\circ \\)。答案：\\( 45^\\circ \\)。"
    },
    {
        id: "trig72", topic: "trig", section: "B", diff: 3,
        q: "A right pyramid \\( VABCD \\) has a square base \\( ABCD \\) of side 12 cm and a vertical height \\( VO = 6\\sqrt{3} \\) cm, where \\( O \\) is the centre of the base. Find the angle between the lateral face \\( VAB \\) and the base \\( ABCD \\).",
        opts: ["\\( 60^\\circ \\)", "\\( 30^\\circ \\)", "\\( 45^\\circ \\)", "\\( 75^\\circ \\)"],
        ans: 0,
        trick: "取 \\( AB \\) 中點 \\( M \\)，兩平面的夾角為 \\( \\angle VMO \\)，且 \\( OM = \\dfrac{1}{2}BC = 6 \\) cm。",
        explain: "設 \\( M \\) 為 \\( AB \\) 中點，則 \\( VM \\perp AB \\) 且 \\( OM \\perp AB \\)，故所求角為 \\( \\angle VMO \\)。\\( \\tan\\angle VMO = \\dfrac{VO}{OM} = \\dfrac{6\\sqrt{3}}{6} = \\sqrt{3} \\Rightarrow \\angle VMO = 60^\\circ \\)。答案：\\( 60^\\circ \\)。"
    },
    {
        id: "trig73", topic: "trig", section: "B", diff: 3,
        q: "A ship sails 10 km from port \\( P \\) on a bearing of \\( 040^\\circ \\) to point \\( Q \\), and then sails 16 km on a bearing of \\( 160^\\circ \\) to point \\( R \\). Find the distance \\( PR \\).",
        opts: ["\\( 12 \\) km", "\\( 14 \\) km", "\\( 18 \\) km", "\\( \\sqrt{356} \\) km"],
        ans: 1,
        trick: "在 \\( Q \\) 點畫南北線，得 \\( \\angle PQR = 40^\\circ + (180^\\circ - 160^\\circ) = 60^\\circ \\)，再用餘弦公式。",
        explain: "由平行線內錯角及同旁內角得 \\( \\angle PQR = 40^\\circ + 20^\\circ = 60^\\circ \\)。\\( PR^2 = 10^2 + 16^2 - 2(10)(16)\\cos 60^\\circ = 100 + 256 - 160 = 196 \\Rightarrow PR = 14 \\) km。答案：14 km。"
    },
    {
        id: "trig74", topic: "trig", section: "B", diff: 3,
        q: "How many roots does the equation \\( 2\\cos^2 x + 3\\sin x - 3 = 0 \\) have for \\( 0^\\circ \\le x \\le 360^\\circ \\)?",
        opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)"],
        ans: 2,
        trick: "用 \\( \\cos^2 x = 1 - \\sin^2 x \\) 統一成 \\( \\sin x \\) 的二次方程再因式分解。",
        explain: "\\( 2(1 - \\sin^2 x) + 3\\sin x - 3 = 0 \\Rightarrow 2\\sin^2 x - 3\\sin x + 1 = 0 \\Rightarrow (2\\sin x - 1)(\\sin x - 1) = 0 \\)。得 \\( \\sin x = \\dfrac{1}{2} \\)（\\( 30^\\circ, 150^\\circ \\)）或 \\( \\sin x = 1 \\)（\\( 90^\\circ \\)），共 3 個根。答案：3。"
    },
    {
        id: "trig75", topic: "trig", section: "B", diff: 3,
        q: "A vertical pole \\( OP \\) of height 10 m stands on horizontal ground. Points \\( A \\) and \\( B \\) lie on the ground such that \\( A \\) is due east of \\( O \\) and \\( B \\) is due south of \\( O \\). If the angles of elevation of \\( P \\) from \\( A \\) and \\( B \\) are \\( 45^\\circ \\) and \\( 30^\\circ \\) respectively, find the distance \\( AB \\).",
        opts: ["\\( 10\\sqrt{2} \\) m", "\\( 10\\sqrt{3} \\) m", "\\( 15 \\) m", "\\( 20 \\) m"],
        ans: 3,
        trick: "先分別在兩個直立直角三角形求 \\( OA \\) 和 \\( OB \\)，再在水平直角 \\( \\triangle AOB \\) 用畢氏定理。",
        explain: "\\( OA = \\dfrac{10}{\\tan 45^\\circ} = 10 \\) m，\\( OB = \\dfrac{10}{\\tan 30^\\circ} = 10\\sqrt{3} \\) m。因 \\( \\angle AOB = 90^\\circ \\)，故 \\( AB = \\sqrt{10^2 + (10\\sqrt{3})^2} = \\sqrt{400} = 20 \\) m。答案：20 m。"
    },
    {
        id: "trig76", topic: "trig", section: "B", diff: 3,
        q: "In \\( \\triangle ABC \\), \\( AB = 8 \\) cm, \\( BC = 5 \\) cm and \\( \\angle BAC = 30^\\circ \\). If \\( \\angle ACB \\) is obtuse, find \\( \\angle ACB \\), correct to the nearest degree.",
        opts: ["\\( 127^\\circ \\)", "\\( 53^\\circ \\)", "\\( 143^\\circ \\)", "\\( 120^\\circ \\)"],
        ans: 0,
        trick: "正弦公式解出 \\( \\sin C = 0.8 \\) 有兩解（銳角與鈍角），題目指定鈍角須取 \\( 180^\\circ - 53.1^\\circ \\)。",
        explain: "\\( \\dfrac{\\sin C}{8} = \\dfrac{\\sin 30^\\circ}{5} \\Rightarrow \\sin C = 0.8 \\)。因 \\( \\angle ACB \\) 為鈍角，故 \\( \\angle ACB = 180^\\circ - 53.1^\\circ \\approx 127^\\circ \\)。答案：\\( 127^\\circ \\)。"
    },
    {
        id: "trig77", topic: "trig", section: "B", diff: 3,
        q: "The graph of \\( y = a\\sin(bx) + c \\) (where \\( a > 0 \\), \\( b > 0 \\) and \\( x \\) is in degrees) has a maximum value of 7, a minimum value of \\( -1 \\), and a period of \\( 120^\\circ \\). Find \\( a + b + c \\).",
        opts: ["\\( 9 \\)", "\\( 10 \\)", "\\( 11 \\)", "\\( 13 \\)"],
        ans: 1,
        trick: "振幅 \\( a = \\dfrac{\\max - \\min}{2} \\)，中線 \\( c = \\dfrac{\\max + \\min}{2} \\)，\\( b = \\dfrac{360^\\circ}{\\text{週期}} \\)。",
        explain: "\\( a = \\dfrac{7 - (-1)}{2} = 4 \\)，\\( c = \\dfrac{7 + (-1)}{2} = 3 \\)，\\( b = \\dfrac{360^\\circ}{120^\\circ} = 3 \\)。故 \\( a + b + c = 4 + 3 + 3 = 10 \\)。答案：10。"
    },
    {
        id: "trig78", topic: "trig", section: "B", diff: 3,
        q: "A right triangular prism \\( ABCDEF \\) has horizontal base \\( \\triangle ABC \\) with \\( AB = AC = 10 \\) cm and \\( BC = 12 \\) cm, and vertical edge \\( AD = 8 \\) cm. If \\( M \\) is the midpoint of \\( BC \\), find the angle between \\( DM \\) and the plane \\( ABC \\).",
        opts: ["\\( 30^\\circ \\)", "\\( 37^\\circ \\)", "\\( 45^\\circ \\)", "\\( 53^\\circ \\)"],
        ans: 2,
        trick: "\\( D \\) 在平面 \\( ABC \\) 的投影是 \\( A \\)，故所求角為 \\( \\angle DMA \\)；先在等腰 \\( \\triangle ABC \\) 求高 \\( AM \\)。",
        explain: "因 \\( AB = AC = 10 \\) 及 \\( BM = 6 \\)，故 \\( AM = \\sqrt{10^2 - 6^2} = 8 \\) cm。\\( \\tan\\angle DMA = \\dfrac{AD}{AM} = \\dfrac{8}{8} = 1 \\Rightarrow \\angle DMA = 45^\\circ \\)。答案：\\( 45^\\circ \\)。"
    },
    {
        id: "trig79", topic: "trig", section: "B", diff: 3,
        q: "Find the sum of all the roots of the equation \\( 2\\sin^2 x + \\sin x - 1 = 0 \\) for \\( 0^\\circ \\le x \\le 360^\\circ \\).",
        opts: ["\\( 180^\\circ \\)", "\\( 270^\\circ \\)", "\\( 360^\\circ \\)", "\\( 450^\\circ \\)"],
        ans: 3,
        trick: "因式分解得 \\( \\sin x = \\dfrac{1}{2} \\)（兩根之和為 \\( 180^\\circ \\)）及 \\( \\sin x = -1 \\)（單根 \\( 270^\\circ \\)）。",
        explain: "\\( (2\\sin x - 1)(\\sin x + 1) = 0 \\Rightarrow \\sin x = \\dfrac{1}{2} \\)（\\( x = 30^\\circ, 150^\\circ \\)）或 \\( \\sin x = -1 \\)（\\( x = 270^\\circ \\)）。所有根之和 \\( = 30^\\circ + 150^\\circ + 270^\\circ = 450^\\circ \\)。答案：\\( 450^\\circ \\)。"
    },
    {
        id: "trig80", topic: "trig", section: "B", diff: 3,
        q: "In \\( \\triangle ABC \\), \\( AB = 7 \\) cm, \\( AC = 8 \\) cm and \\( BC = 9 \\) cm. Find the exact value of \\( \\sin\\angle BAC \\).",
        opts: ["\\( \\dfrac{3\\sqrt{5}}{7} \\)", "\\( \\dfrac{2}{7} \\)", "\\( \\dfrac{2\\sqrt{5}}{7} \\)", "\\( \\dfrac{\\sqrt{5}}{3} \\)"],
        ans: 0,
        trick: "先用餘弦公式求 \\( \\cos A = \\dfrac{2}{7} \\)，再用 \\( \\sin A = \\sqrt{1 - \\cos^2 A} \\)（或用希羅公式求面積再反推）。",
        explain: "\\( \\cos\\angle BAC = \\dfrac{7^2 + 8^2 - 9^2}{2(7)(8)} = \\dfrac{32}{112} = \\dfrac{2}{7} \\)。因 \\( 0^\\circ < \\angle BAC < 180^\\circ \\)，故 \\( \\sin\\angle BAC = \\sqrt{1 - \\left(\\dfrac{2}{7}\\right)^2} = \\dfrac{\\sqrt{45}}{7} = \\dfrac{3\\sqrt{5}}{7} \\)。答案：\\( \\dfrac{3\\sqrt{5}}{7} \\)。"
    },
    {
        id: "trig81", topic: "trig", section: "B", diff: 4,
        q: "Let \\( VABC \\) be a regular tetrahedron and \\( \\theta \\) be the angle between two faces of the tetrahedron. Find \\( \\cos\\theta \\).",
        opts: ["\\( \\dfrac{1}{2} \\)", "\\( \\dfrac{1}{3} \\)", "\\( \\dfrac{\\sqrt{2}}{3} \\)", "\\( \\dfrac{\\sqrt{3}}{3} \\)"],
        ans: 1,
        trick: "5** 必背立體結論：正四面體任意兩面的二面角餘弦值恆為 \\( \\dfrac{1}{3} \\)！",
        explain: "設棱長為 2，取 \\( BC \\) 中點 \\( M \\)，則 \\( VM = AM = \\sqrt{3} \\) 且 \\( \\theta = \\angle VMA \\)。由餘弦公式，\\( \\cos\\theta = \\dfrac{(\\sqrt{3})^2 + (\\sqrt{3})^2 - 2^2}{2(\\sqrt{3})(\\sqrt{3})} = \\dfrac{2}{6} = \\dfrac{1}{3} \\)。答案：\\( \\dfrac{1}{3} \\)。"
    },
    {
        id: "trig82", topic: "trig", section: "B", diff: 4,
        q: "A square sheet of paper \\( ABCD \\) of side 2 cm is folded along the diagonal \\( BD \\) such that the angle between planes \\( ABD \\) and \\( CBD \\) is \\( 60^\\circ \\). Find the distance \\( AC \\) after folding.",
        opts: ["\\( 1 \\) cm", "\\( 2 \\) cm", "\\( \\sqrt{2} \\) cm", "\\( \\sqrt{6} \\) cm"],
        ans: 2,
        trick: "設對角線中點為 \\( M \\)，摺疊後 \\( AM \\perp BD \\) 且 \\( CM \\perp BD \\)，故 \\( \\angle AMC = 60^\\circ \\)，\\( \\triangle AMC \\) 為等邊三角形！",
        explain: "設 \\( M \\) 為 \\( BD \\) 中點，則 \\( AM = CM = \\dfrac{2\\sqrt{2}}{2} = \\sqrt{2} \\) cm，且二面角 \\( \\angle AMC = 60^\\circ \\)。因此 \\( \\triangle AMC \\) 為等邊三角形，\\( AC = \\sqrt{2} \\) cm。答案：\\( \\sqrt{2} \\) cm。"
    },
    {
        id: "trig83", topic: "trig", section: "B", diff: 4,
        q: "A rectangular plane \\( ABCD \\) is inclined at \\( 30^\\circ \\) to the horizontal, with \\( AB \\) lying on a horizontal line. If the straight path \\( AC \\) on the inclined plane makes an angle of \\( 45^\\circ \\) with \\( AB \\), find \\( \\sin\\theta \\), where \\( \\theta \\) is the angle of inclination of \\( AC \\) to the horizontal.",
        opts: ["\\( \\dfrac{1}{4} \\)", "\\( \\dfrac{1}{2} \\)", "\\( \\dfrac{\\sqrt{3}}{4} \\)", "\\( \\dfrac{\\sqrt{2}}{4} \\)"],
        ans: 3,
        trick: "斜面斜線公式（5** 必考）：\\( \\sin\\theta = \\sin(\\text{斜面傾角}) \\times \\sin(\\text{與水平線夾角}) \\)。",
        explain: "設 \\( AC = 1 \\)，則最大斜率線段 \\( BC = \\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2} \\)。\\( C \\) 點的垂直高度 \\( h = BC\\sin 30^\\circ = \\dfrac{\\sqrt{2}}{4} \\)，故 \\( \\sin\\theta = \\dfrac{h}{AC} = \\dfrac{\\sqrt{2}}{4} \\)。答案：\\( \\dfrac{\\sqrt{2}}{4} \\)。"
    },
    {
        id: "trig84", topic: "trig", section: "B", diff: 4,
        q: "Find the range of values of \\( k \\) such that the equation \\( \\cos^2 x - 4\\cos x + k = 0 \\) has at least one real root.",
        opts: ["\\( -5 \\le k \\le 3 \\)", "\\( k \\le 4 \\)", "\\( -3 \\le k \\le 5 \\)", "\\( 0 \\le k \\le 4 \\)"],
        ans: 0,
        trick: "5** 超級陷阱：切勿只用 \\( \\Delta \\ge 0 \\)！必須考慮 \\( t = \\cos x \\in [-1, 1] \\)，求 \\( k = 4t - t^2 \\) 在 \\( [-1, 1] \\) 的值域。",
        explain: "設 \\( t = \\cos x \\in [-1, 1] \\)，則 \\( k = 4t - t^2 = -(t-2)^2 + 4 \\)。在區間 \\( [-1, 1] \\) 上函數嚴格遞增，最小值在 \\( t=-1 \\) 時為 \\( -5 \\)，最大值在 \\( t=1 \\) 時為 \\( 3 \\)。故 \\( -5 \\le k \\le 3 \\)。答案：\\( -5 \\le k \\le 3 \\)。"
    },
    {
        id: "trig85", topic: "trig", section: "B", diff: 4,
        q: "A vertical tower \\( TP \\) of height 12 m stands at \\( P \\) on horizontal ground. A straight road \\( AB \\) lies on the horizontal ground such that \\( PA = 15 \\) m, \\( PB = 20 \\) m and \\( \\angle APB = 90^\\circ \\). Find the greatest angle of elevation of \\( T \\) from a point on the road \\( AB \\).",
        opts: ["\\( 37^\\circ \\)", "\\( 45^\\circ \\)", "\\( 39^\\circ \\)", "\\( 53^\\circ \\)"],
        ans: 1,
        trick: "最大仰角出現在由塔底 \\( P \\) 至道路 \\( AB \\) 最短距離（垂足 \\( N \\)）處！用面積法求 \\( PN \\)。",
        explain: "\\( AB = \\sqrt{15^2 + 20^2} = 25 \\) m。由面積法，最短距離 \\( PN = \\dfrac{15 \\times 20}{25} = 12 \\) m。最大仰角 \\( \\theta \\) 滿足 \\( \\tan\\theta = \\dfrac{TP}{PN} = \\dfrac{12}{12} = 1 \\Rightarrow \\theta = 45^\\circ \\)。答案：\\( 45^\\circ \\)。"
    },
    {
        id: "trig86", topic: "trig", section: "B", diff: 4,
        q: "In a cube \\( ABCDEFGH \\) with base \\( ABCD \\) and vertical edges \\( AE, BF, CG, DH \\), find \\( \\tan\\theta \\), where \\( \\theta \\) is the angle between the plane \\( EBD \\) and the base \\( ABCD \\).",
        opts: ["\\( 1 \\)", "\\( \\dfrac{\\sqrt{2}}{2} \\)", "\\( \\sqrt{2} \\)", "\\( \\sqrt{3} \\)"],
        ans: 2,
        trick: "取底面中心 \\( O \\)，則 \\( EO \\perp BD \\) 且 \\( AO \\perp BD \\)，所求二面角為 \\( \\angle EOA \\)。",
        explain: "設正方體邊長為 \\( a \\)，底面中心為 \\( O \\)，則 \\( AO = \\dfrac{\\sqrt{2}}{2}a \\) 及 \\( AE = a \\)。因此 \\( \\tan\\theta = \\dfrac{AE}{AO} = \\dfrac{a}{(\\sqrt{2}/2)a} = \\sqrt{2} \\)。答案：\\( \\sqrt{2} \\)。"
    },
    {
        id: "trig87", topic: "trig", section: "B", diff: 4,
        q: "How many roots does the equation \\( 3\\sin^2 x - 2\\sin x\\cos x - \\cos^2 x = 0 \\) have for \\( 0^\\circ \\le x < 360^\\circ \\)?",
        opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)"],
        ans: 3,
        trick: "二次齊次三角方程：先驗證 \\( \\cos x \\ne 0 \\)，再同除 \\( \\cos^2 x \\) 化為 \\( \\tan x \\) 的二次方程！",
        explain: "若 \\( \\cos x = 0 \\) 則 \\( 3(1)=0 \\)（不成立）。兩邊同除 \\( \\cos^2 x \\) 得 \\( 3\\tan^2 x - 2\\tan x - 1 = 0 \\Rightarrow (3\\tan x + 1)(\\tan x - 1) = 0 \\)。\\( \\tan x = -\\dfrac{1}{3} \\) 及 \\( \\tan x = 1 \\) 在 \\( [0^\\circ, 360^\\circ) \\) 各有 2 個根，共 4 個根。答案：4。"
    },
    {
        id: "trig88", topic: "trig", section: "B", diff: 4,
        q: "In a tetrahedron \\( OABC \\), the edges \\( OA \\), \\( OB \\) and \\( OC \\) are mutually perpendicular with \\( OA = OB = OC = 6 \\) cm. Find \\( \\sin\\theta \\), where \\( \\theta \\) is the angle between \\( OA \\) and the plane \\( ABC \\).",
        opts: ["\\( \\dfrac{1}{2} \\)", "\\( \\dfrac{\\sqrt{3}}{3} \\)", "\\( \\dfrac{\\sqrt{2}}{2} \\)", "\\( \\dfrac{\\sqrt{6}}{3} \\)"],
        ans: 1,
        trick: "5** 體積法秒殺：先由等體積求 \\( O \\) 至平面 \\( ABC \\) 的高 \\( h \\)，則 \\( \\sin\\theta = \\dfrac{h}{OA} \\)！",
        explain: "四面體體積 \\( = \\dfrac{1}{6}(6)^3 = 36 \\) cm³。等邊 \\( \\triangle ABC \\) 邊長為 \\( 6\\sqrt{2} \\) cm，面積 \\( = \\dfrac{\\sqrt{3}}{4}(6\\sqrt{2})^2 = 18\\sqrt{3} \\) cm²。故高 \\( h = \\dfrac{3 \\times 36}{18\\sqrt{3}} = 2\\sqrt{3} \\) cm，\\( \\sin\\theta = \\dfrac{h}{OA} = \\dfrac{2\\sqrt{3}}{6} = \\dfrac{\\sqrt{3}}{3} \\)。答案：\\( \\dfrac{\\sqrt{3}}{3} \\)。"
    }
);
