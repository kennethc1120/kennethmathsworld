// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：排列組合與概率
DSE_MC_BANK.push(
    {
        id: "prob17", topic: "prob", section: "A", diff: 1,
        q: "Two fair dice are thrown. Find the probability that the sum of the two numbers thrown is a prime number.",
        opts: ["\\(\\dfrac{5}{12}\\)", "\\(\\dfrac{4}{9}\\)", "\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{7}{18}\\)"],
        ans: 0,
        trick: "列出兩骰之和為質數（2, 3, 5, 7, 11）的情況數，除以 36 即可（注意 1 不是質數，9 也不是質數）。",
        explain: "總共有 \\(6 \\times 6 = 36\\) 種可能結果。兩數之和的範圍是 2 至 12，其中質數有 2, 3, 5, 7 和 11：<br>• 和為 2：\\((1,1)\\)（1 種）<br>• 和為 3：\\((1,2), (2,1)\\)（2 種）<br>• 和為 5：\\((1,4), (2,3), (3,2), (4,1)\\)（4 種）<br>• 和為 7：\\((1,6), (2,5), (3,4), (4,3), (5,2), (6,1)\\)（6 種）<br>• 和為 11：\\((5,6), (6,5)\\)（2 種）<br>共 \\(1+2+4+6+2 = 15\\) 種，所求概率 \\(= \\dfrac{15}{36} = \\dfrac{5}{12}\\)。"
    },
    {
        id: "prob18", topic: "prob", section: "A", diff: 1,
        q: "A bag contains 5 red balls, 3 blue balls and 4 green balls. If a ball is drawn at random from the bag, find the probability that the ball drawn is not blue.",
        opts: ["\\(\\dfrac{1}{4}\\)", "\\(\\dfrac{3}{4}\\)", "\\(\\dfrac{5}{12}\\)", "\\(\\dfrac{1}{3}\\)"],
        ans: 1,
        trick: "直接計算「非藍色」的球數（紅球 + 綠球）除以總球數，或用 \\(1 - P(\\text{藍})\\)。",
        explain: "袋中總共有 \\(5 + 3 + 4 = 12\\) 個球。不是藍色的球有 \\(5 + 4 = 9\\) 個，故所求概率為 \\(\\dfrac{9}{12} = \\dfrac{3}{4}\\)。"
    },
    {
        id: "prob19", topic: "prob", section: "A", diff: 1,
        q: "Two cards are drawn at random simultaneously from 5 cards numbered 1, 2, 3, 4 and 5. Find the probability that the product of the two numbers drawn is odd.",
        opts: ["\\(\\dfrac{9}{25}\\)", "\\(\\dfrac{2}{5}\\)", "\\(\\dfrac{3}{10}\\)", "\\(\\dfrac{7}{10}\\)"],
        ans: 2,
        trick: "兩數之積為奇數，當且僅當兩數皆為奇數。5 張卡中只有 3 個奇數（1, 3, 5），從中抽 2 張有 3 種方法。",
        explain: "從 5 張卡同時抽 2 張，共有 10 種組合。積為奇數必須兩張皆為奇數（1, 3, 5），符合條件的組合只有 \\((1,3)\\)、\\((1,5)\\) 和 \\((3,5)\\) 共 3 種，因此概率為 \\(\\dfrac{3}{10}\\)。"
    },
    {
        id: "prob20", topic: "prob", section: "A", diff: 1,
        q: "In a game, a fair 6-sided die is thrown once. If the number thrown is a multiple of 3, the player gets $18; otherwise, the player gets $6. Find the expected amount of money the player gets.",
        opts: ["\\(\\$8\\)", "\\(\\$9\\)", "\\(\\$12\\)", "\\(\\$10\\)"],
        ans: 3,
        trick: "期望值 \\(= \\sum (\\text{獎金} \\times \\text{概率})\\)。3 的倍數只有 3 和 6，概率為 \\(\\dfrac{1}{3}\\)。",
        explain: "擲出 3 的倍數（3 或 6）的概率為 \\(\\dfrac{2}{6} = \\dfrac{1}{3}\\)，否則概率為 \\(\\dfrac{2}{3}\\)。<br>期望金額 \\(= 18 \\times \\dfrac{1}{3} + 6 \\times \\dfrac{2}{3} = 6 + 4 = \\$10\\)。"
    },
    {
        id: "prob21", topic: "prob", section: "A", diff: 1,
        q: "In a class, 60% of the students wear glasses. Among the students who wear glasses, 25% are left-handed. Among the students who do not wear glasses, 10% are left-handed. If a student is selected at random from the class, find the probability that the student is left-handed.",
        opts: ["0.19", "0.15", "0.175", "0.35"],
        ans: 0,
        trick: "全概率公式（樹形圖）：戴眼鏡且左撇子 + 不戴眼鏡且左撇子。",
        explain: "所求概率 \\(= 0.60 \\times 0.25 + (1 - 0.60) \\times 0.10 = 0.15 + 0.04 = 0.19\\)。"
    },
    {
        id: "prob22", topic: "prob", section: "A", diff: 1,
        q: "The table below shows the distribution of the numbers of siblings of 40 students in a class:<br><table style='margin:6px auto;border-collapse:collapse;text-align:center;' border='1' cellpadding='5'><tr><th>Number of siblings</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>Number of students</th><td>12</td><td>18</td><td>7</td><td>3</td></tr></table>If a student is chosen at random from the class, find the probability that the student has at least 1 sibling.",
        opts: ["\\(\\dfrac{3}{10}\\)", "\\(\\dfrac{7}{10}\\)", "\\(\\dfrac{9}{20}\\)", "\\(\\dfrac{1}{4}\\)"],
        ans: 1,
        trick: "「至少 1 個兄弟姊妹」即「不是 0 個」，用 \\(40 - 12 = 28\\) 最快。",
        explain: "至少有 1 個兄弟姊妹的學生人數為 \\(18 + 7 + 3 = 28\\)（或 \\(40 - 12 = 28\\)），故概率為 \\(\\dfrac{28}{40} = \\dfrac{7}{10}\\)。"
    },
    {
        id: "prob23", topic: "prob", section: "A", diff: 2,
        q: "A fair coin is tossed 4 times. Find the probability of getting at least 1 head.",
        opts: ["\\(\\dfrac{1}{16}\\)", "\\(\\dfrac{3}{4}\\)", "\\(\\dfrac{15}{16}\\)", "\\(\\dfrac{7}{8}\\)"],
        ans: 2,
        trick: "見到「at least 1」，立即用互補事件：\\(1 - P(\\text{全反面})\\)。",
        explain: "4 次皆為反面的概率為 \\(\\left(\\dfrac{1}{2}\\right)^4 = \\dfrac{1}{16}\\)，故至少出現 1 次正面的概率為 \\(1 - \\dfrac{1}{16} = \\dfrac{15}{16}\\)。"
    },
    {
        id: "prob24", topic: "prob", section: "A", diff: 2,
        q: "Box A contains 3 red balls and 5 white balls. Box B contains 4 red balls and 2 white balls. One ball is drawn at random from each box. Find the probability that the two balls drawn are of the same colour.",
        opts: ["\\(\\dfrac{13}{24}\\)", "\\(\\dfrac{1}{4}\\)", "\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{11}{24}\\)"],
        ans: 3,
        trick: "同色分兩種情況：「兩紅」或「兩白」，分別相乘後相加。",
        explain: "\\(P(\\text{兩紅}) = \\dfrac{3}{8} \\times \\dfrac{4}{6} = \\dfrac{12}{48}\\)；\\(P(\\text{兩白}) = \\dfrac{5}{8} \\times \\dfrac{2}{6} = \\dfrac{10}{48}\\)。<br>同色的概率 \\(= \\dfrac{12}{48} + \\dfrac{10}{48} = \\dfrac{22}{48} = \\dfrac{11}{24}\\)。"
    },
    {
        id: "prob25", topic: "prob", section: "A", diff: 2,
        q: "A dart is thrown at random onto a square board of side 10 cm, and it always hits the board. A circular target of radius 4 cm is painted inside the square. Find the probability that the dart hits outside the circular target.",
        opts: ["\\(1 - \\dfrac{4\\pi}{25}\\)", "\\(\\dfrac{4\\pi}{25}\\)", "\\(1 - \\dfrac{2\\pi}{25}\\)", "\\(1 - \\dfrac{4\\pi}{5}\\)"],
        ans: 0,
        trick: "幾何概率 = 目標面積 ÷ 總面積。注意題目問的是「outside（圓外）」。",
        explain: "正方形面積 \\(= 10^2 = 100\\text{ cm}^2\\)，圓形面積 \\(= \\pi(4)^2 = 16\\pi\\text{ cm}^2\\)。<br>擊中圓外的概率 \\(= \\dfrac{100 - 16\\pi}{100} = 1 - \\dfrac{4\\pi}{25}\\)。"
    },
    {
        id: "prob26", topic: "prob", section: "A", diff: 2,
        q: "A 2-digit number is formed by choosing 2 different digits from 1, 2, 4, 5 and 8. Find the probability that the number formed is even.",
        opts: ["\\(\\dfrac{2}{5}\\)", "\\(\\dfrac{3}{5}\\)", "\\(\\dfrac{12}{25}\\)", "\\(\\dfrac{1}{2}\\)"],
        ans: 1,
        trick: "兩位數是否為偶數只取決於個位數字！5 個數字中有 3 個偶數（2, 4, 8），故概率直接是 \\(\\dfrac{3}{5}\\)。",
        explain: "共可組成 \\(5 \\times 4 = 20\\) 個兩位數。若為偶數，個位必須是 2, 4 或 8（3 個選擇），十位則從餘下 4 個數字中選 1 個（4 個選擇），共 \\(4 \\times 3 = 12\\) 個偶數。概率 \\(= \\dfrac{12}{20} = \\dfrac{3}{5}\\)。"
    },
    {
        id: "prob27", topic: "prob", section: "A", diff: 2,
        q: "A bag contains 6 red marbles and \\(n\\) blue marbles. Two marbles are drawn at random one by one without replacement. If the probability that both marbles are red is \\(\\dfrac{1}{7}\\), find \\(n\\).",
        opts: ["8", "10", "9", "15"],
        ans: 2,
        trick: "設總球數為 \\(N = 6 + n\\)，列方程 \\(\\dfrac{6}{N} \\times \\dfrac{5}{N-1} = \\dfrac{1}{7} \\implies N(N-1) = 210 = 15 \\times 14\\)，秒殺 \\(N = 15 \\implies n = 9\\)！",
        explain: "不放回抽兩粒皆紅的概率為 \\(\\dfrac{6}{6+n} \\times \\dfrac{5}{5+n} = \\dfrac{1}{7}\\)。<br>整理得 \\((n+6)(n+5) = 210 = 15 \\times 14\\)，因為 \\(n > 0\\)，所以 \\(n + 6 = 15\\)，即 \\(n = 9\\)。"
    },
    {
        id: "prob28", topic: "prob", section: "A", diff: 2,
        q: "In a lucky draw, a box contains 2 gold coins and 8 silver coins. A player draws 1 coin at random. If a gold coin is drawn, the player wins $50; if a silver coin is drawn, the player loses $15. Find the expected net gain of the player.",
        opts: ["\\(\\$2\\)", "\\(\\$10\\)", "\\(\\$17.5\\)", "\\(-\\$2\\)"],
        ans: 3,
        trick: "輸錢要計負數！淨期望值 \\(= 50 \\times 0.2 - 15 \\times 0.8\\)。",
        explain: "抽中金幣的概率為 \\(\\dfrac{2}{10} = 0.2\\)，抽中銀幣的概率為 \\(\\dfrac{8}{10} = 0.8\\)。<br>期望淨收益 \\(= 50(0.2) + (-15)(0.8) = 10 - 12 = -\\$2\\)。"
    },
    {
        id: "prob29", topic: "prob", section: "A", diff: 2,
        q: "Two fair dice are thrown. Let \\(a\\) and \\(b\\) be the numbers shown on the first die and the second die respectively. Find the probability that \\(a > 2b\\).",
        opts: ["\\(\\dfrac{1}{6}\\)", "\\(\\dfrac{1}{4}\\)", "\\(\\dfrac{1}{9}\\)", "\\(\\dfrac{5}{36}\\)"],
        ans: 0,
        trick: "逐個代入 \\(b = 1, 2, 3\\) 數 \\(a\\) 的可行值，注意是嚴格大於 \\(a > 2b\\) 而非 \\(\\ge\\)。",
        explain: "若 \\(b = 1\\)，則 \\(a > 2\\)，\\(a \\in \\{3, 4, 5, 6\\}\\)（4 個）；<br>若 \\(b = 2\\)，則 \\(a > 4\\)，\\(a \\in \\{5, 6\\}\\)（2 個）；<br>若 \\(b \\ge 3\\)，則 \\(2b \\ge 6\\)，沒有符合的 \\(a\\)。<br>共有 \\(4 + 2 = 6\\) 種情況，概率為 \\(\\dfrac{6}{36} = \\dfrac{1}{6}\\)。"
    },
    {
        id: "prob30", topic: "prob", section: "A", diff: 2,
        lockOrder: true,
        q: "A box contains 4 red pens, 5 blue pens and 3 black pens. One pen is drawn at random from the box. Which of the following statements is/are true?<br>I. The probability of drawing a red pen is \\(\\dfrac{1}{3}\\).<br>II. The probability of drawing a pen that is not black is \\(\\dfrac{3}{4}\\).<br>III. The probability of drawing a blue or red pen is \\(\\dfrac{2}{3}\\).",
        opts: ["I only", "I and II only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "總數為 \\(4 + 5 + 3 = 12\\)。注意「blue or red」其實就是「not black」，因此 II 和 III 不可能同時成立且數值不同！",
        explain: "總筆數 \\(= 4 + 5 + 3 = 12\\)。<br>I. \\(P(\\text{紅}) = \\dfrac{4}{12} = \\dfrac{1}{3}\\)，正確。<br>II. \\(P(\\text{非黑}) = \\dfrac{4+5}{12} = \\dfrac{9}{12} = \\dfrac{3}{4}\\)，正確。<br>III. \\(P(\\text{藍或紅}) = \\dfrac{5+4}{12} = \\dfrac{3}{4} \\neq \\dfrac{2}{3}\\)，錯誤。<br>故只有 I 及 II 正確。"
    },
    {
        id: "prob31", topic: "prob", section: "A", diff: 2,
        q: "Bag X contains 3 red balls and 2 green balls. Bag Y contains 2 red balls and 3 green balls. A ball is drawn at random from Bag X and put into Bag Y. Then a ball is drawn at random from Bag Y. Find the probability that the ball drawn from Bag Y is red.",
        opts: ["\\(\\dfrac{2}{5}\\)", "\\(\\dfrac{5}{12}\\)", "\\(\\dfrac{13}{30}\\)", "\\(\\dfrac{17}{30}\\)"],
        ans: 2,
        trick: "分兩種情況討論從 X 轉移到 Y 的球色：紅球（機率 \\(\\frac{3}{5}\\)）或綠球（機率 \\(\\frac{2}{5}\\)）。",
        explain: "• 若從 X 抽到紅球（概率 \\(\\dfrac{3}{5}\\)），則 Y 變成 3 紅 3 綠，再從 Y 抽到紅球的概率為 \\(\\dfrac{3}{6}\\)。<br>• 若從 X 抽到綠球（概率 \\(\\dfrac{2}{5}\\)），則 Y 變成 2 紅 4 綠，再從 Y 抽到紅球的概率為 \\(\\dfrac{2}{6}\\)。<br>總概率 \\(= \\dfrac{3}{5} \\times \\dfrac{3}{6} + \\dfrac{2}{5} \\times \\dfrac{2}{6} = \\dfrac{9 + 4}{30} = \\dfrac{13}{30}\\)。"
    },
    {
        id: "prob32", topic: "prob", section: "A", diff: 2,
        q: "A fair 6-sided die is thrown once and the number shown is \\(k\\). Find the probability that the quadratic equation \\(x^2 - 4x + k = 0\\) has two distinct real roots.",
        opts: ["\\(\\dfrac{1}{3}\\)", "\\(\\dfrac{2}{3}\\)", "\\(\\dfrac{1}{6}\\)", "\\(\\dfrac{1}{2}\\)"],
        ans: 3,
        trick: "跨課題「判別式 + 概率」：兩相異實根要求 \\(\\Delta > 0\\)（不可取等號）。",
        explain: "方程有兩相異實根，故判別式 \\(\\Delta = (-4)^2 - 4(1)(k) > 0 \\implies 16 - 4k > 0 \\implies k < 4\\)。<br>骰子點數中滿足 \\(k < 4\\) 的有 1, 2, 3 共 3 個，因此概率為 \\(\\dfrac{3}{6} = \\dfrac{1}{2}\\)。"
    },
    {
        id: "prob33", topic: "prob", section: "B", diff: 3,
        q: "4 boys and 3 girls are arranged in a row. Find the number of ways of arranging them if no two girls are next to each other.",
        opts: ["1440", "720", "4320", "144"],
        ans: 0,
        trick: "「不相鄰」用插空法：先排 4 個男生（\\(4!\\)），再將 3 個女生插入 5 個空位中（\\(P^5_3\\)）。",
        explain: "先排列 4 名男生，有 \\(4! = 24\\) 種排法。男生之間及兩端共有 5 個空位，將 3 名女生排入其中 3 個空位，有 \\(P^5_3 = 5 \\times 4 \\times 3 = 60\\) 種排法。<br>總排列數 \\(= 24 \\times 60 = 1440\\)。"
    },
    {
        id: "prob34", topic: "prob", section: "B", diff: 3,
        q: "A committee of 4 people is to be formed from 5 teachers and 6 students. Find the number of different committees that can be formed if the committee must contain at least 2 teachers.",
        opts: ["150", "215", "315", "360"],
        ans: 1,
        trick: "切忌用 \\(C^5_2 \\times C^9_2\\)（會重複計算！）。應分 2 師、3 師、4 師三種情況相加，或用總數減去 0 師及 1 師。",
        explain: "• 2 名老師及 2 名學生：\\(C^5_2 \\times C^6_2 = 10 \\times 15 = 150\\)<br>• 3 名老師及 1 名學生：\\(C^5_3 \\times C^6_1 = 10 \\times 6 = 60\\)<br>• 4 名老師及 0 名學生：\\(C^5_4 = 5\\)<br>總數 \\(= 150 + 60 + 5 = 215\\)。"
    },
    {
        id: "prob35", topic: "prob", section: "B", diff: 3,
        q: "There are 6 green apples and 4 red apples in a basket. If 3 apples are chosen at random, find the probability that at most 1 red apple is chosen.",
        opts: ["\\(\\dfrac{1}{3}\\)", "\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{2}{3}\\)", "\\(\\dfrac{1}{6}\\)"],
        ans: 2,
        trick: "「至多 1 個紅蘋果」即 0 紅（全綠）或 1 紅 2 綠，用組合數除以 \\(C^{10}_3\\)。",
        explain: "總選法 \\(= C^{10}_3 = 120\\)。<br>至多 1 個紅蘋果的選法 \\(= C^6_3 + C^4_1 \\times C^6_2 = 20 + 4 \\times 15 = 80\\)。<br>所求概率 \\(= \\dfrac{80}{120} = \\dfrac{2}{3}\\)。"
    },
    {
        id: "prob36", topic: "prob", section: "B", diff: 3,
        q: "In a group of students, 55% like basketball, 45% like football, and 25% like both sports. If a student who likes at least one of the two sports is chosen at random, find the probability that the student likes basketball.",
        opts: ["\\(\\dfrac{5}{11}\\)", "\\(\\dfrac{11}{20}\\)", "\\(\\dfrac{1}{3}\\)", "\\(\\dfrac{11}{15}\\)"],
        ans: 3,
        trick: "條件概率 \\(P(B \\mid B \\cup F) = \\dfrac{P(B)}{P(B \\cup F)}\\)，先用排容原理求 \\(P(B \\cup F)\\)。",
        explain: "喜歡至少一項運動的比例 \\(= 0.55 + 0.45 - 0.25 = 0.75\\)。<br>在這些學生中，喜歡籃球佔 0.55，故條件概率 \\(= \\dfrac{0.55}{0.75} = \\dfrac{55}{75} = \\dfrac{11}{15}\\)。"
    },
    {
        id: "prob37", topic: "prob", section: "B", diff: 3,
        q: "Three distinct numbers are chosen at random from the integers 1 to 9. Given that the sum of the three numbers is even, find the probability that all three numbers are even.",
        opts: ["\\(\\dfrac{1}{11}\\)", "\\(\\dfrac{1}{21}\\)", "\\(\\dfrac{10}{11}\\)", "\\(\\dfrac{2}{5}\\)"],
        ans: 0,
        trick: "1 至 9 有 5 奇 4 偶。三數之和為偶數只有兩種組合：「3 偶」或「2 奇 1 偶」。條件概率直接計兩種情況的組合數比例即可。",
        explain: "1 至 9 中有 5 個奇數及 4 個偶數。三數之和為偶數的情況有：<br>• 3 個偶數：\\(C^4_3 = 4\\) 種<br>• 2 個奇數及 1 個偶數：\\(C^5_2 \\times C^4_1 = 10 \\times 4 = 40\\) 種<br>因此條件概率為 \\(\\dfrac{4}{4 + 40} = \\dfrac{4}{44} = \\dfrac{1}{11}\\)。"
    },
    {
        id: "prob38", topic: "prob", section: "B", diff: 3,
        q: "How many 4-digit even numbers greater than 5000 can be formed using the digits 1, 3, 4, 6, 7 and 8 without repetition?",
        opts: ["72", "84", "108", "120"],
        ans: 1,
        trick: "千位要求 \\(\\ge 5\\)（即 6, 7, 8），個位要求偶數（4, 6, 8），因 6 和 8 同時在兩個集合內，必須按「千位是否為 7」或「個位是否為 4」分類討論！",
        explain: "千位必須選自 \\(\\{6, 7, 8\\}\\)，個位必須選自 \\(\\{4, 6, 8\\}\\)：<br>• 若千位為 7（1 個選擇）：個位可選 4, 6 或 8（3 個選擇），中間兩位有 \\(P^4_2 = 12\\) 種排法，共 \\(1 \\times 3 \\times 12 = 36\\) 個。<br>• 若千位為 6 或 8（2 個選擇）：個位只能從餘下 2 個偶數中選（2 個選擇），中間兩位有 \\(P^4_2 = 12\\) 種排法，共 \\(2 \\times 2 \\times 12 = 48\\) 個。<br>總數 \\(= 36 + 48 = 84\\)。"
    },
    {
        id: "prob39", topic: "prob", section: "B", diff: 3,
        q: "The probabilities that Amy, Ben and Chloe hit a target in a single shot are \\(\\dfrac{2}{3}\\), \\(\\dfrac{3}{4}\\) and \\(\\dfrac{4}{5}\\) respectively. If each of them shoots once independently, find the probability that the target is hit by at least two of them.",
        opts: ["\\(\\dfrac{13}{30}\\)", "\\(\\dfrac{2}{5}\\)", "\\(\\dfrac{5}{6}\\)", "\\(\\dfrac{59}{60}\\)"],
        ans: 2,
        trick: "「至少兩人擊中」等於 \\(1 - P(\\text{0 人擊中}) - P(\\text{僅 1 人擊中})\\)，比直接分 4 種情況算更快！",
        explain: "• 0 人擊中：\\(\\dfrac{1}{3} \\times \\dfrac{1}{4} \\times \\dfrac{1}{5} = \\dfrac{1}{60}\\)<br>• 僅 1 人擊中：\\(\\dfrac{2}{3}\\cdot\\dfrac{1}{4}\\cdot\\dfrac{1}{5} + \\dfrac{1}{3}\\cdot\\dfrac{3}{4}\\cdot\\dfrac{1}{5} + \\dfrac{1}{3}\\cdot\\dfrac{1}{4}\\cdot\\dfrac{4}{5} = \\dfrac{2 + 3 + 4}{60} = \\dfrac{9}{60}\\)<br>至少兩人擊中的概率 \\(= 1 - \\dfrac{1 + 9}{60} = \\dfrac{50}{60} = \\dfrac{5}{6}\\)。"
    },
    {
        id: "prob40", topic: "prob", section: "B", diff: 3,
        q: "A biased coin has a probability of \\(\\dfrac{2}{3}\\) of showing a head on each toss. If the coin is tossed 4 times, find the probability of getting at least 3 heads.",
        opts: ["\\(\\dfrac{32}{81}\\)", "\\(\\dfrac{16}{81}\\)", "\\(\\dfrac{8}{27}\\)", "\\(\\dfrac{16}{27}\\)"],
        ans: 3,
        trick: "二項分佈計算：\\(P(X=3) + P(X=4)\\)，切勿忘記乘上組合數 \\(C^4_3 = 4\\)。",
        explain: "\\(P(\\text{3 正}) = C^4_3 \\left(\\dfrac{2}{3}\\right)^3 \\left(\\dfrac{1}{3}\\right) = 4 \\times \\dfrac{8}{81} = \\dfrac{32}{81}\\)；<br>\\(P(\\text{4 正}) = \\left(\\dfrac{2}{3}\\right)^4 = \\dfrac{16}{81}\\)。<br>總概率 \\(= \\dfrac{32 + 16}{81} = \\dfrac{48}{81} = \\dfrac{16}{27}\\)。"
    },
    {
        id: "prob41", topic: "prob", section: "B", diff: 3,
        q: "5 different Chinese books and 3 different English books are arranged on a shelf. Find the probability that all the English books are placed next to each other and the two books at the ends are both Chinese books.",
        opts: ["\\(\\dfrac{1}{14}\\)", "\\(\\dfrac{3}{28}\\)", "\\(\\dfrac{1}{28}\\)", "\\(\\dfrac{5}{14}\\)"],
        ans: 0,
        trick: "將 3 本英文書綁成 1 個整體（\\(3!\\)），先排兩端的中文書（\\(P^5_2\\)），餘下 4 件物品在中間自由排列（\\(4!\\)）。",
        explain: "總排列數為 \\(8!\\)。<br>滿足條件的排法：先從 5 本中文書選 2 本放兩端（\\(P^5_2 = 20\\)），將 3 本英文書綁成一組（內部 \\(3!\\)），連同餘下 3 本中文書共 4 個單位排在中間（\\(4!\\)）。<br>所求概率 \\(= \\dfrac{20 \\times 4! \\times 3!}{8!} = \\dfrac{20 \\times 6}{8 \\times 7 \\times 6 \\times 5} = \\dfrac{1}{14}\\)。"
    },
    {
        id: "prob42", topic: "prob", section: "B", diff: 3,
        lockOrder: true,
        q: "Let \\(A\\) and \\(B\\) be two events such that \\(P(A) = 0.4\\), \\(P(B) = 0.5\\) and \\(P(A \\cup B) = 0.7\\). Which of the following statements is/are true?<br>I. \\(A\\) and \\(B\\) are independent events.<br>II. \\(P(A \\mid B) = 0.4\\).<br>III. \\(P(A' \\cup B') = 0.3\\).",
        opts: ["I only", "I and II only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "先算 \\(P(A \\cap B) = 0.4 + 0.5 - 0.7 = 0.2\\)，再用狄摩根定律：\\(P(A' \\cup B') = 1 - P(A \\cap B)\\)。",
        explain: "\\(P(A \\cap B) = P(A) + P(B) - P(A \\cup B) = 0.4 + 0.5 - 0.7 = 0.2\\)。<br>I. \\(P(A)P(B) = 0.4 \\times 0.5 = 0.2 = P(A \\cap B)\\)，故獨立，正確。<br>II. \\(P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)} = \\dfrac{0.2}{0.5} = 0.4\\)，正確。<br>III. \\(P(A' \\cup B') = P((A \\cap B)') = 1 - 0.2 = 0.8 \\neq 0.3\\)，錯誤。<br>故只有 I 及 II 正確。"
    },
    {
        id: "prob43", topic: "prob", section: "B", diff: 4,
        q: "There are three boxes X, Y and Z. Box X contains 4 red balls and 2 white balls. Box Y contains 3 red balls and 3 white balls. Box Z contains 1 red ball and 5 white balls. A box is chosen at random, and two balls are drawn at random from the chosen box without replacement. Given that the two balls drawn are of different colours, find the probability that they were drawn from Box X.",
        opts: ["\\(\\dfrac{8}{45}\\)", "\\(\\dfrac{9}{22}\\)", "\\(\\dfrac{4}{11}\\)", "\\(\\dfrac{1}{2}\\)"],
        ans: 2,
        trick: "貝氏定理（Bayes' Theorem）：三個箱被選中的先驗概率相同（皆為 \\(\\frac{1}{3}\\)），因此後驗概率直接等於各箱抽出「一紅一白」的組合數比例！",
        explain: "每個箱都有 6 個球，不放回抽 2 球共有 \\(C^6_2 = 15\\) 種組合。抽到兩球異色的概率分別為：<br>• 箱 X：\\(\\dfrac{4 \\times 2}{15} = \\dfrac{8}{15}\\)<br>• 箱 Y：\\(\\dfrac{3 \\times 3}{15} = \\dfrac{9}{15}\\)<br>• 箱 Z：\\(\\dfrac{1 \\times 5}{15} = \\dfrac{5}{15}\\)<br>因選中各箱概率相等，由貝氏定理得 \\(P(X \\mid \\text{異色}) = \\dfrac{8}{8 + 9 + 5} = \\dfrac{8}{22} = \\dfrac{4}{11}\\)。"
    },
    {
        id: "prob44", topic: "prob", section: "B", diff: 4,
        q: "Ada, Billy and Chris take turns in that order to draw a ball with replacement from a bag containing 1 gold ball and 3 silver balls. The first player to draw the gold ball wins the game. Find the probability that Billy wins the game.",
        opts: ["\\(\\dfrac{16}{37}\\)", "\\(\\dfrac{9}{37}\\)", "\\(\\dfrac{3}{16}\\)", "\\(\\dfrac{12}{37}\\)"],
        ans: 3,
        trick: "跨課題「無窮等比數列 + 概率」：設單次抽中金球為 \\(p = \\frac{1}{4}\\)，不中為 \\(q = \\frac{3}{4}\\)，Billy 勝出的公比為 \\(q^3\\)！",
        explain: "每次抽中金球的概率 \\(p = \\dfrac{1}{4}\\)，抽不中的概率 \\(q = \\dfrac{3}{4}\\)。<br>Billy 可在第 2、5、8、…… 次抽球勝出，總概率為無窮等比級數：<br>\\(P(\\text{Billy 勝}) = qp + q^4p + q^7p + \\cdots = \\dfrac{qp}{1 - q^3} = \\dfrac{\\frac{3}{4} \\cdot \\frac{1}{4}}{1 - \\left(\\frac{3}{4}\\right)^3} = \\dfrac{\\frac{3}{16}}{\\frac{37}{64}} = \\dfrac{12}{37}\\)。"
    },
    {
        id: "prob45", topic: "prob", section: "B", diff: 4,
        q: "4 couples (each consisting of a husband and a wife) are seated randomly at a round table with 8 seats. Find the probability that every husband sits next to his own wife.",
        opts: ["\\(\\dfrac{2}{105}\\)", "\\(\\dfrac{1}{105}\\)", "\\(\\dfrac{1}{840}\\)", "\\(\\dfrac{4}{105}\\)"],
        ans: 0,
        trick: "圓桌排列公式：\\(n\\) 個單位圍圓桌有 \\((n-1)!\\) 種排法！分子為 \\(3! \\times 2^4\\)，分母為 \\(7!\\)（切勿誤用直線排法 \\(\\frac{4! 2^4}{8!} = \\frac{1}{105}\\)）。",
        explain: "8 人圍圓桌就座的總排列數為 \\((8-1)! = 7! = 5040\\)。<br>若每對夫婦相鄰，將每對夫婦視為 1 個單位，共 4 個單位圍圓桌排列，有 \\((4-1)! = 3! = 6\\) 種排法；每對夫婦內部可互換位置，共有 \\(2^4 = 16\\) 種。<br>所求概率 \\(= \\dfrac{3! \\times 2^4}{7!} = \\dfrac{6 \\times 16}{5040} = \\dfrac{2}{105}\\)。"
    },
    {
        id: "prob46", topic: "prob", section: "B", diff: 4,
        q: "A box contains 3 $100 notes and 5 $20 notes. Three notes are drawn at random simultaneously from the box. Find the expected total value of the 3 notes drawn.",
        opts: ["\\(\\$140\\)", "\\(\\$150\\)", "\\(\\$160\\)", "\\(\\$180\\)"],
        ans: 1,
        trick: "神級秒殺：利用期望值的線性性質（Linearity of Expectation）！8 張鈔票中每張被抽中的機會皆為 \\(\\dfrac{3}{8}\\)，故期望總值直接等於盒內總金額 \\((300 + 100) \\times \\dfrac{3}{8} = \\$150\\)！",
        explain: "總組合數為 \\(C^8_3 = 56\\)。按抽中 $100 鈔票的張數分類：<br>• 3 張 $100（$300）：\\(C^3_3 = 1\\) 種<br>• 2 張 $100、1 張 $20（$220）：\\(C^3_2 C^5_1 = 15\\) 種<br>• 1 張 $100、2 張 $20（$140）：\\(C^3_1 C^5_2 = 30\\) 種<br>• 3 張 $20（$60）：\\(C^5_3 = 10\\) 種<br>期望總值 \\(= \\dfrac{1(300) + 15(220) + 30(140) + 10(60)}{56} = \\dfrac{8400}{56} = \\$150\\)。"
    },
    {
        id: "prob47", topic: "prob", section: "B", diff: 4,
        q: "Three sticks are chosen at random without replacement from 6 sticks of lengths 2 cm, 3 cm, 4 cm, 5 cm, 6 cm and 8 cm. Find the probability that the three sticks can form an obtuse-angled triangle.",
        opts: ["\\(\\dfrac{11}{20}\\)", "\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{9}{20}\\)", "\\(\\dfrac{2}{5}\\)"],
        ans: 2,
        trick: "跨課題「三角形不等式 + 鈍角三角形條件」：必須同時滿足 \\(a + b > c\\)（能成三角形）及 \\(a^2 + b^2 < c^2\\)（鈍角）。先數出全部 11 個三角形，扣掉直角 \\((3,4,5)\\) 和銳角 \\((4,5,6)\\)，餘下 9 個皆為鈍角！",
        explain: "從 6 枝木條選 3 枝共有 \\(C^6_3 = 20\\) 種組合。設三邊為 \\(a < b < c\\)，滿足 \\(a + b > c\\) 的三角形共 11 個：<br>其中 \\((3,4,5)\\) 因 \\(3^2+4^2=5^2\\) 為直角三角形；\\((4,5,6)\\) 因 \\(4^2+5^2 = 41 > 36 = 6^2\\) 為銳角三角形。<br>其餘 9 個三角形：\\((2,3,4), (2,4,5), (2,5,6), (3,4,6), (3,5,6), (3,6,8), (4,5,8), (4,6,8), (5,6,8)\\) 均滿足 \\(a^2 + b^2 < c^2\\)，皆為鈍角三角形。<br>故所求概率為 \\(\\dfrac{9}{20}\\)。"
    },
    {
        id: "prob48", topic: "prob", section: "B", diff: 4,
        q: "A token starts at 0 on a number line. In each step, a fair coin is tossed: if a head is shown, the token moves 2 units to the right; if a tail is shown, it moves 1 unit to the right. Find the probability that the token lands on 5 at some point.",
        opts: ["\\(\\dfrac{11}{16}\\)", "\\(\\dfrac{5}{8}\\)", "\\(\\dfrac{13}{32}\\)", "\\(\\dfrac{21}{32}\\)"],
        ans: 3,
        trick: "遞推關係（Markov / 費波那契型概率）：\\(P(n) = \\frac{1}{2}P(n-1) + \\frac{1}{2}P(n-2)\\)，由 \\(P(0)=1, P(1)=\\frac{1}{2}\\) 逐項推至 \\(P(5)\\) 最穩陣！",
        explain: "設到達位置 \\(n\\) 的概率為 \\(P(n)\\)，則 \\(P(0) = 1\\)，且對 \\(n \\ge 2\\) 有 \\(P(n) = \\dfrac{1}{2}P(n-1) + \\dfrac{1}{2}P(n-2)\\)：<br>• \\(P(1) = \\dfrac{1}{2}P(0) = \\dfrac{1}{2}\\)<br>• \\(P(2) = \\dfrac{1}{2}\\left(\\dfrac{1}{2}\\right) + \\dfrac{1}{2}(1) = \\dfrac{3}{4}\\)<br>• \\(P(3) = \\dfrac{1}{2}\\left(\\dfrac{3}{4}\\right) + \\dfrac{1}{2}\\left(\\dfrac{1}{2}\\right) = \\dfrac{5}{8}\\)<br>• \\(P(4) = \\dfrac{1}{2}\\left(\\dfrac{5}{8}\\right) + \\dfrac{1}{2}\\left(\\dfrac{3}{4}\\right) = \\dfrac{11}{16}\\)<br>• \\(P(5) = \\dfrac{1}{2}\\left(\\dfrac{11}{16}\\right) + \\dfrac{1}{2}\\left(\\dfrac{5}{8}\\right) = \\dfrac{21}{32}\\)。"
    }
);
