import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';

export default function PageImpressum() {
  useEffect(() => {
    document.title = 'Impressum | Sandra Hirsch';

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement('meta');
      robotsMeta.setAttribute('name', 'robots');
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute('content', 'index,follow');

    let canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical?.getAttribute('href') || null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://sandrahirsch.online/admin/impressum');

    window.scrollTo(0, 0);

    return () => {
      if (prevCanonical) {
        canonical?.setAttribute('href', prevCanonical);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 flex flex-col justify-between">
      {/* Kein Header auf Admin-Seiten */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex-1 w-full">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-700 hover:text-purple-900 transition-colors">
            ← Zurück zur Startseite
          </Link>
        </div>
        <p className="text-sm font-medium text-slate-500 mb-2">In Kooperation mit Sandra Hirsch</p>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight leading-snug">
          Impressum
        </h1>

        <div className="mt-6 text-base leading-relaxed text-slate-700">
          <p>
            Georg Martinka<br />
            Metatron Media House LLP<br />
            Registration No. LL01574<br />
            Horseshoe Way, 1103 – 11871<br />
            V7A 5H5 Richmond, Canada
          </p>
        </div>

        {/* Kontakt */}
        <section className="mt-8 border-t border-slate-200/80 pt-6">
          <h2 className="text-lg sm:text-xl font-serif font-semibold text-slate-900 tracking-tight mb-2">
            Kontakt
          </h2>
          <p className="text-base leading-relaxed text-slate-700">
            Telefon: <a href="tel:068120220103" className="text-purple-700 hover:text-purple-900 transition-colors">068120220103</a><br />
            E-Mail:{' '}
            <a
              href="mailto:support@me.jetzt"
              className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
            >
              support@me.jetzt
            </a>
          </p>
        </section>

        {/* Redaktionell verantwortlich */}
        <section className="mt-8 border-t border-slate-200/80 pt-6">
          <h2 className="text-lg sm:text-xl font-serif font-semibold text-slate-900 tracking-tight mb-2">
            Redaktionell verantwortlich
          </h2>
          <p className="text-base leading-relaxed text-slate-700">
            Georg Martinka
          </p>
        </section>

        {/* EU-Streitschlichtung */}
        <section className="mt-8 border-t border-slate-200/80 pt-6">
          <h2 className="text-lg sm:text-xl font-serif font-semibold text-slate-900 tracking-tight mb-2">
            EU-Streitschlichtung
          </h2>
          <p className="text-base leading-relaxed text-slate-700">
            Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
            <a
              href="https://ec.europa.eu/consumers/odr/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors break-all"
            >
              https://ec.europa.eu/consumers/odr/
            </a>
            .<br />
            Unsere E-Mail-Adresse finden Sie oben im Impressum.
          </p>
        </section>

        {/* Verbraucherstreitbeilegung/Universalschlichtungsstelle */}
        <section className="mt-8 border-t border-slate-200/80 pt-6">
          <h2 className="text-lg sm:text-xl font-serif font-semibold text-slate-900 tracking-tight mb-2">
            Verbraucherstreitbeilegung/Universalschlichtungsstelle
          </h2>
          <p className="text-base leading-relaxed text-slate-700">
            Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
          </p>
        </section>

        {/* Sonstiges */}
        <section className="mt-8 border-t border-slate-200/80 pt-6">
          <h2 className="text-lg sm:text-xl font-serif font-semibold text-slate-900 tracking-tight mb-4">
            Sonstiges:
          </h2>

          <div className="space-y-6 text-base leading-relaxed text-slate-700">
            <div>
              <p className="font-semibold text-slate-900">
                Du möchtest keinen Newsletter mehr erhalten,
              </p>
              <p className="mt-1">
                oder hast den Abmeldelink am Ende jeder Email nicht gefunden? Schade, dass du gehst – aber natürlich respektieren wir deine Entscheidung:
              </p>
              <p className="mt-2">
                <a
                  href="https://email.me.jetzt/unsubscribe/46"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors font-medium"
                >
                  Hier kannst du dich vom Newsletter abmelden.
                </a>
              </p>
            </div>

            <div>
              <p className="font-semibold text-slate-900">
                Du suchst deine Bestellung?
              </p>
              <p className="mt-1">
                Kein Problem – über diesen Link findest du deine Digistore24-Bestellungen, Rechnungen und Downloads ganz einfach:
              </p>
              <p className="mt-2">
                <a
                  href="https://www.digistore24.com/de/home/find-my-order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors font-medium"
                >
                  Bestellung aufrufen
                </a>
              </p>
            </div>

            <div>
              <p className="font-semibold text-slate-900">
                Du brauchst Hilfe oder hast eine Frage?
              </p>
              <p className="mt-1">
                Dann nutze gerne unser Support-Formular – wir sind für dich da und melden uns so schnell wie möglich zurück:
              </p>
              <p className="mt-2">
                <a
                  href="https://forms.clickup.com/42647640/f/18ng2r-6375/JTRTQM963VFZI3TPOG"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors font-medium"
                >
                  Supportformular ausfüllen
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer für Admin-Seiten: Nur Impressum und Datenschutz */}
      <Footer version="admin" isAdmin={true} />
    </div>
  );
}
