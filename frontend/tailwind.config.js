/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#5B64B4",
        accent: "#E84A8F",
        softPink: "#E5B4C6",
        bgLight: "#FDFDFA",
        textMuted: "#737172",
        textDark: "#2C2C2C",
      },
      fontFamily: {
        slab: ["Josefin Slab", "serif"],
      },
    },
  },
  plugins: [],
};