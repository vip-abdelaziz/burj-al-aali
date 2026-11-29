/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: { sans: ['Cairo', 'Tajawal', 'system-ui', 'sans-serif'] },
      colors: {
        brand: { DEFAULT: '#C8102E', 600: '#C8102E', 500: '#DC2626', 700: '#A50D26', 50: '#FEF2F3', 100: '#FDE3E6' },
        navy: { DEFAULT: '#0F172A', 900: '#0F172A', 800: '#1E293B', 700: '#334155' },
      },
      keyframes: {
        'wa-pulse': { '0%': { transform: 'scale(1)', opacity: '0.6' }, '100%': { transform: 'scale(1.8)', opacity: '0' } },
        'fade-up': { '0%': { opacity: '0', transform: 'translateY(12px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
      },
      animation: { 'wa-pulse': 'wa-pulse 2s ease-out infinite', 'fade-up': 'fade-up .5s ease-out both' },
    },
  },
  plugins: [],
};
