import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#eef7ff",
          100: "#d9edff",
          200: "#bce0ff",
          300: "#8ecdff",
          400: "#59b0ff",
          500: "#338dff",
          600: "#1b6df5",
          700: "#1457e1",
          800: "#1746b6",
          900: "#193e8f",
          950: "#142757",
        },
        accent: {
          50: "#edfcf5",
          100: "#d3f8e6",
          200: "#aaf0d1",
          300: "#73e2b7",
          400: "#3acd99",
          500: "#16b381",
          600: "#0a9169",
          700: "#087457",
          800: "#095c45",
          900: "#084b3a",
          950: "#032a21",
        },
        surface: {
          DEFAULT: "#0a0f1e",
          50: "#f0f2f8",
          100: "#d9dde8",
          200: "#b3bad1",
          300: "#8d98ba",
          400: "#6775a3",
          500: "#4e5b87",
          600: "#3d486b",
          700: "#2c3450",
          800: "#1a2035",
          900: "#111729",
          950: "#0a0f1e",
        },
      },
      borderRadius: {
        lg: "0.75rem",
        md: "0.5rem",
        sm: "0.375rem",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
        "slide-in-right": "slideInRight 0.3s ease-out",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          "0%": { opacity: "0", transform: "translateX(-20px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;