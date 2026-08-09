import React from "react";
import { useL01 } from "./L01Context.jsx";
import { BookOpen, ArrowLeft, Volume2, ArrowRight, ChevronRight } from "../../../../ui/icon/index.jsx";
import "./tuto-lesson01.css";

// Import all tuto assets directly
import mascotImg from "../../../../ui/assets/mascot.png";
import sakuraBranchImg from "../../../../ui/assets/sakura-branch.png";
import lanternImg from "../../../../ui/assets/lantern.png";
import bambooImg from "../../../../ui/assets/bamboo.png";
import cloudImg from "../../../../ui/assets/cloud.png";
import patternImg from "../../../../ui/assets/pattern.png";
import heroBgOverlayImg from "../../../../ui/assets/hero-bg.png";

function BarChart2Icon({ className = "w-5 h-5" }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 20V10M12 20V4M6 20v-6" />
    </svg>
  );
}

export function L01HubView({ onBack }) {
  const {
    setCurrentView,
    g1Ans, g2Ans, g3Match,
    toneDone, transAns, dlgMatch,
    speak, voiceStatus
  } = useL01();

  // Scoring
  const g1Score = Object.keys(g1Ans).length;
  const g2Score = Object.keys(g2Ans).length;
  const g3Score = Object.keys(g3Match).length;
  const toneScore = Object.values(toneDone).filter(Boolean).length;
  const transScore = Object.keys(transAns).length;
  const dlgScore = Object.keys(dlgMatch).length;

  const totalScore = g1Score + g2Score + g3Score + toneScore + transScore + dlgScore;
  const maxScore = 30;
  const progressPercent = Math.round((totalScore / maxScore) * 100);

  // Donut SVG Parameters
  const strokeDashoffset = 345 - (345 * progressPercent) / 100;

  return (
    <div className="relative font-sans bg-[#FFF8F5] min-h-screen text-[#2C2C2C]">
      {/* 6. Page Background Pattern (2% opacity) */}
      <div className="page-bg-pattern" style={{ backgroundImage: `url(${patternImg})` }} />

      {/* Environmental Decor Assets */}
      <div className="hero-bg-overlay-img" style={{ backgroundImage: `url(${heroBgOverlayImg})` }} />
      <div className="hero-radial-glow" />

      <img src={sakuraBranchImg} alt="Sakura Branch" className="bg-decor-sakura" />
      <img src={lanternImg} alt="Lantern" className="bg-decor-lantern" />
      <img src={bambooImg} alt="Bamboo" className="bg-decor-bamboo" />
      <img src={cloudImg} alt="Cloud Bottom Left" className="bg-decor-cloud-bottomleft" />
      <img src={cloudImg} alt="Cloud Top Right" className="bg-decor-cloud-topright" />

      {/* 8. Pure CSS Floating Sakura Petals (15 Petals, No JS) */}
      <div className="sakura-petal" style={{ left: "5%", width: "12px", height: "10px", animationDuration: "9s", animationDelay: "0s" }} />
      <div className="sakura-petal" style={{ left: "12%", width: "8px", height: "7px", animationDuration: "12s", animationDelay: "2s" }} />
      <div className="sakura-petal" style={{ left: "22%", width: "14px", height: "11px", animationDuration: "10s", animationDelay: "1s" }} />
      <div className="sakura-petal" style={{ left: "35%", width: "10px", height: "8px", animationDuration: "11s", animationDelay: "3s" }} />
      <div className="sakura-petal" style={{ left: "45%", width: "13px", height: "10px", animationDuration: "8s", animationDelay: "0.5s" }} />
      <div className="sakura-petal" style={{ left: "58%", width: "9px", height: "7px", animationDuration: "13s", animationDelay: "4s" }} />
      <div className="sakura-petal" style={{ left: "68%", width: "15px", height: "12px", animationDuration: "9.5s", animationDelay: "1.5s" }} />
      <div className="sakura-petal" style={{ left: "78%", width: "11px", height: "9px", animationDuration: "10.5s", animationDelay: "2.5s" }} />
      <div className="sakura-petal" style={{ left: "88%", width: "14px", height: "10px", animationDuration: "11.5s", animationDelay: "3.5s" }} />
      <div className="sakura-petal" style={{ left: "18%", width: "10px", height: "8px", animationDuration: "14s", animationDelay: "5s" }} />
      <div className="sakura-petal" style={{ left: "30%", width: "12px", height: "9px", animationDuration: "8.5s", animationDelay: "4.5s" }} />
      <div className="sakura-petal" style={{ left: "52%", width: "15px", height: "11px", animationDuration: "10s", animationDelay: "3s" }} />
      <div className="sakura-petal" style={{ left: "62%", width: "8px", height: "6px", animationDuration: "12.5s", animationDelay: "1.8s" }} />
      <div className="sakura-petal" style={{ left: "74%", width: "13px", height: "10px", animationDuration: "9.2s", animationDelay: "0.8s" }} />
      <div className="sakura-petal" style={{ left: "84%", width: "11px", height: "9px", animationDuration: "11s", animationDelay: "2.2s" }} />

      {/* MAIN APP CONTAINER */}
      <div className="app-container">

        {/* Back Button */}
        {onBack && (
          <div className="pt-2 z-30 relative">
            <button
              type="button"
              onClick={onBack}
              className="breadcrumb-pill cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#E53935]" /> กลับสู่สารบัญหลัก HSK 1
            </button>
          </div>
        )}

        {/* 1. HERO TOP SECTION */}
        <div className="hero-wrapper">
          
          {/* Left Column */}
          <div className="hero-left">
            <div className="breadcrumb-pill">
              <span className="badge-red">
                <BookOpen className="w-4 h-4 inline" /> HSK 1
              </span>
              <span>&gt;</span>
              <span>บทเรียนที่ 1</span>
            </div>

            <span className="lesson-tag">LESSON 01</span>
            <h1 className="hero-main-title">你好！</h1>
            <h2 className="hero-subtitle">การทักทายและแนะนำตัว</h2>
            <p className="hero-description">
              เรียนรู้การทักทายเบื้องต้นและพินอิน 4 เสียง<br />
              เพื่อเริ่มต้นการเรียนภาษาจีนอย่างมั่นใจ
            </p>

            <button
              type="button"
              onClick={() => setCurrentView("learning")}
              className="btn-start-lesson border-none cursor-pointer"
            >
              <BookOpen className="w-5 h-5 inline" />
              <span>เริ่มเรียนเลย</span>
              <ArrowRight className="w-5 h-5 inline" />
            </button>
          </div>

          {/* Center Column: Mascot & Speech Bubble */}
          <div className="hero-center-mascot">
            <div
              className="mascot-speech-bubble cursor-pointer"
              onClick={() => speak("一起加油吧！yìqǐ jiāyóu ba!")}
              title="คลิกฟังเสียง AI เสี่ยวอวี่"
            >
              <div className="bubble-text-cn">一起加油吧！</div>
              <div className="bubble-text-pinyin">yìqǐ jiāyóu ba!</div>
              <div className="bubble-text-th">มาเรียนด้วยกันนะ!</div>
            </div>
            <img
              src={mascotImg}
              alt="AI Mascot Girl"
              className="hero-mascot-image cursor-pointer"
              onClick={() => speak("你好！我是AI小语，欢迎来到智能中文课堂！ Let's learn Chinese together!")}
            />
          </div>

          {/* Right Column: Progress */}
          <div className="hero-right-progress">
            <div className="progress-header-title">
              <BarChart2Icon className="w-5 h-5 text-[#E53935]" />
              <span>ความคืบหน้าบทเรียน</span>
            </div>

            <div className="progress-circle-wrapper">
              <svg className="progress-circle-svg" viewBox="0 0 130 130">
                <circle className="progress-circle-bg" cx="65" cy="65" r="55" />
                <circle
                  className="progress-circle-val"
                  cx="65"
                  cy="65"
                  r="55"
                  style={{ strokeDashoffset: `${strokeDashoffset}` }}
                />
              </svg>
              <span className="circle-text-num">{progressPercent}%</span>
              <span className="circle-text-sub">เรียนแล้ว</span>
            </div>

            <div className="progress-score-text">{totalScore} / {maxScore} คะแนน</div>

            <div className="current-lesson-mini-card">
              <span className="mini-card-label">บทที่กำลังเรียน</span>
              <div className="mini-card-title-row">
                <span>HSK 1 - Lesson 01</span>
                <ChevronRight className="w-4 h-4" />
              </div>
              <span className="mini-card-hanzi">你好！</span>
            </div>
          </div>

        </div>

        {/* 2. MIDDLE SECTION: LEARNING PATH */}
        <section className="path-section-wrapper" id="learning-path">
          <div className="path-section-header">
            <span style={{ fontSize: "1.3rem" }}>🌸</span>
            <span>เส้นทางการเรียนในบทนี้</span>
          </div>

          <div className="path-grid">
            <span className="path-arrow-connector arrow-1">--→</span>
            <span className="path-arrow-connector arrow-2">--→</span>

            {/* Step 01 */}
            <div
              className="path-card step-active cursor-pointer"
              onClick={() => setCurrentView("learning")}
            >
              <span className="path-step-badge badge-step-1">01</span>
              <div className="path-icon-img">📖</div>
              <h3 className="path-card-title">บทเรียน</h3>
              <p className="path-card-desc">เรียนเนื้อหาและคำศัพท์ 20 คำ</p>
              <button className="btn-path-action btn-step-1">
                <span>เข้าเรียน</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Step 02 */}
            <div
              className="path-card cursor-pointer"
              onClick={() => setCurrentView("minigame")}
            >
              <span className="path-step-badge badge-step-2">02</span>
              <div className="path-icon-img">🎮</div>
              <h3 className="path-card-title">เกม & ฝึกฝน</h3>
              <p className="path-card-desc">ฝึกฝนด้วยมินิเกมสนุกๆ ({g1Score + g2Score + g3Score}/15)</p>
              <button className="btn-path-action btn-step-2">
                <span>เล่นเกม</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Step 03 */}
            <div
              className="path-card cursor-pointer"
              onClick={() => setCurrentView("practice")}
            >
              <span className="path-step-badge badge-step-3">03</span>
              <div className="path-icon-img">📋</div>
              <h3 className="path-card-title">แบบฝึกหัด</h3>
              <p className="path-card-desc">ทดสอบความเข้าใจ ({toneScore + transScore + dlgScore}/15)</p>
              <button className="btn-path-action btn-step-3">
                <span>ทำแบบฝึกหัด</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </section>

        {/* 3. BOTTOM CURRICULUM CARDS */}
        <div className="curriculum-grid">
          <div className="curr-card">
            <div>
              <div className="curr-header">
                <div className="curr-icon-circle icon-red">🔊</div>
                <div>
                  <h4 className="curr-title">พินอิน 4 เสียง</h4>
                  <p className="curr-subtitle">เรียนรู้การออกเสียงพื้นฐาน</p>
                </div>
              </div>
            </div>
            <div className="curr-tags-row">
              <span className="tone-chip">ā</span>
              <span className="tone-chip">á</span>
              <span className="tone-chip">ǎ</span>
              <span className="tone-chip">à</span>
            </div>
          </div>

          <div className="curr-card">
            <div>
              <div className="curr-header">
                <div className="curr-icon-circle icon-green">📄</div>
                <div>
                  <h4 className="curr-title">คำศัพท์ 20 คำ</h4>
                  <p className="curr-subtitle">คำศัพท์ที่ใช้ในชีวิตประจำวัน</p>
                </div>
              </div>
            </div>
            <div className="curr-tags-row">
              <span className="badge-pill-green">20 คำ</span>
            </div>
          </div>

          <div className="curr-card">
            <div>
              <div className="curr-header">
                <div className="curr-icon-circle icon-blue">💬</div>
                <div>
                  <h4 className="curr-title">บทสนทนา</h4>
                  <p className="curr-subtitle">ฝึกประโยคง่ายๆ ใช้ได้จริง</p>
                </div>
              </div>
            </div>
            <div className="curr-tags-row">
              <span className="badge-pill-blue">บทสนทนา 6 บท</span>
            </div>
          </div>

          <div className="curr-card">
            <div>
              <div className="curr-header">
                <div className="curr-icon-circle icon-purple">✏️</div>
                <div>
                  <h4 className="curr-title">แบบฝึกหัด</h4>
                  <p className="curr-subtitle">ฝึกทบทวนความเข้าใจ</p>
                </div>
              </div>
            </div>
            <div className="curr-tags-row">
              <span className="badge-pill-purple">แบบฝึกหัด 30 ข้อ</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}


