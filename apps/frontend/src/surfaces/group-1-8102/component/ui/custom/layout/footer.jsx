import React from "react";
import { surfaceHref } from "../../../../../../shared/lib/surface-url.js";
import { useTheme } from "../../../../../../shared/hooks/useTheme.js";

export function Footer({ language }) {
  const { theme } = useTheme();

  const groupLinks = [
    { id: 1, name: "กลุ่ม 1: การทักทาย & แนะนำตัว", port: 8102, active: true },
    { id: 2, name: "กลุ่ม 2: ครอบครัว & ชีวิตประจำวัน", port: 8103 },
    { id: 3, name: "กลุ่ม 3: ช้อปปิ้ง & ร้านค้า", port: 8104 },
    { id: 4, name: "กลุ่ม 4: เวลา & การนัดหมาย", port: 8105 },
    { id: 5, name: "กลุ่ม 5: การเดินทาง & สถานที่", port: 8106 },
  ];

  const centralHref = surfaceHref("central", "/", { sourceGroupId: 1, theme });

  return (
    <footer className="mt-16 border-t border-[var(--border)] bg-[var(--card)] py-10 transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-amber-600 font-bold text-white shadow text-sm">
                你
              </div>
              <span className="text-base font-black text-[var(--fg)]">
                华韵 HuaYun Group 1
              </span>
            </div>
            <p className="text-xs text-[var(--muted)] leading-relaxed">
              สำนักเรียนภาษาจีนกลุ่ม 1 เน้นทักษะการทักทาย การแนะนำตัว การสอบถามข้อมูลเบื้องต้น HSK 1 - 3 พร้อมระบบทดลองออกเสียง AI Speech Battle
            </p>
          </div>

          {/* Quick HSK Navigation */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-[var(--fg)] uppercase tracking-wider">
              โครงสร้างหลักสูตร HSK 1 - 3
            </h4>
            <ul className="text-xs text-[var(--muted)] space-y-1.5">
              <li>• HSK 1: การทักทายและคำพื้นฐาน (5 บทเรียน)</li>
              <li>• HSK 2: บทสนทนาประจำวัน (1 บทเรียน)</li>
              <li>• HSK 3: การแนะนำตัวระดับทางการ (1 บทเรียน)</li>
            </ul>
          </div>

          {/* Central Portal Link */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[var(--fg)] uppercase tracking-wider">
              ศูนย์กลาง HuaYun Learning Ecosystem
            </h4>
            <p className="text-xs text-[var(--muted)]">
              เข้าสู่พอร์ตัลหลักเพื่อเข้าถึงคลังบทเรียนทั้ง 5 กลุ่ม และ 48 บทเรียนมาตรฐาน
            </p>
            <a
              href={centralHref}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-amber-600 px-4 py-2 text-xs font-bold text-white shadow hover:scale-105 transition-transform"
            >
              <span>กลับสู่ศูนย์กลาง (Central Hub) →</span>
            </a>
          </div>
        </div>

        {/* Group Portals Grid Links */}
        <div className="pt-6 border-t border-[var(--border)]">
          <div className="text-[11px] font-bold text-[var(--muted)] mb-3">
            เครือข่ายกลุ่มเรียนภาษาจีน 5 กลุ่ม (Group Portals):
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
            {groupLinks.map((g) => {
              const href = g.active ? "#" : surfaceHref(g.id, "/home/", { sourceGroupId: 1, theme });
              return (
                <a
                  key={g.id}
                  href={href}
                  className={`rounded-xl border p-2.5 text-center text-[11px] font-semibold transition-all ${
                    g.active
                      ? "border-red-500/40 bg-red-500/10 text-red-500"
                      : "border-[var(--border)] bg-[var(--control-bg)] text-[var(--muted)] hover:border-[var(--gold)] hover:text-[var(--fg)]"
                  }`}
                >
                  {g.name}
                </a>
              );
            })}
          </div>
        </div>

        {/* Footer Credit */}
        <div className="pt-4 border-t border-[var(--border)] text-center text-xs text-[var(--muted)]">
          © 2026 HuaYun Learning Hub · Group 1 Surfaces. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
