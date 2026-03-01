/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'mag-black': '#0d0d0d',
        'mag-white': '#fafaf9',
        'mag-cream': '#f5f5dc',
        'mag-red': '#ff3333',
        'mag-gold': '#c9a227',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'sans': ['Helvetica Neue', 'Arial', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      fontSize: {
        'giant': ['clamp(4rem, 15vw, 12rem)', { lineHeight: '0.9' }],
        'huge': ['clamp(3rem, 10vw, 8rem)', { lineHeight: '1' }],
        'display': ['clamp(2rem, 5vw, 4rem)', { lineHeight: '1.1' }],
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-reverse': 'marquee-reverse 30s linear infinite',
        'reveal': 'reveal 1s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        reveal: {
          '0%': { clipPath: 'inset(0 100% 0 0)' },
          '100%': { clipPath: 'inset(0 0 0 0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
