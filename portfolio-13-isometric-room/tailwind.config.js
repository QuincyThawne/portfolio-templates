/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        room: {
          bg: '#1a1a2e',
          floor: '#16213e',
          wall1: '#0f3460',
          wall2: '#1a1a2e',
          accent: '#e94560',
          highlight: '#ffd700',
          wood: '#8b5a2b',
          woodDark: '#5d3a1a',
          screen: '#00ff88',
          white: '#f8f8f8',
          gray: '#94a3b8',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        mono: ['Fira Code', 'monospace'],
      },
    },
  },
  plugins: [],
}
