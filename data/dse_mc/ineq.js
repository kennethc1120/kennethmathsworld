// Kenneth Mathsland — DSE MC 變體題庫：不等式與線性規劃
DSE_MC_TOPICS.ineq = { id: "ineq", name: "不等式與線性規劃", en: "Inequalities & Linear Programming", icon: "🗺️", color: "#fbbf24", desc: "一元一次與二次不等式、不等式組與線性規劃" };
DSE_MC_BANK.push(
    {
        id: "ineq01", topic: "ineq", section: "A", diff: 1,
        q: "Solve \\( 3(x - 2) < 5x + 4 \\).",
        opts: ["\\( x < -5 \\)", "\\( x > -5 \\)", "\\( x > 5 \\)", "\\( x < 5 \\)"],
        ans: 1,
        trick: "兩邊同除以負數，不等號要反向！",
        explain: "\\( 3x - 6 < 5x + 4 \\Rightarrow -2x < 10 \\)，除以 \\( -2 \\) 後不等號反向，得 \\( x > -5 \\)。"
    },
    {
        id: "ineq02", topic: "ineq", section: "A", diff: 2,
        q: "Solve \\( 2x - 1 > 7 \\) or \\( 3x + 2 < -4 \\).",
        opts: ["\\( x > 4 \\)", "\\( -2 < x < 4 \\)", "\\( x < -2 \\) or \\( x > 4 \\)", "\\( x < -2 \\)"],
        ans: 2,
        trick: "「或」取兩個解集的聯集；兩段方向相反就是兩邊都要。",
        explain: "\\( 2x > 8 \\Rightarrow x > 4 \\)；\\( 3x < -6 \\Rightarrow x < -2 \\)。「或」取聯集：\\( x < -2 \\) 或 \\( x > 4 \\)。"
    },
    {
        id: "ineq03", topic: "ineq", section: "A", diff: 2,
        q: "Solve \\( x^2 - 3x - 10 < 0 \\).",
        opts: ["\\( x < -2 \\) or \\( x > 5 \\)", "\\( -5 < x < 2 \\)", "\\( x < -5 \\) or \\( x > 2 \\)", "\\( -2 < x < 5 \\)"],
        ans: 3,
        trick: "開口向上、「<0」取兩根之間；先因式分解找根。",
        explain: "\\( (x - 5)(x + 2) < 0 \\)，根為 \\( -2 \\)、\\( 5 \\)。開口向上，小於 0 取兩根之間：\\( -2 < x < 5 \\)。"
    },
    {
        id: "ineq04", topic: "ineq", section: "A", diff: 1,
        q: "Solve \\( x^2 \\ge 9x \\).",
        opts: ["\\( x \\le 0 \\) or \\( x \\ge 9 \\)", "\\( 0 \\le x \\le 9 \\)", "\\( x \\ge 9 \\)", "\\( x \\le 9 \\)"],
        ans: 0,
        trick: "千萬不要兩邊除以 \\( x \\)（會漏掉 \\( x \\le 0 \\) 的部分），要移項再因式分解。",
        explain: "\\( x^2 - 9x \\ge 0 \\Rightarrow x(x - 9) \\ge 0 \\)。開口向上，「≥0」取兩根之外：\\( x \\le 0 \\) 或 \\( x \\ge 9 \\)。"
    },
    {
        id: "ineq05", topic: "ineq", section: "A", diff: 2,
        q: "How many integers satisfy \\( -3 \\le 2x + 1 < 9 \\)?",
        opts: ["6", "5", "7", "8"],
        ans: 0,
        trick: "先解出範圍，再留意兩端是「≤」還是「<」。",
        explain: "\\( -4 \\le 2x < 8 \\Rightarrow -2 \\le x < 4 \\)。整數為 \\( -2, -1, 0, 1, 2, 3 \\)，共 6 個。"
    },
    {
        id: "ineq06", topic: "ineq", section: "A", diff: 2,
        q: "Which of the following points satisfies both \\( y > 2x - 1 \\) and \\( x + y < 5 \\)?",
        opts: ["\\( (2, 1) \\)", "\\( (3, 0) \\)", "\\( (0, -2) \\)", "\\( (1, 3) \\)"],
        ans: 3,
        trick: "逐點代入兩條不等式，一條不符即淘汰。",
        explain: "\\( (2,1) \\)：\\( 1 > 3 \\) 不成立。\\( (3,0) \\)：\\( 0 > 5 \\) 不成立。\\( (0,-2) \\)：\\( -2 > -1 \\) 不成立。\\( (1,3) \\)：\\( 3 > 1 \\) 且 \\( 4 < 5 \\)，兩者皆成立。答案為 \\( (1,3) \\)。"
    },
    {
        id: "ineq07", topic: "ineq", section: "A", diff: 2,
        q: "The solution of \\( x^2 - 2x - 8 > 0 \\) is \\( x < -2 \\) or \\( x > 4 \\). Which of the following is/are true?<br>I. \\( x = 5 \\) satisfies the inequality.<br>II. \\( x = 0 \\) satisfies the inequality.<br>III. \\( x = -3 \\) satisfies the inequality.",
        opts: ["I only", "I and II only", "I and III only", "II and III only"],
        ans: 2,
        lockOrder: true,
        trick: "直接對照解集：5 在 \\( x>4 \\)，\\( -3 \\) 在 \\( x<-2 \\)，0 在兩根之間。",
        explain: "I：\\( 5 > 4 \\)，成立。II：\\( 0 \\) 介乎 \\( -2 \\) 與 \\( 4 \\) 之間，\\( 0 - 0 - 8 = -8 < 0 \\)，不成立。III：\\( -3 < -2 \\)，成立。答案：I and III only。"
    },
    {
        id: "ineq08", topic: "ineq", section: "A", diff: 2,
        q: "Let \\( x > y \\) and \\( k < 0 \\). Which of the following is/are true?<br>I. \\( kx > ky \\)<br>II. \\( x - k > y - k \\)<br>III. \\( \\dfrac{x}{k} > \\dfrac{y}{k} \\)",
        opts: ["I only", "II only", "I and III only", "II and III only"],
        ans: 1,
        lockOrder: true,
        trick: "乘或除以負數要反向；加減任何數則不變。",
        explain: "I：乘以負數，應為 \\( kx < ky \\)，錯。II：兩邊減 \\( k \\) 方向不變，對。III：除以負數，應為 \\( \\frac{x}{k} < \\frac{y}{k} \\)，錯。答案：II only。"
    },
    {
        id: "ineq09", topic: "ineq", section: "A", diff: 2,
        q: "The solution of \\( x^2 + bx + c < 0 \\) is \\( -3 < x < 2 \\). Find \\( b \\) and \\( c \\).",
        opts: ["\\( b = -1,\\ c = -6 \\)", "\\( b = 1,\\ c = 6 \\)", "\\( b = -1,\\ c = 6 \\)", "\\( b = 1,\\ c = -6 \\)"],
        ans: 3,
        trick: "由解集寫出 \\( (x-\\alpha)(x-\\beta)<0 \\) 再展開，小心根的符號。",
        explain: "\\( (x + 3)(x - 2) < 0 \\)，展開得 \\( x^2 + x - 6 < 0 \\)。故 \\( b = 1 \\)、\\( c = -6 \\)。"
    },
    {
        id: "ineq10", topic: "ineq", section: "A", diff: 2,
        q: "The figure shows the shaded region (including the boundary) which represents the solution of the system of inequalities \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( x + 2y \\le 8 \\) and \\( 3x + y \\le 9 \\). Find the greatest value of \\( P = 2x + 3y \\) in the region.",
        svg: `<svg viewBox="0 0 280 230" width="280" height="230" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<polygon points="40,200 160,200 120,80 40,40" fill="#56ccf2" fill-opacity="0.3" stroke="#56ccf2" stroke-width="2"/>
<line x1="40" y1="210" x2="40" y2="10" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="30" y1="200" x2="260" y2="200" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="40" y1="40" x2="200" y2="120" stroke="#ffd166" stroke-width="1.5"/>
<line x1="160" y1="200" x2="100" y2="20" stroke="#4ecca3" stroke-width="1.5"/>
<text x="245" y="215" fill="#e2e8f0" font-size="13">x</text>
<text x="48" y="14" fill="#e2e8f0" font-size="13">y</text>
<text x="22" y="214" fill="#e2e8f0" font-size="12">O</text>
<text x="205" y="125" fill="#ffd166" font-size="12">x + 2y = 8</text>
<text x="168" y="190" fill="#4ecca3" font-size="12">3x + y = 9</text>
<text x="165" y="215" fill="#e2e8f0" font-size="12">(3, 0)</text>
<text x="125" y="78" fill="#e2e8f0" font-size="12">(2, 3)</text>
<text x="2" y="44" fill="#e2e8f0" font-size="12">(0, 4)</text>
</svg>`,
        opts: ["12", "13", "15", "18"],
        ans: 1,
        trick: "最大值必在頂點取得；逐一代入頂點，別用不在區域內的角點 \\( (3,4) \\)。",
        explain: "頂點：\\( (0,0) \\)、\\( (3,0) \\)、\\( (2,3) \\)、\\( (0,4) \\)。\\( P \\) 分別為 0、6、13、12。最大值為 13。"
    },
    {
        id: "ineq11", topic: "ineq", section: "A", diff: 2,
        q: "The figure shows a shaded triangular region including its boundary. Which of the following systems of inequalities represents the shaded region?",
        svg: `<svg viewBox="0 0 300 250" width="300" height="250" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<polygon points="80,180 240,180 80,60" fill="#ff6b9d" fill-opacity="0.3" stroke="#ff6b9d" stroke-width="2"/>
<line x1="40" y1="220" x2="40" y2="10" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="30" y1="220" x2="290" y2="220" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="80" y1="215" x2="80" y2="225" stroke="#94a3b8"/>
<text x="275" y="236" fill="#e2e8f0" font-size="13">x</text>
<text x="48" y="14" fill="#e2e8f0" font-size="13">y</text>
<text x="22" y="236" fill="#e2e8f0" font-size="12">O</text>
<text x="40" y="196" fill="#e2e8f0" font-size="12">(1, 1)</text>
<text x="200" y="198" fill="#e2e8f0" font-size="12">(5, 1)</text>
<text x="86" y="58" fill="#e2e8f0" font-size="12">(1, 4)</text>
</svg>`,
        opts: ["\\( x \\ge 1,\\ y \\ge 1,\\ 3x + 4y \\le 19 \\)", "\\( x \\ge 1,\\ y \\ge 1,\\ 3x + 4y \\ge 19 \\)", "\\( x \\le 1,\\ y \\le 1,\\ 3x + 4y \\le 19 \\)", "\\( x \\ge 1,\\ y \\ge 1,\\ 4x + 3y \\le 19 \\)"],
        ans: 0,
        trick: "先求斜線方程，再取區域內一點（如 \\( (2,2) \\)）代入判斷方向。",
        explain: "斜線過 \\( (5,1) \\)、\\( (1,4) \\)，斜率 \\( -\\frac{3}{4} \\)，方程 \\( 3x + 4y = 19 \\)。區域在直線 \\( x=1 \\) 右方、\\( y=1 \\) 上方，並含 \\( (2,2) \\)：\\( 6+8=14 \\le 19 \\)。故為 \\( x \\ge 1,\\ y \\ge 1,\\ 3x + 4y \\le 19 \\)。"
    },
    {
        id: "ineq12", topic: "ineq", section: "A", diff: 2,
        q: "The figure shows the shaded region (including the boundary) with vertices \\( O \\), \\( (6, 0) \\) and \\( (0, 3) \\). Three points are marked: I \\( (1, 2) \\), II \\( (4, 1) \\) and III \\( (5, 1) \\). Which of these points lie(s) in the shaded region?",
        svg: `<svg viewBox="0 0 300 220" width="300" height="220" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<polygon points="40,180 280,180 40,60" fill="#4ecca3" fill-opacity="0.3" stroke="#4ecca3" stroke-width="2"/>
<line x1="40" y1="200" x2="40" y2="10" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="30" y1="180" x2="295" y2="180" stroke="#94a3b8" stroke-width="1.5"/>
<circle cx="80" cy="100" r="3.5" fill="#ffd166"/>
<circle cx="200" cy="140" r="3.5" fill="#ffd166"/>
<circle cx="240" cy="140" r="3.5" fill="#ffd166"/>
<text x="86" y="98" fill="#e2e8f0" font-size="12">I</text>
<text x="206" y="138" fill="#e2e8f0" font-size="12">II</text>
<text x="246" y="138" fill="#e2e8f0" font-size="12">III</text>
<text x="270" y="196" fill="#e2e8f0" font-size="12">(6, 0)</text>
<text x="2" y="64" fill="#e2e8f0" font-size="12">(0, 3)</text>
<text x="22" y="196" fill="#e2e8f0" font-size="12">O</text>
<text x="280" y="170" fill="#e2e8f0" font-size="13">x</text>
<text x="48" y="14" fill="#e2e8f0" font-size="13">y</text>
</svg>`,
        opts: ["I only", "II only", "I and II only", "II and III only"],
        ans: 2,
        lockOrder: true,
        trick: "先由截距得邊界 \\( x + 2y = 6 \\)，再代入各點，邊界上的點也算在內。",
        explain: "邊界為 \\( x + 2y = 6 \\)，區域為 \\( x \\ge 0,\\ y \\ge 0,\\ x + 2y \\le 6 \\)。I：\\( 1+4=5 \\le 6 \\)，在內。II：\\( 4+2=6 \\)，在邊界上，算在內。III：\\( 5+2=7 > 6 \\)，在外。答案：I and II only。"
    },
    {
        id: "ineq13", topic: "ineq", section: "B", diff: 3,
        q: "The figure shows the shaded region (including the boundary) which represents the solution of \\( x \\ge 0 \\), \\( y \\ge 0 \\), \\( x + y \\ge 4 \\) and \\( x + 3y \\ge 6 \\). Find the least value of \\( C = 2x + 3y \\) in the region.",
        svg: `<svg viewBox="0 0 400 290" width="400" height="290" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);">
<polygon points="40,100 160,220 280,260 360,260 360,20 40,20" fill="#ffd166" fill-opacity="0.25" stroke="none"/>
<polyline points="40,100 160,220 280,260" fill="none" stroke="#ffd166" stroke-width="2.5"/>
<line x1="40" y1="100" x2="200" y2="260" stroke="#56ccf2" stroke-width="1.5"/>
<line x1="40" y1="180" x2="280" y2="260" stroke="#4ecca3" stroke-width="1.5"/>
<line x1="40" y1="275" x2="40" y2="10" stroke="#94a3b8" stroke-width="1.5"/>
<line x1="30" y1="260" x2="385" y2="260" stroke="#94a3b8" stroke-width="1.5"/>
<text x="46" y="96" fill="#e2e8f0" font-size="12">(0, 4)</text>
<text x="165" y="215" fill="#e2e8f0" font-size="12">(3, 1)</text>
<text x="262" y="277" fill="#e2e8f0" font-size="12">(6, 0)</text>
<text x="205" y="274" fill="#56ccf2" font-size="12">x + y = 4</text>
<text x="120" y="190" fill="#4ecca3" font-size="12" transform="rotate(18 120 190)">x + 3y = 6</text>
<text x="370" y="276" fill="#e2e8f0" font-size="13">x</text>
<text x="48" y="14" fill="#e2e8f0" font-size="13">y</text>
<text x="22" y="276" fill="#e2e8f0" font-size="12">O</text>
</svg>`,
        opts: ["6", "9", "12", "18"],
        ans: 1,
        trick: "向上無界的區域，最小值仍在頂點；先解出交點 \\( (3,1) \\)，別誤用截距 \\( (0,2) \\)。",
        explain: "頂點：\\( (0,4) \\)、\\( (3,1) \\)（由 \\( x+y=4 \\)、\\( x+3y=6 \\) 解得）、\\( (6,0) \\)。\\( C \\) 分別為 12、9、12。最小值為 9。(0,2) 不在區域內。"
    },
    {
        id: "ineq14", topic: "ineq", section: "B", diff: 3,
        q: "How many integers satisfy both \\( x^2 - x - 12 \\le 0 \\) and \\( 2x + 5 > 0 \\)?",
        opts: ["5", "6", "7", "8"],
        ans: 2,
        trick: "先各自解出範圍再取交集；\\( 2x+5>0 \\) 給 \\( x>-2.5 \\)，整數由 \\( -2 \\) 起。",
        explain: "\\( (x-4)(x+3) \\le 0 \\Rightarrow -3 \\le x \\le 4 \\)。\\( 2x + 5 > 0 \\Rightarrow x > -2.5 \\)。交集 \\( -2.5 < x \\le 4 \\)，整數為 \\( -2, -1, 0, 1, 2, 3, 4 \\)，共 7 個。"
    },
    {
        id: "ineq15", topic: "ineq", section: "B", diff: 3,
        q: "If \\( x^2 + kx + 9 > 0 \\) for all real numbers \\( x \\), find the range of values of \\( k \\).",
        opts: ["\\( -6 < k < 6 \\)", "\\( k < -6 \\) or \\( k > 6 \\)", "\\( -6 \\le k \\le 6 \\)", "\\( -3 < k < 3 \\)"],
        ans: 0,
        trick: "恆正即無實根：判別式 \\( \\Delta < 0 \\)（嚴格小於）；\\( k^2<36 \\) 是介乎 \\( \\pm 6 \\)。",
        explain: "開口向上且恆大於 0，需 \\( \\Delta = k^2 - 36 < 0 \\)，故 \\( -6 < k < 6 \\)。若 \\( k = \\pm 6 \\)，則 \\( x = \\mp 3 \\) 時值為 0，不合。"
    },
    {
        id: "ineq16", topic: "ineq", section: "B", diff: 3,
        q: "A baker makes \\( x \\) cakes and \\( y \\) pies in a day. Each cake needs 3 kg of flour and each pie needs 2 kg of flour. At most 120 kg of flour is available, and at most 50 items can be baked in total. The profit is $50 per cake and $40 per pie. Find the greatest daily profit.",
        opts: ["$2000", "$2100", "$4000", "$2200"],
        ans: 3,
        trick: "列出 \\( 3x+2y\\le120 \\)、\\( x+y\\le50 \\)，求交點 \\( (20,30) \\)，再逐頂點比較。",
        explain: "約束：\\( x,y \\ge 0 \\)、\\( x + y \\le 50 \\)、\\( 3x + 2y \\le 120 \\)。頂點：\\( (0,0) \\)、\\( (40,0) \\)、\\( (20,30) \\)、\\( (0,50) \\)。利潤 \\( P = 50x + 40y \\)：0、2000、2200、2000。最大利潤為 $2200。"
    }
);
