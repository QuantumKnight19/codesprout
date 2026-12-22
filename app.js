/* ============================================================
   app.js — UI logic only. All lesson/dictionary CONTENT is in data.js.
   The optional AI tutor talks to OpenRouter with the visitor's
   own key, read from localStorage at click time. No key is ever
   stored in this file.
   ============================================================ */

const KEY_STORAGE = "codesprout_openrouter_key";
const MODEL_STORAGE = "codesprout_openrouter_model";
const COMPLETED_STORAGE = "codesprout_completed_lessons";
const BOOKMARKS_STORAGE = "codesprout_bookmarked_terms";
const DEFAULT_MODEL = "openrouter/free";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- tiny helpers ---------- */
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
/* Highlight comments in code samples (the samples are authored locally, but stay safe). */
function codeHtml(code) {
  return esc(code)
    .replace(/(^|\n)(\s*)(\/\/.*|#.*|&lt;!--[\s\S]*?--&gt;)/g, '$1$2<span class="c-com">$3</span>')
    .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="c-com">$1</span>');
}
let toastTimer;
function toast(msg, warn = false) {
  const t = $("#toast");
  t.textContent = msg;
  t.className = "toast" + (warn ? " warn" : "");
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
}
async function copyText(text, btn) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    /* clipboard API needs a secure context; fall back to a temp textarea */
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove();
  }
  if (btn) { const old = btn.textContent; btn.textContent = "✓ Copied!"; setTimeout(() => btn.textContent = old, 1600); }
  toast("Code copied — paste it anywhere.");
}
/* ---------- persisted sets (completed lessons, bookmarks) ----------
   Local profiles: each signed-in profile gets its own storage keys,
   e.g. codesprout_profile_<name>_completed. Signed out (guest) uses
   the original keys, so existing progress is never lost.
   Stored passwords are lightly hashed (demo obfuscation only) —
   treat profiles as device-local convenience, NOT real accounts. */
const PROFILES_STORAGE = "codesprout_local_profiles";
const SESSION_STORAGE = "codesprout_session_profile";
let currentProfile = null; /* username string, or null = guest */

try { currentProfile = localStorage.getItem(SESSION_STORAGE) || null; } catch {}

function storageKey(base) {
  return currentProfile ? `codesprout_profile_${currentProfile}_${base}` : base;
}
function loadSet(base) {
  const key = storageKey(base);
  try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); }
  catch { return new Set(); }
}
function saveSet(base, set) { localStorage.setItem(storageKey(base), JSON.stringify([...set])); }
let completed = loadSet(COMPLETED_STORAGE);
let bookmarks = loadSet(BOOKMARKS_STORAGE);

/* --- profile store helpers --- */
function loadProfiles() {
  try { return JSON.parse(localStorage.getItem(PROFILES_STORAGE) || "{}"); }
  catch { return {}; }
}
function saveProfiles(p) { localStorage.setItem(PROFILES_STORAGE, JSON.stringify(p)); }
function hashPassword(pw) {
  /* Demo-grade obfuscation (NOT secure). Real accounts need a backend
     with proper password hashing — deliberately out of scope here. */
  let h = 5381;
  const s = "sprout:" + pw;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}
function validUsername(u) { return /^[a-zA-Z0-9_]{3,20}$/.test(u); }
function migrateLegacyGuest(profile) {
  /* First sign-in for a profile inherits any guest progress, then guest resets. */
  const legacy = { completed: loadSetPlain(COMPLETED_STORAGE), bookmarks: loadSetPlain(BOOKMARKS_STORAGE) };
  if (legacy.completed.size || legacy.bookmarks.size) {
    const mineCompleted = loadSetPlain(storageKeyFor(profile, COMPLETED_STORAGE));
    legacy.completed.forEach(x => mineCompleted.add(x));
    saveSetPlain(storageKeyFor(profile, COMPLETED_STORAGE), mineCompleted);
    const mineBookmarks = loadSetPlain(storageKeyFor(profile, BOOKMARKS_STORAGE));
    legacy.bookmarks.forEach(x => mineBookmarks.add(x));
    saveSetPlain(storageKeyFor(profile, BOOKMARKS_STORAGE), mineBookmarks);
    localStorage.removeItem(COMPLETED_STORAGE);
    localStorage.removeItem(BOOKMARKS_STORAGE);
  }
}
function loadSetPlain(key) {
  try { return new Set(JSON.parse(localStorage.getItem(key) || "[]")); } catch { return new Set(); }
}
function saveSetPlain(key, set) { localStorage.setItem(key, JSON.stringify([...set])); }
function storageKeyFor(profile, base) { return profile ? `codesprout_profile_${profile}_${base}` : base; }

function activateProfile(name) {
  currentProfile = name;
  completed = loadSet(COMPLETED_STORAGE);
  bookmarks = loadSet(BOOKMARKS_STORAGE);
  updateProgress();
  renderLessonCards();
  renderDictionary();
  renderProfileBox();
  if (window.__buddyGreet) window.__buddyGreet();
}
function signOut() {
  currentProfile = null;
  try { localStorage.removeItem(SESSION_STORAGE); } catch {}
  completed = loadSet(COMPLETED_STORAGE);
  bookmarks = loadSet(BOOKMARKS_STORAGE);
  updateProgress();
  renderLessonCards();
  renderDictionary();
  renderProfileBox();
}

/* ============================================================
   EXPORT / IMPORT progress as JSON
   Lets a learner move completed lessons + bookmarks between
   computers (email/USB/cloud drive) without any server.
   Export includes the profile name for readability, but NOT
   the password — import merges into whoever is signed in now
   (or guest), and validates every id/term against data.js so
   a corrupt or foreign file can't break the site.
   ============================================================ */
const EXPORT_FORMAT = "codesprout-progress";
const EXPORT_VERSION = 1;

function buildExportPayload() {
  return {
    format: EXPORT_FORMAT,
    version: EXPORT_VERSION,
    app: "CodeSprout",
    exportedAt: new Date().toISOString(),
    profile: currentProfile || "guest",
    completedLessons: [...completed].filter(id => LESSONS.some(l => l.id === id)),
    bookmarkedTerms: [...bookmarks].filter(t => DICTIONARY.some(d => d.term === t)),
    theme: root.dataset.theme === "dark" ? "dark" : "light"
  };
}

function handleExportProgress() {
  const payload = buildExportPayload();
  if (!payload.completedLessons.length && !payload.bookmarkedTerms.length) {
    toast("Nothing to export yet — complete a lesson or star a term first.", true);
    return;
  }
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `codesprout-progress-${payload.profile}-${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  toast(`Exported ${payload.completedLessons.length} completed lesson(s) and ${payload.bookmarkedTerms.length} bookmark(s).`);
}

async function handleImportFile(file) {
  let data;
  try {
    data = JSON.parse(await file.text());
  } catch {
    toast("That file isn't valid JSON — nothing was imported.", true);
    return;
  }
  if (!data || data.format !== EXPORT_FORMAT || !Array.isArray(data.completedLessons) || !Array.isArray(data.bookmarkedTerms)) {
    toast("That doesn't look like a CodeSprout progress file — nothing was imported.", true);
    return;
  }
  const validLessons = new Set(LESSONS.map(l => l.id));
  const validTerms = new Set(DICTIONARY.map(d => d.term));
  const inLessons = data.completedLessons.filter(id => validLessons.has(id));
  const inTerms = data.bookmarkedTerms.filter(t => validTerms.has(t));
  const skipped = (data.completedLessons.length - inLessons.length) + (data.bookmarkedTerms.length - inTerms.length);

  /* Merge (never silently erase what's already here on this computer). */
  inLessons.forEach(id => completed.add(id));
  inTerms.forEach(t => bookmarks.add(t));
  saveSet(COMPLETED_STORAGE, completed);
  saveSet(BOOKMARKS_STORAGE, bookmarks);
  if (data.theme === "dark" || data.theme === "light") {
    root.dataset.theme = data.theme === "dark" ? "dark" : "";
    localStorage.setItem("codesprout_theme", data.theme);
    syncThemeLabel();
  }
  updateProgress();
  renderLessonCards();
  renderDictionary();
  const who = currentProfile ? ` into “${currentProfile}”` : " into guest progress";
  toast(`Imported${who}: ${inLessons.length} lesson(s), ${inTerms.length} bookmark(s).${skipped ? ` Skipped ${skipped} unknown entr${skipped === 1 ? "y" : "ies"}.` : ""}`);
}

$("#exportProgressBtn").addEventListener("click", handleExportProgress);
$("#importProgressBtn").addEventListener("click", () => $("#importFileInput").click());
$("#importFileInput").addEventListener("change", e => {
  const f = e.target.files && e.target.files[0];
  if (f) handleImportFile(f);
  e.target.value = ""; /* allow re-importing the same file later */
});

/* ---------- view switching ---------- */
function showView(name) {
  $$(".view").forEach(v => v.hidden = v.id !== "view-" + name);
  $$(".nav-btn").forEach(b => b.classList.toggle("active", b.dataset.view === name));
  window.scrollTo({ top: 0 });
}
$$(".nav-btn").forEach(b => b.addEventListener("click", () => showView(b.dataset.view)));

/* theme */
const root = document.documentElement;
function syncThemeLabel() {
  $("#themeToggle").textContent = root.dataset.theme === "dark" ? "☀️ Light mode" : "🌙 Dark mode";
}
if (localStorage.getItem("codesprout_theme") === "dark") root.dataset.theme = "dark";
syncThemeLabel();
$("#themeToggle").addEventListener("click", () => {
  const dark = root.dataset.theme !== "dark";
  root.dataset.theme = dark ? "dark" : "";
  localStorage.setItem("codesprout_theme", dark ? "dark" : "light");
  syncThemeLabel();
});

/* ============================================================
   LESSONS
   ============================================================ */
const langDot = { HTML: "dot-html", CSS: "dot-css", JavaScript: "dot-js", Python: "dot-py" };
const levelIcon = { Beginner: "🌱", Intermediate: "🌿", Advanced: "🌳" };
let activeLang = "All";
let activeLevel = "All";

function levelTag(l) {
  return `<span class="level-tag level-${l.level.toLowerCase()}">${levelIcon[l.level] || ""} ${esc(l.level)}</span>`;
}

function updateProgress() {
  const n = completed.size, total = LESSONS.length;
  $("#progressText").textContent = `${n} / ${total} lessons`;
  const bar = $("#progressBar");
  bar.setAttribute("aria-valuemax", total);
  bar.setAttribute("aria-valuenow", n);
  $("#progressFill").style.width = (total ? (n / total) * 100 : 0) + "%";
  $("#progressOwner").textContent = currentProfile ? `Hi, ${esc(currentProfile)} — your progress` : "Your progress (guest)";
  $("#progressNote").textContent =
    n === 0 ? "Tick “Mark Lesson Complete” inside any lesson to track your journey."
    : n === total ? "🎉 Every lesson complete — you're officially a CodeSprout graduate!"
    : `${total - n} to go — keep sprouting!`;
}

function renderLessonCards() {
  const grid = $("#lessonList");
  const list = LESSONS.filter(l => {
    if (activeLang !== "All" && l.lang !== activeLang) return false;
    if (activeLevel === "Completed") return completed.has(l.id);
    return activeLevel === "All" || l.level === activeLevel;
  });

  $("#lessonCount").textContent =
    `${list.length} lesson${list.length === 1 ? "" : "s"}` +
    (activeLang !== "All" ? ` · ${activeLang}` : "") +
    (activeLevel !== "All" ? ` · ${activeLevel}` : "") +
    ` · ${completed.size}/${LESSONS.length} completed`;
  $("#lessonEmpty").hidden = list.length > 0;

  grid.innerHTML = list.map(l => `
    <button class="lesson-card${completed.has(l.id) ? " is-done" : ""}" type="button" data-lesson="${l.id}" aria-label="Open lesson: ${esc(l.title)}">
      <span style="display:flex;gap:6px;flex-wrap:wrap">
        <span class="lang-tag"><span class="dot ${langDot[l.lang]}"></span>${esc(l.lang)}</span>
        ${levelTag(l)}
        ${completed.has(l.id) ? '<span class="done-tag">✓ Done</span>' : ""}
      </span>
      <h3>${esc(l.title)}</h3>
      <p>${esc(l.explanation)}</p>
      <span class="lesson-meta"><span>${levelIcon[l.level] || ""} ${esc(l.level)}</span><span class="open">Open lesson →</span></span>
    </button>`).join("");
  $$(".lesson-card", grid).forEach(c => c.addEventListener("click", () => openLesson(c.dataset.lesson)));
}

function pillGroup(containerSel, attr, apply) {
  $(containerSel).addEventListener("click", e => {
    const btn = e.target.closest(".pill"); if (!btn) return;
    $$(containerSel + " .pill").forEach(p => p.classList.toggle("active", p === btn));
    apply(btn.dataset[attr]);
    renderLessonCards();
  });
}
pillGroup("#trackPills", "lang", v => activeLang = v);
pillGroup("#levelPills", "level", v => activeLevel = v);

/* ---------- single lesson AI button (per lesson) ---------- */
function lessonAiButton(l) {
  return `
    <div class="ai-zone" data-ai-zone>
      <button class="btn btn-ai" type="button" data-ai-btn
        data-topic="${esc(l.title + " (" + l.lang + ", " + l.level + ")")}" data-kind="lesson">
        ✨ Ask AI for a Practice Quiz or Extra Example
      </button>
      <div class="ai-result" data-ai-result hidden></div>
    </div>`;
}

function hideLessonLists(hide) {
  $("#lessonList").hidden = hide;
  $("#lessonEmpty").hidden = hide || $("#lessonList").children.length > 0;
  $("#lessonCount").hidden = hide;
  $$("#view-lessons .filter-row").forEach(r => r.hidden = hide);
}

function openLesson(id) {
  const l = LESSONS.find(x => x.id === id);
  if (!l) return;
  const isPython = l.lang === "Python";
  const body = $("#lessonDetailBody");
  const isDone = completed.has(l.id);

  let playground = "";
  if (!isPython) {
    playground = `
      <div class="playground">
        <div class="pg-head">
          <strong>🧪 Live Playground — edit the code, see it change</strong>
          <div class="pg-actions">
            <button class="btn btn-small" type="button" id="pgRun">▶ Run</button>
            <button class="btn btn-small btn-ghost" type="button" id="pgReset">↺ Reset example</button>
            <button class="btn btn-small btn-ghost" type="button" id="pgCopy">Copy code</button>
          </div>
        </div>
        <div class="pg-grid">
          <div class="pg-editor">
            <span class="pg-label">CODE</span>
            <textarea id="pgEditor" spellcheck="false" aria-label="Editable code for the playground">${esc(l.starter)}</textarea>
          </div>
          <div class="pg-preview">
            <span class="pg-label">PREVIEW</span>
            <iframe id="pgFrame" title="Live preview of your code" sandbox="allow-scripts"></iframe>
          </div>
        </div>
      </div>`;
  } else {
    playground = `
      <h2>How to read this code, line by line</h2>
      <ul class="breakdown">
        ${l.breakdown.map(b => `<li><code>${esc(b.line)}</code><p>${esc(b.note)}</p></li>`).join("")}
      </ul>
      <h2>Expected terminal output</h2>
      <div class="output-box"><pre>${esc(l.output)}</pre></div>
      <p class="hint">Python lessons run in your head here — the breakdown and output show exactly what a real terminal would print. Try the examples in any free online Python runner if you like, or see “Terminal” in the dictionary.</p>`;
  }

  body.innerHTML = `
    <p style="margin-top:14px;display:flex;gap:6px;flex-wrap:wrap">
      <span class="lang-tag"><span class="dot ${langDot[l.lang]}"></span>${esc(l.lang)}</span>
      ${levelTag(l)}
      ${isDone ? '<span class="done-tag">✓ Completed</span>' : ""}
    </p>
    <h1 style="margin:8px 0 12px">${esc(l.title)}</h1>
    <p style="font-size:18px">${esc(l.explanation)}</p>

    <div class="concept-list">
      <h3>Key takeaways</h3>
      <ul>${l.concepts.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
    </div>

    <h2>${isPython ? "The code" : "The example"}</h2>
    <div class="code-block">
      <button class="btn btn-small copy-btn" type="button" data-copy-lesson>Copy Code</button>
      <pre><code class="language-${l.lang.toLowerCase()}">${codeHtml(l.code)}</code></pre>
    </div>

    ${playground}

    <div class="challenge-box">
      <h3>🎯 Try it yourself</h3>
      <p>${esc(l.challenge)}</p>
      <p class="hint"><strong>Hint:</strong> ${esc(l.hint)}</p>
    </div>

    <label class="complete-box">
      <input type="checkbox" id="completeToggle" ${isDone ? "checked" : ""}>
      <span>Mark Lesson Complete ${isDone ? "✓ — nicely done!" : ""}</span>
    </label>

    ${lessonAiButton(l)}
  `;

  hideLessonLists(true);
  const detail = $("#lessonDetail");
  detail.hidden = false;
  detail.scrollIntoView({ behavior: "smooth", block: "start" });

  $("[data-copy-lesson]", body).addEventListener("click", e => copyText(l.code, e.currentTarget));

  $("#completeToggle").addEventListener("change", e => {
    if (e.target.checked) {
      completed.add(l.id);
      toast("🎉 Lesson complete — progress saved in this browser.");
    } else {
      completed.delete(l.id);
      toast("Completion removed.");
    }
    saveSet(COMPLETED_STORAGE, completed);
    updateProgress();
    renderLessonCards();
    const state = e.target.closest(".complete-box").querySelector("span");
    state.textContent = e.target.checked ? "Mark Lesson Complete ✓ — nicely done!" : "Mark Lesson Complete";
  });

  if (!isPython) wirePlayground(l);
  wireAiButtons(body);
}

$("#backToLessons").addEventListener("click", () => {
  $("#lessonDetail").hidden = true;
  hideLessonLists(false);
  renderLessonCards();
  $("#view-lessons").scrollIntoView({ behavior: "smooth" });
});

/* playground: live iframe preview, debounced */
function wirePlayground(lesson) {
  const editor = $("#pgEditor"), frame = $("#pgFrame");
  let timer;
  function run() { frame.srcdoc = editor.value; }
  function schedule() { clearTimeout(timer); timer = setTimeout(run, 350); }
  editor.addEventListener("input", schedule);
  editor.addEventListener("keydown", e => {
    if (e.key === "Tab") { /* keep Tab in the editor as indentation */
      e.preventDefault();
      const { selectionStart: s, selectionEnd: en } = editor;
      editor.setRangeText("  ", s, en, "end");
      schedule();
    }
  });
  $("#pgRun").addEventListener("click", run);
  $("#pgReset").addEventListener("click", () => { editor.value = lesson.starter; run(); toast("Playground reset to the lesson example."); });
  $("#pgCopy").addEventListener("click", e => copyText(editor.value, e.currentTarget));
  run();
}

/* ============================================================
   DICTIONARY
   ============================================================ */
let activeCat = "All";
let activeLetter = "All";

/* A–Z jump bar: letters with no terms are disabled */
function renderAzBar() {
  const present = new Set(DICTIONARY.map(d => d.term.trim().charAt(0).toUpperCase()));
  const btn = (label, val, enabled) =>
    `<button class="az-btn${activeLetter === val ? " active" : ""}" type="button" data-letter="${val}" ${enabled ? "" : "disabled"}>${label}</button>`;
  $("#azBar").innerHTML =
    btn("All", "All", true) +
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(c => btn(c, c, present.has(c))).join("");
}
$("#azBar").addEventListener("click", e => {
  const btn = e.target.closest(".az-btn"); if (!btn || btn.disabled) return;
  activeLetter = btn.dataset.letter;
  renderAzBar();
  renderDictionary();
});

function renderDictionary() {
  const q = $("#dictSearch").value.trim().toLowerCase();
  const items = DICTIONARY.filter(d => {
    if (activeLetter !== "All" && d.term.trim().charAt(0).toUpperCase() !== activeLetter) return false;
    if (activeCat === "__bookmarked") { if (!bookmarks.has(d.term)) return false; }
    else if (activeCat !== "All" && d.category !== activeCat) return false;
    const hay = (d.term + " " + d.category + " " + d.definition + " " + d.analogy + " " + d.connects).toLowerCase();
    return !q || hay.includes(q);
  });

  $("#dictCount").textContent =
    `${items.length} of ${DICTIONARY.length} terms` +
    (activeLetter !== "All" ? ` · letter ${activeLetter}` : "") +
    (activeCat === "__bookmarked" ? " · bookmarked only" : activeCat !== "All" ? ` · ${activeCat}` : "") +
    (q ? ` · matching “${$("#dictSearch").value.trim()}”` : "");
  $("#dictEmpty").hidden = items.length > 0;

  $("#dictGrid").innerHTML = items.map(d => {
    const starred = bookmarks.has(d.term);
    return `
    <article class="dict-card">
      <div class="dict-top">
        <span class="cat-tag">${esc(d.category)}</span>
        <button class="star-btn${starred ? " starred" : ""}" type="button" data-star="${esc(d.term)}"
          aria-pressed="${starred}" aria-label="${starred ? "Remove bookmark for" : "Bookmark"} ${esc(d.term)}" title="${starred ? "Bookmarked — click to remove" : "Bookmark this term"}">${starred ? "★" : "☆"}</button>
      </div>
      <h3>${esc(d.term)}</h3>
      <p class="row-label">Plain-English definition</p>
      <p>${esc(d.definition)}</p>
      <p class="row-label">Real-world analogy</p>
      <p>${esc(d.analogy)}</p>
      <p class="connects"><strong>How it connects to coding:</strong> ${esc(d.connects)}</p>
    </article>`;
  }).join("");
}

$("#dictGrid").addEventListener("click", e => {
  const btn = e.target.closest("[data-star]"); if (!btn) return;
  const term = btn.dataset.star;
  if (bookmarks.has(term)) { bookmarks.delete(term); toast(`Removed bookmark: ${term}`); }
  else { bookmarks.add(term); toast(`⭐ Bookmarked: ${term}`); }
  saveSet(BOOKMARKS_STORAGE, bookmarks);
  renderDictionary();
});

$("#dictSearch").addEventListener("input", renderDictionary);
$("#dictCats").addEventListener("click", e => {
  const btn = e.target.closest(".pill"); if (!btn) return;
  $$("#dictCats .pill").forEach(p => p.classList.toggle("active", p === btn));
  activeCat = btn.dataset.cat;
  renderDictionary();
});

/* ============================================================
   SETTINGS + AI TUTOR (optional, key stays in localStorage)
   ============================================================ */
function getKey() { return (localStorage.getItem(KEY_STORAGE) || "").trim(); }
function getModel() { return (localStorage.getItem(MODEL_STORAGE) || "").trim() || DEFAULT_MODEL; }

function refreshKeyUI() {
  const saved = getKey();
  const input = $("#apiKeyInput");
  if (saved && document.activeElement !== input) input.value = saved;
  $("#modelInput").value = getModel();
  $("#keyBadge").hidden = !saved;
  const status = $("#keyStatus");
  status.classList.remove("bad");
  status.textContent = saved
    ? "✓ A key is saved in this browser. The AI buttons are ready to use."
    : "No key saved — the site works fully offline without one.";
}

$("#saveKey").addEventListener("click", () => {
  const key = $("#apiKeyInput").value.trim();
  const model = $("#modelInput").value.trim() || DEFAULT_MODEL;
  localStorage.setItem(MODEL_STORAGE, model);
  if (!key) {
    const status = $("#keyStatus");
    status.textContent = "Model preference saved. Paste a key above whenever you're ready.";
    refreshKeyUIStateOnly();
    toast("Model saved (no key pasted).");
    return;
  }
  localStorage.setItem(KEY_STORAGE, key);
  refreshKeyUI();
  toast("✓ Key saved in this browser only.");
});
function refreshKeyUIStateOnly() { $("#keyBadge").hidden = !getKey(); }

$("#clearKey").addEventListener("click", () => {
  localStorage.removeItem(KEY_STORAGE);
  $("#apiKeyInput").value = "";
  refreshKeyUI();
  const status = $("#keyStatus");
  status.textContent = "Key cleared from this browser.";
  status.classList.add("bad");
  toast("Key removed from localStorage.");
});

$("#toggleKeyVis").addEventListener("click", e => {
  const input = $("#apiKeyInput");
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  e.currentTarget.textContent = show ? "Hide" : "Show";
});

/* ---------- OpenRouter call (shared by lesson button + explainer) ---------- */
async function callTutor(systemExtra, userPrompt) {
  const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": "Bearer " + getKey() },
    body: JSON.stringify({
      model: getModel(),
      messages: [
        { role: "system", content: "You are a patient, encouraging tutor for absolute beginners. Short, clear, friendly answers only. Always reply in American English spelling (color, center, organize, program). " + systemExtra },
        { role: "user", content: userPrompt }
      ],
      max_tokens: 700
    })
  });
  if (!res.ok) {
    let detail = "HTTP " + res.status;
    try { const j = await res.json(); detail = (j.error && j.error.message) || detail; } catch {}
    throw new Error(detail);
  }
  const data = await res.json();
  const text = data && data.choices && data.choices[0] && data.choices[0].message
    ? String(data.choices[0].message.content || "").trim()
    : "";
  if (!text) {
    /* Free models sometimes return an empty completion (rate-limited,
       content-filtered, or a blank stream). Say so plainly instead of
       dumping a raw error string into the chat. */
    const err = new Error("The tutor sent back an empty reply — free models do this occasionally when busy or when the prompt was filtered. Please try again in a moment, or pick a different model ID in AI Tutor Settings.");
    err.code = "EMPTY_REPLY";
    throw err;
  }
  return text;
}

function renderAiText(text) {
  /* Escape first (so model output can never inject HTML), then
     convert the small markdown subset models normally emit:
     ```code blocks```, `inline code`, **bold**, *italic*, # headings,
     and "- " bullet lines. Without this, learners see raw **asterisks**. */
  let html = esc(text);
  html = html.replace(/```(\w*)\n?([\s\S]*?)```/g, "<pre><code>$2</code></pre>");
  html = html.replace(/`([^`\n]+)`/g, '<code class="inline-code">$1</code>');
  html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/(^|[^*\w])\*([^*\n]+)\*/g, "$1<em>$2</em>");
  html = html.replace(/^#{1,6}\s+(.+)$/gm, "<strong>$1</strong>");
  html = html.replace(/^\s*[-*]\s+/gm, "• ");
  html = html.replace(/^\s*\d+\.\s+/gm, m => m); /* numbered lists read fine as-is */
  return html;
}

function noKeyHtml() {
  return `<strong>No AI key saved yet — and that's completely fine.</strong><br>
    Everything on this site works offline without one. If you'd like generated explanations,
    extra examples or a quick quiz, head to <strong>AI Tutor Settings</strong> in the sidebar,
    paste your own free OpenRouter key, and come back.`;
}

/* lesson “Ask AI” buttons */
function wireAiButtons(scope) {
  $$("[data-ai-btn]", scope).forEach(btn => {
    if (btn.dataset.wired) return;
    btn.dataset.wired = "1";
    btn.addEventListener("click", () => askTutorForLesson(btn));
  });
}

async function askTutorForLesson(btn) {
  const zone = btn.closest("[data-ai-zone]");
  const out = $("[data-ai-result]", zone);
  const show = (html, isError = false) => {
    out.innerHTML = html;
    out.classList.toggle("error", isError);
    out.hidden = false;
  };
  if (!getKey()) { show(noKeyHtml(), true); return; }

  const original = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Asking the tutor…";
  show("Thinking… one moment.");

  const prompt =
    `The student just studied this lesson: "${btn.dataset.topic}". ` +
    `Give ONE simple extra practice example (short code snippet with a brief explanation of what it does) ` +
    `AND one 1-question practice check with its answer revealed at the end. Keep it under 180 words, plain English, no jargon without explaining it. Format code in triple backticks. American English: color, center, organize, initialize.`;

  try {
    const text = await callTutor("", prompt);
    show("<strong>From your AI tutor:</strong>\n" + renderAiText(text));
  } catch (err) {
    show(`<strong>Couldn't reach the tutor.</strong><br>${esc(err.message)}<br>
      <span class="muted">Check your connection, that the key is valid, and the model ID in AI Tutor Settings. Your lessons and dictionary work regardless.</span>`, true);
  } finally {
    btn.disabled = false;
    btn.textContent = original;
  }
}

/* dictionary global AI explainer */
const quickModes = {
  "Explain like I'm 10": "Explain it as if to a curious 10-year-old: warm, concrete, with a tiny everyday analogy. No technical words without explaining them first.",
  "Give a coding example": "Explain briefly, then give ONE tiny, well-commented code example that shows the idea in action. Format code in triple backticks.",
  "Compare two terms": "The input may name one or two terms. Compare them clearly (what each is, the key difference, when you'd use each), using American English. If only one term is given, compare it with its closest neighbor."
};

async function askExplainer(modeLabel) {
  const input = $("#aiExplainerInput");
  const out = $("#aiExplainerResult");
  const btn = $("#aiExplainerBtn");
  const query = input.value.trim();

  const show = (html, isError = false) => {
    out.innerHTML = html;
    out.classList.toggle("error", isError);
    out.hidden = false;
  };

  if (!query) { show("Type a term or question first — for example “cache”, or “What is a closure?”.", true); input.focus(); return; }
  if (!getKey()) { show(noKeyHtml(), true); return; }

  btn.disabled = true;
  const original = btn.textContent;
  btn.textContent = "Asking…";
  show("Thinking… one moment.");

  const mode = quickModes[modeLabel] || "Explain the term or concept clearly for a beginner, with a simple real-world analogy.";
  const prompt =
    `The student asks about: "${query}". ${mode} ` +
    `Keep it under 200 words. American English spelling throughout: color, center, organize, initialize, program.`;

  try {
    const text = await callTutor("", prompt);
    show("<strong>From your AI tutor:</strong>\n" + renderAiText(text));
  } catch (err) {
    show(`<strong>Couldn't reach the tutor.</strong><br>${esc(err.message)}<br>
      <span class="muted">Check your connection, the key, and the model ID in AI Tutor Settings.</span>`, true);
  } finally {
    btn.disabled = false;
    btn.textContent = original;
  }
}

let explainerMode = "";
$("#aiExplainerForm").addEventListener("submit", e => { e.preventDefault(); askExplainer(explainerMode); });
$$(".quick-prompts .pill").forEach(p => p.addEventListener("click", () => {
  explainerMode = p.dataset.quick;
  $$(".quick-prompts .pill").forEach(x => x.classList.toggle("active", x === p));
  if ($("#aiExplainerInput").value.trim()) askExplainer(explainerMode);
  else toast("Now type your term or concept, then press Explain it.");
}));

/* ============================================================
   LOCAL PROFILES (device-only username + password)
   Honest scope: profiles live in this browser's localStorage.
   Passwords are hashed with a demo hash for obfuscation only —
   this is NOT a secure or synced account system. Real accounts
   need a backend server + database (see footer note).
   ============================================================ */
function renderProfileBox() {
  const box = $("#profileBox");
  if (!box) return;
  if (currentProfile) {
    const initial = esc(currentProfile.trim().charAt(0).toUpperCase());
    box.innerHTML = `
      <p class="profile-title"><span class="avatar" aria-hidden="true">${initial}</span>${esc(currentProfile)}</p>
      <p style="color:var(--sidebar-muted)">Signed in on this device. Your completed lessons and bookmarks are saved under this profile.</p>
      <div class="profile-row">
        <button class="btn btn-ghost btn-small" id="signOutBtn" type="button">Sign out</button>
      </div>
      <p class="profile-note">Device-only profile — not synced, not secure. Don't reuse a real password.</p>`;
    $("#signOutBtn").addEventListener("click", () => { signOut(); toast("Signed out — back to guest mode."); });
  } else {
    box.innerHTML = `
      <p class="profile-title">👋 Make it yours</p>
      <p style="color:var(--sidebar-muted)">Create a local profile to keep separate progress and bookmarks per learner on this device.</p>
      <form class="profile-form" id="authForm" novalidate>
        <input id="authUser" type="text" placeholder="Username (3–20 letters, numbers, _)" autocomplete="username" maxlength="20">
        <input id="authPass" type="password" placeholder="Password (4+ characters)" autocomplete="current-password" maxlength="64">
        <p class="profile-error" id="authError" role="alert" hidden></p>
        <div class="profile-row">
          <button class="btn btn-primary btn-small" type="submit" id="signInBtn">Sign in</button>
          <button class="btn btn-ghost btn-small" type="button" id="createProfileBtn">Create profile</button>
        </div>
      </form>
      <p class="profile-note">Stored only in this browser — <strong>not</strong> a synced account, and passwords aren't securely encrypted. For studying, not secrets.</p>`;

    const form = $("#authForm"), err = $("#authError");
    const showErr = msg => { err.textContent = msg; err.hidden = false; };
    function attempt(create) {
      const user = $("#authUser").value.trim();
      const pass = $("#authPass").value;
      err.hidden = true;
      if (!validUsername(user)) return showErr("Username must be 3–20 characters: letters, numbers or underscores.");
      if (!pass || pass.length < 4) return showErr("Password must be at least 4 characters.");
      const profiles = loadProfiles();
      if (create) {
        if (profiles[user]) return showErr("That username already exists on this device — sign in instead.");
        profiles[user] = { pw: hashPassword(pass), createdAt: Date.now() };
        saveProfiles(profiles);
        migrateLegacyGuest(user);
        currentProfile = user;
        try { localStorage.setItem(SESSION_STORAGE, user); } catch {}
        activateProfile(user);
        toast(`Welcome, ${user}! Your profile (and any guest progress) is saved on this device.`);
      } else {
        const rec = profiles[user];
        if (!rec) return showErr("No profile with that username on this device. Try “Create profile”.");
        if (rec.pw !== hashPassword(pass)) return showErr("That password doesn't match this profile.");
        currentProfile = user;
        try { localStorage.setItem(SESSION_STORAGE, user); } catch {}
        activateProfile(user);
        toast(`Welcome back, ${user}!`);
      }
    }
    form.addEventListener("submit", e => { e.preventDefault(); attempt(false); });
    $("#createProfileBtn").addEventListener("click", () => attempt(true));
  }
}

/* ============================================================
   SPROUT — floating AI study buddy
   Same key rules as the other AI features: needs your saved
   OpenRouter key; without one it replies with a friendly demo
   persona + nudge to Settings (and a canned helpful answer
   for a few common questions, so the buddy still feels alive offline).
   ============================================================ */
const BUDDY_OFFLINE_TIPS = [
  { test: /variable/i, reply: "Great question! 🌱 A variable is like a labeled jar. The label is the name (like `score`), and inside you can put a value that changes — numbers, text, true/false. For example: `let score = 0;` then later `score = score + 10;`. Try the JavaScript Beginner lesson “Variables” to play with it!" },
  { test: /html|css|javascript.*vs|difference/i, reply: "Think of a restaurant: HTML is the menu's structure (headings, sections) 📋, CSS is the decor and fonts 🎨, and JavaScript is the waiter who actually does things when you ask 🧑‍🍳. Want to see it? The first lesson of each track shows the same page growing up!" },
  { test: /loop|for\b/i, reply: "Loops are repetition machines 🔁. A `for` loop says “do this once for every item in the list”. Quick quiz: if a list has 5 names, how many times does the loop body run? (Answer: 5 — once per item!). The Python “Decisions and loops” lesson walks through it line by line." },
  { test: /stuck|bug|debug|error/i, reply: "Deep breath — every developer lives here 😅. Try this calm plan: 1) Read the LAST line of the error message. 2) Check spelling and brackets. 3) Shrink the problem — comment out half your code. 4) Explain your code out loud, line by line (yes, to a rubber duck 🦆). One of this course's dictionary cards, “Debugging”, has more." },
  { test: /quiz|test me/i, reply: "Quiz time! 🎯 Question: In JavaScript, which symbol means “exactly equal” — `=` or `===`? … Answer: `===`. The `=` assigns a value; `===` compares. Nice work — there's a one-question quiz built into every lesson's AI button once you add a key in Settings!" }
];

function buddyBubble(text, who = "buddy", isError = false) {
  const log = $("#buddyLog");
  const div = document.createElement("div");
  div.className = "bubble " + who + (isError ? " error" : "");
  div.innerHTML = who === "buddy" ? renderAiText(text) : esc(text);
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

const buddyState = { greeted: false };
function buddyGreet() {
  const log = $("#buddyLog");
  if (!log || buddyState.greeted) return;
  buddyState.greeted = true;
  const name = currentProfile ? `, ${currentProfile}` : "";
  buddyBubble(`Hey there${name}! 👋 I'm Sprout, your study buddy. You can call me Sprout — I'll call you ${currentProfile ? currentProfile : "friend"}. Stuck on a lesson, curious about a word, or want a quick quiz? Just ask — no question is too small. 🌱`);
  if (!getKey()) {
    buddyBubble("Quick heads-up: I chat using your own OpenRouter key (Settings tab). Without one I can still share a few favorite tips, but pop a free key in and I'll be fully powered. ✨");
  }
}
window.__buddyGreet = buddyGreet;

function setBuddyPanel(open) {
  const panel = $("#buddyPanel"), fab = $("#buddyFab");
  panel.hidden = !open;
  fab.setAttribute("aria-expanded", String(open));
  if (open) {
    buddyGreet();
    if (!getKey()) $("#buddyFoot").innerHTML = `No key saved yet — add one in <button class="btn btn-ghost btn-small" type="button" id="buddyGoSettings">AI Tutor Settings</button> for live answers.`;
    else $("#buddyFoot").textContent = `Powered by ${getModel()} via your saved OpenRouter key · Sprout replies in American English.`;
    const go = $("#buddyGoSettings");
    if (go) go.addEventListener("click", () => { setBuddyPanel(false); showView("settings"); });
    setTimeout(() => $("#buddyInput").focus(), 60);
  }
}
$("#buddyFab").addEventListener("click", () => setBuddyPanel($("#buddyPanel").hidden));
$("#buddyClose").addEventListener("click", () => setBuddyPanel(false));
$$("[data-buddy-q]").forEach(chip => chip.addEventListener("click", () => {
  $("#buddyInput").value = chip.dataset.buddyQ;
  askBuddy(chip.dataset.buddyQ);
}));

async function askBuddy(rawQuestion) {
  const q = (rawQuestion ?? $("#buddyInput").value).trim();
  if (!q) return;
  $("#buddyInput").value = "";
  buddyBubble(q, "user");
  const status = buddyBubble("Sprout is thinking… 🌱");

  const lessonContext = $("#lessonDetail").hidden ? "" :
    ` The student currently has this lesson open: "${($("#lessonDetailBody h1") || {}).textContent || ""}". If relevant, connect your answer to it.`;

  if (!getKey()) {
    const tip = BUDDY_OFFLINE_TIPS.find(t => t.test.test(q));
    await new Promise(r => setTimeout(r, 500));
    status.innerHTML = renderAiText(tip ? tip.reply : "I'd love to help with that! 🌱 I need your OpenRouter key to chat live — add a free one in AI Tutor Settings and I'll answer properly. Meanwhile, try the Dictionary search or a lesson's “Try it yourself” challenge — those work completely offline.");
    status.classList.add("error");
    return;
  }

  try {
    const studentName = currentProfile ? ` The student's name is ${currentProfile} — address them by that name sometimes, never as "Sprout".` : ` The student has no profile name set — address them as "friend", never as "Sprout".`;
    const system = "You are Sprout, a cheerful sprout-themed study buddy inside a beginner coding course. YOU are Sprout; the student is NOT Sprout — never call the student Sprout. Be warm, encouraging, a little playful, and never condescending. Explain simply, use short examples (code in triple backticks), and end with an invitation to try something. Always reply in American English spelling. Keep answers under 220 words." + studentName + lessonContext;
    const text = await callTutor(system, q);
    status.innerHTML = renderAiText(text);
  } catch (err) {
    const friendly = err.code === "EMPTY_REPLY"
      ? err.message
      : `I couldn't reach the tutor service just now (${err.message}). Check your connection and key in AI Tutor Settings — I'll be right here when it's fixed. 🌱`;
    status.innerHTML = renderAiText(friendly);
    status.classList.add("error");
  }
}
$("#buddyForm").addEventListener("submit", e => { e.preventDefault(); askBuddy(); });

/* ---------- footer ---------- */
$$("[data-footer-view]").forEach(b => b.addEventListener("click", () => showView(b.dataset.footerView)));
$("#footerYear").textContent = new Date().getFullYear();

/* ---------- initial render ---------- */
renderLessonCards();
updateProgress();
renderAzBar();
renderDictionary();
refreshKeyUI();
renderProfileBox();
