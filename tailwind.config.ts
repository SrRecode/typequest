import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        panel: "var(--color-panel)",
        "panel-2": "var(--color-panel-2)",
        line: "var(--color-line)",
        accent: "var(--color-accent)",
        "accent-2": "var(--color-accent-2)",
        gold: "var(--color-gold)",
        good: "var(--color-good)",
        danger: "var(--color-danger)",
        "text-dim": "var(--color-text-dim)",
        text: "var(--color-text)",
        track: "var(--color-track)",
      },
      fontFamily: {
        display: ["var(--font-chakra)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
