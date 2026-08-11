/* ==========================================================================
   APP LOGIC & INTERACTION - LESSON 01 CHINESE LEARNING PLATFORM
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initSakuraPetals();
  initVocabularyAudio();
  initQuizSystem();
  initSoundEffects();
  initOffcanvasSidebar();
});

/* ==========================================================================
   0. OFFCANVAS SIDEBAR TOGGLE (TABLET & MOBILE)
   ========================================================================== */
function initOffcanvasSidebar() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const closeBtn = document.getElementById('sidebar-close-btn');
  const sidebar = document.getElementById('offcanvas-sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');

  if (!hamburgerBtn || !sidebar || !backdrop) return;

  function openSidebar() {
    sidebar.classList.add('open');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburgerBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  backdrop.addEventListener('click', closeSidebar);
}

/* ==========================================================================
   1. SAKURA PETALS PARTICLE SYSTEM
   ========================================================================== */
function initSakuraPetals() {
  const container = document.body;
  const petalCount = 15;

  for (let i = 0; i < petalCount; i++) {
    const petal = document.createElement('div');
    petal.classList.add('sakura-petal-particle');
    
    // Randomize initial positions & animation durations
    const left = Math.random() * 100;
    const duration = 6 + Math.random() * 8;
    const delay = Math.random() * 5;
    const size = 10 + Math.random() * 12;

    petal.style.cssText = `
      position: fixed;
      top: -20px;
      left: ${left}vw;
      width: ${size}px;
      height: ${size * 0.8}px;
      background: radial-gradient(circle, #FFB7C5 0%, #FF69B4 100%);
      border-radius: 15px 0 15px 0;
      opacity: ${0.4 + Math.random() * 0.5};
      pointer-events: none;
      z-index: 6;
      animation: fallingPetal ${duration}s linear ${delay}s infinite;
    `;

    container.appendChild(petal);
  }
}

/* ==========================================================================
   2. TEXT-TO-SPEECH AUDIO SYNTHESIS (CHINESE & THAI)
   ========================================================================== */
function speakChinese(text) {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel(); // Stop ongoing speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.85; // Slightly slower for language learning clarity
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  } else {
    console.warn('Web Speech API is not supported in this browser.');
  }
}

function initVocabularyAudio() {
  const audioButtons = document.querySelectorAll('.vocab-audio-btn');
  audioButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const chineseText = btn.getAttribute('data-speak') || btn.closest('.vocab-card')?.querySelector('.vocab-hanzi')?.textContent;
      if (chineseText) {
        speakChinese(chineseText);
        playClickSound();
      }
    });
  });
}

/* ==========================================================================
   3. WEB AUDIO API SYNTHESIZER SOUND EFFECTS
   ========================================================================== */
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function playClickSound() {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
    
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {
    // Ignore audio autoplay restrictions before user interaction
  }
}

function playSuccessSound() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;
    
    // Two-tone cheerful chime
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.1);
      
      gain.gain.setValueAtTime(0.2, now + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.01, now + idx * 0.1 + 0.2);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start(now + idx * 0.1);
      osc.stop(now + idx * 0.1 + 0.2);
    });
  } catch (e) {}
}

function initSoundEffects() {
  const soundToggleBtn = document.getElementById('sound-toggle');
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      playClickSound();
    });
  }
}

/* ==========================================================================
   4. INTERACTIVE QUIZ SYSTEM
   ========================================================================== */
const quizData = [
  {
    questionCn: '你好',
    pinyin: 'Nǐ hǎo',
    questionText: 'คำนี้มีความหมายตรงกับข้อใด?',
    options: ['สวัสดี', 'ขอบคุณ', 'ลาก่อน', 'ขอโทษ'],
    correct: 0
  },
  {
    questionCn: '谢谢',
    pinyin: 'Xièxie',
    questionText: 'คำว่า "ขอบคุณ" ในภาษาจีนเขียนอย่างไร?',
    options: ['再见', '谢谢', '不客气', '对不起'],
    correct: 1
  },
  {
    questionCn: '再见',
    pinyin: 'Zàijiàn',
    questionText: 'คำว่า "再见" แปลว่าอะไร?',
    options: ['สวัสดี', 'ไม่เป็นไร', 'ลาก่อน', 'สบายดีไหม'],
    correct: 2
  }
];

let currentQuestionIndex = 0;
let quizScore = 0;

function initQuizSystem() {
  const optionsGrid = document.getElementById('quiz-options');
  if (!optionsGrid) return;

  renderQuestion();
}

function renderQuestion() {
  const currentData = quizData[currentQuestionIndex];
  const qHanzi = document.getElementById('quiz-hanzi');
  const qPinyin = document.getElementById('quiz-pinyin');
  const qText = document.getElementById('quiz-question-text');
  const optionsGrid = document.getElementById('quiz-options');
  const progressFill = document.getElementById('quiz-progress');

  if (!currentData || !qHanzi || !qPinyin || !qText || !optionsGrid) return;

  qHanzi.textContent = currentData.questionCn;
  qPinyin.textContent = currentData.pinyin;
  qText.textContent = currentData.questionText;

  // Update Progress Bar
  const progressPercent = ((currentQuestionIndex + 1) / quizData.length) * 100;
  if (progressFill) progressFill.style.width = `${progressPercent}%`;

  optionsGrid.innerHTML = '';

  currentData.options.forEach((optText, index) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-option-btn';
    btn.textContent = `${index + 1}. ${optText}`;
    btn.addEventListener('click', () => handleQuizAnswer(index, btn));
    optionsGrid.appendChild(btn);
  });
}

function handleQuizAnswer(selectedIndex, btnElement) {
  const currentData = quizData[currentQuestionIndex];
  const allBtns = document.querySelectorAll('.quiz-option-btn');
  
  allBtns.forEach(btn => btn.disabled = true);

  if (selectedIndex === currentData.correct) {
    btnElement.classList.add('correct');
    quizScore++;
    playSuccessSound();
  } else {
    btnElement.classList.add('wrong');
    allBtns[currentData.correct].classList.add('correct');
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
      renderQuestion();
    } else {
      showQuizCompletion();
    }
  }, 1200);
}

function showQuizCompletion() {
  const quizBox = document.getElementById('quiz-box');
  if (!quizBox) return;

  quizBox.innerHTML = `
    <div style="text-align: center; padding: 20px;">
      <div style="font-size: 3rem; margin-bottom: 12px;">🎉</div>
      <h3 style="font-size: 1.8rem; color: var(--imperial-gold); margin-bottom: 8px;">ยินดีด้วย! คุณทำแบบทดสอบสำเร็จ</h3>
      <p style="font-size: 1.1rem; color: var(--text-main); margin-bottom: 20px;">
        คะแนนของคุณ: <strong style="color: var(--primary-red); font-size: 1.4rem;">${quizScore} / ${quizData.length}</strong>
      </p>
      <button onclick="location.reload()" class="btn-primary" style="margin: 0 auto;">
        เรียนรู้อีกครั้ง 🔄
      </button>
    </div>
  `;
}
