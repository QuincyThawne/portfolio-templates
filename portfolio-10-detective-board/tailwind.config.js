/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        board: {
          cork: '#c4a574',
          corkDark: '#a88b5c',
          paper: '#f5f0e8',
          paperYellow: '#fffacd',
          red: '#c41e3a',
          ink: '#1a1a1a',
          pencil: '#4a4a4a',
        }
      },
      fontFamily: {
        typewriter: ['Special Elite', 'monospace'],
        handwritten: ['Caveat', 'cursive'],
      },
      boxShadow: {
        'paper': '2px 2px 10px rgba(0,0,0,0.2)',
        'polaroid': '0 4px 6px rgba(0,0,0,0.1), 0 10px 20px rgba(0,0,0,0.15)',
      },
    },
  },
  plugins: [],
}
