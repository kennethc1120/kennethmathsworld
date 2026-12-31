/* Shared ZH / EN full-page translation engine for HKDSE Mindmaps (Ch.11–16)
 * - Persists choice in localStorage ('mm-lang' = 'zh' | 'en')
 * - Preserves 100% of DOM structure, Tailwind classes, SVGs, expand/collapse & mask state
 * - Translates static text, attributes, document.title, and dynamic simulator outputs
 */
(function () {
  "use strict";

  const STORAGE_KEY = "mm-lang";

  // Exact normalized string map (whitespace-collapsed) covering Ch.11-12, Ch.13, Ch.14, Ch.15-16
  const EXACT_MAP = {
    "成比例關係": "Proportional relations",
    "：等值線為鉛垂線": ": iso-profit/cost line is vertical: ",
    "等值線為鉛垂線": "Iso-profit/cost line is vertical: ",
    "不可用斜截式／上下平移判讀，須改為左右平移！": "DO NOT use slope-intercept / vertical sliding — slide LEFT or RIGHT!",
    "（空集）或": " (empty set) or ",
    "且": " and ",
    "，水上/兩側）→": ", above sea / outer sides) → ",
    "，水下/中間）→": ", under sea / middle) → ",
    "（同圓或等圓內）": " (in the same or equal circles)",
    "（必須係": " (must be ",
    "，再計": ", then ",
    "有 1 解；": " gives 1 solution; ",
    "無解。": " gives no solution.",
    "）⇔ 同號": ") ⇔ same sign",
    "AB ≥ 0 且 B ≠ 0": "AB ≥ 0 and B ≠ 0",
    "同理）。": " similarly).",
    "直線 AB（": "Line AB (",
    "（弦不是直徑）": " (chord is not a diameter)",
    "（同圓或等圓內）": " (in the same or equal circles)",
    "（同線段同側）": " (on the same side of the line segment)",
    "（半徑 OT ⊥ 切線於切點 T）": " (radius OT ⊥ tangent at point of contact T)",
    "相等關係（三者互推 · 同圓或等圓內）": "Equal relations (all three imply each other · same or equal circles)",
    "（設": " (assuming ",
    "AB > 0 且 B ≠ 0": "AB > 0 and B ≠ 0",
    "；": "; ",
    "恆成立（確為二次式": "always true (quadratic with ",
    "）⇔": ") ⇔ ",
    "若意思係 x 在 2 與 5 之外，應寫": "If x lies outside 2 and 5, write ",
    "，不可寫成": "; never write ",
    "或": " or ",
    "（空集）。": " (empty set).",
    "預設 2：雙頂點極值與格點 (2.71, 2.86)": "Preset 2: Dual-Vertex Optima & Lattice (2.71, 2.86)",
    "雙頂點極值與格點": "Dual-Vertex Optima & Lattice",
    "比較。（前提：": " and compare. (Preconditions: ",
    "可行域非空、目標有界、最優值能達到": "non-empty feasible region, bounded objective, optimum attained",
    "；嚴格不等式開邊界不可直接套用！）": "; cannot apply directly to strict/open boundaries!)",
    "與某條": " equals a ",
    "最優方向支撐邊": "supporting edge in the optimal direction",
    "斜率相同且該邊為": " and that edge is a ",
    "實線包含邊界": "solid (included) boundary",
    "時，該邊上的": ", ",
    "；若為虛線邊界，邊上點唔係可行解！": "; points on a dashed boundary are NOT feasible!",
    "直角、": "right, ",
    "（000°–359°）；羅盤": " (000°–359°); Compass ",
    "（": " (",
    "B 必須喺平面 π 上": "B must lie on plane π",
    "）與其在 π 上之": ") and its ",
    "點 O 在平面上，P 沿底面線段 AB 移動，垂高": "Point O lies on the plane; as P moves along segment AB with fixed height ",
    "固定，仰角 θ 滿足": ", angle of elevation θ satisfies ",
    "最大傾角出現於 O 到 AB 的": "Max inclination occurs at the ",
    "；若垂足在線段 AB 之外，最大值出現於": "; if the foot lies outside segment AB, max occurs at the ",
    "較近端點": "nearer endpoint",
    "搜尋：Heron, 兩解, bearing, 投影...": "Search: Heron, SSA, bearing, projection...",
    // ===== Common UI & Controls =====
    "全部展開": "Expand All",
    "全部收合": "Collapse All",
    "重設篩選": "Reset Filter",
    "全部重新遮蓋": "Re-mask All",
    "全部": "All",
    "全部 All": "All",
    "全部 (All)": "All",
    "全部顯示 (All)": "Show All",
    "收起 ✕": "Hide ✕",
    "收合面板 ✕": "Collapse Panel ✕",
    "即時模擬器": "Interactive Simulator",
    "隱藏模擬器": "Hide Simulator",
    "即時模擬器 ▼": "Show Simulator ▼",
    "收合模擬器 ▲": "Hide Simulator ▲",
    "收合 互動模擬實驗室 ▲": "Hide Interactive Lab ▲",
    "展開 互動模擬實驗室 ▼": "Open Interactive Lab ▼",
    "記憶遮罩：關": "Memory Mask: OFF",
    "記憶遮罩：開": "Memory Mask: ON",
    "背誦遮罩：關": "Memory Mask: OFF",
    "背誦遮罩：開": "Memory Mask: ON",
    "🙈 背誦遮罩：關": "🙈 Memory Mask: OFF",
    "🙈 背誦遮罩：開": "🙈 Memory Mask: ON",
    "列印 / 匯出 PDF (A4 橫向)": "Print / Export PDF (A4 Landscape)",
    "列印 A4 橫向": "Print A4 Landscape",
    "🖨️ 列印 A4 橫向": "🖨️ Print A4 Landscape",
    "🖨️ 列印 A4 橫向 / 匯出 PDF": "🖨️ Print A4 Landscape / Export PDF",
    "找不到符合關鍵字的節點，請嘗試其他中英文詞彙。": "No matching nodes found. Try another keyword.",
    "找不到符合關鍵字的節點，請試試其他中英文術語。": "No matching nodes found. Try another math term.",
    "例：": "e.g. ",
    "條件": "Condition",
    "情況": "Case",
    "狀態": "Status",
    "說明": "Description",
    "符號": "Symbol",
    "無效": "Invalid",
    "有效": "Valid",

    // ===== Ch.11 & Ch.12 =====
    "Ch.11 & Ch.12 圓的幾何整合互動思維導圖 | HKDSE S5 Math": "Ch.11 & Ch.12 Circle Geometry Interactive Mind Map | HKDSE S5 Math",
    "Ch.11 & Ch.12 圓的幾何整合思維導圖": "Ch.11 & Ch.12 Circle Geometry Mind Map",
    "HKDSE S5 Math (補3衝4/5) • 中英對照 + DSE 官方理由縮寫 + 實戰觸發器": "HKDSE S5 Math • Full English Mode + Official DSE Reasons + Exam Triggers",
    "Ch.11 圓的基本性質": "Ch.11 Circle Properties",
    "Ch.12 圓的切線": "Ch.12 Tangents to Circles",
    "★ 逆定理／證明專用": "★ Converses & Proofs",
    "三角形四心": "Four Centres of △",
    "⚡ 解題觸發器": "⚡ Exam Triggers",
    "中五數學 Ch.11 & Ch.12 圓的幾何整合思維導圖 (HKDSE 補3衝4/5)": "S5 Math Ch.11 & Ch.12 Circle Geometry Integrated Mind Map (HKDSE)",
    "A4 橫向溫習總覽": "A4 Landscape Revision Sheet",
    "圓的幾何總覽（Ch.11 + Ch.12）": "Circle Geometry Overview (Ch.11 + Ch.12)",
    "記憶遮罩模式已開啟：": "Memory Mask Mode is ON:",
    "所有英文 DSE 理由縮寫已模糊隱藏，": "All official DSE reason tags are blurred. ",
    "點擊單個灰色標籤": "Click any grey tag",
    "即可偷看核對！": " to reveal and check!",
    "主分支 1 • Ch.11": "Branch 1 • Ch.11",
    "圓的基本性質": "Basic Properties of Circles",
    "1. 弦與圓心": "1. Chords & Centre",
    "垂線平分弦": "Perpendicular from centre bisects chord",
    "中點連線垂直": "Line joining centre to mid-pt. ⊥ chord",
    "垂直平分線過圓心": "⊥ bisector of chord passes through centre",
    "等弦與弦心距": "Equal chords & equidistant from centre",
    "逆: chords equidistant from centre are equal": "Converse: chords equidistant from centre are equal",
    "2. 圓上的角": "2. Angles in a Circle",
    "圓心角與圓周角（2倍關係）": "Angle at centre = 2 × Angle at circumference",
    "半圓上的角 (= 90°)": "Angle in semi-circle (= 90°)",
    "逆(證直徑): converse of ∠ in semi-circle": "Converse (prove diameter): converse of ∠ in semi-circle",
    "同弓形內的角（同弧所對圓周角相等）": "Angles in the same segment (subtended by same arc)",
    "3. 弧、弦與角的關係": "3. Arcs, Chords & Angles",
    "相等關係（三者互推）": "Equal relations (all three imply each other)",
    "成比例關係": "Proportional relations",
    "⚠️ 警示：只限「弧與角」成比例，「弦」不成比例！": "⚠️ Warning: Only arcs & angles are proportional — CHORDS are NOT proportional!",
    "4. 圓內接四邊形": "4. Cyclic Quadrilaterals",
    "對角互補 (A + C = 180°)": "Opposite angles supplementary (A + C = 180°)",
    "外角等於內對角": "Exterior angle = Interior opposite angle",
    "5. 證明四點共圓": "5. Tests for Concyclic Points",
    "★ 解釋題必考": "★ Must-Know for Proofs",
    "同側張角相等": "Equal angles subtended on the same side",
    "對角互補": "Opposite angles supplementary",
    "主分支 2 • Ch.12": "Branch 2 • Ch.12",
    "圓的切線": "Tangents to Circles",
    "1. 切線核心性質": "1. Core Tangent Properties",
    "切線垂直半徑": "Tangent ⊥ Radius",
    "逆(證切線): converse of tangent ⊥ radius": "Converse (prove tangent): converse of tangent ⊥ radius",
    "圓外一點 T 作兩條切線 TA, TB": "Two tangents TA, TB from external point T",
    "切線等長：": "Equal tangents: ",
    "OT 平分夾角：": "OT bisects ∠ATB: ",
    "OT 平分圓心角：": "OT bisects ∠AOB: ",
    "2. 交錯弓形的圓周角": "2. Angle in Alternate Segment",
    "弦切角 = 內對角": "Tangent-chord angle = Angle in alternate segment",
    "逆(證切線): converse of ∠ in alt. segment": "Converse (prove tangent): converse of ∠ in alt. segment",
    "3. 三角形四心": "3. Four Centres of a Triangle",
    "內心 Incentre (I)": "Incentre (I)",
    "永遠在△內": "Always inside △",
    "角平分線": "Angle bisectors",
    "交點｜內切圓圓心（到三邊等距）": " intersection | Incircle centre (equidistant to 3 sides)",
    "外心 Circumcentre (O)": "Circumcentre (O)",
    "直角:斜邊中點": "Right △: mid-pt. of hyp.",
    "垂直平分線": "⊥ bisectors",
    "交點｜外接圓圓心（到三頂點等距）｜銳角內、鈍角外": " intersection | Circumcircle centre (equidistant to 3 vertices) | Acute: in, Obtuse: out",
    "形心／重心 Centroid (G)": "Centroid (G)",
    "中線": "Medians",
    "交點｜以": " intersection | divides medians in ",
    "分中線": "",
    "垂心 Orthocentre (H)": "Orthocentre (H)",
    "直角:直角頂點": "Right △: right-angle vertex",
    "高線": "Altitudes",
    "交點｜銳角內、鈍角外": " intersection | Acute: inside, Obtuse: outside",
    "主分支 3 • 實戰連繫": "Branch 3 • Exam Strategy",
    "跨課題解題觸發器": "Cross-Topic Problem Triggers",
    "🔍 見到「直徑 (Diameter)」": "🔍 See \"Diameter\"",
    "➔ 連圓周角得": "➔ Join to circumference for ",
    "⚠️ 陷阱：忘記自己加輔助線把直徑兩端連到圓周上。": "⚠️ Trap: Forgetting to draw the auxiliary line joining the diameter endpoints to the circumference.",
    "🔍 見到「圓心 + 切線」": "🔍 See \"Centre + Tangent\"",
    "➔ 連切點半徑得": "➔ Join centre to point of contact for ",
    "⚠️ 陷阱：誤把非切點的半徑當成垂直。": "⚠️ Trap: Assuming a radius not meeting the point of contact is perpendicular.",
    "🔍 見到「切線 + 內接三角形」": "🔍 See \"Tangent + Inscribed Triangle\"",
    "➔ 鎖定弦切角轉角": "➔ Spot angle in alternate segment",
    "⚠️ 陷阱：認錯「對面」的圓周角（應找切線與弦所夾弧對面的角）。": "⚠️ Trap: Picking the wrong opposite angle (must face the arc between the tangent and chord).",
    "🔍 見到「兩條相交切線」": "🔍 See \"Two Intersecting Tangents\"",
    "➔ 得等腰三角形 (": "➔ Forms an isosceles triangle (",
    "⚠️ 陷阱：漏了 OT ⊥ AB 及角平分性質。": "⚠️ Trap: Missing OT ⊥ AB and the angle-bisector property.",
    "🔍 見到「內切圓 (Inscribed Circle)」": "🔍 See \"Inscribed Circle\"",
    "➔ 三邊皆為切線，設三段切線長": "➔ All 3 sides are tangents; let tangent segments be ",
    "解聯立方程。": " and solve simultaneous equations.",
    "⚠️ 陷阱：忘記內心到三邊垂直距離 = 內切圓半徑 r。": "⚠️ Trap: Forgetting the perpendicular distance from incentre to each side = inradius r.",
    "🔍 見到「外接圓 (Circumcircle)」": "🔍 See \"Circumcircle\"",
    "➔ 外心即圓心，連三頂點皆為半徑（製造等腰三角形）。": "➔ Circumcentre = centre; joining vertices gives equal radii (isosceles triangles).",
    "⚠️ 陷阱：忽略直角三角形的斜邊就是外接圓直徑。": "⚠️ Trap: Missing that the hypotenuse of a right triangle is the circumcircle diameter.",
    "Ch.11 & Ch.12 圓的幾何整合互動思維導圖 • 點擊標題可展開／收合 • 開啟「記憶遮罩」可自測 DSE 理由縮寫": "Ch.11 & Ch.12 Circle Geometry Mind Map • Click headers to expand/collapse • Enable Memory Mask to drill DSE reasons",
    "搜尋中英文術語或縮寫 (如: cyclic, 弦切角)...": "Search math terms or DSE reasons (e.g. cyclic, tangent)...",

    // ===== Ch.13 Inequalities =====
    "Ch.13 不等式 (Inequalities) 互動思維導圖 | HKDSE S5 Math": "Ch.13 Inequalities Interactive Mind Map | HKDSE S5 Math",
    "Ch.13 不等式 (Inequalities) 互動思維導圖": "Ch.13 Inequalities Interactive Mind Map",
    "中英對照 DSE 溫習思維導圖｜目標：補 3 衝 4/5": "HKDSE S5 Math Mind Map | Target: Level 3 → 4/5",
    "圖像法 & 海平面": "Graphical & Under the Sea",
    "Δ 特殊情況": "Special Δ Cases",
    "跨課題 & 陷阱": "Cross-Topic & Traps",
    "Tab A: 數線複合不等式模擬器 (AND / OR)": "Tab A: Number Line Compound Inequality Simulator (AND / OR)",
    "Tab B: 二次不等式「Under the Sea」模擬器": "Tab B: Quadratic Inequality \"Under the Sea\" Simulator",
    "條件 1 (藍色)": "Condition 1 (Blue)",
    "AND (且 / 交集 ∩)": "AND (Intersection ∩)",
    "OR (或 / 聯集 ∪)": "OR (Union ∪)",
    "條件 2 (綠色)": "Condition 2 (Green)",
    "DSE 簡化最終答案 (Simplified Answer)": "DSE Simplified Final Answer",
    "相向重疊 → 夾住區間": "Overlapping → Sandwiched Interval",
    "1. 首項係數正負 (Leading Coefficient a)": "1. Sign of Leading Coefficient a",
    "a > 0 (開口向上 ∪)": "a > 0 (Opens upward ∪)",
    "a < 0 (開口向下 ∩)": "a < 0 (Opens downward ∩)",
    "2. 判別式情況 (Discriminant Δ)": "2. Discriminant Case (Δ)",
    "Δ > 0 (兩實根)": "Δ > 0 (2 real roots)",
    "Δ = 0 (重根 α)": "Δ = 0 (Double root α)",
    "Δ < 0 (無實根)": "Δ < 0 (No real roots)",
    "3. 不等號 (Operator)": "3. Inequality Sign",
    "對應解集 (Solution Set)": "Solution Set",
    "水下 (Under the Sea) → 中間夾住": "Under the Sea → Sandwiched between roots",
    "Ch.13 不等式總覽 (More about Inequalities) — 中英對照 DSE 溫習思維導圖": "Ch.13 More about Inequalities — HKDSE Revision Mind Map",
    "目標：補 3 衝 4/5": "Target: Level 3 → 4/5",
    "Ch.13 不等式總覽 (More about Inequalities)": "Ch.13 More about Inequalities Overview",
    "背誦遮罩模式已開啟：": "Memory Mask Mode is ON:",
    "關鍵結論與區間公式已隱藏，": "Key conclusions and interval formulas are hidden. ",
    "主分支 1": "Branch 1",
    "複合線性不等式": "Compound Linear Inequalities",
    "1. 基本規則與數線記號": "1. Basic Rules & Number Line Notation",
    "⚠️ 常犯陷阱：乘除負數必轉向": "⚠️ Classic Trap: Flip the sign when × or ÷ by a negative number",
    "空心圈 ○": "Open circle ○",
    "(不包含)": "(excluded)",
    "實心點 ●": "Solid dot ●",
    "(包含)": "(included)",
    "2. 「AND」且 / 交集": "2. \"AND\" (Intersection ∩)",
    "兩條件": "Both conditions ",
    "同時滿足": "satisfied simultaneously",
    "（取重疊區間，設 a < b）": " (take overlap; assume a < b)",
    "同向大 (大中取大)": "Both > (take the larger)",
    "同向小 (小中取小)": "Both < (take the smaller)",
    "相向重疊 (夾中間)": "Facing inward (sandwiched)",
    "背向無重疊": "Facing outward (no overlap)",
    "3. 「OR」或 / 聯集": "3. \"OR\" (Union ∪)",
    "滿足": "Satisfy ",
    "其中一個": "at least one",
    "即可（合併所有區間，設 a < b）": " (combine all intervals; assume a < b)",
    "同向大 (大中取小)": "Both > (take the smaller)",
    "同向小 (小中取大)": "Both < (take the larger)",
    "相向覆蓋整條數線": "Covers entire number line",
    "背向分開 (保留兩段)": "Disjoint (keep both rays)",
    "特殊邊界：": "Special boundary: ",
    "所有實數": "All real numbers",
    "4. 雙重不等式拆分": "4. Splitting Double Inequalities",
    "遇到": "Given ",
    "必須拆成：": ", split into: ",
    "中間永遠係": "Always connected by ",
    "，切勿漏解或漏寫轉向。": "; never miss a condition or sign flip.",
    "主分支 2": "Branch 2",
    "二次不等式": "Quadratic Inequalities",
    "1. DSE 標準解題 4 步 SOP": "1. Standard DSE 4-Step SOP",
    "移項令右邊為": "Move terms so RHS = ",
    "，首項係數化為": " and leading coeff. ",
    "（若 a < 0 全式乘 −1 並": "(if a < 0, multiply by −1 and ",
    "立即轉向": "flip the sign immediately",
    "解對應二次方程": "Solve the quadratic equation ",
    "找 x-截距（因式分解 / 公式法 / 計數機）。": " to find x-intercepts (factorization / formula / calculator).",
    "畫開口向上拋物線草圖（看判別式 Δ 相交情況）。": "Sketch upward parabola (check Δ for x-axis intersections).",
    "用": "Use ",
    "海平面口訣 (\"Under the Sea\")": "\"Under the Sea\" rule",
    "讀出區間。": " to read off the solution interval.",
    "2. 圖像法": "2. Graphical Method",
    "\"Under the Sea\" 海平面概念": "\"Under the Sea\" Concept",
    "（水上/兩側）→": " (above sea / two sides) → ",
    "（用": " (use ",
    "（水下/中間）→": " (under sea / middle) → ",
    "口訣：「大於睇兩邊 (OR)，細於夾中間 (AND)」（前提 a > 0）": "Rule: \"> takes two sides (OR), < sandwiches the middle (AND)\" (when a > 0)",
    "3. 判別式三大情況對照表": "3. Three Discriminant Cases Table",
    "(設 a > 0)": "(assuming a > 0)",
    "4. 代數法與分式延伸": "4. Algebraic Method & Rational Extension",
    "衝 4/5": "Level 4/5",
    "符號分析：": "Sign analysis: ",
    "⇔ 同號": " ⇔ same sign",
    "⇔ 異號": " ⇔ opposite signs",
    "分式安全轉換：": "Safe rational conversion: ",
    "切勿亂乘未知數分母！用": "Never multiply blindly by an unknown denominator! Use ",
    "；若遇": "; for ",
    "分子可為 0、分母": ", numerator can be 0, denominator ",
    "不可為 0": "cannot be 0",
    "主分支 3": "Branch 3",
    "跨課題觸發器與 DSE 陷阱": "Cross-Topic Triggers & DSE Traps",
    "1. 觸發器：判別式 Δ 連繫": "1. Trigger: Discriminant Δ Links",
    "• 兩相異實根 (": "• Two distinct real roots (",
    "• 重根／相切 (": "• Equal roots / Tangent (",
    "• 有實根 (": "• Real roots exist (",
    "(⚠️ 別漏等號)": "(⚠️ don't miss =)",
    "• 無實根 (": "• No real roots (",
    "💡 若稱 \"quadratic equation\" 且含": "💡 If stated as \"quadratic equation\" with ",
    "，緊記檢查": ", remember to check ",
    "2. 觸發器：恆成立條件": "2. Trigger: Always True Conditions",
    "恆成立 ⇔": "always true ⇔ ",
    "若沒指明是 \"quadratic\"，需另驗": "If not specified as \"quadratic\", also check ",
    "的退化情況。": " degenerate case.",
    "3. 應用題與整數解": "3. Word Problems & Integer Solutions",
    "• 物理／幾何限制：邊長、人數、時間要求": "• Physical / geometric constraints: length, count, time require ",
    "（與解作": " (combine with solution using ",
    "⇒ 最小整數 (": "⇒ least integer (",
    ") 是": ") is ",
    "⇒ 最大整數 (": "⇒ greatest integer (",
    "4. DSE 高頻失分陷阱紅燈區": "4. Top DSE Exam Traps (Red Zone)",
    "✗ 亂寫無意義雙不等式：": "✗ Invalid double inequality: ",
    "不可寫": "Never write ",
    "，應寫": "; write ",
    "✗ 負係數忘記轉向：": "✗ Forgetting to flip sign for negative a: ",
    "先乘 −1 得": "Multiply by −1 first to get ",
    "✗ 混淆 AND 與 OR：": "✗ Mixing up AND vs OR: ",
    "兩側撐開必須用": "Two outer rays must use ",
    "，不可寫成": ", never ",
    "✗ 忽略單點解／嚴格號：": "✗ Missing single-point / strict signs: ",
    "✗ 直接消去未知數分母：": "✗ Multiplying out unknown denominator: ",
    "兩邊乘": "Multiplying by ",
    "沒有考慮": " ignores sign flip when ",
    "要轉向。": ".",
    "中五數學 Ch.13 不等式 (Inequalities) 互動思維導圖溫習卡｜補3衝4及5": "S5 Math Ch.13 Inequalities Interactive Mind Map Sheet | HKDSE",
    "姓名 Name: ___________________ 溫習日期 Date: _______________": "Name: ___________________   Date: _______________",
    "Ch.13 不等式 (Inequalities) 互動思維導圖 • 點擊「即時模擬器」互動驗證數線與拋物線 • 開啟「背誦遮罩」自測公式": "Ch.13 Inequalities Mind Map • Click Interactive Simulator to test number lines & parabolas • Use Memory Mask to drill",
    "搜尋關鍵字，如：Under the Sea、Δ、OR、陷阱...": "Search keywords (e.g. Under the Sea, Δ, OR, trap)...",
    "單點交集": "Single-point intersection",
    "no solution (無解)": "no solution",
    "沒有重疊點": "No overlap",
    "覆蓋整條數線": "Covers entire number line",
    "挖空單一點": "All real numbers except one point",
    "同向大 → 大中取大": "Both > → take the larger",
    "同向大 → 大中取小": "Both > → take the smaller",
    "同向小 → 小中取小": "Both < → take the smaller",
    "同向小 → 小中取大": "Both < → take the larger",
    "背向分開 → 保留兩段": "Disjoint → keep both rays",
    "中間夾住 (AND)": "Sandwiched in middle (AND)",
    "兩側撐開 (OR)": "Two outer sides (OR)",
    "整條拋物線符合": "Entire parabola satisfies",
    "挖空重根點 α": "All real numbers except α",
    "只有單一點符合": "Only single point α satisfies",
    "沒有任何點符合": "No point satisfies",
    "恆成立 (無實根)": "Always true (no real roots)",
    "永不成立 (無實根)": "Never true (no real roots)",

    // ===== Ch.14 Linear Programming =====
    "Ch.14 線性規劃 (Linear Programming) 互動思維導圖 | HKDSE S5 Math": "Ch.14 Linear Programming Interactive Mind Map | HKDSE S5 Math",
    "Ch.14 線性規劃 (Linear Programming) 互動思維導圖": "Ch.14 Linear Programming Mind Map",
    "HKDSE 中五數學 • 補 3 衝 4 及 5 • 中英對照 + 雙互動模擬器 + A4 橫向列印": "HKDSE S5 Math • Full English Mode + Dual Interactive Simulators + A4 Landscape Print",
    "畫圖與區域": "Graph & Region",
    "4步 SOP": "4-Step SOP",
    "文字與格點": "Words & Lattice",
    "陷阱警示": "Exam Traps",
    "Ch.14 線性規劃 (Linear Programming) — DSE 中英對照溫習思維導圖": "Ch.14 Linear Programming — HKDSE Revision Mind Map",
    "HKDSE S5 Math (補3衝4/5)": "HKDSE S5 Math",
    "核心結論、不等號、斜截式公式與陷阱重點已模糊隱藏，": "Key conclusions, inequality signs, slope-intercept forms, and traps are blurred. ",
    "點擊單個模糊標籤": "Click any blurred tag",
    "即可切換顯示／隱藏！": " to toggle reveal/hide!",
    "分頁 1：平移直線與格點模擬器 (Sliding Line & Lattice)": "Tab 1: Sliding Line & Lattice Point Simulator",
    "分頁 2：單條不等式畫線與測試點沙盒 (Test Point Sandbox)": "Tab 2: Single Inequality & Test Point Sandbox",
    "1. 可行區域預設 (Feasible Region Presets)": "1. Feasible Region Presets",
    "預設 1：標準多邊形 (平行多解)": "Preset 1: Standard Polygon (Parallel Multi-Optima)",
    "預設 2：非整數頂點 (2.71, 2.86)": "Preset 2: Non-Integer Vertex (2.71, 2.86)",
    "預設 3：含虛線邊界 (< 6)": "Preset 3: With Dashed Boundary (< 6)",
    "2. 目標函數": "2. Objective Function",
    "一般 max (2x+3y)": "Standard max (2x+3y)",
    "⚠️ b<0 陷阱 (2x−3y)": "⚠️ b<0 Trap (2x−3y)",
    "平行多解 (x+y)": "Parallel Multi-Optima (x+y)",
    "找最小值 min": "Find Minimum (min)",
    "平移 P =": "Slide P =",
    "求最大值 Max": "Maximize (Max)",
    "求最小值 Min": "Minimize (Min)",
    "僅限整數格點 (Lattice)": "Integer Lattice Points Only",
    "🎯 一鍵跳至最優解": "🎯 Jump to Optimum",
    "3. 頂點代入對照表 (Vertex Checking Table)": "3. Vertex Checking Table",
    "頂點 (x, y)": "Vertex (x, y)",
    "P 值": "Value of P",
    "💡 提示：直接喺畫布上": "💡 Tip: Directly on the canvas, ",
    "拖動或點擊": "drag or click",
    "以移動測試點": " to move the test point",
    "（支援滑鼠與觸控）": " (mouse & touch supported)",
    "1. 設定不等式": "1. Set Inequality",
    "≤ (實線)": "≤ (Solid)",
    "≥ (實線)": "≥ (Solid)",
    "< (虛線)": "< (Dashed)",
    "> (虛線)": "> (Dashed)",
    "重設測試點回 (0,0)": "Reset Test Point to (0,0)",
    "2. 測試點代入結果 (Test Point Substitution)": "2. Test Point Substitution",
    "3. 斜截式方向速判 (y-intercept Rule)": "3. Slope-Intercept Quick Check (y-intercept Rule)",
    "Ch.14 線性規劃 Linear Programming": "Ch.14 Linear Programming",
    "分支一 • Blue": "Branch 1 • Blue",
    "二元一次不等式與可行區域": "Linear Inequalities in 2 Unknowns & Feasible Region",
    "1. 邊界線：實線 vs 虛線 (Solid vs Dashed Line)": "1. Boundary Line: Solid vs Dashed",
    "≤ 或 ≥": "≤ or ≥",
    "實線 Solid Line": "Solid Line",
    "（包含邊界上的點 included）": " (boundary points included)",
    "< 或 >": "< or >",
    "虛線 Dashed / Dotted Line": "Dashed / Dotted Line",
    "（不包含邊界點 excluded）": " (boundary points excluded)",
    "實線陰影：": "Solid shading: ",
    "虛線陰影：": "Dashed shading: ",
    "2. 畫直線與判斷陰影方向 (Plotting & Shading)": "2. Plotting Lines & Shading Direction",
    "畫直線：": "Plot line: ",
    "令": "Set ",
    "，找": " to find ",
    "-截距 (": "-intercept (",
    ")，再加第 3 點驗算。": "), then check with a 3rd point.",
    "方法 A：測試點法 (Test Point Method)": "Method A: Test Point Method",
    "直線不過原點時，代入": "If the line does not pass through (0,0), test ",
    "最快！": " fastest!",
    "• 符合不等式 ➔ 陰影塗向": "• Satisfies inequality ➔ shade towards ",
    "• 不符合 ➔ 塗背向": "• Does not satisfy ➔ shade away from ",
    "（過原點改試": "(if through origin, test ",
    "方法 B：": "Method B: ",
    "-截距方向速判": "-intercept Quick Rule",
    "（化為": " (rewrite as ",
    "，⚠️ 除負數要反號！）：": ", ⚠️ flip sign when dividing by a negative!):",
    "塗上方 (above)": "shade above",
    "塗下方 (below)": "shade below",
    "• 垂直線：": "• Vertical line: ",
    "塗右方、": "shade right, ",
    "塗左方。": "shade left.",
    "3. 聯立不等式與可行區域 (Feasible Region)": "3. System of Inequalities & Feasible Region",
    "可行區域": "Feasible Region",
    "= 所有不等式陰影的": " = overlapping ",
    "重疊交集 (Intersection)": "Intersection of all shaded regions",
    "隱含約束 (Hidden Constraints)：": "Hidden Constraints: ",
    "人數/件數/時間必寫": "Counts / quantities / time require ",
    "⚠️ 讀題：分清「以陰影表示解」定「刪去不合區域」。": "⚠️ Read carefully: check whether to shade the solution or cross out unwanted regions.",
    "分支二 • Emerald": "Branch 2 • Emerald",
    "DSE 標準 4 步解題流程與求極值": "Standard DSE 4-Step SOP & Optimization",
    "Step 1：設未知數與列約束 (Constraints)": "Step 1: Define Variables & Set Constraints",
    "清楚定義": "Clearly define ",
    "代表甚麼（連單位），列出全部文字約束不等式，並檢查有否漏寫": " (with units), list all constraints from the text, and check ",
    "Step 2：繪畫可行區域 (Draw Feasible Region)": "Step 2: Draw the Feasible Region",
    "畫出坐標軸、統一刻度、寫上每條邊界線方程、區分實線/虛線，並清楚陰影標示可行區域": "Draw axes with uniform scale, label every boundary equation (solid/dashed), and shade the feasible region clearly",
    "Step 3：目標函數與求極值 (Two Methods)": "Step 3: Objective Function & Finding Optima",
    "目標函數：": "Objective function: ",
    "（如利潤 Profit / 成本 Cost）": " (e.g. Profit / Cost)",
    "【Method 1：平移直線法 Sliding Line】": "[Method 1: Sliding Line Method]",
    "（長題規定必用）": " (required in long questions)",
    "畫出斜率相同的參考線（如": "Draw a reference line with the same slope (e.g. ",
    "改寫斜截式：": "Slope-intercept form: ",
    "（斜率": " (slope ",
    "-截距": "-intercept ",
    "關鍵方向口訣：": "Key Direction Rule: ",
    "-截距越大 ➔": "-intercept increases ➔",
    "P 越大 (推到最上方找 max)": "P increases (slide to TOP for max)",
    "P 越小 (推到最下方找 max!)": "P decreases (slide to BOTTOM for max!)",
    "最優切點": "Optimal vertex",
    "平行平移": "Parallel shift",
    "【Method 2：頂點代入法 Vertex Checking】": "[Method 2: Vertex Checking Method]",
    "（MC 最快 / 雙重驗算）": " (fastest for MC / double-check)",
    "解聯立方程求所有頂點準確座標，逐一代入": "Solve simultaneous equations for exact vertices, substitute into ",
    "比較。": " and compare.",
    "長題如要求「由圖/直線求極值」，必須畫平移線並以聯立方程覆核。": "If asked to solve graphically, draw the sliding line and verify coordinates algebraically.",
    "Step 4：檢驗條件與完整答句 (Verify & Conclude)": "Step 4: Verify Constraints & Conclude",
    "核對最優點是否符合所有約束（特別係": "Verify the optimal point satisfies all constraints (especially ",
    "虛線邊界": "dashed boundaries",
    "與": " and ",
    "整數條件": "integer constraints",
    "完整寫明：「當": "State clearly: \"When ",
    "時，最大／最小值": ", the max/min value is ",
    "」（留意單位）。": "\" (include units).",
    "分支三 • Amber & Rose": "Branch 3 • Amber & Rose",
    "文字轉換、整數解與 DSE 陷阱紅燈區": "Word Translation, Lattice Points & Top DSE Traps",
    "1. 文字轉不等式速查表 (Word-to-Inequality)": "1. Word-to-Inequality Quick Table",
    "題目字眼 (中英對照)": "Wording in Question",
    "至少 / 不少於 / 最少 (at least / not less than)": "at least / not less than / minimum",
    "最多 / 不多於 / 不超過 (at most / max.)": "at most / not more than / does not exceed",
    "多於 / 超過 / 大於 (more than / exceeds)": "more than / exceeds / greater than",
    "少於 / 低於 / 小於 (less than / fewer than)": "less than / fewer than / below",
    "「x 至少是 y 的 2 倍」": "\"x is at least twice y\"",
    "「x 與 y 之比不少於 2 : 3」(y > 0)": "\"ratio of x to y is at least 2 : 3\" (y > 0)",
    "「x 不超過 y 加上 5」": "\"x does not exceed y plus 5\"",
    "2. 整數解與格點處理 (Lattice Points)": "2. Integer Solutions & Lattice Points",
    "若理論頂點係小數（如": "If the theoretical vertex is non-integer (e.g. ",
    "絕不可直接四捨五入": "NEVER simply round off",
    "（可能跑出區域如": " (may fall outside the region, e.g. ",
    "正確做法：": "Correct method: ",
    "把最優平移直線微微退回區域內，圈出最先接觸的整數格點，逐一驗算並比較": "Shift the sliding line slightly back into the region, test the first integer lattice points touched, and compare ",
    "值。": " values.",
    "四捨五入出界 ✗": "Rounded outside ✗",
    "有效格點 ✓": "Valid lattice ✓",
    "3. 特殊情況：多個最優解 (Multiple Optima)": "3. Special Case: Multiple Optimal Solutions",
    "當目標直線斜率": "When the objective line slope ",
    "與某條邊界線斜率相同（互相平行）時，該邊界上的": " equals a boundary line slope (parallel), ",
    "所有點": "ALL points",
    "（或所有有效整數格點）皆達到相同極值": " (or all valid lattice points) along that edge give the same optimum ",
    "4. DSE 高頻失分陷阱紅燈區 (Top 7 Traps)": "4. Top 7 DSE Exam Traps",
    "陷阱 1：": "Trap 1: ",
    "b < 0 顛倒方向": "b < 0 reverses direction",
    "（如": " (e.g. ",
    "在": " occurs at the ",
    "-截距最": "-intercept ",
    "低": "LOWEST",
    "處）": ")",
    "陷阱 2：": "Trap 2: ",
    "虛線邊界 (<, >)": "Dashed boundary (<, >)",
    "上的頂點誤當有效解！": " vertices treated as valid solutions!",
    "陷阱 3：": "Trap 3: ",
    "應用題漏寫隱含條件": "Missing hidden constraints in word problems",
    "陷阱 4：": "Trap 4: ",
    "乘除負數忘記": "Forgetting to ",
    "反轉不等號": "flip the inequality sign",
    "陷阱 5：": "Trap 5: ",
    "「A 至少是 B 的 k 倍」寫反次序（代數字驗算！）。": "Reversing \"A is at least k times B\" (plug in numbers to verify!).",
    "陷阱 6：": "Trap 6: ",
    "非整數頂點直接四捨五入，冇檢查有冇越界。": "Rounding a non-integer vertex without checking if it lies inside the region.",
    "陷阱 7：": "Trap 7: ",
    "答非所問（分清題目問「極值 P」定「數量 x, y」）。": "Answering the wrong quantity (check if asked for optimal P or quantities x, y).",
    "Ch.14 線性規劃 (Linear Programming) 互動思維導圖 • 離線單檔即開即用 • 專為香港 DSE 補 3 衝 4 及 5 同學設計": "Ch.14 Linear Programming Mind Map • Offline Interactive Edition • Built for HKDSE Math",
    "搜尋中英文術語 (如: lattice, b<0, 虛線, 至少)...": "Search terms (e.g. lattice, b<0, dashed, at least)...",
    "標準多邊形": "Standard Polygon",
    "非整數頂點": "Non-Integer Vertex",
    "含虛線邊界": "Dashed Boundary",
    "虛線排除": "Excluded (Dashed)",
    "(3,3)出界": "(3,3) outside",
    "塗直線上方 (above)": "Shade above the line",
    "塗直線下方 (below)": "Shade below the line",
    "塗垂直線右方": "Shade right of vertical line",
    "塗垂直線左方": "Shade left of vertical line",
    "P 恆為 0 (請調整 a 或 b)": "P is identically 0 (adjust a or b)",

    // ===== Ch.15 & Ch.16 Trigonometry =====
    "Ch.15 & Ch.16 二維與三維三角學 — 整合互動思維導圖 | HKDSE S5 Math": "Ch.15 & Ch.16 2D & 3D Trigonometry Interactive Mind Map | HKDSE S5 Math",
    "Ch.15 & Ch.16 二維與三維三角學 — 整合互動思維導圖": "Ch.15 & Ch.16 2D & 3D Trigonometry — Interactive Mind Map",
    "2D & 3D Trigonometry Interactive Mind Map｜S5 Math Term 1｜DSE 補 3 衝 4–5 專用": "2D & 3D Trigonometry Interactive Mind Map | S5 Math Term 1 | HKDSE",
    "中英對照": "Bilingual",
    "可列印 A4 橫向": "A4 Landscape Print",
    "純離線互動": "Offline Interactive",
    "Ch.15 公式與兩解": "Ch.15 Formulas & SSA",
    "方位角與仰俯角": "Bearings & Elev./Depr.",
    "Ch.16 投影與交角": "Ch.16 3D Projections",
    "陷阱與觸發器": "Traps & Triggers",
    "Ch.15 & Ch.16 二維與三維三角學 — 整合溫習思維導圖 (2D & 3D Trigonometry)": "Ch.15 & Ch.16 2D & 3D Trigonometry — Revision Mind Map",
    "補 3 衝 4–5 專用": "HKDSE S5 Math",
    "核心公式、角度關係與 DSE 結論已模糊隱藏，": "Core formulas, angle relations, and DSE conclusions are blurred. ",
    "點擊單個遮罩標籤": "Click any masked tag",
    "即可切換顯示／模糊！": " to toggle reveal/blur!",
    "分頁 1：正弦公式兩解判定 (SSA)": "Tab 1: Sine Formula Ambiguous Case (SSA)",
    "分頁 2：方位角與仰俯角小工具": "Tab 2: Bearings & Elevation/Depression Tool",
    "分頁 3：3D 立體投影與交角透視室": "Tab 3: 3D Projection & Angle Lab",
    "快速預設 (Presets)": "Quick Presets",
    "經典 2 解 (h<a<b)": "Classic 2 Solutions (h<a<b)",
    "無解 (a<h)": "No Solution (a<h)",
    "直角 1 解 (a=h)": "Right △ 1 Solution (a=h)",
    "唯一解 (a>b)": "Unique Solution (a>b)",
    "鈍角無解 (A>90°, a≤b)": "Obtuse No Solution (A>90°, a≤b)",
    "調整三角形條件 (Given ∠A, b, a)": "Adjust Triangle Parameters (Given ∠A, b, a)",
    "即時計算儀表板 (Dashboard)": "Live Calculation Dashboard",
    "子模式切換 (Sub-mode)": "Sub-mode Switch",
    "🧭 方位角 (Bearings)": "🧭 Bearings",
    "📐 仰角與俯角 (Elevation & Depression)": "📐 Elevation & Depression",
    "從 A 測 B 的真方位角 θ": "True Bearing of B from A (θ)",
    "水平距離 d =": "Horizontal distance d =",
    "高度差 h =": "Height difference h =",
    "💡 直接喺畫布上": "💡 Directly on the canvas, ",
    "拖動旋轉 3D 視角": "drag to rotate the 3D view",
    "（支援滑鼠與觸控），觀察垂足與投影線！": " (mouse & touch) to inspect the foot of perpendicular & projection!",
    "1. 選擇立體模型": "1. Choose 3D Solid",
    "↺ 重設視角": "↺ Reset View",
    "正四棱錐 VABCD": "Right Square Pyramid VABCD",
    "長方體 ABCDEFGH": "Cuboid ABCDEFGH",
    "① 線面 ∠VAO": "① Line-Plane ∠VAO",
    "② 面底 ∠VMO": "② Face-Base ∠VMO",
    "③ 兩側面 ∠APC (大熱!)": "③ 2 Faces ∠APC (Hot!)",
    "① 對角線對底 ∠GAC": "① Diagonal-Base ∠GAC",
    "② 斜面對底 ∠HAD": "② Plane-Base ∠HAD",
    "③ 對角線對側面 ∠GAF": "③ Diagonal-Face ∠GAF",
    "2. 尺寸與視角微調": "2. Dimensions & Camera",
    "底邊長 AB =": "Base AB =",
    "垂高 VO =": "Height VO =",
    "長 AB =": "Length AB =",
    "寬 BC =": "Width BC =",
    "高 AE =": "Height AE =",
    "偏航 Yaw =": "Yaw =",
    "俯仰 Pitch =": "Pitch =",
    "三角學應用總覽 Trigonometry (Ch.15 2D + Ch.16 3D)": "Trigonometry Applications Overview (Ch.15 2D + Ch.16 3D)",
    "主分支一 • 學術藍": "Branch 1 • Blue",
    "Ch.15 二維三角學": "Ch.15 2D Trigonometry",
    "1.1 三角形面積公式 (Area of a Triangle)": "1.1 Area of a Triangle",
    "兩邊夾角公式：": "Two sides & included angle: ",
    "（必須係": " (must be ",
    "夾角 included angle": "included angle",
    "希羅公式 (Heron's Formula, SSS)：": "Heron's Formula (SSS): ",
    "先計": "First find ",
    "，再計": ", then ",
    "SAS：夾角 C": "SAS: Included ∠C",
    "1.2 正弦公式與兩解陷阱 (Sine Formula & SSA)": "1.2 Sine Formula & Ambiguous Case (SSA)",
    "公式：": "Formula: ",
    "（適用 AAS, ASA,": " (for AAS, ASA, ",
    "SSA 判定（∠A 銳角，高": "SSA Check (∠A acute, height ",
    "解數": "Solutions",
    "0 解": "0 sol.",
    "無交點 (No solution)": "No intersection (No solution)",
    "1 解": "1 sol.",
    "直角三角形 (∠B = 90°)": "Right triangle (∠B = 90°)",
    "2 解!": "2 sol.!",
    "銳角": "acute ",
    "與鈍角": " & obtuse ",
    "唯一銳角 ∠B": "Unique acute ∠B",
    "∠A ≥ 90° 時：": "When ∠A ≥ 90°: ",
    "有 1 解；": " gives 1 solution; ",
    "無解。": " gives no solution.",
    "必檢口訣：": "Must-Check Rule: ",
    "算出銳角": "After finding acute ",
    "後，檢查": ", check ",
    "a < h：無解": "a < h: No solution",
    "a = h：直角 1 解": "a = h: Right △ (1 sol.)",
    "h < a < b：2 解": "h < a < b: 2 solutions",
    "a ≥ b：唯一 1 解": "a ≥ b: Unique (1 sol.)",
    "1.3 餘弦公式 (Cosine Formula)": "1.3 Cosine Formula",
    "求邊 (SAS)：": "Find side (SAS): ",
    "求角 (SSS)：": "Find angle (SSS): ",
    "✓ 優點：": "✓ Advantage: ",
    "銳角、": "acute, ",
    "鈍角，": "obtuse — ",
    "永無兩解": "never ambiguous",
    "1.4 方位角 (Bearings)": "1.4 Bearings",
    "真方位角 (True)：": "True Bearing: ",
    "由正北 N 順時針量度，必寫": "Clockwise from North (N); always write ",
    "三位數": "3 digits",
    "（例：": " (e.g. ",
    "羅盤方位角 (Compass)：": "Compass Bearing: ",
    "由 N/S 轉向 E/W，0°–90°（如 N45°E）。": "Measured from N/S towards E/W, 0°–90° (e.g. N45°E).",
    "反方位角 (Reverse)：": "Reverse Bearing: ",
    "真方位角": "True bearing ",
    "；羅盤": "; Compass ",
    "審題鐵律：": "Golden Rule: ",
    "企喺 B 點": "Stand at point B",
    "畫十字！": " and draw the N-S-E-W cross!",
    "1.5 仰角與俯角 (Elevation & Depression)": "1.5 Angles of Elevation & Depression",
    "仰角 (Elevation)：": "Angle of Elevation: ",
    "視線向上偏離": "Line of sight above ",
    "水平線": "the horizontal",
    "俯角 (Depression)：": "Angle of Depression: ",
    "視線向下偏離": "Line of sight below ",
    "（切勿量度鉛垂線！）。": " (NEVER measure from the vertical!).",
    "Z 字內錯角：": "Alternate angles (Z-shape): ",
    "由 A 看 B 仰角 =": "Elevation of B from A = ",
    "由 B 看 A 俯角": "Depression of A from B",
    "仰角 θ": "Elev. θ",
    "俯角 θ": "Depr. θ",
    "主分支二 • 翠綠色": "Branch 2 • Emerald",
    "Ch.16 三維三角學": "Ch.16 3D Trigonometry",
    "2.1 求 3D 交角核心 3 步口訣 (3-Step SOP)": "2.1 3-Step SOP for 3D Angles",
    "Step 1 找垂足 / 投影：": "Step 1 Find Foot / Projection: ",
    "從斜線端點向目標平面作垂線得垂足 N。": "Drop a perpendicular from the endpoint to the plane to get foot N.",
    "Step 2 連投影線 / 公垂線：": "Step 2 Join Projection / Common ⊥: ",
    "組成獨立直角三角形，旁畫": "Form a right-angled triangle and sketch a separate ",
    "2D 平面圖": "2D diagram",
    "Step 3 2D 三角計算：": "Step 3 2D Trig Calculation: ",
    "先用畢氏／正弦／餘弦求邊，最後用 sin / cos / tan 求角。": "Use Pythagoras / Sine / Cosine formulas for sides, then sin / cos / tan for the angle.",
    "2.2 線與平面之交角 (Line & Plane)": "2.2 Angle between a Line and a Plane",
    "直線 AB 與其在平面 π 上之": "Acute angle between line AB and its ",
    "正射影 (projection)": "orthogonal projection",
    "BN 所夾銳角": " BN on plane π",
    "例：正四棱錐側棱 VA 與底面 ABCD 之交角 =": "Example: Angle between slant edge VA and base ABCD = ",
    "（VO ⊥ 底面）。": " (VO ⊥ base).",
    "2.3 兩平面之交角 (Dihedral Angle)": "2.3 Angle between Two Planes",
    "先找": "First find ",
    "交線 XY": "line of intersection XY",
    "；於交線": "; at the ",
    "同一點 M": "same point M on XY",
    "分別在兩平面內作垂線": ", draw perpendiculars ",
    "及": " and ",
    "，交角為": " in each plane; the angle is ",
    "例（面底交角）：": "Example (face-base): ",
    "側面 VBC 與底面 ABCD ➔ 取 BC 中點 M，交角 =": "Face VBC & base ABCD ➔ take mid-pt. M of BC; angle = ",
    "2.4 兩側面夾角 — DSE 衝 4/5 大熱！(∠APC)": "2.4 Angle between Two Slant Faces — Hot DSE Topic! (∠APC)",
    "正四棱錐側面 VAB 與 VBC（交線為斜棱 VB）：": "Slant faces VAB & VBC (intersection edge VB): ",
    "絕不可誤取 ∠ABC = 90°！": "NEVER wrongly pick ∠ABC = 90°!",
    "正解：": "Correct method: ",
    "於 VB 上找 P 使": "Find P on VB such that ",
    "AP ⊥ VB 且 CP ⊥ VB": "AP ⊥ VB and CP ⊥ VB",
    "，用面積法求高": "; find altitude via area ",
    "，再於 △APC 用": ", then in △APC use ",
    "餘弦公式": "Cosine Formula",
    "求鈍角": " to find obtuse ",
    "2.5 最大斜率直線與最短距離": "2.5 Line of Greatest Slope & Shortest Distance",
    "最大斜率直線 (Line of Greatest Slope)：": "Line of Greatest Slope: ",
    "斜面上": "Line on the inclined plane ",
    "垂直於交線": "perpendicular to the line of intersection",
    "的直線（最陡，傾角 = 斜面傾角）。": " (steepest; inclination = plane inclination).",
    "點到直線距離：": "Point-to-line distance: ",
    "面積反求": "Area method ",
    "點到平面距離：": "Point-to-plane distance: ",
    "等體積法": "Equal volume method ",
    "長方體空間對角線：": "Cuboid space diagonal: ",
    "2.6 動態移動與極角分析 (Max Inclination)": "2.6 Moving Point & Maximum Inclination",
    "P 沿底面直線 AB 移動，高度": "As P moves along base line AB with fixed height ",
    "固定：": ":",
    "OP 越短 ➔ tan θ 越大 ➔": "Shorter OP ➔ larger tan θ ➔",
    "最大傾角必出現於 O 到 AB 的": "Max inclination occurs at the ",
    "垂足位置 (OP ⊥ AB)": "foot of perpendicular (OP ⊥ AB)",
    "主分支三 • 琥珀橘／警紅": "Branch 3 • Amber & Rose",
    "跨課題觸發器 & DSE 陷阱紅燈區": "Cross-Topic Triggers & Top DSE Traps",
    "3.1 見到線索即聯想 — 解題觸發器速查表": "3.1 Exam Clue → Action Quick Table",
    "題目線索 (Clue)": "Question Clue",
    "優先方法 (Action)": "Best Action",
    "SSS 求面積或角": "SSS for area or angle",
    "SSA 條件求角": "SSA for angle",
    "檢查兩解 (Ambiguous)": "Check Ambiguous Case (2 sol.)",
    "兩側面交角（非底邊）": "Angle between 2 slant faces",
    "面積求高 AP,CP + 餘弦": "Area for AP, CP + Cosine Formula",
    "點在線上移動問最大仰角": "Moving point on line (max elev.)",
    "垂足求最短 OP": "Foot of ⊥ for shortest OP",
    "多段方向＋距離行程題": "Multi-leg bearing + distance",
    "逐點畫十字 + 內錯角": "Draw N-S-E-W cross + alt. ∠s",
    "四面體求垂高／點到斜面": "Tetrahedron height / pt.-to-plane",
    "等體積法 (1/3)A₁h₁=(1/3)A₂h₂": "Volume method (1/3)A₁h₁=(1/3)A₂h₂",
    "3.2 DSE 七大高頻失分陷阱紅燈區": "3.2 Top 7 DSE Exam Traps",
    "漏寫 Ambiguous Case": "Missing Ambiguous Case",
    "第二解 (180°−θ)": " 2nd solution (180°−θ)",
    "True Bearing 漏補零（": "Missing leading zero in True Bearing (",
    "寫成 42°）；搞錯 \"of A from B\" 站立點（應在 B）。": " written as 42°); standing at wrong point in \"of A from B\" (stand at B).",
    "俯角誤量度與": "Measuring angle of depression from the ",
    "鉛垂線": "vertical",
    "的夾角（正確對水平線）。": " (must measure from the horizontal).",
    "3D 兩側面交角誤寫": "Writing wrong 3D slant-face angle ",
    "；不等腰亂取中點。": "; taking mid-point on non-isosceles △.",
    "一般棱錐／斜柱體": "General pyramid / oblique prism ",
    "未證實垂直": "without proving perpendicularity",
    "就亂用畢氏定理。": " before using Pythagoras.",
    "過早四捨五入": "Premature rounding",
    "（中間保留 5–6 sig. fig.，答案取 3 sig. fig.）。": " (keep 5–6 sig. fig. in working; final answer 3 sig. fig.).",
    "解釋題漏寫「": "Missing \"",
    "哪兩條線於同一點同時垂直於交線": "which two lines are both ⊥ to the intersection line at the same point",
    "Ch.15 & Ch.16 二維與三維三角學互動思維導圖 • 完全離線單檔 • 專為 HKDSE 補 3 衝 4 及 5 同學設計": "Ch.15 & Ch.16 2D & 3D Trigonometry Mind Map • Offline Interactive Edition • Built for HKDSE Math",
    "搜尋：Heron, 兩解, bearing, 投影, APC, 俯角...": "Search: Heron, SSA, bearing, projection, APC, depression...",
    "N (正北)": "N (North)",
    "E (正東)": "E (East)",
    "S (正南)": "S (South)",
    "W (正西)": "W (West)",
    "無效交點在 A 點後方或沒有交點。": "Intersection lies behind A or does not exist.",
    "（另一交點位於 x < 0，即 A 點後方，不合！）": "(The other intersection has x < 0, behind A — rejected!)",
    "0 解：∠A ≥ 90° 且 a ≤ b，無法形成三角形！": "0 solutions: ∠A ≥ 90° and a ≤ b — cannot form a triangle!",
    "0 解：a < h，圓弧未能觸及水平射線 Ax！": "0 solutions: a < h — arc cannot reach ray Ax!",
    "1 解（直角三角形）：a = h，∠B = 90°！": "1 solution (Right △): a = h, ∠B = 90°!",
    "2 解 (Ambiguous Case)：h < a < b，同時存在銳角 B₁ 與鈍角 B₂！": "2 solutions (Ambiguous Case): h < a < b — both acute B₁ and obtuse B₂ exist!",
    "1 解（唯一三角形）：a ≥ b 或 ∠A ≥ 90° 且 a > b。": "1 solution (Unique △): a ≥ b, or ∠A ≥ 90° and a > b."
  };

  // Regex rules for dynamic JS strings containing live numbers
  const REGEX_RULES = [
    [/^無最大值（開邊界） · P < (.+) · sup P = (.+) @ (.+)（未達到）$/, "No Maximum (Open Boundary) · P < $1 · sup P = $2 @ $3 (not attained)"],
    [/^無最小值（開邊界） · P > (.+) · inf P = (.+) @ (.+)（未達到）$/, "No Minimum (Open Boundary) · P > $1 · inf P = $2 @ $3 (not attained)"],
    [/^整數最優 (Max|Min) P = (.+)$/, "Integer Optimal $1 P = $2"],
    [/^無最大值 · sup P = (.+) \(虛線排除\)$/, "No Max · sup P = $1 (dashed excluded)"],
    [/^無最小值 · inf P = (.+) \(虛線排除\)$/, "No Min · inf P = $1 (dashed excluded)"],
    [/^ℹ️ 測試點剛好在實線邊界上.*$/, "ℹ️ Test point lies ON the solid boundary (move off to test shading side; solid line is included)."],
    [/^⚠️ 測試點剛好在虛線邊界上.*$/, "⚠️ Test point lies ON the dashed boundary (move off to test shading side; dashed line is excluded)."],
    [/^解 1 \(銳角 (.+)\)$/, "Sol. 1 (Acute $1)"],
    [/^解 2 \(鈍角 (.+)\)$/, "Sol. 2 (Obtuse $1)"],
    [/^\((\d+,\d+)\)出界$/, "($1) outside"],
    [/^符合\s*(\d+)\s*項$/, "$1 matches"],
    [/^★ 最優 \((.+)\)$/, "★ Optimal ($1)"],
    [/^★ 整數最優$/, "★ Integer Optimal"],
    [/^條件比較：$/, "Comparison: "],
    [/^• 解 1 \(銳角 △AB₁C\)：$/, "• Sol. 1 (Acute △AB₁C): "],
    [/^• 解 2 \(鈍角 △AB₂C\)：$/, "• Sol. 2 (Obtuse △AB₂C): "],
    [/^• 唯一解 △AB₁C：$/, "• Unique △AB₁C: "],
    [/^仰角\s*([\d.]+°)$/, "Elev. $1"],
    [/^俯角\s*([\d.]+°)$/, "Depr. $1"],
    [/^⚠️ 注意：$/, "⚠️ Note: "],
    [/^y-截距越大，P 反而越「小」！（求 max 要推去最下方）$/, " larger y-intercept gives SMALLER P! (Slide to BOTTOM for max)"],
    [/^✨ 與邊界線斜率相同（互相平行）！有機會出現$/, "✨ Parallel to a boundary line! May have "],
    [/^多個最優解$/, "multiple optimal solutions"],
    [/^ℹ️ b = 0：目標線為$/, "ℹ️ b = 0: objective line is "],
    [/^垂直線 x = P\/a$/, "vertical line x = P/a"],
    [/^，只需左右平移！$/, " — simply slide left/right!"],
    [/^✓ b > 0：y-截距越高，P 值越大（推到最上方找 max）。$/, "✓ b > 0: higher y-intercept gives larger P (slide to TOP for max)."],
    [/^斜截式：(.+?)\s*\|\s*當前 y-截距 P\/b =$/, "Slope-intercept: $1 | Current y-intercept P/b ="],
    [/^垂直線：(.+?)\s*\|\s*無 y-截距$/, "Vertical line: $1 | No y-intercept"],
    [/^代入測試點 \(([^)]+)\)：$/, "Substitute test point ($1):"],
    [/^左式 = ([^=]+) =$/, "LHS = $1 ="],
    [/^\(右式 = ([^)]+)\)$/, "(RHS = $1)"],
    [/^✓ ([\d.\-]+)\s*([≤≥<>]+)\s*([\d.\-]+)\s*成立 → 測試點位於陰影區內！$/, "✓ $1 $2 $3 is TRUE → Test point is INSIDE the shaded region!"],
    [/^✗ ([\d.\-]+)\s*([≤≥<>]+)\s*([\d.\-]+)\s*不成立 → 測試點位於非陰影區！$/, "✗ $1 $2 $3 is FALSE → Test point is OUTSIDE the shaded region!"],
    [/^化簡：$/, "Simplified: "],
    [/^垂直線：$/, "Vertical line: "],
    [/^⚠️ 因 B = ([\d.\-]+) < 0，兩邊除負數已反轉不等號！$/, "⚠️ Since B = $1 < 0, dividing by a negative flipped the sign!"],
    [/^• A → B \(of B from A，站 A\)：$/, "• A → B (of B from A, stand at A): "],
    [/^• B → A \(of A from B，站 B\)：$/, "• B → A (of A from B, stand at B): "],
    [/^真 (\d+°)\s*\|\s*羅盤 (.+)$/, "True $1 | Compass $2"],
    [/^關係：(.+)$/, "Relation: $1"],
    [/^• 仰角 = 俯角 θ = ([^=]+)=$/, "• Elev. = Depr. θ = $1 ="],
    [/^• 視線斜距 AB = ([^=]+)=$/, "• Line of sight AB = $1 ="],
    [/^線面交角：∠VAO =$/, "Line-plane angle: ∠VAO ="],
    [/^面底交角 \(最大斜率\)：∠VMO =$/, "Face-base (greatest slope): ∠VMO ="],
    [/^兩側面交角：∠APC =$/, "Angle between 2 faces: ∠APC ="],
    [/^空間對角線對底面：∠GAC =$/, "Space diagonal to base: ∠GAC ="],
    [/^斜面對底面：∠HAD =$/, "Inclined plane to base: ∠HAD ="],
    [/^空間對角線對垂直側面 ABFE：∠GAF =$/, "Space diagonal to face ABFE: ∠GAF ="],
    [/^⚠️ 實際鈍角 ∠APC = ([\d.]+°) ≠ 錯誤答案 ∠ABC = 90°！$/, "⚠️ True obtuse ∠APC = $1 ≠ wrong answer ∠ABC = 90°!"]
  ];

  function norm(s) {
    return String(s == null ? "" : s).replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  }

  function translateText(raw) {
    const k = norm(raw);
    if (!k || !/[\u4e00-\u9fff]/.test(k)) return null;
    function cleanEn(s) {
      return s
        .replace(/，/g, ", ")
        .replace(/。/g, ". ")
        .replace(/：/g, ": ")
        .replace(/；/g, "; ")
        .replace(/！/g, "!")
        .replace(/（/g, " (")
        .replace(/）/g, ")")
        .replace(/「/g, '"')
        .replace(/」/g, '"')
        .replace(/、/g, ", ")
        .replace(/  +/g, " ");
    }
    if (Object.prototype.hasOwnProperty.call(EXACT_MAP, k)) {
      const val = cleanEn(EXACT_MAP[k]);
      const lead = (/^\s/.test(raw) || /^\(/.test(val)) ? " " : "";
      const trail = (/\s$/.test(raw) || /[:;,.]$/.test(val.trim())) ? " " : "";
      return (lead + val.trim() + trail).replace(/  +/g, " ");
    }
    for (let i = 0; i < REGEX_RULES.length; i++) {
      const [re, rep] = REGEX_RULES[i];
      if (re.test(k)) {
        const lead = /^\s/.test(raw) ? " " : "";
        const trail = /\s$/.test(raw) ? " " : "";
        return lead + k.replace(re, rep) + trail;
      }
    }
    return null;
  }

  let currentLang = "zh";
  try {
    const qs = new URLSearchParams(window.location.search);
    const qLang = qs.get("lang");
    if (qLang === "en" || qLang === "zh") currentLang = qLang;
    else if (localStorage.getItem(STORAGE_KEY) === "en") currentLang = "en";
  } catch (_) {}

  const origTitle = document.title;
  let applying = false;

  function applyToNode(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      const parent = node.parentElement;
      if (!parent || parent.tagName === "SCRIPT" || parent.tagName === "STYLE" || parent.closest("#mm-lang-bar")) return;
      if (currentLang === "en") {
        const cur = node.nodeValue;
        if (/[\u4e00-\u9fff]/.test(cur)) {
          node._mmOrigZh = cur;
          const tr = translateText(cur);
          if (tr !== null && tr !== cur) node.nodeValue = tr;
        }
      } else if (node._mmOrigZh !== undefined) {
        if (node.nodeValue !== node._mmOrigZh) node.nodeValue = node._mmOrigZh;
      }
      return;
    }
    if (node.nodeType === 1) {
      if (node.id === "mm-lang-bar") return;
      ["placeholder", "title", "aria-label"].forEach((attr) => {
        const val = node.getAttribute(attr);
        if (!val) return;
        const key = "_mmOrig_" + attr;
        if (currentLang === "en") {
          if (/[\u4e00-\u9fff]/.test(val)) {
            node[key] = val;
            const tr = translateText(val);
            if (tr !== null && tr !== val) node.setAttribute(attr, tr.trim());
          }
        } else if (node[key] !== undefined) {
          node.setAttribute(attr, node[key]);
        }
      });
    }
  }

  function applyLanguageToDom() {
    applying = true;
    try {
      document.documentElement.lang = currentLang === "en" ? "en" : "zh-HK";
      if (currentLang === "en") {
        const trTitle = translateText(origTitle);
        if (trTitle) document.title = trTitle.trim();
      } else {
        document.title = origTitle;
      }
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
      let n;
      while ((n = walker.nextNode())) applyToNode(n);
      updateLangButtons();
    } finally {
      applying = false;
    }
  }

  function setLang(lang) {
    currentLang = lang === "en" ? "en" : "zh";
    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (_) {}
    applyLanguageToDom();
  }

  function updateLangButtons() {
    const bz = document.getElementById("mm-btn-zh");
    const be = document.getElementById("mm-btn-en");
    const bk = document.getElementById("mm-btn-back");
    if (bz) bz.style.cssText = currentLang === "zh"
      ? "padding:4px 10px;border-radius:8px;font-size:12px;font-weight:800;border:none;cursor:pointer;background:#4f46e5;color:#fff;"
      : "padding:4px 10px;border-radius:8px;font-size:12px;font-weight:700;border:none;cursor:pointer;background:transparent;color:#475569;";
    if (be) be.style.cssText = currentLang === "en"
      ? "padding:4px 10px;border-radius:8px;font-size:12px;font-weight:800;border:none;cursor:pointer;background:#4f46e5;color:#fff;"
      : "padding:4px 10px;border-radius:8px;font-size:12px;font-weight:700;border:none;cursor:pointer;background:transparent;color:#475569;";
    if (bk) bk.textContent = currentLang === "en" ? "← Mindmap Hub" : "← 導圖館";
  }

  function injectToolbar() {
    if (document.getElementById("mm-lang-bar")) return;
    const bar = document.createElement("div");
    bar.id = "mm-lang-bar";
    bar.className = "no-print";
    bar.style.cssText = "position:fixed;bottom:14px;right:14px;z-index:9999;display:inline-flex;align-items:center;gap:6px;padding:6px 8px;border-radius:14px;background:rgba(255,255,255,0.96);border:1px solid #cbd5e1;box-shadow:0 8px 24px rgba(15,23,42,0.14);backdrop-filter:blur(8px);font-family:Inter,'Noto Sans TC',sans-serif;";
    bar.innerHTML =
      '<a id="mm-btn-back" href="./index.html" style="padding:4px 9px;border-radius:8px;font-size:12px;font-weight:700;color:#334155;background:#f1f5f9;text-decoration:none;white-space:nowrap;">← 導圖館</a>' +
      '<div style="display:inline-flex;background:#f1f5f9;padding:2px;border-radius:10px;gap:2px;">' +
        '<button type="button" id="mm-btn-zh">中文</button>' +
        '<button type="button" id="mm-btn-en">English</button>' +
      '</div>';
    document.body.appendChild(bar);
    document.getElementById("mm-btn-zh").addEventListener("click", () => setLang("zh"));
    document.getElementById("mm-btn-en").addEventListener("click", () => setLang("en"));
    updateLangButtons();
  }

  let obsTimer = null;
  function startObserver() {
    if (typeof MutationObserver === "undefined") return;
    const obs = new MutationObserver(() => {
      if (applying || currentLang !== "en") return;
      if (obsTimer) return;
      obsTimer = setTimeout(() => {
        obsTimer = null;
        if (!applying && currentLang === "en") applyLanguageToDom();
      }, 40);
    });
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  function init() {
    injectToolbar();
    if (currentLang === "en") applyLanguageToDom();
    startObserver();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
