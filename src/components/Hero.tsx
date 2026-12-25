import { useState } from 'react';
import { BellRing, BellOff, Check, Delete, RotateCcw } from 'lucide-react';
import Boutiques from './Boutiques';

interface HeroProps {
  lang: 'en' | 'fr';
}

// Le haut de la page EST le réveil : il est 06:55, il « sonne » (sans aucun son), et le téléphone au milieu
// se touche vraiment. Tant que le calcul n'est pas bon, la nuit reste. Réponse juste : le jour se lève.
// L'heure géante derrière le téléphone est du texte, pas une image.
export default function Hero({ lang }: HeroProps) {
  const t = lang === 'fr'
    ? {
        sonne: 'Le réveil sonne', eteint: 'Réveil éteint',
        titre1: "Le réveil qu'on ne peut pas éteindre", titre2: 'sans se lever.',
        texte: 'Pour couper la sonnerie, tu dois réussir une mission. Essaie sur le téléphone.',
        mission: 'Mission Math', consigne: 'Trouve le résultat', rate: 'Raté. Il sonne toujours.', gagne: 'Tu es debout.',
        encore: 'Recommencer', valider: 'Valider', effacer: 'Effacer',
      }
    : {
        sonne: 'The alarm is ringing', eteint: 'Alarm off',
        titre1: "The alarm you can't turn off", titre2: 'from your bed.',
        texte: 'To stop the ringing, you have to complete a mission. Try it on the phone.',
        mission: 'Math mission', consigne: 'Find the answer', rate: 'Nope. Still ringing.', gagne: "You're up.",
        encore: 'Try again', valider: 'Confirm', effacer: 'Delete',
      };

  const [calcul, setCalcul] = useState<[number, number]>([23, 19]);
  const [saisie, setSaisie] = useState('');
  const [etat, setEtat] = useState<'sonne' | 'rate' | 'gagne'>('sonne');
  const fini = etat === 'gagne';

  const taper = (c: string) => { if (!fini && saisie.length < 3) { setSaisie(saisie + c); setEtat('sonne'); } };
  const effacer = () => { if (!fini) { setSaisie(saisie.slice(0, -1)); setEtat('sonne'); } };
  const valider = () => {
    if (fini || saisie === '') return;
    if (Number(saisie) === calcul[0] + calcul[1]) setEtat('gagne');
    else { setEtat('rate'); setSaisie(''); }
  };
  const recommencer = () => {
    setCalcul([12 + Math.floor(Math.random() * 38), 11 + Math.floor(Math.random() * 29)]);
    setSaisie(''); setEtat('sonne');
  };

  const touche = 'h-12 sm:h-[3.25rem] rounded-xl bg-wake-nuit text-white font-titre font-medium text-lg transition-transform active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-wake-bleu-clair disabled:opacity-40';

  return (
    <section className="relative overflow-hidden bg-wake-nuit">
      {/* le jour qui se lève : invisible la nuit, il monte quand la mission est réussie */}
      <div className={`absolute inset-0 transition-opacity duration-[1400ms] ${fini ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
        <div className="absolute inset-0 bg-gradient-to-b from-wake-nuit via-[#0B2F7A] to-[#2F7BFF]" />
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-420px] w-[1100px] h-[1100px] rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.55),rgba(127,178,255,.35)_45%,transparent)]" />
        {/* le bas retourne à la nuit, pour rejoindre la suite de la page sans trait */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-wake-nuit to-transparent" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-6 pt-8 lg:pt-10 text-center">
        <p className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ring-1 transition-colors duration-700 ${fini ? 'bg-wake-vert/20 text-white ring-white/30' : 'bg-wake-bleu/15 text-wake-bleu-clair ring-wake-bleu/40'}`} role="status">
          {fini ? <BellOff size={16} /> : <BellRing size={16} className="animate-sonne origin-top" />}
          <span>{fini ? t.eteint : t.sonne}</span>
        </p>
        <h1 className="mt-5 font-titre font-semibold text-white tracking-tight leading-[1.08] text-[2.1rem] min-[400px]:text-[2.4rem] sm:text-5xl lg:text-[3.7rem] [text-wrap:balance]">
          {t.titre1} <span className={`transition-colors duration-700 ${fini ? 'text-white' : 'text-wake-bleu'}`}>{t.titre2}</span>
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg lg:text-xl leading-relaxed text-onboarding-subtitle [text-wrap:balance]">{t.texte}</p>
        <div className="mt-7">
          <Boutiques lang={lang} centre />
        </div>
      </div>

      {/* la scène : l'heure géante, et le téléphone devant */}
      <div className="relative z-10 mt-8 lg:mt-9 h-[540px] sm:h-[580px]">
        <p className={`absolute inset-x-0 top-0 lg:top-[-10px] text-center font-titre font-semibold leading-none tracking-tight tabular-nums select-none whitespace-nowrap text-[min(29vw,22rem)] transition-colors duration-[1400ms] ${fini ? 'text-white/90' : 'text-white/[.09]'}`} aria-hidden="true">
          {fini ? '06:56' : '06:55'}
        </p>
        {!fini && (
          <div className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] lg:w-[760px] lg:h-[760px]" aria-hidden="true">
            {/* une seule lueur bleue qui respire : la sonnerie */}
            <span className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(3,102,255,.5),rgba(3,102,255,.14)_58%,transparent)] animate-aube" />
          </div>
        )}

        {/* le téléphone : on le touche pour de vrai */}
        <div className="absolute left-1/2 top-[64px] sm:top-[76px] lg:top-[70px] -translate-x-1/2">
          <div className={`w-[292px] sm:w-[310px] rounded-[2.9rem] bg-black p-[10px] ring-1 ring-white/15 shadow-[0_50px_90px_-30px_rgba(0,0,0,.95)] lg:rotate-[5deg] ${etat === 'rate' ? 'animate-refus' : ''}`}>
            <div className="rounded-[2.3rem] bg-wake-carte px-5 pt-4 pb-12">
              <div className="mx-auto h-7 w-28 rounded-full bg-black" aria-hidden="true" />
              <p className="mt-5 text-center font-titre font-semibold text-white">{t.mission}</p>
              <p className={`text-center text-sm ${fini ? 'text-wake-vert' : etat === 'rate' ? 'text-red-300' : 'text-onboarding-subtitle'}`} role="status">
                {fini ? t.gagne : etat === 'rate' ? t.rate : t.consigne}
              </p>
              <p className="mt-5 text-center font-titre font-semibold text-white text-[2.9rem] leading-none tabular-nums">{calcul[0]} + {calcul[1]}</p>
              <div className={`mt-5 h-[3.25rem] rounded-xl grid place-items-center font-titre font-semibold text-2xl tabular-nums transition-colors ${fini ? 'bg-wake-vert text-white' : 'bg-wake-nuit text-white ring-1 ring-white/10'}`} aria-live="polite">
                {fini ? <span className="flex items-center gap-2">{calcul[0] + calcul[1]} <Check size={22} strokeWidth={3} /></span> : (saisie || <span className="text-white/25">?</span>)}
              </div>
              {fini ? (
                <button onClick={recommencer} className="mt-4 w-full h-[3.25rem] rounded-xl bg-white/10 text-white font-medium flex items-center justify-center gap-2 hover:bg-white/15 transition-colors">
                  <RotateCcw size={18} /> {t.encore}
                </button>
              ) : (
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((c) => (
                    <button key={c} onClick={() => taper(c)} className={touche}>{c}</button>
                  ))}
                  <button onClick={effacer} aria-label={t.effacer} className={`${touche} grid place-items-center`}><Delete size={20} /></button>
                  <button onClick={() => taper('0')} className={touche}>0</button>
                  <button onClick={valider} aria-label={t.valider} disabled={saisie === ''} className={`${touche} !bg-wake-bleu grid place-items-center`}><Check size={22} strokeWidth={3} /></button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* le bas du téléphone se fond dans la suite */}
      <div className={`absolute inset-x-0 bottom-0 h-28 z-20 pointer-events-none transition-opacity duration-[1400ms] bg-gradient-to-t from-wake-nuit to-transparent ${fini ? 'opacity-0' : 'opacity-100'}`} aria-hidden="true" />
    </section>
  );
}
