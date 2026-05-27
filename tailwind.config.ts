import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#15201c",
        moss: "#315948",
        fern: "#4f8068",
        mist: "#eef5f0",
        line: "#d8e3dc",
        clay: "#be6a42"
      },
      boxShadow: {
        soft: "0 18px 60px rgba(21, 32, 28, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
