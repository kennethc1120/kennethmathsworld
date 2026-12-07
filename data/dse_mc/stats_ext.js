// Kenneth Mathsland — DSE MC 擴充題庫（+32 題，含 6 題 5** 魔王題）：統計學（箱形圖／標準差）
DSE_MC_BANK.push(
    {
        id: "stats17", topic: "stats", section: "A", diff: 1,
        q: "Consider the following data:<br>\\( 14,\\ 17,\\ 19,\\ 22,\\ 25,\\ 28,\\ x \\)<br>If the mean of the data is \\( 20 \\), find the median of the data.",
        opts: ["\\( 15 \\)", "\\( 20 \\)", "\\( 19 \\)", "\\( 22 \\)"],
        ans: 2,
        trick: "先用平均數求出 \\( x = 20 \\times 7 - 125 = 15 \\)，必須先由小至大排列才找中位數！",
        explain: "七個數據的總和為 \\( 20 \\times 7 = 140 \\)。<br>\\( x = 140 - (14 + 17 + 19 + 22 + 25 + 28) = 140 - 125 = 15 \\)。<br>把數據由小至大排列：\\( 14,\\ 15,\\ 17,\\ 19,\\ 22,\\ 25,\\ 28 \\)。<br>中位數為第 4 個數據，即 \\( 19 \\)。"
    },
    {
        id: "stats18", topic: "stats", section: "A", diff: 1,
        q: "The pie chart below shows the distribution of the numbers of books read by a group of students in a month.<br><svg viewBox='0 0 380 200' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin:8px 0;'><circle cx='110' cy='100' r='75' fill='none' stroke='#56ccf2' stroke-width='1.5'/><path d='M110,100 L110,25 A75,75 0 0,1 185,100 Z' fill='rgba(86,204,242,0.32)' stroke='#56ccf2' stroke-width='1.5'/><path d='M110,100 L185,100 A75,75 0 0,1 72.5,164.95 Z' fill='rgba(255,209,102,0.32)' stroke='#ffd166' stroke-width='1.5'/><path d='M110,100 L72.5,164.95 A75,75 0 0,1 56.97,46.97 Z' fill='rgba(78,204,163,0.32)' stroke='#4ecca3' stroke-width='1.5'/><path d='M110,100 L56.97,46.97 A75,75 0 0,1 110,25 Z' fill='rgba(255,107,157,0.32)' stroke='#ff6b9d' stroke-width='1.5'/><text x='136' y='74' fill='#e2e8f0' font-size='12' font-weight='bold'>90°</text><text x='115' y='142' fill='#ffd166' font-size='12' font-weight='bold'>120°</text><text x='48' y='112' fill='#4ecca3' font-size='12' font-weight='bold'>105°</text><text x='78' y='52' fill='#ff6b9d' font-size='12' font-weight='bold'>45°</text><rect x='215' y='44' width='12' height='12' fill='rgba(255,107,157,0.6)' stroke='#ff6b9d'/><text x='234' y='55' fill='#e2e8f0' font-size='12'>0 books (45°)</text><rect x='215' y='72' width='12' height='12' fill='rgba(78,204,163,0.6)' stroke='#4ecca3'/><text x='234' y='83' fill='#e2e8f0' font-size='12'>1 book (105°)</text><rect x='215' y='100' width='12' height='12' fill='rgba(255,209,102,0.6)' stroke='#ffd166'/><text x='234' y='111' fill='#e2e8f0' font-size='12'>2 books (120°)</text><rect x='215' y='128' width='12' height='12' fill='rgba(86,204,242,0.6)' stroke='#56ccf2'/><text x='234' y='139' fill='#e2e8f0' font-size='12'>3 or more books (90°)</text></svg><br>If \\( 36 \\) students read \\( 2 \\) books, find the total number of students in the group.",
        opts: ["\\( 108 \\)", "\\( 96 \\)", "\\( 120 \\)", "\\( 144 \\)"],
        ans: 0,
        trick: "「2 本書」佔 \\( 120^\\circ \\)，即全圓 \\( 360^\\circ \\) 的 \\( \\frac{1}{3} \\)，總人數為 \\( 36 \\times 3 = 108 \\)。",
        explain: "設總人數為 \\( N \\)。<br>\\( N \\times \\dfrac{120^\\circ}{360^\\circ} = 36 \\)<br>\\( N = 36 \\times 3 = 108 \\)。"
    },
    {
        id: "stats19", topic: "stats", section: "A", diff: 1,
        q: "The table below shows the distribution of the numbers of siblings of the students in a class.<br><table style='margin:8px auto;border-collapse:collapse;text-align:center;color:#e2e8f0;'><tr><th style='border:1px solid #56ccf2;padding:5px 10px;'>Number of siblings</th><td style='border:1px solid #56ccf2;padding:5px 10px;'>0</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>1</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>2</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>3</td></tr><tr><th style='border:1px solid #56ccf2;padding:5px 10px;'>Number of students</th><td style='border:1px solid #56ccf2;padding:5px 10px;'>8</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>15</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>12</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>5</td></tr></table>Find the mean number of siblings of the students in the class.",
        opts: ["\\( 1.25 \\)", "\\( 1.3 \\)", "\\( 1.5 \\)", "\\( 1.35 \\)"],
        ans: 3,
        trick: "加權平均數：總兄弟姊妹數 \\( 0(8)+1(15)+2(12)+3(5)=54 \\)，除以總人數 \\( 40 \\) 得 \\( 1.35 \\)。",
        explain: "總人數 \\( = 8 + 15 + 12 + 5 = 40 \\)。<br>平均數 \\( = \\dfrac{0 \\times 8 + 1 \\times 15 + 2 \\times 12 + 3 \\times 5}{40} = \\dfrac{54}{40} = 1.35 \\)。"
    },
    {
        id: "stats20", topic: "stats", section: "A", diff: 1,
        q: "Consider the following data arranged in ascending order:<br>\\( 11,\\ 14,\\ 16,\\ 19,\\ 21,\\ 25,\\ 28,\\ 32,\\ 35,\\ 39 \\)<br>Find the inter-quartile range of the data.",
        opts: ["\\( 13 \\)", "\\( 16 \\)", "\\( 14 \\)", "\\( 28 \\)"],
        ans: 1,
        trick: "10 個數據分上下半各 5 個：\\( Q_1 \\) 是第 3 個 (\\( 16 \\))，\\( Q_3 \\) 是第 8 個 (\\( 32 \\))，\\( \\text{IQR} = 32 - 16 = 16 \\)。",
        explain: "共有 \\( 10 \\) 個數據。<br>下半部為 \\( 11, 14, 16, 19, 21 \\)，故下四分位數 \\( Q_1 = 16 \\)。<br>上半部為 \\( 25, 28, 32, 35, 39 \\)，故上四分位數 \\( Q_3 = 32 \\)。<br>四分位數間距 \\( = Q_3 - Q_1 = 32 - 16 = 16 \\)。"
    },
    {
        id: "stats21", topic: "stats", section: "A", diff: 1,
        q: "The stem-and-leaf diagram below shows the distribution of the heights (in cm) of \\( 16 \\) plants.<br><svg viewBox='0 0 340 145' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin:8px 0;'><text x='45' y='24' fill='#56ccf2' font-size='13' font-weight='bold'>Stem (tens)</text><text x='155' y='24' fill='#ffd166' font-size='13' font-weight='bold'>Leaf (units)</text><line x1='138' y1='10' x2='138' y2='132' stroke='#56ccf2' stroke-width='1.5'/><line x1='20' y1='32' x2='320' y2='32' stroke='rgba(226,232,240,0.3)' stroke-width='1'/><text x='75' y='54' fill='#56ccf2' font-size='14' font-weight='bold'>1</text><text x='155' y='54' fill='#e2e8f0' font-size='14' letter-spacing='6'>2 5 8 9</text><text x='75' y='78' fill='#56ccf2' font-size='14' font-weight='bold'>2</text><text x='155' y='78' fill='#e2e8f0' font-size='14' letter-spacing='6'>0 3 4 6 7 9</text><text x='75' y='102' fill='#56ccf2' font-size='14' font-weight='bold'>3</text><text x='155' y='102' fill='#e2e8f0' font-size='14' letter-spacing='6'>1 4 4 4 8</text><text x='75' y='126' fill='#56ccf2' font-size='14' font-weight='bold'>4</text><text x='155' y='126' fill='#e2e8f0' font-size='14' letter-spacing='6'>2</text></svg><br>Find the median and the mode of the distribution.",
        opts: [
            "Median \\( = 26.5\\text{ cm} \\), Mode \\( = 34\\text{ cm} \\)",
            "Median \\( = 26\\text{ cm} \\), Mode \\( = 34\\text{ cm} \\)",
            "Median \\( = 27\\text{ cm} \\), Mode \\( = 34\\text{ cm} \\)",
            "Median \\( = 26.5\\text{ cm} \\), Mode \\( = 4\\text{ cm} \\)"
        ],
        ans: 0,
        trick: "16 個數據的中位數是第 8 與第 9 個的平均值：\\( \\frac{26+27}{2} = 26.5 \\)；眾數記得連同「幹」讀作 \\( 34 \\)！",
        explain: "數據共有 \\( 16 \\) 個，第 8 個數據為 \\( 26\\text{ cm} \\)，第 9 個數據為 \\( 27\\text{ cm} \\)。<br>中位數 \\( = \\dfrac{26 + 27}{2} = 26.5\\text{ cm} \\)。<br>出現次數最多的數據為 \\( 34\\text{ cm} \\)（共 3 次），故眾數為 \\( 34\\text{ cm} \\)。"
    },
    {
        id: "stats22", topic: "stats", section: "A", diff: 1,
        q: "The table below shows the distribution of the daily screen time (in hours) of \\( 25 \\) students.<br><table style='margin:8px auto;border-collapse:collapse;text-align:center;color:#e2e8f0;'><tr><th style='border:1px solid #56ccf2;padding:5px 10px;'>Screen time (hours)</th><td style='border:1px solid #56ccf2;padding:5px 10px;'>\\( 1 - 2 \\)</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>\\( 3 - 4 \\)</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>\\( 5 - 6 \\)</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>\\( 7 - 8 \\)</td></tr><tr><th style='border:1px solid #56ccf2;padding:5px 10px;'>Frequency</th><td style='border:1px solid #56ccf2;padding:5px 10px;'>4</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>10</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>8</td><td style='border:1px solid #56ccf2;padding:5px 10px;'>3</td></tr></table>Find the estimated mean daily screen time of the students.",
        opts: ["\\( 3.8\\text{ hours} \\)", "\\( 4.5\\text{ hours} \\)", "\\( 4.8\\text{ hours} \\)", "\\( 4.3\\text{ hours} \\)"],
        ans: 3,
        trick: "分組數據用組中點 \\( 1.5,\\ 3.5,\\ 5.5,\\ 7.5 \\) 計算加權平均。",
        explain: "各組組中點分別為 \\( 1.5,\\ 3.5,\\ 5.5,\\ 7.5 \\)。<br>估計平均數 \\( = \\dfrac{1.5(4) + 3.5(10) + 5.5(8) + 7.5(3)}{25} = \\dfrac{6 + 35 + 44 + 22.5}{25} = \\dfrac{107.5}{25} = 4.3\\text{ hours} \\)。"
    },
    {
        id: "stats23", topic: "stats", section: "A", diff: 2, lockOrder: true,
        q: "The box-and-whisker diagram below shows the distribution of the scores of a group of students in a test.<br><svg viewBox='0 0 380 120' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin:8px 0;'><line x1='30' y1='88' x2='350' y2='88' stroke='#94a3b8' stroke-width='1.5'/><line x1='60' y1='45' x2='120' y2='45' stroke='#56ccf2' stroke-width='2'/><line x1='60' y1='32' x2='60' y2='58' stroke='#56ccf2' stroke-width='2'/><rect x='120' y='26' width='140' height='38' fill='rgba(86,204,242,0.22)' stroke='#56ccf2' stroke-width='2'/><line x1='180' y1='26' x2='180' y2='64' stroke='#ffd166' stroke-width='2.5'/><line x1='260' y1='45' x2='320' y2='45' stroke='#56ccf2' stroke-width='2'/><line x1='320' y1='32' x2='320' y2='58' stroke='#56ccf2' stroke-width='2'/><text x='52' y='105' fill='#e2e8f0' font-size='12'>28</text><text x='112' y='105' fill='#e2e8f0' font-size='12'>42</text><text x='172' y='105' fill='#ffd166' font-size='12' font-weight='bold'>56</text><text x='252' y='105' fill='#e2e8f0' font-size='12'>74</text><text x='312' y='105' fill='#e2e8f0' font-size='12'>90</text></svg><br>Which of the following is/are true?<br>I. The range of the scores is \\( 62 \\).<br>II. The inter-quartile range of the scores is \\( 32 \\).<br>III. The mean of the scores is \\( 56 \\).",
        opts: ["I only", "I and II only", "II only", "I, II and III"],
        ans: 1,
        trick: "箱形圖只顯示五數概括（最細、\\( Q_1 \\)、中位數、\\( Q_3 \\)、最大），無法讀出平均數！",
        explain: "I. 分佈域 \\( = 90 - 28 = 62 \\)，正確。<br>II. 四分位數間距 \\( = 74 - 42 = 32 \\)，正確。<br>III. \\( 56 \\) 是中位數；箱形圖無法確定平均數，錯誤。<br>故只有 I 及 II 正確。"
    },
    {
        id: "stats24", topic: "stats", section: "A", diff: 2,
        q: "The histogram below shows the distribution of the weights (in kg) of a batch of parcels.<br><svg viewBox='0 0 360 185' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin:8px 0;'><line x1='55' y1='150' x2='335' y2='150' stroke='#94a3b8' stroke-width='1.5'/><line x1='55' y1='20' x2='55' y2='150' stroke='#94a3b8' stroke-width='1.5'/><rect x='80' y='102' width='55' height='48' fill='rgba(86,204,242,0.38)' stroke='#56ccf2' stroke-width='1.5'/><rect x='135' y='54' width='55' height='96' fill='rgba(78,204,163,0.38)' stroke='#4ecca3' stroke-width='1.5'/><rect x='190' y='30' width='55' height='120' fill='rgba(255,209,102,0.38)' stroke='#ffd166' stroke-width='1.5'/><rect x='245' y='94' width='55' height='56' fill='rgba(255,107,157,0.38)' stroke='#ff6b9d' stroke-width='1.5'/><text x='103' y='96' fill='#e2e8f0' font-size='11'>6</text><text x='155' y='48' fill='#e2e8f0' font-size='11'>12</text><text x='210' y='24' fill='#e2e8f0' font-size='11'>15</text><text x='268' y='88' fill='#e2e8f0' font-size='11'>7</text><text x='70' y='167' fill='#e2e8f0' font-size='11'>1.5</text><text x='125' y='167' fill='#e2e8f0' font-size='11'>3.5</text><text x='180' y='167' fill='#e2e8f0' font-size='11'>5.5</text><text x='235' y='167' fill='#e2e8f0' font-size='11'>7.5</text><text x='290' y='167' fill='#e2e8f0' font-size='11'>9.5</text><text x='16' y='88' fill='#94a3b8' font-size='11'>Freq.</text></svg><br>Find the percentage of parcels with weights less than \\( 5.5\\text{ kg} \\).",
        opts: ["\\( 30\\% \\)", "\\( 37.5\\% \\)", "\\( 45\\% \\)", "\\( 55\\% \\)"],
        ans: 2,
        trick: "少於 \\( 5.5\\text{ kg} \\) 的頻數為 \\( 6 + 12 = 18 \\)，總數為 \\( 40 \\)，百分率 \\( = \\frac{18}{40} \\times 100\\% = 45\\% \\)。",
        explain: "總包裹數目 \\( = 6 + 12 + 15 + 7 = 40 \\)。<br>重量少於 \\( 5.5\\text{ kg} \\) 的數目 \\( = 6 + 12 = 18 \\)。<br>所求百分率 \\( = \\dfrac{18}{40} \\times 100\\% = 45\\% \\)。"
    },
    {
        id: "stats25", topic: "stats", section: "A", diff: 2,
        q: "Consider the following \\( 8 \\) numbers:<br>\\( 14,\\ 17,\\ 17,\\ 20,\\ 24,\\ 28,\\ a,\\ b \\)<br>where \\( a \\le b \\). If the mode and the median of the \\( 8 \\) numbers are \\( 24 \\) and \\( 22 \\) respectively, find the mean of the \\( 8 \\) numbers.",
        opts: ["\\( 20.5 \\)", "\\( 21 \\)", "\\( 22 \\)", "\\( 24 \\)"],
        ans: 1,
        trick: "眾數為 \\( 24 \\)，而 \\( 17 \\) 已出現兩次，故 \\( 24 \\) 必須出現三次，即 \\( a = b = 24 \\)！",
        explain: "因 \\( 17 \\) 已出現 \\( 2 \\) 次而 \\( 24 \\) 為唯一眾數，故 \\( 24 \\) 須出現至少 \\( 3 \\) 次，因此 \\( a = b = 24 \\)。<br>排列後為 \\( 14, 17, 17, 20, 24, 24, 24, 28 \\)，中位數 \\( = \\dfrac{20+24}{2} = 22 \\)（符合題意）。<br>平均數 \\( = \\dfrac{14+17+17+20+24+24+24+28}{8} = \\dfrac{168}{8} = 21 \\)。"
    },
    {
        id: "stats26", topic: "stats", section: "A", diff: 2,
        q: "The mean weight of \\( 24 \\) boys in a class is \\( 58\\text{ kg} \\) and the mean weight of \\( 16 \\) girls in the class is \\( 48\\text{ kg} \\). Find the mean weight of all the students in the class.",
        opts: ["\\( 52\\text{ kg} \\)", "\\( 53\\text{ kg} \\)", "\\( 55\\text{ kg} \\)", "\\( 54\\text{ kg} \\)"],
        ans: 3,
        trick: "不可直接將 \\( 58 \\) 與 \\( 48 \\) 平均！要用總重量除以總人數 \\( 40 \\)。",
        explain: "全班總重量 \\( = 24 \\times 58 + 16 \\times 48 = 1392 + 768 = 2160\\text{ kg} \\)。<br>全班總人數 \\( = 24 + 16 = 40 \\)。<br>平均重量 \\( = \\dfrac{2160}{40} = 54\\text{ kg} \\)。"
    },
    {
        id: "stats27", topic: "stats", section: "A", diff: 2,
        q: "The mean of \\( 10 \\) numbers is \\( 24 \\). If two numbers \\( 18 \\) and \\( 30 \\) are removed, and a new number \\( k \\) is added, the mean of the remaining \\( 9 \\) numbers becomes \\( 25 \\). Find \\( k \\).",
        opts: ["\\( 33 \\)", "\\( 25 \\)", "\\( 29 \\)", "\\( 37 \\)"],
        ans: 0,
        trick: "新總和 \\( = 9 \\times 25 = 225 \\)；原有總和 \\( 240 \\) 減去 \\( 18 + 30 = 48 \\) 得 \\( 192 \\)，故 \\( k = 225 - 192 = 33 \\)。",
        explain: "原本 \\( 10 \\) 個數的總和 \\( = 10 \\times 24 = 240 \\)。<br>移走 \\( 18 \\) 和 \\( 30 \\) 後的總和 \\( = 240 - 18 - 30 = 192 \\)。<br>新的 \\( 9 \\) 個數之總和 \\( = 9 \\times 25 = 225 \\)。<br>故 \\( k = 225 - 192 = 33 \\)。"
    },
    {
        id: "stats28", topic: "stats", section: "A", diff: 2,
        q: "The stem-and-leaf diagram below shows the distribution of the ages of \\( 19 \\) members in a club, where \\( a \\) and \\( b \\) are integers.<br><svg viewBox='0 0 340 145' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin:8px 0;'><text x='45' y='24' fill='#56ccf2' font-size='13' font-weight='bold'>Stem (tens)</text><text x='155' y='24' fill='#ffd166' font-size='13' font-weight='bold'>Leaf (units)</text><line x1='138' y1='10' x2='138' y2='132' stroke='#56ccf2' stroke-width='1.5'/><line x1='20' y1='32' x2='320' y2='32' stroke='rgba(226,232,240,0.3)' stroke-width='1'/><text x='75' y='54' fill='#56ccf2' font-size='14' font-weight='bold'>1</text><text x='155' y='54' fill='#e2e8f0' font-size='14' letter-spacing='6'>6 8</text><text x='75' y='78' fill='#56ccf2' font-size='14' font-weight='bold'>2</text><text x='155' y='78' fill='#e2e8f0' font-size='14' letter-spacing='6'>1 3 <tspan fill='#ff6b9d' font-weight='bold'>a</tspan> 6 8 9</text><text x='75' y='102' fill='#56ccf2' font-size='14' font-weight='bold'>3</text><text x='155' y='102' fill='#e2e8f0' font-size='14' letter-spacing='6'>0 2 4 5 7 8 <tspan fill='#4ecca3' font-weight='bold'>b</tspan></text><text x='75' y='126' fill='#56ccf2' font-size='14' font-weight='bold'>4</text><text x='155' y='126' fill='#e2e8f0' font-size='14' letter-spacing='6'>1 3 5 7</text></svg><br>If the inter-quartile range of the ages is \\( 14 \\), find \\( b - a \\).",
        opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 5 \\)"],
        ans: 2,
        trick: "19 個數據中，\\( Q_1 \\) 是第 5 個（\\( 20+a \\)），\\( Q_3 \\) 是第 15 個（\\( 30+b \\)），直接相減得 \\( (30+b)-(20+a)=14 \\)。",
        explain: "共有 \\( 19 \\) 個數據，中位數為第 \\( 10 \\) 個（\\( 32 \\)）。<br>下半部（第 1 至第 9 個）的中位數為第 5 個，即 \\( Q_1 = 20 + a \\)。<br>上半部（第 11 至第 19 個）的中位數為第 15 個，即 \\( Q_3 = 30 + b \\)。<br>\\( \\text{IQR} = (30 + b) - (20 + a) = 14 \\implies 10 + b - a = 14 \\implies b - a = 4 \\)。"
    },
    {
        id: "stats29", topic: "stats", section: "A", diff: 2, lockOrder: true,
        q: "Each datum in a data set is multiplied by \\( 3 \\) and then \\( 5 \\) is subtracted from each resulting value. Which of the following measures of the new data set is/are \\( 3 \\) times the corresponding measure(s) of the original data set?<br>I. Mean<br>II. Range<br>III. Inter-quartile range",
        opts: ["I and II only", "I and III only", "I, II and III", "II and III only"],
        ans: 3,
        trick: "加減常數只影響集中趨勢（平均數、中位數），完全不影響離差（分佈域、IQR、標準差）！",
        explain: "I. 新平均數 \\( = 3 \\times \\text{原平均數} - 5 \\)，並非 3 倍（錯誤）。<br>II. 減去 \\( 5 \\) 不改變分佈域，故新分佈域 \\( = 3 \\times \\text{原分佈域} \\)（正確）。<br>III. 減去 \\( 5 \\) 不改變 IQR，故新 IQR \\( = 3 \\times \\text{原 IQR} \\)（正確）。<br>故只有 II 及 III 正確。"
    },
    {
        id: "stats30", topic: "stats", section: "A", diff: 2, lockOrder: true,
        q: "The box-and-whisker diagrams below show the distributions of the test scores of Class A and Class B.<br><svg viewBox='0 0 380 155' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin:8px 0;'><text x='18' y='44' fill='#56ccf2' font-size='12' font-weight='bold'>Class A</text><line x1='80' y1='40' x2='130' y2='40' stroke='#56ccf2' stroke-width='2'/><line x1='80' y1='30' x2='80' y2='50' stroke='#56ccf2' stroke-width='2'/><rect x='130' y='24' width='120' height='32' fill='rgba(86,204,242,0.22)' stroke='#56ccf2' stroke-width='2'/><line x1='190' y1='24' x2='190' y2='56' stroke='#ffd166' stroke-width='2.5'/><line x1='250' y1='40' x2='330' y2='40' stroke='#56ccf2' stroke-width='2'/><line x1='330' y1='30' x2='330' y2='50' stroke='#56ccf2' stroke-width='2'/><text x='18' y='100' fill='#4ecca3' font-size='12' font-weight='bold'>Class B</text><line x1='100' y1='96' x2='150' y2='96' stroke='#4ecca3' stroke-width='2'/><line x1='100' y1='86' x2='100' y2='106' stroke='#4ecca3' stroke-width='2'/><rect x='150' y='80' width='80' height='32' fill='rgba(78,204,163,0.22)' stroke='#4ecca3' stroke-width='2'/><line x1='210' y1='80' x2='210' y2='112' stroke='#ffd166' stroke-width='2.5'/><line x1='230' y1='96' x2='310' y2='96' stroke='#4ecca3' stroke-width='2'/><line x1='310' y1='86' x2='310' y2='106' stroke='#4ecca3' stroke-width='2'/><line x1='65' y1='130' x2='350' y2='130' stroke='#94a3b8' stroke-width='1.5'/><text x='73' y='145' fill='#e2e8f0' font-size='11'>30</text><text x='93' y='145' fill='#4ecca3' font-size='11'>35</text><text x='123' y='145' fill='#56ccf2' font-size='11'>45</text><text x='145' y='145' fill='#4ecca3' font-size='11'>50</text><text x='183' y='145' fill='#56ccf2' font-size='11'>60</text><text x='203' y='145' fill='#4ecca3' font-size='11'>65</text><text x='223' y='145' fill='#4ecca3' font-size='11'>70</text><text x='245' y='145' fill='#56ccf2' font-size='11'>75</text><text x='303' y='145' fill='#4ecca3' font-size='11'>85</text><text x='323' y='145' fill='#56ccf2' font-size='11'>90</text></svg><br>Which of the following statements must be true?<br>I. The range of the scores of Class A is greater than that of Class B.<br>II. The inter-quartile range of the scores of Class A is greater than that of Class B.<br>III. The mean score of Class B is higher than that of Class A.",
        opts: ["I only", "I and II only", "II and III only", "I, II and III"],
        ans: 1,
        trick: "甲班分佈域 \\( 90-30=60 \\)、IQR \\( 75-45=30 \\)；乙班分佈域 \\( 85-35=50 \\)、IQR \\( 70-50=20 \\)。箱形圖永遠不能比較平均數！",
        explain: "I. A 班分佈域 \\( = 90 - 30 = 60 \\)，B 班分佈域 \\( = 85 - 35 = 50 \\)，故 A 班較大（正確）。<br>II. A 班 IQR \\( = 75 - 45 = 30 \\)，B 班 IQR \\( = 70 - 50 = 20 \\)，故 A 班較大（正確）。<br>III. 箱形圖只反映中位數，無法比較兩班的平均數（錯誤）。<br>故只有 I 及 II 必為正確。"
    },
    {
        id: "stats31", topic: "stats", section: "A", diff: 2,
        q: "Find the standard deviation of the five numbers \\( 12,\\ 14,\\ 16,\\ 18,\\ 20 \\).",
        opts: ["\\( 2\\sqrt{2} \\)", "\\( 2 \\)", "\\( \\sqrt{10} \\)", "\\( 8 \\)"],
        ans: 0,
        trick: "平均數為 \\( 16 \\)，離差為 \\( -4, -2, 0, 2, 4 \\)，平方和 \\( 40 \\)，方差 \\( = 40/5 = 8 \\)，記得開方得 \\( \\sqrt{8} = 2\\sqrt{2} \\)！",
        explain: "平均數 \\( = 16 \\)。<br>方差 \\( = \\dfrac{(12-16)^2 + (14-16)^2 + (16-16)^2 + (18-16)^2 + (20-16)^2}{5} = \\dfrac{16+4+0+4+16}{5} = 8 \\)。<br>標準差 \\( = \\sqrt{8} = 2\\sqrt{2} \\)。"
    },
    {
        id: "stats32", topic: "stats", section: "A", diff: 2,
        q: "In a mathematics examination, the mean score is \\( 68 \\) and the standard deviation is \\( 8 \\). If David gets a standard score of \\( -1.5 \\), find his examination score.",
        opts: ["\\( 80 \\)", "\\( 66.5 \\)", "\\( 56 \\)", "\\( 60 \\)"],
        ans: 2,
        trick: "標準分公式 \\( x = \\bar{x} + z\\sigma = 68 + (-1.5)(8) = 56 \\)。",
        explain: "利用標準分公式 \\( z = \\dfrac{x - \\bar{x}}{\\sigma} \\)：<br>\\( -1.5 = \\dfrac{x - 68}{8} \\)<br>\\( x - 68 = -12 \\implies x = 56 \\)。"
    },
    {
        id: "stats33", topic: "stats", section: "B", diff: 3,
        q: "The variance of a set of data is \\( 16 \\). If each datum in the set is multiplied by \\( -3 \\) and then \\( 7 \\) is added to each resulting value, find the standard deviation of the new set of data.",
        opts: ["\\( -12 \\)", "\\( 12 \\)", "\\( 19 \\)", "\\( 144 \\)"],
        ans: 1,
        trick: "原標準差 \\( = \\sqrt{16} = 4 \\)；乘以 \\( -3 \\) 後標準差乘以 \\( |-3| = 3 \\)（標準差必為非負數！），加 \\( 7 \\) 不變。",
        explain: "原標準差 \\( = \\sqrt{16} = 4 \\)。<br>每個數據乘以 \\( -3 \\) 再加 \\( 7 \\) 後，新標準差 \\( = |-3| \\times 4 = 12 \\)。（注意標準差永不為負。）"
    },
    {
        id: "stats34", topic: "stats", section: "B", diff: 3, lockOrder: true,
        q: "Let \\( A = \\{x_1, x_2, x_3, x_4, x_5\\} \\) and \\( B = \\{2x_1 + 3, 2x_2 + 3, 2x_3 + 3, 2x_4 + 3, 2x_5 + 3\\} \\), where \\( x_1 < x_2 < x_3 < x_4 < x_5 \\). Which of the following is/are true?<br>I. The median of \\( B \\) is \\( 2m + 3 \\), where \\( m \\) is the median of \\( A \\).<br>II. The standard deviation of \\( B \\) is twice the standard deviation of \\( A \\).<br>III. The variance of \\( B \\) is twice the variance of \\( A \\).",
        opts: ["I only", "II and III only", "I and II only", "I, II and III"],
        ans: 2,
        trick: "線性變換 \\( 2x+3 \\)：標準差變 \\( 2 \\) 倍，方差則變 \\( 2^2 = 4 \\) 倍！",
        explain: "I. 由於線性變換保持大小次序，\\( B \\) 的中位數為 \\( 2x_3 + 3 = 2m + 3 \\)（正確）。<br>II. 標準差只受倍數影響，故 \\( \\sigma_B = 2\\sigma_A \\)（正確）。<br>III. 方差為標準差的平方，故 \\( \\text{Var}(B) = 2^2 \\text{Var}(A) = 4\\text{Var}(A) \\)（錯誤）。<br>故只有 I 及 II 正確。"
    },
    {
        id: "stats35", topic: "stats", section: "B", diff: 3, lockOrder: true,
        q: "The mean and the standard deviation of a set of \\( 8 \\) numbers are \\( 20 \\) and \\( 6 \\) respectively. If two numbers, both equal to \\( 20 \\), are added to the set, which of the following statements about the new set of \\( 10 \\) numbers is/are true?<br>I. The mean remains \\( 20 \\).<br>II. The standard deviation is \\( 6 \\).<br>III. The standard deviation decreases.",
        opts: ["I and III only", "I only", "II only", "I and II only"],
        ans: 0,
        trick: "加入等於平均數的數據：平均數不變，離差平方和不變但項數增加，故標準差必減小！",
        explain: "I. 加入兩個等於原平均數 \\( 20 \\) 的數，新平均數仍為 \\( 20 \\)（正確）。<br>II, III. 原離差平方和 \\( = 8 \\times 6^2 = 288 \\)。加入 \\( 20 \\) 後離差平方和仍為 \\( 288 \\)，新方差 \\( = \\dfrac{288}{10} = 28.8 \\)，新標準差 \\( = \\sqrt{28.8} < 6 \\)，即標準差減小（II 錯誤，III 正確）。<br>故只有 I 及 III 正確。"
    },
    {
        id: "stats36", topic: "stats", section: "B", diff: 3,
        q: "In a school, the scores of Physics and Chemistry tests are normally distributed. Peter scores \\( 76 \\) in Physics and \\( 69 \\) in Chemistry. The mean and standard deviation of Physics scores are \\( 64 \\) and \\( 8 \\) respectively, while those of Chemistry scores are \\( 60 \\) and \\( s \\). If Peter performs better in Chemistry than in Physics relative to his classmates, find the range of possible values of \\( s \\) (given \\( s > 0 \\)).",
        opts: ["\\( s > 6 \\)", "\\( s > 8 \\)", "\\( 0 < s < 8 \\)", "\\( 0 < s < 6 \\)"],
        ans: 3,
        trick: "比較不同科目的相對表現用標準分 \\( z \\)：化學 \\( z \\) 分大於物理 \\( z \\) 分，注意 \\( s > 0 \\)！",
        explain: "物理標準分 \\( z_{\\text{Phy}} = \\dfrac{76 - 64}{8} = 1.5 \\)。<br>化學標準分 \\( z_{\\text{Chem}} = \\dfrac{69 - 60}{s} = \\dfrac{9}{s} \\)。<br>因化學相對表現較佳，故 \\( \\dfrac{9}{s} > 1.5 \\implies s < 6 \\)。<br>結合 \\( s > 0 \\)，得 \\( 0 < s < 6 \\)。"
    },
    {
        id: "stats37", topic: "stats", section: "B", diff: 3,
        q: "Consider the five numbers \\( 4,\\ 7,\\ 10,\\ a,\\ b \\). If the mean and the variance of the five numbers are \\( 9 \\) and \\( 14 \\) respectively, find \\( ab \\).",
        opts: ["\\( 128 \\)", "\\( 140 \\)", "\\( 133 \\)", "\\( 266 \\)"],
        ans: 2,
        trick: "用 \\( \\text{Var} = \\frac{\\sum x^2}{n} - \\bar{x}^2 \\) 先求 \\( a^2+b^2=310 \\)，再配合 \\( a+b=24 \\) 恆等式求 \\( ab \\)！",
        explain: "由平均數為 \\( 9 \\)：\\( 4 + 7 + 10 + a + b = 45 \\implies a + b = 24 \\)。<br>由方差為 \\( 14 \\)：\\( \\dfrac{4^2 + 7^2 + 10^2 + a^2 + b^2}{5} - 9^2 = 14 \\)<br>\\( \\dfrac{165 + a^2 + b^2}{5} = 95 \\implies a^2 + b^2 = 475 - 165 = 310 \\)。<br>\\( ab = \\dfrac{(a+b)^2 - (a^2+b^2)}{2} = \\dfrac{576 - 310}{2} = 133 \\)。"
    },
    {
        id: "stats38", topic: "stats", section: "B", diff: 3,
        q: "The lifetimes of a certain brand of batteries are normally distributed with a mean of \\( 400 \\) hours and a standard deviation of \\( 25 \\) hours. Assume that in a normal distribution, \\( 68\\% \\), \\( 95\\% \\) and \\( 99.7\\% \\) of the data lie within \\( 1 \\), \\( 2 \\) and \\( 3 \\) standard deviations from the mean respectively. Find the percentage of batteries with lifetimes between \\( 350 \\) hours and \\( 425 \\) hours.",
        opts: ["\\( 81.5\\% \\)", "\\( 68\\% \\)", "\\( 83.5\\% \\)", "\\( 95\\% \\)"],
        ans: 0,
        trick: "\\( 350 = \\mu - 2\\sigma \\)，\\( 425 = \\mu + \\sigma \\)；利用對稱性把左半 \\( \\frac{95\\%}{2} \\) 與右半 \\( \\frac{68\\%}{2} \\) 相加！",
        explain: "\\( 350 = 400 - 2(25) \\)（即 \\( \\mu - 2\\sigma \\)），\\( 425 = 400 + 1(25) \\)（即 \\( \\mu + \\sigma \\)）。<br>由常態分佈的對稱性：<br>\\( [\\mu - 2\\sigma,\\ \\mu] \\) 佔 \\( \\dfrac{95\\%}{2} = 47.5\\% \\)；<br>\\( [\\mu,\\ \\mu + \\sigma] \\) 佔 \\( \\dfrac{68\\%}{2} = 34\\% \\)。<br>總百分率 \\( = 47.5\\% + 34\\% = 81.5\\% \\)。"
    },
    {
        id: "stats39", topic: "stats", section: "B", diff: 3, lockOrder: true,
        q: "Consider the \\( 7 \\) numbers \\( 10,\\ 14,\\ 18,\\ 22,\\ 26,\\ 30,\\ 34 \\). If the largest number \\( 34 \\) is changed to \\( 55 \\), which of the following measures of the data set will increase?<br>I. Median<br>II. Inter-quartile range<br>III. Standard deviation",
        opts: ["I only", "II and III only", "I, II and III", "III only"],
        ans: 3,
        trick: "只改動最大值 \\( 34 \\to 55 \\)，\\( Q_1=14 \\)、中位數 \\( 22 \\)、\\( Q_3=30 \\) 全都不變，只有標準差會增大！",
        explain: "原本與改變後，7 個數的 \\( Q_1 = 14 \\)、中位數 \\( = 22 \\)、\\( Q_3 = 30 \\) 均維持不變，故中位數與 IQR 不變（I 及 II 錯誤）。<br>最大值由 \\( 34 \\) 增至 \\( 55 \\)，數據離散程度增加，故標準差上升（III 正確）。<br>只有 III 正確。"
    },
    {
        id: "stats40", topic: "stats", section: "B", diff: 3,
        q: "The box-and-whisker diagram below shows the distribution of the waiting times (in minutes) of a group of customers, where \\( x \\) and \\( y \\) are positive integers.<br><svg viewBox='0 0 380 120' style='max-width:100%;height:auto;background:#0d1630;border-radius:10px;border:1px solid rgba(86,204,242,0.35);margin:8px 0;'><line x1='30' y1='88' x2='350' y2='88' stroke='#94a3b8' stroke-width='1.5'/><line x1='55' y1='45' x2='110' y2='45' stroke='#56ccf2' stroke-width='2'/><line x1='55' y1='32' x2='55' y2='58' stroke='#56ccf2' stroke-width='2'/><rect x='110' y='26' width='145' height='38' fill='rgba(86,204,242,0.22)' stroke='#56ccf2' stroke-width='2'/><line x1='168' y1='26' x2='168' y2='64' stroke='#ffd166' stroke-width='2.5'/><line x1='255' y1='45' x2='325' y2='45' stroke='#56ccf2' stroke-width='2'/><line x1='325' y1='32' x2='325' y2='58' stroke='#56ccf2' stroke-width='2'/><text x='50' y='105' fill='#ff6b9d' font-size='13' font-weight='bold'>x</text><text x='102' y='105' fill='#e2e8f0' font-size='12'>15</text><text x='160' y='105' fill='#ffd166' font-size='12' font-weight='bold'>22</text><text x='250' y='105' fill='#4ecca3' font-size='13' font-weight='bold'>y</text><text x='317' y='105' fill='#e2e8f0' font-size='12'>48</text></svg><br>If the range and the inter-quartile range of the waiting times are \\( 38 \\) minutes and \\( 19 \\) minutes respectively, find \\( x + y \\).",
        opts: ["\\( 38 \\)", "\\( 44 \\)", "\\( 40 \\)", "\\( 42 \\)"],
        ans: 1,
        trick: "分佈域 \\( 48 - x = 38 \\implies x = 10 \\)；IQR \\( y - 15 = 19 \\implies y = 34 \\)。",
        explain: "由分佈域：\\( 48 - x = 38 \\implies x = 10 \\)。<br>由四分位數間距：\\( y - 15 = 19 \\implies y = 34 \\)。<br>故 \\( x + y = 10 + 34 = 44 \\)。"
    },
    {
        id: "stats41", topic: "stats", section: "B", diff: 3, lockOrder: true,
        q: "Let \\( m_1,\\ r_1,\\ s_1 \\) be the mean, range and standard deviation of a set of numbers \\( \\{a, b, c, d\\} \\) respectively, where \\( a < b < c < d \\). If \\( m_2,\\ r_2,\\ s_2 \\) are the mean, range and standard deviation of \\( \\{a, b, c, d, m_1\\} \\) respectively, which of the following must be true?<br>I. \\( m_2 = m_1 \\)<br>II. \\( r_2 = r_1 \\)<br>III. \\( s_2 < s_1 \\)",
        opts: ["I, II and III", "I and II only", "I and III only", "II and III only"],
        ans: 0,
        trick: "加入原本的平均數 \\( m_1 \\)：由於 \\( a < m_1 < d \\)，最大最小值不變、平均數不變，且離差平方和不變但分母變大，故 \\( s_2 < s_1 \\)。",
        explain: "I. 加入平均數 \\( m_1 \\) 後，新平均數 \\( m_2 = \\dfrac{4m_1 + m_1}{5} = m_1 \\)（正確）。<br>II. 由於 \\( a < b < c < d \\)，必有 \\( a < m_1 < d \\)，故最大及最小值不變，\\( r_2 = r_1 \\)（正確）。<br>III. 因數據不全相等，\\( s_1 > 0 \\)。新方差 \\( s_2^2 = \\dfrac{4s_1^2 + 0}{5} = \\dfrac{4}{5}s_1^2 < s_1^2 \\)，故 \\( s_2 < s_1 \\)（正確）。<br>故 I、II 及 III 皆正確。"
    },
    {
        id: "stats42", topic: "stats", section: "B", diff: 3,
        q: "The mean and the standard deviation of \\( 10 \\) numbers are \\( 30 \\) and \\( 6 \\) respectively. If one of the numbers, which is \\( 30 \\), is deleted from the data set, find the standard deviation of the remaining \\( 9 \\) numbers.",
        opts: ["\\( 6 \\)", "\\( 5.4 \\)", "\\( 40 \\)", "\\( 2\\sqrt{10} \\)"],
        ans: 3,
        trick: "刪去等於平均數的數據 \\( 30 \\)：離差平方和 \\( 10 \\times 6^2 = 360 \\) 不變，新方差 \\( = 360/9 = 40 \\)，新標準差 \\( = \\sqrt{40} = 2\\sqrt{10} \\)。",
        explain: "原本 \\( 10 \\) 個數的離差平方和 \\( = 10 \\times 6^2 = 360 \\)。<br>刪去等於平均數 \\( 30 \\) 的數據後，餘下 \\( 9 \\) 個數的平均數仍為 \\( 30 \\)，離差平方和亦維持 \\( 360 \\)。<br>新方差 \\( = \\dfrac{360}{9} = 40 \\)，故新標準差 \\( = \\sqrt{40} = 2\\sqrt{10} \\)。"
    },
    {
        id: "stats43", topic: "stats", section: "B", diff: 4,
        q: "Group \\( X \\) consists of \\( 12 \\) numbers with mean \\( 20 \\) and standard deviation \\( 5 \\). Group \\( Y \\) consists of \\( 8 \\) numbers with mean \\( 25 \\) and standard deviation \\( 10 \\). Find the standard deviation of the combined set of \\( 20 \\) numbers.",
        opts: ["\\( \\sqrt{55} \\)", "\\( \\sqrt{61} \\)", "\\( 7 \\)", "\\( 61 \\)"],
        ans: 1,
        trick: "合併標準差不可將兩組標準差直接加權平均！先求總平均 \\( 22 \\)，再用 \\( \\sigma^2 = \\frac{\\sum x^2 + \\sum y^2}{20} - 22^2 \\)。",
        explain: "合併平均數 \\( \\bar{z} = \\dfrac{12(20) + 8(25)}{12 + 8} = \\dfrac{440}{20} = 22 \\)。<br>由 \\( \\text{Var} = \\dfrac{\\sum x^2}{n} - \\bar{x}^2 \\)：<br>\\( \\sum x_i^2 = 12(5^2 + 20^2) = 12(425) = 5100 \\)；<br>\\( \\sum y_j^2 = 8(10^2 + 25^2) = 8(725) = 5800 \\)。<br>合併方差 \\( = \\dfrac{5100 + 5800}{20} - 22^2 = 545 - 484 = 61 \\)。<br>故合併標準差 \\( = \\sqrt{61} \\)。"
    },
    {
        id: "stats44", topic: "stats", section: "B", diff: 4, lockOrder: true,
        q: "The scores of a group of students in an examination have a mean of \\( 56 \\), an inter-quartile range of \\( 16 \\) and a standard deviation of \\( 10 \\). Each score \\( x \\) is adjusted to \\( y = ax + b \\), where \\( a > 0 \\) and \\( b \\) are constants, such that the adjusted mean is \\( 70 \\) and the adjusted variance is \\( 225 \\). Which of the following is/are true?<br>I. The adjusted inter-quartile range is \\( 24 \\).<br>II. If a student's original score is \\( 48 \\), his adjusted score is \\( 58 \\).<br>III. If a student's original standard score is \\( -0.8 \\), his adjusted standard score is \\( -1.2 \\).",
        opts: ["I only", "II only", "I and II only", "I and III only"],
        ans: 2,
        trick: "調整後標準差 \\( = \\sqrt{225} = 15 \\)，故 \\( a = 1.5 \\)、\\( b = 70 - 1.5(56) = -14 \\)。緊記：正線性變換下標準分永遠不變！",
        explain: "調整後標準差 \\( = \\sqrt{225} = 15 \\)。因 \\( a > 0 \\)，\\( 10a = 15 \\implies a = 1.5 \\)。<br>又 \\( 1.5(56) + b = 70 \\implies 84 + b = 70 \\implies b = -14 \\)。<br>I. 調整後 IQR \\( = 1.5 \\times 16 = 24 \\)（正確）。<br>II. \\( y = 1.5(48) - 14 = 72 - 14 = 58 \\)（正確）。<br>III. 正線性變換不改變標準分，故標準分仍為 \\( -0.8 \\)（錯誤）。<br>故只有 I 及 II 正確。"
    },
    {
        id: "stats45", topic: "stats", section: "B", diff: 4,
        q: "Consider a set of \\( 6 \\) positive integers \\( \\{3,\\ 5,\\ 8,\\ 12,\\ a,\\ b\\} \\), where \\( a \\le b \\). If the mean and the variance of the \\( 6 \\) integers are \\( 9 \\) and \\( 21 \\) respectively, find the median of the \\( 6 \\) integers.",
        opts: ["\\( 9 \\)", "\\( 10 \\)", "\\( 10.5 \\)", "\\( 8.5 \\)"],
        ans: 3,
        trick: "先列 \\( a+b=26 \\) 與 \\( a^2+b^2=370 \\)，解二次方程得 \\( a=9, b=17 \\)，重新排列後中位數為 \\( \\frac{8+9}{2} = 8.5 \\)！",
        explain: "由平均數為 \\( 9 \\)：\\( 3 + 5 + 8 + 12 + a + b = 54 \\implies a + b = 26 \\)。<br>由方差為 \\( 21 \\)：\\( \\dfrac{3^2 + 5^2 + 8^2 + 12^2 + a^2 + b^2}{6} - 9^2 = 21 \\)<br>\\( 242 + a^2 + b^2 = 6(102) = 612 \\implies a^2 + b^2 = 370 \\)。<br>\\( ab = \\dfrac{26^2 - 370}{2} = 153 \\)。解 \\( t^2 - 26t + 153 = 0 \\) 得 \\( (t-9)(t-17) = 0 \\)，因 \\( a \\le b \\)，故 \\( a = 9, b = 17 \\)。<br>把 \\( 6 \\) 個數由小至大排列：\\( 3, 5, 8, 9, 12, 17 \\)，中位數 \\( = \\dfrac{8+9}{2} = 8.5 \\)。"
    },
    {
        id: "stats46", topic: "stats", section: "B", diff: 4,
        q: "Consider the \\( 9 \\) numbers arranged in ascending order:<br>\\( 14,\\ a,\\ 20,\\ 23,\\ 27,\\ 30,\\ b,\\ 38,\\ c \\)<br>It is given that the range is \\( 31 \\), the inter-quartile range is \\( 17 \\), and the mean of the \\( 9 \\) numbers is greater than \\( 27 \\). If \\( a,\\ b,\\ c \\) are integers, find the least possible value of \\( b \\).",
        opts: ["\\( 32 \\)", "\\( 30 \\)", "\\( 31 \\)", "\\( 36 \\)"],
        ans: 0,
        trick: "由 IQR 得 \\( b - a = 16 \\)，由分佈域得 \\( c = 45 \\)，代入總和 \\( > 243 \\) 得 \\( 181 + 2b > 243 \\implies b > 31 \\)！",
        explain: "由分佈域：\\( c - 14 = 31 \\implies c = 45 \\)。<br>下半部 4 數為 \\( 14, a, 20, 23 \\)，\\( Q_1 = \\dfrac{a+20}{2} \\)；上半部 4 數為 \\( 30, b, 38, 45 \\)，\\( Q_3 = \\dfrac{b+38}{2} \\)。<br>\\( \\text{IQR} = \\dfrac{b+38}{2} - \\dfrac{a+20}{2} = 17 \\implies b - a = 16 \\implies a = b - 16 \\)。<br>由平均數 \\( > 27 \\)：總和 \\( = 197 + a + b = 181 + 2b > 9 \\times 27 = 243 \\implies 2b > 62 \\implies b > 31 \\)。<br>又因次序限制 \\( 14 \\le a \\le 20 \\) 及 \\( 30 \\le b \\le 38 \\)，得 \\( 30 \\le b \\le 36 \\)。<br>因 \\( b \\) 為整數且 \\( b > 31 \\)，\\( b \\) 的最小可能值為 \\( 32 \\)。"
    },
    {
        id: "stats47", topic: "stats", section: "B", diff: 4,
        q: "A data set \\( S \\) consists of \\( n \\) numbers with mean \\( \\mu \\) and standard deviation \\( \\sigma \\) (where \\( \\sigma > 0 \\)). Every number in \\( S \\) is multiplied by \\( 2 \\), and then a new number \\( 2\\mu \\) is added to the resulting set to form a new data set \\( T \\) of \\( n + 1 \\) numbers. If the standard deviation of \\( T \\) is \\( \\sqrt{3}\\sigma \\), find \\( n \\).",
        opts: ["\\( 2 \\)", "\\( 3 \\)", "\\( 4 \\)", "\\( 6 \\)"],
        ans: 1,
        trick: "乘以 \\( 2 \\) 後離差平方和為 \\( 4n\\sigma^2 \\)，加入新平均數 \\( 2\\mu \\) 不增離差平方和，故 \\( \\frac{4n\\sigma^2}{n+1} = 3\\sigma^2 \\)！",
        explain: "將 \\( S \\) 的每個數據乘以 \\( 2 \\) 後，平均數變為 \\( 2\\mu \\)，標準差變為 \\( 2\\sigma \\)，離差平方和為 \\( n(2\\sigma)^2 = 4n\\sigma^2 \\)。<br>加入等於新平均數的 \\( 2\\mu \\) 後，\\( T \\) 的平均數仍為 \\( 2\\mu \\)，離差平方和維持 \\( 4n\\sigma^2 \\)。<br>故 \\( T \\) 的方差 \\( = \\dfrac{4n\\sigma^2}{n + 1} = (\\sqrt{3}\\sigma)^2 = 3\\sigma^2 \\)。<br>因 \\( \\sigma > 0 \\)，\\( 4n = 3n + 3 \\implies n = 3 \\)。"
    },
    {
        id: "stats48", topic: "stats", section: "B", diff: 4,
        q: "Consider the five numbers \\( 2k - 1,\\ 2k + 3,\\ 2k + 7,\\ 3k + 1,\\ k + 10 \\), where \\( k \\) is a real number. Find the value of \\( k \\) such that the standard deviation of the five numbers is minimum.",
        opts: ["\\( 3 \\)", "\\( 4 \\)", "\\( 4.5 \\)", "\\( 5 \\)"],
        ans: 2,
        trick: "先以 \\( k \\) 表示平均數 \\( 2k+4 \\)，再求離差平方和關於 \\( k \\) 的二次函數極小值（配方法或頂點公式 \\( -\\frac{b}{2a} \\)）！",
        explain: "五個數的總和 \\( = (2k-1)+(2k+3)+(2k+7)+(3k+1)+(k+10) = 10k + 20 \\)，故平均數 \\( \\bar{x} = 2k + 4 \\)。<br>各數據的離差分別為 \\( -5,\\ -1,\\ 3,\\ k - 3,\\ 6 - k \\)。<br>離差平方和 \\( = (-5)^2 + (-1)^2 + 3^2 + (k-3)^2 + (6-k)^2 \\)<br>\\( = 35 + (k^2 - 6k + 9) + (k^2 - 12k + 36) = 2k^2 - 18k + 80 \\)。<br>標準差最小即離差平方和最小，當 \\( k = -\\dfrac{-18}{2(2)} = 4.5 \\) 時達到極小值。"
    }
);
