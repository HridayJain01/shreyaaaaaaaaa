/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // warm neutrals
        ivory: '#FBF5EE',
        cream: '#F3E6DA',
        sand: '#E8D6C3',
        // pinks
        blush: '#F2D5D8',
        rose: '#D9A0A8',
        dust: '#B87A85',
        // depth
        wine: '#6A2438',
        plum: '#3B1526',
        ink: '#2A1019',
        night: '#150A10',
        // accents
        lav: '#C4B4D9',
        gold: '#D9A85F',
        glow: '#F4D9A0',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        hand: ['Caveat', 'ui-rounded', 'cursive'],
      },
      letterSpacing: {
        widest2: '0.28em',
        widest3: '0.42em',
      },
      transitionTimingFunction: {
        expo: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        drift: {
          '0%,100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-18px,0)' },
        },
        twinkle: {
          '0%,100%': { opacity: '0.15' },
          '50%': { opacity: '0.75' },
        },
        breathe: {
          '0%,100%': { opacity: '0.45', transform: 'scale(1)' },
          '50%': { opacity: '0.75', transform: 'scale(1.06)' },
        },
        sheen: {
          '0%': { transform: 'translateX(-120%)' },
          '100%': { transform: 'translateX(220%)' },
        },
        rise: {
          '0%': { transform: 'translateY(0) scale(0.6)', opacity: '0' },
          '12%': { opacity: '0.9' },
          '100%': { transform: 'translateY(-90vh) scale(1)', opacity: '0' },
        },
      },
      animation: {
        drift: 'drift 9s ease-in-out infinite',
        twinkle: 'twinkle 5s ease-in-out infinite',
        breathe: 'breathe 7s ease-in-out infinite',
        sheen: 'sheen 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
