// lib/gsap.ts — single import point for GSAP across the project
// Vite + React is browser-only: no SSR guard needed
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ ease: "power1.out", duration: 0.5 });

export { gsap, ScrollTrigger, useGSAP };
