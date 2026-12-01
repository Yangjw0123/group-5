// 1. 오늘 날짜 표시
const todayBadge = document.getElementById("today-date");
const now = new Date();
const weekNames = ["일", "월", "화", "수", "목", "금", "토"];
if (todayBadge) {
  todayBadge.textContent = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, "0")}.${String(now.getDate()).padStart(2, "0")} (${weekNames[now.getDay()]})`;
}

// 2. 다크모드 토글
const themeToggle = document.getElementById("theme-toggle");
if (localStorage.getItem("campusflow_theme") === "dark") {
  document.body.classList.add("dark");
  if (themeToggle) themeToggle.textContent = "☀️ 라이트모드";
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const isDark = document.body.classList.contains("dark");
    themeToggle.textContent = isDark ? "☀️ 라이트모드" : "🌙 다크모드";
    localStorage.setItem("campusflow_theme", isDark ? "dark" : "light");
  });
}

// 3. 뽀모도로 집중 타이머
let defaultMinutes = 25;
let remainingSeconds = defaultMinutes * 60;
let timerInterval = null;

const timerDisplay = document.getElementById("timer-display");
const startBtn = document.getElementById("timer-start");
const pauseBtn = document.getElementById("timer-pause");
const resetBtn = document.getElementById("timer-reset");
const modeChips = document.querySelectorAll(".mode-buttons .chip");

function updateTimerDisplay() {
  if (!timerDisplay) return;
  const mins = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const secs = String(remainingSeconds % 60).padStart(2, "0");
  timerDisplay.textContent = `${mins}:${secs}`;
}

if (startBtn) {
  startBtn.addEventListener("click", () => {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
      if (remainingSeconds > 0) {
        remainingSeconds--;
        updateTimerDisplay();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        alert("⏰ 집중 시간이 종료되었습니다! 잠시 휴식하세요.");
      }
    }, 1000);
  });
}

if (pauseBtn) {
  pauseBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
  });
}

if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    remainingSeconds = defaultMinutes * 60;
    updateTimerDisplay();
  });
}

modeChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    modeChips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    clearInterval(timerInterval);
    timerInterval = null;
    defaultMinutes = Number(chip.dataset.minutes);
    remainingSeconds = defaultMinutes * 60;
    updateTimerDisplay();
  });
});

updateTimerDisplay();
// 4. 오늘 요일의 강의 및 마감 임박 과제 대시보드 자동 연동
function renderDashboardSummary() {
  const todayClassesEl = document.getElementById("today-classes");
  const urgentTasksEl = document.getElementById("urgent-tasks");

  const todayKor = weekNames[new Date().getDay()];
  const scheduleData = JSON.parse(localStorage.getItem("campusflow_timetable_v1")) || {};
  const todayList = [];

  for (let p = 1; p <= 6; p++) {
    const item = scheduleData[`${todayKor}-${p}`];
    if (item) todayList.push({ period: p, ...item });
  }

  if (todayClassesEl && todayList.length > 0) {
    todayClassesEl.innerHTML = todayList
      .map((c) => `<li><strong>${c.period}교시 · ${c.name}</strong><span>${c.room || "강의실 미정"}</span></li>`)
      .join("");
  }

  const tasks = JSON.parse(localStorage.getItem("campusflow_tasks_v1")) || [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const urgentList = tasks.filter((t) => {
    if (t.done) return false;
    const target = new Date(t.date);
    target.setHours(0, 0, 0, 0);
    const diff = Math.round((target - today) / (1000 * 60 * 60 * 24));
    return diff <= 3;
  });

  if (urgentTasksEl && urgentList.length > 0) {
    urgentTasksEl.innerHTML = urgentList
      .map((t) => `<li><span><strong>[${t.category}]</strong> ${t.title}</span><span class="dday-tag urgent">${t.date}</span></li>`)
      .join("");
  }
}

renderDashboardSummary();
