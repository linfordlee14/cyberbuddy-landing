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
        'cyberbuddy-blue': '#0066FF',
        'cyberbuddy-dark-blue': '#0033CC',
        'success-green': '#00C853',
        'warning-orange': '#FF6F00',
        'alert-red': '#D32F2F',
      },
    },
  },
  plugins: [],
}
