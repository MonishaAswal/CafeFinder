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
        coffee: {
          50: '#fdfdfc',
          100: '#faf7f2',
          200: '#f0e6d2',
          300: '#e2cca3',
          400: '#c8a274',
          500: '#a67c52',
          600: '#8c6239',
          700: '#6f4e37', // Classic coffee brown
          800: '#5c3e2b',
          900: '#402a1d',
          950: '#261910',
        },
        dark: {
          50: '#a0a0a0',
          100: '#707070',
          200: '#4a4a4a',
          300: '#303030',
          400: '#222222',
          500: '#1a1a1a',
          600: '#121212',
          700: '#0c0c0c',
          800: '#080808',
          900: '#040404',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
