// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：指數與對數
DSE_MC_BANK.push(
    {
        id: "log17", topic: "log", section: "A", diff: 1,
        q: "Simplify \\( \\frac{(8x^6)^{\\frac{2}{3}}}{4x^{-2}} \\), where \\( x > 0 \\).",
        opts: ["\\( x^2 \\)", "\\( x^6 \\)", "\\( 2x^6 \\)", "\\( 4x^2 \\)"],
        ans: 1,
        trick: "先把 \\( 8 = 2^3 \\) 化為冪，再用指數律 \\( (a^m)^n = a^{mn} \\) 處理分子，最後相除即指數相減。",
        explain: "\\( (8x^6)^{\\frac{2}{3}} = (2^3 x^6)^{\\frac{2}{3}} = 2^2 x^4 = 4x^4 \\)。因此 \\( \\frac{4x^4}{4x^{-2}} = x^{4 - (-2)} = x^6 \\)。"
    },
    {
        id: "log18", topic: "log", section: "A", diff: 1,
        q: "Solve \\( 4^{x+1} = \\frac{1}{8} \\).",
        opts: ["\\( -\\frac{5}{2} \\)", "\\( -\\frac{3}{2} \\)", "\\( -2 \\)", "\\( \\frac{1}{2} \\)"],
        ans: 0,
        trick: "兩邊同時換成以 \\( 2 \\) 為底的冪，再比較指數。",
        explain: "\\( 4^{x+1} = (2^2)^{x+1} = 2^{2x+2} \\)，而 \\( \\frac{1}{8} = 2^{-3} \\)。比較指數得 \\( 2x + 2 = -3 \\)，\\( x = -\\frac{5}{2} \\)。"
    },
    {
        id: "log19", topic: "log", section: "A", diff: 1,
        q: "Find the value of \\( \\log_4 2 + \\log_4 32 \\).",
        opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 8 \\)", "\\( 16 \\)"],
        ans: 1,
        trick: "同底對數相加＝真數相乘。",
        explain: "\\( \\log_4 2 + \\log_4 32 = \\log_4 (2 \\times 32) = \\log_4 64 = \\log_4 4^3 = 3 \\)。"
    },
    {
        id: "log20", topic: "log", section: "A", diff: 2,
        q: "Let \\( \\log 2 = a \\) and \\( \\log 3 = b \\). Express \\( \\log 15 \\) in terms of \\( a \\) and \\( b \\).",
        opts: ["\\( 1 + a - b \\)", "\\( 1 + a + b \\)", "\\( b - a \\)", "\\( 1 - a + b \\)"],
        ans: 3,
        trick: "遇到 \\( 5 \\) 就寫成 \\( \\frac{10}{2} \\)，即 \\( \\log 5 = 1 - \\log 2 \\)。",
        explain: "\\( \\log 15 = \\log (3 \\times 5) = \\log 3 + \\log \\frac{10}{2} = \\log 3 + \\log 10 - \\log 2 = 1 - a + b \\)。"
    },
    {
        id: "log21", topic: "log", section: "A", diff: 1,
        q: "The value of a machine is $60 000 now and depreciates by 15% each year. Find its value after 4 years, correct to the nearest dollar.",
        opts: ["$24 000", "$36 848", "$104 940", "$31 320"],
        ans: 3,
        trick: "每年貶值 15% 即每年乘以 \\( (1 - 0.15) = 0.85 \\)，4 年後乘以 \\( 0.85^4 \\)。",
        explain: "4 年後價值 \\( = 60000 \\times (1 - 0.15)^4 = 60000 \\times 0.85^4 = 31320.375 \\approx $31\\,320 \\)。"
    },
    {
        id: "log22", topic: "log", section: "A", diff: 1,
        q: "Solve \\( \\log_3 (2x - 5) = 2 \\).",
        opts: ["\\( 7 \\)", "\\( \\frac{13}{2} \\)", "\\( \\frac{11}{2} \\)", "\\( \\frac{7}{2} \\)"],
        ans: 0,
        trick: "直接化為指數式：\\( \\log_a M = k \\Rightarrow M = a^k \\)。",
        explain: "\\( 2x - 5 = 3^2 = 9 \\)，故 \\( 2x = 14 \\)，\\( x = 7 \\)（代入驗算 \\( 2(7) - 5 = 9 > 0 \\) 成立）。"
    },
    {
        id: "log23", topic: "log", section: "A", diff: 1,
        q: "Simplify \\( \\frac{\\log 81 - \\log 3}{\\log 9} \\).",
        opts: ["\\( \\frac{2}{3} \\)", "\\( 3 \\)", "\\( \\frac{3}{2} \\)", "\\( \\log 3 \\)"],
        ans: 2,
        trick: "全部寫成 \\( \\log 3 \\) 的倍數即可約去 \\( \\log 3 \\)。",
        explain: "\\( \\frac{\\log 81 - \\log 3}{\\log 9} = \\frac{\\log 27}{\\log 9} = \\frac{3\\log 3}{2\\log 3} = \\frac{3}{2} \\)。"
    },
    {
        id: "log24", topic: "log", section: "A", diff: 2,
        q: "Solve \\( 3^{x+2} - 3^x = 72 \\).",
        opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)"],
        ans: 1,
        trick: "抽出公因式 \\( 3^x \\)，化簡後直接比較指數。",
        explain: "\\( 3^x (3^2 - 1) = 72 \\Rightarrow 8 \\cdot 3^x = 72 \\Rightarrow 3^x = 9 = 3^2 \\)，故 \\( x = 2 \\)。"
    },
    {
        id: "log25", topic: "log", section: "A", diff: 2,
        svg: `<svg viewBox="0 0 280 200" width="280" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><line x1="20" y1="165" x2="260" y2="165" stroke="#e2e8f0" stroke-width="1.5"/><line x1="70" y1="15" x2="70" y2="185" stroke="#e2e8f0" stroke-width="1.5"/><polyline points="20,150 45,143.8 70,135 95,122.6 120,105 145,80.1 170,45 185,17.2" fill="none" stroke="#56ccf2" stroke-width="2.5"/><line x1="170" y1="45" x2="170" y2="165" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,4"/><line x1="70" y1="45" x2="170" y2="45" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,4"/><circle cx="70" cy="135" r="3.5" fill="#ffd166"/><circle cx="170" cy="45" r="3.5" fill="#ffd166"/><text x="56" y="180" fill="#e2e8f0" font-size="12">O</text><text x="252" y="180" fill="#e2e8f0" font-size="13">x</text><text x="76" y="25" fill="#e2e8f0" font-size="13">y</text><text x="55" y="138" fill="#ffd166" font-size="12">3</text><text x="48" y="49" fill="#ffd166" font-size="12">12</text><text x="166" y="180" fill="#ffd166" font-size="12">2</text></svg>`,
        q: "The figure shows the graph of \\( y = ab^x \\), where \\( a \\) and \\( b \\) are constants. Find the values of \\( a \\) and \\( b \\).",
        opts: ["\\( a = 3, b = 4 \\)", "\\( a = 2, b = 3 \\)", "\\( a = 3, b = \\frac{9}{2} \\)", "\\( a = 3, b = 2 \\)"],
        ans: 3,
        trick: "\\( y \\) 軸截距直接給出 \\( a \\)，再代入另一點求 \\( b \\)（注意指數底數 \\( b > 0 \\)）。",
        explain: "圖像過 \\( (0, 3) \\)，得 \\( a b^0 = 3 \\Rightarrow a = 3 \\)。又過 \\( (2, 12) \\)，得 \\( 3b^2 = 12 \\Rightarrow b^2 = 4 \\)。因指數底 \\( b > 0 \\)，故 \\( b = 2 \\)。"
    },
    {
        id: "log26", topic: "log", section: "A", diff: 2,
        q: "Solve \\( \\log_5 (x + 2) + \\log_5 (x - 2) = 1 \\).",
        opts: ["\\( 3 \\)", "\\( 3 \\text{ or } -3 \\)", "\\( \\sqrt{5} \\)", "\\( -3 \\)"],
        ans: 0,
        trick: "合併對數後解二次方程，最後必須檢查真數大於 \\( 0 \\)。",
        explain: "\\( \\log_5 ((x+2)(x-2)) = 1 \\Rightarrow x^2 - 4 = 5 \\Rightarrow x^2 = 9 \\)，得 \\( x = 3 \\) 或 \\( -3 \\)。因 \\( x - 2 > 0 \\) 需 \\( x > 2 \\)，捨去 \\( -3 \\)，故 \\( x = 3 \\)。"
    },
    {
        id: "log27", topic: "log", section: "A", diff: 2,
        q: "After \\( t \\) hours, the number of bacteria in a culture is given by \\( 400 \\times 2^{\\frac{t}{3}} \\). Find the least integer value of \\( t \\) such that the number of bacteria exceeds 50 000.",
        opts: ["7", "18", "20", "21"],
        ans: 3,
        trick: "先化簡成 \\( 2^{\\frac{t}{3}} > 125 \\)，利用 \\( 2^6 = 64 \\) 與 \\( 2^7 = 128 \\) 或取對數估算。",
        explain: "\\( 400 \\times 2^{\\frac{t}{3}} > 50000 \\Rightarrow 2^{\\frac{t}{3}} > 125 \\)。取對數得 \\( \\frac{t}{3} > \\frac{\\log 125}{\\log 2} \\approx 6.966 \\)，故 \\( t > 20.897 \\)。最小整數為 \\( 21 \\)。"
    },
    {
        id: "log28", topic: "log", section: "A", diff: 2,
        q: "The graph of \\( y = \\log_3 x \\) is translated upwards by 2 units and then reflected in the y-axis. Find the equation of the resulting graph.",
        opts: ["\\( y = -\\log_3 x + 2 \\)", "\\( y = \\log_3 (-x) + 2 \\)", "\\( y = \\log_3 (-x + 2) \\)", "\\( y = \\log_3 (x - 2) \\)"],
        ans: 1,
        trick: "向上平移 2 單位是整個式子 \\( +2 \\)；對 y 軸反射是把 \\( x \\) 換成 \\( -x \\)。",
        explain: "向上平移 2 單位得 \\( y = \\log_3 x + 2 \\)；再對 y 軸反射，以 \\( -x \\) 代 \\( x \\)，得 \\( y = \\log_3 (-x) + 2 \\)。"
    },
    {
        id: "log29", topic: "log", section: "A", diff: 2,
        q: "Let \\( 0 < a < 1 \\). Which of the following statements about the graph of \\( y = \\log_a x \\) is/are true?<br>I. The graph lies entirely to the right of the y-axis.<br>II. \\( y \\) increases as \\( x \\) increases.<br>III. The graph passes through \\( (a, 1) \\).",
        opts: ["I only", "I and II only", "I and III only", "II and III only"],
        ans: 2, lockOrder: true,
        trick: "對數定義域永遠是 \\( x > 0 \\)；當底數 \\( 0 < a < 1 \\) 時，圖像由左至右向下遞減。",
        explain: "I：因 \\( x > 0 \\)，圖像全在 y 軸右方，真。II：因 \\( 0 < a < 1 \\)，\\( y \\) 隨 \\( x \\) 增加而減少，假。III：\\( x = a \\) 時 \\( y = \\log_a a = 1 \\)，真。答案：I and III only。"
    },
    {
        id: "log30", topic: "log", section: "A", diff: 2,
        svg: `<svg viewBox="0 0 280 190" width="280" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><line x1="15" y1="130" x2="265" y2="130" stroke="#e2e8f0" stroke-width="1.5"/><line x1="80" y1="15" x2="80" y2="180" stroke="#e2e8f0" stroke-width="1.5"/><line x1="40" y1="15" x2="40" y2="180" stroke="#ff6b9d" stroke-width="1.5" stroke-dasharray="5,4"/><polyline points="46,168.4 50,152 60,130 80,108 100,95 140,78.7 220,60 245,55.8" fill="none" stroke="#56ccf2" stroke-width="2.5"/><line x1="220" y1="60" x2="220" y2="130" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,4"/><line x1="80" y1="60" x2="220" y2="60" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,4"/><circle cx="220" cy="60" r="3.5" fill="#ffd166"/><text x="66" y="145" fill="#e2e8f0" font-size="12">O</text><text x="256" y="144" fill="#e2e8f0" font-size="13">x</text><text x="86" y="25" fill="#e2e8f0" font-size="13">y</text><text x="12" y="30" fill="#ff6b9d" font-size="11">x = -2</text><text x="216" y="145" fill="#ffd166" font-size="12">7</text><text x="66" y="64" fill="#ffd166" font-size="12">2</text></svg>`,
        q: "The figure shows the graph of \\( y = \\log_a (x + b) \\), where \\( a \\) and \\( b \\) are constants. The vertical asymptote of the graph is \\( x = -2 \\) and the graph passes through \\( (7, 2) \\). Find the values of \\( a \\) and \\( b \\).",
        opts: ["\\( a = 3, b = 2 \\)", "\\( a = 3, b = -2 \\)", "\\( a = 9, b = 2 \\)", "\\( a = \\frac{1}{3}, b = 2 \\)"],
        ans: 0,
        trick: "垂直漸近線即真數為 \\( 0 \\) 的位置，故 \\( -2 + b = 0 \\Rightarrow b = 2 \\)。",
        explain: "垂直漸近線為 \\( x = -2 \\)，故 \\( x + b = 0 \\) 於 \\( x = -2 \\)，得 \\( b = 2 \\)。代入 \\( (7, 2) \\)：\\( 2 = \\log_a (7 + 2) = \\log_a 9 \\Rightarrow a^2 = 9 \\)，因底 \\( a > 0 \\)，得 \\( a = 3 \\)。"
    },
    {
        id: "log31", topic: "log", section: "A", diff: 2,
        q: "Solve \\( 5^x = 12 \\), correct to 2 decimal places.",
        opts: ["\\( 0.65 \\)", "\\( 1.54 \\)", "\\( 2.40 \\)", "\\( 1.08 \\)"],
        ans: 1,
        trick: "兩邊取常用對數 \\( \\log \\)，得 \\( x = \\frac{\\log 12}{\\log 5} \\)。",
        explain: "兩邊取對數：\\( x \\log 5 = \\log 12 \\Rightarrow x = \\frac{\\log 12}{\\log 5} \\approx \\frac{1.0792}{0.6990} \\approx 1.54 \\)。"
    },
    {
        id: "log32", topic: "log", section: "A", diff: 2,
        q: "If \\( 2^a = 3^b = 6 \\), find the value of \\( \\frac{1}{a} + \\frac{1}{b} \\).",
        opts: ["\\( \\frac{1}{6} \\)", "\\( 1 \\)", "\\( 6 \\)", "\\( \\log 6 \\)"],
        ans: 1,
        trick: "把 \\( 2 \\) 和 \\( 3 \\) 分別寫成 \\( 6^{\\frac{1}{a}} \\) 和 \\( 6^{\\frac{1}{b}} \\)，再相乘即得 \\( 6 \\)。",
        explain: "由 \\( 2^a = 6 \\) 得 \\( 2 = 6^{\\frac{1}{a}} \\)，同理 \\( 3 = 6^{\\frac{1}{b}} \\)。兩式相乘：\\( 6 = 6^{\\frac{1}{a} + \\frac{1}{b}} \\)，故 \\( \\frac{1}{a} + \\frac{1}{b} = 1 \\)。"
    },
    {
        id: "log33", topic: "log", section: "B", diff: 3,
        q: "Let \\( \\log_2 3 = p \\) and \\( \\log_3 5 = q \\). Express \\( \\log_{15} 18 \\) in terms of \\( p \\) and \\( q \\).",
        opts: ["\\( \\frac{2p + 1}{p(q + 1)} \\)", "\\( \\frac{p + 2}{p(q + 1)} \\)", "\\( \\frac{2p + 1}{q + 1} \\)", "\\( \\frac{p + 2}{pq + 1} \\)"],
        ans: 0,
        trick: "利用換底公式全部轉成以共同數字 \\( 3 \\)（或 \\( 2 \\)）為底，再分解 \\( 18 = 2 \\times 3^2 \\)、\\( 15 = 3 \\times 5 \\)。",
        explain: "換成以 \\( 3 \\) 為底：\\( \\log_3 2 = \\frac{1}{p} \\)，\\( \\log_3 5 = q \\)。故 \\( \\log_{15} 18 = \\frac{\\log_3 (2 \\times 3^2)}{\\log_3 (3 \\times 5)} = \\frac{\\frac{1}{p} + 2}{1 + q} = \\frac{2p + 1}{p(q + 1)} \\)。"
    },
    {
        id: "log34", topic: "log", section: "B", diff: 3,
        q: "Solve \\( \\log_2 x + 2\\log_x 2 = 3 \\).",
        opts: ["\\( x = 1 \\) or \\( 2 \\)", "\\( x = 2 \\) only", "\\( x = 2 \\) or \\( 4 \\)", "\\( x = 2 \\) or \\( 8 \\)"],
        ans: 2,
        trick: "利用倒數關係 \\( \\log_x 2 = \\frac{1}{\\log_2 x} \\)，設 \\( u = \\log_2 x \\) 化為二次方程。",
        explain: "設 \\( u = \\log_2 x \\)，方程化為 \\( u + \\frac{2}{u} = 3 \\Rightarrow u^2 - 3u + 2 = 0 \\)，解得 \\( u = 1 \\) 或 \\( 2 \\)。故 \\( x = 2^1 = 2 \\) 或 \\( x = 2^2 = 4 \\)（兩者皆符合 \\( x > 0, x \\neq 1 \\)）。"
    },
    {
        id: "log35", topic: "log", section: "B", diff: 3,
        svg: `<svg viewBox="0 0 280 200" width="280" height="200" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><line x1="15" y1="165" x2="265" y2="165" stroke="#e2e8f0" stroke-width="1.5"/><line x1="140" y1="15" x2="140" y2="185" stroke="#e2e8f0" stroke-width="1.5"/><polyline points="50,161.7 95,155 140,135 185,75 203,25.3" fill="none" stroke="#56ccf2" stroke-width="2.2"/><polyline points="50,157.5 95,150 140,135 185,105 230,45 239,27.2" fill="none" stroke="#4ecca3" stroke-width="2.2"/><polyline points="41,27.2 50,45 95,105 140,135 185,150 230,157.5" fill="none" stroke="#ffd166" stroke-width="2.2"/><circle cx="140" cy="135" r="3" fill="#e2e8f0"/><text x="126" y="180" fill="#e2e8f0" font-size="12">O</text><text x="256" y="180" fill="#e2e8f0" font-size="13">x</text><text x="146" y="24" fill="#e2e8f0" font-size="13">y</text><text x="127" y="146" fill="#e2e8f0" font-size="11">1</text><text x="206" y="28" fill="#56ccf2" font-size="12">y = a<tspan dy="-5" font-size="9">x</tspan></text><text x="234" y="54" fill="#4ecca3" font-size="12">y = b<tspan dy="-5" font-size="9">x</tspan></text><text x="18" y="34" fill="#ffd166" font-size="12">y = c<tspan dy="-5" font-size="9">x</tspan></text></svg>`,
        q: "The figure shows the graphs of \\( y = a^x \\), \\( y = b^x \\) and \\( y = c^x \\) on the same rectangular coordinate system, where \\( a, b \\) and \\( c \\) are positive constants. Which of the following must be true?<br>I. \\( a > b > 1 \\)<br>II. \\( c > 1 \\)<br>III. \\( ab > c \\)",
        opts: ["I only", "I and II only", "I and III only", "II and III only"],
        ans: 2, lockOrder: true,
        trick: "在 \\( x = 1 \\) 畫一條垂直線，與各曲線交點的 \\( y \\) 坐標就是底數 \\( a, b, c \\) 的大小！",
        explain: "由圖可見 \\( y = a^x \\) 與 \\( y = b^x \\) 均遞增且在 \\( x > 0 \\) 時 \\( a^x > b^x \\)，故 \\( a > b > 1 \\)（I 真）。\\( y = c^x \\) 遞減，故 \\( 0 < c < 1 \\)（II 假）。因 \\( a > 1 \\) 且 \\( b > 1 \\)，故 \\( ab > 1 > c \\)（III 真）。答案：I and III only。"
    },
    {
        id: "log36", topic: "log", section: "B", diff: 3,
        q: "Solve \\( \\log_{0.5} (2x - 3) > -2 \\).",
        opts: ["\\( x > \\frac{7}{2} \\)", "\\( x < \\frac{7}{2} \\)", "\\( \\frac{3}{2} < x < \\frac{5}{2} \\)", "\\( \\frac{3}{2} < x < \\frac{7}{2} \\)"],
        ans: 3,
        trick: "底數 \\( 0.5 < 1 \\)，去對數時不等號必須反向，而且別忘了真數 \\( > 0 \\)！",
        explain: "定義域：\\( 2x - 3 > 0 \\Rightarrow x > \\frac{3}{2} \\)。因底數 \\( 0.5 < 1 \\)，不等號反向：\\( 2x - 3 < (0.5)^{-2} = 4 \\Rightarrow x < \\frac{7}{2} \\)。合併得 \\( \\frac{3}{2} < x < \\frac{7}{2} \\)。"
    },
    {
        id: "log37", topic: "log", section: "B", diff: 3,
        q: "Let \\( \\alpha \\) and \\( \\beta \\) be the roots of the equation \\( 4^x - 7 \\cdot 2^x + 8 = 0 \\). Find \\( \\alpha + \\beta \\).",
        opts: ["\\( 3 \\)", "\\( 7 \\)", "\\( 8 \\)", "\\( \\log_2 7 \\)"],
        ans: 0,
        trick: "設 \\( u = 2^x \\) 後，兩根之積 \\( u_1 u_2 = 2^{\\alpha + \\beta} \\) 直接對應 \\( \\alpha + \\beta \\)！",
        explain: "設 \\( u = 2^x \\)，得 \\( u^2 - 7u + 8 = 0 \\)（\\( \\Delta = 49 - 32 = 17 > 0 \\)，兩根均為正）。由根與係數關係，\\( u_1 u_2 = 2^\\alpha \\cdot 2^\\beta = 2^{\\alpha + \\beta} = 8 = 2^3 \\)，故 \\( \\alpha + \\beta = 3 \\)。"
    },
    {
        id: "log38", topic: "log", section: "B", diff: 3,
        q: "Find the smallest positive integer \\( n \\) such that \\( \\left(\\frac{3}{4}\\right)^n < 0.002 \\).",
        opts: ["21", "22", "23", "24"],
        ans: 1,
        trick: "取對數時留意 \\( \\log \\frac{3}{4} < 0 \\)，兩邊同除負數要反轉不等號。",
        explain: "兩邊取對數：\\( n \\log \\left(\\frac{3}{4}\\right) < \\log 0.002 \\)。因 \\( \\log \\left(\\frac{3}{4}\\right) \\approx -0.12494 < 0 \\)，故 \\( n > \\frac{-2.69897}{-0.12494} \\approx 21.60 \\)。最小正整數為 \\( 22 \\)。"
    },
    {
        id: "log39", topic: "log", section: "B", diff: 3,
        q: "If \\( \\log_2 (x - y) = 3 \\) and \\( \\log_2 x + \\log_2 y = 4 + \\log_2 3 \\), find the value of \\( x + y \\).",
        opts: ["8", "12", "20", "16"],
        ans: 3,
        trick: "先化為 \\( x - y = 8 \\) 與 \\( xy = 48 \\)，再用 \\( (x + y)^2 = (x - y)^2 + 4xy \\) 秒殺。",
        explain: "由 \\( \\log_2 (x - y) = 3 \\) 得 \\( x - y = 8 \\)；由 \\( \\log_2 (xy) = \\log_2 (16 \\times 3) \\) 得 \\( xy = 48 \\)。因 \\( x, y > 0 \\)，\\( (x + y)^2 = 8^2 + 4(48) = 256 \\)，故 \\( x + y = 16 \\)。"
    },
    {
        id: "log40", topic: "log", section: "B", diff: 3,
        svg: `<svg viewBox="0 0 280 190" width="280" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><line x1="15" y1="145" x2="265" y2="145" stroke="#e2e8f0" stroke-width="1.5"/><line x1="70" y1="15" x2="70" y2="178" stroke="#e2e8f0" stroke-width="1.5"/><line x1="40" y1="32.5" x2="220" y2="167.5" stroke="#56ccf2" stroke-width="2.5"/><circle cx="70" cy="55" r="3.5" fill="#ffd166"/><circle cx="190" cy="145" r="3.5" fill="#ffd166"/><text x="56" y="160" fill="#e2e8f0" font-size="12">O</text><text x="256" y="160" fill="#e2e8f0" font-size="13">x</text><text x="78" y="24" fill="#e2e8f0" font-size="13">log<tspan dy="4" font-size="9">2</tspan><tspan dy="-4" font-size="13"> y</tspan></text><text x="54" y="60" fill="#ffd166" font-size="12">3</text><text x="186" y="162" fill="#ffd166" font-size="12">3</text></svg>`,
        q: "The figure shows the linear relation between \\( x \\) and \\( \\log_2 y \\). It is given that \\( y = ab^x \\), where \\( a \\) and \\( b \\) are constants. Find the values of \\( a \\) and \\( b \\).",
        opts: ["\\( a = 3, b = -1 \\)", "\\( a = 8, b = 2 \\)", "\\( a = 8, b = \\frac{1}{2} \\)", "\\( a = 9, b = \\frac{1}{3} \\)"],
        ans: 2,
        trick: "寫出直線方程 \\( \\log_2 y = mx + c \\) 後，再以 \\( 2 \\) 為底還原 \\( y = 2^c \\cdot (2^m)^x \\)。",
        explain: "直線過 \\( (0, 3) \\) 與 \\( (3, 0) \\)，斜率 \\( = -1 \\)，截距 \\( = 3 \\)，故 \\( \\log_2 y = -x + 3 \\)。化為指數式：\\( y = 2^{-x + 3} = 8 \\left(\\frac{1}{2}\\right)^x \\)，因此 \\( a = 8, b = \\frac{1}{2} \\)。"
    },
    {
        id: "log41", topic: "log", section: "B", diff: 3,
        q: "Solve \\( \\log_4 (3x + 7) - \\log_2 (x - 1) = 0 \\).",
        opts: ["\\( 6 \\)", "\\( -1 \\)", "\\( 6 \\text{ or } -1 \\)", "\\( 9 \\)"],
        ans: 0,
        trick: "把 \\( \\log_4 M \\) 換成 \\( \\frac{1}{2}\\log_2 M \\)，再把 \\( 2 \\) 移到右邊變平方，最後檢查真數 \\( > 0 \\)。",
        explain: "\\( \\frac{1}{2}\\log_2 (3x + 7) = \\log_2 (x - 1) \\Rightarrow 3x + 7 = (x - 1)^2 = x^2 - 2x + 1 \\)，即 \\( x^2 - 5x - 6 = 0 \\)，得 \\( x = 6 \\) 或 \\( -1 \\)。因 \\( x - 1 > 0 \\) 需 \\( x > 1 \\)，捨去 \\( -1 \\)，故 \\( x = 6 \\)。"
    },
    {
        id: "log42", topic: "log", section: "B", diff: 3,
        q: "If \\( 2^x = 3^y = 6^z \\), where \\( x, y, z \\) are non-zero real numbers, express \\( z \\) in terms of \\( x \\) and \\( y \\).",
        opts: ["\\( x + y \\)", "\\( \\frac{x + y}{xy} \\)", "\\( \\frac{xy}{x - y} \\)", "\\( \\frac{xy}{x + y} \\)"],
        ans: 3,
        trick: "設三者等於常數 \\( k \\)，寫出 \\( 2 = k^{\\frac{1}{x}}, 3 = k^{\\frac{1}{y}}, 6 = k^{\\frac{1}{z}} \\)，再利用 \\( 2 \\times 3 = 6 \\)。",
        explain: "設 \\( 2^x = 3^y = 6^z = k \\)，則 \\( 2 = k^{\\frac{1}{x}} \\)、\\( 3 = k^{\\frac{1}{y}} \\)、\\( 6 = k^{\\frac{1}{z}} \\)。因 \\( 2 \\times 3 = 6 \\)，得 \\( \\frac{1}{x} + \\frac{1}{y} = \\frac{1}{z} \\)，整理得 \\( z = \\frac{xy}{x + y} \\)。"
    },
    {
        id: "log43", topic: "log", section: "B", diff: 4,
        svg: `<svg viewBox="0 0 280 190" width="280" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><line x1="15" y1="145" x2="265" y2="145" stroke="#e2e8f0" stroke-width="1.5"/><line x1="60" y1="15" x2="60" y2="178" stroke="#e2e8f0" stroke-width="1.5"/><line x1="30" y1="50" x2="245" y2="157.5" stroke="#4ecca3" stroke-width="2.5"/><circle cx="60" cy="65" r="3.5" fill="#ffd166"/><circle cx="220" cy="145" r="3.5" fill="#ffd166"/><text x="46" y="160" fill="#e2e8f0" font-size="12">O</text><text x="234" y="162" fill="#e2e8f0" font-size="12">log<tspan dy="4" font-size="9">4</tspan><tspan dy="-4" font-size="12"> x</tspan></text><text x="68" y="24" fill="#e2e8f0" font-size="12">log<tspan dy="4" font-size="9">4</tspan><tspan dy="-4" font-size="12"> y</tspan></text><text x="45" y="70" fill="#ffd166" font-size="12">2</text><text x="216" y="162" fill="#ffd166" font-size="12">4</text></svg>`,
        q: "The figure shows the linear relation between \\( \\log_4 x \\) and \\( \\log_4 y \\). The straight line passes through \\( (0, 2) \\) and \\( (4, 0) \\). Which of the following is/are true?<br>I. \\( y = 16x^{-\\frac{1}{2}} \\)<br>II. \\( x^2 y = 256 \\)<br>III. When \\( x = 64 \\), \\( y = 2 \\).",
        opts: ["I only", "I and II only", "I and III only", "II and III only"],
        ans: 2, lockOrder: true,
        trick: "雙對數直線代表冪函數 \\( y = kx^n \\)：斜率就是指數 \\( n \\)，縱截距 \\( c \\) 對應 \\( k = 4^c \\)。",
        explain: "由圖得直線方程為 \\( \\log_4 y = -\\frac{1}{2}\\log_4 x + 2 \\)，即 \\( \\log_4 y = \\log_4 (16 x^{-\\frac{1}{2}}) \\)，故 \\( y = 16x^{-\\frac{1}{2}} \\)（I 真）。平方得 \\( xy^2 = 256 \\)，而非 \\( x^2 y = 256 \\)（II 假）。當 \\( x = 64 \\) 時，\\( y = 16(64)^{-\\frac{1}{2}} = \\frac{16}{8} = 2 \\)（III 真）。答案：I and III only。"
    },
    {
        id: "log44", topic: "log", section: "B", diff: 4,
        q: "If \\( \\log_2 a, \\log_2 b, \\log_2 c \\) form an arithmetic sequence and \\( a + c = 20 \\), \\( b = 8 \\), find the value of \\( a^2 + c^2 \\).",
        opts: ["336", "368", "144", "272"],
        ans: 3,
        trick: "對數成等差數列 \\( \\Rightarrow \\) 原數 \\( a, b, c \\) 成等比數列，即 \\( ac = b^2 \\)！",
        explain: "因 \\( \\log_2 a, \\log_2 b, \\log_2 c \\) 成等差數列，故 \\( 2\\log_2 b = \\log_2 a + \\log_2 c \\Rightarrow ac = b^2 = 64 \\)。利用完全平方公式：\\( a^2 + c^2 = (a + c)^2 - 2ac = 20^2 - 2(64) = 272 \\)。"
    },
    {
        id: "log45", topic: "log", section: "B", diff: 4,
        q: "Let \\( \\{T_n\\} \\) be a geometric sequence with positive terms. If \\( \\log_3 T_2 + \\log_3 T_8 = 6 \\) and \\( \\log_3 T_3 = 5 \\), find the sum to infinity of the sequence \\( \\{T_n\\} \\).",
        opts: ["\\( \\frac{729}{2} \\)", "\\( \\frac{2187}{2} \\)", "\\( \\frac{6561}{2} \\)", "\\( 6561 \\)"],
        ans: 2,
        trick: "利用等比中項 \\( T_2 T_8 = T_5^2 \\) 先求 \\( T_5 \\)，再結合 \\( T_3 \\) 求公比 \\( r \\) 與首項 \\( T_1 \\)。",
        explain: "\\( \\log_3 (T_2 T_8) = 6 \\Rightarrow T_2 T_8 = 3^6 \\)。由等比性質 \\( T_5^2 = T_2 T_8 = 3^6 \\) 且各項為正，得 \\( T_5 = 3^3 \\)。又 \\( T_3 = 3^5 \\)，故 \\( r^2 = \\frac{T_5}{T_3} = 3^{-2} \\Rightarrow r = \\frac{1}{3} \\)，且 \\( T_1 = \\frac{T_3}{r^2} = 3^7 \\)。無限項之和 \\( S_\\infty = \\frac{3^7}{1 - \\frac{1}{3}} = \\frac{3^8}{2} = \\frac{6561}{2} \\)。"
    },
    {
        id: "log46", topic: "log", section: "B", diff: 4,
        q: "Let \\( \\alpha \\) and \\( \\beta \\) be the roots of the equation \\( (\\log_3 x)^2 - 5\\log_3 x + 2 = 0 \\). Find the value of \\( \\log_\\alpha \\beta + \\log_\\beta \\alpha \\).",
        opts: ["\\( \\frac{21}{2} \\)", "\\( \\frac{25}{2} \\)", "\\( \\frac{29}{2} \\)", "\\( 21 \\)"],
        ans: 0,
        trick: "全部換成以 \\( 3 \\) 為底，設 \\( u_1 = \\log_3 \\alpha, u_2 = \\log_3 \\beta \\)，原式即 \\( \\frac{u_2}{u_1} + \\frac{u_1}{u_2} \\)！",
        explain: "設 \\( u = \\log_3 x \\)，則 \\( u_1 = \\log_3 \\alpha \\) 與 \\( u_2 = \\log_3 \\beta \\) 為 \\( u^2 - 5u + 2 = 0 \\) 之根，故 \\( u_1 + u_2 = 5 \\)、\\( u_1 u_2 = 2 \\)。換底得 \\( \\log_\\alpha \\beta + \\log_\\beta \\alpha = \\frac{u_2}{u_1} + \\frac{u_1}{u_2} = \\frac{(u_1 + u_2)^2 - 2u_1 u_2}{u_1 u_2} = \\frac{25 - 4}{2} = \\frac{21}{2} \\)。"
    },
    {
        id: "log47", topic: "log", section: "B", diff: 4,
        svg: `<svg viewBox="0 0 280 190" width="280" height="190" style="max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);"><line x1="15" y1="155" x2="265" y2="155" stroke="#e2e8f0" stroke-width="1.5"/><line x1="50" y1="15" x2="50" y2="178" stroke="#e2e8f0" stroke-width="1.5"/><line x1="25" y1="114.75" x2="250" y2="32" stroke="#56ccf2" stroke-width="2.5"/><circle cx="82" cy="99" r="3.5" fill="#ffd166"/><circle cx="210" cy="43" r="3.5" fill="#ffd166"/><text x="36" y="170" fill="#e2e8f0" font-size="12">O</text><text x="256" y="170" fill="#e2e8f0" font-size="13">x</text><text x="58" y="24" fill="#e2e8f0" font-size="13">log<tspan dy="4" font-size="9">2</tspan><tspan dy="-4" font-size="13"> y</tspan></text><text x="86" y="114" fill="#ffd166" font-size="12">(1, 2)</text><text x="200" y="34" fill="#ffd166" font-size="12">(5, 4)</text></svg>`,
        q: "The figure shows the linear relation between \\( x \\) and \\( \\log_2 y \\). The straight line passes through \\( (1, 2) \\) and \\( (5, 4) \\). Let \\( y_n \\) be the value of \\( y \\) when \\( x = 2n - 1 \\) for \\( n = 1, 2, 3, \\dots \\). Find \\( y_1 + y_2 + y_3 + \\dots + y_8 \\).",
        opts: ["508", "510", "1020", "1024"],
        ans: 2,
        trick: "先由兩點求直線方程，代入 \\( x = 2n - 1 \\) 後發現 \\( \\{y_n\\} \\) 是首項為 \\( 4 \\)、公比為 \\( 2 \\) 的等比數列！",
        explain: "直線斜率 \\( = \\frac{4 - 2}{5 - 1} = \\frac{1}{2} \\)，方程為 \\( \\log_2 y - 2 = \\frac{1}{2}(x - 1) \\Rightarrow \\log_2 y = \\frac{x + 3}{2} \\)。代入 \\( x = 2n - 1 \\) 得 \\( \\log_2 y_n = n + 1 \\Rightarrow y_n = 2^{n+1} \\)。因此 \\( y_1 + \\dots + y_8 = 4 + 8 + \\dots + 512 = \\frac{4(2^8 - 1)}{2 - 1} = 1020 \\)。"
    },
    {
        id: "log48", topic: "log", section: "B", diff: 4,
        q: "Find the range of values of \\( k \\) such that the equation \\( 4^x - k \\cdot 2^{x+1} + k + 2 = 0 \\) has two distinct real roots.",
        opts: ["\\( k < -1 \\) or \\( k > 2 \\)", "\\( k > 2 \\)", "\\( k > -2 \\)", "\\( k < -2 \\) or \\( k > 2 \\)"],
        ans: 1,
        trick: "設 \\( u = 2^x > 0 \\)，原方程有兩個相異實根 \\( \\Leftrightarrow \\) 二次方程有兩個相異「正」根：必須同時滿足 \\( \\Delta > 0 \\)、兩根之和 \\( > 0 \\) 與兩根之積 \\( > 0 \\)！",
        explain: "設 \\( u = 2^x \\)，方程化為 \\( u^2 - 2ku + (k + 2) = 0 \\)。欲使 \\( x \\) 有兩個相異實根，\\( u \\) 必須有兩個相異正根：(1) \\( \\Delta = 4k^2 - 4(k + 2) > 0 \\Rightarrow (k - 2)(k + 1) > 0 \\Rightarrow k < -1 \\) 或 \\( k > 2 \\)；(2) 兩根之和 \\( 2k > 0 \\Rightarrow k > 0 \\)；(3) 兩根之積 \\( k + 2 > 0 \\Rightarrow k > -2 \\)。綜合三條件得 \\( k > 2 \\)。"
    }
);
