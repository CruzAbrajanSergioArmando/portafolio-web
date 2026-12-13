/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'Fira Code', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#08090B',
          950: '#060708',
          900: '#0B0D10',
          800: '#101317',
          700: '#171B20',
          600: '#23282E',
        },
        paper: {
          DEFAULT: '#F3F0E8',
        },
        fog: '#9AA0A6',
        line: '#252A30',
        acid: {
          DEFAULT: '#D9FF57',
          dim: '#B7DB43',
        },
        ice: '#8FE3FF',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(26px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-scale': {
          '0%': { opacity: '0', transform: 'scale(0.94)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        'scroll-line': {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'top' },
          '45%': { transform: 'scaleY(1)', transformOrigin: 'top' },
          '55%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
      },
      animation: {
        rise: 'rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-scale': 'fade-scale 1.2s cubic-bezier(0.22, 1, 0.36, 1) both',
        'spin-slow': 'spin-slow 70s linear infinite',
        blink: 'blink 1.1s steps(1) infinite',
        'scroll-line': 'scroll-line 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
