/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#12161C",
          800: "#1A1F27",
          700: "#232933",
          600: "#2E3540",
        },
        paper: "#F7F5F0",
        emerald: {
          DEFAULT: "#1F7A5C",
          light: "#2E9873",
          dark: "#155940",
        },
        amber: {
          DEFAULT: "#E0A458",
          light: "#EDC085",
        },
        coral: {
          DEFAULT: "#D1495B",
          light: "#E17685",
        },
        slate: {
          DEFAULT: "#5B6472",
          light: "#8A93A1",
        },
      },
      fontFamily: {
        display: ["General Sans", "ui-sans-serif", "system-ui", "sans-serif"],
        body: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      backgroundImage: {
        "grain": "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.035) 1px, transparent 0)",
      },
      backgroundSize: {
        grain: "18px 18px",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      animation: {
        floaty: "floaty 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
