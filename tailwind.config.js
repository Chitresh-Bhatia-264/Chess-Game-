/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Define custom colors for chessboard squares
        'square-light': '#f0d9b5', // Light square color
        'square-dark': '#b58863',  // Dark square color
        'square-selected': '#a8c34f', // Selected square color
        'square-possible-move': '#7d923e', // Possible move square color
        'piece-white': '#ffffff', // White piece color
        'piece-black': '#000000', // Black piece color
      }
    },
  },
  plugins: [],
}
