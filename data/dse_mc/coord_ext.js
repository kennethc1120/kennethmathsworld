// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：直線、圓方程與軌跡
DSE_MC_BANK.push(
    {
        id: "coord17", topic: "coord", section: "A", diff: 1,
        q: "<svg viewBox='0 0 320 220' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin-bottom:10px;display:block;'><line x1='30' y1='130' x2='290' y2='130' stroke='#64748b' stroke-width='1.2'/><line x1='90' y1='15' x2='90' y2='205' stroke='#64748b' stroke-width='1.2'/><text x='280' y='145' fill='#e2e8f0' font-size='12'>x</text><text x='96' y='26' fill='#e2e8f0' font-size='12'>y</text><text x='75' y='145' fill='#e2e8f0' font-size='12'>O</text><line x1='54' y1='21' x2='240' y2='160.5' stroke='#56ccf2' stroke-width='2.2'/><line x1='60' y1='190' x2='245' y2='66.7' stroke='#ffd166' stroke-width='2.2'/><path d='M 181 122 L 188 112.7 L 197.3 119.7' fill='none' stroke='#4ecca3' stroke-width='1.5'/><circle cx='90' cy='48' r='3.5' fill='#56ccf2'/><circle cx='190' cy='130' r='3.5' fill='#ffd166'/><text x='96' y='46' fill='#e2e8f0' font-size='12'>A(0, 6)</text><text x='194' y='146' fill='#e2e8f0' font-size='12'>B(4, 0)</text><text x='55' y='35' fill='#56ccf2' font-size='12'>L₁</text><text x='232' y='62' fill='#ffd166' font-size='12'>L₂</text></svg>In the figure, the straight line \\(L_1\\) passes through \\(A(0, 6)\\) and \\(B(4, 0)\\). The straight line \\(L_2\\) is perpendicular to \\(L_1\\) and passes through \\(B\\). Find the \\(y\\)-intercept of \\(L_2\\).",
        opts: [
            "\\(-\\frac{8}{3}\\)",
            "\\(-\\frac{3}{2}\\)",
            "\\(\\frac{8}{3}\\)",
            "\\(-6\\)"
        ],
        ans: 0,
        trick: "兩垂直線斜率積為 \\(-1\\)：\\(m_1 = -\\frac{3}{2} \\Rightarrow m_2 = \\frac{2}{3}\\)，代入 \\(B(4,0)\\) 即得截距。",
        explain: "\\(L_1\\) 的斜率 \\(m_1 = \\frac{0-6}{4-0} = -\\frac{3}{2}\\)。<br>因 \\(L_2 \\perp L_1\\)，故 \\(L_2\\) 的斜率 \\(m_2 = \\frac{2}{3}\\)。<br>\\(L_2\\) 的方程為 \\(y - 0 = \\frac{2}{3}(x - 4)\\)，即 \\(y = \\frac{2}{3}x - \\frac{8}{3}\\)。<br>因此 \\(L_2\\) 的 \\(y\\)-截距為 \\(-\\frac{8}{3}\\)。"
    },
    {
        id: "coord18", topic: "coord", section: "A", diff: 1, lockOrder: true,
        q: "The straight line \\(L: px + qy - 12 = 0\\) has an \\(x\\)-intercept of \\(-3\\) and a \\(y\\)-intercept of \\(4\\). Which of the following are true?<br>I. \\(p = -4\\)<br>II. \\(q = 3\\)<br>III. \\(L\\) passes through \\((3, 8)\\).",
        opts: [
            "I and II only",
            "I, II and III",
            "I and III only",
            "II and III only"
        ],
        ans: 1,
        trick: "代 \\((-3, 0)\\) 及 \\((0, 4)\\) 即秒出 \\(p = -4, q = 3\\)，再將 \\((3, 8)\\) 代入驗算。",
        explain: "代入 \\(x\\)-截距點 \\((-3, 0)\\)：\\(p(-3) - 12 = 0 \\Rightarrow p = -4\\)（I 正確）。<br>代入 \\(y\\)-截距點 \\((0, 4)\\)：\\(q(4) - 12 = 0 \\Rightarrow q = 3\\)（II 正確）。<br>故 \\(L\\) 的方程為 \\(-4x + 3y - 12 = 0\\)。<br>代入 \\((3, 8)\\)：\\(-4(3) + 3(8) - 12 = -12 + 24 - 12 = 0\\)（III 正確）。"
    },
    {
        id: "coord19", topic: "coord", section: "A", diff: 1,
        q: "If the straight lines \\(3x - ky + 7 = 0\\) and \\(6x + 4y - 5 = 0\\) are parallel, find \\(k\\).",
        opts: [
            "\\(-\\frac{9}{2}\\)",
            "\\(2\\)",
            "\\(-2\\)",
            "\\(\\frac{9}{2}\\)"
        ],
        ans: 2,
        trick: "兩線平行 \\(\\Rightarrow\\) 係數成比例：\\(\\frac{3}{6} = \\frac{-k}{4} \\Rightarrow k = -2\\)。",
        explain: "第一條直線的斜率為 \\(\\frac{3}{k}\\)；第二條直線的斜率為 \\(-\\frac{6}{4} = -\\frac{3}{2}\\)。<br>由於兩直線平行，它們的斜率相等：<br>\\(\\frac{3}{k} = -\\frac{3}{2} \\Rightarrow k = -2\\)。"
    },
    {
        id: "coord20", topic: "coord", section: "A", diff: 1,
        q: "\\(M(5, -1)\\) is the mid-point of the line segment joining \\(P(2, 3)\\) and \\(Q(a, b)\\). Find the distance between \\(P\\) and \\(Q\\).",
        opts: [
            "\\(5\\)",
            "\\(2\\sqrt{13}\\)",
            "\\(8\\)",
            "\\(10\\)"
        ],
        ans: 3,
        trick: "不用求 \\(Q\\)！先算 \\(PM = \\sqrt{(5-2)^2+(-1-3)^2} = 5\\)，故 \\(PQ = 2PM = 10\\)。",
        explain: "由中點公式，\\(PQ = 2PM\\)。<br>\\(PM = \\sqrt{(5 - 2)^2 + (-1 - 3)^2} = \\sqrt{3^2 + (-4)^2} = 5\\)。<br>因此 \\(PQ = 2 \\times 5 = 10\\)。"
    },
    {
        id: "coord21", topic: "coord", section: "A", diff: 1,
        q: "<svg viewBox='0 0 320 220' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin-bottom:10px;display:block;'><line x1='20' y1='95' x2='300' y2='95' stroke='#64748b' stroke-width='1.2'/><line x1='110' y1='15' x2='110' y2='205' stroke='#64748b' stroke-width='1.2'/><text x='290' y='110' fill='#e2e8f0' font-size='12'>x</text><text x='116' y='26' fill='#e2e8f0' font-size='12'>y</text><circle cx='164' cy='131' r='68' fill='none' stroke='#56ccf2' stroke-width='2.2'/><line x1='164' y1='131' x2='96' y2='80' stroke='#ffd166' stroke-width='1.8' stroke-dasharray='4,3'/><circle cx='164' cy='131' r='3.5' fill='#ffd166'/><circle cx='96' cy='80' r='3.5' fill='#ff6b9d'/><text x='170' y='136' fill='#e2e8f0' font-size='12'>C(3, -2)</text><text x='42' y='76' fill='#e2e8f0' font-size='12'>A(-1, 1)</text></svg>In the figure, a circle centred at \\(C(3, -2)\\) passes through \\(A(-1, 1)\\). Find the equation of the circle.",
        opts: [
            "\\(x^2 + y^2 - 6x + 4y - 25 = 0\\)",
            "\\(x^2 + y^2 + 6x - 4y - 12 = 0\\)",
            "\\(x^2 + y^2 - 6x + 4y - 12 = 0\\)",
            "\\(x^2 + y^2 - 6x + 4y + 8 = 0\\)"
        ],
        ans: 2,
        trick: "圓心 \\((3, -2)\\) 即選 \\(-6x + 4y\\)，再代 \\(A(-1, 1)\\) 驗算常數項：\\(1+1+6+4-12 = 0\\)。",
        explain: "半徑 \\(r = CA = \\sqrt{(3 - (-1))^2 + (-2 - 1)^2} = \\sqrt{4^2 + (-3)^2} = 5\\)。<br>圓方程為 \\((x - 3)^2 + (y + 2)^2 = 5^2\\)。<br>展開得 \\(x^2 - 6x + 9 + y^2 + 4y + 4 = 25\\)，即 \\(x^2 + y^2 - 6x + 4y - 12 = 0\\)。"
    },
    {
        id: "coord22", topic: "coord", section: "A", diff: 1,
        q: "Find the radius of the circle \\(2x^2 + 2y^2 - 8x + 12y - 24 = 0\\).",
        opts: [
            "\\(5\\)",
            "\\(\\sqrt{76}\\)",
            "\\(7\\)",
            "\\(\\sqrt{13}\\)"
        ],
        ans: 0,
        trick: "先全式除以 \\(2\\) 化為標準一般式 \\(x^2 + y^2 - 4x + 6y - 12 = 0\\)，再計 \\(\\sqrt{2^2 + (-3)^2 + 12} = 5\\)。",
        explain: "將方程兩邊除以 \\(2\\)：\\(x^2 + y^2 - 4x + 6y - 12 = 0\\)。<br>圓心為 \\((2, -3)\\)。<br>半徑 \\(r = \\sqrt{2^2 + (-3)^2 - (-12)} = \\sqrt{4 + 9 + 12} = \\sqrt{25} = 5\\)。"
    },
    {
        id: "coord23", topic: "coord", section: "A", diff: 2,
        q: "\\(A(-2, 5)\\) and \\(B(4, -3)\\) are two points in a rectangular coordinate plane. If \\(P\\) is a moving point such that \\(PA = PB\\), find the equation of the locus of \\(P\\).",
        opts: [
            "\\(4x + 3y - 7 = 0\\)",
            "\\(3x - 4y - 1 = 0\\)",
            "\\(3x + 4y - 7 = 0\\)",
            "\\(3x - 4y + 1 = 0\\)"
        ],
        ans: 3,
        trick: "\\(PA = PB\\) 的軌跡是 \\(AB\\) 的垂直平分線：中點 \\((1, 1)\\) 代入各選項即秒殺！",
        explain: "動點 \\(P\\) 與 \\(A\\)、\\(B\\) 等距，故軌跡為線段 \\(AB\\) 的垂直平分線。<br>\\(AB\\) 的中點 \\(M = \\left(\\frac{-2+4}{2}, \\frac{5-3}{2}\\right) = (1, 1)\\)。<br>\\(AB\\) 的斜率 \\(= \\frac{-3-5}{4-(-2)} = -\\frac{4}{3}\\)，故垂直平分線的斜率為 \\(\\frac{3}{4}\\)。<br>方程為 \\(y - 1 = \\frac{3}{4}(x - 1) \\Rightarrow 3x - 4y + 1 = 0\\)。"
    },
    {
        id: "coord24", topic: "coord", section: "A", diff: 2,
        q: "In a polar coordinate system, \\(O\\) is the pole. The polar coordinates of \\(P\\) and \\(Q\\) are \\((6, 40^\\circ)\\) and \\((8, 130^\\circ)\\) respectively. Find the perimeter of \\(\\triangle OPQ\\).",
        opts: [
            "\\(14\\)",
            "\\(24\\)",
            "\\(28\\)",
            "\\(48\\)"
        ],
        ans: 1,
        trick: "\\(\\angle POQ = 130^\\circ - 40^\\circ = 90^\\circ\\)，即 \\(6\\text{-}8\\text{-}10\\) 直角三角形，周界 \\(= 6+8+10 = 24\\)。",
        explain: "\\(\\angle POQ = 130^\\circ - 40^\\circ = 90^\\circ\\)。<br>由畢氏定理，\\(PQ = \\sqrt{OP^2 + OQ^2} = \\sqrt{6^2 + 8^2} = 10\\)。<br>\\(\\triangle OPQ\\) 的周界 \\(= 6 + 8 + 10 = 24\\)。"
    },
    {
        id: "coord25", topic: "coord", section: "A", diff: 2,
        q: "<svg viewBox='0 0 320 220' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin-bottom:10px;display:block;'><line x1='30' y1='175' x2='290' y2='175' stroke='#64748b' stroke-width='1.2'/><line x1='60' y1='20' x2='60' y2='200' stroke='#64748b' stroke-width='1.2'/><polygon points='60,175 230,175 60,55' fill='rgba(78,204,163,0.22)'/><line x1='40' y1='40.9' x2='260' y2='196.2' stroke='#56ccf2' stroke-width='2.2'/><circle cx='230' cy='175' r='3.5' fill='#ffd166'/><circle cx='60' cy='55' r='3.5' fill='#ffd166'/><text x='45' y='190' fill='#e2e8f0' font-size='12'>O</text><text x='226' y='192' fill='#e2e8f0' font-size='12'>A</text><text x='44' y='58' fill='#e2e8f0' font-size='12'>B</text><text x='278' y='190' fill='#e2e8f0' font-size='12'>x</text><text x='66' y='30' fill='#e2e8f0' font-size='12'>y</text><text x='98' y='140' fill='#4ecca3' font-size='12'>Area = 24</text><text x='185' y='125' fill='#56ccf2' font-size='12'>3x + 4y = k</text></svg>In the figure, the straight line \\(L: 3x + 4y = k\\) (where \\(k > 0\\)) cuts the \\(x\\)-axis and \\(y\\)-axis at \\(A\\) and \\(B\\) respectively. If the area of \\(\\triangle OAB\\) is \\(24\\), where \\(O\\) is the origin, find the distance between \\(A\\) and \\(B\\).",
        opts: [
            "\\(8\\)",
            "\\(10\\)",
            "\\(14\\)",
            "\\(24\\)"
        ],
        ans: 1,
        trick: "截距比為 \\(4 : 3\\)（即 \\(8, 6\\) 面積 \\(\\frac{1}{2}(8)(6)=24\\)），故 \\(AB = 10\\)。",
        explain: "\\(A\\) 和 \\(B\\) 的坐標分別為 \\(\\left(\\frac{k}{3}, 0\\right)\\) 和 \\(\\left(0, \\frac{k}{4}\\right)\\)。<br>\\(\\triangle OAB\\) 的面積 \\(= \\frac{1}{2} \\cdot \\frac{k}{3} \\cdot \\frac{k}{4} = \\frac{k^2}{24} = 24 \\Rightarrow k^2 = 576 \\Rightarrow k = 24\\)（因 \\(k > 0\\)）。<br>故 \\(OA = 8\\)，\\(OB = 6\\)，\\(AB = \\sqrt{8^2 + 6^2} = 10\\)。"
    },
    {
        id: "coord26", topic: "coord", section: "A", diff: 2,
        q: "The point \\(P(-3, 5)\\) is reflected across the line \\(y = 1\\) to \\(Q\\), and then \\(Q\\) is rotated clockwise about the origin through \\(90^\\circ\\) to \\(R\\). Find the coordinates of \\(R\\).",
        opts: [
            "\\((3, -3)\\)",
            "\\((3, 3)\\)",
            "\\((-3, -3)\\)",
            "\\((-3, 3)\\)"
        ],
        ans: 3,
        trick: "沿 \\(y=1\\) 反射：\\(y \\mapsto 2(1)-5 = -3\\)，得 \\(Q(-3,-3)\\)；順時針轉 \\(90^\\circ\\)：\\((x,y) \\mapsto (y,-x)\\)。",
        explain: "\\(P(-3, 5)\\) 沿 \\(y = 1\\) 反射後，\\(x\\) 坐標不變，\\(y\\) 坐標變為 \\(2(1) - 5 = -3\\)，故 \\(Q = (-3, -3)\\)。<br>\\(Q(-3, -3)\\) 繞原點順時針旋轉 \\(90^\\circ\\) 後得 \\(R = (-3, -(-3)) = (-3, 3)\\)。"
    },
    {
        id: "coord27", topic: "coord", section: "A", diff: 2,
        q: "Consider the circle \\(C: x^2 + y^2 - 6x + 8y + k = 0\\). If the origin \\(O(0, 0)\\) lies inside \\(C\\) and \\(C\\) is a real circle, find the range of values of \\(k\\).",
        opts: [
            "\\(k < 0\\)",
            "\\(k < 25\\)",
            "\\(0 < k < 25\\)",
            "\\(k > 0\\)"
        ],
        ans: 0,
        trick: "點 \\((0,0)\\) 在圓內 \\(\\Rightarrow\\) 代入一般式左方 \\(< 0\\)，直接得 \\(k < 0\\)（同時自動滿足實圓條件 \\(k < 25\\)）。",
        explain: "圓心為 \\((3, -4)\\)，半徑 \\(r = \\sqrt{3^2 + (-4)^2 - k} = \\sqrt{25 - k}\\)。<br>原點到圓心的距離為 \\(\\sqrt{3^2 + (-4)^2} = 5\\)。<br>因原點在圓內，故 \\(5 < \\sqrt{25 - k} \\Rightarrow 25 < 25 - k \\Rightarrow k < 0\\)（此時 \\(25 - k > 25 > 0\\)，必為實圓）。"
    },
    {
        id: "coord28", topic: "coord", section: "A", diff: 2,
        q: "The coordinates of \\(A\\) and \\(B\\) are \\((-4, 2)\\) and \\((8, 10)\\) respectively. If \\(P\\) is a point on the line segment \\(AB\\) such that \\(AP : PB = 1 : 3\\), find the equation of the straight line passing through \\(P\\) and perpendicular to \\(AB\\).",
        opts: [
            "\\(3x + 2y - 17 = 0\\)",
            "\\(2x - 3y + 14 = 0\\)",
            "\\(3x + 2y - 5 = 0\\)",
            "\\(3x + 2y - 19 = 0\\)"
        ],
        ans: 2,
        trick: "\\(P = \\frac{3A + B}{4} = (-1, 4)\\)；\\(m_{AB} = \\frac{2}{3} \\Rightarrow m_\\perp = -\\frac{3}{2}\\)，代入即得 \\(3x + 2y - 5 = 0\\)。",
        explain: "由截點公式，\\(P = \\left(\\frac{3(-4) + 1(8)}{1+3}, \\frac{3(2) + 1(10)}{1+3}\\right) = (-1, 4)\\)。<br>\\(AB\\) 的斜率為 \\(\\frac{10 - 2}{8 - (-4)} = \\frac{2}{3}\\)，故所求直線的斜率為 \\(-\\frac{3}{2}\\)。<br>方程為 \\(y - 4 = -\\frac{3}{2}(x + 1) \\Rightarrow 3x + 2y - 5 = 0\\)。"
    },
    {
        id: "coord29", topic: "coord", section: "A", diff: 2,
        q: "<svg viewBox='0 0 320 210' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin-bottom:10px;display:block;'><line x1='30' y1='170' x2='290' y2='40' stroke='#4ecca3' stroke-width='1.8' stroke-dasharray='5,4'/><line x1='30' y1='130' x2='290' y2='0' stroke='#56ccf2' stroke-width='2.4'/><line x1='30' y1='90' x2='290' y2='-40' stroke='#4ecca3' stroke-width='1.8' stroke-dasharray='5,4'/><line x1='160' y1='65' x2='178' y2='101' stroke='#ffd166' stroke-width='1.6'/><line x1='160' y1='65' x2='142' y2='29' stroke='#ffd166' stroke-width='1.6'/><text x='176' y='88' fill='#ffd166' font-size='12'>2</text><text x='155' y='48' fill='#ffd166' font-size='12'>2</text><text x='235' y='45' fill='#56ccf2' font-size='12'>L</text><text x='235' y='86' fill='#4ecca3' font-size='12'>Locus</text></svg>In the figure, \\(L\\) is the straight line \\(3x - 4y + 5 = 0\\). A moving point \\(P\\) maintains a constant perpendicular distance of \\(2\\) units from \\(L\\). Which of the following equations represents the locus of \\(P\\)?",
        opts: [
            "\\(3x - 4y - 5 = 0\\) only",
            "\\(3x - 4y + 7 = 0\\) and \\(3x - 4y + 3 = 0\\)",
            "\\(3x - 4y - 15 = 0\\) and \\(3x - 4y + 5 = 0\\)",
            "\\(3x - 4y - 5 = 0\\) and \\(3x - 4y + 15 = 0\\)"
        ],
        ans: 3,
        trick: "平行線距離公式：\\(\\frac{|c - 5|}{\\sqrt{3^2+4^2}} = 2 \\Rightarrow |c - 5| = 10\\)，得 \\(c = 15\\) 或 \\(-5\\)。",
        explain: "設 \\(P(x, y)\\)，由點到直線的距離公式：<br>\\(\\frac{|3x - 4y + 5|}{\\sqrt{3^2 + (-4)^2}} = 2 \\Rightarrow |3x - 4y + 5| = 10\\)。<br>因此 \\(3x - 4y + 5 = 10\\) 或 \\(3x - 4y + 5 = -10\\)，即 \\(3x - 4y - 5 = 0\\) 和 \\(3x - 4y + 15 = 0\\)。"
    },
    {
        id: "coord30", topic: "coord", section: "A", diff: 2,
        q: "\\(A(2, 4)\\) and \\(B(6, -3)\\) are the end-points of a diameter of circle \\(C\\). Find the \\(x\\)-intercepts of \\(C\\).",
        opts: [
            "\\(2\\) and \\(6\\)",
            "\\(-8\\) and \\(0\\)",
            "\\(0\\) and \\(8\\)",
            "\\(-2\\) and \\(10\\)"
        ],
        ans: 2,
        trick: "用直徑式 \\((x-2)(x-6)+(y-4)(y+3)=0\\)，代 \\(y=0\\) 得 \\(x^2-8x=0\\)，秒殺 \\(0\\) 和 \\(8\\)。",
        explain: "以 \\(AB\\) 為直徑的圓方程為 \\((x - 2)(x - 6) + (y - 4)(y + 3) = 0\\)。<br>求 \\(x\\)-截距時設 \\(y = 0\\)：<br>\\((x - 2)(x - 6) + (-4)(3) = 0 \\Rightarrow x^2 - 8x + 12 - 12 = 0 \\Rightarrow x(x - 8) = 0\\)。<br>故 \\(x\\)-截距為 \\(0\\) 和 \\(8\\)。"
    },
    {
        id: "coord31", topic: "coord", section: "A", diff: 2,
        q: "The three straight lines \\(L_1: 2x - y + 1 = 0\\), \\(L_2: x + 2y - 7 = 0\\), and \\(L_3: x - 3y + k = 0\\) are concurrent (intersect at the same point). Find \\(k\\).",
        opts: [
            "\\(-8\\)",
            "\\(8\\)",
            "\\(10\\)",
            "\\(-10\\)"
        ],
        ans: 1,
        trick: "聯立 \\(L_1, L_2\\) 解得交點 \\((1, 3)\\)，代入 \\(L_3\\) 得 \\(k = 8\\)。",
        explain: "由 \\(L_1\\) 得 \\(y = 2x + 1\\)，代入 \\(L_2\\)：<br>\\(x + 2(2x + 1) - 7 = 0 \\Rightarrow 5x = 5 \\Rightarrow x = 1\\)，\\(y = 3\\)。<br>將交點 \\((1, 3)\\) 代入 \\(L_3\\)：\\(1 - 3(3) + k = 0 \\Rightarrow k = 8\\)。"
    },
    {
        id: "coord32", topic: "coord", section: "A", diff: 2,
        q: "If \\(a > 0\\), \\(b < 0\\) and \\(c > 0\\), which of the following quadrants does the straight line \\(ax + by + c = 0\\) NOT pass through?",
        opts: [
            "Quadrant IV",
            "Quadrant III",
            "Quadrant II",
            "Quadrant I"
        ],
        ans: 0,
        trick: "直接代實數 \\(a=1, b=-1, c=1\\)，得 \\(y = x + 1\\)，明顯不經第四象限！",
        explain: "將方程改寫為 \\(y = -\\frac{a}{b}x - \\frac{c}{b}\\)。<br>由於 \\(a > 0\\)、\\(b < 0\\) 及 \\(c > 0\\)，斜率 \\(-\\frac{a}{b} > 0\\) 且 \\(y\\)-截距 \\(-\\frac{c}{b} > 0\\)。<br>斜率為正且 \\(y\\)-截距為正的直線必通過第 I、II、III 象限，而不通過第 IV 象限。"
    },
    {
        id: "coord33", topic: "coord", section: "B", diff: 3,
        q: "<svg viewBox='0 0 320 210' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin-bottom:10px;display:block;'><line x1='20' y1='175' x2='295' y2='175' stroke='#64748b' stroke-width='1.2'/><line x1='45' y1='15' x2='45' y2='195' stroke='#64748b' stroke-width='1.2'/><circle cx='125' cy='95' r='80' fill='none' stroke='#56ccf2' stroke-width='2.2'/><line x1='125' y1='95' x2='125' y2='175' stroke='#ffd166' stroke-width='1.6' stroke-dasharray='4,3'/><line x1='125' y1='95' x2='189' y2='143' stroke='#4ecca3' stroke-width='1.6' stroke-dasharray='4,3'/><circle cx='125' cy='95' r='3.5' fill='#ffd166'/><circle cx='125' cy='175' r='3.5' fill='#ffd166'/><circle cx='189' cy='143' r='3.5' fill='#ff6b9d'/><text x='32' y='190' fill='#e2e8f0' font-size='12'>O</text><text x='114' y='192' fill='#e2e8f0' font-size='12'>A(4, 0)</text><text x='195' y='148' fill='#e2e8f0' font-size='12'>B(8, 2)</text><text x='131' y='92' fill='#e2e8f0' font-size='12'>C</text><text x='282' y='190' fill='#e2e8f0' font-size='12'>x</text><text x='51' y='26' fill='#e2e8f0' font-size='12'>y</text></svg>In the figure, the circle \\(C\\) touches the positive \\(x\\)-axis at \\(A(4, 0)\\) and passes through \\(B(8, 2)\\). Find the radius of \\(C\\).",
        opts: [
            "\\(5\\)",
            "\\(4\\)",
            "\\(6\\)",
            "\\(2\\sqrt{5}\\)"
        ],
        ans: 0,
        trick: "圓與 \\(x\\) 軸切於 \\((4,0)\\)，故圓心為 \\((4, r)\\)，由 \\(4^2 + (r-2)^2 = r^2\\) 即得 \\(r=5\\)。",
        explain: "由於圓 \\(C\\) 與正 \\(x\\)-軸相切於 \\(A(4, 0)\\) 且通過第一象限的 \\(B(8, 2)\\)，設圓心為 \\((4, r)\\)，其中 \\(r > 0\\) 為半徑。<br>因為 \\(CB = r\\)，故 \\((8 - 4)^2 + (2 - r)^2 = r^2\\)。<br>展開得 \\(16 + 4 - 4r + r^2 = r^2 \\Rightarrow 4r = 20 \\Rightarrow r = 5\\)。"
    },
    {
        id: "coord34", topic: "coord", section: "B", diff: 3,
        q: "\\(T\\) is a point on the circle \\(C: x^2 + y^2 - 8x + 6y + 9 = 0\\) such that \\(PT\\) is a tangent to \\(C\\) from the point \\(P(-2, 5)\\). Find the length of \\(PT\\).",
        opts: [
            "\\(6\\)",
            "\\(2\\sqrt{21}\\)",
            "\\(4\\sqrt{5}\\)",
            "\\(10\\)"
        ],
        ans: 1,
        trick: "切線長公式：直接將 \\(P(-2, 5)\\) 代入圓一般式左方開根號：\\(\\sqrt{4+25+16+30+9} = \\sqrt{84} = 2\\sqrt{21}\\)！",
        explain: "圓心 \\(G = (4, -3)\\)，半徑 \\(r = \\sqrt{4^2 + (-3)^2 - 9} = 4\\)。<br>\\(PG^2 = (-2 - 4)^2 + (5 - (-3))^2 = 36 + 64 = 100\\)。<br>因 \\(PT \\perp GT\\)，由畢氏定理：<br>\\(PT = \\sqrt{PG^2 - r^2} = \\sqrt{100 - 16} = \\sqrt{84} = 2\\sqrt{21}\\)。"
    },
    {
        id: "coord35", topic: "coord", section: "B", diff: 3,
        q: "Find the length of the chord intercepted by the circle \\(x^2 + y^2 - 4x + 2y - 20 = 0\\) on the straight line \\(3x + 4y + 13 = 0\\).",
        opts: [
            "\\(4\\)",
            "\\(6\\)",
            "\\(8\\)",
            "\\(10\\)"
        ],
        ans: 2,
        trick: "圓心 \\((2,-1)\\)，半徑 \\(5\\)；圓心到直線距離 \\(d = \\frac{|6-4+13|}{5} = 3\\)，半弦長 \\(4\\)，全弦長 \\(8\\)。",
        explain: "圓心為 \\(G(2, -1)\\)，半徑 \\(r = \\sqrt{2^2 + (-1)^2 - (-20)} = 5\\)。<br>圓心 \\(G\\) 到直線 \\(3x + 4y + 13 = 0\\) 的垂直距離為：<br>\\(d = \\frac{|3(2) + 4(-1) + 13|}{\\sqrt{3^2 + 4^2}} = \\frac{15}{5} = 3\\)。<br>故弦長 \\(= 2\\sqrt{r^2 - d^2} = 2\\sqrt{25 - 9} = 8\\)。"
    },
    {
        id: "coord36", topic: "coord", section: "B", diff: 3,
        q: "Find the coordinates of the orthocentre of the triangle with vertices \\(O(0, 0)\\), \\(A(6, 0)\\) and \\(B(2, 4)\\).",
        opts: [
            "\\((3, 2)\\)",
            "\\(\\left(\\frac{8}{3}, \\frac{4}{3}\\right)\\)",
            "\\((2, 4)\\)",
            "\\((2, 2)\\)"
        ],
        ans: 3,
        trick: "\\(OA\\) 在 \\(x\\)-軸上，故 \\(B(2, 4)\\) 的高線為 \\(x = 2\\)；\\(OB\\) 斜率 \\(2\\)，從 \\(A(6,0)\\) 作高線斜率 \\(-\\frac{1}{2}\\)，代 \\(x=2\\) 得 \\(y=2\\)。",
        explain: "由於 \\(OA\\) 位於 \\(x\\)-軸上，過 \\(B(2, 4)\\) 垂直於 \\(OA\\) 的高線為 \\(x = 2\\)。<br>\\(OB\\) 的斜率為 \\(\\frac{4}{2} = 2\\)，故過 \\(A(6, 0)\\) 垂直於 \\(OB\\) 的高線斜率為 \\(-\\frac{1}{2}\\)，方程為 \\(y = -\\frac{1}{2}(x - 6)\\)。<br>將 \\(x = 2\\) 代入得 \\(y = -\\frac{1}{2}(2 - 6) = 2\\)。因此垂心為 \\((2, 2)\\)。"
    },
    {
        id: "coord37", topic: "coord", section: "B", diff: 3,
        q: "<svg viewBox='0 0 320 210' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin-bottom:10px;display:block;'><line x1='20' y1='115' x2='300' y2='115' stroke='#64748b' stroke-width='1.2'/><line x1='105' y1='15' x2='105' y2='200' stroke='#64748b' stroke-width='1.2'/><circle cx='185' cy='115' r='64' fill='none' stroke='#4ecca3' stroke-width='2' stroke-dasharray='5,4'/><line x1='57' y1='115' x2='153' y2='60' stroke='#56ccf2' stroke-width='1.8'/><line x1='153' y1='115' x2='153' y2='60' stroke='#ffd166' stroke-width='1.8'/><circle cx='57' cy='115' r='3.5' fill='#56ccf2'/><circle cx='153' cy='115' r='3.5' fill='#ffd166'/><circle cx='153' cy='60' r='3.5' fill='#ff6b9d'/><text x='34' y='132' fill='#e2e8f0' font-size='12'>A(-3, 0)</text><text x='145' y='132' fill='#e2e8f0' font-size='12'>B(3, 0)</text><text x='158' y='56' fill='#e2e8f0' font-size='12'>P</text><text x='286' y='130' fill='#e2e8f0' font-size='12'>x</text><text x='111' y='26' fill='#e2e8f0' font-size='12'>y</text></svg>In the figure, \\(A(-3, 0)\\) and \\(B(3, 0)\\) are two fixed points. \\(P\\) is a moving point such that \\(PA = 2PB\\). Find the radius of the locus of \\(P\\).",
        opts: [
            "\\(3\\)",
            "\\(4\\)",
            "\\(5\\)",
            "\\(6\\)"
        ],
        ans: 1,
        trick: "阿波羅尼斯圓秒殺：在 \\(x\\)-軸找內分點 \\((1,0)\\) 與外分點 \\((9,0)\\)，直徑 \\(= 9-1 = 8\\)，半徑 \\(= 4\\)！",
        explain: "設 \\(P(x, y)\\)。由 \\(PA = 2PB\\) 得 \\(PA^2 = 4PB^2\\)：<br>\\((x + 3)^2 + y^2 = 4[(x - 3)^2 + y^2]\\)<br>\\(x^2 + 6x + 9 + y^2 = 4x^2 - 24x + 36 + 4y^2\\)<br>化簡得 \\(3x^2 + 3y^2 - 30x + 27 = 0 \\Rightarrow x^2 + y^2 - 10x + 9 = 0\\)。<br>配方得 \\((x - 5)^2 + y^2 = 16\\)，故半徑為 \\(4\\)。"
    },
    {
        id: "coord38", topic: "coord", section: "B", diff: 3, lockOrder: true,
        q: "Consider two circles \\(C_1: x^2 + y^2 = 9\\) and \\(C_2: x^2 + y^2 - 8x - 6y + 21 = 0\\). Which of the following are true?<br>I. The radius of \\(C_2\\) is \\(2\\).<br>II. \\(C_1\\) and \\(C_2\\) touch each other externally.<br>III. The line joining the centres of \\(C_1\\) and \\(C_2\\) passes through \\((8, 6)\\).",
        opts: [
            "I, II and III",
            "I and II only",
            "I and III only",
            "II and III only"
        ],
        ans: 0,
        trick: "\\(C_1\\) 圓心 \\((0,0)\\)、\\(r_1=3\\)；\\(C_2\\) 圓心 \\((4,3)\\)、\\(r_2=2\\)。圓心距 \\(5 = 3+2\\)，故外切且連線 \\(y=\\frac{3}{4}x\\) 過 \\((8,6)\\)。",
        explain: "\\(C_1\\) 的圓心為 \\(O(0, 0)\\)，半徑 \\(r_1 = 3\\)。<br>\\(C_2\\) 的圓心為 \\(G(4, 3)\\)，半徑 \\(r_2 = \\sqrt{4^2 + 3^2 - 21} = 2\\)（I 正確）。<br>圓心距 \\(OG = \\sqrt{4^2 + 3^2} = 5 = r_1 + r_2\\)，故兩圓外切（II 正確）。<br>連心線方程為 \\(y = \\frac{3}{4}x\\)，代入 \\(x = 8\\) 得 \\(y = 6\\)，故通過 \\((8, 6)\\)（III 正確）。"
    },
    {
        id: "coord39", topic: "coord", section: "B", diff: 3,
        q: "Find the equations of the tangents to the circle \\(x^2 + y^2 - 2x + 4y - 4 = 0\\) which are parallel to the straight line \\(3x - 4y + 1 = 0\\).",
        opts: [
            "\\(3x - 4y + 14 = 0\\) and \\(3x - 4y - 16 = 0\\)",
            "\\(3x - 4y - 4 = 0\\) and \\(3x - 4y + 26 = 0\\)",
            "\\(4x + 3y + 4 = 0\\) and \\(4x + 3y - 26 = 0\\)",
            "\\(3x - 4y + 4 = 0\\) and \\(3x - 4y - 26 = 0\\)"
        ],
        ans: 3,
        trick: "設切線為 \\(3x-4y+c=0\\)，圓心 \\((1,-2)\\) 到線距離等於半徑 \\(3\\)：\\(\\frac{|11+c|}{5}=3 \\Rightarrow c = 4\\) 或 \\(-26\\)。",
        explain: "圓心為 \\(G(1, -2)\\)，半徑 \\(r = \\sqrt{1^2 + (-2)^2 - (-4)} = 3\\)。<br>設平行於 \\(3x - 4y + 1 = 0\\) 的切線方程為 \\(3x - 4y + c = 0\\)。<br>圓心到切線的距離等於半徑：<br>\\(\\frac{|3(1) - 4(-2) + c|}{\\sqrt{3^2 + (-4)^2}} = 3 \\Rightarrow |11 + c| = 15\\)。<br>解得 \\(c = 4\\) 或 \\(c = -26\\)，故切線為 \\(3x - 4y + 4 = 0\\) 和 \\(3x - 4y - 26 = 0\\)。"
    },
    {
        id: "coord40", topic: "coord", section: "B", diff: 3,
        q: "Find the coordinates of the circumcentre of the triangle with vertices \\(A(0, 0)\\), \\(B(8, 0)\\) and \\(C(2, 6)\\).",
        opts: [
            "\\((4, 3)\\)",
            "\\(\\left(\\frac{10}{3}, 2\\right)\\)",
            "\\((4, 2)\\)",
            "\\((2, 4)\\)"
        ],
        ans: 2,
        trick: "\\(AB\\) 垂直平分線為 \\(x = 4\\)，設外心為 \\((4, y)\\)，由 \\(4^2+y^2 = 2^2+(y-6)^2\\) 即得 \\(y=2\\)。",
        explain: "\\(AB\\) 的垂直平分線為 \\(x = 4\\)，故設外心為 \\(P(4, y)\\)。<br>因 \\(PA = PC\\)，故 \\(4^2 + y^2 = (4 - 2)^2 + (y - 6)^2\\)。<br>\\(16 + y^2 = 4 + y^2 - 12y + 36 \\Rightarrow 12y = 24 \\Rightarrow y = 2\\)。<br>因此外心坐標為 \\((4, 2)\\)。"
    },
    {
        id: "coord41", topic: "coord", section: "B", diff: 3,
        q: "Find the equation of the common chord of the two circles \\(C_1: x^2 + y^2 - 6x + 2y - 6 = 0\\) and \\(C_2: x^2 + y^2 + 2x - 4y - 12 = 0\\).",
        opts: [
            "\\(4x + 3y - 3 = 0\\)",
            "\\(4x - 3y + 3 = 0\\)",
            "\\(4x - 3y - 3 = 0\\)",
            "\\(4x - 3y - 9 = 0\\)"
        ],
        ans: 2,
        trick: "兩圓相減消去 \\(x^2+y^2\\)：\\(C_2 - C_1\\) 直接得公共弦方程 \\(8x - 6y - 6 = 0\\)！",
        explain: "將 \\(C_2\\) 減去 \\(C_1\\) 以消去二次項：<br>\\((2 - (-6))x + (-4 - 2)y + (-12 - (-6)) = 0\\)<br>\\(8x - 6y - 6 = 0 \\Rightarrow 4x - 3y - 3 = 0\\)。"
    },
    {
        id: "coord42", topic: "coord", section: "B", diff: 3,
        q: "\\(A(5, 1)\\) is a fixed point inside the circle \\(C: x^2 + y^2 - 4x + 2y - 20 = 0\\). If \\(PQ\\) is a variable chord of \\(C\\) passing through \\(A\\), and \\(M\\) is the mid-point of \\(PQ\\), find the equation of the locus of \\(M\\).",
        opts: [
            "\\(x^2 + y^2 - 7x - 9 = 0\\)",
            "\\(x^2 + y^2 + 7x + 9 = 0\\)",
            "\\(x^2 + y^2 - 7x + 2y + 9 = 0\\)",
            "\\(x^2 + y^2 - 7x + 9 = 0\\)"
        ],
        ans: 3,
        trick: "垂徑定理：\\(GM \\perp MA\\)，故 \\(M\\) 的軌跡是以圓心 \\(G(2,-1)\\) 和 \\(A(5,1)\\) 為直徑的圓！",
        explain: "圓 \\(C\\) 的圓心為 \\(G(2, -1)\\)。<br>由於 \\(M\\) 是弦 \\(PQ\\) 的中點，故 \\(GM \\perp PQ\\)，即 \\(GM \\perp MA\\)。<br>因此 \\(M\\) 的軌跡是以 \\(GA\\) 為直徑的圓：<br>\\((x - 2)(x - 5) + (y + 1)(y - 1) = 0\\)<br>展開得 \\(x^2 + y^2 - 7x + 9 = 0\\)。"
    },
    {
        id: "coord43", topic: "coord", section: "B", diff: 4,
        q: "<svg viewBox='0 0 320 220' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin-bottom:10px;display:block;'><line x1='30' y1='175' x2='290' y2='175' stroke='#64748b' stroke-width='1.2'/><line x1='60' y1='20' x2='60' y2='200' stroke='#64748b' stroke-width='1.2'/><line x1='38' y1='38.5' x2='260' y2='205' stroke='#56ccf2' stroke-width='2.2'/><circle cx='100' cy='135' r='40' fill='rgba(255,209,102,0.12)' stroke='#ffd166' stroke-width='2'/><circle cx='100' cy='135' r='3' fill='#ffd166'/><circle cx='220' cy='175' r='3.5' fill='#56ccf2'/><circle cx='60' cy='55' r='3.5' fill='#56ccf2'/><text x='45' y='190' fill='#e2e8f0' font-size='12'>O</text><text x='216' y='192' fill='#e2e8f0' font-size='12'>A</text><text x='44' y='58' fill='#e2e8f0' font-size='12'>B</text><text x='106' y='132' fill='#ffd166' font-size='12'>C</text><text x='278' y='190' fill='#e2e8f0' font-size='12'>x</text><text x='66' y='30' fill='#e2e8f0' font-size='12'>y</text></svg>In the figure, the straight line \\(L: 3x + 4y - 24 = 0\\) cuts the \\(x\\)-axis and \\(y\\)-axis at \\(A\\) and \\(B\\) respectively, where \\(O\\) is the origin. If \\(C\\) is the inscribed circle of \\(\\triangle OAB\\), find the equation of \\(C\\).",
        opts: [
            "\\(x^2 + y^2 - 4x - 4y + 4 = 0\\)",
            "\\(x^2 + y^2 - 4x - 4y + 8 = 0\\)",
            "\\(x^2 + y^2 - 6x - 6y + 9 = 0\\)",
            "\\(x^2 + y^2 - 2x - 2y + 1 = 0\\)"
        ],
        ans: 0,
        trick: "直角三角形內切圓半徑 \\(r = \\frac{a+b-c}{2} = \\frac{8+6-10}{2} = 2\\)，圓心 \\((2,2)\\) 切兩軸！",
        explain: "\\(A = (8, 0)\\)，\\(B = (0, 6)\\)，故 \\(OA = 8\\)，\\(OB = 6\\)，\\(AB = \\sqrt{8^2 + 6^2} = 10\\)。<br>直角 \\(\\triangle OAB\\) 的內切圓半徑 \\(r = \\frac{OA + OB - AB}{2} = \\frac{8 + 6 - 10}{2} = 2\\)。<br>由於內切圓 \\(C\\) 在第一象限同時與兩坐標軸相切，圓心為 \\((2, 2)\\)。<br>故方程為 \\((x - 2)^2 + (y - 2)^2 = 2^2\\)，展開得 \\(x^2 + y^2 - 4x - 4y + 4 = 0\\)。"
    },
    {
        id: "coord44", topic: "coord", section: "B", diff: 4,
        q: "Let \\(k\\) be a constant. The straight line \\(y = kx + 5\\) and the circle \\(x^2 + y^2 - 6x - 2y + 5 = 0\\) intersect at two distinct points. Find the range of values of \\(k\\).",
        opts: [
            "\\(-\\frac{1}{2} < k < \\frac{11}{2}\\)",
            "\\(-\\frac{11}{2} < k < -\\frac{1}{2}\\)",
            "\\(k < -\\frac{11}{2}\\) or \\(k > -\\frac{1}{2}\\)",
            "\\(-\\frac{11}{4} < k < -\\frac{1}{4}\\)"
        ],
        ans: 1,
        trick: "用圓心距 \\(< r\\) 比代入判別式更快：\\(\\frac{|3k+4|}{\\sqrt{k^2+1}} < \\sqrt{5} \\Rightarrow 4k^2 + 24k + 11 < 0\\)！",
        explain: "圓心為 \\(G(3, 1)\\)，半徑 \\(r = \\sqrt{3^2 + 1^2 - 5} = \\sqrt{5}\\)。<br>直線 \\(kx - y + 5 = 0\\) 與圓相交於兩相異點，當且僅當圓心到直線的距離小於半徑：<br>\\(\\frac{|3k - 1 + 5|}{\\sqrt{k^2 + 1}} < \\sqrt{5} \\Rightarrow (3k + 4)^2 < 5(k^2 + 1)\\)<br>\\(9k^2 + 24k + 16 < 5k^2 + 5 \\Rightarrow 4k^2 + 24k + 11 < 0\\)<br>\\((2k + 1)(2k + 11) < 0 \\Rightarrow -\\frac{11}{2} < k < -\\frac{1}{2}\\)。"
    },
    {
        id: "coord45", topic: "coord", section: "B", diff: 4,
        q: "Two tangents are drawn from the point \\(P(7, 1)\\) to the circle \\(C: x^2 + y^2 - 2x + 6y - 15 = 0\\), touching \\(C\\) at \\(A\\) and \\(B\\). Find the area of the quadrilateral \\(PAGB\\), where \\(G\\) is the centre of \\(C\\).",
        opts: [
            "\\(5\\sqrt{3}\\)",
            "\\(\\frac{15\\sqrt{3}}{2}\\)",
            "\\(30\\)",
            "\\(15\\sqrt{3}\\)"
        ],
        ans: 3,
        trick: "\\(PAGB\\) 由兩個全等直角三角形組成，面積 \\(= PA \\times r\\)；代 \\(P(7,1)\\) 入圓方程即得 \\(PA^2 = 27\\)。",
        explain: "圓心 \\(G = (1, -3)\\)，半徑 \\(r = \\sqrt{1^2 + (-3)^2 - (-15)} = 5\\)。<br>\\(PG^2 = (7 - 1)^2 + (1 - (-3))^2 = 36 + 16 = 52\\)。<br>切線長 \\(PA = \\sqrt{PG^2 - r^2} = \\sqrt{52 - 25} = 3\\sqrt{3}\\)。<br>由於 \\(\\triangle PAG \\cong \\triangle PBG\\) 且 \\(\\angle PAG = 90^\\circ\\)，<br>四邊形 \\(PAGB\\) 的面積 \\(= 2 \\times \\frac{1}{2} \\times PA \\times GA = 3\\sqrt{3} \\times 5 = 15\\sqrt{3}\\)。"
    },
    {
        id: "coord46", topic: "coord", section: "B", diff: 4,
        q: "<svg viewBox='0 0 320 220' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin-bottom:10px;display:block;'><line x1='20' y1='170' x2='300' y2='170' stroke='#64748b' stroke-width='1.2'/><line x1='150' y1='15' x2='150' y2='205' stroke='#64748b' stroke-width='1.2'/><circle cx='110' cy='90' r='40' fill='none' stroke='#56ccf2' stroke-width='2.2'/><polygon points='170,170 250,110 86,58' fill='rgba(255,107,157,0.16)' stroke='#ff6b9d' stroke-width='1.6'/><line x1='170' y1='170' x2='250' y2='110' stroke='#ffd166' stroke-width='2.4'/><circle cx='110' cy='90' r='3' fill='#56ccf2'/><circle cx='170' cy='170' r='3.5' fill='#ffd166'/><circle cx='250' cy='110' r='3.5' fill='#ffd166'/><circle cx='86' cy='58' r='3.5' fill='#ff6b9d'/><text x='165' y='186' fill='#e2e8f0' font-size='12'>A(1, 0)</text><text x='255' y='112' fill='#e2e8f0' font-size='12'>B(5, 3)</text><text x='116' y='92' fill='#56ccf2' font-size='12'>G</text><text x='72' y='52' fill='#ff6b9d' font-size='12'>P</text><text x='286' y='185' fill='#e2e8f0' font-size='12'>x</text><text x='156' y='26' fill='#e2e8f0' font-size='12'>y</text></svg>In the figure, \\(A(1, 0)\\) and \\(B(5, 3)\\) are two fixed points, and \\(P\\) is a moving point on the circle \\(C: (x + 2)^2 + (y - 4)^2 = 4\\). Find the maximum possible area of \\(\\triangle PAB\\).",
        opts: [
            "\\(\\frac{15}{2}\\)",
            "\\(\\frac{25}{2}\\)",
            "\\(\\frac{35}{2}\\)",
            "\\(35\\)"
        ],
        ans: 2,
        trick: "底 \\(AB = 5\\) 固定，最大高 \\(= d(G, AB) + r = 5 + 2 = 7\\)，最大面積 \\(= \\frac{1}{2}(5)(7) = \\frac{35}{2}\\)。",
        explain: "\\(AB = \\sqrt{(5 - 1)^2 + (3 - 0)^2} = 5\\)，直線 \\(AB\\) 的方程為 \\(3x - 4y - 3 = 0\\)。<br>圓心 \\(G(-2, 4)\\) 到直線 \\(AB\\) 的垂直距離為 \\(d = \\frac{|3(-2) - 4(4) - 3|}{\\sqrt{3^2 + (-4)^2}} = \\frac{25}{5} = 5\\)。<br>圓半徑 \\(r = 2\\)，故 \\(P\\) 到 \\(AB\\) 的最大垂直距離為 \\(d + r = 5 + 2 = 7\\)。<br>\\(\\triangle PAB\\) 的最大面積 \\(= \\frac{1}{2} \\times 5 \\times 7 = \\frac{35}{2}\\)。"
    },
    {
        id: "coord47", topic: "coord", section: "B", diff: 4,
        q: "The straight line \\(y = 2x + k\\) intersects the circle \\(x^2 + y^2 - 4x - 2y - 20 = 0\\) at two distinct points \\(A\\) and \\(B\\). If the mid-point of \\(AB\\) lies on the straight line \\(x + y - 4 = 0\\), find \\(k\\).",
        opts: [
            "\\(-4\\)",
            "\\(-8\\)",
            "\\(4\\)",
            "\\(8\\)"
        ],
        ans: 1,
        trick: "幾何秒殺！過圓心 \\(G(2,1)\\) 作垂直於 \\(AB\\) 的線 \\(x+2y-4=0\\)，聯立 \\(x+y-4=0\\) 得中點 \\((4,0)\\)，代入 \\(y=2x+k\\) 即得 \\(k=-8\\)！",
        explain: "圓心為 \\(G(2, 1)\\)。設 \\(AB\\) 的中點為 \\(M\\)，則 \\(GM \\perp AB\\)。<br>因 \\(AB\\) 的斜率為 \\(2\\)，故 \\(GM\\) 的斜率為 \\(-\\frac{1}{2}\\)，方程為 \\(y - 1 = -\\frac{1}{2}(x - 2)\\)，即 \\(x + 2y - 4 = 0\\)。<br>聯立 \\(x + 2y - 4 = 0\\) 與 \\(x + y - 4 = 0\\)，解得中點 \\(M = (4, 0)\\)（且 \\(GM = \\sqrt{5} < r = 5\\)，確在圓內）。<br>將 \\((4, 0)\\) 代入 \\(y = 2x + k\\)：\\(0 = 2(4) + k \\Rightarrow k = -8\\)。"
    },
    {
        id: "coord48", topic: "coord", section: "B", diff: 4,
        q: "Two circles \\(C_1: x^2 + y^2 - 2x - 4y - 44 = 0\\) and \\(C_2: x^2 + y^2 - 14x - 20y + 145 = 0\\) have centres \\(O_1\\) and \\(O_2\\) respectively. \\(PQ\\) is a common external tangent touching \\(C_1\\) at \\(P\\) and \\(C_2\\) at \\(Q\\). Find the area of the quadrilateral \\(O_1PQO_2\\).",
        opts: [
            "\\(\\frac{45\\sqrt{3}}{2}\\)",
            "\\(45\\sqrt{3}\\)",
            "\\(\\frac{45\\sqrt{19}}{2}\\)",
            "\\(\\frac{45}{2}\\)"
        ],
        ans: 0,
        trick: "\\(O_1PQO_2\\) 為直角梯形！\\(r_1=7, r_2=2, O_1O_2=10\\)，外公切線長 \\(PQ = \\sqrt{10^2-(7-2)^2} = 5\\sqrt{3}\\)，面積 \\(= \\frac{(7+2)5\\sqrt{3}}{2}\\)。",
        explain: "\\(C_1\\) 的圓心 \\(O_1(1, 2)\\)，半徑 \\(r_1 = \\sqrt{1 + 4 + 44} = 7\\)。<br>\\(C_2\\) 的圓心 \\(O_2(7, 10)\\)，半徑 \\(r_2 = \\sqrt{49 + 100 - 145} = 2\\)。<br>圓心距 \\(O_1O_2 = \\sqrt{(7 - 1)^2 + (10 - 2)^2} = 10\\)。<br>外公切線長 \\(PQ = \\sqrt{O_1O_2^2 - (r_1 - r_2)^2} = \\sqrt{10^2 - (7 - 2)^2} = 5\\sqrt{3}\\)。<br>因 \\(O_1P \\perp PQ\\) 且 \\(O_2Q \\perp PQ\\)，\\(O_1PQO_2\\) 為直角梯形，面積 \\(= \\frac{(7 + 2) \\times 5\\sqrt{3}}{2} = \\frac{45\\sqrt{3}}{2}\\)。"
    }
);
