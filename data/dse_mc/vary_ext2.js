// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：變分、百分法與估算
DSE_MC_BANK.push(
    {
        id: "vary49", topic: "vary", section: "A", diff: 1,
        q: "Round off \\( 0.008\\,0952 \\) to 3 significant figures.",
        opts: ["\\( 0.00810 \\)", "\\( 0.0081 \\)", "\\( 0.00809 \\)", "\\( 0.008 \\)"],
        ans: 0,
        trick: "由左起首個非零數字起數 3 個有效數字，進位後末位的 0 必須保留。",
        explain: "首個非零數字為 \\( 8 \\)，首 3 個有效數字為 \\( 8, 0, 9 \\)，第四位為 \\( 5 \\ge 5 \\) 需進位，得 \\( 0.00810 \\)。答案：\\( 0.00810 \\)。"
    },
    {
        id: "vary50", topic: "vary", section: "A", diff: 1,
        q: "Round off \\( 49.964 \\) to 1 decimal place.",
        opts: ["\\( 50 \\)", "\\( 50.0 \\)", "\\( 49.9 \\)", "\\( 50.00 \\)"],
        ans: 1,
        trick: "捨入至一位小數時，若進位成整數，小數點後的 0 不可省略。",
        explain: "百分位數字為 \\( 6 \\ge 5 \\)，進位至十分位 \\( 9 + 1 = 10 \\) 再向個位進位，得 \\( 50.0 \\)。答案：\\( 50.0 \\)。"
    },
    {
        id: "vary51", topic: "vary", section: "A", diff: 1,
        q: "If \\( 2a = 5b \\) and \\( 3b = 4c \\), where \\( a, b, c \\) are non-zero numbers, find \\( a : b : c \\).",
        opts: ["\\( 6 : 15 : 20 \\)", "\\( 5 : 4 : 3 \\)", "\\( 10 : 4 : 3 \\)", "\\( 15 : 6 : 8 \\)"],
        ans: 2,
        trick: "先寫出 \\( a:b = 5:2 \\) 與 \\( b:c = 4:3 \\)，再把共同項 \\( b \\) 通分為 4。",
        explain: "由 \\( 2a = 5b \\) 得 \\( a : b = 5 : 2 = 10 : 4 \\)；由 \\( 3b = 4c \\) 得 \\( b : c = 4 : 3 \\)。故 \\( a : b : c = 10 : 4 : 3 \\)。答案：\\( 10 : 4 : 3 \\)。"
    },
    {
        id: "vary52", topic: "vary", section: "A", diff: 1,
        q: "On a map of scale \\( 1 : 25\\,000 \\), the length of a road is \\( 6.4\\text{ cm} \\). Find the actual length of the road in km.",
        opts: ["\\( 0.16\\text{ km} \\)", "\\( 16\\text{ km} \\)", "\\( 2.56\\text{ km} \\)", "\\( 1.6\\text{ km} \\)"],
        ans: 3,
        trick: "記住單位換算：\\( 1\\text{ km} = 100\\,000\\text{ cm} \\)。",
        explain: "實際長度 \\( = 6.4 \\times 25\\,000 = 160\\,000\\text{ cm} = 1.6\\text{ km} \\)。答案：\\( 1.6\\text{ km} \\)。"
    },
    {
        id: "vary53", topic: "vary", section: "A", diff: 1,
        q: "It is given that \\( y \\) varies directly as \\( \\sqrt{x} \\). When \\( x = 9 \\), \\( y = 15 \\). Find the value of \\( y \\) when \\( x = 25 \\).",
        opts: ["\\( 25 \\)", "\\( 41.7 \\)", "\\( 75 \\)", "\\( 125 \\)"],
        ans: 0,
        trick: "設 \\( y = k\\sqrt{x} \\)，代入求常數 \\( k \\)。",
        explain: "設 \\( y = k\\sqrt{x} \\)。當 \\( x = 9 \\) 時，\\( 15 = k\\sqrt{9} = 3k \\)，得 \\( k = 5 \\)。當 \\( x = 25 \\) 時，\\( y = 5\\sqrt{25} = 25 \\)。答案：25。"
    },
    {
        id: "vary54", topic: "vary", section: "A", diff: 1,
        q: "It is given that \\( y \\) varies inversely as \\( x \\). When \\( x = 6 \\), \\( y = 14 \\). Find the value of \\( x \\) when \\( y = 21 \\).",
        opts: ["\\( 3 \\)", "\\( 4 \\)", "\\( 9 \\)", "\\( 12 \\)"],
        ans: 1,
        trick: "反變即 \\( xy = k \\)（乘積不變）。",
        explain: "由於 \\( xy \\) 為常數，\\( 6 \\times 14 = 21x \\)，解得 \\( x = \\dfrac{84}{21} = 4 \\)。答案：4。"
    },
    {
        id: "vary55", topic: "vary", section: "A", diff: 1,
        q: "A shirt is sold at a discount of 20% for $280. Find its marked price.",
        opts: ["$224", "$336", "$350", "$360"],
        ans: 2,
        trick: "售價 \\( = \\text{標價} \\times (1 - 20\\%) \\)，切勿直接乘以 \\( 1.2 \\)。",
        explain: "設標價為 \\( M \\)。\\( M(1 - 20\\%) = 280 \\Rightarrow 0.8M = 280 \\Rightarrow M = 350 \\)。答案：$350。"
    },
    {
        id: "vary56", topic: "vary", section: "A", diff: 1,
        q: "A sum of $15 000 is deposited at an interest rate of 4% p.a. simple interest. Find the simple interest earned after 30 months.",
        opts: ["$1 800", "$18 000", "$16 500", "$1 500"],
        ans: 3,
        trick: "先把 30 個月換算為 \\( 2.5 \\) 年，再代入單利公式 \\( I = Prt \\)。",
        explain: "時間 \\( t = \\dfrac{30}{12} = 2.5 \\) 年。單利 \\( I = 15\\,000 \\times 4\\% \\times 2.5 = 1\\,500 \\)。答案：$1 500。"
    },
    {
        id: "vary57", topic: "vary", section: "A", diff: 1,
        q: "The number of students in a club increases from 40 to 52. Find the percentage increase in the number of students.",
        opts: ["30%", "23.1%", "12%", "130%"],
        ans: 0,
        trick: "百分增加的分母永遠是「原值」（40）。",
        explain: "百分增加 \\( = \\dfrac{52 - 40}{40} \\times 100\\% = \\dfrac{12}{40} \\times 100\\% = 30\\% \\)。答案：30%。"
    },
    {
        id: "vary58", topic: "vary", section: "A", diff: 1,
        q: "The length of a ribbon is measured as 80 cm, correct to the nearest 2 cm. Find the percentage error of this measurement.",
        opts: ["2.5%", "1.25%", "0.625%", "1%"],
        ans: 1,
        trick: "準確至最接近的 2 cm，最大絕對誤差為 \\( \\dfrac{2}{2} = 1\\text{ cm} \\)。",
        explain: "最大絕對誤差 \\( = \\dfrac{2}{2} = 1\\text{ cm} \\)。百分誤差 \\( = \\dfrac{1}{80} \\times 100\\% = 1.25\\% \\)。答案：1.25%。"
    },
    {
        id: "vary59", topic: "vary", section: "A", diff: 2,
        q: "If \\( (2x - y) : (x + 3y) = 1 : 2 \\), find \\( x : y \\).",
        opts: ["\\( 3 : 5 \\)", "\\( 5 : 1 \\)", "\\( 5 : 3 \\)", "\\( 1 : 5 \\)"],
        ans: 2,
        trick: "交叉相乘化為線性方程，把 \\( x \\) 與 \\( y \\) 分置兩邊。",
        explain: "\\( \\dfrac{2x - y}{x + 3y} = \\dfrac{1}{2} \\Rightarrow 4x - 2y = x + 3y \\Rightarrow 3x = 5y \\Rightarrow x : y = 5 : 3 \\)。答案：\\( 5 : 3 \\)。"
    },
    {
        id: "vary60", topic: "vary", section: "A", diff: 2,
        q: "A shop sells a bag at a 25% discount on its marked price and still makes a 20% profit on its cost. If the cost of the bag is $400, find its marked price.",
        opts: ["$580", "$600", "$620", "$640"],
        ans: 3,
        trick: "先由成本求售價，再由售價反推標價。",
        explain: "售價 \\( = 400 \\times (1 + 20\\%) = 480 \\)。設標價為 \\( M \\)，則 \\( 0.75M = 480 \\Rightarrow M = 640 \\)。答案：$640。"
    },
    {
        id: "vary61", topic: "vary", section: "A", diff: 2,
        q: "$30 000 is deposited at an interest rate of 6% p.a., compounded quarterly. Find the interest earned after 2 years, correct to the nearest dollar.",
        opts: ["$3 795", "$3 600", "$3 708", "$33 795"],
        ans: 0,
        trick: "每季一結：每期利率為 \\( \\dfrac{6\\%}{4} = 1.5\\% \\)，2 年共有 8 期，最後減去本金。",
        explain: "本利和 \\( = 30\\,000 \\times (1 + 1.5\\%)^8 \\approx 33\\,794.78 \\)。利息 \\( = 33\\,794.78 - 30\\,000 \\approx 3\\,795 \\)。答案：$3 795。"
    },
    {
        id: "vary62", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( z \\) varies directly as \\( x^2 \\) and inversely as \\( y \\). If \\( x \\) increases by 20% and \\( y \\) decreases by 20%, find the percentage change in \\( z \\).",
        opts: ["Increases by 50%", "Increases by 80%", "Increases by 44%", "Increases by 60%"],
        ans: 1,
        trick: "直接代入變化倍數：\\( \\dfrac{(1.2)^2}{0.8} \\)。",
        explain: "設 \\( z = \\dfrac{kx^2}{y} \\)。新值 \\( z' = \\dfrac{k(1.2x)^2}{0.8y} = \\dfrac{1.44}{0.8}z = 1.8z \\)，即增加 \\( 80\\% \\)。答案：增加 80%。"
    },
    {
        id: "vary63", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( y \\) is partly constant and partly varies directly as \\( x^2 \\). When \\( x = 1 \\), \\( y = 7 \\); when \\( x = 3 \\), \\( y = 31 \\). Find \\( y \\) when \\( x = 4 \\).",
        opts: ["\\( 43 \\)", "\\( 48 \\)", "\\( 52 \\)", "\\( 55 \\)"],
        ans: 2,
        trick: "部分變設 \\( y = a + bx^2 \\)，聯立方程解 \\( a, b \\)。",
        explain: "設 \\( y = a + bx^2 \\)。代入得 \\( a + b = 7 \\) 及 \\( a + 9b = 31 \\)。相減得 \\( 8b = 24 \\Rightarrow b = 3 \\)，\\( a = 4 \\)。當 \\( x = 4 \\) 時，\\( y = 4 + 3(4^2) = 52 \\)。答案：52。"
    },
    {
        id: "vary64", topic: "vary", section: "A", diff: 2,
        q: "The actual area of a park is \\( 2.88\\text{ km}^2 \\). On a map of scale \\( 1 : 40\\,000 \\), find the area of the park in \\( \\text{cm}^2 \\).",
        opts: ["\\( 72\\text{ cm}^2 \\)", "\\( 7.2\\text{ cm}^2 \\)", "\\( 36\\text{ cm}^2 \\)", "\\( 18\\text{ cm}^2 \\)"],
        ans: 3,
        trick: "先化為「1 cm 代表 0.4 km」，再平方得「\\( 1\\text{ cm}^2 \\) 代表 \\( 0.16\\text{ km}^2 \\)」。",
        explain: "地圖上 \\( 1\\text{ cm} \\) 代表 \\( 40\\,000\\text{ cm} = 0.4\\text{ km} \\)，故 \\( 1\\text{ cm}^2 \\) 代表 \\( 0.4^2 = 0.16\\text{ km}^2 \\)。地圖面積 \\( = \\dfrac{2.88}{0.16} = 18\\text{ cm}^2 \\)。答案：\\( 18\\text{ cm}^2 \\)。"
    },
    {
        id: "vary65", topic: "vary", section: "A", diff: 2,
        q: "Two brands of coffee beans costing $120/kg and $180/kg are mixed in the ratio \\( 3 : 2 \\) by weight. If the mixture is sold at $180/kg, find the percentage profit.",
        opts: ["25%", "20%", "15%", "30%"],
        ans: 0,
        trick: "假設取 3 kg 與 2 kg 混合，先求每公斤平均成本。",
        explain: "每公斤成本 \\( = \\dfrac{3 \\times 120 + 2 \\times 180}{3 + 2} = \\dfrac{720}{5} = 144 \\) 元。盈利百分率 \\( = \\dfrac{180 - 144}{144} \\times 100\\% = 25\\% \\)。答案：25%。"
    },
    {
        id: "vary66", topic: "vary", section: "A", diff: 2,
        q: "The length and width of a rectangle are measured as 12 cm and 8 cm respectively, correct to the nearest cm. Find the least possible area of the rectangle.",
        opts: ["\\( 85.5\\text{ cm}^2 \\)", "\\( 86.25\\text{ cm}^2 \\)", "\\( 96\\text{ cm}^2 \\)", "\\( 106.25\\text{ cm}^2 \\)"],
        ans: 1,
        trick: "最小可能面積 = 長度下限 × 闊度下限。",
        explain: "長度下限為 \\( 11.5\\text{ cm} \\)，闊度下限為 \\( 7.5\\text{ cm} \\)。最小面積 \\( = 11.5 \\times 7.5 = 86.25\\text{ cm}^2 \\)。答案：\\( 86.25\\text{ cm}^2 \\)。"
    },
    {
        id: "vary67", topic: "vary", section: "A", diff: 2,
        q: "If \\( a \\) is 25% more than \\( b \\), and \\( b \\) is 20% less than \\( c \\), which of the following is true?",
        opts: ["\\( a \\) is 5% more than \\( c \\)", "\\( a \\) is 5% less than \\( c \\)", "\\( a = c \\)", "\\( a \\) is 4% less than \\( c \\)"],
        ans: 2,
        trick: "設 \\( c = 100 \\)，順序算出 \\( b \\) 及 \\( a \\)。",
        explain: "設 \\( c = 100 \\)，則 \\( b = 100 \\times 0.8 = 80 \\)，\\( a = 80 \\times 1.25 = 100 \\)，故 \\( a = c \\)。答案：\\( a = c \\)。"
    },
    {
        id: "vary68", topic: "vary", section: "A", diff: 2,
        q: "A car travels from Town A to Town B at 45 km/h and returns along the same route at 60 km/h. If the total time taken is 7 hours, find the distance between Town A and Town B.",
        opts: ["\\( 120\\text{ km} \\)", "\\( 150\\text{ km} \\)", "\\( 360\\text{ km} \\)", "\\( 180\\text{ km} \\)"],
        ans: 3,
        trick: "設兩鎮距離為 \\( d \\)，利用「去程時間 + 回程時間 = 7」列方程。",
        explain: "\\( \\dfrac{d}{45} + \\dfrac{d}{60} = 7 \\Rightarrow \\dfrac{4d + 3d}{180} = 7 \\Rightarrow \\dfrac{7d}{180} = 7 \\Rightarrow d = 180\\text{ km} \\)。答案：\\( 180\\text{ km} \\)。"
    },
    {
        id: "vary69", topic: "vary", section: "A", diff: 2,
        q: "The value of a machine depreciates by 10% each year. After 2 years, its value is $40 500. Find its original value.",
        opts: ["$50 000", "$49 005", "$48 600", "$50 625"],
        ans: 0,
        trick: "折舊公式：\\( P(1 - 10\\%)^2 = 40\\,500 \\)。",
        explain: "設原值為 \\( P \\)。\\( P(0.9)^2 = 40\\,500 \\Rightarrow 0.81P = 40\\,500 \\Rightarrow P = 50\\,000 \\)。答案：$50 000。"
    },
    {
        id: "vary70", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( x \\) varies inversely as \\( \\sqrt{y} \\). If \\( y \\) increases by 56.25%, find the percentage decrease in \\( x \\).",
        opts: ["25%", "20%", "36%", "56.25%"],
        ans: 1,
        trick: "留意 \\( \\sqrt{1.5625} = 1.25 \\)，故 \\( x \\) 變為原來的 \\( \\dfrac{1}{1.25} = 0.8 \\) 倍。",
        explain: "設 \\( x = \\dfrac{k}{\\sqrt{y}} \\)。新值 \\( x' = \\dfrac{k}{\\sqrt{1.5625y}} = \\dfrac{x}{1.25} = 0.8x \\)，故減少 \\( 20\\% \\)。答案：20%。"
    },
    {
        id: "vary71", topic: "vary", section: "B", diff: 3,
        q: "It is given that \\( z \\) varies directly as \\( \\sqrt{x} \\) and inversely as \\( y^2 \\). Which of the following must be a constant?",
        opts: ["\\( \\dfrac{z y^2}{x} \\)", "\\( \\dfrac{z^2 y^2}{x} \\)", "\\( \\dfrac{z^2 y^4}{x} \\)", "\\( \\dfrac{z y^4}{x^2} \\)"],
        ans: 2,
        trick: "先寫出 \\( \\dfrac{zy^2}{\\sqrt{x}} = k \\)，再兩邊平方消去根號。",
        explain: "由題意 \\( z = \\dfrac{k\\sqrt{x}}{y^2} \\)，得 \\( \\dfrac{zy^2}{\\sqrt{x}} = k \\)。兩邊平方得 \\( \\dfrac{z^2 y^4}{x} = k^2 \\)（常數）。答案：\\( \\dfrac{z^2 y^4}{x} \\)。"
    },
    {
        id: "vary72", topic: "vary", section: "B", diff: 3,
        q: "\\( f(x) \\) is the sum of two parts, one part varies directly as \\( x \\) and the other part varies directly as \\( x^2 \\). Suppose \\( f(2) = 10 \\) and \\( f(5) = 55 \\). Find the minimum value of \\( f(x) \\).",
        opts: ["\\( -\\dfrac{1}{4} \\)", "\\( 0 \\)", "\\( -\\dfrac{1}{2} \\)", "\\( -\\dfrac{1}{8} \\)"],
        ans: 3,
        trick: "先求二次函數 \\( f(x) = ax + bx^2 \\)，再配方法求最小值。",
        explain: "設 \\( f(x) = ax + bx^2 \\)。由 \\( 2a + 4b = 10 \\)（即 \\( a + 2b = 5 \\)）及 \\( 5a + 25b = 55 \\)（即 \\( a + 5b = 11 \\)），得 \\( b = 2, a = 1 \\)。故 \\( f(x) = 2x^2 + x = 2\\left(x + \\dfrac{1}{4}\\right)^2 - \\dfrac{1}{8} \\)，最小值為 \\( -\\dfrac{1}{8} \\)。答案：\\( -\\dfrac{1}{8} \\)。"
    },
    {
        id: "vary73", topic: "vary", section: "B", diff: 3,
        q: "The weight of a metal bar is measured as 2.5 kg, correct to the nearest 0.1 kg. The bar is cut into \\( n \\) identical pieces, each with an actual weight of 48 g. Find the greatest possible value of \\( n \\).",
        opts: ["\\( 53 \\)", "\\( 52 \\)", "\\( 54 \\)", "\\( 51 \\)"],
        ans: 0,
        trick: "實際重量上限為 2.55 kg（不可取等號），換算為克後除以 48 取最大整數。",
        explain: "實際重量 \\( W < 2.55\\text{ kg} = 2550\\text{ g} \\)。由 \\( 48n < 2550 \\) 得 \\( n < 53.125 \\)，故最大整數 \\( n = 53 \\)。答案：53。"
    },
    {
        id: "vary74", topic: "vary", section: "B", diff: 3,
        q: "A shopkeeper buys 50 vases at $80 each. 10% of them are broken during transport. At what price should he sell each remaining vase to make an overall profit of 35%?",
        opts: ["$108", "$120", "$115", "$125"],
        ans: 1,
        trick: "先算總成本與目標總收入，再除以完好的 45 個花瓶。",
        explain: "總成本 \\( = 50 \\times 80 = 4000 \\) 元。目標總收入 \\( = 4000 \\times 1.35 = 5400 \\) 元。餘下花瓶 \\( 50 \\times 90\\% = 45 \\) 個，每個售價 \\( = \\dfrac{5400}{45} = 120 \\) 元。答案：$120。"
    },
    {
        id: "vary75", topic: "vary", section: "B", diff: 3,
        q: "If \\( x : y = 2 : 3 \\) and \\( y : z = 4 : 5 \\), find \\( (2x + 3y) : (4y - z) \\).",
        opts: ["\\( 13 : 7 \\)", "\\( 26 : 15 \\)", "\\( 52 : 33 \\)", "\\( 40 : 33 \\)"],
        ans: 2,
        trick: "先通分求 \\( x : y : z = 8 : 12 : 15 \\)，再直接代入數字。",
        explain: "\\( x : y : z = 8 : 12 : 15 \\)。設 \\( x = 8k, y = 12k, z = 15k \\)，則 \\( (2x + 3y) : (4y - z) = (16 + 36) : (48 - 15) = 52 : 33 \\)。答案：\\( 52 : 33 \\)。"
    },
    {
        id: "vary76", topic: "vary", section: "B", diff: 3,
        q: "A sum of money is deposited at an interest rate of \\( r\\% \\) p.a., compounded half-yearly. If the amount increases by 21% after 1 year, find \\( r \\).",
        opts: ["\\( 10 \\)", "\\( 10.5 \\)", "\\( 21 \\)", "\\( 20 \\)"],
        ans: 3,
        trick: "每半年一結，1 年有 2 期，解 \\( \\left(1 + \\dfrac{r\\%}{2}\\right)^2 = 1.21 \\)。",
        explain: "\\( \\left(1 + \\dfrac{r}{200}\\right)^2 = 1.21 \\Rightarrow 1 + \\dfrac{r}{200} = 1.1 \\Rightarrow \\dfrac{r}{200} = 0.1 \\Rightarrow r = 20 \\)。答案：20。"
    },
    {
        id: "vary77", topic: "vary", section: "B", diff: 3,
        q: "\\( y \\) is partly directly proportional to \\( x \\) and partly inversely proportional to \\( x \\). When \\( x = 2 \\), \\( y = 7 \\); when \\( x = 3 \\), \\( y = 8 \\). Find the value(s) of \\( x \\) when \\( y = 13 \\).",
        opts: ["\\( \\dfrac{1}{2} \\text{ or } 6 \\)", "\\( 1 \\text{ or } 3 \\)", "\\( \\dfrac{3}{2} \\text{ or } 2 \\)", "\\( 6 \\text{ only} \\)"],
        ans: 0,
        trick: "設 \\( y = ax + \\dfrac{b}{x} \\)，解出 \\( a, b \\) 後再解二次方程。",
        explain: "設 \\( y = ax + \\dfrac{b}{x} \\)。代入得 \\( 4a + b = 14 \\) 及 \\( 9a + b = 24 \\)，解得 \\( a = 2, b = 6 \\)。當 \\( y = 13 \\) 時，\\( 2x + \\dfrac{6}{x} = 13 \\Rightarrow 2x^2 - 13x + 6 = 0 \\Rightarrow (2x - 1)(x - 6) = 0 \\)，得 \\( x = \\dfrac{1}{2} \\) 或 \\( 6 \\)。答案：\\( \\dfrac{1}{2} \\) 或 \\( 6 \\)。"
    },
    {
        id: "vary78", topic: "vary", section: "B", diff: 3,
        q: "In a school, 60% of the students are boys. It is given that 50% of the boys and 25% of the girls wear glasses. What percentage of the students who wear glasses are girls?",
        opts: ["10%", "25%", "33.3%", "40%"],
        ans: 1,
        trick: "設全校有 100 名學生，分別算出戴眼鏡的男女生人數。",
        explain: "設全校有 100 人，男生 60 人、女生 40 人。戴眼鏡男生 \\( = 60 \\times 50\\% = 30 \\) 人，戴眼鏡女生 \\( = 40 \\times 25\\% = 10 \\) 人。所求百分數 \\( = \\dfrac{10}{30 + 10} \\times 100\\% = 25\\% \\)。答案：25%。"
    },
    {
        id: "vary79", topic: "vary", section: "B", diff: 3,
        q: "Both the base radius and the height of a right circular cylinder are measured with a maximum percentage error of 5%. Find the maximum possible percentage error in the calculated volume of the cylinder, correct to 3 significant figures.",
        opts: ["15.0%", "14.3%", "15.8%", "10.3%"],
        ans: 2,
        trick: "比較上限 \\( 1.05^3 - 1 \\) 與下限 \\( 1 - 0.95^3 \\)，取較大者。",
        explain: "體積 \\( V = \\pi r^2 h \\)。上限為 \\( 1.05^3 V = 1.157625V \\)（誤差 \\( +15.76\\% \\)），下限為 \\( 0.95^3 V = 0.857375V \\)（誤差 \\( -14.26\\% \\)）。最大百分誤差為 \\( 15.8\\% \\)。答案：15.8%。"
    },
    {
        id: "vary80", topic: "vary", section: "B", diff: 3,
        q: "It is given that \\( p \\) varies directly as \\( q^2 \\) and inversely as \\( r \\). Which of the following must be true?<br>I. If \\( q \\) is doubled and \\( r \\) is quadrupled, \\( p \\) remains unchanged.<br>II. \\( r \\) varies directly as \\( q^2 \\) and inversely as \\( p \\).<br>III. If \\( p \\) is fixed, \\( q \\) varies directly as \\( r \\).",
        opts: ["I only", "II only", "I and III only", "I and II only"],
        ans: 3,
        trick: "寫出 \\( p = \\dfrac{kq^2}{r} \\) 逐項檢驗，注意 III 中 \\( q^2 \\) 才與 \\( r \\) 成正比。",
        explain: "設 \\( p = \\dfrac{kq^2}{r} \\)。I：\\( \\dfrac{k(2q)^2}{4r} = p \\)（正確）。II：\\( r = \\dfrac{kq^2}{p} \\)（正確）。III：當 \\( p \\) 固定，\\( q^2 \\propto r \\)，即 \\( q \\propto \\sqrt{r} \\)（錯誤）。答案：只有 I 及 II。"
    },
    {
        id: "vary81", topic: "vary", section: "B", diff: 4,
        q: "It is given that \\( y \\) is partly constant and partly varies directly as \\( x \\). When \\( x = a \\), \\( y = b \\); when \\( x = b \\), \\( y = a \\), where \\( a \\neq b \\). Find the value of \\( y \\) when \\( x = a + b \\).",
        opts: ["\\( 0 \\)", "\\( a + b \\)", "\\( a - b \\)", "\\( 2(a + b) \\)"],
        ans: 0,
        trick: "兩式相減利用 \\( a \\neq b \\) 消去公因式，直接得斜率 \\( k = -1 \\)。",
        explain: "設 \\( y = c + kx \\)。則 \\( c + ka = b \\) 及 \\( c + kb = a \\)。相減得 \\( k(a - b) = -(a - b) \\Rightarrow k = -1 \\)，故 \\( c = a + b \\)，即 \\( y = a + b - x \\)。當 \\( x = a + b \\) 時，\\( y = 0 \\)。答案：0。"
    },
    {
        id: "vary82", topic: "vary", section: "B", diff: 4,
        q: "A shop marks up an item by \\( x\\% \\) above its cost and then sells it at a discount of \\( y\\% \\) on the marked price, making neither profit nor loss. If \\( x - y = 5 \\) and \\( x, y > 0 \\), find \\( x \\).",
        opts: ["\\( 20 \\)", "\\( 25 \\)", "\\( 30 \\)", "\\( 15 \\)"],
        ans: 1,
        trick: "不賺不蝕即 \\( \\left(1 + \\dfrac{x}{100}\\right)\\left(1 - \\dfrac{y}{100}\\right) = 1 \\)，代入 \\( y = x - 5 \\) 解二次方程。",
        explain: "由 \\( (100 + x)(100 - y) = 10000 \\) 及 \\( y = x - 5 \\)，得 \\( (100 + x)(105 - x) = 10000 \\Rightarrow x^2 - 5x - 500 = 0 \\Rightarrow (x - 25)(x + 20) = 0 \\)。因 \\( x > 0 \\)，\\( x = 25 \\)。答案：25。"
    },
    {
        id: "vary83", topic: "vary", section: "B", diff: 4,
        q: "If \\( a, b, c \\) are non-zero numbers such that \\( (a + b) : (b + c) : (c + a) = 5 : 6 : 7 \\), find \\( a : b : c \\).",
        opts: ["\\( 2 : 3 : 4 \\)", "\\( 4 : 3 : 2 \\)", "\\( 3 : 2 : 4 \\)", "\\( 3 : 4 : 2 \\)"],
        ans: 2,
        trick: "設三者分別為 \\( 5k, 6k, 7k \\)，三式相加除以 2 即得 \\( a + b + c = 9k \\)。",
        explain: "設 \\( a + b = 5k, b + c = 6k, c + a = 7k \\)。三式相加得 \\( 2(a + b + c) = 18k \\Rightarrow a + b + c = 9k \\)。故 \\( a = 3k, b = 2k, c = 4k \\)，即 \\( a : b : c = 3 : 2 : 4 \\)。答案：\\( 3 : 2 : 4 \\)。"
    },
    {
        id: "vary84", topic: "vary", section: "B", diff: 4,
        q: "The length of a steel rod is measured as \\( L\\text{ cm} \\), correct to the nearest \\( 0.5\\text{ cm} \\). If the relative error of the measurement is \\( \\dfrac{1}{80} \\), find the range of possible values of the actual length \\( x\\text{ cm} \\) of the rod.",
        opts: ["\\( 19.5 \\le x < 20.5 \\)", "\\( 19.75 < x \\le 20.25 \\)", "\\( 39.75 \\le x < 40.25 \\)", "\\( 19.75 \\le x < 20.25 \\)"],
        ans: 3,
        trick: "由相對誤差反推量度值 \\( L \\)，注意實際值範圍為「下限含等號、上限不含等號」。",
        explain: "最大絕對誤差 \\( = \\dfrac{0.5}{2} = 0.25\\text{ cm} \\)。由 \\( \\dfrac{0.25}{L} = \\dfrac{1}{80} \\) 得 \\( L = 20\\text{ cm} \\)。實際長度範圍為 \\( 20 - 0.25 \\le x < 20 + 0.25 \\)，即 \\( 19.75 \\le x < 20.25 \\)。答案：\\( 19.75 \\le x < 20.25 \\)。"
    },
    {
        id: "vary85", topic: "vary", section: "B", diff: 4,
        q: "\\( y \\) is the sum of two parts, one part varies directly as \\( x \\) and the other part varies inversely as \\( x \\). If \\( y \\) has the same value when \\( x = 4 \\) and when \\( x = 9 \\), find the ratio of the first part to the second part when \\( x = 12 \\).",
        opts: ["\\( 4 : 1 \\)", "\\( 1 : 4 \\)", "\\( 3 : 1 \\)", "\\( 9 : 4 \\)"],
        ans: 0,
        trick: "利用 \\( 4a + \\dfrac{b}{4} = 9a + \\dfrac{b}{9} \\) 求出 \\( b = 36a \\)，無需具體數值即可求比。",
        explain: "設 \\( y = ax + \\dfrac{b}{x} \\)。由 \\( 4a + \\dfrac{b}{4} = 9a + \\dfrac{b}{9} \\) 得 \\( 5a = \\dfrac{5b}{36} \\Rightarrow b = 36a \\)。當 \\( x = 12 \\) 時，兩部分之比 \\( = 12a : \\dfrac{36a}{12} = 12a : 3a = 4 : 1 \\)。答案：\\( 4 : 1 \\)。"
    },
    {
        id: "vary86", topic: "vary", section: "B", diff: 4,
        q: "A man borrows $100 000 from a bank at 12% p.a., compounded monthly. He repays \\( \\$P \\) at the end of each month. If the loan is completely repaid in 2 months, find \\( P \\) correct to the nearest dollar.",
        opts: ["$50 500", "$50 751", "$51 005", "$50 750"],
        ans: 1,
        trick: "逐月計算欠款：第 2 個月底欠款 \\( = [100\\,000(1.01) - P](1.01) - P = 0 \\)。",
        explain: "月利率為 \\( 1\\% \\)。第 2 個月底清還貸款：\\( 100\\,000(1.01)^2 - P(1.01) - P = 0 \\Rightarrow 2.01P = 102\\,010 \\Rightarrow P \\approx 50\\,751 \\)。答案：$50 751。"
    },
    {
        id: "vary87", topic: "vary", section: "B", diff: 4,
        q: "Two identical bottles A and B are completely filled with mixtures of milk and water. The ratio of milk to water in bottle A is \\( 2 : 3 \\) and in bottle B is \\( 3 : 7 \\). If all the mixtures from both bottles are poured into a large container, find the ratio of milk to water in the container.",
        opts: ["\\( 1 : 2 \\)", "\\( 5 : 10 \\)", "\\( 7 : 13 \\)", "\\( 9 : 11 \\)"],
        ans: 2,
        trick: "設每個瓶的容量為 10 份（5 與 10 的公倍數），分別算出牛奶與水的總份數。",
        explain: "設每瓶容量為 10 單位。A 瓶含奶 4、水 6；B 瓶含奶 3、水 7。混合後奶與水之比為 \\( (4 + 3) : (6 + 7) = 7 : 13 \\)。答案：\\( 7 : 13 \\)。"
    },
    {
        id: "vary88", topic: "vary", section: "B", diff: 4,
        q: "It is given that \\( z \\) varies directly as \\( x^m \\) and inversely as \\( y^n \\), where \\( m \\) and \\( n \\) are positive integers. When \\( x \\) increases by 20% and \\( y \\) decreases by 20%, \\( z \\) increases by 80%. Find the value of \\( m + n \\).",
        opts: ["\\( 2 \\)", "\\( 4 \\)", "\\( 5 \\)", "\\( 3 \\)"],
        ans: 3,
        trick: "把 \\( \\dfrac{(1.2)^m}{(0.8)^n} = 1.8 \\) 化為質因數分解，比較 2、3、5 的指數。",
        explain: "\\( \\dfrac{(6/5)^m}{(4/5)^n} = \\dfrac{9}{5} \\Rightarrow 2^{m - 2n} \\cdot 3^m \\cdot 5^{n - m} = 3^2 \\cdot 5^{-1} \\)。因 \\( m, n \\) 為正整數，比較指數得 \\( m = 2 \\) 及 \\( m - 2n = 0 \\Rightarrow n = 1 \\)（亦滿足 \\( n - m = -1 \\)）。故 \\( m + n = 3 \\)。答案：3。"
    }
);
