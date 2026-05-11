/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#fef9f3",
        surface: "#ffffff",
        border: "#fed7aa",
        primary: "#c2410c",
        secondary: "#0d9488",
        success: "#16a34a",
        text: "#1c1917",
        muted: "#78716c",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
