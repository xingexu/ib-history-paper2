// ===== Likelihood calculation =====
const TOTAL_PAPERS = new Set(QUESTIONS.map(q => q.paper)).size;

function getPrimaryTheme(question) {
  return question.themes[1] || question.themes[0];
}

function getCategoryTheme(question) {
  return question.themes[0];
}

function calculateLikelihood(question) {
  const category = getCategoryTheme(question);
  const primary = getPrimaryTheme(question);

  const papersPerTopic = new Set(
    QUESTIONS.filter(q => q.topic === question.topic).map(q => q.paper)
  ).size;

  const matchingPapers = new Set(
    QUESTIONS.filter(q =>
      q.topic === question.topic &&
      q.themes.includes(category) &&
      q.themes.includes(primary)
    ).map(q => q.paper)
  ).size;

  return Math.round((matchingPapers / papersPerTopic) * 100);
}

function getLikelihoodLabel(pct) {
  if (pct >= 20) return { label: "Very Likely", cls: "very-likely" };
  if (pct >= 10) return { label: "Likely", cls: "likely" };
  if (pct >= 5) return { label: "Moderate", cls: "moderate" };
  return { label: "Unlikely", cls: "unlikely" };
}

// ===== State =====
let currentFilter = "all";
let currentQuestion = null;
let timerInterval = null;
let secondsRemaining = 50 * 60;
let audioCtx = null;

// ===== DOM =====
const setupView = document.getElementById("setup-view");
const examView = document.getElementById("exam-view");
const browseSection = document.getElementById("browse-section");
const questionDisplay = document.getElementById("question-display");
const questionList = document.getElementById("question-list");
const randomBtn = document.getElementById("random-btn");
const browseBtn = document.getElementById("browse-btn");
const startBtn = document.getElementById("start-btn");
const backBtn = document.getElementById("back-btn");
const finishBtn = document.getElementById("finish-btn");
const dismissBtn = document.getElementById("dismiss-btn");
const timerDisplay = document.getElementById("timer-display");
const timeUpOverlay = document.getElementById("time-up-overlay");
const browseCountEl = document.getElementById("browse-count");
const timerProgress = document.querySelector(".timer-progress");
const RING_CIRCUMFERENCE = 2 * Math.PI * 54;

// ===== Init =====
const statTotal = document.getElementById("stat-total");
const statPapers = document.getElementById("stat-papers");
if (statTotal) statTotal.textContent = QUESTIONS.length;
if (statPapers) statPapers.textContent = TOTAL_PAPERS;

// ===== Loader =====
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const app = document.getElementById("app-content");
  // Wait for the fill animation (1s delay 0.5s + 0.2s buffer)
  setTimeout(() => {
    loader.classList.add("out");
    app.style.transition = "opacity 0.6s ease";
    app.style.opacity = "1";
    setTimeout(() => loader.remove(), 700);
  }, 1800);
});

// ===== Topic filter =====
document.querySelectorAll(".topic-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".topic-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.topic;
    if (!browseSection.classList.contains("hidden")) {
      renderBrowseList();
    }
  });
});

function getFilteredQuestions() {
  if (currentFilter === "all") return QUESTIONS;
  return QUESTIONS.filter(q => q.topic === parseInt(currentFilter));
}

// ===== Random question =====
randomBtn.addEventListener("click", () => {
  // Close browse if open
  if (!browseSection.classList.contains("hidden")) {
    browseSection.classList.add("hidden");
  }
  const pool = getFilteredQuestions();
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

  pool.forEach((q, i) => {
    const pct = calculateLikelihood(q);
    const { label, cls } = getLikelihoodLabel(pct);

    const item = document.createElement("div");
    item.className = "list-item";
    item.style.animationDelay = `${i * 0.03}s`;
    item.innerHTML = `
      <div class="list-item-meta">
        <span class="badge badge-dark">${q.paper}</span>
        <span class="badge badge-outline">Topic ${q.topic} · Q${q.num}</span>
        <span class="badge ${cls}">${pct}% · ${label}</span>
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
}

// ===== Show question =====
function showQuestion(q) {
  currentQuestion = q;
  const pct = calculateLikelihood(q);
  const { label, cls } = getLikelihoodLabel(pct);

  document.getElementById("q-paper").textContent = q.paper;
  document.getElementById("q-topic").textContent = `Topic ${q.topic}`;

  const likelihoodEl = document.getElementById("q-likelihood");
  likelihoodEl.textContent = `${pct}% · ${label}`;
  likelihoodEl.className = `badge ${cls}`;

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

  // Update ring progress
  const totalSeconds = 50 * 60;
  const progress = secondsRemaining / totalSeconds;
  const offset = RING_CIRCUMFERENCE * (1 - progress);
  timerProgress.style.strokeDashoffset = offset;

  timerProgress.classList.remove("warning", "danger");
  if (secondsRemaining <= 60) {
    timerProgress.classList.add("danger");
  } else if (secondsRemaining <= 300) {
    timerProgress.classList.add("warning");
  }
}

// ===== Time up =====
function timeUp() {
  timeUpOverlay.classList.remove("hidden");
  playAlarm();
}

function playAlarm() {
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) {
    return;
  }

  let count = 0;
  const maxBeeps = 30;

  function beep() {
    if (count >= maxBeeps || !audioCtx) return;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.frequency.value = count % 2 === 0 ? 880 : 660;
    osc.type = "sine";

    const now = audioCtx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.02);
    gain.gain.linearRampToValueAtTime(0, now + 0.35);

    osc.start(now);
    osc.stop(now + 0.4);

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
  if (audioCtx) {
    audioCtx.close();
    audioCtx = null;
  }
  timeUpOverlay.classList.add("hidden");
  examView.classList.add("fade-out");
  setTimeout(() => {
    examView.classList.add("hidden");
    examView.classList.remove("fade-out");
    setupView.classList.remove("hidden");
    document.getElementById("exam-notes").value = "";
  }, 300);
});

// ===== Back button =====
backBtn.addEventListener("click", () => {
  questionDisplay.classList.add("fade-out");
  setTimeout(() => {
    questionDisplay.classList.add("hidden");
    questionDisplay.classList.remove("fade-out");
  }, 300);
});

// ===== Utilities =====
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
