// $lib/gsap.ts — single import point for GSAP across the SvelteKit project
// Always import from here, never directly from "gsap"
// SvelteKit SSR guard: only register plugins in the browser (use inside onMount)
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

/** Call this inside onMount() — never at module level */
export function initGsap() {
  if (registered) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power1.out", duration: 0.5 });
  registered = true;
}

export { gsap, ScrollTrigger };
