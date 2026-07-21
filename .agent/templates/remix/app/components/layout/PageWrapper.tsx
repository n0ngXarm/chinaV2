import { useRef, useEffect } from "react";
import { useLocation } from "@remix-run/react";
import { gsap, initGsap } from "~/lib/gsap";

initGsap();

export function PageWrapper({ children }: { children: React.ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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
  }, [location.pathname]);

  return (
    <div ref={wrapperRef} className="min-h-dvh">
      {children}
    </div>
  );
}
