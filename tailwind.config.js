/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: '380px',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Playfair Display', 'serif'],
        sans: ['Inter', 'Manrope', 'system-ui', 'sans-serif'],
      },
      colors: {
        aurora: {
          pink: '#f472b6',
          magenta: '#ec4899',
          violet: '#8b5cf6',
          purple: '#a855f7',
          indigo: '#6366f1',
          emerald: '#10b981',
          teal: '#14b8a6',
          crimson: '#f43f5e',
          rose: '#fb7185',
          gold: '#f59e0b',
          amber: '#d97706',
        }
      }
    },
  },
  plugins: [],
}
