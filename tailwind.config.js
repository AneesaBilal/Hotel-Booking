/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50:  '#f0f7ff',
          100: '#e0efff',
          200: '#b9ddff',
          300: '#7cc2ff',
          400: '#36a3ff',
          500: '#0c86ea',
          600: '#006ac8',
          700: '#0054a2',
          800: '#054986',
          900: '#0a3d6f',
          950: '#07274a'
        },
        gold: { 400: '#e0b973', 500: '#c9983d', 600: '#a77a1f' }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'serif']
      },
      boxShadow: {
        soft: '0 1px 2px rgba(16,24,40,.06), 0 1px 3px rgba(16,24,40,.1)'
      }
    }
  },
  plugins: []
};
