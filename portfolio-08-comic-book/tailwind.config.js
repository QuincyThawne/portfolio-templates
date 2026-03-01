/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        comic: {
          red: '#ff3b3f',
          yellow: '#ffeb3b',
          blue: '#2196f3',
          cyan: '#00bcd4',
          pink: '#e91e63',
          black: '#1a1a1a',
          white: '#ffffff',
          cream: '#fff9c4',
        }
      },
      fontFamily: {
        comic: ['Bangers', 'cursive'],
        body: ['Comic Neue', 'cursive'],
      },
      boxShadow: {
        'comic': '4px 4px 0 #1a1a1a',
        'comic-lg': '8px 8px 0 #1a1a1a',
        'comic-xl': '12px 12px 0 #1a1a1a',
      },
    },
  },
  plugins: [],
}
