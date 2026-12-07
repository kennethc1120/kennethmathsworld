// Kenneth Mathsland — DSE MC 變體題庫：面積、體積與相似立體
DSE_MC_TOPICS.mens = { id: "mens", name: "面積、體積與相似立體", en: "Mensuration, Areas, Volumes & Similar Figures", icon: "🧊", color: "#2dd4bf", desc: "弧長扇形面積、柱錐球體積表面積、相似圖形與立體" };
DSE_MC_BANK.push(
    {
        id: "mens01", topic: "mens", section: "A", diff: 1,
        q: "In the figure, a sector has radius 12 cm and the angle at the centre is \\( 150^\\circ \\). Find the arc length of the sector.",
        svg: `<svg viewBox="0 0 260 170" width="260" height="170" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><path d="M130 150 L230 150 A100 100 0 0 0 43.4 100 Z" fill="rgba(86,204,242,0.18)" stroke="#56ccf2" stroke-width="2"/><path d="M165 150 A35 35 0 0 0 160.3 132.5" fill="none" stroke="#ffd166" stroke-width="1.5"/><text x="168" y="135" fill="#ffd166" font-size="12">150°</text><text x="170" y="166" fill="#e2e8f0" font-size="12">12 cm</text><text x="115" y="163" fill="#e2e8f0" font-size="11">O</text></svg>`,
        opts: ["\\( 5\\pi \\) cm", "\\( 10\\pi \\) cm", "\\( 20\\pi \\) cm", "\\( 60\\pi \\) cm"],
        ans: 1,
        trick: "弧長 \\( = 2\\pi r \\times \\frac{\\theta}{360} \\)，別漏掉 2，也別誤用面積公式。",
        explain: "弧長 \\( = 2\\pi(12)\\times\\frac{150}{360} = 10\\pi \\) cm。答案：\\( 10\\pi \\) cm。"
    },
    {
        id: "mens02", topic: "mens", section: "A", diff: 2,
        q: "A sector has radius 6 cm and the angle at the centre is \\( 120^\\circ \\). Which of the following are true?<br>I. The arc length of the sector is \\( 4\\pi \\) cm.<br>II. The area of the sector is \\( 12\\pi \\) cm\\( ^2 \\).<br>III. The perimeter of the sector is \\( (4\\pi+12) \\) cm.",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 3, lockOrder: true,
        trick: "扇形周界 = 弧長 + 兩條半徑，不要漏掉半徑。",
        explain: "I：弧長 \\( = 2\\pi(6)\\cdot\\frac{1}{3} = 4\\pi \\)，真。II：面積 \\( = \\pi(36)\\cdot\\frac{1}{3} = 12\\pi \\)，真。III：周界 \\( = 4\\pi + 6 + 6 = 4\\pi+12 \\)，真。答案：I, II and III。"
    },
    {
        id: "mens03", topic: "mens", section: "A", diff: 2,
        q: "The figure shows a right circular cone with base radius 6 cm and height 8 cm. Find the volume of the cone.",
        svg: `<svg viewBox="0 0 240 190" width="240" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><ellipse cx="120" cy="150" rx="60" ry="14" fill="rgba(86,204,242,0.12)" stroke="#56ccf2" stroke-width="2"/><line x1="120" y1="70" x2="60" y2="150" stroke="#56ccf2" stroke-width="2"/><line x1="120" y1="70" x2="180" y2="150" stroke="#56ccf2" stroke-width="2"/><line x1="120" y1="70" x2="120" y2="150" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="4 3"/><line x1="120" y1="150" x2="180" y2="150" stroke="#4ecca3" stroke-width="1.5" stroke-dasharray="4 3"/><text x="126" y="115" fill="#ffd166" font-size="12">h = 8 cm</text><text x="135" y="170" fill="#4ecca3" font-size="12">r = 6 cm</text></svg>`,
        opts: ["\\( 288\\pi \\) cm\\( ^3 \\)", "\\( 120\\pi \\) cm\\( ^3 \\)", "\\( 96\\pi \\) cm\\( ^3 \\)", "\\( 48\\pi \\) cm\\( ^3 \\)"],
        ans: 2,
        trick: "體積用垂直高 h（8），不是斜高 10；別忘 \\( \\frac13 \\)。",
        explain: "\\( V = \\frac13\\pi r^2 h = \\frac13\\pi(36)(8) = 96\\pi \\) cm³。答案：\\( 96\\pi \\) cm³。"
    },
    {
        id: "mens04", topic: "mens", section: "A", diff: 2,
        q: "The volume of a solid sphere is \\( 288\\pi \\) cm\\( ^3 \\). Find its total surface area.",
        opts: ["\\( 144\\pi \\) cm\\( ^2 \\)", "\\( 72\\pi \\) cm\\( ^2 \\)", "\\( 216\\pi \\) cm\\( ^2 \\)", "\\( 288\\pi \\) cm\\( ^2 \\)"],
        ans: 0,
        trick: "先由體積求半徑，再用 \\( 4\\pi r^2 \\)。",
        explain: "\\( \\frac43\\pi r^3 = 288\\pi \\Rightarrow r^3 = 216 \\Rightarrow r = 6 \\)。表面積 \\( = 4\\pi(36) = 144\\pi \\) cm²。答案：\\( 144\\pi \\) cm²。"
    },
    {
        id: "mens05", topic: "mens", section: "A", diff: 2,
        q: "A solid metal cylinder of base radius 6 cm and height 10 cm is melted and recast into solid spheres each of radius 3 cm. Assuming no loss of metal, how many such spheres can be made?",
        opts: ["5", "10", "20", "40"],
        ans: 1,
        trick: "熔鑄體積不變；球體積有 \\( \\frac43 \\)，別漏。",
        explain: "圓柱體積 \\( = \\pi(36)(10) = 360\\pi \\)。每球 \\( = \\frac43\\pi(27) = 36\\pi \\)。數目 \\( = 360\\pi \\div 36\\pi = 10 \\)。答案：10。"
    },
    {
        id: "mens06", topic: "mens", section: "A", diff: 1,
        q: "Two similar figures have areas in the ratio 4 : 9. The perimeter of the smaller figure is 30 cm. Find the perimeter of the larger figure.",
        opts: ["45 cm", "67.5 cm", "20 cm", "120 cm"],
        ans: 0,
        trick: "面積比開方得長度比：\\( 4:9 \\to 2:3 \\)。",
        explain: "長度比 \\( = \\sqrt4:\\sqrt9 = 2:3 \\)。較大周界 \\( = 30\\times\\frac32 = 45 \\) cm。答案：45 cm。"
    },
    {
        id: "mens07", topic: "mens", section: "A", diff: 2,
        q: "Two similar solids have volumes in the ratio 8 : 27. The total surface area of the smaller solid is 100 cm\\( ^2 \\). Find the total surface area of the larger solid.",
        opts: ["150 cm\\( ^2 \\)", "337.5 cm\\( ^2 \\)", "225 cm\\( ^2 \\)", "300 cm\\( ^2 \\)"],
        ans: 2,
        trick: "體積比開立方得長度比，再平方得面積比。",
        explain: "長度比 \\( = \\sqrt[3]{8}:\\sqrt[3]{27} = 2:3 \\)，面積比 \\( = 4:9 \\)。較大者 \\( = 100\\times\\frac94 = 225 \\) cm²。答案：225 cm²。"
    },
    {
        id: "mens08", topic: "mens", section: "A", diff: 2,
        q: "The lengths of the three sides of a triangle are 13 cm, 14 cm and 15 cm. Find the area of the triangle.",
        opts: ["42 cm\\( ^2 \\)", "91 cm\\( ^2 \\)", "105 cm\\( ^2 \\)", "84 cm\\( ^2 \\)"],
        ans: 3,
        trick: "用海倫公式：\\( s = 21 \\)，\\( 21\\times8\\times7\\times6 = 7056 = 84^2 \\)。",
        explain: "\\( s = \\frac{13+14+15}{2} = 21 \\)。面積 \\( = \\sqrt{21(8)(7)(6)} = \\sqrt{7056} = 84 \\) cm²。答案：84 cm²。"
    },
    {
        id: "mens09", topic: "mens", section: "A", diff: 2,
        q: "In \\( \\triangle ABC \\), \\( AB = 12 \\) cm, \\( AC = 7 \\) cm and \\( \\angle BAC = 150^\\circ \\). Find the area of \\( \\triangle ABC \\).",
        opts: ["\\( 42 \\) cm\\( ^2 \\)", "\\( 21 \\) cm\\( ^2 \\)", "\\( 36.4 \\) cm\\( ^2 \\)", "\\( 72.7 \\) cm\\( ^2 \\)"],
        ans: 1,
        trick: "面積用 \\( \\frac12ab\\sin C \\)；\\( \\sin150^\\circ = \\frac12 \\)，別用 cos，也別忘 \\( \\frac12 \\)。",
        explain: "面積 \\( = \\frac12(12)(7)\\sin150^\\circ = 42\\times\\frac12 = 21 \\) cm²。答案：21 cm²。"
    },
    {
        id: "mens10", topic: "mens", section: "A", diff: 2,
        q: "The scale of a map is 1 : 50 000. On the map, the area of a lake is 6 cm\\( ^2 \\). Find the actual area of the lake.",
        opts: ["1.5 km\\( ^2 \\)", "3 km\\( ^2 \\)", "15 km\\( ^2 \\)", "0.15 km\\( ^2 \\)"],
        ans: 0,
        trick: "面積比要把比例尺平方；1 cm 代表 0.5 km。",
        explain: "1 cm² 代表 \\( 0.5^2 = 0.25 \\) km²。實際面積 \\( = 6\\times0.25 = 1.5 \\) km²。答案：1.5 km²。"
    },
    {
        id: "mens11", topic: "mens", section: "A", diff: 2,
        q: "A cylindrical tank of base radius 10 cm contains water of depth 12 cm. A solid metal sphere of radius 3 cm is completely immersed in the water and no water overflows. Find the rise in the water level.",
        opts: ["0.12 cm", "0.27 cm", "0.36 cm", "1.08 cm"],
        ans: 2,
        trick: "水位上升 × 底面積 = 沉入物體積。",
        explain: "球體積 \\( = \\frac43\\pi(27) = 36\\pi \\)。設升高 \\( h \\)：\\( \\pi(100)h = 36\\pi \\Rightarrow h = 0.36 \\) cm。答案：0.36 cm。"
    },
    {
        id: "mens12", topic: "mens", section: "A", diff: 2,
        q: "Two similar cylinders have heights 6 cm and 9 cm respectively. Which of the following are true?<br>I. The ratio of their base radii is 2 : 3.<br>II. The ratio of their total surface areas is 2 : 3.<br>III. The ratio of their volumes is 8 : 27.",
        opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
        ans: 1, lockOrder: true,
        trick: "長度比 \\( k \\)、面積比 \\( k^2 \\)、體積比 \\( k^3 \\)。",
        explain: "長度比 \\( = 6:9 = 2:3 \\)。I 真；表面積比 \\( = 4:9 \\)，II 假；體積比 \\( = 8:27 \\)，III 真。答案：I and III only。"
    },
    {
        id: "mens13", topic: "mens", section: "B", diff: 3,
        q: "The figure shows a solid formed by joining a solid hemisphere of radius 5 cm to a solid right circular cylinder of base radius 5 cm and height 12 cm. Find the total surface area of the solid.",
        svg: `<svg viewBox="0 0 200 200" width="200" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><path d="M60 74 A40 40 0 0 1 140 74" fill="rgba(255,209,102,0.15)" stroke="#ffd166" stroke-width="2"/><path d="M60 74 L60 170 A40 10 0 0 0 140 170 L140 74" fill="rgba(86,204,242,0.15)" stroke="#56ccf2" stroke-width="2"/><path d="M60 74 A40 10 0 0 0 140 74" fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/><line x1="60" y1="170" x2="140" y2="170" stroke="#4ecca3" stroke-width="1.5" stroke-dasharray="4 3"/><text x="85" y="190" fill="#4ecca3" font-size="12">r = 5 cm</text><text x="144" y="125" fill="#e2e8f0" font-size="12">12 cm</text></svg>`,
        opts: ["\\( 170\\pi \\) cm\\( ^2 \\)", "\\( 220\\pi \\) cm\\( ^2 \\)", "\\( 195\\pi \\) cm\\( ^2 \\)", "\\( 245\\pi \\) cm\\( ^2 \\)"],
        ans: 2,
        trick: "接合面不計；只算：底圓＋圓柱側面＋半球曲面。",
        explain: "底圓 \\( = 25\\pi \\)；圓柱側面 \\( = 2\\pi(5)(12) = 120\\pi \\)；半球曲面 \\( = 2\\pi(25) = 50\\pi \\)。總和 \\( = 195\\pi \\) cm²。答案：\\( 195\\pi \\) cm²。"
    },
    {
        id: "mens14", topic: "mens", section: "B", diff: 3,
        q: "A right circular cone has height 18 cm and base radius 9 cm. A small cone of height 6 cm is cut off from the top by a plane parallel to the base, leaving a frustum as shown. Find the volume of the frustum.",
        svg: `<svg viewBox="0 0 220 160" width="220" height="160" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><line x1="110" y1="32" x2="56" y2="140" stroke="#56ccf2" stroke-width="2"/><line x1="110" y1="32" x2="164" y2="140" stroke="#56ccf2" stroke-width="2"/><ellipse cx="110" cy="140" rx="54" ry="10" fill="rgba(86,204,242,0.12)" stroke="#56ccf2" stroke-width="2"/><line x1="92" y1="68" x2="128" y2="68" stroke="#ffd166" stroke-width="2"/><line x1="110" y1="32" x2="110" y2="140" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/><text x="114" y="55" fill="#ffd166" font-size="11">6 cm</text><text x="114" y="108" fill="#e2e8f0" font-size="11">18 cm (total)</text><text x="125" y="156" fill="#4ecca3" font-size="11">9 cm</text></svg>`,
        opts: ["\\( 468\\pi \\) cm\\( ^3 \\)", "\\( 288\\pi \\) cm\\( ^3 \\)", "\\( 486\\pi \\) cm\\( ^3 \\)", "\\( 456\\pi \\) cm\\( ^3 \\)"],
        ans: 0,
        trick: "小錐與原錐相似，長度比 1:3，故半徑 3；平截頭體 = 大錐 − 小錐。",
        explain: "小錐半徑 \\( = 9\\times\\frac13 = 3 \\)。大錐 \\( = \\frac13\\pi(81)(18) = 486\\pi \\)；小錐 \\( = \\frac13\\pi(9)(6) = 18\\pi \\)。平截頭體 \\( = 468\\pi \\) cm³。答案：\\( 468\\pi \\) cm³。"
    },
    {
        id: "mens15", topic: "mens", section: "B", diff: 3,
        q: "A sector of radius 12 cm and angle \\( 240^\\circ \\) at the centre is folded, with its two straight edges joined together, to form the curved surface of a right circular cone. Find the height of the cone.",
        svg: `<svg viewBox="0 0 220 190" width="220" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><path d="M110 100 L190 100 A80 80 0 1 0 70 169.3 Z" fill="rgba(78,204,172,0.15)" stroke="#4ecca3" stroke-width="2"/><path d="M140 100 A30 30 0 1 0 125 126" fill="none" stroke="#ffd166" stroke-width="1.5"/><text x="95" y="95" fill="#ffd166" font-size="11">240°</text><text x="145" y="95" fill="#e2e8f0" font-size="11">12 cm</text></svg>`,
        opts: ["\\( 6\\sqrt3 \\) cm", "\\( \\sqrt{208} \\) cm", "8 cm", "\\( 4\\sqrt5 \\) cm"],
        ans: 3,
        trick: "扇形半徑 = 錐斜高；扇形弧長 = 錐底周界。",
        explain: "弧長 \\( = 2\\pi(12)\\cdot\\frac{240}{360} = 16\\pi \\)。\\( 2\\pi r = 16\\pi \\Rightarrow r = 8 \\)。斜高 12，故 \\( h = \\sqrt{12^2-8^2} = \\sqrt{80} = 4\\sqrt5 \\) cm。答案：\\( 4\\sqrt5 \\) cm。"
    },
    {
        id: "mens16", topic: "mens", section: "B", diff: 3,
        q: "A vessel in the shape of an inverted right circular cone, with its vertex downwards, has capacity \\( 540\\pi \\) cm\\( ^3 \\). It is filled with water to a depth equal to \\( \\frac23 \\) of its height. Find the volume of water in the vessel.",
        opts: ["\\( 360\\pi \\) cm\\( ^3 \\)", "\\( 160\\pi \\) cm\\( ^3 \\)", "\\( 240\\pi \\) cm\\( ^3 \\)", "\\( 380\\pi \\) cm\\( ^3 \\)"],
        ans: 1,
        trick: "水成的小錐與容器相似，體積比 \\( = (2/3)^3 \\)，不是 \\( 2/3 \\)。",
        explain: "體積比 \\( = \\left(\\frac23\\right)^3 = \\frac{8}{27} \\)。水體積 \\( = 540\\pi\\times\\frac{8}{27} = 160\\pi \\) cm³。答案：\\( 160\\pi \\) cm³。"
    }
);
