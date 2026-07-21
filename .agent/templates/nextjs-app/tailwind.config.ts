import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#FAF7F1",
          surface: "#FFFDF9",
          border:  "#E7DFD0",
          hover:   "#F2ECDD",
        },
        accent: {
          DEFAULT: "#B99A65",   // text / icon / border on light base only
          fill:    "#86693B",   // solid background use — pairs with content.inverse
          80: "#B99A65CC",
          20: "#B99A6533",
          8:  "#B99A6514",
        },
        // secondary — muted silver, data highlight / tags only; never primary actions
        secondary: {
          DEFAULT: "#B7BCC0",
          24: "#B7BCC03D",
        },
        content: {
          primary:   "#2B241C",
          secondary: "#7C7264",
          disabled:  "#C7BEAE",
          inverse:   "#FDFBF6",  // text on accent.fill
        },
        status: {
          success:     "#8FA283",
          successText: "#4E6440",
          error:       "#BD6E5C",
          errorText:   "#8A3E2E",
          warning:     "#C6923F",
          warningText: "#82601F",
          info:        "#93A8B8",
          infoText:    "#4C6478",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Noto Serif Thai", "Georgia", "serif"],
        sans:  ["Prompt", "var(--font-sans)", "Noto Sans Thai", "system-ui", "sans-serif"],
        mono:  ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
        xs:    ["0.8125rem", { lineHeight: "1.25rem" }],
        sm:    ["0.9375rem", { lineHeight: "1.5rem" }],
        base:  ["1.0625rem", { lineHeight: "1.75rem" }],
        lg:    ["1.25rem",   { lineHeight: "1.875rem" }],
        xl:    ["1.5rem",    { lineHeight: "2rem" }],
        "2xl": ["1.875rem",  { lineHeight: "2.25rem" }],
        "3xl": ["2.375rem",  { lineHeight: "2.75rem",  letterSpacing: "-0.005em" }],
        "4xl": ["3rem",      { lineHeight: "3.25rem",  letterSpacing: "-0.01em" }],
        "5xl": ["3.75rem",   { lineHeight: "1.05",     letterSpacing: "-0.015em" }],
        "6xl": ["4.5rem",    { lineHeight: "1.0",      letterSpacing: "-0.02em" }],
      },
      fontWeight: {
        light:    "300",
        normal:   "400",
        medium:   "500",
        semibold: "600",
        bold:     "700",
      },
      // spacing: padding / margin / gap ONLY — never use these key names for
      // width, height, or maxWidth (see maxWidth override below).
      spacing: {
        "4xs": "0.125rem",
        "3xs": "0.25rem",
        "2xs": "0.375rem",
        xs:    "0.625rem",
        sm:    "1rem",
        md:    "1.5rem",
        lg:    "2.25rem",
        xl:    "3.25rem",
        "2xl": "4.5rem",
        "3xl": "6.5rem",
        "4xl": "9rem",
        "5xl": "12rem",
      },
      // Explicit, non-colliding width tokens. Use these for layout width —
      // never max-w-xs/sm/md/lg/xl (see spacing comment above).
      maxWidth: {
        none:       "none",
        prose:      "68ch",
        "prose-th": "44rem",  // Thai/CJK body copy — ch units don't map to non-Latin glyph widths
        narrow:     "26rem",
        content:    "44rem",
        wide:       "58rem",
        "7xl":      "80rem",
      },
      borderRadius: {
        none: "0",           // structural lines, dividers only
        DEFAULT: "0.25rem",  // default for buttons, inputs, cards — a whisper of softness
        full: "9999px",      // pills only
      },
      boxShadow: {
        none: "none",
        xs:   "0 1px 2px 0 rgb(43 36 28 / 0.04)",
        sm:   "0 2px 8px -2px rgb(43 36 28 / 0.06)",
        md:   "0 8px 24px -6px rgb(43 36 28 / 0.10)",
        gold: "0 0 0 1px #B99A65, 0 4px 16px -4px rgb(185 154 101 / 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
