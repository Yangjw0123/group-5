const DAYS = ["월", "화", "수", "목", "금"];
const PERIODS = [1, 2, 3, 4, 5, 6];
const STORAGE_KEY_TIMETABLE = "campusflow_timetable_v1";

let scheduleData = JSON.parse(localStorage.getItem(STORAGE_KEY_TIMETABLE)) || {};

const timetableBody = document.getElementById("timetable-body");
const classForm = document.getElementById("class-form");
const clearBtn = document.getElementById("clear-timetable");

function saveTimetable() {
  localStorage.setItem(STORAGE_KEY_TIMETABLE, JSON.stringify(scheduleData));
}

function renderTimetable() {
  timetableBody.innerHTML = "";

  PERIODS.forEach((period) => {
    const tr = document.createElement("tr");
    const periodCell = document.createElement("td");
    periodCell.textContent = `${period}교시`;
    tr.appendChild(periodCell);

    DAYS.forEach((day) => {
      const td = document.createElement("td");
      const key = `${day}-${period}`;
      const item = scheduleData[key];

      if (item) {
        const div = document.createElement("div");
        div.className = "class-cell";
        div.title = "클릭하면 삭제됩니다";
        div.innerHTML = `<strong>${item.name}</strong><span>${item.room || ""}</span>`;
        div.addEventListener("click", () => {
          if (confirm(`'${item.name}' 강의를 삭제할까요?`)) {
            delete scheduleData[key];
            saveTimetable();
            renderTimetable();
          }
        });
        td.appendChild(div);
      }
      tr.appendChild(td);
    });

    timetableBody.appendChild(tr);
  });
}

classForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("class-name").value.trim();
  const day = document.getElementById("class-day").value;
  const period = document.getElementById("class-period").value;
  const room = document.getElementById("class-room").value.trim();

  if (!name) return;

  scheduleData[`${day}-${period}`] = { name, room };
  saveTimetable();
  renderTimetable();
  classForm.reset();
});

clearBtn.addEventListener("click", () => {
  if (confirm("시간표를 모두 초기화하시겠습니까?")) {
    scheduleData = {};
    saveTimetable();
    renderTimetable();
  }
});

renderTimetable();// 시연용 시간표 예시 데이터 자동 채우기
const sampleBtn = document.getElementById("sample-timetable");
if (sampleBtn) {
  sampleBtn.addEventListener("click", () => {
    scheduleData = {
      "월-1": { name: "전자기학", room: "제1공학관 301" },
      "수-1": { name: "전자기학", room: "제1공학관 301" },
      "화-2": { name: "미분적분학2", room: "경상관 204" },
      "목-2": { name: "미분적분학2", room: "경상관 204" },
      "금-3": { name: "오픈소스SW실습", room: "학술정보관 PC실" }
    };
    saveTimetable();
    renderTimetable();
  });
}