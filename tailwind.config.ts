import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f2f7ff',
          100: '#e6efff',
          200: '#bfd4ff',
          300: '#99b9ff',
          400: '#4d84ff',
          500: '#0050ff',
          600: '#0048e6',
          700: '#003dbf',
          800: '#003199',
          900: '#00297d'
        }
      }
    }
  },
  plugins: [require('@tailwindcss/forms')]
};

export default config;
