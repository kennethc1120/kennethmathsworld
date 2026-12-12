// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：平面幾何、多邊形與圓性質
DSE_MC_BANK.push(
  {
    id: "geo49", topic: "geo", section: "A", diff: 1,
    q: "Each interior angle of a regular polygon is \\(156^\\circ\\). Find the number of sides of the polygon.",
    opts: ["\\(12\\)", "\\(15\\)", "\\(14\\)", "\\(18\\)"],
    ans: 1,
    trick: "先求每個外角 \\(= 180^\\circ - 156^\\circ = 24^\\circ\\)，再用 \\(360^\\circ \\div 24^\\circ\\) 秒求邊數。",
    explain: "正多邊形的每個外角為 \\(180^\\circ - 156^\\circ = 24^\\circ\\)，故邊數 \\(n = \\dfrac{360^\\circ}{24^\\circ} = 15\\)。"
  },
  {
    id: "geo50", topic: "geo", section: "A", diff: 1,
    q: "The five interior angles of a pentagon are \\(x^\\circ\\), \\((x + 10)^\\circ\\), \\((x + 20)^\\circ\\), \\((x + 30)^\\circ\\) and \\((x + 40)^\\circ\\). Find the largest interior angle of the pentagon.",
    opts: ["\\(128^\\circ\\)", "\\(88^\\circ\\)", "\\(118^\\circ\\)", "\\(132^\\circ\\)"],
    ans: 0,
    trick: "五邊形內角和為 \\(540^\\circ\\)，先求 \\(x\\)，切記題目問最大內角 \\(x + 40^\\circ\\)！",
    explain: "五邊形內角和為 \\((5 - 2) \\times 180^\\circ = 540^\\circ\\)。故 \\(5x + 100 = 540 \\implies 5x = 440 \\implies x = 88\\)。最大內角為 \\(88^\\circ + 40^\\circ = 128^\\circ\\)。"
  },
  {
    id: "geo51", topic: "geo", section: "A", diff: 1,
    q: "In \\(\\triangle ABC\\), \\(AB = AC\\) and \\(\\angle BAC = 48^\\circ\\). Find \\(\\angle ABC\\).",
    opts: ["\\(48^\\circ\\)", "\\(56^\\circ\\)", "\\(72^\\circ\\)", "\\(66^\\circ\\)"],
    ans: 3,
    trick: "等腰三角形底角相等，直接算 \\((180^\\circ - 48^\\circ) \\div 2\\)。",
    explain: "因 \\(AB = AC\\)，故 \\(\\angle ABC = \\angle ACB = \\dfrac{180^\\circ - 48^\\circ}{2} = 66^\\circ\\)。"
  },
  {
    id: "geo52", topic: "geo", section: "A", diff: 1,
    q: "In a right-angled triangle \\(\\triangle ABC\\) with \\(\\angle B = 90^\\circ\\), \\(AB = 8\\text{ cm}\\) and \\(AC = 17\\text{ cm}\\). Find the perimeter of \\(\\triangle ABC\\).",
    opts: ["\\(30\\text{ cm}\\)", "\\(32\\text{ cm}\\)", "\\(40\\text{ cm}\\)", "\\(36\\text{ cm}\\)"],
    ans: 2,
    trick: "熟記畢氏數 \\((8, 15, 17)\\)，三邊相加即得周界。",
    explain: "由畢氏定理，\\(BC = \\sqrt{17^2 - 8^2} = \\sqrt{225} = 15\\text{ cm}\\)。周界 \\(= 8 + 15 + 17 = 40\\text{ cm}\\)。"
  },
  {
    id: "geo53", topic: "geo", section: "A", diff: 1,
    q: "How many diagonals does a regular 9-sided polygon have?",
    opts: ["\\(27\\)", "\\(18\\)", "\\(36\\)", "\\(54\\)"],
    ans: 0,
    trick: "直接套用對角線公式 \\(\\dfrac{n(n-3)}{2}\\)。",
    explain: "九邊形的對角線數目為 \\(\\dfrac{9 \\times (9 - 3)}{2} = \\dfrac{9 \\times 6}{2} = 27\\)。"
  },
  {
    id: "geo54", topic: "geo", section: "A", diff: 1,
    q: "In a parallelogram \\(ABCD\\), \\(\\angle A = (3x - 20)^\\circ\\) and \\(\\angle B = (x + 40)^\\circ\\). Find \\(\\angle C\\).",
    opts: ["\\(80^\\circ\\)", "\\(110^\\circ\\)", "\\(120^\\circ\\)", "\\(100^\\circ\\)"],
    ans: 3,
    trick: "平行四邊形鄰角互補（\\(\\angle A + \\angle B = 180^\\circ\\)），對角相等（\\(\\angle C = \\angle A\\)）。",
    explain: "由同旁內角互補，\\((3x - 20) + (x + 40) = 180 \\implies 4x = 160 \\implies x = 40\\)。故 \\(\\angle C = \\angle A = 3(40)^\\circ - 20^\\circ = 100^\\circ\\)。"
  },
  {
    id: "geo55", topic: "geo", section: "A", diff: 1,
    q: "The sum of the interior angles of a convex \\(n\\)-sided polygon is 4 times the sum of its exterior angles. Find \\(n\\).",
    opts: ["\\(8\\)", "\\(10\\)", "\\(9\\)", "\\(12\\)"],
    ans: 1,
    trick: "任何凸多邊形外角和必為 \\(360^\\circ\\)，列式 \\((n-2)\\times 180^\\circ = 4 \\times 360^\\circ\\)。",
    explain: "依題意，\\((n - 2) \\times 180^\\circ = 4 \\times 360^\\circ \\implies n - 2 = 8 \\implies n = 10\\)。"
  },
  {
    id: "geo56", topic: "geo", section: "A", diff: 1,
    q: "The diagonals of a rhombus have lengths \\(12\\text{ cm}\\) and \\(16\\text{ cm}\\). Find the perimeter of the rhombus.",
    opts: ["\\(28\\text{ cm}\\)", "\\(32\\text{ cm}\\)", "\\(40\\text{ cm}\\)", "\\(36\\text{ cm}\\)"],
    ans: 2,
    trick: "菱形對角線互相垂直平分，半對角線為 6 及 8，由 \\((6,8,10)\\) 秒得邊長為 10。",
    explain: "兩條對角線互相垂直平分，分成 4 個直角邊為 \\(6\\text{ cm}\\) 與 \\(8\\text{ cm}\\) 的直角三角形。菱形邊長 \\(= \\sqrt{6^2 + 8^2} = 10\\text{ cm}\\)，周界 \\(= 4 \\times 10 = 40\\text{ cm}\\)。"
  },
  {
    id: "geo57", topic: "geo", section: "A", diff: 1, lockOrder: true,
    q: "For a regular 12-sided polygon, which of the following statements are true?<br>I. The number of axes of reflectional symmetry is 12.<br>II. The order of rotational symmetry is 12.<br>III. Each exterior angle is \\(36^\\circ\\).",
    opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
    ans: 0,
    trick: "正 \\(n\\) 邊形必有 \\(n\\) 條反射對稱軸及 \\(n\\) 折旋轉對稱，外角為 \\(\\dfrac{360^\\circ}{n}\\)。",
    explain: "I 正確：正十二邊形有 12 條反射對稱軸。II 正確：旋轉對稱折數為 12。III 錯誤：每個外角為 \\(360^\\circ \\div 12 = 30^\\circ\\)。答案為 I and II only。"
  },
  {
    id: "geo58", topic: "geo", section: "A", diff: 1,
    q: "In \\(\\triangle ABC\\), \\(D\\) and \\(E\\) are the mid-points of \\(AB\\) and \\(AC\\) respectively. If the perimeter of \\(\\triangle ADE\\) is \\(19\\text{ cm}\\), find the perimeter of \\(\\triangle ABC\\).",
    opts: ["\\(28.5\\text{ cm}\\)", "\\(38\\text{ cm}\\)", "\\(57\\text{ cm}\\)", "\\(76\\text{ cm}\\)"],
    ans: 1,
    trick: "中點定理：\\(\\triangle ADE \\sim \\triangle ABC\\) 且邊長比為 \\(1:2\\)，故周界比亦為 \\(1:2\\)。",
    explain: "由中點定理，\\(DE = \\dfrac{1}{2}BC\\)，且 \\(AD = \\dfrac{1}{2}AB\\)、\\(AE = \\dfrac{1}{2}AC\\)。故 \\(\\triangle ABC\\) 的周界為 \\(2 \\times 19 = 38\\text{ cm}\\)。"
  },
  {
    id: "geo59", topic: "geo", section: "A", diff: 2,
    q: "Points \\(A, B, C, D\\) lie on a circle in cyclic order such that \\(AB\\) is a diameter and \\(\\angle BAC = 28^\\circ\\). Find \\(\\angle ADC\\).",
    opts: ["\\(62^\\circ\\)", "\\(104^\\circ\\)", "\\(152^\\circ\\)", "\\(118^\\circ\\)"],
    ans: 3,
    trick: "半圓上的圓周角為 \\(90^\\circ\\) 先求 \\(\\angle ABC\\)，再用圓內接四邊形對角互補求 \\(\\angle ADC\\)。",
    explain: "因 \\(AB\\) 是直徑，\\(\\angle ACB = 90^\\circ\\)，故 \\(\\angle ABC = 90^\\circ - 28^\\circ = 62^\\circ\\)。由圓內接四邊形對角互補，\\(\\angle ADC = 180^\\circ - 62^\\circ = 118^\\circ\\)。"
  },
  {
    id: "geo60", topic: "geo", section: "A", diff: 2,
    q: "A chord \\(AB\\) of length \\(24\\text{ cm}\\) is at a perpendicular distance of \\(5\\text{ cm}\\) from the centre \\(O\\) of a circle. Find the radius of the circle.",
    opts: ["\\(10\\text{ cm}\\)", "\\(11\\text{ cm}\\)", "\\(13\\text{ cm}\\)", "\\(12\\text{ cm}\\)"],
    ans: 2,
    trick: "圓心至弦的垂線平分弦（半弦長 12），配畢氏數 \\((5, 12, 13)\\) 秒出半徑。",
    explain: "圓心至弦的垂線平分該弦，半弦長為 \\(24 \\div 2 = 12\\text{ cm}\\)。由畢氏定理，半徑 \\(r = \\sqrt{12^2 + 5^2} = 13\\text{ cm}\\)。"
  },
  {
    id: "geo61", topic: "geo", section: "A", diff: 2,
    q: "Points \\(A, B, C\\) lie on a circle with centre \\(O\\) such that \\(B\\) lies on the minor arc \\(AC\\). If the reflex angle \\(\\angle AOC = 230^\\circ\\), find \\(\\angle ABC\\).",
    opts: ["\\(115^\\circ\\)", "\\(65^\\circ\\)", "\\(130^\\circ\\)", "\\(125^\\circ\\)"],
    ans: 0,
    trick: "圓心角兩倍於同弧所對的圓周角：\\(\\angle ABC\\) 對着優弧 \\(AC\\)，直接將優角 \\(230^\\circ\\) 除以 2！",
    explain: "因 \\(B\\) 在劣弧 \\(AC\\) 上，\\(\\angle ABC\\) 為優弧 \\(AC\\) 所對的圓周角，故 \\(\\angle ABC = \\dfrac{1}{2} \\times 230^\\circ = 115^\\circ\\)。"
  },
  {
    id: "geo62", topic: "geo", section: "A", diff: 2,
    q: "In a trapezium \\(ABCD\\) with \\(AD \\parallel BC\\), \\(AD = 6\\text{ cm}\\) and \\(BC = 10\\text{ cm}\\). The diagonals \\(AC\\) and \\(BD\\) intersect at \\(E\\). Find the ratio \\(\\text{Area of } \\triangle ADE : \\text{Area of } \\triangle CBE\\).",
    opts: ["\\(3 : 5\\)", "\\(9 : 25\\)", "\\(9 : 16\\)", "\\(4 : 9\\)"],
    ans: 1,
    trick: "梯形對角線形成蝴蝶相似三角形（\\(\\triangle ADE \\sim \\triangle CBE\\)），面積比 = 邊長比的平方。",
    explain: "因 \\(AD \\parallel BC\\)，\\(\\triangle ADE \\sim \\triangle CBE\\)，相似比為 \\(6 : 10 = 3 : 5\\)。故面積比為 \\(3^2 : 5^2 = 9 : 25\\)。"
  },
  {
    id: "geo63", topic: "geo", section: "A", diff: 2,
    q: "Two similar triangles have perimeters \\(18\\text{ cm}\\) and \\(30\\text{ cm}\\). If the area of the smaller triangle is \\(27\\text{ cm}^2\\), find the area of the larger triangle.",
    opts: ["\\(45\\text{ cm}^2\\)", "\\(60\\text{ cm}^2\\)", "\\(81\\text{ cm}^2\\)", "\\(75\\text{ cm}^2\\)"],
    ans: 3,
    trick: "相似三角形的周界比等於邊長比（\\(3:5\\)），面積比為 \\(9:25\\)。",
    explain: "兩三角形的邊長比為 \\(18 : 30 = 3 : 5\\)，面積比為 \\(9 : 25\\)。較大三角形面積 \\(= 27 \\times \\dfrac{25}{9} = 75\\text{ cm}^2\\)。"
  },
  {
    id: "geo64", topic: "geo", section: "A", diff: 2,
    q: "Two chords \\(AB\\) and \\(CD\\) of a circle intersect inside the circle at \\(P\\). If \\(AP = 6\\text{ cm}\\), \\(PB = 4\\text{ cm}\\) and \\(CP = 3\\text{ cm}\\), find \\(CD\\).",
    opts: ["\\(6\\text{ cm}\\)", "\\(8\\text{ cm}\\)", "\\(11\\text{ cm}\\)", "\\(9\\text{ cm}\\)"],
    ans: 2,
    trick: "相交弦定理 \\(AP \\cdot PB = CP \\cdot PD\\) 先求 \\(PD\\)，小心題目問的是整條弦 \\(CD = CP + PD\\)！",
    explain: "由相交弦定理（或 \\(\\triangle APC \\sim \\triangle DPB\\)），\\(6 \\times 4 = 3 \\times PD \\implies PD = 8\\text{ cm}\\)。故 \\(CD = CP + PD = 3 + 8 = 11\\text{ cm}\\)。"
  },
  {
    id: "geo65", topic: "geo", section: "A", diff: 2,
    q: "Points \\(A, B, C, D\\) lie on a circle in cyclic order. \\(AB\\) and \\(DC\\) are produced to meet at \\(E\\) outside the circle (with \\(B\\) between \\(A\\) and \\(E\\), and \\(C\\) between \\(D\\) and \\(E\\)). If \\(\\angle BEC = 26^\\circ\\) and \\(\\angle EBC = 82^\\circ\\), find \\(\\angle BAD\\).",
    opts: ["\\(72^\\circ\\)", "\\(82^\\circ\\)", "\\(98^\\circ\\)", "\\(108^\\circ\\)"],
    ans: 0,
    trick: "先在 \\(\\triangle EBC\\) 求 \\(\\angle ECB\\)，再用「圓內接四邊形外角 = 內對角」得 \\(\\angle BAD = \\angle ECB\\)。",
    explain: "在 \\(\\triangle EBC\\) 中，\\(\\angle ECB = 180^\\circ - 26^\\circ - 82^\\circ = 72^\\circ\\)。因 \\(\\angle ECB\\) 是圓內接四邊形 \\(ABCD\\) 的外角，故 \\(\\angle BAD = \\angle ECB = 72^\\circ\\)。"
  },
  {
    id: "geo66", topic: "geo", section: "A", diff: 2,
    q: "In \\(\\triangle ABC\\), \\(D\\) lies on \\(AB\\) and \\(E\\) lies on \\(AC\\) such that \\(DE \\parallel BC\\). If \\(AD = 4\\text{ cm}\\), \\(DB = 6\\text{ cm}\\) and the area of \\(\\triangle ADE\\) is \\(16\\text{ cm}^2\\), find the area of the quadrilateral \\(DBCE\\).",
    opts: ["\\(36\\text{ cm}^2\\)", "\\(84\\text{ cm}^2\\)", "\\(100\\text{ cm}^2\\)", "\\(64\\text{ cm}^2\\)"],
    ans: 1,
    trick: "邊長比是 \\(AD : AB = 4 : 10 = 2 : 5\\)（不是 \\(4:6\\)！），面積比 \\(4:25\\)，梯形佔 \\(25-4=21\\) 份。",
    explain: "\\(\\triangle ADE \\sim \\triangle ABC\\)，邊長比 \\(= 4 : (4 + 6) = 2 : 5\\)，面積比 \\(= 4 : 25\\)。故 \\(\\triangle ABC\\) 面積 \\(= 16 \\times \\dfrac{25}{4} = 100\\text{ cm}^2\\)，四邊形 \\(DBCE\\) 面積 \\(= 100 - 16 = 84\\text{ cm}^2\\)。"
  },
  {
    id: "geo67", topic: "geo", section: "A", diff: 2,
    q: "A tangent from an external point \\(P\\) touches a circle with centre \\(O\\) and radius \\(7\\text{ cm}\\) at \\(T\\). If \\(OP = 25\\text{ cm}\\), find the length of \\(PT\\).",
    opts: ["\\(18\\text{ cm}\\)", "\\(22\\text{ cm}\\)", "\\(26\\text{ cm}\\)", "\\(24\\text{ cm}\\)"],
    ans: 3,
    trick: "切線垂直於過切點的半徑（\\(\\angle OTP = 90^\\circ\\)），配畢氏數 \\((7, 24, 25)\\) 秒答。",
    explain: "因切線垂直於半徑，\\(\\angle OTP = 90^\\circ\\)。由畢氏定理，\\(PT = \\sqrt{25^2 - 7^2} = \\sqrt{576} = 24\\text{ cm}\\)。"
  },
  {
    id: "geo68", topic: "geo", section: "A", diff: 2,
    q: "In a circle of radius \\(10\\text{ cm}\\), two equal chords \\(AB\\) and \\(CD\\) each have length \\(16\\text{ cm}\\). Find the perpendicular distance from the centre of the circle to the chord \\(CD\\).",
    opts: ["\\(4\\text{ cm}\\)", "\\(5\\text{ cm}\\)", "\\(6\\text{ cm}\\)", "\\(8\\text{ cm}\\)"],
    ans: 2,
    trick: "半弦長為 8、半徑為 10，用 \\((6, 8, 10)\\) 直角三角形即得弦心距。",
    explain: "弦 \\(CD\\) 的一半長度為 \\(16 \\div 2 = 8\\text{ cm}\\)。由畢氏定理，圓心至 \\(CD\\) 的垂直距離為 \\(\\sqrt{10^2 - 8^2} = 6\\text{ cm}\\)。"
  },
  {
    id: "geo69", topic: "geo", section: "A", diff: 2,
    q: "Points \\(A, B, C, D\\) lie on a circle in cyclic order such that \\(\\widehat{AB} : \\widehat{BC} : \\widehat{CD} : \\widehat{DA} = 2 : 3 : 4 : 6\\). Find \\(\\angle ABC\\).",
    opts: ["\\(120^\\circ\\)", "\\(60^\\circ\\)", "\\(96^\\circ\\)", "\\(108^\\circ\\)"],
    ans: 0,
    trick: "整圓對應圓周角總和為 \\(180^\\circ\\)；\\(\\angle ABC\\) 對着弧 \\(CDA\\)（佔 \\(4+6=10\\) 份），直接算 \\(\\dfrac{10}{15} \\times 180^\\circ\\)！",
    explain: "全圓共有 \\(2 + 3 + 4 + 6 = 15\\) 份弧。\\(\\angle ABC\\) 所對的弧 \\(CDA\\) 佔 \\(4 + 6 = 10\\) 份，對應圓心角為 \\(\\dfrac{10}{15} \\times 360^\\circ = 240^\\circ\\)，故 \\(\\angle ABC = 120^\\circ\\)。"
  },
  {
    id: "geo70", topic: "geo", section: "A", diff: 2,
    q: "In a parallelogram \\(ABCD\\), \\(E\\) is the mid-point of \\(BC\\) and \\(AE\\) intersects \\(BD\\) at \\(F\\). Find the ratio \\(BF : FD\\).",
    opts: ["\\(1 : 3\\)", "\\(1 : 2\\)", "\\(2 : 3\\)", "\\(1 : 4\\)"],
    ans: 1,
    trick: "利用 \\(BC \\parallel AD\\) 得蝴蝶相似 \\(\\triangle BEF \\sim \\triangle DAF\\)，邊長比 \\(BE : DA = 1 : 2\\)。",
    explain: "因 \\(BC \\parallel AD\\)，\\(\\triangle BEF \\sim \\triangle DAF\\)。由於 \\(E\\) 是 \\(BC\\) 的中點且 \\(BC = AD\\)，故 \\(BF : FD = BE : DA = 1 : 2\\)。"
  },
  {
    id: "geo71", topic: "geo", section: "B", diff: 3,
    q: "Two tangents \\(PA\\) and \\(PB\\) are drawn from an external point \\(P\\) to a circle with centre \\(O\\), touching the circle at \\(A\\) and \\(B\\) respectively. If \\(\\angle APB = 54^\\circ\\) and \\(C\\) is a point on the major arc \\(AB\\), find \\(\\angle ACB\\).",
    opts: ["\\(54^\\circ\\)", "\\(126^\\circ\\)", "\\(63^\\circ\\)", "\\(117^\\circ\\)"],
    ans: 2,
    trick: "四邊形 \\(OAPB\\) 中 \\(\\angle AOB = 180^\\circ - \\angle APB\\)，再除以 2 即得優弧上的圓周角 \\(\\angle ACB\\)。",
    explain: "因 \\(\\angle OAP = \\angle OBP = 90^\\circ\\)，故 \\(\\angle AOB = 180^\\circ - 54^\\circ = 126^\\circ\\)。又因 \\(C\\) 在優弧 \\(AB\\) 上，\\(\\angle ACB = \\dfrac{1}{2}\\angle AOB = 63^\\circ\\)。"
  },
  {
    id: "geo72", topic: "geo", section: "B", diff: 3,
    q: "A line \\(TA\\) is tangent to a circle \\(ABC\\) at \\(A\\) such that \\(C\\) lies in the alternate segment to \\(\\angle TAB\\). If \\(\\angle TAB = 64^\\circ\\) and \\(AC = BC\\), find \\(\\angle ABC\\).",
    opts: ["\\(52^\\circ\\)", "\\(64^\\circ\\)", "\\(68^\\circ\\)", "\\(58^\\circ\\)"],
    ans: 3,
    trick: "交錯弓形圓周角得 \\(\\angle ACB = \\angle TAB = 64^\\circ\\)，再由等腰三角形 \\(AC = BC\\) 求底角。",
    explain: "由交錯弓形的圓周角，\\(\\angle ACB = \\angle TAB = 64^\\circ\\)。因 \\(AC = BC\\)，\\(\\angle ABC = \\angle BAC = \\dfrac{180^\\circ - 64^\\circ}{2} = 58^\\circ\\)。"
  },
  {
    id: "geo73", topic: "geo", section: "B", diff: 3,
    q: "From an external point \\(P\\), a tangent \\(PT\\) and a secant \\(PAB\\) are drawn to a circle, where \\(T\\) is the point of contact and \\(A\\) lies between \\(P\\) and \\(B\\). If \\(PT = 12\\text{ cm}\\) and \\(PA = 8\\text{ cm}\\), find the length of the chord \\(AB\\).",
    opts: ["\\(10\\text{ cm}\\)", "\\(18\\text{ cm}\\)", "\\(16\\text{ cm}\\)", "\\(9\\text{ cm}\\)"],
    ans: 0,
    trick: "切割線定理 \\(PT^2 = PA \\cdot PB\\)，求出 \\(PB\\) 後緊記減去 \\(PA\\) 才是弦長 \\(AB\\)！",
    explain: "由切割線定理（\\(\\triangle PTA \\sim \\triangle PBT\\)），\\(12^2 = 8 \\times PB \\implies PB = 18\\text{ cm}\\)。故 \\(AB = PB - PA = 18 - 8 = 10\\text{ cm}\\)。"
  },
  {
    id: "geo74", topic: "geo", section: "B", diff: 3,
    q: "In \\(\\triangle ABC\\), \\(AB = 13\\text{ cm}\\), \\(BC = 14\\text{ cm}\\) and \\(CA = 15\\text{ cm}\\). Find the radius of the inscribed circle of \\(\\triangle ABC\\).",
    opts: ["\\(3\\text{ cm}\\)", "\\(4\\text{ cm}\\)", "\\(4.5\\text{ cm}\\)", "\\(5\\text{ cm}\\)"],
    ans: 1,
    trick: "熟記 \\((13, 14, 15)\\) 三角形面積為 84，套內切圓半徑公式 \\(r = \\dfrac{\\text{面積}}{s}\\)。",
    explain: "半周界 \\(s = \\dfrac{13 + 14 + 15}{2} = 21\\text{ cm}\\)。由希羅公式，面積 \\(= \\sqrt{21(8)(7)(6)} = 84\\text{ cm}^2\\)。故內切圓半徑 \\(r = \\dfrac{84}{21} = 4\\text{ cm}\\)。"
  },
  {
    id: "geo75", topic: "geo", section: "B", diff: 3,
    q: "Two circles of radii \\(9\\text{ cm}\\) and \\(4\\text{ cm}\\) touch externally. Find the length of their common external tangent segment between the two points of contact.",
    opts: ["\\(10\\text{ cm}\\)", "\\(11\\text{ cm}\\)", "\\(13\\text{ cm}\\)", "\\(12\\text{ cm}\\)"],
    ans: 3,
    trick: "外切兩圓的外公切線長速算公式：\\(2\\sqrt{r_1 r_2} = 2\\sqrt{9 \\times 4} = 12\\)！",
    explain: "兩圓心距離 \\(d = 9 + 4 = 13\\text{ cm}\\)，半徑差 \\(= 9 - 4 = 5\\text{ cm}\\)。作平行線構成直角三角形，公切線長 \\(= \\sqrt{13^2 - 5^2} = 12\\text{ cm}\\)。"
  },
  {
    id: "geo76", topic: "geo", section: "B", diff: 3,
    q: "In a right-angled triangle \\(\\triangle ABC\\) with \\(\\angle C = 90^\\circ\\), \\(AC = 6\\text{ cm}\\) and \\(BC = 8\\text{ cm}\\). Find the distance between the orthocentre and the circumcentre of \\(\\triangle ABC\\).",
    opts: ["\\(2.4\\text{ cm}\\)", "\\(3\\text{ cm}\\)", "\\(5\\text{ cm}\\)", "\\(4\\text{ cm}\\)"],
    ans: 2,
    trick: "直角三角形的垂心在直角頂點 \\(C\\)，外心在斜邊 \\(AB\\) 中點，兩者距離等於斜邊的一半！",
    explain: "垂心為直角頂點 \\(C\\)，外心為斜邊 \\(AB\\) 的中點 \\(M\\)。斜邊 \\(AB = \\sqrt{6^2 + 8^2} = 10\\text{ cm}\\)，故 \\(CM = \\dfrac{1}{2} AB = 5\\text{ cm}\\)。"
  },
  {
    id: "geo77", topic: "geo", section: "B", diff: 3,
    q: "In \\(\\triangle ABC\\), \\(I\\) is the incentre. If \\(\\angle BAC = 68^\\circ\\), find \\(\\angle BIC\\).",
    opts: ["\\(124^\\circ\\)", "\\(112^\\circ\\)", "\\(136^\\circ\\)", "\\(146^\\circ\\)"],
    ans: 0,
    trick: "內心張角公式：\\(\\angle BIC = 90^\\circ + \\dfrac{1}{2}\\angle BAC\\)。",
    explain: "因 \\(I\\) 是內心，\\(BI\\) 及 \\(CI\\) 平分 \\(\\angle ABC\\) 及 \\(\\angle ACB\\)。\\(\\angle IBC + \\angle ICB = \\dfrac{180^\\circ - 68^\\circ}{2} = 56^\\circ\\)，故 \\(\\angle BIC = 180^\\circ - 56^\\circ = 124^\\circ\\)。"
  },
  {
    id: "geo78", topic: "geo", section: "B", diff: 3,
    q: "In a circle, \\(AB\\) is a diameter and \\(CD\\) is a chord perpendicular to \\(AB\\) at \\(E\\). If \\(AE = 4\\text{ cm}\\) and \\(EB = 9\\text{ cm}\\), find the length of \\(CD\\).",
    opts: ["\\(6\\text{ cm}\\)", "\\(12\\text{ cm}\\)", "\\(13\\text{ cm}\\)", "\\(10\\text{ cm}\\)"],
    ans: 1,
    trick: "垂直於直徑的弦被平分，且 \\(CE^2 = AE \\cdot EB\\)，求出 \\(CE\\) 後記得乘 2！",
    explain: "因 \\(AB \\perp CD\\)，故 \\(CE = ED\\)。由相交弦定理，\\(CE^2 = AE \\cdot EB = 4 \\times 9 = 36 \\implies CE = 6\\text{ cm}\\)，因此 \\(CD = 2 \\times 6 = 12\\text{ cm}\\)。"
  },
  {
    id: "geo79", topic: "geo", section: "B", diff: 3,
    q: "In \\(\\triangle ABC\\), \\(G\\) is the centroid and \\(M\\) is the mid-point of \\(BC\\). If \\(AM = 15\\text{ cm}\\), find the length of \\(AG\\).",
    opts: ["\\(5\\text{ cm}\\)", "\\(7.5\\text{ cm}\\)", "\\(12\\text{ cm}\\)", "\\(10\\text{ cm}\\)"],
    ans: 3,
    trick: "重心將中線按 \\(2 : 1\\)（由頂點起計）分割，故 \\(AG = \\dfrac{2}{3} AM\\)。",
    explain: "三角形的重心 \\(G\\) 位於中線 \\(AM\\) 上且 \\(AG : GM = 2 : 1\\)，因此 \\(AG = \\dfrac{2}{3} \\times 15 = 10\\text{ cm}\\)。"
  },
  {
    id: "geo80", topic: "geo", section: "B", diff: 3,
    q: "A quadrilateral \\(ABCD\\) is circumscribed about a circle (all four sides are tangent to the circle). If \\(AB = 7\\text{ cm}\\), \\(BC = 9\\text{ cm}\\) and \\(CD = 11\\text{ cm}\\), find \\(DA\\).",
    opts: ["\\(5\\text{ cm}\\)", "\\(7\\text{ cm}\\)", "\\(9\\text{ cm}\\)", "\\(8\\text{ cm}\\)"],
    ans: 2,
    trick: "圓外切四邊形必滿足「兩組對邊之和相等」：\\(AB + CD = BC + DA\\)。",
    explain: "由切線性質（外點至圓兩切線等長），可得圓外切四邊形對邊之和相等：\\(AB + CD = BC + DA \\implies 7 + 11 = 9 + DA \\implies DA = 9\\text{ cm}\\)。"
  },
  {
    id: "geo81", topic: "geo", section: "B", diff: 4,
    q: "In \\(\\triangle ABC\\), \\(AB = 10\\text{ cm}\\), \\(AC = 15\\text{ cm}\\) and \\(BC = 20\\text{ cm}\\). The internal angle bisector of \\(\\angle BAC\\) meets \\(BC\\) at \\(D\\). Find the length of \\(BD\\).",
    opts: ["\\(8\\text{ cm}\\)", "\\(9\\text{ cm}\\)", "\\(10\\text{ cm}\\)", "\\(12\\text{ cm}\\)"],
    ans: 0,
    trick: "角平分線定理：\\(BD : DC = AB : AC = 10 : 15 = 2 : 3\\)，直接按比例分 \\(BC\\)！",
    explain: "由內角平分線定理，\\(\\dfrac{BD}{DC} = \\dfrac{AB}{AC} = \\dfrac{10}{15} = \\dfrac{2}{3}\\)。故 \\(BD = \\dfrac{2}{2 + 3} \\times 20 = 8\\text{ cm}\\)。"
  },
  {
    id: "geo82", topic: "geo", section: "B", diff: 4,
    q: "In a circle of radius \\(10\\text{ cm}\\), two parallel chords of lengths \\(12\\text{ cm}\\) and \\(16\\text{ cm}\\) lie on opposite sides of the centre. Find the perpendicular distance between the two chords.",
    opts: ["\\(2\\text{ cm}\\)", "\\(14\\text{ cm}\\)", "\\(12\\text{ cm}\\)", "\\(16\\text{ cm}\\)"],
    ans: 1,
    trick: "分別算出兩條弦的弦心距（8 及 6）；位於圓心「異側」要相加，「同側」才相減！",
    explain: "長 \\(12\\text{ cm}\\) 的弦之弦心距為 \\(\\sqrt{10^2 - 6^2} = 8\\text{ cm}\\)；長 \\(16\\text{ cm}\\) 的弦之弦心距為 \\(\\sqrt{10^2 - 8^2} = 6\\text{ cm}\\)。因兩弦位於圓心兩側，距離為 \\(8 + 6 = 14\\text{ cm}\\)。"
  },
  {
    id: "geo83", topic: "geo", section: "B", diff: 4, lockOrder: true,
    q: "In any acute-angled triangle \\(\\triangle ABC\\), \\(O\\) is the circumcentre and \\(H\\) is the orthocentre. Which of the following must be true?<br>I. \\(O\\) lies inside \\(\\triangle ABC\\).<br>II. \\(H\\) lies inside \\(\\triangle ABC\\).<br>III. \\(\\angle BOC = 2\\angle BAC\\).",
    opts: ["I and II only", "I and III only", "I, II and III", "II and III only"],
    ans: 2,
    trick: "銳角三角形的四心（外心、垂心、內心、重心）全部位於三角形內部！",
    explain: "對任意銳角三角形：I 正確（外心在內部）；II 正確（垂心在內部）；III 正確（因 \\(\\angle BAC < 90^\\circ\\)，優劣弧明確，圓心角 \\(\\angle BOC = 2\\angle BAC\\)）。答案為 I, II and III。"
  },
  {
    id: "geo84", topic: "geo", section: "B", diff: 4,
    q: "A circle passes through two adjacent vertices \\(A\\) and \\(B\\) of a square \\(ABCD\\) of side \\(8\\text{ cm}\\) and is tangent to the opposite side \\(CD\\). Find the radius of the circle.",
    opts: ["\\(4\\text{ cm}\\)", "\\(4.5\\text{ cm}\\)", "\\(6\\text{ cm}\\)", "\\(5\\text{ cm}\\)"],
    ans: 3,
    trick: "設半徑為 \\(r\\)，圓心至 \\(AB\\) 的距離為 \\(8 - r\\)，半弦長為 4，直接列畢氏方程！",
    explain: "設圓半徑為 \\(r\\)。因圓與 \\(CD\\) 相切，圓心至 \\(CD\\) 的距離為 \\(r\\)，故圓心至 \\(AB\\) 的距離為 \\(8 - r\\)。由畢氏定理，\\(r^2 = 4^2 + (8 - r)^2 = 16 + 64 - 16r + r^2 \\implies 16r = 80 \\implies r = 5\\text{ cm}\\)。"
  },
  {
    id: "geo85", topic: "geo", section: "B", diff: 4,
    q: "In a trapezium \\(ABCD\\) with \\(AD \\parallel BC\\), \\(AD = 4\\text{ cm}\\) and \\(BC = 12\\text{ cm}\\). \\(E\\) and \\(F\\) lie on \\(AB\\) and \\(DC\\) respectively such that \\(EF \\parallel BC\\) and \\(AE : EB = 1 : 3\\). Find the length of \\(EF\\).",
    opts: ["\\(6\\text{ cm}\\)", "\\(7\\text{ cm}\\)", "\\(8\\text{ cm}\\)", "\\(10\\text{ cm}\\)"],
    ans: 0,
    trick: "定比分點加權平均：\\(EF = \\dfrac{3 \\cdot AD + 1 \\cdot BC}{1 + 3}\\)，秒殺梯形截線！",
    explain: "過 \\(A\\) 作平行於 \\(DC\\) 的直線分別交 \\(EF\\) 及 \\(BC\\) 於 \\(H\\) 及 \\(G\\)，則 \\(HF = GC = 4\\text{ cm}\\)，\\(BG = 12 - 4 = 8\\text{ cm}\\)。由相似三角形，\\(EH = \\dfrac{1}{4} BG = 2\\text{ cm}\\)，故 \\(EF = 2 + 4 = 6\\text{ cm}\\)。"
  },
  {
    id: "geo86", topic: "geo", section: "B", diff: 4,
    q: "Points \\(A, B, C, D\\) lie on a circle in cyclic order such that chords \\(AC\\) and \\(BD\\) intersect at \\(E\\). If \\(AE = 6\\text{ cm}\\), \\(EC = 8\\text{ cm}\\), \\(BD = 16\\text{ cm}\\) and \\(BE < ED\\), find \\(BE\\).",
    opts: ["\\(3\\text{ cm}\\)", "\\(4\\text{ cm}\\)", "\\(6\\text{ cm}\\)", "\\(12\\text{ cm}\\)"],
    ans: 1,
    trick: "相交弦定理配二次方程：\\(BE(16 - BE) = 6 \\times 8 = 48\\)，取較小根。",
    explain: "設 \\(BE = x\\)，則 \\(ED = 16 - x\\)。由相交弦定理，\\(x(16 - x) = 6 \\times 8 = 48 \\implies x^2 - 16x + 48 = 0 \\implies (x - 4)(x - 12) = 0\\)。因 \\(BE < ED\\)，故 \\(BE = 4\\text{ cm}\\)。"
  },
  {
    id: "geo87", topic: "geo", section: "B", diff: 4,
    q: "Three circles of radii \\(2\\text{ cm}\\), \\(4\\text{ cm}\\) and \\(6\\text{ cm}\\) are mutually externally tangent to one another. Find the area of the triangle formed by joining their three centres.",
    opts: ["\\(12\\text{ cm}^2\\)", "\\(18\\text{ cm}^2\\)", "\\(24\\text{ cm}^2\\)", "\\(30\\text{ cm}^2\\)"],
    ans: 2,
    trick: "三邊長分別為兩兩半徑之和：\\(6, 8, 10\\)，剛好是直角三角形！",
    explain: "三個圓心構成的三角形三邊長為 \\(2 + 4 = 6\\text{ cm}\\)、\\(2 + 6 = 8\\text{ cm}\\) 及 \\(4 + 6 = 10\\text{ cm}\\)。因 \\(6^2 + 8^2 = 10^2\\)，此為直角三角形，面積 \\(= \\dfrac{1}{2} \\times 6 \\times 8 = 24\\text{ cm}^2\\)。"
  },
  {
    id: "geo88", topic: "geo", section: "B", diff: 4,
    q: "In \\(\\triangle ABC\\), \\(D\\) lies on \\(BC\\) such that \\(BD : DC = 2 : 3\\), and \\(E\\) lies on \\(AC\\) such that \\(AE : EC = 1 : 2\\). If the area of \\(\\triangle ABC\\) is \\(60\\text{ cm}^2\\), find the area of \\(\\triangle CDE\\).",
    opts: ["\\(12\\text{ cm}^2\\)", "\\(16\\text{ cm}^2\\)", "\\(18\\text{ cm}^2\\)", "\\(24\\text{ cm}^2\\)"],
    ans: 3,
    trick: "共角三角形面積比 = 夾邊乘積之比：\\(\\dfrac{\\text{Area}(\\triangle CDE)}{\\text{Area}(\\triangle CBA)} = \\dfrac{CD}{CB} \\times \\dfrac{CE}{CA}\\)！",
    explain: "因 \\(\\triangle CDE\\) 與 \\(\\triangle CBA\\) 共用 \\(\\angle C\\)，故面積比為 \\(\\dfrac{CD}{CB} \\times \\dfrac{CE}{CA} = \\dfrac{3}{5} \\times \\dfrac{2}{3} = \\dfrac{2}{5}\\)。因此 \\(\\triangle CDE\\) 的面積為 \\(\\dfrac{2}{5} \\times 60 = 24\\text{ cm}^2\\)。"
  }
);
