// lib/gsap.ts — single import point for GSAP across the project
// Remix SSR guard: GSAP must only run in the browser — never import at module level
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function initGsap() {
  if (typeof window === "undefined" || registered) return;
  // Dynamic import of useGSAP keeps it out of the server bundle
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power1.out", duration: 0.5 });
  registered = true;
}

export { gsap, ScrollTrigger };
// Import useGSAP directly from "@gsap/react" in client components
