/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FF6B00',
          50: '#FFF4EC',
          100: '#FFE6D3',
          200: '#FFC9A1',
          300: '#FFA54B',
          400: '#FF8C28',
          500: '#FF6B00',
          600: '#D95A00',
          700: '#A84600',
        },
        accent: '#FFA54B',
        bg: '#FFFFFF',
        soft: '#F8F8F8',
        ink: '#111111',
        muted: '#666666',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        luxe: '0.18em',
        wider2: '0.28em',
      },
      fontSize: {
        '10xl': ['10rem', { lineHeight: '0.92', letterSpacing: '-0.03em' }],
        '11xl': ['13rem', { lineHeight: '0.9', letterSpacing: '-0.035em' }],
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.16, 1, 0.3, 1)',
        cinema: 'cubic-bezier(0.83, 0, 0.17, 1)',
      },
      boxShadow: {
        luxe: '0 30px 60px -20px rgba(17, 17, 17, 0.18)',
        glow: '0 0 0 1px rgba(255, 107, 0, 0.4), 0 20px 50px -20px rgba(255, 107, 0, 0.35)',
        glass: '0 20px 60px -20px rgba(17, 17, 17, 0.25)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        marquee: 'marquee 40s linear infinite',
        shimmer: 'shimmer 2.5s linear infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
