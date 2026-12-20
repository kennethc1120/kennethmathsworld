// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：坐標幾何、圓與軌跡
DSE_MC_BANK.push(
  {
    id: "coord89", topic: "coord", section: "A", diff: 1,
    q: "Find the equation of the straight line passing through \\( (2, -3) \\) and perpendicular to the straight line \\( 2x - 5y + 7 = 0 \\).",
    opts: ["\\( 5x + 2y - 4 = 0 \\)", "\\( 5x + 2y + 4 = 0 \\)", "\\( 2x - 5y - 19 = 0 \\)", "\\( 5x - 2y - 16 = 0 \\)"],
    ans: 0,
    trick: "垂直線速寫法：將 \\( 2x - 5y \\) 互換係數並改號為 \\( 5x + 2y + c = 0 \\)，再代入 \\( (2, -3) \\) 秒求 \\( c \\)。",
    explain: "已知直線斜率為 \\( \\dfrac{2}{5} \\)，故垂直線斜率為 \\( -\\dfrac{5}{2} \\)。所求直線為 \\( y + 3 = -\\dfrac{5}{2}(x - 2) \\Rightarrow 2y + 6 = -5x + 10 \\Rightarrow 5x + 2y - 4 = 0 \\)。答案：A。"
  },
  {
    id: "coord90", topic: "coord", section: "A", diff: 1,
    q: "If the straight lines \\( kx + 3y - 8 = 0 \\) and \\( 4x - 6y + 5 = 0 \\) are parallel, find \\( k \\).",
    opts: ["\\( 2 \\)", "\\( 8 \\)", "\\( -2 \\)", "\\( -8 \\)"],
    ans: 2,
    trick: "兩直線平行即斜率相等：\\( -\\dfrac{k}{3} = -\\dfrac{4}{-6} = \\dfrac{2}{3} \\)。",
    explain: "兩線平行，故斜率相等：\\( -\\dfrac{k}{3} = \\dfrac{4}{6} = \\dfrac{2}{3} \\Rightarrow k = -2 \\)。答案：C。"
  },
  {
    id: "coord91", topic: "coord", section: "A", diff: 1,
    q: "The point \\( P(-3, 5) \\) is reflected with respect to the \\( y \\)-axis to the point \\( Q \\). Then \\( Q \\) is rotated anticlockwise about the origin through \\( 90^\\circ \\) to the point \\( R \\). Find the coordinates of \\( R \\).",
    opts: ["\\( (5, -3) \\)", "\\( (-5, 3) \\)", "\\( (5, 3) \\)", "\\( (-3, -5) \\)"],
    ans: 1,
    trick: "沿 \\( y \\) 軸反射變 \\( (-x, y) \\)；逆時針轉 \\( 90^\\circ \\) 變 \\( (-y, x) \\)。",
    explain: "\\( P(-3, 5) \\) 沿 \\( y \\) 軸反射得 \\( Q(3, 5) \\)。將 \\( Q(3, 5) \\) 繞原點逆時針旋轉 \\( 90^\\circ \\) 得 \\( R(-5, 3) \\)。答案：B。"
  },
  {
    id: "coord92", topic: "coord", section: "A", diff: 1,
    q: "The polar coordinates of the points \\( A \\) and \\( B \\) are \\( (6, 40^\\circ) \\) and \\( (8, 130^\\circ) \\) respectively. Find the distance between \\( A \\) and \\( B \\).",
    opts: ["\\( 7 \\)", "\\( 14 \\)", "\\( 2\\sqrt{7} \\)", "\\( 10 \\)"],
    ans: 3,
    trick: "先睇極角差 \\( 130^\\circ - 40^\\circ = 90^\\circ \\)，即為直角三角形，直接用畢氏定理 \\( 6-8-10 \\)！",
    explain: "設極點為 \\( O \\)，則 \\( \\angle AOB = 130^\\circ - 40^\\circ = 90^\\circ \\)。由畢氏定理，\\( AB = \\sqrt{6^2 + 8^2} = 10 \\)。答案：D。"
  },
  {
    id: "coord93", topic: "coord", section: "A", diff: 1,
    q: "Find the centre and the radius of the circle \\( x^2 + y^2 - 8x + 6y - 11 = 0 \\).",
    opts: ["Centre \\( (4, -3) \\), radius \\( 6 \\)", "Centre \\( (-4, 3) \\), radius \\( 6 \\)", "Centre \\( (4, -3) \\), radius \\( \\sqrt{14} \\)", "Centre \\( (8, -6) \\), radius \\( 6 \\)"],
    ans: 0,
    trick: "圓心 \\( \\left(-\\dfrac{D}{2}, -\\dfrac{E}{2}\\right) \\)，半徑 \\( \\sqrt{h^2 + k^2 - F} \\)，注意 \\( F = -11 \\) 減負得正！",
    explain: "圓心 \\( = \\left(-\\dfrac{-8}{2}, -\\dfrac{6}{2}\\right) = (4, -3) \\)。半徑 \\( = \\sqrt{4^2 + (-3)^2 - (-11)} = \\sqrt{16 + 9 + 11} = \\sqrt{36} = 6 \\)。答案：A。"
  },
  {
    id: "coord94", topic: "coord", section: "A", diff: 1,
    q: "The coordinates of the points \\( A \\) and \\( B \\) are \\( (-4, 7) \\) and \\( (8, -5) \\) respectively. If \\( P \\) is a point on the line segment \\( AB \\) such that \\( AP : PB = 1 : 3 \\), find the coordinates of \\( P \\).",
    opts: ["\\( (5, -2) \\)", "\\( (2, 1) \\)", "\\( (-1, 4) \\)", "\\( (1, 4) \\)"],
    ans: 2,
    trick: "分點公式記得「交叉乘」：比例 \\( 1:3 \\) 即 \\( 3 \\) 乘 \\( A \\)、\\( 1 \\) 乘 \\( B \\)，再除以 \\( 4 \\)。",
    explain: "由分點公式，\\( P = \\left(\\dfrac{3(-4) + 1(8)}{1 + 3}, \\dfrac{3(7) + 1(-5)}{1 + 3}\\right) = \\left(\\dfrac{-4}{4}, \\dfrac{16}{4}\\right) = (-1, 4) \\)。答案：C。"
  },
  {
    id: "coord95", topic: "coord", section: "A", diff: 1,
    q: "The endpoints of a diameter of a circle are \\( A(-2, 5) \\) and \\( B(6, -1) \\). Find the equation of the circle.",
    opts: ["\\( x^2 + y^2 - 4x - 4y + 17 = 0 \\)", "\\( x^2 + y^2 - 4x - 4y - 17 = 0 \\)", "\\( x^2 + y^2 + 4x + 4y - 17 = 0 \\)", "\\( x^2 + y^2 - 4x - 4y - 25 = 0 \\)"],
    ans: 1,
    trick: "直徑式速寫：\\( (x + 2)(x - 6) + (y - 5)(y + 1) = 0 \\)，展開一步到位。",
    explain: "圓心為 \\( AB \\) 中點 \\( (2, 2) \\)，半徑平方 \\( r^2 = (6 - 2)^2 + (-1 - 2)^2 = 16 + 9 = 25 \\)。圓方程為 \\( (x - 2)^2 + (y - 2)^2 = 25 \\Rightarrow x^2 + y^2 - 4x - 4y - 17 = 0 \\)。答案：B。"
  },
  {
    id: "coord96", topic: "coord", section: "A", diff: 2,
    q: "The polar coordinates of the points \\( P \\) and \\( Q \\) are \\( (10, 75^\\circ) \\) and \\( (12, 225^\\circ) \\) respectively, where \\( O \\) is the pole. Find the area of \\( \\triangle OPQ \\).",
    opts: ["\\( 60 \\)", "\\( 30\\sqrt{3} \\)", "\\( 15\\sqrt{3} \\)", "\\( 30 \\)"],
    ans: 3,
    trick: "夾角 \\( \\angle POQ = 225^\\circ - 75^\\circ = 150^\\circ \\)，直接用 \\( \\dfrac{1}{2}ab\\sin C \\)。",
    explain: "\\( \\angle POQ = 225^\\circ - 75^\\circ = 150^\\circ \\)。\\( \\triangle OPQ \\) 的面積 \\( = \\dfrac{1}{2}(10)(12)\\sin 150^\\circ = 60 \\times \\dfrac{1}{2} = 30 \\)。答案：D。"
  },
  {
    id: "coord97", topic: "coord", section: "A", diff: 2,
    q: "The straight line \\( ax + by + 1 = 0 \\) passes through Quadrants I, II and IV, and its \\( x \\)-intercept is greater than \\( 1 \\). Which of the following is/are true?<br>I. \\( a < 0 \\)<br>II. \\( b < 0 \\)<br>III. \\( a < -1 \\)",
    opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
    ans: 0,
    trick: "過象限 I、II、IV 代表 \\( x \\) 截距及 \\( y \\) 截距皆正；解 \\( -\\dfrac{1}{a} > 1 \\) 時因 \\( a < 0 \\)，兩邊乘 \\( a \\) 必變號！",
    explain: "直線經過象限 I、II 及 IV，故 \\( x \\) 截距 \\( -\\dfrac{1}{a} > 1 > 0 \\) 及 \\( y \\) 截距 \\( -\\dfrac{1}{b} > 0 \\)。由此得 \\( a < 0 \\)（I 正確）及 \\( b < 0 \\)（II 正確）。由 \\( -\\dfrac{1}{a} > 1 \\) 兩邊同乘負數 \\( a \\) 得 \\( -1 < a \\)，即 \\( -1 < a < 0 \\)，故 III 錯誤。答案：A。"
  },
  {
    id: "coord98", topic: "coord", section: "A", diff: 2,
    q: "If the equation \\( 2x^2 + 2y^2 - 8x + 12y + k = 0 \\) represents a real circle, find the range of values of \\( k \\).",
    opts: ["\\( k < 13 \\)", "\\( k < 52 \\)", "\\( k < 26 \\)", "\\( k > 26 \\)"],
    ans: 2,
    trick: "致命陷阱：必須先全式除以 \\( 2 \\) 令 \\( x^2, y^2 \\) 係數為 \\( 1 \\)，再用 \\( r^2 > 0 \\)！",
    explain: "全式除以 \\( 2 \\) 得 \\( x^2 + y^2 - 4x + 6y + \\dfrac{k}{2} = 0 \\)。圓心為 \\( (2, -3) \\)。因實圓條件為 \\( r^2 > 0 \\)，故 \\( 2^2 + (-3)^2 - \\dfrac{k}{2} > 0 \\Rightarrow 13 - \\dfrac{k}{2} > 0 \\Rightarrow k < 26 \\)。答案：C。"
  },
  {
    id: "coord99", topic: "coord", section: "A", diff: 2,
    q: "Consider the circle \\( C: x^2 + y^2 - 10x + 4y + 13 = 0 \\). Which of the following is/are true?<br>I. The radius of \\( C \\) is \\( 4 \\).<br>II. The origin lies outside \\( C \\).<br>III. The point \\( (8, -1) \\) lies inside \\( C \\).",
    opts: ["I and II only", "I, II and III", "I and III only", "II and III only"],
    ans: 1,
    trick: "將點代入圓的左式：大於 0 在圓外、等於 0 在圓上、小於 0 在圓內。",
    explain: "I：圓心 \\( (5, -2) \\)，半徑 \\( r = \\sqrt{5^2 + (-2)^2 - 13} = \\sqrt{16} = 4 \\)，正確。II：代入 \\( (0, 0) \\) 得 \\( 13 > 0 \\)，故原點在圓外，正確。III：代入 \\( (8, -1) \\) 得 \\( 64 + 1 - 80 - 4 + 13 = -6 < 0 \\)，故該點在圓內，正確。答案：B。"
  },
  {
    id: "coord100", topic: "coord", section: "A", diff: 2,
    q: "The coordinates of the points \\( A \\) and \\( B \\) are \\( (1, 4) \\) and \\( (5, -2) \\) respectively. If \\( P \\) is a moving point in the rectangular coordinate plane such that \\( PA = PB \\), find the equation of the locus of \\( P \\).",
    opts: ["\\( 3x + 2y - 11 = 0 \\)", "\\( 2x - 3y + 3 = 0 \\)", "\\( 2x + 3y - 9 = 0 \\)", "\\( 2x - 3y - 3 = 0 \\)"],
    ans: 3,
    trick: "\\( PA = PB \\) 的軌跡是線段 \\( AB \\) 的垂直平分線，求中點及垂直斜率即可。",
    explain: "\\( AB \\) 的中點為 \\( (3, 1) \\)，斜率為 \\( \\dfrac{-2 - 4}{5 - 1} = -\\dfrac{3}{2} \\)。故垂直平分線斜率為 \\( \\dfrac{2}{3} \\)，方程為 \\( y - 1 = \\dfrac{2}{3}(x - 3) \\Rightarrow 2x - 3y - 3 = 0 \\)。答案：D。"
  },
  {
    id: "coord101", topic: "coord", section: "A", diff: 2,
    q: "The rectangular coordinates of a point \\( P \\) are \\( (-3\\sqrt{3}, 3) \\). If \\( P \\) is rotated clockwise about the origin through \\( 90^\\circ \\) to the point \\( Q \\), find the polar coordinates of \\( Q \\).",
    opts: ["\\( (6, 60^\\circ) \\)", "\\( (6, 240^\\circ) \\)", "\\( (6, 30^\\circ) \\)", "\\( (6, 120^\\circ) \\)"],
    ans: 0,
    trick: "先找 \\( P \\) 的極坐標 \\( (6, 150^\\circ) \\)，順時針轉 \\( 90^\\circ \\) 直接減 \\( 90^\\circ \\) 得 \\( (6, 60^\\circ) \\)。",
    explain: "對 \\( P(-3\\sqrt{3}, 3) \\)，\\( r = \\sqrt{(-3\\sqrt{3})^2 + 3^2} = 6 \\)，因 \\( P \\) 在象限 II 且 \\( \\tan\\theta = -\\dfrac{1}{\\sqrt{3}} \\)，故 \\( \\theta = 150^\\circ \\)。順時針旋轉 \\( 90^\\circ \\) 後極角為 \\( 150^\\circ - 90^\\circ = 60^\\circ \\)，故 \\( Q \\) 的極坐標為 \\( (6, 60^\\circ) \\)。答案：A。"
  },
  {
    id: "coord102", topic: "coord", section: "A", diff: 2,
    q: "A circle with centre \\( (-5, 3) \\) touches the \\( y \\)-axis. Find the equation of the circle.",
    opts: ["\\( x^2 + y^2 + 10x - 6y + 25 = 0 \\)", "\\( x^2 + y^2 - 10x + 6y + 9 = 0 \\)", "\\( x^2 + y^2 + 10x - 6y + 9 = 0 \\)", "\\( x^2 + y^2 + 10x - 6y - 9 = 0 \\)"],
    ans: 2,
    trick: "相切於 \\( y \\) 軸代表半徑等於圓心 \\( x \\) 坐標的絕對值 \\( |-5| = 5 \\)（切勿誤取 \\( y \\) 坐標 3！）。",
    explain: "因圓與 \\( y \\) 軸相切，半徑 \\( r = |-5| = 5 \\)。方程為 \\( (x + 5)^2 + (y - 3)^2 = 5^2 \\Rightarrow x^2 + 10x + 25 + y^2 - 6y + 9 = 25 \\Rightarrow x^2 + y^2 + 10x - 6y + 9 = 0 \\)。答案：C。"
  },
  {
    id: "coord103", topic: "coord", section: "A", diff: 3,
    q: "The coordinates of the points \\( A \\) and \\( B \\) are \\( (-3, 2) \\) and \\( (5, 6) \\) respectively. Let \\( P \\) be a moving point in the rectangular coordinate plane such that \\( AP \\perp BP \\) (where \\( P \\) is distinct from \\( A \\) and \\( B \\)). Find the equation of the locus of \\( P \\).",
    opts: ["\\( x^2 + y^2 - 2x - 8y + 3 = 0 \\)", "\\( x^2 + y^2 - 2x - 8y - 3 = 0 \\)", "\\( x^2 + y^2 + 2x + 8y - 3 = 0 \\)", "\\( 2x + y - 6 = 0 \\)"],
    ans: 1,
    trick: "由半圓上的圓周角逆定理，\\( AP \\perp BP \\) 即以 \\( AB \\) 為直徑的圓（不含 \\( A, B \\)），直徑式秒殺！",
    explain: "軌跡是以 \\( AB \\) 為直徑的圓（除去 \\( A, B \\) 兩點）。方程為 \\( (x + 3)(x - 5) + (y - 2)(y - 6) = 0 \\Rightarrow x^2 - 2x - 15 + y^2 - 8y + 12 = 0 \\Rightarrow x^2 + y^2 - 2x - 8y - 3 = 0 \\)。答案：B。"
  },
  {
    id: "coord104", topic: "coord", section: "A", diff: 3,
    q: "Consider the two parallel straight lines \\( L_1: 3x - 4y + 2 = 0 \\) and \\( L_2: 6x - 8y - 28 = 0 \\). If \\( P \\) is a moving point equidistant from \\( L_1 \\) and \\( L_2 \\), find the equation of the locus of \\( P \\).",
    opts: ["\\( 3x - 4y - 13 = 0 \\)", "\\( 3x - 4y + 6 = 0 \\)", "\\( 3x - 4y - 8 = 0 \\)", "\\( 3x - 4y - 6 = 0 \\)"],
    ans: 3,
    trick: "必考陰險陷阱：先化齊兩線的 \\( x, y \\) 係數（將 \\( L_2 \\) 除以 2），再把常數項取平均！",
    explain: "將 \\( L_2 \\) 除以 \\( 2 \\) 得 \\( 3x - 4y - 14 = 0 \\)。與 \\( L_1: 3x - 4y + 2 = 0 \\) 等距的中線常數項為 \\( \\dfrac{2 + (-14)}{2} = -6 \\)，故軌跡方程為 \\( 3x - 4y - 6 = 0 \\)。答案：D。"
  },
  {
    id: "coord105", topic: "coord", section: "A", diff: 3,
    q: "Two straight lines \\( L_1: x + ay = b \\) and \\( L_2: cx + y = d \\) intersect in Quadrant I. Suppose \\( L_1 \\) has a positive \\( x \\)-intercept and a negative \\( y \\)-intercept, \\( L_2 \\) has a positive \\( x \\)-intercept and a positive \\( y \\)-intercept, and the \\( x \\)-intercept of \\( L_2 \\) is greater than the \\( x \\)-intercept of \\( L_1 \\). Which of the following is/are true?<br>I. \\( b > 0 \\) and \\( c > 0 \\)<br>II. \\( a < 0 \\)<br>III. \\( d > bc \\)",
    opts: ["I, II and III", "I and II only", "I and III only", "II and III only"],
    ans: 0,
    trick: "寫出兩線截距：\\( L_1 \\) 為 \\( (b, \\dfrac{b}{a}) \\)，\\( L_2 \\) 為 \\( (\\dfrac{d}{c}, d) \\)，逐個判斷正負再比較截距。",
    explain: "對 \\( L_1 \\)，\\( x \\) 截距 \\( = b > 0 \\)，\\( y \\) 截距 \\( = \\dfrac{b}{a} < 0 \\Rightarrow a < 0 \\)（II 正確）。對 \\( L_2 \\)，\\( y \\) 截距 \\( = d > 0 \\)，\\( x \\) 截距 \\( = \\dfrac{d}{c} > 0 \\Rightarrow c > 0 \\)（I 正確）。又 \\( L_2 \\) 的 \\( x \\) 截距大於 \\( L_1 \\)，即 \\( \\dfrac{d}{c} > b \\)；因 \\( c > 0 \\)，兩邊同乘 \\( c \\) 得 \\( d > bc \\)（III 正確）。答案：A。"
  },
  {
    id: "coord106", topic: "coord", section: "A", diff: 3,
    q: "The straight line \\( 3x - 2y + k = 0 \\) divides the circle \\( x^2 + y^2 + 6x - 10y - 2 = 0 \\) into two equal parts. Find \\( k \\).",
    opts: ["\\( -19 \\)", "\\( -1 \\)", "\\( 19 \\)", "\\( 1 \\)"],
    ans: 2,
    trick: "平分圓的直線必經過圓心！求圓心 \\( (-3, 5) \\) 代入直線方程即完。",
    explain: "圓心為 \\( (-3, 5) \\)。因直線平分該圓，直線必經過圓心：\\( 3(-3) - 2(5) + k = 0 \\Rightarrow -19 + k = 0 \\Rightarrow k = 19 \\)。答案：C。"
  },
  {
    id: "coord107", topic: "coord", section: "A", diff: 3,
    q: "The circle \\( x^2 + y^2 - 6x - 8y + 9 = 0 \\) cuts the \\( y \\)-axis at two points \\( A \\) and \\( B \\). Find the length of \\( AB \\).",
    opts: ["\\( \\sqrt{7} \\)", "\\( 2\\sqrt{7} \\)", "\\( 2\\sqrt{13} \\)", "\\( 6 \\)"],
    ans: 1,
    trick: "代 \\( x = 0 \\) 得 \\( y^2 - 8y + 9 = 0 \\)，用 \\( |y_1 - y_2| = \\sqrt{\\Delta} \\) 或用弦心距畢氏定理 \\( 2\\sqrt{r^2 - d^2} \\)。",
    explain: "設 \\( x = 0 \\) 得 \\( y^2 - 8y + 9 = 0 \\)。故 \\( y_1 + y_2 = 8 \\)、\\( y_1 y_2 = 9 \\)，弦長 \\( AB = \\sqrt{(y_1 + y_2)^2 - 4y_1 y_2} = \\sqrt{64 - 36} = \\sqrt{28} = 2\\sqrt{7} \\)。答案：B。"
  },
  {
    id: "coord108", topic: "coord", section: "A", diff: 3,
    q: "The coordinates of the points \\( A \\) and \\( B \\) are \\( (0, 0) \\) and \\( (6, 0) \\) respectively. Let \\( P(x, y) \\) be a moving point in the rectangular coordinate plane such that \\( PA^2 + PB^2 = 50 \\). Find the equation of the locus of \\( P \\).",
    opts: ["\\( x^2 + y^2 - 6x + 7 = 0 \\)", "\\( x^2 + y^2 - 12x - 14 = 0 \\)", "\\( x^2 + y^2 - 6x - 14 = 0 \\)", "\\( x^2 + y^2 - 6x - 7 = 0 \\)"],
    ans: 3,
    trick: "直接以距離平方公式列式化簡，最後記得全式除以 2 化為標準一般式。",
    explain: "由 \\( PA^2 + PB^2 = 50 \\) 得 \\( (x^2 + y^2) + [(x - 6)^2 + y^2] = 50 \\Rightarrow 2x^2 + 2y^2 - 12x + 36 = 50 \\Rightarrow 2x^2 + 2y^2 - 12x - 14 = 0 \\Rightarrow x^2 + y^2 - 6x - 7 = 0 \\)。答案：D。"
  },
  {
    id: "coord109", topic: "coord", section: "B", diff: 3,
    q: "Find the values of \\( k \\) such that the straight line \\( y = x + k \\) is tangent to the circle \\( x^2 + y^2 - 4x + 2y - 3 = 0 \\).",
    opts: ["\\( 1 \\) or \\( -7 \\)", "\\( -1 \\) or \\( 7 \\)", "\\( 3 \\) or \\( -5 \\)", "\\( 2 \\) or \\( -6 \\)"],
    ans: 0,
    trick: "相切秒殺法：圓心到直線距離 \\( = r \\)（比代 \\( \\Delta = 0 \\) 快一倍！）。",
    explain: "將 \\( y = x + k \\) 代入圓方程：\\( x^2 + (x+k)^2 - 4x + 2(x+k) - 3 = 0 \\Rightarrow 2x^2 + (2k - 2)x + (k^2 + 2k - 3) = 0 \\)。由相切條件 \\( \\Delta = 0 \\) 得 \\( (2k - 2)^2 - 8(k^2 + 2k - 3) = 0 \\Rightarrow -4k^2 - 24k + 28 = 0 \\Rightarrow k^2 + 6k - 7 = 0 \\Rightarrow (k + 7)(k - 1) = 0 \\)，故 \\( k = 1 \\) 或 \\( -7 \\)。答案：A。"
  },
  {
    id: "coord110", topic: "coord", section: "B", diff: 3,
    q: "The straight line \\( y = 2x \\) intersects the circle \\( x^2 + y^2 - 6x - 2y - 15 = 0 \\) at \\( A \\) and \\( B \\). Find the coordinates of the midpoint of \\( AB \\).",
    opts: ["\\( (2, 4) \\)", "\\( (3, 1) \\)", "\\( (1, 2) \\)", "\\( (-1, -2) \\)"],
    ans: 2,
    trick: "毋須解交點！代入後用韋達定理 \\( x_M = \\dfrac{x_1 + x_2}{2} = -\\dfrac{b}{2a} \\)，再代回直線求 \\( y_M \\)。",
    explain: "將 \\( y = 2x \\) 代入圓方程：\\( x^2 + 4x^2 - 6x - 4x - 15 = 0 \\Rightarrow 5x^2 - 10x - 15 = 0 \\)。故中點 \\( x \\) 坐標 \\( = \\dfrac{x_1 + x_2}{2} = \\dfrac{10/5}{2} = 1 \\)，\\( y \\) 坐標 \\( = 2(1) = 2 \\)，即中點為 \\( (1, 2) \\)。答案：C。"
  },
  {
    id: "coord111", topic: "coord", section: "B", diff: 3,
    q: "Let \\( O \\) be the origin. The coordinates of the points \\( A \\) and \\( B \\) are \\( (12, 0) \\) and \\( (0, 16) \\) respectively. Find the coordinates of the incentre of \\( \\triangle OAB \\).",
    opts: ["\\( (6, 8) \\)", "\\( (4, 4) \\)", "\\( (4, 5) \\)", "\\( (3, 4) \\)"],
    ans: 1,
    trick: "直角三角形內切圓半徑公式：\\( r = \\dfrac{a + b - c}{2} \\)，在象限 I 內心即為 \\( (r, r) \\)！",
    explain: "\\( OA = 12 \\)、\\( OB = 16 \\)，故斜邊 \\( AB = \\sqrt{12^2 + 16^2} = 20 \\)。內切圓半徑 \\( r = \\dfrac{OA + OB - AB}{2} = \\dfrac{12 + 16 - 20}{2} = 4 \\)。因內切圓在象限 I 與兩坐標軸相切，故內心坐標為 \\( (4, 4) \\)。答案：B。"
  },
  {
    id: "coord112", topic: "coord", section: "B", diff: 3,
    q: "Let \\( O \\) be the origin. The coordinates of the points \\( A \\) and \\( B \\) are \\( (8, 0) \\) and \\( (2, 6) \\) respectively. Find the \\( y \\)-coordinate of the orthocentre of \\( \\triangle OAB \\).",
    opts: ["\\( 3 \\)", "\\( 4 \\)", "\\( \\dfrac{8}{3} \\)", "\\( 2 \\)"],
    ans: 3,
    trick: "垂心（orthocentre）是三高線交點：\\( OA \\) 在 \\( x \\) 軸上，由 \\( B \\) 引出的高線即垂直線 \\( x = 2 \\)！",
    explain: "因 \\( OA \\) 位於 \\( x \\) 軸上，過 \\( B(2, 6) \\) 垂直於 \\( OA \\) 的高線為 \\( x = 2 \\)。又 \\( OB \\) 斜率為 \\( \\dfrac{6 - 0}{2 - 0} = 3 \\)，故過 \\( A(8, 0) \\) 垂直於 \\( OB \\) 的高線為 \\( y = -\\dfrac{1}{3}(x - 8) \\)。代入 \\( x = 2 \\) 得 \\( y = -\\dfrac{1}{3}(2 - 8) = 2 \\)。答案：D。"
  },
  {
    id: "coord113", topic: "coord", section: "B", diff: 3,
    q: "A circle passes through the points \\( A(1, 2) \\) and \\( B(5, 2) \\), and its centre lies on the straight line \\( x - 2y + 5 = 0 \\). Find the radius of the circle.",
    opts: ["\\( 2\\sqrt{2} \\)", "\\( 4 \\)", "\\( 2\\sqrt{5} \\)", "\\( \\sqrt{10} \\)"],
    ans: 0,
    trick: "圓心必在弦 \\( AB \\) 的垂直平分線 \\( x = 3 \\) 上，代入已知直線即得圓心坐標。",
    explain: "\\( A(1, 2) \\) 與 \\( B(5, 2) \\) 的垂直平分線為 \\( x = \\dfrac{1 + 5}{2} = 3 \\)。將 \\( x = 3 \\) 代入 \\( x - 2y + 5 = 0 \\) 得 \\( y = 4 \\)，故圓心為 \\( (3, 4) \\)。半徑 \\( = \\sqrt{(3 - 1)^2 + (4 - 2)^2} = \\sqrt{8} = 2\\sqrt{2} \\)。答案：A。"
  },
  {
    id: "coord114", topic: "coord", section: "B", diff: 3,
    q: "Find the range of values of \\( k \\) such that the straight line \\( y = 2x + k \\) intersects the circle \\( x^2 + y^2 = 5 \\) at two distinct points.",
    opts: ["\\( -\\sqrt{5} < k < \\sqrt{5} \\)", "\\( k < -5 \\) or \\( k > 5 \\)", "\\( -5 < k < 5 \\)", "\\( -25 < k < 25 \\)"],
    ans: 2,
    trick: "兩相異交點 \\( \\Leftrightarrow \\Delta > 0 \\)，或直接用圓心距小於半徑 \\( \\dfrac{|k|}{\\sqrt{5}} < \\sqrt{5} \\Rightarrow |k| < 5 \\)。",
    explain: "將 \\( y = 2x + k \\) 代入 \\( x^2 + y^2 = 5 \\) 得 \\( 5x^2 + 4kx + (k^2 - 5) = 0 \\)。因有兩個相異交點，故 \\( \\Delta = (4k)^2 - 4(5)(k^2 - 5) > 0 \\Rightarrow 100 - 4k^2 > 0 \\Rightarrow k^2 < 25 \\Rightarrow -5 < k < 5 \\)。答案：C。"
  },
  {
    id: "coord115", topic: "coord", section: "B", diff: 4,
    q: "Let \\( O \\) be the origin. The coordinates of the points \\( P \\) and \\( Q \\) are \\( (a, 0) \\) and \\( (0, b) \\) respectively, where \\( a > 0 \\) and \\( b > 0 \\). If the circumcentre of \\( \\triangle OPQ \\) lies on the straight line \\( 3x + 4y = 18 \\), which of the following must be true?<br>I. \\( 3a + 4b = 18 \\)<br>II. The centroid of \\( \\triangle OPQ \\) lies on the straight line \\( 3x + 4y = 12 \\).<br>III. The orthocentre of \\( \\triangle OPQ \\) is \\( (0, 0) \\).",
    opts: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    ans: 1,
    trick: "直角三角形四心口訣：外心在斜邊中點 \\( (\\frac{a}{2}, \\frac{b}{2}) \\)、重心 \\( (\\frac{a}{3}, \\frac{b}{3}) \\)、垂心在直角頂點 \\( (0, 0) \\)！",
    explain: "\\( \\triangle OPQ \\) 為直角三角形（\\( \\angle POQ = 90^\\circ \\)）。外心為斜邊中點 \\( \\left(\\dfrac{a}{2}, \\dfrac{b}{2}\\right) \\)，代入 \\( 3x + 4y = 18 \\) 得 \\( \\dfrac{3a + 4b}{2} = 18 \\Rightarrow 3a + 4b = 36 \\)，故 I 錯誤。重心為 \\( \\left(\\dfrac{a}{3}, \\dfrac{b}{3}\\right) \\)，代入 \\( 3x + 4y \\) 得 \\( \\dfrac{3a + 4b}{3} = \\dfrac{36}{3} = 12 \\)，故 II 正確。直角三角形的垂心必為直角頂點 \\( O(0, 0) \\)，故 III 正確。答案：B。"
  },
  {
    id: "coord116", topic: "coord", section: "B", diff: 4,
    q: "The straight line \\( x + y = 12 \\) cuts the \\( x \\)-axis at \\( P \\), and the straight line \\( y = 2x \\) intersects \\( x + y = 12 \\) at \\( Q \\). Let \\( O \\) be the origin. Find the coordinates of the circumcentre of \\( \\triangle OPQ \\).",
    opts: ["\\( (4, 4) \\)", "\\( (6, 4) \\)", "\\( (8, 2) \\)", "\\( (6, 2) \\)"],
    ans: 3,
    trick: "外心（circumcentre）是垂直平分線交點：\\( OP \\) 水平，故外心 \\( x \\) 坐標即時鎖定為 \\( OP \\) 中點 \\( x = 6 \\)！",
    explain: "得 \\( P(12, 0) \\)；聯立 \\( y = 2x \\) 與 \\( x + y = 12 \\) 得 \\( Q(4, 8) \\)。\\( OP \\) 的垂直平分線為 \\( x = 6 \\)。\\( OQ \\) 中點為 \\( (2, 4) \\)、斜率為 \\( 2 \\)，故 \\( OQ \\) 的垂直平分線為 \\( y - 4 = -\\dfrac{1}{2}(x - 2) \\)。代入 \\( x = 6 \\) 得 \\( y = 4 - 2 = 2 \\)，故外心為 \\( (6, 2) \\)。答案：D。"
  },
  {
    id: "coord117", topic: "coord", section: "B", diff: 4,
    q: "Let \\( O \\) be the origin. The coordinates of the points \\( A \\) and \\( B \\) are \\( (-15, 0) \\) and \\( (0, 8) \\) respectively. If the incentre of \\( \\triangle OAB \\) lies on the straight line \\( kx + 2y + 9 = 0 \\), find \\( k \\).",
    opts: ["\\( 5 \\)", "\\( -5 \\)", "\\( 3 \\)", "\\( -3 \\)"],
    ans: 0,
    trick: "5** 象限陷阱：\\( \\triangle OAB \\) 位於象限 II，求出內切圓半徑 \\( r = 3 \\) 後，內心是 \\( (-3, 3) \\) 而非 \\( (3, 3) \\)！",
    explain: "\\( OA = 15 \\)、\\( OB = 8 \\)，故斜邊 \\( AB = \\sqrt{15^2 + 8^2} = 17 \\)。內切圓半徑 \\( r = \\dfrac{15 + 8 - 17}{2} = 3 \\)。因 \\( \\triangle OAB \\) 位於象限 II，故內心坐標為 \\( (-3, 3) \\)。代入 \\( kx + 2y + 9 = 0 \\) 得 \\( -3k + 6 + 9 = 0 \\Rightarrow k = 5 \\)。答案：A。"
  },
  {
    id: "coord118", topic: "coord", section: "B", diff: 4,
    q: "The straight line \\( 3x - 4y + k = 0 \\) intersects the circle \\( x^2 + y^2 + 2x - 6y - 15 = 0 \\) at \\( A \\) and \\( B \\). If the length of the chord \\( AB \\) is \\( 8 \\), find the possible values of \\( k \\).",
    opts: ["\\( 5 \\) or \\( 25 \\)", "\\( -15 \\) or \\( 15 \\)", "\\( 0 \\) or \\( 30 \\)", "\\( -5 \\) or \\( 35 \\)"],
    ans: 2,
    trick: "半弦長 \\( 4 \\)、半徑 \\( 5 \\) \\( \\Rightarrow \\) 弦心距必為 \\( 3 \\)，直接用點到直線距離公式 \\( \\dfrac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}} = 3 \\) 秒殺！",
    explain: "圓心為 \\( C(-1, 3) \\)，半徑 \\( r = \\sqrt{(-1)^2 + 3^2 - (-15)} = 5 \\)。半弦長 \\( = \\dfrac{8}{2} = 4 \\)，故圓心到直線距離 \\( d = \\sqrt{5^2 - 4^2} = 3 \\)。由點線距離公式：\\( \\dfrac{|3(-1) - 4(3) + k|}{\\sqrt{3^2 + (-4)^2}} = 3 \\Rightarrow |k - 15| = 15 \\Rightarrow k = 0 \\) 或 \\( 30 \\)。答案：C。"
  },
  {
    id: "coord119", topic: "coord", section: "B", diff: 4,
    q: "Two circles \\( C_1: x^2 + y^2 - 4x - 2y + 1 = 0 \\) and \\( C_2: x^2 + y^2 + 8x - 18y + k = 0 \\) touch each other externally. Find the value of \\( k \\).",
    opts: ["\\( -47 \\)", "\\( 33 \\)", "\\( 61 \\)", "\\( 89 \\)"],
    ans: 1,
    trick: "兩圓外切條件為「圓心距 \\( = r_1 + r_2 \\)」，切勿混淆為內切的 \\( |r_1 - r_2| \\)。",
    explain: "\\( C_1 \\) 圓心 \\( G_1(2, 1) \\)，半徑 \\( r_1 = \\sqrt{4 + 1 - 1} = 2 \\)。\\( C_2 \\) 圓心 \\( G_2(-4, 9) \\)。圓心距 \\( G_1 G_2 = \\sqrt{(2 - (-4))^2 + (1 - 9)^2} = \\sqrt{36 + 64} = 10 \\)。因外切，\\( r_1 + r_2 = 10 \\Rightarrow r_2 = 8 \\)。故 \\( (-4)^2 + 9^2 - k = 8^2 \\Rightarrow 97 - k = 64 \\Rightarrow k = 33 \\)。答案：B。"
  },
  {
    id: "coord120", topic: "coord", section: "B", diff: 4,
    q: "The coordinates of the points \\( A \\) and \\( B \\) are \\( (2, 0) \\) and \\( (8, 0) \\) respectively. Let \\( P(x, y) \\) be a moving point in the rectangular coordinate plane such that \\( PB = 2PA \\). Which of the following is/are true about the locus of \\( P \\)?<br>I. The locus of \\( P \\) is a circle with centre \\( (0, 0) \\).<br>II. The radius of the locus of \\( P \\) is \\( 4 \\).<br>III. The straight line \\( y = x + 4\\sqrt{2} \\) is tangent to the locus of \\( P \\).",
    opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
    ans: 3,
    trick: "先平方展開 \\( PB^2 = 4PA^2 \\) 化簡軌跡（阿波羅尼奧斯圓），再檢驗圓心、半徑及切線條件。",
    explain: "由 \\( PB^2 = 4PA^2 \\) 得 \\( (x - 8)^2 + y^2 = 4[(x - 2)^2 + y^2] \\Rightarrow x^2 - 16x + 64 + y^2 = 4x^2 - 16x + 16 + 4y^2 \\Rightarrow 3x^2 + 3y^2 = 48 \\Rightarrow x^2 + y^2 = 16 \\)。此為圓心 \\( (0, 0) \\)（I 正確）、半徑 \\( 4 \\)（II 正確）的圓。圓心 \\( (0, 0) \\) 到直線 \\( x - y + 4\\sqrt{2} = 0 \\) 的距離為 \\( \\dfrac{|4\\sqrt{2}|}{\\sqrt{1^2 + (-1)^2}} = 4 = r \\)，故直線與圓相切（III 正確）。答案：D。"
  }
);
