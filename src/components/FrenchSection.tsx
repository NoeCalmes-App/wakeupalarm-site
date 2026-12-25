import Boutiques from './Boutiques';

interface Props {
  lang: 'en' | 'fr';
}

// La fin de la page : le jour se lève. Un soleil bleu monte derrière l'horizon, les deux boutiques au-dessus.
export default function FrenchSection({ lang }: Props) {
  const t = lang === 'fr'
    ? { titre: 'Demain, tu te lèves.', texte: "Règle ton réveil ce soir. La mission s'occupe du reste." }
    : { titre: 'Tomorrow, you get up.', texte: 'Set your alarm tonight. The mission takes care of the rest.' };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0B2F7A] to-[#1E5FE0] px-5 sm:px-6 pt-10 lg:pt-16">
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <p className="font-titre font-semibold text-white/70 text-6xl lg:text-7xl leading-none tabular-nums" aria-hidden="true">07:00</p>
        <h2 className="mt-4 font-titre font-semibold text-white tracking-tight text-[2.6rem] leading-tight md:text-7xl [text-wrap:balance]">{t.titre}</h2>
        <p className="mt-5 text-lg md:text-xl text-white/85 [text-wrap:balance]">{t.texte}</p>
        <div className="mt-9">
          <Boutiques lang={lang} centre surBleu />
        </div>
      </div>

      <div className="relative mx-auto mt-14 h-[200px] md:h-[280px] max-w-5xl" aria-hidden="true">
        {/* la lueur, puis le soleil */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-240px] md:bottom-[-330px] w-[640px] h-[640px] md:w-[900px] md:h-[900px]">
          <span className="block w-full h-full rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,.6),rgba(255,255,255,.18)_55%,transparent)] animate-aube" />
        </div>
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-150px] md:bottom-[-210px] w-[300px] h-[300px] md:w-[420px] md:h-[420px] rounded-full bg-gradient-to-b from-white to-[#CFE2FF] shadow-[0_0_140px_rgba(255,255,255,.75)]" />
      </div>
      {/* l'horizon */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/15" aria-hidden="true" />
    </section>
  );
}
