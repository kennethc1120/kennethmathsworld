// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：統計學與離差的量度
DSE_MC_BANK.push(
  {
    id: "stats89", topic: "stats", section: "A", diff: 1,
    q: "Consider the following data: \\( 12, 15, 18, 15, 22, 15, 29, 18 \\). Find the median of the data.",
    opts: ["\\( 15 \\)", "\\( 16.5 \\)", "\\( 18 \\)", "\\( 17 \\)"],
    ans: 1,
    trick: "求中位數必先由小至大排列；共 8 個數，中位數為第 4 及第 5 個數的平均。",
    explain: "將數據由小至大排列：\\( 12, 15, 15, 15, 18, 18, 22, 29 \\)。中位數 \\( = \\dfrac{15 + 18}{2} = 16.5 \\)。答案：B。"
  },
  {
    id: "stats90", topic: "stats", section: "A", diff: 1,
    q: "A student obtains \\( 72 \\) marks in Paper 1 (weight \\( 20\\% \\)), \\( 85 \\) marks in Paper 2 (weight \\( 50\\% \\)) and \\( 76 \\) marks in Paper 3 (weight \\( 30\\% \\)). Find the weighted mean mark of the student.",
    opts: ["\\( 79.7 \\)", "\\( 77.7 \\)", "\\( 78.5 \\)", "\\( 80.2 \\)"],
    ans: 0,
    trick: "權重總和為 \\( 100\\% \\)，直接將各科分數乘以對應小數權重相加即可。",
    explain: "加權平均數 \\( = 72 \\times 20\\% + 85 \\times 50\\% + 76 \\times 30\\% = 14.4 + 42.5 + 22.8 = 79.7 \\)。答案：A。"
  },
  {
    id: "stats91", topic: "stats", section: "A", diff: 1,
    q: "The scores of \\( 12 \\) students in a test are shown in the stem-and-leaf diagram below:<br>Stem (tens) | Leaf (units)<br>4 | 2, 5, 8<br>5 | 1, 3, 6, 7, 9<br>6 | 0, 4, 6, 8<br>Find the inter-quartile range of the scores.",
    opts: ["\\( 11.5 \\)", "\\( 13 \\)", "\\( 26 \\)", "\\( 12.5 \\)"],
    ans: 3,
    trick: "12 個數據平分為前 6 後 6：\\( Q_1 \\) 為第 3、4 個平均，\\( Q_3 \\) 為第 9、10 個平均。",
    explain: "前半 6 個數據為 \\( 42, 45, 48, 51, 53, 56 \\)，故 \\( Q_1 = \\dfrac{48 + 51}{2} = 49.5 \\)。後半 6 個數據為 \\( 57, 59, 60, 64, 66, 68 \\)，故 \\( Q_3 = \\dfrac{60 + 64}{2} = 62 \\)。四分位數間距 \\( = 62 - 49.5 = 12.5 \\)。答案：D。"
  },
  {
    id: "stats92", topic: "stats", section: "A", diff: 1,
    q: "If the mean of the six numbers \\( 8, 11, 14, 19, 2x, 3x + 3 \\) is \\( 15 \\), find \\( x \\).",
    opts: ["\\( 5 \\)", "\\( 6 \\)", "\\( 7 \\)", "\\( 8 \\)"],
    ans: 2,
    trick: "六數總和 \\( = 6 \\times 15 = 90 \\)，列一次方程直接解 \\( x \\)。",
    explain: "\\( 8 + 11 + 14 + 19 + 2x + (3x + 3) = 6 \\times 15 \\Rightarrow 55 + 5x = 90 \\Rightarrow 5x = 35 \\Rightarrow x = 7 \\)。答案：C。"
  },
  {
    id: "stats93", topic: "stats", section: "A", diff: 1,
    q: "A box-and-whisker diagram shows the distribution of weights (in \\( \\text{kg} \\)) of a group of parcels: minimum \\( = 14 \\), lower quartile \\( = 21 \\), median \\( = 28 \\), upper quartile \\( = 37 \\) and maximum \\( = 52 \\). Find the difference between the range and the inter-quartile range of the weights.",
    opts: ["\\( 16\\text{ kg} \\)", "\\( 22\\text{ kg} \\)", "\\( 24\\text{ kg} \\)", "\\( 38\\text{ kg} \\)"],
    ans: 1,
    trick: "分佈域 \\( = \\text{最大} - \\text{最小} \\)，四分位數間距 \\( = Q_3 - Q_1 \\)，兩者相減即可。",
    explain: "分佈域 \\( = 52 - 14 = 38\\text{ kg} \\)；四分位數間距 \\( = 37 - 21 = 16\\text{ kg} \\)。兩者之差 \\( = 38 - 16 = 22\\text{ kg} \\)。答案：B。"
  },
  {
    id: "stats94", topic: "stats", section: "A", diff: 1,
    q: "Class A has \\( 24 \\) students with a mean height of \\( 165\\text{ cm} \\), while Class B has \\( 36 \\) students with a mean height of \\( 170\\text{ cm} \\). Find the mean height of all the students in the two classes.",
    opts: ["\\( 168\\text{ cm} \\)", "\\( 167.5\\text{ cm} \\)", "\\( 167\\text{ cm} \\)", "\\( 168.5\\text{ cm} \\)"],
    ans: 0,
    trick: "人數比為 \\( 24 : 36 = 2 : 3 \\)，切勿直接平均 \\( 165 \\) 和 \\( 170 \\)！用 \\( \\dfrac{2(165) + 3(170)}{5} \\) 秒算。",
    explain: "總平均身高 \\( = \\dfrac{24(165) + 36(170)}{24 + 36} = \\dfrac{2(165) + 3(170)}{5} = \\dfrac{840}{5} = 168\\text{ cm} \\)。答案：A。"
  },
  {
    id: "stats95", topic: "stats", section: "A", diff: 1,
    q: "Find the standard deviation of the five numbers \\( 4, 6, 8, 10, 12 \\).",
    opts: ["\\( 2 \\)", "\\( 8 \\)", "\\( \\sqrt{10} \\)", "\\( 2\\sqrt{2} \\)"],
    ans: 3,
    trick: "平均值為 \\( 8 \\)，離差為 \\( -4, -2, 0, 2, 4 \\)，平方平均後切記開平方（勿選方差 8）！",
    explain: "平均值 \\( \\bar{x} = 8 \\)。方差 \\( = \\dfrac{(-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2}{5} = \\dfrac{40}{5} = 8 \\)。故標準差 \\( = \\sqrt{8} = 2\\sqrt{2} \\)。答案：D。"
  },
  {
    id: "stats96", topic: "stats", section: "A", diff: 2,
    q: "The mean and the inter-quartile range of a set of numbers are \\( 20 \\) and \\( 12 \\) respectively. If each number in the set is multiplied by \\( -3 \\) and then \\( 10 \\) is added to the result, find the new mean and the new inter-quartile range.",
    opts: ["Mean \\( = -50 \\), IQR \\( = -36 \\)", "Mean \\( = -50 \\), IQR \\( = 46 \\)", "Mean \\( = -50 \\), IQR \\( = 36 \\)", "Mean \\( = 70 \\), IQR \\( = 36 \\)"],
    ans: 2,
    trick: "線性變換 \\( ax + b \\)：平均數受乘加影響；離差量度（IQR、分佈域、標準差）只乘以 \\( |a| \\) 且必為非負，不受 \\( +b \\) 影響！",
    explain: "新平均數 \\( = -3(20) + 10 = -50 \\)。新四分位數間距 \\( = |-3| \\times 12 = 36 \\)（加上 \\( 10 \\) 不影響離差，且離差不可為負）。答案：C。"
  },
  {
    id: "stats97", topic: "stats", section: "A", diff: 2,
    q: "Consider the following \\( 10 \\) integers: \\( 12, 13, 15, 16, 16, 18, 20, 22, m, n \\). If the unique mode of these \\( 10 \\) integers is \\( 18 \\) and the median is \\( 17 \\), find the mean of these \\( 10 \\) integers.",
    opts: ["\\( 16.5 \\)", "\\( 16.8 \\)", "\\( 17.0 \\)", "\\( 17.2 \\)"],
    ans: 1,
    trick: "\\( 16 \\) 已出現 2 次，故 \\( 18 \\) 要成為唯一眾數必須出現至少 3 次，即時鎖定 \\( m = n = 18 \\)！",
    explain: "由於 \\( 16 \\) 出現了 2 次而 \\( 18 \\) 僅出現 1 次，若 \\( 18 \\) 為唯一眾數，則必有 \\( m = n = 18 \\)。排序後為 \\( 12, 13, 15, 16, 16, 18, 18, 18, 20, 22 \\)，中位數 \\( = \\dfrac{16 + 18}{2} = 17 \\)（符合題意）。平均值 \\( = \\dfrac{168}{10} = 16.8 \\)。答案：B。"
  },
  {
    id: "stats98", topic: "stats", section: "A", diff: 2,
    q: "The ages of \\( 12 \\) club members are shown in the stem-and-leaf diagram below:<br>Stem (tens) | Leaf (units)<br>2 | \\( a \\), 4, 7<br>3 | 1, 3, 5, 8, 9<br>4 | 2, \\( b \\), 6, 8<br>If the range and the inter-quartile range of the ages are \\( 27 \\) and \\( 14.5 \\) respectively, find \\( a + b \\).",
    opts: ["\\( 6 \\)", "\\( 5 \\)", "\\( 7 \\)", "\\( 8 \\)"],
    ans: 0,
    trick: "先用分佈域 \\( 48 - (20 + a) = 27 \\) 秒求 \\( a \\)，再用 12 個數據的 \\( Q_1, Q_3 \\) 位置求 \\( b \\)。",
    explain: "由分佈域得 \\( 48 - (20 + a) = 27 \\Rightarrow a = 1 \\)。12 個數據中，\\( Q_1 = \\dfrac{27 + 31}{2} = 29 \\)，\\( Q_3 = \\dfrac{42 + (40 + b)}{2} = 41 + \\dfrac{b}{2} \\)。由 \\( Q_3 - Q_1 = 14.5 \\) 得 \\( 12 + \\dfrac{b}{2} = 14.5 \\Rightarrow b = 5 \\)。故 \\( a + b = 1 + 5 = 6 \\)。答案：A。"
  },
  {
    id: "stats99", topic: "stats", section: "A", diff: 2,
    q: "The distributions of test scores of Class X and Class Y are summarized by box-and-whisker diagrams as follows:<br>Class X: Min \\( = 32 \\), \\( Q_1 = 48 \\), Median \\( = 60 \\), \\( Q_3 = 74 \\), Max \\( = 90 \\).<br>Class Y: Min \\( = 35 \\), \\( Q_1 = 50 \\), Median \\( = 65 \\), \\( Q_3 = 72 \\), Max \\( = 95 \\).<br>Which of the following must be true?<br>I. The range of Class Y is greater than that of Class X.<br>II. The inter-quartile range of Class X is greater than that of Class Y.<br>III. The mean score of Class Y is greater than that of Class X.",
    opts: ["I only", "II only", "I, II and III", "I and II only"],
    ans: 3,
    trick: "DSE 必考金句：框線圖（箱形圖）絕對不能讀出平均數（mean）或眾數（mode）！",
    explain: "I：X 班分佈域 \\( = 90 - 32 = 58 \\)，Y 班分佈域 \\( = 95 - 35 = 60 > 58 \\)，正確。II：X 班四分位數間距 \\( = 74 - 48 = 26 \\)，Y 班 \\( = 72 - 50 = 22 < 26 \\)，正確。III：框線圖只顯示五數概括，無法確定兩班平均數的大小，故 III 未必正確。答案：D。"
  },
  {
    id: "stats100", topic: "stats", section: "A", diff: 2,
    q: "The number of books read by a group of students in a month is recorded as follows:<br>Number of books: \\( 1, 2, 3, 4, 5 \\)<br>Number of students: \\( 5, 8, k, 7, 4 \\)<br>If the median of the distribution is \\( 3 \\), find the least possible positive integer value of \\( k \\).",
    opts: ["\\( 1 \\)", "\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)"],
    ans: 2,
    trick: "比 3 小的有 \\( 5 + 8 = 13 \\) 人，比 3 大的有 \\( 7 + 4 = 11 \\) 人；要使中位數落在 3，須滿足 \\( 13 < \\text{中位位置} \\) 即 \\( 13 + k \\ge 11 + 1 \\) 且左邊人數少於右邊加 \\( k \\)，代入 \\( k = 1, 2, 3 \\) 驗證最穩！",
    explain: "總人數為 \\( 24 + k \\)。若 \\( k = 1 \\)，總數 25，第 13 個為 2（中位數 2）；若 \\( k = 2 \\)，總數 26，第 13 個為 2、第 14 個為 3（中位數 2.5）；若 \\( k = 3 \\)，總數 27，第 14 個為 3（中位數 3）。故最小正整數 \\( k = 3 \\)。答案：C。"
  },
  {
    id: "stats101", topic: "stats", section: "A", diff: 2,
    q: "In a Mathematics test, the mean score is \\( 68 \\). Peter gets \\( 80 \\) marks and his standard score is \\( 1.5 \\). If Mary gets \\( 52 \\) marks in the same test, find Mary's standard score.",
    opts: ["\\( -1.5 \\)", "\\( -2 \\)", "\\( 2 \\)", "\\( -2.5 \\)"],
    ans: 1,
    trick: "先用彼得的資料由 \\( z = \\dfrac{x - \\bar{x}}{\\sigma} \\) 求出標準差 \\( \\sigma = 8 \\)，再代瑪麗的分數。",
    explain: "由 \\( \\dfrac{80 - 68}{\\sigma} = 1.5 \\) 得 \\( \\sigma = \\dfrac{12}{1.5} = 8 \\)。故瑪麗的標準分 \\( = \\dfrac{52 - 68}{8} = \\dfrac{-16}{8} = -2 \\)。答案：B。"
  },
  {
    id: "stats102", topic: "stats", section: "A", diff: 2,
    q: "The standard deviation of the set of numbers \\( \\{x_1, x_2, \\ldots, x_n\\} \\) is \\( 5 \\). Find the variance of the set of numbers \\( \\{-2x_1 + 7, -2x_2 + 7, \\ldots, -2x_n + 7\\} \\).",
    opts: ["\\( 100 \\)", "\\( 10 \\)", "\\( 50 \\)", "\\( -100 \\)"],
    ans: 0,
    trick: "注意題目給「標準差」卻問「方差」：新標準差 \\( = |-2| \\times 5 = 10 \\)，新方差 \\( = 10^2 = 100 \\)！",
    explain: "新數據的標準差為 \\( |-2| \\times 5 = 10 \\)（加 \\( 7 \\) 不影響標準差）。因此新方差 \\( = 10^2 = 100 \\)。答案：A。"
  },
  {
    id: "stats103", topic: "stats", section: "A", diff: 3,
    q: "Consider the following \\( 8 \\) positive integers: \\( 5, 7, 9, 12, 14, 17, a, b \\), where \\( a \\le b \\). If the mean of these \\( 8 \\) integers is \\( 11 \\) and the median is \\( 10.5 \\), find the greatest possible value of \\( b \\).",
    opts: ["\\( 15 \\)", "\\( 20 \\)", "\\( 24 \\)", "\\( 23 \\)"],
    ans: 3,
    trick: "由平均值先定 \\( a + b = 24 \\)；要 \\( b \\) 最大則 \\( a \\) 須取最小正整數 \\( 1 \\)，並核對中位數是否仍為 \\( \\dfrac{9+12}{2} = 10.5 \\)！",
    explain: "8 個數的總和 \\( = 8 \\times 11 = 88 \\)，故 \\( a + b = 88 - (5 + 7 + 9 + 12 + 14 + 17) = 24 \\)。要使中位數為 \\( 10.5 = \\dfrac{9 + 12}{2} \\)，須有 \\( a \\le 9 \\) 及 \\( b \\ge 12 \\)。因 \\( a \\) 為正整數，當 \\( a = 1 \\) 時 \\( b \\) 達最大值 \\( 24 - 1 = 23 \\)（排序為 \\( 1, 5, 7, 9, 12, 14, 17, 23 \\)，中位數確為 \\( 10.5 \\)）。答案：D。"
  },
  {
    id: "stats104", topic: "stats", section: "A", diff: 3,
    q: "The mean of \\( 10 \\) numbers is \\( 24 \\). When two numbers \\( x \\) and \\( y \\) are removed, the mean of the remaining \\( 8 \\) numbers becomes \\( 21 \\). If \\( x - y = 6 \\), find the value of \\( x \\).",
    opts: ["\\( 33 \\)", "\\( 36 \\)", "\\( 39 \\)", "\\( 42 \\)"],
    ans: 2,
    trick: "被移除兩數之和 \\( = 10(24) - 8(21) = 72 \\)，與 \\( x - y = 6 \\) 相加除以 2 即得 \\( x \\)。",
    explain: "\\( x + y = 10 \\times 24 - 8 \\times 21 = 240 - 168 = 72 \\)。聯立 \\( x - y = 6 \\)，兩式相加得 \\( 2x = 78 \\Rightarrow x = 39 \\)。答案：C。"
  },
  {
    id: "stats105", topic: "stats", section: "A", diff: 3,
    q: "Consider a set of \\( 11 \\) distinct numbers. If both the smallest number and the largest number are removed from the set, which of the following must be true?<br>I. The mean remains unchanged.<br>II. The median remains unchanged.<br>III. The range decreases.",
    opts: ["I and II only", "II and III only", "I and III only", "I, II and III"],
    ans: 1,
    trick: "頭尾各刪 1 個數，正中間位置不變故中位數必不變；且題目強調「互異（distinct）」，新首尾必嚴格向內縮，分佈域必減！",
    explain: "I：反例 \\( \\{1, 2, 3, \\ldots, 10, 100\\} \\)，刪去 \\( 1 \\) 與 \\( 100 \\) 後平均數明顯下降，故 I 錯誤。II：從中位數兩側各刪去 1 個數據，原本的第 6 個數變成新數據的第 5 個數，中位數必不變，故 II 正確。III：因 11 個數互異，新最小值嚴格大於原最小值且新最大值嚴格小於原最大值，故分佈域必減少，III 正確。答案：B。"
  },
  {
    id: "stats106", topic: "stats", section: "A", diff: 3,
    q: "In an examination, the scores of Amy and Ben are \\( 62 \\) and \\( 86 \\) respectively, and their standard scores are \\( -1 \\) and \\( 2 \\) respectively. Find the mean score of the examination.",
    opts: ["\\( 70 \\)", "\\( 72 \\)", "\\( 74 \\)", "\\( 68 \\)"],
    ans: 0,
    trick: "分數差 \\( 86 - 62 = 24 \\) 對應標準分差 \\( 2 - (-1) = 3 \\)，故 \\( \\sigma = 8 \\)，即時求得平均分！",
    explain: "設平均分為 \\( \\mu \\)、標準差為 \\( \\sigma \\)，則 \\( 62 = \\mu - \\sigma \\) 及 \\( 86 = \\mu + 2\\sigma \\)。兩式相減得 \\( 3\\sigma = 24 \\Rightarrow \\sigma = 8 \\)，代回得 \\( \\mu = 62 + 8 = 70 \\)。答案：A。"
  },
  {
    id: "stats107", topic: "stats", section: "A", diff: 3,
    q: "Let \\( m \\), \\( r \\) and \\( v \\) be the mean, the range and the variance of a group of numbers \\( \\{x_1, x_2, \\ldots, x_{20}\\} \\) respectively, where \\( r > 0 \\). If each datum is multiplied by \\( -3 \\) and then \\( 10 \\) is added to it, find the new mean, the new range and the new variance respectively.",
    opts: ["\\( -3m + 10, -3r, -9v \\)", "\\( -3m + 10, 3r, 3v \\)", "\\( -3m + 10, 3r + 10, 9v \\)", "\\( -3m + 10, 3r, 9v \\)"],
    ans: 3,
    trick: "緊記倍數關係：平均數跟足 \\( -3m + 10 \\)，分佈域乘 \\( |-3| = 3 \\)，方差乘 \\( (-3)^2 = 9 \\)！",
    explain: "經變換 \\( y = -3x + 10 \\) 後：新平均數 \\( = -3m + 10 \\)；新分佈域 \\( = |-3|r = 3r \\)；新方差 \\( = (-3)^2 v = 9v \\)。答案：D。"
  },
  {
    id: "stats108", topic: "stats", section: "A", diff: 3,
    q: "The six integers \\( 4, a, b, c, d, 14 \\) are arranged in ascending order. If the mean is \\( 9 \\), the median is \\( 10 \\) and the unique mode is \\( 11 \\), find the value of \\( a \\).",
    opts: ["\\( 4 \\)", "\\( 6 \\)", "\\( 5 \\)", "\\( 7 \\)"],
    ans: 2,
    trick: "唯一眾數是 11 且中位數為 10，故 \\( b, c \\) 不可同為 11，必有 \\( c = d = 11 \\)！再由中位數求 \\( b \\)、平均數求 \\( a \\)。",
    explain: "因中位數 \\( \\dfrac{b + c}{2} = 10 \\) 且 11 為唯一眾數，在升序排列下必有 \\( c = d = 11 \\)（若 \\( b = c = 11 \\) 則中位數為 11，矛盾）。由 \\( \\dfrac{b + 11}{2} = 10 \\) 得 \\( b = 9 \\)。又總和 \\( = 6 \\times 9 = 54 \\)，故 \\( a = 54 - (4 + 9 + 11 + 11 + 14) = 5 \\)。答案：C。"
  },
  {
    id: "stats109", topic: "stats", section: "B", diff: 3,
    q: "Let \\( A \\) be a set of \\( 10 \\) numbers with mean \\( m \\) and positive standard deviation \\( s \\). A new set \\( B \\) is formed by inserting the number \\( m \\) into set \\( A \\). Which of the following must be true?<br>I. The mean of \\( B \\) is equal to \\( m \\).<br>II. The median of \\( B \\) is equal to the median of \\( A \\).<br>III. The standard deviation of \\( B \\) is less than \\( s \\).",
    opts: ["I only", "I and III only", "I and II only", "I, II and III"],
    ans: 1,
    trick: "DSE 必殺結論：加入「等於平均數」的數據，平均數不變、離差平方和分子不變但分母變大，故標準差必減小；中位數則未必不變！",
    explain: "I：新平均數 \\( = \\dfrac{10m + m}{11} = m \\)，正確。II：反例 \\( A = \\{0,0,0,0,0,10,10,10,10,20\\} \\)（平均數 6，中位數 5），加入 6 後中位數變為 6，故 II 錯誤。III：因 \\( (m - m)^2 = 0 \\)，新標準差為 \\( \\sqrt{\\dfrac{10s^2 + 0}{11}} = s\\sqrt{\\dfrac{10}{11}} < s \\)，正確。答案：B。"
  },
  {
    id: "stats110", topic: "stats", section: "B", diff: 3,
    q: "The mean and the standard deviation of \\( 8 \\) numbers are \\( 15 \\) and \\( 6 \\) respectively. If the number \\( 15 \\) is added to the group of numbers, find the standard deviation of the \\( 9 \\) numbers.",
    opts: ["\\( 4\\sqrt{2} \\)", "\\( 6 \\)", "\\( \\dfrac{16}{3} \\)", "\\( 3\\sqrt{2} \\)"],
    ans: 0,
    trick: "加入等於平均數的數據時，新標準差公式 \\( = s\\sqrt{\\dfrac{n}{n+1}} = 6\\sqrt{\\dfrac{8}{9}} = 4\\sqrt{2} \\) 秒殺！",
    explain: "原離差平方和 \\( = 8 \\times 6^2 = 288 \\)。加入 \\( 15 \\) 後平均數仍為 \\( 15 \\)，離差平方和不變。新方差 \\( = \\dfrac{288}{9} = 32 \\)，故新標準差 \\( = \\sqrt{32} = 4\\sqrt{2} \\)。答案：A。"
  },
  {
    id: "stats111", topic: "stats", section: "B", diff: 3,
    q: "Let \\( m_1 \\), \\( r_1 \\) and \\( v_1 \\) be the mean, the range and the variance of a group of numbers \\( \\{x_1, x_2, \\ldots, x_{50}\\} \\) respectively, where \\( v_1 > 0 \\). Let \\( m_2 \\), \\( r_2 \\) and \\( v_2 \\) be the mean, the range and the variance of the group of numbers \\( \\{x_1, x_2, \\ldots, x_{50}, m_1\\} \\) respectively. Which of the following must be true?<br>I. \\( m_1 = m_2 \\)<br>II. \\( r_1 = r_2 \\)<br>III. \\( v_1 > v_2 \\)",
    opts: ["I and II only", "I and III only", "II and III only", "I, II and III"],
    ans: 3,
    trick: "平均數 \\( m_1 \\) 必介乎原數據最小值與最大值之間，故加入 \\( m_1 \\) 不會改變分佈域，但會稀釋方差！",
    explain: "I：加入 \\( m_1 \\) 後平均數維持 \\( m_1 \\)，故 \\( m_1 = m_2 \\)，正確。II：因 \\( \\min \\le m_1 \\le \\max \\)，最大及最小值不變，故 \\( r_1 = r_2 \\)，正確。III：\\( v_2 = \\dfrac{50}{51}v_1 < v_1 \\)（因 \\( v_1 > 0 \\)），正確。答案：D。"
  },
  {
    id: "stats112", topic: "stats", section: "B", diff: 3,
    q: "Let \\( v_1 \\) be the variance of the four numbers \\( a - 3, a - 1, a + 1, a + 3 \\) and \\( v_2 \\) be the variance of the four numbers \\( b - 6, b - 2, b + 2, b + 6 \\), where \\( a \\) and \\( b \\) are real constants. Find \\( \\dfrac{v_2}{v_1} \\).",
    opts: ["\\( 2 \\)", "\\( \\sqrt{2} \\)", "\\( 4 \\)", "\\( 8 \\)"],
    ans: 2,
    trick: "平移常數 \\( a, b \\) 不影響方差！第二組離差是第一組的 2 倍，故方差必為 \\( 2^2 = 4 \\) 倍。",
    explain: "第一組的離差為 \\( -3, -1, 1, 3 \\)，\\( v_1 = \\dfrac{9 + 1 + 1 + 9}{4} = 5 \\)。第二組的離差為 \\( -6, -2, 2, 6 \\)，\\( v_2 = \\dfrac{36 + 4 + 4 + 36}{4} = 20 \\)。故 \\( \\dfrac{v_2}{v_1} = \\dfrac{20}{5} = 4 \\)。答案：C。"
  },
  {
    id: "stats113", topic: "stats", section: "B", diff: 3,
    q: "In a test, the mean score is \\( 50 \\) and the standard deviation is \\( 10 \\). A teacher adjusts every student's score \\( x \\) to a new score \\( y = 0.8x + 20 \\). Which of the following is/are true after the adjustment?<br>I. The mean score increases by \\( 10 \\).<br>II. The standard deviation decreases by \\( 20\\% \\).<br>III. The standard score of every student remains unchanged.",
    opts: ["I and II only", "I, II and III", "I and III only", "II and III only"],
    ans: 1,
    trick: "只要是正線性調分 \\( y = ax + b \\)（\\( a > 0 \\)），每個學生的標準分（\\( z \\)-score）必完全不變！",
    explain: "I：新平均分 \\( = 0.8(50) + 20 = 60 \\)，增加了 \\( 10 \\) 分，正確。II：新標準差 \\( = 0.8(10) = 8 \\)，減少了 \\( \\dfrac{10 - 8}{10} \\times 100\\% = 20\\% \\)，正確。III：對正數 \\( a = 0.8 \\)，新標準分 \\( = \\dfrac{(0.8x + 20) - (0.8\\mu + 20)}{0.8\\sigma} = \\dfrac{x - \\mu}{\\sigma} \\)，保持不變，正確。答案：B。"
  },
  {
    id: "stats114", topic: "stats", section: "B", diff: 3,
    q: "For a set of \\( 10 \\) numbers, the sum of the numbers is \\( 80 \\) and the sum of the squares of the numbers is \\( 730 \\). Find the standard deviation of the \\( 10 \\) numbers.",
    opts: ["\\( 3 \\)", "\\( 9 \\)", "\\( \\sqrt{73} \\)", "\\( \\sqrt{10} \\)"],
    ans: 0,
    trick: "速算公式：\\( \\sigma = \\sqrt{\\dfrac{\\sum x^2}{n} - \\bar{x}^2} \\)（緊記最後開平方！）。",
    explain: "平均數 \\( \\bar{x} = \\dfrac{80}{10} = 8 \\)。方差 \\( = \\dfrac{\\sum x^2}{n} - \\bar{x}^2 = \\dfrac{730}{10} - 8^2 = 73 - 64 = 9 \\)。故標準差 \\( = \\sqrt{9} = 3 \\)。答案：A。"
  },
  {
    id: "stats115", topic: "stats", section: "B", diff: 4,
    q: "Group A consists of \\( 10 \\) numbers with mean \\( 12 \\) and standard deviation \\( 3 \\). Group B consists of \\( 10 \\) numbers with mean \\( 16 \\) and standard deviation \\( 5 \\). Find the variance of the combined group of \\( 20 \\) numbers.",
    opts: ["\\( 16 \\)", "\\( 17 \\)", "\\( 19 \\)", "\\( 21 \\)"],
    ans: 3,
    trick: "5** 必考合併方差陷阱：切勿將兩組方差直接平均！必須先求各自 \\( \\sum x^2 = n(\\sigma^2 + \\bar{x}^2) \\) 再合併計算。",
    explain: "合併平均數 \\( \\bar{x} = \\dfrac{10(12) + 10(16)}{20} = 14 \\)。A 組 \\( \\sum x_A^2 = 10(3^2 + 12^2) = 1530 \\)；B 組 \\( \\sum x_B^2 = 10(5^2 + 16^2) = 2810 \\)。合併後總平方和 \\( = 4340 \\)，故合併方差 \\( = \\dfrac{4340}{20} - 14^2 = 217 - 196 = 21 \\)。答案：D。"
  },
  {
    id: "stats116", topic: "stats", section: "B", diff: 4,
    q: "Let \\( v_1 \\), \\( v_2 \\) and \\( v_3 \\) be the variances of the following three groups of numbers respectively:<br>Group 1: \\( \\{a, a + 2, a + 4, a + 6, a + 8\\} \\)<br>Group 2: \\( \\{a, a + 1, a + 4, a + 7, a + 8\\} \\)<br>Group 3: \\( \\{a, a + 3, a + 4, a + 5, a + 8\\} \\)<br>where \\( a \\) is a real number. Which of the following is true?",
    opts: ["\\( v_1 < v_2 < v_3 \\)", "\\( v_2 < v_1 < v_3 \\)", "\\( v_3 < v_1 < v_2 \\)", "\\( v_3 < v_2 < v_1 \\)"],
    ans: 2,
    trick: "DSE 壓軸題秒殺法：三組平均值皆為 \\( a + 4 \\)，只比較中間偏離 4 的距離（組 3 距離 1、組 1 距離 2、組 2 距離 3），越貼近平均數方差越小！",
    explain: "三組平均數皆為 \\( a + 4 \\)。各組離差分別為：組 1 \\( (-4, -2, 0, 2, 4) \\Rightarrow v_1 = \\dfrac{40}{5} = 8 \\)；組 2 \\( (-4, -3, 0, 3, 4) \\Rightarrow v_2 = \\dfrac{50}{5} = 10 \\)；組 3 \\( (-4, -1, 0, 1, 4) \\Rightarrow v_3 = \\dfrac{34}{5} = 6.8 \\)。故 \\( v_3 < v_1 < v_2 \\)。答案：C。"
  },
  {
    id: "stats117", topic: "stats", section: "B", diff: 4,
    q: "Consider a set of \\( 10 \\) numbers with mean \\( 50 \\) and standard deviation \\( 6 \\). Two numbers \\( 42 \\) and \\( 58 \\) are removed from the set. Find the variance of the remaining \\( 8 \\) numbers.",
    opts: ["\\( 36 \\)", "\\( 29 \\)", "\\( 28 \\)", "\\( 45 \\)"],
    ans: 1,
    trick: "因 \\( \\dfrac{42 + 58}{2} = 50 \\)，移除該對稱數對後平均數不變！直接從總離差平方和 \\( 10(6^2) \\) 減去兩者離差平方再除以 8。",
    explain: "因 \\( 42 + 58 = 100 = 2(50) \\)，餘下 8 個數的平均數仍為 \\( 50 \\)。原離差平方和 \\( = 10 \\times 6^2 = 360 \\)。移除的離差平方為 \\( (42 - 50)^2 + (58 - 50)^2 = 64 + 64 = 128 \\)。故餘下 8 個數的方差 \\( = \\dfrac{360 - 128}{8} = \\dfrac{232}{8} = 29 \\)。答案：B。"
  },
  {
    id: "stats118", topic: "stats", section: "B", diff: 4,
    q: "A set of \\( n \\) numbers has mean \\( m \\) and positive standard deviation \\( s \\). Two numbers \\( m - k \\) and \\( m + k \\) (where \\( k > 0 \\)) are added to the set. Under what condition does the standard deviation of the set strictly increase?",
    opts: ["\\( k > s \\)", "\\( k < s \\)", "\\( k > \\dfrac{s}{\\sqrt{2}} \\)", "\\( k > \\sqrt{2}s \\)"],
    ans: 0,
    trick: "直覺理解：新加入數據的離差平方（\\( k^2 \\)）大於原本平均的離差平方（\\( s^2 \\)），就會把整體標準差拉高！",
    explain: "加入 \\( m - k \\) 與 \\( m + k \\) 後，平均數維持 \\( m \\)，新方差為 \\( \\dfrac{ns^2 + (-k)^2 + k^2}{n + 2} = \\dfrac{ns^2 + 2k^2}{n + 2} \\)。要使標準差嚴格增加，須有 \\( \\dfrac{ns^2 + 2k^2}{n + 2} > s^2 \\Rightarrow ns^2 + 2k^2 > ns^2 + 2s^2 \\Rightarrow k^2 > s^2 \\)。因 \\( k, s > 0 \\)，故 \\( k > s \\)。答案：A。"
  },
  {
    id: "stats119", topic: "stats", section: "B", diff: 4,
    q: "In a competition, the raw scores of the participants are not all equal, and each participant's raw score \\( x \\) is transformed to a penalty score \\( y = 100 - 2x \\). Which of the following must be true?<br>I. If Amy has a higher standard score than Ben in raw scores, then Amy has a lower standard score than Ben in penalty scores.<br>II. The inter-quartile range of the penalty scores is twice that of the raw scores.<br>III. The variance of the penalty scores is twice that of the raw scores.",
    opts: ["I only", "II only", "I, II and III", "I and II only"],
    ans: 3,
    trick: "5** 負斜率標準分陷阱：當 \\( y = ax + b \\) 且 \\( a < 0 \\) 時，新標準分 \\( z_y = -z_x \\)（正負反轉！），而方差乘 \\( a^2 = 4 \\) 倍！",
    explain: "I：因 \\( y = -2x + 100 \\) 中 \\( -2 < 0 \\)，新標準分 \\( z_y = \\dfrac{(-2x + 100) - (-2\\mu + 100)}{|-2|\\sigma} = -\\dfrac{x - \\mu}{\\sigma} = -z_x \\)，故原本標準分較高者反變較低，I 正確。II：新四分位數間距 \\( = |-2|\\text{IQR}_x = 2\\text{IQR}_x \\)，正確。III：新方差 \\( = (-2)^2 \\text{Var}_x = 4\\text{Var}_x \\ne 2\\text{Var}_x \\)（因數據不全相等，\\( \\text{Var}_x > 0 \\)），故 III 錯誤。答案：D。"
  },
  {
    id: "stats120", topic: "stats", section: "B", diff: 4,
    q: "Five integers are arranged in ascending order. Their mean is \\( 10 \\), their median is \\( 11 \\), their unique mode is \\( 13 \\) and their range is \\( 9 \\). Find the variance of these five integers.",
    opts: ["\\( 10.4 \\)", "\\( 12.8 \\)", "\\( 11.2 \\)", "\\( 14.0 \\)"],
    ans: 2,
    trick: "逐一鎖定五數：第 3 個為 11、唯一眾數 13 逼出最後兩數皆為 13、分佈域 9 定首數為 4、平均數 10 定第 2 個為 9！",
    explain: "設五數依序為 \\( a \\le b \\le c \\le d \\le e \\)。中位數 \\( c = 11 \\)。因唯一眾數為 \\( 13 \\) 且 \\( c = 11 \\)，必有 \\( d = e = 13 \\)。由分佈域 \\( e - a = 9 \\) 得 \\( a = 4 \\)。由總和 \\( 5 \\times 10 = 50 \\) 得 \\( b = 50 - (4 + 11 + 13 + 13) = 9 \\)。五數為 \\( 4, 9, 11, 13, 13 \\)，離差為 \\( -6, -1, 1, 3, 3 \\)，故方差 \\( = \\dfrac{36 + 1 + 1 + 9 + 9}{5} = \\dfrac{56}{5} = 11.2 \\)。答案：C。"
  }
);
