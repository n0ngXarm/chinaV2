import React, { useState, useEffect } from "react";
import {
  BookOpen,
  Swords,
  Users,
  Award,
  Flame,
  Sparkles,
  Shield,
  ArrowRight,
} from "./component/ui/icon/index.jsx";

import { Nav } from "./component/ui/custom/layout/nav.jsx";
import { Sidebar } from "./component/ui/custom/layout/sidebar.jsx";
import { Footer } from "./component/ui/custom/layout/footer.jsx";
import { Hsk1Page } from "./component/cont/hsk1/page.jsx";
import { Hsk2Page } from "./component/cont/hsk2/page.jsx";
import { Hsk3Page } from "./component/cont/hsk3/page.jsx";

import hsk1Image from "./component/ui/assets/hsk1.jpg";
import hsk2Image from "./component/ui/assets/hsk2.jpg";
import hsk3Image from "./component/ui/assets/hsk3.jpg";
import heroBgImage from "./component/ui/assets/hero-bg.jpg";

import { useTheme } from "../../shared/hooks/useTheme.js";
import { apiService } from "../../shared/services/api.service.js";
import { SpeechBattle } from "../../shared/features/group-portal/components/SpeechBattle.jsx";
import { LessonDetail } from "../../shared/features/group-portal/components/lesson.jsx";
import { recordRecentLesson } from "../../shared/features/group-portal/components/overview.jsx";

export function Group1App() {
  const { theme, toggleTheme, setTheme } = useTheme();
  const getTabFromUrl = () => {
    try {
      const cleanPath = window.location.pathname.toLowerCase();
      if (cleanPath.includes("/hsk1") || cleanPath.includes("/lesson-1")) return "hsk1";
      if (cleanPath.includes("/hsk2") || cleanPath.includes("/lesson-2")) return "hsk2";
      if (cleanPath.includes("/hsk3") || cleanPath.includes("/lesson-3")) return "hsk3";
      if (cleanPath.includes("/battle")) return "battle";

      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab");
      if (tabParam === "hsk1" || tabParam === "hsk2" || tabParam === "hsk3" || tabParam === "battle") {
        return tabParam;
      }
    } catch (_) {}
    return "overview";
  };

  const getPathFromTab = (tab) => {
    switch (tab) {
      case "hsk1":
        return "/hsk1/";
      case "hsk2":
        return "/hsk2/";
      case "hsk3":
        return "/hsk3/";
      case "battle":
        return "/battle/";
      default:
        return "/home/";
    }
  };

  const [activeTab, setActiveTab] = useState(getTabFromUrl); // overview | hsk1 | hsk2 | hsk3 | battle
  const [language, setLanguage] = useState("th");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [groupData, setGroupData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);

  // Sync theme & URL tab changes on popstate
  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(getTabFromUrl());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Sync theme with URL query parameter ?theme=dark / ?theme=light on mount and state change
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get("theme");
    if ((urlTheme === "dark" || urlTheme === "light") && urlTheme !== theme) {
      setTheme(urlTheme);
    }
  }, []);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get("theme") !== theme) {
        url.searchParams.set("theme", theme);
        window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
      }
    } catch (_) {
      // URL sync is best-effort
    }
  }, [theme]);

  // Load group 1 data from API
  useEffect(() => {
    setIsLoading(true);
    apiService
      .getGroupDetail(1)
      .then((data) => {
        setGroupData(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.warn("Falling back to static Group 1 data:", err);
        setError(err.message);
        setIsLoading(false);
      });
  }, []);

  const handleTabChange = (newTab) => {
    setActiveTab(newTab);
    setSelectedLesson(null);

    try {
      const targetPath = getPathFromTab(newTab);
      const url = new URL(window.location.href);
      if (url.pathname !== targetPath) {
        url.pathname = targetPath;
        url.searchParams.delete("tab");
        if (theme === "dark" || theme === "light") {
          url.searchParams.set("theme", theme);
        }
        window.history.pushState({ tab: newTab }, "", url.pathname + url.search + url.hash);
      }
    } catch (_) {}
  };

  const handleSelectLesson = (lesson) => {
    recordRecentLesson(1, lesson);
    if (lesson.lesson_number === 1 || lesson.id === "hsk1-l1" || lesson.id === 1) {
      handleTabChange("hsk1");
    } else {
      setSelectedLesson(lesson);
    }
  };

  const lessons = groupData?.lessons || [];
  const hsk1Lessons = lessons.filter((l) => l.book_id === "HSK1");
  const hsk2Lessons = lessons.filter((l) => l.book_id === "HSK2");
  const hsk3Lessons = lessons.filter((l) => l.book_id === "HSK3");

  const sampleBattleLesson = {
    id: 1,
    title_zh: "基础问候 (คำทักทายพื้นฐาน)",
    title_pinyin: "Jīchǔ Wènhòu",
    dialogues: [
      {
        id: 101,
        speaker_name: "老师",
        hanzi: "你好",
        text_zh: "你好",
        pinyin: "Nǐ hǎo",
        text_pinyin: "Nǐ hǎo",
        translation: "สวัสดี",
        translation_th: "สวัสดี",
      },
      {
        id: 102,
        speaker_name: "学生",
        hanzi: "你好",
        text_zh: "你好",
        pinyin: "Nǐ hǎo",
        text_pinyin: "Nǐ hǎo",
        translation: "สวัสดี",
        translation_th: "สวัสดี",
      },
      {
        id: 103,
        speaker_name: "老师",
        hanzi: "谢谢",
        text_zh: "谢谢",
        pinyin: "Xièxie",
        text_pinyin: "Xièxie",
        translation: "ขอบคุณ",
        translation_th: "ขอบคุณ",
      },
      {
        id: 104,
        speaker_name: "学生",
        hanzi: "不客气",
        text_zh: "不客气",
        pinyin: "Bú kèqi",
        text_pinyin: "Bú kèqi",
        translation: "ไม่เป็นไร",
        translation_th: "ไม่เป็นไร",
      },
      {
        id: 105,
        speaker_name: "老师",
        hanzi: "再见",
        text_zh: "再见",
        pinyin: "Zàijiàn",
        text_pinyin: "Zàijiàn",
        translation: "ลาก่อน",
        translation_th: "ลาก่อน",
      },
      {
        id: 106,
        speaker_name: "学生",
        hanzi: "再见",
        text_zh: "再见",
        pinyin: "Zàijiàn",
        text_pinyin: "Zàijiàn",
        translation: "ลาก่อน",
        translation_th: "ลาก่อน",
      },
    ],
  };

  return (
    <div className="group-shell min-h-screen bg-[var(--page-bg)] text-[var(--fg)] font-sans antialiased transition-colors duration-200">
      
      {/* Top Header Navigation */}
      <Nav
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        language={language}
        setLanguage={setLanguage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      {/* Main Container with Sidebar + Content */}
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:px-8">
        
        {/* Sidebar Navigation */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          activeTab={activeTab}
          setActiveTab={handleTabChange}
          language={language}
          groupData={groupData}
        />

        {/* Primary Content View */}
        <main className="flex-1 min-w-0 space-y-6">
          
          {/* Active Lesson Reader View */}
          {selectedLesson ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => setSelectedLesson(null)}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--control-bg)] px-4 py-2 text-xs font-bold text-[var(--gold)] hover:bg-[var(--control-hover)] transition-all"
              >
                ← ย้อนกลับไปหน้ารวมบทเรียน
              </button>
              <LessonDetail
                summary={selectedLesson}
                groupId={1}
                onBack={() => setSelectedLesson(null)}
                language={language}
              />
            </div>
          ) : (
            <>
              {/* Tab: OVERVIEW */}
              {activeTab === "overview" && (
                <div className="space-y-8 animate-fade-in">
                  
                  {/* Hero Showcase Section with Background Image */}
                  <div className="group relative overflow-hidden rounded-3xl border border-[var(--border)] p-6 sm:p-10 backdrop-blur-2xl shadow-[var(--soft-shadow)] transition-all duration-300">
                    
                    {/* Background Image Layer with Glassmorphism Overlay */}
                    <div className="absolute inset-0 z-0 overflow-hidden">
                      <img
                        src={heroBgImage}
                        alt="HuaYun Hero Background"
                        className="h-full w-full object-cover object-center opacity-30 dark:opacity-40 group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-[var(--card)] via-[var(--card)]/90 to-[var(--card)]/60 dark:from-[var(--card)] dark:via-[var(--card)]/95 dark:to-[var(--card)]/80" />
                    </div>

                    <div className="relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
                      
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/20 px-3 py-1 text-xs font-black text-red-500 border border-red-500/30 shadow-sm backdrop-blur-md">
                            <Shield className="h-3.5 w-3.5" />
                            สำนักยุทธ์กลุ่ม 1
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-400 border border-amber-500/30 backdrop-blur-md">
                            <Sparkles className="h-3.5 w-3.5" />
                            การทักทาย & แนะนำตัว
                          </span>
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[var(--fg)] leading-tight">
                          问候与自我介绍
                          <span className="block text-xl sm:text-2xl lg:text-3xl font-bold text-[var(--gold)] mt-2">
                            เรียนรู้ภาษาจีน HSK 1 - 3 กับกลุ่ม 1
                          </span>
                        </h1>

                        <p className="text-xs sm:text-sm text-[var(--muted)] leading-relaxed max-w-xl">
                          ต้อนรับสู่พื้นที่เรียนรู้ภาษาจีนเน้นทักษะการทักทาย การผูกมิตร การแนะนำตัว การสอบถามข้อมูลประจำวัน และประลองการออกเสียงด้วย AI Speech Battle
                        </p>

                        {/* Action buttons */}
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setActiveTab("hsk1")}
                            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-red-600 to-amber-600 px-6 py-3 text-xs font-bold text-white shadow-lg hover:scale-105 transition-all"
                          >
                            <BookOpen className="h-4 w-4" />
                            <span>เริ่มเรียน HSK 1</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setActiveTab("battle")}
                            className="flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-md px-6 py-3 text-xs font-bold text-[var(--fg)] hover:border-[var(--gold)] hover:bg-[var(--control-hover)] transition-all"
                          >
                            <Swords className="h-4 w-4 text-amber-500" />
                            <span>ทดลอง AI Speech Battle</span>
                          </button>
                        </div>
                      </div>

                      {/* Quick Stats Column */}
                      <div className="grid grid-cols-2 gap-3 sm:gap-4">
                        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-md p-4 text-center shadow-sm">
                          <BookOpen className="mx-auto h-6 w-6 text-red-500 mb-1" />
                          <div className="text-2xl font-black text-[var(--fg)]">7 บท</div>
                          <div className="text-[10px] font-bold text-[var(--muted)]">บทเรียนรวมกลุ่ม 1</div>
                        </div>

                        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-md p-4 text-center shadow-sm">
                          <Award className="mx-auto h-6 w-6 text-amber-500 mb-1" />
                          <div className="text-2xl font-black text-[var(--fg)]">100+</div>
                          <div className="text-[10px] font-bold text-[var(--muted)]">คำศัพท์ & สำนวน</div>
                        </div>

                        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-md p-4 text-center shadow-sm">
                          <Swords className="mx-auto h-6 w-6 text-emerald-500 mb-1" />
                          <div className="text-2xl font-black text-[var(--fg)]">AI Battle</div>
                          <div className="text-[10px] font-bold text-[var(--muted)]">วิเคราะห์เสียงพูด</div>
                        </div>

                        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-md p-4 text-center shadow-sm">
                          <Users className="mx-auto h-6 w-6 text-cyan-500 mb-1" />
                          <div className="text-2xl font-black text-[var(--fg)]">3 คน</div>
                          <div className="text-[10px] font-bold text-[var(--muted)]">ผู้ร่วมพัฒนา</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Level Cards Grid Showcase */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-black tracking-wide text-[var(--fg)]">
                        เลือกระดับบทเรียน HSK 1 - 3
                      </h2>
                      <span className="text-xs text-[var(--muted)]">
                        คลิกเพื่อเริ่มศึกษาแต่ละระดับ
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* HSK 1 Card */}
                      <div
                        onClick={() => setActiveTab("hsk1")}
                        className="group cursor-pointer flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] transition-all duration-300 hover:border-red-500 hover:shadow-2xl hover:-translate-y-1"
                      >
                        <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-red-600/20 to-amber-600/20">
                          <img
                            src={hsk1Image}
                            alt="HSK 1 Illustration"
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-3 left-3 rounded-full bg-red-600/90 backdrop-blur-md px-3 py-1 text-xs font-black text-white shadow-md border border-white/20">
                            HSK 1
                          </span>
                          <span className="absolute top-3 right-3 rounded-full bg-black/60 backdrop-blur-md px-2.5 py-0.5 text-xs font-bold text-white border border-white/10">
                            5 บทเรียน
                          </span>
                        </div>
                        <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-xl font-black text-[var(--fg)] group-hover:text-red-500 transition-colors">
                              การทักทายและคำพื้นฐาน
                            </h3>
                            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
                              你好 (สวัสดี), 我叫李文 (ฉันชื่อหลี่เหวิน), 我是中国人 (ฉันเป็นคนจีน), 昨天下雪了, 我看了一个电影
                            </p>
                          </div>
                          <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-bold text-red-500">
                            <span>เข้าเรียน HSK 1</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>

                      {/* HSK 2 Card */}
                      <div
                        onClick={() => setActiveTab("hsk2")}
                        className="group cursor-pointer flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] transition-all duration-300 hover:border-amber-500 hover:shadow-2xl hover:-translate-y-1"
                      >
                        <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-amber-600/20 to-emerald-600/20">
                          <img
                            src={hsk2Image}
                            alt="HSK 2 Illustration"
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-3 left-3 rounded-full bg-amber-600/90 backdrop-blur-md px-3 py-1 text-xs font-black text-white shadow-md border border-white/20">
                            HSK 2
                          </span>
                          <span className="absolute top-3 right-3 rounded-full bg-black/60 backdrop-blur-md px-2.5 py-0.5 text-xs font-bold text-white border border-white/10">
                            1 บทเรียน
                          </span>
                        </div>
                        <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-xl font-black text-[var(--fg)] group-hover:text-amber-500 transition-colors">
                              บทสนทนาประจำวัน
                            </h3>
                            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
                              我们爱上中文课 (พวกเราหลงรักวิชาภาษาจีน) และการขยายรูปประโยคความคิดเห็น
                            </p>
                          </div>
                          <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-bold text-amber-500">
                            <span>เข้าเรียน HSK 2</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>

                      {/* HSK 3 Card */}
                      <div
                        onClick={() => setActiveTab("hsk3")}
                        className="group cursor-pointer flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] transition-all duration-300 hover:border-emerald-500 hover:shadow-2xl hover:-translate-y-1"
                      >
                        <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-emerald-600/20 to-cyan-600/20">
                          <img
                            src={hsk3Image}
                            alt="HSK 3 Illustration"
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-3 left-3 rounded-full bg-emerald-600/90 backdrop-blur-md px-3 py-1 text-xs font-black text-white shadow-md border border-white/20">
                            HSK 3
                          </span>
                          <span className="absolute top-3 right-3 rounded-full bg-black/60 backdrop-blur-md px-2.5 py-0.5 text-xs font-bold text-white border border-white/10">
                            1 บทเรียน
                          </span>
                        </div>
                        <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-xl font-black text-[var(--fg)] group-hover:text-emerald-500 transition-colors">
                              การแนะนำตัวระดับทางการ
                            </h3>
                            <p className="mt-2 text-xs text-[var(--muted)] leading-relaxed">
                              我是半个南京人 (ฉันเป็นคนหนานจิงครึ่งหนึ่ง) และประโยคแสดงภูมิหลัง
                            </p>
                          </div>
                          <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-bold text-emerald-500">
                            <span>เข้าเรียน HSK 3</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              )}

              {/* Tab: HSK 1 */}
              {activeTab === "hsk1" && (
                <Hsk1Page
                  lessons={hsk1Lessons}
                  searchQuery={searchQuery}
                  onSelectLesson={handleSelectLesson}
                  language={language}
                />
              )}

              {/* Tab: HSK 2 */}
              {activeTab === "hsk2" && (
                <Hsk2Page
                  lessons={hsk2Lessons}
                  searchQuery={searchQuery}
                  onSelectLesson={handleSelectLesson}
                  language={language}
                />
              )}

              {/* Tab: HSK 3 */}
              {activeTab === "hsk3" && (
                <Hsk3Page
                  lessons={hsk3Lessons}
                  searchQuery={searchQuery}
                  onSelectLesson={handleSelectLesson}
                  language={language}
                />
              )}

              {/* Tab: AI Speech Battle */}
              {activeTab === "battle" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-black text-[var(--fg)]">
                      AI Speech Battle Arena (สนามประลองการออกเสียง)
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("overview")}
                      className="text-xs font-bold text-[var(--muted)] hover:text-[var(--fg)]"
                    >
                      ← กลับหน้าภาพรวม
                    </button>
                  </div>
                  <SpeechBattle
                    lesson={sampleBattleLesson}
                    language={language}
                  />
                </div>
              )}
            </>
          )}

        </main>
      </div>

      {/* Footer */}
      <Footer language={language} />
    </div>
  );
}

export default Group1App;
