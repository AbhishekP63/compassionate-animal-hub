/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf4f3',
          100: '#fce8e5',
          200: '#f9d5d0',
          300: '#f4b5ac',
          400: '#ec8979',
          500: '#e0604d',
          600: '#cc4435',
          700: '#ab3628',
          800: '#8e3024',
          900: '#762d24',
        },
        secondary: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        }
      },
      fontFamily: {
        heading: ['Fraunces', 'serif'],
        body: ['Karla', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
