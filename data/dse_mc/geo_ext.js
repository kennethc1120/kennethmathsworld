// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：平面幾何、多邊形與圓性質
DSE_MC_BANK.push(
    {
        id: "geo17", topic: "geo", section: "A", diff: 1,
        q: "In the figure, \\( AB \\parallel CD \\). If \\( \\angle BEG = 42^\\circ \\) and \\( \\angle DFG = 56^\\circ \\), find \\( \\angle EGF \\).",
        svg: `<svg viewBox="0 0 300 200" width="300" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><line x1="40" y1="45" x2="260" y2="45" stroke="#56ccf2" stroke-width="2"/><line x1="40" y1="165" x2="260" y2="165" stroke="#56ccf2" stroke-width="2"/><polyline points="110,45 195,110 135,165" fill="none" stroke="#ffd166" stroke-width="2"/><text x="26" y="49" fill="#e2e8f0" font-size="14">A</text><text x="264" y="49" fill="#e2e8f0" font-size="14">B</text><text x="26" y="169" fill="#e2e8f0" font-size="14">C</text><text x="264" y="169" fill="#e2e8f0" font-size="14">D</text><text x="104" y="36" fill="#e2e8f0" font-size="14">E</text><text x="130" y="185" fill="#e2e8f0" font-size="14">F</text><text x="202" y="114" fill="#e2e8f0" font-size="14">G</text><text x="142" y="62" fill="#ff6b9d" font-size="12">42°</text><text x="164" y="158" fill="#ff6b9d" font-size="12">56°</text></svg>`,
        opts: ["\\( 98^\\circ \\)", "\\( 82^\\circ \\)", "\\( 112^\\circ \\)", "\\( 262^\\circ \\)"],
        ans: 0,
        trick: "過 \\( G \\) 作平行線，錯角相加即得 \\( \\angle EGF \\)。",
        explain: "過 \\( G \\) 作直線 \\( GH \\parallel AB \\)（\\( H \\) 在 \\( G \\) 的左方）。由內錯角相等，\\( \\angle EGH = 42^\\circ \\) 及 \\( \\angle FGH = 56^\\circ \\)，故 \\( \\angle EGF = 42^\\circ + 56^\\circ = 98^\\circ \\)。"
    },
    {
        id: "geo18", topic: "geo", section: "A", diff: 1,
        q: "If the difference between an interior angle and an exterior angle of a regular \\( n \\)-sided polygon is \\( 108^\\circ \\), find \\( n \\).",
        opts: ["5", "10", "8", "12"],
        ans: 1,
        trick: "內角 + 外角 = \\( 180^\\circ \\)，兩式相減秒求外角 \\( = (180^\\circ - 108^\\circ) \\div 2 \\)。",
        explain: "設每個外角為 \\( e \\)，則內角為 \\( 180^\\circ - e \\)。依題意 \\( (180^\\circ - e) - e = 108^\\circ \\)，\\( 2e = 72^\\circ \\)，\\( e = 36^\\circ \\)。邊數 \\( n = 360^\\circ \\div 36^\\circ = 10 \\)。"
    },
    {
        id: "geo19", topic: "geo", section: "A", diff: 1,
        q: "In the figure, \\( ABC \\) is a straight line and \\( BD = CD \\). If \\( \\angle ABD = 124^\\circ \\), find \\( \\angle BDC \\).",
        svg: `<svg viewBox="0 0 300 200" width="300" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><line x1="35" y1="155" x2="265" y2="155" stroke="#56ccf2" stroke-width="2"/><polyline points="110,155 180,51 250,155" fill="none" stroke="#ffd166" stroke-width="2"/><line x1="141" y1="100" x2="149" y2="106" stroke="#4ecca3" stroke-width="2"/><line x1="211" y1="106" x2="219" y2="100" stroke="#4ecca3" stroke-width="2"/><text x="26" y="172" fill="#e2e8f0" font-size="14">A</text><text x="104" y="174" fill="#e2e8f0" font-size="14">B</text><text x="246" y="174" fill="#e2e8f0" font-size="14">C</text><text x="175" y="42" fill="#e2e8f0" font-size="14">D</text><text x="72" y="146" fill="#ff6b9d" font-size="12">124°</text></svg>`,
        opts: ["\\( 56^\\circ \\)", "\\( 62^\\circ \\)", "\\( 68^\\circ \\)", "\\( 112^\\circ \\)"],
        ans: 2,
        trick: "先用鄰補角求 \\( \\angle CBD \\)，再用等腰三角形底角相等求頂角。",
        explain: "\\( \\angle CBD = 180^\\circ - 124^\\circ = 56^\\circ \\)。因 \\( BD = CD \\)，\\( \\angle BCD = \\angle CBD = 56^\\circ \\)。故 \\( \\angle BDC = 180^\\circ - 56^\\circ - 56^\\circ = 68^\\circ \\)。"
    },
    {
        id: "geo20", topic: "geo", section: "A", diff: 1,
        q: "Find the sum of the interior angles of a regular 14-sided polygon.",
        opts: ["\\( 1980^\\circ \\)", "\\( 2160^\\circ \\)", "\\( 2340^\\circ \\)", "\\( 2520^\\circ \\)"],
        ans: 1,
        trick: "多邊形內角和公式 \\( (n - 2) \\times 180^\\circ \\)。",
        explain: "內角和 \\( = (14 - 2) \\times 180^\\circ = 12 \\times 180^\\circ = 2160^\\circ \\)。"
    },
    {
        id: "geo21", topic: "geo", section: "A", diff: 1,
        q: "In the figure, \\( \\angle ABC = \\angle ACD = 90^\\circ \\). If \\( AB = 9 \\), \\( BC = 12 \\) and \\( AD = 25 \\), find \\( CD \\).",
        svg: `<svg viewBox="0 0 280 200" width="280" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><polygon points="45,105 45,165 125,165" fill="none" stroke="#56ccf2" stroke-width="2"/><polyline points="45,105 205,58 125,165" fill="none" stroke="#ffd166" stroke-width="2"/><polyline points="45,155 55,155 55,165" fill="none" stroke="#e2e8f0" stroke-width="1"/><polyline points="117,159 123,151 131,157" fill="none" stroke="#e2e8f0" stroke-width="1"/><text x="30" y="106" fill="#e2e8f0" font-size="14">A</text><text x="34" y="182" fill="#e2e8f0" font-size="14">B</text><text x="122" y="184" fill="#e2e8f0" font-size="14">C</text><text x="210" y="58" fill="#e2e8f0" font-size="14">D</text><text x="28" y="140" fill="#94a3b8" font-size="12">9</text><text x="80" y="180" fill="#94a3b8" font-size="12">12</text><text x="118" y="74" fill="#ff6b9d" font-size="12">25</text></svg>`,
        opts: ["15", "16", "20", "28"],
        ans: 2,
        trick: "兩個 \\( 3:4:5 \\) 畢氏三角形連環扣：\\( (9,12,15) \\) 接 \\( (15,20,25) \\)。",
        explain: "在 \\( \\triangle ABC \\) 中，\\( AC = \\sqrt{9^2 + 12^2} = 15 \\)。在 \\( \\triangle ACD \\) 中，\\( CD = \\sqrt{25^2 - 15^2} = \\sqrt{400} = 20 \\)。"
    },
    {
        id: "geo22", topic: "geo", section: "A", diff: 1, lockOrder: true,
        q: "For any rhombus \\( ABCD \\), which of the following must be true?<br>I. \\( AC = BD \\)<br>II. \\( AC \\perp BD \\)<br>III. \\( \\angle ABD = \\angle CBD \\)",
        opts: ["I only", "II only", "I and III only", "II and III only"],
        ans: 3,
        trick: "菱形的對角線互相垂直平分且平分內角，但只有正方形對角線才相等。",
        explain: "I 錯：一般菱形的兩條對角線不等長。II 對：菱形對角線互相垂直。III 對：菱形對角線平分對應內角。答案：II and III only。"
    },
    {
        id: "geo23", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( AB \\) is a diameter of the circle \\( ABCD \\). If \\( \\angle CAB = 34^\\circ \\) and \\( BC = CD \\), find \\( \\angle ACD \\).",
        svg: `<svg viewBox="0 0 300 205" width="300" height="205" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="150" cy="105" r="75" fill="none" stroke="#56ccf2" stroke-width="2"/><polygon points="75,105 225,105 178.1,35.5 96,52.9" fill="none" stroke="#ffd166" stroke-width="2"/><line x1="75" y1="105" x2="178.1" y2="35.5" stroke="#4ecca3" stroke-width="2"/><line x1="198" y1="68" x2="206" y2="73" stroke="#4ecca3" stroke-width="2"/><line x1="135" y1="39" x2="138" y2="49" stroke="#4ecca3" stroke-width="2"/><text x="58" y="109" fill="#e2e8f0" font-size="14">A</text><text x="230" y="109" fill="#e2e8f0" font-size="14">B</text><text x="178" y="28" fill="#e2e8f0" font-size="14">C</text><text x="80" y="52" fill="#e2e8f0" font-size="14">D</text><text x="104" y="100" fill="#ff6b9d" font-size="12">34°</text></svg>`,
        opts: ["\\( 22^\\circ \\)", "\\( 28^\\circ \\)", "\\( 34^\\circ \\)", "\\( 56^\\circ \\)"],
        ans: 0,
        trick: "半圓上的圓周角 \\( = 90^\\circ \\)，加上等弦對等圓周角，再用圓內接四邊形對角互補。",
        explain: "\\( AB \\) 為直徑，故 \\( \\angle ACB = 90^\\circ \\)，\\( \\angle ABC = 90^\\circ - 34^\\circ = 56^\\circ \\)。由圓內接四邊形對角互補，\\( \\angle ADC = 180^\\circ - 56^\\circ = 124^\\circ \\)。因 \\( BC = CD \\)，等弦對等角得 \\( \\angle CAD = \\angle CAB = 34^\\circ \\)。在 \\( \\triangle ACD \\) 中，\\( \\angle ACD = 180^\\circ - 124^\\circ - 34^\\circ = 22^\\circ \\)。"
    },
    {
        id: "geo24", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( O \\) is the centre of the circle and \\( M \\) is the mid-point of the chord \\( AB \\). \\( OM \\) is produced to meet the circle at \\( C \\). If \\( AB = 24 \\) and \\( MC = 8 \\), find the radius of the circle.",
        svg: `<svg viewBox="0 0 300 205" width="300" height="205" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="150" cy="100" r="78" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="78" y1="130" x2="222" y2="130" stroke="#ffd166" stroke-width="2"/><line x1="150" y1="100" x2="150" y2="178" stroke="#4ecca3" stroke-width="2"/><line x1="150" y1="100" x2="78" y2="130" stroke="#4ecca3" stroke-width="1.5" stroke-dasharray="4,3"/><circle cx="150" cy="100" r="2.5" fill="#e2e8f0"/><text x="145" y="92" fill="#e2e8f0" font-size="14">O</text><text x="62" y="135" fill="#e2e8f0" font-size="14">A</text><text x="226" y="135" fill="#e2e8f0" font-size="14">B</text><text x="155" y="124" fill="#e2e8f0" font-size="13">M</text><text x="145" y="195" fill="#e2e8f0" font-size="14">C</text><text x="108" y="146" fill="#94a3b8" font-size="12">24</text><text x="156" y="158" fill="#ff6b9d" font-size="12">8</text></svg>`,
        opts: ["10", "12", "13", "15"],
        ans: 2,
        trick: "\\( AM = 12 \\)，直接試常見畢氏三元數 \\( (5, 12, 13) \\)，檢查 \\( 13 - 5 = 8 \\) 即中！",
        explain: "因 \\( M \\) 為 \\( AB \\) 中點，\\( OM \\perp AB \\) 且 \\( AM = 12 \\)。設半徑為 \\( r \\)，則 \\( OM = r - 8 \\)。由畢氏定理，\\( r^2 = 12^2 + (r - 8)^2 = 144 + r^2 - 16r + 64 \\)，解得 \\( 16r = 208 \\)，\\( r = 13 \\)。"
    },
    {
        id: "geo25", topic: "geo", section: "A", diff: 2, lockOrder: true,
        q: "Each interior angle of a regular polygon is \\( 140^\\circ \\). Which of the following are true?<br>I. The number of sides of the polygon is 9.<br>II. The number of axes of reflectional symmetry of the polygon is 9.<br>III. The order of rotational symmetry of the polygon is 18.",
        opts: ["I only", "I and II only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "正 \\( n \\) 邊形有 \\( n \\) 條反射對稱軸，旋轉對稱重數亦是 \\( n \\)。",
        explain: "外角 \\( = 180^\\circ - 140^\\circ = 40^\\circ \\)，邊數 \\( n = 360^\\circ \\div 40^\\circ = 9 \\)（I 正確）。正九邊形有 9 條對稱軸（II 正確），旋轉對稱重數為 9 而非 18（III 錯誤）。答案：I and II only。"
    },
    {
        id: "geo26", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( PA \\) and \\( PB \\) are tangents to the circle centred at \\( O \\) at \\( A \\) and \\( B \\) respectively. If \\( \\angle APB = 52^\\circ \\), find \\( \\angle OAB \\).",
        svg: `<svg viewBox="0 0 280 205" width="280" height="205" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="95" cy="105" r="58" fill="none" stroke="#56ccf2" stroke-width="2"/><polyline points="120.4,52.9 227.3,105 120.4,157.1" fill="none" stroke="#ffd166" stroke-width="2"/><polyline points="120.4,52.9 95,105 120.4,157.1 120.4,52.9" fill="none" stroke="#4ecca3" stroke-width="2"/><circle cx="95" cy="105" r="2.5" fill="#e2e8f0"/><text x="78" y="109" fill="#e2e8f0" font-size="14">O</text><text x="116" y="42" fill="#e2e8f0" font-size="14">A</text><text x="116" y="176" fill="#e2e8f0" font-size="14">B</text><text x="234" y="109" fill="#e2e8f0" font-size="14">P</text><text x="184" y="109" fill="#ff6b9d" font-size="12">52°</text></svg>`,
        opts: ["\\( 26^\\circ \\)", "\\( 38^\\circ \\)", "\\( 52^\\circ \\)", "\\( 64^\\circ \\)"],
        ans: 0,
        trick: "雙切線性質：\\( \\angle OAB = \\tfrac{1}{2}\\angle APB \\)。",
        explain: "\\( \\angle OAP = \\angle OBP = 90^\\circ \\)，故 \\( \\angle AOB = 180^\\circ - 52^\\circ = 128^\\circ \\)。在等腰 \\( \\triangle OAB \\) 中，\\( \\angle OAB = \\dfrac{180^\\circ - 128^\\circ}{2} = 26^\\circ \\)。"
    },
    {
        id: "geo27", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( ABCD \\) is a parallelogram. \\( E \\) is a point on \\( AD \\) such that \\( AE : ED = 2 : 3 \\). \\( BE \\) and \\( AC \\) intersect at \\( F \\). If the area of \\( \\triangle AEF \\) is \\( 12\\text{ cm}^2 \\), find the area of \\( \\triangle CBF \\).",
        svg: `<svg viewBox="0 0 280 200" width="280" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><polygon points="70,45 240,45 210,165 40,165" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="70" y1="45" x2="210" y2="165" stroke="#ffd166" stroke-width="2"/><line x1="40" y1="165" x2="138" y2="45" stroke="#4ecca3" stroke-width="2"/><text x="64" y="36" fill="#e2e8f0" font-size="14">A</text><text x="26" y="182" fill="#e2e8f0" font-size="14">B</text><text x="214" y="182" fill="#e2e8f0" font-size="14">C</text><text x="244" y="42" fill="#e2e8f0" font-size="14">D</text><text x="134" y="36" fill="#e2e8f0" font-size="14">E</text><text x="115" y="84" fill="#e2e8f0" font-size="13">F</text></svg>`,
        opts: ["\\( 27\\text{ cm}^2 \\)", "\\( 30\\text{ cm}^2 \\)", "\\( 48\\text{ cm}^2 \\)", "\\( 75\\text{ cm}^2 \\)"],
        ans: 3,
        trick: "沙漏相似 \\( AE : BC = 2 : 5 \\)，面積比要平方成 \\( 4 : 25 \\)。",
        explain: "因 \\( AD \\parallel BC \\)，\\( \\triangle AEF \\sim \\triangle CBF \\)。\\( \\dfrac{AE}{BC} = \\dfrac{AE}{AD} = \\dfrac{2}{2+3} = \\dfrac{2}{5} \\)，故面積比 \\( = \\left(\\dfrac{2}{5}\\right)^2 = \\dfrac{4}{25} \\)。因此 \\( \\triangle CBF \\) 面積 \\( = 12 \\times \\dfrac{25}{4} = 75\\text{ cm}^2 \\)。"
    },
    {
        id: "geo28", topic: "geo", section: "A", diff: 2,
        q: "The lengths of two sides of a triangle are \\( 7\\text{ cm} \\) and \\( 13\\text{ cm} \\). If the length of the third side is an integer \\( x\\text{ cm} \\), how many possible values of \\( x \\) are there?",
        opts: ["12", "13", "14", "15"],
        ans: 1,
        trick: "三角形不等式：兩邊之差 \\( < x < \\) 兩邊之和，即 \\( 6 < x < 20 \\)，共 \\( 19 - 7 + 1 \\) 個整數。",
        explain: "由三角形不等式，\\( 13 - 7 < x < 13 + 7 \\)，即 \\( 6 < x < 20 \\)。整數 \\( x \\) 可由 7 至 19，共有 \\( 19 - 7 + 1 = 13 \\) 個可能值。"
    },
    {
        id: "geo29", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( O \\) is the centre of the circle \\( ABCD \\). If \\( AB \\parallel OC \\) and \\( \\angle OAB = 32^\\circ \\), find \\( \\angle ADC \\).",
        svg: `<svg viewBox="0 0 300 205" width="300" height="205" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="150" cy="105" r="75" fill="none" stroke="#56ccf2" stroke-width="2"/><polygon points="75,105 182.9,37.6 213.6,65.3 124.3,175.5" fill="none" stroke="#ffd166" stroke-width="2"/><polyline points="75,105 150,105 182.9,37.6" fill="none" stroke="#4ecca3" stroke-width="1.5"/><line x1="150" y1="105" x2="213.6" y2="65.3" stroke="#4ecca3" stroke-width="2"/><circle cx="150" cy="105" r="2.5" fill="#e2e8f0"/><text x="148" y="122" fill="#e2e8f0" font-size="14">O</text><text x="58" y="109" fill="#e2e8f0" font-size="14">A</text><text x="184" y="30" fill="#e2e8f0" font-size="14">B</text><text x="218" y="68" fill="#e2e8f0" font-size="14">C</text><text x="114" y="194" fill="#e2e8f0" font-size="14">D</text><text x="102" y="99" fill="#ff6b9d" font-size="11">32°</text></svg>`,
        opts: ["\\( 58^\\circ \\)", "\\( 64^\\circ \\)", "\\( 74^\\circ \\)", "\\( 106^\\circ \\)"],
        ans: 2,
        trick: "先由 \\( OA = OB \\) 求 \\( \\angle AOB \\)，再用平行線求 \\( \\angle BOC \\)，最後圓心角除 2。",
        explain: "因 \\( OA = OB \\)，\\( \\angle OBA = \\angle OAB = 32^\\circ \\)，故 \\( \\angle AOB = 180^\\circ - 64^\\circ = 116^\\circ \\)。又因 \\( AB \\parallel OC \\)，\\( \\angle BOC = \\angle OBA = 32^\\circ \\)（內錯角）。於是 \\( \\angle AOC = 116^\\circ + 32^\\circ = 148^\\circ \\)，所以 \\( \\angle ADC = \\tfrac{1}{2} \\times 148^\\circ = 74^\\circ \\)。"
    },
    {
        id: "geo30", topic: "geo", section: "A", diff: 2,
        q: "The perimeters of two similar pentagons are \\( 24\\text{ cm} \\) and \\( 36\\text{ cm} \\) respectively. If the area of the smaller pentagon is \\( 60\\text{ cm}^2 \\), find the area of the larger pentagon.",
        opts: ["\\( 135\\text{ cm}^2 \\)", "\\( 90\\text{ cm}^2 \\)", "\\( 120\\text{ cm}^2 \\)", "\\( 180\\text{ cm}^2 \\)"],
        ans: 0,
        trick: "周界比 \\( 2:3 \\implies \\) 面積比 \\( 4:9 \\)。",
        explain: "長度比 \\( = 24 : 36 = 2 : 3 \\)，故面積比 \\( = 2^2 : 3^2 = 4 : 9 \\)。較大五邊形面積 \\( = 60 \\times \\dfrac{9}{4} = 135\\text{ cm}^2 \\)。"
    },
    {
        id: "geo31", topic: "geo", section: "A", diff: 2,
        q: "In the figure, \\( ABCD \\) is a cyclic quadrilateral and \\( AB \\) is produced to \\( E \\). If \\( BC = BD \\), \\( \\angle CBE = 76^\\circ \\) and \\( \\angle ADB = 30^\\circ \\), find \\( \\angle BAD \\).",
        svg: `<svg viewBox="0 0 280 205" width="280" height="205" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="140" cy="95" r="65" fill="none" stroke="#56ccf2" stroke-width="2"/><polygon points="90.2,53.2 117.8,156.1 201.1,117.2 181.8,45.2" fill="none" stroke="#ffd166" stroke-width="2"/><line x1="117.8" y1="156.1" x2="128" y2="194" stroke="#ffd166" stroke-width="2"/><line x1="117.8" y1="156.1" x2="181.8" y2="45.2" stroke="#4ecca3" stroke-width="2"/><text x="74" y="52" fill="#e2e8f0" font-size="14">A</text><text x="100" y="168" fill="#e2e8f0" font-size="14">B</text><text x="206" y="122" fill="#e2e8f0" font-size="14">C</text><text x="184" y="40" fill="#e2e8f0" font-size="14">D</text><text x="132" y="198" fill="#e2e8f0" font-size="14">E</text><text x="132" y="172" fill="#ff6b9d" font-size="11">76°</text><text x="150" y="68" fill="#4ecca3" font-size="11">30°</text></svg>`,
        opts: ["\\( 46^\\circ \\)", "\\( 88^\\circ \\)", "\\( 104^\\circ \\)", "\\( 134^\\circ \\)"],
        ans: 3,
        trick: "外角 \\( \\angle CBE = \\angle ADC = 76^\\circ \\)，減去 \\( 30^\\circ \\) 得 \\( \\angle BDC \\)，注意 \\( BC = BD \\) 的對角是 \\( \\angle BDC = \\angle BCD \\)。",
        explain: "由圓內接四邊形外角性質，\\( \\angle ADC = \\angle CBE = 76^\\circ \\)，故 \\( \\angle BDC = 76^\\circ - 30^\\circ = 46^\\circ \\)。因 \\( BC = BD \\)，\\( \\angle BCD = \\angle BDC = 46^\\circ \\)。再由對角互補，\\( \\angle BAD = 180^\\circ - 46^\\circ = 134^\\circ \\)。"
    },
    {
        id: "geo32", topic: "geo", section: "A", diff: 2,
        q: "In a trapezium \\( ABCD \\) with \\( AD \\parallel BC \\), \\( E \\) and \\( F \\) are the mid-points of \\( AB \\) and \\( CD \\) respectively. If \\( EF = 15\\text{ cm} \\) and \\( BC - AD = 8\\text{ cm} \\), find \\( BC \\).",
        opts: ["11 cm", "19 cm", "15 cm", "23 cm"],
        ans: 1,
        trick: "梯形中位線 \\( EF = \\dfrac{AD + BC}{2} \\)，聯立 \\( BC - AD = 8 \\) 即解。",
        explain: "梯形兩腰中點連線長度 \\( EF = \\dfrac{AD + BC}{2} = 15 \\)，即 \\( AD + BC = 30 \\)。聯立 \\( BC - AD = 8 \\)，兩式相加得 \\( 2BC = 38 \\)，故 \\( BC = 19\\text{ cm} \\)。"
    },
    {
        id: "geo33", topic: "geo", section: "B", diff: 3,
        q: "In the figure, \\( TA \\) is a tangent to the circle \\( ABC \\) at \\( A \\), and \\( TBC \\) is a straight line. If \\( BC = AC \\) and \\( \\angle ATC = 36^\\circ \\), find \\( \\angle BAC \\).",
        svg: `<svg viewBox="0 0 280 200" width="280" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="145" cy="102.2" r="57.8" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="35" y1="160" x2="180" y2="160" stroke="#ffd166" stroke-width="2"/><line x1="35" y1="160" x2="178.9" y2="55.4" stroke="#ffd166" stroke-width="2"/><polyline points="145,160 90,120 178.9,55.4 145,160" fill="none" stroke="#4ecca3" stroke-width="2"/><text x="22" y="166" fill="#e2e8f0" font-size="14">T</text><text x="142" y="178" fill="#e2e8f0" font-size="14">A</text><text x="74" y="116" fill="#e2e8f0" font-size="14">B</text><text x="184" y="54" fill="#e2e8f0" font-size="14">C</text><text x="64" y="154" fill="#ff6b9d" font-size="12">36°</text></svg>`,
        opts: ["\\( 36^\\circ \\)", "\\( 54^\\circ \\)", "\\( 72^\\circ \\)", "\\( 108^\\circ \\)"],
        ans: 2,
        trick: "設 \\( \\angle TAB = x \\)，用弦切角及外角列一條一元一次方程即解。",
        explain: "設 \\( \\angle TAB = x \\)。由弦切角定理，\\( \\angle ACB = x \\)。因 \\( BC = AC \\)，\\( \\angle BAC = \\angle ABC = \\dfrac{180^\\circ - x}{2} \\)。在 \\( \\triangle TAB \\) 中，外角 \\( \\angle ABC = 36^\\circ + x \\)，故 \\( \\dfrac{180^\\circ - x}{2} = 36^\\circ + x \\)，解得 \\( x = 36^\\circ \\)，因此 \\( \\angle BAC = 72^\\circ \\)。"
    },
    {
        id: "geo34", topic: "geo", section: "B", diff: 3,
        q: "In \\( \\triangle ABC \\), \\( AB = AC = 10 \\) and \\( BC = 12 \\). Let \\( G \\) and \\( H \\) be the centroid and the orthocentre of \\( \\triangle ABC \\) respectively. Find the distance \\( GH \\).",
        opts: ["\\( \\dfrac{11}{12} \\)", "\\( \\dfrac{7}{4} \\)", "\\( \\dfrac{11}{6} \\)", "\\( \\dfrac{8}{3} \\)"],
        ans: 2,
        trick: "將三角形放進坐標系：\\( B(-6,0), C(6,0), A(0,8) \\)，重心與垂心都在 \\( y \\) 軸上，秒計兩者 \\( y \\) 坐標！",
        explain: "置 \\( B(-6,0) \\)、\\( C(6,0) \\)，由畢氏定理得高為 \\( \\sqrt{10^2 - 6^2} = 8 \\)，故 \\( A(0,8) \\)。重心 \\( G = \\left(0, \\dfrac{8}{3}\\right) \\)。設垂心 \\( H(0, h) \\)，因 \\( BH \\perp AC \\)，斜率積 \\( \\dfrac{h}{6} \\cdot \\left(-\\dfrac{8}{6}\\right) = -1 \\)，得 \\( h = \\dfrac{9}{2} \\)。故 \\( GH = \\dfrac{9}{2} - \\dfrac{8}{3} = \\dfrac{11}{6} \\)。"
    },
    {
        id: "geo35", topic: "geo", section: "B", diff: 3,
        q: "In the figure, chords \\( AB \\) and \\( CD \\) of a circle intersect at \\( E \\). It is given that \\( AE = 6 \\), \\( EB = 8 \\) and \\( CD = 16 \\). If \\( CE < ED \\), find \\( CE \\).",
        svg: `<svg viewBox="0 0 280 200" width="280" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="140" cy="100" r="75" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="70" y1="74" x2="208" y2="132" stroke="#ffd166" stroke-width="2"/><line x1="158" y1="27" x2="94" y2="159" stroke="#4ecca3" stroke-width="2"/><text x="54" y="72" fill="#e2e8f0" font-size="14">A</text><text x="212" y="138" fill="#e2e8f0" font-size="14">B</text><text x="158" y="20" fill="#e2e8f0" font-size="14">C</text><text x="80" y="174" fill="#e2e8f0" font-size="14">D</text><text x="132" y="92" fill="#e2e8f0" font-size="13">E</text><text x="98" y="80" fill="#ff6b9d" font-size="12">6</text><text x="166" y="110" fill="#ff6b9d" font-size="12">8</text></svg>`,
        opts: ["4", "6", "8", "12"],
        ans: 0,
        trick: "相交弦定理：\\( CE \\cdot ED = AE \\cdot EB = 48 \\)，加上 \\( CE + ED = 16 \\)，一眼看出 4 和 12。",
        explain: "由相交弦定理，\\( CE \\cdot ED = AE \\cdot EB = 6 \\times 8 = 48 \\)。設 \\( CE = x \\)，則 \\( x(16 - x) = 48 \\)，即 \\( x^2 - 16x + 48 = 0 \\)，解得 \\( x = 4 \\) 或 \\( 12 \\)。因 \\( CE < ED \\)，故 \\( CE = 4 \\)。"
    },
    {
        id: "geo36", topic: "geo", section: "B", diff: 3,
        q: "In the figure, two circles with centres \\( O_1 \\) and \\( O_2 \\) touch each other externally at \\( T \\). \\( PQ \\) is a common external tangent to the two circles at \\( P \\) and \\( Q \\) respectively. If the radii of the two circles are \\( 18\\text{ cm} \\) and \\( 8\\text{ cm} \\), find \\( PQ \\).",
        svg: `<svg viewBox="0 0 280 200" width="280" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="105" cy="109" r="54" fill="none" stroke="#56ccf2" stroke-width="2"/><circle cx="177" cy="79" r="24" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="70" y1="55" x2="215" y2="55" stroke="#ffd166" stroke-width="2"/><line x1="105" y1="55" x2="105" y2="109" stroke="#4ecca3" stroke-width="1.5"/><line x1="177" y1="55" x2="177" y2="79" stroke="#4ecca3" stroke-width="1.5"/><line x1="105" y1="109" x2="177" y2="79" stroke="#4ecca3" stroke-width="1.5"/><circle cx="105" cy="109" r="2.5" fill="#e2e8f0"/><circle cx="177" cy="79" r="2.5" fill="#e2e8f0"/><text x="96" y="126" fill="#e2e8f0" font-size="13">O₁</text><text x="174" y="96" fill="#e2e8f0" font-size="13">O₂</text><text x="100" y="48" fill="#e2e8f0" font-size="14">P</text><text x="172" y="48" fill="#e2e8f0" font-size="14">Q</text><text x="148" y="84" fill="#e2e8f0" font-size="13">T</text><text x="84" y="86" fill="#94a3b8" font-size="11">18</text><text x="182" y="72" fill="#94a3b8" font-size="11">8</text></svg>`,
        opts: ["20 cm", "22 cm", "26 cm", "24 cm"],
        ans: 3,
        trick: "外公切線公式：\\( PQ = 2\\sqrt{r_1 r_2} = 2\\sqrt{18 \\times 8} = 2\\sqrt{144} = 24 \\)。",
        explain: "連心線 \\( O_1O_2 = 18 + 8 = 26\\text{ cm} \\)。過 \\( O_2 \\) 作 \\( O_1P \\) 的垂線，兩半徑之差 \\( = 18 - 8 = 10\\text{ cm} \\)。由畢氏定理，\\( PQ = \\sqrt{26^2 - 10^2} = \\sqrt{576} = 24\\text{ cm} \\)。"
    },
    {
        id: "geo37", topic: "geo", section: "B", diff: 3,
        q: "The lengths of the three sides of a triangle are \\( 13\\text{ cm} \\), \\( 14\\text{ cm} \\) and \\( 15\\text{ cm} \\). Find the radius of the inscribed circle of the triangle.",
        opts: ["3 cm", "4 cm", "5 cm", "6 cm"],
        ans: 1,
        trick: "13-14-15 三角形面積固定是 84，半周界 \\( s = 21 \\)，內切圓半徑 \\( r = \\text{面積} \\div s = 4 \\)。",
        explain: "半周界 \\( s = \\dfrac{13 + 14 + 15}{2} = 21\\text{ cm} \\)。由希羅公式，面積 \\( = \\sqrt{21 \\times 8 \\times 7 \\times 6} = 84\\text{ cm}^2 \\)。內切圓半徑 \\( r = \\dfrac{\\text{面積}}{s} = \\dfrac{84}{21} = 4\\text{ cm} \\)。"
    },
    {
        id: "geo38", topic: "geo", section: "B", diff: 3,
        q: "In the figure, \\( O \\) is the centre of the circle \\( ABC \\). \\( AD \\) is the tangent to the circle at \\( A \\), and \\( BCD \\) is a straight line. If \\( \\angle BAC = 52^\\circ \\) and \\( \\angle ADC = 36^\\circ \\), find \\( \\angle AOC \\).",
        svg: `<svg viewBox="0 0 280 200" width="280" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="105" cy="100" r="62" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="75" y1="162" x2="255" y2="162" stroke="#ffd166" stroke-width="2"/><line x1="61.2" y1="56.2" x2="245" y2="162" stroke="#ffd166" stroke-width="2"/><polyline points="61.2,56.2 105,162 164.9,116" fill="none" stroke="#4ecca3" stroke-width="2"/><polyline points="105,162 105,100 164.9,116" fill="none" stroke="#4ecca3" stroke-width="1.5" stroke-dasharray="4,3"/><circle cx="105" cy="100" r="2.5" fill="#e2e8f0"/><text x="92" y="96" fill="#e2e8f0" font-size="14">O</text><text x="100" y="180" fill="#e2e8f0" font-size="14">A</text><text x="46" y="54" fill="#e2e8f0" font-size="14">B</text><text x="168" y="114" fill="#e2e8f0" font-size="14">C</text><text x="246" y="178" fill="#e2e8f0" font-size="14">D</text><text x="104" y="138" fill="#ff6b9d" font-size="11">52°</text><text x="206" y="156" fill="#ff6b9d" font-size="11">36°</text></svg>`,
        opts: ["\\( 92^\\circ \\)", "\\( 46^\\circ \\)", "\\( 88^\\circ \\)", "\\( 104^\\circ \\)"],
        ans: 0,
        trick: "設 \\( \\angle ABC = x \\)，則弦切角 \\( \\angle CAD = x \\)，在 \\( \\triangle ABD \\) 內角和即求 \\( 2x = \\angle AOC \\)。",
        explain: "設 \\( \\angle ABC = x \\)。由弦切角定理，\\( \\angle CAD = \\angle ABC = x \\)。在 \\( \\triangle ABD \\) 中，\\( x + (52^\\circ + x) + 36^\\circ = 180^\\circ \\)，故 \\( 2x = 92^\\circ \\)。由圓心角是圓周角的兩倍，\\( \\angle AOC = 2\\angle ABC = 2x = 92^\\circ \\)。"
    },
    {
        id: "geo39", topic: "geo", section: "B", diff: 3, lockOrder: true,
        q: "In a convex quadrilateral \\( ABCD \\), the diagonals \\( AC \\) and \\( BD \\) intersect at \\( E \\). Which of the following conditions MUST imply that \\( A \\), \\( B \\), \\( C \\) and \\( D \\) are concyclic?<br>I. \\( \\angle BAC = \\angle BDC \\)<br>II. \\( \\angle ABC + \\angle ADC = 180^\\circ \\)<br>III. \\( AB \\parallel CD \\) and \\( AB = CD \\)",
        opts: ["I only", "III only", "II and III only", "I and II only"],
        ans: 3,
        trick: "III 只代表 \\( ABCD \\) 是平行四邊形，非長方形時並不共圓。",
        explain: "I 對：同弓形內的圓周角相等的逆定理。II 對：對角互補的四邊形共圓。III 錯：一組對邊平行且相等只證明 \\( ABCD \\) 是平行四邊形，一般平行四邊形並不共圓。答案：I and II only。"
    },
    {
        id: "geo40", topic: "geo", section: "B", diff: 3,
        q: "In the figure, \\( D \\) is a point on \\( BC \\) such that \\( BD : DC = 3 : 2 \\), and \\( E \\) is a point on \\( AD \\) such that \\( AE : ED = 1 : 2 \\). If the area of \\( \\triangle ABE \\) is \\( 9\\text{ cm}^2 \\), find the area of \\( \\triangle ABC \\).",
        svg: `<svg viewBox="0 0 280 200" width="280" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><polygon points="135,35 45,170 255,170" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="135" y1="35" x2="171" y2="170" stroke="#ffd166" stroke-width="2"/><line x1="45" y1="170" x2="147" y2="80" stroke="#4ecca3" stroke-width="2"/><text x="130" y="26" fill="#e2e8f0" font-size="14">A</text><text x="28" y="182" fill="#e2e8f0" font-size="14">B</text><text x="258" y="182" fill="#e2e8f0" font-size="14">C</text><text x="166" y="188" fill="#e2e8f0" font-size="14">D</text><text x="152" y="84" fill="#e2e8f0" font-size="14">E</text></svg>`,
        opts: ["\\( 27\\text{ cm}^2 \\)", "\\( 36\\text{ cm}^2 \\)", "\\( 45\\text{ cm}^2 \\)", "\\( 54\\text{ cm}^2 \\)"],
        ans: 2,
        trick: "同高三角形面積比 = 底邊比：先由 \\( AE:AD = 1:3 \\) 得 \\( \\triangle ABD = 27 \\)，再乘 \\( \\dfrac{5}{3} \\)。",
        explain: "因 \\( AE : ED = 1 : 2 \\)，\\( \\triangle ABD \\) 面積 \\( = 3 \\times 9 = 27\\text{ cm}^2 \\)。又因 \\( BD : DC = 3 : 2 \\)，\\( \\triangle ABC \\) 面積 \\( = 27 \\times \\dfrac{3+2}{3} = 45\\text{ cm}^2 \\)。"
    },
    {
        id: "geo41", topic: "geo", section: "B", diff: 3,
        q: "In an acute-angled triangle \\( \\triangle ABC \\), \\( AB = 10 \\), \\( AC = 17 \\) and the altitude from \\( A \\) to \\( BC \\) has length 8. Find the radius of the circumcircle of \\( \\triangle ABC \\).",
        opts: ["\\( \\dfrac{17}{2} \\)", "10", "\\( \\dfrac{85}{4} \\)", "\\( \\dfrac{85}{8} \\)"],
        ans: 3,
        trick: "外接圓直徑公式 \\( 2R = \\dfrac{AB}{\\sin C} = \\dfrac{10}{8/17} = \\dfrac{85}{4} \\)，再除 2。",
        explain: "設高為 \\( AD = 8 \\)。在直角 \\( \\triangle ABD \\) 及 \\( \\triangle ACD \\) 中，\\( BD = \\sqrt{10^2 - 8^2} = 6 \\)，\\( DC = \\sqrt{17^2 - 8^2} = 15 \\)，故 \\( BC = 21 \\)，面積 \\( = \\tfrac{1}{2}(21)(8) = 84 \\)。由外接圓半徑公式 \\( R = \\dfrac{abc}{4 \\times \\text{面積}} = \\dfrac{10 \\times 17 \\times 21}{4 \\times 84} = \\dfrac{85}{8} \\)。"
    },
    {
        id: "geo42", topic: "geo", section: "B", diff: 3,
        q: "In the figure, \\( AD \\) is the angle bisector of \\( \\angle BAC \\) in \\( \\triangle ABC \\), where \\( D \\) lies on \\( BC \\). If \\( AB = 12 \\), \\( AC = 18 \\) and \\( BC = 20 \\), find \\( BD \\).",
        svg: `<svg viewBox="0 0 280 200" width="280" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><polygon points="115,35 45,170 255,170" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="115" y1="35" x2="129" y2="170" stroke="#ffd166" stroke-width="2"/><text x="110" y="26" fill="#e2e8f0" font-size="14">A</text><text x="28" y="182" fill="#e2e8f0" font-size="14">B</text><text x="258" y="182" fill="#e2e8f0" font-size="14">C</text><text x="124" y="188" fill="#e2e8f0" font-size="14">D</text><text x="64" y="100" fill="#94a3b8" font-size="12">12</text><text x="192" y="100" fill="#94a3b8" font-size="12">18</text><text x="152" y="190" fill="#ff6b9d" font-size="12">20</text></svg>`,
        opts: ["6", "8", "10", "12"],
        ans: 1,
        trick: "角平分線定理：\\( BD : DC = AB : AC = 2 : 3 \\)。",
        explain: "由角平分線定理，\\( \\dfrac{BD}{DC} = \\dfrac{AB}{AC} = \\dfrac{12}{18} = \\dfrac{2}{3} \\)。故 \\( BD = 20 \\times \\dfrac{2}{2+3} = 8 \\)。"
    },
    {
        id: "geo43", topic: "geo", section: "B", diff: 4,
        q: "In the figure, \\( PT \\) is a tangent to the circle \\( ATBC \\) at \\( T \\), and \\( PAB \\) is a straight line. \\( TC \\) bisects \\( \\angle ATB \\) and intersects \\( AB \\) at \\( D \\). If \\( PA = 4 \\) and \\( AB = 12 \\), find \\( PD \\).",
        svg: `<svg viewBox="0 0 290 200" width="290" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="161" cy="94.9" r="75.1" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="55" y1="170" x2="185" y2="170" stroke="#ffd166" stroke-width="2"/><line x1="55" y1="170" x2="234.5" y2="79.9" stroke="#ffd166" stroke-width="2"/><polyline points="107.4,147.5 161,170 234.5,79.9" fill="none" stroke="#4ecca3" stroke-width="2"/><line x1="161" y1="170" x2="125.7" y2="28.6" stroke="#ff6b9d" stroke-width="2"/><text x="38" y="176" fill="#e2e8f0" font-size="14">P</text><text x="158" y="188" fill="#e2e8f0" font-size="14">T</text><text x="98" y="140" fill="#e2e8f0" font-size="14">A</text><text x="240" y="80" fill="#e2e8f0" font-size="14">B</text><text x="116" y="22" fill="#e2e8f0" font-size="14">C</text><text x="150" y="118" fill="#e2e8f0" font-size="13">D</text><text x="72" y="152" fill="#94a3b8" font-size="11">4</text><text x="172" y="102" fill="#94a3b8" font-size="11">12</text></svg>`,
        opts: ["8", "6", "10", "12"],
        ans: 0,
        trick: "神級秒殺：\\( \\angle PTD = \\angle PDT \\implies PD = PT \\)，再用切割線定理 \\( PT^2 = PA \\cdot PB = 4 \\times 16 = 64 \\)！",
        explain: "由弦切角定理，\\( \\angle PTA = \\angle PBT \\)。因 \\( TC \\) 平分 \\( \\angle ATB \\)，有 \\( \\angle ATD = \\angle BTD \\)。故 \\( \\angle PTD = \\angle PTA + \\angle ATD = \\angle DBT + \\angle BTD = \\angle PDT \\)（外角），因此 \\( PD = PT \\)。由切割線定理（或 \\( \\triangle PTA \\sim \\triangle PBT \\)），\\( PT^2 = PA \\cdot PB = 4 \\times (4 + 12) = 64 \\)，故 \\( PD = PT = 8 \\)。"
    },
    {
        id: "geo44", topic: "geo", section: "B", diff: 4,
        q: "In \\( \\triangle ABC \\), \\( I \\) is the incentre and \\( O \\) is the circumcentre, where \\( O \\) lies inside \\( \\triangle ABC \\). If \\( \\angle BIC = 118^\\circ \\) and \\( \\angle OAC = 24^\\circ \\), find \\( \\angle ABO \\).",
        opts: ["\\( 24^\\circ \\)", "\\( 28^\\circ \\)", "\\( 32^\\circ \\)", "\\( 34^\\circ \\)"],
        ans: 2,
        trick: "內心公式 \\( \\angle BIC = 90^\\circ + \\tfrac{1}{2}\\angle A \\) 先求 \\( \\angle A \\)，再由外心等腰性質得 \\( \\angle ABO = \\angle BAO \\)。",
        explain: "因 \\( I \\) 為內心，\\( \\angle BIC = 90^\\circ + \\tfrac{1}{2}\\angle BAC \\)，故 \\( 118^\\circ = 90^\\circ + \\tfrac{1}{2}\\angle BAC \\)，得 \\( \\angle BAC = 56^\\circ \\)。因 \\( O \\) 在 \\( \\triangle ABC \\) 內，\\( \\angle BAO = \\angle BAC - \\angle OAC = 56^\\circ - 24^\\circ = 32^\\circ \\)。又 \\( OA = OB \\)（外心半徑），故 \\( \\angle ABO = \\angle BAO = 32^\\circ \\)。"
    },
    {
        id: "geo45", topic: "geo", section: "B", diff: 4,
        q: "In the figure, \\( ABCD \\) is a cyclic quadrilateral. \\( BA \\) produced and \\( CD \\) produced meet at \\( P \\). If \\( PA = 8 \\), \\( AB = 4 \\), \\( CD = 10 \\) and the area of \\( ABCD \\) is \\( 45\\text{ cm}^2 \\), find the area of \\( \\triangle PAD \\).",
        svg: `<svg viewBox="0 0 280 200" width="280" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="171.5" cy="136.3" r="61" fill="none" stroke="#56ccf2" stroke-width="2"/><polyline points="177,75.5 40,120 227.8,159.9" fill="none" stroke="#ffd166" stroke-width="2"/><line x1="131.3" y1="90.3" x2="110.4" y2="135" stroke="#4ecca3" stroke-width="2"/><line x1="177" y1="75.5" x2="227.8" y2="159.9" stroke="#4ecca3" stroke-width="2"/><text x="24" y="124" fill="#e2e8f0" font-size="14">P</text><text x="122" y="84" fill="#e2e8f0" font-size="14">A</text><text x="176" y="68" fill="#e2e8f0" font-size="14">B</text><text x="232" y="168" fill="#e2e8f0" font-size="14">C</text><text x="102" y="152" fill="#e2e8f0" font-size="14">D</text><text x="76" y="100" fill="#94a3b8" font-size="11">8</text><text x="148" y="76" fill="#94a3b8" font-size="11">4</text><text x="166" y="158" fill="#94a3b8" font-size="11">10</text></svg>`,
        opts: ["\\( 12\\text{ cm}^2 \\)", "\\( 15\\text{ cm}^2 \\)", "\\( 18\\text{ cm}^2 \\)", "\\( 20\\text{ cm}^2 \\)"],
        ans: 1,
        trick: "先由 \\( PA \\cdot PB = PD \\cdot PC \\) 求 \\( PD = 6 \\)，再用 \\( \\triangle PAD \\sim \\triangle PCB \\) 相似比 \\( 1:2 \\implies \\) 面積比 \\( 1:4 \\)。",
        explain: "由圓冪定理，\\( PA \\cdot PB = PD \\cdot PC \\)，即 \\( 8 \\times 12 = PD(PD + 10) \\)，解得 \\( PD = 6 \\)（捨去負根）。因 \\( ABCD \\) 共圓，\\( \\angle PAD = \\angle PCB \\) 及 \\( \\angle P = \\angle P \\)，故 \\( \\triangle PAD \\sim \\triangle PCB \\)，相似比為 \\( \\dfrac{PD}{PB} = \\dfrac{6}{12} = \\dfrac{1}{2} \\)，面積比為 \\( 1 : 4 \\)。因此四邊形 \\( ABCD \\) 面積 \\( = 3 \\times \\text{Area}(\\triangle PAD) \\)，故 \\( \\text{Area}(\\triangle PAD) = \\dfrac{45}{3} = 15\\text{ cm}^2 \\)。"
    },
    {
        id: "geo46", topic: "geo", section: "B", diff: 4,
        q: "In the figure, \\( AB \\) is a diameter of the circle centred at \\( O \\) with radius \\( 10 \\). \\( C \\) is a point on the circle such that \\( AC = 12 \\). The tangents to the circle at \\( B \\) and \\( C \\) intersect at \\( T \\). Find \\( BT \\).",
        svg: `<svg viewBox="0 0 280 205" width="280" height="205" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><circle cx="115" cy="120" r="65" fill="none" stroke="#56ccf2" stroke-width="2"/><line x1="50" y1="120" x2="180" y2="120" stroke="#ffd166" stroke-width="2"/><polyline points="50,120 96.8,57.6 180,120" fill="none" stroke="#4ecca3" stroke-width="2"/><polyline points="96.8,57.6 180,33.3 180,120" fill="none" stroke="#ff6b9d" stroke-width="2"/><circle cx="115" cy="120" r="2.5" fill="#e2e8f0"/><text x="110" y="136" fill="#e2e8f0" font-size="14">O</text><text x="34" y="124" fill="#e2e8f0" font-size="14">A</text><text x="184" y="124" fill="#e2e8f0" font-size="14">B</text><text x="84" y="52" fill="#e2e8f0" font-size="14">C</text><text x="184" y="34" fill="#e2e8f0" font-size="14">T</text><text x="60" y="84" fill="#94a3b8" font-size="11">12</text></svg>`,
        opts: ["\\( \\dfrac{20}{3} \\)", "12", "15", "\\( \\dfrac{40}{3} \\)"],
        ans: 3,
        trick: "連 \\( OT \\) 垂直平分 \\( BC \\) 於 \\( M \\)，由中點定理 \\( OM = \\tfrac{1}{2}AC = 6 \\)，再用射影相似 \\( \\triangle OBM \\sim \\triangle OTB \\)。",
        explain: "因 \\( AB = 20 \\) 為直徑，\\( \\angle ACB = 90^\\circ \\)，故 \\( BC = \\sqrt{20^2 - 12^2} = 16 \\)。由雙切線性質，\\( OT \\perp BC \\) 並平分 \\( BC \\) 於 \\( M \\)，得 \\( BM = 8 \\) 及 \\( OM = \\sqrt{10^2 - 8^2} = 6 \\)。又 \\( OB \\perp BT \\)，故 \\( \\triangle OBM \\sim \\triangle OTB \\)，\\( \\dfrac{BT}{BM} = \\dfrac{OB}{OM} \\)，即 \\( BT = \\dfrac{8 \\times 10}{6} = \\dfrac{40}{3} \\)。"
    },
    {
        id: "geo47", topic: "geo", section: "B", diff: 4,
        q: "In \\( \\triangle ABC \\), \\( AB = 13 \\), \\( BC = 14 \\) and \\( AC = 15 \\). Let \\( H \\) be the orthocentre of \\( \\triangle ABC \\). Find the perpendicular distance from \\( H \\) to \\( BC \\).",
        opts: ["\\( \\dfrac{15}{4} \\)", "4", "\\( \\dfrac{33}{8} \\)", "\\( \\dfrac{21}{4} \\)"],
        ans: 0,
        trick: "把 13-14-15 三角形放進坐標系：\\( B(0,0), C(14,0), A(5,12) \\)，用 \\( BH \\perp AC \\) 斜率積 \\( = -1 \\) 秒求 \\( H \\) 的 \\( y \\) 坐標！",
        explain: "置 \\( B(0,0) \\)、\\( C(14,0) \\)。從 \\( A \\) 作 \\( AD \\perp BC \\)，因 \\( 5^2 + 12^2 = 13^2 \\) 及 \\( 9^2 + 12^2 = 15^2 \\)，得 \\( BD = 5 \\)、\\( DC = 9 \\)、\\( AD = 12 \\)，即 \\( A(5, 12) \\)。垂心 \\( H(5, h) \\) 在 \\( AD \\) 上，且 \\( BH \\perp AC \\)。\\( AC \\) 斜率為 \\( \\dfrac{0-12}{14-5} = -\\dfrac{4}{3} \\)，\\( BH \\) 斜率為 \\( \\dfrac{h}{5} \\)，故 \\( \\dfrac{h}{5} \\cdot \\left(-\\dfrac{4}{3}\\right) = -1 \\)，解得 \\( h = \\dfrac{15}{4} \\)。"
    },
    {
        id: "geo48", topic: "geo", section: "B", diff: 4, lockOrder: true,
        q: "\\( ABCDE \\) is a regular pentagon. \\( AC \\) and \\( BE \\) intersect at \\( P \\). Which of the following must be true?<br>I. \\( \\angle APE = 108^\\circ \\)<br>II. \\( PC = CD \\)<br>III. \\( \\triangle ABP \\sim \\triangle BCA \\)",
        opts: ["I only", "II only", "I and III only", "II and III only"],
        ans: 3,
        trick: "正五邊形內角 \\( 108^\\circ \\)，對角線與邊構成 \\( 36^\\circ\\text{-}36^\\circ\\text{-}108^\\circ \\) 及 \\( 36^\\circ\\text{-}72^\\circ\\text{-}72^\\circ \\) 黃金三角形！",
        explain: "正五邊形每個內角為 \\( 108^\\circ \\)。在等腰 \\( \\triangle ABC \\) 及 \\( \\triangle ABE \\) 中，底角 \\( \\angle BAC = \\angle BCA = \\angle ABE = 36^\\circ \\)。在 \\( \\triangle ABP \\) 中，\\( \\angle APB = 180^\\circ - 36^\\circ - 36^\\circ = 108^\\circ \\)，故 \\( \\angle APE = 180^\\circ - 108^\\circ = 72^\\circ \\)（I 錯）。在 \\( \\triangle PBC \\) 中，\\( \\angle PBC = 108^\\circ - 36^\\circ = 72^\\circ \\)，\\( \\angle BPC = 180^\\circ - 72^\\circ - 36^\\circ = 72^\\circ \\)，故 \\( PC = BC = CD \\)（II 對）。又 \\( \\triangle ABP \\) 與 \\( \\triangle BCA \\) 三個內角皆為 \\( 36^\\circ, 36^\\circ, 108^\\circ \\)，故相似（III 對）。答案：II and III only。"
    }
);
