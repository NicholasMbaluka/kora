/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'kora-black': '#000000',
        'kora-charcoal': '#1a1a1a',
        'kora-gray': '#2d2d2d',
        'kora-silver': '#888888',
        'kora-gold': '#d4af37',
      },
      fontFamily: {
        'luxury': ['Bebas Neue', 'Helvetica Neue', 'sans-serif'],
        'elegant': ['Futura', 'Trebuchet MS', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
