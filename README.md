# Kenneth Mathsland 數學主題樂園

校內 S.1–S.6／HKDSE 數學互動教學與遊戲化評估平台（GitHub Pages 靜態前端 ＋ Google Apps Script 後端 ＋ Cloudflare Workers / Durable Objects ＋ Firebase Realtime Database）。

## 目錄架構（正式 vs 封存）

### 正式運作中
- `index.html`：樂園首頁（遊戲大廳、跑馬燈、狼人秘密通知）
- `login.html` / `shared/mathsland-auth.js`：雙通道登入（學校 Google 帳號 ＋ 後端驗證 VIP 訪客）與私隱說明
- `admin.html`：教師後台管理中心（需 Google 管理員 `idToken` 或 `ADMIN_SECRET` 驗證）
- `mc/`：DSE MC 競技場（1,560 題雙語題庫）與統一後端 `mc/gas_leaderboard.gs`
- `arena/`：數學家大亂鬥（32 位數學家抽卡、3v3 道館、每日 07:00 數學狼人、世界王）
- `classroom/`：課堂即時 MC 大對決（Kahoot 同步逐題 ＋ 自由競速賽）
- `royale/`：🐟 咸魚遊戲 · 30 人 3D 數學大逃走（10 款 3D 關卡、碰撞撞飛）
- `royale-server/`：Cloudflare Workers + Durable Objects（SQLite + WebSocket Hibernation）低延遲連線伺服器（HKG 節點）
- `games/`：其他互動數學遊戲（Final Exam Fantasy 3D / 經典版、Trig-Beat 等）
- `data/`、`assets/`、`notes/`、`m2/`：題庫、美術素材、筆記與 M2 武器庫

### 獨立／封存目錄（請勿混淆）
- `old_website/`：舊版網站備份（非正式版）
- `35anniversary/`、`CCA_enrollment2627/`：獨立活動與報名系統

## 後端部署與設定

### 1. Google Apps Script（`mc/gas_leaderboard.gs`）
1. 貼上 `mc/gas_leaderboard.gs` 至 Google Sheet → Apps Script，按「部署 → 管理部署作業 → 編輯 → **建立新版本** → 部署」。
2. 前往 **專案設定 → 指令碼屬性（Script Properties）** 設定：
   - `ADMIN_SECRET`（建議 16 字元以上長隨機字串）：教師後台備援管理密鑰（切勿寫入 GitHub）
   - `VISITOR_PASS`（必設才能開啟訪客通道）：VIP 訪客通行密碼
   - `VISITOR_USER`（選填，預設 `guest`）：VIP 訪客帳號

### 2. Cloudflare Workers + Durable Objects（`royale-server/`）
```bash
cd royale-server
npm install
cf auth login
cf deploy
```
將部署網址改為 `wss://...` 填入 `royale/firebase-config.js` 的 `window.MATHSLAND_ROYALE_WS_URL`。

### 3. Firebase Realtime Database Rules（`royale/database.rules.json`）
在 Firebase Console → Realtime Database → Rules 貼上 `royale/database.rules.json` 並發佈（務必關閉 Test Mode）。

## 版權聲明

本專案包含校內教學教材、原創遊戲與試題整理，**非開源授權**。未經授權請勿作商業用途或公開轉載；第三方教學內容版權歸原權利人所有。
