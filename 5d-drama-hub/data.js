// 5D 聖誕天才匯演《Pokémon 天才會演》核心資料檔
// 如需更改密碼、匯演日期或預設 Google 連結，可直接修改以下設定

const APP_CONFIG = {
  className: "5D 班",
  showTitle: "《Pokémon 天才會演》",
  passcode: "5D607",
  // 匯演日期：2026 年 12 月 22 日（可按實際時間調整）
  showDateISO: "2026-12-22T09:00:00+08:00",
  targetDurationMin: 7,
  scriptVersion: "v3（修訂版）",
  // 老師可在此貼上 Google Docs / Drive 連結，或在網站內「設定連結」直接更新
  defaultGoogleLinks: {
    scriptDocUrl: "", // 例如: https://docs.google.com/document/d/你的ID/edit
    driveFolderUrl: "", // 例如: https://drive.google.com/drive/folders/你的ID
    avAssetsUrl: "", // 音效與投影素材資料夾
    rehearsalVideosUrl: "" // 排練影片資料夾
  }
};

const DEPARTMENTS = [
  { id: "script", name: "劇本部", icon: "📜", color: "#f59e0b" },
  { id: "actors", name: "演員部", icon: "🎭", color: "#ef4444" },
  { id: "props", name: "道具部", icon: "🛠️", color: "#10b981" },
  { id: "av", name: "器材部", icon: "🎛️", color: "#3b82f6" },
  { id: "stage", name: "舞台部", icon: "🎪", color: "#a855f7" }
];

const CUE_SHEET = [
  {
    id: "cue-1",
    act: "第一幕",
    actTitle: "《遲到的抽卡與短板夥伴》",
    time: "0:00–0:30",
    segment: "遲到與抽卡",
    depts: ["av", "stage", "actors", "props"],
    summary: "RPG 登入介面投影；鬧鐘狂響，主角咬麵包衝上台抽卡，抽出 Caparros / Simon。",
    details: [
      { dept: "stage", text: "全場燈暗 → 抽卡「噗」聲後燈光亮起。" },
      { dept: "av", text: "大螢幕投影 RPG 登入介面【一年一度 DSE Boss 討伐戰——正式啟動！】＋熱血冒險前奏；鬧鐘狂響音效；抽卡機介面（SSR 卡池圖鑑）；泄氣「噗」聲。" },
      { dept: "actors", text: "主角（boosssco）穿凌亂校服咬麵包慌張衝上台；系統旁白提示抽卡；Caparros / Simon 出場。" },
      { dept: "props", text: "校服、真麵包（real）、破舊《中國語文》課本精篇。" }
    ]
  },
  {
    id: "cue-2",
    act: "第一幕",
    actTitle: "《遲到的抽卡與短板夥伴》",
    time: "0:30–1:30",
    segment: "嫌棄與強迫歷練",
    depts: ["av", "actors", "stage"],
    summary: "彈出 JOJO 狀態面板（中文極度弱勢），主角嫌棄 Caparros，兩人爭吵轉場。",
    details: [
      { dept: "av", text: "投影 JOJO 風格狀態面板：名稱 Caparros (Simon) | Lv.1 | 屬性短板：中文（極度弱勢）。" },
      { dept: "actors", text: "主角扶額嫌棄「中文跛腳，仲不如重開」；Caparros 委屈絞手指「信我啦，我得嘅！」。" },
      { dept: "stage", text: "兩人一邊爭吵一前一後入後台，或暗燈走位進入第二幕。" }
    ]
  },
  {
    id: "cue-3",
    act: "第二幕",
    actTitle: "《師說逆襲與過勞危機》",
    time: "1:30–2:30",
    segment: "一隻走天涯・《師說》秒殺試煉",
    depts: ["av", "actors", "props", "stage"],
    summary: "遇上試煉訓練家與野怪，Caparros 爆發連珠炮唸《師說》金色彈幕秒殺敵人。",
    details: [
      { dept: "av", text: "輕快節奏音樂；危急關頭大螢幕化作無數金色文言文彈幕轟向敵人＋爆炸音效。" },
      { dept: "actors", text: "主角拿出摺凳坐一旁看戲；試煉訓練家＋野怪（sunny/eric/梅）嘲笑猛攻；Caparros 氣勢磅礴唸出《師說》秒殺；主角改觀宣布展開 DSE 地獄特訓。" },
      { dept: "props", text: "摺凳、野怪服飾（奶龍、香蕉、馬頭）、樹林草叢背景板。" },
      { dept: "stage", text: "配合野怪被吊打、飛出場外走位。" }
    ]
  },
  {
    id: "cue-4",
    act: "第二幕",
    actTitle: "《師說逆襲與過勞危機》",
    time: "2:30–4:00",
    segment: "瘋狂操練・觸發「過勞」（偽啞劇）",
    depts: ["av", "actors", "props"],
    summary: "電音舞曲特訓，操練時數 12h→24h，打 Physics 到 M2 小怪，觸發【過勞】狀態。",
    details: [
      { dept: "av", text: "強烈電子舞曲；螢幕疊加「操練時數：12小時 → 18小時 → 24小時無休」；最後響起 WARNING 警告音＋紅色負面狀態框【過勞】（ATK -20% | SPA -20%）。" },
      { dept: "actors", text: "主角吹哨揮舞試卷當魔鬼教練；Caparros 由充滿活力變到眼皮下垂、雙腿發抖，重拍處無力跪地喘氣。" },
      { dept: "props", text: "主角道具：試卷、哨子；各科小怪（Physics、M2 等）。" }
    ]
  },
  {
    id: "cue-5",
    act: "第三幕",
    actTitle: "《莊子點化與逍遙破局》",
    time: "4:00–4:50",
    segment: "中文魔王降臨・理科神寵全滅",
    depts: ["stage", "av", "actors", "props"],
    summary: "紅光閃爍＋《綠袖子》，DSE 中文魔王登場，牛頓與孔子等理科神寵全滅。",
    details: [
      { dept: "stage", text: "全場燈暗，紅光閃爍！安排牛頓（tim）、孔子（york）及訓練家倒地走位。" },
      { dept: "av", text: "試場經典背景音樂《綠袖子 Greensleeves》＋震飛巨響音效。" },
      { dept: "actors", text: "DSE 中文魔王（宇）壓迫登場；訓練家 A（佳）喊牛頓、訓練家 B（tony）喊孔子；神寵全數重傷倒地；主角咬牙叫過勞嘅 Caparros 上場。" },
      { dept: "props", text: "魔王披風、面具、錘子；牛頓蘋果頭飾；孔子《論語》書。" }
    ]
  },
  {
    id: "cue-6",
    act: "第三幕",
    actTitle: "《莊子點化與逍遙破局》",
    time: "4:50–5:45",
    segment: "過勞逼戰與人寵決裂",
    depts: ["av", "actors", "script"],
    summary: "魔王靜靜彈鋼琴登場，一招打殘 Caparros 至 HP 1%，主角情緒崩潰。",
    details: [
      { dept: "av", text: "Boss 進場參考影片（2:24–2:40）；魔王血條／Caparros 血條暴跌至 HP: 1% 投影。" },
      { dept: "actors", text: "魔王冷笑一招擊倒 Caparros；主角瘋狂大喊「係咪想害我 DSE 肥佬」；Caparros 氣若游絲「我個腦已經裝唔落任何嘢啦…」。" },
      { dept: "script", text: "注意節奏緊湊，準備銜接 5:45 莊子進場（現劇本總長 8 分鐘，可在此段微調語速配合 5–7 分鐘上限）。" }
    ],
    refLink: {
      label: "Boss 進場建議參考片 (YouTube 2:24–2:40)",
      url: "https://youtu.be/ThWmZ_fqQGk?si=dAu8WdIZxK3gW4sE"
    }
  },
  {
    id: "cue-7",
    act: "第三幕",
    actTitle: "《莊子點化與逍遙破局》",
    time: "5:45–6:30",
    segment: "莊子現身點化「逍遙」",
    depts: ["stage", "av", "props", "actors"],
    summary: "清風音效＋現場噴白煙！莊子企喺貼滿雲朵嘅推車上由侍從推進場，拋出葫蘆瓜點化主角。",
    details: [
      { dept: "stage", text: "侍從（欣）拉推車載莊子（kaka）悠然進場；同步操作噴煙槍製造白煙特效！注意推車安全與剎停。" },
      { dept: "av", text: "清風音效。" },
      { dept: "props", text: "推車（貼雲朵＋椅子）、噴煙槍、扇子、葫蘆瓜（水瓶）。" },
      { dept: "actors", text: "莊子點破「執念與死操爛練」並拋出葫蘆瓜；主角誠懇向 Caparros 道歉。" }
    ]
  },
  {
    id: "cue-8",
    act: "第三幕",
    actTitle: "《莊子點化與逍遙破局》",
    time: "6:30–8:00",
    segment: "逍遙磨合舞・葫蘆瓜絕殺勝利",
    depts: ["av", "actors", "stage", "props"],
    summary: "搖滾電音版《綠袖子》響起，【逍遙自在】覺醒！Caparros 跳熱血舞＋爆衣變裝，合體絕招清零魔王血條！",
    details: [
      { dept: "av", text: "《綠袖子》切換為搖滾電音變奏版；投影【逍遙自在】全能力值 200% 解放；金色衝擊波＋魔王血條清零炸出 VICTORY！謝俊宇奏出通關音效。" },
      { dept: "actors", text: "Caparros 跳「逍遙之舞」＋帥氣「爆衣」換裝；主角與 Caparros 齊聲高喊「天地與我並生，萬物與我為一——逍遙破！！」。全員擺勝利 Pose。" },
      { dept: "stage", text: "高潮燈光配合；謝俊宇奏通關音效後全員定格，燈暗謝幕。" },
      { dept: "props", text: "爆衣用外層服裝（確認易脫唔會卡住）、葫蘆瓜法寶。" }
    ]
  }
];

const INITIAL_PROPS = [
  { id: "p-1", category: "角色道具", role: "主角 (boosssco)", item: "劍、校服、麵包（real）", method: "紙皮 / 自備", status: "todo" },
  { id: "p-2", category: "角色道具", role: "寶可夢 1 (simon)", item: "武器：槍、破舊《中國語文》課本、爆衣裝備", method: "紙皮 / 自備", status: "todo" },
  { id: "p-3", category: "角色道具", role: "牛頓 (tim) / 訓練家 (佳)", item: "蘋果頭飾", method: "A4 紙", status: "todo" },
  { id: "p-4", category: "角色道具", role: "莊子 (kaka) / 侍從 (欣)", item: "武器：葫蘆、背後葫蘆瓜（水瓶）、扇子", method: "買", status: "todo" },
  { id: "p-5", category: "角色道具", role: "孔子 (york) / 訓練家 (tony)", item: "武器：書《論語》、葫蘆瓜（水瓶）", method: "買", status: "todo" },
  { id: "p-6", category: "角色道具", role: "Boss (宇 / 謝俊宇)", item: "披風、面具、武器：錘子", method: "買", status: "todo" },
  { id: "p-7", category: "角色道具", role: "小怪 (sunny / eric / 梅)", item: "奶龍服飾、香蕉服飾、馬頭服飾", method: "買", status: "todo" },
  { id: "p-8", category: "場景道具", role: "5:45–6:30 莊子登場", item: "推車（貼雲朵＋椅子）、煙霧、噴煙槍", method: "紙皮 / 借用", status: "todo" },
  { id: "p-9", category: "場景道具", role: "2:30–4:00 瘋狂操練", item: "主角道具：試卷、哨子、摺凳", method: "自備", status: "todo" },
  { id: "p-10", category: "場景道具", role: "全劇背景", item: "樹林、草叢背景板", method: "紙皮硬紙板", status: "todo" }
];

const INITIAL_TASKS = [
  { id: "t-1", dept: "script", title: "確認劇本時長由 8 分鐘收緊至 5–7 分鐘（標記可刪減位）", assignee: "劇本部", done: false },
  { id: "t-2", dept: "script", title: "將 v3 劇本上載至 Google Docs 並貼連結到「檔案協作室」", assignee: "劇本部", done: false },
  { id: "t-3", dept: "actors", title: "Caparros / Simon 熟背《師說》連珠炮台詞及練習「逍遙之舞＋爆衣」", assignee: "simon", done: false },
  { id: "t-4", dept: "actors", title: "主角與 Boss 對好第三幕情緒爆發同倒地走位", assignee: "boosssco / 宇", done: false },
  { id: "t-5", dept: "props", title: "落單購買：葫蘆瓜水瓶、扇子、Boss 披風面具錘子、奶龍/香蕉/馬頭服", assignee: "道具部", done: false },
  { id: "t-6", dept: "props", title: "製作紙皮道具：劍、槍、推車雲朵裝飾、樹林草叢板", assignee: "道具部", done: false },
  { id: "t-7", dept: "av", title: "剪輯音效：鬧鐘、噗聲、電音舞曲、《綠袖子》原版＋搖滾電音版、通關音效", assignee: "器材部", done: false },
  { id: "t-8", dept: "av", title: "製作大螢幕投影：RPG 登入、抽卡機、JOJO 面板、《師說》彈幕、過勞警告、VICTORY", assignee: "器材部", done: false },
  { id: "t-9", dept: "stage", title: "測試推車載莊子進場路線＋噴煙槍煙霧效果（確保安全）", assignee: "舞台部 / 欣", done: false },
  { id: "t-10", dept: "stage", title: "規劃全劇暗燈、紅光閃爍及野怪/神寵上下台動線", assignee: "舞台部", done: false }
];

const INITIAL_DISCUSSIONS = [
  {
    id: "d-1",
    dept: "script",
    author: "5D 班主任",
    time: "剛剛",
    content: "歡迎大家嚟到 5D 劇組總控台！匯演係 12 月 22 號，記住我哋目標係 5–7 分鐘內完成。各部門快啲喺度報進度同傾下邊度需要幫手！",
    likes: 3,
    replies: []
  },
  {
    id: "d-2",
    dept: "av",
    author: "器材部提示",
    time: "系統置頂",
    content: "Boss 進場建議參考片（2:24–2:40）已經放咗喺 Cue Sheet 第 6 格，大家睇完可以喺度留言傾下配樂點接《綠袖子》。",
    likes: 1,
    replies: []
  }
];
