# 🎓 CampusFlow - 대학생 일정 및 일과 관리 웹 서비스

## 1. 프로젝트 소개
**CampusFlow**는 대학생이 학기 중 강의 시간표, 시험·과제 마감일(D-Day), 공강 시간 집중 루틴을 한곳에서 통합 관리할 수 있도록 제작한 정적 웹 애플리케이션입니다. 별도의 백엔드 서버 없이 브라우저의 `localStorage`를 활용하여 개인 일정 데이터가 자동 저장되며, GitHub Pages를 통해 배포되었습니다.

- **GitHub Pages 배포 주소:** https://yangjw0123.github.io/group-5/

---

## 2. 주요 기능
1. **홈 대시보드 (`index.html`)**
   - 오늘 요일에 해당하는 강의 시간표 자동 브리핑
   - 마감 3일 이내(`D-3` 이하) 긴급 과제 요약 알림
   - 공강 시간 활용을 위한 뽀모도로 집중 타이머 (25분 / 50분 / 10분 모드)
   - 라이트모드 / 다크모드 테마 전환
2. **주간 강의 시간표 (`timetable.html`)**
   - 월~금 1~6교시 강의명 및 강의실 등록/삭제
   - 시연용 예시 시간표 원클릭 채우기 및 전체 초기화
3. **과제 & 시험 D-Day 관리 (`tasks.html`)**
   - 카테고리별(과제, 시험, 팀플, 개인 일과) 일정 등록 및 자동 D-Day 계산
   - 완료 체크리스트 및 필터링(전체 / 마감 임박 / 완료됨)

---

## 3. 실행 화면
- **홈 대시보드:** 오늘의 강의 일정, 마감 임박 과제 요약, 공강 집중 타이머 제공
- **주간 시간표:** 요일·교시별 강의 블록 시각화 및 클릭 삭제 지원
- **과제 & D-Day:** 마감일 기준 자동 `D-Day` 배지 표시 및 상태별 필터링 지원

---

## 4. 실행 방법
1. 본 저장소를 로컬 컴퓨터로 복제합니다.
   ```bash
   git clone [https://github.com/Yangjw0123/group-5.git](https://github.com/Yangjw0123/group-5.git)
   ```
2. 폴더 내 `index.html` 파일을 웹 브라우저(Chrome, Edge 등)로 열거나 VS Code의 **Live Server** 확장 프로그램으로 실행합니다.
3. 또는 상단의 **GitHub Pages 배포 주소**로 바로 접속하여 사용할 수 있습니다.

---

## 5. 사용한 기술 및 오픈소스
- **Frontend:** HTML5, CSS3 (CSS Variables, Grid/Flexbox 반응형 레이아웃), Vanilla JavaScript (ES6+)
- **Storage:** Web Storage API (`localStorage`)
- **Collaboration & Hosting:** Git, GitHub Issues & Projects, Pull Request, GitHub Pages

---

## 6. 팀원 및 역할 분담 (3일 × 3인 협업)

| 역할 | 이름 (GitHub ID) | 담당 페이지 및 파일 | 3일간 주요 구현 내용 |
| :--- | :--- | :--- | :--- |
| **팀장** | 팀장 (`@Yangjw0123`) | `index.html`<br>`js/dashboard.js` | 저장소 및 이슈 총괄, 홈 대시보드 레이아웃, 뽀모도로 타이머, 페이지 간 데이터 연동, GitHub Pages 배포 |
| **팀원 2** | 팀원 2 (`@kwj0511`)| `timetable.html`<br>`js/timetable.js`<br>`style.css` | 주간 강의 시간표 페이지 구현, 시간표 데이터 저장 로직, 다크모드 및 반응형 CSS 스타일링 |
| **팀원 3** | 김부성 (`@mni072`) | `tasks.html`<br>`js/tasks.js`<br>`README.md` | 과제·시험 D-Day 자동 계산 및 필터링 기능 구현, 프로젝트 소개 및 협업 문서(`README.md`) 작성 |