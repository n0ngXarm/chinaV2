// pages/_app.tsx — global wrapper: fonts, providers, GSAP page transition
// Pages Router equivalent of app/layout.tsx
import type { AppProps } from "next/app";
import { useRef } from "react";
import { useRouter } from "next/router";
import { useGSAP } from "@gsap/react";
import { gsap } from "@/lib/gsap";
import "@/styles/globals.css";

function PageWrapper({ children }: { children: React.ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const router     = useRouter();

  useGSAP(() => {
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
  }, [router.pathname]);

  return <div ref={wrapperRef} className="min-h-dvh">{children}</div>;
}

export default function App({ Component, pageProps }: AppProps) {
  return (
    <PageWrapper>
      <Component {...pageProps} />
    </PageWrapper>
  );
}
