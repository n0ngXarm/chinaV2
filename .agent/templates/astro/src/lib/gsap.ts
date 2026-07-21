// lib/gsap.ts — GSAP setup for Astro
// IMPORTANT: import this only in <script> tags or client:only components
// Never import in .astro frontmatter (server-side — no window)
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power1.out", duration: 0.5 });
}

export { gsap, ScrollTrigger };
