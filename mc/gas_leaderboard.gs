// ============================================================================
// Kenneth Mathsland — 統一雲端後端 Google Apps Script (完整最新版)
// 涵蓋：DSE MC 單科分榜、登入與頁面停留紀錄、教師後台總覽、
//       數學家大亂鬥（跨裝置卡庫、全班道館、全校世界王共鬥、🌐 跨裝置即時 1v1 對戰房）
// ----------------------------------------------------------------------------
// 更新部署步驟：
// 1. 打開你的 Google Sheet → 擴充功能 → Apps Script
// 2. 全選刪除舊程式碼，貼上本檔全部內容並按 Ctrl+S 儲存
// 3. 右上角「部署」→「管理部署作業」→ 點右上角鉛筆圖示編輯
//    - 版本選「建立新版本」→ 按「部署」（網址完全不變！）
// ============================================================================

function jsonOut(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function cleanText(val, maxLen) {
  return String(val || "").replace(/<[^>]*>/g, "").replace(/[<>]/g, "").trim().slice(0, maxLen || 40);
}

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

function getOrCreateLoginSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("LoginLogs");
  if (!sheet) {
    sheet = ss.insertSheet("LoginLogs");
    sheet.appendRow(["ServerTime", "LoginAt", "Role", "Name", "Email", "UserAgent"]);
  }
  return sheet;
}

function getOrCreateRaidSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("ArenaRaid");
  if (!sh) {
    sh = ss.insertSheet("ArenaRaid");
    sh.appendRow(["BossId", "Name", "MaxHP", "CurrentHP", "Element", "Topics", "ATK", "Active", "UpdatedAt"]);
    sh.appendRow(["boss_1", "微積分巨龍 · 期考終極魔王", 3000, 3000, "calc", "ALL", 46, true, new Date()]);
  }
  return sh;
}

function doGet(e) {
  var action = (e && e.parameter && e.parameter.action) ? String(e.parameter.action) : "";

  // 0) 🌐 跨裝置即時 1v1 對戰房：超高速輪詢 (CacheService ~150ms)
  if (action === "room_poll") {
    var code = String((e && e.parameter && e.parameter.code) || "").replace(/[^0-9A-Z]/gi, "").slice(0, 8);
    if (!code) return jsonOut({ ok: false, error: "missing code" });
    var raw = CacheService.getScriptCache().get("ROOM_" + code);
    if (!raw) return jsonOut({ ok: true, room: null });
    try {
      return jsonOut({ ok: true, room: JSON.parse(raw) });
    } catch (err) {
      return jsonOut({ ok: false, error: String(err) });
    }
  }

  // 0B) 🏟️ 課堂即時 MC 大對決：超高速輪詢 (CacheService ~150ms)
  if (action === "class_poll") {
    var cCode = String((e && e.parameter && e.parameter.code) || "").replace(/[^0-9A-Z]/gi, "").slice(0, 8);
    if (!cCode) return jsonOut({ ok: false, error: "missing code" });
    var cRaw = CacheService.getScriptCache().get("CLASS_" + cCode);
    if (!cRaw) return jsonOut({ ok: true, room: null });
    try {
      return jsonOut({ ok: true, room: JSON.parse(cRaw) });
    } catch (err) {
      return jsonOut({ ok: false, error: String(err) });
    }
  }

  // 1) 數學家大亂鬥：讀取個人跨裝置雲端卡庫
  if (action === "arena_load") {
    var targetEmail = String((e && e.parameter && e.parameter.email) || "").toLowerCase();
    var shLoad = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("ArenaGyms");
    var foundSave = null;
    if (shLoad && targetEmail) {
      var lVals = shLoad.getDataRange().getValues();
      for (var m = 1; m < lVals.length; m++) {
        if (String(lVals[m][0]).toLowerCase() === targetEmail && lVals[m][7]) {
          try { foundSave = JSON.parse(lVals[m][7]); } catch (err) {}
          break;
        }
      }
    }
    return jsonOut({ ok: true, save: foundSave });
  }

  // 2) 數學家大亂鬥：讀取全班同學道館陣容
  if (action === "arena_gyms") {
    var ssGym = SpreadsheetApp.getActiveSpreadsheet();
    var shGym = ssGym.getSheetByName("ArenaGyms");
    var gyms = [];
    if (shGym) {
      var gVals = shGym.getDataRange().getValues();
      for (var g = 1; g < gVals.length; g++) {
        if (!gVals[g][0]) continue;
        try {
          gyms.push({
            email: String(gVals[g][0]),
            name: String(gVals[g][1] || "無名挑戰者"),
            cls: String(gVals[g][2] || ""),
            team: JSON.parse(gVals[g][3] || "[]"),
            wins: Number(gVals[g][4]) || 0,
            losses: Number(gVals[g][5]) || 0
          });
        } catch (err) {}
      }
    }
    return jsonOut({ ok: true, gyms: gyms });
  }

  // 3) 數學家大亂鬥：讀取全校共鬥世界王狀態與傷害排行
  if (action === "arena_raid") {
    var ssR = SpreadsheetApp.getActiveSpreadsheet();
    var shRaid = getOrCreateRaidSheet();
    var rVals = shRaid.getDataRange().getValues();
    var row = rVals.length > 1 ? rVals[1] : ["boss_1", "微積分巨龍 · 期考終極魔王", 3000, 3000, "calc", "ALL", 46, true];
    var boss = {
      bossId: String(row[0] || "boss_1"),
      name: String(row[1] || "微積分巨龍 · 期考終極魔王"),
      maxHp: Number(row[2]) || 3000,
      hp: Math.max(0, Number(row[3]) || 0),
      el: String(row[4] || "calc"),
      topics: String(row[5] || "ALL"),
      atk: Number(row[6]) || 46,
      active: row[7] !== false && String(row[7]).toLowerCase() !== "false"
    };
    var rankingMap = {};
    var shHits = ssR.getSheetByName("ArenaRaidHits");
    if (shHits) {
      var hVals = shHits.getDataRange().getValues();
      for (var h = 1; h < hVals.length; h++) {
        if (String(hVals[h][1]) !== boss.bossId) continue;
        var em = String(hVals[h][2] || "").toLowerCase() || String(hVals[h][3] || "");
        if (!rankingMap[em]) {
          rankingMap[em] = { email: String(hVals[h][2] || ""), name: String(hVals[h][3] || "無名勇士"), cls: String(hVals[h][4] || ""), damage: 0, hits: 0 };
        }
        rankingMap[em].damage += Number(hVals[h][5]) || 0;
        rankingMap[em].hits++;
      }
    }
    var ranking = Object.keys(rankingMap).map(function (k) { return rankingMap[k]; });
    ranking.sort(function (a, b) { return b.damage - a.damage; });
    return jsonOut({ ok: true, boss: boss, ranking: ranking.slice(0, 30) });
  }

  // 4) 教師後台總覽：一次讀取 LoginLogs + ActivityLogs + Arena + 所有 MC 課題成績分頁
  if (action === "admin_summary") {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var logSheet = getOrCreateLoginSheet();
    var logValues = logSheet.getDataRange().getValues();
    var logs = [];
    for (var j = logValues.length - 1; j >= 1 && logs.length < 500; j--) {
      var lr = logValues[j];
      logs.push({
        serverTime: lr[0],
        loginAt: String(lr[1] || ""),
        type: String(lr[2] || ""),
        name: String(lr[3] || ""),
        email: String(lr[4] || ""),
        userAgent: String(lr[5] || "")
      });
    }

    var activities = [];
    var actSheet = ss.getSheetByName("ActivityLogs");
    if (actSheet) {
      var aVals = actSheet.getDataRange().getValues();
      for (var a = aVals.length - 1; a >= 1 && activities.length < 500; a--) {
        var ar = aVals[a];
        activities.push({
          time: ar[0],
          type: String(ar[1] || ""),
          role: String(ar[1] || ""),
          name: String(ar[2] || ""),
          email: String(ar[3] || ""),
          page: String(ar[4] || ""),
          durationSec: Number(ar[5]) || 0
        });
      }
    }

    var arenaGyms = [];
    var shG = ss.getSheetByName("ArenaGyms");
    if (shG) {
      var gv = shG.getDataRange().getValues();
      for (var gi = 1; gi < gv.length; gi++) {
        if (!gv[gi][0]) continue;
        var hasUR = false;
        var cardCount = 0;
        try {
          var sv = JSON.parse(gv[gi][7] || "{}");
          if (sv && sv.cards) {
            cardCount = Object.keys(sv.cards).length;
            hasUR = Boolean(sv.cards.kenneth_chan);
          }
        } catch (err) {}
        arenaGyms.push({
          email: String(gv[gi][0]),
          name: String(gv[gi][1] || ""),
          cls: String(gv[gi][2] || ""),
          teamJson: String(gv[gi][3] || "[]"),
          wins: Number(gv[gi][4]) || 0,
          losses: Number(gv[gi][5]) || 0,
          updatedAt: gv[gi][6],
          hasUR: hasUR,
          cardCount: cardCount
        });
      }
    }

    var arenaBattles = [];
    var shB = ss.getSheetByName("ArenaBattles");
    if (shB) {
      var bv = shB.getDataRange().getValues();
      for (var bi = bv.length - 1; bi >= 1 && arenaBattles.length < 200; bi--) {
        arenaBattles.push({
          time: bv[bi][0],
          winnerEmail: String(bv[bi][1] || ""),
          winnerName: String(bv[bi][2] || ""),
          loserName: String(bv[bi][3] || ""),
          stolenHero: String(bv[bi][4] || "")
        });
      }
    }

    var scores = [];
    var skipSheets = { LoginLogs: 1, ActivityLogs: 1, ArenaGyms: 1, ArenaBattles: 1, ArenaRaid: 1, ArenaRaidHits: 1 };
    var sheets = ss.getSheets();
    for (var s = 0; s < sheets.length; s++) {
      var sh = sheets[s];
      var sName = sh.getName();
      if (skipSheets[sName]) continue;
      var vals = sh.getDataRange().getValues();
      for (var r = vals.length - 1; r >= 1; r--) {
        var row2 = vals[r];
        if (!row2[1]) continue;
        scores.push({
          topic: sName,
          time: row2[0],
          name: String(row2[1]),
          cls: String(row2[2] || ""),
          score: Number(row2[3]) || 0,
          acc: Number(row2[4]) || 0,
          grade: String(row2[5] || ""),
          mode: String(row2[6] || ""),
          seed: String(row2[7] || "")
        });
      }
    }

    return jsonOut({ ok: true, logs: logs, activities: activities, scores: scores, arenaGyms: arenaGyms, arenaBattles: arenaBattles });
  }

  // 5) 單科 Top 10 排行榜
  var topic = (e && e.parameter && e.parameter.topic) ? e.parameter.topic : "all";
  var sheet = getOrCreateTopicSheet(topic);
  var values = sheet.getDataRange().getValues();
  var rows = [];
  for (var i = 1; i < values.length; i++) {
    var r2 = values[i];
    if (!r2[1]) continue;
    rows.push({
      name: String(r2[1]),
      cls: String(r2[2] || ""),
      score: Number(r2[3]) || 0,
      acc: Number(r2[4]) || 0,
      grade: String(r2[5] || ""),
      mode: String(r2[6] || ""),
      seed: String(r2[7] || "")
    });
  }
  rows.sort(function (a, b) { return b.score - a.score; });
  return jsonOut(rows.slice(0, 10));
}

function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // 🌐 分流 0A：跨裝置即時 1v1 — 建立對戰房間
    if (data.action === "room_create") {
      var code = String(data.code || Math.floor(1000 + Math.random() * 9000)).replace(/[^0-9A-Z]/gi, "").slice(0, 8);
      var room = {
        code: code,
        status: "waiting",
        turn: "p1",
        seq: 1,
        weather: String(data.weather || "alg_sun"),
        weatherTurns: 3,
        p1: data.p1,
        p2: null,
        lastEvent: null,
        winner: null,
        updatedAt: Date.now()
      };
      CacheService.getScriptCache().put("ROOM_" + code, JSON.stringify(room), 21600);
      return jsonOut({ ok: true, room: room });
    }

    // 🌐 分流 0B：跨裝置即時 1v1 — 加入對戰房間
    if (data.action === "room_join") {
      var lock = LockService.getScriptLock();
      lock.waitLock(5000);
      try {
        var jCode = String(data.code || "").replace(/[^0-9A-Z]/gi, "").slice(0, 8);
        var cache = CacheService.getScriptCache();
        var rawRoom = cache.get("ROOM_" + jCode);
        if (!rawRoom) return jsonOut({ ok: false, error: "找不到該房間號碼，請確認房主已開房！" });
        var rObj = JSON.parse(rawRoom);
        if (rObj.status !== "waiting" && (!rObj.p2 || String(rObj.p2.email).toLowerCase() !== String(data.p2.email || "").toLowerCase())) {
          return jsonOut({ ok: false, error: "此房間已滿人或已開戰！" });
        }
        rObj.p2 = data.p2;
        rObj.status = "playing";
        rObj.seq = (rObj.seq || 1) + 1;
        rObj.updatedAt = Date.now();
        cache.put("ROOM_" + jCode, JSON.stringify(rObj), 21600);
        return jsonOut({ ok: true, room: rObj });
      } finally {
        lock.releaseLock();
      }
    }

    // 🌐 分流 0C：跨裝置即時 1v1 — 同步出招／換人／勝負結果
    if (data.action === "room_update") {
      var uCode = String(data.code || "").replace(/[^0-9A-Z]/gi, "").slice(0, 8);
      var uCache = CacheService.getScriptCache();
      var uRaw = uCache.get("ROOM_" + uCode);
      if (!uRaw) return jsonOut({ ok: false, error: "房間已過期" });
      var cur = JSON.parse(uRaw);
      var st = data.state || {};
      if (st.p1) cur.p1 = st.p1;
      if (st.p2) cur.p2 = st.p2;
      if (st.turn) cur.turn = st.turn;
      if (st.weather) cur.weather = st.weather;
      if (typeof st.weatherTurns === "number") cur.weatherTurns = st.weatherTurns;
      if (st.lastEvent) cur.lastEvent = st.lastEvent;
      if (st.winner) cur.winner = st.winner;
      if (st.status) cur.status = st.status;
      cur.seq = (cur.seq || 1) + 1;
      cur.updatedAt = Date.now();
      uCache.put("ROOM_" + uCode, JSON.stringify(cur), 21600);
      return jsonOut({ ok: true, room: cur });
    }

    // 🏟️ 分流 0D：課堂即時 MC 大對決 — 老師建立課堂房間
    if (data.action === "class_create") {
      var cc = String(data.code || Math.floor(1000 + Math.random() * 9000)).replace(/[^0-9A-Z]/gi, "").slice(0, 8);
      var cRoom = {
        code: cc,
        mode: String(data.mode || "kahoot"),
        status: "lobby",
        qIds: Array.isArray(data.qIds) ? data.qIds : [],
        qIdx: 0,
        qStartAt: 0,
        timeLimit: Number(data.timeLimit) || 45,
        lang: String(data.lang || "zh"),
        title: String(data.title || "課堂即時 MC 大對決").slice(0, 60),
        players: {},
        answers: {},
        updatedAt: Date.now()
      };
      CacheService.getScriptCache().put("CLASS_" + cc, JSON.stringify(cRoom), 21600);
      return jsonOut({ ok: true, room: cRoom });
    }

    // 🏟️ 分流 0E：課堂即時 MC 大對決 — 學生輸入特別碼加入教室
    if (data.action === "class_join") {
      var cLock = LockService.getScriptLock();
      cLock.waitLock(5000);
      try {
        var jc = String(data.code || "").replace(/[^0-9A-Z]/gi, "").slice(0, 8);
        var cCache = CacheService.getScriptCache();
        var rawC = cCache.get("CLASS_" + jc);
        if (!rawC) return jsonOut({ ok: false, error: "找不到此課堂特別碼，請向老師確認！" });
        var cr = JSON.parse(rawC);
        var pid = String(data.email || data.name || ("p_" + Date.now())).toLowerCase().slice(0, 60);
        if (!cr.players[pid]) {
          cr.players[pid] = {
            name: String(data.name || "同學").slice(0, 24),
            rank: String(data.rank || ""),
            score: 0,
            streak: 0,
            correct: 0,
            answered: 0,
            lastQIdx: -1
          };
        }
        cr.updatedAt = Date.now();
        cCache.put("CLASS_" + jc, JSON.stringify(cr), 21600);
        return jsonOut({ ok: true, room: cr, pid: pid });
      } finally {
        cLock.releaseLock();
      }
    }

    // 🏟️ 分流 0F：課堂即時 MC 大對決 — 老師切換題目／揭曉／結束
    if (data.action === "class_host_step") {
      var hLock = LockService.getScriptLock();
      hLock.waitLock(5000);
      try {
        var hc = String(data.code || "").replace(/[^0-9A-Z]/gi, "").slice(0, 8);
        var hCache = CacheService.getScriptCache();
        var rawH = hCache.get("CLASS_" + hc);
        if (!rawH) return jsonOut({ ok: false, error: "課堂房間已過期" });
        var hr = JSON.parse(rawH);
        if (data.status) hr.status = String(data.status);
        if (typeof data.qIdx === "number") hr.qIdx = data.qIdx;
        if (data.resetTimer) hr.qStartAt = Date.now();
        hr.updatedAt = Date.now();
        hCache.put("CLASS_" + hc, JSON.stringify(hr), 21600);
        return jsonOut({ ok: true, room: hr });
      } finally {
        hLock.releaseLock();
      }
    }

    // 🏟️ 分流 0G：課堂即時 MC 大對決 — 學生提交答案（即時統計柱狀圖＋計分）
    if (data.action === "class_answer") {
      var aLock = LockService.getScriptLock();
      aLock.waitLock(5000);
      try {
        var ac = String(data.code || "").replace(/[^0-9A-Z]/gi, "").slice(0, 8);
        var aCache = CacheService.getScriptCache();
        var rawA = aCache.get("CLASS_" + ac);
        if (!rawA) return jsonOut({ ok: false, error: "課堂房間已過期" });
        var ar = JSON.parse(rawA);
        var apid = String(data.pid || data.email || data.name || "anon").toLowerCase().slice(0, 60);
        if (!ar.players[apid]) {
          ar.players[apid] = { name: String(data.name || "同學").slice(0, 24), rank: String(data.rank || ""), score: 0, streak: 0, correct: 0, answered: 0, lastQIdx: -1 };
        }
        var pl = ar.players[apid];
        var qi = Number(data.qIdx) || 0;
        var qKey = String(qi);
        if (pl.lastQIdx < qi || ar.mode === "race") {
          pl.lastQIdx = qi;
          pl.answered = (pl.answered || 0) + 1;
          if (data.isCorrect) {
            pl.correct = (pl.correct || 0) + 1;
            pl.streak = (pl.streak || 0) + 1;
            pl.score = (pl.score || 0) + Math.max(0, Math.round(Number(data.pts) || 100));
          } else {
            pl.streak = 0;
          }
          if (!ar.answers[qKey]) ar.answers[qKey] = { "0": 0, "1": 0, "2": 0, "3": 0, ok: 0, total: 0 };
          var ch = String(data.choice);
          if (ar.answers[qKey][ch] !== undefined) ar.answers[qKey][ch]++;
          ar.answers[qKey].total++;
          if (data.isCorrect) ar.answers[qKey].ok++;
        }
        ar.updatedAt = Date.now();
        aCache.put("CLASS_" + ac, JSON.stringify(ar), 21600);
        return jsonOut({ ok: true, room: ar });
      } finally {
        aLock.releaseLock();
      }
    }

    // 分流 1：樂園登入紀錄
    if (data.action === "login_log") {
      var logSheet = getOrCreateLoginSheet();
      logSheet.appendRow([
        new Date(),
        String(data.loginAt || new Date().toISOString()).slice(0, 40),
        String(data.type || "visitor").slice(0, 16),
        String(data.name || "").slice(0, 40),
        String(data.email || "").slice(0, 80),
        String(data.userAgent || "").slice(0, 200)
      ]);
      return jsonOut({ ok: true });
    }

    // 分流 1B：學生頁面瀏覽與停留時間紀錄（同時相容 activity_log 與 page_activity）
    if (data.action === "activity_log" || data.action === "page_activity") {
      var actSheet = ss.getSheetByName("ActivityLogs") || ss.insertSheet("ActivityLogs");
      if (actSheet.getLastRow() === 0) {
        actSheet.appendRow(["ServerTime", "Role", "Name", "Email", "Page", "DurationSec"]);
      }
      actSheet.appendRow([
        new Date(),
        String(data.type || data.role || "visitor").slice(0, 16),
        String(data.name || "").slice(0, 40),
        String(data.email || "").slice(0, 80),
        String(data.page || "").slice(0, 80),
        Math.max(1, Math.round(Number(data.durationSec) || 0))
      ]);
      return jsonOut({ ok: true });
    }

    // 分流 2：數學家大亂鬥 — 同步同學 3v3 戰隊與跨裝置卡庫 (SaveJSON)
    if (data.action === "arena_sync") {
      var shGym = ss.getSheetByName("ArenaGyms") || ss.insertSheet("ArenaGyms");
      if (shGym.getLastRow() === 0) {
        shGym.appendRow(["Email", "Name", "Class", "TeamJSON", "Wins", "Losses", "UpdatedAt", "SaveJSON"]);
      } else if (!shGym.getRange(1, 8).getValue()) {
        shGym.getRange(1, 8).setValue("SaveJSON");
      }
      var gVals = shGym.getDataRange().getValues();
      var rowIdx = -1;
      var targetEmail = String(data.email || "").toLowerCase();
      for (var k = 1; k < gVals.length; k++) {
        if (String(gVals[k][0]).toLowerCase() === targetEmail) {
          rowIdx = k + 1;
          break;
        }
      }
      var rowData = [
        cleanText(data.email, 80),
        cleanText(data.name || "無名勇士", 30) || "無名勇士",
        cleanText(data.cls, 12),
        JSON.stringify(data.team || []),
        Math.max(0, Math.round(Number(data.wins) || 0)),
        Math.max(0, Math.round(Number(data.losses) || 0)),
        new Date(),
        String(data.saveJson || "")
      ];
      if (rowIdx > 0) shGym.getRange(rowIdx, 1, 1, 8).setValues([rowData]);
      else shGym.appendRow(rowData);
      return jsonOut({ ok: true });
    }

    // 分流 3：數學家大亂鬥 — 記錄對戰與奪卡戰報
    if (data.action === "arena_battle") {
      var shBat = ss.getSheetByName("ArenaBattles") || ss.insertSheet("ArenaBattles");
      if (shBat.getLastRow() === 0) {
        shBat.appendRow(["Time", "WinnerEmail", "WinnerName", "LoserName", "StolenHero"]);
      }
      shBat.appendRow([
        new Date(),
        cleanText(data.winnerEmail, 80),
        cleanText(data.winnerName, 30),
        cleanText(data.loserName, 40),
        cleanText(data.stolenHero, 30)
      ]);
      return jsonOut({ ok: true });
    }

    // 分流 3B：全校世界王共鬥 — 記錄傷害並扣減全校共鬥血量
    if (data.action === "arena_raid_hit") {
      var shRaid = getOrCreateRaidSheet();
      var dmg = Math.max(0, Math.round(Number(data.damage) || 0));
      var curHp = Number(shRaid.getRange(2, 4).getValue()) || 0;
      shRaid.getRange(2, 4).setValue(Math.max(0, curHp - dmg));
      shRaid.getRange(2, 9).setValue(new Date());

      var shHits = ss.getSheetByName("ArenaRaidHits") || ss.insertSheet("ArenaRaidHits");
      if (shHits.getLastRow() === 0) {
        shHits.appendRow(["Time", "BossId", "Email", "Name", "Class", "Damage"]);
      }
      shHits.appendRow([
        new Date(),
        String(data.bossId || "boss_1").slice(0, 24),
        String(data.email || "").slice(0, 80),
        String(data.name || "無名勇士").slice(0, 30),
        String(data.cls || "").slice(0, 12),
        dmg
      ]);
      return jsonOut({ ok: true });
    }

    // 分流 3C：教師後台設定／重置世界王
    if (data.action === "arena_raid_config") {
      var shRc = getOrCreateRaidSheet();
      var maxHp = Math.max(200, Math.round(Number(data.maxHp) || 3000));
      shRc.getRange(2, 1, 1, 9).setValues([[
        String(data.bossId || ("boss_" + Date.now())).slice(0, 24),
        String(data.name || "微積分巨龍 · 期考終極魔王").slice(0, 40),
        maxHp,
        maxHp,
        String(data.el || "calc").slice(0, 10),
        String(data.topics || "ALL").slice(0, 120),
        Math.max(15, Math.round(Number(data.atk) || 46)),
        data.active !== false,
        new Date()
      ]]);
      return jsonOut({ ok: true });
    }

    // 分流 4：DSE MC 單科新成績
    var topic = data.topic || "all";
    var sheet = getOrCreateTopicSheet(topic);
    sheet.appendRow([
      new Date(),
      String(data.name || "無名勇士").slice(0, 20),
      String(data.cls || "").slice(0, 10),
      Math.max(0, Number(data.score) || 0),
      Math.max(0, Math.min(100, Number(data.acc) || 0)),
      String(data.grade || "").slice(0, 8),
      String(data.mode || "").slice(0, 16),
      String(data.seed || "").slice(0, 20)
    ]);
    return jsonOut({ ok: true });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}
