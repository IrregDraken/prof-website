import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          950: "#10261F",
          900: "#17372C",
          800: "#214A3B",
          700: "#2E604D"
        },
        parchment: "#F7F6F1",
        brass: "#B59A61",
        ink: "#202722"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"],
        serif: ["Georgia", "Times New Roman", "serif"]
      }
    }
  },
  plugins: []
};

export default config;
