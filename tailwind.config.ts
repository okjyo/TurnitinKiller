import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Blue pencil — the editor's mark, not the grader's red pen
        brand: {
          50:  "#eef3fe",
          100: "#dce6fd",
          200: "#bccffb",
          300: "#8eaef6",
          400: "#5c86ee",
          500: "#3a67e3",
          600: "#2b52cc",
          700: "#2443a6",
          800: "#213a85",
          900: "#1e3268",
        },
        ink: "#172033",       // navy ink for body text and headings
        paper: "#fdfdfb",     // the sheet itself
        desk: "#eef1f6",      // what the sheet sits on
        rule: "#d5e1f2",      // ruled lines on the sheet
        margin: "#e58c86",    // exercise-book margin line
        wash: "#d9eef8",      // non-photo-blue highlight
      },
      fontFamily: {
        sans: ["var(--font-grotesk)", "system-ui", "sans-serif"],
        serif: ["var(--font-doc)", "Georgia", "Cambria", "serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
    },
  },
  plugins: [],
};
export default config;
