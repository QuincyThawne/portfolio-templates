/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        story: {
          dark: '#0a0a0a',
          light: '#f5f5f5',
          accent: '#ff6b35',
          secondary: '#004e98',
          muted: '#6b6b6b',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
