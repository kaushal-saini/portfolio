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
        charcoal: {
          DEFAULT: "#252522",
          deep: "#1A1A18",
          muted: "#3F3E38",
          soft: "#595850",
        },
        beige: {
          DEFAULT: "#D9CBB5",
          light: "#EAE1D3",
          muted: "#C6B69C",
        },
        ivory: {
          DEFAULT: "#FAF8F4",
          warm: "#F4EFE6",
          paper: "#EFE9DD",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
