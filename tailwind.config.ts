import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF8F4",
        brand: "#F5E463",
        charcoal: "#1C1C1C",

        // Decorative only — sage and terracotta are too light for text on cream
        // (2.7:1 and 3.2:1 against #FAF8F4, where WCAG AA wants 4.5:1). Use them
        // for dividers, rules and aria-hidden ornaments.
        sage: "#8A9E8A",
        terracotta: "#C17A5C",

        // Text-safe counterparts in the same hue family. Same palette to the eye,
        // but they actually pass: moss 6.2:1, clay 5.3:1 on cream.
        moss: "#4F6350",
        clay: "#9E5436",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "Georgia", "serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
