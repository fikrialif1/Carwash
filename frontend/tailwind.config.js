/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#FF8C00',
        secondary: '#1e3a8a',
        dark: '#0f172a',
      },
    },
  },
  plugins: [],
};
