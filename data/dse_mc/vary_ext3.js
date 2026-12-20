// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：變分
DSE_MC_BANK.push(
    {
        id: "vary89", topic: "vary", section: "A", diff: 1,
        q: "It is given that \\( y \\) varies directly as \\( x^2 \\). When \\( x = 3 \\), \\( y = 36 \\). Find the value of \\( y \\) when \\( x = 5 \\).",
        opts: ["\\( 60 \\)", "\\( 80 \\)", "\\( 100 \\)", "\\( 144 \\)"],
        ans: 2,
        trick: "設 \\( y = kx^2 \\)，切勿忘記把 \\( x \\) 平方。",
        explain: "設 \\( y = kx^2 \\)。代入 \\( x = 3, y = 36 \\) 得 \\( 36 = 9k \\Rightarrow k = 4 \\)。當 \\( x = 5 \\) 時，\\( y = 4(5^2) = 100 \\)。答案：C。"
    },
    {
        id: "vary90", topic: "vary", section: "A", diff: 1,
        q: "It is given that \\( y \\) varies inversely as \\( \\sqrt{x} \\), where \\( x > 0 \\). When \\( x = 16 \\), \\( y = 6 \\). Find the value of \\( y \\) when \\( x = 9 \\).",
        opts: ["\\( 8 \\)", "\\( 4.5 \\)", "\\( 10.7 \\)", "\\( 12 \\)"],
        ans: 0,
        trick: "反變即 \\( y\\sqrt{x} = k \\) 為常數，直接列等式求解。",
        explain: "由 \\( y\\sqrt{x} = k \\) 得 \\( 6\\sqrt{16} = y\\sqrt{9} \\Rightarrow 24 = 3y \\Rightarrow y = 8 \\)。答案：A。"
    },
    {
        id: "vary91", topic: "vary", section: "A", diff: 1,
        q: "It is given that \\( z \\) varies jointly as \\( x \\) and \\( y \\). When \\( x = 4 \\) and \\( y = 5 \\), \\( z = 60 \\). Find the value of \\( z \\) when \\( x = 7 \\) and \\( y = 2 \\).",
        opts: ["\\( 28 \\)", "\\( 42 \\)", "\\( 45 \\)", "\\( 84 \\)"],
        ans: 1,
        trick: "聯變設 \\( z = kxy \\)，先求常數 \\( k \\)。",
        explain: "設 \\( z = kxy \\)。代入 \\( x = 4, y = 5, z = 60 \\) 得 \\( 60 = 20k \\Rightarrow k = 3 \\)。當 \\( x = 7, y = 2 \\) 時，\\( z = 3(7)(2) = 42 \\)。答案：B。"
    },
    {
        id: "vary92", topic: "vary", section: "A", diff: 1,
        q: "It is given that \\( y \\) varies inversely as \\( x^2 \\). When \\( x = 2 \\), \\( y = 18 \\). Find the positive value of \\( x \\) when \\( y = 8 \\).",
        opts: ["\\( 4.5 \\)", "\\( 6 \\)", "\\( 9 \\)", "\\( 3 \\)"],
        ans: 3,
        trick: "利用 \\( x^2 y = k \\) 求 \\( x^2 \\) 後開平方取正值。",
        explain: "由 \\( x^2 y = k \\) 得 \\( 2^2(18) = 8x^2 \\Rightarrow 72 = 8x^2 \\Rightarrow x^2 = 9 \\)。因 \\( x > 0 \\)，得 \\( x = 3 \\)。答案：D。"
    },
    {
        id: "vary93", topic: "vary", section: "A", diff: 1,
        q: "It is given that \\( y \\) varies directly as \\( x + 2 \\). When \\( x = 3 \\), \\( y = 20 \\). Find the value of \\( x \\) when \\( y = 32 \\).",
        opts: ["\\( 4 \\)", "\\( 6 \\)", "\\( 8 \\)", "\\( 10 \\)"],
        ans: 1,
        trick: "把 \\( (x + 2) \\) 視為整體設 \\( y = k(x + 2) \\)，求得 \\( x + 2 \\) 後別忘減 2。",
        explain: "設 \\( y = k(x + 2) \\)。代入 \\( x = 3, y = 20 \\) 得 \\( 20 = 5k \\Rightarrow k = 4 \\)。當 \\( y = 32 \\) 時，\\( 32 = 4(x + 2) \\Rightarrow x + 2 = 8 \\Rightarrow x = 6 \\)。答案：B。"
    },
    {
        id: "vary94", topic: "vary", section: "A", diff: 1,
        q: "It is given that \\( z \\) varies directly as \\( x \\) and inversely as \\( y \\). When \\( x = 6 \\) and \\( y = 4 \\), \\( z = 9 \\). Find the value of \\( z \\) when \\( x = 10 \\) and \\( y = 3 \\).",
        opts: ["\\( 20 \\)", "\\( 15 \\)", "\\( 18 \\)", "\\( 24 \\)"],
        ans: 0,
        trick: "設 \\( z = \\dfrac{kx}{y} \\)，代入已知值求出 \\( k = 6 \\)。",
        explain: "設 \\( z = \\dfrac{kx}{y} \\)。代入得 \\( 9 = \\dfrac{6k}{4} \\Rightarrow k = 6 \\)。當 \\( x = 10, y = 3 \\) 時，\\( z = \\dfrac{6 \\times 10}{3} = 20 \\)。答案：A。"
    },
    {
        id: "vary95", topic: "vary", section: "A", diff: 1,
        q: "The braking distance \\( d\\text{ m} \\) of a car varies directly as the square of its speed \\( v\\text{ km/h} \\). When \\( v = 40 \\), \\( d = 12 \\). Find the braking distance when \\( v = 60 \\).",
        opts: ["\\( 18\\text{ m} \\)", "\\( 24\\text{ m} \\)", "\\( 27\\text{ m} \\)", "\\( 36\\text{ m} \\)"],
        ans: 2,
        trick: "速率增至原來的 \\( \\dfrac{3}{2} \\) 倍，煞車距離增至原來的 \\( \\left(\\dfrac{3}{2}\\right)^2 = \\dfrac{9}{4} \\) 倍。",
        explain: "設 \\( d = kv^2 \\)。當 \\( v \\) 由 40 增至 60，\\( \\dfrac{d_2}{12} = \\left(\\dfrac{60}{40}\\right)^2 = \\dfrac{9}{4} \\Rightarrow d_2 = 27\\text{ m} \\)。答案：C。"
    },
    {
        id: "vary96", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( z \\) varies directly as \\( x \\) and inversely as \\( y \\). If \\( x \\) increases by 20% and \\( y \\) decreases by 25%, find the percentage change in \\( z \\).",
        opts: ["Increases by 60%", "Increases by 45%", "Increases by 50%", "Decreases by 10%"],
        ans: 0,
        trick: "直接計算倍數 \\( \\dfrac{1 + 20\\%}{1 - 25\\%} = \\dfrac{1.2}{0.75} = 1.6 \\)。",
        explain: "設 \\( z = \\dfrac{kx}{y} \\)。新值 \\( z' = \\dfrac{k(1.2x)}{0.75y} = 1.6z \\)，故 \\( z \\) 增加 \\( (1.6 - 1) \\times 100\\% = 60\\% \\)。答案：A。"
    },
    {
        id: "vary97", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( y \\) varies directly as \\( x^2 \\) and inversely as \\( z \\). If \\( x \\) decreases by 20% and \\( z \\) decreases by 36%, find the percentage change in \\( y \\).",
        opts: ["Increases by 16%", "Decreases by 16%", "Increases by 25%", "Remains unchanged"],
        ans: 3,
        trick: "計算 \\( \\dfrac{(1 - 20\\%)^2}{1 - 36\\%} = \\dfrac{0.64}{0.64} = 1 \\)，恰好抵銷！",
        explain: "設 \\( y = \\dfrac{kx^2}{z} \\)。新值 \\( y' = \\dfrac{k(0.8x)^2}{0.64z} = \\dfrac{0.64}{0.64}y = y \\)，故 \\( y \\) 維持不變。答案：D。"
    },
    {
        id: "vary98", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( y \\) is partly constant and partly varies directly as \\( x \\). When \\( x = 2 \\), \\( y = 11 \\); when \\( x = 5 \\), \\( y = 26 \\). Find the value of \\( y \\) when \\( x = 8 \\).",
        opts: ["\\( 36 \\)", "\\( 41 \\)", "\\( 42 \\)", "\\( 46 \\)"],
        ans: 1,
        trick: "留意 \\( x = 2, 5, 8 \\) 成等差數列，故線性函數 \\( y \\) 亦成等差數列：\\( 11, 26, 41 \\)！",
        explain: "設 \\( y = a + bx \\)。代入得 \\( a + 2b = 11 \\) 及 \\( a + 5b = 26 \\)。相減得 \\( 3b = 15 \\Rightarrow b = 5 \\)，代回得 \\( a = 1 \\)。當 \\( x = 8 \\) 時，\\( y = 1 + 5(8) = 41 \\)。答案：B。"
    },
    {
        id: "vary99", topic: "vary", section: "A", diff: 2,
        q: "The cost \\( \\$C \\) of printing \\( n \\) leaflets is partly constant and partly varies directly as \\( n \\). When \\( n = 100 \\), \\( C = 350 \\); when \\( n = 250 \\), \\( C = 650 \\). Find the cost of printing 400 leaflets.",
        opts: ["$850", "$900", "$950", "$1 000"],
        ans: 2,
        trick: "留意 \\( n = 100, 250, 400 \\) 每次增 150，成本每次增 $300，秒得 $950！",
        explain: "設 \\( C = a + bn \\)。由 \\( a + 100b = 350 \\) 及 \\( a + 250b = 650 \\)，相減得 \\( 150b = 300 \\Rightarrow b = 2 \\)，\\( a = 150 \\)。當 \\( n = 400 \\) 時，\\( C = 150 + 2(400) = 950 \\)。答案：C。"
    },
    {
        id: "vary100", topic: "vary", section: "A", diff: 2,
        q: "It is given that \\( z \\) varies directly as \\( x^3 \\) and inversely as \\( y^2 \\). Which of the following must be a constant?",
        opts: ["\\( \\dfrac{x^3 z}{y^2} \\)", "\\( \\dfrac{y^2}{x^3 z} \\)", "\\( \\dfrac{x^2}{y^3 z} \\)", "\\( \\dfrac{y^2 z}{x^3} \\)"],
        ans: 3,
        trick: "由 \\( z = \\dfrac{kx^3}{y^2} \\) 移項孤立常數 \\( k \\)。",
        explain: "設 \\( z = \\dfrac{kx^3}{y^2} \\)（\\( k \\) 為非零常數），移項得 \\( \\dfrac{y^2 z}{x^3} = k \\)，必為常數。答案：D。"
    },
    {
        id: "vary101", topic: "vary", section: "A", diff: 2,
        q: "The time \\( t \\) hours required to complete a project varies inversely as the number of workers \\( n \\). If the number of workers increases by 25%, find the percentage decrease in the time required.",
        opts: ["20%", "25%", "16%", "80%"],
        ans: 0,
        trick: "反變下人數增至 \\( 1.25 \\) 倍，時間變為原來的 \\( \\dfrac{1}{1.25} = 0.8 \\)，即減少 20%。",
        explain: "設 \\( t = \\dfrac{k}{n} \\)。新時間 \\( t' = \\dfrac{k}{1.25n} = 0.8t \\)，故時間減少 \\( (1 - 0.8) \\times 100\\% = 20\\% \\)。答案：A。"
    },
    {
        id: "vary102", topic: "vary", section: "A", diff: 2,
        q: "The volume \\( V \\) of a solid sphere varies directly as the cube of its radius \\( r \\). If the radius increases by 10%, find the percentage increase in the volume.",
        opts: ["30%", "33.1%", "21%", "33%"],
        ans: 1,
        trick: "切勿直接乘 3 得 30%，正確倍數為 \\( (1.1)^3 = 1.331 \\)。",
        explain: "設 \\( V = kr^3 \\)。新體積 \\( V' = k(1.1r)^3 = 1.331V \\)，故體積增加 \\( 33.1\\% \\)。答案：B。"
    },
    {
        id: "vary103", topic: "vary", section: "A", diff: 3,
        q: "It is given that \\( y \\) varies directly as \\( x^2 \\) and inversely as \\( \\sqrt{z} \\), where \\( x, z > 0 \\). If \\( x \\) decreases by 10% and \\( z \\) decreases by 19%, find the percentage change in \\( y \\).",
        opts: ["Decreases by 10%", "Decreases by 19%", "Increases by 10%", "Remains unchanged"],
        ans: 0,
        trick: "注意 \\( \\sqrt{1 - 19\\%} = \\sqrt{0.81} = 0.9 \\)，而分子為 \\( (0.9)^2 = 0.81 \\)。",
        explain: "設 \\( y = \\dfrac{kx^2}{\\sqrt{z}} \\)。新值 \\( y' = \\dfrac{k(0.9x)^2}{\\sqrt{0.81z}} = \\dfrac{0.81}{0.9}y = 0.9y \\)，即減少 \\( 10\\% \\)。答案：A。"
    },
    {
        id: "vary104", topic: "vary", section: "A", diff: 3,
        q: "It is given that \\( w \\) varies directly as \\( u^2 \\) and inversely as \\( v \\), where \\( u > 0 \\). If \\( w \\) increases by 80% and \\( v \\) decreases by 20%, find the percentage change in \\( u \\).",
        opts: ["Increases by 44%", "Increases by 20%", "Increases by 30%", "Increases by 60%"],
        ans: 1,
        trick: "先把 \\( u^2 \\) 為主項寫成 \\( u^2 = \\dfrac{wv}{k} \\)，再代入倍數後開平方。",
        explain: "由 \\( w = \\dfrac{ku^2}{v} \\) 得 \\( u^2 = \\dfrac{wv}{k} \\)。變化後 \\( (u')^2 = \\dfrac{(1.8w)(0.8v)}{k} = 1.44u^2 \\)。因 \\( u > 0 \\)，\\( u' = 1.2u \\)，即增加 \\( 20\\% \\)。答案：B。"
    },
    {
        id: "vary105", topic: "vary", section: "A", diff: 3,
        q: "It is given that \\( f(x) \\) is partly constant and partly varies directly as \\( (x - 1)^2 \\). If \\( f(2) = 5 \\) and \\( f(4) = 29 \\), find \\( f(0) \\).",
        opts: ["\\( 2 \\)", "\\( -1 \\)", "\\( 5 \\)", "\\( 8 \\)"],
        ans: 2,
        trick: "函數 \\( f(x) = a + b(x - 1)^2 \\) 關於 \\( x = 1 \\) 對稱，故 \\( f(0) = f(2) = 5 \\)，連方程也不用解！",
        explain: "設 \\( f(x) = a + b(x - 1)^2 \\)。代入得 \\( a + b = 5 \\) 及 \\( a + 9b = 29 \\)，解得 \\( b = 3, a = 2 \\)。故 \\( f(0) = 2 + 3(0 - 1)^2 = 5 \\)。答案：C。"
    },
    {
        id: "vary106", topic: "vary", section: "A", diff: 3,
        q: "The cost \\( \\$C \\) of making a circular metal plate of radius \\( r\\text{ cm} \\) is the sum of two parts: one part is constant and the other part varies directly as \\( r^2 \\). When \\( r = 4 \\), \\( C = 116 \\); when \\( r = 6 \\), \\( C = 196 \\). Find the radius of a plate whose cost is $376.",
        opts: ["\\( 7\\text{ cm} \\)", "\\( 8\\text{ cm} \\)", "\\( 10\\text{ cm} \\)", "\\( 9\\text{ cm} \\)"],
        ans: 3,
        trick: "設 \\( C = a + br^2 \\)，聯立方程解出 \\( a, b \\) 後反求 \\( r \\)。",
        explain: "設 \\( C = a + br^2 \\)。由 \\( a + 16b = 116 \\) 及 \\( a + 36b = 196 \\)，相減得 \\( 20b = 80 \\Rightarrow b = 4 \\)，\\( a = 52 \\)。當 \\( C = 376 \\) 時，\\( 52 + 4r^2 = 376 \\Rightarrow r^2 = 81 \\Rightarrow r = 9\\text{ cm} \\)。答案：D。"
    },
    {
        id: "vary107", topic: "vary", section: "A", diff: 3,
        q: "It is given that \\( z \\) varies directly as \\( \\sqrt{x} \\) and inversely as \\( y^3 \\), where \\( x, y, z \\) are positive. Which of the following must be constant?<br>I. \\( \\dfrac{y^6 z^2}{x} \\)<br>II. \\( \\dfrac{x}{y^3 z} \\)<br>III. \\( \\dfrac{x}{y^6 z^2} \\)",
        opts: ["I only", "I and II only", "I and III only", "II and III only"],
        ans: 2,
        trick: "由 \\( \\dfrac{y^3 z}{\\sqrt{x}} = k \\) 兩邊平方得 I，再取倒數即得 III。",
        explain: "設 \\( z = \\dfrac{k\\sqrt{x}}{y^3} \\)，則 \\( \\dfrac{y^3 z}{\\sqrt{x}} = k \\)。平方得 \\( \\dfrac{y^6 z^2}{x} = k^2 \\)（I 正確）；取倒數得 \\( \\dfrac{x}{y^6 z^2} = \\dfrac{1}{k^2} \\)（III 正確）。II 為 \\( \\dfrac{\\sqrt{x}}{k} \\)，非常數。答案：C。"
    },
    {
        id: "vary108", topic: "vary", section: "A", diff: 3,
        q: "The total cost \\( \\$C \\) of organizing a banquet for \\( n \\) guests is partly constant and partly varies directly as \\( n \\). When there are 40 guests, the average cost per guest is $350. When there are 60 guests, the average cost per guest is $300. Find the average cost per guest when there are 100 guests.",
        opts: ["$250", "$260", "$270", "$280"],
        ans: 1,
        trick: "把平均成本寫成 \\( \\dfrac{C}{n} = \\dfrac{a}{n} + b \\)（一部分為常數，另一部分隨 \\( n \\) 反變）。",
        explain: "設 \\( C = a + bn \\)，則平均成本 \\( \\dfrac{C}{n} = \\dfrac{a}{n} + b \\)。代入得 \\( \\dfrac{a}{40} + b = 350 \\) 及 \\( \\dfrac{a}{60} + b = 300 \\)。相減得 \\( \\dfrac{a}{120} = 50 \\Rightarrow a = 6000 \\)，代回得 \\( b = 200 \\)。當 \\( n = 100 \\) 時，平均成本 \\( = \\dfrac{6000}{100} + 200 = \\$260 \\)。答案：B。"
    },
    {
        id: "vary109", topic: "vary", section: "B", diff: 3,
        q: "It is given that \\( y \\) is the sum of two parts: one part varies directly as \\( x \\) and the other part varies directly as \\( x^2 \\). When \\( x = 2 \\), \\( y = 20 \\); when \\( x = 5 \\), \\( y = 20 \\). Find the maximum value of \\( y \\).",
        opts: ["\\( 24.5 \\)", "\\( 24 \\)", "\\( 25 \\)", "\\( 49 \\)"],
        ans: 0,
        trick: "求得 \\( y = -2x^2 + 14x \\)，由對稱性知頂點必在 \\( x = \\dfrac{2 + 5}{2} = 3.5 \\) 處。",
        explain: "設 \\( y = ax + bx^2 \\)。代入得 \\( 2a + 4b = 20 \\Rightarrow a + 2b = 10 \\) 及 \\( 5a + 25b = 20 \\Rightarrow a + 5b = 4 \\)。解得 \\( b = -2, a = 14 \\)。配方得 \\( y = -2(x - 3.5)^2 + 24.5 \\)，故最大值為 \\( 24.5 \\)。答案：A。"
    },
    {
        id: "vary110", topic: "vary", section: "B", diff: 3,
        q: "A factory produces \\( n \\) toys per day at a total cost of \\( \\$C \\), where \\( C \\) is partly constant and partly varies directly as \\( n^2 \\). When \\( n = 10 \\), \\( C = 1200 \\); when \\( n = 20 \\), \\( C = 2700 \\). If each toy is sold at $160, find the maximum daily profit of the factory.",
        opts: ["$560", "$600", "$640", "$580"],
        ans: 3,
        trick: "先求成本函數 \\( C = a + bn^2 \\)，再用「利潤 \\( = 160n - C \\)」配方求最大值。",
        explain: "設 \\( C = a + bn^2 \\)。由 \\( a + 100b = 1200 \\) 及 \\( a + 400b = 2700 \\) 解得 \\( b = 5, a = 700 \\)。每日利潤 \\( P = 160n - (700 + 5n^2) = -5(n - 16)^2 + 580 \\)，故最大每日利潤為 $580。答案：D。"
    },
    {
        id: "vary111", topic: "vary", section: "B", diff: 3,
        q: "It is given that \\( z \\) varies directly as \\( x \\) and inversely as \\( y^2 \\). Which of the following must be true?<br>I. If \\( x \\) is multiplied by 4 and \\( y \\) is doubled, \\( z \\) remains unchanged.<br>II. \\( x \\) varies jointly as \\( z \\) and \\( y^2 \\).<br>III. If \\( z \\) is fixed, \\( x \\) varies inversely as \\( y^2 \\).",
        opts: ["I only", "I and II only", "I and III only", "I, II and III"],
        ans: 1,
        trick: "寫出 \\( z = \\dfrac{kx}{y^2} \\) 並把 \\( x \\) 為主項得 \\( x = \\dfrac{1}{k}zy^2 \\)，立即看出 III 錯在正反變顛倒。",
        explain: "設 \\( z = \\dfrac{kx}{y^2} \\)。I：\\( \\dfrac{k(4x)}{(2y)^2} = z \\)（正確）。II：\\( x = \\dfrac{1}{k}zy^2 \\)（正確）。III：當 \\( z \\) 固定，\\( x \\) 隨 \\( y^2 \\) 正變而非反變（錯誤）。答案：B。"
    },
    {
        id: "vary112", topic: "vary", section: "B", diff: 3,
        q: "The electrical resistance \\( R \\) of a uniform wire varies directly as its length \\( L \\) and inversely as the square of its diameter \\( d \\). Wire A has twice the length and half the diameter of Wire B (made of the same material). Find the ratio of the resistance of Wire A to that of Wire B.",
        opts: ["\\( 2 : 1 \\)", "\\( 4 : 1 \\)", "\\( 8 : 1 \\)", "\\( 16 : 1 \\)"],
        ans: 2,
        trick: "直徑減半會令 \\( d^2 \\) 變為原來的 \\( \\dfrac{1}{4} \\)，分母變為 \\( \\dfrac{1}{4} \\) 即電阻乘 4。",
        explain: "\\( \\dfrac{R_A}{R_B} = \\dfrac{L_A / d_A^2}{L_B / d_B^2} = \\dfrac{2}{(1/2)^2} = \\dfrac{2}{1/4} = 8 \\)，故電阻之比為 \\( 8 : 1 \\)。答案：C。"
    },
    {
        id: "vary113", topic: "vary", section: "B", diff: 3,
        q: "It is given that \\( y \\) is partly constant and partly varies inversely as \\( x \\). When \\( x = 2 \\), \\( y = 14 \\); when \\( x = 5 \\), \\( y = 8 \\). Find the value of \\( x \\) when \\( y = 6 \\).",
        opts: ["\\( 10 \\)", "\\( 8 \\)", "\\( 12 \\)", "\\( 15 \\)"],
        ans: 0,
        trick: "設 \\( y = a + \\dfrac{b}{x} \\)，兩式相減直接消去 \\( a \\)。",
        explain: "設 \\( y = a + \\dfrac{b}{x} \\)。由 \\( a + \\dfrac{b}{2} = 14 \\) 及 \\( a + \\dfrac{b}{5} = 8 \\)，相減得 \\( \\dfrac{3b}{10} = 6 \\Rightarrow b = 20 \\)，代回得 \\( a = 4 \\)。當 \\( y = 6 \\) 時，\\( 4 + \\dfrac{20}{x} = 6 \\Rightarrow x = 10 \\)。答案：A。"
    },
    {
        id: "vary114", topic: "vary", section: "B", diff: 3,
        q: "Let \\( x \\) and \\( y \\) be non-zero variables such that \\( (2x + y) \\) varies directly as \\( (x - y) \\). Which of the following must be true?<br>I. \\( y \\) varies directly as \\( x \\).<br>II. \\( x^2 + y^2 \\) varies directly as \\( xy \\).<br>III. \\( x^2 + 1 \\) varies directly as \\( y^2 + 1 \\).",
        opts: ["I only", "I and III only", "II and III only", "I and II only"],
        ans: 3,
        trick: "由 \\( 2x + y = k(x - y) \\) 推出 \\( y = mx \\)（\\( m \\) 為非零常數），再逐項檢查比值是否為非零常數。",
        explain: "設 \\( 2x + y = k(x - y) \\)，整理得 \\( (k + 1)y = (k - 2)x \\)。因 \\( x, y \\) 非零，故 \\( y = mx \\)（\\( m \\neq 0 \\) 為常數），I 正確。II：\\( \\dfrac{x^2 + y^2}{xy} = \\dfrac{1 + m^2}{m} \\) 為非零常數（正確）。III：當 \\( m \\neq \\pm 1 \\) 時，\\( \\dfrac{x^2 + 1}{m^2 x^2 + 1} \\) 非常數（錯誤）。答案：D。"
    },
    {
        id: "vary115", topic: "vary", section: "B", diff: 4,
        q: "It is given that \\( y \\) is partly constant and partly varies directly as \\( x^2 \\). When \\( x = 2 \\), \\( y = 23 \\); when \\( x = 4 \\), \\( y = 59 \\). Find the minimum value of \\( y - 12x \\).",
        opts: ["\\( -1 \\)", "\\( 1 \\)", "\\( 11 \\)", "\\( -13 \\)"],
        ans: 0,
        trick: "先求 \\( y = 3x^2 + 11 \\)，再把 \\( 3x^2 - 12x + 11 \\) 配方求極小值。",
        explain: "設 \\( y = a + bx^2 \\)。由 \\( a + 4b = 23 \\) 及 \\( a + 16b = 59 \\) 得 \\( 12b = 36 \\Rightarrow b = 3, a = 11 \\)。故 \\( y - 12x = 3x^2 - 12x + 11 = 3(x - 2)^2 - 1 \\)，最小值為 \\( -1 \\)。答案：A。"
    },
    {
        id: "vary116", topic: "vary", section: "B", diff: 4,
        q: "It is given that \\( f(x) \\) is the sum of two parts: one part varies directly as \\( x \\) and the other part varies inversely as \\( x \\), where \\( x > 0 \\). If \\( f(2) = 13 \\) and \\( f(6) = 15 \\), find the minimum value of \\( f(x) \\) for \\( x > 0 \\).",
        opts: ["\\( 10 \\)", "\\( 12 \\)", "\\( 11 \\)", "\\( 12.5 \\)"],
        ans: 1,
        trick: "求出 \\( f(x) = 2x + \\dfrac{18}{x} \\) 後，配成 \\( \\left(\\sqrt{2x} - \\sqrt{\\dfrac{18}{x}}\\right)^2 + 12 \\) 或用 \\( 2\\sqrt{ab} \\) 秒殺！",
        explain: "設 \\( f(x) = ax + \\dfrac{b}{x} \\)。由 \\( 2a + \\dfrac{b}{2} = 13 \\) 及 \\( 6a + \\dfrac{b}{6} = 15 \\)，即 \\( 4a + b = 26 \\) 及 \\( 36a + b = 90 \\)，解得 \\( a = 2, b = 18 \\)。因 \\( x > 0 \\)，\\( f(x) - 12 = 2x + \\dfrac{18}{x} - 12 = \\dfrac{2(x - 3)^2}{x} \\ge 0 \\)，故最小值為 \\( 12 \\)（當 \\( x = 3 \\) 時取得）。答案：B。"
    },
    {
        id: "vary117", topic: "vary", section: "B", diff: 4,
        q: "It is given that \\( p \\) varies directly as \\( q^m \\) and inversely as \\( r^n \\), where \\( m \\) and \\( n \\) are constants. When \\( q \\) is multiplied by 4 and \\( r \\) is doubled, \\( p \\) is doubled. When \\( q \\) is multiplied by 8 and \\( r \\) is multiplied by 4, \\( p \\) remains unchanged. Find the value of \\( m + n \\).",
        opts: ["\\( 3 \\)", "\\( 4 \\)", "\\( 5 \\)", "\\( 6 \\)"],
        ans: 2,
        trick: "把所有倍數化為以 2 為底的冪，比較指數即可列聯立線性方程。",
        explain: "由題意得 \\( \\dfrac{4^m}{2^n} = 2 \\Rightarrow 2^{2m - n} = 2^1 \\Rightarrow 2m - n = 1 \\)，以及 \\( \\dfrac{8^m}{4^n} = 1 \\Rightarrow 2^{3m - 2n} = 2^0 \\Rightarrow 3m - 2n = 0 \\)。聯立解得 \\( m = 2, n = 3 \\)，故 \\( m + n = 5 \\)。答案：C。"
    },
    {
        id: "vary118", topic: "vary", section: "B", diff: 4,
        q: "The total cost \\( \\$C \\) of producing \\( n \\) smartphones is partly constant and partly varies directly as \\( n \\). When all smartphones are sold at $1 000 each, producing 50 smartphones results in a loss of $10 000, while producing 100 smartphones results in a profit of $15 000. Find the minimum number of smartphones that must be produced and sold at $1 000 each to make a profit of at least 25% of the total cost.",
        opts: ["\\( 116 \\)", "\\( 118 \\)", "\\( 120 \\)", "\\( 117 \\)"],
        ans: 3,
        trick: "先由虧損與盈利反推兩組總成本，再解不等式 \\( 1000n \\ge 1.25C \\) 並向上取整。",
        explain: "設 \\( C = a + bn \\)。當 \\( n = 50 \\) 時，\\( C = 50\\,000 + 10\\,000 = 60\\,000 \\)；當 \\( n = 100 \\) 時，\\( C = 100\\,000 - 15\\,000 = 85\\,000 \\)。解得 \\( b = 500, a = 35\\,000 \\)。要求總收入 \\( \\ge 1.25C \\)：\\( 1000n \\ge 1.25(35\\,000 + 500n) \\Rightarrow 375n \\ge 43\\,750 \\Rightarrow n \\ge 116.\\dot{6} \\)，故最少需生產 \\( 117 \\) 部。答案：D。"
    },
    {
        id: "vary119", topic: "vary", section: "B", diff: 4,
        q: "It is given that \\( y \\) is partly constant and partly varies directly as \\( x \\) (where both parts are non-zero). Let \\( y_1, y_2, y_3 \\) be the values of \\( y \\) when \\( x = x_1, x_2, x_3 \\) respectively, where \\( x_1, x_2, x_3 \\) are distinct real numbers. Which of the following must be true?<br>I. \\( \\dfrac{y_2 - y_1}{x_2 - x_1} = \\dfrac{y_3 - y_2}{x_3 - x_2} \\)<br>II. If \\( x_1, x_2, x_3 \\) form an arithmetic sequence, then \\( y_1, y_2, y_3 \\) form an arithmetic sequence.<br>III. If \\( x_1, x_2, x_3 \\) form a geometric sequence, then \\( y_1, y_2, y_3 \\) form a geometric sequence.",
        opts: ["I only", "I and III only", "I, II and III", "I and II only"],
        ans: 3,
        trick: "部分變 \\( y = a + bx \\)（\\( a, b \\neq 0 \\)）是一條不過原點的直線：保持斜率不變及等差性，但不保持等比性！",
        explain: "設 \\( y = a + bx \\)（\\( a, b \\neq 0 \\)）。I：兩邊均等於斜率 \\( b \\)（正確）。II：若 \\( x_2 - x_1 = x_3 - x_2 = d \\)，則 \\( y_2 - y_1 = bd = y_3 - y_2 \\)（正確）。III：取 \\( y = 1 + x \\) 及 \\( x = 1, 2, 4 \\)，得 \\( y = 2, 3, 5 \\) 非等比數列（錯誤）。答案：D。"
    },
    {
        id: "vary120", topic: "vary", section: "B", diff: 4,
        q: "The cost \\( \\$C \\) of making a solid model from a family of similar right circular cones of height \\( h\\text{ cm} \\) is the sum of two parts: one part varies directly as its total surface area and the other part varies directly as its volume. When \\( h = 2 \\), \\( C = 28 \\); when \\( h = 4 \\), \\( C = 176 \\). Find the value of \\( C \\) when \\( h = 3 \\).",
        opts: ["\\( 72 \\)", "\\( 90 \\)", "\\( 81 \\)", "\\( 102 \\)"],
        ans: 2,
        trick: "相似立體的總表面面積 \\( \\propto h^2 \\)、體積 \\( \\propto h^3 \\)，直接設 \\( C = ah^2 + bh^3 \\)！",
        explain: "對相似立體，總表面面積隨 \\( h^2 \\) 正變，體積隨 \\( h^3 \\) 正變，故設 \\( C = ah^2 + bh^3 \\)。代入得 \\( 4a + 8b = 28 \\Rightarrow a + 2b = 7 \\) 及 \\( 16a + 64b = 176 \\Rightarrow a + 4b = 11 \\)。解得 \\( b = 2, a = 3 \\)。當 \\( h = 3 \\) 時，\\( C = 3(3^2) + 2(3^3) = 27 + 54 = 81 \\)。答案：C。"
    }
);
