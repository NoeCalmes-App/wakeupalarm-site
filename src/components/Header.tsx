import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import icone from '../assets/image/icone.webp';

interface HeaderProps {
  lang: 'en' | 'fr';
  setLang: (lang: 'en' | 'fr') => void;
}

// L'en-tête : l'icône de l'application, son nom écrit comme dans l'app (« Alarme » en bleu), les trois liens, la langue.
export default function Header({ lang, setLang }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const links = lang === 'fr'
    ? [{ label: 'Confidentialité', path: '/privacy' }, { label: 'Conditions', path: '/terms' }, { label: 'Support', path: '/support' }]
    : [{ label: 'Privacy', path: '/privacy' }, { label: 'Terms', path: '/terms' }, { label: 'Support', path: '/support' }];

  const Langue = ({ large = false }: { large?: boolean }) => (
    <div className={`flex rounded-full bg-white/5 p-1 ring-1 ring-white/10 ${large ? 'w-full' : ''}`} role="group" aria-label={lang === 'fr' ? 'Langue' : 'Language'}>
      {(['fr', 'en'] as const).map((l) => (
        <button
          key={l}
          onClick={() => { setLang(l); setMenuOpen(false); }}
          aria-pressed={lang === l}
          className={`${large ? 'flex-1 py-2.5' : 'px-3 py-1'} rounded-full text-sm font-medium transition-colors ${lang === l ? 'bg-wake-bleu text-white' : 'text-onboarding-subtitle hover:text-white'}`}
        >
          {l === 'fr' ? 'FR' : 'EN'}
        </button>
      ))}
    </div>
  );

  return (
    <header className="bg-wake-nuit/85 backdrop-blur-md sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={icone} alt="" width={44} height={44} className="w-11 h-11 rounded-[0.7rem] ring-1 ring-white/15 shadow-[0_6px_18px_rgba(3,102,255,.45)]" />
          <span className="font-titre text-2xl font-semibold text-white">WakeUp <span className="text-wake-bleu">{lang === 'fr' ? 'Alarme' : 'Alarm'}</span></span>
        </Link>

        <div className="hidden md:flex items-center gap-6">
          {links.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`${location.pathname === link.path ? 'text-white' : 'text-onboarding-subtitle hover:text-white'} transition-colors font-medium`}
            >
              {link.label}
            </Link>
          ))}
          <Langue />
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-white" aria-label="Menu">
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-wake-nuit-2 border-b border-white/10">
          <div className="px-6 py-4 flex flex-col gap-2">
            {links.map(link => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMenuOpen(false)}
                className={`px-4 py-3 rounded-lg font-medium ${location.pathname === link.path ? 'text-white bg-white/10' : 'text-onboarding-subtitle'}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2"><Langue large /></div>
          </div>
        </div>
      )}
    </header>
  );
}
