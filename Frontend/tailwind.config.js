/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Jost', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: '#080808',
        ink2: '#121212',
        gold: '#C6A46B',
        cream: '#F5F1E8',
        muted: '#A5A5A5',
      },
    },
  },
  plugins: [],
};
