/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        player: {
          dark: '#121212',
          darker: '#0a0a0a',
          card: '#181818',
          hover: '#282828',
          accent: '#1db954',
          text: '#ffffff',
          muted: '#b3b3b3',
          subtle: '#535353',
        }
      },
      fontFamily: {
        sans: ['Circular', 'Helvetica Neue', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
