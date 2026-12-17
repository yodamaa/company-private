/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF8F4',
        charcoal: '#18181A',
        construction: '#00376B',
        ice: '#EBF2FA',
        terracotta: '#C84B31',
        gridmajor: '#B8C6D9',
        gridminor: '#DDE4EE',
        'surface-low': '#F4F1EA',
        'surface-mid': '#ECE8DF',
        success: '#1B6B46',
      },
      fontFamily: {
        serif: ['"Crimson Pro"', 'serif'],
        sans: ['"PT Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
