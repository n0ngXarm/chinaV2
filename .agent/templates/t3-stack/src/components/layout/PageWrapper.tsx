"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";

export function PageWrapper({ children }: { children: React.ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {
      gsap.from(wrapperRef.current, {
        opacity: 0,
        y: 16,
        duration: 0.5,
        ease: "power1.out",
        clearProps: "all",
      });
    } else {
      gsap.set(wrapperRef.current, { opacity: 1 });
    }
  }, [pathname]);

  return (
    <div ref={wrapperRef} className="min-h-dvh">
      {children}
    </div>
  );
}
