// Kenneth Mathsland — DSE MC 變體題庫：三角學（2D/3D 與三角方程）
DSE_MC_TOPICS.trig = { id: "trig", name: "三角學（2D/3D 與三角方程）", en: "Trigonometry: 2D/3D Applications & Equations", icon: "🧭", color: "#38bdf8", desc: "三角比、正弦餘弦公式、三維角度與三角方程" };
DSE_MC_BANK.push(
    {
        id: "trig01", topic: "trig", section: "A", diff: 1,
        q: "Simplify \\( \\dfrac{(1-\\cos\\theta)(1+\\cos\\theta)}{\\sin\\theta} \\).",
        opts: ["\\( \\cos\\theta \\)", "\\( \\sin\\theta \\)", "\\( \\tan\\theta \\)", "\\( \\dfrac{1}{\\sin\\theta} \\)"],
        ans: 1,
        trick: "看到 \\( (1-\\cos\\theta)(1+\\cos\\theta) \\) 就想到平方差，變成 \\( \\sin^2\\theta \\)。",
        explain: "\\( (1-\\cos\\theta)(1+\\cos\\theta)=1-\\cos^2\\theta=\\sin^2\\theta \\)，所以原式 \\( =\\dfrac{\\sin^2\\theta}{\\sin\\theta}=\\sin\\theta \\)。答案：B。"
    },
    {
        id: "trig02", topic: "trig", section: "A", diff: 1,
        q: "Solve \\( 2\\sin x + 1 = 0 \\), where \\( 0^\\circ \\le x \\le 360^\\circ \\).",
        opts: ["\\( 30^\\circ \\) or \\( 150^\\circ \\)", "\\( 120^\\circ \\) or \\( 240^\\circ \\)", "\\( 210^\\circ \\) or \\( 330^\\circ \\)", "\\( 60^\\circ \\) or \\( 300^\\circ \\)"],
        ans: 2,
        trick: "\\( \\sin x \\) 為負 ⇒ 第三、四象限，基本角 \\( 30^\\circ \\)。",
        explain: "\\( \\sin x=-\\tfrac12 \\)，基本角 \\( 30^\\circ \\)，sin 為負在第三、四象限：\\( x=180^\\circ+30^\\circ=210^\\circ \\) 或 \\( 360^\\circ-30^\\circ=330^\\circ \\)。答案：C。"
    },
    {
        id: "trig03", topic: "trig", section: "A", diff: 2,
        q: "How many solutions does the equation \\( 2\\cos^2 x - \\cos x - 1 = 0 \\) have, where \\( 0^\\circ \\le x \\le 360^\\circ \\)?",
        opts: ["1", "2", "3", "4"],
        ans: 3,
        trick: "先因式分解；\\( \\cos x=1 \\) 在 \\( 0^\\circ \\le x \\le 360^\\circ \\) 內有 \\( 0^\\circ \\) 和 \\( 360^\\circ \\) 兩個解，別漏。",
        explain: "\\( (2\\cos x+1)(\\cos x-1)=0 \\)。\\( \\cos x=-\\tfrac12 \\)：\\( x=120^\\circ,240^\\circ \\)；\\( \\cos x=1 \\)：\\( x=0^\\circ,360^\\circ \\)。共 4 個解。答案：D。"
    },
    {
        id: "trig04", topic: "trig", section: "A", diff: 1,
        q: "In the figure, \\( AB = 8 \\) cm, \\( AC = 5 \\) cm and \\( \\angle BAC = 30^\\circ \\). Find the area of \\( \\triangle ABC \\).",
        svg: `<svg viewBox="0 0 240 160" width="240" height="160" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="40,130 200,130 126.6,80" fill="rgba(86,204,242,0.12)" stroke="#56ccf2" stroke-width="2.5"/>
        <path d="M 70 130 A 30 30 0 0 0 66 115" fill="none" stroke="#ffd166" stroke-width="1.5"/>
        <text x="74" y="124" fill="#ffd166" font-size="11">30°</text>
        <text x="30" y="146" fill="#e2e8f0" font-size="13" font-weight="bold">A</text>
        <text x="202" y="146" fill="#e2e8f0" font-size="13" font-weight="bold">B</text>
        <text x="124" y="74" fill="#e2e8f0" font-size="13" font-weight="bold">C</text>
        <text x="115" y="146" fill="#4ecca3" font-size="12">8 cm</text>
        <text x="68" y="97" fill="#4ecca3" font-size="12">5 cm</text>
    </svg>`,
        opts: ["\\( 10 \\text{ cm}^2 \\)", "\\( 20 \\text{ cm}^2 \\)", "\\( 10\\sqrt3 \\text{ cm}^2 \\)", "\\( 40 \\text{ cm}^2 \\)"],
        ans: 0,
        trick: "面積公式有 \\( \\tfrac12 \\) 和 \\( \\sin \\)，不是 \\( \\cos \\)，也別漏 \\( \\tfrac12 \\)。",
        explain: "面積 \\( =\\tfrac12(8)(5)\\sin30^\\circ=\\tfrac12(40)(\\tfrac12)=10 \\text{ cm}^2 \\)。答案：A。"
    },
    {
        id: "trig05", topic: "trig", section: "A", diff: 2,
        q: "In \\( \\triangle ABC \\), \\( \\angle A = 40^\\circ \\), \\( \\angle B = 65^\\circ \\) and \\( BC = 10 \\) cm. Find \\( AC \\), correct to 3 significant figures.",
        svg: `<svg viewBox="0 0 220 170" width="220" height="170" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="30,140 180,140 138,49.4" fill="rgba(78,204,163,0.12)" stroke="#56ccf2" stroke-width="2.5"/>
        <text x="52" y="136" fill="#ffd166" font-size="11">40°</text>
        <text x="140" y="136" fill="#ffd166" font-size="11">65°</text>
        <text x="18" y="156" fill="#e2e8f0" font-size="13" font-weight="bold">A</text>
        <text x="182" y="156" fill="#e2e8f0" font-size="13" font-weight="bold">B</text>
        <text x="136" y="42" fill="#e2e8f0" font-size="13" font-weight="bold">C</text>
        <text x="168" y="92" fill="#4ecca3" font-size="12">10 cm</text>
        <text x="62" y="86" fill="#ff6b9d" font-size="12">AC</text>
    </svg>`,
        opts: ["14.1 cm", "7.09 cm", "5.52 cm", "15.0 cm"],
        ans: 0,
        trick: "AC 對角是 \\( \\angle B \\)，BC 對角是 \\( \\angle A \\)：\\( AC=\\dfrac{10\\sin B}{\\sin A} \\)，別把 sin 放反。",
        explain: "正弦公式：\\( \\dfrac{AC}{\\sin65^\\circ}=\\dfrac{10}{\\sin40^\\circ} \\)，\\( AC=\\dfrac{10\\sin65^\\circ}{\\sin40^\\circ}\\approx14.1 \\) cm。答案：A。（7.09 把 sin 放反；15.0 是 AB。）"
    },
    {
        id: "trig06", topic: "trig", section: "A", diff: 2,
        q: "In \\( \\triangle PQR \\), \\( PQ = 7 \\), \\( QR = 8 \\) and \\( PR = 9 \\). Find \\( \\cos\\angle PQR \\).",
        svg: `<svg viewBox="0 0 190 160" width="190" height="160" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="30,130 150,130 60,29.4" fill="rgba(255,209,102,0.10)" stroke="#56ccf2" stroke-width="2.5"/>
        <text x="16" y="146" fill="#e2e8f0" font-size="13" font-weight="bold">Q</text>
        <text x="152" y="146" fill="#e2e8f0" font-size="13" font-weight="bold">R</text>
        <text x="55" y="22" fill="#e2e8f0" font-size="13" font-weight="bold">P</text>
        <text x="30" y="85" fill="#4ecca3" font-size="12">7</text>
        <text x="86" y="145" fill="#4ecca3" font-size="12">8</text>
        <text x="115" y="75" fill="#4ecca3" font-size="12">9</text>
    </svg>`,
        opts: ["\\( \\dfrac{4}{7} \\)", "\\( \\dfrac{2}{3} \\)", "\\( \\dfrac{11}{21} \\)", "\\( \\dfrac{2}{7} \\)"],
        ans: 3,
        trick: "要求的角對面的邊（PR = 9）放在減號前面：\\( \\cos Q=\\dfrac{PQ^2+QR^2-PR^2}{2\\cdot PQ\\cdot QR} \\)。",
        explain: "\\( \\cos\\angle PQR=\\dfrac{7^2+8^2-9^2}{2(7)(8)}=\\dfrac{32}{112}=\\dfrac27 \\)。答案：D。（4/7 漏了分母的 2；2/3 是 ∠R；11/21 是 ∠P。）"
    },
    {
        id: "trig07", topic: "trig", section: "A", diff: 1,
        q: "In the figure, the bearing of B from A is \\( 040^\\circ \\). Find the bearing of A from B.",
        svg: `<svg viewBox="0 0 220 170" width="220" height="170" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <line x1="100" y1="140" x2="100" y2="75" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="161.7" y1="66.5" x2="161.7" y2="12" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="100" y1="140" x2="161.7" y2="66.5" stroke="#56ccf2" stroke-width="2.5"/>
        <path d="M 100 118 A 22 22 0 0 1 114 123" fill="none" stroke="#ffd166" stroke-width="1.5"/>
        <text x="108" y="112" fill="#ffd166" font-size="11">40°</text>
        <text x="94" y="70" fill="#94a3b8" font-size="12" font-weight="bold">N</text>
        <text x="155" y="8" fill="#94a3b8" font-size="12" font-weight="bold">N</text>
        <text x="86" y="156" fill="#e2e8f0" font-size="13" font-weight="bold">A</text>
        <text x="166" y="66" fill="#e2e8f0" font-size="13" font-weight="bold">B</text>
    </svg>`,
        opts: ["\\( 040^\\circ \\)", "\\( 140^\\circ \\)", "\\( 220^\\circ \\)", "\\( 320^\\circ \\)"],
        ans: 2,
        trick: "反方位角：加 \\( 180^\\circ \\)（結果超過 \\( 360^\\circ \\) 就減 \\( 360^\\circ \\)）。",
        explain: "由 B 看 A 的方向與由 A 看 B 相反，故方位角 \\( =040^\\circ+180^\\circ=220^\\circ \\)。答案：C。"
    },
    {
        id: "trig08", topic: "trig", section: "A", diff: 2,
        q: "Consider the graph of \\( y = 3\\sin 2x \\). Which of the following is/are true?<br>I. The maximum value of \\( y \\) is 3.<br>II. The period of the graph is \\( 180^\\circ \\).<br>III. The graph passes through the point \\( (90^\\circ, 3) \\).",
        opts: ["I only", "I and II only", "II and III only", "I, II and III"],
        ans: 1, lockOrder: true,
        trick: "\\( y=a\\sin bx \\)：振幅 \\( |a| \\)，週期 \\( 360^\\circ/b \\)。代點時小心 \\( 2x \\)。",
        explain: "I：振幅 3，最大值 3，正確。II：週期 \\( 360^\\circ/2=180^\\circ \\)，正確。III：\\( x=90^\\circ \\) 時 \\( y=3\\sin180^\\circ=0\\ne3 \\)，錯誤。答案：B。"
    },
    {
        id: "trig09", topic: "trig", section: "A", diff: 2,
        q: "The figure shows the graph of \\( y = f(x) \\) for \\( 0^\\circ \\le x \\le 360^\\circ \\). The maximum and minimum values are 4 and \\( -2 \\) respectively, and the graph passes through \\( (0^\\circ, 1) \\). Which of the following could be \\( f(x) \\)?",
        svg: `<svg viewBox="0 0 360 180" width="360" height="180" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <line x1="30" y1="110" x2="340" y2="110" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="50" y1="15" x2="50" y2="170" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="50" y1="30" x2="320" y2="30" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
        <line x1="50" y1="150" x2="320" y2="150" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4 3"/>
        <polyline points="50,90 72.5,60 95,38.04 117.5,30 140,38.04 162.5,60 185,90 207.5,120 230,141.96 252.5,150 275,141.96 297.5,120 320,90" fill="none" stroke="#56ccf2" stroke-width="3"/>
        <text x="332" y="106" fill="#94a3b8" font-size="12" font-style="italic">x</text>
        <text x="56" y="22" fill="#94a3b8" font-size="12" font-style="italic">y</text>
        <text x="36" y="34" fill="#e2e8f0" font-size="11">4</text>
        <text x="30" y="154" fill="#e2e8f0" font-size="11">-2</text>
        <text x="36" y="94" fill="#e2e8f0" font-size="11">1</text>
        <text x="36" y="124" fill="#94a3b8" font-size="11">O</text>
        <text x="306" y="126" fill="#e2e8f0" font-size="11">360°</text>
    </svg>`,
        opts: ["\\( 3\\sin x + 1 \\)", "\\( 3\\sin x - 1 \\)", "\\( 3\\cos x + 1 \\)", "\\( 2\\sin x + 1 \\)"],
        ans: 0,
        trick: "最大 + 最小 的一半是平移量，差的一半是振幅；\\( x=0 \\) 時值為中線，即是 sin 型。",
        explain: "中線 \\( y=\\tfrac{4+(-2)}2=1 \\)，振幅 \\( \\tfrac{4-(-2)}2=3 \\)。\\( x=0^\\circ \\) 時 \\( y=1 \\) 為中線，且之後上升，故為 \\( 3\\sin x+1 \\)。\\( 3\\cos x+1 \\) 在 \\( x=0^\\circ \\) 時為 4。答案：A。"
    },
    {
        id: "trig10", topic: "trig", section: "A", diff: 2,
        q: "The figure shows a rectangular block \\( ABCDEFGH \\) with a horizontal base \\( ABCD \\). \\( AB = 6 \\) cm, \\( BC = 8 \\) cm and \\( CG = 5 \\) cm. Find the angle between \\( AG \\) and the base \\( ABCD \\), correct to the nearest 0.1°.",
        svg: `<svg viewBox="0 0 290 190" width="290" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="60,160 180,160 180,80 60,80" fill="none" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="180" y1="160" x2="230" y2="125" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="180" y1="80" x2="230" y2="45" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="60" y1="80" x2="110" y2="45" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="110" y1="45" x2="230" y2="45" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="230" y1="125" x2="230" y2="45" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="60" y1="160" x2="110" y2="125" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
        <line x1="110" y1="125" x2="230" y2="125" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
        <line x1="110" y1="125" x2="110" y2="45" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
        <line x1="60" y1="160" x2="230" y2="45" stroke="#ffd166" stroke-width="2"/>
        <line x1="60" y1="160" x2="230" y2="125" stroke="#ff6b9d" stroke-width="1.5" stroke-dasharray="3 3"/>
        <text x="46" y="172" fill="#e2e8f0" font-size="13" font-weight="bold">A</text>
        <text x="182" y="174" fill="#e2e8f0" font-size="13" font-weight="bold">B</text>
        <text x="234" y="132" fill="#e2e8f0" font-size="13" font-weight="bold">C</text>
        <text x="98" y="138" fill="#e2e8f0" font-size="13" font-weight="bold">D</text>
        <text x="46" y="76" fill="#e2e8f0" font-size="13" font-weight="bold">E</text>
        <text x="182" y="76" fill="#e2e8f0" font-size="13" font-weight="bold">F</text>
        <text x="234" y="48" fill="#e2e8f0" font-size="13" font-weight="bold">G</text>
        <text x="100" y="40" fill="#e2e8f0" font-size="13" font-weight="bold">H</text>
        <text x="115" y="176" fill="#4ecca3" font-size="12">6 cm</text>
        <text x="212" y="152" fill="#4ecca3" font-size="12">8 cm</text>
        <text x="236" y="90" fill="#4ecca3" font-size="12">5 cm</text>
    </svg>`,
        opts: ["\\( 32.0^\\circ \\)", "\\( 39.8^\\circ \\)", "\\( 63.4^\\circ \\)", "\\( 26.6^\\circ \\)"],
        ans: 3,
        trick: "線與平面的夾角：先找垂線 \\( CG \\)，投影是 \\( AC \\)（底面對角線，不是 AB 或 BC）。",
        explain: "\\( AG \\) 在底面的投影為 \\( AC \\)，所求為 \\( \\angle GAC \\)。\\( AC=\\sqrt{6^2+8^2}=10 \\)，\\( \\tan\\angle GAC=\\dfrac{5}{10} \\)，故 \\( \\angle GAC=26.6^\\circ \\)。答案：D。（32.0° 用了 BC；39.8° 用了 AB。）"
    },
    {
        id: "trig11", topic: "trig", section: "A", diff: 2,
        q: "A vertical tower stands on level ground. From a point P on the ground, the angle of elevation of the top of the tower is \\( 30^\\circ \\). After walking 40 m directly towards the tower to a point Q, the angle of elevation of the top becomes \\( 45^\\circ \\). Find the height of the tower, correct to 3 significant figures.",
        opts: ["23.1 m", "54.6 m", "14.6 m", "40.0 m"],
        ans: 1,
        trick: "設高 \\( h \\)：\\( PT=h/\\tan30^\\circ \\)、\\( QT=h/\\tan45^\\circ \\)，兩者相減等於 40，不是相加。",
        explain: "\\( \\dfrac{h}{\\tan30^\\circ}-\\dfrac{h}{\\tan45^\\circ}=40 \\Rightarrow h(\\sqrt3-1)=40 \\Rightarrow h=\\dfrac{40}{0.7320}\\approx54.6 \\text{ m} \\)。答案：B。（14.6 是誤用 \\( \\sqrt3+1 \\)。）"
    },
    {
        id: "trig12", topic: "trig", section: "A", diff: 2,
        q: "In \\( \\triangle ABC \\), which of the following is/are true?<br>I. \\( \\sin(A+B)=\\sin C \\)<br>II. \\( \\cos(A+B)=\\cos C \\)<br>III. \\( \\cos(A+B)+\\cos C=0 \\)",
        opts: ["I only", "II only", "I and III only", "II and III only"],
        ans: 2, lockOrder: true,
        trick: "\\( A+B=180^\\circ-C \\)：sin 不變號，cos 與 tan 變號。",
        explain: "\\( A+B=180^\\circ-C \\)。\\( \\sin(180^\\circ-C)=\\sin C \\)（I 對）；\\( \\cos(180^\\circ-C)=-\\cos C \\)，故 II 錯、III 對。答案：C。"
    },
    {
        id: "trig13", topic: "trig", section: "B", diff: 3,
        q: "\\( V\\text{-}ABCD \\) is a right pyramid with a horizontal square base \\( ABCD \\) of side 12 cm. \\( VA = VB = VC = VD = 10 \\) cm. Find the angle between the plane \\( VBC \\) and the base \\( ABCD \\), correct to the nearest 0.1°.",
        svg: `<svg viewBox="0 0 300 190" width="300" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <polygon points="60,150 190,150 250,115 120,115" fill="rgba(78,204,163,0.10)" stroke="none"/>
        <line x1="60" y1="150" x2="190" y2="150" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="190" y1="150" x2="250" y2="115" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="60" y1="150" x2="155" y2="25" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="190" y1="150" x2="155" y2="25" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="250" y1="115" x2="155" y2="25" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="60" y1="150" x2="120" y2="115" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
        <line x1="120" y1="115" x2="250" y2="115" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
        <line x1="120" y1="115" x2="155" y2="25" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
        <line x1="155" y1="25" x2="155" y2="132.5" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="155" y1="132.5" x2="220" y2="132.5" stroke="#ff6b9d" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="155" y1="25" x2="220" y2="132.5" stroke="#ff6b9d" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="46" y="164" fill="#e2e8f0" font-size="13" font-weight="bold">A</text>
        <text x="190" y="166" fill="#e2e8f0" font-size="13" font-weight="bold">B</text>
        <text x="254" y="119" fill="#e2e8f0" font-size="13" font-weight="bold">C</text>
        <text x="106" y="112" fill="#e2e8f0" font-size="13" font-weight="bold">D</text>
        <text x="150" y="16" fill="#e2e8f0" font-size="13" font-weight="bold">V</text>
        <text x="143" y="146" fill="#ffd166" font-size="12" font-weight="bold">O</text>
        <text x="222" y="140" fill="#e2e8f0" font-size="13" font-weight="bold">M</text>
        <text x="110" y="165" fill="#4ecca3" font-size="12">12 cm</text>
        <text x="88" y="82" fill="#4ecca3" font-size="12">10 cm</text>
    </svg>`,
        opts: ["\\( 41.4^\\circ \\)", "\\( 31.9^\\circ \\)", "\\( 53.1^\\circ \\)", "\\( 48.6^\\circ \\)"],
        ans: 0,
        trick: "面與面的夾角：取 BC 中點 M，\\( OM\\perp BC \\) 且 \\( VM\\perp BC \\)，所求為 \\( \\angle VMO \\)（不是 \\( \\angle VAO \\)）。",
        explain: "設 O 為底面中心，M 為 BC 中點，則 \\( OM=6 \\)。\\( VM=\\sqrt{10^2-6^2}=8 \\)。\\( \\cos\\angle VMO=\\dfrac{6}{8} \\)，\\( \\angle VMO=41.4^\\circ \\)。答案：A。（31.9° 是 VA 與底面夾角；53.1° 是 \\( \\cos^{-1}\\tfrac{6}{10} \\)；48.6° 是餘角。）"
    },
    {
        id: "trig14", topic: "trig", section: "B", diff: 3,
        q: "Find the sum of all the solutions of \\( 2\\sin^2 x + 3\\cos x = 3 \\), where \\( 0^\\circ \\le x \\le 360^\\circ \\).",
        opts: ["\\( 360^\\circ \\)", "\\( 540^\\circ \\)", "\\( 720^\\circ \\)", "\\( 1080^\\circ \\)"],
        ans: 2,
        trick: "用 \\( \\sin^2x=1-\\cos^2x \\) 化成 \\( \\cos x \\) 的二次式；\\( \\cos x=1 \\) 有 \\( 0^\\circ \\) 和 \\( 360^\\circ \\) 兩個解。",
        explain: "\\( 2(1-\\cos^2x)+3\\cos x=3 \\Rightarrow 2\\cos^2x-3\\cos x+1=0 \\Rightarrow (2\\cos x-1)(\\cos x-1)=0 \\)。\\( \\cos x=\\tfrac12 \\)：\\( 60^\\circ,300^\\circ \\)；\\( \\cos x=1 \\)：\\( 0^\\circ,360^\\circ \\)。總和 \\( =0+60+300+360=720^\\circ \\)。答案：C。（360° 漏了 \\( \\cos x=1 \\) 的解。）"
    },
    {
        id: "trig15", topic: "trig", section: "B", diff: 3,
        q: "Ship A and ship B leave port O at the same time. Ship A sails 12 km on the bearing of \\( 050^\\circ \\) and ship B sails 18 km on the bearing of \\( 110^\\circ \\). Find the bearing of B from A, correct to the nearest degree.",
        svg: `<svg viewBox="0 0 240 200" width="240" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
        <line x1="70" y1="100" x2="70" y2="18" stroke="#94a3b8" stroke-width="1.5"/>
        <line x1="70" y1="100" x2="125.2" y2="53.7" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="70" y1="100" x2="171.5" y2="136.9" stroke="#56ccf2" stroke-width="2.5"/>
        <line x1="125.2" y1="53.7" x2="171.5" y2="136.9" stroke="#ffd166" stroke-width="1.5" stroke-dasharray="4 3"/>
        <path d="M 70 80 A 20 20 0 0 1 85.3 87.2" fill="none" stroke="#ff6b9d" stroke-width="1.5"/>
        <text x="84" y="78" fill="#ff6b9d" font-size="11">50°</text>
        <path d="M 70 70 A 30 30 0 0 1 97 108" fill="none" stroke="#4ecca3" stroke-width="1.2"/>
        <text x="104" y="104" fill="#4ecca3" font-size="11">110°</text>
        <text x="64" y="14" fill="#94a3b8" font-size="12" font-weight="bold">N</text>
        <text x="56" y="116" fill="#e2e8f0" font-size="13" font-weight="bold">O</text>
        <text x="128" y="50" fill="#e2e8f0" font-size="13" font-weight="bold">A</text>
        <text x="174" y="146" fill="#e2e8f0" font-size="13" font-weight="bold">B</text>
        <text x="86" y="62" fill="#e2e8f0" font-size="12">12 km</text>
        <text x="106" y="136" fill="#e2e8f0" font-size="12">18 km</text>
    </svg>`,
        opts: ["\\( 079^\\circ \\)", "\\( 129^\\circ \\)", "\\( 309^\\circ \\)", "\\( 151^\\circ \\)"],
        ans: 3,
        trick: "\\( \\angle AOB=60^\\circ \\)。先用餘弦公式求 AB，再求 \\( \\angle OAB \\)（用餘弦較安全，避免 sin 的鈍角問題），再由 A 看 O 的方位角 \\( 230^\\circ \\) 減去它。",
        explain: "\\( AB^2=12^2+18^2-2(12)(18)\\cos60^\\circ=252 \\)，\\( AB\\approx15.87 \\)。\\( \\cos\\angle OAB=\\dfrac{12^2+252-18^2}{2(12)(15.87)}=\\dfrac{72}{381}\\Rightarrow\\angle OAB\\approx79.1^\\circ \\)。A 看 O 的方位角為 \\( 050^\\circ+180^\\circ=230^\\circ \\)，B 在其逆時針方向 \\( 79.1^\\circ \\)：\\( 230^\\circ-79.1^\\circ\\approx151^\\circ \\)。答案：D。（129° 誤取 \\( 100.9^\\circ \\)；309° 方向加錯。）"
    },
    {
        id: "trig16", topic: "trig", section: "B", diff: 3,
        q: "A vertical pole stands at H on level ground. A is due south of H and B is due west of H. The angles of elevation of the top of the pole from A and from B are \\( 30^\\circ \\) and \\( 60^\\circ \\) respectively. If \\( AB = 100 \\) m, find the height of the pole, correct to 3 significant figures.",
        opts: ["43.3 m", "54.8 m", "86.6 m", "50.0 m"],
        ans: 1,
        trick: "南與西成直角，\\( \\triangle AHB \\) 在 H 為直角，用畢氏定理，不是 \\( HA+HB=AB \\)。",
        explain: "設高 \\( h \\)：\\( HA=\\dfrac{h}{\\tan30^\\circ}=\\sqrt3h \\)，\\( HB=\\dfrac{h}{\\tan60^\\circ}=\\dfrac{h}{\\sqrt3} \\)。\\( AB^2=3h^2+\\dfrac{h^2}{3}=\\dfrac{10h^2}{3}=10000 \\Rightarrow h^2=3000 \\)，\\( h\\approx54.8 \\) m。答案：B。（43.3 是 \\( HA+HB=100 \\)。）"
    }
);
