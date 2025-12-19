/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // This sets Plus Jakarta Sans as the primary sans-serif font
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      // You can also add custom colors or animations here if needed
    },
  },
  plugins: [],
}