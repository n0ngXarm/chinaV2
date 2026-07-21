// composables/useGsap.ts — single import point for GSAP across the Nuxt project
// Always import from here, never directly from "gsap"
// Registration happens in plugins/gsap.client.ts — this file only re-exports
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useGsap() {
  return { gsap, ScrollTrigger };
}

export { gsap, ScrollTrigger };
