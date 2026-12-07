// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：變分、百分法與估算
DSE_MC_BANK.push(
    {
        id: "vary17", topic: "vary", section: "A", diff: 1,
        q: "Round off \\( 0.039\\,964 \\) to 3 significant figures.",
        opts: ["\\( 0.0400 \\)", "\\( 0.04 \\)", "\\( 0.0399 \\)", "\\( 0.040 \\)"],
        ans: 0,
        trick: "小數點後首個非零數字起計 3 個有效數字，進位後尾隨的零必須保留。",
        explain: "從左起第一個非零數字 \\( 3 \\) 開始數 3 個有效數字為 \\( 3, 9, 9 \\)，第四位為 \\( 6 \\ge 5 \\) 需進位，得 \\( 0.0400 \\)（保留 3 位有效數字）。答案：\\( 0.0400 \\)。"
    },
    {
        id: "vary18", topic: "vary", section: "A", diff: 1,
        q: "It is given that \\( y \\) varies directly as \\( x^3 \\). When \\( x = 2 \\), \\( y = 32 \\). Find the value of \\( y \\) when \\( x = 5 \\).",
        opts: ["\\( 80 \\)", "\\( 500 \\)", "\\( 200 \\)", "\\( 1000 \\)"],
        ans: 1,
        trick: "正變設 \\( y = kx^3 \\)，注意是三次方。",
        explain: "設 \\( y = kx^3 \\)。當 \\( x = 2 \\) 時，\\( 32 = k(2^3) = 8k \\)，得 \\( k = 4 \\)。當 \\( x = 5 \\) 時，\\( y = 4 \\times 5^3 = 4 \\times 125 = 500 \\)。答案：500。"
    },
    {
        id: "vary19", topic: "vary", section: "A", diff: 1,
        q: "If \\( 3x = 4y \\) and \\( 5y = 2z \\), where \\( x, y, z \\) are non-zero numbers, find \\( x : y : z \\).",
        opts: ["\\( 3 : 4 : 10 \\)", "\\( 6 : 8 : 15 \\)", "\\( 8 : 6 : 15 \\)", "\\( 4 : 3 : 10 \\)"],
        ans: 2,
        trick: "先寫出 \\( x:y = 4:3 \\) 及 \\( y:z = 2:5 \\)（交叉對應），再通分 \\( y \\)。",
        explain: "由 \\( 3x = 4y \\) 得 \\( x : y = 4 : 3 = 8 : 6 \\)；由 \\( 5y = 2z \\) 得 \\( y : z = 2 : 5 = 6 : 15 \\)。因此 \\( x : y : z = 8 : 6 : 15 \\)。答案：\\( 8 : 6 : 15 \\)。"
    },
    {
        id: "vary20", topic: "vary", section: "A", diff: 1,
        q: "A sum of $24 000 is deposited at an interest rate of 3.5% p.a. simple interest. Find the total amount after 4 years.",
        opts: ["$3 360", "$24 840", "$27 540", "$27 360"],
        ans: 3,
        trick: "單利計算：本利和 \\( = P(1 + rt) \\)，別只算利息。",
        explain: "利息 \\( = 24000 \\times 3.5\\% \\times 4 = 3360 \\)，本利和 \\( = 24000 + 3360 = 27360 \\)。答案：$27 360。"
    },
    {
        id: "vary21", topic: "vary", section: "A", diff: 1,
        q: "The price of a jacket is reduced from $640 to $544. Find the percentage decrease in its price.",
        opts: ["15%", "17.6%", "85%", "12%"],
        ans: 0,
        trick: "百分減少 \\( = \\dfrac{\\text{減少量}}{\\text{原價}} \\times 100\\% \\)，分母是原價 640。",
        explain: "減少量 \\( = 640 - 544 = 96 \\)，百分減少 \\( = \\dfrac{96}{640} \\times 100\\% = 15\\% \\)。答案：15%。"
    },
    {
        id: "vary22", topic: "vary", section: "A", diff: 1,
        q: "The weight of a parcel is measured as 2.4 kg, correct to the nearest 0.1 kg. Find the percentage error of this measurement, correct to 2 significant figures.",
        opts: ["4.2%", "2.1%", "2.0%", "0.021%"],
        ans: 1,
        trick: "最大絕對誤差為刻度間距的一半（\\( 0.05 \\) kg），再除以量度值。",
        explain: "最大絕對誤差 \\( = \\dfrac{0.1}{2} = 0.05 \\) kg。百分誤差 \\( = \\dfrac{0.05}{2.4} \\times 100\\% \\approx 2.083\\% \\approx 2.1\\% \\)。答案：2.1%。"
    },
    {
        id: "vary23", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( y \\) varies inversely as \\( \\sqrt{x} \\). If \\( x \\) is decreased by 36%, then \\( y \\) is",
        opts: ["decreased by 25%", "increased by 20%", "increased by 25%", "decreased by 20%"],
        ans: 2,
        trick: "\\( x \\) 變為 \\( 0.64x \\)，開方後為 \\( 0.8\\sqrt{x} \\)，反變即除以 \\( 0.8 \\)（等於乘 \\( 1.25 \\)）。",
        explain: "設新值 \\( x' = 0.64x \\)，則 \\( y' = \\dfrac{k}{\\sqrt{0.64x}} = \\dfrac{k}{0.8\\sqrt{x}} = 1.25y \\)，故 \\( y \\) 增加了 25%。答案：increased by 25%。"
    },
    {
        id: "vary24", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( z \\) varies directly as \\( x^2 \\) and inversely as \\( y \\). If \\( x \\) is increased by 20% and \\( y \\) is decreased by 20%, find the percentage change in \\( z \\).",
        opts: ["increased by 50%", "increased by 15.2%", "increased by 44%", "increased by 80%"],
        ans: 3,
        trick: "新倍數 \\( = \\dfrac{1.2^2}{0.8} = \\dfrac{1.44}{0.8} = 1.8 \\)。",
        explain: "設 \\( z = \\dfrac{kx^2}{y} \\)，新值 \\( z' = \\dfrac{k(1.2x)^2}{0.8y} = \\dfrac{1.44}{0.8}z = 1.8z \\)，即增加了 \\( 80\\% \\)。答案：increased by 80%。"
    },
    {
        id: "vary25", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( y \\) is partly constant and partly varies directly as \\( x^2 \\). When \\( x = 2 \\), \\( y = 17 \\); when \\( x = 4 \\), \\( y = 53 \\). Find the value of \\( y \\) when \\( x = 3 \\).",
        opts: ["\\( 32 \\)", "\\( 35 \\)", "\\( 29 \\)", "\\( 41 \\)"],
        ans: 0,
        trick: "設 \\( y = a + kx^2 \\)，代入兩組數值相減求 \\( k \\)。",
        explain: "設 \\( y = a + kx^2 \\)。代入得 \\( 17 = a + 4k \\) 及 \\( 53 = a + 16k \\)。兩式相減得 \\( 12k = 36 \\)，\\( k = 3 \\)，\\( a = 5 \\)。當 \\( x = 3 \\) 時，\\( y = 5 + 3(9) = 32 \\)。答案：32。"
    },
    {
        id: "vary26", topic: "vary", section: "A", diff: 2,
        q: "A shopkeeper marks a watch at 50% above its cost. He then sells it at a discount of 20% and makes a profit of $240. Find the cost of the watch.",
        opts: ["$800", "$1 200", "$1 440", "$1 000"],
        ans: 1,
        trick: "售價 \\( = 1.5 \\times 0.8 \\times \\text{成本} = 1.2 \\times \\text{成本} \\)，故利潤為成本的 20%。",
        explain: "設成本為 \\( C \\)。標價 \\( = 1.5C \\)，售價 \\( = 1.5C \\times 0.8 = 1.2C \\)。利潤 \\( = 1.2C - C = 0.2C = 240 \\)，解得 \\( C = 1200 \\)。答案：$1 200。"
    },
    {
        id: "vary27", topic: "vary", section: "A", diff: 2,
        q: "A sum of $40 000 is deposited at an interest rate of 6% p.a., compounded quarterly. Find the interest earned after 1.5 years, correct to the nearest dollar.",
        opts: ["$43 738", "$3 600", "$3 738", "$3 654"],
        ans: 2,
        trick: "每季利率 \\( 6\\% \\div 4 = 1.5\\% \\)，1.5 年共 \\( 6 \\) 期；題目問的是「利息」，別忘了減去本金。",
        explain: "每季利率 \\( = 1.5\\% \\)，期數 \\( = 1.5 \\times 4 = 6 \\)。本利和 \\( = 40000(1.015)^6 \\approx 43737.73 \\)。利息 \\( = 43737.73 - 40000 \\approx 3738 \\)。答案：$3 738。"
    },
    {
        id: "vary28", topic: "vary", section: "A", diff: 2,
        q: "The length of a ribbon is measured as 18 cm, correct to the nearest cm. Which of the following CANNOT be the actual length of the ribbon?",
        opts: ["17.5 cm", "17.99 cm", "18.49 cm", "18.5 cm"],
        ans: 3,
        trick: "實際值的範圍為 \\( 17.5 \\le L < 18.5 \\)，上界 18.5 不包含（18.5 會進位成 19）。",
        explain: "準確至最接近的 cm，最大絕對誤差為 \\( 0.5 \\) cm，實際長度 \\( L \\) 滿足 \\( 17.5 \\le L < 18.5 \\)。因此 18.5 cm 不可能是實際長度。答案：18.5 cm。"
    },
    {
        id: "vary29", topic: "vary", section: "A", diff: 2,
        q: "If \\( \\dfrac{4a - b}{2a + 5b} = \\dfrac{3}{4} \\), where \\( 2a + 5b \\neq 0 \\), find \\( a : b \\).",
        opts: ["\\( 19 : 10 \\)", "\\( 10 : 19 \\)", "\\( 11 : 10 \\)", "\\( 10 : 11 \\)"],
        ans: 0,
        trick: "交叉相乘得 \\( 16a - 4b = 6a + 15b \\)，小心移項正負號，最後 \\( a:b \\) 別寫反。",
        explain: "交叉相乘：\\( 4(4a - b) = 3(2a + 5b) \\)，即 \\( 16a - 4b = 6a + 15b \\)，得 \\( 10a = 19b \\)，故 \\( a : b = 19 : 10 \\)。答案：\\( 19 : 10 \\)。"
    },
    {
        id: "vary30", topic: "vary", section: "A", diff: 2,
        q: "In a city, the population increased by 10% in the first year and decreased by 15% in the second year. If the population at the end of the second year was 187 000, find the population at the beginning of the first year.",
        opts: ["196 842", "200 000", "174 845", "205 700"],
        ans: 1,
        trick: "逆推原值：\\( P \\times 1.1 \\times 0.85 = 187000 \\)。",
        explain: "設原有 \\( P \\) 人，則 \\( P \\times 1.1 \\times 0.85 = 187000 \\)，即 \\( 0.935P = 187000 \\)，解得 \\( P = 200000 \\)。答案：200 000。"
    },
    {
        id: "vary31", topic: "vary", section: "A", diff: 2,
        q: "Tea leaves of Brand A costing $120/kg and Brand B costing $180/kg are mixed in the ratio \\( 3 : 2 \\) by weight. Find the cost per kg of the mixture.",
        opts: ["$150", "$156", "$144", "$140"],
        ans: 2,
        trick: "加權平均：設取 3 kg 及 2 kg，總成本除以總重量 5 kg。",
        explain: "每 kg 成本 \\( = \\dfrac{3(120) + 2(180)}{3 + 2} = \\dfrac{360 + 360}{5} = \\dfrac{720}{5} = 144 \\)。答案：$144。"
    },
    {
        id: "vary32", topic: "vary", section: "A", diff: 2,
        lockOrder: true,
        q: "If \\( y \\) varies inversely as \\( x^2 \\) and \\( x > 0 \\), which of the following must be true?<br>I. \\( xy^2 \\) is a constant.<br>II. \\( \\dfrac{1}{y} \\) varies directly as \\( x^2 \\).<br>III. When \\( x \\) is doubled, \\( y \\) is quartered.",
        opts: ["I only", "II only", "I and III only", "II and III only"],
        ans: 3,
        trick: "寫出 \\( y = \\dfrac{k}{x^2} \\)（\\( k \\neq 0 \\)），逐項代入驗證。",
        explain: "由題意 \\( y = \\dfrac{k}{x^2} \\)。I 錯：\\( x^2 y = k \\) 才是常數；II 對：\\( \\dfrac{1}{y} = \\dfrac{1}{k}x^2 \\)，故 \\( \\dfrac{1}{y} \\) 正比於 \\( x^2 \\)；III 對：\\( x \\) 變 \\( 2x \\) 時，\\( y' = \\dfrac{k}{(2x)^2} = \\dfrac{y}{4} \\)。答案：II and III only。"
    },
    {
        id: "vary33", topic: "vary", section: "B", diff: 3,
        q: "It is given that \\( y \\) is partly constant and partly varies directly as \\( x^2 \\). When \\( x = 2 \\), \\( y = 5 \\); when \\( x = 3 \\), \\( y = 20 \\). Find the value(s) of \\( x \\) when \\( y = 41 \\).",
        opts: ["\\( -4 \\text{ or } 4 \\)", "\\( 4 \\text{ only} \\)", "\\( -5 \\text{ or } 5 \\)", "\\( -3 \\text{ or } 3 \\)"],
        ans: 0,
        trick: "求得 \\( x^2 = 16 \\) 後，開平方記得有正負兩根！",
        explain: "設 \\( y = a + kx^2 \\)。代入得 \\( 5 = a + 4k \\) 及 \\( 20 = a + 9k \\)，相減得 \\( 5k = 15 \\)，\\( k = 3 \\)，\\( a = -7 \\)。當 \\( y = 41 \\) 時，\\( -7 + 3x^2 = 41 \\)，\\( x^2 = 16 \\)，故 \\( x = \\pm 4 \\)。答案：\\( -4 \\text{ or } 4 \\)。"
    },
    {
        id: "vary34", topic: "vary", section: "B", diff: 3,
        q: "The length and width of a rectangle are measured as 12 cm and 8 cm respectively, both correct to the nearest cm. Find the range of the actual area \\( A \\text{ cm}^2 \\) of the rectangle.",
        opts: ["\\( 86.25 < A \\le 106.25 \\)", "\\( 86.25 \\le A < 106.25 \\)", "\\( 88 \\le A < 104 \\)", "\\( 86.25 \\le A \\le 106.25 \\)"],
        ans: 1,
        trick: "下界取 \\( \\le \\)，上界取嚴格小於 \\( < \\)，兩個下界相乘得最小面積，兩個上界相乘得最大面積。",
        explain: "實際長 \\( L \\) 滿足 \\( 11.5 \\le L < 12.5 \\)，實際闊 \\( W \\) 滿足 \\( 7.5 \\le W < 8.5 \\)。故 \\( 11.5 \\times 7.5 \\le A < 12.5 \\times 8.5 \\)，即 \\( 86.25 \\le A < 106.25 \\)。答案：\\( 86.25 \\le A < 106.25 \\)。"
    },
    {
        id: "vary35", topic: "vary", section: "B", diff: 3,
        q: "It is given that \\( y \\) varies directly as \\( x \\) and inversely as \\( z^2 \\). If \\( x \\) is increased by 25% and \\( z \\) is decreased by 50%, find the percentage increase in \\( y \\).",
        opts: ["500%", "150%", "400%", "300%"],
        ans: 2,
        trick: "新倍數 \\( = \\dfrac{1.25}{0.5^2} = 5 \\) 倍，百分增加為 \\( (5 - 1) \\times 100\\% = 400\\% \\)（不是 500%！）。",
        explain: "設 \\( y = \\dfrac{kx}{z^2} \\)，則 \\( y' = \\dfrac{k(1.25x)}{(0.5z)^2} = \\dfrac{1.25}{0.25}y = 5y \\)。百分增加 \\( = (5 - 1) \\times 100\\% = 400\\% \\)。答案：400%。"
    },
    {
        id: "vary36", topic: "vary", section: "B", diff: 3,
        q: "A sum of money is deposited in a bank at an interest rate of 5% p.a. compounded half-yearly. Find the minimum number of complete years required for the amount to exceed double the principal.",
        opts: ["14", "29", "28", "15"],
        ans: 3,
        trick: "半年結：\\( 1.025^{2n} > 2 \\)，取對數求得 \\( 2n > 28.07 \\)，即 \\( n > 14.035 \\)，整數年取 15。",
        explain: "設存款 \\( n \\) 年（共 \\( 2n \\) 期），每期利率 \\( 2.5\\% \\)。要求 \\( (1.025)^{2n} > 2 \\)，取對數得 \\( 2n > \\dfrac{\\log 2}{\\log 1.025} \\approx 28.07 \\)，故 \\( n > 14.035 \\)。最少需 15 個完整年份。答案：15。"
    },
    {
        id: "vary37", topic: "vary", section: "B", diff: 3,
        q: "It is given that \\( y \\) is the sum of two parts, one part varies directly as \\( x \\) and the other part varies inversely as \\( x \\). When \\( x = 1 \\), \\( y = 11 \\); when \\( x = 2 \\), \\( y = 10 \\). Find the value of \\( y \\) when \\( x = 4 \\).",
        opts: ["\\( 14 \\)", "\\( 8 \\)", "\\( 16 \\)", "\\( 13 \\)"],
        ans: 0,
        trick: "設 \\( y = ax + \\dfrac{b}{x} \\)，解聯立方程求 \\( a, b \\)。",
        explain: "設 \\( y = ax + \\dfrac{b}{x} \\)。代入得 \\( a + b = 11 \\) 及 \\( 2a + \\dfrac{b}{2} = 10 \\)（即 \\( 4a + b = 20 \\)）。相減得 \\( 3a = 9 \\)，\\( a = 3 \\)，\\( b = 8 \\)。當 \\( x = 4 \\) 時，\\( y = 3(4) + \\dfrac{8}{4} = 14 \\)。答案：14。"
    },
    {
        id: "vary38", topic: "vary", section: "B", diff: 3,
        q: "In a certain city, the annual property tax is calculated as follows: 5% on the first $100 000 of the rateable value, and 8% on the remainder. If the property tax paid for a flat is $17 000, find its rateable value.",
        opts: ["$212 500", "$250 000", "$150 000", "$340 000"],
        ans: 1,
        trick: "分段計稅：首 10 萬稅款為 $5 000，餘下 $12 000 按 8% 反推，最後別忘了加回首 10 萬。",
        explain: "首 $100 000 應繳稅款 \\( = 100000 \\times 5\\% = 5000 \\)。餘下稅款 \\( = 17000 - 5000 = 12000 \\)，對應餘下應課差餉租值 \\( = 12000 \\div 8\\% = 150000 \\)。總租值 \\( = 100000 + 150000 = 250000 \\)。答案：$250 000。"
    },
    {
        id: "vary39", topic: "vary", section: "B", diff: 3,
        q: "In a school, the ratio of the number of boys to the number of girls is \\( 3 : 2 \\). If 20% of the boys and 30% of the girls wear glasses, what percentage of the students in the school wear glasses?",
        opts: ["25%", "26%", "24%", "50%"],
        ans: 2,
        trick: "設男生 300 人、女生 200 人，直接算出戴眼鏡總人數再除以 500。",
        explain: "設男生有 \\( 3k \\) 人，女生有 \\( 2k \\) 人，全校共 \\( 5k \\) 人。戴眼鏡人數 \\( = 3k(20\\%) + 2k(30\\%) = 0.6k + 0.6k = 1.2k \\)。所佔百分率 \\( = \\dfrac{1.2k}{5k} \\times 100\\% = 24\\% \\)。答案：24%。"
    },
    {
        id: "vary40", topic: "vary", section: "B", diff: 3,
        q: "A number \\( x \\) is rounded off to 2 significant figures as \\( 4.6 \\times 10^3 \\). Find the range of possible values of \\( x \\).",
        opts: ["\\( 4595 \\le x < 4605 \\)", "\\( 4550 < x \\le 4650 \\)", "\\( 4500 \\le x < 4700 \\)", "\\( 4550 \\le x < 4650 \\)"],
        ans: 3,
        trick: "\\( 4.6 \\times 10^3 = 4600 \\) 準確至 2 位有效數字，即準確至最接近的百位（誤差 \\( \\pm 50 \\)）。",
        explain: "\\( 4.6 \\times 10^3 \\) 準確至 2 位有效數字，位值為百位（\\( 100 \\)），最大絕對誤差為 \\( 50 \\)。因此 \\( 4600 - 50 \\le x < 4600 + 50 \\)，即 \\( 4550 \\le x < 4650 \\)。答案：\\( 4550 \\le x < 4650 \\)。"
    },
    {
        id: "vary41", topic: "vary", section: "B", diff: 3,
        q: "It is given that the graph of \\( \\log_2 y \\) against \\( \\log_2 x \\) is a straight line with slope \\( -3 \\) and intercept on the vertical axis equal to \\( 5 \\). Express \\( y \\) in terms of \\( x \\).",
        opts: ["\\( y = \\dfrac{32}{x^3} \\)", "\\( y = 5x^{-3} \\)", "\\( y = 32x^3 \\)", "\\( y = \\dfrac{25}{x^3} \\)"],
        ans: 0,
        trick: "先寫直線方程 \\( \\log_2 y = -3\\log_2 x + 5 \\)，再把 5 寫成 \\( \\log_2 32 \\)。",
        explain: "由題意 \\( \\log_2 y = -3\\log_2 x + 5 = \\log_2(x^{-3}) + \\log_2(2^5) = \\log_2\\left(\\dfrac{32}{x^3}\\right) \\)，故 \\( y = \\dfrac{32}{x^3} \\)。答案：\\( y = \\dfrac{32}{x^3} \\)。"
    },
    {
        id: "vary42", topic: "vary", section: "B", diff: 3,
        lockOrder: true,
        q: "John deposits $10 000 in Bank A at 4% p.a. compounded yearly, and $10 000 in Bank B at 4% p.a. compounded half-yearly. After \\( n \\) years (where \\( n \\) is a positive integer), which of the following must be true?<br>I. The amount in Bank B is greater than that in Bank A.<br>II. The interest earned in Bank B in the first year is $404.<br>III. The ratio of the amount in Bank B to that in Bank A is \\( \\left(\\dfrac{1.02^2}{1.04}\\right)^n \\).",
        opts: ["I and II only", "I, II and III", "I and III only", "II and III only"],
        ans: 1,
        trick: "比較 \\( (1.02)^2 = 1.0404 > 1.04 \\)，即可快速判斷三項皆正確。",
        explain: "\\( n \\) 年後 A 銀行本利和為 \\( 10000(1.04)^n \\)，B 銀行為 \\( 10000(1.02)^{2n} = 10000(1.0404)^n \\)。因 \\( 1.0404 > 1.04 \\)，I 正確；首年 B 銀行利息為 \\( 10000(1.0404 - 1) = 404 \\)，II 正確；兩者本利和之比為 \\( \\dfrac{(1.02)^{2n}}{(1.04)^n} = \\left(\\dfrac{1.02^2}{1.04}\\right)^n \\)，III 正確。答案：I, II and III。"
    },
    {
        id: "vary43", topic: "vary", section: "B", diff: 4,
        q: "The cost $C of producing \\( n \\) souvenirs is partly constant and partly varies directly as \\( n \\). When \\( n = 100 \\), \\( C = 3200 \\); when \\( n = 200 \\), \\( C = 4400 \\). If the selling price of each souvenir is $\\( (50 - 0.1n) \\), find the maximum profit that can be made by selling \\( n \\) souvenirs.",
        opts: ["$3 610", "$1 900", "$1 610", "$1 440"],
        ans: 2,
        trick: "先以部分變求成本函數 \\( C(n) = 2000 + 12n \\)，再用利潤 \\( P(n) = R(n) - C(n) \\) 配方法求頂點極值。",
        explain: "設 \\( C = a + kn \\)。代入兩組數據得 \\( k = \\dfrac{4400 - 3200}{200 - 100} = 12 \\)，\\( a = 3200 - 1200 = 2000 \\)，故 \\( C = 2000 + 12n \\)。總收入 \\( R = n(50 - 0.1n) = 50n - 0.1n^2 \\)。利潤 \\( P = R - C = -0.1n^2 + 38n - 2000 = -0.1(n - 190)^2 + 1610 \\)。當 \\( n = 190 \\) 時，最大利潤為 $1 610。答案：$1 610。"
    },
    {
        id: "vary44", topic: "vary", section: "B", diff: 4,
        q: "At the beginning of each year, Amy deposits $10 000 into a bank account that pays interest at 4% p.a. compounded yearly. Find the minimum number of complete years required for the total amount in the account to exceed $185 000.",
        opts: ["13", "15", "18", "14"],
        ans: 3,
        trick: "每年初存款為等比數列求和（首項 \\( 10000 \\times 1.04 \\)），注意與「每年底存款」的分別！",
        explain: "第 \\( n \\) 年底總額為 \\( 10000(1.04 + 1.04^2 + \\cdots + 1.04^n) = 10000 \\times 1.04 \\times \\dfrac{1.04^n - 1}{0.04} = 260000(1.04^n - 1) \\)。解 \\( 260000(1.04^n - 1) > 185000 \\)，得 \\( 1.04^n > 1 + \\dfrac{185}{260} \\approx 1.7115 \\)。取對數得 \\( n > \\dfrac{\\log 1.7115}{\\log 1.04} \\approx 13.70 \\)（\\( n = 14 \\) 時總額約 $190 236），故最少需 14 年。答案：14。"
    },
    {
        id: "vary45", topic: "vary", section: "B", diff: 4,
        q: "In \\( \\triangle ABC \\), \\( AB \\) and \\( BC \\) are measured as 10 cm and 8 cm respectively, both correct to the nearest cm, and \\( \\angle ABC = 30^\\circ \\) is measured correct to the nearest degree. Find the maximum possible area of \\( \\triangle ABC \\), correct to 2 decimal places.",
        opts: ["\\( 22.65 \\text{ cm}^2 \\)", "\\( 22.31 \\text{ cm}^2 \\)", "\\( 20.00 \\text{ cm}^2 \\)", "\\( 25.56 \\text{ cm}^2 \\)"],
        ans: 0,
        trick: "在 \\( (0^\\circ, 90^\\circ) \\) 內 \\( \\sin\\theta \\) 隨 \\( \\theta \\) 遞增，故邊長及夾角同時取上界 \\( 10.5, 8.5, 30.5^\\circ \\)。",
        explain: "邊長上界為 \\( 10.5 \\) cm 及 \\( 8.5 \\) cm，夾角上界為 \\( 30.5^\\circ \\)。最大可能面積 \\( = \\dfrac{1}{2}(10.5)(8.5)\\sin 30.5^\\circ \\approx 44.625 \\times 0.507538 \\approx 22.65 \\text{ cm}^2 \\)。答案：\\( 22.65 \\text{ cm}^2 \\)。"
    },
    {
        id: "vary46", topic: "vary", section: "B", diff: 4,
        q: "It is given that \\( z \\) is partly constant and partly varies directly as \\( x^2 \\). When \\( x = 1 \\), \\( z = 10 \\); when \\( x = 2 \\), \\( z = 16 \\). If \\( x > 0 \\) and \\( y = \\dfrac{z}{x} \\), find the minimum value of \\( y \\).",
        opts: ["\\( 4 \\)", "\\( 8 \\)", "\\( 10 \\)", "\\( 16 \\)"],
        ans: 1,
        trick: "求得 \\( z = 8 + 2x^2 \\) 後，化為二次方程 \\( 2x^2 - yx + 8 = 0 \\) 並利用判別式 \\( \\Delta \\ge 0 \\) 求 \\( y \\) 最小值。",
        explain: "設 \\( z = a + kx^2 \\)，代入得 \\( a + k = 10 \\) 及 \\( a + 4k = 16 \\)，解得 \\( k = 2, a = 8 \\)，故 \\( z = 8 + 2x^2 \\)。由 \\( y = \\dfrac{8 + 2x^2}{x} \\) 得 \\( 2x^2 - yx + 8 = 0 \\)。因 \\( x \\) 為正實數（故 \\( y > 0 \\)），判別式 \\( \\Delta = y^2 - 4(2)(8) \\ge 0 \\)，即 \\( y^2 \\ge 64 \\)，故 \\( y \\) 的最小值為 \\( 8 \\)。答案：8。"
    },
    {
        id: "vary47", topic: "vary", section: "B", diff: 4,
        q: "The values of Machine A and Machine B depreciate by 10% and 20% each year respectively. Initially, the value of Machine A is 25% of the value of Machine B. After how many complete years will the value of Machine A first exceed the value of Machine B?",
        opts: ["11", "10", "12", "13"],
        ans: 2,
        trick: "列不等式 \\( 0.25(0.9)^n > (0.8)^n \\)，化簡為 \\( (1.125)^n > 4 \\) 再取對數。",
        explain: "設 B 機初始價值為 \\( V \\)，則 A 機為 \\( 0.25V \\)。\\( n \\) 年後，\\( 0.25V(0.9)^n > V(0.8)^n \\)，即 \\( \\left(\\dfrac{0.9}{0.8}\\right)^n > 4 \\)，\\( 1.125^n > 4 \\)。取對數得 \\( n > \\dfrac{\\log 4}{\\log 1.125} \\approx 11.77 \\)，故最少需 12 個完整年份。答案：12。"
    },
    {
        id: "vary48", topic: "vary", section: "B", diff: 4,
        q: "The base radius and the height of a right circular cone are measured as 6.0 cm and 8.0 cm respectively, both correct to the nearest 0.1 cm. Find the maximum possible percentage error in calculating the volume of the cone using the measured values, correct to 2 significant figures.",
        opts: ["1.5%", "1.7%", "4.6%", "2.3%"],
        ans: 3,
        trick: "比較上界體積 \\( V_{\\max} \\) 與量度體積 \\( V \\) 的差，並除以 \\( V \\)（注意 \\( r^2 \\) 使誤差放大兩倍）。",
        explain: "量度體積 \\( V = \\dfrac{1}{3}\\pi(6.0)^2(8.0) = 96\\pi \\)。最大可能體積 \\( V_{\\max} = \\dfrac{1}{3}\\pi(6.05)^2(8.05) \\approx 98.2167\\pi \\)，最小可能體積 \\( V_{\\min} = \\dfrac{1}{3}\\pi(5.95)^2(7.95) \\approx 93.8166\\pi \\)。最大絕對誤差為 \\( 98.2167\\pi - 96\\pi = 2.2167\\pi \\)，故最大可能百分誤差 \\( = \\dfrac{2.2167\\pi}{96\\pi} \\times 100\\% \\approx 2.31\\% \\approx 2.3\\% \\)。答案：2.3%。"
    }
);
