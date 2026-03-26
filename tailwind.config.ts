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
        primary: "var(--primary)",
        "primary-bold": "var(--primary-bold)",
        secondary: "var(--secondary)",
        "secondary-bold": "var(--secondary-bold)",
        tertiary: "var(--tertiary)",
        cooperate: "var(--cooperate)",
        defect: "var(--defect)",
        card: "var(--card)",
        surface: "var(--bg)",
      },
    },
  },
  plugins: [],
};

export default config;
