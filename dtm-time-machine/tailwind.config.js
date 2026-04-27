export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
      extend: {
        colors: {
          'dtm-red': '#E10600',
          'dtm-black': '#0A0A0A',
          'dtm-silver': '#C0C0C0',
        },
        fontFamily: {
          'racing': ['Rajdhani', 'sans-serif'],
        },
      },
    },
    plugins: [],
  }