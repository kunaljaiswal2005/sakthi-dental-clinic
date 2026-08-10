/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  '#f0f4ff',
          100: '#e0eaff',
          200: '#c0d4ff',
          300: '#91b4ff',
          400: '#5a8bff',
          500: '#3366ff',
          600: '#1a47f5',
          700: '#1435e0',
          800: '#172cb5',
          900: '#192b8f',
        },
        rose: {
          50:  '#fff1f3',
          100: '#ffe4e8',
          200: '#ffcdd5',
          300: '#ffa3b2',
          400: '#ff6b86',
          500: '#f83b5c',
          600: '#e51a40',
          700: '#c11133',
          800: '#a11230',
          900: '#8a132e',
        },
        lavender: {
          50:  '#f5f3ff',
          100: '#ede8ff',
          200: '#ddd5ff',
          300: '#c3b5fd',
          400: '#a68afa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
        },
        cream: '#fdfcfb',
        softblue: '#eef2ff',
      },
      fontFamily: {
        display: ['Georgia', 'Cambria', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-in': 'slideIn 0.5s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
