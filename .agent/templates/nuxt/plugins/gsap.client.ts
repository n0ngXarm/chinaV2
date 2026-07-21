// plugins/gsap.client.ts — *.client.ts = browser-only in Nuxt
// This is the only place where GSAP plugins are registered
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default defineNuxtPlugin(() => {
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: "power1.out", duration: 0.5 });
});
