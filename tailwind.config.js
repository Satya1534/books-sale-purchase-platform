/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Noto Sans JP', 'sans-serif'],
        serif: ['Noto Serif JP', 'serif'],
        display: ['Playfair Display', 'serif'],
      },
      colors: {
        ink: {
          50: '#f7f6f2',
          100: '#eeebe2',
          200: '#ddd6c4',
          300: '#c8bba0',
          400: '#b09a7a',
          500: '#9a7f60',
          600: '#8a6e52',
          700: '#725a45',
          800: '#5e4a3b',
          900: '#4e3d32',
          950: '#2a1f18',
        },
        paper: '#faf8f4',
        cream: '#f4f0e8',
        accent: '#c0392b',
        gold: '#b8860b',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease forwards',
        'slide-up': 'slideUp 0.5s ease forwards',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
