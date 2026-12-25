// Les deux boutons des boutiques, les mêmes partout sur la page.
// Les liens sont ceux de l'application : ne pas les changer sans vérifier les fiches.

const APP_STORE = 'https://apps.apple.com/fr/app/wakeup-alarme/id6756490584';
const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.noecalmes.wakeupalarm&hl=fr';

const Pomme = () => (
  <svg className="w-7 h-7 sm:w-9 sm:h-9 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
  </svg>
);

const Play = () => (
  <svg className="w-6 h-6 sm:w-8 sm:h-8 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
  </svg>
);

interface Props {
  lang: 'en' | 'fr';
  centre?: boolean;
  // sur un fond bleu, le bouton App Store passe en bleu nuit pour rester lisible
  surBleu?: boolean;
}

export default function Boutiques({ lang, centre = false, surBleu = false }: Props) {
  const t = lang === 'fr'
    ? { a1: 'Télécharger sur', a2: "l'App Store", g1: 'Disponible sur', g2: 'Google Play' }
    : { a1: 'Download on the', a2: 'App Store', g1: 'Get it on', g2: 'Google Play' };
  const base = 'flex items-center gap-2 min-[400px]:gap-3 rounded-2xl px-3 min-[400px]:px-4 sm:px-6 py-3 sm:py-4 text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white';
  return (
    <div className={`flex flex-nowrap gap-2.5 sm:gap-3 justify-center ${centre ? '' : 'lg:justify-start'}`}>
      <a href={APP_STORE} target="_blank" rel="noopener noreferrer" className={`${base} text-white ${surBleu ? 'bg-wake-nuit shadow-[0_18px_40px_-18px_rgba(0,0,0,.8)]' : 'bg-wake-bleu shadow-[0_18px_40px_-14px_rgba(3,102,255,.75)]'}`}>
        <Pomme />
        <span className="leading-tight">
          <span className="block text-[0.7rem] sm:text-[0.82rem] opacity-85 whitespace-nowrap">{t.a1}</span>
          <span className="block font-titre font-medium text-[1.02rem] min-[400px]:text-lg sm:text-[1.35rem] whitespace-nowrap">{t.a2}</span>
        </span>
      </a>
      <a href={GOOGLE_PLAY} target="_blank" rel="noopener noreferrer" className={`${base} bg-white text-wake-nuit shadow-[0_18px_40px_-18px_rgba(0,0,0,.8)]`}>
        <Play />
        <span className="leading-tight">
          <span className="block text-[0.7rem] sm:text-[0.82rem] text-slate-500 whitespace-nowrap">{t.g1}</span>
          <span className="block font-titre font-medium text-[1.02rem] min-[400px]:text-lg sm:text-[1.35rem] whitespace-nowrap">{t.g2}</span>
        </span>
      </a>
    </div>
  );
}
