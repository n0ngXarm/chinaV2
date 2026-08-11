import React, { useState, useEffect } from "react";
import "./group1-override.css";
import {
  BookOpen,
  Users,
  Award,
  Flame,
  Sparkles,
  Shield,
  ArrowRight,
} from "./component/ui/icon/index.jsx";

import { NavNormal } from "./component/ui/custom/layout/nav-normal.jsx";
import { NavBottom } from "./component/ui/custom/layout/nav-bottom.jsx";
import { Footer } from "./component/ui/custom/layout/footer.jsx";
import { Hsk1Page } from "./component/cont/hsk1/page.jsx";
import { Hsk2Page } from "./component/cont/hsk2/page.jsx";
import { Hsk3Page } from "./component/cont/hsk3/page.jsx";

import hsk1Image from "./component/ui/assets/hsk1.jpg";
import hsk2Image from "./component/ui/assets/hsk2.jpg";
import hsk3Image from "./component/ui/assets/hsk3.jpg";
import heroBgImage from "./component/ui/assets/hero-bg.jpg";


import { apiService } from "../../shared/services/api.service.js";
import { LessonDetail } from "../../shared/features/group-portal/components/lesson.jsx";
import { recordRecentLesson } from "../../shared/features/group-portal/components/overview.jsx";

export function Group1App() {


  const getTabFromUrl = () => {
    try {
      const cleanPath = window.location.pathname.toLowerCase();
      if (cleanPath.includes("/hsk1") || cleanPath.includes("/lesson-1")) return "hsk1";
      if (cleanPath.includes("/hsk2") || cleanPath.includes("/lesson-2")) return "hsk2";
      if (cleanPath.includes("/hsk3") || cleanPath.includes("/lesson-3")) return "hsk3";

      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab");
      if (tabParam === "hsk1" || tabParam === "hsk2" || tabParam === "hsk3") {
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
      default:
        return "/home/";
    }
  };

  const [activeTab, setActiveTab] = useState(getTabFromUrl);
  const [language, setLanguage] = useState("th");
  const [searchQuery, setSearchQuery] = useState("");

  const [groupData, setGroupData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedLesson, setSelectedLesson] = useState(null);

  // Tag surface identifier for Group 1 (used to disable 3D background)
  useEffect(() => {
    document.documentElement.setAttribute("data-surface", "group-1");
    return () => {
      document.documentElement.removeAttribute("data-surface");
    };
  }, []);

  // Sync theme & URL tab changes on popstate
  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(getTabFromUrl());
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);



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

        window.history.pushState({ tab: newTab }, "", url.pathname + url.search + url.hash);
      }
    } catch (_) {}

    window.dispatchEvent(new Event("popstate"));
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

  return (
    <div className="group-shell min-h-screen bg-[var(--page-bg)] text-[var(--fg)] font-sans antialiased transition-colors duration-200 w-full overflow-x-hidden">
      
      {/* Top Header Navigation (Desktop) */}
      <NavNormal
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        language={language}
        setLanguage={setLanguage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Floating Bottom Navigation (Mobile) */}
      <NavBottom
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        language={language}
        setLanguage={setLanguage}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main Container */}
      <div className="w-full flex flex-col max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 pb-24 lg:pb-12">

        {/* Primary Content View */}
        <main className="flex-1 min-w-0 space-y-6">
          
          {/* Active Lesson Reader View */}
          {selectedLesson ? (
            <div className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setSelectedLesson(null);
                  window.dispatchEvent(new Event("popstate"));
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--control-bg)] px-4 py-2 text-xs font-bold text-[var(--gold)] hover:bg-[var(--control-hover)] transition-all"
              >
                ← ย้อนกลับไปหน้ารวมบทเรียน
              </button>
              <LessonDetail
                summary={selectedLesson}
                groupId={1}
                onBack={() => {
                  setSelectedLesson(null);
                  window.dispatchEvent(new Event("popstate"));
                }}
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
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/20 px-3 py-1 text-xs font-black text-red-700 dark:text-red-300 border border-red-500/30 shadow-sm backdrop-blur-md">
                            <Shield className="h-3.5 w-3.5" />
                            สำนักยุทธ์กลุ่ม 1
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-extrabold text-amber-800 dark:text-amber-300 border border-amber-500/30 backdrop-blur-md">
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

                        <p className="text-xs sm:text-sm text-[var(--muted)] font-medium leading-relaxed max-w-3xl lg:max-w-4xl">
                          ต้อนรับสู่พื้นที่เรียนรู้ภาษาจีนเน้นทักษะการทักทาย การผูกมิตร การแนะนำตัว และประโยคพื้นฐานในชีวิตประจำวัน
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
                        </div>
                      </div>

                      {/* Quick Stats Column */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4">
                        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-md p-4 text-center shadow-sm">
                          <BookOpen className="mx-auto h-6 w-6 text-red-600 dark:text-red-400 mb-1" />
                          <div className="text-2xl font-black text-[var(--fg)]">7 บท</div>
                          <div className="text-[10px] font-extrabold text-[var(--muted)]">บทเรียนรวมกลุ่ม 1</div>
                        </div>

                        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-md p-4 text-center shadow-sm">
                          <Award className="mx-auto h-6 w-6 text-amber-600 dark:text-amber-400 mb-1" />
                          <div className="text-2xl font-black text-[var(--fg)]">100+</div>
                          <div className="text-[10px] font-extrabold text-[var(--muted)]">คำศัพท์ & สำนวน</div>
                        </div>

                        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-md p-4 text-center shadow-sm">
                          <Users className="mx-auto h-6 w-6 text-cyan-600 dark:text-cyan-400 mb-1" />
                          <div className="text-2xl font-black text-[var(--fg)]">3 คน</div>
                          <div className="text-[10px] font-extrabold text-[var(--muted)]">ผู้ร่วมพัฒนา</div>
                        </div>

                        <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)]/90 backdrop-blur-md p-4 text-center shadow-sm">
                          <Flame className="mx-auto h-6 w-6 text-emerald-600 dark:text-emerald-400 mb-1" />
                          <div className="text-2xl font-black text-[var(--fg)]">HSK 1-3</div>
                          <div className="text-[10px] font-extrabold text-[var(--muted)]">ระดับการเรียน</div>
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
                      <span className="text-xs font-semibold text-[var(--muted)]">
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
                            <h3 className="text-xl font-black text-[var(--fg)] group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">
                              การทักทายแนะนำตัว ประโยคพื้นฐานในชีวิตประจำวัน
                            </h3>
                            <p className="mt-2 text-xs font-medium text-[var(--muted)] leading-relaxed">
                              你好 (สวัสดี), 我叫李文 (ฉันชื่อหลี่เหวิน), 我是中国人 (ฉันเป็นคนจีน), 昨天下雪了 (เมื่อวานหิมะตก), 我看了一个电影 (ฉันดูหนังมาเรื่องหนึ่ง)
                            </p>
                          </div>
                          <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-extrabold text-red-700 dark:text-red-400">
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
                        <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-red-600/20 to-amber-600/20">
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
                            <h3 className="text-xl font-black text-[var(--fg)] group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                              บทสนทนาประจำวัน
                            </h3>
                            <p className="mt-2 text-xs font-medium text-[var(--muted)] leading-relaxed">
                              我们爱上中文课 (พวกเราหลงรักวิชาภาษาจีน) และการขยายรูปประโยคความคิดเห็น
                            </p>
                          </div>
                          <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-extrabold text-amber-700 dark:text-amber-400">
                            <span>เข้าเรียน HSK 2</span>
                            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </div>
                        </div>
                      </div>

                      {/* HSK 3 Card */}
                      <div
                        onClick={() => setActiveTab("hsk3")}
                        className="group cursor-pointer flex flex-col justify-between overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--card)] transition-all duration-300 hover:border-amber-500 hover:shadow-2xl hover:-translate-y-1"
                      >
                        <div className="relative h-40 w-full overflow-hidden bg-gradient-to-br from-red-600/20 to-amber-600/20">
                          <img
                            src={hsk3Image}
                            alt="HSK 3 Illustration"
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <span className="absolute top-3 left-3 rounded-full bg-red-600/90 backdrop-blur-md px-3 py-1 text-xs font-black text-white shadow-md border border-white/20">
                            HSK 3
                          </span>
                          <span className="absolute top-3 right-3 rounded-full bg-black/60 backdrop-blur-md px-2.5 py-0.5 text-xs font-bold text-white border border-white/10">
                            1 บทเรียน
                          </span>
                        </div>
                        <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                          <div>
                            <h3 className="text-xl font-black text-[var(--fg)] group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                              การแนะนำตัวระดับทางการ
                            </h3>
                            <p className="mt-2 text-xs font-medium text-[var(--muted)] leading-relaxed">
                              我是半个南京人 (ฉันเป็นคนหนานจิงครึ่งหนึ่ง) และประโยคแสดงภูมิหลัง
                            </p>
                          </div>
                          <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-extrabold text-amber-700 dark:text-amber-400">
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
