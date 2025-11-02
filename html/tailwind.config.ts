import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
        display: ['"Manrope"', 'system-ui', 'sans-serif']
      },
      colors: {
        lagoon: {
          50: '#eff7f8',
          100: '#d9eef0',
          200: '#b4dfe1',
          300: '#8fcfd2',
          400: '#6bbcc3',
          500: '#4aa9b1',
          600: '#388490',
          700: '#2a616c',
          800: '#1b3f48',
          900: '#0c2026'
        },
        moss: {
          100: '#e2f1e6',
          200: '#c0e1ca',
          300: '#9dd1ad',
          400: '#7ac190',
          500: '#57b173',
          600: '#3f8a56',
          700: '#2b633c'
        },
        clay: {
          100: '#f3ede4',
          200: '#e6dccd',
          300: '#d8cbb6',
          400: '#cab99f',
          500: '#bca889'
        },
        sand: {
          50: '#f9f6f1',
          100: '#f3ece0',
          200: '#e7ddc7'
        }
      },
      backgroundImage: {
        'river-gradient': 'linear-gradient(135deg, rgba(79,183,189,0.35), rgba(122,193,144,0.25))'
      }
    }
  },
  plugins: []
};

export default config;
