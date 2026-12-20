// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：代數、指數、百分法、誤差與進制
DSE_MC_BANK.push(
  {
    id: "alg89", topic: "alg", section: "A", diff: 1,
    q: "Simplify \\( \\dfrac{(2x^{3}y^{-2})^{-3}}{4x^{-5}y^{4}} \\) and express the answer with positive indices.",
    opts: ["\\( \\dfrac{y^{2}}{32x^{4}} \\)", "\\( \\dfrac{y^{2}}{8x^{4}} \\)", "\\( \\dfrac{y^{10}}{32x^{14}} \\)", "\\( \\dfrac{1}{32x^{4}y^{2}} \\)"],
    ans: 0,
    trick: "先展開分子括號外的負三次方（\\( 2^{-3} = \\dfrac{1}{8} \\)），相除時同底指數相減。",
    explain: "原式 \\( = \\dfrac{2^{-3}x^{-9}y^{6}}{4x^{-5}y^{4}} = \\dfrac{1}{8 \\times 4}x^{-9-(-5)}y^{6-4} = \\dfrac{1}{32}x^{-4}y^{2} = \\dfrac{y^{2}}{32x^{4}} \\)。答案：A。"
  },
  {
    id: "alg90", topic: "alg", section: "A", diff: 1,
    q: "Factorize \\( 2mx - 6my - nx + 3ny \\).",
    opts: ["\\( (2m + n)(x - 3y) \\)", "\\( (2m - n)(x - 3y) \\)", "\\( (2m - n)(x + 3y) \\)", "\\( (2m + n)(x + 3y) \\)"],
    ans: 1,
    trick: "四項式採用併項法：前兩項抽 \\( 2m \\)，後兩項抽 \\( -n \\) 時留意變號。",
    explain: "\\( 2mx - 6my - nx + 3ny = 2m(x - 3y) - n(x - 3y) = (2m - n)(x - 3y) \\)。答案：B。"
  },
  {
    id: "alg91", topic: "alg", section: "A", diff: 1,
    q: "Make \\( x \\) the subject of the formula \\( 3x - 2y = 5(x + y) - 4 \\).",
    opts: ["\\( x = \\dfrac{7y - 4}{2} \\)", "\\( x = \\dfrac{4 - 3y}{2} \\)", "\\( x = \\dfrac{4 - 7y}{2} \\)", "\\( x = \\dfrac{4 + 7y}{2} \\)"],
    ans: 2,
    trick: "先展開右邊括號，再把所有含 \\( x \\) 的項移到同一邊。",
    explain: "\\( 3x - 2y = 5x + 5y - 4 \\Rightarrow 4 - 7y = 2x \\Rightarrow x = \\dfrac{4 - 7y}{2} \\)。答案：C。"
  },
  {
    id: "alg92", topic: "alg", section: "A", diff: 1,
    q: "Round off \\( 0.049962 \\) to \\( 3 \\) significant figures.",
    opts: ["\\( 0.05 \\)", "\\( 0.050 \\)", "\\( 0.0499 \\)", "\\( 0.0500 \\)"],
    ans: 3,
    trick: "小數點後前導零不算有效數字，但進位後末端的零必須保留以湊足 \\( 3 \\) 位有效數字！",
    explain: "前三位有效數字為 \\( 4, 9, 9 \\)，第四位為 \\( 6 \\ge 5 \\) 須進位，得 \\( 0.0500 \\)（含 \\( 5, 0, 0 \\) 共三位有效數字）。答案：D。"
  },
  {
    id: "alg93", topic: "alg", section: "A", diff: 1,
    q: "The marked price of a watch is \\( \\$800 \\). It is sold at a discount of \\( 25\\% \\) on its marked price. If the percentage profit is \\( 20\\% \\), find the cost of the watch.",
    opts: ["\\( \\$500 \\)", "\\( \\$480 \\)", "\\( \\$520 \\)", "\\( \\$720 \\)"],
    ans: 0,
    trick: "先由標價與折扣求售價，再用「售價 \\( = \\) 成本 \\( \\times (1 + \\text{盈利百分率}) \\)」逆推成本。",
    explain: "售價 \\( = 800 \\times (1 - 25\\%) = \\$600 \\)。設成本為 \\( C \\)，則 \\( C(1 + 20\\%) = 600 \\Rightarrow C = \\dfrac{600}{1.2} = \\$500 \\)。答案：A。"
  },
  {
    id: "alg94", topic: "alg", section: "A", diff: 1,
    q: "If \\( a : b = 3 : 4 \\) and \\( b : c = 6 : 5 \\), find \\( (a + c) : (b + c) \\).",
    opts: ["\\( 8 : 9 \\)", "\\( 19 : 22 \\)", "\\( 14 : 11 \\)", "\\( 21 : 22 \\)"],
    ans: 1,
    trick: "把公共項 \\( b \\) 通倍至最小公倍數 \\( 12 \\)，化作連比 \\( a : b : c \\) 再代入。",
    explain: "\\( a : b = 9 : 12 \\) 及 \\( b : c = 12 : 10 \\)，故 \\( a : b : c = 9 : 12 : 10 \\)。因此 \\( (a + c) : (b + c) = (9 + 10) : (12 + 10) = 19 : 22 \\)。答案：B。"
  },
  {
    id: "alg95", topic: "alg", section: "A", diff: 1,
    q: "Evaluate \\( \\dfrac{16^{\\frac{3}{4}}}{8^{-\\frac{2}{3}}} \\).",
    opts: ["\\( 2 \\)", "\\( 16 \\)", "\\( 32 \\)", "\\( 64 \\)"],
    ans: 2,
    trick: "把 \\( 16 = 2^{4} \\) 及 \\( 8 = 2^{3} \\) 統一化為以 \\( 2 \\) 為底，除以負指數等於乘以正指數。",
    explain: "\\( 16^{\\frac{3}{4}} = (2^{4})^{\\frac{3}{4}} = 2^{3} = 8 \\)，\\( 8^{-\\frac{2}{3}} = (2^{3})^{-\\frac{2}{3}} = 2^{-2} = \\dfrac{1}{4} \\)，故商 \\( = 8 \\div \\dfrac{1}{4} = 32 \\)。答案：C。"
  },
  {
    id: "alg96", topic: "alg", section: "A", diff: 2,
    q: "If \\( p \\) and \\( q \\) are constants such that \\( x^{2} + p(x - 2) + q \\equiv (x + 3)(x - 5) + 4x \\), find the value of \\( q \\).",
    opts: ["\\( -15 \\)", "\\( -7 \\)", "\\( -19 \\)", "\\( -11 \\)"],
    ans: 3,
    trick: "秒殺代入法：直接代 \\( x = 2 \\) 令 \\( p(x - 2) \\) 消失，一步算出 \\( q \\)！",
    explain: "把 \\( x = 2 \\) 代入恆等式兩邊：\\( 2^{2} + p(0) + q = (2 + 3)(2 - 5) + 4(2) \\Rightarrow 4 + q = -15 + 8 = -7 \\Rightarrow q = -11 \\)。答案：D。"
  },
  {
    id: "alg97", topic: "alg", section: "A", diff: 2,
    q: "A sum of \\( \\$20\\,000 \\) is deposited at an interest rate of \\( 6\\% \\) per annum for \\( 2 \\) years, compounded half-yearly. Find the compound interest correct to the nearest dollar.",
    opts: ["\\( \\$2\\,510 \\)", "\\( \\$2\\,472 \\)", "\\( \\$2\\,400 \\)", "\\( \\$22\\,510 \\)"],
    ans: 0,
    trick: "每半年結息一次：每期利率為 \\( 3\\% \\)、期數為 \\( 4 \\)；最後切記減去本金才得「利息」！",
    explain: "本利和 \\( = 20\\,000 \\times \\left(1 + \\dfrac{6\\%}{2}\\right)^{2 \\times 2} = 20\\,000 \\times 1.03^{4} \\approx \\$22\\,510.18 \\)，複利息 \\( = 22\\,510.18 - 20\\,000 \\approx \\$2\\,510 \\)。答案：A。"
  },
  {
    id: "alg98", topic: "alg", section: "A", diff: 2,
    q: "The length of a rectangle is increased by \\( 20\\% \\) while its width is decreased by \\( 15\\% \\). Find the percentage change in its area.",
    opts: ["Increases by \\( 5\\% \\)", "Increases by \\( 2\\% \\)", "Decreases by \\( 2\\% \\)", "Decreases by \\( 3\\% \\)"],
    ans: 1,
    trick: "新舊比例相乘：\\( (1 + 20\\%)(1 - 15\\%) = 1.2 \\times 0.85 = 1.02 \\)，大於 \\( 1 \\) 表示增加。",
    explain: "新面積 \\( = (1.2L)(0.85W) = 1.02LW \\)，百分變化 \\( = (1.02 - 1) \\times 100\\% = +2\\% \\)，即增加 \\( 2\\% \\)。答案：B。"
  },
  {
    id: "alg99", topic: "alg", section: "A", diff: 2,
    q: "The weight of a parcel is measured as \\( 2.5\\text{ kg} \\) correct to the nearest \\( 0.1\\text{ kg} \\). Find the percentage error of the measurement.",
    opts: ["\\( 4\\% \\)", "\\( 0.5\\% \\)", "\\( 2\\% \\)", "\\( 2.5\\% \\)"],
    ans: 2,
    trick: "最大絕對誤差是刻度間距的一半（\\( 0.1 \\div 2 = 0.05 \\)），再除以量度值乘 \\( 100\\% \\)。",
    explain: "最大絕對誤差 \\( = \\dfrac{0.1}{2} = 0.05\\text{ kg} \\)；百分誤差 \\( = \\dfrac{0.05}{2.5} \\times 100\\% = 2\\% \\)。答案：C。"
  },
  {
    id: "alg100", topic: "alg", section: "A", diff: 2,
    q: "The scale of a map is \\( 1 : 25\\,000 \\). If the actual area of a park is \\( 2\\text{ km}^{2} \\), find its area on the map in \\( \\text{cm}^{2} \\).",
    opts: ["\\( 8 \\)", "\\( 16 \\)", "\\( 80 \\)", "\\( 32 \\)"],
    ans: 3,
    trick: "面積比例是長度比例的平方：\\( 1\\text{ cm} = 0.25\\text{ km} \\Rightarrow 1\\text{ cm}^{2} = 0.0625\\text{ km}^{2} \\)。",
    explain: "地圖上 \\( 1\\text{ cm} \\) 代表 \\( 25\\,000\\text{ cm} = 0.25\\text{ km} \\)，故 \\( 1\\text{ cm}^{2} \\) 代表 \\( 0.25^{2} = \\dfrac{1}{16}\\text{ km}^{2} \\)。地圖面積 \\( = 2 \\div \\dfrac{1}{16} = 32\\text{ cm}^{2} \\)。答案：D。"
  },
  {
    id: "alg101", topic: "alg", section: "A", diff: 2,
    q: "Factorize \\( 4(a - b)^{2} - 9(a + b)^{2} \\).",
    opts: ["\\( -(a + 5b)(5a + b) \\)", "\\( (a + 5b)(5a + b) \\)", "\\( -(a - 5b)(5a - b) \\)", "\\( (5a - b)(a - 5b) \\)"],
    ans: 0,
    trick: "視作 \\( [2(a - b)]^{2} - [3(a + b)]^{2} \\)，直接套用平方差公式 \\( X^{2} - Y^{2} = (X - Y)(X + Y) \\)。",
    explain: "原式 \\( = [2(a - b) - 3(a + b)][2(a - b) + 3(a + b)] = (-a - 5b)(5a + b) = -(a + 5b)(5a + b) \\)。答案：A。"
  },
  {
    id: "alg102", topic: "alg", section: "A", diff: 2,
    q: "Simplify \\( \\dfrac{2x}{x^{2} - 4} - \\dfrac{1}{x - 2} \\).",
    opts: ["\\( \\dfrac{1}{x - 2} \\)", "\\( \\dfrac{1}{x + 2} \\)", "\\( \\dfrac{x + 2}{x^{2} - 4} \\)", "\\( \\dfrac{3x + 2}{x^{2} - 4} \\)"],
    ans: 1,
    trick: "先把 \\( x^{2} - 4 = (x - 2)(x + 2) \\) 因式分解再通分，最後記得約去分子分母的公因式。",
    explain: "原式 \\( = \\dfrac{2x - (x + 2)}{(x - 2)(x + 2)} = \\dfrac{x - 2}{(x - 2)(x + 2)} = \\dfrac{1}{x + 2} \\)。答案：B。"
  },
  {
    id: "alg103", topic: "alg", section: "A", diff: 3,
    q: "The length and width of a rectangular card are measured as \\( 8\\text{ cm} \\) and \\( 5\\text{ cm} \\) respectively, both correct to the nearest \\( \\text{cm} \\). Which of the following CANNOT be the actual area of the card?",
    opts: ["\\( 33.75\\text{ cm}^{2} \\)", "\\( 38.5\\text{ cm}^{2} \\)", "\\( 46.5\\text{ cm}^{2} \\)", "\\( 46.75\\text{ cm}^{2} \\)"],
    ans: 3,
    trick: "DSE 經典陷阱：實際值區間為「下限 \\( \\le \\) 實際值 \\( < \\) 上限」，上限不能取等號！",
    explain: "實際長度 \\( \\in [7.5, 8.5)\\text{ cm} \\)，實際闊度 \\( \\in [4.5, 5.5)\\text{ cm} \\)，故實際面積 \\( \\in [7.5 \\times 4.5, 8.5 \\times 5.5) = [33.75, 46.75)\\text{ cm}^{2} \\)。因此面積不可等於 \\( 46.75\\text{ cm}^{2} \\)。答案：D。"
  },
  {
    id: "alg104", topic: "alg", section: "A", diff: 3,
    q: "A car travels from town \\( P \\) to town \\( Q \\) at a constant speed of \\( 60\\text{ km/h} \\), and immediately returns from \\( Q \\) to \\( P \\) along the same route at a constant speed of \\( 90\\text{ km/h} \\). Find the average speed of the car for the whole journey.",
    opts: ["\\( 75\\text{ km/h} \\)", "\\( 70\\text{ km/h} \\)", "\\( 72\\text{ km/h} \\)", "\\( 74\\text{ km/h} \\)"],
    ans: 2,
    trick: "平均速率不是算術平均數 \\( 75 \\)！相同路程往返的平均速率為調和平均數 \\( \\dfrac{2v_{1}v_{2}}{v_{1} + v_{2}} \\)。",
    explain: "設單程距離為 \\( d \\)，總時間 \\( = \\dfrac{d}{60} + \\dfrac{d}{90} = \\dfrac{5d}{180} = \\dfrac{d}{36} \\)，平均速率 \\( = \\dfrac{2d}{d/36} = 72\\text{ km/h} \\)。答案：C。"
  },
  {
    id: "alg105", topic: "alg", section: "A", diff: 3,
    q: "If \\( x \\) and \\( y \\) are non-zero numbers such that \\( 3x + 2y = 4x - 3y \\), find \\( \\dfrac{2x + y}{x - 2y} \\).",
    opts: ["\\( \\dfrac{11}{3} \\)", "\\( \\dfrac{7}{3} \\)", "\\( \\dfrac{9}{5} \\)", "\\( \\dfrac{11}{7} \\)"],
    ans: 0,
    trick: "先移項求 \\( x \\) 與 \\( y \\) 的比值，直接設 \\( y = 1 \\) 代入即秒殺！",
    explain: "由 \\( 3x + 2y = 4x - 3y \\) 得 \\( x = 5y \\)。代入得 \\( \\dfrac{2(5y) + y}{5y - 2y} = \\dfrac{11y}{3y} = \\dfrac{11}{3} \\)。答案：A。"
  },
  {
    id: "alg106", topic: "alg", section: "A", diff: 3,
    q: "A shop increases the price of a jacket by \\( 25\\% \\). During a sale, it offers a discount of \\( r\\% \\) on the new price so that the final price is \\( 10\\% \\) less than the original price. Find the value of \\( r \\).",
    opts: ["\\( 35 \\)", "\\( 28 \\)", "\\( 25 \\)", "\\( 32 \\)"],
    ans: 1,
    trick: "設原價為 \\( 100 \\)：加價後為 \\( 125 \\)，最終售價為 \\( 90 \\)，折扣百分率是以 \\( 125 \\) 為分母！",
    explain: "\\( 1.25\\left(1 - \\dfrac{r}{100}\\right) = 0.90 \\Rightarrow 1 - \\dfrac{r}{100} = \\dfrac{0.90}{1.25} = 0.72 \\Rightarrow r = 28 \\)。答案：B。"
  },
  {
    id: "alg107", topic: "alg", section: "A", diff: 3,
    q: "Simplify \\( \\dfrac{9^{n+1} - 3^{2n}}{3^{2n+1} + 9^{n}} \\).",
    opts: ["\\( 1 \\)", "\\( 3 \\)", "\\( 2 \\)", "\\( \\dfrac{8}{3} \\)"],
    ans: 2,
    trick: "把 \\( 9^{n} \\) 寫成 \\( 3^{2n} \\)，分子分母同抽 \\( 3^{2n} \\) 約簡；也可直接代 \\( n = 0 \\) 秒殺！",
    explain: "原式 \\( = \\dfrac{9 \\cdot 3^{2n} - 3^{2n}}{3 \\cdot 3^{2n} + 3^{2n}} = \\dfrac{8 \\cdot 3^{2n}}{4 \\cdot 3^{2n}} = 2 \\)。答案：C。"
  },
  {
    id: "alg108", topic: "alg", section: "A", diff: 3,
    q: "If \\( \\dfrac{1}{a} + \\dfrac{2}{b} = \\dfrac{3}{c} \\), make \\( b \\) the subject of the formula.",
    opts: ["\\( b = \\dfrac{2ac}{c - 3a} \\)", "\\( b = \\dfrac{ac}{3a - c} \\)", "\\( b = \\dfrac{2(3a - c)}{ac} \\)", "\\( b = \\dfrac{2ac}{3a - c} \\)"],
    ans: 3,
    trick: "先留 \\( \\dfrac{2}{b} \\) 在左邊，把右邊通分後再兩邊取倒數並乘 \\( 2 \\)。",
    explain: "\\( \\dfrac{2}{b} = \\dfrac{3}{c} - \\dfrac{1}{a} = \\dfrac{3a - c}{ac} \\Rightarrow \\dfrac{b}{2} = \\dfrac{ac}{3a - c} \\Rightarrow b = \\dfrac{2ac}{3a - c} \\)。答案：D。"
  },
  {
    id: "alg109", topic: "alg", section: "B", diff: 3,
    q: "Express \\( 11 \\times 16^{7} + 14 \\times 16^{4} + 5 \\times 16^{2} + 10 \\) as a hexadecimal number.",
    opts: ["\\( \\text{B00E050A}_{16} \\)", "\\( \\text{A00D0509}_{16} \\)", "\\( \\text{B00E005A}_{16} \\)", "\\( \\text{B0E050A}_{16} \\)"],
    ans: 0,
    trick: "十六進制數碼 \\( \\text{A}=10,\\; \\text{B}=11,\\; \\text{E}=14 \\)，由 \\( 16^{7} \\) 到 \\( 16^{0} \\) 共 \\( 8 \\) 位，缺次補 \\( 0 \\)！",
    explain: "對應 \\( 16^{7}, 16^{6}, 16^{5}, 16^{4}, 16^{3}, 16^{2}, 16^{1}, 16^{0} \\) 的係數依次為 \\( 11, 0, 0, 14, 0, 5, 0, 10 \\)，即 \\( \\text{B00E050A}_{16} \\)。答案：A。"
  },
  {
    id: "alg110", topic: "alg", section: "B", diff: 3,
    q: "Express \\( 2^{10} + 2^{7} + 2^{4} + 5 \\) as a binary number.",
    opts: ["\\( 10010010011_{2} \\)", "\\( 10010010101_{2} \\)", "\\( 100010010101_{2} \\)", "\\( 1010010101_{2} \\)"],
    ans: 1,
    trick: "先把 \\( 5 = 2^{2} + 2^{0} \\) 拆成 \\( 2 \\) 的乘方，由 \\( 2^{10} \\) 到 \\( 2^{0} \\) 共 \\( 11 \\) 位，有出現的次方填 \\( 1 \\)，其餘補 \\( 0 \\)。",
    explain: "\\( 2^{10} + 2^{7} + 2^{4} + 2^{2} + 2^{0} \\) 在第 \\( 10, 7, 4, 2, 0 \\) 位為 \\( 1 \\)，其餘為 \\( 0 \\)，寫作 \\( 10010010101_{2} \\)。答案：B。"
  },
  {
    id: "alg111", topic: "alg", section: "B", diff: 3,
    q: "Simplify \\( \\dfrac{3 + \\sqrt{5}}{3 - \\sqrt{5}} + \\dfrac{3 - \\sqrt{5}}{3 + \\sqrt{5}} \\).",
    opts: ["\\( 14 \\)", "\\( \\dfrac{7}{2} \\)", "\\( 7 \\)", "\\( 3\\sqrt{5} \\)"],
    ans: 2,
    trick: "直接通分後分母為平方差 \\( 9 - 5 = 4 \\)，分子兩個完全平方相加時根號項互相抵消！",
    explain: "原式 \\( = \\dfrac{(3 + \\sqrt{5})^{2} + (3 - \\sqrt{5})^{2}}{3^{2} - (\\sqrt{5})^{2}} = \\dfrac{(14 + 6\\sqrt{5}) + (14 - 6\\sqrt{5})}{4} = \\dfrac{28}{4} = 7 \\)。答案：C。"
  },
  {
    id: "alg112", topic: "alg", section: "B", diff: 3,
    q: "Solve the exponential equation \\( 4^{x} - 5 \\cdot 2^{x+1} + 16 = 0 \\).",
    opts: ["\\( x = 2 \\text{ or } 8 \\)", "\\( x = 1 \\text{ or } 4 \\)", "\\( x = 2 \\text{ or } 3 \\)", "\\( x = 1 \\text{ or } 3 \\)"],
    ans: 3,
    trick: "設 \\( u = 2^{x} \\)，留意 \\( 5 \\cdot 2^{x+1} = 10 \\cdot 2^{x} = 10u \\)，切勿忘記拆出 \\( 2^{1} \\)！",
    explain: "令 \\( u = 2^{x} > 0 \\)，方程化為 \\( u^{2} - 10u + 16 = 0 \\Rightarrow (u - 2)(u - 8) = 0 \\)，故 \\( 2^{x} = 2 \\) 或 \\( 2^{x} = 8 \\)，得 \\( x = 1 \\) 或 \\( 3 \\)。答案：D。"
  },
  {
    id: "alg113", topic: "alg", section: "B", diff: 3,
    q: "Simplify \\( \\sqrt{14 + 6\\sqrt{5}} - \\sqrt{14 - 6\\sqrt{5}} \\).",
    opts: ["\\( 2\\sqrt{5} \\)", "\\( 6 \\)", "\\( 4\\sqrt{5} \\)", "\\( 2\\sqrt{3} \\)"],
    ans: 0,
    trick: "兩層根號可配方成 \\( (3 \\pm \\sqrt{5})^{2} \\)，或設原式為 \\( K > 0 \\) 直接平方秒殺！",
    explain: "因 \\( 14 \\pm 6\\sqrt{5} = (3 \\pm \\sqrt{5})^{2} \\) 且 \\( 3 > \\sqrt{5} \\)，原式 \\( = (3 + \\sqrt{5}) - (3 - \\sqrt{5}) = 2\\sqrt{5} \\)。答案：A。"
  },
  {
    id: "alg114", topic: "alg", section: "B", diff: 3,
    q: "If \\( a, b \\) and \\( c \\) are constants such that \\( (2x + 1)(x^{2} + ax + b) \\equiv 2x^{3} - 5x^{2} + cx - 4 \\), find the value of \\( a + b + c \\).",
    opts: ["\\( -14 \\)", "\\( -18 \\)", "\\( -10 \\)", "\\( -12 \\)"],
    ans: 1,
    trick: "依次比較常數項、\\( x^{2} \\) 項及 \\( x \\) 項係數，毋須全部展開即可迅速求出 \\( b, a, c \\)。",
    explain: "比較常數項得 \\( b = -4 \\)；比較 \\( x^{2} \\) 係數得 \\( 2a + 1 = -5 \\Rightarrow a = -3 \\)；比較 \\( x \\) 係數得 \\( c = 2b + a = -8 - 3 = -11 \\)。故 \\( a + b + c = -3 - 4 - 11 = -18 \\)。答案：B。"
  },
  {
    id: "alg115", topic: "alg", section: "B", diff: 4,
    q: "Express \\( 16^{10} + 12 \\times 16^{6} - 16^{3} + 9 \\) as a hexadecimal number.",
    opts: ["\\( 1000\\text{CFFF}009_{16} \\)", "\\( 1000\\text{BEEE}009_{16} \\)", "\\( 1000\\text{BFFF}009_{16} \\)", "\\( 1000\\text{BFFFF}09_{16} \\)"],
    ans: 2,
    trick: "5** 進制退位神技：把 \\( 12 \\times 16^{6} - 16^{3} \\) 借 \\( 1 \\) 位化為 \\( 11 \\times 16^{6} + (16^{6} - 16^{3}) \\)，中間補 \\( \\text{F} \\)！",
    explain: "\\( 12 \\times 16^{6} - 16^{3} = 11 \\times 16^{6} + 16^{3}(16^{3} - 1) = 11 \\times 16^{6} + 15 \\times 16^{5} + 15 \\times 16^{4} + 15 \\times 16^{3} \\)。由 \\( 16^{10} \\) 至 \\( 16^{0} \\) 對應位數為 \\( 1000\\text{BFFF}009_{16} \\)。答案：C。"
  },
  {
    id: "alg116", topic: "alg", section: "B", diff: 4,
    q: "If \\( x = \\dfrac{1}{2 - \\sqrt{3}} \\), find the value of \\( x^{3} - 4x^{2} + x + 5 \\).",
    opts: ["\\( 3 \\)", "\\( 7 \\)", "\\( 5 + 2\\sqrt{3} \\)", "\\( 5 \\)"],
    ans: 3,
    trick: "5** 降次技巧：先有理化得 \\( x = 2 + \\sqrt{3} \\)，移項平方構造出 \\( x^{2} - 4x + 1 = 0 \\)！",
    explain: "\\( x = 2 + \\sqrt{3} \\Rightarrow x - 2 = \\sqrt{3} \\Rightarrow (x - 2)^{2} = 3 \\Rightarrow x^{2} - 4x + 1 = 0 \\)。故 \\( x^{3} - 4x^{2} + x + 5 = x(x^{2} - 4x + 1) + 5 = 0 + 5 = 5 \\)。答案：D。"
  },
  {
    id: "alg117", topic: "alg", section: "B", diff: 4,
    q: "If \\( a, b, c \\) are positive real numbers not equal to \\( 1 \\) such that \\( a^{x} = b^{y} = c^{z} \\) and \\( b^{2} = ac \\), express \\( y \\) in terms of \\( x \\) and \\( z \\).",
    opts: ["\\( \\dfrac{2xz}{x + z} \\)", "\\( \\dfrac{x + z}{2} \\)", "\\( \\dfrac{xz}{x + z} \\)", "\\( \\sqrt{xz} \\)"],
    ans: 0,
    trick: "設連等式等於 \\( k \\)，將 \\( a, b, c \\) 均寫成 \\( k \\) 的乘方；或代特值 \\( a=2, b=4, c=8 \\) 驗證！",
    explain: "設 \\( a^{x} = b^{y} = c^{z} = k \\)，則 \\( a = k^{\\frac{1}{x}},\\; b = k^{\\frac{1}{y}},\\; c = k^{\\frac{1}{z}} \\)。代入 \\( b^{2} = ac \\) 得 \\( k^{\\frac{2}{y}} = k^{\\frac{1}{x} + \\frac{1}{z}} \\Rightarrow \\dfrac{2}{y} = \\dfrac{x + z}{xz} \\Rightarrow y = \\dfrac{2xz}{x + z} \\)。答案：A。"
  },
  {
    id: "alg118", topic: "alg", section: "B", diff: 4,
    q: "Let \\( a \\) and \\( b \\) be real numbers such that \\( 0 < a < 1 < b \\). Which of the following must be true?<br>I. \\( a^{b} < a \\)<br>II. \\( b^{a} < b \\)<br>III. \\( a^{-b} < b^{a} \\)",
    opts: ["I only", "I and II only", "II and III only", "I, II and III"],
    ans: 1,
    trick: "底數介乎 \\( 0 \\) 與 \\( 1 \\) 時指數函數嚴格遞減，底數大於 \\( 1 \\) 時嚴格遞增；對 III 可代 \\( a = \\dfrac{1}{2},\\; b = 2 \\) 舉反例！",
    explain: "因 \\( 0 < a < 1 \\) 且 \\( b > 1 \\)，\\( a^{b} < a^{1} = a \\)（I 正確）；因 \\( b > 1 \\) 且 \\( a < 1 \\)，\\( b^{a} < b^{1} = b \\)（II 正確）；對 III，取 \\( a = \\dfrac{1}{2}, b = 2 \\) 得 \\( a^{-b} = 4 > \\sqrt{2} = b^{a} \\)，故 III 不一定成立。答案：B。"
  },
  {
    id: "alg119", topic: "alg", section: "B", diff: 4,
    q: "Let \\( a \\) be the integer part and \\( b \\) be the fractional part of \\( \\sqrt{11} \\) (where \\( 0 \\le b < 1 \\)). Find the value of \\( a^{2} + \\dfrac{2}{b} - \\sqrt{11} \\).",
    opts: ["\\( 6 \\)", "\\( 9 \\)", "\\( 12 \\)", "\\( 15 \\)"],
    ans: 2,
    trick: "由 \\( 3 < \\sqrt{11} < 4 \\) 得 \\( a = 3 \\) 及 \\( b = \\sqrt{11} - 3 \\)，將 \\( \\dfrac{2}{b} \\) 分母有理化即抵消 \\( \\sqrt{11} \\)！",
    explain: "因 \\( 3 < \\sqrt{11} < 4 \\)，故 \\( a = 3 \\)，\\( b = \\sqrt{11} - 3 \\)。\\( \\dfrac{2}{b} = \\dfrac{2}{\\sqrt{11} - 3} = \\dfrac{2(\\sqrt{11} + 3)}{11 - 9} = \\sqrt{11} + 3 \\)。所求值 \\( = 3^{2} + (\\sqrt{11} + 3) - \\sqrt{11} = 12 \\)。答案：C。"
  },
  {
    id: "alg120", topic: "alg", section: "B", diff: 4,
    q: "If \\( 23_{n} + 34_{n} = 101_{n} \\), where \\( n \\) is a positive integer greater than \\( 4 \\), express \\( 123_{n} \\) as a decimal number.",
    opts: ["\\( 6 \\)", "\\( 83 \\)", "\\( 66 \\)", "\\( 51 \\)"],
    ans: 3,
    trick: "全部轉為十進制列二次方程求底數 \\( n \\)，最後切記要把 \\( 123_{n} \\) 換算為十進制，不要誤選 \\( n = 6 \\)！",
    explain: "\\( (2n + 3) + (3n + 4) = n^{2} + 1 \\Rightarrow n^{2} - 5n - 6 = 0 \\Rightarrow (n - 6)(n + 1) = 0 \\)。因 \\( n > 4 \\)，故 \\( n = 6 \\)。於是 \\( 123_{6} = 1 \\times 6^{2} + 2 \\times 6 + 3 = 36 + 12 + 3 = 51 \\)。答案：D。"
  }
);
