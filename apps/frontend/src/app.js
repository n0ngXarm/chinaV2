const API_BASE_URL = (() => {
  const { hostname, protocol } = window.location;
  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return "http://localhost:5101";
  }
  return `${protocol}//${hostname}:5101`;
})();

const state = {
  lessons: [],
  selectedLessonId: null,
  activeTab: "overview",
  lessonDetail: null,
};

const els = {
  apiState: document.querySelector("#apiState"),
  apiUrl: document.querySelector("#apiUrl"),
  lessonList: document.querySelector("#lessonList"),
  lessonTitle: document.querySelector("#lessonTitle"),
  lessonTheme: document.querySelector("#lessonTheme"),
  lessonSubtitle: document.querySelector("#lessonSubtitle"),
  lessonDescription: document.querySelector("#lessonDescription"),
  metricVocab: document.querySelector("#metricVocab"),
  metricGrammar: document.querySelector("#metricGrammar"),
  metricQuiz: document.querySelector("#metricQuiz"),
  contentPanel: document.querySelector("#contentPanel"),
  refreshButton: document.querySelector("#refreshButton"),
};

els.apiUrl.textContent = API_BASE_URL;

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API ${response.status}: ${response.statusText}`);
  }

  return response.json();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setApiStatus(ok, text) {
  els.apiState.textContent = text;
  document.body.dataset.api = ok ? "ok" : "error";
}

function renderLessonList() {
  els.lessonList.innerHTML = state.lessons
    .map((lesson) => {
      const activeClass = lesson.id === state.selectedLessonId ? " is-active" : "";
      return `
        <button class="lesson-link${activeClass}" data-lesson-id="${lesson.id}" type="button">
          <span>${escapeHtml(lesson.code)}</span>
          <strong>${escapeHtml(lesson.title)}</strong>
        </button>
      `;
    })
    .join("");
}

function renderHeader() {
  const lesson = state.lessonDetail;
  if (!lesson) return;

  els.lessonTitle.textContent = lesson.title;
  els.lessonTheme.textContent = lesson.theme;
  els.lessonSubtitle.textContent = lesson.subtitle;
  els.lessonDescription.textContent = lesson.description;
  els.metricVocab.textContent = lesson.vocabulary.length;
  els.metricGrammar.textContent = lesson.grammar.length;
  els.metricQuiz.textContent = lesson.quiz.length;
}

function renderOverview() {
  const lesson = state.lessonDetail;
  return `
    <div class="section-heading">
      <h2>Lesson flow</h2>
      <p>โครงสำหรับแยกงานให้เพื่อนเติมเนื้อหาและกิจกรรม</p>
    </div>
    <div class="flow-grid">
      ${[
        ["1", "Vocabulary", "ใส่คำจีน พินอิน คำแปล และตัวอย่าง"],
        ["2", "Grammar", "สรุปโครงสร้างประโยคที่ต้องใช้ในบท"],
        ["3", "Dialogue", "ใส่บทสนทนาจากหนังสือหรือสถานการณ์"],
        ["4", "Practice", "ออกแบบเกมหรือแบบฝึกหัดท้ายบท"],
      ]
        .map(
          ([step, title, text]) => `
            <article class="flow-item">
              <span>${step}</span>
              <h3>${title}</h3>
              <p>${text}</p>
            </article>
          `,
        )
        .join("")}
    </div>
    <div class="note-band">
      <strong>Next content owner:</strong>
      <span>${escapeHtml(lesson.owner_note)}</span>
    </div>
  `;
}

function renderVocabulary() {
  const rows = state.lessonDetail.vocabulary
    .map(
      (item) => `
        <tr>
          <td class="hanzi">${escapeHtml(item.hanzi)}</td>
          <td>${escapeHtml(item.pinyin)}</td>
          <td>${escapeHtml(item.thai)}</td>
          <td>${escapeHtml(item.example)}</td>
        </tr>
      `,
    )
    .join("");

  return `
    <div class="section-heading">
      <h2>Vocabulary</h2>
      <p>ตารางนี้ดึงจาก backend/database เพื่อนเติมคำศัพท์เพิ่มได้ทีหลัง</p>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>จีน</th>
            <th>พินอิน</th>
            <th>ไทย</th>
            <th>ตัวอย่าง</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;
}

function renderGrammar() {
  return `
    <div class="section-heading">
      <h2>Grammar</h2>
      <p>โครงสร้างประโยคสำคัญของบทเรียน</p>
    </div>
    <div class="grammar-list">
      ${state.lessonDetail.grammar
        .map(
          (item) => `
            <article class="grammar-item">
              <h3>${escapeHtml(item.pattern)}</h3>
              <p>${escapeHtml(item.explanation)}</p>
              <code>${escapeHtml(item.example)}</code>
            </article>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderDialogue() {
  return `
    <div class="section-heading">
      <h2>Dialogue</h2>
      <p>บทสนทนาตัวอย่างสำหรับหน้า drill-down</p>
    </div>
    <div class="dialogue-list">
      ${state.lessonDetail.dialogues
        .map(
          (line) => `
            <article class="dialogue-line">
              <span>${escapeHtml(line.speaker)}</span>
              <div>
                <strong>${escapeHtml(line.hanzi)}</strong>
                <p>${escapeHtml(line.pinyin)}</p>
                <small>${escapeHtml(line.thai)}</small>
              </div>
            </article>
          `,
        )
        .join("")}
    </div>
  `;
}

function renderQuiz() {
  return `
    <div class="section-heading">
      <h2>Quiz</h2>
      <p>Prototype แบบทดสอบท้ายบท แสดงคะแนนได้ทันที</p>
    </div>
    <form id="quizForm" class="quiz-form">
      ${state.lessonDetail.quiz
        .map(
          (question, index) => `
            <fieldset class="quiz-question">
              <legend>${index + 1}. ${escapeHtml(question.question)}</legend>
              ${question.options
                .map(
                  (option) => `
                    <label>
                      <input type="radio" name="q_${question.id}" value="${option.id}" />
                      <span>${escapeHtml(option.label)}</span>
                    </label>
                  `,
                )
                .join("")}
            </fieldset>
          `,
        )
        .join("")}
      <button type="submit">Submit quiz</button>
      <output id="quizResult"></output>
    </form>
  `;
}

function renderReport() {
  const lesson = state.lessonDetail;
  return `
    <div class="section-heading">
      <h2>Report draft</h2>
      <p>สรุปข้อมูลที่ดึงไปใส่รายงานได้</p>
    </div>
    <div class="report-block">
      <p><strong>บทเรียน:</strong> ${escapeHtml(lesson.title)}</p>
      <p><strong>แนวคิด:</strong> ${escapeHtml(lesson.theme)}</p>
      <p><strong>จำนวนคำศัพท์:</strong> ${lesson.vocabulary.length}</p>
      <p><strong>จำนวนไวยากรณ์:</strong> ${lesson.grammar.length}</p>
      <p><strong>จำนวนคำถาม:</strong> ${lesson.quiz.length}</p>
    </div>
  `;
}

function renderPanel() {
  const renderers = {
    overview: renderOverview,
    vocabulary: renderVocabulary,
    grammar: renderGrammar,
    dialogue: renderDialogue,
    quiz: renderQuiz,
    report: renderReport,
  };

  els.contentPanel.innerHTML = renderers[state.activeTab]();

  if (state.activeTab === "quiz") {
    document.querySelector("#quizForm").addEventListener("submit", submitQuiz);
  }
}

async function selectLesson(lessonId) {
  state.selectedLessonId = lessonId;
  state.lessonDetail = await request(`/api/lessons/${lessonId}`);
  renderLessonList();
  renderHeader();
  renderPanel();
}

async function submitQuiz(event) {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const answers = [...formData.entries()].map(([key, value]) => ({
    questionId: Number(key.replace("q_", "")),
    optionId: Number(value),
  }));

  const result = await request("/api/quiz/submit", {
    method: "POST",
    body: JSON.stringify({ lessonId: state.selectedLessonId, answers }),
  });

  document.querySelector("#quizResult").textContent = `คะแนน ${result.score}/${result.total}`;
}

async function loadApp() {
  try {
    setApiStatus(true, "กำลังโหลดข้อมูล");
    const health = await request("/health");
    state.lessons = await request("/api/lessons");
    setApiStatus(health.database === "ok", "API พร้อมใช้งาน");
    await selectLesson(state.selectedLessonId || state.lessons[0].id);
  } catch (error) {
    setApiStatus(false, "API เชื่อมต่อไม่ได้");
    els.contentPanel.innerHTML = `
      <div class="error-state">
        <h2>โหลดข้อมูลไม่สำเร็จ</h2>
        <p>${escapeHtml(error.message)}</p>
      </div>
    `;
  }
}

els.lessonList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-lesson-id]");
  if (!button) return;
  selectLesson(button.dataset.lessonId);
});

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    state.activeTab = tab.dataset.tab;
    renderPanel();
  });
});

els.refreshButton.addEventListener("click", loadApp);

loadApp();

