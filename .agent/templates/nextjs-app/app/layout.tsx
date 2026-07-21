import type { Metadata } from "next";
import { Fraunces, Inter, Prompt, Noto_Serif_Thai } from "next/font/google";
import { PageWrapper } from "@/components/layout/PageWrapper";
import "./globals.css";

// Display serif — carries emotion (headlines, hero copy, pull quotes only).
// Fraunces' optical-size axis gets subtly less uniform at large display
// sizes — this system's one built-in hint of handmade character.
const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  weight: ["300", "400", "500", "600"],
});

// Body sans — carries information (UI chrome, running text).
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600"],
});

// Thai fallbacks — required whenever any copy is in Thai. Without these
// loaded, "Prompt" / "Noto Serif Thai" in tailwind.config.ts
// fontFamily are just unloaded font-family names and the browser silently
// falls back to a system default, which looks inconsistent next to Fraunces/Inter.
const prompt = Prompt({
  subsets: ["thai"],
  variable: "--font-noto-sans-thai", // Keep variable name for tailwind config compatibility
  weight: ["300", "400", "500", "600"],
});
const notoSerifThai = Noto_Serif_Thai({
  subsets: ["thai"],
  variable: "--font-noto-serif-thai",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "[project name]",
  description: "[project description]",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${prompt.variable} ${notoSerifThai.variable}`}
    >
      <body className="bg-base text-content-primary antialiased has-smooth-scroll">
        <PageWrapper>{children}</PageWrapper>
      </body>
    </html>
  );
}
