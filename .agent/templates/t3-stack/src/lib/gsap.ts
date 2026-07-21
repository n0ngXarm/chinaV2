// lib/gsap.ts — single import point for GSAP across the project
// Always import from here, never directly from "gsap"
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);

  gsap.defaults({
    ease: "power1.out",
    duration: 0.5,
  });
}

export { gsap, ScrollTrigger, useGSAP };
