/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'onboarding': {
          'background': '#151825',
          'background-secondary': '#343A4E',
          'title': '#FAFCFD',
          'subtitle': '#C6C9D2',
          'button-bg': '#0366FF',
          'button-text': '#FAFCFD',
          'icon': '#FAFCFD',
          'border': '#5E6266',
          'card': '#27283E',
        },
        // Les couleurs de l'application, pour la page d'accueil
        'wake': { 'bleu': '#0366FF', 'bleu-clair': '#6AA5FF', 'vert': '#3FAE52', 'nuit': '#151825', 'nuit-2': '#1C2033', 'carte': '#27283E' }
      },
      fontFamily: { titre: ['Poppins', 'system-ui', 'sans-serif'] },
      keyframes: {
        flotte: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        monte: { '0%': { transform: 'translateY(40px)', opacity: '0' }, '100%': { transform: 'translateY(0)', opacity: '1' } },
        sonne: { '0%,100%': { transform: 'rotate(0)' }, '20%': { transform: 'rotate(-14deg)' }, '40%': { transform: 'rotate(12deg)' }, '60%': { transform: 'rotate(-8deg)' }, '80%': { transform: 'rotate(6deg)' } },
        refus: { '0%,100%': { transform: 'translateX(0)' }, '25%': { transform: 'translateX(-8px)' }, '75%': { transform: 'translateX(8px)' } },
        aube: { '0%,100%': { opacity: '.75', transform: 'scale(1)' }, '50%': { opacity: '1', transform: 'scale(1.04)' } },
      },
      animation: { flotte: 'flotte 6s ease-in-out infinite', monte: 'monte .9s cubic-bezier(.2,.8,.2,1) both', sonne: 'sonne .7s ease-in-out infinite', refus: 'refus .3s ease-in-out', aube: 'aube 5s ease-in-out infinite' },
      boxShadow: {
        'soft': '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -4px rgba(0, 0, 0, 0.05)',
        'soft-lg': '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
      }
    },
  },
  plugins: [],
};
