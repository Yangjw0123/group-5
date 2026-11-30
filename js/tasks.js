const STORAGE_KEY_TASKS = "campusflow_tasks_v1";
let tasks = JSON.parse(localStorage.getItem(STORAGE_KEY_TASKS)) || [];
let currentFilter = "all";

const taskForm = document.getElementById("task-form");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const filterButtons = document.querySelectorAll(".filter-group .chip");

function getDiffDays(targetDateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(targetDateStr);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
}

function calculateDDay(targetDateStr) {
  const diffDays = getDiffDays(targetDateStr);
  if (diffDays === 0) return { label: "D-Day", urgent: true };
  if (diffDays > 0) return { label: `D-${diffDays}`, urgent: diffDays <= 3 };
  return { label: `D+${Math.abs(diffDays)}`, urgent: false };
}

function saveTasks() {
  localStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.sort((a, b) => new Date(a.date) - new Date(b.date));

  const remaining = tasks.filter((t) => !t.done).length;
  taskCount.textContent = `남은 할 일 ${remaining}개`;

  const filtered = tasks.filter((t) => {
    if (currentFilter === "urgent") return !t.done && getDiffDays(t.date) <= 3;
    if (currentFilter === "done") return t.done;
    return true;
  });

  if (filtered.length === 0) {
    taskList.innerHTML = `<li class="empty-msg" style="padding:16px; text-align:center;">표시할 일정이 없습니다.</li>`;
    return;
  }

  filtered.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.done ? "done" : ""}`;
    const dday = calculateDDay(task.date);

    li.innerHTML = `
      <div class="task-info">
        <input type="checkbox" ${task.done ? "checked" : ""} />
        <div>
          <div class="task-title"><strong>[${task.category}]</strong> ${task.title}</div>
          <small style="color: var(--text-muted)">마감일: ${task.date}</small>
        </div>
      </div>
      <div class="task-right">
        <span class="dday-tag ${dday.urgent ? "urgent" : ""}">${dday.label}</span>
        <button class="btn-text-danger">삭제</button>
      </div>
    `;

    li.querySelector('input[type="checkbox"]').addEventListener("change", () => {
      task.done = !task.done;
      saveTasks();
      renderTasks();
    });

    li.querySelector("button").addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks();
      renderTasks();
    });

    taskList.appendChild(li);
  });
}

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const category = document.getElementById("task-category").value;
  const title = document.getElementById("task-title").value.trim();
  const date = document.getElementById("task-date").value;

  if (!title || !date) return;

  tasks.push({
    id: Date.now(),
    category,
    title,
    date,
    done: false,
  });

  saveTasks();
  renderTasks();
  taskForm.reset();
});

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

renderTasks();