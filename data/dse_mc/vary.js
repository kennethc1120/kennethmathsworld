// Kenneth Mathsland — DSE MC 變體題庫：變分、百分法與估算
DSE_MC_TOPICS.vary = { id: "vary", name: "變分、百分法與估算", en: "Variations, Percentages & Estimation", icon: "⚖️", color: "#f472b6", desc: "正變反變聯變部分變、百分率增減、利息與誤差" };
DSE_MC_BANK.push(
    {
        id: "vary01", topic: "vary", section: "A", diff: 1,
        q: "It is given that \\( y \\) varies directly as \\( \\sqrt{x} \\). When \\( x = 16 \\), \\( y = 12 \\). Find the value of \\( y \\) when \\( x = 49 \\).",
        opts: ["\\( 14 \\)", "\\( 21 \\)", "\\( 28 \\)", "\\( 36 \\)"],
        ans: 1,
        trick: "正變要先寫 \\( y = k\\sqrt{x} \\)，別把根號漏掉。",
        explain: "\\( y = k\\sqrt{x} \\)，\\( 12 = k\\sqrt{16} = 4k \\)，\\( k = 3 \\)。當 \\( x = 49 \\)，\\( y = 3 \\times 7 = 21 \\)。答案：21。"
    },
    {
        id: "vary02", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( y \\) varies inversely as \\( x^2 \\). When \\( x = 4 \\), \\( y = 5 \\). Find the value of \\( y \\) when \\( x = 10 \\).",
        opts: ["\\( 2 \\)", "\\( 8 \\)", "\\( 0.8 \\)", "\\( 1.6 \\)"],
        ans: 2,
        trick: "反變：\\( yx^2 \\) 為常數，別當成 \\( yx \\) 不變。",
        explain: "\\( y = \\dfrac{k}{x^2} \\)，\\( k = 5 \\times 16 = 80 \\)。當 \\( x = 10 \\)，\\( y = \\dfrac{80}{100} = 0.8 \\)。答案：0.8。"
    },
    {
        id: "vary03", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( z \\) varies jointly as \\( x \\) and \\( y^2 \\). When \\( x = 2 \\) and \\( y = 3 \\), \\( z = 24 \\). Find the value of \\( z \\) when \\( x = 3 \\) and \\( y = 6 \\).",
        opts: ["\\( 48 \\)", "\\( 72 \\)", "\\( 96 \\)", "\\( 144 \\)"],
        ans: 3,
        trick: "聯變可用比例：\\( x \\) 變 1.5 倍，\\( y^2 \\) 變 4 倍，共 6 倍。",
        explain: "\\( z = kxy^2 \\)，\\( 24 = k(2)(9) \\)，\\( k = \\dfrac{4}{3} \\)。\\( z = \\dfrac{4}{3}(3)(36) = 144 \\)。答案：144。"
    },
    {
        id: "vary04", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( y \\) is the sum of two parts, one part is a constant and the other part varies directly as \\( x \\). When \\( x = 2 \\), \\( y = 19 \\); when \\( x = 4 \\), \\( y = 31 \\). Find the value of \\( y \\) when \\( x = 5 \\).",
        opts: ["\\( 37 \\)", "\\( 33 \\)", "\\( 39 \\)", "\\( 43 \\)"],
        ans: 0,
        trick: "部分變：設 \\( y = a + kx \\)，兩式相減即得 \\( k \\)。",
        explain: "\\( y = a + kx \\)。\\( 19 = a + 2k \\)，\\( 31 = a + 4k \\)，相減得 \\( k = 6 \\)，\\( a = 7 \\)。\\( x = 5 \\) 時 \\( y = 7 + 30 = 37 \\)。答案：37。"
    },
    {
        id: "vary05", topic: "vary", section: "A", diff: 1,
        q: "After a 25% salary increase, Mary's monthly salary becomes $30 000. Find her original monthly salary.",
        opts: ["$22 500", "$24 000", "$25 000", "$37 500"],
        ans: 1,
        trick: "逆百分法：除以 \\( 1.25 \\)，不是減 25%。",
        explain: "原薪 \\( \\times 1.25 = 30000 \\)，原薪 \\( = 30000 \\div 1.25 = 24000 \\)。答案：$24 000。"
    },
    {
        id: "vary06", topic: "vary", section: "A", diff: 2,
        q: "The marked price of a camera is 40% above its cost. The camera is sold at a discount of 15% on the marked price. Find the percentage profit.",
        opts: ["25%", "21%", "19%", "17%"],
        ans: 2,
        trick: "連乘：\\( 1.4 \\times 0.85 \\)，不要直接 40% − 15%。",
        explain: "設成本為 100，標價 140，售價 \\( 140 \\times 0.85 = 119 \\)。利潤百分率 \\( = 19\\% \\)。答案：19%。"
    },
    {
        id: "vary07", topic: "vary", section: "A", diff: 2,
        q: "Peter deposits $50 000 in a bank at an interest rate of 4% p.a. compounded half-yearly. Find the amount he receives after 2 years, correct to the nearest dollar.",
        opts: ["$54 000", "$54 080", "$58 493", "$54 122"],
        ans: 3,
        trick: "半年結：利率 2%，期數 4。",
        explain: "金額 \\( = 50000(1.02)^4 = 54121.6\\ldots \\approx 54122 \\)。$54 000 為單利，$54 080 為按年複利，$58 493 為用 4% 計 4 期。答案：$54 122。"
    },
    {
        id: "vary08", topic: "vary", section: "A", diff: 2,
        q: "A car was bought for $200 000. Its value depreciates by 15% each year. Find the value of the car after 3 years, correct to the nearest dollar.",
        opts: ["$110 000", "$122 825", "$144 500", "$131 503"],
        ans: 1,
        trick: "每年乘 \\( 0.85 \\)，共三次。",
        explain: "價值 \\( = 200000 \\times 0.85^3 = 200000 \\times 0.614125 = 122825 \\)。答案：$122 825。"
    },
    {
        id: "vary09", topic: "vary", section: "A", diff: 1,
        q: "It is given that \\( a : b = 3 : 4 \\) and \\( b : c = 6 : 5 \\). Find \\( a : c \\).",
        opts: ["\\( 3 : 5 \\)", "\\( 9 : 8 \\)", "\\( 9 : 10 \\)", "\\( 4 : 5 \\)"],
        ans: 2,
        trick: "先把 \\( b \\) 統一：\\( 4 \\) 與 \\( 6 \\) 的最小公倍數是 12。",
        explain: "\\( a:b = 9:12 \\)，\\( b:c = 12:10 \\)，故 \\( a:b:c = 9:12:10 \\)，\\( a:c = 9:10 \\)。答案：9 : 10。"
    },
    {
        id: "vary10", topic: "vary", section: "A", diff: 2,
        q: "A car travels 120 km at 60 km/h and then another 120 km at 40 km/h. Find the average speed of the whole journey.",
        opts: ["48 km/h", "50 km/h", "52 km/h", "45 km/h"],
        ans: 0,
        trick: "平均速率 = 總路程 ÷ 總時間，不是兩速率的平均。",
        explain: "時間 \\( = \\dfrac{120}{60} + \\dfrac{120}{40} = 2 + 3 = 5 \\) h。平均速率 \\( = \\dfrac{240}{5} = 48 \\) km/h。答案：48 km/h。"
    },
    {
        id: "vary11", topic: "vary", section: "A", diff: 1,
        q: "Correct \\( 0.0070563 \\) to 3 significant figures.",
        opts: ["\\( 0.007 \\)", "\\( 0.00705 \\)", "\\( 0.0071 \\)", "\\( 0.00706 \\)"],
        ans: 3,
        trick: "小數前面的 0 不算有效數字，由 7 開始數起。",
        explain: "有效數字由 7 起：7、0、5，下一位是 6，進位，得 \\( 0.00706 \\)。答案：0.00706。"
    },
    {
        id: "vary12", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( y \\) varies inversely as \\( x \\). Which of the following are true?<br>I. \\( y \\) is directly proportional to \\( \\dfrac{1}{x} \\).<br>II. When \\( x \\) is doubled, \\( y \\) is halved.<br>III. When \\( x \\) is increased by 50%, \\( y \\) is decreased by 50%.",
        opts: ["I only", "I and II only", "II and III only", "I, II and III"],
        ans: 1,
        lockOrder: true,
        trick: "\\( x \\) 變 1.5 倍，\\( y \\) 變 \\( \\frac{2}{3} \\)，即減少約 33.3%。",
        explain: "I、II 對。III：\\( x' = 1.5x \\)，\\( y' = \\dfrac{y}{1.5} = \\dfrac{2}{3}y \\)，只減少 \\( 33.\\overline{3}\\% \\)，錯。答案：I and II only。"
    },
    {
        id: "vary13", topic: "vary", section: "B", diff: 3,
        q: "The values of \\( x \\) and \\( y \\) are 20 and 30 respectively, each correct to the nearest integer. Which of the following are true?<br>I. The upper bound of \\( x + y \\) is 51.<br>II. The lower bound of \\( y - x \\) is 10.<br>III. The upper bound of \\( \\dfrac{y}{x} \\) is \\( \\dfrac{30.5}{19.5} \\).",
        opts: ["I and II only", "II and III only", "I and III only", "I, II and III"],
        ans: 2,
        lockOrder: true,
        trick: "減法下限 = 被減數下限 − 減數上限；除法上限 = 上限 ÷ 下限。",
        explain: "I：\\( 20.5 + 30.5 = 51 \\)，對。II：下限 \\( = 29.5 - 20.5 = 9 \\)，不是 10，錯。III：上限 \\( = \\dfrac{30.5}{19.5} \\)，對。答案：I and III only。"
    },
    {
        id: "vary14", topic: "vary", section: "B", diff: 3,
        q: "It is given that \\( y \\) is the sum of two parts, one part varies directly as \\( x \\) and the other part varies directly as \\( x^2 \\). When \\( x = 2 \\), \\( y = 16 \\); when \\( x = 3 \\), \\( y = 33 \\). Find the value of \\( y \\) when \\( x = 4 \\).",
        opts: ["\\( 56 \\)", "\\( 44 \\)", "\\( 50 \\)", "\\( 62 \\)"],
        ans: 0,
        trick: "設 \\( y = ax + bx^2 \\)，兩式各除以 \\( x \\) 後相減，較易解。",
        explain: "\\( 2a + 4b = 16 \\Rightarrow a + 2b = 8 \\)；\\( 3a + 9b = 33 \\Rightarrow a + 3b = 11 \\)。得 \\( b = 3 \\)，\\( a = 2 \\)。\\( x = 4 \\)：\\( y = 8 + 48 = 56 \\)。答案：56。"
    },
    {
        id: "vary15", topic: "vary", section: "B", diff: 3,
        q: "The price of a watch is first increased by 20%. It is then reduced by \\( r\\% \\) so that the final price is 8% higher than the original price. Find \\( r \\).",
        opts: ["\\( 8 \\)", "\\( 12 \\)", "\\( 15 \\)", "\\( 10 \\)"],
        ans: 3,
        trick: "列式 \\( 1.2(1 - r\\%) = 1.08 \\)，折扣是對加價後的價錢計。",
        explain: "\\( 1.2\\left(1 - \\dfrac{r}{100}\\right) = 1.08 \\)，\\( 1 - \\dfrac{r}{100} = 0.9 \\)，\\( r = 10 \\)。答案：10。"
    },
    {
        id: "vary16", topic: "vary", section: "B", diff: 3,
        q: "The radius of a circle is measured as 10 cm, correct to the nearest cm. The area of the circle is calculated using this measured radius. Find the maximum percentage error in the area.",
        opts: ["5%", "10.25%", "9.75%", "10%"],
        ans: 1,
        trick: "面積誤差用 \\( r^2 \\) 計，上限 10.5 的誤差比下限 9.5 的大。",
        explain: "計算面積 \\( = 100\\pi \\)。上限 \\( 10.5^2\\pi = 110.25\\pi \\)，誤差 \\( 10.25\\pi \\)；下限 \\( 9.5^2\\pi = 90.25\\pi \\)，誤差 \\( 9.75\\pi \\)。最大誤差 \\( 10.25\\pi \\)，百分誤差 \\( = \\dfrac{10.25\\pi}{100\\pi} = 10.25\\% \\)。答案：10.25%。"
    }
);
