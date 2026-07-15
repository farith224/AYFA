import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        sans: ["Inter", "Arial", "sans-serif"],
      },
      colors: {
        ink: "#101010",
        bone: "#f6f0e8",
        oat: "#ded1c1",
        clay: "#b99176",
        blush: "#d78d9c",
        graphite: "#3a3836",
      },
    },
  },
  plugins: [],
} satisfies Config;
