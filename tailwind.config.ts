import type { Config } from "tailwindcss";
import path from "path";

const root = path.resolve(__dirname).replace(/\\/g, "/");

const config: Config = {
  content: [
    `${root}/pages/**/*.{js,ts,jsx,tsx,mdx}`,
    `${root}/components/**/*.{js,ts,jsx,tsx,mdx}`,
    `${root}/app/**/*.{js,ts,jsx,tsx,mdx}`,
    `${root}/data/**/*.{js,ts,jsx,tsx,mdx}`,
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        card: "var(--card)",
        text: "var(--text)",
        muted: "var(--muted)",
        border: "var(--border)",
        accent: "var(--accent)",
        glow: "var(--glow)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "sans-serif"],
        serif: ["var(--font-serif-editorial)", "Instrument Serif", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
