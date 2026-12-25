import { Link } from 'react-router-dom';

interface FooterProps {
  lang: 'en' | 'fr';
}

export default function Footer({ lang }: FooterProps) {
  const content = {
    en: {
      privacy: 'Privacy',
      terms: 'Terms',
      support: 'Support',
      copyright: '© 2023 WakeUp Alarme. All rights reserved.',
      credit: 'App and website designed by Noé Calmes'
    },
    fr: {
      privacy: 'Confidentialité',
      terms: 'Conditions',
      support: 'Support',
      copyright: '© 2023 WakeUp Alarme. Tous droits réservés.',
      credit: 'Application et site conçus par Noé Calmes'
    }
  };

  const text = content[lang];

  return (
    <footer className="bg-wake-nuit text-onboarding-title py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <span className="font-titre text-3xl font-semibold text-white">WakeUp <span className="text-wake-bleu">{lang === 'fr' ? 'Alarme' : 'Alarm'}</span></span>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link to="/privacy" className="text-onboarding-subtitle hover:text-onboarding-title transition-colors">
              {text.privacy}
            </Link>
            <Link to="/terms" className="text-onboarding-subtitle hover:text-onboarding-title transition-colors">
              {text.terms}
            </Link>
            <Link to="/support" className="text-onboarding-subtitle hover:text-onboarding-title transition-colors">
              {text.support}
            </Link>
          </div>
        </div>
        <div className="mt-8 pt-8 text-center text-sm text-onboarding-subtitle">
          {text.copyright}
          <p className="mt-2">
            <a href="https://noecalmes.fr" target="_blank" rel="noopener" className="hover:text-onboarding-title hover:underline underline-offset-2 transition-colors">
              {text.credit}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
