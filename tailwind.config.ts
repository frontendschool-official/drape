import type { Config } from "tailwindcss";

// Tokens from the DRAPE Figma kit (see .claude/skills/drape-design-system/SKILL.md)
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0f1a24",
        surface: "#21364a",
        nav: "#172633",
        line: "#304d69",
        muted: "#8fadcc",
        primary: "#0d80f2",
        "star-off": "#42698f",
      },
      borderRadius: {
        card: "8px",
        button: "8px",
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
      fontSize: {
        tab: ["12px", "18px"],
        small: ["14px", "21px"],
        body: ["16px", "24px"],
        title: ["18px", "23px"],
        heading: ["22px", "28px"],
        rating: ["36px", "45px"],
      },
    },
  },
  plugins: [],
};

export default config;
