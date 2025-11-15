/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './src/**/*.html',
  ],
  theme: {
    extend: {
      colors: {
        // Add custom colors from Figma here
        primary: {
          50: '#f3e8ff',
          100: '#e9d5ff',
          200: '#d8b4fe',
          300: '#c084fc',
          400: '#a855f7',
          500: '#8A38F5', // Main purple from Figma
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
      },
      spacing: {
        // Add custom spacing from Figma here if needed
      },
      borderRadius: {
        // Add custom border radius values from Figma
        'card': '5px', // Used in SideMenuUserCard
      },
    },
  },
  plugins: [],
};

