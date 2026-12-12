// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：面積、體積與相似立體
DSE_MC_BANK.push(
    {
        id: "mens49", topic: "mens", section: "A", diff: 1,
        q: "A sector has radius 18 cm and angle \\( 100^\\circ \\). Find the area of the sector.",
        opts: ["\\( 10\\pi \\) cm\\( ^2 \\)", "\\( 90\\pi \\) cm\\( ^2 \\)", "\\( 45\\pi \\) cm\\( ^2 \\)", "\\( 180\\pi \\) cm\\( ^2 \\)"],
        ans: 1,
        trick: "扇形面積公式：\\( \\pi r^2 \\times \\dfrac{\\theta}{360^\\circ} \\)，切勿誤用弧長公式。",
        explain: "面積 \\( = \\pi(18)^2 \\times \\dfrac{100^\\circ}{360^\\circ} = 324\\pi \\times \\dfrac{5}{18} = 90\\pi \\) cm²。答案：\\( 90\\pi \\) cm²。"
    },
    {
        id: "mens50", topic: "mens", section: "A", diff: 1,
        q: "The base of a right prism is a right-angled triangle with legs 6 cm and 8 cm. If the height of the prism is 15 cm, find the volume of the prism.",
        opts: ["\\( 360 \\) cm\\( ^3 \\)", "\\( 720 \\) cm\\( ^3 \\)", "\\( 480 \\) cm\\( ^3 \\)", "\\( 240 \\) cm\\( ^3 \\)"],
        ans: 0,
        trick: "直立角柱體積 = 底面積 × 高；直角三角形面積 = \\( \\dfrac{1}{2} \\times 6 \\times 8 \\)。",
        explain: "底面積 \\( = \\dfrac{1}{2}(6)(8) = 24 \\) cm²。體積 \\( = 24 \\times 15 = 360 \\) cm³。答案：360 cm³。"
    },
    {
        id: "mens51", topic: "mens", section: "A", diff: 1,
        q: "A right circular cone has base diameter 12 cm and height 10 cm. Find the volume of the cone.",
        opts: ["\\( 480\\pi \\) cm\\( ^3 \\)", "\\( 360\\pi \\) cm\\( ^3 \\)", "\\( 60\\pi \\) cm\\( ^3 \\)", "\\( 120\\pi \\) cm\\( ^3 \\)"],
        ans: 3,
        trick: "題目給的是「直徑」12 cm，半徑 \\( r = 6 \\) cm；圓錐體積別漏乘 \\( \\dfrac{1}{3} \\)。",
        explain: "半徑 \\( r = \\dfrac{12}{2} = 6 \\) cm。體積 \\( = \\dfrac{1}{3}\\pi(6)^2(10) = 120\\pi \\) cm³。答案：\\( 120\\pi \\) cm³。"
    },
    {
        id: "mens52", topic: "mens", section: "A", diff: 1,
        q: "Find the total surface area of a solid sphere of radius 7 cm.",
        opts: ["\\( 49\\pi \\) cm\\( ^2 \\)", "\\( 98\\pi \\) cm\\( ^2 \\)", "\\( 196\\pi \\) cm\\( ^2 \\)", "\\( 147\\pi \\) cm\\( ^2 \\)"],
        ans: 2,
        trick: "球體表面積公式為 \\( 4\\pi r^2 \\)，切勿與半球的 \\( 3\\pi r^2 \\) 混淆。",
        explain: "總表面積 \\( = 4\\pi(7)^2 = 196\\pi \\) cm²。答案：\\( 196\\pi \\) cm²。"
    },
    {
        id: "mens53", topic: "mens", section: "A", diff: 1,
        q: "Two similar triangles have areas \\( 25 \\) cm\\( ^2 \\) and \\( 81 \\) cm\\( ^2 \\) respectively. If the perimeter of the smaller triangle is 20 cm, find the perimeter of the larger triangle.",
        opts: ["\\( 36 \\) cm", "\\( 32.4 \\) cm", "\\( 45 \\) cm", "\\( 64.8 \\) cm"],
        ans: 0,
        trick: "長度比（周界比）= 面積比的平方根：\\( \\sqrt{25}:\\sqrt{81} = 5:9 \\)。",
        explain: "周界比 \\( = \\sqrt{25}:\\sqrt{81} = 5:9 \\)。較大周界 \\( = 20 \\times \\dfrac{9}{5} = 36 \\) cm。答案：36 cm。"
    },
    {
        id: "mens54", topic: "mens", section: "A", diff: 1,
        q: "A right pyramid has a square base of side 9 cm and a height of 8 cm. Find the volume of the pyramid.",
        opts: ["\\( 648 \\) cm\\( ^3 \\)", "\\( 324 \\) cm\\( ^3 \\)", "\\( 216 \\) cm\\( ^3 \\)", "\\( 108 \\) cm\\( ^3 \\)"],
        ans: 2,
        trick: "角錐體積 \\( = \\dfrac{1}{3} \\times \\text{底面積} \\times \\text{高} \\)。",
        explain: "體積 \\( = \\dfrac{1}{3}(9^2)(8) = 27 \\times 8 = 216 \\) cm³。答案：216 cm³。"
    },
    {
        id: "mens55", topic: "mens", section: "A", diff: 1,
        q: "A right circular cylinder has base radius 5 cm and height 14 cm. Find the curved surface area of the cylinder.",
        opts: ["\\( 70\\pi \\) cm\\( ^2 \\)", "\\( 140\\pi \\) cm\\( ^2 \\)", "\\( 190\\pi \\) cm\\( ^2 \\)", "\\( 350\\pi \\) cm\\( ^2 \\)"],
        ans: 1,
        trick: "曲面面積 = 底圓周 × 高 = \\( 2\\pi rh \\)，題目沒有要求加兩個圓底。",
        explain: "曲面面積 \\( = 2\\pi(5)(14) = 140\\pi \\) cm²。答案：\\( 140\\pi \\) cm²。"
    },
    {
        id: "mens56", topic: "mens", section: "A", diff: 1,
        q: "The scale of a map is \\( 1 : 20\\,000 \\). If the actual area of a park is \\( 0.8 \\) km\\( ^2 \\), find its area on the map.",
        opts: ["\\( 2 \\) cm\\( ^2 \\)", "\\( 4 \\) cm\\( ^2 \\)", "\\( 40 \\) cm\\( ^2 \\)", "\\( 20 \\) cm\\( ^2 \\)"],
        ans: 3,
        trick: "先換算 1 cm 代表 0.2 km，再平方得 \\( 1 \\text{ cm}^2 \\) 代表 \\( 0.04 \\text{ km}^2 \\)。",
        explain: "\\( 20\\,000 \\text{ cm} = 0.2 \\text{ km} \\)，故 \\( 1 \\text{ cm}^2 \\) 代表 \\( (0.2)^2 = 0.04 \\text{ km}^2 \\)。地圖面積 \\( = \\dfrac{0.8}{0.04} = 20 \\) cm²。答案：20 cm²。"
    },
    {
        id: "mens57", topic: "mens", section: "A", diff: 1,
        q: "A sector of radius 15 cm has an arc length of \\( 10\\pi \\) cm. Find the angle of the sector.",
        opts: ["\\( 120^\\circ \\)", "\\( 60^\\circ \\)", "\\( 150^\\circ \\)", "\\( 240^\\circ \\)"],
        ans: 0,
        trick: "利用 \\( 2\\pi r \\times \\dfrac{\\theta}{360^\\circ} = \\text{弧長} \\) 反解 \\( \\theta \\)。",
        explain: "\\( 2\\pi(15) \\times \\dfrac{\\theta}{360^\\circ} = 10\\pi \\Rightarrow \\dfrac{\\theta}{12^\\circ} = 10 \\Rightarrow \\theta = 120^\\circ \\)。答案：\\( 120^\\circ \\)。"
    },
    {
        id: "mens58", topic: "mens", section: "A", diff: 1,
        q: "A solid hemisphere has a diameter of 12 cm. Find its volume.",
        opts: ["\\( 288\\pi \\) cm\\( ^3 \\)", "\\( 144\\pi \\) cm\\( ^3 \\)", "\\( 72\\pi \\) cm\\( ^3 \\)", "\\( 1152\\pi \\) cm\\( ^3 \\)"],
        ans: 1,
        trick: "直徑 12 cm ⇒ 半徑 \\( r = 6 \\) cm；半球體積為 \\( \\dfrac{2}{3}\\pi r^3 \\)。",
        explain: "體積 \\( = \\dfrac{2}{3}\\pi(6)^3 = \\dfrac{2}{3}\\pi(216) = 144\\pi \\) cm³。答案：\\( 144\\pi \\) cm³。"
    },
    {
        id: "mens59", topic: "mens", section: "A", diff: 2,
        q: "A solid metal sphere of radius 6 cm is melted and recast into a solid right circular cone of base radius 8 cm. Assuming there is no loss of metal, find the height of the cone.",
        opts: ["\\( 4.5 \\) cm", "\\( 9 \\) cm", "\\( 13.5 \\) cm", "\\( 27 \\) cm"],
        ans: 2,
        trick: "熔化重鑄前後體積不變：\\( \\dfrac{4}{3}\\pi r_1^3 = \\dfrac{1}{3}\\pi r_2^2 h \\)，兩邊可先約去 \\( \\dfrac{1}{3}\\pi \\)。",
        explain: "\\( 4(6)^3 = (8)^2 h \\Rightarrow 864 = 64h \\Rightarrow h = 13.5 \\) cm。答案：13.5 cm。"
    },
    {
        id: "mens60", topic: "mens", section: "A", diff: 2,
        q: "A solid right circular cone has base radius 8 cm and height 15 cm. Find the total surface area of the cone.",
        opts: ["\\( 120\\pi \\) cm\\( ^2 \\)", "\\( 136\\pi \\) cm\\( ^2 \\)", "\\( 184\\pi \\) cm\\( ^2 \\)", "\\( 200\\pi \\) cm\\( ^2 \\)"],
        ans: 3,
        trick: "用畢氏定理 (8, 15, 17) 求斜高 \\( l = 17 \\) cm，總表面積 = \\( \\pi rl + \\pi r^2 \\)。",
        explain: "斜高 \\( l = \\sqrt{8^2 + 15^2} = 17 \\) cm。總表面積 \\( = \\pi(8)(17) + \\pi(8)^2 = 136\\pi + 64\\pi = 200\\pi \\) cm²。答案：\\( 200\\pi \\) cm²。"
    },
    {
        id: "mens61", topic: "mens", section: "A", diff: 2,
        q: "Two similar right circular cones have total surface areas \\( 36\\pi \\) cm\\( ^2 \\) and \\( 100\\pi \\) cm\\( ^2 \\) respectively. If the volume of the larger cone is \\( 375 \\) cm\\( ^3 \\), find the volume of the smaller cone.",
        opts: ["\\( 81 \\) cm\\( ^3 \\)", "\\( 135 \\) cm\\( ^3 \\)", "\\( 225 \\) cm\\( ^3 \\)", "\\( 108 \\) cm\\( ^3 \\)"],
        ans: 0,
        trick: "面積比 \\( 36:100 = 9:25 \\) ⇒ 長度比 \\( 3:5 \\) ⇒ 體積比 \\( 27:125 \\)。",
        explain: "長度比 \\( = \\sqrt{36}:\\sqrt{100} = 3:5 \\)，體積比 \\( = 3^3:5^3 = 27:125 \\)。較小體積 \\( = 375 \\times \\dfrac{27}{125} = 81 \\) cm³。答案：81 cm³。"
    },
    {
        id: "mens62", topic: "mens", section: "A", diff: 2,
        q: "A paper sector of radius 20 cm and angle \\( 216^\\circ \\) is folded by joining its two straight edges to form the curved surface of a right circular cone. Find the base radius of the cone.",
        opts: ["\\( 10 \\) cm", "\\( 12 \\) cm", "\\( 15 \\) cm", "\\( 16 \\) cm"],
        ans: 1,
        trick: "速算公式：\\( r = R \\times \\dfrac{\\theta}{360^\\circ} \\)（扇形弧長 = 圓錐底圓周）。",
        explain: "\\( 2\\pi r = 2\\pi(20) \\times \\dfrac{216^\\circ}{360^\\circ} \\Rightarrow r = 20 \\times \\dfrac{3}{5} = 12 \\) cm。答案：12 cm。"
    },
    {
        id: "mens63", topic: "mens", section: "A", diff: 2,
        q: "A right circular cone of base radius 12 cm and height 16 cm is cut by a plane parallel to its base at a distance of 8 cm from the vertex to form a frustum. Find the volume of the frustum.",
        opts: ["\\( 96\\pi \\) cm\\( ^3 \\)", "\\( 384\\pi \\) cm\\( ^3 \\)", "\\( 672\\pi \\) cm\\( ^3 \\)", "\\( 576\\pi \\) cm\\( ^3 \\)"],
        ans: 2,
        trick: "頂部小圓錐高為大圓錐的一半，故體積為 \\( \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8} \\)，平截頭體佔 \\( \\dfrac{7}{8} \\)。",
        explain: "大圓錐體積 \\( = \\dfrac{1}{3}\\pi(12)^2(16) = 768\\pi \\) cm³。平截頭體體積 \\( = 768\\pi \\times \\left(1 - \\dfrac{1}{8}\\right) = 672\\pi \\) cm³。答案：\\( 672\\pi \\) cm³。"
    },
    {
        id: "mens64", topic: "mens", section: "A", diff: 2,
        q: "A solid consists of a right circular cone of base radius 6 cm and height 8 cm joined to a hemisphere of radius 6 cm at their common circular base. Find the total surface area of the solid.",
        opts: ["\\( 168\\pi \\) cm\\( ^2 \\)", "\\( 108\\pi \\) cm\\( ^2 \\)", "\\( 120\\pi \\) cm\\( ^2 \\)", "\\( 132\\pi \\) cm\\( ^2 \\)"],
        ans: 3,
        trick: "公共圓底在內部不計入表面積！只需加「圓錐曲面 + 半球曲面」。",
        explain: "圓錐斜高 \\( l = \\sqrt{6^2 + 8^2} = 10 \\) cm。總表面積 \\( = \\pi(6)(10) + 2\\pi(6)^2 = 60\\pi + 72\\pi = 132\\pi \\) cm²。答案：\\( 132\\pi \\) cm²。"
    },
    {
        id: "mens65", topic: "mens", section: "A", diff: 2,
        q: "If the base radius of a right circular cylinder is increased by 20% and its height is decreased by 25%, find the percentage change in its volume.",
        opts: ["Increases by 8%", "Decreases by 10%", "Decreases by 5%", "Increases by 12%"],
        ans: 0,
        trick: "體積 \\( V = \\pi r^2 h \\)，半徑變化要平方：\\( (1+20\\%)^2(1-25\\%) = 1.44 \\times 0.75 = 1.08 \\)。",
        explain: "新體積 \\( = \\pi(1.2r)^2(0.75h) = 1.08\\pi r^2 h \\)，故體積增加 8%。答案：Increases by 8%。"
    },
    {
        id: "mens66", topic: "mens", section: "A", diff: 2,
        q: "The lengths of the three sides of a triangle are 10 cm, 17 cm and 21 cm. Find the area of the triangle.",
        opts: ["\\( 42 \\) cm\\( ^2 \\)", "\\( 84 \\) cm\\( ^2 \\)", "\\( 105 \\) cm\\( ^2 \\)", "\\( 168 \\) cm\\( ^2 \\)"],
        ans: 1,
        trick: "已知三邊長用希羅公式（Heron's formula）：先求半周界 \\( s = 24 \\)。",
        explain: "\\( s = \\dfrac{10+17+21}{2} = 24 \\)。面積 \\( = \\sqrt{24(14)(7)(3)} = \\sqrt{72 \\times 98} = \\sqrt{7056} = 84 \\) cm²。答案：84 cm²。"
    },
    {
        id: "mens67", topic: "mens", section: "A", diff: 2,
        q: "A rectangular tank with a base of 25 cm by 16 cm contains some water. Four identical solid metal cubes of side 5 cm are completely submerged in the water without any overflow. Find the rise in water level.",
        opts: ["\\( 0.3125 \\) cm", "\\( 1 \\) cm", "\\( 1.25 \\) cm", "\\( 2.5 \\) cm"],
        ans: 2,
        trick: "水位上升高度 = 浸沒立體總體積 ÷ 水箱底面積。",
        explain: "4 個正方體總體積 \\( = 4 \\times 5^3 = 500 \\) cm³。底面積 \\( = 25 \\times 16 = 400 \\) cm²。水位上升 \\( = \\dfrac{500}{400} = 1.25 \\) cm。答案：1.25 cm。"
    },
    {
        id: "mens68", topic: "mens", section: "A", diff: 2,
        q: "A solid right pyramid has a square base of side 12 cm and a vertical height of 8 cm. Find the total surface area of the pyramid.",
        opts: ["\\( 240 \\) cm\\( ^2 \\)", "\\( 336 \\) cm\\( ^2 \\)", "\\( 360 \\) cm\\( ^2 \\)", "\\( 384 \\) cm\\( ^2 \\)"],
        ans: 3,
        trick: "先求側面三角形的斜高 \\( l = \\sqrt{8^2 + (12\\div 2)^2} = 10 \\) cm，切勿誤用高 8 cm 當三角形的高。",
        explain: "斜高 \\( l = \\sqrt{8^2 + 6^2} = 10 \\) cm。總表面積 \\( = 12^2 + 4 \\times \\dfrac{1}{2}(12)(10) = 144 + 240 = 384 \\) cm²。答案：384 cm²。"
    },
    {
        id: "mens69", topic: "mens", section: "A", diff: 2,
        q: "In a circle of centre \\( O \\) and radius 10 cm, a chord \\( AB \\) subtends an angle of \\( 90^\\circ \\) at \\( O \\). Find the area of the minor segment bounded by chord \\( AB \\) and minor arc \\( AB \\).",
        opts: ["\\( (25\\pi - 50) \\) cm\\( ^2 \\)", "\\( (25\\pi - 25) \\) cm\\( ^2 \\)", "\\( (50\\pi - 50) \\) cm\\( ^2 \\)", "\\( (25\\pi - 100) \\) cm\\( ^2 \\)"],
        ans: 0,
        trick: "弓形面積 = 扇形面積 − 三角形面積。",
        explain: "扇形面積 \\( = \\dfrac{90^\\circ}{360^\\circ}\\pi(10)^2 = 25\\pi \\) cm²；\\( \\triangle OAB \\) 面積 \\( = \\dfrac{1}{2}(10)(10) = 50 \\) cm²。故弓形面積 \\( = (25\\pi - 50) \\) cm²。答案：\\( (25\\pi - 50) \\) cm²。"
    },
    {
        id: "mens70", topic: "mens", section: "A", diff: 2,
        q: "If the radius of a solid sphere is tripled, which of the following are true?<br>I. Its diameter is tripled.<br>II. Its surface area is increased by 800%.<br>III. Its volume is 9 times the original volume.",
        opts: ["I only", "I and II only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "半徑變為 3 倍：表面積變為 \\( 3^2 = 9 \\) 倍（即增加 800%），體積變為 \\( 3^3 = 27 \\) 倍！",
        explain: "I 正確（直徑變 3 倍）；II 正確（表面積變為 9 倍，百分增加 \\( = \\dfrac{9-1}{1}\\times 100\\% = 800\\% \\)）；III 錯誤（體積應變為 27 倍）。答案：I and II only。"
    },
    {
        id: "mens71", topic: "mens", section: "B", diff: 3,
        q: "An inverted right circular conical vessel of base radius 9 cm and height 18 cm contains water to a depth of 12 cm. All the water is then poured into an empty right circular cylindrical vessel of base radius 6 cm. Find the depth of water in the cylindrical vessel.",
        opts: ["\\( 2 \\) cm", "\\( 3 \\) cm", "\\( 4 \\) cm", "\\( 6 \\) cm"],
        ans: 2,
        trick: "先用相似三角形求圓錐內水面的半徑，再算水體積並除以圓柱底面積。",
        explain: "水面半徑 \\( = 9 \\times \\dfrac{12}{18} = 6 \\) cm。水體積 \\( = \\dfrac{1}{3}\\pi(6)^2(12) = 144\\pi \\) cm³。倒入圓柱後水深 \\( = \\dfrac{144\\pi}{\\pi(6)^2} = 4 \\) cm。答案：4 cm。"
    },
    {
        id: "mens72", topic: "mens", section: "B", diff: 3,
        q: "In trapezium \\( ABCD \\), \\( AB \\parallel DC \\) and \\( AB : DC = 2 : 5 \\). The diagonals \\( AC \\) and \\( BD \\) intersect at \\( E \\). If the area of \\( \\triangle ABE \\) is \\( 12 \\) cm\\( ^2 \\), find the area of trapezium \\( ABCD \\).",
        opts: ["\\( 87 \\) cm\\( ^2 \\)", "\\( 105 \\) cm\\( ^2 \\)", "\\( 117 \\) cm\\( ^2 \\)", "\\( 147 \\) cm\\( ^2 \\)"],
        ans: 3,
        trick: "梯形對角線四塊面積比為 \\( a^2 : ab : ab : b^2 \\)，總面積與上底三角形面積比為 \\( (a+b)^2 : a^2 \\)。",
        explain: "\\( \\triangle ABE \\sim \\triangle CDE \\) 且邊比為 \\( 2:5 \\)，故四塊面積比為 \\( 4 : 10 : 10 : 25 \\)。梯形面積 \\( = 12 \\times \\dfrac{4+10+10+25}{4} = 3 \\times 49 = 147 \\) cm²。答案：147 cm²。"
    },
    {
        id: "mens73", topic: "mens", section: "B", diff: 3,
        q: "A right circular cone of base radius 10 cm and height 24 cm is cut by a plane parallel to its base at a distance of 12 cm from the base. Find the curved surface area of the frustum.",
        opts: ["\\( 195\\pi \\) cm\\( ^2 \\)", "\\( 130\\pi \\) cm\\( ^2 \\)", "\\( 220\\pi \\) cm\\( ^2 \\)", "\\( 320\\pi \\) cm\\( ^2 \\)"],
        ans: 0,
        trick: "用大圓錐曲面面積減去頂部小圓錐曲面面積；高度比 \\( 1:2 \\) ⇒ 面積比 \\( 1:4 \\)。",
        explain: "大圓錐斜高 \\( = \\sqrt{10^2 + 24^2} = 26 \\) cm，曲面面積 \\( = \\pi(10)(26) = 260\\pi \\) cm²。頂部小圓錐高 12 cm，佔面積 \\( \\dfrac{1}{4} \\)，故平截頭體曲面面積 \\( = 260\\pi \\times \\dfrac{3}{4} = 195\\pi \\) cm²。答案：\\( 195\\pi \\) cm²。"
    },
    {
        id: "mens74", topic: "mens", section: "B", diff: 3,
        q: "A solid sphere is inscribed in a right circular cylinder such that it touches the curved surface and both circular bases of the cylinder. Find the ratio of the volume of the sphere to the volume of the cylinder.",
        opts: ["\\( 1 : 3 \\)", "\\( 2 : 3 \\)", "\\( 3 : 4 \\)", "\\( 4 : 9 \\)"],
        ans: 1,
        trick: "阿基米德經典結論：內切球與外接圓柱的體積比（及表面積比）皆為 \\( 2 : 3 \\)。",
        explain: "設球半徑為 \\( r \\)，則圓柱底半徑為 \\( r \\)、高為 \\( 2r \\)。體積比 \\( = \\dfrac{4}{3}\\pi r^3 : \\pi r^2(2r) = \\dfrac{4}{3} : 2 = 2 : 3 \\)。答案：\\( 2 : 3 \\)。"
    },
    {
        id: "mens75", topic: "mens", section: "B", diff: 3,
        q: "A solid right circular cone is cut by two planes parallel to its base into three parts of equal height: a small cone at the top, a middle frustum, and a bottom frustum. Find the ratio of their volumes from top to bottom.",
        opts: ["\\( 1 : 3 : 5 \\)", "\\( 1 : 4 : 9 \\)", "\\( 1 : 7 : 19 \\)", "\\( 1 : 8 : 27 \\)"],
        ans: 2,
        trick: "從頂部起三個相似圓錐的高比為 \\( 1:2:3 \\)，累積體積比為 \\( 1:8:27 \\)，相減得各層比！",
        explain: "累積體積比 \\( = 1^3 : 2^3 : 3^3 = 1 : 8 : 27 \\)。由上至下各部分體積比 \\( = 1 : (8-1) : (27-8) = 1 : 7 : 19 \\)。答案：\\( 1 : 7 : 19 \\)。"
    },
    {
        id: "mens76", topic: "mens", section: "B", diff: 3,
        q: "A sector of radius 15 cm and angle \\( 288^\\circ \\) is folded to form the curved surface of a right circular cone. Find the volume of the cone.",
        opts: ["\\( 144\\pi \\) cm\\( ^3 \\)", "\\( 324\\pi \\) cm\\( ^3 \\)", "\\( 576\\pi \\) cm\\( ^3 \\)", "\\( 432\\pi \\) cm\\( ^3 \\)"],
        ans: 3,
        trick: "扇形半徑 = 圓錐斜高 \\( l = 15 \\)；先求底半徑 \\( r \\)，再用畢氏定理求高 \\( h \\)。",
        explain: "底半徑 \\( r = 15 \\times \\dfrac{288^\\circ}{360^\\circ} = 12 \\) cm。高 \\( h = \\sqrt{15^2 - 12^2} = 9 \\) cm。體積 \\( = \\dfrac{1}{3}\\pi(12)^2(9) = 432\\pi \\) cm³。答案：\\( 432\\pi \\) cm³。"
    },
    {
        id: "mens77", topic: "mens", section: "B", diff: 3,
        q: "In \\( \\triangle ABC \\), \\( D \\) is a point on \\( AB \\) such that \\( AD : DB = 2 : 3 \\) and \\( E \\) is a point on \\( AC \\) such that \\( AE : EC = 3 : 1 \\). Find the ratio of the area of \\( \\triangle ADE \\) to the area of quadrilateral \\( BCED \\).",
        opts: ["\\( 3 : 7 \\)", "\\( 3 : 10 \\)", "\\( 6 : 19 \\)", "\\( 2 : 5 \\)"],
        ans: 0,
        trick: "共角三角形面積比 = 夾邊乘積之比：\\( \\dfrac{AD}{AB} \\times \\dfrac{AE}{AC} \\)。",
        explain: "\\( \\dfrac{\\text{面積}(\\triangle ADE)}{\\text{面積}(\\triangle ABC)} = \\dfrac{2}{5} \\times \\dfrac{3}{4} = \\dfrac{3}{10} \\)。故 \\( \\text{面積}(\\triangle ADE) : \\text{面積}(BCED) = 3 : (10-3) = 3 : 7 \\)。答案：\\( 3 : 7 \\)。"
    },
    {
        id: "mens78", topic: "mens", section: "B", diff: 3,
        q: "An inverted right circular conical vessel of base radius 12 cm and height 16 cm contains water to a depth of 12 cm. Find the area of the wet surface of the vessel.",
        opts: ["\\( 108\\pi \\) cm\\( ^2 \\)", "\\( 135\\pi \\) cm\\( ^2 \\)", "\\( 180\\pi \\) cm\\( ^2 \\)", "\\( 216\\pi \\) cm\\( ^2 \\)"],
        ans: 1,
        trick: "浸濕曲面與整個容器曲面相似，高度比為 \\( 12:16 = 3:4 \\)，面積比為 \\( 9:16 \\)。",
        explain: "容器斜高 \\( = \\sqrt{12^2+16^2} = 20 \\) cm，總曲面面積 \\( = \\pi(12)(20) = 240\\pi \\) cm²。浸濕面積 \\( = 240\\pi \\times \\left(\\dfrac{3}{4}\\right)^2 = 135\\pi \\) cm²。答案：\\( 135\\pi \\) cm²。"
    },
    {
        id: "mens79", topic: "mens", section: "B", diff: 3,
        q: "A right square pyramid has a base of side 9 cm and a height of 18 cm. A smaller pyramid of height 6 cm is cut off from the top by a plane parallel to the base. Find the volume of the remaining frustum.",
        opts: ["\\( 432 \\) cm\\( ^3 \\)", "\\( 324 \\) cm\\( ^3 \\)", "\\( 468 \\) cm\\( ^3 \\)", "\\( 480 \\) cm\\( ^3 \\)"],
        ans: 2,
        trick: "切去小角錐高比為 \\( 6:18 = 1:3 \\)，體積佔 \\( \\dfrac{1}{27} \\)，餘下平截頭體佔 \\( \\dfrac{26}{27} \\)。",
        explain: "原角錐體積 \\( = \\dfrac{1}{3}(9^2)(18) = 486 \\) cm³。平截頭體體積 \\( = 486 \\times \\dfrac{26}{27} = 18 \\times 26 = 468 \\) cm³。答案：468 cm³。"
    },
    {
        id: "mens80", topic: "mens", section: "B", diff: 3,
        q: "Two identical circles each of radius 6 cm intersect such that each circle passes through the centre of the other. Find the area of the overlapping region.",
        opts: ["\\( (12\\pi - 9\\sqrt{3}) \\) cm\\( ^2 \\)", "\\( (24\\pi - 9\\sqrt{3}) \\) cm\\( ^2 \\)", "\\( (12\\pi - 18\\sqrt{3}) \\) cm\\( ^2 \\)", "\\( (24\\pi - 18\\sqrt{3}) \\) cm\\( ^2 \\)"],
        ans: 3,
        trick: "兩圓心與交點組成兩個等邊三角形，故每個扇形的圓心角為 \\( 120^\\circ \\)，重疊區域為兩個全等弓形。",
        explain: "單個弓形面積 \\( = \\dfrac{120^\\circ}{360^\\circ}\\pi(6)^2 - \\dfrac{1}{2}(6)^2\\sin 120^\\circ = 12\\pi - 9\\sqrt{3} \\) cm²。重疊面積 \\( = 2(12\\pi - 9\\sqrt{3}) = (24\\pi - 18\\sqrt{3}) \\) cm²。答案：\\( (24\\pi - 18\\sqrt{3}) \\) cm²。"
    },
    {
        id: "mens81", topic: "mens", section: "B", diff: 4,
        q: "In parallelogram \\( ABCD \\), \\( M \\) is the midpoint of \\( BC \\). \\( AM \\) and \\( BD \\) intersect at \\( P \\). If the area of \\( \\triangle BMP \\) is \\( 4 \\) cm\\( ^2 \\), find the area of quadrilateral \\( CDPM \\).",
        opts: ["\\( 20 \\) cm\\( ^2 \\)", "\\( 16 \\) cm\\( ^2 \\)", "\\( 24 \\) cm\\( ^2 \\)", "\\( 28 \\) cm\\( ^2 \\)"],
        ans: 0,
        trick: "5** 必考技巧：\\( \\triangle BMP \\sim \\triangle DAP \\)（比 1:2），求出 \\( \\triangle ABD \\) 面積，即等於 \\( \\triangle BCD \\) 面積！",
        explain: "\\( BM : DA = 1 : 2 \\Rightarrow BP : PD = 1 : 2 \\)。\\( \\text{面積}(\\triangle DAP) = 4 \\times 2^2 = 16 \\)，\\( \\text{面積}(\\triangle ABP) = 4 \\times 2 = 8 \\)。故 \\( \\text{面積}(\\triangle BCD) = \\text{面積}(\\triangle ABD) = 8 + 16 = 24 \\)。\\( \\text{面積}(CDPM) = 24 - 4 = 20 \\) cm²。答案：20 cm²。"
    },
    {
        id: "mens82", topic: "mens", section: "B", diff: 4,
        q: "An inverted right circular conical vessel of base radius 6 cm and height 8 cm is completely filled with water. A solid sphere of radius 3 cm is gently placed into the vessel until it touches the curved surface of the cone. Find the volume of water remaining in the vessel.",
        opts: ["\\( 36\\pi \\) cm\\( ^3 \\)", "\\( 60\\pi \\) cm\\( ^3 \\)", "\\( 64\\pi \\) cm\\( ^3 \\)", "\\( 72\\pi \\) cm\\( ^3 \\)"],
        ans: 1,
        trick: "先驗算球體是否完全浸沒！半頂角 \\( \\sin\\alpha = \\dfrac{6}{10} = \\dfrac{3}{5} \\)，球心距頂點 \\( \\dfrac{3}{3/5} = 5 \\) cm，球頂高 \\( 5+3=8 \\) cm，剛好與杯口齊平！",
        explain: "圓錐斜高 \\( = 10 \\) cm，設半頂角為 \\( \\alpha \\)，則 \\( \\sin\\alpha = \\dfrac{3}{5} \\)。球心距頂點 \\( = \\dfrac{3}{\\sin\\alpha} = 5 \\) cm，故球體最高點距頂點 \\( 5+3=8 \\) cm，完全浸沒於水中。餘下水量 \\( = \\dfrac{1}{3}\\pi(6)^2(8) - \\dfrac{4}{3}\\pi(3)^3 = 96\\pi - 36\\pi = 60\\pi \\) cm³。答案：\\( 60\\pi \\) cm³。"
    },
    {
        id: "mens83", topic: "mens", section: "B", diff: 4,
        q: "A right circular cone has base radius 3 cm and slant height 12 cm. \\( A \\) is a point on the circumference of the base. An ant crawls along the curved surface of the cone starting from \\( A \\), going once completely around the cone, and returning to \\( A \\). Find the shortest distance travelled by the ant.",
        opts: ["\\( 6\\pi \\) cm", "\\( 12 \\) cm", "\\( 12\\sqrt{2} \\) cm", "\\( 12\\sqrt{3} \\) cm"],
        ans: 2,
        trick: "立體表面最短路徑 ⇒ 展開成平面扇形，連接首尾兩點成直線！",
        explain: "將側面展開成半徑 12 cm 的扇形，圓心角 \\( \\theta = \\dfrac{3}{12} \\times 360^\\circ = 90^\\circ \\)。最短路徑為兩條半徑之間的弦長 \\( = \\sqrt{12^2 + 12^2} = 12\\sqrt{2} \\) cm。答案：\\( 12\\sqrt{2} \\) cm。"
    },
    {
        id: "mens84", topic: "mens", section: "B", diff: 4,
        q: "A sealed right circular conical container of height \\( h \\) rests on its circular base and contains water to a depth of \\( \\dfrac{1}{2}h \\). If the container is inverted so that its vertex points vertically downwards, find the depth of the water in terms of \\( h \\).",
        opts: ["\\( \\dfrac{1}{2}h \\)", "\\( \\dfrac{\\sqrt[3]{3}}{2}h \\)", "\\( \\dfrac{\\sqrt{7}}{2}h \\)", "\\( \\dfrac{\\sqrt[3]{7}}{2}h \\)"],
        ans: 3,
        trick: "正放時上方空氣佔體積 \\( \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8} \\)，故水佔 \\( \\dfrac{7}{8} \\)；倒置後水形成頂點向下的圓錐，水深比為 \\( \\sqrt[3]{\\dfrac{7}{8}} \\)。",
        explain: "正放時空氣圓錐高 \\( \\dfrac{1}{2}h \\)，體積佔 \\( \\dfrac{1}{8} \\)，故水佔總容量的 \\( \\dfrac{7}{8} \\)。倒置後設水深為 \\( d \\)，則 \\( \\left(\\dfrac{d}{h}\\right)^3 = \\dfrac{7}{8} \\Rightarrow d = \\dfrac{\\sqrt[3]{7}}{2}h \\)。答案：\\( \\dfrac{\\sqrt[3]{7}}{2}h \\)。"
    },
    {
        id: "mens85", topic: "mens", section: "B", diff: 4,
        q: "A right circular cylinder of base radius 4 cm is inscribed in a right circular cone of base radius 12 cm and height 18 cm, with the base of the cylinder lying on the base of the cone and the top rim touching the curved surface of the cone. Find the volume of the cylinder.",
        opts: ["\\( 192\\pi \\) cm\\( ^3 \\)", "\\( 96\\pi \\) cm\\( ^3 \\)", "\\( 144\\pi \\) cm\\( ^3 \\)", "\\( 288\\pi \\) cm\\( ^3 \\)"],
        ans: 0,
        trick: "沿軸截面切開看相似三角形：圓柱上方小圓錐與大圓錐的半徑比 = 高比。",
        explain: "設圓柱高為 \\( h \\)，由相似三角形得 \\( \\dfrac{18 - h}{18} = \\dfrac{4}{12} = \\dfrac{1}{3} \\Rightarrow 18 - h = 6 \\Rightarrow h = 12 \\) cm。圓柱體積 \\( = \\pi(4)^2(12) = 192\\pi \\) cm³。答案：\\( 192\\pi \\) cm³。"
    },
    {
        id: "mens86", topic: "mens", section: "B", diff: 4,
        q: "A solid right circular cone of base radius \\( r \\) and height \\( h \\) has the same total surface area as a solid hemisphere of radius \\( r \\). Express \\( h \\) in terms of \\( r \\).",
        opts: ["\\( \\sqrt{2}r \\)", "\\( \\sqrt{3}r \\)", "\\( 2r \\)", "\\( 3r \\)"],
        ans: 1,
        trick: "列式 \\( \\pi r^2 + \\pi rl = 3\\pi r^2 \\)，立得斜高 \\( l = 2r \\)，再用畢氏定理求 \\( h \\)。",
        explain: "\\( \\pi r^2 + \\pi r\\sqrt{r^2 + h^2} = 3\\pi r^2 \\Rightarrow \\sqrt{r^2 + h^2} = 2r \\Rightarrow r^2 + h^2 = 4r^2 \\Rightarrow h = \\sqrt{3}r \\)。答案：\\( \\sqrt{3}r \\)。"
    },
    {
        id: "mens87", topic: "mens", section: "B", diff: 4,
        q: "A regular tetrahedron has all six edges of length 6 cm. Find the volume of the tetrahedron.",
        opts: ["\\( 9\\sqrt{2} \\) cm\\( ^3 \\)", "\\( 12\\sqrt{3} \\) cm\\( ^3 \\)", "\\( 18\\sqrt{2} \\) cm\\( ^3 \\)", "\\( 36\\sqrt{2} \\) cm\\( ^3 \\)"],
        ans: 2,
        trick: "正四面體體積速記公式 \\( V = \\dfrac{\\sqrt{2}}{12}a^3 \\)，或先求底面積與垂足（底面重心）距離再求高。",
        explain: "底面等邊三角形面積 \\( = \\dfrac{\\sqrt{3}}{4}(6)^2 = 9\\sqrt{3} \\) cm²。底面外接圓半徑 \\( = \\dfrac{6}{\\sqrt{3}} = 2\\sqrt{3} \\) cm。高 \\( = \\sqrt{6^2 - (2\\sqrt{3})^2} = 2\\sqrt{6} \\) cm。體積 \\( = \\dfrac{1}{3}(9\\sqrt{3})(2\\sqrt{6}) = 18\\sqrt{2} \\) cm³。答案：\\( 18\\sqrt{2} \\) cm³。"
    },
    {
        id: "mens88", topic: "mens", section: "B", diff: 4,
        q: "In \\( \\triangle ABC \\), \\( D \\) and \\( E \\) are points on \\( AB \\) and \\( AC \\) respectively such that \\( DE \\parallel BC \\), and \\( F \\) is a point on \\( BC \\) such that \\( EF \\parallel AB \\). If the area of \\( \\triangle ADE \\) is \\( 9 \\) cm\\( ^2 \\) and the area of \\( \\triangle EFC \\) is \\( 16 \\) cm\\( ^2 \\), find the area of parallelogram \\( BDEF \\).",
        opts: ["\\( 12 \\) cm\\( ^2 \\)", "\\( 18 \\) cm\\( ^2 \\)", "\\( 25 \\) cm\\( ^2 \\)", "\\( 24 \\) cm\\( ^2 \\)"],
        ans: 3,
        trick: "5** 神技：\\( \\triangle ADE \\sim \\triangle EFC \\sim \\triangle ABC \\)，邊比為 \\( \\sqrt{9} : \\sqrt{16} : (\\sqrt{9}+\\sqrt{16}) = 3:4:7 \\)，平行四邊形面積 \\( = 2\\sqrt{9 \\times 16} \\)！",
        explain: "\\( \\triangle ADE \\sim \\triangle EFC \\Rightarrow AE:EC = \\sqrt{9}:\\sqrt{16} = 3:4 \\)，故 \\( AE:AC = 3:7 \\)。\\( \\text{面積}(\\triangle ABC) = 9 \\times \\left(\\dfrac{7}{3}\\right)^2 = 49 \\) cm²。平行四邊形 \\( BDEF \\) 面積 \\( = 49 - 9 - 16 = 24 \\) cm²。答案：24 cm²。"
    }
);
