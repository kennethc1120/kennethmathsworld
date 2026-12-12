// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：直線、圓方程與軌跡
DSE_MC_BANK.push(
  {
    id: "coord49", topic: "coord", section: "A", diff: 1,
    q: "Find the slope and the \\( y \\)-intercept of the straight line \\( 3x - 2y + 8 = 0 \\).",
    opts: [
      "Slope \\( = -\\dfrac{3}{2} \\), \\( y \\)-intercept \\( = 4 \\)",
      "Slope \\( = \\dfrac{3}{2} \\), \\( y \\)-intercept \\( = -4 \\)",
      "Slope \\( = \\dfrac{3}{2} \\), \\( y \\)-intercept \\( = 4 \\)",
      "Slope \\( = \\dfrac{2}{3} \\), \\( y \\)-intercept \\( = -4 \\)"
    ],
    ans: 2,
    trick: "改寫為斜截式 \\( y = mx + c \\)，即可直接讀出斜率 \\( m \\) 與 \\( y \\) 截距 \\( c \\)。",
    explain: "\\( 2y = 3x + 8 \\Rightarrow y = \\dfrac{3}{2}x + 4 \\)，故斜率為 \\( \\dfrac{3}{2} \\)，\\( y \\) 截距為 \\( 4 \\)。"
  },
  {
    id: "coord50", topic: "coord", section: "A", diff: 1,
    q: "If the straight lines \\( 2x + ky - 5 = 0 \\) and \\( 6x - 3y + 1 = 0 \\) are perpendicular to each other, find \\( k \\).",
    opts: ["\\( 4 \\)", "\\( -4 \\)", "\\( 1 \\)", "\\( -1 \\)"],
    ans: 0,
    trick: "兩直線 \\( A_1 x + B_1 y + C_1 = 0 \\) 與 \\( A_2 x + B_2 y + C_2 = 0 \\) 垂直的速算條件：\\( A_1 A_2 + B_1 B_2 = 0 \\)。",
    explain: "兩直線斜率分別為 \\( -\\dfrac{2}{k} \\) 及 \\( 2 \\)。因互相垂直，\\( \\left(-\\dfrac{2}{k}\\right)(2) = -1 \\Rightarrow k = 4 \\)。"
  },
  {
    id: "coord51", topic: "coord", section: "A", diff: 1,
    q: "Find the equation of the straight line passing through \\( (2, -3) \\) and parallel to the straight line \\( 4x + y - 7 = 0 \\).",
    opts: ["\\( 4x + y + 5 = 0 \\)", "\\( x - 4y - 14 = 0 \\)", "\\( 4x - y - 11 = 0 \\)", "\\( 4x + y - 5 = 0 \\)"],
    ans: 3,
    trick: "平行線直接保留 \\( 4x + y \\)，再把點 \\( (2, -3) \\) 代入求常數項。",
    explain: "設直線為 \\( 4x + y + c = 0 \\)，代入 \\( (2, -3) \\) 得 \\( 8 - 3 + c = 0 \\Rightarrow c = -5 \\)，故方程為 \\( 4x + y - 5 = 0 \\)。"
  },
  {
    id: "coord52", topic: "coord", section: "A", diff: 1,
    q: "Find the coordinates of the centre of the circle \\( 2x^2 + 2y^2 - 12x + 8y - 5 = 0 \\).",
    opts: ["\\( (6, -4) \\)", "\\( (3, -2) \\)", "\\( (-3, 2) \\)", "\\( (-6, 4) \\)"],
    ans: 1,
    trick: "必須先全式除以 \\( 2 \\)，把 \\( x^2 \\) 和 \\( y^2 \\) 的係數化為 \\( 1 \\)，才可取 \\( \\left(-\\dfrac{D}{2}, -\\dfrac{E}{2}\\right) \\)！",
    explain: "全式除以 \\( 2 \\) 得 \\( x^2 + y^2 - 6x + 4y - \\dfrac{5}{2} = 0 \\)，圓心坐標為 \\( \\left(-\\dfrac{-6}{2}, -\\dfrac{4}{2}\\right) = (3, -2) \\)。"
  },
  {
    id: "coord53", topic: "coord", section: "A", diff: 1,
    q: "Find the radius of the circle \\( x^2 + y^2 + 8x - 6y - 11 = 0 \\).",
    opts: ["\\( \\sqrt{14} \\)", "\\( 5 \\)", "\\( 6 \\)", "\\( 36 \\)"],
    ans: 2,
    trick: "半徑 \\( r = \\sqrt{h^2 + k^2 - F} \\)，留意 \\( F = -11 \\)，減負數變加正數。",
    explain: "圓心為 \\( (-4, 3) \\)，半徑 \\( r = \\sqrt{(-4)^2 + 3^2 - (-11)} = \\sqrt{16 + 9 + 11} = \\sqrt{36} = 6 \\)。"
  },
  {
    id: "coord54", topic: "coord", section: "A", diff: 1,
    q: "Let \\( A(1, 2) \\) and \\( B(5, 6) \\) be two points. Find the equation of the locus of a moving point \\( P \\) such that \\( PA = PB \\).",
    opts: ["\\( x + y - 7 = 0 \\)", "\\( x - y + 1 = 0 \\)", "\\( x + y + 7 = 0 \\)", "\\( x - y - 1 = 0 \\)"],
    ans: 0,
    trick: "\\( PA = PB \\) 的軌跡即線段 \\( AB \\) 的垂直平分線：求中點及垂直斜率最快。",
    explain: "\\( AB \\) 中點為 \\( (3, 4) \\)，斜率為 \\( \\dfrac{6-2}{5-1} = 1 \\)，故垂直平分線斜率為 \\( -1 \\)。方程：\\( y - 4 = -(x - 3) \\Rightarrow x + y - 7 = 0 \\)。"
  },
  {
    id: "coord55", topic: "coord", section: "A", diff: 1,
    q: "Find the equation of the circle with centre \\( (-2, 5) \\) and passing through \\( (1, 1) \\).",
    opts: [
      "\\( x^2 + y^2 - 4x + 10y + 4 = 0 \\)",
      "\\( x^2 + y^2 + 4x - 10y + 24 = 0 \\)",
      "\\( x^2 + y^2 + 4x - 10y - 25 = 0 \\)",
      "\\( x^2 + y^2 + 4x - 10y + 4 = 0 \\)"
    ],
    ans: 3,
    trick: "先算 \\( r^2 = (1+2)^2 + (1-5)^2 = 25 \\)，再展開 \\( (x+2)^2 + (y-5)^2 = 25 \\)。",
    explain: "\\( r^2 = 3^2 + (-4)^2 = 25 \\)。方程為 \\( (x+2)^2 + (y-5)^2 = 25 \\Rightarrow x^2 + y^2 + 4x - 10y + 4 = 0 \\)。"
  },
  {
    id: "coord56", topic: "coord", section: "A", diff: 1,
    q: "A moving point \\( P \\) maintains a fixed distance of \\( 3 \\) from the straight line \\( y = 4 \\). Describe the locus of \\( P \\).",
    opts: [
      "A straight line parallel to \\( y = 4 \\)",
      "A pair of straight lines parallel to \\( y = 4 \\)",
      "A circle with radius \\( 3 \\)",
      "A straight line perpendicular to \\( y = 4 \\)"
    ],
    ans: 1,
    trick: "與定直線保持固定距離的動點可位於直線的兩側，故為「一對平行線」。",
    explain: "\\( |y - 4| = 3 \\Rightarrow y = 7 \\) 或 \\( y = 1 \\)，即一對與 \\( y = 4 \\) 平行的直線。"
  },
  {
    id: "coord57", topic: "coord", section: "A", diff: 1,
    q: "Find the area of the triangle bounded by the straight line \\( 3x + 4y - 24 = 0 \\) and the two coordinate axes.",
    opts: ["\\( 24 \\)", "\\( 48 \\)", "\\( 12 \\)", "\\( 14 \\)"],
    ans: 0,
    trick: "分別代 \\( y = 0 \\) 及 \\( x = 0 \\) 求兩截距，面積 \\( = \\dfrac{1}{2}|x\\text{-截距} \\times y\\text{-截距}| \\)。",
    explain: "\\( x \\) 截距為 \\( 8 \\)，\\( y \\) 截距為 \\( 6 \\)，所圍直角三角形面積 \\( = \\dfrac{1}{2} \\times 8 \\times 6 = 24 \\)。"
  },
  {
    id: "coord58", topic: "coord", section: "A", diff: 1,
    q: "Consider the circle \\( C: x^2 + y^2 - 4x + 2y - 20 = 0 \\). Which of the following points lies outside \\( C \\)?",
    opts: ["\\( (5, 3) \\)", "\\( (-1, 2) \\)", "\\( (6, 3) \\)", "\\( (2, 3) \\)"],
    ans: 2,
    trick: "直接把點代入圓方程左方（確保 \\( x^2, y^2 \\) 係數為 \\( +1 \\)）：大於 \\( 0 \\) 即在圓外。",
    explain: "代入 \\( (6, 3) \\) 得 \\( 36 + 9 - 24 + 6 - 20 = 7 > 0 \\)，故 \\( (6, 3) \\) 位於圓 \\( C \\) 之外。"
  },
  {
    id: "coord59", topic: "coord", section: "A", diff: 2,
    q: "If \\( x^2 + y^2 - 6x + 4y + k = 0 \\) represents a real circle, find the range of values of \\( k \\).",
    opts: ["\\( k \\le 13 \\)", "\\( k < 13 \\)", "\\( k < 52 \\)", "\\( k > 13 \\)"],
    ans: 1,
    trick: "實圓條件為半徑大於 \\( 0 \\)，即 \\( (-3)^2 + 2^2 - k > 0 \\)（嚴格大於，不包含等號）。",
    explain: "\\( r^2 = (-3)^2 + 2^2 - k = 13 - k > 0 \\Rightarrow k < 13 \\)。"
  },
  {
    id: "coord60", topic: "coord", section: "A", diff: 2,
    q: "If \\( A(-1, 4) \\) and \\( B(5, -2) \\) are the end points of a diameter of a circle, find the equation of the circle.",
    opts: [
      "\\( x^2 + y^2 - 4x - 2y + 13 = 0 \\)",
      "\\( x^2 + y^2 + 4x + 2y - 13 = 0 \\)",
      "\\( x^2 + y^2 - 4x - 2y - 18 = 0 \\)",
      "\\( x^2 + y^2 - 4x - 2y - 13 = 0 \\)"
    ],
    ans: 3,
    trick: "直徑式速寫：\\( (x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0 \\)，展開即得答案！",
    explain: "\\( (x + 1)(x - 5) + (y - 4)(y + 2) = 0 \\Rightarrow x^2 - 4x - 5 + y^2 - 2y - 8 = 0 \\Rightarrow x^2 + y^2 - 4x - 2y - 13 = 0 \\)。"
  },
  {
    id: "coord61", topic: "coord", section: "A", diff: 2,
    q: "The straight line \\( ax + by + 1 = 0 \\) passes through the 1st, 2nd and 3rd quadrants only. Which of the following must be true?",
    opts: [
      "\\( a > 0 \\) and \\( b < 0 \\)",
      "\\( a > 0 \\) and \\( b > 0 \\)",
      "\\( a < 0 \\) and \\( b > 0 \\)",
      "\\( a < 0 \\) and \\( b < 0 \\)"
    ],
    ans: 0,
    trick: "只經第一、二、三象限代表 \\( x \\) 截距為負、\\( y \\) 截距為正，直接代兩截距判斷最不易出錯。",
    explain: "\\( x \\) 截距 \\( = -\\dfrac{1}{a} < 0 \\Rightarrow a > 0 \\)；\\( y \\) 截距 \\( = -\\dfrac{1}{b} > 0 \\Rightarrow b < 0 \\)。"
  },
  {
    id: "coord62", topic: "coord", section: "A", diff: 2,
    q: "Let \\( A(0, 6) \\) and \\( B(8, 0) \\) be two fixed points. If \\( P \\) is a moving point such that \\( AP \\perp BP \\), find the equation of the locus of \\( P \\) (excluding \\( A \\) and \\( B \\)).",
    opts: [
      "\\( 3x + 4y - 24 = 0 \\)",
      "\\( 4x - 3y - 7 = 0 \\)",
      "\\( x^2 + y^2 - 8x - 6y = 0 \\)",
      "\\( x^2 + y^2 - 8x - 6y - 25 = 0 \\)"
    ],
    ans: 2,
    trick: "\\( \\angle APB = 90^\\circ \\) 的軌跡是以 \\( AB \\) 為直徑的圓（不含 \\( A, B \\)）。",
    explain: "以 \\( A(0,6), B(8,0) \\) 為直徑端點的圓為 \\( x(x - 8) + (y - 6)y = 0 \\Rightarrow x^2 + y^2 - 8x - 6y = 0 \\)。"
  },
  {
    id: "coord63", topic: "coord", section: "A", diff: 2,
    q: "A circle with centre \\( (-4, 5) \\) touches the \\( x \\)-axis. Find the equation of the circle.",
    opts: [
      "\\( x^2 + y^2 + 8x - 10y + 25 = 0 \\)",
      "\\( x^2 + y^2 + 8x - 10y + 16 = 0 \\)",
      "\\( x^2 + y^2 - 8x + 10y + 16 = 0 \\)",
      "\\( x^2 + y^2 + 8x - 10y + 41 = 0 \\)"
    ],
    ans: 1,
    trick: "圓與 \\( x \\) 軸相切，半徑等於圓心 \\( y \\) 坐標的絕對值 \\( |5| = 5 \\)（切勿誤用 \\( |-4| = 4 \\)）。",
    explain: "半徑 \\( r = 5 \\)，方程為 \\( (x+4)^2 + (y-5)^2 = 25 \\Rightarrow x^2 + y^2 + 8x - 10y + 16 = 0 \\)。"
  },
  {
    id: "coord64", topic: "coord", section: "A", diff: 2,
    q: "Consider the circle \\( C: 3x^2 + 3y^2 - 12x + 18y - 9 = 0 \\). Which of the following is/are true?<br>I. The centre of \\( C \\) lies in the 4th quadrant.<br>II. The radius of \\( C \\) is \\( 4 \\).<br>III. The origin lies inside \\( C \\).",
    opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
    ans: 3,
    trick: "先全式除以 \\( 3 \\) 化成標準一般式，再逐一檢驗圓心、半徑及原點代入值。",
    explain: "化簡得 \\( x^2 + y^2 - 4x + 6y - 3 = 0 \\)。圓心 \\( (2, -3) \\) 在第四象限（I 正確）；半徑 \\( \\sqrt{4 + 9 + 3} = 4 \\)（II 正確）；代 \\( (0,0) \\) 得 \\( -3 < 0 \\)，原點在圓內（III 正確）。"
  },
  {
    id: "coord65", topic: "coord", section: "A", diff: 2,
    q: "Find the equation of the locus of a moving point equidistant from the two straight lines \\( 2x - 3y + 5 = 0 \\) and \\( 2x - 3y - 9 = 0 \\).",
    opts: ["\\( 2x - 3y - 2 = 0 \\)", "\\( 2x - 3y + 2 = 0 \\)", "\\( 2x - 3y - 4 = 0 \\)", "\\( 3x + 2y - 2 = 0 \\)"],
    ans: 0,
    trick: "兩平行線的角平分線（中線）只需保留 \\( 2x - 3y \\)，常數項取兩常數的平均值！",
    explain: "兩直線平行，軌跡為中間平行線 \\( 2x - 3y + \\dfrac{5 + (-9)}{2} = 0 \\Rightarrow 2x - 3y - 2 = 0 \\)。"
  },
  {
    id: "coord66", topic: "coord", section: "A", diff: 2,
    q: "Find the length of the chord cut off by the circle \\( x^2 + y^2 - 6x - 8y + 5 = 0 \\) on the \\( x \\)-axis.",
    opts: ["\\( 2 \\)", "\\( 6 \\)", "\\( 4 \\)", "\\( 5 \\)"],
    ans: 2,
    trick: "代 \\( y = 0 \\) 求兩個 \\( x \\) 截距，相減即得弦長。",
    explain: "代 \\( y = 0 \\) 得 \\( x^2 - 6x + 5 = 0 \\Rightarrow (x - 1)(x - 5) = 0 \\)，交點為 \\( (1, 0) \\) 及 \\( (5, 0) \\)，弦長 \\( = 5 - 1 = 4 \\)。"
  },
  {
    id: "coord67", topic: "coord", section: "A", diff: 2,
    q: "If the straight line \\( kx - y + 5 = 0 \\) divides the circle \\( x^2 + y^2 + 6x - 4y - 12 = 0 \\) into two equal parts, find \\( k \\).",
    opts: ["\\( -1 \\)", "\\( 1 \\)", "\\( 3 \\)", "\\( -\\dfrac{7}{3} \\)"],
    ans: 1,
    trick: "平分圓的直線必經過圓心！把圓心坐標代入直線方程即解得 \\( k \\)。",
    explain: "圓心為 \\( (-3, 2) \\)，代入直線得 \\( k(-3) - 2 + 5 = 0 \\Rightarrow -3k + 3 = 0 \\Rightarrow k = 1 \\)。"
  },
  {
    id: "coord68", topic: "coord", section: "A", diff: 2,
    q: "Find the coordinates of the point of intersection of the straight line \\( L_1: x - 2y + 4 = 0 \\) and the straight line \\( L_2 \\) passing through \\( (4, -1) \\) perpendicular to \\( L_1 \\).",
    opts: ["\\( (0, 2) \\)", "\\( (4, 4) \\)", "\\( (3, 1) \\)", "\\( (2, 3) \\)"],
    ans: 3,
    trick: "先寫出 \\( L_2 \\) 方程，或直接用選項檢驗哪一點在 \\( L_1 \\) 上且與 \\( (4, -1) \\) 連線斜率為 \\( -2 \\)。",
    explain: "\\( L_1 \\) 斜率為 \\( \\dfrac{1}{2} \\)，故 \\( L_2 \\) 斜率為 \\( -2 \\)，方程為 \\( y + 1 = -2(x - 4) \\Rightarrow 2x + y - 7 = 0 \\)。聯立 \\( x - 2y + 4 = 0 \\) 解得交點 \\( (2, 3) \\)。"
  },
  {
    id: "coord69", topic: "coord", section: "A", diff: 2,
    q: "Let \\( F(0, 3) \\) be a fixed point and \\( L \\) be the straight line \\( y = -3 \\). Find the equation of the locus of a moving point \\( P \\) which is equidistant from \\( F \\) and \\( L \\).",
    opts: ["\\( x^2 = 12y \\)", "\\( y^2 = 12x \\)", "\\( x^2 = 6y \\)", "\\( x^2 + y^2 = 9 \\)"],
    ans: 0,
    trick: "列 \\( \\sqrt{x^2 + (y - 3)^2} = |y + 3| \\)，兩邊平方後 \\( y^2 \\) 消去得拋物線方程。",
    explain: "\\( x^2 + (y - 3)^2 = (y + 3)^2 \\Rightarrow x^2 + y^2 - 6y + 9 = y^2 + 6y + 9 \\Rightarrow x^2 = 12y \\)。"
  },
  {
    id: "coord70", topic: "coord", section: "A", diff: 2,
    q: "The circles \\( C_1: (x - 1)^2 + (y - 2)^2 = 9 \\) and \\( C_2: (x - 5)^2 + (y - 5)^2 = r^2 \\) (where \\( r > 0 \\)) touch each other externally. Find \\( r \\).",
    opts: ["\\( 8 \\)", "\\( 4 \\)", "\\( 2 \\)", "\\( 5 \\)"],
    ans: 2,
    trick: "兩圓外切條件：圓心距 \\( = r_1 + r_2 \\)。",
    explain: "圓心距 \\( = \\sqrt{(5-1)^2 + (5-2)^2} = 5 \\)，而 \\( r_1 = 3 \\)，故 \\( 3 + r = 5 \\Rightarrow r = 2 \\)。"
  },
  {
    id: "coord71", topic: "coord", section: "B", diff: 3,
    q: "If the straight line \\( y = x + k \\) is a tangent to the circle \\( x^2 + y^2 - 4x + 2y - 3 = 0 \\), find the value(s) of \\( k \\).",
    opts: ["\\( -1 \\) or \\( 7 \\)", "\\( 1 \\) or \\( -7 \\)", "\\( 3 \\) or \\( -5 \\)", "\\( 1 \\) only"],
    ans: 1,
    trick: "用「圓心到切線距離 \\( = \\) 半徑」比聯立判別式 \\( \\Delta = 0 \\) 更快更少出錯！",
    explain: "圓心 \\( (2, -1) \\)，半徑 \\( \\sqrt{4+1+3} = 2\\sqrt{2} \\)。切線 \\( x - y + k = 0 \\)，距離 \\( \\dfrac{|2 - (-1) + k|}{\\sqrt{2}} = 2\\sqrt{2} \\Rightarrow |3 + k| = 4 \\Rightarrow k = 1 \\) 或 \\( -7 \\)。"
  },
  {
    id: "coord72", topic: "coord", section: "B", diff: 3,
    q: "The straight line \\( x - 2y + 3 = 0 \\) intersects the circle \\( x^2 + y^2 - 8x + 4y - 5 = 0 \\) at two points \\( P \\) and \\( Q \\). Find the \\( x \\)-coordinate of the midpoint of \\( PQ \\).",
    opts: ["\\( \\dfrac{12}{5} \\)", "\\( \\dfrac{11}{5} \\)", "\\( \\dfrac{7}{5} \\)", "\\( \\dfrac{9}{5} \\)"],
    ans: 3,
    trick: "利用幾何性質：圓心與弦中點的連線必垂直於該弦，求兩線交點即可免解二次方程！",
    explain: "圓心 \\( (4, -2) \\)，過圓心且垂直於 \\( x - 2y + 3 = 0 \\) 的直線為 \\( 2x + y = 6 \\)。聯立兩線：\\( x - 2(6 - 2x) + 3 = 0 \\Rightarrow 5x = 9 \\Rightarrow x = \\dfrac{9}{5} \\)。"
  },
  {
    id: "coord73", topic: "coord", section: "B", diff: 3,
    q: "Find the length of the tangent from the point \\( P(7, 4) \\) to the circle \\( x^2 + y^2 - 2x + 4y - 3 = 0 \\).",
    opts: ["\\( 8 \\)", "\\( 6 \\)", "\\( 6\\sqrt{2} \\)", "\\( 2\\sqrt{14} \\)"],
    ans: 0,
    trick: "切線長公式：直接把點坐標代入圓一般式左方再開方！",
    explain: "切線長 \\( = \\sqrt{7^2 + 4^2 - 2(7) + 4(4) - 3} = \\sqrt{49 + 16 - 14 + 16 - 3} = \\sqrt{64} = 8 \\)。"
  },
  {
    id: "coord74", topic: "coord", section: "B", diff: 3,
    q: "If the straight line \\( y = 2x + k \\) intersects the circle \\( x^2 + y^2 = 5 \\) at two distinct points, find the range of values of \\( k \\).",
    opts: [
      "\\( -\\sqrt{5} < k < \\sqrt{5} \\)",
      "\\( k < -5 \\) or \\( k > 5 \\)",
      "\\( -5 < k < 5 \\)",
      "\\( -25 < k < 25 \\)"
    ],
    ans: 2,
    trick: "相交於兩相異點 \\( \\Leftrightarrow \\) 圓心到直線距離 \\( < \\) 半徑，即 \\( \\dfrac{|k|}{\\sqrt{5}} < \\sqrt{5} \\)。",
    explain: "圓心 \\( (0, 0) \\) 到 \\( 2x - y + k = 0 \\) 的距離 \\( \\dfrac{|k|}{\\sqrt{2^2 + (-1)^2}} < \\sqrt{5} \\Rightarrow |k| < 5 \\Rightarrow -5 < k < 5 \\)。"
  },
  {
    id: "coord75", topic: "coord", section: "B", diff: 3,
    q: "Let \\( A(0, 0) \\) and \\( B(3, 0) \\) be two fixed points. If \\( P \\) is a moving point such that \\( PA = 2PB \\), find the equation of the locus of \\( P \\).",
    opts: [
      "\\( x^2 + y^2 - 4x + 6 = 0 \\)",
      "\\( x^2 + y^2 - 8x + 12 = 0 \\)",
      "\\( x^2 + y^2 + 8x - 12 = 0 \\)",
      "\\( 3x^2 + 3y^2 - 6x + 9 = 0 \\)"
    ],
    ans: 1,
    trick: "設 \\( P(x, y) \\)，兩邊平方得 \\( PA^2 = 4PB^2 \\)，切記係數 \\( 2 \\) 平方後變 \\( 4 \\)。",
    explain: "\\( x^2 + y^2 = 4[(x - 3)^2 + y^2] \\Rightarrow 3x^2 + 3y^2 - 24x + 36 = 0 \\Rightarrow x^2 + y^2 - 8x + 12 = 0 \\)。"
  },
  {
    id: "coord76", topic: "coord", section: "B", diff: 3,
    q: "Let \\( O \\) be the origin. The points \\( A(0, 10) \\) and \\( B(24, 0) \\) lie on the coordinate axes. Find the coordinates of the circumcentre of \\( \\triangle OAB \\).",
    opts: ["\\( (0, 0) \\)", "\\( \\left(8, \\dfrac{10}{3}\\right) \\)", "\\( (4, 4) \\)", "\\( (12, 5) \\)"],
    ans: 3,
    trick: "直角三角形的外心必位於斜邊的中點，直接求 \\( AB \\) 中點一步秒殺！",
    explain: "因 \\( \\angle AOB = 90^\\circ \\)，\\( \\triangle OAB \\) 的外心為斜邊 \\( AB \\) 的中點 \\( \\left(\\dfrac{0+24}{2}, \\dfrac{10+0}{2}\\right) = (12, 5) \\)。"
  },
  {
    id: "coord77", topic: "coord", section: "B", diff: 3,
    q: "Let \\( O \\) be the origin. The points \\( A(0, 6) \\) and \\( B(8, 0) \\) lie on the coordinate axes. Find the coordinates of the incentre of \\( \\triangle OAB \\).",
    opts: ["\\( (2, 2) \\)", "\\( (4, 3) \\)", "\\( (3, 3) \\)", "\\( \\left(\\dfrac{8}{3}, 2\\right) \\)"],
    ans: 0,
    trick: "第一象限直角三角形內心為 \\( (r, r) \\)，其中內切圓半徑 \\( r = \\dfrac{a + b - c}{2} \\)。",
    explain: "三邊長為 \\( 6, 8, 10 \\)，內切圓半徑 \\( r = \\dfrac{6 + 8 - 10}{2} = 2 \\)。因與兩坐標軸相切於第一象限，內心為 \\( (2, 2) \\)。"
  },
  {
    id: "coord78", topic: "coord", section: "B", diff: 3,
    q: "Find the length of the chord intercepted by the circle \\( (x - 2)^2 + (y + 1)^2 = 25 \\) on the straight line \\( 3x - 4y + 5 = 0 \\).",
    opts: ["\\( 4 \\)", "\\( 6 \\)", "\\( 8 \\)", "\\( 10 \\)"],
    ans: 2,
    trick: "弦長公式 \\( = 2\\sqrt{r^2 - d^2} \\)，算完半弦長記得乘以 \\( 2 \\)！",
    explain: "圓心 \\( (2, -1) \\) 到直線距離 \\( d = \\dfrac{|3(2) - 4(-1) + 5|}{\\sqrt{3^2 + (-4)^2}} = \\dfrac{15}{5} = 3 \\)。弦長 \\( = 2\\sqrt{5^2 - 3^2} = 2(4) = 8 \\)。"
  },
  {
    id: "coord79", topic: "coord", section: "B", diff: 3,
    q: "Find the equation of the tangent to the circle \\( x^2 + y^2 - 4x + 6y - 12 = 0 \\) at the point \\( (5, 1) \\).",
    opts: [
      "\\( 4x - 3y - 17 = 0 \\)",
      "\\( 3x + 4y - 19 = 0 \\)",
      "\\( 3x + 4y + 19 = 0 \\)",
      "\\( 3x - 4y - 11 = 0 \\)"
    ],
    ans: 1,
    trick: "切線垂直於過切點的半徑：先求圓心與切點斜率，再取負倒數即得切線斜率。",
    explain: "圓心 \\( (2, -3) \\)，半徑斜率 \\( = \\dfrac{1 - (-3)}{5 - 2} = \\dfrac{4}{3} \\)，故切線斜率 \\( = -\\dfrac{3}{4} \\)。方程：\\( y - 1 = -\\dfrac{3}{4}(x - 5) \\Rightarrow 3x + 4y - 19 = 0 \\)。"
  },
  {
    id: "coord80", topic: "coord", section: "B", diff: 3,
    q: "A circle passes through the points \\( A(0, 2) \\) and \\( B(4, 2) \\), and its centre lies on the straight line \\( x + y - 5 = 0 \\). Find the radius of the circle.",
    opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 5 \\)", "\\( \\sqrt{5} \\)"],
    ans: 3,
    trick: "圓心必在弦 \\( AB \\) 的垂直平分線 \\( x = 2 \\) 上，代入直線即可求出圓心！",
    explain: "\\( AB \\) 垂直平分線為 \\( x = 2 \\)，代入 \\( x + y - 5 = 0 \\) 得圓心 \\( (2, 3) \\)。半徑 \\( = \\sqrt{(2-0)^2 + (3-2)^2} = \\sqrt{5} \\)。"
  },
  {
    id: "coord81", topic: "coord", section: "B", diff: 4,
    q: "Let \\( O \\) be the origin. If the coordinates of \\( A \\) and \\( B \\) are \\( (6, 0) \\) and \\( (2, 4) \\) respectively, find the \\( y \\)-coordinate of the orthocentre of \\( \\triangle OAB \\).",
    opts: ["\\( 2 \\)", "\\( 1 \\)", "\\( 3 \\)", "\\( 4 \\)"],
    ans: 0,
    trick: "垂心是三條高線的交點：因 \\( OA \\) 在 \\( x \\) 軸上，過 \\( B \\) 的高線是鉛垂線 \\( x = 2 \\)，再求另一條高線交點即可！",
    explain: "過 \\( B(2,4) \\) 垂直 \\( OA \\) 的高線為 \\( x = 2 \\)。\\( OB \\) 斜率為 \\( 2 \\)，故過 \\( A(6,0) \\) 垂直 \\( OB \\) 的高線為 \\( y = -\\dfrac{1}{2}(x - 6) \\)。代 \\( x = 2 \\) 得 \\( y = 2 \\)。"
  },
  {
    id: "coord82", topic: "coord", section: "B", diff: 4,
    q: "The straight line \\( 3x + 4y = 24 \\) cuts the \\( x \\)-axis and the \\( y \\)-axis at \\( A \\) and \\( B \\) respectively. Let \\( O \\) be the origin. Find the distance between the circumcentre and the centroid of \\( \\triangle OAB \\).",
    opts: ["\\( \\dfrac{10}{3} \\)", "\\( \\dfrac{4}{3} \\)", "\\( \\dfrac{5}{3} \\)", "\\( 2 \\)"],
    ans: 2,
    trick: "直角三角形外心 \\( M \\) 是斜邊中點，重心 \\( G \\) 在中線 \\( OM \\) 上且 \\( MG = \\dfrac{1}{3}OM \\)！",
    explain: "\\( A(8,0), B(0,6) \\)，外心 \\( M(4, 3) \\)，重心 \\( G\\left(\\dfrac{8}{3}, 2\\right) \\)。距離 \\( MG = \\sqrt{\\left(4 - \\dfrac{8}{3}\\right)^2 + (3 - 2)^2} = \\sqrt{\\dfrac{16}{9} + 1} = \\dfrac{5}{3} \\)。"
  },
  {
    id: "coord83", topic: "coord", section: "B", diff: 4,
    q: "If the two tangents drawn from the origin to the circle \\( (x - 4)^2 + (y - 3)^2 = r^2 \\) (where \\( r > 0 \\)) are perpendicular to each other, find \\( r \\).",
    opts: ["\\( \\dfrac{5}{2} \\)", "\\( \\dfrac{5\\sqrt{2}}{2} \\)", "\\( 5\\sqrt{2} \\)", "\\( 5 \\)"],
    ans: 1,
    trick: "兩切線互相垂直時，原點、兩切點與圓心組成一個正方形，其對角線即原點到圓心的距離！",
    explain: "圓心 \\( C(4, 3) \\)，\\( OC = \\sqrt{4^2 + 3^2} = 5 \\)。因兩切線垂直，構成邊長為 \\( r \\) 的正方形，故 \\( r\\sqrt{2} = 5 \\Rightarrow r = \\dfrac{5\\sqrt{2}}{2} \\)。"
  },
  {
    id: "coord84", topic: "coord", section: "B", diff: 4,
    q: "Let \\( P \\) be a moving point on the circle \\( x^2 + y^2 - 6x - 8y + 21 = 0 \\). Find the greatest possible value of the area of \\( \\triangle OAP \\), where \\( O \\) is the origin and \\( A \\) is the point \\( (4, -3) \\).",
    opts: ["\\( 12.5 \\)", "\\( 15 \\)", "\\( 35 \\)", "\\( 17.5 \\)"],
    ans: 3,
    trick: "底邊 \\( OA \\) 固定，最大高 \\( = \\) 圓心到直線 \\( OA \\) 的距離 \\( + \\) 半徑。",
    explain: "圓心 \\( C(3, 4) \\)，半徑 \\( r = 2 \\)。底邊 \\( OA = 5 \\)，直線 \\( OA \\) 為 \\( 3x + 4y = 0 \\)。圓心到 \\( OA \\) 距離 \\( d = \\dfrac{|9 + 16|}{5} = 5 \\)。最大高 \\( = 5 + 2 = 7 \\)，最大面積 \\( = \\dfrac{1}{2}(5)(7) = 17.5 \\)。"
  },
  {
    id: "coord85", topic: "coord", section: "B", diff: 4,
    q: "The straight line \\( x + y = k \\) cuts the circle \\( x^2 + y^2 - 4x - 2y = 0 \\) at two points \\( P \\) and \\( Q \\). If \\( \\angle POQ = 90^\\circ \\), where \\( O \\) is the origin, find \\( k \\) (given \\( k \\ne 0 \\)).",
    opts: ["\\( 3 \\)", "\\( 2 \\)", "\\( 4 \\)", "\\( 6 \\)"],
    ans: 0,
    trick: "5** 秘技（齊次化）：將直線 \\( \\dfrac{x+y}{k} = 1 \\) 代入一次項，\\( OP \\perp OQ \\) 等價於 \\( x^2 \\) 與 \\( y^2 \\) 係數之和為 \\( 0 \\)！",
    explain: "齊次化得 \\( x^2 + y^2 - (4x + 2y)\\dfrac{x+y}{k} = 0 \\Rightarrow (k - 4)x^2 - 6xy + (k - 2)y^2 = 0 \\)。由 \\( OP \\perp OQ \\) 得 \\( (k - 4) + (k - 2) = 0 \\Rightarrow k = 3 \\)。"
  },
  {
    id: "coord86", topic: "coord", section: "B", diff: 4,
    q: "Let \\( C \\) be the circle \\( x^2 + y^2 - 10x = 0 \\) and \\( A \\) be the point \\( (2, 0) \\). If \\( PQ \\) is a variable chord of \\( C \\) passing through \\( A \\), find the equation of the locus of the midpoint of \\( PQ \\).",
    opts: [
      "\\( x^2 + y^2 - 5x = 0 \\)",
      "\\( x^2 + y^2 - 7x - 10 = 0 \\)",
      "\\( x^2 + y^2 - 7x + 10 = 0 \\)",
      "\\( x^2 + y^2 - 10x + 16 = 0 \\)"
    ],
    ans: 2,
    trick: "設圓心為 \\( G \\)、弦中點為 \\( M \\)，因 \\( GM \\perp AM \\)，\\( M \\) 的軌跡是以 \\( AG \\) 為直徑的圓！",
    explain: "圓心 \\( G(5, 0) \\)，且 \\( A(2, 0) \\) 在圓內。因 \\( \\angle GMA = 90^\\circ \\)，軌跡是以 \\( A(2, 0) \\) 與 \\( G(5, 0) \\) 為直徑端點的圓：\\( (x - 2)(x - 5) + y^2 = 0 \\Rightarrow x^2 + y^2 - 7x + 10 = 0 \\)。"
  },
  {
    id: "coord87", topic: "coord", section: "B", diff: 4,
    q: "Consider the two circles \\( C_1: x^2 + y^2 - 2x - 4y + 1 = 0 \\) and \\( C_2: x^2 + y^2 + 4x + 4y - 1 = 0 \\). How many common tangents do \\( C_1 \\) and \\( C_2 \\) have?",
    opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 1 \\)"],
    ans: 1,
    trick: "比較圓心距 \\( d \\) 與 \\( r_1 + r_2 \\)、\\( |r_1 - r_2| \\)：外離 4 條、外切 3 條、相交 2 條、內切 1 條、內含 0 條。",
    explain: "\\( C_1 \\) 圓心 \\( (1, 2) \\)、\\( r_1 = 2 \\)；\\( C_2 \\) 圓心 \\( (-2, -2) \\)、\\( r_2 = 3 \\)。圓心距 \\( d = \\sqrt{3^2 + 4^2} = 5 = r_1 + r_2 \\)，故兩圓外切，共有 \\( 3 \\) 條公切線。"
  },
  {
    id: "coord88", topic: "coord", section: "B", diff: 4,
    q: "A circle lies in the 1st quadrant and touches the \\( x \\)-axis, the \\( y \\)-axis and the straight line \\( 3x + 4y = 12 \\). Find the larger possible radius of the circle.",
    opts: ["\\( 1 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 6 \\)"],
    ans: 3,
    trick: "設圓心為 \\( (r, r) \\)，圓心到直線距離等於 \\( r \\)：\\( \\dfrac{|7r - 12|}{5} = r \\)，去絕對值有內切圓及旁切圓兩解！",
    explain: "圓心 \\( (r, r) \\) 到 \\( 3x + 4y - 12 = 0 \\) 距離為 \\( r \\)，故 \\( \\dfrac{|7r - 12|}{5} = r \\Rightarrow 7r - 12 = \\pm 5r \\)，解得 \\( r = 1 \\) 或 \\( r = 6 \\)。較大半徑為 \\( 6 \\)。"
  }
);
