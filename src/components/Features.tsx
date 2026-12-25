import { Calculator, Footprints, Vibrate, Check } from 'lucide-react';
import alarmes from '../assets/image/ecran-alarmes.webp';
import sonnerie from '../assets/image/ecran-sonnerie.webp';

interface FeaturesProps {
  lang: 'en' | 'fr';
}

// « Ton matin » : la page se lit comme une nuit qui finit. Trois heures, de haut en bas, le long d'un trait ;
// le fond passe de la nuit au bleu du matin. Les heures sont un récit (une vraie suite), pas des chiffres mesurés.
// Deux étapes montrent un vrai écran de l'application ; celle des missions les dessine (ce n'est pas un écran de l'app).
export default function Features({ lang }: FeaturesProps) {
  const t = lang === 'fr'
    ? {
        etapes: [
          { heure: '22:30', titre: 'Tu règles ton réveil.', texte: 'Une alarme par moment de la semaine. Chacune avec sa mission.', alt: "L'accueil de l'application : une alarme, ses jours, sa mission" },
          { heure: '06:55', titre: 'Il sonne. Avec ta sonnerie.', texte: 'Motivation, sport, rap ou réveil classique\u00a0: tu choisis ce qui te fait bouger.', alt: 'Le choix de la sonnerie du réveil, par catégorie' },
          { heure: '06:56', titre: 'Tu fais ta mission.', texte: "Calcul, pas, secousses ou QR code. Jusqu'à 3 missions d'affilée, 3 niveaux de difficulté." },
        ],
        missions: ['Calcul', 'Faire des pas', 'Secouer'], fait: 'Réussie', cours: 'En cours',
      }
    : {
        etapes: [
          { heure: '22:30', titre: 'You set your alarm.', texte: 'One alarm for each moment of the week. Each with its own mission.', alt: 'The app home: an alarm, its days, its mission' },
          { heure: '06:55', titre: 'It rings. With your sound.', texte: 'Motivation, sport, rap or a classic alarm: pick what gets you moving.', alt: 'Choosing the alarm sound, by category' },
          { heure: '06:56', titre: 'You do your mission.', texte: 'Math, steps, shaking or a QR code. Up to 3 missions in a row, 3 difficulty levels.' },
        ],
        missions: ['Math', 'Steps', 'Shake'], fait: 'Done', cours: 'In progress',
      };
  const icones = [Calculator, Footprints, Vibrate];

  const Telephone = ({ src, alt, h }: { src: string; alt: string; h: number }) => (
    <div className="relative mx-auto w-[240px] lg:w-[270px]">
      <span className="absolute -inset-10 rounded-full bg-wake-bleu/25 blur-3xl" aria-hidden="true" />
      <div className="relative h-[400px] lg:h-[450px] overflow-hidden rounded-t-[2.5rem] bg-black px-[9px] pt-[9px] ring-1 ring-white/15 [mask-image:linear-gradient(to_bottom,black_78%,transparent)]">
        <img src={src} alt={alt} width={660} height={h} loading="lazy" className="block w-full h-auto rounded-t-[1.95rem]" />
      </div>
    </div>
  );

  const Missions = () => (
    <ol className="relative mx-auto w-full max-w-[340px] flex flex-col gap-3">
      <span className="absolute -inset-10 rounded-full bg-wake-bleu/25 blur-3xl" aria-hidden="true" />
      {t.missions.map((m, i) => {
        const Icone = icones[i];
        const etat = i < 2 ? 'fait' : 'cours';
        return (
          <li key={m} className={`relative flex items-center gap-3 rounded-2xl px-4 py-3.5 ring-1 ${etat === 'cours' ? 'bg-wake-bleu ring-white/25 shadow-[0_18px_40px_-14px_rgba(3,102,255,.9)]' : 'bg-wake-carte ring-white/10'}`}>
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-white/10 text-white"><Icone size={22} /></span>
            <span className="flex-1 leading-tight text-left">
              <span className="block font-titre font-medium text-white">{m}</span>
              <span className={`block text-sm ${etat === 'fait' ? 'text-wake-vert' : 'text-white/80'}`}>{etat === 'fait' ? t.fait : t.cours}</span>
            </span>
            {etat === 'fait' && <span className="grid place-items-center w-7 h-7 rounded-full bg-wake-vert text-white"><Check size={16} strokeWidth={3} /></span>}
            {etat === 'cours' && <span className="w-3 h-3 rounded-full bg-white animate-pulse" />}
          </li>
        );
      })}
    </ol>
  );

  const visuels = [<Telephone key="a" src={alarmes} alt={t.etapes[0].alt ?? ''} h={1431} />, <Telephone key="s" src={sonnerie} alt={t.etapes[1].alt ?? ''} h={1268} />, <Missions key="m" />];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-wake-nuit via-[#101A3A] to-[#0B2F7A] px-5 sm:px-6 pt-10 pb-20 lg:pt-16 lg:pb-28">
      <div className="relative max-w-5xl mx-auto">
        {/* le trait du temps */}
        <span className="hidden lg:block absolute left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-white/5 via-white/25 to-white/60" aria-hidden="true" />
        <ol className="flex flex-col gap-16 lg:gap-24">
          {t.etapes.map((e, i) => (
            <li key={e.heure} className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-24 items-center">
              <span className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-wake-bleu ring-4 ring-wake-bleu/30" aria-hidden="true" />
              <div className={`text-center lg:text-left ${i % 2 ? 'lg:order-2' : ''}`}>
                <p className="font-titre font-semibold text-wake-bleu-clair text-6xl lg:text-7xl leading-none tabular-nums">{e.heure}</p>
                <h2 className="mt-4 font-titre font-semibold text-white text-3xl lg:text-4xl leading-tight [text-wrap:balance]">{e.titre}</h2>
                <p className="mt-3 text-lg text-onboarding-subtitle max-w-md mx-auto lg:mx-0 [text-wrap:balance]">{e.texte}</p>
              </div>
              <div className={i % 2 ? 'lg:order-1' : ''}>{visuels[i]}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
