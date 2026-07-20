import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // Identité ÉGLISE+ : bleu nuit spirituel + or liturgique
        ink: {
          950: "#0B1220",
          900: "#111C33",
          800: "#1B2C4D",
          700: "#28406B",
        },
        gold: {
          400: "#D9B65C",
          500: "#C79A3E",
          600: "#A97F2E",
        },
        parchment: "#F7F3EA",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 30px -12px rgba(11,18,32,0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
    },
  },
  plugins: [],
};
export default config;
