// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：三角學（2D/3D 與三角方程）
DSE_MC_BANK.push(
    {
        id: "trig89", topic: "trig", section: "A", diff: 1,
        q: "Find the exact value of \\( \\dfrac{\\tan 60^\\circ \\cos 30^\\circ}{\\sin 45^\\circ} \\).",
        opts: ["\\( \\dfrac{3}{2} \\)", "\\( \\dfrac{\\sqrt{6}}{2} \\)", "\\( \\dfrac{3\\sqrt{2}}{2} \\)", "\\( 3\\sqrt{2} \\)"],
        ans: 2,
        trick: "代入特別角準確值：\\( \\tan 60^\\circ = \\sqrt{3} \\)、\\( \\cos 30^\\circ = \\dfrac{\\sqrt{3}}{2} \\)、\\( \\sin 45^\\circ = \\dfrac{\\sqrt{2}}{2} \\)，最後將分母有理化。",
        explain: "原式 \\( = \\dfrac{\\sqrt{3} \\times \\frac{\\sqrt{3}}{2}}{\\frac{\\sqrt{2}}{2}} = \\dfrac{\\frac{3}{2}}{\\frac{\\sqrt{2}}{2}} = \\dfrac{3}{\\sqrt{2}} = \\dfrac{3\\sqrt{2}}{2} \\)。答案：C。"
    },
    {
        id: "trig90", topic: "trig", section: "A", diff: 1,
        q: "Simplify \\( \\cos(180^\\circ + \\theta) + \\sin(90^\\circ - \\theta) \\).",
        opts: ["\\( 0 \\)", "\\( 2\\cos\\theta \\)", "\\( -2\\cos\\theta \\)", "\\( \\sin\\theta - \\cos\\theta \\)"],
        ans: 0,
        trick: "用 CAST 誘導公式：\\( \\cos(180^\\circ + \\theta) = -\\cos\\theta \\)，餘角公式 \\( \\sin(90^\\circ - \\theta) = \\cos\\theta \\)。",
        explain: "\\( \\cos(180^\\circ + \\theta) + \\sin(90^\\circ - \\theta) = -\\cos\\theta + \\cos\\theta = 0 \\)。答案：A。"
    },
    {
        id: "trig91", topic: "trig", section: "A", diff: 1,
        q: "If \\( \\tan\\theta = \\dfrac{7}{24} \\) and \\( \\theta \\) is an acute angle, find the value of \\( \\sin\\theta + \\cos\\theta \\).",
        opts: ["\\( \\dfrac{17}{25} \\)", "\\( \\dfrac{24}{25} \\)", "\\( \\dfrac{31}{24} \\)", "\\( \\dfrac{31}{25} \\)"],
        ans: 3,
        trick: "記住畢氏三元數 \\( (7, 24, 25) \\)，立刻讀出對邊 7、鄰邊 24、斜邊 25。",
        explain: "在直角三角形中，對邊 \\( = 7 \\)、鄰邊 \\( = 24 \\)，故斜邊 \\( = \\sqrt{7^2 + 24^2} = 25 \\)。因此 \\( \\sin\\theta + \\cos\\theta = \\dfrac{7}{25} + \\dfrac{24}{25} = \\dfrac{31}{25} \\)。答案：D。"
    },
    {
        id: "trig92", topic: "trig", section: "A", diff: 1,
        q: "The compass bearing of point \\( Q \\) from point \\( P \\) is \\( \\text{S}35^\\circ\\text{W} \\). Find the true bearing of \\( P \\) from \\( Q \\).",
        opts: ["\\( 055^\\circ \\)", "\\( 035^\\circ \\)", "\\( 215^\\circ \\)", "\\( 325^\\circ \\)"],
        ans: 1,
        trick: "反方向方位角：將 \\( \\text{S}35^\\circ\\text{W} \\) 的 S↔N、W↔E 對調得 \\( \\text{N}35^\\circ\\text{E} \\)，即真方位角 \\( 035^\\circ \\)。",
        explain: "由 \\( P \\) 測得 \\( Q \\) 的羅盤方位角為 \\( \\text{S}35^\\circ\\text{W} \\)，故由 \\( Q \\) 測得 \\( P \\) 的羅盤方位角為 \\( \\text{N}35^\\circ\\text{E} \\)，換算為真方位角即為 \\( 035^\\circ \\)。答案：B。"
    },
    {
        id: "trig93", topic: "trig", section: "A", diff: 1,
        q: "Simplify \\( \\dfrac{1 - \\cos^2\\theta}{\\sin\\theta\\cos\\theta} \\).",
        opts: ["\\( \\tan\\theta \\)", "\\( \\dfrac{1}{\\tan\\theta} \\)", "\\( \\sin\\theta \\)", "\\( \\cos\\theta \\)"],
        ans: 0,
        trick: "見到 \\( 1 - \\cos^2\\theta \\) 立即換成 \\( \\sin^2\\theta \\)，約簡 \\( \\sin\\theta \\) 即見答案。",
        explain: "\\( \\dfrac{1 - \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\dfrac{\\sin^2\\theta}{\\sin\\theta\\cos\\theta} = \\dfrac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta \\)。答案：A。"
    },
    {
        id: "trig94", topic: "trig", section: "A", diff: 1,
        q: "A vertical flagpole of height \\( 15 \\) m casts a horizontal shadow of length \\( 15\\sqrt{3} \\) m on level ground. Find the angle of elevation of the sun.",
        opts: ["\\( 15^\\circ \\)", "\\( 60^\\circ \\)", "\\( 30^\\circ \\)", "\\( 45^\\circ \\)"],
        ans: 2,
        trick: "旗杆高為對邊、影長為鄰邊，用 \\( \\tan\\theta = \\dfrac{\\text{高}}{\\text{影長}} \\) 求解。",
        explain: "設太陽的仰角為 \\( \\theta \\)，則 \\( \\tan\\theta = \\dfrac{15}{15\\sqrt{3}} = \\dfrac{1}{\\sqrt{3}} \\Rightarrow \\theta = 30^\\circ \\)。答案：C。"
    },
    {
        id: "trig95", topic: "trig", section: "A", diff: 2,
        q: "Simplify \\( \\tan(270^\\circ - \\theta)\\cos(90^\\circ + \\theta) \\).",
        opts: ["\\( \\sin\\theta \\)", "\\( -\\sin\\theta \\)", "\\( \\cos\\theta \\)", "\\( -\\cos\\theta \\)"],
        ans: 3,
        trick: "奇變偶不變、符號看象限：\\( \\tan(270^\\circ - \\theta) = \\dfrac{1}{\\tan\\theta} \\)（第 III 象限為正），\\( \\cos(90^\\circ + \\theta) = -\\sin\\theta \\)（第 II 象限為負）。",
        explain: "\\( \\tan(270^\\circ - \\theta)\\cos(90^\\circ + \\theta) = \\left(\\dfrac{1}{\\tan\\theta}\\right)(-\\sin\\theta) = \\dfrac{\\cos\\theta}{\\sin\\theta}(-\\sin\\theta) = -\\cos\\theta \\)。答案：D。"
    },
    {
        id: "trig96", topic: "trig", section: "A", diff: 2,
        q: "Find the minimum value of \\( \\dfrac{28}{4 + 3\\cos^2\\theta} \\).",
        opts: ["\\( 7 \\)", "\\( 4 \\)", "\\( 28 \\)", "\\( \\dfrac{28}{5} \\)"],
        ans: 1,
        trick: "正數分式要取最小值，分母必須取最大值！注意 \\( 0 \\le \\cos^2\\theta \\le 1 \\)，切勿誤將 \\( \\cos^2\\theta \\) 設為 \\( -1 \\)。",
        explain: "因 \\( 0 \\le \\cos^2\\theta \\le 1 \\)，分母 \\( 4 + 3\\cos^2\\theta \\) 的最大值為 \\( 4 + 3(1) = 7 \\)。故原式的最小值為 \\( \\dfrac{28}{7} = 4 \\)。答案：B。"
    },
    {
        id: "trig97", topic: "trig", section: "A", diff: 2,
        q: "Find the maximum value and the period of the function \\( y = 3 - 5\\sin(4x) \\), where \\( x \\) is in degrees.",
        opts: [
            "Maximum value \\( = 8 \\), period \\( = 90^\\circ \\)",
            "Maximum value \\( = 8 \\), period \\( = 1440^\\circ \\)",
            "Maximum value \\( = 3 \\), period \\( = 90^\\circ \\)",
            "Maximum value \\( = -2 \\), period \\( = 90^\\circ \\)"
        ],
        ans: 0,
        trick: "當 \\( \\sin(4x) = -1 \\) 時 \\( 3 - 5\\sin(4x) \\) 達最大值；\\( \\sin(bx) \\) 的週期為 \\( \\dfrac{360^\\circ}{b} \\)。",
        explain: "因 \\( -1 \\le \\sin(4x) \\le 1 \\)，函數的最大值為 \\( 3 - 5(-1) = 8 \\)。週期為 \\( \\dfrac{360^\\circ}{4} = 90^\\circ \\)。答案：A。"
    },
    {
        id: "trig98", topic: "trig", section: "A", diff: 2,
        q: "How many roots does the equation \\( 2\\cos^2 x + \\cos x = 0 \\) have for \\( 0^\\circ \\le x < 360^\\circ \\)?",
        opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 5 \\)"],
        ans: 2,
        trick: "切勿兩邊同除以 \\( \\cos x \\)！應抽出公因式 \\( \\cos x \\)，再分別數出每個方程在 \\( [0^\\circ, 360^\\circ) \\) 內的根數。",
        explain: "因式分解得 \\( \\cos x(2\\cos x + 1) = 0 \\)，故 \\( \\cos x = 0 \\)（\\( x = 90^\\circ, 270^\\circ \\)，2 個根）或 \\( \\cos x = -\\dfrac{1}{2} \\)（\\( x = 120^\\circ, 240^\\circ \\)，2 個根）。共有 4 個相異根。答案：C。"
    },
    {
        id: "trig99", topic: "trig", section: "A", diff: 2,
        q: "The area of \\( \\triangle ABC \\) is \\( 18\\sqrt{3}\\text{ cm}^2 \\). If \\( AB = 8 \\) cm, \\( AC = 9 \\) cm and \\( \\angle BAC \\) is obtuse, find \\( \\angle BAC \\).",
        opts: ["\\( 60^\\circ \\)", "\\( 135^\\circ \\)", "\\( 150^\\circ \\)", "\\( 120^\\circ \\)"],
        ans: 3,
        trick: "用面積公式 \\( \\dfrac{1}{2}ab\\sin C \\) 求得 \\( \\sin\\angle BAC \\) 後，謹記題目指明為「鈍角」，須取 \\( 180^\\circ - 60^\\circ \\)。",
        explain: "由面積公式，\\( \\dfrac{1}{2}(8)(9)\\sin\\angle BAC = 18\\sqrt{3} \\Rightarrow 36\\sin\\angle BAC = 18\\sqrt{3} \\Rightarrow \\sin\\angle BAC = \\dfrac{\\sqrt{3}}{2} \\)。因 \\( \\angle BAC \\) 為鈍角，故 \\( \\angle BAC = 180^\\circ - 60^\\circ = 120^\\circ \\)。答案：D。"
    },
    {
        id: "trig100", topic: "trig", section: "A", diff: 2,
        q: "If \\( \\cos\\theta = -\\dfrac{5}{13} \\) and \\( 180^\\circ < \\theta < 270^\\circ \\), find \\( \\tan\\theta \\).",
        opts: ["\\( -\\dfrac{12}{5} \\)", "\\( \\dfrac{12}{5} \\)", "\\( -\\dfrac{12}{13} \\)", "\\( \\dfrac{5}{12} \\)"],
        ans: 1,
        trick: "先以 \\( (5, 12, 13) \\) 定數值，再用 CAST 判斷第 III 象限中 \\( \\tan\\theta > 0 \\)。",
        explain: "因 \\( \\theta \\) 位於第 III 象限，\\( \\sin\\theta < 0 \\) 且 \\( \\tan\\theta > 0 \\)。參考直角三角形對邊為 \\( \\sqrt{13^2 - 5^2} = 12 \\)，故 \\( \\tan\\theta = \\dfrac{12}{5} \\)。答案：B。"
    },
    {
        id: "trig101", topic: "trig", section: "A", diff: 2,
        q: "In \\( \\triangle ABC \\), \\( AB = 6 \\) cm, \\( BC = 10 \\) cm and \\( \\angle ABC = 120^\\circ \\). Find \\( AC \\).",
        opts: ["\\( 14 \\) cm", "\\( 2\\sqrt{19} \\) cm", "\\( 12 \\) cm", "\\( 2\\sqrt{34} \\) cm"],
        ans: 0,
        trick: "小心 \\( \\cos 120^\\circ = -\\dfrac{1}{2} \\) 為負數，代入餘弦公式時負負得正！",
        explain: "由餘弦公式，\\( AC^2 = 6^2 + 10^2 - 2(6)(10)\\cos 120^\\circ = 36 + 100 - 120\\left(-\\dfrac{1}{2}\\right) = 196 \\)，故 \\( AC = 14 \\) cm。答案：A。"
    },
    {
        id: "trig102", topic: "trig", section: "A", diff: 2,
        q: "Find the value of \\( \\sin^2 10^\\circ + \\sin^2 20^\\circ + \\sin^2 70^\\circ + \\sin^2 80^\\circ \\).",
        opts: ["\\( 1 \\)", "\\( \\dfrac{3}{2} \\)", "\\( 2 \\)", "\\( 4 \\)"],
        ans: 2,
        trick: "首尾配對成餘角：\\( \\sin 80^\\circ = \\cos 10^\\circ \\)、\\( \\sin 70^\\circ = \\cos 20^\\circ \\)，每對平方和皆為 1。",
        explain: "利用餘角公式，原式 \\( = (\\sin^2 10^\\circ + \\cos^2 10^\\circ) + (\\sin^2 20^\\circ + \\cos^2 20^\\circ) = 1 + 1 = 2 \\)。答案：C。"
    },
    {
        id: "trig103", topic: "trig", section: "A", diff: 3,
        q: "If \\( \\sin\\theta + \\cos\\theta = \\dfrac{4}{3} \\), find the value of \\( \\sin\\theta\\cos\\theta \\).",
        opts: ["\\( \\dfrac{7}{9} \\)", "\\( \\dfrac{1}{3} \\)", "\\( \\dfrac{5}{18} \\)", "\\( \\dfrac{7}{18} \\)"],
        ans: 3,
        trick: "見到 \\( \\sin\\theta + \\cos\\theta \\) 求 \\( \\sin\\theta\\cos\\theta \\)，直接將等式兩邊平方，套用 \\( \\sin^2\\theta + \\cos^2\\theta = 1 \\)。",
        explain: "兩邊平方得 \\( (\\sin\\theta + \\cos\\theta)^2 = \\dfrac{16}{9} \\Rightarrow \\sin^2\\theta + 2\\sin\\theta\\cos\\theta + \\cos^2\\theta = \\dfrac{16}{9} \\)。即 \\( 1 + 2\\sin\\theta\\cos\\theta = \\dfrac{16}{9} \\Rightarrow \\sin\\theta\\cos\\theta = \\dfrac{7}{18} \\)。答案：D。"
    },
    {
        id: "trig104", topic: "trig", section: "A", diff: 3,
        q: "How many roots does the equation \\( \\sin x = 2\\sin x\\cos x \\) have for \\( 0^\\circ \\le x \\le 360^\\circ \\)?",
        opts: ["\\( 2 \\)", "\\( 5 \\)", "\\( 4 \\)", "\\( 3 \\)"],
        ans: 1,
        trick: "兩大陷阱：(1) 切勿約去 \\( \\sin x \\)；(2) 範圍包含等號 \\( 360^\\circ \\)，故 \\( \\sin x = 0 \\) 有 \\( 0^\\circ, 180^\\circ, 360^\\circ \\) 共 3 個根！",
        explain: "移項因式分解得 \\( \\sin x(1 - 2\\cos x) = 0 \\)。當 \\( \\sin x = 0 \\) 時，\\( x = 0^\\circ, 180^\\circ, 360^\\circ \\)（3 個根）；當 \\( \\cos x = \\dfrac{1}{2} \\) 時，\\( x = 60^\\circ, 300^\\circ \\)（2 個根）。共有 5 個根。答案：B。"
    },
    {
        id: "trig105", topic: "trig", section: "A", diff: 3,
        q: "A ship sails \\( 12 \\) km from port \\( A \\) on a true bearing of \\( 065^\\circ \\) to port \\( B \\), and then sails \\( 16 \\) km on a true bearing of \\( 155^\\circ \\) to port \\( C \\). Find the true bearing of \\( C \\) from \\( A \\), correct to the nearest degree.",
        opts: ["\\( 118^\\circ \\)", "\\( 102^\\circ \\)", "\\( 128^\\circ \\)", "\\( 012^\\circ \\)"],
        ans: 0,
        trick: "先驗夾角：\\( 155^\\circ - 65^\\circ = 90^\\circ \\)，代表航段 \\( AB \\perp BC \\)！直接用直角三角形求 \\( \\angle BAC \\) 再加 \\( 65^\\circ \\)。",
        explain: "在 \\( B \\) 點，\\( A \\) 的方向為 \\( 065^\\circ + 180^\\circ = 245^\\circ \\)，故 \\( \\angle ABC = 245^\\circ - 155^\\circ = 90^\\circ \\)。在直角 \\( \\triangle ABC \\) 中，\\( \\tan\\angle BAC = \\dfrac{16}{12} = \\dfrac{4}{3} \\Rightarrow \\angle BAC \\approx 53.13^\\circ \\)。因此由 \\( A \\) 測得 \\( C \\) 的真方位角為 \\( 65^\\circ + 53.13^\\circ = 118.13^\\circ \\approx 118^\\circ \\)。答案：A。"
    },
    {
        id: "trig106", topic: "trig", section: "A", diff: 3,
        q: "From the top of a building \\( A \\) of height \\( 30 \\) m, the angle of elevation of the top of a taller building \\( B \\) is \\( 30^\\circ \\) and the angle of depression of the bottom of building \\( B \\) is \\( 45^\\circ \\). Both buildings stand vertically on the same horizontal ground. Find the height of building \\( B \\).",
        opts: ["\\( 30\\sqrt{3} \\) m", "\\( (30 + 30\\sqrt{3}) \\) m", "\\( (30 + 10\\sqrt{3}) \\) m", "\\( (30 + 15\\sqrt{3}) \\) m"],
        ans: 2,
        trick: "先用下方 \\( 45^\\circ \\) 直角三角形秒得兩樓水平距離 \\( d = 30 \\) m，再用上方 \\( 30^\\circ \\) 求高出部分。",
        explain: "設兩座建築物之間的水平距離為 \\( d \\)。由俯角 \\( 45^\\circ \\) 得 \\( \\tan 45^\\circ = \\dfrac{30}{d} \\Rightarrow d = 30 \\) m。建築物 \\( B \\) 高出 \\( A \\) 的高度為 \\( 30\\tan 30^\\circ = \\dfrac{30}{\\sqrt{3}} = 10\\sqrt{3} \\) m，故建築物 \\( B \\) 的總高度為 \\( (30 + 10\\sqrt{3}) \\) m。答案：C。"
    },
    {
        id: "trig107", topic: "trig", section: "A", diff: 3,
        q: "If \\( 90^\\circ < \\theta < 180^\\circ \\), which of the following must be negative?<br>I. \\( \\sin(180^\\circ + \\theta) \\)<br>II. \\( \\sin(270^\\circ + \\theta) \\)<br>III. \\( \\tan(270^\\circ - \\theta) \\)",
        opts: ["I only", "I and II only", "II and III only", "I and III only"],
        ans: 3,
        trick: "代特殊值 \\( \\theta = 120^\\circ \\) 秒殺：分別檢驗 \\( \\sin 300^\\circ \\)、\\( \\sin 390^\\circ \\)、\\( \\tan 150^\\circ \\) 的正負號！",
        explain: "當 \\( 90^\\circ < \\theta < 180^\\circ \\) 時：I. \\( 270^\\circ < 180^\\circ + \\theta < 360^\\circ \\)（第 IV 象限），故 \\( \\sin(180^\\circ + \\theta) < 0 \\)（正確）。II. \\( 360^\\circ < 270^\\circ + \\theta < 450^\\circ \\)（第 I 象限），故 \\( \\sin(270^\\circ + \\theta) > 0 \\)（錯誤）。III. \\( 90^\\circ < 270^\\circ - \\theta < 180^\\circ \\)（第 II 象限），故 \\( \\tan(270^\\circ - \\theta) < 0 \\)（正確）。答案：D。"
    },
    {
        id: "trig108", topic: "trig", section: "A", diff: 3,
        q: "The graph of \\( y = a\\cos(bx) + c \\) (where \\( a < 0 \\), \\( b > 0 \\) and \\( x \\) is in degrees) has a maximum value of \\( 11 \\), a minimum value of \\( -3 \\) and a period of \\( 180^\\circ \\). Find the value of \\( a + b + c \\).",
        opts: ["\\( 13 \\)", "\\( -1 \\)", "\\( -5 \\)", "\\( 5 \\)"],
        ans: 1,
        trick: "特別留意題目給定 \\( a < 0 \\)！振幅 \\( |a| = \\dfrac{\\text{大}-\\text{小}}{2} \\)，中線 \\( c = \\dfrac{\\text{大}+\\text{小}}{2} \\)，故 \\( a \\) 須取負值。",
        explain: "振幅 \\( |a| = \\dfrac{11 - (-3)}{2} = 7 \\)，因 \\( a < 0 \\) 故 \\( a = -7 \\)。中線 \\( c = \\dfrac{11 + (-3)}{2} = 4 \\)。週期 \\( \\dfrac{360^\\circ}{b} = 180^\\circ \\Rightarrow b = 2 \\)。因此 \\( a + b + c = -7 + 2 + 4 = -1 \\)。答案：B。"
    },
    {
        id: "trig109", topic: "trig", section: "B", diff: 3,
        q: "In \\( \\triangle ABC \\), \\( AB = 10 \\) cm, \\( BC = 6 \\) cm and \\( \\angle BAC = 30^\\circ \\). Find the difference between the two possible values of \\( \\angle ACB \\), correct to the nearest degree.",
        opts: ["\\( 67^\\circ \\)", "\\( 56^\\circ \\)", "\\( 124^\\circ \\)", "\\( 34^\\circ \\)"],
        ans: 0,
        trick: "正弦公式兩解情況（SSA）：若銳角解為 \\( \\alpha \\)，則鈍角解為 \\( 180^\\circ - \\alpha \\)，兩者之差為 \\( 180^\\circ - 2\\alpha \\)。",
        explain: "由正弦公式，\\( \\dfrac{\\sin\\angle ACB}{10} = \\dfrac{\\sin 30^\\circ}{6} \\Rightarrow \\sin\\angle ACB = \\dfrac{5}{6} \\)。銳角解 \\( \\alpha \\approx 56.44^\\circ \\)，鈍角解 \\( 180^\\circ - \\alpha \\approx 123.56^\\circ \\)（\\( 123.56^\\circ + 30^\\circ < 180^\\circ \\)，兩解均成立）。兩角之差為 \\( 123.56^\\circ - 56.44^\\circ = 67.12^\\circ \\approx 67^\\circ \\)。答案：A。"
    },
    {
        id: "trig110", topic: "trig", section: "B", diff: 3,
        q: "How many roots does the equation \\( 2\\sin^2 x - 5\\cos x + 1 = 0 \\) have for \\( 0^\\circ \\le x < 360^\\circ \\)?",
        opts: ["\\( 0 \\)", "\\( 1 \\)", "\\( 2 \\)", "\\( 4 \\)"],
        ans: 2,
        trick: "將 \\( \\sin^2 x \\) 換成 \\( 1 - \\cos^2 x \\) 化為 \\( \\cos x \\) 的二次方程，並記得捨去超出 \\( [-1, 1] \\) 的根！",
        explain: "\\( 2(1 - \\cos^2 x) - 5\\cos x + 1 = 0 \\Rightarrow 2\\cos^2 x + 5\\cos x - 3 = 0 \\Rightarrow (2\\cos x - 1)(\\cos x + 3) = 0 \\)。因 \\( \\cos x = -3 \\) 無實解（捨去），只得 \\( \\cos x = \\dfrac{1}{2} \\)，在 \\( [0^\\circ, 360^\\circ) \\) 內有 \\( x = 60^\\circ, 300^\\circ \\) 共 2 個根。答案：C。"
    },
    {
        id: "trig111", topic: "trig", section: "B", diff: 3,
        q: "In a cuboid \\( ABCDEFGH \\) with rectangular base \\( ABCD \\) and vertical edges \\( AE, BF, CG, DH \\), \\( AB = 3 \\) cm, \\( BC = 12 \\) cm and \\( BF = 4 \\) cm. Find \\( \\sin\\theta \\), where \\( \\theta \\) is the angle between the diagonal \\( AG \\) and the plane \\( ABFE \\).",
        opts: ["\\( \\dfrac{4}{13} \\)", "\\( \\dfrac{3}{13} \\)", "\\( \\dfrac{5}{13} \\)", "\\( \\dfrac{12}{13} \\)"],
        ans: 3,
        trick: "找線與面的投影：\\( GF \\perp \\) 平面 \\( ABFE \\)，故 \\( AG \\) 在平面 \\( ABFE \\) 上的投影是 \\( AF \\)，\\( \\sin\\theta = \\dfrac{GF}{AG} \\)！",
        explain: "因 \\( GF \\perp \\) 平面 \\( ABFE \\)，故 \\( AG \\) 與平面 \\( ABFE \\) 的交角為 \\( \\angle GAF \\)。空間對角線 \\( AG = \\sqrt{3^2 + 12^2 + 4^2} = \\sqrt{169} = 13 \\) cm，而 \\( GF = BC = 12 \\) cm，故 \\( \\sin\\theta = \\dfrac{GF}{AG} = \\dfrac{12}{13} \\)。答案：D。"
    },
    {
        id: "trig112", topic: "trig", section: "B", diff: 3,
        q: "A right pyramid \\( VABCD \\) has a square base \\( ABCD \\) of side \\( 6\\sqrt{2} \\) cm and slant edge \\( VA = 12 \\) cm. Find the angle between the slant edge \\( VA \\) and the base \\( ABCD \\).",
        opts: ["\\( 30^\\circ \\)", "\\( 60^\\circ \\)", "\\( 45^\\circ \\)", "\\( 75^\\circ \\)"],
        ans: 1,
        trick: "先算底面正方形對角線一半 \\( OA = \\dfrac{\\sqrt{2}}{2}\\times \\text{邊長} \\)，再用 \\( \\cos\\angle VAO = \\dfrac{OA}{VA} \\) 秒求角。",
        explain: "設 \\( O \\) 為底面正方形 \\( ABCD \\) 的中心，則 \\( VO \\perp \\) 平面 \\( ABCD \\)，所求交角為 \\( \\angle VAO \\)。底面對角線 \\( AC = 6\\sqrt{2} \\times \\sqrt{2} = 12 \\) cm，故 \\( OA = 6 \\) cm。\\( \\cos\\angle VAO = \\dfrac{OA}{VA} = \\dfrac{6}{12} = \\dfrac{1}{2} \\Rightarrow \\angle VAO = 60^\\circ \\)。答案：B。"
    },
    {
        id: "trig113", topic: "trig", section: "B", diff: 3,
        q: "In \\( \\triangle ABC \\), \\( AB = 13 \\) cm, \\( BC = 14 \\) cm and \\( CA = 15 \\) cm. Find the shortest distance from \\( A \\) to \\( BC \\).",
        opts: ["\\( 12 \\) cm", "\\( 11.2 \\) cm", "\\( 12.9 \\) cm", "\\( 10 \\) cm"],
        ans: 0,
        trick: "用希羅公式（Heron's formula）求面積 \\( 84 \\)，或記住經典 \\( (13, 14, 15) \\) 三角形可拆成 \\( (5, 12, 13) \\) 與 \\( (9, 12, 15) \\)，高即為 12！",
        explain: "由餘弦公式，\\( \\cos\\angle ABC = \\dfrac{13^2 + 14^2 - 15^2}{2(13)(14)} = \\dfrac{140}{364} = \\dfrac{5}{13} \\)，故 \\( \\sin\\angle ABC = \\dfrac{12}{13} \\)。點 \\( A \\) 至 \\( BC \\) 的最短距離為 \\( AB\\sin\\angle ABC = 13 \\times \\dfrac{12}{13} = 12 \\) cm。答案：A。"
    },
    {
        id: "trig114", topic: "trig", section: "B", diff: 3,
        q: "In a right triangular prism \\( ABCDEF \\) with horizontal base \\( \\triangle ABC \\) and vertical edges \\( AD, BE, CF \\), \\( \\angle BAC = 90^\\circ \\), \\( AB = 15 \\) cm, \\( AC = 20 \\) cm and \\( AD = 12\\sqrt{3} \\) cm. Find the angle between the plane \\( DBC \\) and the base \\( ABC \\).",
        opts: ["\\( 30^\\circ \\)", "\\( 45^\\circ \\)", "\\( 60^\\circ \\)", "\\( 53^\\circ \\)"],
        ans: 2,
        trick: "三垂線定理求二面角：先由直角三角形等面積法求 \\( A \\) 至交線 \\( BC \\) 的垂直距離 \\( AM = \\dfrac{15 \\times 20}{25} = 12 \\)，再算 \\( \\tan\\theta = \\dfrac{AD}{AM} \\)。",
        explain: "在直角 \\( \\triangle ABC \\) 中，\\( BC = \\sqrt{15^2 + 20^2} = 25 \\) cm。作 \\( AM \\perp BC \\) 於 \\( M \\)，由面積法得 \\( AM = \\dfrac{15 \\times 20}{25} = 12 \\) cm。因 \\( DA \\perp \\) 平面 \\( ABC \\)，故 \\( DM \\perp BC \\)，兩平面交角為 \\( \\angle DMA \\)。\\( \\tan\\angle DMA = \\dfrac{AD}{AM} = \\dfrac{12\\sqrt{3}}{12} = \\sqrt{3} \\Rightarrow \\angle DMA = 60^\\circ \\)。答案：C。"
    },
    {
        id: "trig115", topic: "trig", section: "B", diff: 4,
        q: "Find the range of values of \\( k \\) such that the equation \\( 2\\sin^2 x + 4\\cos x + k = 0 \\) has real roots.",
        opts: ["\\( k \\ge -4 \\)", "\\( -2 \\le k \\le 4 \\)", "\\( -4 \\le k \\le 2 \\)", "\\( -4 \\le k \\le 4 \\)"],
        ans: 3,
        trick: "5** 必考陷阱：千萬不可只用判別式 \\( \\Delta \\ge 0 \\)！必須將 \\( k \\) 寫成 \\( t = \\cos x \\in [-1, 1] \\) 的二次函數，求其在閉區間 \\( [-1, 1] \\) 上的值域！",
        explain: "設 \\( t = \\cos x \\)，則 \\( -1 \\le t \\le 1 \\)。原方程化為 \\( 2(1 - t^2) + 4t + k = 0 \\Rightarrow k = 2t^2 - 4t - 2 = 2(t - 1)^2 - 4 \\)。在 \\( t \\in [-1, 1] \\) 上，當 \\( t = 1 \\) 時 \\( k \\) 達最小值 \\( -4 \\)；當 \\( t = -1 \\) 時 \\( k \\) 達最大值 \\( 2(-2)^2 - 4 = 4 \\)。故 \\( -4 \\le k \\le 4 \\)。答案：D。"
    },
    {
        id: "trig116", topic: "trig", section: "B", diff: 4,
        q: "A triangular paper card \\( ABC \\) has \\( AB = AC = 6 \\) cm and \\( \\angle BAC = 90^\\circ \\), and \\( D \\) is the midpoint of \\( BC \\). The card is folded along \\( AD \\) so that the angle between the planes \\( ABD \\) and \\( ACD \\) is \\( 60^\\circ \\). Find \\( \\cos\\angle BAC \\) after folding.",
        opts: ["\\( \\dfrac{1}{2} \\)", "\\( \\dfrac{3}{4} \\)", "\\( \\dfrac{1}{4} \\)", "\\( \\dfrac{\\sqrt{3}}{2} \\)"],
        ans: 1,
        trick: "摺紙題口訣：摺痕垂直底邊 \\( AD \\perp BC \\)，故二面角正是 \\( \\angle BDC = 60^\\circ \\)！由等邊 \\( \\triangle BDC \\) 得出新 \\( BC \\)，再於 \\( \\triangle ABC \\) 用餘弦公式。",
        explain: "摺疊前，\\( BC = 6\\sqrt{2} \\) cm，\\( D \\) 為中點且 \\( AD \\perp BC \\)，故 \\( BD = DC = 3\\sqrt{2} \\) cm。摺疊後 \\( \\angle BDC = 60^\\circ \\)，因 \\( BD = DC \\)，\\( \\triangle BDC \\) 為等邊三角形，得新 \\( BC = 3\\sqrt{2} \\) cm。在 \\( \\triangle ABC \\) 中，\\( \\cos\\angle BAC = \\dfrac{6^2 + 6^2 - (3\\sqrt{2})^2}{2(6)(6)} = \\dfrac{54}{72} = \\dfrac{3}{4} \\)。答案：B。"
    },
    {
        id: "trig117", topic: "trig", section: "B", diff: 4,
        q: "A right pyramid \\( VABCD \\) has a square base \\( ABCD \\) and all 8 edges of the pyramid have the same length. Let \\( \\theta \\) be the angle between the planes \\( VAB \\) and \\( VBC \\). Find \\( \\sin\\theta \\).",
        opts: ["\\( \\dfrac{2\\sqrt{2}}{3} \\)", "\\( \\dfrac{1}{3} \\)", "\\( \\dfrac{\\sqrt{2}}{3} \\)", "\\( \\dfrac{\\sqrt{3}}{2} \\)"],
        ans: 0,
        trick: "設所有棱長為 2，則 \\( \\triangle VAB \\) 及 \\( \\triangle VBC \\) 皆為等邊三角形；取公共棱 \\( VB \\) 中點 \\( M \\)，於 \\( \\triangle AMC \\) 用餘弦公式求 \\( \\cos\\angle AMC \\) 再轉 \\( \\sin\\theta \\)。",
        explain: "設所有棱長為 2，並設 \\( M \\) 為 \\( VB \\) 中點。因 \\( \\triangle VAB \\) 與 \\( \\triangle VBC \\) 皆為等邊三角形，故 \\( AM \\perp VB \\)、\\( CM \\perp VB \\)，且 \\( AM = CM = \\sqrt{3} \\)。底面對角線 \\( AC = 2\\sqrt{2} \\)。在 \\( \\triangle AMC \\) 中，\\( \\cos\\angle AMC = \\dfrac{(\\sqrt{3})^2 + (\\sqrt{3})^2 - (2\\sqrt{2})^2}{2(\\sqrt{3})(\\sqrt{3})} = -\\dfrac{1}{3} \\)，故 \\( \\sin\\theta = \\sqrt{1 - \\left(-\\dfrac{1}{3}\\right)^2} = \\dfrac{2\\sqrt{2}}{3} \\)。答案：A。"
    },
    {
        id: "trig118", topic: "trig", section: "B", diff: 4,
        q: "A vertical tower \\( OT \\) stands on horizontal ground. Points \\( A \\) and \\( B \\) lie on the horizontal ground such that \\( A \\) is due east of \\( O \\) and \\( B \\) is in the direction \\( \\text{S}60^\\circ\\text{W} \\) from \\( O \\). The angles of elevation of \\( T \\) from \\( A \\) and \\( B \\) are \\( 45^\\circ \\) and \\( 30^\\circ \\) respectively. If \\( AB = 14 \\) m, find the height of the tower.",
        opts: ["\\( 7 \\) m", "\\( 2\\sqrt{3} \\) m", "\\( 2\\sqrt{7} \\) m", "\\( 14 \\) m"],
        ans: 2,
        trick: "3D 方位角標準解法：以塔高 \\( h \\) 表示 \\( OA = h \\) 與 \\( OB = \\sqrt{3}h \\)，由方位角定出 \\( \\angle AOB = 150^\\circ \\)，於水平 \\( \\triangle OAB \\) 用餘弦公式解 \\( h \\)。",
        explain: "設塔高 \\( OT = h \\)，則 \\( OA = \\dfrac{h}{\\tan 45^\\circ} = h \\)，\\( OB = \\dfrac{h}{\\tan 30^\\circ} = \\sqrt{3}h \\)。由方位角知 \\( \\angle AOB = 90^\\circ + 60^\\circ = 150^\\circ \\)。在 \\( \\triangle OAB \\) 中，\\( 14^2 = h^2 + 3h^2 - 2(h)(\\sqrt{3}h)\\cos 150^\\circ = 4h^2 + 3h^2 = 7h^2 \\Rightarrow h^2 = 28 \\Rightarrow h = 2\\sqrt{7} \\) m。答案：C。"
    },
    {
        id: "trig119", topic: "trig", section: "B", diff: 4,
        q: "Find the sum of all roots of the equation \\( 3\\sin^2 x - 2\\sin x - 1 = 0 \\) for \\( 0^\\circ \\le x < 360^\\circ \\).",
        opts: ["\\( 270^\\circ \\)", "\\( 450^\\circ \\)", "\\( 540^\\circ \\)", "\\( 630^\\circ \\)"],
        ans: 3,
        trick: "5** 對稱性秒殺：\\( \\sin x = -\\dfrac{1}{3} \\) 無須計出具體角度！其第 III、IV 象限兩根 \\( (180^\\circ + \\alpha) \\) 與 \\( (360^\\circ - \\alpha) \\) 之和必為 \\( 540^\\circ \\)！",
        explain: "因式分解得 \\( (3\\sin x + 1)(\\sin x - 1) = 0 \\)。當 \\( \\sin x = 1 \\) 時，唯一根為 \\( x = 90^\\circ \\)。當 \\( \\sin x = -\\dfrac{1}{3} \\) 時，設參考角為 \\( \\alpha \\)，則兩根為 \\( 180^\\circ + \\alpha \\) 及 \\( 360^\\circ - \\alpha \\)，其和為 \\( 540^\\circ \\)。所有根之和為 \\( 90^\\circ + 540^\\circ = 630^\\circ \\)。答案：D。"
    },
    {
        id: "trig120", topic: "trig", section: "B", diff: 4,
        q: "In a cube \\( ABCDEFGH \\) with base \\( ABCD \\) and vertical edges \\( AE, BF, CG, DH \\), \\( M \\) and \\( N \\) are the midpoints of \\( BC \\) and \\( CD \\) respectively. Find \\( \\tan\\theta \\), where \\( \\theta \\) is the angle between the plane \\( GMN \\) and the base \\( ABCD \\).",
        opts: ["\\( \\sqrt{2} \\)", "\\( 2\\sqrt{2} \\)", "\\( 2 \\)", "\\( \\dfrac{\\sqrt{2}}{2} \\)"],
        ans: 1,
        trick: "設正方體邊長為 2，則 \\( CM = CN = 1 \\)、\\( CG = 2 \\)；由 \\( C \\) 作 \\( CK \\perp MN \\)，得 \\( CK = \\dfrac{\\sqrt{2}}{2} \\)，再算 \\( \\tan\\theta = \\dfrac{CG}{CK} \\)。",
        explain: "設正方體邊長為 2，則 \\( CM = CN = 1 \\)、\\( CG = 2 \\)。設 \\( K \\) 為 \\( MN \\) 的中點，在等腰直角 \\( \\triangle CMN \\) 中，\\( CK \\perp MN \\) 且 \\( CK = \\dfrac{1}{\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2} \\)。因 \\( GC \\perp \\) 底面 \\( ABCD \\)，由三垂線定理知 \\( GK \\perp MN \\)，故交角 \\( \\theta = \\angle GKC \\)。\\( \\tan\\theta = \\dfrac{CG}{CK} = \\dfrac{2}{\\sqrt{2}/2} = 2\\sqrt{2} \\)。答案：B。"
    }
);
