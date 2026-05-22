/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Superficie oscura cálida
        surface: {
          50:  '#f9f8f6',
          100: '#e8e6e1',
          200: '#d0cdc5',
          300: '#9e9a8f',
          400: '#6e6a5e',
          500: '#4e4a40',
          600: '#3a362e',
          700: '#26231c',
          800: '#1a1714',
          850: '#141210',
          900: '#0d0c0a',
          950: '#080706',
        },
        // Mantener metal por compatibilidad — ahora es la escala surface
        metal: {
          50:  '#f9f8f6',
          100: '#e8e6e1',
          200: '#d0cdc5',
          300: '#9e9a8f',
          400: '#6e6a5e',
          500: '#4e4a40',
          600: '#3a362e',
          700: '#26231c',
          800: '#1a1714',
          850: '#141210',
          900: '#0d0c0a',
          950: '#080706',
        },
        primary: '#ffffff',
        secondary: '#9e9a8f',
        accent:         '#14b8a6',
        'accent-hover': '#2dd4bf',
        'accent-dark':  '#0f766e',
        'accent-glow':  'rgba(20, 184, 166, 0.3)',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in':    'fadeIn 0.6s ease-out',
        'slide-up':   'slideUp 0.6s ease-out',
        'float':      'float 3s ease-in-out infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn:  { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(30px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        float:   { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
    },
  },
  plugins: [],
}
