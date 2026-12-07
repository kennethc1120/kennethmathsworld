// Kenneth Mathsland — DSE MC 變體題庫：平面幾何、多邊形與圓性質
DSE_MC_TOPICS.geo = { id: "geo", name: "平面幾何、多邊形與圓性質", en: "Plane Geometry, Polygons & Circle Properties", icon: "⭕", color: "#f87171", desc: "三角形、四邊形、多邊形角與圓的性質" };
DSE_MC_BANK.push(
    {
        id: "geo01", topic: "geo", section: "A", diff: 1,
        q: "In \\( \\triangle ABC \\), \\( BC \\) is produced to \\( D \\). It is given that \\( \\angle A = 3x \\), \\( \\angle B = 2x \\) and \\( \\angle ACD = 115^\\circ \\). Find \\( \\angle A \\).",
        opts: ["\\( 69^\\circ \\)", "\\( 46^\\circ \\)", "\\( 23^\\circ \\)", "\\( 115^\\circ \\)"],
        ans: 0,
        trick: "外角 = 兩個內對角之和，先解 \\( x \\) 再代入，別忘了答的是 \\( \\angle A \\)。",
        explain: "外角 \\( \\angle ACD = \\angle A + \\angle B \\)，即 \\( 3x + 2x = 115^\\circ \\)，\\( x = 23^\\circ \\)。故 \\( \\angle A = 3 \\times 23^\\circ = 69^\\circ \\)。"
    },
    {
        id: "geo02", topic: "geo", section: "A", diff: 1,
        q: "Each interior angle of a regular polygon is \\( 156^\\circ \\). Find the number of sides of the polygon.",
        opts: ["12", "15", "18", "20"],
        ans: 1,
        trick: "先求外角 \\( 180^\\circ - 156^\\circ \\)，邊數 = \\( 360^\\circ \\div \\) 外角。",
        explain: "每個外角 \\( = 180^\\circ - 156^\\circ = 24^\\circ \\)。邊數 \\( = 360^\\circ \\div 24^\\circ = 15 \\)。"
    },
    {
        id: "geo03", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( A \\), \\( B \\) and \\( C \\) are points on the circle centred at \\( O \\). If \\( \\angle AOB = 110^\\circ \\), find \\( \\angle ACB \\).",
        svg: `<svg viewBox="0 0 300 210" width="300" height="210" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="150" cy="110" r="80" fill="none" stroke="#56ccf2" stroke-width="2"/><polyline points="84.5,155.9 150,110 215.5,155.9" fill="none" stroke="#ffd166" stroke-width="2"/><polyline points="84.5,155.9 150,30 215.5,155.9" fill="none" stroke="#4ecca3" stroke-width="2"/><circle cx="150" cy="110" r="2.5" fill="#e2e8f0"/><text x="154" y="106" fill="#e2e8f0" font-size="14">O</text><text x="64" y="170" fill="#e2e8f0" font-size="14">A</text><text x="220" y="170" fill="#e2e8f0" font-size="14">B</text><text x="145" y="22" fill="#e2e8f0" font-size="14">C</text><text x="132" y="140" fill="#ff6b9d" font-size="12">110°</text></svg>`,
        opts: ["\\( 110^\\circ \\)", "\\( 70^\\circ \\)", "\\( 55^\\circ \\)", "\\( 35^\\circ \\)"],
        ans: 2,
        trick: "圓心角 = 2 × 圓周角（同一弧）。",
        explain: "\\( \\angle ACB = \\tfrac{1}{2}\\angle AOB = \\tfrac{1}{2} \\times 110^\\circ = 55^\\circ \\)。"
    },
    {
        id: "geo04", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( ABCD \\) is a cyclic quadrilateral. \\( BC \\) is produced to \\( E \\). If \\( \\angle DCE = 85^\\circ \\), find \\( \\angle BAD \\).",
        svg: `<svg viewBox="0 0 300 210" width="300" height="210" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="150" cy="110" r="80" fill="none" stroke="#56ccf2" stroke-width="2"/><polygon points="80.7,70 98.6,171.3 219.3,150 211.3,58.6" fill="none" stroke="#ffd166" stroke-width="2"/><line x1="219.3" y1="150" x2="279.6" y2="139.4" stroke="#ffd166" stroke-width="2"/><text x="60" y="68" fill="#e2e8f0" font-size="14">A</text><text x="80" y="186" fill="#e2e8f0" font-size="14">B</text><text x="214" y="168" fill="#e2e8f0" font-size="14">C</text><text x="214" y="52" fill="#e2e8f0" font-size="14">D</text><text x="280" y="136" fill="#e2e8f0" font-size="14">E</text><text x="226" y="120" fill="#ff6b9d" font-size="12">85°</text></svg>`,
        opts: ["\\( 95^\\circ \\)", "\\( 100^\\circ \\)", "\\( 170^\\circ \\)", "\\( 85^\\circ \\)"],
        ans: 3,
        trick: "圓內接四邊形：外角 = 內對角。",
        explain: "圓內接四邊形的外角等於內對角，故 \\( \\angle BAD = \\angle DCE = 85^\\circ \\)。（亦可由 \\( \\angle BCD = 95^\\circ \\)，\\( \\angle BAD + \\angle BCD = 180^\\circ \\) 得出。）"
    },
    {
        id: "geo05", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( PA \\) is a tangent to the circle centred at \\( O \\) at \\( A \\). If \\( PA = 12 \\) and \\( OP = 13 \\), find the radius of the circle.",
        svg: `<svg viewBox="0 0 270 180" width="270" height="180" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="80" cy="110" r="50" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="80" y1="60" x2="200" y2="60" stroke="#ffd166" stroke-width="2"/><line x1="80" y1="110" x2="200" y2="60" stroke="#4ecca3" stroke-width="2"/><line x1="80" y1="60" x2="80" y2="110" stroke="#4ecca3" stroke-width="2"/><polyline points="80,70 90,70 90,60" fill="none" stroke="#e2e8f0" stroke-width="1"/><text x="68" y="54" fill="#e2e8f0" font-size="14">A</text><text x="64" y="128" fill="#e2e8f0" font-size="14">O</text><text x="204" y="64" fill="#e2e8f0" font-size="14">P</text><text x="130" y="52" fill="#e2e8f0" font-size="12">12</text><text x="144" y="95" fill="#e2e8f0" font-size="12">13</text></svg>`,
        opts: ["5", "1", "6.5", "\\( \\sqrt{313} \\)"],
        ans: 0,
        trick: "切線 ⟂ 半徑，\\( \\triangle OAP \\) 是直角三角形，\\( OP \\) 為斜邊。",
        explain: "\\( OA \\perp PA \\)，故 \\( OA^2 = OP^2 - PA^2 = 169 - 144 = 25 \\)，半徑 \\( = 5 \\)。"
    },
    {
        id: "geo06", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( TA \\) is a tangent to the circle at \\( A \\), and \\( B \\), \\( C \\) are points on the circle. If \\( \\angle TAB = 64^\\circ \\), find \\( \\angle ACB \\).",
        svg: `<svg viewBox="0 0 300 200" width="300" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="150" cy="100" r="70" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="50" y1="170" x2="250" y2="170" stroke="#ffd166" stroke-width="2"/><polyline points="150,170 94.8,56.9 210.6,65 150,170" fill="none" stroke="#4ecca3" stroke-width="2"/><text x="150" y="187" fill="#e2e8f0" font-size="14">A</text><text x="52" y="187" fill="#e2e8f0" font-size="14">T</text><text x="76" y="54" fill="#e2e8f0" font-size="14">B</text><text x="214" y="64" fill="#e2e8f0" font-size="14">C</text><text x="108" y="164" fill="#ff6b9d" font-size="12">64°</text></svg>`,
        opts: ["\\( 26^\\circ \\)", "\\( 64^\\circ \\)", "\\( 128^\\circ \\)", "\\( 32^\\circ \\)"],
        ans: 1,
        trick: "切線與弦的夾角 = 交錯弓形的圓周角。",
        explain: "由弦切角定理（交錯弓形），\\( \\angle ACB = \\angle TAB = 64^\\circ \\)。"
    },
    {
        id: "geo07", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( D \\) and \\( E \\) are points on \\( AB \\) and \\( AC \\) respectively such that \\( DE \\parallel BC \\). If \\( AD = 4 \\), \\( DB = 6 \\) and \\( DE = 8 \\), find \\( BC \\).",
        svg: `<svg viewBox="0 0 300 210" width="300" height="210" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><polygon points="150,40 50,180 250,180" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="110" y1="96" x2="190" y2="96" stroke="#ffd166" stroke-width="2"/><text x="144" y="32" fill="#e2e8f0" font-size="14">A</text><text x="32" y="196" fill="#e2e8f0" font-size="14">B</text><text x="254" y="196" fill="#e2e8f0" font-size="14">C</text><text x="92" y="100" fill="#e2e8f0" font-size="14">D</text><text x="194" y="100" fill="#e2e8f0" font-size="14">E</text><text x="136" y="90" fill="#ff6b9d" font-size="12">8</text><text x="116" y="64" fill="#e2e8f0" font-size="12">4</text><text x="68" y="142" fill="#e2e8f0" font-size="12">6</text></svg>`,
        opts: ["12", "14", "20", "24"],
        ans: 2,
        trick: "相似比用 \\( AD : AB = 4 : 10 \\)，不是 \\( AD : DB \\)。",
        explain: "\\( \\triangle ADE \\sim \\triangle ABC \\)，\\( \\dfrac{DE}{BC} = \\dfrac{AD}{AB} = \\dfrac{4}{10} \\)，所以 \\( BC = 8 \\times \\dfrac{10}{4} = 20 \\)。"
    },
    {
        id: "geo08", topic: "geo", section: "A", diff: 1,
        q: "The length and the diagonal of a rectangle are 24 cm and 26 cm respectively. Find the perimeter of the rectangle.",
        opts: ["34 cm", "60 cm", "72 cm", "68 cm"],
        ans: 3,
        trick: "畢氏定理求闊，周界是 \\( 2(\\text{長}+\\text{闊}) \\)，別漏乘 2。",
        explain: "闊 \\( = \\sqrt{26^2 - 24^2} = \\sqrt{100} = 10 \\) cm。周界 \\( = 2(24 + 10) = 68 \\) cm。"
    },
    {
        id: "geo09", topic: "geo", section: "A", diff: 2, lockOrder: true,
        q: "For any parallelogram \\( ABCD \\), which of the following must be true?<br>I. \\( AC = BD \\)<br>II. \\( \\angle A + \\angle B = 180^\\circ \\)<br>III. \\( AC \\perp BD \\)",
        opts: ["I only", "II only", "I and III only", "II and III only"],
        ans: 1,
        trick: "對角線相等是長方形、互相垂直是菱形，一般平行四邊形兩者皆不成立。",
        explain: "I 只有長方形才成立；III 只有菱形才成立；II：\\( AD \\parallel BC \\)，同旁內角互補，恆成立。答案：II only。"
    },
    {
        id: "geo10", topic: "geo", section: "A", diff: 2, lockOrder: true,
        q: "Which of the following must be true for any triangle?<br>I. The orthocentre lies inside the triangle.<br>II. The incentre is equidistant from the three sides.<br>III. The centroid divides each median in the ratio 2 : 1.",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 2,
        trick: "垂心、外心在鈍角三角形會跑到形外；內心和重心永遠在形內。",
        explain: "I 錯：鈍角三角形的垂心在形外。II 對：內心為角平分線交點，到三邊等距。III 對：重心把中線分成 \\( 2:1 \\)（頂點端較長）。答案：II and III only。"
    },
    {
        id: "geo11", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( D \\), \\( E \\) and \\( F \\) are the mid-points of \\( AB \\), \\( AC \\) and \\( BC \\) respectively. If \\( AB = 10 \\), \\( BC = 14 \\) and \\( CA = 12 \\), find the perimeter of \\( \\triangle DEF \\).",
        svg: `<svg viewBox="0 0 300 210" width="300" height="210" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><polygon points="126,48 40,180 260,180" fill="none" stroke="#56ccf2" stroke-width="2"/><polygon points="83,114 193,114 150,180" fill="none" stroke="#ffd166" stroke-width="2"/><text x="120" y="40" fill="#e2e8f0" font-size="14">A</text><text x="22" y="196" fill="#e2e8f0" font-size="14">B</text><text x="264" y="196" fill="#e2e8f0" font-size="14">C</text><text x="64" y="112" fill="#e2e8f0" font-size="14">D</text><text x="198" y="112" fill="#e2e8f0" font-size="14">E</text><text x="146" y="198" fill="#e2e8f0" font-size="14">F</text><text x="68" y="150" fill="#94a3b8" font-size="11">10</text><text x="150" y="168" fill="#94a3b8" font-size="11">14</text><text x="176" y="80" fill="#94a3b8" font-size="11">12</text></svg>`,
        opts: ["18", "36", "9", "24"],
        ans: 0,
        trick: "中點連線 = 對邊的一半，所以周界 = 原三角形周界的一半。",
        explain: "由中點定理，\\( DE = \\tfrac{1}{2}BC = 7 \\)，\\( EF = \\tfrac{1}{2}AB = 5 \\)，\\( DF = \\tfrac{1}{2}AC = 6 \\)。周界 \\( = 7+5+6 = 18 \\)。"
    },
    {
        id: "geo12", topic: "geo", section: "A", diff: 2,
        q: "Which of the following conditions is NOT sufficient to conclude that \\( \\triangle ABC \\cong \\triangle PQR \\)?",
        opts: ["\\( AB = PQ \\), \\( \\angle A = \\angle P \\), \\( AC = PR \\)", "\\( \\angle A = \\angle P \\), \\( \\angle B = \\angle Q \\), \\( BC = QR \\)", "\\( AB = PQ \\), \\( BC = QR \\), \\( \\angle A = \\angle P \\)", "\\( AB = PQ \\), \\( BC = QR \\), \\( CA = RP \\)"],
        ans: 2,
        trick: "SSA（所夾角不在兩邊之間）不能證全等。",
        explain: "A 為 SAS；B 為 AAS；D 為 SSS；C 的角 \\( A \\) 並非 \\( AB \\)、\\( BC \\) 的夾角，屬 SSA，不足以證全等。"
    },
    {
        id: "geo13", topic: "geo", section: "B", diff: 3,
        q: "In the figure, \\( PA \\) and \\( PB \\) are tangents to the circle centred at \\( O \\) at \\( A \\) and \\( B \\) respectively, and \\( C \\) is a point on the major arc \\( AB \\). If \\( \\angle APB = 40^\\circ \\), find \\( \\angle ACB \\).",
        svg: `<svg viewBox="0 0 290 220" width="290" height="220" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="70" cy="110" r="60" fill="none" stroke="#56ccf2" stroke-width="2"/><polyline points="245.4,110 90.5,53.6 90.5,166.4 245.4,110" fill="none" stroke="#ffd166" stroke-width="2"/><polyline points="90.5,53.6 10,110 90.5,166.4" fill="none" stroke="#4ecca3" stroke-width="2"/><circle cx="70" cy="110" r="2.5" fill="#e2e8f0"/><text x="64" y="128" fill="#e2e8f0" font-size="14">O</text><text x="86" y="46" fill="#e2e8f0" font-size="14">A</text><text x="86" y="184" fill="#e2e8f0" font-size="14">B</text><text x="250" y="114" fill="#e2e8f0" font-size="14">P</text><text x="-2" y="106" fill="#e2e8f0" font-size="14">C</text><text x="200" y="114" fill="#ff6b9d" font-size="12">40°</text></svg>`,
        opts: ["\\( 140^\\circ \\)", "\\( 110^\\circ \\)", "\\( 50^\\circ \\)", "\\( 70^\\circ \\)"],
        ans: 3,
        trick: "切線 ⟂ 半徑 → 四邊形 \\( OAPB \\) 有兩個直角；再用圓心角 = 2 × 圓周角。",
        explain: "\\( \\angle OAP = \\angle OBP = 90^\\circ \\)，所以 \\( \\angle AOB = 360^\\circ - 90^\\circ - 90^\\circ - 40^\\circ = 140^\\circ \\)。\\( C \\) 在優弧上，\\( \\angle ACB = \\tfrac{1}{2} \\times 140^\\circ = 70^\\circ \\)。"
    },
    {
        id: "geo14", topic: "geo", section: "B", diff: 3,
        q: "In the figure, \\( ABCD \\) is a cyclic quadrilateral and \\( AB \\) is a diameter of the circle. If \\( \\angle BAC = 25^\\circ \\), find \\( \\angle ADC \\).",
        svg: `<svg viewBox="0 0 300 210" width="300" height="210" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="150" cy="110" r="80" fill="none" stroke="#56ccf2" stroke-width="2"/><polygon points="70,110 230,110 201.4,48.7 110,40.7" fill="none" stroke="#ffd166" stroke-width="2"/><line x1="70" y1="110" x2="201.4" y2="48.7" stroke="#4ecca3" stroke-width="2"/><text x="50" y="114" fill="#e2e8f0" font-size="14">A</text><text x="234" y="114" fill="#e2e8f0" font-size="14">B</text><text x="206" y="46" fill="#e2e8f0" font-size="14">C</text><text x="102" y="34" fill="#e2e8f0" font-size="14">D</text><text x="96" y="106" fill="#ff6b9d" font-size="12">25°</text></svg>`,
        opts: ["\\( 115^\\circ \\)", "\\( 155^\\circ \\)", "\\( 65^\\circ \\)", "\\( 105^\\circ \\)"],
        ans: 0,
        trick: "直徑對直角：\\( \\angle ACB = 90^\\circ \\)；再用圓內接四邊形對角互補。",
        explain: "\\( AB \\) 為直徑，\\( \\angle ACB = 90^\\circ \\)。\\( \\angle ABC = 180^\\circ - 90^\\circ - 25^\\circ = 65^\\circ \\)。圓內接四邊形 \\( \\angle ADC = 180^\\circ - 65^\\circ = 115^\\circ \\)。"
    },
    {
        id: "geo15", topic: "geo", section: "B", diff: 3,
        q: "In the figure, \\( D \\) and \\( E \\) are points on \\( AB \\) and \\( AC \\) respectively such that \\( DE \\parallel BC \\) and \\( AD : DB = 2 : 3 \\). If the area of \\( \\triangle ADE \\) is 12 cm\\( ^2 \\), find the area of the trapezium \\( DBCE \\).",
        svg: `<svg viewBox="0 0 300 210" width="300" height="210" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><polygon points="150,40 50,180 250,180" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="110" y1="96" x2="190" y2="96" stroke="#ffd166" stroke-width="2"/><text x="144" y="32" fill="#e2e8f0" font-size="14">A</text><text x="32" y="196" fill="#e2e8f0" font-size="14">B</text><text x="254" y="196" fill="#e2e8f0" font-size="14">C</text><text x="92" y="100" fill="#e2e8f0" font-size="14">D</text><text x="194" y="100" fill="#e2e8f0" font-size="14">E</text><text x="128" y="78" fill="#ff6b9d" font-size="12">12 cm²</text></svg>`,
        opts: ["75 cm\\( ^2 \\)", "63 cm\\( ^2 \\)", "18 cm\\( ^2 \\)", "30 cm\\( ^2 \\)"],
        ans: 1,
        trick: "面積比 = 相似比的平方：\\( 2^2 : 5^2 = 4 : 25 \\)；最後要減去小三角形。",
        explain: "\\( AD : AB = 2 : 5 \\)，\\( \\triangle ADE \\sim \\triangle ABC \\)，面積比 \\( = 4 : 25 \\)。\\( \\triangle ABC = 12 \\times \\tfrac{25}{4} = 75 \\)。梯形 \\( DBCE = 75 - 12 = 63 \\) cm\\( ^2 \\)。"
    },
    {
        id: "geo16", topic: "geo", section: "B", diff: 3,
        q: "A regular \\( n \\)-sided polygon and a regular \\( 2n \\)-sided polygon are given. Each interior angle of the \\( 2n \\)-sided polygon is \\( 15^\\circ \\) greater than each interior angle of the \\( n \\)-sided polygon. Find the number of sides of the \\( 2n \\)-sided polygon.",
        opts: ["6", "12", "18", "24"],
        ans: 3,
        trick: "用外角較簡單：外角差也是 \\( 15^\\circ \\)；小心題目問的是 \\( 2n \\)，不是 \\( n \\)。",
        explain: "內角 \\( = 180^\\circ - \\dfrac{360^\\circ}{\\text{邊數}} \\)。差 \\( = \\dfrac{360^\\circ}{n} - \\dfrac{360^\\circ}{2n} = \\dfrac{180^\\circ}{n} = 15^\\circ \\)，\\( n = 12 \\)。故所求邊數 \\( 2n = 24 \\)。"
    }
);
