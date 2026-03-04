/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        plum: {
          50:  '#F9F0F4',
          100: '#F0D6E3',
          200: '#E0ADCA',
          300: '#C978A3',
          400: '#A84876',
          500: '#8B2252',
          600: '#6D1A3F',
          700: '#5C1A3A',
          800: '#3E0E27',
          900: '#200714',
        },
        gold: {
          50:  '#FBF6E9',
          100: '#F5E9C3',
          200: '#EDD58A',
          300: '#E0C45A',
          400: '#C9A84C',
          500: '#B08C2E',
          600: '#8E6F22',
          700: '#6B521A',
          800: '#4A3812',
          900: '#291F0A',
        },
        cream: '#FBF8F3',
        ivory: '#F7F2EC',
        blush: {
          DEFAULT: '#F4D6E0',
          dark:    '#E8B5CA',
        },
        charcoal: '#1A1A2E',
      },
      fontFamily: {
        serif:  ['Playfair Display', 'Georgia', 'serif'],
        sans:   ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-luxury': 'linear-gradient(135deg, #5C1A3A 0%, #3E0E27 50%, #1A1A2E 100%)',
        'gradient-gold':   'linear-gradient(135deg, #C9A84C 0%, #E8D5A3 50%, #C9A84C 100%)',
        'gradient-blush':  'linear-gradient(135deg, #F4D6E0 0%, #FBF8F3 100%)',
      },
      boxShadow: {
        luxury: '0 20px 60px rgba(92, 26, 58, 0.15)',
        gold:   '0 4px 20px rgba(201, 168, 76, 0.3)',
        card:   '0 4px 30px rgba(26, 26, 46, 0.08)',
      },
      animation: {
        'fade-up':    'fadeUp 0.6s ease-out forwards',
        'fade-in':    'fadeIn 0.4s ease-out forwards',
        'shimmer':    'shimmer 2s linear infinite',
        'float':      'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
