// 5D 劇組總控台互動邏輯

const STORAGE_KEYS = {
  unlocked: "5d_hub_unlocked_v1",
  tasks: "5d_hub_tasks_v1",
  props: "5d_hub_props_v1",
  discussions: "5d_hub_discussions_v1",
  googleLinks: "5d_hub_google_links_v1"
};

let state = {
  tasks: loadStore(STORAGE_KEYS.tasks, INITIAL_TASKS),
  props: loadStore(STORAGE_KEYS.props, INITIAL_PROPS),
  discussions: loadStore(STORAGE_KEYS.discussions, INITIAL_DISCUSSIONS),
  googleLinks: loadStore(STORAGE_KEYS.googleLinks, APP_CONFIG.defaultGoogleLinks),
  cueFilter: "all",
  taskFilter: "all",
  propFilter: "all",
  discussFilter: "all"
};

function loadStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
  } catch {
    return JSON.parse(JSON.stringify(fallback));
  }
}

function saveStore(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

function getDept(id) {
  return DEPARTMENTS.find(d => d.id === id) || { id, name: id, icon: "📌", color: "#64748b" };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// 1. 密碼鎖邏輯 (5D607)
function initGate() {
  const overlay = document.getElementById("gateOverlay");
  const input = document.getElementById("passcodeInput");
  const err = document.getElementById("gateError");
  const btn = document.getElementById("unlockBtn");

  if (sessionStorage.getItem(STORAGE_KEYS.unlocked) === "true") {
    overlay.style.display = "none";
    return;
  }

  function tryUnlock() {
    const val = input.value.trim();
    if (val.toUpperCase() === APP_CONFIG.passcode.toUpperCase()) {
      sessionStorage.setItem(STORAGE_KEYS.unlocked, "true");
      overlay.style.display = "none";
    } else {
      err.textContent = "密碼唔啱喎！請輸入 5D 班內密碼。";
      input.value = "";
      input.focus();
    }
  }

  btn.addEventListener("click", tryUnlock);
  input.addEventListener("keydown", e => {
    if (e.key === "Enter") tryUnlock();
  });
}

// 2. 匯演倒數計時
function initCountdown() {
  const pill = document.getElementById("countdownPill");
  const target = new Date(APP_CONFIG.showDateISO).getTime();

  function update() {
    const now = Date.now();
    const diff = target - now;
    if (diff <= 0) {
      pill.textContent = "🎉 今日就係匯演日！5D 加油！";
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    pill.textContent = `🔥 距離 12月22日匯演：仲有 ${days} 日 ${hours} 小時`;
  }
  update();
  setInterval(update, 60000);
}

// 3. 分頁切換
function initTabs() {
  const tabs = document.querySelectorAll(".nav-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`tab-${tab.dataset.tab}`).classList.add("active");
    });
  });
}

// 4. 總部大廳儀表板
function renderDashboard() {
  const doneTasks = state.tasks.filter(t => t.done).length;
  document.getElementById("statTasks").textContent = `${doneTasks} / ${state.tasks.length}`;

  const doneProps = state.props.filter(p => p.status === "done").length;
  document.getElementById("statProps").textContent = `${doneProps} / ${state.props.length}`;

  const progressHtml = DEPARTMENTS.map(d => {
    const deptTasks = state.tasks.filter(t => t.dept === d.id);
    const deptDone = deptTasks.filter(t => t.done).length;
    const pct = deptTasks.length ? Math.round((deptDone / deptTasks.length) * 100) : 0;
    return `
      <div class="progress-row">
        <div class="progress-label">
          <span>${d.icon} ${d.name}</span>
          <span>${deptDone}/${deptTasks.length} (${pct}%)</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%;background:${d.color};"></div>
        </div>
      </div>
    `;
  }).join("");
  document.getElementById("deptProgressList").innerHTML = progressHtml;

  const links = state.googleLinks;
  const quickItems = [
    { label: "📜 劇本 Google Docs（一齊改劇本）", url: links.scriptDocUrl },
    { label: "📁 5D 主 Google Drive 資料夾", url: links.driveFolderUrl },
    { label: "🎵 音效 / 投影素材資料夾", url: links.avAssetsUrl },
    { label: "🎥 排練影片資料夾", url: links.rehearsalVideosUrl }
  ];

  document.getElementById("quickLinksBox").innerHTML = quickItems.map(item => {
    if (item.url) {
      return `<a href="${escapeHtml(item.url)}" target="_blank" class="btn btn-outline" style="justify-content:space-between;"><span>${item.label}</span><span>↗</span></a>`;
    }
    return `<button class="btn btn-outline" style="justify-content:space-between;opacity:0.6;" onclick="openLinksModal()"><span>${item.label}</span><span style="font-size:0.78rem;">未設定</span></button>`;
  }).join("");
}

// 5. 互動時間軸 (Cue Sheet) + 排練計時器
let swSeconds = 0;
let swInterval = null;

function initStopwatch() {
  const display = document.getElementById("stopwatchDisplay");
  const startBtn = document.getElementById("swStartBtn");
  const resetBtn = document.getElementById("swResetBtn");

  function renderSw() {
    const m = String(Math.floor(swSeconds / 60)).padStart(2, "0");
    const s = String(swSeconds % 60).padStart(2, "0");
    display.textContent = `${m}:${s}`;
    display.className = "stopwatch-time " + (swSeconds <= 300 ? "sw-ok" : swSeconds <= 420 ? "sw-warn" : "sw-over");
  }

  startBtn.addEventListener("click", () => {
    if (swInterval) {
      clearInterval(swInterval);
      swInterval = null;
      startBtn.textContent = "▶ 繼續計時";
    } else {
      swInterval = setInterval(() => {
        swSeconds++;
        renderSw();
      }, 1000);
      startBtn.textContent = "⏸ 暫停";
    }
  });

  resetBtn.addEventListener("click", () => {
    clearInterval(swInterval);
    swInterval = null;
    swSeconds = 0;
    startBtn.textContent = "▶ 開始計時";
    renderSw();
  });
}

function renderCueSheet() {
  const filterBar = document.getElementById("cueDeptFilters");
  filterBar.innerHTML = `<button class="pill ${state.cueFilter === "all" ? "active" : ""}" onclick="setCueFilter('all')">全部部門</button>` +
    DEPARTMENTS.map(d => `<button class="pill ${state.cueFilter === d.id ? "active" : ""}" onclick="setCueFilter('${d.id}')">${d.icon} ${d.name}</button>`).join("");

  const filtered = state.cueFilter === "all"
    ? CUE_SHEET
    : CUE_SHEET.filter(c => c.depts.includes(state.cueFilter));

  document.getElementById("cueList").innerHTML = filtered.map(c => {
    const details = state.cueFilter === "all"
      ? c.details
      : c.details.filter(d => d.dept === state.cueFilter);

    const detailHtml = details.map(item => {
      const dept = getDept(item.dept);
      return `
        <div class="cue-detail-item">
          <span class="dept-tag" style="background:${dept.color}22;color:${dept.color};border:1px solid ${dept.color}55;">${dept.icon} ${dept.name}</span>
          <span>${escapeHtml(item.text)}</span>
        </div>
      `;
    }).join("");

    const refHtml = c.refLink
      ? `<div style="margin-top:8px;"><a href="${escapeHtml(c.refLink.url)}" target="_blank" class="btn btn-outline btn-sm">🎬 ${escapeHtml(c.refLink.label)} ↗</a></div>`
      : "";

    return `
      <div class="cue-card">
        <div class="cue-top">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="cue-time">${escapeHtml(c.time)}</span>
            <strong>${escapeHtml(c.segment)}</strong>
          </div>
          <span class="cue-act">${escapeHtml(c.act)} ${escapeHtml(c.actTitle)}</span>
        </div>
        <div class="cue-summary">${escapeHtml(c.summary)}</div>
        ${detailHtml}
        ${refHtml}
      </div>
    `;
  }).join("");
}

window.setCueFilter = function(deptId) {
  state.cueFilter = deptId;
  renderCueSheet();
};

// 6. 部門任務 & 道具表
function initTaskControls() {
  const deptOpts = DEPARTMENTS.map(d => `<option value="${d.id}">${d.icon} ${d.name}</option>`).join("");
  document.getElementById("newTaskDept").innerHTML = deptOpts;
  document.getElementById("postDept").innerHTML = deptOpts;

  document.getElementById("addTaskBtn").addEventListener("click", () => {
    const dept = document.getElementById("newTaskDept").value;
    const title = document.getElementById("newTaskTitle").value.trim();
    const assignee = document.getElementById("newTaskAssignee").value.trim() || getDept(dept).name;
    if (!title) return;
    state.tasks.unshift({ id: "t-" + Date.now(), dept, title, assignee, done: false });
    saveStore(STORAGE_KEYS.tasks, state.tasks);
    document.getElementById("newTaskTitle").value = "";
    document.getElementById("newTaskAssignee").value = "";
    renderTasks();
    renderDashboard();
  });

  document.querySelectorAll("#propFilterBar .pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#propFilterBar .pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.propFilter = btn.dataset.pfilter;
      renderProps();
    });
  });
}

function renderTasks() {
  const filterBar = document.getElementById("taskDeptFilters");
  filterBar.innerHTML = `<button class="pill ${state.taskFilter === "all" ? "active" : ""}" onclick="setTaskFilter('all')">全部</button>` +
    DEPARTMENTS.map(d => `<button class="pill ${state.taskFilter === d.id ? "active" : ""}" onclick="setTaskFilter('${d.id}')">${d.icon} ${d.name}</button>`).join("");

  const list = state.taskFilter === "all" ? state.tasks : state.tasks.filter(t => t.dept === state.taskFilter);
  document.getElementById("taskList").innerHTML = list.map(t => {
    const dept = getDept(t.dept);
    return `
      <div class="task-item">
        <input type="checkbox" ${t.done ? "checked" : ""} onchange="toggleTask('${t.id}')" />
        <div style="flex:1;">
          <div class="${t.done ? "task-done" : ""}">${escapeHtml(t.title)}</div>
          <div style="font-size:0.78rem;color:var(--text-muted);margin-top:3px;">
            <span class="dept-tag" style="background:${dept.color}22;color:${dept.color};">${dept.icon} ${dept.name}</span>
            <span style="margin-left:6px;">負責人：${escapeHtml(t.assignee)}</span>
          </div>
        </div>
        <button class="btn btn-outline btn-sm" onclick="deleteTask('${t.id}')" title="刪除">✕</button>
      </div>
    `;
  }).join("") || `<div style="color:var(--text-muted);font-size:0.9rem;">暫時冇任務。</div>`;
}

window.setTaskFilter = function(deptId) {
  state.taskFilter = deptId;
  renderTasks();
};

window.toggleTask = function(id) {
  const t = state.tasks.find(x => x.id === id);
  if (t) {
    t.done = !t.done;
    saveStore(STORAGE_KEYS.tasks, state.tasks);
    renderTasks();
    renderDashboard();
  }
};

window.deleteTask = function(id) {
  state.tasks = state.tasks.filter(x => x.id !== id);
  saveStore(STORAGE_KEYS.tasks, state.tasks);
  renderTasks();
  renderDashboard();
};

function renderProps() {
  const list = state.propFilter === "all"
    ? state.props
    : state.props.filter(p => p.method.includes(state.propFilter) || (state.propFilter === "紙皮" && p.method.includes("A4")));

  const statusMeta = {
    todo: { label: "未開始", cls: "status-todo" },
    doing: { label: "製作/採購中", cls: "status-doing" },
    done: { label: "已完成", cls: "status-done" }
  };

  document.getElementById("propsTableBody").innerHTML = list.map(p => {
    const st = statusMeta[p.status] || statusMeta.todo;
    return `
      <tr>
        <td>${escapeHtml(p.category)}</td>
        <td><strong>${escapeHtml(p.role)}</strong></td>
        <td>${escapeHtml(p.item)}</td>
        <td>${escapeHtml(p.method)}</td>
        <td><button class="status-btn ${st.cls}" onclick="cyclePropStatus('${p.id}')">${st.label}</button></td>
      </tr>
    `;
  }).join("");
}

window.cyclePropStatus = function(id) {
  const order = ["todo", "doing", "done"];
  const p = state.props.find(x => x.id === id);
  if (p) {
    p.status = order[(order.indexOf(p.status) + 1) % order.length];
    saveStore(STORAGE_KEYS.props, state.props);
    renderProps();
    renderDashboard();
  }
};

// 7. Google 檔案協作室 (自動轉換 Embed URL)
function toGoogleDocEmbed(url) {
  if (!url) return "";
  const match = url.match(/\/document\/d\/([a-zA-Z0-9_-]+)/);
  if (match) return `https://docs.google.com/document/d/${match[1]}/preview`;
  return url;
}

function toGoogleDriveEmbed(url) {
  if (!url) return "";
  const match = url.match(/\/folders\/([a-zA-Z0-9_-]+)/);
  if (match) return `https://drive.google.com/embeddedfolderview?id=${match[1]}#grid`;
  return "";
}

function renderGoogleHub() {
  const { scriptDocUrl, driveFolderUrl } = state.googleLinks;
  const docExt = document.getElementById("openDocExternal");
  const driveExt = document.getElementById("openDriveExternal");
  const docBox = document.getElementById("docEmbedContainer");
  const driveBox = document.getElementById("driveEmbedContainer");

  if (scriptDocUrl) {
    docExt.style.display = "inline-flex";
    docExt.href = scriptDocUrl;
    docBox.innerHTML = `<iframe class="embed-box" src="${escapeHtml(toGoogleDocEmbed(scriptDocUrl))}"></iframe>`;
  } else {
    docExt.style.display = "none";
    docBox.innerHTML = `
      <div class="empty-embed">
        <div>未連結 Google Docs 劇本</div>
        <button class="btn btn-gold btn-sm" onclick="openLinksModal()">貼上 Google Docs 連結</button>
      </div>`;
  }

  if (driveFolderUrl) {
    driveExt.style.display = "inline-flex";
    driveExt.href = driveFolderUrl;
    const embedUrl = toGoogleDriveEmbed(driveFolderUrl);
    driveBox.innerHTML = embedUrl
      ? `<iframe class="embed-box" src="${escapeHtml(embedUrl)}"></iframe>`
      : `<div class="empty-embed"><a href="${escapeHtml(driveFolderUrl)}" target="_blank" class="btn btn-primary">打開 Google Drive</a></div>`;
  } else {
    driveExt.style.display = "none";
    driveBox.innerHTML = `
      <div class="empty-embed">
        <div>未連結 Google Drive 資料夾（放音效、投影素材、排練片）</div>
        <button class="btn btn-primary btn-sm" onclick="openLinksModal()">貼上 Google Drive 連結</button>
      </div>`;
  }
}

// Modal 控制
window.openLinksModal = function() {
  document.getElementById("inputScriptDocUrl").value = state.googleLinks.scriptDocUrl || "";
  document.getElementById("inputDriveFolderUrl").value = state.googleLinks.driveFolderUrl || "";
  document.getElementById("inputAvAssetsUrl").value = state.googleLinks.avAssetsUrl || "";
  document.getElementById("inputRehearsalUrl").value = state.googleLinks.rehearsalVideosUrl || "";
  document.getElementById("linksModal").classList.add("open");
};

window.closeLinksModal = function() {
  document.getElementById("linksModal").classList.remove("open");
};

window.saveGoogleLinks = function() {
  state.googleLinks = {
    scriptDocUrl: document.getElementById("inputScriptDocUrl").value.trim(),
    driveFolderUrl: document.getElementById("inputDriveFolderUrl").value.trim(),
    avAssetsUrl: document.getElementById("inputAvAssetsUrl").value.trim(),
    rehearsalVideosUrl: document.getElementById("inputRehearsalUrl").value.trim()
  };
  saveStore(STORAGE_KEYS.googleLinks, state.googleLinks);
  closeLinksModal();
  renderGoogleHub();
  renderDashboard();
};

// 8. 5D 討論板
function initDiscussions() {
  document.getElementById("submitPostBtn").addEventListener("click", () => {
    const dept = document.getElementById("postDept").value;
    const author = document.getElementById("postAuthor").value.trim() || "5D 同學";
    const content = document.getElementById("postContent").value.trim();
    if (!content) return;
    const now = new Date();
    const time = `${now.getMonth() + 1}/${now.getDate()} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    state.discussions.unshift({
      id: "d-" + Date.now(),
      dept,
      author,
      time,
      content,
      likes: 0,
      replies: []
    });
    saveStore(STORAGE_KEYS.discussions, state.discussions);
    document.getElementById("postContent").value = "";
    renderDiscussions();
  });
}

function renderDiscussions() {
  const filterBar = document.getElementById("discussDeptFilters");
  filterBar.innerHTML = `<button class="pill ${state.discussFilter === "all" ? "active" : ""}" onclick="setDiscussFilter('all')">全部討論</button>` +
    DEPARTMENTS.map(d => `<button class="pill ${state.discussFilter === d.id ? "active" : ""}" onclick="setDiscussFilter('${d.id}')">${d.icon} ${d.name}</button>`).join("");

  const list = state.discussFilter === "all"
    ? state.discussions
    : state.discussions.filter(p => p.dept === state.discussFilter);

  document.getElementById("discussionList").innerHTML = list.map(p => {
    const dept = getDept(p.dept);
    const repliesHtml = (p.replies || []).map(r => `
      <div class="reply-item"><strong>${escapeHtml(r.author)}</strong>：${escapeHtml(r.text)}</div>
    `).join("");

    return `
      <div class="post-card">
        <div class="post-meta">
          <div>
            <span class="dept-tag" style="background:${dept.color}22;color:${dept.color};">${dept.icon} ${dept.name}</span>
            <strong style="color:var(--text);margin-left:8px;">${escapeHtml(p.author)}</strong>
          </div>
          <span>${escapeHtml(p.time)}</span>
        </div>
        <div style="white-space:pre-wrap;">${escapeHtml(p.content)}</div>
        <div class="post-actions">
          <button class="btn btn-outline btn-sm" onclick="likePost('${p.id}')">👍 ${p.likes}</button>
          <button class="btn btn-outline btn-sm" onclick="replyPost('${p.id}')">💬 回覆</button>
        </div>
        ${repliesHtml ? `<div class="reply-list">${repliesHtml}</div>` : ""}
      </div>
    `;
  }).join("");
}

window.setDiscussFilter = function(deptId) {
  state.discussFilter = deptId;
  renderDiscussions();
};

window.likePost = function(id) {
  const p = state.discussions.find(x => x.id === id);
  if (p) {
    p.likes++;
    saveStore(STORAGE_KEYS.discussions, state.discussions);
    renderDiscussions();
  }
};

window.replyPost = function(id) {
  const author = prompt("你嘅名（例如：Kaka）：");
  if (!author) return;
  const text = prompt("輸入回覆內容：");
  if (!text) return;
  const p = state.discussions.find(x => x.id === id);
  if (p) {
    p.replies = p.replies || [];
    p.replies.push({ author: author.trim(), text: text.trim() });
    saveStore(STORAGE_KEYS.discussions, state.discussions);
    renderDiscussions();
  }
};

// 初始化全部模組
document.addEventListener("DOMContentLoaded", () => {
  initGate();
  initCountdown();
  initTabs();
  initStopwatch();
  initTaskControls();
  initDiscussions();
  document.getElementById("openLinksModalBtn").addEventListener("click", openLinksModal);

  renderDashboard();
  renderCueSheet();
  renderTasks();
  renderProps();
  renderGoogleHub();
  renderDiscussions();
});
