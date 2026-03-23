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
        "tent-black": "#0a0800",
        "tent-dark": "#120e06",
        "aged-paper": "#f5f0e0",
        "sun-amber": "#e8821a",
        "fire-red": "#c9461a",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        courier: ["var(--font-courier)", "Courier New", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
