/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#0B0F19',
        surface: '#151A26',
        accent: '#4F8DFF',
      },
      boxShadow: {
        glow: '0 20px 80px rgba(79, 141, 255, 0.15)',
      },
    },
  },
  plugins: [],
}
