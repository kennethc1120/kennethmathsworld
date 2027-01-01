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

// ==================== 🔒 伺服器端管理員授權與私隱遮罩 ====================
var EXPECTED_GOOGLE_CLIENT_ID = "446094708483-eu5l2v8bjl5djvpcqnmotori6ob6or1p.apps.googleusercontent.com";
var ADMIN_EMAIL_WHITELIST = { "khchan@tcss.edu.hk": 1 };

function simpleTokenHash(str) {
  var h = 2166136261;
  var s = String(str || "");
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = (h + (h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24)) >>> 0;
  }
  return "t" + h.toString(16);
}

// 精簡 User-Agent 為裝置類別，避免於後台暴露完整瀏覽器指紋
function summarizeUserAgent(ua) {
  var s = String(ua || "");
  if (!s) return "-";
  var os = /iPad/i.test(s) ? "iPad" : (/iPhone|iPod/i.test(s) ? "iOS" : (/Android/i.test(s) ? "Android" : (/Windows/i.test(s) ? "Windows" : (/Macintosh|Mac OS/i.test(s) ? "macOS" : (/CrOS/i.test(s) ? "ChromeOS" : "Other")))));
  var br = /Edg\//i.test(s) ? "Edge" : (/Chrome\//i.test(s) && !/Chromium/i.test(s) ? "Chrome" : (/Safari\//i.test(s) && !/Chrome/i.test(s) ? "Safari" : (/Firefox\//i.test(s) ? "Firefox" : "Browser")));
  return os + " / " + br;
}

function logAdminAudit(ss, actor, desc) {
  try {
    var sh = ss.getSheetByName("ActivityLogs") || ss.insertSheet("ActivityLogs");
    if (sh.getLastRow() === 0) {
      sh.appendRow(["ServerTime", "Role", "Name", "Email", "Page", "DurationSec"]);
    }
    sh.appendRow([new Date(), "admin", cleanText(actor, 40), cleanText(actor, 80), "🔒 " + cleanText(desc, 140), 1]);
  } catch (err) {}
}

// 💡 首次啟用 Google 憑證驗證時，請在 Apps Script 編輯器上方下拉選單選本函式並按一次「▶ 執行」以授權 UrlFetchApp：
function authorizeExternalFetch() {
  var res = UrlFetchApp.fetch("https://oauth2.googleapis.com/tokeninfo?id_token=ping", { muteHttpExceptions: true });
  Logger.log("UrlFetchApp 授權成功！HTTP=" + res.getResponseCode());
}

function verifyAdminRequest(idToken, adminKey, ss) {
  var reason = "missing_credentials";
  try {
    var props = PropertiesService.getScriptProperties();
    var secret = String(props.getProperty("ADMIN_SECRET") || "").trim();
    var givenKey = String(adminKey || "").trim();
    if (givenKey) {
      if (!secret) reason = "admin_secret_not_set";
      else if (secret.length >= 4 && givenKey === secret) return { ok: true, actor: "admin_secret" };
      else reason = "admin_secret_mismatch";
    }
  } catch (err) {}

  var tok = String(idToken || "").trim();
  if (tok && tok.split(".").length === 3) {
    var cache = CacheService.getScriptCache();
    var cKey = "ADM_TOK_" + simpleTokenHash(tok);
    var cached = cache.get(cKey);
    if (cached && ADMIN_EMAIL_WHITELIST[cached] === 1) {
      return { ok: true, actor: cached };
    }
    try {
      var res = UrlFetchApp.fetch("https://oauth2.googleapis.com/tokeninfo?id_token=" + encodeURIComponent(tok), { muteHttpExceptions: true });
      if (res.getResponseCode() === 200) {
        var info = JSON.parse(res.getContentText() || "{}");
        var email = String(info.email || "").trim().toLowerCase();
        var verified = info.email_verified === true || String(info.email_verified) === "true";
        var expMs = Number(info.exp) * 1000;
        if (info.aud !== EXPECTED_GOOGLE_CLIENT_ID) {
          reason = "token_aud_mismatch";
        } else if (!verified) {
          reason = "email_unverified";
        } else if (expMs <= Date.now()) {
          reason = "token_expired";
        } else if (ADMIN_EMAIL_WHITELIST[email] !== 1) {
          reason = "not_admin_email";
        } else {
          cache.put(cKey, email, 240);
          return { ok: true, actor: email };
        }
      } else {
        reason = "token_rejected_by_google";
      }
    } catch (err) {
      reason = /permission|authorize|UrlFetchApp/i.test(String(err)) ? "urlfetch_permission_needed" : "urlfetch_error";
    }
  }

  // 節流紀錄未授權嘗試（每分鐘最多記 1 筆，避免刷爆紀錄表）
  try {
    var alertCache = CacheService.getScriptCache();
    if (!alertCache.get("ADM_FAIL_LOG")) {
      alertCache.put("ADM_FAIL_LOG", "1", 60);
      if (ss) logAdminAudit(ss, "unknown", "攔截未授權管理請求(" + reason + ")");
    }
  } catch (err) {}
  return { ok: false, error: "unauthorized_admin", reason: reason };
}

function buildAdminSummary(ss) {
  var logSheet = getOrCreateLoginSheet();
  var logValues = logSheet.getDataRange().getValues();
  var totalLogins = Math.max(0, logValues.length - 1);
  var totalTcssLogins = 0;
  for (var tl = 1; tl < logValues.length; tl++) {
    if (cleanText(logValues[tl][2], 16) === "tcss") totalTcssLogins++;
  }
  var logs = [];
  for (var j = logValues.length - 1; j >= 1 && logs.length < 500; j--) {
    var lr = logValues[j];
    logs.push({
      serverTime: lr[0],
      loginAt: String(lr[1] || ""),
      type: cleanText(lr[2], 16),
      name: cleanText(lr[3], 40),
      email: cleanText(lr[4], 80),
      userAgent: summarizeUserAgent(lr[5])
    });
  }

  var activities = [];
  var totalActivities = 0;
  var activityByPageMap = {};
  var actSheet = ss.getSheetByName("ActivityLogs");
  if (actSheet) {
    var aVals = actSheet.getDataRange().getValues();
    totalActivities = Math.max(0, aVals.length - 1);
    for (var ap = 1; ap < aVals.length; ap++) {
      var pg = cleanText(aVals[ap][4], 120) || "未知頁面";
      if (!activityByPageMap[pg]) activityByPageMap[pg] = { page: pg, visits: 0, totalSec: 0 };
      activityByPageMap[pg].visits++;
      activityByPageMap[pg].totalSec += Number(aVals[ap][5]) || 0;
    }
    for (var a = aVals.length - 1; a >= 1 && activities.length < 500; a--) {
      var ar = aVals[a];
      activities.push({
        time: ar[0],
        type: cleanText(ar[1], 16),
        role: cleanText(ar[1], 16),
        name: cleanText(ar[2], 40),
        email: cleanText(ar[3], 80),
        page: cleanText(ar[4], 120),
        durationSec: Number(ar[5]) || 0
      });
    }
  }
  var activityByPage = Object.keys(activityByPageMap).map(function (k) { return activityByPageMap[k]; })
    .sort(function (a, b) { return b.totalSec - a.totalSec; });

  var arenaGyms = [];
  var shG = ss.getSheetByName("ArenaGyms");
  if (shG) {
    var gv = shG.getDataRange().getValues();
    for (var gi = 1; gi < gv.length; gi++) {
      if (!gv[gi][0]) continue;
      var cardCount = 0;
      var totalCopies = 0;
      var tickets = 0;
      var coins = 0;
      var urList = [];
      var cardsDetail = [];
      var parsedSv = null;
      try {
        var sv = JSON.parse(gv[gi][7] || "{}");
        parsedSv = sv;
        tickets = Number(sv && sv.tickets) || 0;
        coins = Number(sv && sv.coins) || 0;
        if (sv && sv.cards) {
          var cKeys = Object.keys(sv.cards);
          cardCount = cKeys.length;
          for (var ci = 0; ci < cKeys.length; ci++) {
            var cid = cKeys[ci];
            var cObj = sv.cards[cid] || {};
            var cCnt = Math.max(1, Number(cObj.count) || 1);
            var cStars = Math.max(1, Number(cObj.stars) || 1);
            totalCopies += cCnt;
            if (WEREWOLF_UR_IDS[cid]) urList.push(cid);
            cardsDetail.push({ id: cid, stars: cStars, count: cCnt, mega: Boolean(cObj.mega) });
          }
        }
      } catch (err) {}
      var gNameRaw = String(gv[gi][1] || "");
      var gWins = Number(gv[gi][4]) || 0;
      var gLosses = Number(gv[gi][5]) || 0;
      var gCls = extractClassFromName(gNameRaw, gv[gi][2]);
      var anomalyReason = detectArenaAnomaly(parsedSv, gWins, gLosses, gNameRaw);
      arenaGyms.push({
        email: cleanText(gv[gi][0], 80),
        name: cleanText(gNameRaw, 40),
        cls: gCls,
        teamJson: String(gv[gi][3] || "[]"),
        wins: gWins,
        losses: gLosses,
        updatedAt: gv[gi][6],
        hasUR: urList.length > 0,
        urList: urList,
        cardCount: cardCount,
        totalCopies: totalCopies,
        tickets: tickets,
        coins: coins,
        cardsDetail: cardsDetail,
        anomalyReason: anomalyReason
      });
    }
  }

  var arenaBattles = [];
  var totalBattles = 0;
  var shB = ss.getSheetByName("ArenaBattles");
  if (shB) {
    var bv = shB.getDataRange().getValues();
    totalBattles = Math.max(0, bv.length - 1);
    for (var bi = bv.length - 1; bi >= 1 && arenaBattles.length < 200; bi--) {
      arenaBattles.push({
        time: bv[bi][0],
        winnerEmail: cleanText(bv[bi][1], 80),
        winnerName: cleanText(bv[bi][2], 40),
        loserName: cleanText(bv[bi][3], 40),
        stolenHero: cleanText(bv[bi][4], 40)
      });
    }
  }

  var wolfAdminInfo = ensureTodayWerewolf(ss, false);
  var werewolfAdmin = {
    cycleDate: wolfAdminInfo.cycleDate,
    today: wolfAdminInfo.today ? {
      cycleDate: wolfAdminInfo.today.cycleDate,
      wolfEmail: wolfAdminInfo.today.wolfEmail,
      wolfName: wolfAdminInfo.today.wolfName,
      wolfCls: wolfAdminInfo.today.wolfCls,
      roles: wolfAdminInfo.today.roles,
      enabled: wolfAdminInfo.today.enabled,
      steals: wolfAdminInfo.today.steals,
      maxSteals: WEREWOLF_MAX_STEALS,
      updatedAt: wolfAdminInfo.today.updatedAt
    } : null,
    prev: wolfAdminInfo.prev ? buildPrevReveal(wolfAdminInfo.prev) : null
  };

  var scores = [];
  var skipSheets = {
    LoginLogs: 1, ActivityLogs: 1, ArenaGyms: 1, ArenaBattles: 1,
    ArenaRaid: 1, ArenaRaidHits: 1, ArenaWerewolf: 1, AdminAudit: 1,
    DSEQuestSaves: 1, DSEQuestSigns: 1, DSEQuestWorldBoss: 1,
    Math8TypingSaves: 1, Royale: 1, RoyaleScores: 1,
    WorldBoss: 1, trigame: 1, trigameM2: 1, ffs4: 1, ffs4_3d: 1, locus_prelesson: 1
  };
  var sheets = ss.getSheets();
  for (var s = 0; s < sheets.length; s++) {
    var sh = sheets[s];
    var sName = sh.getName();
    if (skipSheets[sName]) continue;
    var vals = sh.getDataRange().getValues();
    for (var r = vals.length - 1; r >= 1; r--) {
      var row2 = vals[r];
      if (!row2[1]) continue;
      var scScore = Number(row2[3]) || 0;
      var scAcc = Number(row2[4]) || 0;
      var scGrade = cleanText(row2[5], 12);
      var scMode = cleanText(row2[6], 20);
      if (scScore === 0 && scAcc === 0 && !scGrade && !scMode) continue;
      var scName = cleanText(row2[1], 40);
      scores.push({
        topic: sName,
        time: row2[0],
        name: scName,
        cls: extractClassFromName(scName, row2[2]),
        score: scScore,
        acc: scAcc,
        grade: scGrade,
        mode: scMode,
        seed: cleanText(row2[7], 24)
      });
    }
  }

  // 🗡️ DSE 討伐戰（Legend of DSE）後台戰報資料
  var dseQuestSaves = [];
  var shDQS = ss.getSheetByName("DSEQuestSaves");
  if (shDQS) {
    var dqv = shDQS.getDataRange().getValues();
    for (var qi = 1; qi < dqv.length; qi++) {
      var qEm = cleanText(dqv[qi][0], 80);
      if (!qEm) continue;
      var qNameRaw = String(dqv[qi][1] || "柏霖");
      var qCls = extractClassFromName(qNameRaw, dqv[qi][2]);
      var qSaveObj = {};
      try { qSaveObj = JSON.parse(String(dqv[qi][10] || "{}")); } catch (e) {}
      var qBadges = Array.isArray(qSaveObj.badges) ? qSaveObj.badges : [];
      var qStats = (qSaveObj.stats && typeof qSaveObj.stats === "object") ? qSaveObj.stats : {};
      var qChests = Array.isArray(qSaveObj.chestsOpened) ? qSaveObj.chestsOpened.length : 0;
      var qTopicStats = (qSaveObj.topicStats && typeof qSaveObj.topicStats === "object") ? qSaveObj.topicStats : {};
      dseQuestSaves.push({
        email: qEm,
        name: cleanText(qNameRaw, 40),
        cls: qCls,
        level: Number(dqv[qi][3]) || 1,
        gold: Number(dqv[qi][4]) || 0,
        badgesCount: Math.max(Number(dqv[qi][5]) || 0, qBadges.length),
        badges: qBadges,
        clearedCitadel: Boolean(qSaveObj.clearedCitadel),
        currentZone: cleanText(qSaveObj.currentZone || "zone1", 16),
        totalScore: Number(dqv[qi][6]) || 0,
        quizCorrect: Number(dqv[qi][7]) || Number(qStats.quizCorrect) || 0,
        quizTotal: Number(dqv[qi][8]) || Number(qStats.quizTotal) || 0,
        kills: Number(qStats.kills) || 0,
        linkTimeHits: Number(qStats.linkTimeHits) || 0,
        chestsCount: qChests,
        topicStats: qTopicStats,
        updatedAt: dqv[qi][9]
      });
    }
    dseQuestSaves.sort(function (a, b) { return b.totalScore - a.totalScore; });
  }

  var dseQuestWorldBoss = { name: "期終考・微積分魔龍 Leviathan", hp: 10000, maxHp: 10000, hits: 0 };
  var shDQWB = ss.getSheetByName("DSEQuestWorldBoss");
  if (shDQWB && shDQWB.getLastRow() >= 2) {
    var wbRow = shDQWB.getRange(2, 1, 1, 4).getValues()[0];
    dseQuestWorldBoss = {
      name: cleanText(wbRow[0] || "期終考・微積分魔龍 Leviathan", 60),
      hp: Math.max(0, Number(wbRow[1]) || 0),
      maxHp: Math.max(500, Number(wbRow[2]) || 10000),
      hits: Math.max(0, Number(wbRow[3]) || 0)
    };
  }

  var dseQuestSigns = [];
  var dseQuestSignsCount = 0;
  var shDQSG = ss.getSheetByName("DSEQuestSigns");
  if (shDQSG && shDQSG.getLastRow() >= 2) {
    var sgVals = shDQSG.getDataRange().getValues();
    dseQuestSignsCount = sgVals.length - 1;
    for (var si = sgVals.length - 1; si >= 1 && dseQuestSigns.length < 20; si--) {
      dseQuestSigns.push({
        time: sgVals[si][0],
        zoneId: cleanText(sgVals[si][1], 16),
        author: cleanText(sgVals[si][2], 40),
        x: Number(sgVals[si][3]) || 0,
        z: Number(sgVals[si][4]) || 0,
        phraseIdx: Number(sgVals[si][5]) || 0
      });
    }
  }

  // ⌨️ 數式除魔特攻隊（數學 8 味）後台戰報資料
  var math8Saves = [];
  var shM8 = ss.getSheetByName("Math8TypingSaves");
  if (shM8 && shM8.getLastRow() >= 2) {
    var m8v = shM8.getDataRange().getValues();
    for (var mi = 1; mi < m8v.length; mi++) {
      var m8Em = cleanText(m8v[mi][0], 80);
      if (!m8Em) continue;
      var m8NameRaw = String(m8v[mi][1] || m8Em);
      var m8Cls = extractClassFromName(m8NameRaw, m8v[mi][2]);
      var m8Obj = {};
      try { m8Obj = JSON.parse(String(m8v[mi][9] || "{}")); } catch (e) {}
      math8Saves.push({
        email: m8Em,
        name: cleanText(m8NameRaw, 40),
        cls: m8Cls,
        bestArcadeScore: Number(m8v[mi][3]) || 0,
        bookletDoneCount: Number(m8v[mi][4]) || 0,
        totalGraze1M: Number(m8v[mi][5]) || 0,
        totalCorrect: Number(m8v[mi][6]) || 0,
        totalAttempts: Number(m8v[mi][7]) || 0,
        updatedAt: m8v[mi][8],
        flavourStats: (m8Obj.flavourStats && typeof m8Obj.flavourStats === "object") ? m8Obj.flavourStats : {}
      });
    }
    math8Saves.sort(function (a, b) { return b.bestArcadeScore - a.bestArcadeScore; });
  }

  // 👾 數學家大亂鬥 — 世界王狀態（供後台直接顯示 HP 與啟用狀態）
  var arenaWorldBoss = null;
  var shRaid = ss.getSheetByName("ArenaRaid");
  if (shRaid && shRaid.getLastRow() >= 2) {
    var rr = shRaid.getRange(2, 1, 1, 9).getValues()[0];
    arenaWorldBoss = {
      bossId: cleanText(rr[0] || "boss_1", 24),
      name: cleanText(rr[1] || "微積分巨龍 · 期考終極魔王", 60),
      maxHp: Math.max(200, Number(rr[2]) || 3000),
      hp: Math.max(0, Number(rr[3]) || 0),
      el: cleanText(rr[4] || "calc", 10),
      topics: cleanText(rr[5] || "ALL", 120),
      atk: Math.max(15, Number(rr[6]) || 46),
      active: rr[7] === true || String(rr[7]).toLowerCase() === "true",
      updatedAt: rr[8]
    };
  }

  return jsonOut({
    ok: true,
    totals: {
      logins: totalLogins,
      tcssLogins: totalTcssLogins,
      activities: totalActivities,
      battles: totalBattles
    },
    activityByPage: activityByPage,
    logs: logs,
    activities: activities,
    scores: scores,
    arenaGyms: arenaGyms,
    arenaBattles: arenaBattles,
    worldBoss: arenaWorldBoss,
    werewolf: werewolfAdmin,
    dseQuest: {
      saves: dseQuestSaves,
      worldBoss: dseQuestWorldBoss,
      signsCount: dseQuestSignsCount,
      signs: dseQuestSigns,
      invite: getDseQuestInviteState()
    },
    math8: {
      saves: math8Saves,
      invite: getMath8InviteState()
    }
  });
}

// 🔑 《數學 8 味》免登入專屬封測邀請碼
function generateMath8InviteCode() {
  var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  var code = "M8";
  for (var i = 0; i < 10; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function getMath8InviteState() {
  var props = PropertiesService.getScriptProperties();
  var code = String(props.getProperty("MATH8_INVITE_CODE") || "").trim().toUpperCase();
  var enabled = props.getProperty("MATH8_INVITE_ENABLED") === "1";
  return {
    code: code,
    enabled: Boolean(code && enabled)
  };
}

// 🔑 《DSE 討伐戰》免登入專屬封測邀請碼（僅存 Script Properties，可隨時重抽／撤銷）
function generateDseQuestInviteCode() {
  var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  var code = "DQ";
  for (var i = 0; i < 10; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

function getDseQuestInviteState() {
  var props = PropertiesService.getScriptProperties();
  var code = String(props.getProperty("DSE_QUEST_INVITE_CODE") || "").trim().toUpperCase();
  var enabled = props.getProperty("DSE_QUEST_INVITE_ENABLED") === "1";
  var unlockAll = props.getProperty("DSE_QUEST_INVITE_UNLOCK_ALL") !== "0";
  return {
    code: code,
    enabled: Boolean(code && enabled),
    unlockAllZones: unlockAll
  };
}

// 從姓名尾端（如 "5D16"、"6A21"）自動解析班別（如 "5D"、"6A"）
function extractClassFromName(name, cls) {
  var c = cleanText(cls, 12);
  if (c) return c;
  var m = String(name || "").match(/\b([1-6][A-E])\d{0,2}\b/i);
  return m ? m[1].toUpperCase() : "";
}

// 嚴格校驗大亂鬥存檔（絕對上限＋增量雙重防線＋空檔攔截）
function detectArenaAnomaly(obj, wins, losses, name) {
  var reasons = [];
  if (/<[^>]*>/.test(String(name || ""))) reasons.push("姓名含HTML標籤");
  if (wins < 0 || losses < 0 || !isFinite(wins) || !isFinite(losses)) reasons.push("負數或異常勝敗");
  if (wins > 2000 || losses > 2000) reasons.push("勝敗場超限(" + wins + "/" + losses + ")");
  if (obj && typeof obj === "object") {
    var tix = Number(obj.tickets);
    var coins = Number(obj.coins);
    if (obj.tickets !== undefined && (!isFinite(tix) || tix < 0 || tix > 80)) {
      reasons.push("召喚券超限(" + obj.tickets + ")");
    }
    if (obj.coins !== undefined && (!isFinite(coins) || coins < 0 || coins > 20000)) {
      reasons.push("數幣超限(" + obj.coins + ")");
    }
    var cards = obj.cards && typeof obj.cards === "object" ? obj.cards : {};
    var totalCopies = 0;
    for (var cid in cards) {
      if (!cards.hasOwnProperty(cid)) continue;
      var ce = cards[cid] || {};
      var cnt = Number(ce.count);
      var st = Number(ce.stars);
      if (!isFinite(cnt) || cnt < 0 || cnt > 50) {
        reasons.push("單卡張數異常(" + cid + ":" + ce.count + ")");
        break;
      }
      if (ce.stars !== undefined && (!isFinite(st) || st < 1 || st > 5)) {
        reasons.push("星數異常(" + cid + ":" + ce.stars + ")");
        break;
      }
      totalCopies += Math.max(1, cnt || 1);
    }
    if (totalCopies > 500) reasons.push("總張數超限(" + totalCopies + ")");
  }
  return reasons.join("、");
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

// ==================== 🐺 每日 07:00 數學狼人殺（2 狼人 + 守衛 + 女巫 + 預言家） ====================
var WEREWOLF_UR_IDS = { kenneth_chan: 1, santa_claus: 1, newyear_baby: 1 };
var WEREWOLF_MAX_STEALS = 0; // 0 = 總搶卡數無上限（但每隻狼人對每名同學最多搶 1 張）
var WEREWOLF_COUNT = 2;
var GUARD_MAX_PROTECT = 2;
var SEER_MAX_CHECKS = 2;
var ROLE_REWARD_COINS = {
  guardBlock: 150,
  witchHeal: 150,
  witchPoisonWolf: 200,
  seerFoundWolf: 150
};

function getWerewolfCycleDate(nowDate) {
  var dt = nowDate ? new Date(nowDate) : new Date();
  var shifted = new Date(dt.getTime() - 7 * 3600000);
  return Utilities.formatDate(shifted, "Asia/Hong_Kong", "yyyy-MM-dd");
}

// 防止 Google Sheets 自動將 "yyyy-MM-dd" 轉成 Date 物件導致比對永遠失敗、同日不停重抽
function normalizeCycleDateCell(cellVal) {
  if (!cellVal && cellVal !== 0) return "";
  if (Object.prototype.toString.call(cellVal) === "[object Date]" && isFinite(cellVal.getTime())) {
    return Utilities.formatDate(cellVal, "Asia/Hong_Kong", "yyyy-MM-dd");
  }
  var s = String(cellVal).replace(/^'+/, "").trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  var parsed = new Date(s);
  if (isFinite(parsed.getTime())) {
    return Utilities.formatDate(parsed, "Asia/Hong_Kong", "yyyy-MM-dd");
  }
  return "";
}

function isTeacherOrAdminEmail(email) {
  var em = String(email || "").trim().toLowerCase();
  if (!em || em.indexOf("@") === -1) return true;
  if (em === "khchan@tcss.edu.hk") return true;
  if (em.indexOf("admin") === 0 || em.indexOf("guest") === 0) return true;
  return false;
}

function getOrCreateWerewolfSheet(ss) {
  var targetSs = ss || SpreadsheetApp.getActiveSpreadsheet();
  var sh = targetSs.getSheetByName("ArenaWerewolf");
  if (!sh) {
    sh = targetSs.insertSheet("ArenaWerewolf");
    sh.appendRow(["CycleDate", "WolfEmail", "WolfName", "WolfCls", "StealsJSON", "Enabled", "UpdatedAt", "RolesJSON"]);
  } else if (sh.getLastColumn() < 8) {
    sh.getRange(1, 8).setValue("RolesJSON");
  }
  return sh;
}

function normalizeRolesObj(rawRoles, fallbackEmail, fallbackName, fallbackCls) {
  var r = (rawRoles && typeof rawRoles === "object") ? rawRoles : {};
  var wolves = Array.isArray(r.wolves) ? r.wolves.filter(function (w) { return w && w.email; }) : [];
  if (!wolves.length && fallbackEmail) {
    wolves = [{
      email: String(fallbackEmail),
      name: String(fallbackName || "無名勇士"),
      cls: String(fallbackCls || ""),
      poisoned: false
    }];
  }
  for (var wi = 0; wi < wolves.length; wi++) {
    wolves[wi].email = String(wolves[wi].email || "");
    wolves[wi].name = String(wolves[wi].name || "無名勇士");
    wolves[wi].cls = String(wolves[wi].cls || "");
    wolves[wi].poisoned = Boolean(wolves[wi].poisoned);
  }
  var guard = (r.guard && r.guard.email) ? {
    email: String(r.guard.email),
    name: String(r.guard.name || "無名勇士"),
    cls: String(r.guard.cls || ""),
    protected: Array.isArray(r.guard.protected) ? r.guard.protected : [],
    blocks: Array.isArray(r.guard.blocks) ? r.guard.blocks : []
  } : null;
  var witch = (r.witch && r.witch.email) ? {
    email: String(r.witch.email),
    name: String(r.witch.name || "無名勇士"),
    cls: String(r.witch.cls || ""),
    healUsed: Boolean(r.witch.healUsed),
    healInfo: r.witch.healInfo || null,
    poisonUsed: Boolean(r.witch.poisonUsed),
    poisonInfo: r.witch.poisonInfo || null
  } : null;
  var seer = (r.seer && r.seer.email) ? {
    email: String(r.seer.email),
    name: String(r.seer.name || "無名勇士"),
    cls: String(r.seer.cls || ""),
    checks: Array.isArray(r.seer.checks) ? r.seer.checks : []
  } : null;
  var events = Array.isArray(r.events) ? r.events : [];
  return { wolves: wolves, guard: guard, witch: witch, seer: seer, events: events };
}

function parseWolfRow(row, rowIdx) {
  var steals = [];
  try { steals = JSON.parse(row[4] || "[]"); } catch (err) { steals = []; }
  if (!Array.isArray(steals)) steals = [];
  var enabledVal = row[5];
  var enabled = enabledVal !== false && String(enabledVal).toLowerCase() !== "false";
  var rawRoles = null;
  if (row.length >= 8 && row[7]) {
    try { rawRoles = JSON.parse(row[7]); } catch (err) { rawRoles = null; }
  }
  var roles = normalizeRolesObj(rawRoles, row[1], row[2], row[3]);
  return {
    rowIdx: rowIdx || -1,
    cycleDate: normalizeCycleDateCell(row[0]),
    wolfEmail: String(row[1] || ""),
    wolfName: String(row[2] || ""),
    wolfCls: String(row[3] || ""),
    steals: steals,
    enabled: enabled,
    updatedAt: row[6] || "",
    roles: roles
  };
}

function findWolfInRec(rec, email) {
  if (!rec || !rec.roles || !email) return null;
  var low = String(email).trim().toLowerCase();
  var ws = rec.roles.wolves || [];
  for (var i = 0; i < ws.length; i++) {
    if (String(ws[i].email || "").toLowerCase() === low) return ws[i];
  }
  return null;
}

function getRoleOfEmail(rec, email) {
  if (!rec || !rec.roles || !email) return "villager";
  var low = String(email).trim().toLowerCase();
  if (findWolfInRec(rec, low)) return "wolf";
  if (rec.roles.guard && String(rec.roles.guard.email || "").toLowerCase() === low) return "guard";
  if (rec.roles.witch && String(rec.roles.witch.email || "").toLowerCase() === low) return "witch";
  if (rec.roles.seer && String(rec.roles.seer.email || "").toLowerCase() === low) return "seer";
  return "villager";
}

function listArenaStudents(ss) {
  var out = [];
  var shG = ss.getSheetByName("ArenaGyms");
  if (!shG) return out;
  var gv = shG.getDataRange().getValues();
  for (var g = 1; g < gv.length; g++) {
    var em = String(gv[g][0] || "").trim();
    if (!em || isTeacherOrAdminEmail(em)) continue;
    out.push({
      email: em,
      name: String(gv[g][1] || "無名勇士"),
      cls: String(gv[g][2] || "")
    });
  }
  out.sort(function (a, b) {
    return (a.cls || "").localeCompare(b.cls || "") || (a.name || "").localeCompare(b.name || "");
  });
  return out;
}

function modifyArenaPlayerSave(ss, targetEmail, opts) {
  var o = opts || {};
  var low = String(targetEmail || "").trim().toLowerCase();
  var shG = ss.getSheetByName("ArenaGyms");
  if (!shG || !low) return { ok: false, error: "player_not_found" };
  var gv = shG.getDataRange().getValues();
  var rIdx = -1;
  var row = null;
  for (var i = 1; i < gv.length; i++) {
    if (String(gv[i][0] || "").trim().toLowerCase() === low) {
      rIdx = i + 1;
      row = gv[i];
      break;
    }
  }
  if (rIdx < 0 || !row) return { ok: false, error: "player_not_found" };
  var playerName = String(row[1] || "同學");
  var playerCls = String(row[2] || "");
  var vSave = null;
  try { vSave = JSON.parse(row[7] || "{}"); } catch (err) { vSave = null; }
  if (!vSave || typeof vSave !== "object") vSave = {};
  if (!vSave.cards || typeof vSave.cards !== "object") vSave.cards = {};
  var vTeamJson = String(row[3] || "[]");
  var result = { ok: true, playerName: playerName, playerCls: playerCls, mode: "none", heroId: "", coinsAfter: Number(vSave.coins) || 0 };
  var dirty = false;

  if (o.removeCardId || o.removeRandomCard) {
    var pickId = o.removeCardId ? String(o.removeCardId) : "";
    if (!pickId && o.removeRandomCard) {
      var allIds = Object.keys(vSave.cards);
      var eligible = [];
      for (var k = 0; k < allIds.length; k++) {
        var cid = allIds[k];
        if (WEREWOLF_UR_IDS[cid]) continue;
        var ce = vSave.cards[cid];
        if (!ce) continue;
        var stN = Math.max(1, Number(ce.stars) || 1);
        var ctN = Math.max(1, Number(ce.count) || 1);
        if (allIds.length <= 3 && stN <= 1 && ctN <= 1) continue;
        eligible.push(cid);
      }
      if (eligible.length) {
        pickId = eligible[Math.floor(Math.random() * eligible.length)];
      }
    }
    if (pickId && vSave.cards[pickId] && !WEREWOLF_UR_IDS[pickId]) {
      var uniqueCount = Object.keys(vSave.cards).length;
      var cardEntry = vSave.cards[pickId];
      var oldStars = Math.max(1, Number(cardEntry.stars) || 1);
      var oldCount = Math.max(1, Number(cardEntry.count) || 1);
      if (uniqueCount <= 3 && oldStars <= 1 && oldCount <= 1 && !o.ignoreMinProtection) {
        result.mode = "victim_protected";
        result.reason = "min_cards_protection";
      } else {
        result.heroId = pickId;
        if (oldStars > 1 || oldCount > 1) {
          cardEntry.count = Math.max(1, oldCount - 1);
          cardEntry.stars = Math.max(1, oldStars - 1);
          result.mode = "downgraded";
        } else {
          delete vSave.cards[pickId];
          result.mode = "removed";
          if (Array.isArray(vSave.team)) {
            vSave.team = vSave.team.filter(function (tid) { return tid !== pickId; });
            var remIds = Object.keys(vSave.cards);
            for (var ri = 0; ri < remIds.length && vSave.team.length < 3; ri++) {
              if (vSave.team.indexOf(remIds[ri]) === -1) vSave.team.push(remIds[ri]);
            }
          }
          try {
            var teamArr = JSON.parse(vTeamJson || "[]");
            if (Array.isArray(teamArr)) {
              teamArr = teamArr.filter(function (m) { return (m && m.id ? m.id : m) !== pickId; });
              vTeamJson = JSON.stringify(teamArr);
            }
          } catch (err) {}
        }
        dirty = true;
      }
    } else if (o.removeCardId) {
      result.mode = "victim_protected";
      result.reason = "card_not_in_save";
    }
  }

  if (o.restoreCard && o.restoreCard.heroId) {
    var rHeroId = String(o.restoreCard.heroId);
    if (vSave.cards[rHeroId]) {
      vSave.cards[rHeroId].stars = Math.min(5, Math.max(1, (Number(vSave.cards[rHeroId].stars) || 1) + 1));
      vSave.cards[rHeroId].count = Math.max(1, (Number(vSave.cards[rHeroId].count) || 1) + 1);
      result.mode = "restored_star";
    } else {
      vSave.cards[rHeroId] = { stars: 1, count: 1 };
      result.mode = "restored_card";
    }
    result.heroId = rHeroId;
    dirty = true;
  }

  if (Number(o.addCoins) > 0) {
    vSave.coins = (Number(vSave.coins) || 0) + Math.round(Number(o.addCoins));
    result.coinsAfter = vSave.coins;
    dirty = true;
  }

  if (dirty) {
    delete vSave._sig;
    vSave._serverModified = true;
    vSave.updatedAt = Date.now();
    shG.getRange(rIdx, 4).setValue(vTeamJson);
    shG.getRange(rIdx, 7).setValue(new Date());
    shG.getRange(rIdx, 8).setValue(JSON.stringify(vSave));
  }
  return result;
}

function buildPrevReveal(prevRec) {
  if (!prevRec) return null;
  var roles = prevRec.roles || normalizeRolesObj(null, prevRec.wolfEmail, prevRec.wolfName, prevRec.wolfCls);
  var steals = prevRec.steals || [];
  var wolvesOut = (roles.wolves || []).map(function (w) {
    var wLow = String(w.email || "").toLowerCase();
    var wCount = 0;
    for (var i = 0; i < steals.length; i++) {
      var st = steals[i];
      if (!st) continue;
      if (st.wolfEmail) {
        if (String(st.wolfEmail).toLowerCase() === wLow) wCount++;
      } else if (roles.wolves.length === 1) {
        wCount++;
      }
    }
    return { name: w.name, cls: w.cls, stealCount: wCount, poisoned: Boolean(w.poisoned) };
  });
  var firstWolf = wolvesOut[0] || { name: prevRec.wolfName, cls: prevRec.wolfCls, stealCount: steals.length };
  return {
    cycleDate: prevRec.cycleDate,
    wolfName: wolvesOut.map(function (w) { return w.name; }).join("、") || firstWolf.name,
    wolfCls: wolvesOut.length === 1 ? firstWolf.cls : "",
    stealCount: steals.length,
    wolves: wolvesOut,
    guard: roles.guard ? {
      name: roles.guard.name,
      cls: roles.guard.cls,
      protectedCount: (roles.guard.protected || []).length,
      blockCount: (roles.guard.blocks || []).length
    } : null,
    witch: roles.witch ? {
      name: roles.witch.name,
      cls: roles.witch.cls,
      healInfo: roles.witch.healInfo ? { victimName: roles.witch.healInfo.victimName, heroName: roles.witch.healInfo.heroName } : null,
      poisonInfo: roles.witch.poisonInfo ? { targetName: roles.witch.poisonInfo.targetName, isWolf: Boolean(roles.witch.poisonInfo.isWolf), lostHeroName: roles.witch.poisonInfo.lostHeroName || "" } : null
    } : null,
    seer: roles.seer ? {
      name: roles.seer.name,
      cls: roles.seer.cls,
      checkCount: (roles.seer.checks || []).length,
      foundWolfCount: (roles.seer.checks || []).filter(function (c) { return c && c.isWolf; }).length
    } : null
  };
}

function ensureTodayWerewolf(ss, forceReroll) {
  var targetSs = ss || SpreadsheetApp.getActiveSpreadsheet();
  var lock = LockService.getScriptLock();
  var hasLock = false;
  try { hasLock = lock.tryLock(4000); } catch (err) { hasLock = false; }
  try {
    var cycleDate = getWerewolfCycleDate();
    var shW = getOrCreateWerewolfSheet(targetSs);
    var vals = shW.getDataRange().getValues();
    var todayRows = [];
    var prev = null;
    for (var i = 1; i < vals.length; i++) {
      var cd = normalizeCycleDateCell(vals[i][0]);
      if (!cd) continue;
      if (cd === cycleDate) {
        todayRows.push(parseWolfRow(vals[i], i + 1));
      } else if (cd < cycleDate) {
        if (!prev || cd > prev.cycleDate) {
          prev = parseWolfRow(vals[i], i + 1);
        }
      }
    }

    var today = null;
    if (todayRows.length > 0) {
      today = todayRows.slice().sort(function (a, b) {
        return (b.steals.length - a.steals.length) || (a.rowIdx - b.rowIdx);
      })[0];
      if (todayRows.length > 1) {
        var delIdxs = todayRows
          .filter(function (r) { return r.rowIdx !== today.rowIdx; })
          .map(function (r) { return r.rowIdx; })
          .sort(function (a, b) { return b - a; });
        var shiftedAbove = 0;
        for (var d = 0; d < delIdxs.length; d++) {
          if (delIdxs[d] < today.rowIdx) shiftedAbove++;
          shW.deleteRow(delIdxs[d]);
        }
        today.rowIdx -= shiftedAbove;
      }
    }

    if (!today || forceReroll) {
      var shG = targetSs.getSheetByName("ArenaGyms");
      var candidates = [];
      var fallbackCandidates = [];
      if (shG) {
        var gv = shG.getDataRange().getValues();
        for (var g = 1; g < gv.length; g++) {
          var em = String(gv[g][0] || "").trim();
          if (!em) continue;
          var item = {
            email: em,
            name: String(gv[g][1] || "無名勇士"),
            cls: String(gv[g][2] || "")
          };
          fallbackCandidates.push(item);
          if (!isTeacherOrAdminEmail(em)) {
            candidates.push(item);
          }
        }
      }
      var pool = (candidates.length ? candidates : fallbackCandidates).slice();
      if (pool.length) {
        // Fisher-Yates 洗牌，抽出最多 5 位不重複同學（2 狼人 + 1 守衛 + 1 女巫 + 1 預言家）
        for (var si = pool.length - 1; si > 0; si--) {
          var sj = Math.floor(Math.random() * (si + 1));
          var tmp = pool[si]; pool[si] = pool[sj]; pool[sj] = tmp;
        }
        var wolvesPicked = [];
        for (var wi = 0; wi < Math.min(WEREWOLF_COUNT, pool.length); wi++) {
          wolvesPicked.push({ email: pool[wi].email, name: pool[wi].name, cls: pool[wi].cls, poisoned: false });
        }
        var guardPicked = pool.length > 2 ? { email: pool[2].email, name: pool[2].name, cls: pool[2].cls, protected: [], blocks: [] } : null;
        var witchPicked = pool.length > 3 ? { email: pool[3].email, name: pool[3].name, cls: pool[3].cls, healUsed: false, healInfo: null, poisonUsed: false, poisonInfo: null } : null;
        var seerPicked = pool.length > 4 ? { email: pool[4].email, name: pool[4].name, cls: pool[4].cls, checks: [] } : null;
        var newRoles = {
          wolves: wolvesPicked,
          guard: guardPicked,
          witch: witchPicked,
          seer: seerPicked,
          events: []
        };
        var wolfEmailStr = wolvesPicked.map(function (w) { return w.email; }).join(",");
        var wolfNameStr = wolvesPicked.map(function (w) { return w.name; }).join("、");
        var wolfClsStr = wolvesPicked.map(function (w) { return w.cls; }).join(" / ");
        var enabledKeep = today ? today.enabled : (prev ? prev.enabled : true);
        var nowObj = new Date();
        var newRow = [cycleDate, wolfEmailStr, wolfNameStr, wolfClsStr, "[]", enabledKeep, nowObj, JSON.stringify(newRoles)];
        if (today && today.rowIdx > 0) {
          shW.getRange(today.rowIdx, 1).setNumberFormat("@");
          shW.getRange(today.rowIdx, 1, 1, 8).setValues([newRow]);
          shW.getRange(today.rowIdx, 1).setNumberFormat("@");
          today = parseWolfRow(newRow, today.rowIdx);
        } else {
          shW.appendRow(newRow);
          var newRowIdx = shW.getLastRow();
          shW.getRange(newRowIdx, 1).setNumberFormat("@").setValue(cycleDate);
          today = parseWolfRow(newRow, newRowIdx);
        }
      }
    }

    return { today: today, prev: prev, cycleDate: cycleDate };
  } finally {
    if (hasLock) lock.releaseLock();
  }
}

function getPendingAlertsAndEvents(ss, wolfInfo, targetEmail, markAsRead) {
  var victimAlerts = [];
  var roleEvents = [];
  if (!targetEmail) return { victimAlerts: victimAlerts, roleEvents: roleEvents };
  var low = targetEmail.toLowerCase();
  var shW = getOrCreateWerewolfSheet(ss);
  var checkTargets = [];
  if (wolfInfo.prev && wolfInfo.prev.rowIdx > 0) checkTargets.push(wolfInfo.prev);
  if (wolfInfo.today && wolfInfo.today.rowIdx > 0) checkTargets.push(wolfInfo.today);
  for (var t = 0; t < checkTargets.length; t++) {
    var rec = checkTargets[t];
    var stealsChanged = false;
    var rolesChanged = false;
    for (var s = 0; s < rec.steals.length; s++) {
      var st = rec.steals[s];
      if (st && String(st.victimEmail || "").toLowerCase() === low && !st.notified) {
        victimAlerts.push({
          cycleDate: rec.cycleDate,
          time: st.time || "",
          heroId: st.heroId || "",
          heroName: st.heroName || "",
          mode: st.mode || "removed",
          savedByWitch: Boolean(st.savedByWitch)
        });
        if (markAsRead) { st.notified = true; stealsChanged = true; }
      }
    }
    var evs = (rec.roles && Array.isArray(rec.roles.events)) ? rec.roles.events : [];
    for (var ei = 0; ei < evs.length; ei++) {
      var ev = evs[ei];
      if (ev && String(ev.targetEmail || "").toLowerCase() === low && !ev.notified) {
        roleEvents.push({
          cycleDate: rec.cycleDate,
          type: ev.type || "info",
          title: ev.title || "",
          detail: ev.detail || "",
          coins: Number(ev.coins) || 0,
          time: ev.time || ""
        });
        if (markAsRead) { ev.notified = true; rolesChanged = true; }
      }
    }
    if (stealsChanged) {
      shW.getRange(rec.rowIdx, 5).setValue(JSON.stringify(rec.steals));
    }
    if (rolesChanged) {
      shW.getRange(rec.rowIdx, 8).setValue(JSON.stringify(rec.roles));
    }
  }
  return { victimAlerts: victimAlerts, roleEvents: roleEvents };
}

function buildWerewolfPayloadForUser(ss, wolfInfo, targetEmail, includeRoster, markAlerts) {
  var today = wolfInfo.today;
  var low = String(targetEmail || "").trim().toLowerCase();
  var myRole = (today && today.enabled && low) ? getRoleOfEmail(today, low) : "villager";
  var isWolf = myRole === "wolf";
  var alertsPack = getPendingAlertsAndEvents(ss, wolfInfo, low, Boolean(markAlerts));
  var payload = {
    cycleDate: today ? today.cycleDate : wolfInfo.cycleDate,
    enabled: Boolean(today && today.enabled),
    myRole: myRole,
    isWolf: isWolf,
    maxSteals: WEREWOLF_MAX_STEALS,
    stealsTodayCount: 0,
    stolenVictims: [],
    poisoned: false,
    partnerWolf: null,
    guardState: null,
    witchState: null,
    seerState: null,
    studentRoster: null,
    unreadVictimCount: alertsPack.victimAlerts.length + alertsPack.roleEvents.length,
    pendingVictimAlerts: markAlerts ? alertsPack.victimAlerts : [],
    pendingRoleEvents: markAlerts ? alertsPack.roleEvents : [],
    prevReveal: buildPrevReveal(wolfInfo.prev)
  };
  if (!today || !today.enabled) return payload;
  var roles = today.roles || {};
  if (myRole === "wolf") {
    var myWolfObj = findWolfInRec(today, low);
    payload.poisoned = Boolean(myWolfObj && myWolfObj.poisoned);
    var mySteals = (today.steals || []).filter(function (x) {
      if (!x) return false;
      if (x.wolfEmail) return String(x.wolfEmail).toLowerCase() === low;
      return true;
    });
    payload.stealsTodayCount = mySteals.length;
    payload.stolenVictims = mySteals.map(function (x) { return String(x.victimEmail || "").toLowerCase(); });
    var ws = roles.wolves || [];
    for (var wi = 0; wi < ws.length; wi++) {
      if (String(ws[wi].email || "").toLowerCase() !== low) {
        payload.partnerWolf = {
          name: ws[wi].name,
          cls: ws[wi].cls,
          poisoned: Boolean(ws[wi].poisoned)
        };
        break;
      }
    }
  } else if (myRole === "guard" && roles.guard) {
    payload.guardState = {
      maxProtect: GUARD_MAX_PROTECT,
      protected: (roles.guard.protected || []).map(function (p) { return { email: p.email, name: p.name, cls: p.cls, time: p.time }; }),
      blocksCount: (roles.guard.blocks || []).length
    };
    if (includeRoster) payload.studentRoster = listArenaStudents(ss);
  } else if (myRole === "witch" && roles.witch) {
    payload.witchState = {
      healUsed: Boolean(roles.witch.healUsed),
      healInfo: roles.witch.healInfo || null,
      poisonUsed: Boolean(roles.witch.poisonUsed),
      poisonInfo: roles.witch.poisonInfo ? {
        targetName: roles.witch.poisonInfo.targetName,
        isWolf: Boolean(roles.witch.poisonInfo.isWolf),
        lostHeroName: roles.witch.poisonInfo.lostHeroName || ""
      } : null,
      // 絕不向女巫外洩搶卡狼人身分，只顯示受害者與被搶卡片
      todaySteals: (today.steals || []).map(function (st, idx) {
        return {
          id: st.id || ("st_" + idx),
          victimName: st.victimName || "同學",
          victimCls: st.victimCls || "",
          heroName: st.heroName || st.heroId || "",
          mode: st.mode || "removed",
          time: st.time || "",
          savedByWitch: Boolean(st.savedByWitch)
        };
      })
    };
    if (includeRoster) payload.studentRoster = listArenaStudents(ss);
  } else if (myRole === "seer" && roles.seer) {
    payload.seerState = {
      maxChecks: SEER_MAX_CHECKS,
      checks: (roles.seer.checks || []).map(function (c) {
        return { email: c.email, name: c.name, cls: c.cls, isWolf: Boolean(c.isWolf), time: c.time };
      })
    };
    if (includeRoster) payload.studentRoster = listArenaStudents(ss);
  }
  return payload;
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

  // 0C) 🐺 暗狼與神職狀態唯讀查詢（供首頁登入後提示今日身分或未讀通知，不改寫 notified 旗標）
  if (action === "werewolf_status") {
    var wsEmail = String((e && e.parameter && e.parameter.email) || "").trim().toLowerCase();
    var ssWs = SpreadsheetApp.getActiveSpreadsheet();
    var wsInfo = ensureTodayWerewolf(ssWs, false);
    return jsonOut({
      ok: true,
      werewolf: buildWerewolfPayloadForUser(ssWs, wsInfo, wsEmail, false, false)
    });
  }

  // 1) 數學家大亂鬥：讀取個人跨裝置雲端卡庫（含暗狼狀態與被搶通知）
  if (action === "math8_invite_check") {
    var m8Cache = CacheService.getScriptCache();
    var m8FailKey = "M8_INV_FAIL_CNT";
    var m8Fails = Number(m8Cache.get(m8FailKey) || 0);
    if (m8Fails >= 30) return jsonOut({ ok: false, error: "too_many_attempts" });
    var m8Given = String((e && e.parameter && e.parameter.code) || "").trim().toUpperCase();
    var m8St = getMath8InviteState();
    var m8Valid = Boolean(m8Given && m8St.enabled && m8St.code && m8Given === m8St.code);
    if (!m8Valid) m8Cache.put(m8FailKey, String(m8Fails + 1), 60);
    return jsonOut({ ok: true, valid: m8Valid });
  }

  if (action === "math8_leaderboard") {
    var m8Ss = SpreadsheetApp.getActiveSpreadsheet();
    var m8Sh = m8Ss.getSheetByName("Math8TypingSaves");
    var m8Rows = [];
    if (m8Sh && m8Sh.getLastRow() >= 2) {
      var m8Vals = m8Sh.getDataRange().getValues();
      for (var mr = 1; mr < m8Vals.length; mr++) {
        var rowEm = cleanText(m8Vals[mr][0], 80);
        if (!rowEm) continue;
        var rowName = cleanText(m8Vals[mr][1] || rowEm, 40);
        m8Rows.push({
          name: rowName,
          cls: extractClassFromName(rowName, m8Vals[mr][2]),
          bestArcadeScore: Number(m8Vals[mr][3]) || 0,
          bookletDoneCount: Number(m8Vals[mr][4]) || 0,
          totalGraze1M: Number(m8Vals[mr][5]) || 0
        });
      }
      m8Rows.sort(function (a, b) { return b.bestArcadeScore - a.bestArcadeScore; });
      if (m8Rows.length > 20) m8Rows.length = 20;
    }
    return jsonOut({ ok: true, rows: m8Rows });
  }

  if (action === "dse_quest_invite_check") {
    var invCache = CacheService.getScriptCache();
    var invFailKey = "DQ_INV_FAIL_CNT";
    var invFails = Number(invCache.get(invFailKey) || 0);
    if (invFails >= 30) {
      return jsonOut({ ok: false, error: "too_many_attempts" });
    }
    var givenCode = String((e && e.parameter && e.parameter.code) || "").trim().toUpperCase();
    var stInv = getDseQuestInviteState();
    var isValid = Boolean(givenCode && stInv.enabled && stInv.code && givenCode === stInv.code);
    if (!isValid) {
      invCache.put(invFailKey, String(invFails + 1), 60);
    }
    return jsonOut({
      ok: true,
      valid: isValid,
      unlockAllZones: isValid ? Boolean(stInv.unlockAllZones) : false
    });
  }

  if (action === "arena_load") {
    var targetEmail = String((e && e.parameter && e.parameter.email) || "").toLowerCase();
    var ssLoad = SpreadsheetApp.getActiveSpreadsheet();
    var shLoad = ssLoad.getSheetByName("ArenaGyms");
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
    var wolfInfo = ensureTodayWerewolf(ssLoad, false);
    var forceCloud = Boolean(foundSave && foundSave._serverModified);
    var werewolfPayload = buildWerewolfPayloadForUser(ssLoad, wolfInfo, targetEmail, true, true);
    var hkToday = Utilities.formatDate(new Date(), "Asia/Hong_Kong", "yyyy-MM-dd");
    return jsonOut({ ok: true, save: foundSave, serverDate: hkToday, forceCloud: forceCloud, werewolf: werewolfPayload });
  }

  // 2.6) DSE 討伐戰：讀取同班幽靈路標與全校共鬥世界王狀態
  if (action === "dse_quest_social_load") {
    var sZone = cleanText((e && e.parameter && e.parameter.zoneId) || "zone1", 16);
    var sSs = SpreadsheetApp.getActiveSpreadsheet();
    var signsOut = [];
    var sSh = sSs.getSheetByName("DSEQuestSigns");
    if (sSh && sSh.getLastRow() > 1) {
      var sv = sSh.getDataRange().getValues();
      for (var si = sv.length - 1; si >= 1 && signsOut.length < 20; si--) {
        if (String(sv[si][1] || "") !== sZone) continue;
        signsOut.push({
          author: cleanText(sv[si][2], 24),
          zoneId: sZone,
          x: Number(sv[si][3]) || 0,
          z: Number(sv[si][4]) || 0,
          phraseIdx: Math.max(0, Math.min(7, Math.round(Number(sv[si][5]) || 0)))
        });
      }
    }
    var wb = { name: "期終考・微積分魔龍 Leviathan", hp: 10000, maxHp: 10000, participants: 0 };
    var wbSh = sSs.getSheetByName("DSEQuestWorldBoss");
    if (wbSh && wbSh.getLastRow() > 1) {
      var wv = wbSh.getRange(2, 1, 1, 4).getValues()[0];
      wb = { name: cleanText(wv[0], 48) || wb.name, hp: Math.max(0, Number(wv[1]) || 0), maxHp: Math.max(1000, Number(wv[2]) || 10000), participants: Number(wv[3]) || 0 };
    }
    return jsonOut({ ok: true, signs: signsOut, worldBoss: wb });
  }

  // 2.5) DSE 討伐戰：讀取跨裝置雲端存檔
  if (action === "dse_quest_load") {
    var dqEmail = String((e && e.parameter && e.parameter.email) || "").trim().toLowerCase();
    var dqSs = SpreadsheetApp.getActiveSpreadsheet();
    var dqSh = dqSs.getSheetByName("DSEQuestSaves");
    var dqSave = null;
    if (dqSh && dqEmail) {
      var dqVals = dqSh.getDataRange().getValues();
      for (var dqi = 1; dqi < dqVals.length; dqi++) {
        if (String(dqVals[dqi][0] || "").trim().toLowerCase() === dqEmail && dqVals[dqi][10]) {
          try { dqSave = JSON.parse(String(dqVals[dqi][10])); } catch (err) {}
          break;
        }
      }
    }
    return jsonOut({ ok: true, save: dqSave });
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

  // 4) 教師後台總覽已改為 POST + 伺服器端管理員驗證（禁止未授權 GET 讀取學生資料）
  if (action === "admin_summary") {
    return jsonOut({ ok: false, error: "unauthorized_admin_use_post" });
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

    // 分流 0D：🔒 教師後台總覽（必須通過伺服器端管理員驗證）
    if (data.action === "admin_summary") {
      var authSum = verifyAdminRequest(data.idToken, data.adminKey, ss);
      if (!authSum.ok) return jsonOut(authSum);
      return buildAdminSummary(ss);
    }

    // 分流 0E：🎟️ 訪客通道後端密碼驗證（密碼僅存 Script Properties VISITOR_PASS，不寫進公開 repo）
    if (data.action === "visitor_login") {
      var vCache = CacheService.getScriptCache();
      var failKey = "VIS_FAIL_CNT";
      var failCnt = Number(vCache.get(failKey) || 0);
      if (failCnt >= 10) {
        return jsonOut({ ok: false, error: "too_many_attempts" });
      }
      var vProps = PropertiesService.getScriptProperties();
      var expectedUser = String(vProps.getProperty("VISITOR_USER") || "guest").trim().toLowerCase();
      var expectedPass = String(vProps.getProperty("VISITOR_PASS") || "").trim();
      if (!expectedPass) {
        return jsonOut({ ok: false, error: "visitor_not_configured" });
      }
      var givenUser = String(data.username || "").trim().toLowerCase();
      var givenPass = String(data.password || "").trim();
      if (givenUser !== expectedUser || givenPass !== expectedPass) {
        vCache.put(failKey, String(failCnt + 1), 60);
        return jsonOut({ ok: false, error: "invalid_visitor_credentials" });
      }
      return jsonOut({ ok: true, name: cleanText(data.nickname, 20) || "VIP 訪客" });
    }

    // 分流 1：樂園登入紀錄
    if (data.action === "login_log") {
      var logSheet = getOrCreateLoginSheet();
      logSheet.appendRow([
        new Date(),
        cleanText(data.loginAt || new Date().toISOString(), 40),
        cleanText(data.type || "visitor", 16),
        cleanText(data.name || "", 40),
        cleanText(data.email || "", 80),
        summarizeUserAgent(data.userAgent)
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
        cleanText(data.type || data.role || "visitor", 16),
        cleanText(data.name || "", 40),
        cleanText(data.email || "", 80),
        cleanText(data.page || "", 80),
        Math.max(1, Math.round(Number(data.durationSec) || 0))
      ]);
      return jsonOut({ ok: true });
    }

    // 分流 2.6：DSE 討伐戰 — 新增安全預設短語路標（禁止自由打字）
    if (data.action === "dse_quest_sign_post") {
      var spZone = cleanText(data.zoneId || "zone1", 16);
      if (["zone1", "zone2", "zone3", "zone4", "zone5"].indexOf(spZone) === -1) return jsonOut({ ok: false, error: "bad_zone" });
      var spPhrase = Math.round(Number(data.phraseIdx));
      if (!isFinite(spPhrase) || spPhrase < 0 || spPhrase > 7) return jsonOut({ ok: false, error: "bad_phrase_idx" });
      var spX = Math.max(-80, Math.min(80, Number(data.x) || 0));
      var spZ = Math.max(-80, Math.min(80, Number(data.z) || 0));
      var spSh = ss.getSheetByName("DSEQuestSigns") || ss.insertSheet("DSEQuestSigns");
      if (spSh.getLastRow() === 0) spSh.appendRow(["CreatedAt", "ZoneId", "Author", "X", "Z", "PhraseIdx", "Email"]);
      spSh.appendRow([new Date(), spZone, cleanText(data.author || "旅人", 24), spX, spZ, spPhrase, cleanText(data.email || "", 80)]);
      return jsonOut({ ok: true });
    }

    // 分流 2.7：DSE 討伐戰 — 貢獻全校共鬥世界王傷害
    if (data.action === "dse_quest_worldboss_hit") {
      var wbDmg = Math.max(0, Math.min(500, Math.round(Number(data.dmg) || 0)));
      if (!wbDmg) return jsonOut({ ok: false, error: "bad_dmg" });
      var wbLock = LockService.getScriptLock();
      wbLock.waitLock(10000);
      try {
        var wbSh = ss.getSheetByName("DSEQuestWorldBoss") || ss.insertSheet("DSEQuestWorldBoss");
        if (wbSh.getLastRow() === 0) {
          wbSh.appendRow(["BossName", "HP", "MaxHP", "HitCount", "UpdatedAt"]);
          wbSh.appendRow(["期終考・微積分魔龍 Leviathan", 10000, 10000, 0, new Date()]);
        }
        var row = wbSh.getRange(2, 1, 1, 5).getValues()[0];
        var nextHp = Math.max(0, (Number(row[1]) || 0) - wbDmg);
        var nextHits = (Number(row[3]) || 0) + 1;
        wbSh.getRange(2, 2, 1, 4).setValues([[nextHp, Number(row[2]) || 10000, nextHits, new Date()]]);
      } finally {
        wbLock.releaseLock();
      }
      return jsonOut({ ok: true });
    }

    // 分流 2.6：數式除魔特攻隊（數學 8 味）— 雲端進度與街機分數存檔（寫入 Math8TypingSaves）
    if (data.action === "math8_save") {
      var m8Email = String(data.email || "").trim().toLowerCase();
      if (!m8Email || m8Email.indexOf("@tcss.edu.hk") === -1) {
        return jsonOut({ ok: false, error: "invalid_email" });
      }
      var m8SaveStr = String(data.saveJson || "{}");
      if (m8SaveStr.length > 20000) return jsonOut({ ok: false, error: "invalid_save_size" });
      try { JSON.parse(m8SaveStr); } catch (err) { return jsonOut({ ok: false, error: "invalid_save_json" }); }
      var m8Score = Math.max(0, Math.min(9999999, Math.round(Number(data.bestArcadeScore) || 0)));
      var m8Book = Math.max(0, Math.min(77, Math.round(Number(data.bookletDoneCount) || 0)));
      var m8Graze = Math.max(0, Math.min(999999, Math.round(Number(data.totalGraze1M) || 0)));
      var m8Ok = Math.max(0, Math.min(999999, Math.round(Number(data.totalCorrect) || 0)));
      var m8Att = Math.max(0, Math.min(999999, Math.round(Number(data.totalAttempts) || 0)));
      var m8Lock = LockService.getScriptLock();
      m8Lock.waitLock(10000);
      try {
        var m8Sheet = ss.getSheetByName("Math8TypingSaves") || ss.insertSheet("Math8TypingSaves");
        if (m8Sheet.getLastRow() === 0) {
          m8Sheet.appendRow(["Email", "Name", "Class", "BestArcadeScore", "BookletDoneCount", "TotalGraze1M", "TotalCorrect", "TotalAttempts", "UpdatedAt", "SaveJSON"]);
        }
        var m8All = m8Sheet.getDataRange().getValues();
        var m8RowIdx = -1;
        for (var mk = 1; mk < m8All.length; mk++) {
          if (String(m8All[mk][0] || "").trim().toLowerCase() === m8Email) {
            m8RowIdx = mk + 1;
            m8Score = Math.max(m8Score, Number(m8All[mk][3]) || 0);
            break;
          }
        }
        var m8RowData = [
          m8Email, cleanText(data.name, 40), cleanText(data.cls, 20),
          m8Score, m8Book, m8Graze, m8Ok, m8Att, new Date(), m8SaveStr
        ];
        if (m8RowIdx > 0) m8Sheet.getRange(m8RowIdx, 1, 1, m8RowData.length).setValues([m8RowData]);
        else m8Sheet.appendRow(m8RowData);
      } finally {
        m8Lock.releaseLock();
      }
      return jsonOut({ ok: true });
    }

    // 分流 2.5：DSE 討伐戰 — 跨裝置雲端存檔（寫入 DSEQuestSaves）
    if (data.action === "dse_quest_save") {
      var dqEmail = String(data.email || "").trim().toLowerCase();
      if (!dqEmail || dqEmail.indexOf("@tcss.edu.hk") === -1) {
        return jsonOut({ ok: false, error: "invalid_email" });
      }
      var dqSaveStr = String(data.saveJson || "");
      if (!dqSaveStr || dqSaveStr.length > 20000) {
        return jsonOut({ ok: false, error: "invalid_save_size" });
      }
      try { JSON.parse(dqSaveStr); } catch (err) {
        return jsonOut({ ok: false, error: "invalid_save_json" });
      }
      var dqLv = Math.max(1, Math.min(99, Math.round(Number(data.level) || 1)));
      var dqGold = Math.max(0, Math.min(999999, Math.round(Number(data.gold) || 0)));
      var dqBadges = Math.max(0, Math.min(10, Math.round(Number(data.badgesCount) || 0)));
      var dqScore = Math.max(0, Math.min(9999999, Math.round(Number(data.totalScore) || 0)));
      var dqOk = Math.max(0, Math.min(99999, Math.round(Number(data.quizCorrect) || 0)));
      var dqTot = Math.max(0, Math.min(99999, Math.round(Number(data.quizTotal) || 0)));
      var dqLock = LockService.getScriptLock();
      dqLock.waitLock(10000);
      try {
        var dqSh = ss.getSheetByName("DSEQuestSaves") || ss.insertSheet("DSEQuestSaves");
        if (dqSh.getLastRow() === 0) {
          dqSh.appendRow(["Email", "Name", "Class", "Level", "Gold", "BadgesCount", "TotalScore", "QuizCorrect", "QuizTotal", "UpdatedAt", "SaveJSON"]);
        }
        var dqVals = dqSh.getDataRange().getValues();
        var dqRow = -1;
        for (var dkr = 1; dkr < dqVals.length; dkr++) {
          if (String(dqVals[dkr][0] || "").trim().toLowerCase() === dqEmail) {
            dqRow = dkr + 1;
            break;
          }
        }
        var rowData = [
          dqEmail, cleanText(data.name, 40), cleanText(data.cls, 20),
          dqLv, dqGold, dqBadges, dqScore, dqOk, dqTot, new Date(), dqSaveStr
        ];
        if (dqRow > 0) dqSh.getRange(dqRow, 1, 1, rowData.length).setValues([rowData]);
        else dqSh.appendRow(rowData);
      } finally {
        dqLock.releaseLock();
      }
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
      var prevSaveRaw = "";
      for (var k = 1; k < gVals.length; k++) {
        if (String(gVals[k][0]).toLowerCase() === targetEmail) {
          rowIdx = k + 1;
          prevSaveRaw = String(gVals[k][7] || "");
          break;
        }
      }
      // 防外掛雙重校驗：1) 禁空檔覆蓋 2) 絕對合理上限（不論有無舊檔必檢） 3) 單次暴增增量檢查
      var incomingSaveStr = String(data.saveJson || "");
      var safeWins = Math.max(0, Math.round(Number(data.wins) || 0));
      var safeLosses = Math.max(0, Math.round(Number(data.losses) || 0));
      var logCheatAlert = function(reason) {
        var warnSheet = ss.getSheetByName("ActivityLogs") || ss.insertSheet("ActivityLogs");
        if (warnSheet.getLastRow() === 0) {
          warnSheet.appendRow(["ServerTime", "Role", "Name", "Email", "Page", "DurationSec"]);
        }
        warnSheet.appendRow([
          new Date(), "alert", cleanText(data.name, 40), cleanText(data.email, 80),
          "⚠️後端攔截：" + String(reason || "").slice(0, 140), 1
        ]);
      };
      if (prevSaveRaw && !incomingSaveStr.trim()) {
        logCheatAlert("嘗試以空白存檔覆蓋既有雲端存檔");
        return jsonOut({ ok: false, error: "empty_save_rejected" });
      }
      if (incomingSaveStr) {
        var nextObj = null;
        try { nextObj = JSON.parse(incomingSaveStr); } catch (err) {
          logCheatAlert("SaveJSON 格式無效");
          return jsonOut({ ok: false, error: "invalid_json" });
        }
        var absReason = detectArenaAnomaly(nextObj, Number(data.wins) || 0, Number(data.losses) || 0, "");
        if (absReason) {
          logCheatAlert("絕對上限違規：" + absReason);
          return jsonOut({ ok: false, error: "anomaly_detected", reason: absReason });
        }
        if (prevSaveRaw) {
          try {
            var prevObj = JSON.parse(prevSaveRaw);
            var prevTix = Number(prevObj.tickets) || 0;
            var nextTix = Number(nextObj.tickets) || 0;
            var prevCoins = Number(prevObj.coins) || 0;
            var nextCoins = Number(nextObj.coins) || 0;
            var countCards = function(o) {
              var c = o && o.cards ? o.cards : {};
              var sum = 0;
              for (var cid in c) { if (c.hasOwnProperty(cid)) sum += Number(c[cid].count) || 1; }
              return sum;
            };
            var prevCards = countCards(prevObj);
            var nextCards = countCards(nextObj);
            if ((nextTix - prevTix) > 15 || (nextCards - prevCards) > 15 || (nextCoins - prevCoins) > 2000) {
              var deltaMsg = "單次暴增 (tix " + prevTix + "->" + nextTix + ", cards " + prevCards + "->" + nextCards + ", coins " + prevCoins + "->" + nextCoins + ")";
              logCheatAlert(deltaMsg);
              return jsonOut({ ok: false, error: "anomaly_detected", reason: deltaMsg });
            }
          } catch (err) {}
        }
      }
      var cleanPlayerName = cleanText(data.name || "無名勇士", 40) || "無名勇士";
      var resolvedCls = extractClassFromName(data.name || cleanPlayerName, data.cls);
      var rowData = [
        cleanText(data.email, 80),
        cleanPlayerName,
        resolvedCls,
        JSON.stringify(data.team || []),
        safeWins,
        safeLosses,
        new Date(),
        incomingSaveStr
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

    // 分流 3C：教師後台設定／重置世界王（須管理員授權）
    if (data.action === "arena_raid_config") {
      var authRaid = verifyAdminRequest(data.idToken, data.adminKey, ss);
      if (!authRaid.ok) return jsonOut(authRaid);
      var shRc = getOrCreateRaidSheet();
      var maxHp = Math.max(200, Math.round(Number(data.maxHp) || 3000));
      var bossName = cleanText(data.name || "微積分巨龍 · 期考終極魔王", 40);
      var prevRow = shRc.getLastRow() >= 2 ? shRc.getRange(2, 1, 1, 9).getValues()[0] : null;
      var doReset = Boolean(data.resetHp) || !prevRow;
      var nextBossId = doReset
        ? cleanText(data.bossId || ("boss_" + Date.now()), 24)
        : cleanText(prevRow[0] || "boss_1", 24);
      var nextCurHp = doReset ? maxHp : Math.max(0, Math.min(maxHp, Number(prevRow[3]) || maxHp));
      shRc.getRange(2, 1, 1, 9).setValues([[
        nextBossId,
        bossName,
        maxHp,
        nextCurHp,
        cleanText(data.el || "calc", 10),
        cleanText(data.topics || "ALL", 120),
        Math.max(15, Math.round(Number(data.atk) || 46)),
        data.active !== false,
        new Date()
      ]]);
      logAdminAudit(ss, authRaid.actor, "更新世界王：" + bossName);
      return jsonOut({ ok: true });
    }

    // 分流 3D：🐺 每日 07:00 數學狼人 — 2 狼人無總上限真搶卡（含守衛擋刀與女巫毒封）
    if (data.action === "werewolf_steal") {
      var wLock = LockService.getScriptLock();
      wLock.waitLock(5000);
      try {
        var wolfInfo = ensureTodayWerewolf(ss, false);
        var todayRec = wolfInfo.today;
        if (!todayRec || !todayRec.enabled) {
          return jsonOut({ ok: false, error: "werewolf_disabled" });
        }
        var callerEmail = String(data.wolfEmail || "").trim().toLowerCase();
        var callerName = cleanText(data.wolfName || "神秘狼人", 30);
        var wolfObj = findWolfInRec(todayRec, callerEmail);
        if (!callerEmail || !wolfObj) {
          return jsonOut({ ok: false, error: "not_wolf" });
        }
        if (wolfObj.poisoned) {
          return jsonOut({ ok: false, error: "wolf_poisoned" });
        }
        var victimEmail = String(data.victimEmail || "").trim().toLowerCase();
        if (!victimEmail || victimEmail === callerEmail) {
          return jsonOut({ ok: false, error: "invalid_victim" });
        }
        // 每隻狼人對同一名同學最多搶 1 張（兩隻狼人可各自搶同一位同學 1 張，且可互搶隊友）
        var myStealsBefore = [];
        for (var sx = 0; sx < todayRec.steals.length; sx++) {
          var stX = todayRec.steals[sx];
          if (!stX) continue;
          var stWolf = String(stX.wolfEmail || "").toLowerCase();
          if (!stWolf || stWolf === callerEmail) {
            myStealsBefore.push(stX);
            if (String(stX.victimEmail || "").toLowerCase() === victimEmail) {
              return jsonOut({ ok: false, error: "already_stole_victim" });
            }
          }
        }
        var heroId = String(data.heroId || "").trim();
        var heroName = cleanText(data.heroName || heroId, 30);
        if (!heroId || WEREWOLF_UR_IDS[heroId]) {
          return jsonOut({ ok: false, error: "ur_protected" });
        }

        // 🛡️ 檢查守衛今日是否已守護該目標
        var guardObj = todayRec.roles && todayRec.roles.guard;
        var isProtectedByGuard = false;
        var protectedEntry = null;
        if (guardObj && Array.isArray(guardObj.protected)) {
          for (var gi = 0; gi < guardObj.protected.length; gi++) {
            if (String(guardObj.protected[gi].email || "").toLowerCase() === victimEmail) {
              isProtectedByGuard = true;
              protectedEntry = guardObj.protected[gi];
              break;
            }
          }
        }
        if (isProtectedByGuard) {
          var shWG = getOrCreateWerewolfSheet(ss);
          guardObj.blocks.push({
            time: new Date().toISOString(),
            victimEmail: victimEmail,
            victimName: (protectedEntry && protectedEntry.name) || "同學",
            heroName: heroName
          });
          todayRec.roles.events.push({
            id: "ev_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
            targetEmail: guardObj.email,
            type: "guard_block",
            title: "🛡️ 守衛擋刀立功！",
            detail: "你成功擋下神秘狼人對「" + ((protectedEntry && protectedEntry.name) || "同學") + "」的襲擊（保住【" + heroName + "】），獲得 +" + ROLE_REWARD_COINS.guardBlock + " 金幣！",
            coins: ROLE_REWARD_COINS.guardBlock,
            time: new Date().toISOString(),
            notified: false
          });
          modifyArenaPlayerSave(ss, guardObj.email, { addCoins: ROLE_REWARD_COINS.guardBlock });
          shWG.getRange(todayRec.rowIdx, 8).setValue(JSON.stringify(todayRec.roles));
          shWG.getRange(todayRec.rowIdx, 7).setValue(new Date());
          return jsonOut({
            ok: true,
            mode: "guard_blocked",
            heroId: heroId,
            heroName: heroName,
            stealsTodayCount: myStealsBefore.length,
            maxSteals: WEREWOLF_MAX_STEALS,
            stolenVictims: myStealsBefore.map(function (x) { return String(x.victimEmail || "").toLowerCase(); })
          });
        }

        var modRes = modifyArenaPlayerSave(ss, victimEmail, { removeCardId: heroId });
        if (!modRes.ok) {
          return jsonOut({ ok: false, error: modRes.error || "victim_not_found" });
        }
        if (modRes.mode === "victim_protected") {
          return jsonOut({
            ok: true,
            mode: "victim_protected",
            reason: modRes.reason || "protected",
            stealsTodayCount: myStealsBefore.length,
            maxSteals: WEREWOLF_MAX_STEALS,
            stolenVictims: myStealsBefore.map(function (x) { return String(x.victimEmail || "").toLowerCase(); })
          });
        }

        var shW2 = getOrCreateWerewolfSheet(ss);
        var newSteal = {
          id: "st_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
          time: new Date().toISOString(),
          wolfEmail: callerEmail,
          wolfName: callerName,
          victimEmail: victimEmail,
          victimName: modRes.playerName || "同學",
          victimCls: modRes.playerCls || "",
          heroId: heroId,
          heroName: heroName,
          mode: modRes.mode,
          savedByWitch: false,
          notified: false
        };
        todayRec.steals.push(newSteal);
        myStealsBefore.push(newSteal);
        shW2.getRange(todayRec.rowIdx, 5).setValue(JSON.stringify(todayRec.steals));
        shW2.getRange(todayRec.rowIdx, 7).setValue(new Date());

        var shBatW = ss.getSheetByName("ArenaBattles") || ss.insertSheet("ArenaBattles");
        if (shBatW.getLastRow() === 0) {
          shBatW.appendRow(["Time", "WinnerEmail", "WinnerName", "LoserName", "StolenHero"]);
        }
        shBatW.appendRow([new Date(), callerEmail, callerName, modRes.playerName || "同學", "🐺[真搶] " + heroName]);

        return jsonOut({
          ok: true,
          mode: modRes.mode,
          heroId: heroId,
          heroName: heroName,
          victimEmail: victimEmail,
          victimName: modRes.playerName || "同學",
          stealsTodayCount: myStealsBefore.length,
          maxSteals: WEREWOLF_MAX_STEALS,
          stolenVictims: myStealsBefore.map(function (x) { return String(x.victimEmail || "").toLowerCase(); })
        });
      } finally {
        wLock.releaseLock();
      }
    }

    // 分流 3D-2：🛡️ 守衛發動守護（每日最多 2 位，可守自己）
    if (data.action === "werewolf_guard") {
      var gLock = LockService.getScriptLock();
      gLock.waitLock(5000);
      try {
        var gInfo = ensureTodayWerewolf(ss, false);
        var gToday = gInfo.today;
        if (!gToday || !gToday.enabled) return jsonOut({ ok: false, error: "werewolf_disabled" });
        var gCaller = String(data.email || "").trim().toLowerCase();
        var gObj = gToday.roles && gToday.roles.guard;
        if (!gObj || String(gObj.email || "").toLowerCase() !== gCaller) {
          return jsonOut({ ok: false, error: "not_guard" });
        }
        if ((gObj.protected || []).length >= GUARD_MAX_PROTECT) {
          return jsonOut({ ok: false, error: "guard_limit_reached" });
        }
        var gTarget = String(data.targetEmail || "").trim().toLowerCase();
        if (!gTarget) return jsonOut({ ok: false, error: "invalid_target" });
        for (var gp = 0; gp < gObj.protected.length; gp++) {
          if (String(gObj.protected[gp].email || "").toLowerCase() === gTarget) {
            return jsonOut({ ok: false, error: "already_protected" });
          }
        }
        var studentsG = listArenaStudents(ss);
        var targetStu = null;
        for (var si = 0; si < studentsG.length; si++) {
          if (studentsG[si].email.toLowerCase() === gTarget) { targetStu = studentsG[si]; break; }
        }
        if (!targetStu) return jsonOut({ ok: false, error: "target_not_found" });
        gObj.protected.push({
          email: targetStu.email,
          name: targetStu.name,
          cls: targetStu.cls,
          time: new Date().toISOString()
        });
        var shWG2 = getOrCreateWerewolfSheet(ss);
        shWG2.getRange(gToday.rowIdx, 8).setValue(JSON.stringify(gToday.roles));
        shWG2.getRange(gToday.rowIdx, 7).setValue(new Date());
        return jsonOut({
          ok: true,
          targetName: targetStu.name,
          werewolf: buildWerewolfPayloadForUser(ss, gInfo, gCaller, true, false)
        });
      } finally {
        gLock.releaseLock();
      }
    }

    // 分流 3D-3：🧪 女巫使用解藥（還原受害者被搶卡片 ＋ 從狼人收回該卡 ＋ 獎 150 金幣）
    if (data.action === "werewolf_witch_heal") {
      var whLock = LockService.getScriptLock();
      whLock.waitLock(5000);
      try {
        var whInfo = ensureTodayWerewolf(ss, false);
        var whToday = whInfo.today;
        if (!whToday || !whToday.enabled) return jsonOut({ ok: false, error: "werewolf_disabled" });
        var whCaller = String(data.email || "").trim().toLowerCase();
        var whObj = whToday.roles && whToday.roles.witch;
        if (!whObj || String(whObj.email || "").toLowerCase() !== whCaller) {
          return jsonOut({ ok: false, error: "not_witch" });
        }
        if (whObj.healUsed) return jsonOut({ ok: false, error: "heal_already_used" });
        var stealId = String(data.stealId || "").trim();
        var targetSteal = null;
        for (var sti = 0; sti < whToday.steals.length; sti++) {
          var candId = whToday.steals[sti].id || ("st_" + sti);
          if (candId === stealId) { targetSteal = whToday.steals[sti]; break; }
        }
        if (!targetSteal) return jsonOut({ ok: false, error: "steal_not_found" });
        if (targetSteal.savedByWitch) return jsonOut({ ok: false, error: "already_saved" });

        // 1) 還原受害者卡片
        modifyArenaPlayerSave(ss, targetSteal.victimEmail, { restoreCard: { heroId: targetSteal.heroId } });
        // 2) 從該狼人卡庫收回已搶走的卡片（防刷卡）
        if (targetSteal.wolfEmail) {
          modifyArenaPlayerSave(ss, targetSteal.wolfEmail, { removeCardId: targetSteal.heroId, ignoreMinProtection: true });
        }
        // 3) 發放女巫救人金幣獎勵
        modifyArenaPlayerSave(ss, whCaller, { addCoins: ROLE_REWARD_COINS.witchHeal });

        targetSteal.savedByWitch = true;
        whObj.healUsed = true;
        whObj.healInfo = {
          victimEmail: targetSteal.victimEmail,
          victimName: targetSteal.victimName,
          heroName: targetSteal.heroName,
          time: new Date().toISOString()
        };
        whToday.roles.events.push({
          id: "ev_" + Date.now() + "_s",
          targetEmail: targetSteal.victimEmail,
          type: "saved",
          title: "🧪 女巫解藥奇蹟救回！",
          detail: "神秘女巫動用了解藥，幫你把被搶走的【" + (targetSteal.heroName || targetSteal.heroId) + "】原封不動還原到卡庫！",
          coins: 0,
          time: new Date().toISOString(),
          notified: false
        });
        if (targetSteal.wolfEmail) {
          whToday.roles.events.push({
            id: "ev_" + Date.now() + "_r",
            targetEmail: targetSteal.wolfEmail,
            type: "recalled",
            title: "🧪 獵物被女巫解藥收回！",
            detail: "你今日從「" + (targetSteal.victimName || "同學") + "」搶走的【" + (targetSteal.heroName || targetSteal.heroId) + "】已被女巫用解藥奪回！",
            coins: 0,
            time: new Date().toISOString(),
            notified: false
          });
        }
        var shWH = getOrCreateWerewolfSheet(ss);
        shWH.getRange(whToday.rowIdx, 5).setValue(JSON.stringify(whToday.steals));
        shWH.getRange(whToday.rowIdx, 8).setValue(JSON.stringify(whToday.roles));
        shWH.getRange(whToday.rowIdx, 7).setValue(new Date());
        return jsonOut({
          ok: true,
          coinsAwarded: ROLE_REWARD_COINS.witchHeal,
          victimName: targetSteal.victimName,
          heroName: targetSteal.heroName,
          werewolf: buildWerewolfPayloadForUser(ss, whInfo, whCaller, true, false)
        });
      } finally {
        whLock.releaseLock();
      }
    }

    // 分流 3D-4：☠️ 女巫使用毒藥（刺激版：毒中狼人封鎖今日搶卡＋扣 1 張非 UR 卡＋獎 200 金幣；毒錯好人亦扣 1 張卡）
    if (data.action === "werewolf_witch_poison") {
      var wpLock = LockService.getScriptLock();
      wpLock.waitLock(5000);
      try {
        var wpInfo = ensureTodayWerewolf(ss, false);
        var wpToday = wpInfo.today;
        if (!wpToday || !wpToday.enabled) return jsonOut({ ok: false, error: "werewolf_disabled" });
        var wpCaller = String(data.email || "").trim().toLowerCase();
        var wpObj = wpToday.roles && wpToday.roles.witch;
        if (!wpObj || String(wpObj.email || "").toLowerCase() !== wpCaller) {
          return jsonOut({ ok: false, error: "not_witch" });
        }
        if (wpObj.poisonUsed) return jsonOut({ ok: false, error: "poison_already_used" });
        var wpTarget = String(data.targetEmail || "").trim().toLowerCase();
        if (!wpTarget || wpTarget === wpCaller) return jsonOut({ ok: false, error: "invalid_target" });

        var studentsP = listArenaStudents(ss);
        var pStu = null;
        for (var pi = 0; pi < studentsP.length; pi++) {
          if (studentsP[pi].email.toLowerCase() === wpTarget) { pStu = studentsP[pi]; break; }
        }
        if (!pStu) return jsonOut({ ok: false, error: "target_not_found" });

        var hitWolf = findWolfInRec(wpToday, wpTarget);
        var cardLoss = modifyArenaPlayerSave(ss, wpTarget, { removeRandomCard: true });
        var lostHeroId = (cardLoss && cardLoss.heroId) ? cardLoss.heroId : "";
        var coinsAwarded = 0;

        if (hitWolf) {
          hitWolf.poisoned = true;
          coinsAwarded = ROLE_REWARD_COINS.witchPoisonWolf;
          modifyArenaPlayerSave(ss, wpCaller, { addCoins: coinsAwarded });
          wpToday.roles.events.push({
            id: "ev_" + Date.now() + "_pw",
            targetEmail: wpTarget,
            type: "poisoned_wolf",
            title: "☠️ 你被女巫毒中了！",
            detail: "女巫精準識破了你的狼人身分！你今日剩餘搶卡權已被封鎖" + (lostHeroId ? "，並損失了 1 張卡片（" + lostHeroId + "）！" : "！"),
            coins: 0,
            time: new Date().toISOString(),
            notified: false
          });
        } else {
          wpToday.roles.events.push({
            id: "ev_" + Date.now() + "_pi",
            targetEmail: wpTarget,
            type: "poisoned_innocent",
            title: "🧪 你誤中了女巫的毒藥！",
            detail: "女巫誤把你當成狼人投放了毒藥" + (lostHeroId ? "，你不慎損失了 1 張卡片（" + lostHeroId + "）！" : "（幸好你的卡庫受新手／UR 保護，未損失卡片）！"),
            coins: 0,
            time: new Date().toISOString(),
            notified: false
          });
        }

        wpObj.poisonUsed = true;
        wpObj.poisonInfo = {
          targetEmail: pStu.email,
          targetName: pStu.name,
          isWolf: Boolean(hitWolf),
          lostHeroName: lostHeroId,
          time: new Date().toISOString()
        };
        var shWP = getOrCreateWerewolfSheet(ss);
        shWP.getRange(wpToday.rowIdx, 8).setValue(JSON.stringify(wpToday.roles));
        shWP.getRange(wpToday.rowIdx, 7).setValue(new Date());
        return jsonOut({
          ok: true,
          targetName: pStu.name,
          isWolf: Boolean(hitWolf),
          lostHeroId: lostHeroId,
          coinsAwarded: coinsAwarded,
          werewolf: buildWerewolfPayloadForUser(ss, wpInfo, wpCaller, true, false)
        });
      } finally {
        wpLock.releaseLock();
      }
    }

    // 分流 3D-5：🔮 預言家查驗身分（每日最多 2 位，純私密顯示，查中狼人獎 150 金幣）
    if (data.action === "werewolf_seer_check") {
      var scLock = LockService.getScriptLock();
      scLock.waitLock(5000);
      try {
        var scInfo = ensureTodayWerewolf(ss, false);
        var scToday = scInfo.today;
        if (!scToday || !scToday.enabled) return jsonOut({ ok: false, error: "werewolf_disabled" });
        var scCaller = String(data.email || "").trim().toLowerCase();
        var scObj = scToday.roles && scToday.roles.seer;
        if (!scObj || String(scObj.email || "").toLowerCase() !== scCaller) {
          return jsonOut({ ok: false, error: "not_seer" });
        }
        if ((scObj.checks || []).length >= SEER_MAX_CHECKS) {
          return jsonOut({ ok: false, error: "seer_limit_reached" });
        }
        var scTarget = String(data.targetEmail || "").trim().toLowerCase();
        if (!scTarget || scTarget === scCaller) return jsonOut({ ok: false, error: "invalid_target" });
        for (var ci = 0; ci < scObj.checks.length; ci++) {
          if (String(scObj.checks[ci].email || "").toLowerCase() === scTarget) {
            return jsonOut({ ok: false, error: "already_checked" });
          }
        }
        var studentsS = listArenaStudents(ss);
        var sStu = null;
        for (var sj = 0; sj < studentsS.length; sj++) {
          if (studentsS[sj].email.toLowerCase() === scTarget) { sStu = studentsS[sj]; break; }
        }
        if (!sStu) return jsonOut({ ok: false, error: "target_not_found" });

        var foundWolf = Boolean(findWolfInRec(scToday, scTarget));
        var seerCoins = foundWolf ? ROLE_REWARD_COINS.seerFoundWolf : 0;
        if (seerCoins > 0) {
          modifyArenaPlayerSave(ss, scCaller, { addCoins: seerCoins });
        }
        scObj.checks.push({
          email: sStu.email,
          name: sStu.name,
          cls: sStu.cls,
          isWolf: foundWolf,
          time: new Date().toISOString()
        });
        var shWS = getOrCreateWerewolfSheet(ss);
        shWS.getRange(scToday.rowIdx, 8).setValue(JSON.stringify(scToday.roles));
        shWS.getRange(scToday.rowIdx, 7).setValue(new Date());
        return jsonOut({
          ok: true,
          targetName: sStu.name,
          isWolf: foundWolf,
          coinsAwarded: seerCoins,
          werewolf: buildWerewolfPayloadForUser(ss, scInfo, scCaller, true, false)
        });
      } finally {
        scLock.releaseLock();
      }
    }

    // 分流 3I：教師後台管理《數學 8 味》免登入封測邀請連結（須管理員授權）
    if (data.action === "math8_invite_config") {
      var authM8 = verifyAdminRequest(data.idToken, data.adminKey, ss);
      if (!authM8.ok) return jsonOut(authM8);
      var m8Props = PropertiesService.getScriptProperties();
      var curM8 = getMath8InviteState();
      var nxtCode = curM8.code;
      var nxtEnabled = curM8.enabled;
      if (data.regenerate) {
        nxtCode = generateMath8InviteCode();
        nxtEnabled = true;
      }
      if (typeof data.enabled === "boolean") nxtEnabled = data.enabled;
      if (!nxtCode && nxtEnabled) nxtCode = generateMath8InviteCode();
      m8Props.setProperty("MATH8_INVITE_CODE", nxtCode);
      m8Props.setProperty("MATH8_INVITE_ENABLED", nxtEnabled ? "1" : "0");
      var updM8 = getMath8InviteState();
      logAdminAudit(ss, authM8.actor, data.regenerate ? "重新生成數學8味免登入邀請連結" : ("更新數學8味邀請連結狀態：" + updM8.enabled));
      return jsonOut({ ok: true, invite: updM8 });
    }

    // 分流 3H：教師後台管理《DSE 討伐戰》免登入封測邀請連結（須管理員授權）
    if (data.action === "dse_quest_invite_config") {
      var authInv = verifyAdminRequest(data.idToken, data.adminKey, ss);
      if (!authInv.ok) return jsonOut(authInv);
      var invProps = PropertiesService.getScriptProperties();
      var curInv = getDseQuestInviteState();
      var nextCode = curInv.code;
      var nextEnabled = curInv.enabled;
      if (data.regenerate) {
        nextCode = generateDseQuestInviteCode();
        nextEnabled = true;
      } else if (typeof data.customCode === "string" && data.customCode.trim()) {
        var cleaned = data.customCode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "").slice(0, 32);
        if (cleaned.length < 6) {
          return jsonOut({ ok: false, error: "code_too_short" });
        }
        nextCode = cleaned;
        if (typeof data.enabled !== "boolean") nextEnabled = true;
      }
      if (typeof data.enabled === "boolean") {
        nextEnabled = data.enabled;
      }
      if (!nextCode && nextEnabled) {
        nextCode = generateDseQuestInviteCode();
      }
      invProps.setProperty("DSE_QUEST_INVITE_CODE", nextCode);
      invProps.setProperty("DSE_QUEST_INVITE_ENABLED", nextEnabled ? "1" : "0");
      if (typeof data.unlockAllZones === "boolean") {
        invProps.setProperty("DSE_QUEST_INVITE_UNLOCK_ALL", data.unlockAllZones ? "1" : "0");
      }
      var updatedInv = getDseQuestInviteState();
      logAdminAudit(ss, authInv.actor, data.regenerate ? "重新生成討伐戰免登入邀請連結" : ("更新討伐戰邀請連結狀態：" + updatedInv.enabled));
      return jsonOut({ ok: true, invite: updatedInv });
    }

    // 分流 3G：教師後台重置／更新《DSE 討伐戰》全校世界王（須管理員授權）
    if (data.action === "dse_quest_worldboss_reset") {
      var authDQ = verifyAdminRequest(data.idToken, data.adminKey, ss);
      if (!authDQ.ok) return jsonOut(authDQ);
      var dqWbLock = LockService.getScriptLock();
      dqWbLock.waitLock(5000);
      try {
        var wbName = cleanText(data.name, 60) || "期終考・微積分魔龍 Leviathan";
        var wbMax = Math.max(500, Math.min(500000, Math.round(Number(data.maxHp) || 10000)));
        var shWBR = ss.getSheetByName("DSEQuestWorldBoss") || ss.insertSheet("DSEQuestWorldBoss");
        if (shWBR.getLastRow() === 0) {
          shWBR.appendRow(["Name", "HP", "MaxHP", "Hits"]);
        }
        shWBR.getRange(2, 1, 1, 4).setValues([[wbName, wbMax, wbMax, 0]]);
        logAdminAudit(ss, authDQ.actor, "重置討伐戰世界王：" + wbName + " (" + wbMax + " HP)");
        return jsonOut({ ok: true, worldBoss: { name: wbName, hp: wbMax, maxHp: wbMax, hits: 0 } });
      } finally {
        dqWbLock.releaseLock();
      }
    }

    // 分流 3E：教師後台控制今日數學狼人（重抽／啟用暫停，須管理員授權）
    if (data.action === "admin_werewolf") {
      var authWolf = verifyAdminRequest(data.idToken, data.adminKey, ss);
      if (!authWolf.ok) return jsonOut(authWolf);
      var awInfo = ensureTodayWerewolf(ss, Boolean(data.reroll));
      if (awInfo.today && awInfo.today.rowIdx > 0 && typeof data.enabled === "boolean") {
        var shWA = getOrCreateWerewolfSheet(ss);
        shWA.getRange(awInfo.today.rowIdx, 6).setValue(data.enabled);
        shWA.getRange(awInfo.today.rowIdx, 7).setValue(new Date());
        awInfo.today.enabled = data.enabled;
      }
      logAdminAudit(ss, authWolf.actor, data.reroll ? "重抽今日狼人" : ("切換狼人模式：" + data.enabled));
      return jsonOut({
        ok: true,
        werewolf: {
          cycleDate: awInfo.cycleDate,
          today: awInfo.today,
          prev: awInfo.prev
        }
      });
    }

    // 分流 3F：教師後台一鍵重置異常存檔／刪除測試列（須管理員授權）
    if (data.action === "admin_reset_arena") {
      var authReset = verifyAdminRequest(data.idToken, data.adminKey, ss);
      if (!authReset.ok) return jsonOut(authReset);
      var rLock = LockService.getScriptLock();
      rLock.waitLock(5000);
      try {
        var rEmail = String(data.email || "").trim().toLowerCase();
        var rMode = String(data.mode || "reset");
        if (!rEmail) return jsonOut({ ok: false, error: "missing_email" });
        var shGR = ss.getSheetByName("ArenaGyms");
        if (!shGR) return jsonOut({ ok: false, error: "sheet_not_found" });
        var rVals = shGR.getDataRange().getValues();
        var rIdx = -1;
        var rName = "";
        for (var ri = 1; ri < rVals.length; ri++) {
          if (String(rVals[ri][0] || "").trim().toLowerCase() === rEmail) {
            rIdx = ri + 1;
            rName = String(rVals[ri][1] || "");
            break;
          }
        }
        if (rIdx < 0) return jsonOut({ ok: false, error: "player_not_found" });

        var logShR = ss.getSheetByName("ActivityLogs") || ss.insertSheet("ActivityLogs");
        if (logShR.getLastRow() === 0) {
          logShR.appendRow(["ServerTime", "Role", "Name", "Email", "Page", "DurationSec"]);
        }
        if (rMode === "delete") {
          shGR.deleteRow(rIdx);
          logShR.appendRow([new Date(), "admin", cleanText(rName, 40), cleanText(rEmail, 80), "🗑️ 教師後台刪除異常測試列", 1]);
          return jsonOut({ ok: true, mode: "delete", email: rEmail });
        }
        var freshSave = {
          cards: {
            galois:      { stars: 1, count: 1 },
            descartes:   { stars: 1, count: 1 },
            nightingale: { stars: 1, count: 1 }
          },
          team: ["galois", "descartes", "nightingale"],
          items: { calc_fx50: 1 },
          equips: { galois: "calc_fx50" },
          coins: 120,
          bag: { cut_5050: 2, trick_lens: 2, hp_potion: 2, ki_drink: 1, exam_amulet: 1 },
          tickets: 3,
          lastDailyDraw: "",
          wins: 0,
          losses: 0,
          updatedAt: Date.now(),
          _serverModified: true
        };
        var freshTeam = [
          { id: "galois", stars: 1 },
          { id: "descartes", stars: 1 },
          { id: "nightingale", stars: 1 }
        ];
        shGR.getRange(rIdx, 4, 1, 5).setValues([[
          JSON.stringify(freshTeam), 0, 0, new Date(), JSON.stringify(freshSave)
        ]]);
        logShR.appendRow([new Date(), "admin", cleanText(rName, 40), cleanText(rEmail, 80), "🔄 教師後台重置為乾淨新手存檔", 1]);
        return jsonOut({ ok: true, mode: "reset", email: rEmail });
      } finally {
        rLock.releaseLock();
      }
    }

    // 分流 4：DSE MC 單科新成績（封堵未知 action 漏穿、自動拆班別、30 秒重複攔截）
    if (data.action && data.action !== "mc_score") {
      return jsonOut({ ok: false, error: "unknown_action:" + String(data.action).slice(0, 40) });
    }
    var topic = String(data.topic || "").trim();
    if (!topic) {
      return jsonOut({ ok: false, error: "missing_topic" });
    }
    var sheet = getOrCreateTopicSheet(topic);
    var now = new Date();
    var nowMs = now.getTime();
    var cleanName = cleanText(data.name || "無名勇士", 40) || "無名勇士";
    var resolvedCls = extractClassFromName(data.name || cleanName, data.cls);
    var safeScore = Math.max(0, Number(data.score) || 0);
    var safeAcc = Math.max(0, Math.min(100, Number(data.acc) || 0));
    var lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      var checkCount = Math.min(5, lastRow - 1);
      var recentRows = sheet.getRange(lastRow - checkCount + 1, 1, checkCount, 5).getValues();
      for (var dr = 0; dr < recentRows.length; dr++) {
        var prevRow = recentRows[dr];
        var prevMs = prevRow[0] instanceof Date ? prevRow[0].getTime() : new Date(prevRow[0]).getTime();
        if (isFinite(prevMs) && Math.abs(nowMs - prevMs) <= 30000 &&
            String(prevRow[1]) === cleanName &&
            (Number(prevRow[3]) || 0) === safeScore &&
            (Number(prevRow[4]) || 0) === safeAcc) {
          return jsonOut({ ok: true, deduped: true });
        }
      }
    }
    sheet.appendRow([
      now,
      cleanName,
      resolvedCls,
      safeScore,
      safeAcc,
      cleanText(data.grade, 8),
      cleanText(data.mode, 16),
      cleanText(data.seed, 20)
    ]);
    return jsonOut({ ok: true });
  } catch (err) {
    return jsonOut({ ok: false, error: String(err) });
  }
}
