/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E3A5F',
        secondary: '#2C5282',
        accent: {
          DEFAULT: '#D4AF37',
          hover: '#C19B2F',
        },
        background: '#FDFBF7',
        surface: '#F5F1E8',
        text: {
          DEFAULT: '#1A202C',
          muted: '#718096',
        },
        border: '#E2DDD1',
        success: '#38A169',
      },
      fontFamily: {
        playfair: ['Playfair Display', 'serif'],
        cairo: ['Cairo', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        'xl': '0.75rem',
      },
      boxShadow: {
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      },
    },
  },
  plugins: [],
}
