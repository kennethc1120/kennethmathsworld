// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：指數與對數
DSE_MC_BANK.push(
    {
        id: "log89", topic: "log", section: "A", diff: 1,
        q: "Evaluate \\( \\log_3 81 + \\log_5 \\dfrac{1}{25} \\).",
        opts: ["\\( 2 \\)", "\\( 6 \\)", "\\( -2 \\)", "\\( 3 \\)"],
        ans: 0,
        trick: "把真數寫成底數的冪：\\( 81 = 3^4 \\)、\\( \\dfrac{1}{25} = 5^{-2} \\)。",
        explain: "\\( \\log_3 3^4 + \\log_5 5^{-2} = 4 + (-2) = 2 \\)。答案：A。"
    },
    {
        id: "log90", topic: "log", section: "A", diff: 1,
        q: "Evaluate \\( \\log 40 + \\log 5 - \\log 2 \\).",
        opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( 10 \\)", "\\( 20 \\)"],
        ans: 1,
        trick: "同底對數相加真數相乘、相減真數相除。",
        explain: "\\( \\log 40 + \\log 5 - \\log 2 = \\log\\left(\\dfrac{40 \\times 5}{2}\\right) = \\log 100 = 2 \\)。答案：B。"
    },
    {
        id: "log91", topic: "log", section: "A", diff: 1,
        q: "Solve \\( 9^x = 27^{x - 1} \\).",
        opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( 3 \\)", "\\( -3 \\)"],
        ans: 2,
        trick: "兩邊同化為以 3 為底的冪，再令指數相等。",
        explain: "\\( (3^2)^x = (3^3)^{x - 1} \\Rightarrow 3^{2x} = 3^{3x - 3} \\Rightarrow 2x = 3x - 3 \\Rightarrow x = 3 \\)。答案：C。"
    },
    {
        id: "log92", topic: "log", section: "A", diff: 1,
        q: "If \\( \\log_2 (3x + 1) = 4 \\), find the value of \\( x \\).",
        opts: ["\\( 3 \\)", "\\( 4 \\)", "\\( 6 \\)", "\\( 5 \\)"],
        ans: 3,
        trick: "利用對數定義 \\( \\log_a M = N \\iff M = a^N \\)。",
        explain: "\\( 3x + 1 = 2^4 = 16 \\Rightarrow 3x = 15 \\Rightarrow x = 5 \\)。答案：D。"
    },
    {
        id: "log93", topic: "log", section: "A", diff: 1,
        q: "Simplify \\( \\dfrac{\\log 27}{\\log 9} \\).",
        opts: ["\\( 3 \\)", "\\( \\dfrac{3}{2} \\)", "\\( \\dfrac{2}{3} \\)", "\\( \\log 3 \\)"],
        ans: 1,
        trick: "切勿約簡真數寫成 \\( \\log 3 \\)！應把 27 與 9 均化為 3 的冪。",
        explain: "\\( \\dfrac{\\log 3^3}{\\log 3^2} = \\dfrac{3\\log 3}{2\\log 3} = \\dfrac{3}{2} \\)。答案：B。"
    },
    {
        id: "log94", topic: "log", section: "A", diff: 1,
        q: "If \\( \\log 3 = p \\) and \\( \\log 5 = q \\), express \\( \\log 75 \\) in terms of \\( p \\) and \\( q \\).",
        opts: ["\\( 2p + q \\)", "\\( pq^2 \\)", "\\( p + 2q \\)", "\\( p + q^2 \\)"],
        ans: 2,
        trick: "先把 75 質因數分解：\\( 75 = 3 \\times 5^2 \\)。",
        explain: "\\( \\log 75 = \\log(3 \\times 5^2) = \\log 3 + 2\\log 5 = p + 2q \\)。答案：C。"
    },
    {
        id: "log95", topic: "log", section: "A", diff: 1,
        q: "Evaluate \\( \\log_2 5 \\times \\log_5 8 \\).",
        opts: ["\\( 3 \\)", "\\( 4 \\)", "\\( \\dfrac{8}{5} \\)", "\\( \\log_2 13 \\)"],
        ans: 0,
        trick: "利用換底公式連鎖約簡：\\( \\log_a b \\cdot \\log_b c = \\log_a c \\)。",
        explain: "\\( \\log_2 5 \\times \\log_5 8 = \\dfrac{\\log 5}{\\log 2} \\times \\dfrac{\\log 8}{\\log 5} = \\dfrac{\\log 8}{\\log 2} = \\log_2 8 = 3 \\)。答案：A。"
    },
    {
        id: "log96", topic: "log", section: "A", diff: 2,
        q: "Solve \\( 2^{2x} - 5(2^x) + 4 = 0 \\).",
        opts: ["\\( 1 \\text{ or } 4 \\)", "\\( 0 \\text{ or } 2 \\)", "\\( 1 \\text{ or } 2 \\)", "\\( 2 \\text{ only} \\)"],
        ans: 1,
        trick: "設 \\( u = 2^x \\) 解出 \\( u = 1, 4 \\) 後，切記還原求出 \\( x = 0, 2 \\)！",
        explain: "設 \\( u = 2^x \\)，則 \\( u^2 - 5u + 4 = 0 \\Rightarrow (u - 1)(u - 4) = 0 \\Rightarrow 2^x = 1 \\) 或 \\( 4 \\)，解得 \\( x = 0 \\) 或 \\( 2 \\)。答案：B。"
    },
    {
        id: "log97", topic: "log", section: "A", diff: 2,
        q: "Solve \\( \\log(x + 2) + \\log(x - 1) = 1 \\).",
        opts: ["\\( -4 \\text{ or } 3 \\)", "\\( 4 \\text{ only} \\)", "\\( -3 \\text{ or } 4 \\)", "\\( 3 \\text{ only} \\)"],
        ans: 3,
        trick: "解對數方程後必須檢查真數大於 0，\\( x = -4 \\) 須捨去！",
        explain: "\\( \\log[(x + 2)(x - 1)] = 1 \\Rightarrow (x + 2)(x - 1) = 10 \\Rightarrow x^2 + x - 12 = 0 \\Rightarrow (x + 4)(x - 3) = 0 \\)，得 \\( x = -4 \\)（捨去，因真數須為正）或 \\( x = 3 \\)。答案：D。"
    },
    {
        id: "log98", topic: "log", section: "A", diff: 2,
        q: "If \\( \\log_a x = 2 \\) and \\( \\log_a y = 5 \\), find the value of \\( \\log_a\\left(\\dfrac{x^3}{\\sqrt{y}}\\right) \\).",
        opts: ["\\( \\dfrac{7}{2} \\)", "\\( \\dfrac{1}{2} \\)", "\\( \\dfrac{17}{2} \\)", "\\( 1 \\)"],
        ans: 0,
        trick: "拆成 \\( 3\\log_a x - \\dfrac{1}{2}\\log_a y \\) 直接代入。",
        explain: "\\( \\log_a\\left(\\dfrac{x^3}{\\sqrt{y}}\\right) = 3\\log_a x - \\dfrac{1}{2}\\log_a y = 3(2) - \\dfrac{1}{2}(5) = 6 - \\dfrac{5}{2} = \\dfrac{7}{2} \\)。答案：A。"
    },
    {
        id: "log99", topic: "log", section: "A", diff: 2,
        q: "The half-life of a radioactive substance is 4 years. Initially, there is 160 g of the substance. Find the remaining mass of the substance after 12 years.",
        opts: ["\\( 40\\text{ g} \\)", "\\( 10\\text{ g} \\)", "\\( 20\\text{ g} \\)", "\\( 5\\text{ g} \\)"],
        ans: 2,
        trick: "12 年包含 \\( \\dfrac{12}{4} = 3 \\) 個半衰期，剩餘質量為原來的 \\( \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8} \\)。",
        explain: "經過 \\( \\dfrac{12}{4} = 3 \\) 個半衰期，剩餘質量 \\( = 160 \\times \\left(\\dfrac{1}{2}\\right)^3 = 20\\text{ g} \\)。答案：C。"
    },
    {
        id: "log100", topic: "log", section: "A", diff: 2,
        q: "If \\( \\log 3 = a \\), express \\( \\log 0.03 \\) in terms of \\( a \\).",
        opts: ["\\( a - 2 \\)", "\\( 2 - a \\)", "\\( -2a \\)", "\\( \\dfrac{a}{100} \\)"],
        ans: 0,
        trick: "把 \\( 0.03 \\) 寫成科學記數法 \\( 3 \\times 10^{-2} \\) 再取常用對數。",
        explain: "\\( \\log 0.03 = \\log(3 \\times 10^{-2}) = \\log 3 + \\log 10^{-2} = a - 2 \\)。答案：A。"
    },
    {
        id: "log101", topic: "log", section: "A", diff: 2,
        q: "Simplify \\( \\log_9 (27^x) - \\log_3 (9^x) \\).",
        opts: ["\\( \\dfrac{x}{2} \\)", "\\( -\\dfrac{x}{2} \\)", "\\( -x \\)", "\\( 0 \\)"],
        ans: 1,
        trick: "利用 \\( \\log_{a^m}(a^n) = \\dfrac{n}{m} \\) 迅速化簡兩項。",
        explain: "\\( \\log_9(27^x) = x\\log_{3^2}(3^3) = \\dfrac{3}{2}x \\)；\\( \\log_3(9^x) = x\\log_3(3^2) = 2x \\)。兩者相減得 \\( \\dfrac{3}{2}x - 2x = -\\dfrac{x}{2} \\)。答案：B。"
    },
    {
        id: "log102", topic: "log", section: "A", diff: 2,
        q: "The magnitude \\( M \\) of an earthquake on the Richter scale is given by \\( M = \\dfrac{2}{3}\\log E - K \\), where \\( E \\) is the energy released and \\( K \\) is a constant. If the magnitude of Earthquake A is 2 higher than that of Earthquake B, how many times is the energy released by Earthquake A as great as that of Earthquake B?",
        opts: ["\\( 100 \\)", "\\( 300 \\)", "\\( 200 \\)", "\\( 1000 \\)"],
        ans: 3,
        trick: "兩式相減消去 \\( K \\)，解出 \\( \\log\\dfrac{E_A}{E_B} = 3 \\)。",
        explain: "\\( M_A - M_B = \\dfrac{2}{3}\\log\\left(\\dfrac{E_A}{E_B}\\right) = 2 \\Rightarrow \\log\\left(\\dfrac{E_A}{E_B}\\right) = 3 \\Rightarrow \\dfrac{E_A}{E_B} = 10^3 = 1000 \\)。答案：D。"
    },
    {
        id: "log103", topic: "log", section: "A", diff: 3,
        q: "Solve \\( 3^{2x + 1} - 10(3^x) + 3 = 0 \\).",
        opts: ["\\( -1 \\text{ or } 1 \\)", "\\( \\dfrac{1}{3} \\text{ or } 3 \\)", "\\( 0 \\text{ or } 1 \\)", "\\( 1 \\text{ only} \\)"],
        ans: 0,
        trick: "把 \\( 3^{2x + 1} \\) 改寫為 \\( 3(3^x)^2 \\)，再設 \\( u = 3^x \\) 十字相乘。",
        explain: "原式化為 \\( 3(3^x)^2 - 10(3^x) + 3 = 0 \\Rightarrow (3 \\cdot 3^x - 1)(3^x - 3) = 0 \\)，得 \\( 3^x = \\dfrac{1}{3} = 3^{-1} \\) 或 \\( 3^x = 3^1 \\)，故 \\( x = -1 \\) 或 \\( 1 \\)。答案：A。"
    },
    {
        id: "log104", topic: "log", section: "A", diff: 3,
        q: "The sound intensity level \\( L \\) (in dB) is given by \\( L = 10\\log\\left(\\dfrac{I}{I_0}\\right) \\), where \\( I \\) is the sound intensity and \\( I_0 \\) is a constant. If one machine produces a sound intensity level of 75 dB, find the total sound intensity level when 4 identical machines operate simultaneously, correct to 1 decimal place. (Given \\( \\log 2 \\approx 0.3010 \\).)",
        opts: ["\\( 79.0\\text{ dB} \\)", "\\( 81.0\\text{ dB} \\)", "\\( 85.0\\text{ dB} \\)", "\\( 300.0\\text{ dB} \\)"],
        ans: 1,
        trick: "聲強疊加（\\( 4I \\)），但分貝不能直接乘 4，只增加 \\( 10\\log 4 \\approx 6.0\\text{ dB} \\)！",
        explain: "總聲強為 \\( 4I \\)，總聲強級 \\( = 10\\log\\left(\\dfrac{4I}{I_0}\\right) = 10\\log 4 + 10\\log\\left(\\dfrac{I}{I_0}\\right) = 20\\log 2 + 75 \\approx 6.02 + 75 \\approx 81.0\\text{ dB} \\)。答案：B。"
    },
    {
        id: "log105", topic: "log", section: "A", diff: 3,
        q: "Solve \\( \\log_2 (x - 2) + \\log_4 (x - 2) = 3 \\).",
        opts: ["\\( 4 \\)", "\\( 5 \\)", "\\( 6 \\)", "\\( 10 \\)"],
        ans: 2,
        trick: "把 \\( \\log_4(x - 2) \\) 換成以 2 為底：\\( \\dfrac{1}{2}\\log_2(x - 2) \\)。",
        explain: "\\( \\log_2(x - 2) + \\dfrac{1}{2}\\log_2(x - 2) = 3 \\Rightarrow \\dfrac{3}{2}\\log_2(x - 2) = 3 \\Rightarrow \\log_2(x - 2) = 2 \\Rightarrow x - 2 = 4 \\Rightarrow x = 6 \\)。答案：C。"
    },
    {
        id: "log106", topic: "log", section: "A", diff: 3,
        q: "If \\( \\log_2 3 = a \\) and \\( \\log_2 5 = b \\), express \\( \\log_{15} 12 \\) in terms of \\( a \\) and \\( b \\).",
        opts: ["\\( \\dfrac{2a}{a + b} \\)", "\\( \\dfrac{a + 2}{ab} \\)", "\\( \\dfrac{a + b}{a + 2} \\)", "\\( \\dfrac{a + 2}{a + b} \\)"],
        ans: 3,
        trick: "全換成以 2 為底，再把 12 與 15 質因數分解。",
        explain: "\\( \\log_{15} 12 = \\dfrac{\\log_2 12}{\\log_2 15} = \\dfrac{\\log_2(2^2 \\times 3)}{\\log_2(3 \\times 5)} = \\dfrac{2 + \\log_2 3}{\\log_2 3 + \\log_2 5} = \\dfrac{a + 2}{a + b} \\)。答案：D。"
    },
    {
        id: "log107", topic: "log", section: "A", diff: 3,
        q: "The value \\( \\$V \\) of a car after \\( t \\) years is given by \\( V = 240\\,000(0.85)^t \\). Find the least integer value of \\( t \\) such that the value of the car is less than $100 000. (Given \\( \\log 2 \\approx 0.3010 \\), \\( \\log 3 \\approx 0.4771 \\), \\( \\log 17 \\approx 1.2304 \\).)",
        opts: ["\\( 5 \\)", "\\( 7 \\)", "\\( 6 \\)", "\\( 8 \\)"],
        ans: 2,
        trick: "取對數後兩邊同除以負數 \\( \\log 0.85 \\) 時，不等號方向必須反轉！",
        explain: "由 \\( 240\\,000(0.85)^t < 100\\,000 \\) 得 \\( (0.85)^t < \\dfrac{5}{12} \\)。兩邊取對數：\\( t\\log(0.85) < \\log\\dfrac{5}{12} \\)。因 \\( \\log 0.85 \\approx -0.0706 < 0 \\) 且 \\( \\log\\dfrac{5}{12} \\approx -0.3802 \\)，得 \\( t > \\dfrac{-0.3802}{-0.0706} \\approx 5.38 \\)，故最小整數 \\( t = 6 \\)。答案：C。"
    },
    {
        id: "log108", topic: "log", section: "A", diff: 3,
        q: "Let \\( a > 0 \\) and \\( a \\neq 1 \\). The graph of \\( y = a^x \\) is reflected about the straight line \\( y = x \\) to obtain a curve \\( C \\). Which of the following is the equation of \\( C \\)?",
        opts: ["\\( y = \\log_a x \\)", "\\( y = a^{-x} \\)", "\\( y = -a^x \\)", "\\( y = -\\log_a x \\)"],
        ans: 0,
        trick: "沿直線 \\( y = x \\) 反射即把方程中的 \\( x \\) 與 \\( y \\) 互換（互為反函數）。",
        explain: "把 \\( y = a^x \\) 中的 \\( x \\) 與 \\( y \\) 互換得 \\( x = a^y \\)，化為對數形式即 \\( y = \\log_a x \\)。答案：A。"
    },
    {
        id: "log109", topic: "log", section: "B", diff: 3,
        q: "The graph of \\( \\log_2 y \\) against \\( x \\) is a straight line with slope \\( -2 \\) and vertical intercept \\( 3 \\). Express \\( y \\) in terms of \\( x \\).",
        opts: ["\\( y = 8(4)^x \\)", "\\( y = 8\\left(\\dfrac{1}{4}\\right)^x \\)", "\\( y = 3\\left(\\dfrac{1}{4}\\right)^x \\)", "\\( y = 8\\left(\\dfrac{1}{2}\\right)^x \\)"],
        ans: 1,
        trick: "先寫直線方程 \\( \\log_2 y = -2x + 3 \\)，再用 \\( y = 2^{-2x + 3} = 2^3 \\cdot (2^{-2})^x \\)。",
        explain: "由直線方程得 \\( \\log_2 y = -2x + 3 \\Rightarrow y = 2^{-2x + 3} = 2^3 \\cdot (2^{-2})^x = 8\\left(\\dfrac{1}{4}\\right)^x \\)。答案：B。"
    },
    {
        id: "log110", topic: "log", section: "B", diff: 3,
        q: "The graph of \\( \\log_3 y \\) against \\( \\log_3 x \\) is a straight line passing through \\( (1, 1) \\) and \\( (3, -3) \\). Express \\( y \\) in terms of \\( x \\).",
        opts: ["\\( y = \\dfrac{9}{x^2} \\)", "\\( y = 27x^2 \\)", "\\( y = \\dfrac{27}{x^2} \\)", "\\( y = \\dfrac{3}{x^2} \\)"],
        ans: 2,
        trick: "先求斜率 \\( -2 \\) 及縱截距 \\( 3 \\)，再把常數 3 寫成 \\( \\log_3 27 \\) 合併。",
        explain: "斜率 \\( = \\dfrac{-3 - 1}{3 - 1} = -2 \\)。直線方程為 \\( \\log_3 y - 1 = -2(\\log_3 x - 1) \\Rightarrow \\log_3 y = -2\\log_3 x + 3 = \\log_3\\left(\\dfrac{27}{x^2}\\right) \\)，故 \\( y = \\dfrac{27}{x^2} \\)。答案：C。"
    },
    {
        id: "log111", topic: "log", section: "B", diff: 3,
        q: "The graph of \\( \\log_4 y \\) against \\( x \\) is a straight line with horizontal intercept \\( -2 \\) and vertical intercept \\( 3 \\). If \\( y = ab^x \\), find the values of \\( a \\) and \\( b \\).",
        opts: ["\\( a = 16, b = 8 \\)", "\\( a = 64, b = 4 \\)", "\\( a = 8, b = 64 \\)", "\\( a = 64, b = 8 \\)"],
        ans: 3,
        trick: "兩點 \\( (-2, 0) \\) 與 \\( (0, 3) \\) 斜率為 \\( \\dfrac{3}{2} \\)，記得 \\( b = 4^{\\frac{3}{2}} = 8 \\)、\\( a = 4^3 = 64 \\)。",
        explain: "直線過 \\( (-2, 0) \\) 及 \\( (0, 3) \\)，斜率 \\( = \\dfrac{3 - 0}{0 - (-2)} = \\dfrac{3}{2} \\)。故 \\( \\log_4 y = \\dfrac{3}{2}x + 3 \\Rightarrow y = 4^3 \\cdot (4^{\\frac{3}{2}})^x = 64 \\cdot 8^x \\)，得 \\( a = 64, b = 8 \\)。答案：D。"
    },
    {
        id: "log112", topic: "log", section: "B", diff: 3,
        q: "Let \\( a \\) and \\( b \\) be positive constants not equal to 1. On the same rectangular coordinate system, the graphs of \\( y = a^x \\) and \\( y = b^x \\) are both strictly decreasing, and for \\( x > 0 \\), the graph of \\( y = a^x \\) lies above the graph of \\( y = b^x \\). Which of the following must be true?<br>I. \\( 0 < b < a < 1 \\)<br>II. \\( \\log_a b > 1 \\)<br>III. \\( a^{-1} < b^{-1} \\)",
        opts: ["I only", "I and III only", "II and III only", "I, II and III"],
        ans: 3,
        trick: "取特例 \\( a = \\dfrac{1}{2}, b = \\dfrac{1}{4} \\) 可極速驗證 I、II、III 全對！",
        explain: "兩圖均嚴格遞減知 \\( 0 < a, b < 1 \\)；取 \\( x = 1 \\) 得 \\( a > b \\)，故 \\( 0 < b < a < 1 \\)（I 正確）。因底數 \\( 0 < a < 1 \\)，對數函數遞減，由 \\( b < a \\) 得 \\( \\log_a b > \\log_a a = 1 \\)（II 正確）。又 \\( 0 < b < a \\Rightarrow \\dfrac{1}{a} < \\dfrac{1}{b} \\)（III 正確）。答案：D。"
    },
    {
        id: "log113", topic: "log", section: "B", diff: 3,
        q: "Solve \\( \\log_x 8 + \\log_2 x = 4 \\), where \\( x > 0 \\) and \\( x \\neq 1 \\).",
        opts: ["\\( 2 \\text{ or } 8 \\)", "\\( 1 \\text{ or } 3 \\)", "\\( 2 \\text{ or } 4 \\)", "\\( 8 \\text{ only} \\)"],
        ans: 0,
        trick: "利用 \\( \\log_x 8 = \\dfrac{3}{\\log_2 x} \\) 化為關於 \\( u = \\log_2 x \\) 的二次方程。",
        explain: "設 \\( u = \\log_2 x \\)，則 \\( \\dfrac{3}{u} + u = 4 \\Rightarrow u^2 - 4u + 3 = 0 \\Rightarrow u = 1 \\) 或 \\( 3 \\)。故 \\( x = 2^1 = 2 \\) 或 \\( x = 2^3 = 8 \\)。答案：A。"
    },
    {
        id: "log114", topic: "log", section: "B", diff: 3,
        q: "If \\( a \\) and \\( b \\) are positive numbers such that \\( \\log_2(a^2 b) = 5 \\) and \\( \\log_2\\left(\\dfrac{a}{b}\\right) = 1 \\), find the value of \\( \\log_2(ab) \\).",
        opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 6 \\)"],
        ans: 1,
        trick: "把兩條對數式拆開當作二元一次聯立方程，解出 \\( \\log_2 a \\) 與 \\( \\log_2 b \\)。",
        explain: "兩式展開為 \\( 2\\log_2 a + \\log_2 b = 5 \\) 及 \\( \\log_2 a - \\log_2 b = 1 \\)。相加得 \\( 3\\log_2 a = 6 \\Rightarrow \\log_2 a = 2 \\)，代回得 \\( \\log_2 b = 1 \\)。故 \\( \\log_2(ab) = 2 + 1 = 3 \\)。答案：B。"
    },
    {
        id: "log115", topic: "log", section: "B", diff: 4,
        q: "The graph of \\( \\log_4 y \\) against \\( \\log_2 x \\) is a straight line with slope \\( \\dfrac{3}{2} \\) passing through \\( (2, 1) \\). Which of the following relates \\( x \\) and \\( y \\)?",
        opts: ["\\( y = \\dfrac{x^3}{4} \\)", "\\( y = \\dfrac{x^3}{8} \\)", "\\( y = \\dfrac{x^3}{16} \\)", "\\( y = \\dfrac{x^{\\frac{3}{2}}}{16} \\)"],
        ans: 2,
        trick: "超級陷阱！縱軸底數是 4、橫軸底數是 2，必須先把 \\( \\log_4 y \\) 換成 \\( \\dfrac{1}{2}\\log_2 y \\)！",
        explain: "直線方程為 \\( \\log_4 y - 1 = \\dfrac{3}{2}(\\log_2 x - 2) \\Rightarrow \\log_4 y = \\dfrac{3}{2}\\log_2 x - 2 \\)。換底得 \\( \\dfrac{1}{2}\\log_2 y = \\dfrac{3}{2}\\log_2 x - 2 \\Rightarrow \\log_2 y = 3\\log_2 x - 4 = \\log_2\\left(\\dfrac{x^3}{16}\\right) \\)，故 \\( y = \\dfrac{x^3}{16} \\)。答案：C。"
    },
    {
        id: "log116", topic: "log", section: "B", diff: 4,
        q: "Let \\( a \\) and \\( b \\) be positive constants such that \\( y = ab^x \\). The graph of \\( \\log_2 y \\) against \\( x \\) is a straight line with positive slope and negative vertical intercept. Which of the following must be true?<br>I. \\( 0 < a < 1 \\)<br>II. \\( b > 1 \\)<br>III. \\( ab > 1 \\)",
        opts: ["I and II only", "II only", "I and III only", "I, II and III"],
        ans: 0,
        trick: "縱截距 \\( \\log_2 a < 0 \\) 代表 \\( 0 < a < 1 \\)（而非 \\( a < 0 \\)）；斜率 \\( \\log_2 b > 0 \\) 代表 \\( b > 1 \\)。",
        explain: "兩邊取以 2 為底的對數得 \\( \\log_2 y = (\\log_2 b)x + \\log_2 a \\)。斜率 \\( \\log_2 b > 0 \\Rightarrow b > 1 \\)（II 正確）；縱截距 \\( \\log_2 a < 0 \\Rightarrow 0 < a < 1 \\)（I 正確）。III 反例：取 \\( a = \\dfrac{1}{4}, b = 2 \\)，則 \\( ab = \\dfrac{1}{2} < 1 \\)（錯誤）。答案：A。"
    },
    {
        id: "log117", topic: "log", section: "B", diff: 4,
        q: "If \\( \\alpha \\) and \\( \\beta \\) are the roots of the equation \\( 4^x - 7(2^x) + 8 = 0 \\), find the value of \\( \\alpha + \\beta \\).",
        opts: ["\\( 7 \\)", "\\( 3 \\)", "\\( 8 \\)", "\\( \\log_2 7 \\)"],
        ans: 1,
        trick: "方程無需硬求根！設 \\( u = 2^x \\)，兩根之積 \\( 2^{\\alpha} \\cdot 2^{\\beta} = 8 \\) 即得 \\( \\alpha + \\beta \\)。",
        explain: "設 \\( u = 2^x \\)，則 \\( u^2 - 7u + 8 = 0 \\) 的兩正實根為 \\( 2^{\\alpha} \\) 及 \\( 2^{\\beta} \\)（因 \\( \\Delta = 17 > 0 \\)、和為 7、積為 8）。由韋達定理，\\( 2^{\\alpha} \\cdot 2^{\\beta} = 8 \\Rightarrow 2^{\\alpha + \\beta} = 2^3 \\Rightarrow \\alpha + \\beta = 3 \\)。答案：B。"
    },
    {
        id: "log118", topic: "log", section: "B", diff: 4,
        q: "Let \\( a \\) and \\( b \\) be real numbers such that \\( 0 < a < 1 < b \\). Which of the following must be true?<br>I. \\( \\log_a b < 0 \\)<br>II. \\( \\log_b a < 0 \\)<br>III. \\( \\log_a b + \\log_b a \\le -2 \\)",
        opts: ["I only", "I and II only", "II and III only", "I, II and III"],
        ans: 3,
        trick: "設 \\( t = -\\log_a b > 0 \\)，則 III 為 \\( -\\left(t + \\dfrac{1}{t}\\right) = -\\left[\\left(\\sqrt{t} - \\dfrac{1}{\\sqrt{t}}\\right)^2 + 2\\right] \\le -2 \\)！",
        explain: "因 \\( 0 < a < 1 < b \\)，\\( \\log a < 0 < \\log b \\)，故 \\( \\log_a b = \\dfrac{\\log b}{\\log a} < 0 \\)（I 正確）且 \\( \\log_b a = \\dfrac{1}{\\log_a b} < 0 \\)（II 正確）。設 \\( t = -\\log_a b > 0 \\)，則 \\( \\log_a b + \\log_b a = -t - \\dfrac{1}{t} = -2 - \\dfrac{(t - 1)^2}{t} \\le -2 \\)（III 正確）。答案：D。"
    },
    {
        id: "log119", topic: "log", section: "B", diff: 4,
        q: "If \\( x \\) and \\( y \\) are positive real numbers such that \\( \\log_2 x + \\log_4 y = 3 \\) and \\( \\log_4 x + \\log_2 y = 6 \\), find the value of \\( xy \\).",
        opts: ["\\( 32 \\)", "\\( 128 \\)", "\\( 64 \\)", "\\( 512 \\)"],
        ans: 2,
        trick: "把 \\( \\log_4 \\) 換成 \\( \\dfrac{1}{2}\\log_2 \\)，兩式直接相加即可秒求 \\( \\log_2(xy) \\)！",
        explain: "化為 \\( \\log_2 x + \\dfrac{1}{2}\\log_2 y = 3 \\) 及 \\( \\dfrac{1}{2}\\log_2 x + \\log_2 y = 6 \\)。兩式相加得 \\( \\dfrac{3}{2}(\\log_2 x + \\log_2 y) = 9 \\Rightarrow \\log_2(xy) = 6 \\Rightarrow xy = 2^6 = 64 \\)（可驗證解得 \\( x = 1, y = 64 \\) 均為正數）。答案：C。"
    },
    {
        id: "log120", topic: "log", section: "B", diff: 4,
        q: "Let \\( k \\) be a real constant. If the equation \\( 4^x - 2k(2^x) + (k + 6) = 0 \\) has two distinct real roots, find the range of values of \\( k \\).",
        opts: ["\\( k < -2 \\text{ or } k > 3 \\)", "\\( k \\ge 3 \\)", "\\( k > -6 \\)", "\\( k > 3 \\)"],
        ans: 3,
        trick: "設 \\( u = 2^x > 0 \\)，必須要求二次方程有兩個「相異正實根」，切勿只看 \\( \\Delta > 0 \\)！",
        explain: "設 \\( u = 2^x > 0 \\)，則 \\( u^2 - 2ku + (k + 6) = 0 \\) 須有兩相異正根：(1) \\( \\Delta = 4k^2 - 4(k + 6) > 0 \\Rightarrow (k - 3)(k + 2) > 0 \\Rightarrow k < -2 \\) 或 \\( k > 3 \\)；(2) 兩根之和 \\( 2k > 0 \\Rightarrow k > 0 \\)；(3) 兩根之積 \\( k + 6 > 0 \\Rightarrow k > -6 \\)。取交集得 \\( k > 3 \\)。答案：D。"
    }
);
