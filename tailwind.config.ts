import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: '#050505',
        north: {
          900: '#050505',
          800: '#062016',
          700: '#0B2A1E',
          600: '#0F3527',
        },
        milk: '#F4F0E8',
        sand: '#D8CDBB',
        washed: '#8E948C',
        frost: '#A7C8D8',
        midnight: '#101D2E',
        lime: '#B8D9A0',
      },
      fontFamily: {
        sans: ['Inter', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.05em',
        tag: '0.22em',
        wide2: '0.32em',
      },
      maxWidth: {
        container: '88rem',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      backgroundImage: {
        'spotlight': 'radial-gradient(ellipse 60% 50% at 50% 0%, rgba(184,217,160,0.10), transparent 70%)',
        'north-fade': 'linear-gradient(180deg, #050505 0%, #062016 55%, #050505 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'scroll-cue': {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.2' },
          '50%': { transform: 'translateY(8px)', opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'pulse-dot': {
          '0%': { boxShadow: '0 0 0 0 rgba(184,217,160,0.5)' },
          '70%': { boxShadow: '0 0 0 14px rgba(184,217,160,0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(184,217,160,0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both',
        'scroll-cue': 'scroll-cue 1.8s ease-in-out infinite',
        marquee: 'marquee 40s linear infinite',
        'pulse-dot': 'pulse-dot 2.4s ease-out infinite',
        shimmer: 'shimmer 2s infinite',
      },
    },
  },
  plugins: [],
};

export default config;
