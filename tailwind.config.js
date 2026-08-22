/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { colors: { forge: { 50: '#f5f1ff', 100: '#ede7ff', 300: '#b9a9f6', 400: '#8a70ee', 500: '#6436d7', 600: '#5527c9', 700: '#4218a8' } } } },
  plugins: []
}
