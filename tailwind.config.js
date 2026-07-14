/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        themeColor: 'white',
        backgroundDark: '#ADCDD4',// '#c5dced',
        backgroundLight: '#ECE9E0',
        ground: '#ccbaa9',
        asphalt: '#655E58',
        roadSignGreen: '#22704C',
        scrollSignGreen: '#103126',
        orange: '#FF9738',
        textPrimary: '#6A4D35',
      }
    },
  },
  plugins: [],
}

