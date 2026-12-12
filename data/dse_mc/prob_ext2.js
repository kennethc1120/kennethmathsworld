// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：排列組合與概率
DSE_MC_BANK.push(
  {
    id: "prob49", topic: "prob", section: "A", diff: 1,
    q: "Two fair 6-sided dice are thrown. Find the probability that the difference between the two numbers thrown is 2.",
    opts: ["\\(\\dfrac{1}{9}\\)", "\\(\\dfrac{2}{9}\\)", "\\(\\dfrac{1}{6}\\)", "\\(\\dfrac{1}{3}\\)"],
    ans: 1,
    trick: "列出兩數之差為 2 的所有有序數對（共 8 組），除以 36 即可。",
    explain: "總共有 \\(6 \\times 6 = 36\\) 種結果。兩數之差為 2 的數對有 \\((1,3),(3,1),(2,4),(4,2),(3,5),(5,3),(4,6),(6,4)\\)，共 8 組，故概率為 \\(\\dfrac{8}{36} = \\dfrac{2}{9}\\)。"
  },
  {
    id: "prob50", topic: "prob", section: "A", diff: 1,
    q: "A box contains 6 white balls, 5 black balls and 4 yellow balls. If a ball is drawn at random from the box, find the probability that the ball drawn is white or yellow.",
    opts: ["\\(\\dfrac{2}{3}\\)", "\\(\\dfrac{3}{5}\\)", "\\(\\dfrac{4}{15}\\)", "\\(\\dfrac{1}{3}\\)"],
    ans: 0,
    trick: "白球與黃球互斥，直接將兩者數目相加再除以總球數。",
    explain: "總球數為 \\(6 + 5 + 4 = 15\\)，白球或黃球共有 \\(6 + 4 = 10\\) 個，故所求概率為 \\(\\dfrac{10}{15} = \\dfrac{2}{3}\\)。"
  },
  {
    id: "prob51", topic: "prob", section: "A", diff: 1,
    q: "An integer is chosen at random from the integers 1 to 30 inclusive. Find the probability that the chosen integer is divisible by 3 or 5.",
    opts: ["\\(\\dfrac{8}{15}\\)", "\\(\\dfrac{2}{5}\\)", "\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{7}{15}\\)"],
    ans: 3,
    trick: "用容斥原理：3 的倍數 + 5 的倍數 − 15 的倍數，避免重複計算 15 和 30。",
    explain: "1 至 30 中，3 的倍數有 10 個，5 的倍數有 6 個，同時為 3 及 5 的倍數（即 15 的倍數）有 2 個。符合條件的整數有 \\(10 + 6 - 2 = 14\\) 個，概率為 \\(\\dfrac{14}{30} = \\dfrac{7}{15}\\)。"
  },
  {
    id: "prob52", topic: "prob", section: "A", diff: 1,
    q: "A fair coin is tossed 3 times. Find the probability of getting exactly 2 tails.",
    opts: ["\\(\\dfrac{1}{4}\\)", "\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{3}{8}\\)", "\\(\\dfrac{1}{8}\\)"],
    ans: 2,
    trick: "擲 3 次共有 8 種等可能結果，恰得 2 次反面有 \\(C^3_2 = 3\\) 種情況。",
    explain: "所有可能結果共 \\(2^3 = 8\\) 種，其中恰有 2 次反面的情況為 TTH、THT、HTT，共 3 種，故概率為 \\(\\dfrac{3}{8}\\)。"
  },
  {
    id: "prob53", topic: "prob", section: "A", diff: 1,
    q: "In a lucky draw, there are 50 tickets: 1 ticket wins $200, 4 tickets win $50, and the remaining tickets win $0. Find the expected prize of drawing one ticket at random.",
    opts: ["\\(\\$8\\)", "\\(\\$10\\)", "\\(\\$6\\)", "\\(\\$4\\)"],
    ans: 0,
    trick: "總獎金除以總票數即為每張票的期望獎金。",
    explain: "期望獎金 \\(= 200 \\times \\dfrac{1}{50} + 50 \\times \\dfrac{4}{50} + 0 \\times \\dfrac{45}{50} = 4 + 4 = \\$8\\)。"
  },
  {
    id: "prob54", topic: "prob", section: "A", diff: 1,
    q: "A letter is chosen at random from the word \"MATHEMATICS\". Find the probability that the letter chosen is a vowel (A, E, I, O, U).",
    opts: ["\\(\\dfrac{3}{11}\\)", "\\(\\dfrac{5}{11}\\)", "\\(\\dfrac{2}{11}\\)", "\\(\\dfrac{4}{11}\\)"],
    ans: 3,
    trick: "小心逐個數清總字母數（11 個）及母音字母數（A、E、A、I 共 4 個）。",
    explain: "「MATHEMATICS」共有 11 個字母，其中母音字母為 A、E、A、I，共 4 個，因此所求概率為 \\(\\dfrac{4}{11}\\)。"
  },
  {
    id: "prob55", topic: "prob", section: "A", diff: 1,
    q: "A card is drawn at random from a standard deck of 52 playing cards. Find the probability that the card drawn is a heart or a King.",
    opts: ["\\(\\dfrac{17}{52}\\)", "\\(\\dfrac{4}{13}\\)", "\\(\\dfrac{1}{4}\\)", "\\(\\dfrac{5}{13}\\)"],
    ans: 1,
    trick: "紅心 K 同時屬於紅心及 K，謹記減去重複的 1 張。",
    explain: "紅心有 13 張，K 有 4 張，紅心 K 有 1 張。故符合條件的牌有 \\(13 + 4 - 1 = 16\\) 張，概率為 \\(\\dfrac{16}{52} = \\dfrac{4}{13}\\)。"
  },
  {
    id: "prob56", topic: "prob", section: "A", diff: 1,
    q: "Two numbers are chosen at random simultaneously from \\(\\{1, 2, 3, 4, 5, 6\\}\\). Find the probability that the sum of the two numbers is 7.",
    opts: ["\\(\\dfrac{1}{6}\\)", "\\(\\dfrac{2}{15}\\)", "\\(\\dfrac{1}{5}\\)", "\\(\\dfrac{1}{3}\\)"],
    ans: 2,
    trick: "同時抽兩數不計次序，總組合為 \\(C^6_2 = 15\\)，和為 7 的組合只有 3 對。",
    explain: "從 6 個數中同時抽 2 個，共有 \\(C^6_2 = 15\\) 種組合。兩數之和為 7 的組合為 \\(\\{1,6\\}, \\{2,5\\}, \\{3,4\\}\\) 共 3 種，故概率為 \\(\\dfrac{3}{15} = \\dfrac{1}{5}\\)。"
  },
  {
    id: "prob57", topic: "prob", section: "A", diff: 1,
    q: "The probability that a bus arrives on time on any given day is 0.75. Assuming independence, find the probability that the bus arrives on time on two consecutive days.",
    opts: ["\\(0.5625\\)", "\\(0.375\\)", "\\(0.75\\)", "\\(0.9375\\)"],
    ans: 0,
    trick: "獨立事件同時發生，直接將概率相乘：\\(0.75^2\\)。",
    explain: "由於兩天互相獨立，連續兩天準時到達的概率為 \\(0.75 \\times 0.75 = 0.5625\\)。"
  },
  {
    id: "prob58", topic: "prob", section: "A", diff: 1,
    q: "A fair spinner is divided into 8 equal sectors numbered 1 to 8. If the spinner is spun once, find the probability of getting a number greater than 5 or an even number.",
    opts: ["\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{5}{8}\\)", "\\(\\dfrac{3}{4}\\)", "\\(\\dfrac{7}{8}\\)"],
    ans: 1,
    trick: "列出兩條件的聯集 \\(\\{2, 4, 6, 7, 8\\}\\)，避免重複計算 6 和 8。",
    explain: "大於 5 的數為 \\(\\{6, 7, 8\\}\\)，偶數為 \\(\\{2, 4, 6, 8\\}\\)，其聯集為 \\(\\{2, 4, 6, 7, 8\\}\\)，共 5 個數，故概率為 \\(\\dfrac{5}{8}\\)。"
  },
  {
    id: "prob59", topic: "prob", section: "A", diff: 2,
    q: "Two balls are drawn at random without replacement from a bag containing 4 red balls and 6 blue balls. Find the probability that the two balls are of the same colour.",
    opts: ["\\(\\dfrac{8}{15}\\)", "\\(\\dfrac{13}{25}\\)", "\\(\\dfrac{2}{5}\\)", "\\(\\dfrac{7}{15}\\)"],
    ans: 3,
    trick: "分「兩紅」或「兩藍」兩種情況，不放回抽球記得總數由 10 變 9。",
    explain: "兩球同色的概率 \\(= \\dfrac{4}{10} \\times \\dfrac{3}{9} + \\dfrac{6}{10} \\times \\dfrac{5}{9} = \\dfrac{12 + 30}{90} = \\dfrac{42}{90} = \\dfrac{7}{15}\\)。"
  },
  {
    id: "prob60", topic: "prob", section: "A", diff: 2,
    q: "Two fair dice are thrown. Given that the sum of the two numbers thrown is 9, find the probability that one of the numbers is 6.",
    opts: ["\\(\\dfrac{1}{18}\\)", "\\(\\dfrac{1}{6}\\)", "\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{1}{3}\\)"],
    ans: 2,
    trick: "條件概率直接縮減樣本空間：只看和為 9 的 4 種結果。",
    explain: "兩數之和為 9 的結果只有 \\((3,6), (4,5), (5,4), (6,3)\\) 共 4 種，其中包含數字 6 的有 \\((3,6)\\) 和 \\((6,3)\\) 共 2 種，故所求條件概率為 \\(\\dfrac{2}{4} = \\dfrac{1}{2}\\)。"
  },
  {
    id: "prob61", topic: "prob", section: "A", diff: 2,
    q: "A bag contains 3 red balls and 5 green balls. Two balls are drawn at random one by one with replacement. Find the probability that at least one red ball is drawn.",
    opts: ["\\(\\dfrac{39}{64}\\)", "\\(\\dfrac{9}{64}\\)", "\\(\\dfrac{15}{32}\\)", "\\(\\dfrac{9}{14}\\)"],
    ans: 0,
    trick: "用互補事件 \\(1 - P(\\text{兩次皆綠球})\\)，且留意是「放回抽球」。",
    explain: "每次抽到綠球的概率皆為 \\(\\dfrac{5}{8}\\)。至少抽到 1 個紅球的概率 \\(= 1 - \\left(\\dfrac{5}{8}\\right)^2 = 1 - \\dfrac{25}{64} = \\dfrac{39}{64}\\)。"
  },
  {
    id: "prob62", topic: "prob", section: "A", diff: 2,
    q: "A fair 6-sided die is thrown 3 times. Find the probability that the number \"6\" appears at least once.",
    opts: ["\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{125}{216}\\)", "\\(\\dfrac{25}{72}\\)", "\\(\\dfrac{91}{216}\\)"],
    ans: 3,
    trick: "見到「at least once」即用 \\(1 - P(\\text{三次皆非 6})\\)。",
    explain: "3 次均沒有擲出「6」的概率為 \\(\\left(\\dfrac{5}{6}\\right)^3 = \\dfrac{125}{216}\\)，因此至少出現一次「6」的概率為 \\(1 - \\dfrac{125}{216} = \\dfrac{91}{216}\\)。"
  },
  {
    id: "prob63", topic: "prob", section: "A", diff: 2,
    q: "Three students A, B and C take a test independently. Their probabilities of passing are 0.8, 0.7 and 0.6 respectively. Find the probability that exactly two of them pass.",
    opts: ["\\(0.336\\)", "\\(0.452\\)", "\\(0.424\\)", "\\(0.788\\)"],
    ans: 1,
    trick: "恰有兩人及格即恰有一人不及格，分 A、B、C 各自不及格三種情況相加。",
    explain: "所求概率 \\(= 0.8 \\times 0.7 \\times 0.4 + 0.8 \\times 0.3 \\times 0.6 + 0.2 \\times 0.7 \\times 0.6 = 0.224 + 0.144 + 0.084 = 0.452\\)。"
  },
  {
    id: "prob64", topic: "prob", section: "A", diff: 2,
    q: "A box contains 12 light bulbs, of which 3 are defective. If 2 light bulbs are selected at random without replacement, find the probability that at most 1 light bulb is defective.",
    opts: ["\\(\\dfrac{1}{22}\\)", "\\(\\dfrac{15}{22}\\)", "\\(\\dfrac{21}{22}\\)", "\\(\\dfrac{9}{11}\\)"],
    ans: 2,
    trick: "「最多 1 個壞」的互補事件是「2 個皆壞」，用 \\(1 - P(\\text{兩壞})\\) 最快。",
    explain: "2 個皆為壞燈泡的概率為 \\(\\dfrac{3}{12} \\times \\dfrac{2}{11} = \\dfrac{1}{22}\\)，故最多 1 個壞的概率為 \\(1 - \\dfrac{1}{22} = \\dfrac{21}{22}\\)。"
  },
  {
    id: "prob65", topic: "prob", section: "A", diff: 2,
    q: "In a town, 30% of the residents read Newspaper X, 45% read Newspaper Y, and 15% read both. If a resident is chosen at random, find the probability that the resident reads neither newspaper.",
    opts: ["\\(0.4\\)", "\\(0.25\\)", "\\(0.6\\)", "\\(0.35\\)"],
    ans: 0,
    trick: "先算 \\(P(X \\cup Y) = P(X) + P(Y) - P(X \\cap Y)\\)，再用 1 減去結果。",
    explain: "閱讀至少一份報紙的概率為 \\(0.30 + 0.45 - 0.15 = 0.60\\)，因此兩份都不讀的概率為 \\(1 - 0.60 = 0.4\\)。"
  },
  {
    id: "prob66", topic: "prob", section: "A", diff: 2,
    q: "A 3-digit number is formed by choosing 3 distinct digits at random from \\(\\{1, 2, 3, 4, 5\\}\\). Find the probability that the number formed is greater than 300.",
    opts: ["\\(\\dfrac{2}{5}\\)", "\\(\\dfrac{3}{5}\\)", "\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{3}{4}\\)"],
    ans: 1,
    trick: "只需看百位數字：百位為 3、4 或 5 即大於 300，佔 5 個數字中的 3 個。",
    explain: "5 個數字出現在百位的機會均等，只有百位為 3、4 或 5 時組成的三位數大於 300，故概率為 \\(\\dfrac{3}{5}\\)。"
  },
  {
    id: "prob67", topic: "prob", section: "A", diff: 2,
    q: "Bag A contains 2 red balls and 3 white balls. Bag B contains 4 red balls and 1 white ball. A bag is chosen at random and then a ball is drawn from it. Find the probability that the ball drawn is red.",
    opts: ["\\(\\dfrac{2}{5}\\)", "\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{7}{10}\\)", "\\(\\dfrac{3}{5}\\)"],
    ans: 3,
    trick: "全概率公式：選 A 袋抽紅球 + 選 B 袋抽紅球。",
    explain: "所求概率 \\(= \\dfrac{1}{2} \\times \\dfrac{2}{5} + \\dfrac{1}{2} \\times \\dfrac{4}{5} = \\dfrac{1}{5} + \\dfrac{2}{5} = \\dfrac{3}{5}\\)。"
  },
  {
    id: "prob68", topic: "prob", section: "A", diff: 2,
    q: "Two fair 6-sided dice are thrown. Find the probability that the product of the two numbers thrown is greater than 20.",
    opts: ["\\(\\dfrac{1}{9}\\)", "\\(\\dfrac{5}{36}\\)", "\\(\\dfrac{1}{6}\\)", "\\(\\dfrac{7}{36}\\)"],
    ans: 2,
    trick: "有序地列出乘積大於 20 的數對（最小數字至少是 4）。",
    explain: "乘積大於 20 的有序數對有 \\((4,6),(5,5),(5,6),(6,4),(6,5),(6,6)\\) 共 6 組，因此所求概率為 \\(\\dfrac{6}{36} = \\dfrac{1}{6}\\)。"
  },
  {
    id: "prob69", topic: "prob", section: "A", diff: 2,
    q: "Two cards are drawn at random one by one without replacement from 8 cards numbered 1 to 8. Find the probability that the first number drawn is even and the second number drawn is odd.",
    opts: ["\\(\\dfrac{2}{7}\\)", "\\(\\dfrac{1}{4}\\)", "\\(\\dfrac{4}{7}\\)", "\\(\\dfrac{3}{14}\\)"],
    ans: 0,
    trick: "8 張卡中有 4 偶 4 奇，按順序相乘即可（不放回，第二張分母為 7）。",
    explain: "第一張為偶數的概率為 \\(\\dfrac{4}{8}\\)，在餘下 7 張中抽得奇數的概率為 \\(\\dfrac{4}{7}\\)，故總概率為 \\(\\dfrac{4}{8} \\times \\dfrac{4}{7} = \\dfrac{2}{7}\\)。"
  },
  {
    id: "prob70", topic: "prob", section: "A", diff: 2,
    q: "In a game, a player tosses two fair coins. The player wins $20 if two heads appear, wins $8 if one head and one tail appear, and loses $12 if two tails appear. Find the expected gain of the player.",
    opts: ["\\(\\$4\\)", "\\(\\$6\\)", "\\(\\$8\\)", "\\(\\$10\\)"],
    ans: 1,
    trick: "兩正、一正一反、兩反的概率分別為 \\(\\dfrac{1}{4}, \\dfrac{1}{2}, \\dfrac{1}{4}\\)，輸錢記作負數。",
    explain: "期望收益 \\(= 20 \\times \\dfrac{1}{4} + 8 \\times \\dfrac{1}{2} + (-12) \\times \\dfrac{1}{4} = 5 + 4 - 3 = \\$6\\)。"
  },
  {
    id: "prob71", topic: "prob", section: "B", diff: 3,
    q: "How many different 4-digit even numbers can be formed using the digits 0, 1, 2, 3, 4 and 5 without repetition?",
    opts: ["\\(120\\)", "\\(144\\)", "\\(156\\)", "\\(180\\)"],
    ans: 2,
    trick: "因 0 不能放首位，必須分「個位為 0」及「個位為 2 或 4」兩類計算！",
    explain: "情況一（個位是 0）：其餘三位從 1 至 5 選排，有 \\(P^5_3 = 60\\) 個。<br>情況二（個位是 2 或 4，2 種選擇）：千位不能是 0 或個位數字（4 種），百位 4 種，十位 3 種，共 \\(2 \\times 4 \\times 4 \\times 3 = 96\\) 個。<br>總數 \\(= 60 + 96 = 156\\)。"
  },
  {
    id: "prob72", topic: "prob", section: "B", diff: 3,
    q: "A committee of 5 people is to be formed from 6 men and 5 women. How many different committees can be formed if there must be more women than men?",
    opts: ["\\(150\\)", "\\(180\\)", "\\(210\\)", "\\(181\\)"],
    ans: 3,
    trick: "女多於男即 3 女 2 男、4 女 1 男或 5 女 0 男，三種組合相加。",
    explain: "符合條件的組合數為 \\(C^5_3 C^6_2 + C^5_4 C^6_1 + C^5_5 C^6_0 = 10 \\times 15 + 5 \\times 6 + 1 \\times 1 = 150 + 30 + 1 = 181\\)。"
  },
  {
    id: "prob73", topic: "prob", section: "B", diff: 3,
    q: "4 boys and 4 girls are arranged in a row. In how many ways can they be arranged if boys and girls must alternate?",
    opts: ["\\(1152\\)", "\\(576\\)", "\\(2880\\)", "\\(2304\\)"],
    ans: 0,
    trick: "男女交替可以是「男女男女男女男女」或「女男女男女男女男」兩種格局，別漏乘 2！",
    explain: "先決定由男生或女生排首位（2 種），再將 4 名男生及 4 名女生各自排列，共有 \\(2 \\times 4! \\times 4! = 2 \\times 24 \\times 24 = 1152\\) 種方法。"
  },
  {
    id: "prob74", topic: "prob", section: "B", diff: 3,
    q: "3 different Mathematics books and 3 different Physics books are arranged randomly in a row on a shelf. Find the probability that all 3 Mathematics books are next to each other.",
    opts: ["\\(\\dfrac{1}{6}\\)", "\\(\\dfrac{1}{5}\\)", "\\(\\dfrac{1}{10}\\)", "\\(\\dfrac{2}{5}\\)"],
    ans: 1,
    trick: "捆綁法：將 3 本數學書視為 1 個整體，與 3 本物理書共 4 個單位排列。",
    explain: "3 本數學書相鄰的排法有 \\(4! \\times 3! = 144\\) 種，總排法為 \\(6! = 720\\) 種，故概率為 \\(\\dfrac{144}{720} = \\dfrac{1}{5}\\)。"
  },
  {
    id: "prob75", topic: "prob", section: "B", diff: 3,
    q: "Events \\(A\\) and \\(B\\) satisfy \\(P(A) = 0.4\\), \\(P(B) = 0.5\\) and \\(P(A \\cup B) = 0.7\\). Find \\(P(B \\mid A)\\).",
    opts: ["\\(0.2\\)", "\\(0.4\\)", "\\(0.6\\)", "\\(0.5\\)"],
    ans: 3,
    trick: "先由 \\(P(A \\cap B) = P(A) + P(B) - P(A \\cup B)\\) 求交集，再套條件概率公式。",
    explain: "\\(P(A \\cap B) = 0.4 + 0.5 - 0.7 = 0.2\\)，故 \\(P(B \\mid A) = \\dfrac{P(A \\cap B)}{P(A)} = \\dfrac{0.2}{0.4} = 0.5\\)。"
  },
  {
    id: "prob76", topic: "prob", section: "B", diff: 3,
    q: "A factory has two machines, X and Y, which produce 60% and 40% of the total output respectively. 2% of the items from Machine X and 5% of the items from Machine Y are defective. If a randomly selected item is defective, find the probability that it was produced by Machine Y.",
    opts: ["\\(\\dfrac{3}{8}\\)", "\\(\\dfrac{2}{5}\\)", "\\(\\dfrac{5}{8}\\)", "\\(\\dfrac{1}{2}\\)"],
    ans: 2,
    trick: "貝氏定理（條件概率）：分母為總次品率，分子為 Y 機產出的次品率。",
    explain: "總次品概率為 \\(0.6 \\times 0.02 + 0.4 \\times 0.05 = 0.012 + 0.020 = 0.032\\)。已知為次品時由 Y 機生產的概率為 \\(\\dfrac{0.020}{0.032} = \\dfrac{5}{8}\\)。"
  },
  {
    id: "prob77", topic: "prob", section: "B", diff: 3,
    q: "A fair 6-sided die is thrown repeatedly until a \"6\" appears. Find the probability that the first \"6\" appears on the 4th throw.",
    opts: ["\\(\\dfrac{125}{1296}\\)", "\\(\\dfrac{25}{216}\\)", "\\(\\dfrac{625}{1296}\\)", "\\(\\dfrac{1}{6}\\)"],
    ans: 0,
    trick: "幾何分佈：前 3 次皆不是 6，第 4 次剛好是 6。",
    explain: "所求概率 \\(= \\left(\\dfrac{5}{6}\\right)^3 \\times \\dfrac{1}{6} = \\dfrac{125}{1296}\\)。"
  },
  {
    id: "prob78", topic: "prob", section: "B", diff: 3,
    q: "5 boys and 3 girls stand in a row. Find the number of arrangements in which no two girls are adjacent.",
    opts: ["\\(7200\\)", "\\(14400\\)", "\\(28800\\)", "\\(4320\\)"],
    ans: 1,
    trick: "插空法：先排 5 名男生形成 6 個空位，再將 3 名女生排入其中 3 個空位。",
    explain: "5 名男生有 \\(5! = 120\\) 種排法，產生 6 個空位（含兩端）。將 3 名女生放入其中 3 個空位有 \\(P^6_3 = 120\\) 種排法。總數為 \\(120 \\times 120 = 14400\\)。"
  },
  {
    id: "prob79", topic: "prob", section: "B", diff: 3,
    q: "3 cards are drawn at random simultaneously from a standard deck of 52 playing cards. Find the probability of getting 2 Aces and 1 King.",
    opts: ["\\(\\dfrac{3}{5525}\\)", "\\(\\dfrac{12}{5525}\\)", "\\(\\dfrac{1}{2210}\\)", "\\(\\dfrac{6}{5525}\\)"],
    ans: 3,
    trick: "同時抽牌直接用組合數：\\(\\dfrac{C^4_2 \\times C^4_1}{C^{52}_3}\\)。",
    explain: "總組合數為 \\(C^{52}_3 = 22100\\)，抽出 2 張 A 及 1 張 K 的組合數為 \\(C^4_2 \\times C^4_1 = 6 \\times 4 = 24\\)，故概率為 \\(\\dfrac{24}{22100} = \\dfrac{6}{5525}\\)。"
  },
  {
    id: "prob80", topic: "prob", section: "B", diff: 3,
    q: "A student guesses all 5 multiple-choice questions in a quiz, where each question has 4 options and only 1 is correct. Find the probability that the student gets at least 4 questions correct.",
    opts: ["\\(\\dfrac{15}{1024}\\)", "\\(\\dfrac{1}{256}\\)", "\\(\\dfrac{1}{64}\\)", "\\(\\dfrac{5}{256}\\)"],
    ans: 2,
    trick: "二項分佈：將「恰對 4 題」與「全對 5 題」的概率相加。",
    explain: "每題猜對的概率為 \\(\\dfrac{1}{4}\\)。所求概率 \\(= C^5_4 \\left(\\dfrac{1}{4}\\right)^4 \\left(\\dfrac{3}{4}\\right) + \\left(\\dfrac{1}{4}\\right)^5 = \\dfrac{15 + 1}{1024} = \\dfrac{16}{1024} = \\dfrac{1}{64}\\)。"
  },
  {
    id: "prob81", topic: "prob", section: "B", diff: 4,
    q: "Amy and Ben take turns throwing a fair 6-sided die, with Amy going first. The first person to throw a \"6\" wins the game. Find the probability that Amy wins.",
    opts: ["\\(\\dfrac{6}{11}\\)", "\\(\\dfrac{5}{11}\\)", "\\(\\dfrac{1}{2}\\)", "\\(\\dfrac{7}{12}\\)"],
    ans: 0,
    trick: "無限等比級數 \\(\\dfrac{a}{1-r}\\)，首項 \\(a = \\dfrac{1}{6}\\)，公比 \\(r = \\left(\\dfrac{5}{6}\\right)^2 = \\dfrac{25}{36}\\)。",
    explain: "Amy 勝出的情況為第 1、3、5……次擲出 6，其概率為無限等比級數：\\(\\dfrac{1}{6} + \\left(\\dfrac{5}{6}\\right)^2 \\dfrac{1}{6} + \\cdots = \\dfrac{\\frac{1}{6}}{1 - \\frac{25}{36}} = \\dfrac{6}{11}\\)。"
  },
  {
    id: "prob82", topic: "prob", section: "B", diff: 4,
    q: "6 people, including a married couple A and B, are seated in a row of 6 chairs. If A and B must sit next to each other, and another person C cannot sit at either end of the row, how many seating arrangements are possible?",
    opts: ["\\(120\\)", "\\(144\\)", "\\(168\\)", "\\(192\\)"],
    ans: 1,
    trick: "將 AB 捆綁成 1 個單位後共 5 個單位，用「總數 − C 在兩端」秒殺！",
    explain: "將 AB 視為一體，共有 5 個單位。不限 C 位置時有 \\(5! \\times 2! = 240\\) 種排法。若 C 坐於隊首或隊尾（2 種選擇），餘下 4 個單位排法為 \\(4! \\times 2! = 48\\)，故不合規排法有 \\(2 \\times 48 = 96\\) 種。所求排法 \\(= 240 - 96 = 144\\)。"
  },
  {
    id: "prob83", topic: "prob", section: "B", diff: 4,
    q: "8 students are divided into 2 indistinguishable groups of 4. If 2 particular students, Tom and Jerry, must be in different groups, in how many ways can the grouping be done?",
    opts: ["\\(40\\)", "\\(15\\)", "\\(20\\)", "\\(35\\)"],
    ans: 2,
    trick: "先把 Tom 和 Jerry 分別放進兩組（此時兩組已被區分），再從餘下 6 人中選 3 人配給 Tom 即可！",
    explain: "因 Tom 與 Jerry 必須分開，兩組自然可分為「Tom 所在組」與「Jerry 所在組」。只需從餘下 6 人中選出 3 人與 Tom 同組，共有 \\(C^6_3 = 20\\) 種分組方法。"
  },
  {
    id: "prob84", topic: "prob", section: "B", diff: 4,
    q: "A bag contains 5 red balls and 3 white balls. Balls are drawn one by one without replacement until all 3 white balls have been drawn. Find the probability that the 3rd white ball is drawn on the 6th draw.",
    opts: ["\\(\\dfrac{15}{56}\\)", "\\(\\dfrac{3}{14}\\)", "\\(\\dfrac{1}{7}\\)", "\\(\\dfrac{5}{28}\\)"],
    ans: 3,
    trick: "視作 8 個抽球位置中隨機放 3 個白球（共 \\(C^8_3\\) 種）：第 6 位必白，前 5 位任選 2 位放白！",
    explain: "前 5 次必須恰抽得 2 白 3 紅，且第 6 次抽得白球。所求概率為 \\(\\dfrac{C^3_2 C^5_3}{C^8_5} \\times \\dfrac{1}{3} = \\dfrac{30}{56} \\times \\dfrac{1}{3} = \\dfrac{10}{56} = \\dfrac{5}{28}\\)（亦可用位置法 \\(\\dfrac{C^5_2}{C^8_3} = \\dfrac{10}{56} = \\dfrac{5}{28}\\)）。"
  },
  {
    id: "prob85", topic: "prob", section: "B", diff: 4,
    q: "A 4-digit password is formed using the digits 0 to 9 with repetition allowed. Find the probability that the password contains at least one repeated digit.",
    opts: ["\\(0.496\\)", "\\(0.504\\)", "\\(0.45\\)", "\\(0.55\\)"],
    ans: 0,
    trick: "互補法：\\(1 - P(\\text{四個數字全不相同})\\)，注意密碼第一位可以是 0。",
    explain: "總密碼數為 \\(10^4 = 10000\\)，四個數字互不相同的密碼數為 \\(P^{10}_4 = 10 \\times 9 \\times 8 \\times 7 = 5040\\)。故至少有一個重複數字的概率為 \\(1 - \\dfrac{5040}{10000} = 0.496\\)。"
  },
  {
    id: "prob86", topic: "prob", section: "B", diff: 4,
    q: "Three fair 6-sided dice are thrown. Find the probability that the sum of the three numbers thrown is 11.",
    opts: ["\\(\\dfrac{25}{216}\\)", "\\(\\dfrac{1}{8}\\)", "\\(\\dfrac{1}{9}\\)", "\\(\\dfrac{7}{54}\\)"],
    ans: 1,
    trick: "列出和為 11 的所有無序組合再計算排列數，或用對稱性（和為 10 與 11 皆有 27 種）。",
    explain: "三數之和為 11 的無序組合及排列數為：\\(\\{1,4,6\\}\\)（6）、\\(\\{1,5,5\\}\\)（3）、\\(\\{2,3,6\\}\\)（6）、\\(\\{2,4,5\\}\\)（6）、\\(\\{3,3,5\\}\\)（3）、\\(\\{3,4,4\\}\\)（3），共 \\(6+3+6+6+3+3 = 27\\) 種。概率為 \\(\\dfrac{27}{216} = \\dfrac{1}{8}\\)。"
  },
  {
    id: "prob87", topic: "prob", section: "B", diff: 4,
    q: "Four distinct letters are placed at random into 4 corresponding addressed envelopes, one letter per envelope. Find the probability that no letter is placed into its correct envelope.",
    opts: ["\\(\\dfrac{1}{4}\\)", "\\(\\dfrac{1}{3}\\)", "\\(\\dfrac{3}{8}\\)", "\\(\\dfrac{5}{12}\\)"],
    ans: 2,
    trick: "經典錯排問題（Derangement）：4 封信全部放錯的方法數為 \\(D_4 = 9\\)（記住 \\(D_1=0, D_2=1, D_3=2, D_4=9\\)）。",
    explain: "總放法為 \\(4! = 24\\) 種。用容斥原理求全錯放法數：\\(4! - C^4_1 3! + C^4_2 2! - C^4_3 1! + C^4_4 0! = 24 - 24 + 12 - 4 + 1 = 9\\)。故所求概率為 \\(\\dfrac{9}{24} = \\dfrac{3}{8}\\)。"
  },
  {
    id: "prob88", topic: "prob", section: "B", diff: 4,
    q: "Box 1 contains 3 red balls and 2 blue balls. Box 2 contains 2 red balls and 4 blue balls. One ball is transferred at random from Box 1 to Box 2, and then one ball is drawn at random from Box 2. If the ball drawn from Box 2 is red, find the probability that the transferred ball was red.",
    opts: ["\\(\\dfrac{3}{5}\\)", "\\(\\dfrac{9}{35}\\)", "\\(\\dfrac{4}{13}\\)", "\\(\\dfrac{9}{13}\\)"],
    ans: 3,
    trick: "兩步樹形圖 + 貝氏定理：轉移後 Box 2 共有 7 個球。",
    explain: "轉紅再抽紅的概率為 \\(\\dfrac{3}{5} \\times \\dfrac{3}{7} = \\dfrac{9}{35}\\)；轉藍再抽紅的概率為 \\(\\dfrac{2}{5} \\times \\dfrac{2}{7} = \\dfrac{4}{35}\\)。已知從 Box 2 抽出紅球時，所求條件概率為 \\(\\dfrac{9/35}{9/35 + 4/35} = \\dfrac{9}{13}\\)。"
  }
);
