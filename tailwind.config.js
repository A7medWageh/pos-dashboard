/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F0F4FE',
          100: '#DBE6FD',
          200: '#BDD2FC',
          300: '#90B6FA',
          400: '#6B98F5',
          500: '#4E54F7', // Active nav pill
          600: '#3361D8',
          700: '#254BB8',
          800: '#1E3A8A', // Primary button
          900: '#162A6B',
          950: '#0F1C45',
          cyan: '#00A3E0', // Logo 7 accent
        },
        dark: {
          bg: '#0F1225',
          surface: '#181B34',
          card: '#1F2347',
          cardHover: '#262B57',
          border: '#2C325E',
          muted: '#8F95B2',
          text: '#F1F3FB',
        },
      },
      spacing: {
        '1': '4px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '7': '28px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '14': '56px',
        '16': '64px',
        '18': '72px',
        '20': '80px',
        '22': '88px',
        '24': '96px',
      },
      fontSize: {
        'body': ['14px', { lineHeight: '20px' }],
        'title-3': ['16px', { lineHeight: '24px', fontWeight: '600' }],
        'title-2': ['24px', { lineHeight: '32px', fontWeight: '600' }],
        'title-1': ['28px', { lineHeight: '36px', fontWeight: '700' }],
        'headline': ['32px', { lineHeight: '40px', fontWeight: '700' }],
        'large-title': ['40px', { lineHeight: '48px', fontWeight: '700' }],
      },
      fontFamily: {
        sans: ['Cairo', 'IBM Plex Sans Arabic', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 8px -2px rgba(15, 23, 42, 0.05), 0 1px 4px -1px rgba(15, 23, 42, 0.03)',
        'modal': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        'dropdown': '0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -4px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
}

