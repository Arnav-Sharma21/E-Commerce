/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FAFAF7',
        'cream-100': '#F2EFE8',
        'cream-200': '#E8E3D9',
        ink: '#18181B',
        'ink-600': '#3F3F46',
        'ink-400': '#71717A',
        'ink-300': '#A1A1AA',
        'ink-100': '#E4E4E7',
        amber: '#C4883A',
        'amber-100': '#F0D9B5',
        'amber-50': '#FBF4E8',
        warm: '#E4E4DE',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        sans: ['Syne', 'sans-serif'],
      },
      animation: {
        shimmer: 'shimmer 1.8s infinite linear',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-700px 0' },
          '100%': { backgroundPosition: '700px 0' },
        },
      },
    },
  },
  plugins: [],
}