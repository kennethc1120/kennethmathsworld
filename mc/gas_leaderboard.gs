// ============================================================================
// Kenneth Mathsland — DSE MC 競技場「單科分榜」Google Apps Script 後端
// ----------------------------------------------------------------------------
// 部署步驟（只需做一次，日後新增課題會自動建立新分頁！）：
// 1. 建立一個新的 Google Sheet（例如命名：Kenneth_Mathsland_DSE_MC_LB）
// 2. 點上方選單：擴充功能 → Apps Script
// 3. 把原本的程式碼全刪，貼上本檔全部內容並按 Ctrl+S 儲存
// 4. 點右上角「部署」→「新增部署作業」→ 類型選「網頁應用程式」
//    - 執行身分：我 (Me)
//    - 誰可以存取：所有人 (Anyone)
// 5. 按「部署」並授權，複製產生的 /exec 網址
// 6. 貼到 mc/index.html 裡的 MC_GAS_URL = "你的網址" 即可！
// ============================================================================

function getOrCreateTopicSheet(topic) {
  var safeName = String(topic || "all").replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 30) || "all";
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(safeName);
  if (!sheet) {
    sheet = ss.insertSheet(safeName);
    sheet.appendRow(["Timestamp", "Name", "Class", "Score", "Accuracy", "Grade", "Mode", "Seed"]);
  }
  return sheet;
}

// 讀取單科 Top 10 排行榜：GET ?topic=coord
function doGet(e) {
  var topic = (e && e.parameter && e.parameter.topic) ? e.parameter.topic : "all";
  var sheet = getOrCreateTopicSheet(topic);
  var values = sheet.getDataRange().getValues();
  var rows = [];

  for (var i = 1; i < values.length; i++) {
    var r = values[i];
    if (!r[1]) continue;
    rows.push({
      name: String(r[1]),
      cls: String(r[2] || ""),
      score: Number(r[3]) || 0,
      acc: Number(r[4]) || 0,
      grade: String(r[5] || ""),
      mode: String(r[6] || ""),
      seed: String(r[7] || "")
    });
  }

  rows.sort(function (a, b) { return b.score - a.score; });
  var top10 = rows.slice(0, 10);

  return ContentService
    .createTextOutput(JSON.stringify(top10))
    .setMimeType(ContentService.MimeType.JSON);
}

// 寫入單科新成績：POST JSON
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var topic = data.topic || "all";
    var sheet = getOrCreateTopicSheet(topic);

    var name  = String(data.name || "無名勇士").slice(0, 20);
    var cls   = String(data.cls || "").slice(0, 10);
    var score = Math.max(0, Number(data.score) || 0);
    var acc   = Math.max(0, Math.min(100, Number(data.acc) || 0));
    var grade = String(data.grade || "").slice(0, 8);
    var mode  = String(data.mode || "").slice(0, 16);
    var seed  = String(data.seed || "").slice(0, 20);

    sheet.appendRow([new Date(), name, cls, score, acc, grade, mode, seed]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
