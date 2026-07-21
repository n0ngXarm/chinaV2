"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  eyebrow?: string;  // short tracked label, e.g. "THE COLLECTION" — replaces the old §XX marker
}

// Soft precision: hairline border + soft shadow + quiet radius together.
// This is the default listing primitive — see DESIGN.md §5 "soft card grid".
export function Card({
  hover = false,
  eyebrow,
  className,
  children,
  ...props
}: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!hover) return;
    const el = cardRef.current!;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const enter = () => gsap.to(el, { y: -3, boxShadow: "0 2px 8px -2px rgb(43 36 28 / 0.06)", duration: 0.35, ease: "sine.inOut" });
    const leave = () => gsap.to(el, { y: 0,  boxShadow: "0 1px 2px 0 rgb(43 36 28 / 0.04)",   duration: 0.35, ease: "sine.inOut" });
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
    };
  }, [hover]);

  return (
    <div
      ref={cardRef}
      className={cn(
        "bg-base-surface border border-base-border shadow-xs rounded p-lg",
        hover && "cursor-pointer",
        className
      )}
      {...props}
    >
      {eyebrow && (
        <span className="eyebrow block mb-sm">{eyebrow}</span>
      )}
      {children}
    </div>
  );
}

// Grid row — dense listing primitive for data-tool contexts (DESIGN.md §10
// Step 1 "DATA TOOL"). Everywhere else, prefer the soft card grid above.
export function GridRow({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "grid-row flex items-baseline gap-lg",
        "text-sm text-content-primary",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
