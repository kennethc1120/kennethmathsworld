// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：排列組合與概率
DSE_MC_BANK.push(
    {
        id: "prob89", topic: "prob", section: "A", diff: 1,
        q: "Two fair 6-sided dice are thrown. Find the probability that the sum of the two numbers thrown is at least 10.",
        opts: ["\\( \\dfrac{1}{9} \\)", "\\( \\dfrac{1}{6} \\)", "\\( \\dfrac{1}{12} \\)", "\\( \\dfrac{5}{36} \\)"],
        ans: 1,
        trick: "數清和為 10、11、12 的有序數對（3 + 2 + 1 = 6 組），除以總數 36。",
        explain: "總結果共 \\( 6 \\times 6 = 36 \\) 種。兩數之和至少為 10 的結果有：(4,6)、(5,5)、(6,4)、(5,6)、(6,5)、(6,6)，共 6 種，故概率為 \\( \\dfrac{6}{36} = \\dfrac{1}{6} \\)。答案：B。"
    },
    {
        id: "prob90", topic: "prob", section: "A", diff: 1,
        q: "A card is drawn at random from a standard deck of 52 playing cards. Find the probability that the card drawn is a black face card (Jack, Queen or King).",
        opts: ["\\( \\dfrac{3}{13} \\)", "\\( \\dfrac{1}{13} \\)", "\\( \\dfrac{1}{26} \\)", "\\( \\dfrac{3}{26} \\)"],
        ans: 3,
        trick: "黑色花色有黑桃與梅花 2 種，每種各有 J、Q、K 共 3 張人頭牌，合共 6 張。",
        explain: "52 張牌中，黑色人頭牌共有 \\( 2 \\times 3 = 6 \\) 張，故所求概率為 \\( \\dfrac{6}{52} = \\dfrac{3}{26} \\)。答案：D。"
    },
    {
        id: "prob91", topic: "prob", section: "A", diff: 1,
        q: "A fair 6-sided die is thrown once. A player wins \\( \\$36 \\) if a multiple of 3 is thrown, and wins \\( \\$12 \\) otherwise. Find the expected amount won by the player.",
        opts: ["\\( \\$20 \\)", "\\( \\$24 \\)", "\\( \\$18 \\)", "\\( \\$16 \\)"],
        ans: 0,
        trick: "3 的倍數只有 3 和 6（概率 \\( \\dfrac{1}{3} \\)），其餘為 \\( \\dfrac{2}{3} \\)，用加權平均求期望值。",
        explain: "擲得 3 的倍數（3 或 6）的概率為 \\( \\dfrac{2}{6} = \\dfrac{1}{3} \\)，其餘概率為 \\( \\dfrac{2}{3} \\)。期望獎金 \\( = 36 \\times \\dfrac{1}{3} + 12 \\times \\dfrac{2}{3} = 12 + 8 = \\$20 \\)。答案：A。"
    },
    {
        id: "prob92", topic: "prob", section: "A", diff: 1,
        q: "Events \\( A \\) and \\( B \\) are mutually exclusive. If \\( P(A) = 0.35 \\) and \\( P(A \\cup B) = 0.8 \\), find \\( P(B) \\).",
        opts: ["\\( 0.28 \\)", "\\( 0.35 \\)", "\\( 0.45 \\)", "\\( 0.55 \\)"],
        ans: 2,
        trick: "互斥事件即 \\( P(A \\cap B) = 0 \\)，直接用 \\( P(A \\cup B) = P(A) + P(B) \\)。",
        explain: "因 \\( A \\) 與 \\( B \\) 互斥，\\( P(A \\cup B) = P(A) + P(B) \\Rightarrow 0.8 = 0.35 + P(B) \\Rightarrow P(B) = 0.45 \\)。答案：C。"
    },
    {
        id: "prob93", topic: "prob", section: "A", diff: 1,
        q: "A restaurant offers 4 appetizers, 5 main courses and 3 desserts. How many different meals consisting of 1 appetizer, 1 main course and 1 dessert can be ordered?",
        opts: ["\\( 12 \\)", "\\( 60 \\)", "\\( 23 \\)", "\\( 120 \\)"],
        ans: 1,
        trick: "分步完成且每步互不影響，直接用乘法原理相乘。",
        explain: "由計數乘法原理，不同的套餐組合數為 \\( 4 \\times 5 \\times 3 = 60 \\)。答案：B。"
    },
    {
        id: "prob94", topic: "prob", section: "A", diff: 1,
        q: "A box contains 5 red balls and 3 blue balls. Two balls are drawn at random one by one with replacement. Find the probability that both balls are red.",
        opts: ["\\( \\dfrac{25}{64} \\)", "\\( \\dfrac{5}{14} \\)", "\\( \\dfrac{5}{16} \\)", "\\( \\dfrac{15}{64} \\)"],
        ans: 0,
        trick: "看清題目是「放回抽球（with replacement）」，兩次抽中紅球的概率皆為 \\( \\dfrac{5}{8} \\)。",
        explain: "每次抽出後放回，兩次互相獨立，故兩次皆抽得紅球的概率為 \\( \\dfrac{5}{8} \\times \\dfrac{5}{8} = \\dfrac{25}{64} \\)。答案：A。"
    },
    {
        id: "prob95", topic: "prob", section: "A", diff: 2,
        q: "A bag contains 5 red balls, 4 white balls and 3 green balls. Two balls are drawn at random without replacement. Find the probability that one ball is red and the other is white.",
        opts: ["\\( \\dfrac{5}{33} \\)", "\\( \\dfrac{5}{36} \\)", "\\( \\dfrac{20}{33} \\)", "\\( \\dfrac{10}{33} \\)"],
        ans: 3,
        trick: "若逐次計記得乘 2（紅白或白紅）；或直接用組合 \\( \\dfrac{C^5_1 C^4_1}{C^{12}_2} \\) 避免漏算次序。",
        explain: "袋中共有 12 個球，抽出 1 紅 1 白的概率為 \\( \\dfrac{C^5_1 \\times C^4_1}{C^{12}_2} = \\dfrac{5 \\times 4}{66} = \\dfrac{10}{33} \\)。答案：D。"
    },
    {
        id: "prob96", topic: "prob", section: "A", diff: 2,
        q: "The probabilities that Andy and Billy solve a mathematics problem independently are \\( \\dfrac{2}{3} \\) and \\( \\dfrac{3}{5} \\) respectively. Find the probability that at least one of them solves the problem.",
        opts: ["\\( \\dfrac{2}{5} \\)", "\\( \\dfrac{11}{15} \\)", "\\( \\dfrac{13}{15} \\)", "\\( \\dfrac{2}{15} \\)"],
        ans: 2,
        trick: "見到「至少一人」立即用互補事件：\\( 1 - P(\\text{兩人都解不出}) \\)。",
        explain: "兩人均未能解出的概率為 \\( \\left(1 - \\dfrac{2}{3}\\right)\\left(1 - \\dfrac{3}{5}\\right) = \\dfrac{1}{3} \\times \\dfrac{2}{5} = \\dfrac{2}{15} \\)，故至少一人解出的概率為 \\( 1 - \\dfrac{2}{15} = \\dfrac{13}{15} \\)。答案：C。"
    },
    {
        id: "prob97", topic: "prob", section: "A", diff: 2,
        q: "For two events \\( A \\) and \\( B \\), \\( P(A) = 0.6 \\), \\( P(B) = 0.5 \\) and \\( P(A \\cap B) = 0.2 \\). Find the probability that neither \\( A \\) nor \\( B \\) occurs.",
        opts: ["\\( 0.1 \\)", "\\( 0.2 \\)", "\\( 0.3 \\)", "\\( 0.9 \\)"],
        ans: 0,
        trick: "先用加法法則求 \\( P(A \\cup B) \\)，再用 \\( 1 - P(A \\cup B) \\) 求兩者皆不發生的概率。",
        explain: "\\( P(A \\cup B) = P(A) + P(B) - P(A \\cap B) = 0.6 + 0.5 - 0.2 = 0.9 \\)。兩事件皆不發生的概率為 \\( 1 - 0.9 = 0.1 \\)。答案：A。"
    },
    {
        id: "prob98", topic: "prob", section: "A", diff: 2,
        q: "Events \\( A \\) and \\( B \\) are independent. If \\( P(A) = 0.4 \\) and \\( P(B) = 0.6 \\), find \\( P(A \\cup B) \\).",
        opts: ["\\( 1 \\)", "\\( 0.76 \\)", "\\( 0.24 \\)", "\\( 0.64 \\)"],
        ans: 1,
        trick: "切勿將「獨立」與「互斥」混淆！獨立事件 \\( P(A \\cap B) = P(A)P(B) \\ne 0 \\)。",
        explain: "因 \\( A \\) 與 \\( B \\) 獨立，\\( P(A \\cap B) = 0.4 \\times 0.6 = 0.24 \\)。因此 \\( P(A \\cup B) = 0.4 + 0.6 - 0.24 = 0.76 \\)。答案：B。"
    },
    {
        id: "prob99", topic: "prob", section: "A", diff: 2,
        q: "In a class of 40 students, 22 are boys and 18 are girls. Among the boys, 14 wear glasses; among the girls, 10 wear glasses. If a student wearing glasses is chosen at random, find the probability that the student is a girl.",
        opts: ["\\( \\dfrac{1}{4} \\)", "\\( \\dfrac{5}{9} \\)", "\\( \\dfrac{7}{12} \\)", "\\( \\dfrac{5}{12} \\)"],
        ans: 3,
        trick: "條件概率直接以「戴眼鏡總人數」作為新分母：\\( \\dfrac{10}{14 + 10} \\)。",
        explain: "全班戴眼鏡的學生共有 \\( 14 + 10 = 24 \\) 人，其中女生有 10 人。已知選中戴眼鏡學生，其為女生的概率為 \\( \\dfrac{10}{24} = \\dfrac{5}{12} \\)。答案：D。"
    },
    {
        id: "prob100", topic: "prob", section: "A", diff: 2,
        q: "A player pays \\( \\$10 \\) to draw one card at random from a standard deck of 52 cards. If an Ace is drawn, the player receives \\( \\$52 \\); if a King, Queen or Jack is drawn, the player receives \\( \\$13 \\); otherwise, the player receives nothing. Find the expected net gain of the player.",
        opts: ["\\( \\$7 \\)", "\\( \\$3 \\)", "\\( -\\$3 \\)", "\\( -\\$7 \\)"],
        ans: 2,
        trick: "先算期望獎金，最後謹記減去入場費 \\( \\$10 \\) 才是「淨收益（net gain）」！",
        explain: "期望獎金 \\( = 52 \\times \\dfrac{4}{52} + 13 \\times \\dfrac{12}{52} + 0 = 4 + 3 = \\$7 \\)。扣除入場費 \\( \\$10 \\) 後，期望淨收益為 \\( 7 - 10 = -\\$3 \\)。答案：C。"
    },
    {
        id: "prob101", topic: "prob", section: "A", diff: 2,
        q: "How many 4-digit numbers greater than 5000 can be formed using the digits 2, 4, 5, 7 and 9 without repetition?",
        opts: ["\\( 72 \\)", "\\( 120 \\)", "\\( 48 \\)", "\\( 96 \\)"],
        ans: 0,
        trick: "先處理有限制的千位（可選 5、7 或 9，共 3 種），其餘 3 位由剩下 4 個數字排列 \\( P^4_3 \\)。",
        explain: "千位數字必須大於或等於 5，故有 3 個選擇（5、7、9）。餘下 3 個數位從剩下的 4 個數字中選取排列，有 \\( P^4_3 = 24 \\) 種排法。共可組成 \\( 3 \\times 24 = 72 \\) 個四位數。答案：A。"
    },
    {
        id: "prob102", topic: "prob", section: "A", diff: 2,
        q: "A dartboard consists of two concentric circles of radii \\( 4 \\) cm and \\( 10 \\) cm. A dart is thrown randomly and hits the dartboard. Find the probability that it lands in the outer ring (outside the smaller circle).",
        opts: ["\\( \\dfrac{4}{25} \\)", "\\( \\dfrac{21}{25} \\)", "\\( \\dfrac{3}{5} \\)", "\\( \\dfrac{2}{5} \\)"],
        ans: 1,
        trick: "幾何概率看「面積比」而非「半徑比」！內圓面積佔比為 \\( \\left(\\dfrac{4}{10}\\right)^2 = \\dfrac{4}{25} \\)。",
        explain: "小圓面積佔整個靶盤面積的比例為 \\( \\dfrac{\\pi(4^2)}{\\pi(10^2)} = \\dfrac{16}{100} = \\dfrac{4}{25} \\)，故飛鏢落在外環的概率為 \\( 1 - \\dfrac{4}{25} = \\dfrac{21}{25} \\)。答案：B。"
    },
    {
        id: "prob103", topic: "prob", section: "A", diff: 3,
        q: "A box contains 6 good apples and 4 rotten apples. Three apples are drawn at random without replacement. Find the probability that at least one rotten apple is drawn.",
        opts: ["\\( \\dfrac{1}{6} \\)", "\\( \\dfrac{2}{3} \\)", "\\( \\dfrac{19}{30} \\)", "\\( \\dfrac{5}{6} \\)"],
        ans: 3,
        trick: "用互補事件 \\( 1 - \\dfrac{C^6_3}{C^{10}_3} \\) 比逐個討論 1 壞、2 壞、3 壞快得多！",
        explain: "3 個皆為好蘋果的概率為 \\( \\dfrac{C^6_3}{C^{10}_3} = \\dfrac{20}{120} = \\dfrac{1}{6} \\)，故至少抽得 1 個壞蘋果的概率為 \\( 1 - \\dfrac{1}{6} = \\dfrac{5}{6} \\)。答案：D。"
    },
    {
        id: "prob104", topic: "prob", section: "A", diff: 3,
        q: "Given that \\( P(A) = 0.5 \\), \\( P(B) = 0.4 \\) and \\( P(A \\mid B) = 0.75 \\), find \\( P(B \\mid A) \\).",
        opts: ["\\( 0.3 \\)", "\\( 0.4 \\)", "\\( 0.6 \\)", "\\( 0.75 \\)"],
        ans: 2,
        trick: "兩次運用條件概率公式：先用 \\( P(A \\cap B) = P(A \\mid B)P(B) \\) 求交集，再除以 \\( P(A) \\)。",
        explain: "\\( P(A \\cap B) = P(A \\mid B) \\times P(B) = 0.75 \\times 0.4 = 0.3 \\)。因此 \\( P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{0.3}{0.5} = 0.6 \\)。答案：C。"
    },
    {
        id: "prob105", topic: "prob", section: "A", diff: 3,
        q: "A bag contains three \\( \\$10 \\) coins and two \\( \\$5 \\) coins. If two coins are drawn at random simultaneously from the bag, find the expected total value of the two coins drawn.",
        opts: ["\\( \\$16 \\)", "\\( \\$15 \\)", "\\( \\$15.5 \\)", "\\( \\$17 \\)"],
        ans: 0,
        trick: "期望值線性秒殺技：每個硬幣的平均面值為 \\( \\dfrac{30 + 10}{5} = \\$8 \\)，抽 2 個的期望總值直接乘 2 得 \\( \\$16 \\)！",
        explain: "抽得兩枚 \\( \\$10 \\)（共 \\( \\$20 \\)）的概率為 \\( \\dfrac{C^3_2}{C^5_2} = \\dfrac{3}{10} \\)；一 \\( \\$10 \\) 一 \\( \\$5 \\)（共 \\( \\$15 \\)）為 \\( \\dfrac{6}{10} \\)；兩枚 \\( \\$5 \\)（共 \\( \\$10 \\)）為 \\( \\dfrac{1}{10} \\)。期望總值 \\( = 20(0.3) + 15(0.6) + 10(0.1) = \\$16 \\)。答案：A。"
    },
    {
        id: "prob106", topic: "prob", section: "A", diff: 3,
        q: "4 boys and 3 girls stand in a row for a photograph. If all 3 girls must stand together, how many arrangements are possible?",
        opts: ["\\( 144 \\)", "\\( 720 \\)", "\\( 1440 \\)", "\\( 5040 \\)"],
        ans: 1,
        trick: "捆綁法：將 3 名女生綁成 1 個整體，與 4 名男生合共 5 個單位排 \\( 5! \\)，再乘女生內部排法 \\( 3! \\)。",
        explain: "把 3 名女生視為 1 個整體，連同 4 名男生共有 5 個單位，排法有 \\( 5! \\) 種；3 名女生內部可互排 \\( 3! \\) 種。總排法為 \\( 5! \\times 3! = 120 \\times 6 = 720 \\)。答案：B。"
    },
    {
        id: "prob107", topic: "prob", section: "A", diff: 3,
        q: "A committee of 4 people is to be selected from 5 boys and 4 girls. If the committee must include at least 2 girls, how many different committees can be formed?",
        opts: ["\\( 60 \\)", "\\( 80 \\)", "\\( 126 \\)", "\\( 81 \\)"],
        ans: 3,
        trick: "分類計數（2 女 2 男、3 女 1 男、4 女 0 男），或用總數 \\( C^9_4 \\) 減去「0 女」及「1 女」，謹記別漏算「4 女 0 男」的 1 種！",
        explain: "按女生人數分類：2 女 2 男有 \\( C^4_2 C^5_2 = 60 \\) 種；3 女 1 男有 \\( C^4_3 C^5_1 = 20 \\) 種；4 女 0 男有 \\( C^4_4 = 1 \\) 種。合共 \\( 60 + 20 + 1 = 81 \\) 個不同委員會。答案：D。"
    },
    {
        id: "prob108", topic: "prob", section: "A", diff: 3,
        q: "Two parallel straight lines \\( L_1 \\) and \\( L_2 \\) have 5 distinct points on \\( L_1 \\) and 4 distinct points on \\( L_2 \\). How many different triangles can be formed using any 3 of these 9 points as vertices?",
        opts: ["\\( 84 \\)", "\\( 60 \\)", "\\( 70 \\)", "\\( 40 \\)"],
        ans: 2,
        trick: "用總選法 \\( C^9_3 \\) 減去「同在 \\( L_1 \\) 上共線的 3 點」與「同在 \\( L_2 \\) 上共線的 3 點」最不易出錯。",
        explain: "從 9 點任選 3 點共有 \\( C^9_3 = 84 \\) 種選法，扣除三點共線的情況（全在 \\( L_1 \\) 上有 \\( C^5_3 = 10 \\) 種，全在 \\( L_2 \\) 上有 \\( C^4_3 = 4 \\) 種），可得 \\( 84 - 10 - 4 = 70 \\) 個三角形。答案：C。"
    },
    {
        id: "prob109", topic: "prob", section: "B", diff: 3,
        q: "4 boys and 3 girls stand in a row at random. Find the probability that no two girls stand next to each other.",
        opts: ["\\( \\dfrac{2}{7} \\)", "\\( \\dfrac{1}{7} \\)", "\\( \\dfrac{3}{7} \\)", "\\( \\dfrac{4}{7} \\)"],
        ans: 0,
        trick: "插空法：先排 4 男形成 5 個空位，將 3 女插入其中（\\( P^5_3 \\)）；亦可用無區分快捷公式 \\( \\dfrac{C^5_3}{C^7_3} \\) 秒殺！",
        explain: "總排法為 \\( 7! = 5040 \\)。先排 4 名男生有 \\( 4! \\) 種方法，產生 5 個空位，將 3 名女生排入其中有 \\( P^5_3 \\) 種方法。故所求概率為 \\( \\dfrac{4! \\times P^5_3}{7!} = \\dfrac{24 \\times 60}{5040} = \\dfrac{2}{7} \\)。答案：A。"
    },
    {
        id: "prob110", topic: "prob", section: "B", diff: 3,
        q: "5 boys and 4 girls stand in a row. If boys and girls must alternate, how many arrangements are possible?",
        opts: ["\\( 5760 \\)", "\\( 2880 \\)", "\\( 1440 \\)", "\\( 720 \\)"],
        ans: 1,
        trick: "人數相差 1 時只有「男開頭、男結尾」一種交替模式，切勿多乘 2！",
        explain: "由於男生比女生多 1 人，唯一可行的交替排列為「男女男女男女男女男」。5 名男生互排有 \\( 5! \\) 種，4 名女生互排有 \\( 4! \\) 種，故共有 \\( 5! \\times 4! = 120 \\times 24 = 2880 \\) 種排法。答案：B。"
    },
    {
        id: "prob111", topic: "prob", section: "B", diff: 3,
        q: "A team of 4 students is chosen at random from 6 boys and 4 girls. Find the probability that the team consists of at least 3 boys.",
        opts: ["\\( \\dfrac{8}{21} \\)", "\\( \\dfrac{1}{14} \\)", "\\( \\dfrac{23}{42} \\)", "\\( \\dfrac{19}{42} \\)"],
        ans: 3,
        trick: "「至少 3 男」分 3 男 1 女及 4 男 0 女兩種情況相加，再除以 \\( C^{10}_4 = 210 \\)。",
        explain: "總選法為 \\( C^{10}_4 = 210 \\)。3 男 1 女有 \\( C^6_3 C^4_1 = 20 \\times 4 = 80 \\) 種；4 男 0 女有 \\( C^6_4 = 15 \\) 種。所求概率為 \\( \\dfrac{80 + 15}{210} = \\dfrac{95}{210} = \\dfrac{19}{42} \\)。答案：D。"
    },
    {
        id: "prob112", topic: "prob", section: "B", diff: 3,
        q: "A disease affects \\( 10\\% \\) of a population. A diagnostic test gives a positive result for \\( 90\\% \\) of people who have the disease, and also gives a positive result for \\( 20\\% \\) of people who do not have the disease. If a randomly selected person tests positive, find the probability that the person actually has the disease.",
        opts: ["\\( \\dfrac{1}{9} \\)", "\\( \\dfrac{1}{2} \\)", "\\( \\dfrac{1}{3} \\)", "\\( \\dfrac{2}{3} \\)"],
        ans: 2,
        trick: "貝氏定理（樹狀圖）：分母為「真陽性 + 假陽性」，分子為「真陽性」。",
        explain: "患病且呈陽性的概率為 \\( 0.1 \\times 0.9 = 0.09 \\)；未患病卻呈陽性的概率為 \\( 0.9 \\times 0.2 = 0.18 \\)。故呈陽性的總概率為 \\( 0.09 + 0.18 = 0.27 \\)，所求條件概率為 \\( \\dfrac{0.09}{0.27} = \\dfrac{1}{3} \\)。答案：C。"
    },
    {
        id: "prob113", topic: "prob", section: "B", diff: 3,
        q: "6 people, including Peter and Mary, line up in a random order. Find the probability that there are exactly 2 people standing between Peter and Mary.",
        opts: ["\\( \\dfrac{1}{5} \\)", "\\( \\dfrac{1}{10} \\)", "\\( \\dfrac{2}{15} \\)", "\\( \\dfrac{1}{3} \\)"],
        ans: 0,
        trick: "只需看兩人的位置對！6 個位置中相隔 2 人的位置對只有 (1,4)、(2,5)、(3,6) 共 3 對，直接除以 \\( C^6_2 = 15 \\) 秒殺！",
        explain: "在 6 個位置中，Peter 與 Mary 之間恰隔 2 人的位置對有 (1,4)、(2,5)、(3,6) 共 3 種；兩人互換有 \\( 2! \\) 種，其餘 4 人排列有 \\( 4! \\) 種。故所求概率為 \\( \\dfrac{3 \\times 2! \\times 4!}{6!} = \\dfrac{144}{720} = \\dfrac{1}{5} \\)。答案：A。"
    },
    {
        id: "prob114", topic: "prob", section: "B", diff: 3,
        q: "There are 6 horizontal parallel lines and 5 vertical parallel lines intersecting to form a grid. How many rectangles (including squares) are formed?",
        opts: ["\\( 30 \\)", "\\( 150 \\)", "\\( 120 \\)", "\\( 300 \\)"],
        ans: 1,
        trick: "任何兩條水平線配任何兩條鉛垂線即唯一確定一個長方形：\\( C^6_2 \\times C^5_2 \\)。",
        explain: "從 6 條水平線中任選 2 條，並從 5 條鉛垂線中任選 2 條，即可圍成一個長方形。總數為 \\( C^6_2 \\times C^5_2 = 15 \\times 10 = 150 \\)。答案：B。"
    },
    {
        id: "prob115", topic: "prob", section: "B", diff: 4,
        q: "7 students, including Ada, Ben and Clara, are arranged in a row. If Ada and Ben must stand together, while Clara must not stand next to either Ada or Ben, how many arrangements are possible?",
        opts: ["\\( 480 \\)", "\\( 1440 \\)", "\\( 720 \\)", "\\( 960 \\)"],
        ans: 3,
        trick: "5** 捆綁加插空（或扣減法）：先排其餘 4 人得 5 個空位，將「{Ada, Ben} 整體」與「Clara」分別插入 2 個不同空位即可！",
        explain: "先排其餘 4 名學生有 \\( 4! = 24 \\) 種排法，形成 5 個空位。將 {Ada, Ben} 綁成 1 個整體（內部排法 \\( 2! = 2 \\) 種），與 Clara 分別填入 5 個空位中的 2 個不同空位，有 \\( P^5_2 = 20 \\) 種方法。總排法為 \\( 24 \\times 20 \\times 2 = 960 \\)。答案：D。"
    },
    {
        id: "prob116", topic: "prob", section: "B", diff: 4,
        q: "There are 5 different pairs of shoes (10 shoes in total) in a closet. If 4 shoes are selected at random, find the probability that there is no matching pair among the 4 selected shoes.",
        opts: ["\\( \\dfrac{13}{21} \\)", "\\( \\dfrac{4}{21} \\)", "\\( \\dfrac{8}{21} \\)", "\\( \\dfrac{16}{21} \\)"],
        ans: 2,
        trick: "經典抽鞋題：4 隻全不成對＝先從 5 對中選 4 對（\\( C^5_4 \\)），每對各選左或右 1 隻（\\( 2^4 \\)）；或用逐隻抽取 \\( 1 \\times \\dfrac{8}{9} \\times \\dfrac{6}{8} \\times \\dfrac{4}{7} \\) 秒殺！",
        explain: "從 10 隻鞋抽 4 隻共有 \\( C^{10}_4 = 210 \\) 種選法。要使 4 隻鞋全不成對，須先選出 4 對不同的鞋（\\( C^5_4 = 5 \\) 種），再從每對各抽 1 隻（\\( 2^4 = 16 \\) 種）。所求概率為 \\( \\dfrac{5 \\times 16}{210} = \\dfrac{80}{210} = \\dfrac{8}{21} \\)。答案：C。"
    },
    {
        id: "prob117", topic: "prob", section: "B", diff: 4,
        q: "A box contains 2 fair coins and 1 biased coin that shows heads on both sides. A coin is chosen at random from the box and tossed twice. Given that both tosses result in heads, find the probability that the biased coin was chosen.",
        opts: ["\\( \\dfrac{2}{3} \\)", "\\( \\dfrac{1}{3} \\)", "\\( \\dfrac{4}{5} \\)", "\\( \\dfrac{1}{2} \\)"],
        ans: 0,
        trick: "貝氏逆推概率：畫樹狀圖列出「雙面正面硬幣連擲兩正」與「均勻硬幣連擲兩正」的概率，再求佔比。",
        explain: "抽中雙面正面硬幣並擲得兩正的概率為 \\( \\dfrac{1}{3} \\times 1 = \\dfrac{1}{3} \\)；抽中均勻硬幣並擲得兩正的概率為 \\( \\dfrac{2}{3} \\times \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{6} \\)。兩次皆正的總概率為 \\( \\dfrac{1}{3} + \\dfrac{1}{6} = \\dfrac{1}{2} \\)，故所求條件概率為 \\( \\dfrac{1/3}{1/2} = \\dfrac{2}{3} \\)。答案：A。"
    },
    {
        id: "prob118", topic: "prob", section: "B", diff: 4,
        q: "Alice, Bob and Charlie take turns in that order tossing a fair coin. The first person to get a head wins the game. Find the probability that Bob wins the game.",
        opts: ["\\( \\dfrac{1}{4} \\)", "\\( \\dfrac{2}{7} \\)", "\\( \\dfrac{4}{7} \\)", "\\( \\dfrac{1}{3} \\)"],
        ans: 1,
        trick: "無窮等比級數 \\( S_\\infty = \\dfrac{a}{1-r} \\)：Bob 首輪勝出為 \\( \\dfrac{1}{4} \\)，每過一輪（3 次全反）公比 \\( r = \\dfrac{1}{8} \\)！",
        explain: "Bob 在第 2、5、8、… 次拋擲勝出的概率構成等比數列，首項 \\( a = \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4} \\)，公比 \\( r = \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8} \\)。故 Bob 勝出的概率為 \\( \\dfrac{1/4}{1 - 1/8} = \\dfrac{2}{7} \\)。答案：B。"
    },
    {
        id: "prob119", topic: "prob", section: "B", diff: 4,
        q: "A committee of 5 people is to be formed from 6 men and 5 women. However, a particular man \\( M \\) and a particular woman \\( W \\) refuse to serve together on the committee. If the committee must contain at least 3 men, how many different committees can be formed?",
        opts: ["\\( 281 \\)", "\\( 241 \\)", "\\( 181 \\)", "\\( 231 \\)"],
        ans: 3,
        trick: "5** 反向扣減法最省時：先算「無衝突且至少 3 男」總數，再減去「\\( M \\) 與 \\( W \\) 同時入選且至少 3 男」的違規數！",
        explain: "不計衝突時，至少 3 男的委員會數為 \\( C^6_3 C^5_2 + C^6_4 C^5_1 + C^6_5 = 200 + 75 + 6 = 281 \\)。若 \\( M \\) 與 \\( W \\) 同時入選，則須從餘下 5 男 4 女中再選 3 人且至少再選 2 男，有 \\( C^5_2 C^4_1 + C^5_3 = 40 + 10 = 50 \\) 種。故合規委員會數為 \\( 281 - 50 = 231 \\)。答案：D。"
    },
    {
        id: "prob120", topic: "prob", section: "B", diff: 4,
        q: "Three vertices of a regular hexagon are chosen at random to form a triangle. Find the probability that the triangle formed is a right-angled triangle.",
        opts: ["\\( \\dfrac{3}{10} \\)", "\\( \\dfrac{2}{5} \\)", "\\( \\dfrac{3}{5} \\)", "\\( \\dfrac{1}{2} \\)"],
        ans: 2,
        trick: "幾何與組合跨課題秒殺：半圓上的圓周角為直角！正六邊形有 3 條主對角線（外接圓直徑），每條直徑配其餘 4 點各成 1 個直角三角形。",
        explain: "從正六邊形 6 個頂點任選 3 個可構成 \\( C^6_3 = 20 \\) 個三角形。三角形為直角三角形，若且唯若其中一邊為正六邊形外接圓的直徑（主對角線）。正六邊形有 3 條主對角線，每條均可與其餘 4 個頂點組成直角三角形，共 \\( 3 \\times 4 = 12 \\) 個。故所求概率為 \\( \\dfrac{12}{20} = \\dfrac{3}{5} \\)。答案：C。"
    }
);
