import React from 'react';
import { Link } from 'react-router-dom';
import { useHeroTitleSplitTest } from './p202302soulplan/heroSplitTest';

interface FooterProps {
  version?: string;
  isAdmin?: boolean;
}

const Footer: React.FC<FooterProps> = ({ version }) => {
  const { variant: heroVariant, titleText: heroTitleText } = useHeroTitleSplitTest();
  const displayVersion = version || 'TestimHero';

  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8 border-t border-slate-800 text-sm">
      <div className="max-w-5xl mx-auto space-y-6 text-center">
        <p className="leading-relaxed">
          <strong className="text-white">Rechtlicher Hinweis:</strong> Ich, dieser Report bzw. ein eventuelles späteres Reading stellen KEINE medizinische Beratung dar. Ich bin kein Mediziner und behaupte auch nicht, einer zu sein. Alle angebotenen Produkte und Inhalte, hier oder auf unseren Webseiten, sind KEIN Ersatz für eine professionelle medizinische Beratung, Diagnose oder Behandlung. Die Informationen, die ich gebe, sind generell nicht als professionelle Beratung in Bereichen wie Medizin, Psychologie, Finanzen oder Recht zu verstehen. Du solltest sie also nicht als Grundlage für wichtige Entscheidungen nutzen. Wenn Kunden Erfahrungen teilen, kann natürlich nicht garantiert werden, dass es bei dir genauso sein wird. Seelenplan ist eine Handelsmarke von Holistic Healing College. Es werden von uns ausschließlich Angebote und/oder Dienstleistungen von offiziell zertifizierten Seelenplan Practitionern angeboten.
        </p>
        <p className="leading-relaxed">
          <strong className="text-white">Legal Disclaimer:</strong> I, this report, or any subsequent reading do NOT constitute medical advice. I am not a medical professional and do not claim to be one. All products and content offered here or on our websites are NOT a substitute for professional medical advice, diagnosis, or treatment.
        </p>
        <p className="leading-relaxed">
          Diese Seite ist nicht Teil der Facebook-Website oder der Meta Platforms, Inc. Außerdem wird diese Seite NICHT von Facebook in irgendeiner Weise unterstützt. FACEBOOK ist eine Marke von Meta Platforms, Inc.
        </p>

        <p>© {new Date().getFullYear()} Metatron Media House LLP</p>

        <p>
          <a
            href="https://me.jetzt/partner"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-white transition-colors"
          >
            Partnerprogramm für Affiliates
          </a>
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-4 border-t border-slate-800">
          <Link to="/admin/impressum" className="hover:text-white transition-colors">
            Impressum
          </Link>
          <span className="hidden sm:inline">|</span>
          <Link to="/admin/datenschutz" className="hover:text-white transition-colors">
            Datenschutz
          </Link>
          <span className="hidden sm:inline">|</span>
          <Link to="/admin/agb" className="hover:text-white transition-colors">
            AGB
          </Link>
          <span className="hidden sm:inline">|</span>
          <a
            href="https://www.digistore24.com/extern/cms/page/plain/legal/terms/1/de/32"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Digistore24 AGB
          </a>
          <span className="hidden sm:inline">|</span>
          <a
            href="https://www.digistore24.com/extern/cms/page/plain/legal/imprint/1/de"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Digistore24 Impressum
          </a>
          <span className="hidden sm:inline">|</span>
          <a
            href="https://www.digistore24.com/extern/cms/page/plain/legal/cancellation/1/de/32"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Digistore24 Widerrufsrecht
          </a>
          <span className="hidden sm:inline">|</span>
          <a
            href="https://www.digistore24.com/extern/cms/page/plain/legal/privacy/1/de"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Digistore24 Datenschutz
          </a>
        </div>
      </div>

      <div className="mt-8 text-slate-600 text-xs text-center flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        <span className="text-slate-500 font-mono text-xs text-center" id="footer-version">
          {displayVersion}
        </span>
        <span
          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-amber-400 font-mono text-[11px] shadow-sm select-none"
          title={`Aktiver Hero-Titel: "${heroTitleText}"`}
          id="footer-hero-variant"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
          Hero: {heroVariant}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
