// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：平面幾何、多邊形、圓性質與三角形四心
DSE_MC_BANK.push(
  {
    id: "geo89", topic: "geo", section: "A", diff: 1,
    q: "Each interior angle of a regular polygon is \\(7\\) times its exterior angle. Find the number of sides of the polygon.",
    opts: ["\\(12\\)", "\\(14\\)", "\\(16\\)", "\\(18\\)"],
    ans: 2,
    trick: "正多邊形「內角 + 外角 = \\(180^\\circ\\)」，先求外角再用 \\(360^\\circ \\div \\text{外角}\\) 秒求邊數。",
    explain: "設每個外角為 \\(e\\)，則每個內角為 \\(7e\\)。因內角與外角互補，\\(e + 7e = 180^\\circ \\Rightarrow 8e = 180^\\circ \\Rightarrow e = 22.5^\\circ\\)。故邊數 \\(n = \\dfrac{360^\\circ}{22.5^\\circ} = 16\\)。答案：C。"
  },
  {
    id: "geo90", topic: "geo", section: "A", diff: 1,
    q: "The rays \\(AB\\) and \\(CD\\) are parallel and point in the same direction. A point \\(E\\) lies between the lines \\(AB\\) and \\(CD\\) on the same side of \\(AC\\) as \\(B\\) and \\(D\\). If \\(\\angle BAE = 38^\\circ\\) and \\(\\angle DCE = 54^\\circ\\), find \\(\\angle AEC\\) (where \\(\\angle AEC < 180^\\circ\\)).",
    opts: ["\\(92^\\circ\\)", "\\(88^\\circ\\)", "\\(106^\\circ\\)", "\\(126^\\circ\\)"],
    ans: 0,
    trick: "遇「豬嘴角 / 折線角」，過轉折點 \\(E\\) 畫平行線，直接將兩角相加！",
    explain: "過 \\(E\\) 作射線 \\(EF \\parallel AB \\parallel CD\\)（與 \\(AB, CD\\) 同向）。由錯角相等，\\(\\angle AEF = \\angle BAE = 38^\\circ\\) 及 \\(\\angle CEF = \\angle DCE = 54^\\circ\\)。故 \\(\\angle AEC = 38^\\circ + 54^\\circ = 92^\\circ\\)。答案：A。"
  },
  {
    id: "geo91", topic: "geo", section: "A", diff: 1,
    q: "Which of the following statements about a regular 15-sided polygon is/are true?<br>I. Each exterior angle is \\(24^\\circ\\).<br>II. The number of axes of reflectional symmetry is \\(15\\).<br>III. The number of folds of rotational symmetry is \\(30\\).",
    opts: ["I only", "II only", "I and III only", "I and II only"],
    ans: 3,
    trick: "正 \\(n\\) 邊形的反射對稱軸數目與旋轉對稱折數皆等於 \\(n\\)，切勿乘 2！",
    explain: "對於正 15 邊形：I. 每個外角為 \\(\\dfrac{360^\\circ}{15} = 24^\\circ\\)，正確；II. 反射對稱軸數目等於邊數 \\(15\\)，正確；III. 旋轉對稱折數等於邊數 \\(15\\) 而非 \\(30\\)，錯誤。因此只有 I 及 II 正確。答案：D。"
  },
  {
    id: "geo92", topic: "geo", section: "A", diff: 1,
    q: "In \\(\\triangle ABC\\), \\(D\\) is a point on \\(BC\\) produced (with \\(C\\) between \\(B\\) and \\(D\\)) such that \\(\\angle ACD = 124^\\circ\\). If \\(AB = BC\\), find \\(\\angle BAC\\).",
    opts: ["\\(68^\\circ\\)", "\\(56^\\circ\\)", "\\(62^\\circ\\)", "\\(34^\\circ\\)"],
    ans: 1,
    trick: "認清等腰三角形的頂角是 \\(\\angle B\\)（因 \\(AB = BC\\)），底角 \\(\\angle BAC = \\angle BCA = 180^\\circ - 124^\\circ\\)。",
    explain: "由直線上的鄰角，\\(\\angle BCA = 180^\\circ - 124^\\circ = 56^\\circ\\)。因 \\(AB = BC\\)，由等腰三角形底角相等得 \\(\\angle BAC = \\angle BCA = 56^\\circ\\)。答案：B。"
  },
  {
    id: "geo93", topic: "geo", section: "A", diff: 1,
    q: "In a rhombus \\(ABCD\\), the diagonals \\(AC\\) and \\(BD\\) intersect at \\(E\\). If \\(AB = 13\\text{ cm}\\) and \\(BD = 10\\text{ cm}\\), find the area of the rhombus \\(ABCD\\).",
    opts: ["\\(60\\text{ cm}^2\\)", "\\(130\\text{ cm}^2\\)", "\\(120\\text{ cm}^2\\)", "\\(240\\text{ cm}^2\\)"],
    ans: 2,
    trick: "菱形對角線互相垂直平分，用畢氏數 \\((5, 12, 13)\\) 秒求另一對角線，再套 \\(\\dfrac{1}{2} d_1 d_2\\)。",
    explain: "菱形對角線互相垂直平分，故 \\(BE = \\dfrac{10}{2} = 5\\text{ cm}\\) 且 \\(\\angle AEB = 90^\\circ\\)。由畢氏定理，\\(AE = \\sqrt{13^2 - 5^2} = 12\\text{ cm}\\)，因此 \\(AC = 24\\text{ cm}\\)。菱形面積 \\(= \\dfrac{1}{2} \\times AC \\times BD = \\dfrac{1}{2} \\times 24 \\times 10 = 120\\text{ cm}^2\\)。答案：C。"
  },
  {
    id: "geo94", topic: "geo", section: "A", diff: 1,
    q: "In \\(\\triangle ABC\\), \\(M\\) and \\(N\\) are the mid-points of \\(AB\\) and \\(AC\\) respectively. If \\(MN = (2x - 3)\\text{ cm}\\) and \\(BC = (3x + 4)\\text{ cm}\\), find the length of \\(BC\\).",
    opts: ["\\(34\\text{ cm}\\)", "\\(17\\text{ cm}\\)", "\\(24\\text{ cm}\\)", "\\(30\\text{ cm}\\)"],
    ans: 0,
    trick: "中點定理：\\(BC = 2MN\\)，解出 \\(x\\) 後切記代回求 \\(BC\\) 而非 \\(MN\\)！",
    explain: "由中點定理，\\(BC = 2MN\\)，即 \\(3x + 4 = 2(2x - 3)\\)。展開得 \\(3x + 4 = 4x - 6 \\Rightarrow x = 10\\)。故 \\(BC = 3(10) + 4 = 34\\text{ cm}\\)。答案：A。"
  },
  {
    id: "geo95", topic: "geo", section: "A", diff: 2,
    q: "A convex regular polygon has \\(54\\) diagonals. Find the size of each interior angle of the polygon.",
    opts: ["\\(144^\\circ\\)", "\\(150^\\circ\\)", "\\(135^\\circ\\)", "\\(156^\\circ\\)"],
    ans: 1,
    trick: "用對角線公式 \\(\\dfrac{n(n-3)}{2} = 54\\) 解得 \\(n = 12\\)，再用 \\(180^\\circ - \\dfrac{360^\\circ}{n}\\) 秒求內角。",
    explain: "設邊數為 \\(n\\)，則 \\(\\dfrac{n(n - 3)}{2} = 54 \\Rightarrow n^2 - 3n - 108 = 0 \\Rightarrow (n - 12)(n + 9) = 0\\)，得 \\(n = 12\\)（捨去 \\(-9\\)）。每個內角為 \\(180^\\circ - \\dfrac{360^\\circ}{12} = 150^\\circ\\)。答案：B。"
  },
  {
    id: "geo96", topic: "geo", section: "A", diff: 2,
    q: "Three parallel lines \\(L_1, L_2, L_3\\) are intersected by two transversals. The first transversal meets \\(L_1, L_2, L_3\\) at \\(A, B, C\\) respectively, and the second meets them at \\(D, E, F\\) respectively (with \\(B\\) between \\(A\\) and \\(C\\), and \\(E\\) between \\(D\\) and \\(F\\)). If \\(AB = 6\\text{ cm}\\), \\(BC = 9\\text{ cm}\\) and \\(DF = 20\\text{ cm}\\), find the length of \\(EF\\).",
    opts: ["\\(8\\text{ cm}\\)", "\\(10\\text{ cm}\\)", "\\(15\\text{ cm}\\)", "\\(12\\text{ cm}\\)"],
    ans: 3,
    trick: "截線定理：平行線截兩條截線所得線段成比例，即 \\(EF = DF \\times \\dfrac{BC}{AB + BC}\\)。",
    explain: "由截線定理，\\(DE : EF = AB : BC = 6 : 9 = 2 : 3\\)。因 \\(DF = DE + EF = 20\\text{ cm}\\)，故 \\(EF = 20 \\times \\dfrac{3}{2 + 3} = 12\\text{ cm}\\)。答案：D。"
  },
  {
    id: "geo97", topic: "geo", section: "A", diff: 2,
    q: "In a parallelogram \\(ABCD\\), \\(E\\) is a point on \\(AD\\) such that \\(AE : ED = 2 : 3\\). The line segments \\(BE\\) and \\(AC\\) intersect at \\(F\\). If the area of \\(\\triangle AEF\\) is \\(12\\text{ cm}^2\\), find the area of \\(\\triangle CBF\\).",
    opts: ["\\(75\\text{ cm}^2\\)", "\\(30\\text{ cm}^2\\)", "\\(27\\text{ cm}^2\\)", "\\(48\\text{ cm}^2\\)"],
    ans: 0,
    trick: "蝴蝶形相似 \\(\\triangle AEF \\sim \\triangle CBF\\)：邊長比是 \\(AE : BC = 2 : 5\\)（不是 \\(2 : 3\\)！），面積比取平方 \\(4 : 25\\)。",
    explain: "在平行四邊形 \\(ABCD\\) 中，\\(AD \\parallel BC\\) 且 \\(AD = BC\\)，故 \\(AE : BC = AE : AD = 2 : (2 + 3) = 2 : 5\\)。又 \\(\\triangle AEF \\sim \\triangle CBF\\)（AAA），面積比為 \\(2^2 : 5^2 = 4 : 25\\)。因此 \\(\\triangle CBF\\) 的面積 \\(= 12 \\times \\dfrac{25}{4} = 75\\text{ cm}^2\\)。答案：A。"
  },
  {
    id: "geo98", topic: "geo", section: "A", diff: 2,
    q: "In a circle with centre \\(O\\) and radius \\(17\\text{ cm}\\), \\(AB\\) is a chord of length \\(30\\text{ cm}\\). \\(M\\) is the mid-point of \\(AB\\), and the ray \\(OM\\) produced meets the circle at \\(C\\). Find the length of \\(MC\\).",
    opts: ["\\(8\\text{ cm}\\)", "\\(7\\text{ cm}\\)", "\\(9\\text{ cm}\\)", "\\(10\\text{ cm}\\)"],
    ans: 2,
    trick: "圓心至弦中點連線垂直於弦，用畢氏數 \\((8, 15, 17)\\) 求 \\(OM = 8\\)，再用半徑 \\(OC - OM\\) 得 \\(MC\\)。",
    explain: "因 \\(M\\) 為 \\(AB\\) 中點，\\(OM \\perp AB\\) 且 \\(AM = \\dfrac{30}{2} = 15\\text{ cm}\\)。在直角 \\(\\triangle OMA\\) 中，\\(OM = \\sqrt{17^2 - 15^2} = \\sqrt{64} = 8\\text{ cm}\\)。因 \\(OC\\) 為半徑，\\(MC = OC - OM = 17 - 8 = 9\\text{ cm}\\)。答案：C。"
  },
  {
    id: "geo99", topic: "geo", section: "A", diff: 2,
    q: "Points \\(A, B, C\\) lie on a circle with centre \\(O\\) such that \\(O\\) lies inside \\(\\triangle ABC\\). If \\(\\angle OAB = 32^\\circ\\) and \\(\\angle OCB = 23^\\circ\\), find \\(\\angle AOC\\) (where \\(\\angle AOC < 180^\\circ\\)).",
    opts: ["\\(55^\\circ\\)", "\\(110^\\circ\\)", "\\(125^\\circ\\)", "\\(130^\\circ\\)"],
    ans: 1,
    trick: "連半徑 \\(OB\\) 造兩個等腰三角形：\\(\\angle ABC = 32^\\circ + 23^\\circ = 55^\\circ\\)，再乘 2 得圓心角！",
    explain: "連 \\(OB\\)。因 \\(OA = OB = OC\\)（半徑），故 \\(\\angle OBA = \\angle OAB = 32^\\circ\\) 及 \\(\\angle OBC = \\angle OCB = 23^\\circ\\)。因 \\(O\\) 在 \\(\\triangle ABC\\) 內，\\(\\angle ABC = 32^\\circ + 23^\\circ = 55^\\circ\\)。由圓心角兩倍於圓周角，\\(\\angle AOC = 2 \\times 55^\\circ = 110^\\circ\\)。答案：B。"
  },
  {
    id: "geo100", topic: "geo", section: "A", diff: 2,
    q: "Points \\(A, B, C, D\\) lie on a circle in that order such that \\(AB\\) is a diameter, \\(BC = CD\\) and \\(\\angle CAD = 26^\\circ\\). Find \\(\\angle ABC\\).",
    opts: ["\\(38^\\circ\\)", "\\(52^\\circ\\)", "\\(58^\\circ\\)", "\\(64^\\circ\\)"],
    ans: 3,
    trick: "等弦對等圓周角得 \\(\\angle BAC = \\angle CAD = 26^\\circ\\)，再配半圓上圓周角 \\(\\angle ACB = 90^\\circ\\) 秒殺！",
    explain: "因等弦對等圓周角，\\(BC = CD \\Rightarrow \\angle BAC = \\angle CAD = 26^\\circ\\)。又因 \\(AB\\) 為直徑，由半圓上的圓周角得 \\(\\angle ACB = 90^\\circ\\)。在 \\(\\triangle ABC\\) 中，\\(\\angle ABC = 180^\\circ - 90^\\circ - 26^\\circ = 64^\\circ\\)。答案：D。"
  },
  {
    id: "geo101", topic: "geo", section: "A", diff: 2,
    q: "\\(PA\\) and \\(PB\\) are tangents to a circle with centre \\(O\\) at \\(A\\) and \\(B\\) respectively. If \\(\\angle OAB = 28^\\circ\\), find \\(\\angle APB\\).",
    opts: ["\\(56^\\circ\\)", "\\(62^\\circ\\)", "\\(64^\\circ\\)", "\\(124^\\circ\\)"],
    ans: 0,
    trick: "圓外一點作兩切線的必背秒殺結論：\\(\\angle APB = 2\\angle OAB\\)！",
    explain: "因切線垂直於半徑，\\(\\angle OAP = 90^\\circ\\)，故 \\(\\angle PAB = 90^\\circ - 28^\\circ = 62^\\circ\\)。由切線性質 \\(PA = PB\\)，故 \\(\\angle PBA = \\angle PAB = 62^\\circ\\)。在 \\(\\triangle PAB\\) 中，\\(\\angle APB = 180^\\circ - 62^\\circ - 62^\\circ = 56^\\circ\\)。答案：A。"
  },
  {
    id: "geo102", topic: "geo", section: "A", diff: 2,
    q: "In a rectangle \\(ABCD\\), \\(E\\) is the mid-point of \\(CD\\). Which of the following must be true?<br>I. \\(\\triangle ADE \\cong \\triangle BCE\\)<br>II. \\(\\angle AEB = 90^\\circ\\)<br>III. \\(AE = BE\\)",
    opts: ["I only", "I and II only", "I and III only", "I, II and III"],
    ans: 2,
    trick: "遇「必為正確」題可畫極端長方形（例如極扁或極高），立即踢走 II！",
    explain: "在 \\(\\triangle ADE\\) 與 \\(\\triangle BCE\\) 中，\\(AD = BC\\)、\\(\\angle ADE = \\angle BCE = 90^\\circ\\) 且 \\(DE = CE\\)，故 \\(\\triangle ADE \\cong \\triangle BCE\\)（SAS），I 必為正確；從而對應邊 \\(AE = BE\\)，III 必為正確。至於 II，僅當 \\(CD = 2AD\\) 時才有 \\(\\angle AEB = 90^\\circ\\)，一般長方形並不成立，故 II 不必正確。答案：C。"
  },
  {
    id: "geo103", topic: "geo", section: "A", diff: 3,
    q: "In a trapezium \\(ABCD\\) with \\(AD \\parallel BC\\), \\(AD : BC = 3 : 5\\). The diagonals \\(AC\\) and \\(BD\\) intersect at \\(E\\). If the area of \\(\\triangle ABE\\) is \\(15\\text{ cm}^2\\), find the area of the trapezium \\(ABCD\\).",
    opts: ["\\(49\\text{ cm}^2\\)", "\\(64\\text{ cm}^2\\)", "\\(60\\text{ cm}^2\\)", "\\(75\\text{ cm}^2\\)"],
    ans: 1,
    trick: "DSE 梯形對角線必背面積比公式：上 : 左 : 右 : 下 \\(= a^2 : ab : ab : b^2\\)，總面積 \\(\\propto (a+b)^2\\)！",
    explain: "因 \\(AD \\parallel BC\\)，\\(\\triangle ADE \\sim \\triangle CBE\\)（AAA），故 \\(DE : EB = AE : EC = AD : BC = 3 : 5\\)。由同高三角形面積比等於底之比：\\(\\text{面積}(\\triangle ADE) = 15 \\times \\dfrac{3}{5} = 9\\text{ cm}^2\\)，\\(\\text{面積}(\\triangle CBE) = 15 \\times \\dfrac{5}{3} = 25\\text{ cm}^2\\)，且 \\(\\text{面積}(\\triangle CDE) = \\text{面積}(\\triangle ABE) = 15\\text{ cm}^2\\)。梯形總面積 \\(= 9 + 15 + 15 + 25 = 64\\text{ cm}^2\\)。答案：B。"
  },
  {
    id: "geo104", topic: "geo", section: "A", diff: 3,
    q: "In a parallelogram \\(ABCD\\), \\(E\\) is a point on \\(CD\\) such that \\(DE : EC = 1 : 2\\), and \\(F\\) is the point of intersection of \\(AE\\) and \\(BD\\). If the area of \\(\\triangle DEF\\) is \\(5\\text{ cm}^2\\), find the area of the quadrilateral \\(BCEF\\).",
    opts: ["\\(40\\text{ cm}^2\\)", "\\(45\\text{ cm}^2\\)", "\\(50\\text{ cm}^2\\)", "\\(55\\text{ cm}^2\\)"],
    ans: 3,
    trick: "先用相似 \\(\\triangle DEF \\sim \\triangle BAF\\) 求 \\(\\triangle BAF\\) 與 \\(\\triangle ADF\\)，再由 \\(\\triangle BCD = \\triangle ABD\\) 減去 \\(\\triangle DEF\\) 即得！",
    explain: "因 \\(DE \\parallel AB\\) 且 \\(DE : AB = DE : DC = 1 : 3\\)，\\(\\triangle DEF \\sim \\triangle BAF\\)（AAA），故 \\(DF : FB = 1 : 3\\) 且 \\(\\text{面積}(\\triangle BAF) = 5 \\times 3^2 = 45\\text{ cm}^2\\)。由同高三角形面積比，\\(\\text{面積}(\\triangle ADF) = 45 \\times \\dfrac{1}{3} = 15\\text{ cm}^2\\)。故 \\(\\text{面積}(\\triangle BCD) = \\text{面積}(\\triangle ABD) = 15 + 45 = 60\\text{ cm}^2\\)。因此 \\(\\text{面積}(BCEF) = 60 - 5 = 55\\text{ cm}^2\\)。答案：D。"
  },
  {
    id: "geo105", topic: "geo", section: "A", diff: 3,
    q: "In a circle of radius \\(13\\text{ cm}\\), two parallel chords \\(AB\\) and \\(CD\\) lie on the same side of the centre. If \\(AB = 24\\text{ cm}\\) and \\(CD = 10\\text{ cm}\\), find the perpendicular distance between the two chords.",
    opts: ["\\(7\\text{ cm}\\)", "\\(17\\text{ cm}\\)", "\\(6\\text{ cm}\\)", "\\(14\\text{ cm}\\)"],
    ans: 0,
    trick: "注意兩平行弦位於圓心的「同側」而非兩側！距離應相減 \\(d_2 - d_1\\)，切勿誤選相加的 \\(17\\text{ cm}\\)。",
    explain: "圓心至 \\(AB\\) 的垂直距離為 \\(d_1 = \\sqrt{13^2 - 12^2} = 5\\text{ cm}\\)；圓心至 \\(CD\\) 的垂直距離為 \\(d_2 = \\sqrt{13^2 - 5^2} = 12\\text{ cm}\\)。因兩條平行弦位於圓心的同一側，兩弦之間的垂直距離為 \\(d_2 - d_1 = 12 - 5 = 7\\text{ cm}\\)。答案：A。"
  },
  {
    id: "geo106", topic: "geo", section: "A", diff: 3,
    q: "Points \\(A, B, C, D\\) lie on a circle in that order, and the chords \\(AC\\) and \\(BD\\) intersect at \\(E\\). If \\(\\widehat{AB} : \\widehat{BC} : \\widehat{CD} : \\widehat{DA} = 1 : 2 : 3 : 4\\), find \\(\\angle AEB\\).",
    opts: ["\\(36^\\circ\\)", "\\(54^\\circ\\)", "\\(72^\\circ\\)", "\\(108^\\circ\\)"],
    ans: 2,
    trick: "圓內兩弦相交的夾角等於所截兩弧對應圓周角之和（即 \\(180^\\circ \\times \\dfrac{1 + 3}{10}\\)）！",
    explain: "弧長總份數為 \\(1 + 2 + 3 + 4 = 10\\)。全圓對應的圓周角總和為 \\(180^\\circ\\)，故 \\(\\angle ACB = 180^\\circ \\times \\dfrac{1}{10} = 18^\\circ\\)（對 \\(\\widehat{AB}\\)），及 \\(\\angle CBD = 180^\\circ \\times \\dfrac{3}{10} = 54^\\circ\\)（對 \\(\\widehat{CD}\\)）。在 \\(\\triangle EBC\\) 中，由三角形外角得 \\(\\angle AEB = \\angle EBC + \\angle ECB = 54^\\circ + 18^\\circ = 72^\\circ\\)。答案：C。"
  },
  {
    id: "geo107", topic: "geo", section: "A", diff: 3,
    q: "In \\(\\triangle ABC\\), \\(\\angle ACB = 90^\\circ\\) and \\(CD\\) is the altitude from \\(C\\) to \\(AB\\). If \\(AD = 9\\text{ cm}\\) and \\(DB = 16\\text{ cm}\\), find the perimeter of \\(\\triangle ACD\\).",
    opts: ["\\(32\\text{ cm}\\)", "\\(36\\text{ cm}\\)", "\\(48\\text{ cm}\\)", "\\(60\\text{ cm}\\)"],
    ans: 1,
    trick: "直角三角形母子相似秒殺公式：\\(CD^2 = AD \\cdot DB\\)，立得 \\(CD = 12\\) 及 \\((9, 12, 15)\\) 三邊！",
    explain: "因 \\(\\triangle ACD \\sim \\triangle CBD\\)（AAA），故 \\(\\dfrac{CD}{AD} = \\dfrac{DB}{CD} \\Rightarrow CD^2 = 9 \\times 16 = 144 \\Rightarrow CD = 12\\text{ cm}\\)。由畢氏定理，\\(AC = \\sqrt{9^2 + 12^2} = 15\\text{ cm}\\)。故 \\(\\triangle ACD\\) 的周界為 \\(9 + 12 + 15 = 36\\text{ cm}\\)。答案：B。"
  },
  {
    id: "geo108", topic: "geo", section: "A", diff: 3,
    q: "\\(ABCD\\) is a rectangle with \\(AB = 8\\text{ cm}\\) and \\(BC = 10\\text{ cm}\\). The corner \\(D\\) is folded along a straight crease \\(AE\\) (where \\(E\\) lies on \\(CD\\)) so that \\(D\\) coincides with a point \\(F\\) on \\(BC\\). Find the length of \\(CE\\).",
    opts: ["\\(2\\text{ cm}\\)", "\\(4\\text{ cm}\\)", "\\(5\\text{ cm}\\)", "\\(3\\text{ cm}\\)"],
    ans: 3,
    trick: "摺紙題核心：摺過去的邊長不變（\\(AF = AD = 10\\)、\\(EF = DE = 8 - x\\)），連用兩次畢氏定理！",
    explain: "由對稱性，\\(AF = AD = 10\\text{ cm}\\)。在直角 \\(\\triangle ABF\\) 中，\\(BF = \\sqrt{10^2 - 8^2} = 6\\text{ cm}\\)，故 \\(FC = 10 - 6 = 4\\text{ cm}\\)。設 \\(CE = x\\text{ cm}\\)，則 \\(EF = DE = (8 - x)\\text{ cm}\\)。在直角 \\(\\triangle ECF\\) 中，\\(x^2 + 4^2 = (8 - x)^2 \\Rightarrow x^2 + 16 = 64 - 16x + x^2 \\Rightarrow 16x = 48 \\Rightarrow x = 3\\)。故 \\(CE = 3\\text{ cm}\\)。答案：D。"
  },
  {
    id: "geo109", topic: "geo", section: "B", diff: 3,
    q: "A line \\(PT\\) is tangent to a circle with centre \\(O\\) at \\(T\\). \\(AB\\) is a diameter of the circle, and \\(AB\\) produced meets \\(PT\\) at \\(P\\) (with \\(B\\) between \\(A\\) and \\(P\\)). If \\(\\angle APT = 26^\\circ\\), find \\(\\angle BAT\\).",
    opts: ["\\(32^\\circ\\)", "\\(26^\\circ\\)", "\\(58^\\circ\\)", "\\(64^\\circ\\)"],
    ans: 0,
    trick: "連半徑 \\(OT\\) 得 \\(\\angle OTP = 90^\\circ\\)，求出圓心角 \\(\\angle TOP = 64^\\circ\\)，再除以 2 即得圓周角 \\(\\angle BAT\\)！",
    explain: "連 \\(OT\\)。因切線垂直於半徑，\\(\\angle OTP = 90^\\circ\\)。在 \\(\\triangle OTP\\) 中，\\(\\angle TOP = 180^\\circ - 90^\\circ - 26^\\circ = 64^\\circ\\)。因 \\(OA = OT\\)，\\(\\angle OAT = \\angle OTA\\)，由三角形外角得 \\(2\\angle OAT = \\angle TOP = 64^\\circ \\Rightarrow \\angle BAT = 32^\\circ\\)。（亦可用交錯弓形圓周角：設 \\(\\angle BAT = x\\)，則 \\(\\angle BTP = x\\)，\\(x + (90^\\circ + x) + 26^\\circ = 180^\\circ \\Rightarrow x = 32^\\circ\\)。）答案：A。"
  },
  {
    id: "geo110", topic: "geo", section: "B", diff: 3,
    q: "Points \\(A, B, C, D\\) lie on a circle in that order. The line \\(TA\\) is tangent to the circle at \\(A\\) such that \\(C\\) and \\(D\\) lie in the alternate segment of \\(\\angle TAB\\). If \\(\\angle TAB = 52^\\circ\\) and \\(\\angle ADC = 108^\\circ\\), find \\(\\angle BAC\\).",
    opts: ["\\(36^\\circ\\)", "\\(52^\\circ\\)", "\\(56^\\circ\\)", "\\(72^\\circ\\)"],
    ans: 2,
    trick: "交錯弓形圓周角得 \\(\\angle ACB = 52^\\circ\\)，圓內接四邊形對角互補得 \\(\\angle ABC = 72^\\circ\\)，再用內角和秒殺！",
    explain: "由交錯弓形的圓周角，\\(\\angle ACB = \\angle TAB = 52^\\circ\\)。因 \\(ABCD\\) 為圓內接四邊形，對角互補得 \\(\\angle ABC = 180^\\circ - \\angle ADC = 180^\\circ - 108^\\circ = 72^\\circ\\)。在 \\(\\triangle ABC\\) 中，\\(\\angle BAC = 180^\\circ - 72^\\circ - 52^\\circ = 56^\\circ\\)。答案：C。"
  },
  {
    id: "geo111", topic: "geo", section: "B", diff: 3,
    q: "From a point \\(P\\) outside a circle, a tangent \\(PT\\) (touching the circle at \\(T\\)) and a secant \\(PAB\\) (intersecting the circle at \\(A\\) and \\(B\\), with \\(A\\) between \\(P\\) and \\(B\\)) are drawn. If \\(PA = 4\\text{ cm}\\) and \\(PT = 6\\text{ cm}\\), find the ratio \\(PA : AB\\).",
    opts: ["\\(4 : 9\\)", "\\(4 : 5\\)", "\\(2 : 3\\)", "\\(5 : 9\\)"],
    ans: 1,
    trick: "切割線定理 \\(PT^2 = PA \\cdot PB\\) 求出的是全段 \\(PB\\)，切記減去 \\(PA\\) 才得弦長 \\(AB\\)！",
    explain: "由切割線定理（\\(\\triangle PTA \\sim \\triangle PBT\\)），\\(PT^2 = PA \\cdot PB \\Rightarrow 6^2 = 4 \\cdot PB \\Rightarrow PB = 9\\text{ cm}\\)。故 \\(AB = PB - PA = 9 - 4 = 5\\text{ cm}\\)，因此 \\(PA : AB = 4 : 5\\)。答案：B。"
  },
  {
    id: "geo112", topic: "geo", section: "B", diff: 3,
    q: "From a point \\(P\\) outside a circle, two secants \\(PAB\\) and \\(PCD\\) are drawn, where \\(A\\) lies between \\(P\\) and \\(B\\), and \\(C\\) lies between \\(P\\) and \\(D\\). If \\(PA = 5\\text{ cm}\\), \\(AB = 7\\text{ cm}\\) and \\(PC = 6\\text{ cm}\\), find the length of \\(CD\\).",
    opts: ["\\(10\\text{ cm}\\)", "\\(6\\text{ cm}\\)", "\\(5\\text{ cm}\\)", "\\(4\\text{ cm}\\)"],
    ans: 3,
    trick: "割線定理是「外段 × 全段」：\\(PA \\cdot PB = PC \\cdot PD\\)，千萬別錯寫成 \\(PA \\cdot AB = PC \\cdot CD\\)！",
    explain: "由割線定理（\\(\\triangle PAC \\sim \\triangle PDB\\)），\\(PA \\cdot PB = PC \\cdot PD\\)。因 \\(PB = 5 + 7 = 12\\text{ cm}\\)，故 \\(5 \\times 12 = 6 \\times PD \\Rightarrow PD = 10\\text{ cm}\\)。因此 \\(CD = PD - PC = 10 - 6 = 4\\text{ cm}\\)。答案：D。"
  },
  {
    id: "geo113", topic: "geo", section: "B", diff: 3,
    q: "Let \\(I\\) be the incentre of \\(\\triangle ABC\\). If \\(\\angle BIC = 128^\\circ\\) and \\(\\angle ABC = 54^\\circ\\), find \\(\\angle ACB\\).",
    opts: ["\\(50^\\circ\\)", "\\(52^\\circ\\)", "\\(64^\\circ\\)", "\\(76^\\circ\\)"],
    ans: 0,
    trick: "內心是三條角平分線交點：先得 \\(\\angle IBC = 27^\\circ\\)，在 \\(\\triangle IBC\\) 求 \\(\\angle ICB = 25^\\circ\\)，再乘 2 秒殺！",
    explain: "因 \\(I\\) 為內心，\\(BI\\) 及 \\(CI\\) 分別平分 \\(\\angle ABC\\) 及 \\(\\angle ACB\\)。故 \\(\\angle IBC = \\dfrac{54^\\circ}{2} = 27^\\circ\\)。在 \\(\\triangle IBC\\) 中，\\(\\angle ICB = 180^\\circ - 128^\\circ - 27^\\circ = 25^\\circ\\)。因此 \\(\\angle ACB = 2 \\times 25^\\circ = 50^\\circ\\)。（亦可用 \\(\\angle BIC = 90^\\circ + \\dfrac{1}{2}\\angle BAC\\) 求得 \\(\\angle BAC = 76^\\circ\\)。）答案：A。"
  },
  {
    id: "geo114", topic: "geo", section: "B", diff: 3,
    q: "In an acute-angled triangle \\(\\triangle ABC\\), \\(H\\) is the orthocentre and \\(O\\) is the circumcentre. If \\(\\angle BAC = 64^\\circ\\), find \\(\\angle BHC + \\angle BOC\\).",
    opts: ["\\(180^\\circ\\)", "\\(232^\\circ\\)", "\\(244^\\circ\\)", "\\(256^\\circ\\)"],
    ans: 2,
    trick: "銳角三角形必背四心角度公式：垂心 \\(\\angle BHC = 180^\\circ - A\\)，外心 \\(\\angle BOC = 2A\\)，兩者之和 \\(= 180^\\circ + A\\)！",
    explain: "設高線 \\(BD \\perp AC\\) 及 \\(CE \\perp AB\\) 相交於垂心 \\(H\\)。在四邊形 \\(AEHD\\) 中，\\(\\angle EHD = 360^\\circ - 90^\\circ - 90^\\circ - 64^\\circ = 116^\\circ\\)，由對頂角得 \\(\\angle BHC = 116^\\circ\\)。又因 \\(O\\) 為外心且 \\(\\triangle ABC\\) 為銳角三角形，由圓心角兩倍於圓周角得 \\(\\angle BOC = 2 \\times 64^\\circ = 128^\\circ\\)。故 \\(\\angle BHC + \\angle BOC = 116^\\circ + 128^\\circ = 244^\\circ\\)。答案：C。"
  },
  {
    id: "geo115", topic: "geo", section: "B", diff: 4,
    q: "Let \\(\\triangle ABC\\) be an obtuse-angled triangle with \\(\\angle BAC = 110^\\circ\\). Let \\(O\\), \\(I\\), \\(G\\) and \\(H\\) be the circumcentre, incentre, centroid and orthocentre of \\(\\triangle ABC\\) respectively. Which of the following must be true?<br>I. \\(O\\) and \\(H\\) both lie outside \\(\\triangle ABC\\).<br>II. \\(\\angle BOC = 140^\\circ\\) (where \\(\\angle BOC < 180^\\circ\\)).<br>III. \\(I\\) and \\(G\\) both lie inside \\(\\triangle ABC\\).",
    opts: ["I and III only", "I, II and III", "II and III only", "I and II only"],
    ans: 1,
    trick: "鈍角三角形的外心與垂心必在形外，內心與重心永遠在形內；求非優角 \\(\\angle BOC\\) 需用 \\(360^\\circ - 2(110^\\circ) = 140^\\circ\\)！",
    explain: "I. 鈍角三角形的外心 \\(O\\) 及垂心 \\(H\\) 皆位於三角形外部，正確。II. \\(A\\) 位於外接圓的劣弧 \\(BC\\) 上，故優角 \\(\\angle BOC = 2\\angle BAC = 220^\\circ\\)，從而非優角 \\(\\angle BOC = 360^\\circ - 220^\\circ = 140^\\circ\\)，正確。III. 任何三角形的內心 \\(I\\) 及重心 \\(G\\) 皆必位於三角形內部，正確。故 I、II 及 III 皆正確。答案：B。"
  },
  {
    id: "geo116", topic: "geo", section: "B", diff: 4,
    q: "In a right-angled triangle \\(\\triangle ABC\\) with \\(\\angle C = 90^\\circ\\), \\(AC = 12\\text{ cm}\\) and \\(BC = 16\\text{ cm}\\). Let \\(O\\) be the circumcentre and \\(I\\) be the incentre of \\(\\triangle ABC\\). Find the distance \\(OI\\).",
    opts: ["\\(2\\sqrt{2}\\text{ cm}\\)", "\\(4\\text{ cm}\\)", "\\(\\sqrt{10}\\text{ cm}\\)", "\\(2\\sqrt{5}\\text{ cm}\\)"],
    ans: 3,
    trick: "5** 座標大法：設 \\(C(0,0)\\)，外心是斜邊中點 \\(O(8,6)\\)，內切圓半徑 \\(r = \\dfrac{a+b-c}{2} = 4 \\Rightarrow I(4,4)\\)，直接兩點距離！",
    explain: "建立直角座標系，令 \\(C(0, 0)\\)、\\(A(0, 12)\\) 及 \\(B(16, 0)\\)。斜邊 \\(AB = \\sqrt{12^2 + 16^2} = 20\\text{ cm}\\)。直角三角形的外心 \\(O\\) 為斜邊中點，即 \\(O(8, 6)\\)。內切圓半徑 \\(r = \\dfrac{AC + BC - AB}{2} = \\dfrac{12 + 16 - 20}{2} = 4\\text{ cm}\\)，因內切圓與兩座標軸相切於第一象限，故內心 \\(I(4, 4)\\)。因此 \\(OI = \\sqrt{(8 - 4)^2 + (6 - 4)^2} = \\sqrt{16 + 4} = 2\\sqrt{5}\\text{ cm}\\)。（亦可用歐拉公式 \\(OI^2 = R(R - 2r) = 10(10 - 8) = 20\\)。）答案：D。"
  },
  {
    id: "geo117", topic: "geo", section: "B", diff: 4,
    q: "Two circles with centres \\(O_1\\) and \\(O_2\\) have radii \\(9\\text{ cm}\\) and \\(3\\text{ cm}\\) respectively, and \\(O_1O_2 = 20\\text{ cm}\\). A common internal tangent touches the two circles at \\(A\\) and \\(B\\) respectively. Find the length of \\(AB\\).",
    opts: ["\\(16\\text{ cm}\\)", "\\(12\\text{ cm}\\)", "\\(2\\sqrt{91}\\text{ cm}\\)", "\\(18\\text{ cm}\\)"],
    ans: 0,
    trick: "內公切線長公式 \\(\\sqrt{d^2 - (r_1 + r_2)^2}\\)，外公切線則是減 \\((r_1 - r_2)^2\\)，切勿混淆！",
    explain: "過 \\(O_2\\) 作直線平行於 \\(AB\\)，與 \\(O_1A\\) 的延長線相交於 \\(C\\)。因 \\(O_1A \\perp AB\\) 及 \\(O_2B \\perp AB\\)，四邊形 \\(ABO_2C\\) 為長方形，故 \\(O_2C = AB\\) 且 \\(O_1C = r_1 + r_2 = 9 + 3 = 12\\text{ cm}\\)。在直角 \\(\\triangle O_1CO_2\\) 中，\\(AB = O_2C = \\sqrt{O_1O_2^2 - O_1C^2} = \\sqrt{20^2 - 12^2} = \\sqrt{256} = 16\\text{ cm}\\)。答案：A。"
  },
  {
    id: "geo118", topic: "geo", section: "B", diff: 4,
    q: "Points \\(A, B, C\\) lie on a circle, and \\(D\\) is a point on \\(AC\\) produced (with \\(C\\) between \\(A\\) and \\(D\\)) such that \\(BD\\) is tangent to the circle at \\(B\\). If \\(AB = 6\\text{ cm}\\), \\(BC = 4\\text{ cm}\\) and \\(BD = 6\\text{ cm}\\), find the length of the chord \\(AC\\).",
    opts: ["\\(4\\text{ cm}\\)", "\\(4.5\\text{ cm}\\)", "\\(5\\text{ cm}\\)", "\\(9\\text{ cm}\\)"],
    ans: 2,
    trick: "交錯弓形圓周角推出 \\(\\triangle CBD \\sim \\triangle BAD\\)，同時求出 \\(CD\\) 與 \\(AD\\)，相減即得 \\(AC\\)！",
    explain: "因 \\(BD\\) 為切線，由交錯弓形的圓周角得 \\(\\angle CBD = \\angle BAD\\)。又 \\(\\angle BDC = \\angle ADB\\)（公共角），故 \\(\\triangle CBD \\sim \\triangle BAD\\)（AA）。由此得 \\(\\dfrac{CD}{BD} = \\dfrac{BD}{AD} = \\dfrac{CB}{BA} = \\dfrac{4}{6} = \\dfrac{2}{3}\\)。因此 \\(CD = 6 \\times \\dfrac{2}{3} = 4\\text{ cm}\\)，且 \\(AD = 6 \\div \\dfrac{2}{3} = 9\\text{ cm}\\)。故 \\(AC = AD - CD = 9 - 4 = 5\\text{ cm}\\)。答案：C。"
  },
  {
    id: "geo119", topic: "geo", section: "B", diff: 4,
    q: "In \\(\\triangle ABC\\), \\(D\\) is the mid-point of \\(BC\\), and \\(E\\) is a point on \\(AC\\) such that \\(AE : EC = 2 : 3\\). The line segments \\(AD\\) and \\(BE\\) intersect at \\(F\\). Find the ratio \\(AF : FD\\).",
    opts: ["\\(2 : 3\\)", "\\(4 : 3\\)", "\\(3 : 2\\)", "\\(5 : 3\\)"],
    ans: 1,
    trick: "過 \\(D\\) 作輔助平行線 \\(DG \\parallel BE\\) 交 \\(AC\\) 於 \\(G\\)，連用兩次截線定理秒出比例！",
    explain: "過 \\(D\\) 作 \\(DG \\parallel BE\\) 交 \\(AC\\) 於 \\(G\\)。因 \\(D\\) 為 \\(BC\\) 中點且 \\(DG \\parallel BE\\)，由截線定理得 \\(G\\) 為 \\(EC\\) 的中點。設 \\(AE = 2k\\)、\\(EC = 3k\\)，則 \\(EG = GC = 1.5k\\)。在 \\(\\triangle ADG\\) 中，因 \\(FE \\parallel DG\\)，再由截線定理得 \\(AF : FD = AE : EG = 2k : 1.5k = 4 : 3\\)。答案：B。"
  },
  {
    id: "geo120", topic: "geo", section: "B", diff: 4,
    q: "A circle is inscribed in a trapezium \\(ABCD\\) with \\(AD \\parallel BC\\) and \\(\\angle A = \\angle B = 90^\\circ\\) (the circle touches all four sides of \\(ABCD\\)). If \\(AD = 4\\text{ cm}\\) and \\(BC = 12\\text{ cm}\\), find the area of the trapezium \\(ABCD\\).",
    opts: ["\\(32\\text{ cm}^2\\)", "\\(40\\text{ cm}^2\\)", "\\(64\\text{ cm}^2\\)", "\\(48\\text{ cm}^2\\)"],
    ans: 3,
    trick: "圓外切四邊形對邊和相等（\\(AB + CD = AD + BC\\)），配高 \\(AB = 2r\\) 與畢氏定理速解 \\(r = \\dfrac{ab}{a+b} = 3\\)！",
    explain: "設內切圓半徑為 \\(r\\text{ cm}\\)。因 \\(\\angle A = \\angle B = 90^\\circ\\) 且圓與 \\(AD, AB, BC\\) 相切，梯形的高 \\(AB = 2r\\)。由切線性質，圓外切四邊形對邊和相等，即 \\(AB + CD = AD + BC = 4 + 12 = 16\\)，故 \\(CD = 16 - 2r\\)。過 \\(D\\) 作 \\(DE \\perp BC\\) 於 \\(E\\)，則 \\(DE = 2r\\) 且 \\(EC = 12 - 4 = 8\\)。由畢氏定理，\\((2r)^2 + 8^2 = (16 - 2r)^2 \\Rightarrow 4r^2 + 64 = 256 - 64r + 4r^2 \\Rightarrow 64r = 192 \\Rightarrow r = 3\\)。故高 \\(AB = 6\\text{ cm}\\)，梯形面積 \\(= \\dfrac{(4 + 12) \\times 6}{2} = 48\\text{ cm}^2\\)。答案：D。"
  }
);
