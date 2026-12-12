// Kenneth Mathsland — DSE MC 擴充題庫第 2 批（+40 題，含 8 題 5** 魔王題）：統計學：箱形圖、標準差與標準分
DSE_MC_BANK.push(
  {
    id: "stats49", topic: "stats", section: "A", diff: 1,
    q: "Consider the data set: \\( 5, 8, 10, 12, 15, 18, 22, 26 \\). Find the inter-quartile range of the data.",
    opts: ["\\( 11 \\)", "\\( 13.5 \\)", "\\( 21 \\)", "\\( 10 \\)"],
    ans: 0,
    trick: "共 8 個數據，前半部 4 個求 \\( Q_1 \\)，後半部 4 個求 \\( Q_3 \\)，相減即得四分位數間距。",
    explain: "下四分位數 \\( Q_1 = \\dfrac{8 + 10}{2} = 9 \\)，上四分位數 \\( Q_3 = \\dfrac{18 + 22}{2} = 20 \\)，故 \\( \\text{IQR} = 20 - 9 = 11 \\)。"
  },
  {
    id: "stats50", topic: "stats", section: "A", diff: 1,
    q: "In a Mathematics test, the mean score is \\( 68 \\) and the standard deviation is \\( 8 \\). If Mary gets a score of \\( 80 \\), find her standard score.",
    opts: ["\\( 1.2 \\)", "\\( -1.5 \\)", "\\( 1.5 \\)", "\\( 2.0 \\)"],
    ans: 2,
    trick: "代標準分公式 \\( z = \\dfrac{x - \\bar{x}}{\\sigma} \\)，高於平均分故標準分為正。",
    explain: "\\( z = \\dfrac{80 - 68}{8} = \\dfrac{12}{8} = 1.5 \\)。"
  },
  {
    id: "stats51", topic: "stats", section: "A", diff: 1,
    q: "The mean and the standard deviation of the scores of a class in an English test are \\( 62 \\) and \\( 6 \\) respectively. If Tom's standard score is \\( -1.5 \\), find his test score.",
    opts: ["\\( 71 \\)", "\\( 53 \\)", "\\( 56 \\)", "\\( 60.5 \\)"],
    ans: 1,
    trick: "由 \\( x = \\bar{x} + z\\sigma \\)，負標準分代表分數低於平均分。",
    explain: "\\( x = 62 + (-1.5)(6) = 62 - 9 = 53 \\)。"
  },
  {
    id: "stats52", topic: "stats", section: "A", diff: 1,
    q: "Find the variance of the five numbers \\( 2, 4, 6, 8, 10 \\).",
    opts: ["\\( 2\\sqrt{2} \\)", "\\( 4 \\)", "\\( 10 \\)", "\\( 8 \\)"],
    ans: 3,
    trick: "看清題目求的是「方差」（標準差的平方），勿忘平方！",
    explain: "平均值為 \\( 6 \\)。方差 \\( = \\dfrac{(-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2}{5} = \\dfrac{40}{5} = 8 \\)。"
  },
  {
    id: "stats53", topic: "stats", section: "A", diff: 1,
    q: "The minimum value, lower quartile, median, upper quartile and maximum value of a distribution are \\( 12, 20, 28, 35 \\) and \\( 48 \\) respectively. Find the range and the inter-quartile range of the distribution.",
    opts: [
      "Range \\( = 36 \\), IQR \\( = 15 \\)",
      "Range \\( = 36 \\), IQR \\( = 28 \\)",
      "Range \\( = 28 \\), IQR \\( = 15 \\)",
      "Range \\( = 48 \\), IQR \\( = 15 \\)"
    ],
    ans: 0,
    trick: "分佈域 \\( = \\text{最大值} - \\text{最小值} \\)，四分位數間距 \\( = Q_3 - Q_1 \\)。",
    explain: "分佈域 \\( = 48 - 12 = 36 \\)；四分位數間距 \\( = 35 - 20 = 15 \\)。"
  },
  {
    id: "stats54", topic: "stats", section: "A", diff: 1,
    q: "If \\( 5 \\) is added to each datum of a data set, which of the following will remain unchanged?<br>I. Mean<br>II. Range<br>III. Standard deviation",
    opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
    ans: 2,
    trick: "全部數據同加一個常數只作平移：集中趨勢（如平均值）會加 \\( 5 \\)，離差量度（分佈域、IQR、標準差）全部不變！",
    explain: "同加 \\( 5 \\) 後，平均值增加 \\( 5 \\)（I 錯誤），而分佈域及標準差均維持不變（II、III 正確）。"
  },
  {
    id: "stats55", topic: "stats", section: "A", diff: 1,
    q: "The standard deviation of a set of numbers is \\( 4 \\). If each number is multiplied by \\( 3 \\), find the new variance.",
    opts: ["\\( 12 \\)", "\\( 144 \\)", "\\( 48 \\)", "\\( 36 \\)"],
    ans: 1,
    trick: "數據乘以 \\( 3 \\)，新標準差為 \\( 3 \\times 4 = 12 \\)，新方差再平方得 \\( 12^2 = 144 \\)。",
    explain: "新標準差 \\( = 3 \\times 4 = 12 \\)，故新方差 \\( = 12^2 = 144 \\)。"
  },
  {
    id: "stats56", topic: "stats", section: "A", diff: 1,
    q: "The mean weight of 12 boys is \\( 55\\text{ kg} \\) and the mean weight of 8 girls is \\( 45\\text{ kg} \\). Find the mean weight of all 20 students.",
    opts: ["\\( 50\\text{ kg} \\)", "\\( 52\\text{ kg} \\)", "\\( 49\\text{ kg} \\)", "\\( 51\\text{ kg} \\)"],
    ans: 3,
    trick: "加權平均：總重量除以總人數，切勿直接把 \\( 55 \\) 與 \\( 45 \\) 相加除以 \\( 2 \\)！",
    explain: "總平均重量 \\( = \\dfrac{12(55) + 8(45)}{12 + 8} = \\dfrac{660 + 360}{20} = 51\\text{ kg} \\)。"
  },
  {
    id: "stats57", topic: "stats", section: "A", diff: 1,
    q: "The heights of a group of students are normally distributed with a mean of \\( 165\\text{ cm} \\) and a standard deviation of \\( 5\\text{ cm} \\). Find the percentage of students whose heights lie between \\( 160\\text{ cm} \\) and \\( 170\\text{ cm} \\).",
    opts: ["\\( 68\\% \\)", "\\( 34\\% \\)", "\\( 95\\% \\)", "\\( 47.5\\% \\)"],
    ans: 0,
    trick: "牢記正態分佈 68–95–99.7 法則：\\( \\mu \\pm \\sigma \\) 涵蓋約 \\( 68\\% \\) 的數據。",
    explain: "\\( 160 = 165 - 5 = \\mu - \\sigma \\)，\\( 170 = 165 + 5 = \\mu + \\sigma \\)，故所佔百分比為 \\( 68\\% \\)。"
  },
  {
    id: "stats58", topic: "stats", section: "A", diff: 1,
    q: "The mean of the six numbers \\( 7, 11, 14, 18, 20, x \\) is \\( 15 \\). Find the median of these six numbers.",
    opts: ["\\( 14 \\)", "\\( 15 \\)", "\\( 16 \\)", "\\( 18 \\)"],
    ans: 2,
    trick: "先由總和 \\( 6 \\times 15 = 90 \\) 求出 \\( x = 20 \\)，再把 6 個數由小至大排列取中間兩數平均。",
    explain: "\\( 7 + 11 + 14 + 18 + 20 + x = 90 \\Rightarrow x = 20 \\)。排序後為 \\( 7, 11, 14, 18, 20, 20 \\)，中位數 \\( = \\dfrac{14 + 18}{2} = 16 \\)。"
  },
  {
    id: "stats59", topic: "stats", section: "A", diff: 2,
    q: "The mean, inter-quartile range and variance of a set of data are \\( 20 \\), \\( 12 \\) and \\( 9 \\) respectively. Each datum is multiplied by \\( -2 \\) and then \\( 5 \\) is added to the result. Find the new inter-quartile range and the new variance.",
    opts: [
      "IQR \\( = -24 \\), variance \\( = 36 \\)",
      "IQR \\( = 24 \\), variance \\( = 36 \\)",
      "IQR \\( = 29 \\), variance \\( = 18 \\)",
      "IQR \\( = 24 \\), variance \\( = 18 \\)"
    ],
    ans: 1,
    trick: "離差量度必為非負，且不受「加 \\( 5 \\)」影響：IQR 乘以 \\( |-2| = 2 \\)，方差乘以 \\( (-2)^2 = 4 \\)！",
    explain: "新 \\( \\text{IQR} = |-2| \\times 12 = 24 \\)；新方差 \\( = (-2)^2 \\times 9 = 36 \\)。"
  },
  {
    id: "stats60", topic: "stats", section: "A", diff: 2,
    q: "In a test, Peter scores \\( 78 \\) with a standard score of \\( 2 \\), and Susan scores \\( 54 \\) with a standard score of \\( -1 \\). Find the mean score of the test.",
    opts: ["\\( 66 \\)", "\\( 64 \\)", "\\( 60 \\)", "\\( 62 \\)"],
    ans: 3,
    trick: "兩人分數差除以標準分差即得標準差 \\( \\sigma = \\dfrac{78 - 54}{2 - (-1)} = 8 \\)！",
    explain: "\\( \\sigma = \\dfrac{78 - 54}{2 - (-1)} = 8 \\)，代回蘇珊的分數得 \\( \\mu = 54 - (-1)(8) = 62 \\)。"
  },
  {
    id: "stats61", topic: "stats", section: "A", diff: 2,
    q: "The weights of apples in a farm are normally distributed with a mean of \\( 200\\text{ g} \\) and a standard deviation of \\( 15\\text{ g} \\). Find the percentage of apples weighing between \\( 185\\text{ g} \\) and \\( 230\\text{ g} \\).",
    opts: ["\\( 81.5\\% \\)", "\\( 83.85\\% \\)", "\\( 68\\% \\)", "\\( 95\\% \\)"],
    ans: 0,
    trick: "拆成均值左右兩半：左邊 \\( 1\\sigma \\) 佔 \\( 34\\% \\)，右邊 \\( 2\\sigma \\) 佔 \\( 47.5\\% \\)，相加即可！",
    explain: "\\( 185 = \\mu - \\sigma \\)（佔 \\( \\dfrac{68\\%}{2} = 34\\% \\)），\\( 230 = \\mu + 2\\sigma \\)（佔 \\( \\dfrac{95\\%}{2} = 47.5\\% \\)），總計 \\( 34\\% + 47.5\\% = 81.5\\% \\)。"
  },
  {
    id: "stats62", topic: "stats", section: "A", diff: 2,
    q: "In an examination, the scores of all students are adjusted by multiplying each score by \\( 1.2 \\) and then adding \\( 5 \\). How does a student's standard score change?",
    opts: [
      "Increases by \\( 5 \\)",
      "Multiplied by \\( 1.2 \\)",
      "Remains unchanged",
      "Multiplied by \\( 1.2 \\) and then increased by \\( 5 \\)"
    ],
    ans: 2,
    trick: "只要所有分數經同一個「正倍數線性變換」\\( y = ax + b \\)（\\( a > 0 \\)），每人的標準分完全不變！",
    explain: "\\( z' = \\dfrac{(1.2x + 5) - (1.2\\bar{x} + 5)}{1.2\\sigma} = \\dfrac{x - \\bar{x}}{\\sigma} = z \\)，故標準分維持不變。"
  },
  {
    id: "stats63", topic: "stats", section: "A", diff: 2,
    q: "Consider the following integers: \\( 3, 4, 4, 6, 7, 9, 10, x, y \\). If the mean of these integers is \\( 6 \\), find their median.",
    opts: ["\\( 5 \\)", "\\( 6 \\)", "\\( 6.5 \\)", "\\( 7 \\)"],
    ans: 1,
    trick: "先算 \\( x + y = 11 \\)，因 \\( x, y \\) 為整數，必有一個 \\( \\le 5 \\) 而另一個 \\( \\ge 6 \\)，故 \\( 6 \\) 必排在第 5 位！",
    explain: "總和 \\( = 9 \\times 6 = 54 \\Rightarrow x + y = 54 - 43 = 11 \\)。因 \\( x, y \\) 為整數，其中一個 \\( \\le 5 \\)，另一個 \\( \\ge 6 \\)。原數列中有三個數小於 \\( 6 \\)、三個數大於 \\( 6 \\)，加入 \\( x, y \\) 後 \\( 6 \\) 必為第 5 個數，故中位數為 \\( 6 \\)。"
  },
  {
    id: "stats64", topic: "stats", section: "A", diff: 2,
    q: "The box-and-whisker diagrams of two classes A and B show the following test scores:<br>Class A: min \\( = 30 \\), \\( Q_1 = 45 \\), median \\( = 60 \\), \\( Q_3 = 75 \\), max \\( = 90 \\).<br>Class B: min \\( = 25 \\), \\( Q_1 = 50 \\), median \\( = 65 \\), \\( Q_3 = 72 \\), max \\( = 95 \\).<br>Which of the following is/are true?<br>I. The range of Class B is greater than that of Class A.<br>II. The inter-quartile range of Class B is greater than that of Class A.<br>III. At least \\( 50\\% \\) of students in Class B scored \\( 65 \\) or above.",
    opts: ["I only", "I and II only", "II and III only", "I and III only"],
    ans: 3,
    trick: "逐項計算分佈域與 IQR：B 班分佈域較大但盒身（IQR）較窄！",
    explain: "分佈域：A 為 \\( 60 \\)，B 為 \\( 70 \\)（I 正確）。IQR：A 為 \\( 30 \\)，B 為 \\( 22 \\)（II 錯誤）。B 班中位數為 \\( 65 \\)，至少 \\( 50\\% \\) 學生達 \\( 65 \\) 分或以上（III 正確）。"
  },
  {
    id: "stats65", topic: "stats", section: "A", diff: 2,
    q: "A set of 10 numbers has a mean of \\( 25 \\) and a standard deviation of \\( 4 \\). If the number \\( 25 \\) is added to the set, which of the following is true?",
    opts: [
      "The mean remains unchanged and the standard deviation decreases.",
      "Both the mean and the standard deviation remain unchanged.",
      "The mean increases and the standard deviation decreases.",
      "The mean remains unchanged and the standard deviation increases."
    ],
    ans: 0,
    trick: "加入一個等於平均值的數據，總離差平方和不變但項數變大，故數據更集中、標準差必然減少。",
    explain: "加入 \\( 25 \\) 後平均值仍為 \\( 25 \\)；新方差 \\( = \\dfrac{10(4^2) + 0}{11} = \\dfrac{160}{11} < 16 \\)，故標準差減少。"
  },
  {
    id: "stats66", topic: "stats", section: "A", diff: 2,
    q: "The table below shows the distribution of the numbers of siblings of 16 students:<br>Number of siblings: \\( 0, 1, 2, 3, 4 \\)<br>Frequency: \\( 1, 4, 6, 4, 1 \\)<br>Find the standard deviation of the distribution.",
    opts: ["\\( 2 \\)", "\\( \\sqrt{2} \\)", "\\( 1 \\)", "\\( 1.5 \\)"],
    ans: 2,
    trick: "頻數左右對稱，平均值顯然為 \\( 2 \\)，直接計算加權離差平方和再除以 16。",
    explain: "平均值為 \\( 2 \\)。方差 \\( = \\dfrac{1(-2)^2 + 4(-1)^2 + 6(0)^2 + 4(1)^2 + 1(2)^2}{16} = \\dfrac{16}{16} = 1 \\)，故標準差 \\( = \\sqrt{1} = 1 \\)。"
  },
  {
    id: "stats67", topic: "stats", section: "A", diff: 2,
    q: "In a school examination, the mean and standard deviation of Chinese are \\( 64 \\) and \\( 8 \\) respectively, while those of English are \\( 70 \\) and \\( 10 \\) respectively. John scores \\( 76 \\) in Chinese and \\( 82 \\) in English. In which subject does John perform relatively better, and what is the difference in his standard scores?",
    opts: [
      "English, difference \\( = 0.3 \\)",
      "Chinese, difference \\( = 0.3 \\)",
      "Chinese, difference \\( = 0.2 \\)",
      "Same performance in both subjects"
    ],
    ans: 1,
    trick: "雖然兩科皆高於平均分 12 分，但標準差較小的科目標準分較高！",
    explain: "中文標準分 \\( = \\dfrac{76 - 64}{8} = 1.5 \\)；英文標準分 \\( = \\dfrac{82 - 70}{10} = 1.2 \\)。中文表現較佳，相差 \\( 1.5 - 1.2 = 0.3 \\)。"
  },
  {
    id: "stats68", topic: "stats", section: "A", diff: 2,
    q: "The test scores of 400 students are normally distributed with a mean of \\( 65 \\) and a standard deviation of \\( 7 \\). Estimate the number of students who score more than \\( 79 \\).",
    opts: ["\\( 20 \\)", "\\( 64 \\)", "\\( 100 \\)", "\\( 10 \\)"],
    ans: 3,
    trick: "\\( 79 = \\mu + 2\\sigma \\)，高於 \\( \\mu + 2\\sigma \\) 只佔右尾的 \\( \\dfrac{100\\% - 95\\%}{2} = 2.5\\% \\)（切勿忘記除以 2）。",
    explain: "\\( 79 = 65 + 2(7) \\)，分數高於 \\( 79 \\) 的比例為 \\( \\dfrac{5\\%}{2} = 2.5\\% \\)，人數 \\( = 400 \\times 2.5\\% = 10 \\)。"
  },
  {
    id: "stats69", topic: "stats", section: "A", diff: 2,
    q: "The ages of 9 members in a club are arranged in ascending order as \\( 18, 20, 22, 25, 27, 30, 32, a, 40 \\). If the inter-quartile range of the ages is \\( 14 \\), find \\( a \\).",
    opts: ["\\( 38 \\)", "\\( 36 \\)", "\\( 35 \\)", "\\( 37 \\)"],
    ans: 0,
    trick: "9 個數去掉第 5 個中位數 \\( 27 \\) 後，前後各 4 個數求 \\( Q_1 \\) 及 \\( Q_3 \\)。",
    explain: "\\( Q_1 = \\dfrac{20 + 22}{2} = 21 \\)，\\( Q_3 = \\dfrac{32 + a}{2} \\)。由 \\( Q_3 - 21 = 14 \\Rightarrow \\dfrac{32 + a}{2} = 35 \\Rightarrow a = 38 \\)。"
  },
  {
    id: "stats70", topic: "stats", section: "A", diff: 2,
    q: "Consider the data set \\( 10, 12, 15, 18, 20, 25 \\). If the smallest datum \\( 10 \\) and the largest datum \\( 25 \\) are removed, which of the following will remain unchanged?",
    opts: ["Mean", "Range", "Median", "Standard deviation"],
    ans: 2,
    trick: "同時刪去最大與最小各一個數，排在最中間的數據位置不變，故中位數必保持不變！",
    explain: "原中位數為 \\( \\dfrac{15+18}{2} = 16.5 \\)，刪去 \\( 10 \\) 及 \\( 25 \\) 後餘下 \\( 12, 15, 18, 20 \\)，中位數仍為 \\( 16.5 \\)；平均值、分佈域與標準差均改變。"
  },
  {
    id: "stats71", topic: "stats", section: "B", diff: 3,
    q: "Let \\( v_1 \\) be the variance of the group of numbers \\( \\{x_1, x_2, x_3, x_4, x_5\\} \\) and \\( v_2 \\) be the variance of the group of numbers \\( \\{3x_1 - 7, 3x_2 - 7, 3x_3 - 7, 3x_4 - 7, 3x_5 - 7\\} \\). Find \\( \\dfrac{v_2}{v_1} \\) (given \\( v_1 > 0 \\)).",
    opts: ["\\( 3 \\)", "\\( 9 \\)", "\\( 2 \\)", "\\( 6 \\)"],
    ans: 1,
    trick: "線性變換 \\( y = ax + b \\) 下，新方差 \\( = a^2 \\times \\) 原方差，與常數 \\( b \\) 無關！",
    explain: "\\( v_2 = 3^2 v_1 = 9v_1 \\)，故 \\( \\dfrac{v_2}{v_1} = 9 \\)。"
  },
  {
    id: "stats72", topic: "stats", section: "B", diff: 3,
    q: "Let \\( m_1, r_1 \\) and \\( v_1 \\) be the mean, the range and the variance of a group of numbers \\( \\{x_1, x_2, x_3, x_4\\} \\) respectively. If \\( m_2, r_2 \\) and \\( v_2 \\) are the mean, the range and the variance of \\( \\{x_1, x_2, x_3, x_4, m_1\\} \\) respectively, which of the following must be true (assuming not all \\( x_i \\) are equal)?<br>I. \\( m_1 = m_2 \\)<br>II. \\( r_1 = r_2 \\)<br>III. \\( v_1 > v_2 \\)",
    opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
    ans: 3,
    trick: "加入原平均值 \\( m_1 \\)：平均值與分佈域不變，而 \\( v_2 = \\dfrac{4}{5}v_1 < v_1 \\)。",
    explain: "因 \\( \\min \\le m_1 \\le \\max \\)，加入 \\( m_1 \\) 後平均值與分佈域皆不變（I、II 正確）；且 \\( v_2 = \\dfrac{4v_1 + 0}{5} = \\dfrac{4}{5}v_1 < v_1 \\)（因 \\( v_1 > 0 \\)，III 正確）。"
  },
  {
    id: "stats73", topic: "stats", section: "B", diff: 3,
    q: "The mean and the variance of the five numbers \\( 4, 6, 8, a, b \\) are \\( 6 \\) and \\( 4 \\) respectively. Find \\( ab \\).",
    opts: ["\\( 30 \\)", "\\( 24 \\)", "\\( 32 \\)", "\\( 36 \\)"],
    ans: 0,
    trick: "由均值先得 \\( a + b = 12 \\)，設 \\( a = 6 + u,\\ b = 6 - u \\) 代入方差方程，瞬間求得 \\( u^2 = 6 \\)！",
    explain: "由平均值得 \\( a + b = 12 \\)，設 \\( a = 6 + u,\\ b = 6 - u \\)。由方差得 \\( \\dfrac{(-2)^2 + 0^2 + 2^2 + u^2 + (-u)^2}{5} = 4 \\Rightarrow 8 + 2u^2 = 20 \\Rightarrow u^2 = 6 \\)。故 \\( ab = 36 - u^2 = 30 \\)。"
  },
  {
    id: "stats74", topic: "stats", section: "B", diff: 3,
    q: "In a test, the scores are normally distributed with a mean of \\( 60 \\). If \\( 16\\% \\) of the students score more than \\( 72 \\), find the standard deviation of the scores.",
    opts: ["\\( 6 \\)", "\\( 8 \\)", "\\( 12 \\)", "\\( 24 \\)"],
    ans: 2,
    trick: "記住正態分佈右尾 \\( 16\\% \\) 正好對應 \\( \\mu + 1\\sigma \\)（因為 \\( \\dfrac{100\\% - 68\\%}{2} = 16\\% \\)）！",
    explain: "因高於 \\( \\mu + \\sigma \\) 佔 \\( 16\\% \\)，故 \\( 60 + \\sigma = 72 \\Rightarrow \\sigma = 12 \\)。"
  },
  {
    id: "stats75", topic: "stats", section: "B", diff: 3,
    q: "In a test, the difference between the scores of Ann and Ben is \\( 18 \\), and the difference between their standard scores is \\( 1.5 \\). Find the variance of the test scores.",
    opts: ["\\( 12 \\)", "\\( 144 \\)", "\\( 27 \\)", "\\( 324 \\)"],
    ans: 1,
    trick: "兩分之差除以標準分之差等於標準差 \\( \\sigma \\)，最後看清題目問的是「方差」要平方！",
    explain: "\\( \\sigma = \\dfrac{18}{1.5} = 12 \\)，故方差 \\( = \\sigma^2 = 144 \\)。"
  },
  {
    id: "stats76", topic: "stats", section: "B", diff: 3,
    q: "Let \\( s_1 \\) be the standard deviation of \\( \\{k-4, k-1, k, k+1, k+4\\} \\) and \\( s_2 \\) be the standard deviation of \\( \\{k-3, k-2, k, k+2, k+3\\} \\), where \\( k \\) is a real number. Find \\( s_1^2 - s_2^2 \\).",
    opts: ["\\( 0.8 \\)", "\\( 1.2 \\)", "\\( 8 \\)", "\\( 1.6 \\)"],
    ans: 3,
    trick: "兩組數據的平均值均為 \\( k \\)，直接消去 \\( k \\)（視作 \\( k = 0 \\)）算方差之差最快！",
    explain: "\\( s_1^2 = \\dfrac{16 + 1 + 0 + 1 + 16}{5} = 6.8 \\)，\\( s_2^2 = \\dfrac{9 + 4 + 0 + 4 + 9}{5} = 5.2 \\)，故 \\( s_1^2 - s_2^2 = 1.6 \\)。"
  },
  {
    id: "stats77", topic: "stats", section: "B", diff: 3,
    q: "Consider an arithmetic sequence of 7 terms with common difference \\( d > 0 \\). If the standard deviation of these 7 terms is \\( 6 \\), find \\( d \\).",
    opts: ["\\( 3 \\)", "\\( 2 \\)", "\\( 6 \\)", "\\( 9 \\)"],
    ans: 0,
    trick: "等差數列的標準差與首項無關，設中項為 \\( 0 \\)，七項即為 \\( \\pm 3d, \\pm 2d, \\pm d, 0 \\)。",
    explain: "方差 \\( = \\dfrac{2(9d^2 + 4d^2 + d^2)}{7} = 4d^2 \\)，故標準差 \\( = 2d = 6 \\Rightarrow d = 3 \\)。"
  },
  {
    id: "stats78", topic: "stats", section: "B", diff: 3,
    q: "The mean of 5 numbers is \\( 10 \\) and their variance is \\( 16 \\). One of the numbers is wrongly recorded as \\( 14 \\) instead of \\( 9 \\). Find the correct variance of the 5 numbers.",
    opts: ["\\( 11 \\)", "\\( 15 \\)", "\\( 12 \\)", "\\( 14 \\)"],
    ans: 2,
    trick: "用 \\( \\sum x^2 = n(\\sigma^2 + \\bar{x}^2) \\) 算出原平方和，減去錯數平方、加上正數平方再算新方差！",
    explain: "正確平均值 \\( = \\dfrac{50 - 14 + 9}{5} = 9 \\)。原 \\( \\sum x^2 = 5(16 + 10^2) = 580 \\)，正確 \\( \\sum x^2 = 580 - 14^2 + 9^2 = 465 \\)。正確方差 \\( = \\dfrac{465}{5} - 9^2 = 93 - 81 = 12 \\)。"
  },
  {
    id: "stats79", topic: "stats", section: "B", diff: 3,
    q: "The box-and-whisker diagram of the scores of 80 students in a quiz has lower quartile \\( 42 \\), median \\( 58 \\) and upper quartile \\( 74 \\). Which of the following statements MUST be true?<br>I. The mean score is \\( 58 \\).<br>II. The inter-quartile range is \\( 32 \\).<br>III. At least 20 students scored \\( 74 \\) or above.",
    opts: ["II only", "II and III only", "I and II only", "I, II and III"],
    ans: 1,
    trick: "箱形圖永遠讀不出平均值（即使箱身對稱，極端值仍可拉偏均值）！",
    explain: "箱形圖無法確定平均值（I 錯誤）；\\( \\text{IQR} = 74 - 42 = 32 \\)（II 正確）；上四分位數以上至少佔 \\( 25\\% \\)，即至少 \\( 80 \\times 25\\% = 20 \\) 人（III 正確）。"
  },
  {
    id: "stats80", topic: "stats", section: "B", diff: 3,
    q: "Every datum in a data set is transformed by \\( y = 100 - 2x \\). If the standard score of a datum \\( x_0 \\) in the original data set is \\( 1.8 \\), find the standard score of the corresponding datum \\( y_0 \\) in the transformed data set.",
    opts: ["\\( 1.8 \\)", "\\( -3.6 \\)", "\\( 96.4 \\)", "\\( -1.8 \\)"],
    ans: 3,
    trick: "DSE 陷阱！乘以「負數」會令數據高低排名倒轉，標準分會變相反數！",
    explain: "\\( \\bar{y} = 100 - 2\\bar{x} \\) 且 \\( \\sigma_y = |-2|\\sigma_x = 2\\sigma_x \\)，故 \\( z_y = \\dfrac{(100 - 2x_0) - (100 - 2\\bar{x})}{2\\sigma_x} = -\\dfrac{x_0 - \\bar{x}}{\\sigma_x} = -1.8 \\)。"
  },
  {
    id: "stats81", topic: "stats", section: "B", diff: 4,
    q: "Group A consists of 10 numbers with a mean of \\( 20 \\) and a variance of \\( 9 \\). Group B consists of 10 numbers with a mean of \\( 26 \\) and a variance of \\( 15 \\). Find the variance of the combined group of 20 numbers.",
    opts: ["\\( 21 \\)", "\\( 12 \\)", "\\( 18 \\)", "\\( 24 \\)"],
    ans: 0,
    trick: "5** 合併方差必殺技：兩組人數相同時，合併方差 \\( = \\dfrac{v_A + v_B}{2} + \\dfrac{(\\bar{x}_A - \\bar{x}_B)^2}{4} \\)（切勿漏加組間均值差項）！",
    explain: "合併均值 \\( = 23 \\)。\\( \\sum x_A^2 = 10(9 + 400) = 4090 \\)，\\( \\sum x_B^2 = 10(15 + 676) = 6910 \\)。合併方差 \\( = \\dfrac{4090 + 6910}{20} - 23^2 = 550 - 529 = 21 \\)。"
  },
  {
    id: "stats82", topic: "stats", section: "B", diff: 4,
    q: "Class 6A has 20 students with a mean score of \\( 70 \\) and a standard deviation of \\( 4 \\). Class 6B has 30 students with a mean score of \\( 80 \\) and a standard deviation of \\( 6 \\). Find the variance of the scores of all 50 students.",
    opts: ["\\( 28 \\)", "\\( 48 \\)", "\\( 52 \\)", "\\( 50 \\)"],
    ans: 2,
    trick: "用平行軸分解式最免爆位：合併方差 \\( = \\dfrac{n_1[\\sigma_1^2 + (\\bar{x}_1 - \\bar{x})^2] + n_2[\\sigma_2^2 + (\\bar{x}_2 - \\bar{x})^2]}{n_1 + n_2} \\)！",
    explain: "合併均值 \\( \\bar{x} = \\dfrac{20(70) + 30(80)}{50} = 76 \\)。合併方差 \\( = \\dfrac{20[4^2 + (-6)^2] + 30[6^2 + 4^2]}{50} = \\dfrac{20(52) + 30(52)}{50} = 52 \\)。"
  },
  {
    id: "stats83", topic: "stats", section: "B", diff: 4,
    q: "A set of 8 numbers has a mean of \\( 30 \\) and a standard deviation of \\( 5 \\). Two numbers \\( 30 - k \\) and \\( 30 + k \\) (where \\( k > 0 \\)) are added to the set. If the standard deviation of the 10 numbers is greater than \\( 5 \\), find the range of values of \\( k \\).",
    opts: ["\\( k > 2.5 \\)", "\\( k > 5 \\)", "\\( k > 5\\sqrt{2} \\)", "\\( k > 25 \\)"],
    ans: 1,
    trick: "新加入一對對稱數據 \\( 30 \\pm k \\) 本身的標準差就是 \\( k \\)，要拉高總標準差只需 \\( k > 5 \\)！",
    explain: "均值仍為 \\( 30 \\)。新方差 \\( = \\dfrac{8(5^2) + (-k)^2 + k^2}{10} > 5^2 \\Rightarrow 200 + 2k^2 > 250 \\Rightarrow k^2 > 25 \\Rightarrow k > 5 \\)。"
  },
  {
    id: "stats84", topic: "stats", section: "B", diff: 4,
    q: "Consider the data set \\( S_1 = \\{a, b, c, d\\} \\) with mean \\( m \\) and standard deviation \\( \\sigma > 0 \\). Let \\( S_2 = \\{a, b, c, d, m - 2\\sigma, m + 2\\sigma\\} \\). Find the ratio of the standard deviation of \\( S_2 \\) to the standard deviation of \\( S_1 \\).",
    opts: ["\\( 2 \\)", "\\( \\dfrac{\\sqrt{6}}{2} \\)", "\\( \\dfrac{3}{2} \\)", "\\( \\sqrt{2} \\)"],
    ans: 3,
    trick: "\\( S_2 \\) 均值不變，離差平方和由 \\( 4\\sigma^2 \\) 增至 \\( 4\\sigma^2 + 4\\sigma^2 + 4\\sigma^2 = 12\\sigma^2 \\)，再除以 6 開方！",
    explain: "\\( S_2 \\) 的均值仍為 \\( m \\)，方差 \\( = \\dfrac{4\\sigma^2 + (-2\\sigma)^2 + (2\\sigma)^2}{6} = \\dfrac{12\\sigma^2}{6} = 2\\sigma^2 \\)，故標準差之比為 \\( \\sqrt{2} \\)。"
  },
  {
    id: "stats85", topic: "stats", section: "B", diff: 4,
    q: "Four real numbers \\( x_1, x_2, x_3, x_4 \\) all lie in the interval \\( [0, 10] \\). Find the greatest possible value of the standard deviation of these four numbers.",
    opts: ["\\( 5 \\)", "\\( 10 \\)", "\\( 2.5 \\)", "\\( 5\\sqrt{2} \\)"],
    ans: 0,
    trick: "數據越分散標準差越大：各放一半在區間兩端點 \\( \\{0, 0, 10, 10\\} \\) 時標準差最大，為區間長度的一半！",
    explain: "當四數取 \\( 0, 0, 10, 10 \\) 時最為分散，均值為 \\( 5 \\)，每個數據離差均為 \\( \\pm 5 \\)，故最大標準差為 \\( 5 \\)。"
  },
  {
    id: "stats86", topic: "stats", section: "B", diff: 4,
    q: "The scores of a large group of candidates in an examination are normally distributed. It is known that \\( 16\\% \\) of the candidates score below \\( 48 \\) and \\( 2.5\\% \\) of the candidates score above \\( 84 \\). Find the standard deviation of the scores.",
    opts: ["\\( 9 \\)", "\\( 10 \\)", "\\( 12 \\)", "\\( 18 \\)"],
    ans: 2,
    trick: "左尾 \\( 16\\% \\) 對應 \\( \\mu - \\sigma \\)，右尾 \\( 2.5\\% \\) 對應 \\( \\mu + 2\\sigma \\)，兩者相差 \\( 3\\sigma \\)！",
    explain: "由正態分佈性質，\\( \\mu - \\sigma = 48 \\) 且 \\( \\mu + 2\\sigma = 84 \\)。兩式相減得 \\( 3\\sigma = 36 \\Rightarrow \\sigma = 12 \\)。"
  },
  {
    id: "stats87", topic: "stats", section: "B", diff: 4,
    q: "Let \\( A \\) and \\( B \\) be two sets of data, each having 5 numbers. Suppose both sets have the same mean \\( 10 \\), while the variance of \\( A \\) is \\( 4 \\) and the variance of \\( B \\) is \\( 16 \\). Which of the following must be true about the combined set of 10 numbers?<br>I. The mean is \\( 10 \\).<br>II. The variance is \\( 10 \\).<br>III. The standard deviation is \\( 3 \\).",
    opts: ["I only", "I and II only", "I and III only", "I, II and III"],
    ans: 1,
    trick: "同均值合併時，可把「方差」直接加權平均，但絕不可把「標準差」直接平均！",
    explain: "合併均值為 \\( 10 \\)（I 正確）；合併方差 \\( = \\dfrac{5(4) + 5(16)}{10} = 10 \\)（II 正確）；合併標準差為 \\( \\sqrt{10} \\ne 3 \\)（III 錯誤）。"
  },
  {
    id: "stats88", topic: "stats", section: "B", diff: 4,
    q: "The mean and the standard deviation of 6 numbers are \\( 12 \\) and \\( 5 \\) respectively. If the number \\( 22 \\) is removed from the set, find the variance of the remaining 5 numbers.",
    opts: ["\\( 5 \\)", "\\( 10 \\)", "\\( 4 \\)", "\\( 6 \\)"],
    ans: 3,
    trick: "先算原總和 \\( 72 \\) 及原平方和 \\( 6(5^2 + 12^2) = 1014 \\)，各減去 \\( 22 \\) 與 \\( 22^2 \\) 即得新均值與新方差！",
    explain: "新均值 \\( = \\dfrac{72 - 22}{5} = 10 \\)。原 \\( \\sum x^2 = 6(25 + 144) = 1014 \\)，新 \\( \\sum x^2 = 1014 - 484 = 530 \\)。新方差 \\( = \\dfrac{530}{5} - 10^2 = 106 - 100 = 6 \\)。"
  }
);
