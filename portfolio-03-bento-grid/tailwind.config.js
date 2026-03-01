/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'bento-bg': '#fafafa',
        'bento-dark': '#0a0a0a',
        'bento-card': '#ffffff',
        'bento-card-dark': '#1a1a1a',
        'bento-accent': '#0066ff',
        'bento-purple': '#8b5cf6',
        'bento-pink': '#ec4899',
        'bento-orange': '#f97316',
        'bento-green': '#22c55e',
        'bento-cyan': '#06b6d4',
      },
      fontFamily: {
        'display': ['SF Pro Display', 'Inter', 'sans-serif'],
        'body': ['SF Pro Text', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'bento': '0 2px 8px rgba(0, 0, 0, 0.04), 0 8px 32px rgba(0, 0, 0, 0.08)',
        'bento-hover': '0 4px 16px rgba(0, 0, 0, 0.08), 0 12px 48px rgba(0, 0, 0, 0.12)',
        'bento-dark': '0 2px 8px rgba(0, 0, 0, 0.2), 0 8px 32px rgba(0, 0, 0, 0.4)',
      },
      animation: {
        'gradient': 'gradient 8s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'shine': 'shine 3s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shine: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
