import React from "react";
import {
  BookOpen,
  Swords,
  Users,
  Flame,
  ChevronRight,
  Shield,
  Award,
  Grid,
  X,
  Home,
} from "../../icon/index.jsx";
import { surfaceHref } from "../../../../../../shared/lib/surface-url.js";
import { useTheme } from "../../../../../../shared/hooks/useTheme.js";

export function Sidebar({
  isOpen,
  onClose,
  activeTab,
  setActiveTab,
  language,
  groupData,
}) {
  const { theme } = useTheme();
  const centralHref = surfaceHref("central", "/", { sourceGroupId: 1, theme });

  const navItems = [
    {
      id: "overview",
      title: "หน้าแรก Overview",
      subtitle: "ภาพรวม & บทเรียนทั้งหมด",
      count: "หน้าหลัก",
      icon: <Home className="h-4 w-4 text-red-500" />,
      color: "from-red-500 to-rose-600",
    },
    {
      id: "hsk1",
      title: "HSK 1",
      subtitle: "การทักทายขั้นพื้นฐาน",
      count: "5 บท",
      color: "from-red-500 to-amber-500",
    },
    {
      id: "hsk2",
      title: "HSK 2",
      subtitle: "บทสนทนาประจำวัน",
      count: "1 บท",
      color: "from-amber-500 to-emerald-500",
    },
    {
      id: "hsk3",
      title: "HSK 3",
      subtitle: "การแนะนำตัวระดับทางการ",
      count: "2 บท",
      color: "from-emerald-500 to-cyan-500",
    },
  ];

  const members = groupData?.members || [
    { name: "สมาชิกกลุ่ม 1", role: "Leader / Frontend" },
    { name: "ทีมงานภาษาจีน", role: "Content Specialist" },
  ];

  return (
    <>
      {/* Backdrop overlay for mobile drawer */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm min-[1300px]:hidden transition-opacity duration-300"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] flex flex-col border-r border-[var(--border)] bg-[var(--card)] backdrop-blur-2xl transition-all duration-300 h-dvh min-[1300px]:static min-[1300px]:z-auto min-[1300px]:w-64 min-[1300px]:max-w-none min-[1300px]:transform-none min-[1300px]:h-auto ${
          isOpen
            ? "translate-x-0 min-[1300px]:block shrink-0"
            : "-translate-x-full min-[1300px]:hidden"
        }`}
      >
        {/* Mobile Header with Close Button (Fixed Top) */}
        <div className="flex items-center justify-between p-4 border-b border-[var(--border)] shrink-0 min-[1300px]:hidden bg-[var(--card)]">
          <span className="text-xs font-black text-[var(--fg)] tracking-tight">
            เมนูกลุ่ม 1 (Greetings)
          </span>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-xl text-[var(--muted)] hover:text-[var(--fg)] hover:bg-[var(--control-hover)] transition-all active:scale-95"
            aria-label="ปิดเมนู"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Container (Scrollable on mobile < 1300px, natural flow >= 1300px) */}
        <div
          className="flex-1 overflow-y-auto min-[1300px]:overflow-y-visible min-[1300px]:flex-initial p-4 sm:p-5 space-y-5"
          style={{
            WebkitOverflowScrolling: "touch",
          }}
        >
          {/* Group Status Card */}
          <div className="rounded-2xl border border-[var(--border)] bg-gradient-to-br from-red-500/10 via-[var(--card)] to-amber-500/10 p-4 shadow-[var(--soft-shadow)]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] font-black text-red-500 uppercase tracking-widest">
                <Shield className="h-3 w-3" />
                GROUP 1 HUB
              </span>
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
            <h2 className="mt-2 text-base font-black text-[var(--fg)]">
              สำนักการทักทาย
            </h2>
            <p className="mt-1 text-[11px] text-[var(--muted)] leading-relaxed">
              เรียนรู้ประโยคคำถาม คำตอบ และสำนวนภาษาจีน HSK 1 - 3
            </p>
          </div>

          {/* Central Portal Return Button */}
          <a
            href={centralHref}
            className="w-full flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-2.5 text-xs font-bold text-red-500 hover:bg-red-500/20 active:scale-[0.98] transition-all shadow-sm"
          >
            <Grid className="h-4 w-4" />
            <span>กลับสู่หน้าหลัก Central Hub →</span>
          </a>

          {/* Navigation Quick Links */}
          <div className="space-y-2">
            <div className="px-1 text-[10px] font-black uppercase tracking-wider text-[var(--muted)]">
              เมนู & บทเรียน HSK
            </div>

            {navItems.map((lvl) => {
              const isActive = activeTab === lvl.id;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(lvl.id);
                    if (onClose) onClose();
                  }}
                  className={`group w-full flex items-center justify-between rounded-xl p-3 text-left transition-all active:scale-[0.98] ${
                    isActive
                      ? "bg-[var(--control-bg)] border border-[var(--gold)] text-[var(--fg)] shadow-sm font-bold"
                      : "hover:bg-[var(--control-hover)] text-[var(--muted)] hover:text-[var(--fg)] font-medium"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${lvl.color} text-white font-bold text-xs`}>
                      {lvl.icon ? lvl.icon : lvl.title.split(" ")[1]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-[var(--fg)] truncate">
                        {lvl.title}
                      </div>
                      <div className="text-[10px] text-[var(--muted)] truncate">
                        {lvl.subtitle}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 ml-2">
                    <span className="text-[10px] font-bold text-[var(--gold)]">
                      {lvl.count}
                    </span>
                    <ChevronRight className="h-3.5 w-3.5 text-[var(--muted)] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* AI Speech Battle Widget Card */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] p-4 space-y-3 shadow-[var(--soft-shadow)]">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-500">
              <Swords className="h-4 w-4" />
              <span>AI Speech Battle</span>
            </div>
            <p className="text-[11px] text-[var(--muted)] leading-relaxed">
              ทดสอบและประเมินผลการออกเสียงภาษาจีนของคุณด้วย AI Speech Recognition
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveTab("battle");
                if (onClose) onClose();
              }}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 px-3 py-2 text-xs font-bold text-white shadow hover:scale-105 active:scale-95 transition-transform"
            >
              <Flame className="h-3.5 w-3.5" />
              <span>เข้าสู่สนามประลอง</span>
            </button>
          </div>

          {/* Members List Box */}
          <div className="pt-4 border-t border-[var(--border)] space-y-2 pb-6">
            <div className="flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-[var(--muted)] px-1">
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3 text-cyan-500" />
                ผู้ร่วมพัฒนา
              </span>
              <span className="text-[var(--gold)]">{members.length} คน</span>
            </div>
            <div className="space-y-1.5">
              {members.map((m, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-lg bg-[var(--control-bg)] p-2 text-xs border border-[var(--border)]"
                >
                  <span className="font-semibold text-[var(--fg)] truncate">
                    {m.student_name || m.name || `สมาชิก ${idx + 1}`}
                  </span>
                  <span className="text-[9px] text-[var(--muted)] shrink-0 bg-[var(--card)] px-1.5 py-0.5 rounded">
                    {m.role || "Member"}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </aside>
    </>
  );
}
