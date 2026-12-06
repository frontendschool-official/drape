import type { Config } from "tailwindcss";

// Tokens from the DRAPE Figma file (see .claude/skills/drape-design-system/SKILL.md)
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#FAF7F2",
        surface: "#EFE9E0",
        ink: "#1D1B19",
        accent: "#B4532A",
        muted: "#777777",
      },
      borderRadius: {
        card: "12px",
        button: "14px",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        logo: "0.12em",
      },
    },
  },
  plugins: [],
};

export default config;
