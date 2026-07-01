/* ═══════════════════════════════════════════════════════════
   CHINA-V2  ·  app.js  ·  Classroom Hub & CMS Logic
   ═══════════════════════════════════════════════════════════ */

// ─── Constants & Data Maps ───────────────────────────────

const TIMES = new Map([
  [9,  { zh: '九点',   pinyin: 'jiǔ diǎn',    th: '9 โมงเช้า'    }],
  [12, { zh: '十二点', pinyin: 'shí èr diǎn', th: '12 โมงเที่ยง' }],
  [15, { zh: '三点',   pinyin: 'sān diǎn',    th: '3 โมงบ่าย'    }],
  [17, { zh: '五点',   pinyin: 'wǔ diǎn',     th: '5 โมงเย็น'    }],
  [18, { zh: '六点',   pinyin: 'liù diǎn',    th: '6 โมงเย็น'    }],
  [20, { zh: '八点',   pinyin: 'bā diǎn',     th: '4 ทุ่ม'        }],
]);

const DAYS = new Map([
  [1, { zh: '星期一', pinyin: 'xīng qī yī',  th: 'วันจันทร์'  }],
  [2, { zh: '星期二', pinyin: 'xīng qī èr',  th: 'วันอังคาร' }],
  [3, { zh: '星期三', pinyin: 'xīng qī sān', th: 'วันพุธ'     }],
  [4, { zh: '星期四', pinyin: 'xīng qī sì',  th: 'วันพฤหัสฯ' }],
  [5, { zh: '星期五', pinyin: 'xīng qī wǔ',  th: 'วันศุกร์'   }],
  [6, { zh: '星期六', pinyin: 'xīng qī liù', th: 'วันเสาร์'   }],
  [7, { zh: '星期日', pinyin: 'xīng qī rì',  th: 'วันอาทิตย์' }],
]);

// ─── State Manager ───────────────────────────────────────

const state = {
  cmsLesson: 'lesson-4',
  cmsTab: 'vocab',
  editModeId: null,
  activeLessonData: null,
  activeTasksData: [],
  simDay: null,
  simTime: null
};

// ─── Toast Notifications ─────────────────────────────────

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;

  container.appendChild(toast);

  // Auto remove after 3s
  setTimeout(() => {
    toast.style.animation = 'fadeIn 0.3s ease reverse forwards';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// ─── Lesson 4 Simulator ──────────────────────────────────

function openSimulator() {
  const overlay = document.getElementById('simulator-overlay');
  if (overlay) {
    overlay.classList.add('open');
    overlay.focus();
  }
  document.body.style.overflow = 'hidden';

  const btn = document.getElementById('btn-open-sim');
  if (btn) btn.setAttribute('aria-expanded', 'true');
}

function closeSimulator() {
  const overlay = document.getElementById('simulator-overlay');
  if (overlay) {
    overlay.classList.remove('open');
  }
  document.body.style.overflow = '';

  const btn = document.getElementById('btn-open-sim');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// Event Listeners for Simulator Closing
document.addEventListener('DOMContentLoaded', () => {
  const simOverlay = document.getElementById('simulator-overlay');
  if (simOverlay) {
    simOverlay.addEventListener('click', (e) => {
      if (e.target === simOverlay) closeSimulator();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSimulator();
  });
});

function selectDay(dayNum) {
  state.simDay = dayNum;
  document.querySelectorAll('.sim-day-btn').forEach(btn => {
    const isSelected = Number(btn.dataset.day) === dayNum;
    btn.classList.toggle('selected', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
  });
  renderDialogue();
}

function selectTime(timeNum) {
  state.simTime = timeNum;
  document.querySelectorAll('.sim-time-btn').forEach(btn => {
    const isSelected = Number(btn.dataset.time) === timeNum;
    btn.classList.toggle('selected', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
  });
  renderDialogue();
}

function renderDialogue() {
  const box = document.getElementById('sim-dialogue');
  if (!box) return;

  const { simDay, simTime } = state;
  if (!simDay && !simTime) return;

  const d = simDay ? DAYS.get(simDay) : null;
  const t = simTime ? TIMES.get(simTime) : null;

  box.innerHTML = '';

  if (d) {
    box.append(dialogueLine('A', '今天星期几？', 'jīn tiān xīng qī jǐ?', 'วันนี้วันอะไร?'));
    box.append(dialogueLine('B', `今天${d.zh}。`, `jīn tiān ${d.pinyin}.`, `วันนี้${d.th}`));
  }

  if (t) {
    box.append(dialogueLine('A', '我们几点见面？', 'wǒ men jǐ diǎn jiàn miàn?', 'พวกเราพบกันกี่โมง?'));
    box.append(dialogueLine('B', `${t.zh}见面。`, `${t.pinyin} jiàn miàn.`, `เจอกัน${t.th}`));
  }
}

function dialogueLine(speaker, zh, pinyin, thai) {
  const cls = speaker === 'A' ? 'a-speaker' : 'b-speaker';

  const wrap    = document.createElement('div');
  wrap.className = 'dialogue-line';

  const spkEl    = document.createElement('div');
  spkEl.className = `d-speaker ${cls}`;
  spkEl.textContent = speaker;

  const bubble    = document.createElement('div');
  bubble.className = 'd-bubble';

  const zhEl = document.createElement('div');
  zhEl.className = 'd-zh';
  zhEl.textContent = zh;

  const pinyinEl = document.createElement('div');
  pinyinEl.className = 'd-pinyin';
  pinyinEl.textContent = pinyin;

  const thaiEl = document.createElement('div');
  thaiEl.className = 'd-thai th';
  thaiEl.textContent = thai;

  bubble.append(zhEl, pinyinEl, thaiEl);
  wrap.append(spkEl, bubble);
  return wrap;
}

// ─── Classroom Dashboard Fetch ────────────────────────────

async function loadClassroomDashboard() {
  try {
    const res = await fetch('/api/dashboard', { signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    // Stats Hero updates
    const s = data.summary || {};
    setTextSafe('stat-lessons', s.total_lessons ?? 6);
    setTextSafe('stat-groups',  s.total_groups  ?? 6);
    setTextSafe('stat-deployments', s.running_deployments ?? 0);

    // Populate the 6 Classroom Lesson Cards
    renderClassroomGrid(data.lessons || []);
  } catch (err) {
    console.error('Failed to load dashboard:', err);
    // Render static layout cards
    renderClassroomGridFallback();
  }
}

function setTextSafe(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function renderClassroomGrid(lessons) {
  const grid = document.getElementById('classroom-grid');
  if (!grid) return;

  grid.innerHTML = '';
  lessons.forEach(l => {
    const isL4 = l.id === 'lesson-4';
    const card = document.createElement('article');
    card.className = `lesson-card reveal ${isL4 ? 'active' : ''}`;
    card.setAttribute('role', 'listitem');

    const code = document.createElement('div');
    code.className = 'lesson-code';
    code.textContent = l.code;

    const title = document.createElement('div');
    title.className = 'lesson-title th';
    title.textContent = l.title;

    const desc = document.createElement('div');
    desc.className = 'lesson-theme th';
    desc.textContent = l.subtitle || l.theme;

    // Mini Stats Row
    const statsMini = document.createElement('div');
    statsMini.className = 'lesson-stats-mini';
    statsMini.append(
      createMiniStat(l.vocabulary_count ?? 0, '词汇'),
      createMiniStat(l.grammar_count ?? 0, '语法'),
      createMiniStat(l.dialogue_count ?? 0, '会话'),
      createMiniStat(l.quiz_count ?? 0, '测验')
    );

    // Active status tag
    const tag = document.createElement('span');
    if (l.deploy_status === 'running') {
      tag.className = 'lesson-tag tag-active';
      tag.textContent = `🚀 Deploy: Port ${l.deploy_port}`;
    } else if (l.group_status === 'in_progress') {
      tag.className = 'lesson-tag tag-progress';
      tag.textContent = '🔄 กำลังพัฒนา';
    } else {
      tag.className = 'lesson-tag tag-waiting';
      tag.textContent = '📋 รอกลุ่มส่งงาน';
    }

    card.append(code, title, desc, statsMini, tag);

    // Special Buttons
    if (isL4) {
      const simBtn = document.createElement('button');
      simBtn.className = 'lesson-sim-btn';
      simBtn.id = 'btn-open-sim';
      simBtn.setAttribute('aria-haspopup', 'dialog');
      simBtn.setAttribute('aria-expanded', 'false');
      simBtn.onclick = openSimulator;
      simBtn.textContent = '✨ ลองนัดหมายภาษาจีน';
      card.appendChild(simBtn);
    }

    if (l.deploy_status === 'running' && l.deploy_url) {
      const link = document.createElement('a');
      link.href = l.deploy_url;
      link.target = '_blank';
      link.className = 'lesson-link-btn th';
      link.textContent = '🌐 เปิดหน้าเว็บกลุ่ม';
      card.appendChild(link);
    }

    grid.appendChild(card);
  });

  // Re-observe scroll reveals
  initReveal();
}

function createMiniStat(count, label) {
  const item = document.createElement('div');
  item.className = 'stat-mini-item';

  const num = document.createElement('div');
  num.className = 'stat-mini-num';
  num.textContent = count;

  const lbl = document.createElement('div');
  lbl.className = 'stat-mini-label';
  lbl.textContent = label;

  item.append(num, lbl);
  return item;
}

function renderClassroomGridFallback() {
  const fallbackLessons = [
    { id: 'lesson-1', code: 'L1', title: 'คำทักทายและการแนะนำตัว', subtitle: 'ฝึกทักทาย บอกชื่อ และแนะนำตัวเอง', group_status: 'not_started' },
    { id: 'lesson-2', code: 'L2', title: 'ตัวเลขและการนับ', subtitle: 'ฝึกตัวเลข การนับ และการถามจำนวน', group_status: 'not_started' },
    { id: 'lesson-3', code: 'L3', title: 'ครอบครัวและเครือญาติ', subtitle: 'ฝึกแนะนำสมาชิกครอบครัวและความสัมพันธ์', group_status: 'not_started' },
    { id: 'lesson-4', code: 'L4', title: 'วันเวลาและปฏิทิน ⭐', subtitle: 'ฝึกถามวัน เวลา และการนัดหมาย', group_status: 'in_progress', deploy_status: 'running', deploy_port: '8101' },
    { id: 'lesson-5', code: 'L5', title: 'อาหารและการสั่งอาหาร', subtitle: 'ฝึกสั่งอาหาร ถามราคา และบอกความต้องการ', group_status: 'not_started' },
    { id: 'lesson-6', code: 'L6', title: 'การเดินทางและทิศทาง', subtitle: 'ฝึกถามทาง บอกทิศทาง และใช้แผนที่', group_status: 'not_started' }
  ];
  renderClassroomGrid(fallbackLessons);
}

// ─── CMS Controller ──────────────────────────────────────

function onCmsLessonChange() {
  const select = document.getElementById('cms-lesson-select');
  if (select) {
    state.cmsLesson = select.value;
    state.editModeId = null;
    loadCmsData();
  }
}

function changeCmsTab(tabName) {
  state.cmsTab = tabName;
  state.editModeId = null;
  document.querySelectorAll('.cms-tab-btn').forEach(btn => {
    const isCurrent = btn.id === `tab-${tabName}`;
    btn.classList.toggle('active', isCurrent);
    btn.setAttribute('aria-selected', String(isCurrent));
  });
  renderCmsForm();
  renderCmsTable();
}

async function loadCmsData() {
  const container = document.getElementById('cms-table-container');
  if (container) {
    container.innerHTML = '<div class="table-empty">กำลังโหลดข้อมูลล่าสุด...</div>';
  }

  try {
    const lessonRes = await fetch(`/api/lessons/${state.cmsLesson}`);
    if (lessonRes.ok) {
      state.activeLessonData = await lessonRes.json();
    } else {
      state.activeLessonData = null;
    }

    const tasksRes = await fetch('/api/tasks');
    if (tasksRes.ok) {
      const allTasks = await tasksRes.json();
      state.activeTasksData = allTasks.filter(t => t.lesson_id === state.cmsLesson);
    } else {
      state.activeTasksData = [];
    }
  } catch (err) {
    console.error('Failed to load CMS data from API:', err);
    state.activeLessonData = null;
    state.activeTasksData = [];
    showToast('ไม่สามารถเชื่อมต่อ API หลังบ้านเพื่อดึงข้อมูลได้', 'error');
  }

  renderCmsTable();
  renderCmsForm();
}

// ─── CMS Tables Renderer ──────────────────────────────────

function renderCmsTable() {
  const container = document.getElementById('cms-table-container');
  if (!container) return;

  const data = state.activeLessonData;
  const tasks = state.activeTasksData;

  container.innerHTML = '';

  const table = document.createElement('table');
  table.className = 'cms-table';

  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');
  table.append(thead, tbody);

  let items = [];
  let cols = [];

  if (state.cmsTab === 'vocab') {
    cols = ['จีน (Hanzi)', 'พินอิน (Pinyin)', 'แปลไทย (Thai)', 'ตัวอย่างประโยค', 'การจัดการ'];
    items = data ? (data.vocabulary || []) : [];
  } else if (state.cmsTab === 'grammar') {
    cols = ['โครงสร้าง (Pattern)', 'คำอธิบาย (Explanation)', 'ตัวอย่างประโยค', 'การจัดการ'];
    items = data ? (data.grammar || []) : [];
  } else if (state.cmsTab === 'dialogue') {
    cols = ['ผู้พูด', 'จีน (Hanzi)', 'พินอิน (Pinyin)', 'แปลไทย (Thai)', 'การจัดการ'];
    items = data ? (data.dialogues || []) : [];
  } else if (state.cmsTab === 'tasks') {
    cols = ['หัวข้องาน (Task)', 'ผู้รับผิดชอบ', 'กำหนดส่ง', 'สถานะ', 'การจัดการ'];
    items = tasks || [];
  }

  // Generate Header
  const trHead = document.createElement('tr');
  cols.forEach(c => {
    const th = document.createElement('th');
    th.textContent = c;
    trHead.appendChild(th);
  });
  thead.appendChild(trHead);

  if (items.length === 0) {
    container.innerHTML = '<div class="table-empty">ไม่มีข้อมูลในหัวข้อนีสำหรับบทเรียนนี้</div>';
    return;
  }

  // Generate Rows
  items.forEach(item => {
    const tr = document.createElement('tr');

    if (state.cmsTab === 'vocab') {
      tr.append(
        tdText(item.hanzi),
        tdText(item.pinyin),
        tdText(item.thai),
        tdText(item.example),
        tdActions(item.id)
      );
    } else if (state.cmsTab === 'grammar') {
      tr.append(
        tdText(item.pattern),
        tdText(item.explanation),
        tdText(item.example),
        tdActions(item.id)
      );
    } else if (state.cmsTab === 'dialogue') {
      tr.append(
        tdText(item.speaker),
        tdText(item.hanzi),
        tdText(item.pinyin),
        tdText(item.thai),
        tdActions(item.id)
      );
    } else if (state.cmsTab === 'tasks') {
      const statusLabels = { 'todo': '📋 รอทำ', 'doing': '🔄 กำลังทำ', 'done': '✅ เสร็จแล้ว' };
      tr.append(
        tdText(item.title),
        tdText(item.owner || '-'),
        tdText(item.due_label || '-'),
        tdText(statusLabels[item.status] || item.status),
        tdActions(item.id)
      );
    }

    tbody.appendChild(tr);
  });

  container.appendChild(table);
}

function tdText(text) {
  const td = document.createElement('td');
  td.textContent = text;
  return td;
}

function tdActions(itemId) {
  const td = document.createElement('td');
  td.style.whiteSpace = 'nowrap';

  const editBtn = document.createElement('button');
  editBtn.className = 'btn-xs btn-edit';
  editBtn.style.marginRight = '6px';
  editBtn.textContent = '✏️ แก้ไข';
  editBtn.onclick = () => editCmsItem(itemId);

  const delBtn = document.createElement('button');
  delBtn.className = 'btn-xs btn-delete';
  delBtn.textContent = '🗑️ ลบ';
  delBtn.onclick = () => deleteCmsItem(itemId);

  td.append(editBtn, delBtn);
  return td;
}

// ─── CMS Forms Renderer ───────────────────────────────────

function renderCmsForm() {
  const fieldsContainer = document.getElementById('cms-form-fields');
  const title = document.getElementById('cms-form-title');
  if (!fieldsContainer || !title) return;

  fieldsContainer.innerHTML = '';
  const actionText = state.editModeId ? 'แก้ไข' : 'เพิ่ม';

  let currentItem = null;
  if (state.editModeId) {
    if (state.cmsTab === 'tasks') {
      currentItem = state.activeTasksData.find(t => t.id === state.editModeId);
    } else if (state.activeLessonData) {
      const sublist = state.cmsTab === 'vocab' ? state.activeLessonData.vocabulary
                    : state.cmsTab === 'grammar' ? state.activeLessonData.grammar
                    : state.activeLessonData.dialogues;
      currentItem = (sublist || []).find(item => item.id === state.editModeId);
    }
  }

  if (state.cmsTab === 'vocab') {
    title.textContent = `${actionText}คำศัพท์`;
    fieldsContainer.append(
      createInputField('vocab-hanzi', 'ตัวอักษรจีน (Hanzi) *', currentItem ? currentItem.hanzi : '', true),
      createInputField('vocab-pinyin', 'คำอ่านพินอิน (Pinyin) *', currentItem ? currentItem.pinyin : '', true),
      createInputField('vocab-thai', 'คำแปลไทย *', currentItem ? currentItem.thai : '', true),
      createInputField('vocab-example', 'ตัวอย่างประโยค', currentItem ? currentItem.example : '', false),
      createInputField('vocab-sort', 'ลำดับจัดเรียง', currentItem ? currentItem.sort_order : '0', false, 'number')
    );
  } else if (state.cmsTab === 'grammar') {
    title.textContent = `${actionText}โครงสร้างไวยากรณ์`;
    fieldsContainer.append(
      createInputField('grammar-pattern', 'โครงสร้างไวยากรณ์ (Pattern) *', currentItem ? currentItem.pattern : '', true),
      createInputField('grammar-explanation', 'คำอธิบายไวยากรณ์ *', currentItem ? currentItem.explanation : '', true),
      createInputField('grammar-example', 'ประโยคตัวอย่าง *', currentItem ? currentItem.example : '', true),
      createInputField('grammar-sort', 'ลำดับจัดเรียง', currentItem ? currentItem.sort_order : '0', false, 'number')
    );
  } else if (state.cmsTab === 'dialogue') {
    title.textContent = `${actionText}บทสนทนา`;
    fieldsContainer.append(
      createInputField('dialogue-speaker', 'ผู้พูด (เช่น A / B) *', currentItem ? currentItem.speaker : '', true),
      createInputField('dialogue-hanzi', 'ข้อความจีน (Hanzi) *', currentItem ? currentItem.hanzi : '', true),
      createInputField('dialogue-pinyin', 'พินอิน (Pinyin) *', currentItem ? currentItem.pinyin : '', true),
      createInputField('dialogue-thai', 'แปลไทย *', currentItem ? currentItem.thai : '', true),
      createInputField('dialogue-sort', 'ลำดับจัดเรียง', currentItem ? currentItem.sort_order : '0', false, 'number')
    );
  } else if (state.cmsTab === 'tasks') {
    title.textContent = `${actionText}แผนงาน / Tasks`;
    fieldsContainer.append(
      createInputField('task-title', 'ชื่องาน / กิจกรรม *', currentItem ? currentItem.title : '', true),
      createInputField('task-owner', 'ผู้รับผิดชอบ (ชื่อคนในกลุ่ม)', currentItem ? currentItem.owner : '', false),
      createInputField('task-due', 'กำหนดส่ง (เช่น สัปดาห์ที่ 3)', currentItem ? currentItem.due_label : '', false),
      createSelectField('task-status', 'สถานะปัจจุบัน', currentItem ? currentItem.status : 'todo', [
        { value: 'todo', label: '📋 รอทำ (Todo)' },
        { value: 'doing', label: '🔄 กำลังทำ (Doing)' },
        { value: 'done', label: '✅ เสร็จแล้ว (Done)' }
      ]),
      createInputField('task-sort', 'ลำดับจัดเรียง', currentItem ? currentItem.sort_order : '0', false, 'number')
    );
  }

  // Cancel edit button if editModeId is set
  if (state.editModeId) {
    const cancelBtn = document.createElement('button');
    cancelBtn.type = 'button';
    cancelBtn.className = 'btn-outline';
    cancelBtn.style.width = '100%';
    cancelBtn.style.marginTop = '8px';
    cancelBtn.style.justifyContent = 'center';
    cancelBtn.textContent = '❌ ยกเลิกแก้ไข';
    cancelBtn.onclick = () => {
      state.editModeId = null;
      renderCmsForm();
    };
    fieldsContainer.appendChild(cancelBtn);
  }
}

function createInputField(id, labelText, value = '', required = false, type = 'text') {
  const group = document.createElement('div');
  group.className = 'form-group';
  group.style.marginTop = '10px';

  const label = document.createElement('label');
  label.setAttribute('for', id);
  label.textContent = labelText;

  const input = document.createElement('input');
  input.type = type;
  input.id = id;
  input.className = 'form-control';
  input.value = value;
  if (required) input.required = true;

  group.append(label, input);
  return group;
}

function createSelectField(id, labelText, selectedValue = '', options = []) {
  const group = document.createElement('div');
  group.className = 'form-group';
  group.style.marginTop = '10px';

  const label = document.createElement('label');
  label.setAttribute('for', id);
  label.textContent = labelText;

  const select = document.createElement('select');
  select.id = id;
  select.className = 'form-control';

  options.forEach(opt => {
    const o = document.createElement('option');
    o.value = opt.value;
    o.textContent = opt.label;
    if (opt.value === selectedValue) o.selected = true;
    select.appendChild(o);
  });

  group.append(label, select);
  return group;
}

// ─── CMS Operations (Create, Update, Delete) ──────────────

async function handleCmsSubmit(event) {
  event.preventDefault();

  const tokenInput = document.getElementById('cms-token-input');
  const token = tokenInput ? tokenInput.value : '';

  if (!token) {
    showToast('กรุณากรอกรหัส Admin Token เพื่อดำเนินการแก้ไขระบบ', 'error');
    return;
  }

  let body = { lesson_id: state.cmsLesson };
  let path = '';
  let method = state.editModeId ? 'PUT' : 'POST';

  if (state.cmsTab === 'vocab') {
    path = state.editModeId ? `/api/admin/vocabulary/${state.editModeId}` : '/api/admin/vocabulary';
    body.hanzi = document.getElementById('vocab-hanzi').value;
    body.pinyin = document.getElementById('vocab-pinyin').value;
    body.thai = document.getElementById('vocab-thai').value;
    body.example = document.getElementById('vocab-example').value;
    body.sort_order = parseInt(document.getElementById('vocab-sort').value, 10);
  } else if (state.cmsTab === 'grammar') {
    path = state.editModeId ? `/api/admin/grammar/${state.editModeId}` : '/api/admin/grammar';
    body.pattern = document.getElementById('grammar-pattern').value;
    body.explanation = document.getElementById('grammar-explanation').value;
    body.example = document.getElementById('grammar-example').value;
    body.sort_order = parseInt(document.getElementById('grammar-sort').value, 10);
  } else if (state.cmsTab === 'dialogue') {
    path = state.editModeId ? `/api/admin/dialogues/${state.editModeId}` : '/api/admin/dialogues';
    body.speaker = document.getElementById('dialogue-speaker').value;
    body.hanzi = document.getElementById('dialogue-hanzi').value;
    body.pinyin = document.getElementById('dialogue-pinyin').value;
    body.thai = document.getElementById('dialogue-thai').value;
    body.sort_order = parseInt(document.getElementById('dialogue-sort').value, 10);
  } else if (state.cmsTab === 'tasks') {
    // Tasks uses PATCH instead of PUT in server
    method = state.editModeId ? 'PATCH' : 'POST';
    path = state.editModeId ? `/api/admin/tasks/${state.editModeId}` : '/api/admin/tasks';
    body.title = document.getElementById('task-title').value;
    body.owner = document.getElementById('task-owner').value;
    body.due_label = document.getElementById('task-due').value;
    body.status = document.getElementById('task-status').value;
    body.sort_order = parseInt(document.getElementById('task-sort').value, 10);
    // Find Group ID matching selected lesson (fallback map)
    const groupIds = {
      'lesson-1': 'group-1', 'lesson-2': 'group-2', 'lesson-3': 'group-3',
      'lesson-4': 'group-4', 'lesson-5': 'group-5', 'lesson-6': 'group-6'
    };
    body.group_id = groupIds[state.cmsLesson] || 'group-4';
  }

  try {
    const res = await fetch(path, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Token': token
      },
      body: JSON.stringify(body)
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({ error: 'Error' }));
      throw new Error(errData.error || `HTTP ${res.status}`);
    }

    showToast(`บันทึกข้อมูลเรียบร้อยแล้ว`, 'success');
    state.editModeId = null;
    loadCmsData();
    loadClassroomDashboard(); // refresh stats board counts
  } catch (err) {
    showToast(`ทำรายการไม่สำเร็จ: ${err.message}`, 'error');
  }
}

function editCmsItem(id) {
  state.editModeId = id;
  renderCmsForm();
  // Scroll form into view gently
  const form = document.getElementById('cms-item-form');
  if (form) form.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

async function deleteCmsItem(id) {
  const confirmDel = confirm('คุณแน่ใจหรือไม่ที่จะทำการลบข้อมูลรายการนี้ออกจากฐานข้อมูล?');
  if (!confirmDel) return;

  const tokenInput = document.getElementById('cms-token-input');
  const token = tokenInput ? tokenInput.value : '';

  if (!token) {
    showToast('กรุณากรอกรหัส Admin Token เพื่อดำเนินการลบข้อมูล', 'error');
    return;
  }

  let path = '';
  if (state.cmsTab === 'vocab') path = `/api/admin/vocabulary/${id}`;
  else if (state.cmsTab === 'grammar') path = `/api/admin/grammar/${id}`;
  else if (state.cmsTab === 'dialogue') path = `/api/admin/dialogues/${id}`;
  else if (state.cmsTab === 'tasks') path = `/api/admin/tasks/${id}`;

  try {
    const res = await fetch(path, {
      method: 'DELETE',
      headers: {
        'X-Admin-Token': token
      }
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({ error: 'Error' }));
      throw new Error(errData.error || `HTTP ${res.status}`);
    }

    showToast('ลบข้อมูลเรียบร้อยแล้ว', 'success');
    if (state.editModeId === id) state.editModeId = null;
    loadCmsData();
    loadClassroomDashboard(); // refresh stats board counts
  } catch (err) {
    showToast(`ลบข้อมูลไม่สำเร็จ: ${err.message}`, 'error');
  }
}

// ─── Scroll Reveal ────────────────────────────────────────

function initReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ─── Navbar Scroll effect ──────────────────────────────────

function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (nav) {
      nav.style.background = window.scrollY > 60
        ? 'rgba(6,11,18,0.95)'
        : 'rgba(6,11,18,0.72)';
    }
  }, { passive: true });
}

// ─── Global Event Exports ──────────────────────────────────

window.openSimulator = openSimulator;
window.closeSimulator = closeSimulator;
window.selectDay = selectDay;
window.selectTime = selectTime;
window.onCmsLessonChange = onCmsLessonChange;
window.changeCmsTab = changeCmsTab;
window.loadCmsData = loadCmsData;
window.handleCmsSubmit = handleCmsSubmit;

// ─── Initial Boot ─────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initNavbar();
  loadClassroomDashboard();
  loadCmsData(); // load selected lesson (L4) CMS tables
});
