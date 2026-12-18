/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#EEF2F8',
          100: '#D8E1EF',
          200: '#B0C2DD',
          300: '#7C96C2',
          400: '#4A669B',
          500: '#26426F',
          600: '#132E54',
          700: '#0B2344',
          800: '#071B3A',
          900: '#05132A',
          950: '#030C1B',
        },
        gold: {
          50: '#FBF7EA',
          100: '#F6EDD1',
          200: '#EBDA9F',
          300: '#E0C46C',
          400: '#D9B44D',
          500: '#D4AF37',
          600: '#B89428',
          700: '#977720',
          800: '#7C5F1C',
          900: '#5F4819',
        },
        mist: {
          50: '#FFFFFF',
          100: '#F4F6F9',
          200: '#E8ECF2',
          300: '#D6DDE8',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(7,27,58,0.08), 0 8px 24px rgba(7,27,58,0.06)',
        'card-hover': '0 4px 12px rgba(7,27,58,0.10), 0 16px 40px rgba(7,27,58,0.12)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out both',
        'fade-in': 'fadeIn 0.4s ease-out both',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
