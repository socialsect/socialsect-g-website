import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#695AF2",
          dark: "#503DD8",
        },
        charcoal: "#1A1C1D",
        gray: {
          DEFAULT: "#E2E2E2",
          mid: "#8A8A8E",
          dark: "#4A4A4E",
        },
        surface: "#F9F9FB",
      },
      fontFamily: {
        headline: ["var(--font-newsreader)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["4.5rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        "display-lg": ["3.5rem", { lineHeight: "1.08", letterSpacing: "-0.025em" }],
        "display-md": ["2.75rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-sm": ["2rem", { lineHeight: "1.15", letterSpacing: "-0.015em" }],
        "heading-lg": ["1.5rem", { lineHeight: "1.25", letterSpacing: "-0.01em" }],
        "heading-md": ["1.25rem", { lineHeight: "1.3" }],
        "body-lg": ["1.125rem", { lineHeight: "1.65" }],
        "body-md": ["1rem", { lineHeight: "1.65" }],
        "body-sm": ["0.875rem", { lineHeight: "1.6" }],
        "label": ["0.75rem", { lineHeight: "1.4", letterSpacing: "0.08em" }],
      },
      spacing: {
        "section": "7.5rem",
        "section-sm": "5rem",
      },
      maxWidth: {
        "editorial": "72rem",
        "prose": "42rem",
      },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
      },
      transitionDuration: {
        DEFAULT: "250ms",
        slow: "400ms",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.25, 0.1, 0.25, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
