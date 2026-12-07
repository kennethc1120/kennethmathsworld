// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：面積、體積與相似立體
DSE_MC_BANK.push(
    {
        id: "mens17", topic: "mens", section: "A", diff: 1,
        q: "In the figure, \\( OAB \\) is a sector with centre \\( O \\) and radius 15 cm. If \\( \\angle AOB = 144^\\circ \\), find the perimeter of the sector \\( OAB \\).",
        svg: `<svg viewBox="0 0 260 175" width="260" height="175" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><path d="M125 140 L215 140 A90 90 0 0 0 52.2 87.1 Z" fill="rgba(86,204,242,0.18)" stroke="#56ccf2" stroke-width="2"/><path d="M155 140 A30 30 0 0 0 100.7 122.4" fill="none" stroke="#ffd166" stroke-width="1.5"/><text x="128" y="114" fill="#ffd166" font-size="12">144°</text><text x="160" y="158" fill="#e2e8f0" font-size="12">15 cm</text><text x="118" y="156" fill="#e2e8f0" font-size="11">O</text><text x="220" y="144" fill="#e2e8f0" font-size="11">A</text><text x="38" y="85" fill="#e2e8f0" font-size="11">B</text></svg>`,
        opts: ["\\( (12\\pi + 30) \\) cm", "\\( 12\\pi \\) cm", "\\( (12\\pi + 15) \\) cm", "\\( (90\\pi + 30) \\) cm"],
        ans: 0,
        trick: "扇形周界 = 弧長 + 兩條半徑，切勿漏加兩條 15 cm。",
        explain: "弧長 \\( = 2\\pi(15) \\times \\frac{144}{360} = 12\\pi \\) cm。周界 \\( = 12\\pi + 15 + 15 = (12\\pi + 30) \\) cm。答案：\\( (12\\pi + 30) \\) cm。"
    },
    {
        id: "mens18", topic: "mens", section: "A", diff: 1,
        q: "The base of a right prism is a trapezium with parallel sides 7 cm and 13 cm, and height 6 cm. If the height of the prism is 10 cm, find the volume of the prism.",
        opts: ["\\( 300 \\) cm\\( ^3 \\)", "\\( 600 \\) cm\\( ^3 \\)", "\\( 900 \\) cm\\( ^3 \\)", "\\( 1200 \\) cm\\( ^3 \\)"],
        ans: 1,
        trick: "角柱體積 = 底面積 × 高；梯形面積別忘記除以 2。",
        explain: "底面積 \\( = \\frac{(7 + 13) \\times 6}{2} = 60 \\) cm²。體積 \\( = 60 \\times 10 = 600 \\) cm³。答案：600 cm³。"
    },
    {
        id: "mens19", topic: "mens", section: "A", diff: 1,
        q: "A solid hemisphere has radius 6 cm. Find its total surface area.",
        opts: ["\\( 36\\pi \\) cm\\( ^2 \\)", "\\( 72\\pi \\) cm\\( ^2 \\)", "\\( 144\\pi \\) cm\\( ^2 \\)", "\\( 108\\pi \\) cm\\( ^2 \\)"],
        ans: 3,
        trick: "實心半球總表面積 = 曲面 (\\( 2\\pi r^2 \\)) + 圓形底面 (\\( \\pi r^2 \\)) = \\( 3\\pi r^2 \\)。",
        explain: "總表面積 \\( = 3\\pi(6)^2 = 108\\pi \\) cm²。答案：\\( 108\\pi \\) cm²。"
    },
    {
        id: "mens20", topic: "mens", section: "A", diff: 1,
        q: "Two similar pentagons have perimeters 24 cm and 36 cm respectively. If the area of the smaller pentagon is 48 cm\\( ^2 \\), find the area of the larger pentagon.",
        opts: ["\\( 108 \\) cm\\( ^2 \\)", "\\( 72 \\) cm\\( ^2 \\)", "\\( 96 \\) cm\\( ^2 \\)", "\\( 162 \\) cm\\( ^2 \\)"],
        ans: 0,
        trick: "面積比等於長度比的平方：\\( (2:3)^2 = 4:9 \\)。",
        explain: "長度比 \\( = 24:36 = 2:3 \\)，故面積比 \\( = 4:9 \\)。較大面積 \\( = 48 \\times \\frac{9}{4} = 108 \\) cm²。答案：108 cm²。"
    },
    {
        id: "mens21", topic: "mens", section: "A", diff: 1,
        q: "The figure shows a solid right circular cylinder of base radius 4 cm and height 9 cm. Find the total surface area of the cylinder.",
        svg: `<svg viewBox="0 0 220 190" width="220" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><ellipse cx="110" cy="40" rx="48" ry="12" fill="rgba(86,204,242,0.18)" stroke="#56ccf2" stroke-width="2"/><path d="M62 40 L62 150 A48 12 0 0 0 158 150 L158 40" fill="rgba(86,204,242,0.12)" stroke="#56ccf2" stroke-width="2"/><path d="M62 150 A48 12 0 0 1 158 150" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/><line x1="110" y1="150" x2="158" y2="150" stroke="#4ecca3" stroke-width="1.5" stroke-dasharray="4 3"/><text x="122" y="172" fill="#4ecca3" font-size="12">4 cm</text><text x="165" y="100" fill="#ffd166" font-size="12">9 cm</text></svg>`,
        opts: ["\\( 72\\pi \\) cm\\( ^2 \\)", "\\( 88\\pi \\) cm\\( ^2 \\)", "\\( 104\\pi \\) cm\\( ^2 \\)", "\\( 144\\pi \\) cm\\( ^2 \\)"],
        ans: 2,
        trick: "總表面積 = 兩個圓底 (\\( 2\\pi r^2 \\)) + 曲面 (\\( 2\\pi rh \\))。",
        explain: "總表面積 \\( = 2\\pi(4)^2 + 2\\pi(4)(9) = 32\\pi + 72\\pi = 104\\pi \\) cm²。答案：\\( 104\\pi \\) cm²。"
    },
    {
        id: "mens22", topic: "mens", section: "A", diff: 1,
        q: "In \\( \\triangle PQR \\), \\( PQ = 10 \\) cm, \\( PR = 8\\sqrt{3} \\) cm and \\( \\angle QPR = 60^\\circ \\). Find the area of \\( \\triangle PQR \\).",
        opts: ["\\( 60 \\) cm\\( ^2 \\)", "\\( 30 \\) cm\\( ^2 \\)", "\\( 20\\sqrt{3} \\) cm\\( ^2 \\)", "\\( 120 \\) cm\\( ^2 \\)"],
        ans: 0,
        trick: "三角形面積 \\( = \\frac{1}{2}ab\\sin C \\)，\\( \\sin 60^\\circ = \\frac{\\sqrt{3}}{2} \\)。",
        explain: "面積 \\( = \\frac{1}{2}(10)(8\\sqrt{3})\\sin 60^\\circ = 40\\sqrt{3} \\times \\frac{\\sqrt{3}}{2} = 60 \\) cm²。答案：60 cm²。"
    },
    {
        id: "mens23", topic: "mens", section: "A", diff: 2,
        q: "In the figure, a right circular cone has base radius 5 cm and height 12 cm. Find the total surface area of the cone.",
        svg: `<svg viewBox="0 0 240 190" width="240" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><ellipse cx="120" cy="150" rx="55" ry="13" fill="rgba(86,204,242,0.12)" stroke="#56ccf2" stroke-width="2"/><line x1="120" y1="40" x2="65" y2="150" stroke="#56ccf2" stroke-width="2"/><line x1="120" y1="40" x2="175" y2="150" stroke="#56ccf2" stroke-width="2"/><line x1="120" y1="40" x2="120" y2="150" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="120" y1="150" x2="175" y2="150" stroke="#4ecca3" stroke-width="1.5" stroke-dasharray="4 3"/><text x="126" y="100" fill="#ffd166" font-size="12">12 cm</text><text x="135" y="172" fill="#4ecca3" font-size="12">5 cm</text></svg>`,
        opts: ["\\( 60\\pi \\) cm\\( ^2 \\)", "\\( 65\\pi \\) cm\\( ^2 \\)", "\\( 85\\pi \\) cm\\( ^2 \\)", "\\( 90\\pi \\) cm\\( ^2 \\)"],
        ans: 3,
        trick: "先用畢氏定理求斜高 \\( l = 13 \\)，再用 \\( \\pi rl + \\pi r^2 \\)。",
        explain: "斜高 \\( l = \\sqrt{5^2 + 12^2} = 13 \\) cm。總表面積 \\( = \\pi(5)(13) + \\pi(5)^2 = 65\\pi + 25\\pi = 90\\pi \\) cm²。答案：\\( 90\\pi \\) cm²。"
    },
    {
        id: "mens24", topic: "mens", section: "A", diff: 2,
        q: "A right pyramid has a square base of side 12 cm and a height of 8 cm. Which of the following are true?<br>I. The slant height of each lateral triangular face is 10 cm.<br>II. The total surface area of the pyramid is \\( 384 \\) cm\\( ^2 \\).<br>III. The volume of the pyramid is \\( 384 \\) cm\\( ^3 \\).",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 3, lockOrder: true,
        trick: "側面三角形的斜高由正方形邊長的一半 (6) 與棱錐高 (8) 組成直角三角形。",
        explain: "I：側面斜高 \\( = \\sqrt{6^2 + 8^2} = 10 \\) cm，真。II：總表面積 \\( = 12^2 + 4 \\times \\frac{1}{2}(12)(10) = 144 + 240 = 384 \\) cm²，真。III：體積 \\( = \\frac{1}{3}(144)(8) = 384 \\) cm³，真。答案：I, II and III。"
    },
    {
        id: "mens25", topic: "mens", section: "A", diff: 2,
        q: "The actual area of a country park is \\( 18 \\) km\\( ^2 \\). If the area of the park on a map is \\( 2 \\) cm\\( ^2 \\), find the scale of the map.",
        opts: ["1 : 30 000", "1 : 300 000", "1 : 900 000", "1 : 3 000 000"],
        ans: 1,
        trick: "先求 1 cm² 代表多少 km²，再開方得 1 cm 代表多少 km（1 km = 100 000 cm）。",
        explain: "1 cm² 代表 9 km²，故 1 cm 代表 \\( \\sqrt{9} = 3 \\) km \\( = 300\\,000 \\) cm。比例尺為 1 : 300 000。答案：1 : 300 000。"
    },
    {
        id: "mens26", topic: "mens", section: "A", diff: 2,
        q: "In the figure, \\( OAB \\) is a sector with centre \\( O \\) and radius 10 cm. If \\( \\angle AOB = 90^\\circ \\), find the area of the shaded segment \\( AB \\) in terms of \\( \\pi \\).",
        svg: `<svg viewBox="0 0 220 190" width="220" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><path d="M50 40 A110 110 0 0 1 160 150 Z" fill="rgba(255,107,157,0.35)" stroke="#ff6b9d" stroke-width="1.5"/><path d="M50 150 L160 150 A110 110 0 0 0 50 40 Z" fill="none" stroke="#56ccf2" stroke-width="2"/><polyline points="50,136 64,136 64,150" fill="none" stroke="#ffd166" stroke-width="1.5"/><text x="34" y="162" fill="#e2e8f0" font-size="11">O</text><text x="164" y="160" fill="#e2e8f0" font-size="11">A</text><text x="44" y="32" fill="#e2e8f0" font-size="11">B</text><text x="95" y="168" fill="#4ecca3" font-size="12">10 cm</text></svg>`,
        opts: ["\\( (25\\pi - 50) \\) cm\\( ^2 \\)", "\\( (25\\pi - 100) \\) cm\\( ^2 \\)", "\\( (50\\pi - 50) \\) cm\\( ^2 \\)", "\\( (25\\pi - 25) \\) cm\\( ^2 \\)"],
        ans: 0,
        trick: "弓形面積 = 扇形面積 − 三角形面積。",
        explain: "扇形面積 \\( = \\frac{90}{360}\\pi(10)^2 = 25\\pi \\)。\\( \\triangle OAB \\) 面積 \\( = \\frac{1}{2}(10)(10) = 50 \\)。陰影面積 \\( = (25\\pi - 50) \\) cm²。答案：\\( (25\\pi - 50) \\) cm²。"
    },
    {
        id: "mens27", topic: "mens", section: "A", diff: 2,
        q: "A solid metal cone of base radius 9 cm and height 16 cm is melted and recast into a solid cylinder of base radius 6 cm. Assuming no loss of metal, find the height of the cylinder.",
        opts: ["4 cm", "24 cm", "36 cm", "12 cm"],
        ans: 3,
        trick: "熔鑄前後體積不變；圓錐有 \\( \\frac{1}{3} \\)，圓柱沒有。",
        explain: "\\( \\frac{1}{3}\\pi(9)^2(16) = \\pi(6)^2 h \\Rightarrow 432\\pi = 36\\pi h \\Rightarrow h = 12 \\) cm。答案：12 cm。"
    },
    {
        id: "mens28", topic: "mens", section: "A", diff: 2,
        q: "If the base radius of a right circular cylinder is increased by 20% and its height is decreased by 25%, then its volume",
        opts: ["increases by 8%.", "increases by 15%.", "decreases by 5%.", "decreases by 10%."],
        ans: 0,
        trick: "半徑在體積公式中要平方：\\( 1.2^2 \\times 0.75 = 1.08 \\)。",
        explain: "新體積 \\( = \\pi(1.2r)^2(0.75h) = 1.44 \\times 0.75 \\pi r^2 h = 1.08 \\pi r^2 h \\)，即增加 8%。答案：increases by 8%。"
    },
    {
        id: "mens29", topic: "mens", section: "A", diff: 2,
        q: "In the figure, \\( DE // BC \\) and \\( AD : DB = 2 : 3 \\). If the area of \\( \\triangle ADE \\) is 16 cm\\( ^2 \\), find the area of the trapezium \\( DBCE \\).",
        svg: `<svg viewBox="0 0 240 180" width="240" height="180" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><polygon points="110,25 40,155 200,155" fill="rgba(86,204,242,0.10)" stroke="#56ccf2" stroke-width="2"/><polygon points="82,77 146,77 200,155 40,155" fill="rgba(78,204,172,0.16)"/><line x1="82" y1="77" x2="146" y2="77" stroke="#ffd166" stroke-width="2"/><text x="106" y="18" fill="#e2e8f0" font-size="11">A</text><text x="26" y="165" fill="#e2e8f0" font-size="11">B</text><text x="204" y="165" fill="#e2e8f0" font-size="11">C</text><text x="65" y="76" fill="#ffd166" font-size="11">D</text><text x="152" y="76" fill="#ffd166" font-size="11">E</text></svg>`,
        opts: ["\\( 36 \\) cm\\( ^2 \\)", "\\( 40 \\) cm\\( ^2 \\)", "\\( 84 \\) cm\\( ^2 \\)", "\\( 100 \\) cm\\( ^2 \\)"],
        ans: 2,
        trick: "\\( \\triangle ADE \\sim \\triangle ABC \\)，邊長比是 \\( 2:5 \\)（不是 \\( 2:3 \\)），梯形面積 = 大三角 − 小三角。",
        explain: "\\( AD:AB = 2:5 \\)，面積比 \\( = 4:25 \\)。\\( \\triangle ABC \\) 面積 \\( = 16 \\times \\frac{25}{4} = 100 \\) cm²。梯形 \\( DBCE \\) 面積 \\( = 100 - 16 = 84 \\) cm²。答案：84 cm²。"
    },
    {
        id: "mens30", topic: "mens", section: "A", diff: 2,
        q: "The lengths of the three sides of a triangle are 10 cm, 17 cm and 21 cm. Find the shortest altitude of the triangle.",
        opts: ["4 cm", "8 cm", "12 cm", "16.8 cm"],
        ans: 1,
        trick: "最短的高對應最長的底邊 (21 cm)；先用海倫公式求面積。",
        explain: "\\( s = \\frac{10+17+21}{2} = 24 \\)。面積 \\( = \\sqrt{24(14)(7)(3)} = 84 \\) cm²。最短高 \\( h = \\frac{2 \\times 84}{21} = 8 \\) cm。答案：8 cm。"
    },
    {
        id: "mens31", topic: "mens", section: "A", diff: 2,
        q: "A cylindrical container of base radius 6 cm and height 20 cm contains water to a depth of 16 cm. Several identical solid metal spheres of radius 3 cm are placed into the container until they are completely immersed. At most how many spheres can be placed into the container without water overflowing?",
        opts: ["3", "4", "5", "16"],
        ans: 1,
        trick: "球數 × 單球體積 ≤ 容器剩餘空間（高 4 cm）。",
        explain: "剩餘空間 \\( = \\pi(6)^2(20 - 16) = 144\\pi \\) cm³。每球體積 \\( = \\frac{4}{3}\\pi(3)^3 = 36\\pi \\) cm³。最多可放 \\( 144\\pi \\div 36\\pi = 4 \\) 個。答案：4。"
    },
    {
        id: "mens32", topic: "mens", section: "A", diff: 2,
        q: "Two similar solid cones X and Y have total surface areas \\( 18\\pi \\) cm\\( ^2 \\) and \\( 50\\pi \\) cm\\( ^2 \\) respectively. If the volume of cone X is \\( 54\\pi \\) cm\\( ^3 \\), find the volume of cone Y.",
        opts: ["\\( 250\\pi \\) cm\\( ^3 \\)", "\\( 90\\pi \\) cm\\( ^3 \\)", "\\( 150\\pi \\) cm\\( ^3 \\)", "\\( 375\\pi \\) cm\\( ^3 \\)"],
        ans: 0,
        trick: "先化簡面積比 \\( 18:50 = 9:25 \\)，開方得長度比 \\( 3:5 \\)，再立方得體積比 \\( 27:125 \\)。",
        explain: "長度比 \\( = \\sqrt{9}:\\sqrt{25} = 3:5 \\)，體積比 \\( = 27:125 \\)。Y 的體積 \\( = 54\\pi \\times \\frac{125}{27} = 250\\pi \\) cm³。答案：\\( 250\\pi \\) cm³。"
    },
    {
        id: "mens33", topic: "mens", section: "B", diff: 3,
        q: "In the figure, a sector of radius 15 cm and angle \\( 216^\\circ \\) at the centre is folded, with its two straight edges joined together, to form the curved surface of a right circular cone. Find the volume of the cone.",
        svg: `<svg viewBox="0 0 240 200" width="240" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><path d="M120 100 L195 100 A75 75 0 1 0 59.3 144.1 Z" fill="rgba(78,204,172,0.16)" stroke="#4ecca3" stroke-width="2"/><path d="M148 100 A28 28 0 1 0 97.3 116.5" fill="none" stroke="#ffd166" stroke-width="1.5"/><text x="98" y="88" fill="#ffd166" font-size="12">216°</text><text x="148" y="94" fill="#e2e8f0" font-size="12">15 cm</text></svg>`,
        opts: ["\\( 216\\pi \\) cm\\( ^3 \\)", "\\( 324\\pi \\) cm\\( ^3 \\)", "\\( 405\\pi \\) cm\\( ^3 \\)", "\\( 972\\pi \\) cm\\( ^3 \\)"],
        ans: 1,
        trick: "弧長 = 圓錐底圓周界，求得底半徑 9 cm；再用斜高 15 cm 求垂直高 12 cm。",
        explain: "弧長 \\( = 2\\pi(15)\\times\\frac{216}{360} = 18\\pi \\)。\\( 2\\pi r = 18\\pi \\Rightarrow r = 9 \\) cm。高 \\( h = \\sqrt{15^2 - 9^2} = 12 \\) cm。體積 \\( = \\frac{1}{3}\\pi(9)^2(12) = 324\\pi \\) cm³。答案：\\( 324\\pi \\) cm³。"
    },
    {
        id: "mens34", topic: "mens", section: "B", diff: 3,
        q: "A right circular cone has base radius 12 cm and slant height 20 cm. A small cone of slant height 5 cm is cut off from the top by a plane parallel to the base, leaving a frustum as shown. Find the total surface area of the frustum.",
        svg: `<svg viewBox="0 0 220 190" width="220" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><line x1="110" y1="25" x2="92.5" y2="60" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="110" y1="25" x2="127.5" y2="60" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/><ellipse cx="110" cy="60" rx="17.5" ry="5" fill="rgba(255,209,102,0.18)" stroke="#ffd166" stroke-width="2"/><path d="M92.5 60 L40 160 A70 15 0 0 0 180 160 L127.5 60" fill="rgba(86,204,242,0.14)" stroke="#56ccf2" stroke-width="2"/><path d="M40 160 A70 15 0 0 1 180 160" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/><line x1="110" y1="160" x2="180" y2="160" stroke="#4ecca3" stroke-width="1.5" stroke-dasharray="4 3"/><text x="128" y="42" fill="#ffd166" font-size="11">5 cm</text><text x="160" y="110" fill="#e2e8f0" font-size="11">20 cm (total)</text><text x="132" y="180" fill="#4ecca3" font-size="11">12 cm</text></svg>`,
        opts: ["\\( 225\\pi \\) cm\\( ^2 \\)", "\\( 369\\pi \\) cm\\( ^2 \\)", "\\( 378\\pi \\) cm\\( ^2 \\)", "\\( 384\\pi \\) cm\\( ^2 \\)"],
        ans: 2,
        trick: "平截頭體總表面積 = 側面（大錐側面 − 小錐側面）+ 上圓底 + 下圓底。",
        explain: "小錐半徑 \\( = 12 \\times \\frac{5}{20} = 3 \\) cm。曲面面積 \\( = \\pi(12)(20) - \\pi(3)(5) = 225\\pi \\)。加上上下兩圓：\\( 225\\pi + \\pi(3)^2 + \\pi(12)^2 = 225\\pi + 9\\pi + 144\\pi = 378\\pi \\) cm²。答案：\\( 378\\pi \\) cm²。"
    },
    {
        id: "mens35", topic: "mens", section: "B", diff: 3,
        q: "A right pyramid has a square base of side 9 cm and height 18 cm. It is cut by a plane parallel to the base at a distance of 6 cm from the base. Find the volume of the frustum between the cutting plane and the base.",
        opts: ["\\( 144 \\) cm\\( ^3 \\)", "\\( 162 \\) cm\\( ^3 \\)", "\\( 468 \\) cm\\( ^3 \\)", "\\( 342 \\) cm\\( ^3 \\)"],
        ans: 3,
        trick: "切去的小棱錐高為 \\( 18 - 6 = 12 \\) cm，與大棱錐高之比為 \\( 2:3 \\)，體積比為 \\( 8:27 \\)。",
        explain: "大棱錐體積 \\( = \\frac{1}{3}(9^2)(18) = 486 \\) cm³。小棱錐高 \\( 12 \\) cm，體積 \\( = 486 \\times \\left(\\frac{12}{18}\\right)^3 = 486 \\times \\frac{8}{27} = 144 \\) cm³。平截頭體 \\( = 486 - 144 = 342 \\) cm³。答案：342 cm³。"
    },
    {
        id: "mens36", topic: "mens", section: "B", diff: 3,
        q: "A right circular conical vessel with its vertex downwards has base radius 9 cm and height 18 cm. Water is poured into the vessel at a constant rate of \\( 12\\pi \\) cm\\( ^3 \\)/s. After 12 seconds, find the depth of water in the vessel.",
        opts: ["\\( 5\\frac{1}{3} \\) cm", "6 cm", "9 cm", "12 cm"],
        ans: 3,
        trick: "先求總水量與容器總容積之比，再開立方根得水深與容器高之比。",
        explain: "水體積 \\( = 12\\pi \\times 12 = 144\\pi \\) cm³；容器容積 \\( = \\frac{1}{3}\\pi(9)^2(18) = 486\\pi \\) cm³。體積比 \\( = \\frac{144}{486} = \\frac{8}{27} \\)，故水深比 \\( = \\frac{2}{3} \\)。水深 \\( = 18 \\times \\frac{2}{3} = 12 \\) cm。答案：12 cm。"
    },
    {
        id: "mens37", topic: "mens", section: "B", diff: 3,
        q: "The figure shows a solid formed by joining a right circular cone of height \\( h \\) cm to a right circular cylinder of base radius 6 cm and height 10 cm. If the total volume of the solid is \\( 456\\pi \\) cm\\( ^3 \\), find the total surface area of the solid.",
        svg: `<svg viewBox="0 0 220 210" width="220" height="210" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><line x1="110" y1="25" x2="60" y2="85" stroke="#56ccf2" stroke-width="2"/><line x1="110" y1="25" x2="160" y2="85" stroke="#56ccf2" stroke-width="2"/><line x1="110" y1="25" x2="110" y2="85" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="4 3"/><ellipse cx="110" cy="85" rx="50" ry="11" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/><path d="M60 85 L60 175 A50 11 0 0 0 160 175 L160 85" fill="rgba(86,204,242,0.13)" stroke="#56ccf2" stroke-width="2"/><line x1="110" y1="175" x2="160" y2="175" stroke="#4ecca3" stroke-width="1.5" stroke-dasharray="4 3"/><text x="116" y="60" fill="#ffd166" font-size="11">h cm</text><text x="166" y="135" fill="#e2e8f0" font-size="11">10 cm</text><text x="122" y="196" fill="#4ecca3" font-size="11">6 cm</text></svg>`,
        opts: ["\\( 180\\pi \\) cm\\( ^2 \\)", "\\( 204\\pi \\) cm\\( ^2 \\)", "\\( 216\\pi \\) cm\\( ^2 \\)", "\\( 252\\pi \\) cm\\( ^2 \\)"],
        ans: 2,
        trick: "先由總體積反推圓錐高 \\( h = 8 \\)，再計斜高 \\( l = 10 \\)；接合面不計入總表面積。",
        explain: "圓柱體積 \\( = \\pi(36)(10) = 360\\pi \\)，圓錐體積 \\( = 96\\pi \\Rightarrow \\frac{1}{3}\\pi(36)h = 96\\pi \\Rightarrow h = 8 \\) cm，斜高 \\( l = 10 \\) cm。總表面積 \\( = \\pi(36) + 2\\pi(6)(10) + \\pi(6)(10) = 216\\pi \\) cm²。答案：\\( 216\\pi \\) cm²。"
    },
    {
        id: "mens38", topic: "mens", section: "B", diff: 3,
        q: "A hemispherical bowl has an inner radius of 6 cm and a uniform thickness of 3 cm. Find the total surface area of the bowl.",
        opts: ["\\( 234\\pi \\) cm\\( ^2 \\)", "\\( 243\\pi \\) cm\\( ^2 \\)", "\\( 279\\pi \\) cm\\( ^2 \\)", "\\( 324\\pi \\) cm\\( ^2 \\)"],
        ans: 2,
        trick: "碗的總表面積包括三部分：外曲面 + 內曲面 + 頂部圓環。",
        explain: "外半徑 \\( R = 9 \\) cm，內半徑 \\( r = 6 \\) cm。外曲面 \\( = 2\\pi(81) = 162\\pi \\)；內曲面 \\( = 2\\pi(36) = 72\\pi \\)；頂部圓環 \\( = \\pi(81 - 36) = 45\\pi \\)。總和 \\( = 279\\pi \\) cm²。答案：\\( 279\\pi \\) cm²。"
    },
    {
        id: "mens39", topic: "mens", section: "B", diff: 3,
        q: "In the figure, \\( OAB \\) and \\( OCD \\) are concentric sectors with centre \\( O \\), where \\( OA = 6 \\) cm, \\( AC = 4 \\) cm and \\( \\angle COD = 135^\\circ \\). Find the perimeter of the shaded region \\( ACDB \\).",
        svg: `<svg viewBox="0 0 240 190" width="240" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><path d="M190 150 L225 150 A85 85 0 0 0 79.9 89.9 L104.6 114.6 A50 50 0 0 1 190 150 Z" fill="rgba(86,204,242,0.22)" stroke="#56ccf2" stroke-width="2"/><line x1="140" y1="150" x2="190" y2="150" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="140" y1="150" x2="104.6" y2="114.6" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M165 150 A25 25 0 0 0 122.3 132.3" fill="none" stroke="#ffd166" stroke-width="1.5"/><text x="135" y="132" fill="#ffd166" font-size="11">135°</text><text x="158" y="166" fill="#e2e8f0" font-size="11">6</text><text x="202" y="166" fill="#4ecca3" font-size="11">4</text><text x="132" y="166" fill="#e2e8f0" font-size="11">O</text><text x="186" y="144" fill="#e2e8f0" font-size="11">A</text><text x="227" y="154" fill="#e2e8f0" font-size="11">C</text><text x="98" y="109" fill="#e2e8f0" font-size="11">B</text><text x="68" y="86" fill="#e2e8f0" font-size="11">D</text></svg>`,
        opts: ["\\( 12\\pi \\) cm", "\\( (12\\pi + 4) \\) cm", "\\( (12\\pi + 8) \\) cm", "\\( (24\\pi + 8) \\) cm"],
        ans: 2,
        trick: "陰影周界 = 內弧 + 外弧 + 兩條直邊 \\( AC \\) 與 \\( BD \\)。",
        explain: "外半徑 10 cm。兩弧長之和 \\( = 2\\pi(6 + 10)\\times\\frac{135}{360} = 32\\pi \\times \\frac{3}{8} = 12\\pi \\) cm。加上直邊 \\( 4 + 4 = 8 \\) cm，周界 \\( = (12\\pi + 8) \\) cm。答案：\\( (12\\pi + 8) \\) cm。"
    },
    {
        id: "mens40", topic: "mens", section: "B", diff: 3,
        q: "A solid sphere of radius \\( r \\) is inscribed in a right circular cylinder of base radius \\( r \\) and height \\( 2r \\). Which of the following are true?<br>I. The volume of the sphere is \\( \\frac{2}{3} \\) of the volume of the cylinder.<br>II. The surface area of the sphere is equal to the curved surface area of the cylinder.<br>III. The ratio of the total surface area of the sphere to the total surface area of the cylinder is \\( 2 : 3 \\).",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 3, lockOrder: true,
        trick: "阿基米德圓柱內切球經典性質：體積比與總表面積比皆為 \\( 2:3 \\)。",
        explain: "I：球 \\( = \\frac{4}{3}\\pi r^3 \\)，柱 \\( = 2\\pi r^3 \\)，比為 \\( \\frac{2}{3} \\)，真。II：球表面積 \\( = 4\\pi r^2 \\)，柱曲面 \\( = 2\\pi r(2r) = 4\\pi r^2 \\)，真。III：柱總表面積 \\( = 6\\pi r^2 \\)，比為 \\( 4:6 = 2:3 \\)，真。答案：I, II and III。"
    },
    {
        id: "mens41", topic: "mens", section: "B", diff: 3,
        q: "In \\( \\triangle ABC \\), \\( D \\) is a point on \\( BC \\) such that \\( BD : DC = 2 : 3 \\), and \\( E \\) is the mid-point of \\( AD \\). If the area of \\( \\triangle BDE \\) is 12 cm\\( ^2 \\), find the area of \\( \\triangle ABC \\).",
        opts: ["\\( 60 \\) cm\\( ^2 \\)", "\\( 36 \\) cm\\( ^2 \\)", "\\( 48 \\) cm\\( ^2 \\)", "\\( 150 \\) cm\\( ^2 \\)"],
        ans: 0,
        trick: "同高三角形的面積比等於底邊比（不要平方！）。",
        explain: "\\( E \\) 為 \\( AD \\) 中點，故 \\( \\triangle ABD \\) 面積 \\( = 2 \\times 12 = 24 \\) cm²。又 \\( BD:BC = 2:5 \\)，故 \\( \\triangle ABC \\) 面積 \\( = 24 \\times \\frac{5}{2} = 60 \\) cm²。答案：60 cm²。"
    },
    {
        id: "mens42", topic: "mens", section: "B", diff: 3,
        q: "A solid consists of a right circular cone and a hemisphere sharing a common circular base of radius \\( r \\). If the volume of the cone is equal to twice the volume of the hemisphere, express the total surface area of the solid in terms of \\( \\pi \\) and \\( r \\).",
        opts: ["\\( (\\sqrt{5} + 2)\\pi r^2 \\)", "\\( (\\sqrt{17} + 3)\\pi r^2 \\)", "\\( 6\\pi r^2 \\)", "\\( (\\sqrt{17} + 2)\\pi r^2 \\)"],
        ans: 3,
        trick: "由體積關係先求圓錐高 \\( h = 4r \\)，再用畢氏定理求斜高 \\( l = \\sqrt{17}r \\)。",
        explain: "\\( \\frac{1}{3}\\pi r^2 h = 2 \\times \\frac{2}{3}\\pi r^3 \\Rightarrow h = 4r \\)，斜高 \\( l = \\sqrt{r^2 + 16r^2} = \\sqrt{17}r \\)。總表面積 \\( = \\pi rl + 2\\pi r^2 = (\\sqrt{17} + 2)\\pi r^2 \\)。答案：\\( (\\sqrt{17} + 2)\\pi r^2 \\)。"
    },
    {
        id: "mens43", topic: "mens", section: "B", diff: 4,
        q: "An inverted right circular conical frustum vessel has a top radius of 12 cm, a bottom radius of 6 cm and a height of 12 cm. It contains water to a depth of 6 cm. All the water in the vessel is poured into an empty right circular cylindrical tank of base radius 6 cm, and then a solid metal sphere of radius 3 cm is completely immersed in the tank. Find the depth of water in the tank.",
        svg: `<svg viewBox="0 0 240 180" width="240" height="180" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><polygon points="40,35 200,35 160,155 80,155" fill="none" stroke="#56ccf2" stroke-width="2"/><polygon points="60,95 180,95 160,155 80,155" fill="rgba(86,204,242,0.28)" stroke="#56ccf2" stroke-width="1.5"/><line x1="120" y1="35" x2="200" y2="35" stroke="#4ecca3" stroke-width="1.5" stroke-dasharray="3 3"/><line x1="120" y1="155" x2="160" y2="155" stroke="#4ecca3" stroke-width="1.5" stroke-dasharray="3 3"/><text x="150" y="27" fill="#4ecca3" font-size="11">12 cm</text><text x="130" y="172" fill="#4ecca3" font-size="11">6 cm</text><text x="182" y="128" fill="#ffd166" font-size="11">6 cm</text><text x="12" y="98" fill="#e2e8f0" font-size="11">12 cm (h)</text></svg>`,
        opts: ["9.5 cm", "10.5 cm", "14.5 cm", "15 cm"],
        ans: 1,
        trick: "把平截頭體向下補成完整倒圓錐（總高 24 cm），水量 = 高 18 cm 的錐 − 高 12 cm 的錐。",
        explain: "補全圓錐總高 24 cm。水深 6 cm 即由頂點算起高 18 cm（半徑 9 cm）。水體積 \\( = \\frac{1}{3}\\pi(9)^2(18) - \\frac{1}{3}\\pi(6)^2(12) = 486\\pi - 144\\pi = 342\\pi \\) cm³。加入半徑 3 cm 的球（體積 \\( 36\\pi \\)）後總體積 \\( = 378\\pi \\)。圓柱水深 \\( = \\frac{378\\pi}{\\pi(6)^2} = 10.5 \\) cm（大於球直徑 6 cm，球完全浸沒）。答案：10.5 cm。"
    },
    {
        id: "mens44", topic: "mens", section: "B", diff: 4,
        q: "A sector of radius 10 cm and angle \\( 216^\\circ \\) at the centre is folded, with its two straight edges joined together, to form a closed right circular cone. A solid sphere is inscribed in the cone, touching the base and the curved surface of the cone. Find the radius of the sphere.",
        svg: `<svg viewBox="0 0 220 190" width="220" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><polygon points="110,25 45,160 175,160" fill="rgba(86,204,242,0.10)" stroke="#56ccf2" stroke-width="2"/><circle cx="110" cy="112" r="48" fill="rgba(255,209,102,0.22)" stroke="#ffd166" stroke-width="2"/><line x1="110" y1="25" x2="110" y2="160" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/><text x="150" y="92" fill="#e2e8f0" font-size="11">10 cm</text><text x="128" y="176" fill="#4ecca3" font-size="11">6 cm</text></svg>`,
        opts: ["2 cm", "2.4 cm", "3 cm", "4 cm"],
        ans: 2,
        trick: "先由扇形求圓錐底半徑 6 cm 與高 8 cm，再在軸截面等腰三角形用內切圓公式 \\( A = rs \\)（或相似三角形）。",
        explain: "弧長 \\( = 2\\pi(10)\\times\\frac{216}{360} = 12\\pi \\Rightarrow r = 6 \\) cm，斜高 10 cm，故高 \\( h = 8 \\) cm。軸截面三角形三邊為 10, 10, 12，面積 \\( = \\frac{1}{2}(12)(8) = 48 \\)，半周界 \\( s = 16 \\)。內切球半徑 \\( R = \\frac{48}{16} = 3 \\) cm。答案：3 cm。"
    },
    {
        id: "mens45", topic: "mens", section: "B", diff: 4,
        q: "Two similar solid right circular cylinders A and B have total surface areas \\( S_A \\) and \\( S_B \\) respectively, where \\( S_A : S_B = 4 : 9 \\). The sum of the volumes of A and B is \\( 70\\pi \\) cm\\( ^3 \\). If the height of cylinder A is twice its base radius, find the total surface area of cylinder B.",
        opts: ["\\( 24\\pi \\) cm\\( ^2 \\)", "\\( 36\\pi \\) cm\\( ^2 \\)", "\\( 54\\pi \\) cm\\( ^2 \\)", "\\( 81\\pi \\) cm\\( ^2 \\)"],
        ans: 2,
        trick: "面積比 \\( 4:9 \\Rightarrow \\) 體積比 \\( 8:27 \\)，先按比例分得 \\( V_B = 54\\pi \\)，再由 \\( h_B = 2r_B \\) 求半徑。",
        explain: "體積比 \\( V_A:V_B = 2^3:3^3 = 8:27 \\)，故 \\( V_B = 70\\pi \\times \\frac{27}{35} = 54\\pi \\) cm³。因相似，\\( h_B = 2r_B \\)，\\( 2\\pi r_B^3 = 54\\pi \\Rightarrow r_B = 3 \\) cm，\\( h_B = 6 \\) cm。\\( S_B = 2\\pi(3)^2 + 2\\pi(3)(6) = 54\\pi \\) cm²。答案：\\( 54\\pi \\) cm²。"
    },
    {
        id: "mens46", topic: "mens", section: "B", diff: 4,
        q: "In the figure, \\( VABCD \\) is a right pyramid with a square base \\( ABCD \\) of side 12 cm. If the angle between the lateral edge \\( VA \\) and the base \\( ABCD \\) is \\( 45^\\circ \\), find the total surface area of the pyramid.",
        svg: `<svg viewBox="0 0 240 190" width="240" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><polygon points="50,155 145,155 195,120 100,120" fill="rgba(86,204,242,0.12)" stroke="#56ccf2" stroke-width="2"/><line x1="120" y1="25" x2="50" y2="155" stroke="#56ccf2" stroke-width="2"/><line x1="120" y1="25" x2="145" y2="155" stroke="#56ccf2" stroke-width="2"/><line x1="120" y1="25" x2="195" y2="120" stroke="#56ccf2" stroke-width="2"/><line x1="120" y1="25" x2="100" y2="120" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="120" y1="25" x2="122.5" y2="137.5" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="50" y1="155" x2="122.5" y2="137.5" stroke="#4ecca3" stroke-width="1.5" stroke-dasharray="4 3"/><text x="116" y="18" fill="#e2e8f0" font-size="11">V</text><text x="36" y="164" fill="#e2e8f0" font-size="11">A</text><text x="148" y="168" fill="#e2e8f0" font-size="11">B</text><text x="200" y="124" fill="#e2e8f0" font-size="11">C</text><text x="86" y="118" fill="#e2e8f0" font-size="11">D</text><text x="72" y="142" fill="#ffd166" font-size="11">45°</text><text x="90" y="172" fill="#4ecca3" font-size="11">12 cm</text></svg>`,
        opts: ["\\( (144 + 144\\sqrt{3}) \\) cm\\( ^2 \\)", "\\( (144 + 144\\sqrt{2}) \\) cm\\( ^2 \\)", "\\( (144 + 72\\sqrt{3}) \\) cm\\( ^2 \\)", "\\( 288\\sqrt{3} \\) cm\\( ^2 \\)"],
        ans: 0,
        trick: "線面角 \\( \\angle VAO = 45^\\circ \\) 推出 \\( VO = OA = 6\\sqrt{2} \\)，故 \\( VA = 12 \\)，側面全為邊長 12 的等邊三角形！",
        explain: "設底中心為 \\( O \\)，則 \\( OA = 6\\sqrt{2} \\) cm。因 \\( \\angle VAO = 45^\\circ \\)，故 \\( VO = 6\\sqrt{2} \\)，斜棱 \\( VA = \\sqrt{(6\\sqrt{2})^2 + (6\\sqrt{2})^2} = 12 \\) cm。四個側面皆為邊長 12 cm 的等邊三角形，總面積 \\( = 12^2 + 4 \\times \\frac{\\sqrt{3}}{4}(12^2) = (144 + 144\\sqrt{3}) \\) cm²。答案：\\( (144 + 144\\sqrt{3}) \\) cm²。"
    },
    {
        id: "mens47", topic: "mens", section: "B", diff: 4,
        q: "A sector \\( OAB \\) has centre \\( O \\), radius 12 cm and \\( \\angle AOB = 60^\\circ \\). A circle is inscribed in the sector \\( OAB \\), touching the radii \\( OA \\), \\( OB \\) and the arc \\( AB \\). Find the area of the remaining region of the sector outside the inscribed circle.",
        opts: ["\\( 6\\pi \\) cm\\( ^2 \\)", "\\( 8\\pi \\) cm\\( ^2 \\)", "\\( 12\\pi \\) cm\\( ^2 \\)", "\\( 16\\pi \\) cm\\( ^2 \\)"],
        ans: 1,
        trick: "連圓心至 \\( O \\) 平分 \\( 60^\\circ \\) 得 \\( 30^\\circ \\)，故 \\( OC = 2r \\)，且 \\( OC + r = 12 \\Rightarrow r = 4 \\)。",
        explain: "設內切圓圓心為 \\( C \\)、半徑為 \\( r \\)。\\( \\angle AOC = 30^\\circ \\Rightarrow OC = \\frac{r}{\\sin 30^\\circ} = 2r \\)。因圓與弧內切，\\( 2r + r = 12 \\Rightarrow r = 4 \\) cm。剩餘面積 \\( = \\frac{60}{360}\\pi(12)^2 - \\pi(4)^2 = 24\\pi - 16\\pi = 8\\pi \\) cm²。答案：\\( 8\\pi \\) cm²。"
    },
    {
        id: "mens48", topic: "mens", section: "B", diff: 4,
        q: "A piece of wire of length 40 cm is bent to form a sector of radius \\( r \\) cm. Find the maximum possible area of the sector.",
        opts: ["\\( 50 \\) cm\\( ^2 \\)", "\\( 100 \\) cm\\( ^2 \\)", "\\( 200 \\) cm\\( ^2 \\)", "\\( 400 \\) cm\\( ^2 \\)"],
        ans: 1,
        trick: "扇形周界 \\( 2r + l = 40 \\)，面積 \\( A = \\frac{1}{2}rl = r(20 - r) \\)，配方法即秒。",
        explain: "弧長 \\( l = 40 - 2r \\)。面積 \\( A = \\frac{1}{2}r(40 - 2r) = 20r - r^2 = -(r - 10)^2 + 100 \\)。當 \\( r = 10 \\)（此時 \\( l = 20 < 20\\pi \\)，扇形存在）時，面積達最大值 100 cm²。答案：100 cm²。"
    }
);
