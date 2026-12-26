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
        night: {
          DEFAULT: 'rgb(var(--c-night-900) / <alpha-value>)',
          950: 'rgb(var(--c-night-950) / <alpha-value>)',
          900: 'rgb(var(--c-night-900) / <alpha-value>)',
          850: 'rgb(var(--c-night-850) / <alpha-value>)',
          800: 'rgb(var(--c-night-800) / <alpha-value>)',
          700: 'rgb(var(--c-night-700) / <alpha-value>)',
          600: 'rgb(var(--c-night-600) / <alpha-value>)',
        },
        paper: 'rgb(var(--c-paper) / <alpha-value>)',
        mist: 'rgb(var(--c-mist) / <alpha-value>)',
        faint: 'rgb(var(--c-faint) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
        white: 'rgb(var(--c-white) / <alpha-value>)',
        grape: {
          DEFAULT: '#7C5CFF',
          light: '#A78BFA',
          dark: '#5B3DF0',
        },
        aqua: '#2DD4FF',
        mint: '#3FE0C5',
        sun: '#FFC857',
      },
      // Acentos usados como texto: en claro pasan a tonos oscuros (contraste AA).
      // Fondos, bordes y degradados conservan los colores de marca.
      textColor: {
        aqua: 'rgb(var(--c-aqua-ink) / <alpha-value>)',
        mint: 'rgb(var(--c-mint-ink) / <alpha-value>)',
        sun: 'rgb(var(--c-sun-ink) / <alpha-value>)',
        'grape-light': 'rgb(var(--c-grape-ink) / <alpha-value>)',
      },
      boxShadow: {
        glow: '0 12px 48px -12px rgba(124, 92, 255, 0.55)',
        'glow-aqua': '0 12px 48px -12px rgba(45, 212, 255, 0.45)',
        card: '0 24px 60px -24px rgba(0, 0, 0, 0.65)',
        soft: '0 8px 32px -12px rgba(0, 0, 0, 0.5)',
      },
      keyframes: {
        rise: {
          '0%': {
            opacity: '0',
            transform: 'translateY(28px) skewX(-4deg) scale(0.98)',
          },
          '100%': { opacity: '1', transform: 'translateY(0) skewX(0deg) scale(1)' },
        },
        'fade-scale': {
          '0%': {
            opacity: '0',
            transform: 'scale(0.96, 0.9) translateY(12px) skewX(-3deg)',
          },
          '100%': {
            opacity: '1',
            transform: 'scale(1, 1) translateY(0) skewX(0deg)',
          },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        blob: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(32px, -24px) scale(1.08)' },
          '66%': { transform: 'translate(-24px, 16px) scale(0.94)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
        blink: {
          '0%, 49%': { opacity: '1' },
          '50%, 100%': { opacity: '0' },
        },
        'gradient-pan': {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        'scroll-line': {
          '0%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
          '45%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '55%': { transform: 'scaleY(1)', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(0)', transformOrigin: 'bottom' },
        },
      },
      animation: {
        rise: 'rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fade-scale': 'fade-scale 1.1s cubic-bezier(0.22, 1, 0.36, 1) both',
        float: 'float 6s ease-in-out infinite',
        blob: 'blob 16s ease-in-out infinite',
        'spin-slow': 'spin-slow 70s linear infinite',
        blink: 'blink 1.1s steps(1) infinite',
        'gradient-pan': 'gradient-pan 9s ease-in-out infinite',
        'scroll-line': 'scroll-line 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
