import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';

const DIGISTORE_SIGNUP = 'https://www.digistore24.com/signup/462664/';
const DIGISTORE_JOIN = 'https://www.digistore24.com/join';
const DIGISTORE_CONTENT_TEMPLATE = 'https://www.digistore24.com/content/510260/32444/AFFILIATE/partnerprogramm';
const DIGISTORE_CALCULATOR = 'https://help.digistore24.com/hc/de/articles/23945316161809-Steuer-und-Provisionsrechner';
const WHATSAPP_URL = 'https://api.whatsapp.com/send/?phone=4368120220103';

function promoLinkFor(affiliateId: string): string {
  const clean = affiliateId.trim();
  if (!clean) return DIGISTORE_CONTENT_TEMPLATE.replace('/AFFILIATE/', '/');
  return `https://www.digistore24.com/content/510260/32444/${encodeURIComponent(clean)}/partnerprogramm`;
}

export default function PagePartner() {
  const [affiliateId, setAffiliateId] = useState('');
  const promoLink = useMemo(() => promoLinkFor(affiliateId), [affiliateId]);

  useEffect(() => {
    document.title = 'Partnerprogramm | Sandra Hirsch';

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', 'https://sandrahirsch.online/partner');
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
        <p className="text-sm font-medium text-slate-500 mb-2">Metatron Media House LLP</p>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight leading-snug">
          1300€ Affiliate-Provision, Lifetime. Das ME Partnerprogramm
        </h1>

        <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-700">
          <p>Herzlich willkommen beim ME Partnerprogramm!</p>
          <p>
            Es freut mich sehr, dass du dabei bist. Unser Motto ist „Einmal bewerben – dauerhaft verdienen“.
          </p>
          <p>
            Unser Programm hebt sich vor allem durch die überdurchschnittlich hohe Entlohnung am Frontend hervor.
            Nachhaltige Beziehungen liegen uns am Herzen, deshalb sichern wir dir eine Lifetime-Provision auf alle Produkte im Backend zu.
          </p>
          <p>
            Diese Besonderheit macht unser Programm einzigartig und spiegelt unser Engagement für langfristiges Wachstum und gegenseitigen Erfolg wider.
          </p>
          <p className="font-medium text-slate-900">Georg Martinka</p>
        </div>

        <section className="mt-10 border-t border-slate-200/80 pt-6 space-y-3">
          <h2 className="text-lg sm:text-xl font-serif font-semibold text-slate-900 tracking-tight">
            ME Soul Plan Report
          </h2>
          <p className="text-base leading-relaxed text-slate-700">
            Typ: Initialprodukt (wenn deine Leads später Kernprodukte kaufen, wirst du auch entlohnt).
          </p>
          <p className="text-base leading-relaxed text-slate-700">
            Provision: 60% / ca. 13€ netto, plus Lifetime-Provision auf Kernprodukte, die im Funnel beworben werden.
          </p>
          <p className="text-base leading-relaxed text-slate-700">
            Der Seelenplan-Report wird manuell von Sandra Hirsch anhand des Geburtsnamens erstellt und als PDF zugeschickt.
            Laut Digistore24 Steuer- und Provisionsrechner:{' '}
            <a href={DIGISTORE_CALCULATOR} target="_blank" rel="noopener noreferrer" className="text-purple-700 hover:text-purple-900 underline underline-offset-2 break-all">
              {DIGISTORE_CALCULATOR}
            </a>
          </p>
        </section>

        <section className="mt-10 border-t border-slate-200/80 pt-6 space-y-3">
          <h2 className="text-lg sm:text-xl font-serif font-semibold text-slate-900 tracking-tight">
            Mit Bewerbung vom Soul Plan Report Geld verdienen
          </h2>
          <p className="text-base leading-relaxed text-slate-700">Nach diesen 3 einfachen Schritten:</p>
          <ol className="list-decimal pl-5 space-y-2 text-base leading-relaxed text-slate-700">
            <li>
              Erstelle ein kostenloses Digistore24-Konto:{' '}
              <a href={DIGISTORE_JOIN} target="_blank" rel="noopener noreferrer" className="text-purple-700 hover:text-purple-900 underline underline-offset-2">
                {DIGISTORE_JOIN}
              </a>
            </li>
            <li>Gib unterhalb deine Digistore24-Id in die Box ein.</li>
            <li>Kopiere den Promolink und teile ihn, zum Beispiel auf Social Media oder per E-Mail.</li>
          </ol>
          <p>
            <a
              href={DIGISTORE_SIGNUP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl px-6 py-3 font-bold bg-[#fdd13b] text-slate-900 hover:bg-[#fbd652] transition-colors"
            >
              Jetzt anmelden
            </a>
          </p>
        </section>

        <section className="mt-10 border-t border-slate-200/80 pt-6 space-y-4">
          <h2 className="text-lg sm:text-xl font-serif font-semibold text-slate-900 tracking-tight">
            Affiliate-Link-Generator
          </h2>
          <label className="block text-sm font-medium text-slate-700" htmlFor="digistore-affiliate-id">
            Ihre Digistore24-Id:
          </label>
          <input
            id="digistore-affiliate-id"
            type="text"
            value={affiliateId}
            onChange={(event) => setAffiliateId(event.target.value)}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900"
            autoComplete="off"
          />
          <p className="text-sm text-slate-600">
            Keine Digistore24-Id?{' '}
            <a href={DIGISTORE_SIGNUP} target="_blank" rel="noopener noreferrer" className="text-purple-700 hover:text-purple-900 underline underline-offset-2">
              Jetzt anmelden
            </a>
          </p>
          <label className="block text-sm font-medium text-slate-700" htmlFor="digistore-promolink">
            Ihr Promolink:
          </label>
          <input
            id="digistore-promolink"
            type="text"
            readOnly
            value={affiliateId.trim() ? promoLink : 'Digistore24-Id oben eingeben.'}
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 bg-slate-50"
          />
          <p className="text-sm text-slate-600 leading-relaxed">
            Alternativ benutze diesen Digistore24 Content Link:{' '}
            <span className="break-all font-medium text-slate-800">
              https://www.digistore24.com/content/510260/32444/AFFILIATE/partnerprogramm
            </span>
          </p>
        </section>

        <section className="mt-10 border-t border-slate-200/80 pt-6 space-y-3">
          <h2 className="text-lg sm:text-xl font-serif font-semibold text-slate-900 tracking-tight">
            Lifetime-Provision
          </h2>
          <p className="text-base leading-relaxed text-slate-700">
            „Lifetime-Provision“ bezeichnet ein Provisionsmodell, bei dem du nicht nur für den ersten Kauf eines von dir vermittelten Leads vergütet wirst, sondern für alle zukünftigen Käufe, die dieser Lead tätigt.
            Du wirst für die gesamte Dauer der Kundenbeziehung finanziell entlohnt – für jedes Folgeprodukt.
          </p>
        </section>

        <section className="mt-10 border-t border-slate-200/80 pt-6 space-y-3">
          <h2 className="text-lg sm:text-xl font-serif font-semibold text-slate-900 tracking-tight">
            Du hast Fragen?
          </h2>
          <p className="text-base leading-relaxed text-slate-700">
            WhatsApp:{' '}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-purple-700 hover:text-purple-900 underline underline-offset-2">
              +4368120220103
            </a>
          </p>
          <p className="text-base leading-relaxed text-slate-700">
            E-Mail:{' '}
            <a href="mailto:partner@me.jetzt" className="text-purple-700 hover:text-purple-900 underline underline-offset-2">
              partner@me.jetzt
            </a>
            {' · '}
            <a href="mailto:support@me.jetzt" className="text-purple-700 hover:text-purple-900 underline underline-offset-2">
              support@me.jetzt
            </a>
          </p>
        </section>
      </main>
      <Footer version="partner" />
    </div>
  );
}
