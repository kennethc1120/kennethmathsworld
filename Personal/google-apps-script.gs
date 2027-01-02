/**
 * Kenneth Dashboard — Google Apps Script 後端
 * 功能：
 * 1. 讀取你 Google 帳戶內所有「可見」日曆嘅今日行程 + 聽日預告（附日曆顏色）
 * 2. 自動喺你 Google Drive 建立一個「Kenneth Dashboard Data」試算表，
 *    雲端同步待辦事項（To-Do）同自訂工作標籤（Tags）
 *
 * 部署步驟（只需做一次，約 3 分鐘）：
 * 1. 開啟 https://script.google.com/ → 按「新專案」
 * 2. 將呢份檔案全部內容貼上去（覆蓋原本嘅 myFunction）
 * 3. 改下面嘅 SECRET_TOKEN 做你自己揀嘅密碼（例如 "kenneth2027!"）
 * 4. 按頂部「儲存」，再按「執行」一次 setupAuth（授權存取日曆同試算表）
 * 5. 按右上角「部署」→「新增部署作業」→ 類型選「網頁應用程式」：
 *    - 執行身分：「我」
 *    - 誰可以存取：「任何人」（放心，請求必須帶你嘅 SECRET_TOKEN 先讀寫到）
 * 6. 複製「網頁應用程式網址」（結尾係 /exec），貼入 Dashboard 右上角「⚙ 同步設定」就完成！
 */

var SECRET_TOKEN = "CHANGE_ME_TO_YOUR_SECRET"; // ← 改成你自己嘅密鑰
var TZ = "Asia/Hong_Kong";
var SHEET_PROP_KEY = "KENNETH_DASHBOARD_SHEET_ID";

var DEFAULT_TAGS = [
  { name: "CCA", color: "#7fd4ff" },
  { name: "校園電視台", color: "#f472b6" },
  { name: "校慶", color: "#fbbf24" },
  { name: "S5 Maths", color: "#34d399" },
  { name: "M2", color: "#a78bfa" },
  { name: "中六數學", color: "#fb923c" }
];

/**
 * 第一次部署前，先喺編輯器按一次「執行」呢個函式，
 * 俾 Google 彈出授權畫面，並自動喺 Drive 建立資料試算表。
 */
function setupAuth() {
  var cals = CalendarApp.getAllCalendars();
  var ss = getOrCreateSpreadsheet_();
  Logger.log("已連結日曆數目：" + cals.length);
  Logger.log("資料試算表網址：" + ss.getUrl());
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function checkToken_(token) {
  if (!SECRET_TOKEN || SECRET_TOKEN === "CHANGE_ME_TO_YOUR_SECRET") return true;
  return String(token || "") === String(SECRET_TOKEN);
}

function doGet(e) {
  try {
    var params = (e && e.parameter) ? e.parameter : {};
    if (!checkToken_(params.token)) {
      return jsonOut_({ ok: false, error: "密鑰唔正確（SECRET_TOKEN 不符）" });
    }
    var action = params.action || "all";
    if (action === "calendar") {
      return jsonOut_({ ok: true, calendar: fetchCalendarData_() });
    }
    var stored = readTodosAndTags_();
    return jsonOut_({
      ok: true,
      calendar: fetchCalendarData_(),
      todos: stored.todos,
      tags: stored.tags
    });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : "{}";
    var body = JSON.parse(raw);
    if (!checkToken_(body.token)) {
      return jsonOut_({ ok: false, error: "密鑰唔正確（SECRET_TOKEN 不符）" });
    }
    if (body.action === "save_todos") {
      var todos = Array.isArray(body.todos) ? body.todos : [];
      var tags = Array.isArray(body.tags) ? body.tags : DEFAULT_TAGS;
      writeTodosAndTags_(todos, tags);
      return jsonOut_({ ok: true, savedAt: new Date().toISOString() });
    }
    return jsonOut_({ ok: false, error: "未知 action" });
  } catch (err) {
    return jsonOut_({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

/* ---------- Google Calendar：讀取所有「可見」日曆嘅今日 + 聽日 ---------- */
function fetchCalendarData_() {
  var now = new Date();
  var todayStr = Utilities.formatDate(now, TZ, "yyyy-MM-dd");
  var todayStart = new Date(todayStr + "T00:00:00+08:00");
  var tomorrowStart = new Date(todayStart.getTime() + 24 * 60 * 60 * 1000);
  var dayAfterStart = new Date(todayStart.getTime() + 48 * 60 * 60 * 1000);
  var tomorrowStr = Utilities.formatDate(tomorrowStart, TZ, "yyyy-MM-dd");

  var calendars = CalendarApp.getAllCalendars();
  var todayEvents = [];
  var tomorrowEvents = [];

  for (var i = 0; i < calendars.length; i++) {
    var cal = calendars[i];
    if (cal.isHidden()) continue;
    var calName = cal.getName();
    var calColor = cal.getColor() || "#7fd4ff";
    var events = [];
    try {
      events = cal.getEvents(todayStart, dayAfterStart);
    } catch (e) {
      continue;
    }
    for (var j = 0; j < events.length; j++) {
      var ev = events[j];
      var allDay = ev.isAllDayEvent();
      var start = allDay ? ev.getAllDayStartDate() : ev.getStartTime();
      var end = allDay ? ev.getAllDayEndDate() : ev.getEndTime();
      var startMs = start.getTime();
      var endMs = end.getTime();

      var item = {
        title: ev.getTitle() || "（無標題）",
        allDay: allDay,
        startIso: start.toISOString(),
        endIso: end.toISOString(),
        startHm: allDay ? "" : Utilities.formatDate(start, TZ, "HH:mm"),
        endHm: allDay ? "" : Utilities.formatDate(end, TZ, "HH:mm"),
        location: ev.getLocation() || "",
        calendarName: calName,
        color: calColor
      };

      if (startMs < tomorrowStart.getTime() && endMs > todayStart.getTime()) {
        todayEvents.push(item);
      }
      if (startMs < dayAfterStart.getTime() && endMs > tomorrowStart.getTime()) {
        tomorrowEvents.push(item);
      }
    }
  }

  var sortFn = function (a, b) {
    if (a.allDay !== b.allDay) return a.allDay ? -1 : 1;
    return a.startIso < b.startIso ? -1 : (a.startIso > b.startIso ? 1 : 0);
  };
  todayEvents.sort(sortFn);
  tomorrowEvents.sort(sortFn);

  return {
    todayDate: todayStr,
    tomorrowDate: tomorrowStr,
    today: todayEvents,
    tomorrow: tomorrowEvents,
    updatedAt: now.toISOString()
  };
}

/* ---------- Google Sheet：儲存 To-Do 同 Tags ---------- */
function getOrCreateSpreadsheet_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty(SHEET_PROP_KEY);
  var ss = null;
  if (id) {
    try { ss = SpreadsheetApp.openById(id); } catch (e) { ss = null; }
  }
  if (!ss) {
    ss = SpreadsheetApp.create("Kenneth Dashboard Data");
    props.setProperty(SHEET_PROP_KEY, ss.getId());
  }
  var todoSheet = ss.getSheetByName("Todos");
  if (!todoSheet) {
    todoSheet = ss.getSheets()[0];
    todoSheet.setName("Todos");
    todoSheet.getRange(1, 1, 1, 7).setValues([["id", "text", "done", "dueDate", "dueTime", "tag", "createdAt"]]);
  }
  var tagSheet = ss.getSheetByName("Tags");
  if (!tagSheet) {
    tagSheet = ss.insertSheet("Tags");
    tagSheet.getRange(1, 1, 1, 2).setValues([["name", "color"]]);
    var rows = DEFAULT_TAGS.map(function (t) { return [t.name, t.color]; });
    tagSheet.getRange(2, 1, rows.length, 2).setValues(rows);
  }
  return ss;
}

function readTodosAndTags_() {
  var ss = getOrCreateSpreadsheet_();
  var todoSheet = ss.getSheetByName("Todos");
  var tagSheet = ss.getSheetByName("Tags");

  var todos = [];
  var lastTodoRow = todoSheet.getLastRow();
  if (lastTodoRow > 1) {
    var vals = todoSheet.getRange(2, 1, lastTodoRow - 1, 7).getValues();
    for (var i = 0; i < vals.length; i++) {
      var r = vals[i];
      if (!r[0] && !r[1]) continue;
      todos.push({
        id: String(r[0]),
        text: String(r[1]),
        done: r[2] === true || String(r[2]).toUpperCase() === "TRUE",
        dueDate: r[3] ? formatSheetDate_(r[3]) : "",
        dueTime: r[4] ? String(r[4]) : "",
        tag: r[5] ? String(r[5]) : "",
        createdAt: Number(r[6]) || 0
      });
    }
  }

  var tags = [];
  var lastTagRow = tagSheet.getLastRow();
  if (lastTagRow > 1) {
    var tvals = tagSheet.getRange(2, 1, lastTagRow - 1, 2).getValues();
    for (var j = 0; j < tvals.length; j++) {
      if (!tvals[j][0]) continue;
      tags.push({
        name: String(tvals[j][0]),
        color: String(tvals[j][1] || "#7fd4ff")
      });
    }
  }
  if (!tags.length) tags = DEFAULT_TAGS;
  return { todos: todos, tags: tags };
}

function formatSheetDate_(val) {
  if (val instanceof Date) {
    return Utilities.formatDate(val, TZ, "yyyy-MM-dd");
  }
  return String(val).trim();
}

function writeTodosAndTags_(todos, tags) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = getOrCreateSpreadsheet_();
    var todoSheet = ss.getSheetByName("Todos");
    todoSheet.clearContents();
    todoSheet.getRange(1, 1, 1, 7).setValues([["id", "text", "done", "dueDate", "dueTime", "tag", "createdAt"]]);
    if (todos.length) {
      var todoRows = todos.map(function (t) {
        return [
          String(t.id || ""),
          String(t.text || ""),
          !!t.done,
          t.dueDate ? "'" + String(t.dueDate) : "",
          t.dueTime ? "'" + String(t.dueTime) : "",
          String(t.tag || ""),
          Number(t.createdAt) || Date.now()
        ];
      });
      todoSheet.getRange(2, 1, todoRows.length, 7).setValues(todoRows);
    }

    var tagSheet = ss.getSheetByName("Tags");
    tagSheet.clearContents();
    tagSheet.getRange(1, 1, 1, 2).setValues([["name", "color"]]);
    if (tags.length) {
      var tagRows = tags.map(function (tg) {
        return [String(tg.name || ""), String(tg.color || "#7fd4ff")];
      });
      tagSheet.getRange(2, 1, tagRows.length, 2).setValues(tagRows);
    }
  } finally {
    lock.releaseLock();
  }
}
