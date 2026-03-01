/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'os-teal': '#008080',
        'os-silver': '#c0c0c0',
        'os-navy': '#000080',
        'os-white': '#ffffff',
        'os-black': '#000000',
        'os-gray': '#808080',
        'os-dark-gray': '#404040',
      },
      fontFamily: {
        'pixel': ['VT323', 'monospace'],
        'system': ['MS Sans Serif', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        'os-raised': 'inset -1px -1px #0a0a0a, inset 1px 1px #ffffff, inset -2px -2px #808080, inset 2px 2px #dfdfdf',
        'os-sunken': 'inset -1px -1px #ffffff, inset 1px 1px #0a0a0a, inset -2px -2px #dfdfdf, inset 2px 2px #808080',
        'os-window': '2px 2px 0 #000000',
      },
    },
  },
  plugins: [],
}
