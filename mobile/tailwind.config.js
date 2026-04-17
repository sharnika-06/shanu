/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1E40AF", // standard deep blue
        background: "#F3F4F6", // light grey for beautiful contrast
        surface: "#FFFFFF",
        accent: "#F59E0B"
      }
    },
  },
  plugins: [],
}
