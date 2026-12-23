import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';

const SUPPORT_FORM_URL = 'https://forms.clickup.com/42647640/f/18ng2r-6375/JTRTQM963VFZI3TPOG';

export default function PageSupport() {
  useEffect(() => {
    document.title = 'Support | Sandra Hirsch';

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://sandrahirsch.online/support');
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 flex flex-col justify-between">
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex-1 w-full">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-700 hover:text-purple-900 transition-colors">
            ← Zurück zur Startseite
          </Link>
        </div>
        <p className="text-sm font-medium text-slate-500 mb-2">Sandra Hirsch</p>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight leading-snug">
          Support
        </h1>
        <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">
          <p>
            Du hast eine Frage zu deiner Bestellung, zum Seelenplan-Report oder zum Ablauf? Schreib uns über das Formular.
            Wir sehen uns dein Anliegen persönlich an und melden uns so schnell wie möglich.
          </p>
          <p>
            Alternativ erreichst du uns per E-Mail an{' '}
            <a href="mailto:support@me.jetzt" className="text-purple-700 hover:text-purple-900 underline underline-offset-2">
              support@me.jetzt
            </a>
            .
          </p>
        </div>

        <section className="mt-10">
          <h2 className="text-lg sm:text-xl font-serif font-semibold text-slate-900 tracking-tight mb-4">
            Supportformular
          </h2>
          <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <iframe
              src={SUPPORT_FORM_URL}
              title="Supportformular"
              className="w-full min-h-[720px] sm:min-h-[860px] border-0 bg-white"
              loading="lazy"
            />
          </div>
          <p className="mt-4 text-sm text-slate-600">
            Falls das Formular nicht angezeigt wird, öffne es direkt:{' '}
            <a
              href={SUPPORT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-700 hover:text-purple-900 underline underline-offset-2 break-all"
            >
              {SUPPORT_FORM_URL}
            </a>
          </p>
        </section>
      </main>
      <Footer version="support" />
    </div>
  );
}
