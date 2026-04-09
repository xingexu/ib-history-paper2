// ===== Family likelihood data (based on actual past paper frequency) =====
const FAMILY_RATES = {
  // Topic 10
  "Foreign Policy & Maintenance":    { pct: 13.2, label: "Likely" },
  "Extent of Authoritarian Control": { pct: 10.5, label: "Likely" },
  "Policies on Women":               { pct: 7.9,  label: "Moderate" },
  "Economic Factors in Emergence":   { pct: 7.9,  label: "Moderate" },
  "Control of Opposition":           { pct: 7.9,  label: "Moderate" },
  "Propaganda in Emergence":         { pct: 5.3,  label: "Moderate" },
  "Use of Force in Maintenance":     { pct: 5.3,  label: "Moderate" },
  "Weak Political Systems":          { pct: 5.3,  label: "Moderate" },
  "Social Policies":                 { pct: 5.3,  label: "Moderate" },
  "Charismatic Leadership":          { pct: 5.3,  label: "Moderate" },
  "Propaganda in Maintenance":       { pct: 2.6,  label: "Unlikely" },
  "Use of Force in Emergence":       { pct: 2.6,  label: "Unlikely" },
  "Methods to Maintain Power":       { pct: 2.6,  label: "Unlikely" },
  "Social & Economic Policies":      { pct: 2.6,  label: "Unlikely" },
  "Domestic Economic Policies":      { pct: 2.6,  label: "Unlikely" },
  "War in Emergence":                { pct: 2.6,  label: "Unlikely" },
  "Social Division in Emergence":    { pct: 2.6,  label: "Unlikely" },
  "Conditions in Emergence":         { pct: 2.6,  label: "Unlikely" },
  "Attempts at Authoritarian Control":{ pct: 2.6, label: "Unlikely" },
  // Topic 11
  "Foreign Involvement in Civil Wars": { pct: 17.1, label: "Very Likely" },
  "Peacemaking":                       { pct: 14.3, label: "Likely" },
  "Women & War":                       { pct: 8.6,  label: "Moderate" },
  "Mobilisation & Outcome":            { pct: 8.6,  label: "Moderate" },
  "Short-Term Political Impact":       { pct: 8.6,  label: "Moderate" },
  "Territorial Disputes as Cause":     { pct: 5.7,  label: "Moderate" },
  "Economic Causes of War":            { pct: 5.7,  label: "Moderate" },
  "Short-Term Causes":                 { pct: 5.7,  label: "Moderate" },
  "Technology & Outcome":              { pct: 2.9,  label: "Unlikely" },
  "Ideology in Civil Wars":            { pct: 2.9,  label: "Unlikely" },
  "Political Repercussions":           { pct: 2.9,  label: "Unlikely" },
  "Territorial Changes as Consequence":{ pct: 2.9,  label: "Unlikely" },
  "Guerrilla Warfare":                 { pct: 2.9,  label: "Unlikely" },
  "Long-Term Causes":                  { pct: 2.9,  label: "Unlikely" },
  "Long- & Short-Term Causes":         { pct: 2.9,  label: "Unlikely" },
};

function getLikelihood(q) {
  return FAMILY_RATES[q.family] || { pct: 2.6, label: "Unlikely" };
}

function getLikelihoodCls(label) {
  if (label === "Very Likely") return "very-likely";
  if (label === "Likely")      return "likely";
  if (label === "Moderate")    return "moderate";
  return "unlikely";
}

// ===== Constants =====
const TOTAL_PAPERS = new Set(QUESTIONS.map(q => q.paper)).size;

// ===== State =====
let currentFilter = "all";
let likelihoodFilter = "all";
let searchQuery = "";
let currentQuestion = null;
let timerInterval = null;
let secondsRemaining = 50 * 60;
let audioCtx = null;

// ===== DOM =====
const setupView    = document.getElementById("setup-view");
const examView     = document.getElementById("exam-view");
const browseSection  = document.getElementById("browse-section");
const questionDisplay = document.getElementById("question-display");
const questionList = document.getElementById("question-list");
const randomBtn    = document.getElementById("random-btn");
const browseBtn    = document.getElementById("browse-btn");
const startBtn     = document.getElementById("start-btn");
const backBtn      = document.getElementById("back-btn");
const finishBtn    = document.getElementById("finish-btn");
const dismissBtn   = document.getElementById("dismiss-btn");
const timerDisplay = document.getElementById("timer-display");
const timeUpOverlay = document.getElementById("time-up-overlay");
const browseCountEl = document.getElementById("browse-count");
const timerProgress = document.querySelector(".timer-progress");
const RING_CIRCUMFERENCE = 2 * Math.PI * 54;

// ===== Init =====
const statTotal  = document.getElementById("stat-total");
const statPapers = document.getElementById("stat-papers");
if (statTotal)  statTotal.textContent  = QUESTIONS.length;
if (statPapers) statPapers.textContent = TOTAL_PAPERS;

// Initialize summary once DOM is parsed
document.addEventListener("DOMContentLoaded", () => {
  if (typeof updateFilterSummary === "function") updateFilterSummary();
});

// ===== Loader =====
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const app    = document.getElementById("app-content");
  setTimeout(() => {
    loader.classList.add("out");
    app.style.transition = "opacity 0.6s ease";
    app.style.opacity = "1";
    setTimeout(() => loader.remove(), 700);
  }, 1800);
});

// ===== Topic filter =====
document.querySelectorAll("#topic-filter .filter-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#topic-filter .filter-chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.topic;
    updateFilterSummary();
    if (!browseSection.classList.contains("hidden")) renderBrowseList();
  });
});

// ===== Likelihood filter =====
document.querySelectorAll("#likelihood-filter .filter-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#likelihood-filter .filter-chip").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    likelihoodFilter = btn.dataset.likelihood;
    updateFilterSummary();
    if (!browseSection.classList.contains("hidden")) renderBrowseList();
  });
});

// ===== Search =====
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search");
searchInput.addEventListener("input", e => {
  searchQuery = e.target.value.trim().toLowerCase();
  clearSearchBtn.classList.toggle("hidden", searchQuery === "");
  updateFilterSummary();
  if (!browseSection.classList.contains("hidden")) renderBrowseList();
});
clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  searchQuery = "";
  clearSearchBtn.classList.add("hidden");
  updateFilterSummary();
  if (!browseSection.classList.contains("hidden")) renderBrowseList();
});

function getFilteredQuestions() {
  return QUESTIONS.filter(q => {
    if (currentFilter !== "all" && q.topic !== parseInt(currentFilter)) return false;
    if (likelihoodFilter !== "all" && getLikelihood(q).label !== likelihoodFilter) return false;
    if (searchQuery) {
      const hay = `${q.text} ${q.family} ${q.paper}`.toLowerCase();
      if (!hay.includes(searchQuery)) return false;
    }
    return true;
  });
}

function updateFilterSummary() {
  const el = document.getElementById("filter-summary");
  if (!el) return;
  const n = getFilteredQuestions().length;
  const parts = [`${n} question${n === 1 ? "" : "s"} match`];
  if (currentFilter !== "all") parts.push(`Topic ${currentFilter}`);
  if (likelihoodFilter !== "all") parts.push(likelihoodFilter);
  if (searchQuery) parts.push(`"${searchQuery}"`);
  el.textContent = parts.join(" · ");
}

// ===== Random question =====
randomBtn.addEventListener("click", () => {
  if (!browseSection.classList.contains("hidden")) {
    browseSection.classList.add("hidden");
  }
  const pool = getFilteredQuestions();
  if (pool.length === 0) {
    alert("No questions match the current filters. Try loosening them.");
    return;
  }
  const q = pool[Math.floor(Math.random() * pool.length)];
  showQuestion(q);
});

// ===== Browse list =====
browseBtn.addEventListener("click", () => {
  if (browseSection.classList.contains("hidden")) {
    renderBrowseList();
    browseSection.classList.remove("hidden");
    questionDisplay.classList.add("hidden");
  } else {
    browseSection.classList.add("hidden");
  }
});

function renderBrowseList() {
  const pool = getFilteredQuestions();
  questionList.innerHTML = "";
  if (browseCountEl) {
    browseCountEl.textContent = `${pool.length} question${pool.length === 1 ? "" : "s"}`;
  }

  // Group by family, preserving insertion order (first occurrence sets family order)
  const familyMap = new Map();
  pool.forEach(q => {
    if (!familyMap.has(q.family)) familyMap.set(q.family, []);
    familyMap.get(q.family).push(q);
  });

  // Sort families by rate descending
  const sorted = [...familyMap.entries()].sort((a, b) => {
    const ra = (FAMILY_RATES[a[0]] || { pct: 0 }).pct;
    const rb = (FAMILY_RATES[b[0]] || { pct: 0 }).pct;
    return rb - ra;
  });

  sorted.forEach(([family, questions]) => {
    const { pct, label } = FAMILY_RATES[family] || { pct: 2.6, label: "Unlikely" };
    const cls = getLikelihoodCls(label);

    // Family header
    const header = document.createElement("div");
    header.className = "family-header";
    header.innerHTML = `
      <span class="family-name">${escapeHtml(family)}</span>
      <span class="badge ${cls}">${pct}% · ${label}</span>
    `;
    questionList.appendChild(header);

    // Questions in this family
    questions.forEach(q => {
      const item = document.createElement("div");
      item.className = "list-item";
      item.innerHTML = `
        <div class="list-item-meta">
          <span class="badge badge-dark">${q.paper}</span>
          <span class="badge badge-outline">Q${q.num}</span>
        </div>
        <div class="list-item-text">${escapeHtml(q.text)}</div>
      `;
      item.addEventListener("click", () => {
        showQuestion(q);
        browseSection.classList.add("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      questionList.appendChild(item);
    });
  });
}

// ===== Show question =====
function showQuestion(q) {
  currentQuestion = q;
  const { pct, label } = getLikelihood(q);
  const cls = getLikelihoodCls(label);

  document.getElementById("q-paper").textContent = q.paper;
  document.getElementById("q-topic").textContent = `Topic ${q.topic}`;

  const likelihoodEl = document.getElementById("q-likelihood");
  likelihoodEl.textContent = `${pct}% · ${label}`;
  likelihoodEl.className = `badge ${cls}`;

  const familyEl = document.getElementById("q-family");
  if (familyEl) familyEl.textContent = q.family;

  document.getElementById("q-num").textContent = `${q.num}.`;
  document.getElementById("q-text").textContent = q.text;

  questionDisplay.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ===== Start timer =====
startBtn.addEventListener("click", () => {
  if (!currentQuestion) return;

  document.getElementById("exam-paper").textContent = currentQuestion.paper;
  document.getElementById("exam-topic").textContent = `Topic ${currentQuestion.topic}`;
  document.getElementById("exam-num").textContent = `${currentQuestion.num}.`;
  document.getElementById("exam-text").textContent = currentQuestion.text;

  setupView.classList.add("fade-out");
  setTimeout(() => {
    setupView.classList.add("hidden");
    setupView.classList.remove("fade-out");
    examView.classList.remove("hidden");
  }, 300);

  secondsRemaining = 50 * 60;
  updateTimerDisplay();
  timerInterval = setInterval(tick, 1000);
});

function tick() {
  secondsRemaining--;
  updateTimerDisplay();
  if (secondsRemaining <= 0) {
    clearInterval(timerInterval);
    timeUp();
  }
}

function updateTimerDisplay() {
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  const progress = secondsRemaining / (50 * 60);
  timerProgress.style.strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  timerProgress.classList.remove("warning", "danger");
  if (secondsRemaining <= 60)       timerProgress.classList.add("danger");
  else if (secondsRemaining <= 300) timerProgress.classList.add("warning");

  timerDisplay.classList.toggle("danger", secondsRemaining <= 60);
}

// ===== Time up =====
function timeUp() {
  timeUpOverlay.classList.remove("hidden");
  playAlarm();
}

function playAlarm() {
  try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
  catch (e) { return; }

  let count = 0;
  function beep() {
    if (count >= 30 || !audioCtx) return;
    const osc  = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.value = count % 2 === 0 ? 880 : 660;
    osc.type = "sine";
    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.02);
    gain.gain.linearRampToValueAtTime(0, now + 0.35);
    osc.start(now); osc.stop(now + 0.4);
    count++;
  }
  beep();
  setInterval(beep, 500);
}

// ===== Finish early =====
finishBtn.addEventListener("click", () => {
  if (!confirm("Finish early? The timer will stop.")) return;
  clearInterval(timerInterval);
  timeUp();
});

// ===== Dismiss =====
dismissBtn.addEventListener("click", () => {
  if (audioCtx) { audioCtx.close(); audioCtx = null; }
  timeUpOverlay.classList.add("hidden");
  examView.classList.add("fade-out");
  setTimeout(() => {
    examView.classList.add("hidden");
    examView.classList.remove("fade-out");
    setupView.classList.remove("hidden");
    document.getElementById("exam-notes").value = "";
  }, 300);
});

// ===== Back =====
backBtn.addEventListener("click", () => {
  questionDisplay.classList.add("fade-out");
  setTimeout(() => {
    questionDisplay.classList.add("hidden");
    questionDisplay.classList.remove("fade-out");
  }, 300);
});

function escapeHtml(str) {
  const d = document.createElement("div");
  d.textContent = str;
  return d.innerHTML;
}
