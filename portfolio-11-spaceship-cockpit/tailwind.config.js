/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ship: {
          dark: '#0a0a0f',
          panel: '#151520',
          accent: '#1a1a2e',
          border: '#2a2a3e',
          glow: '#00ffff',
          glowAlt: '#ff00ff',
          warning: '#ff9500',
          danger: '#ff3b30',
          success: '#30d158',
          info: '#0a84ff',
          text: '#e0e0e0',
          muted: '#6e6e80',
        },
      },
      fontFamily: {
        mono: ['Orbitron', 'monospace'],
        display: ['Exo 2', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 20px rgba(0, 255, 255, 0.5)',
        glowAlt: '0 0 20px rgba(255, 0, 255, 0.5)',
        panel: 'inset 0 2px 4px rgba(0, 0, 0, 0.5), 0 1px 0 rgba(255, 255, 255, 0.05)',
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'scan-line': 'scanLine 3s linear infinite',
        'blink': 'blink 1s steps(1) infinite',
        'radar-sweep': 'radarSweep 3s linear infinite',
        'data-flow': 'dataFlow 2s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        scanLine: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        radarSweep: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        dataFlow: {
          '0%': { backgroundPosition: '0% 0%' },
          '100%': { backgroundPosition: '100% 100%' },
        },
      },
    },
  },
  plugins: [],
}
