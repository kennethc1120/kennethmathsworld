# 🎮 咸魚遊戲 — 外部 3D 模型（`.glb`）擴充資料夾

《🐟 咸魚遊戲》已內建 **Three.js `GLTFLoader` ＋ `SkeletonUtils` 自動載入架構**，只要把輕量 `.glb` 3D 模型放入本資料夾並啟用 `manifest.json`，即可自動取代對應的預設幾何體。

> **零當機防呆設計**：若 `enabled` 為 `false`、學生手機網路較慢、或找不到模型檔案，遊戲會自動沿用內建「Q 版糖豆人 2.0」與程序化道具，完全不影響 60fps 遊玩。

---

## 📁 啟用步驟

1. 把下載或 AI 生成的 `.glb` 檔案放到 `royale/models/`，例如：
   - `royale/models/character.glb`（取代全場 30 位角色的身體模型）
   - `royale/models/crown.glb`（取代 Round 3 決賽終點的旋轉皇冠）
   - `royale/models/mascot.glb`（放在大廳 3D 展示台旁的校本吉祥物／鹹魚雕像）
2. 打開 [`manifest.json`](./manifest.json)，將 `"enabled"` 改為 `true`，並填入相對路徑：

```json
{
  "enabled": true,
  "models": {
    "character": { "url": "./models/character.glb", "targetHeight": 1.65, "yOffset": 0, "rotY": 0 },
    "crown": { "url": "./models/crown.glb", "targetHeight": 2.4, "yOffset": 0, "rotY": 0 },
    "mascot": { "url": "./models/mascot.glb", "targetHeight": 3.6, "yOffset": 0, "rotY": 0 }
  }
}
```

- `targetHeight`：自動縮放至指定 3D 高度（單位：米）
- `yOffset`：微調上下高度
- `rotY`：微調水平朝向（弧度，例如 `3.1416` 代表轉 180°）

---

## 🌐 免費免版權（CC0）模型來源推薦

- **Kenney.nl** — Blocky Characters / Mini-Game Assets（超輕量、色調活潑）
- **Quaternius.com** — Cute Characters / Ultimate Modular Men
- **Poly.pizza** — 單體道具（皇冠、獎盃、炸彈、足球、帽子）
- **AI 生成專屬模型** — Meshy.ai / Tripo3D（匯出時請選 Low-Poly `.glb`）

---

## 📱 學校手機／iPad 效能建議

- 單個 `.glb` 檔案大小建議 **< 300 KB**
- 模型三角面數建議 **< 3,000 triangles**
- 貼圖解析度建議 **512 × 512** 以內（確保 30 人同框依然順暢）
- 所有 `.glb` 範本在前端只下載一次並標記 `userData.sharedAsset = true`，每回合重開不會重複下載或釋放共用資源
