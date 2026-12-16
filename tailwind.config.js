/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './reader.html', './thank-you.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#fff6ed',
          100: '#fff0e5',
          200: '#ffd5bd',
          300: '#ffb27e',
          400: '#fd9511',
          500: '#f75e1c',
          600: '#d94e13',
          700: '#c64c16',
          800: '#b74310',
          900: '#80512f',
        },
        ink: {
          DEFAULT: '#32373b',
          muted: '#637078',
        },
        line: '#e4e7e9',
        surface: '#f7f8fa',
        danger: '#dd2a2c',
      },
      fontFamily: {
        sans: ['"Segoe UI"', 'Arial', 'Helvetica', 'sans-serif'],
        reader: ['Arial', 'Helvetica', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
