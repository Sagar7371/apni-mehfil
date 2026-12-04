/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { colors: { ink: '#100e13', panel: '#19161e', plum: '#7b4d91', gold: '#e2b875', cream: '#f5eee5' }, fontFamily: { display: ['Georgia', 'serif'] } } },
  plugins: []
};