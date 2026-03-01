/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ai: {
          bg: '#0f0f0f',
          surface: '#1a1a1a',
          surfaceAlt: '#252525',
          border: '#333333',
          text: '#ffffff',
          muted: '#888888',
          accent: '#10a37f',
          accentLight: '#1fc08f',
          user: '#5436da',
          userLight: '#7c5ce7',
        },
      },
      fontFamily: {
        sans: ['Söhne', 'Inter', 'sans-serif'],
        mono: ['Söhne Mono', 'JetBrains Mono', 'monospace'],
      },
      animation: {
        'typing': 'typing 1.5s steps(3) infinite',
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        typing: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
