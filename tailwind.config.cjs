module.exports = {
  content: [
    "./index.html",
    "./src/*/.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'eco-primary': '#2D6A4F',
        'eco-secondary': '#40916C',
        'eco-light': '#D8F3DC',
        'eco-dark': '#1B4332',
      }
    },
  },
  plugins: [],
}