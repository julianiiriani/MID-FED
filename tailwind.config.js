/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        dancing: ['Dancing Script', 'cursive'],
      },
      colors: {
        'pastel-blue': '#e6f2ff',
        'soft-pink': '#ffe6f2',
      },
    },
  },
  plugins: [],
}
