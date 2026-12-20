// Kenneth Mathsland — 數學家大亂鬥 (Mathsland Battle Arena)
// 15 位首發經典數學家／科學家圖鑑（五大屬性 × R / SR / SSR）

const ARENA_ELEMENTS = {
    alg:  { id: "alg",  name: "代數系",       icon: "🔴", color: "#ff6b6b", beats: "geo",  mcTopics: ["alg", "poly", "quad", "vary", "log", "ineq", "seq"] },
    geo:  { id: "geo",  name: "幾何系",       icon: "🟠", color: "#ff9f43", beats: "trig", mcTopics: ["geo", "mens", "coord"] },
    trig: { id: "trig", name: "三角／物理系", icon: "🟢", color: "#4ecca3", beats: "stat", mcTopics: ["trig"] },
    stat: { id: "stat", name: "統計／資訊系", icon: "🔵", color: "#56ccf2", beats: "calc", mcTopics: ["stats", "prob"] },
    calc: { id: "calc", name: "微積分／量子", icon: "🟣", color: "#a78bfa", beats: "alg",  mcTopics: ["quad", "log", "seq", "coord"] },
    omni: { id: "omni", name: "全能至尊系",   icon: "🌈", color: "#ffd166", beats: "ALL",  mcTopics: ["alg","poly","quad","vary","log","ineq","seq","geo","mens","coord","trig","stats","prob"] }
};

const ARENA_HEROES = [
    // ==================== 🔴 代數系 (alg) ====================
    {
        id: "euler", name: "歐拉", en: "Leonhard Euler", rarity: "SSR", el: "alg", avatar: "👑",
        hp: 165, atk: 44, spd: 88,
        ultName: "歐拉恆等式 e^(iπ)+1=0",
        ultDesc: "無視防禦造成 1.85× 傷害，並回復自身 25% 血量",
        ultType: "pierce_heal",
        quote: "「閱讀歐拉吧，他是我們所有人的導師。」"
    },
    {
        id: "gauss", name: "高斯", en: "Carl F. Gauss", rarity: "SR", el: "alg", avatar: "⚡",
        hp: 148, atk: 40, spd: 92,
        ultName: "等差極速連擊",
        ultDesc: "發動 3 段連擊（共 1.65× 傷害）並偷取對手 1 格氣",
        ultType: "drain_ki",
        quote: "「數學是科學的皇后。」"
    },
    {
        id: "galois", name: "伽羅瓦", en: "Évariste Galois", rarity: "R", el: "alg", avatar: "🗡️",
        hp: 132, atk: 37, spd: 90,
        ultName: "群論突襲斬",
        ultDesc: "必定會心一擊，造成 1.6× 爆發傷害",
        ultType: "crit_burst",
        quote: "「我沒有時間了，但群論將永遠流傳。」"
    },

    // ==================== 🟠 幾何系 (geo) ====================
    {
        id: "euclid", name: "歐幾里得", en: "Euclid", rarity: "SSR", el: "geo", avatar: "📐",
        hp: 178, atk: 41, spd: 78,
        ultName: "幾何原本・公理領域",
        ultDesc: "造成 1.7× 傷害並獲得 45 點絕對護盾",
        ultType: "shield",
        quote: "「幾何學沒有王者之路。」"
    },
    {
        id: "archimedes", name: "阿基米德", en: "Archimedes", rarity: "SR", el: "geo", avatar: "🏛️",
        hp: 155, atk: 39, spd: 80,
        ultName: "槓桿浮力重壓",
        ultDesc: "造成 1.65× 傷害並令對手下回合攻擊減半",
        ultType: "weaken",
        quote: "「給我一個支點，我就能撬起整個地球！」"
    },
    {
        id: "descartes", name: "笛卡兒", en: "René Descartes", rarity: "R", el: "geo", avatar: "🧭",
        hp: 136, atk: 35, spd: 85,
        ultName: "解析坐標鎖定",
        ultDesc: "造成 1.55× 傷害並為自身補充 1 格氣",
        ultType: "gain_ki",
        quote: "「我思故我在，萬物皆可化為坐標。」"
    },

    // ==================== 🟢 三角／物理系 (trig) ====================
    {
        id: "newton", name: "牛頓", en: "Isaac Newton", rarity: "SSR", el: "trig", avatar: "🍎",
        hp: 170, atk: 45, spd: 84,
        ultName: "萬有引力壓頂",
        ultDesc: "造成 1.9× 超重擊，並令對手本回合無法反擊（眩暈）",
        ultType: "stun",
        quote: "「如果我看得更遠，是因為站在巨人的肩膀上。」"
    },
    {
        id: "pythagoras", name: "畢達哥拉斯", en: "Pythagoras", rarity: "SR", el: "trig", avatar: "🔺",
        hp: 146, atk: 40, spd: 86,
        ultName: "畢氏弦切光束",
        ultDesc: "造成 1.65× 傷害並為自身補充 1 格氣",
        ultType: "gain_ki",
        quote: "「萬物皆數，直角三角形藏著宇宙和諧。」"
    },
    {
        id: "faraday", name: "法拉第", en: "Michael Faraday", rarity: "R", el: "trig", avatar: "🧲",
        hp: 138, atk: 36, spd: 87,
        ultName: "電磁感應脈衝",
        ultDesc: "造成 1.5× 傷害並清除對手 1 格氣",
        ultType: "drain_ki",
        quote: "「沒有什麼美妙得不可能是真的。」"
    },

    // ==================== 🔵 統計／資訊系 (stat) ====================
    {
        id: "turing", name: "圖靈", en: "Alan Turing", rarity: "SSR", el: "stat", avatar: "💻",
        hp: 162, atk: 43, spd: 95,
        ultName: "恩尼格瑪破解",
        ultDesc: "造成 1.75× 傷害並開啟「反傷護盾」（獲得 35 護盾）",
        ultType: "shield",
        quote: "「機器能思考嗎？先破解我的密碼再說。」"
    },
    {
        id: "bayes", name: "貝葉斯", en: "Thomas Bayes", rarity: "SR", el: "stat", avatar: "🎲",
        hp: 145, atk: 39, spd: 88,
        ultName: "條件概率逆轉",
        ultDesc: "自身血量越低傷害越高（最高 2.0× 真實爆發）",
        ultType: "comeback",
        quote: "「新證據出現時，勝率就會徹底改寫。」"
    },
    {
        id: "nightingale", name: "南丁格爾", en: "Florence Nightingale", rarity: "R", el: "stat", avatar: "🌹",
        hp: 144, atk: 33, spd: 84,
        ultName: "玫瑰圖治癒之光",
        ultDesc: "造成 1.35× 傷害並回復自身 35% 最大血量",
        ultType: "pierce_heal",
        quote: "「數據圖表能拯救生命，也能逆轉戰局。」"
    },

    // ==================== 🟣 微積分／量子系 (calc) ====================
    {
        id: "einstein", name: "愛因斯坦", en: "Albert Einstein", rarity: "SSR", el: "calc", avatar: "🌌",
        hp: 168, atk: 47, spd: 90,
        ultName: "質能方程 E=mc²",
        ultDesc: "毀滅級 2.05× 超必殺重擊，貫穿一切護盾",
        ultType: "pierce_burst",
        quote: "「想像力比知識更重要。」"
    },
    {
        id: "curie", name: "居禮夫人", en: "Marie Curie", rarity: "SR", el: "calc", avatar: "☢️",
        hp: 150, atk: 39, spd: 85,
        ultName: "鐳光輻射",
        ultDesc: "造成 1.5× 傷害並附加 3 回合「輻射持續扣血」",
        ultType: "poison",
        quote: "「生活中沒有什麼是可怕的，只有需要被理解的。」"
    },
    {
        id: "leibniz", name: "萊布尼茨", en: "Gottfried Leibniz", rarity: "R", el: "calc", avatar: "∫",
        hp: 135, atk: 36, spd: 86,
        ultName: "微積分連環鎖鏈",
        ultDesc: "造成 1.55× 傷害並補充 1 格氣",
        ultType: "gain_ki",
        quote: "「讓我們算一算吧！(Calculemus!)」"
    },

    // ==================== 🌈 0.3% 傳說級超級魔王 (UR) ====================
    {
        id: "kenneth_chan", name: "Kenneth Chan", en: "Grandmaster of Mathsland", rarity: "UR", el: "omni", avatar: "👑",
        hp: 220, atk: 56, spd: 99,
        ultName: "DSE 5** 終極秒殺領域",
        ultDesc: "貫穿護盾造成 2.3× 毀滅重擊，回復 30% 血量並令對手眩暈！",
        ultType: "god_mode",
        quote: "「DSE最後的任務就是...戰勝我!✌️」"
    },

    // ==================== ✨ 第 2 彈擴充卡池（8 位傳奇數學家／科學家） ====================
    {
        id: "hua", name: "華羅庚", en: "Hua Loo-Keng", rarity: "SSR", el: "alg", avatar: "🐉",
        hp: 168, atk: 45, spd: 91,
        ultName: "堆壘素數洪流",
        ultDesc: "貫穿護盾造成 1.95× 傷害，並回復自身 20% 血量",
        ultType: "pierce_heal",
        quote: "「聰明在於學習，天才在於積累。」"
    },
    {
        id: "fermat", name: "費馬", en: "Pierre de Fermat", rarity: "SR", el: "alg", avatar: "✒️",
        hp: 147, atk: 41, spd: 89,
        ultName: "費馬最後定理・空白封印",
        ultDesc: "造成 1.65× 傷害並令對手下回合攻擊減半",
        ultType: "weaken",
        quote: "「我發現了一個絕妙的證明，只是這裡空白太小寫不下。」"
    },
    {
        id: "davinci", name: "達文西", en: "Leonardo da Vinci", rarity: "SR", el: "geo", avatar: "🎨",
        hp: 158, atk: 38, spd: 84,
        ultName: "維特魯威黃金比例陣",
        ultDesc: "造成 1.65× 傷害並展開 45 點絕對護盾",
        ultType: "shield",
        quote: "「不懂幾何的人，休想讀懂我的作品。」"
    },
    {
        id: "heron", name: "希羅", en: "Heron of Alexandria", rarity: "R", el: "geo", avatar: "📐",
        hp: 140, atk: 35, spd: 82,
        ultName: "希羅面積審判",
        ultDesc: "造成 1.55× 傷害並為自身補充 1 格氣",
        ultType: "gain_ki",
        quote: "「只要給我三角形三邊，面積便無所遁形！」"
    },
    {
        id: "hawking", name: "霍金", en: "Stephen Hawking", rarity: "SSR", el: "trig", avatar: "🕳️",
        hp: 166, atk: 46, spd: 88,
        ultName: "黑洞事件視界・霍金輻射",
        ultDesc: "毀滅級 2.0× 破防重擊，並令對手陷入眩暈！",
        ultType: "stun",
        quote: "「記得仰望星空，而非低頭看腳下。」"
    },
    {
        id: "fibonacci", name: "費波那契", en: "Fibonacci", rarity: "R", el: "stat", avatar: "🐚",
        hp: 138, atk: 36, spd: 90,
        ultName: "黃金螺旋遞推斬",
        ultDesc: "血量越低傷害越高（最高 2.0× 黃金逆轉爆發）",
        ultType: "comeback",
        quote: "「1, 1, 2, 3, 5, 8... 大自然就是最美的數列。」"
    },
    {
        id: "yau", name: "丘成桐", en: "Shing-Tung Yau", rarity: "SSR", el: "calc", avatar: "💎",
        hp: 174, atk: 44, spd: 89,
        ultName: "卡拉比-丘六維流形",
        ultDesc: "造成 1.8× 傷害並展開 45 點高維絕對護盾",
        ultType: "shield",
        quote: "「數學之美，在於揭示宇宙最深層的幾何結構。」"
    },
    {
        id: "ramanujan", name: "拉馬努金", en: "Srinivasa Ramanujan", rarity: "SSR", el: "calc", avatar: "🪷",
        hp: 160, atk: 48, spd: 94,
        ultName: "無窮級數・夢境神諭",
        ultDesc: "毀滅級 2.05× 超必殺重擊，貫穿一切護盾！",
        ultType: "pierce_burst",
        quote: "「除非代表神的意念，否則一條公式對我毫無意義。」"
    },

    // ==================== ✨ 第 3 彈擴充卡池（6 位傳奇數學家／科學家 ＋ 2 位節慶限定 UR） ====================
    {
        id: "zuchongzhi", name: "祖沖之", en: "Zu Chongzhi", rarity: "SSR", el: "geo", avatar: "⭕",
        hp: 176, atk: 43, spd: 82,
        ultName: "密率 355/113・圓域天盾",
        ultDesc: "造成 1.75× 傷害並展開 45 點圓周絕對護盾",
        ultType: "shield",
        quote: "「圓周率精算至七位小數，幾何之巔由我鎮守！」"
    },
    {
        id: "vonneumann", name: "馮·諾伊曼", en: "John von Neumann", rarity: "SSR", el: "stat", avatar: "🖥️",
        hp: 164, atk: 45, spd: 94,
        ultName: "博弈納什矩陣",
        ultDesc: "造成 1.75× 傷害並偷取對手 1 格氣化為己用",
        ultType: "drain_ki",
        quote: "「在數學裡，你不只是理解事物，而是習慣並主宰它們。」"
    },
    {
        id: "pascal", name: "帕斯卡", en: "Blaise Pascal", rarity: "SR", el: "stat", avatar: "🔺",
        hp: 146, atk: 41, spd: 89,
        ultName: "帕斯卡三角・二項式連擊",
        ultDesc: "貫穿護盾造成 2.05× 二項式展開爆發重擊",
        ultType: "pierce_burst",
        quote: "「人是一根會思考的蘆葦，而機率盡在掌中。」"
    },
    {
        id: "tesla", name: "特斯拉", en: "Nikola Tesla", rarity: "SR", el: "trig", avatar: "⚡",
        hp: 150, atk: 42, spd: 91,
        ultName: "高壓交流雷暴",
        ultDesc: "造成 1.55× 雷擊傷害並附加 3 回合高壓感電扣血",
        ultType: "poison",
        quote: "「若想解開宇宙的秘密，請從能量、頻率與振動思考。」"
    },
    {
        id: "riemann", name: "黎曼", en: "Bernhard Riemann", rarity: "SR", el: "calc", avatar: "🌊",
        hp: 152, atk: 41, spd: 87,
        ultName: "黎曼和・無限分割",
        ultDesc: "造成 1.6× 傷害並為自身額外補充 1 格氣",
        ultType: "gain_ki",
        quote: "「將無限化為細微，面積與流形便無所遁形。」"
    },
    {
        id: "ada", name: "艾達·勒芙蕾絲", en: "Ada Lovelace", rarity: "SR", el: "stat", avatar: "⚙️",
        hp: 148, atk: 38, spd: 92,
        ultName: "分析機演算法",
        ultDesc: "貫穿護盾造成 1.85× 傷害並回復自身 25% 血量",
        ultType: "pierce_heal",
        quote: "「分析機編織代數圖案，正如提花機編織花朵。」"
    },
    {
        id: "santa_claus", name: "聖誕老人", en: "Santa Claus", rarity: "UR", el: "omni", avatar: "🎅",
        hp: 215, atk: 54, spd: 96,
        ultName: "聖誕奇蹟・滿天禮物雨",
        ultDesc: "貫穿護盾造成 2.2× 節日重擊，展開 55 點冰雪護盾並回復 25% 血量！",
        ultType: "santa_gift",
        quote: "「Ho Ho Ho！聖誕節都要記住背好公式，禮物同 5** 都送畀你！」"
    },
    {
        id: "newyear_baby", name: "新年寶寶", en: "New Year Baby", rarity: "UR", el: "omni", avatar: "🧧",
        hp: 212, atk: 55, spd: 98,
        ultName: "恭喜發財・金龍利是煙花",
        ultDesc: "貫穿護盾造成 2.25× 爆竹重擊，偷取對手 1 格氣並令對手眩暈！",
        ultType: "newyear_blessing",
        quote: "「恭喜發財！利是逗來，祝你數學堂堂滿分、年年攞 5**！」"
    }
];

const ARENA_HERO_MAP = Object.fromEntries(ARENA_HEROES.map(h => [h.id, h]));

function getHeroImgPath(id) {
    return "../assets/img/heroes/" + id + ".jpg?v=20261220";
}

// 🔗 歷史人物「戰隊羈絆」(Team Synergy)
const ARENA_SYNERGIES = [
    {
        id: "calculus_rivals",
        icon: "⚡",
        name: "《微積分世紀之爭》",
        req: ["newton", "leibniz"],
        members: ["newton", "leibniz"],
        reqText: "牛頓 ＋ 萊布尼茨",
        desc: "全隊攻擊力 +18%"
    },
    {
        id: "greek_sages",
        icon: "🏛️",
        name: "《古希臘幾何三賢》",
        req: ["euclid", "archimedes", "pythagoras"],
        members: ["euclid", "archimedes", "pythagoras"],
        reqText: "歐幾里得 ＋ 阿基米德 ＋ 畢達哥拉斯",
        desc: "全隊開場獲得 +35 點護盾"
    },
    {
        id: "algebra_dynasty",
        icon: "👑",
        name: "《代數皇朝》",
        req: ["euler", "gauss", "galois"],
        members: ["euler", "gauss", "galois"],
        reqText: "歐拉 ＋ 高斯 ＋ 伽羅瓦",
        desc: "會心一擊倍率由 1.35× 提升至 1.55×"
    },
    {
        id: "modern_titans",
        icon: "🌌",
        name: "《近代科學巨擘》",
        req: ["einstein", "curie", "turing"],
        members: ["einstein", "curie", "turing"],
        reqText: "愛因斯坦 ＋ 居禮夫人 ＋ 圖靈",
        desc: "超必殺技額外無視護盾破防且傷害 +15%"
    },
    {
        id: "chinese_masters",
        icon: "🐉",
        name: "《華人數學之光》",
        req: ["hua", "yau"],
        members: ["hua", "yau"],
        reqText: "華羅庚 ＋ 丘成桐",
        desc: "全隊攻擊力 +16% 且開場獲得 +20 點護盾"
    },
    {
        id: "golden_ratio",
        icon: "🌀",
        name: "《黃金比例美學》",
        req: ["davinci", "fibonacci", "heron"],
        members: ["davinci", "fibonacci", "heron"],
        reqText: "達文西 ＋ 費波那契 ＋ 希羅",
        desc: "全隊答對出招後自動回復 8% 最大 HP"
    },
    {
        id: "chinese_sages",
        icon: "🐉",
        name: "《華夏數聖》",
        req: ["zuchongzhi", "hua", "yau"],
        members: ["zuchongzhi", "hua", "yau"],
        reqText: "祖沖之 ＋ 華羅庚 ＋ 丘成桐",
        desc: "全隊開場獲得 +25 護盾，答對出招後自動回復 10% 最大 HP"
    },
    {
        id: "electro_duo",
        icon: "⚡",
        name: "《電磁雙雄》",
        req: ["faraday", "tesla"],
        members: ["faraday", "tesla"],
        reqText: "法拉第 ＋ 特斯拉",
        desc: "全隊攻擊力 +16% 且出招時有 35% 機率削減對手 1 格氣"
    },
    {
        id: "info_pioneers",
        icon: "💻",
        name: "《資訊時代先驅》",
        req: ["turing", "ada", "vonneumann"],
        members: ["turing", "ada", "vonneumann"],
        reqText: "圖靈 ＋ 艾達·勒芙蕾絲 ＋ 馮·諾伊曼",
        desc: "全隊登場即額外 +1 格氣（更快發動超必殺！）"
    },
    {
        id: "festive_miracle",
        icon: "🎄",
        name: "《聖誕新年雙慶》",
        req: ["santa_claus", "newyear_baby"],
        members: ["santa_claus", "newyear_baby"],
        reqText: "聖誕老人 ＋ 新年寶寶",
        desc: "雙限定 UR 同台！全隊攻擊力 +20%、開場 +40 護盾且答對回血 10%！"
    }
];

function getActiveSynergies(teamIds) {
    const set = new Set(teamIds || []);
    return ARENA_SYNERGIES.filter(syn => syn.req.every(id => set.has(id)));
}

// 🌦️ 考場天氣系統 (Field Weather · 每 3 回合輪換)
const ARENA_WEATHERS = [
    {
        id: "alg_sun",
        icon: "☀️",
        name: "代數烈日",
        short: "代數系傷害 +25% · 會心時限 +3s",
        color: "#fbbf24"
    },
    {
        id: "geo_rain",
        icon: "🌧️",
        name: "幾何暴雨",
        short: "幾何系答對回盾 +12 · 三角/物理傷害 +15%",
        color: "#38bdf8"
    },
    {
        id: "calc_storm",
        icon: "⚡",
        name: "微積分雷暴",
        short: "雙方出招額外 +1 氣 · 微積分/量子傷害 +20%",
        color: "#c084fc"
    },
    {
        id: "dse_gale",
        icon: "🌪️",
        name: "DSE 死線風暴",
        short: "會心時限 -3s · 會心傷害飆升至 1.8×！",
        color: "#fb7185"
    }
];
const ARENA_WEATHER_MAP = Object.fromEntries(ARENA_WEATHERS.map(w => [w.id, w]));

// 🎒 Pokémon 攜帶道具：10 大數學神器 (Held Items)
const ARENA_ITEMS = [
    {
        id: "calc_fx50",
        name: "fx-50FH II 計數機",
        icon: "🧮",
        price: 180,
        desc: "會心一擊時限由 10 秒延長至 16 秒，且暴擊倍率提升至 1.45×"
    },
    {
        id: "newton_apple",
        name: "牛頓的萬有引力蘋果",
        icon: "🍎",
        price: 220,
        desc: "每回合行動後自動回復自身 10% 最大 HP"
    },
    {
        id: "abs_sash",
        name: "絕對值護符 |x|",
        icon: "🛡️",
        price: 260,
        desc: "受到致命一擊時保留 1 HP 不死（每場限觸發 1 次）"
    },
    {
        id: "five_scroll",
        name: "五色魔法書卷軸",
        icon: "📜",
        price: 240,
        desc: "登場即擁有 2 格氣，第二回合即可發動超必殺技"
    },
    {
        id: "golden_compass",
        name: "黃金比例圓規 φ",
        icon: "📐",
        price: 260,
        desc: "所有招式攻擊力提升 18%"
    },
    {
        id: "mobius_ring",
        name: "莫比烏斯反傷環",
        icon: "♾️",
        price: 280,
        desc: "登場獲得 25 點護盾，受擊時反彈 25% 傷害給對手"
    },
    {
        id: "lucky_d20",
        name: "幸運 20 面骰",
        icon: "🎲",
        price: 250,
        desc: "會心時限 +4 秒，答對時有 30% 機率額外觸發 1.45× 暴擊！"
    },
    {
        id: "dse_5star_bible",
        name: "5** 狀元秘笈",
        icon: "📖",
        price: 320,
        desc: "答對乙部（Sec B）或 5** 魔王題時，傷害直接 ×1.35！"
    },
    {
        id: "santa_bell",
        name: "聖誕奇蹟金鈴",
        icon: "🔔",
        price: 300,
        desc: "登場獲得 +20 護盾，發動超必殺技額外回復 18% 最大 HP！"
    },
    {
        id: "red_packet_charm",
        name: "新年開運利是符",
        icon: "🧧",
        price: 300,
        desc: "全招式攻擊力 +12%，每次答對出招額外獲得 +15 🪙 數幣！"
    }
];
const ARENA_ITEM_MAP = Object.fromEntries(ARENA_ITEMS.map(it => [it.id, it]));

// 🎒 戰鬥背包消耗道具（每場限用 2 次，可於「🏪 樂園道具屋」購買或對戰／簽到獲得）
const ARENA_CONSUMABLES = [
    {
        id: "cut_5050",
        name: "50/50 刪去卡",
        icon: "✂️",
        price: 35,
        phase: "quiz",
        desc: "答題前刪去 2 個錯誤選項，立刻變二選一！"
    },
    {
        id: "trick_lens",
        name: "秒殺技透視鏡",
        icon: "🔍",
        price: 30,
        phase: "quiz",
        desc: "答題前偷看本題【DSE 秒殺技】提示（不洩漏答案）！"
    },
    {
        id: "hp_potion",
        name: "數學能量藥水",
        icon: "💊",
        price: 40,
        phase: "field",
        desc: "戰鬥中立即回復場上角色 35% 最大 HP！"
    },
    {
        id: "ki_drink",
        name: "爆氣飲料",
        icon: "⚡",
        price: 45,
        phase: "field",
        desc: "戰鬥中立即為場上角色補充 +2 格氣！"
    },
    {
        id: "exam_amulet",
        name: "考場免死護符",
        icon: "🛡️",
        price: 50,
        phase: "field",
        desc: "本回合免疫對手下一次反擊傷害，答錯也不斷 Combo！"
    }
];
const ARENA_CONSUMABLE_MAP = Object.fromEntries(ARENA_CONSUMABLES.map(c => [c.id, c]));

// 👾 全校共鬥世界王預設資料（老師可在後台自訂名稱、血量與指定測驗課題）
const ARENA_DEFAULT_BOSS = {
    bossId: "mock_leviathan_v1",
    name: "👾 期考終極微積分巨獸 · Leviathan",
    maxHp: 50000,
    hp: 50000,
    atk: 46,
    el: "calc",
    topics: "ALL",
    active: true
};

// 內建 4 支電腦導師道館（隨時可練手＋奪取分身卡）
const ARENA_BOT_GYMS = [
    {
        id: "bot_rookie",
        name: "🎯 新手數學道館（電腦）",
        cls: "NPC",
        team: [
            { id: "galois", stars: 1 },
            { id: "descartes", stars: 1 },
            { id: "nightingale", stars: 1 }
        ]
    },
    {
        id: "bot_pro",
        name: "⚡ 精英物理資訊道館（電腦）",
        cls: "NPC",
        team: [
            { id: "gauss", stars: 2 },
            { id: "pythagoras", stars: 2 },
            { id: "curie", stars: 2 }
        ]
    },
    {
        id: "bot_legend",
        name: "👑 5** 傳說大師殿堂（電腦）",
        cls: "BOSS",
        team: [
            { id: "euler", stars: 3 },
            { id: "newton", stars: 3 },
            { id: "einstein", stars: 3 }
        ]
    },
    {
        id: "bot_kenneth",
        name: "🌈 終極超級魔王殿：Kenneth Chan",
        cls: "UR BOSS",
        team: [
            { id: "kenneth_chan", stars: 5 },
            { id: "euler", stars: 4 },
            { id: "einstein", stars: 4 }
        ]
    }
];
