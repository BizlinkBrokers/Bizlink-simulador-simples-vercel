/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bizblue: '#1e3a8a',
        bizgold: '#f59e0b'
      }
    }
  },
  plugins: []
}