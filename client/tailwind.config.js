/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#070B14',
        primary: {
          DEFAULT: '#7C3AED',
          light: '#8B5CF6',
          dark: '#6366F1'
        },
        surface: {
          DEFAULT: '#111827', // darker than slate-800
          light: '#1F2937'    // slate-800
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #7C3AED 0deg, #6366F1 180deg, #7C3AED 360deg)',
      },
      animation: {
        'glow-spin': 'spin 4s linear infinite',
      }
    },
  },
  plugins: [],
}
