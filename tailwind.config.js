/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          light: '#fdf2f8', // fuchsia-50
          DEFAULT: '#ec4899', // pink-500
          dark: '#be185d', // pink-700
        },
        secondary: {
          light: '#fce7f3', // pink-100
          DEFAULT: '#db2777', // pink-600
          dark: '#9d174d', // pink-800
        },
        accent: {
          light: '#fff1f2', // rose-50
          DEFAULT: '#f43f5e', // rose-500
          dark: '#be123c', // rose-700
        }
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        }
      }
    },
  },
  plugins: [],
}
