// Kenneth Mathsland — DSE MC 擴充題庫第 3 批（+32 題，含 6 題 5** 魔王題）：求積法、扇形、角錐、圓錐、平截頭體與相似立體
DSE_MC_BANK.push(
  {
    id: "mens89", topic: "mens", section: "A", diff: 1,
    q: "A sector has radius \\(12\\text{ cm}\\) and angle \\(150^\\circ\\). Find the perimeter of the sector.",
    opts: ["\\(10\\pi\\text{ cm}\\)", "\\((10\\pi + 24)\\text{ cm}\\)", "\\((10\\pi + 12)\\text{ cm}\\)", "\\((60\\pi + 24)\\text{ cm}\\)"],
    ans: 1,
    trick: "扇形周界 = 弧長 + 兩條半徑（\\(+2r\\)），切勿漏加 \\(24\\text{ cm}\\)！",
    explain: "弧長 \\(= 2\\pi(12) \\times \\dfrac{150^\\circ}{360^\\circ} = 24\\pi \\times \\dfrac{5}{12} = 10\\pi\\text{ cm}\\)。扇形周界 \\(= 10\\pi + 2(12) = (10\\pi + 24)\\text{ cm}\\)。答案：B。"
  },
  {
    id: "mens90", topic: "mens", section: "A", diff: 1,
    q: "The radius and arc length of a sector are \\(9\\text{ cm}\\) and \\(8\\pi\\text{ cm}\\) respectively. Find the area of the sector.",
    opts: ["\\(18\\pi\\text{ cm}^2\\)", "\\(72\\pi\\text{ cm}^2\\)", "\\(27\\pi\\text{ cm}^2\\)", "\\(36\\pi\\text{ cm}^2\\)"],
    ans: 3,
    trick: "必背速算公式：扇形面積 \\(= \\dfrac{1}{2} \\times \\text{半徑} \\times \\text{弧長}\\)，不用先求圓心角！",
    explain: "扇形面積 \\(= \\dfrac{1}{2} r \\ell = \\dfrac{1}{2} \\times 9 \\times 8\\pi = 36\\pi\\text{ cm}^2\\)。（亦可先求圓心角 \\(\\theta = \\dfrac{8\\pi}{18\\pi} \\times 360^\\circ = 160^\\circ\\)，再得面積 \\(\\pi(9)^2 \\times \\dfrac{160^\\circ}{360^\\circ} = 36\\pi\\text{ cm}^2\\)。）答案：D。"
  },
  {
    id: "mens91", topic: "mens", section: "A", diff: 1,
    q: "Find the total surface area of a solid hemisphere of radius \\(6\\text{ cm}\\).",
    opts: ["\\(108\\pi\\text{ cm}^2\\)", "\\(72\\pi\\text{ cm}^2\\)", "\\(144\\pi\\text{ cm}^2\\)", "\\(36\\pi\\text{ cm}^2\\)"],
    ans: 0,
    trick: "實心半球總表面面積 = 半球曲面 \\(2\\pi r^2\\) + 平面圓底 \\(\\pi r^2 = 3\\pi r^2\\)！",
    explain: "實心半球體的總表面面積 \\(= 2\\pi r^2 + \\pi r^2 = 3\\pi r^2 = 3\\pi(6)^2 = 108\\pi\\text{ cm}^2\\)。答案：A。"
  },
  {
    id: "mens92", topic: "mens", section: "A", diff: 1,
    q: "The base of a right prism is a trapezium with parallel sides \\(7\\text{ cm}\\) and \\(13\\text{ cm}\\), and perpendicular height \\(6\\text{ cm}\\). If the height of the prism is \\(11\\text{ cm}\\), find the volume of the prism.",
    opts: ["\\(330\\text{ cm}^3\\)", "\\(600\\text{ cm}^3\\)", "\\(660\\text{ cm}^3\\)", "\\(1320\\text{ cm}^3\\)"],
    ans: 2,
    trick: "直立角柱體積 = 底面積 × 高；梯形面積 \\(= \\dfrac{(\\text{上底}+\\text{下底})\\times\\text{高}}{2}\\)。",
    explain: "梯形底面積 \\(= \\dfrac{(7 + 13) \\times 6}{2} = 60\\text{ cm}^2\\)。角柱體積 \\(= 60 \\times 11 = 660\\text{ cm}^3\\)。答案：C。"
  },
  {
    id: "mens93", topic: "mens", section: "A", diff: 1,
    q: "A right circular cone has base radius \\(9\\text{ cm}\\) and height \\(12\\text{ cm}\\). Find the curved surface area of the cone.",
    opts: ["\\(108\\pi\\text{ cm}^2\\)", "\\(135\\pi\\text{ cm}^2\\)", "\\(216\\pi\\text{ cm}^2\\)", "\\(270\\pi\\text{ cm}^2\\)"],
    ans: 1,
    trick: "用畢氏數 \\((9, 12, 15)\\) 求斜高 \\(l = 15\\)，再套 \\(\\pi r l\\)，注意題目只問「曲面面積」！",
    explain: "斜高 \\(l = \\sqrt{9^2 + 12^2} = 15\\text{ cm}\\)。曲面面積 \\(= \\pi r l = \\pi(9)(15) = 135\\pi\\text{ cm}^2\\)。答案：B。"
  },
  {
    id: "mens94", topic: "mens", section: "A", diff: 1,
    q: "The base radii of two similar right circular cylinders are \\(4\\text{ cm}\\) and \\(6\\text{ cm}\\) respectively. If the volume of the smaller cylinder is \\(40\\text{ cm}^3\\), find the volume of the larger cylinder.",
    opts: ["\\(135\\text{ cm}^3\\)", "\\(90\\text{ cm}^3\\)", "\\(60\\text{ cm}^3\\)", "\\(120\\text{ cm}^3\\)"],
    ans: 0,
    trick: "相似立體體積比 = 長度比的立方：\\((4:6)^3 = (2:3)^3 = 8:27\\)！",
    explain: "兩圓柱的長度比為 \\(4 : 6 = 2 : 3\\)，故體積比為 \\(2^3 : 3^3 = 8 : 27\\)。較大圓柱體積 \\(= 40 \\times \\dfrac{27}{8} = 135\\text{ cm}^3\\)。答案：A。"
  },
  {
    id: "mens95", topic: "mens", section: "A", diff: 2,
    q: "A circular sector of radius \\(15\\text{ cm}\\) and angle \\(216^\\circ\\) is folded to form the curved surface of a right circular cone by joining its two straight edges. Find the height of the cone.",
    opts: ["\\(9\\text{ cm}\\)", "\\(10\\text{ cm}\\)", "\\(15\\text{ cm}\\)", "\\(12\\text{ cm}\\)"],
    ans: 3,
    trick: "扇形摺圓錐速算：\\(r = l \\times \\dfrac{\\theta}{360^\\circ} = 9\\)，再由 \\((9, 12, 15)\\) 得高 \\(h = 12\\)！",
    explain: "扇形半徑即圓錐斜高 \\(l = 15\\text{ cm}\\)。因扇形弧長等於圓錐底圓周，\\(2\\pi r = 2\\pi(15) \\times \\dfrac{216^\\circ}{360^\\circ} \\Rightarrow r = 15 \\times \\dfrac{3}{5} = 9\\text{ cm}\\)。故圓錐的高 \\(h = \\sqrt{15^2 - 9^2} = \\sqrt{144} = 12\\text{ cm}\\)。答案：D。"
  },
  {
    id: "mens96", topic: "mens", section: "A", diff: 2,
    q: "A solid metal sphere of radius \\(6\\text{ cm}\\) is melted and recast into \\(n\\) identical solid spheres of radius \\(1.5\\text{ cm}\\) each. Assuming there is no loss of metal, find \\(n\\).",
    opts: ["\\(16\\)", "\\(32\\)", "\\(64\\)", "\\(4\\)"],
    ans: 2,
    trick: "同類立體重鑄直接取半徑比的立方：\\(\\left(\\dfrac{6}{1.5}\\right)^3 = 4^3 = 64\\)，不用寫 \\(\\dfrac{4}{3}\\pi\\)！",
    explain: "大球與小球的半徑比為 \\(6 : 1.5 = 4 : 1\\)，故體積比為 \\(4^3 : 1^3 = 64 : 1\\)。因此可重鑄 \\(n = 64\\) 個小球。答案：C。"
  },
  {
    id: "mens97", topic: "mens", section: "A", diff: 2,
    q: "A solid metal right circular cone of base radius \\(6\\text{ cm}\\) and height \\(15\\text{ cm}\\) is melted and recast into a solid right circular cylinder of base radius \\(5\\text{ cm}\\). Assuming there is no loss of metal, find the height of the cylinder.",
    opts: ["\\(7.2\\text{ cm}\\)", "\\(21.6\\text{ cm}\\)", "\\(6\\text{ cm}\\)", "\\(3.6\\text{ cm}\\)"],
    ans: 0,
    trick: "熔化重鑄體積不變：\\(\\dfrac{1}{3}\\pi(6)^2(15) = \\pi(5)^2 h\\)，別漏圓錐前的 \\(\\dfrac{1}{3}\\)！",
    explain: "圓錐體積 \\(= \\dfrac{1}{3}\\pi(6)^2(15) = 180\\pi\\text{ cm}^3\\)。設圓柱的高為 \\(h\\text{ cm}\\)，則 \\(\\pi(5)^2 h = 180\\pi \\Rightarrow 25h = 180 \\Rightarrow h = 7.2\\text{ cm}\\)。答案：A。"
  },
  {
    id: "mens98", topic: "mens", section: "A", diff: 2,
    q: "A right pyramid has a square base of side \\(10\\text{ cm}\\) and a height of \\(12\\text{ cm}\\). Find the total surface area of the pyramid.",
    opts: ["\\(260\\text{ cm}^2\\)", "\\(360\\text{ cm}^2\\)", "\\(340\\text{ cm}^2\\)", "\\(400\\text{ cm}^2\\)"],
    ans: 1,
    trick: "側面三角形的高（斜高）由 \\(\\sqrt{h^2 + (s/2)^2} = \\sqrt{12^2 + 5^2} = 13\\) 求得，總表面面積別漏加正方形底！",
    explain: "底邊的一半為 \\(\\dfrac{10}{2} = 5\\text{ cm}\\)，故每個側面等腰三角形的高（斜高）為 \\(\\sqrt{12^2 + 5^2} = 13\\text{ cm}\\)。四個側面總面積 \\(= 4 \\times \\dfrac{1}{2} \\times 10 \\times 13 = 260\\text{ cm}^2\\)，底面積 \\(= 10^2 = 100\\text{ cm}^2\\)。總表面面積 \\(= 260 + 100 = 360\\text{ cm}^2\\)。答案：B。"
  },
  {
    id: "mens99", topic: "mens", section: "A", diff: 2,
    q: "A right circular cylindrical tank of base radius \\(8\\text{ cm}\\) contains some water. A solid metal sphere of radius \\(6\\text{ cm}\\) is completely submerged in the water without any overflow. Find the rise in the water level.",
    opts: ["\\(3\\text{ cm}\\)", "\\(6\\text{ cm}\\)", "\\(9\\text{ cm}\\)", "\\(4.5\\text{ cm}\\)"],
    ans: 3,
    trick: "水位上升體積 = 浸沒球體體積：\\(\\pi R^2 \\Delta h = \\dfrac{4}{3}\\pi r^3\\)，約去 \\(\\pi\\) 即得！",
    explain: "球體體積 \\(= \\dfrac{4}{3}\\pi(6)^3 = 288\\pi\\text{ cm}^3\\)。設水位上升 \\(\\Delta h\\text{ cm}\\)，則 \\(\\pi(8)^2 \\Delta h = 288\\pi \\Rightarrow 64\\Delta h = 288 \\Rightarrow \\Delta h = 4.5\\text{ cm}\\)。答案：D。"
  },
  {
    id: "mens100", topic: "mens", section: "A", diff: 2,
    q: "If the radius of a sphere is increased by \\(20\\%\\), find the percentage increase in its volume.",
    opts: ["\\(44\\%\\)", "\\(60\\%\\)", "\\(72.8\\%\\)", "\\(20\\%\\)"],
    ans: 2,
    trick: "體積與半徑三次方成正比：新舊體積比 \\(= 1.2^3 = 1.728\\)，立即看出增加 \\(72.8\\%\\)！",
    explain: "設原半徑為 \\(r\\)，則新半徑為 \\(1.2r\\)。新體積 \\(= \\dfrac{4}{3}\\pi(1.2r)^3 = 1.728 \\times \\dfrac{4}{3}\\pi r^3\\)。故體積的百分增加為 \\((1.728 - 1) \\times 100\\% = 72.8\\%\\)。答案：C。"
  },
  {
    id: "mens101", topic: "mens", section: "A", diff: 2,
    q: "The volumes of two similar solid pyramids are \\(27\\text{ cm}^3\\) and \\(125\\text{ cm}^3\\) respectively. If the total surface area of the larger pyramid is \\(150\\text{ cm}^2\\), find the total surface area of the smaller pyramid.",
    opts: ["\\(54\\text{ cm}^2\\)", "\\(90\\text{ cm}^2\\)", "\\(32.4\\text{ cm}^2\\)", "\\(75\\text{ cm}^2\\)"],
    ans: 0,
    trick: "由體積比轉表面面積比必經兩步：先開立方根（\\(3:5\\)），再平方（\\(9:25\\)）！",
    explain: "兩角錐的長度比為 \\(\\sqrt[3]{27} : \\sqrt[3]{125} = 3 : 5\\)，故總表面面積比為 \\(3^2 : 5^2 = 9 : 25\\)。較小角錐的總表面面積 \\(= 150 \\times \\dfrac{9}{25} = 54\\text{ cm}^2\\)。答案：A。"
  },
  {
    id: "mens102", topic: "mens", section: "A", diff: 2,
    q: "In a circle of radius \\(6\\text{ cm}\\), a chord \\(AB\\) subtends an angle of \\(90^\\circ\\) at the centre \\(O\\). Find the area of the minor segment cut off by the chord \\(AB\\).",
    opts: ["\\((9\\pi - 9)\\text{ cm}^2\\)", "\\((9\\pi - 18)\\text{ cm}^2\\)", "\\((18\\pi - 18)\\text{ cm}^2\\)", "\\((9\\pi - 36)\\text{ cm}^2\\)"],
    ans: 1,
    trick: "弓形面積 = 扇形面積 \\(-\\) 三角形面積，直角三角形面積別漏乘 \\(\\dfrac{1}{2}\\)！",
    explain: "扇形 \\(OAB\\) 的面積 \\(= \\pi(6)^2 \\times \\dfrac{90^\\circ}{360^\\circ} = 9\\pi\\text{ cm}^2\\)。直角 \\(\\triangle OAB\\) 的面積 \\(= \\dfrac{1}{2} \\times 6 \\times 6 = 18\\text{ cm}^2\\)。故劣弓形面積 \\(= (9\\pi - 18)\\text{ cm}^2\\)。答案：B。"
  },
  {
    id: "mens103", topic: "mens", section: "A", diff: 3,
    q: "The base radius and height of a right circular cone are \\(12\\text{ cm}\\) and \\(16\\text{ cm}\\) respectively. A smaller cone of height \\(4\\text{ cm}\\) is cut off from the top by a plane parallel to the base. Find the curved surface area of the remaining frustum.",
    opts: ["\\(180\\pi\\text{ cm}^2\\)", "\\(200\\pi\\text{ cm}^2\\)", "\\(210\\pi\\text{ cm}^2\\)", "\\(225\\pi\\text{ cm}^2\\)"],
    ans: 3,
    trick: "利用相似圓錐曲面面積比 \\(1^2 : 4^2 = 1 : 16\\)，平截頭體曲面面積直接是大圓錐的 \\(\\dfrac{15}{16}\\)！",
    explain: "大圓錐斜高 \\(L = \\sqrt{12^2 + 16^2} = 20\\text{ cm}\\)，曲面面積 \\(= \\pi(12)(20) = 240\\pi\\text{ cm}^2\\)。切去小圓錐與大圓錐的高之比為 \\(4 : 16 = 1 : 4\\)，故曲面面積比為 \\(1^2 : 4^2 = 1 : 16\\)。因此平截頭體的曲面面積 \\(= 240\\pi \\times \\left(1 - \\dfrac{1}{16}\\right) = 240\\pi \\times \\dfrac{15}{16} = 225\\pi\\text{ cm}^2\\)。答案：D。"
  },
  {
    id: "mens104", topic: "mens", section: "A", diff: 3,
    q: "A frustum of a right circular cone has upper base radius \\(3\\text{ cm}\\), lower base radius \\(6\\text{ cm}\\) and height \\(8\\text{ cm}\\). Find the volume of the frustum.",
    opts: ["\\(144\\pi\\text{ cm}^3\\)", "\\(192\\pi\\text{ cm}^3\\)", "\\(168\\pi\\text{ cm}^3\\)", "\\(120\\pi\\text{ cm}^3\\)"],
    ans: 2,
    trick: "補回頂部小圓錐：半徑比 \\(3:6 = 1:2\\)，故小圓錐高 \\(= 8\\)、大圓錐高 \\(= 16\\)，體積是大圓錐的 \\(\\dfrac{7}{8}\\)！",
    explain: "將平截頭體補全成一個大圓錐。設頂部小圓錐的高為 \\(h_1\\)，由相似三角形得 \\(\\dfrac{h_1}{h_1 + 8} = \\dfrac{3}{6} = \\dfrac{1}{2} \\Rightarrow h_1 = 8\\text{ cm}\\)，故大圓錐高為 \\(16\\text{ cm}\\)。大圓錐體積 \\(= \\dfrac{1}{3}\\pi(6)^2(16) = 192\\pi\\text{ cm}^3\\)。因小、大圓錐體積比為 \\(1^3 : 2^3 = 1 : 8\\)，平截頭體體積 \\(= 192\\pi \\times \\dfrac{7}{8} = 168\\pi\\text{ cm}^3\\)。答案：C。"
  },
  {
    id: "mens105", topic: "mens", section: "A", diff: 3,
    q: "If the base radius of a right circular cone is decreased by \\(10\\%\\) and its height is increased by \\(25\\%\\), find the percentage change in the volume of the cone.",
    opts: ["Increases by 1.25%", "Decreases by 1.25%", "Increases by 12.5%", "Decreases by 5%"],
    ans: 0,
    trick: "體積 \\(\\propto r^2 h\\)，直接代乘數因子：\\((0.9)^2 \\times 1.25 = 0.81 \\times 1.25 = 1.0125\\)（即增加 \\(1.25\\%\\)）！",
    explain: "設原底半徑及高分別為 \\(r\\) 及 \\(h\\)，原體積 \\(V = \\dfrac{1}{3}\\pi r^2 h\\)。新底半徑為 \\(0.9r\\)，新高為 \\(1.25h\\)，新體積 \\(= \\dfrac{1}{3}\\pi(0.9r)^2(1.25h) = (0.81 \\times 1.25)V = 1.0125V\\)。故百分變化為 \\((1.0125 - 1) \\times 100\\% = +1.25\\%\\)，即增加 \\(1.25\\%\\)。答案：A。"
  },
  {
    id: "mens106", topic: "mens", section: "A", diff: 3,
    q: "An inverted right circular conical vessel of height \\(18\\text{ cm}\\) contains water to a depth of \\(12\\text{ cm}\\). If the volume of water in the vessel is \\(64\\text{ cm}^3\\), find the capacity of the vessel.",
    opts: ["\\(144\\text{ cm}^3\\)", "\\(216\\text{ cm}^3\\)", "\\(96\\text{ cm}^3\\)", "\\(192\\text{ cm}^3\\)"],
    ans: 1,
    trick: "倒置圓錐內的水與容器本身必相似：深度比 \\(12:18 = 2:3\\) \\(\\Rightarrow\\) 體積比 \\(8:27\\)！",
    explain: "水形成的小圓錐與整個圓錐容器相似，高之比為 \\(12 : 18 = 2 : 3\\)，故體積比為 \\(2^3 : 3^3 = 8 : 27\\)。容器的容量 \\(= 64 \\times \\dfrac{27}{8} = 216\\text{ cm}^3\\)。答案：B。"
  },
  {
    id: "mens107", topic: "mens", section: "A", diff: 3,
    q: "A right pyramid \\(VABCD\\) has a square base \\(ABCD\\) of side \\(12\\text{ cm}\\), and each slant edge is \\(11\\text{ cm}\\) long. Find the volume of the pyramid.",
    opts: ["\\(528\\text{ cm}^3\\)", "\\(432\\text{ cm}^3\\)", "\\(1008\\text{ cm}^3\\)", "\\(336\\text{ cm}^3\\)"],
    ans: 3,
    trick: "高、斜稜與「底面半對角線」（不是半邊長！）構成直角三角形：\\(h = \\sqrt{11^2 - (6\\sqrt{2})^2} = 7\\)！",
    explain: "正方形底面的對角線長為 \\(12\\sqrt{2}\\text{ cm}\\)，其一半為 \\(6\\sqrt{2}\\text{ cm}\\)。由畢氏定理，角錐的高 \\(h = \\sqrt{11^2 - (6\\sqrt{2})^2} = \\sqrt{121 - 72} = \\sqrt{49} = 7\\text{ cm}\\)。故體積 \\(= \\dfrac{1}{3} \\times 12^2 \\times 7 = 48 \\times 7 = 336\\text{ cm}^3\\)。答案：D。"
  },
  {
    id: "mens108", topic: "mens", section: "A", diff: 3,
    q: "A hollow metal cylindrical pipe has length \\(20\\text{ cm}\\), inner radius \\(3\\text{ cm}\\) and outer radius \\(5\\text{ cm}\\). Find the total surface area of the pipe (including the inner curved surface, outer curved surface and two circular ring ends).",
    opts: ["\\(320\\pi\\text{ cm}^2\\)", "\\(232\\pi\\text{ cm}^2\\)", "\\(352\\pi\\text{ cm}^2\\)", "\\(336\\pi\\text{ cm}^2\\)"],
    ans: 2,
    trick: "空心水管總表面面積有三部分：外曲面 + 內曲面 + 兩個環形端面，切勿漏算內曲面或其中一個環底！",
    explain: "外曲面面積 \\(= 2\\pi(5)(20) = 200\\pi\\text{ cm}^2\\)；內曲面面積 \\(= 2\\pi(3)(20) = 120\\pi\\text{ cm}^2\\)；兩個環形端面總面積 \\(= 2 \\times \\pi(5^2 - 3^2) = 32\\pi\\text{ cm}^2\\)。總表面面積 \\(= 200\\pi + 120\\pi + 32\\pi = 352\\pi\\text{ cm}^2\\)。答案：C。"
  },
  {
    id: "mens109", topic: "mens", section: "B", diff: 3,
    q: "A paper sector of radius \\(10\\text{ cm}\\) and angle \\(216^\\circ\\) is folded to form the curved surface of a right circular cone without overlapping. Find the volume of the cone formed.",
    opts: ["\\(96\\pi\\text{ cm}^3\\)", "\\(120\\pi\\text{ cm}^3\\)", "\\(288\\pi\\text{ cm}^3\\)", "\\(60\\pi\\text{ cm}^3\\)"],
    ans: 0,
    trick: "先求底半徑 \\(r = 10 \\times \\dfrac{216}{360} = 6\\)，再用 \\((6, 8, 10)\\) 得高 \\(h = 8\\)，最後套 \\(\\dfrac{1}{3}\\pi r^2 h\\)！",
    explain: "圓錐斜高 \\(l = 10\\text{ cm}\\)。底半徑 \\(r = 10 \\times \\dfrac{216^\\circ}{360^\\circ} = 6\\text{ cm}\\)。由畢氏定理，圓錐的高 \\(h = \\sqrt{10^2 - 6^2} = 8\\text{ cm}\\)。故體積 \\(= \\dfrac{1}{3}\\pi(6)^2(8) = 96\\pi\\text{ cm}^3\\)。答案：A。"
  },
  {
    id: "mens110", topic: "mens", section: "B", diff: 3,
    q: "An inverted right circular conical vessel contains water to a depth of \\(4\\text{ cm}\\). More water is poured into the vessel until the volume of water becomes \\(27\\) times its original volume (without overflowing). Find the rise in the water level.",
    opts: ["\\(12\\text{ cm}\\)", "\\(8\\text{ cm}\\)", "\\(16\\text{ cm}\\)", "\\(32\\text{ cm}\\)"],
    ans: 1,
    trick: "體積變 27 倍 \\(\\Rightarrow\\) 水深變 \\(\\sqrt[3]{27} = 3\\) 倍（\\(12\\text{ cm}\\)），題目問「水位上升」要減去原本的 \\(4\\text{ cm}\\)！",
    explain: "因倒水前後的水皆形成相似圓錐，體積比為 \\(1 : 27\\)，故水深比為 \\(\\sqrt[3]{1} : \\sqrt[3]{27} = 1 : 3\\)。新水深為 \\(4 \\times 3 = 12\\text{ cm}\\)，因此水位上升了 \\(12 - 4 = 8\\text{ cm}\\)。答案：B。"
  },
  {
    id: "mens111", topic: "mens", section: "B", diff: 3,
    q: "A frustum of a right pyramid has a square upper base of side \\(4\\text{ cm}\\), a square lower base of side \\(8\\text{ cm}\\), and a height of \\(6\\text{ cm}\\). Find the volume of the frustum.",
    opts: ["\\(256\\text{ cm}^3\\)", "\\(192\\text{ cm}^3\\)", "\\(240\\text{ cm}^3\\)", "\\(224\\text{ cm}^3\\)"],
    ans: 3,
    trick: "補全成大角錐：上下底邊比 \\(4:8 = 1:2\\)，故大角錐高 \\(= 12\\)，平截頭體體積為大角錐的 \\(\\dfrac{7}{8}\\)！",
    explain: "將平截頭體補全成一個大正四角錐。設頂部小角錐高為 \\(h_1\\)，由相似比得 \\(\\dfrac{h_1}{h_1 + 6} = \\dfrac{4}{8} = \\dfrac{1}{2} \\Rightarrow h_1 = 6\\text{ cm}\\)，故大角錐高為 \\(12\\text{ cm}\\)。大角錐體積 \\(= \\dfrac{1}{3}(8^2)(12) = 256\\text{ cm}^3\\)，小角錐體積 \\(= \\dfrac{1}{3}(4^2)(6) = 32\\text{ cm}^3\\)。故平截頭體體積 \\(= 256 - 32 = 224\\text{ cm}^3\\)。答案：D。"
  },
  {
    id: "mens112", topic: "mens", section: "B", diff: 3,
    q: "Three solid metal spheres of radii \\(3\\text{ cm}\\), \\(4\\text{ cm}\\) and \\(5\\text{ cm}\\) are melted and recast into a single solid sphere. Assuming there is no loss of metal, find the surface area of the new sphere.",
    opts: ["\\(200\\pi\\text{ cm}^2\\)", "\\(72\\pi\\text{ cm}^2\\)", "\\(144\\pi\\text{ cm}^2\\)", "\\(288\\pi\\text{ cm}^2\\)"],
    ans: 2,
    trick: "熟記神仙恆等式 \\(3^3 + 4^3 + 5^3 = 6^3\\)，秒得新半徑 \\(R = 6\\)，再代 \\(4\\pi R^2\\)！",
    explain: "設新球體半徑為 \\(R\\text{ cm}\\)。由體積守恆，\\(\\dfrac{4}{3}\\pi R^3 = \\dfrac{4}{3}\\pi(3^3 + 4^3 + 5^3) \\Rightarrow R^3 = 27 + 64 + 125 = 216 \\Rightarrow R = 6\\text{ cm}\\)。故新球體的表面面積 \\(= 4\\pi(6)^2 = 144\\pi\\text{ cm}^2\\)。答案：C。"
  },
  {
    id: "mens113", topic: "mens", section: "B", diff: 3,
    q: "A solid right circular cylinder has the same volume as a solid sphere of radius \\(r\\). If the base radius of the cylinder is also \\(r\\), find the ratio of the total surface area of the cylinder to the surface area of the sphere.",
    opts: ["\\(7 : 6\\)", "\\(4 : 3\\)", "\\(3 : 2\\)", "\\(2 : 3\\)"],
    ans: 0,
    trick: "由體積相等先秒出 \\(h = \\dfrac{4}{3}r\\)，圓柱總表面面積記得要加「上下兩個圓底」\\(2\\pi r^2\\)！",
    explain: "設圓柱的高為 \\(h\\)。因體積相等，\\(\\pi r^2 h = \\dfrac{4}{3}\\pi r^3 \\Rightarrow h = \\dfrac{4}{3}r\\)。圓柱總表面面積 \\(= 2\\pi r^2 + 2\\pi r h = 2\\pi r^2 + 2\\pi r\\left(\\dfrac{4}{3}r\\right) = \\dfrac{14}{3}\\pi r^2\\)。球體表面面積 \\(= 4\\pi r^2 = \\dfrac{12}{3}\\pi r^2\\)。故所求之比為 \\(\\dfrac{14}{3} : \\dfrac{12}{3} = 7 : 6\\)。答案：A。"
  },
  {
    id: "mens114", topic: "mens", section: "B", diff: 3,
    q: "A right circular cone is divided into three parts by two planes parallel to its base that trisect its height (into three equal heights). Find the ratio of the volumes of the three parts from top to bottom.",
    opts: ["\\(1 : 3 : 5\\)", "\\(1 : 7 : 19\\)", "\\(1 : 8 : 27\\)", "\\(1 : 4 : 9\\)"],
    ans: 1,
    trick: "三等分高 \\(\\Rightarrow\\) 由頂到底累積體積比 \\(1^3 : 2^3 : 3^3 = 1 : 8 : 27\\)，逐層相減即得 \\(1 : 7 : 19\\)！",
    explain: "從頂點起計，三個相似圓錐的高之比為 \\(1 : 2 : 3\\)，故其體積比為 \\(1^3 : 2^3 : 3^3 = 1 : 8 : 27\\)。因此由上至下三部分的體積比為 \\(1 : (8 - 1) : (27 - 8) = 1 : 7 : 19\\)。答案：B。"
  },
  {
    id: "mens115", topic: "mens", section: "B", diff: 4,
    q: "A solid frustum of a right circular cone has upper base radius \\(5\\text{ cm}\\), lower base radius \\(10\\text{ cm}\\) and height \\(12\\text{ cm}\\). Find the total surface area of the frustum.",
    opts: ["\\(195\\pi\\text{ cm}^2\\)", "\\(295\\pi\\text{ cm}^2\\)", "\\(220\\pi\\text{ cm}^2\\)", "\\(320\\pi\\text{ cm}^2\\)"],
    ans: 3,
    trick: "實心平截頭體總表面面積 = 曲面 \\(\\pi(R+r)l_f\\) + 上圓底 \\(\\pi r^2\\) + 下圓底 \\(\\pi R^2\\)，先用 \\((5, 12, 13)\\) 求斜高！",
    explain: "平截頭體的斜高 \\(l_f = \\sqrt{(10 - 5)^2 + 12^2} = \\sqrt{25 + 144} = 13\\text{ cm}\\)。將平截頭體補全成大圓錐（大圓錐斜高 \\(26\\text{ cm}\\)，頂部小圓錐斜高 \\(13\\text{ cm}\\)），曲面面積 \\(= \\pi(10)(26) - \\pi(5)(13) = 260\\pi - 65\\pi = 195\\pi\\text{ cm}^2\\)。加上上底面積 \\(\\pi(5)^2 = 25\\pi\\text{ cm}^2\\) 及下底面積 \\(\\pi(10)^2 = 100\\pi\\text{ cm}^2\\)，總表面面積 \\(= 195\\pi + 25\\pi + 100\\pi = 320\\pi\\text{ cm}^2\\)。答案：D。"
  },
  {
    id: "mens116", topic: "mens", section: "B", diff: 4,
    q: "A closed right circular conical container of height \\(12\\text{ cm}\\) stands with its circular base on a horizontal table. It contains water to a depth of \\(6\\text{ cm}\\). When the container is inverted so that its vertex points vertically downwards, find the depth of the water.",
    opts: ["\\(6\\text{ cm}\\)", "\\(9\\text{ cm}\\)", "\\(6\\sqrt[3]{7}\\text{ cm}\\)", "\\(6\\sqrt{7}\\text{ cm}\\)"],
    ans: 2,
    trick: "5** 圓錐倒轉神器：正放時先算頂部「空氣圓錐」佔 \\((1/2)^3 = 1/8\\)，故水佔 \\(7/8\\)，倒轉後水深 \\(= 12\\sqrt[3]{7/8}\\)！",
    explain: "正放時，容器頂部無水部分是一個高為 \\(12 - 6 = 6\\text{ cm}\\) 的相似小圓錐，其體積佔總容量的 \\(\\left(\\dfrac{6}{12}\\right)^3 = \\dfrac{1}{8}\\)。故水的體積佔總容量的 \\(1 - \\dfrac{1}{8} = \\dfrac{7}{8}\\)。當容器倒轉後，水位於底部並形成一個相似圓錐；設此時水深為 \\(d\\text{ cm}\\)，則 \\(\\left(\\dfrac{d}{12}\\right)^3 = \\dfrac{7}{8} \\Rightarrow \\dfrac{d}{12} = \\dfrac{\\sqrt[3]{7}}{2} \\Rightarrow d = 6\\sqrt[3]{7}\\text{ cm}\\)。答案：C。"
  },
  {
    id: "mens117", topic: "mens", section: "B", diff: 4,
    q: "A solid sphere is inscribed in a right circular cone of base radius \\(6\\text{ cm}\\) and height \\(8\\text{ cm}\\) (touching the base and the curved surface of the cone). Find the ratio of the volume of the sphere to the volume of the cone.",
    opts: ["\\(3 : 8\\)", "\\(1 : 2\\)", "\\(3 : 4\\)", "\\(9 : 16\\)"],
    ans: 0,
    trick: "取軸截面化為等腰三角形（底 12、腰 10、高 8）的內切圓，用 \\(r = \\dfrac{\\text{面積}}{\\text{半周界}} = \\dfrac{48}{16} = 3\\) 秒殺！",
    explain: "圓錐斜高 \\(l = \\sqrt{6^2 + 8^2} = 10\\text{ cm}\\)。考慮過圓錐軸線的縱截面，得一個底為 \\(12\\text{ cm}\\)、兩腰各為 \\(10\\text{ cm}\\)、高為 \\(8\\text{ cm}\\) 的等腰三角形，其內切圓半徑即為球體半徑 \\(r\\)。由相似三角形，\\(\\dfrac{r}{8 - r} = \\dfrac{6}{10} = \\dfrac{3}{5} \\Rightarrow 5r = 24 - 3r \\Rightarrow r = 3\\text{ cm}\\)。球體體積 \\(= \\dfrac{4}{3}\\pi(3)^3 = 36\\pi\\text{ cm}^3\\)，圓錐體積 \\(= \\dfrac{1}{3}\\pi(6)^2(8) = 96\\pi\\text{ cm}^3\\)。故所求體積比為 \\(36\\pi : 96\\pi = 3 : 8\\)。答案：A。"
  },
  {
    id: "mens118", topic: "mens", section: "B", diff: 4,
    q: "All edges of a right square pyramid (all \\(4\\) base edges and all \\(4\\) slant edges) have length \\(6\\text{ cm}\\). Find the volume of the pyramid.",
    opts: ["\\(36\\sqrt{3}\\text{ cm}^3\\)", "\\(36\\sqrt{2}\\text{ cm}^3\\)", "\\(72\\text{ cm}^3\\)", "\\(108\\sqrt{2}\\text{ cm}^3\\)"],
    ans: 1,
    trick: "底面半對角線為 \\(3\\sqrt{2}\\)，切勿誤用側面等邊三角形的高 \\(3\\sqrt{3}\\) 作為角錐的高！",
    explain: "正方形底面的面積為 \\(6^2 = 36\\text{ cm}^2\\)，半對角線長為 \\(\\dfrac{6\\sqrt{2}}{2} = 3\\sqrt{2}\\text{ cm}\\)。由畢氏定理，角錐的高 \\(h = \\sqrt{6^2 - (3\\sqrt{2})^2} = \\sqrt{36 - 18} = \\sqrt{18} = 3\\sqrt{2}\\text{ cm}\\)。故體積 \\(= \\dfrac{1}{3} \\times 36 \\times 3\\sqrt{2} = 36\\sqrt{2}\\text{ cm}^3\\)。答案：B。"
  },
  {
    id: "mens119", topic: "mens", section: "B", diff: 4,
    q: "A solid frustum of a right pyramid has a square upper base of side \\(6\\text{ cm}\\), a square lower base of side \\(14\\text{ cm}\\), and a height of \\(3\\text{ cm}\\). Find the total surface area of the frustum.",
    opts: ["\\(200\\text{ cm}^2\\)", "\\(352\\text{ cm}^2\\)", "\\(396\\text{ cm}^2\\)", "\\(432\\text{ cm}^2\\)"],
    ans: 3,
    trick: "每個側面是等腰梯形：半邊長差 \\(= \\dfrac{14 - 6}{2} = 4\\)，配高 \\(3\\) 得側面斜高 \\(5\\)，最後別漏加「上下兩個正方形底」！",
    explain: "上下兩底半邊長之差為 \\(\\dfrac{14 - 6}{2} = 4\\text{ cm}\\)。由畢氏定理，每個側面等腰梯形的斜高為 \\(\\sqrt{3^2 + 4^2} = 5\\text{ cm}\\)。每個側面面積 \\(= \\dfrac{(6 + 14) \\times 5}{2} = 50\\text{ cm}^2\\)，故四個側面總面積 \\(= 4 \\times 50 = 200\\text{ cm}^2\\)。加上上底面積 \\(6^2 = 36\\text{ cm}^2\\) 及下底面積 \\(14^2 = 196\\text{ cm}^2\\)，總表面面積 \\(= 200 + 36 + 196 = 432\\text{ cm}^2\\)。答案：D。"
  },
  {
    id: "mens120", topic: "mens", section: "B", diff: 4,
    q: "A solid right circular cone and a solid sphere have the same radius \\(r\\) and the same total surface area. The curved surface of the cone is cut along a slant edge and flattened into a circular sector. Find the angle of the sector.",
    opts: ["\\(90^\\circ\\)", "\\(108^\\circ\\)", "\\(120^\\circ\\)", "\\(180^\\circ\\)"],
    ans: 2,
    trick: "實心圓錐總表面面積別忘記加底圓 \\(\\pi r^2\\)！\\(\\pi r^2 + \\pi r l = 4\\pi r^2 \\Rightarrow l = 3r \\Rightarrow \\theta = 360^\\circ \\times \\dfrac{r}{l} = 120^\\circ\\)。",
    explain: "設圓錐的斜高為 \\(l\\)。因實心圓錐與實心球體的總表面面積相等，故 \\(\\pi r^2 + \\pi r l = 4\\pi r^2 \\Rightarrow \\pi r l = 3\\pi r^2 \\Rightarrow l = 3r\\)。將圓錐曲面展開成半徑為 \\(l\\)、圓心角為 \\(\\theta\\) 的扇形，其弧長等於底圓周，即 \\(2\\pi l \\times \\dfrac{\\theta}{360^\\circ} = 2\\pi r \\Rightarrow \\theta = 360^\\circ \\times \\dfrac{r}{l} = 360^\\circ \\times \\dfrac{1}{3} = 120^\\circ\\)。答案：C。"
  }
);
