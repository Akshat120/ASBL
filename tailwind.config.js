/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a', // Deep slate/navy (Luxury dark)
        secondary: '#c5a059', // Muted Gold/Bronze
        accent: '#f4f4f5', // Very light gray/white for backgrounds
        dark: '#1a1a1a',
        light: '#fafafa',
      },
      fontFamily: {
        sans: ['Lato', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      letterSpacing: {
        widest: '.25em',
      }
    },
  },
  plugins: [],
}
