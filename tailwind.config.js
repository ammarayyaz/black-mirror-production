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
        studio: {
          bg: '#050505',
          elevated: '#0f0f11',
          surface: '#18181b',
          muted: '#71717a',
          line: 'rgba(255, 255, 255, 0.08)',
          'line-active': 'rgba(255, 255, 255, 0.16)',
        },
        canvas: {
          DEFAULT: '#000000',
          elevated: '#09090b', // zinc-950
        },
        surface: {
          subtle: '#121215',
          DEFAULT: '#18181b', // zinc-900
          elevated: '#27272a', // zinc-800
        },
        border: {
          DEFAULT: '#27272a', // zinc-800
          subtle: 'rgba(255, 255, 255, 0.08)',
          strong: 'rgba(255, 255, 255, 0.15)',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Syne', '"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
        widest: '0.15em',
        cinematic: '0.25em',
      },
      transitionTimingFunction: {
        cinema: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      transitionDuration: {
        carousel: '600ms',
      },
      animation: {
        'fade-in': 'fadeIn 300ms ease-out forwards',
        'slide-down': 'slideDown 250ms ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-8px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
