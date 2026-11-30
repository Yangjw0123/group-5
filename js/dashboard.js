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
