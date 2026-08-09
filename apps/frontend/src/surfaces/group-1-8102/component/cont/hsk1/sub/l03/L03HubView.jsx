import React from "react";
import { useL03 } from "./L03Context.jsx";
import { BookOpen, ArrowLeft, ArrowRight } from "../../../../ui/icon/index.jsx";
import "../l01/tuto-lesson01.css";
import "./l03-theme.css";

import sakuraBranchImg from "../../../../ui/assets/sakura-branch.png";
import lanternImg from "../../../../ui/assets/lantern.png";
import bambooImg from "../../../../ui/assets/bamboo.png";
import cloudImg from "../../../../ui/assets/cloud.png";
import patternImg from "../../../../ui/assets/pattern.png";
import heroBgOverlayImg from "../../../../ui/assets/hsk1_l3_bg.jpg";

export function L03HubView({ onBack }) {
  const { setCurrentView, setLearningTab } = useL03();

  const menuItems = [
    {
      id: "pinyin",
      title: "1. พินอินม้วนลิ้น (zh, ch, sh, r) & แตะฟัน (z, c, s)",
      desc: "ฝึกพยัญชนะม้วนลิ้น, สระกึ่งเสียดแทรก i [ʅ/ɿ] และกฎลดรูป uei/uen",
      icon: "👅",
      color: "from-blue-600/20 to-cyan-600/20 border-cyan-500/30 text-cyan-400",
      action: () => { setLearningTab("pinyin"); setCurrentView("learning"); }
    },
    {
      id: "vocab",
      title: "2. คำศัพท์ประจำบทเรียน (Vocabulary)",
      desc: "ฝึกอ่าน 12 คำศัพท์หลัก เช่น 人, 坐, 菜, 书, 手机, 医生, 春 ฯลฯ",
      icon: "📚",
      color: "from-purple-600/20 to-pink-600/20 border-purple-500/30 text-purple-400",
      action: () => { setLearningTab("vocab"); setCurrentView("learning"); }
    },
    {
      id: "grammar",
      title: "3. ไวยากรณ์บอกสัญชาติ & การเป็นเจ้าของ",
      desc: "โครงสร้าง 我是中国人 และการใช้ 的 (de) หรือละ de",
      icon: "💡",
      color: "from-amber-600/20 to-orange-600/20 border-amber-500/30 text-amber-400",
      action: () => { setLearningTab("grammar"); setCurrentView("learning"); }
    },
    {
      id: "scenarios",
      title: "4. สถานการณ์จำลอง 4 ฉาก",
      desc: "บอกสัญชาติในร้านกาแฟ, แนะนำแฟนสาว, ถามเรื่องอาจารย์ และโทรเรื่องงาน",
      icon: "🎭",
      color: "from-emerald-600/20 to-teal-600/20 border-emerald-500/30 text-emerald-400",
      action: () => { setCurrentView("scenario"); }
    },
    {
      id: "practice",
      title: "5. แบบฝึกหัดทบทวน (Exercises)",
      desc: "ฟังพยัญชนะม้วนลิ้น, เติมวรรณยุกต์ และเลือกประโยคจากภาพสถานการณ์",
      icon: "✏️",
      color: "from-rose-600/20 to-red-600/20 border-rose-500/30 text-rose-400",
      action: () => { setCurrentView("practice"); }
    },
    {
      id: "minigame",
      title: "6. มินิเกม Retroflex Tongue Challenge",
      desc: "เกมทดสอบสายตาและหูในการจับคู่พยัญชนะม้วนลิ้น vs ลิ้นแตะฟัน",
      icon: "🎮",
      color: "from-fuchsia-600/20 to-pink-600/20 border-fuchsia-500/30 text-fuchsia-400",
      action: () => { setCurrentView("minigame"); }
    }
  ];

  return (
    <div className="relative font-sans min-h-screen text-[#1E293B]" style={{ backgroundColor: "#F8FAFC" }}>
      {/* Page Background Pattern */}
      <div className="page-bg-pattern" style={{ backgroundImage: `url(${patternImg})` }} />

      {/* Hero Background Image */}
      <div
        className="absolute top-0 left-0 w-full h-[420px] bg-cover bg-center pointer-events-none"
        style={{
          backgroundImage: `url(${heroBgOverlayImg})`,
          maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)"
        }}
      />
      <div
        className="absolute top-0 left-0 w-full h-[420px] pointer-events-none"
        style={{ background: "linear-gradient(to bottom, rgba(248,250,252,0.3) 0%, rgba(248,250,252,0.85) 70%, #F8FAFC 100%)" }}
      />

      {/* Decorative */}
      <img src={sakuraBranchImg} alt="" className="absolute top-0 left-0 w-[220px] opacity-60 pointer-events-none z-[2] animate-[swaySakura_8s_ease-in-out_infinite]" />
      <img src={lanternImg} alt="" className="absolute top-0 right-[200px] w-[100px] pointer-events-none z-[2] drop-shadow-[0_0_20px_rgba(229,57,53,0.4)] animate-[lanternSwingGentle_6s_ease-in-out_infinite]" />
      <img src={bambooImg} alt="" className="absolute bottom-0 right-[30px] w-[150px] opacity-30 pointer-events-none z-[2]" />
      <img src={cloudImg} alt="" className="absolute bottom-[30px] left-[-15px] w-[170px] opacity-12 pointer-events-none z-[2]" />
      <img src={cloudImg} alt="" className="absolute top-[15px] right-[50px] w-[140px] opacity-12 pointer-events-none z-[2]" />

      {/* MAIN APP CONTAINER */}
      <div className="app-container relative z-[3]">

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

        {/* 1. HERO SECTION */}
        <div className="pt-4 pb-6">
          <div className="breadcrumb-pill mb-5 inline-flex">
            <span className="badge-red">
              <BookOpen className="w-4 h-4 inline" /> HSK 1
            </span>
            <span>&gt;</span>
            <span>บทเรียนที่ 3</span>
          </div>

          <span className="lesson-tag mb-4 inline-block">LESSON 03</span>
          <h1 className="hero-main-title mb-3">我是中国人</h1>
          <h2 className="hero-subtitle mb-3" style={{ color: "#2563EB" }}>I'm Chinese</h2>
          <p className="hero-description mb-6" style={{ color: "#475569" }}>
            ฝึกออกเสียงพยัญชนะม้วนลิ้น zh, ch, sh, r และแตะฟัน z, c, s<br />
            เรียนรู้การบอกสัญชาติ การใช้ 的 (de) และบทสนทนาโต้ตอบ
          </p>

          <button
            type="button"
            onClick={() => setCurrentView("learning")}
            className="btn-start-lesson border-none cursor-pointer"
            style={{ background: "linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)", boxShadow: "0 8px 20px rgba(37,99,235,0.28)" }}
          >
            <BookOpen className="w-5 h-5 inline" />
            <span>เริ่มเรียนเลย</span>
            <ArrowRight className="w-5 h-5 inline" />
          </button>
        </div>

        {/* 2. GRID NAVIGATION */}
        <section className="path-section-wrapper">
          <div className="path-section-header" style={{ color: "#2563EB" }}>
            <span style={{ fontSize: "1.3rem" }}>📚</span>
            <span>เนื้อหาในบทเรียนนี้</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems.map((item) => (
              <div
                key={item.id}
                onClick={item.action}
                className={`group cursor-pointer rounded-2xl p-5 bg-gradient-to-br ${item.color} border transition-all duration-300 hover:scale-[1.02] hover:shadow-xl flex flex-col justify-between space-y-4`}
              >
                <div className="flex items-start justify-between">
                  <span className="text-3xl p-2 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:scale-110 transition-transform">
                    {item.icon}
                  </span>
                  <span className="text-xs font-bold text-[#475569] group-hover:text-[#1E293B] transition-colors">
                    คลิกเข้าสู่บทเรียน ➔
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-black text-[#1E293B] group-hover:text-blue-600 transition-colors mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
