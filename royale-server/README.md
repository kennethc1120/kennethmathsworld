# 🐟 咸魚遊戲 · Cloudflare Workers + Durable Objects 極速連線伺服器

為 20–30 人課堂即時派對提供 **香港邊緣節點（HKG）低延遲 WebSocket 房間**（15 Hz 打包廣播、伺服器即時判定衝線／冠軍、跨裝置角色衝撞推人、房主斷線自動轉移與結算備援）。

## 一鍵部署步驟（使用 Cloudflare 官方 `cf` CLI）

```bash
cd royale-server
npm install
cf auth login
cf deploy
```

部署成功後，複製終端機印出的網址（例如 `https://mathsland-royale-ws.<你的子網域>.workers.dev`），改為 **`wss://mathsland-royale-ws.<你的子網域>.workers.dev`**，貼入 `royale/firebase-config.js` 的 `window.MATHSLAND_ROYALE_WS_URL` 即可！

- 亦可在網址後加 `?ws=wss://...` 做單次測試，無須修改程式碼。
- 若留空 `MATHSLAND_ROYALE_WS_URL`，遊戲會自動使用已升級提速的 Firebase Realtime Database 作備援。

## 本地單元／壓力測試

```bash
npm test
```
