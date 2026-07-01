/* ═══════════════════════════════════════════════════════════
   CHINA-V2  ·  app.js  ·  Main Page Logic
   ═══════════════════════════════════════════════════════════ */

// ─── Data ─────────────────────────────────────────────────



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

const STATIC_TASKS = [
  { title: 'เตรียมคำศัพท์จากหนังสือเรียน', owner: 'โก้',         status: 'doing', due: 'สัปดาห์ที่ 2' },
  { title: 'เติมไวยากรณ์และบทสนทนา',       owner: 'โก้ / เพชร', status: 'todo',  due: 'สัปดาห์ที่ 2' },
  { title: 'ทำ frontend drill-down',         owner: 'อาร์ม',      status: 'done',  due: 'สัปดาห์ที่ 3' },
  { title: 'ทำ quiz และกิจกรรมนัดหมาย',     owner: 'เพชร',       status: 'todo',  due: 'สัปดาห์ที่ 3' },
  { title: 'บันทึก prompt และเขียนรายงาน',  owner: 'ทุกคน',      status: 'doing', due: 'ตลอดโครงการ' },
  { title: 'deploy ผ่าน Docker',             owner: 'อาร์ม',      status: 'done',  due: 'สัปดาห์ที่ 6' },
];

// ─── State ─────────────────────────────────────────────────

let simState = { day: null, time: null };

// ─── Simulator ────────────────────────────────────────────

function openSimulator() {
  const overlay = document.getElementById('simulator-overlay');
  overlay.classList.add('open');
  overlay.focus();
  document.body.style.overflow = 'hidden';

  const btn = document.getElementById('btn-open-sim');
  if (btn) btn.setAttribute('aria-expanded', 'true');
}

function closeSimulator() {
  const overlay = document.getElementById('simulator-overlay');
  overlay.classList.remove('open');
  document.body.style.overflow = '';

  const btn = document.getElementById('btn-open-sim');
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// Close on overlay backdrop click
document.getElementById('simulator-overlay').addEventListener('click', function(e) {
  if (e.target === this) closeSimulator();
});

// Close on Escape key
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') closeSimulator();
});

function selectDay(dayNum) {
  simState.day = dayNum;
  document.querySelectorAll('.sim-day-btn').forEach(btn => {
    const isSelected = Number(btn.dataset.day) === dayNum;
    btn.classList.toggle('selected', isSelected);
    btn.setAttribute('aria-pressed', String(isSelected));
  });
  renderDialogue();
}

function selectTime(timeNum) {
  simState.time = timeNum;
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

  const { day, time } = simState;
  if (!day && !time) return;

  const d = day  ? DAYS.get(day)   : null;
  const t = time ? TIMES.get(time) : null;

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

// ─── Task List Renderer ───────────────────────────────────

function renderTasks(tasks, fromApi) {
  const body = document.getElementById('task-list-body');
  const badge = document.getElementById('api-state-badge');
  if (!body) return;

  if (fromApi) {
    badge.textContent = '🟢 Live API';
    badge.className = 'api-state api-live';
  } else {
    badge.textContent = '💾 Static Mode';
    badge.className = 'api-state api-local';
  }

  const done  = tasks.filter(t => t.status === 'done').length;
  const pct   = Math.round((done / tasks.length) * 100);

  // Update progress bar
  const fill  = document.getElementById('progress-fill');
  const label = document.getElementById('progress-text');
  if (fill)  fill.style.width  = `${pct}%`;
  if (label) label.textContent = `${pct}%`;

  // Update stat cards
  const doneEl = document.getElementById('d-done-tasks');
  if (doneEl) doneEl.textContent = done;

  const DOT_CLASS   = new Map([['done','dot-done'],['doing','dot-doing'],['todo','dot-todo']]);
  const BADGE_CLASS  = new Map([['done','badge-done'],['doing','badge-doing'],['todo','badge-todo']]);
  const BADGE_TEXT   = new Map([['done','✅ เสร็จแล้ว'],['doing','🔄 กำลังทำ'],['todo','📋 รอทำ']]);

  body.innerHTML = '';
  for (const t of tasks) {
    const status = ['done','doing','todo'].includes(t.status) ? t.status : 'todo';

    const row = document.createElement('div');
    row.className = 'task-item';

    const dot = document.createElement('div');
    dot.className = `task-dot ${DOT_CLASS.get(status)}`;
    dot.setAttribute('aria-hidden', 'true');

    const info = document.createElement('div');
    info.className = 'task-info';

    const titleEl = document.createElement('div');
    titleEl.className = 'task-title th';
    titleEl.textContent = t.title;

    const metaEl = document.createElement('div');
    metaEl.className = 'task-meta';
    metaEl.textContent = `👤 ${t.owner || '-'} · 📅 ${t.due_label || t.due || '-'}`;

    info.append(titleEl, metaEl);

    const badge = document.createElement('span');
    badge.className = `task-badge ${BADGE_CLASS.get(status)}`;
    badge.textContent = BADGE_TEXT.get(status);

    row.append(dot, info, badge);
    body.appendChild(row);
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ─── API Dashboard Fetch ──────────────────────────────────

async function loadDashboard() {
  try {
    const res = await fetch('/api/dashboard', { signal: AbortSignal.timeout(5000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    // Update hero stats
    const s = data.summary || {};
    setTextSafe('stat-lessons', s.total_lessons ?? 6);
    setTextSafe('stat-groups',  s.total_groups  ?? 6);
    setTextSafe('stat-tasks',   s.total_tasks   ?? 6);

    // Update dashboard stats
    setTextSafe('d-total-lessons', s.total_lessons ?? 6);
    setTextSafe('d-total-groups',  s.total_groups  ?? 6);
    setTextSafe('d-running',       s.running_deployments ?? 0);

    // Find group-4 lesson tasks
    const l4 = (data.lessons || []).find(l => l.id === 'lesson-4');
    const tasks = l4?.tasks?.length ? l4.tasks : STATIC_TASKS;
    renderTasks(tasks, !!l4?.tasks?.length);
  } catch {
    // Graceful fallback to static data
    renderTasks(STATIC_TASKS, false);
  }
}

function setTextSafe(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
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
    { threshold: 0.12 }
  );
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ─── Navbar Shadow on Scroll ──────────────────────────────

function initNavbar() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.style.background = window.scrollY > 60
      ? 'rgba(6,11,18,0.95)'
      : 'rgba(6,11,18,0.72)';
  }, { passive: true });
}

// ─── Boot ─────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initReveal();
  initNavbar();
  loadDashboard();
});
