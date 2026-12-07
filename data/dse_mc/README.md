# DSE MC 競技場 · 題庫擴充說明（data/dse_mc/）

每個課題一個檔案，載入後會把自己註冊進全域的 `DSE_MC_TOPICS` 與 `DSE_MC_BANK`。

## 目前檔案
| 檔案 | 課題 id | 內容 |
|---|---|---|
| `bank.js` | `coord` / `stats` / `prob` | 基礎檔（必須最先載入，定義 `DSE_MC_TOPICS`、`DSE_MC_BANK`） |
| `alg.js` | `alg` | 指數、因式分解與主項變換 |
| `poly.js` | `poly` | 多項式、餘式與因式定理 |
| `quad.js` | `quad` | 二次方程、函數與複數 |
| `vary.js` | `vary` | 變分、百分法與估算 |
| `log.js` | `log` | 指數與對數 |
| `ineq.js` | `ineq` | 不等式與線性規劃 |
| `seq.js` | `seq` | 等差與等比數列 |
| `geo.js` | `geo` | 平面幾何、多邊形與圓性質 |
| `mens.js` | `mens` | 面積、體積與相似立體 |
| `trig.js` | `trig` | 三角學（2D/3D 與三角方程） |

## 新增一題（以後加 2027 新題）
在對應課題檔案的 `DSE_MC_BANK.push(...)` 陣列最後加一個物件：

```js
{
    id: "poly17",            // 唯一，建議「課題id + 流水號」
    topic: "poly",           // 必須是 DSE_MC_TOPICS 內已有的 id
    section: "A",            // "A" 搶分區 / "B" 摘星區
    diff: 2,                 // 難度 1–3
    q: "題幹，數學式用 \\( ... \\)（JS 字串內反斜線要寫兩個）",
    opts: ["選項A", "選項B", "選項C", "選項D"],
    ans: 0,                  // 正確答案在 opts 的位置（0–3），遊戲會自動洗牌
    trick: "一句 DSE 秒殺技",
    explain: "詳解（可含 \\( ... \\)）",
    // 選填：
    svg: `<svg ...></svg>`,   // 附圖（見其他檔案範例，深色底 #0d1630）
    lockOrder: true          // 題目含 I、II、III 組合選項時加上，禁止洗牌
}
```

## 新增一個課題
1. 新建 `data/dse_mc/xxx.js`，最前面加：
   ```js
   DSE_MC_TOPICS.xxx = { id: "xxx", name: "中文名", en: "English", icon: "📘", color: "#56ccf2", desc: "一句簡介" };
   ```
2. 在 `mc/index.html` 底部的 `<script src="../data/dse_mc/...">` 區加上一行載入。
3. 完成。大廳課題卡、單科榜、Google Sheet 分頁都會自動出現。

## 版權說明
題庫為依 HKDSE 歷屆題型原創改寫的「同款變體題」，數字與情境均已更改，不是考評局原題。
