import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Footer from './Footer';
import { allgemeineDatenschutzHtml } from './datenschutzContent';

export default function PageDatenschutz() {
  useEffect(() => {
    document.title = 'Datenschutzerklärung | Sandra Hirsch';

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
    canonical.setAttribute('href', `${window.location.origin}/admin/datenschutz`);

    if (window.location.hash) {
      setTimeout(() => {
        const id = window.location.hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }

    return () => {
      if (prevCanonical) {
        canonical?.setAttribute('href', prevCanonical);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 flex flex-col justify-between">
      {/* Kein Header auf Admin-Seiten */}

      {/* Hauptinhalt – Offenes, fließendes Layout ohne Kacheln */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16 flex-1 w-full">
        <div className="mb-8">
          <Link to="/" className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-700 hover:text-purple-900 transition-colors">
            ← Zurück zur Startseite
          </Link>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 tracking-tight leading-snug">
          Datenschutzerklärung
        </h1>
        <p className="mt-2 text-sm text-slate-500 font-medium">Stand: 14.10.2026</p>

        {/* Teil 1: Allgemeine Datenschutzerklärung (Volltext aus https://start.me.jetzt/admin/datenschutz/) */}
        <section className="mt-10 border-b border-slate-200/80 pb-16">
          <h2 className="text-xl sm:text-2xl font-serif font-semibold text-slate-900 tracking-tight mb-2">
            Allgemeine Datenschutzerklärung
          </h2>
          <p className="text-sm text-slate-500 mb-8">
            Vollständige Datenschutzerklärung für unsere Websites, Systeme und verarbeiteten Dienste
          </p>

          <div
            className="datenschutz-body"
            dangerouslySetInnerHTML={{ __html: allgemeineDatenschutzHtml }}
          />
        </section>

        {/* Teil 2: Ergänzung für Facebook-, Instagram- und WhatsApp-Kommunikation (ME Commenter) */}
        <section className="mt-12">
          <h2 className="text-xl sm:text-2xl font-serif font-semibold text-slate-900 tracking-tight">
            Datenschutzerklärung – Ergänzung für Facebook-, Instagram- und WhatsApp-Kommunikation (ME Commenter)
          </h2>

          <div className="mt-6 space-y-6 text-base leading-relaxed text-slate-700">
            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">Allgemeine Datenschutzerklärung</h3>
              <p>
                Für den Besuch dieser Website und unsere übrigen Angebote gilt unsere vorstehende allgemeine
                Datenschutzerklärung (sowie unter{' '}
                <a
                  href="https://me.jetzt/datenschutz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
                >
                  https://me.jetzt/datenschutz
                </a>
                ). Sie bleibt vollständig gültig. Dieser Abschnitt ergänzt sie um die Verarbeitung im
                Rahmen unserer Facebook-, Instagram- und WhatsApp-Kommunikation.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">Verantwortlicher</h3>
              <p>
                Georg Martinka, Metatron Media House LLP, Registration No. LL01574, Horseshoe Way, 1103 –
                11871, V7A 5H5 Richmond, Kanada. E-Mail:{' '}
                <a
                  href="mailto:support@me.jetzt"
                  className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
                >
                  support@me.jetzt
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">
                Facebook-, Instagram- und WhatsApp-Kommunikation / ME Commenter
              </h3>
              <p>
                Wir betreiben die Facebook-Seiten „Sandra Hirsch“ und „Georg Martinka ME Community“.
                Dafür nutzen wir unsere eigene Meta-App „ME Commenter“. Die App empfängt über die
                offizielle Meta Graph API (Webhook) öffentliche Kommentare auf unseren Facebook-Seiten.
                Künftig kann dies auch für Instagram und WhatsApp Business gelten.
              </p>
              <p className="mt-2">
                Wenn du unter einem Beitrag einen Kommentar mit einem bestimmten Stichwort (zum Beispiel
                „NATUR“) schreibst, sendet die App dir genau eine private Nachricht über den Messenger
                mit einem Link zu den angefragten Informationen. Außerdem antwortet sie öffentlich auf
                deinen Kommentar und markiert ihn mit „Gefällt mir“.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">Verarbeitete Daten</h3>
              <p>
                Name, Profil-ID (Page-scoped ID bzw. PSID), Kommentartext, Kommentar-ID, Zeitpunkt des
                Kommentars sowie die Inhalte der ausgetauschten Nachrichten.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">Zweck</h3>
              <p>
                Die Zusendung der von dir angefragten Informationen und Inhalte sowie die Beantwortung
                deiner Anfragen.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">Rechtsgrundlage</h3>
              <p>
                Art. 6 Abs. 1 lit. b DSGVO, weil du mit deinem Kommentar die Informationen anforderst,
                sowie Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der schnellen
                und zuverlässigen Beantwortung von Anfragen auf unseren Seiten.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">Empfänger und Auftragsverarbeiter</h3>
              <ul className="list-disc pl-5 space-y-2 mt-1">
                <li>
                  Meta Platforms Ireland Ltd., Merrion Road, Dublin 4, D04 X2K5, Irland (Betreiberin
                  von Facebook, Instagram, Messenger und WhatsApp). Für die Seiten-Insights und die
                  Verarbeitung auf unseren Seiten sind wir gemeinsam mit Meta verantwortlich (Art. 26
                  DSGVO).
                </li>
                <li>n8n GmbH, Berlin, Deutschland (Cloud-Hosting der Automatisierung).</li>
                <li>
                  ClickUp (Mango Technologies, Inc., USA), nur wenn aus einer Nachricht ein Support-Fall
                  wird.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">Übermittlung in Drittländer</h3>
              <p>
                Eine Übermittlung in die USA kann stattfinden. Sie erfolgt auf Grundlage des EU-US Data
                Privacy Framework, soweit der Empfänger zertifiziert ist, und sonst auf Grundlage der
                EU-Standardvertragsklauseln.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">Speicherdauer</h3>
              <p>
                Kommentar-IDs speichern wir höchstens 90 Tage, damit du nicht mehrfach dieselbe
                Nachricht erhältst. Support-Fälle speichern wir nach den gesetzlichen
                Aufbewahrungsfristen. Danach werden die Daten gelöscht.
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">Deine Rechte</h3>
              <p>
                Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung,
                Datenübertragbarkeit und Widerspruch gegen die Verarbeitung. Außerdem kannst du dich bei
                einer Datenschutz-Aufsichtsbehörde beschweren. Wie du die Löschung deiner Daten
                anforderst, erfährst du direkt im nachfolgenden Abschnitt{' '}
                <a
                  href="#datenloeschung"
                  className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
                >
                  „Löschung deiner Daten“
                </a>
                .
              </p>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-900 mb-1">Kontakt für Datenschutz</h3>
              <p>
                <a
                  href="mailto:support@me.jetzt"
                  className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
                >
                  support@me.jetzt
                </a>
              </p>
            </div>

            <div id="datenloeschung" className="pt-8 border-t border-slate-200 scroll-mt-12">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Löschung deiner Daten (ME Commenter)
              </h3>
              <p className="mb-4">
                Wenn du mit unseren Facebook-Seiten „Sandra Hirsch“ oder „Georg Martinka ME Community“
                kommuniziert hast, zum Beispiel durch einen Kommentar mit Stichwort, kannst du jederzeit
                die Löschung deiner Daten verlangen.
              </p>

              <h4 className="text-base font-semibold text-slate-900 mb-2">So geht’s:</h4>
              <ol className="list-decimal pl-5 space-y-2 mb-4">
                <li>
                  Schreibe eine E-Mail an{' '}
                  <a
                    href="mailto:support@me.jetzt?subject=Datenl%C3%B6schung%20ME%20Commenter"
                    className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
                  >
                    support@me.jetzt
                  </a>{' '}
                  (mit Betreff „Datenlöschung ME Commenter“).
                </li>
                <li>Gib deinen Facebook-Namen an.</li>
                <li>Füge den Link zu deinem Kommentar ein, falls vorhanden.</li>
              </ol>

              <p className="mb-4">
                Wir löschen deine Daten innerhalb von 30 Tagen und bestätigen dir die Löschung per
                E-Mail.
              </p>

              <p>
                Gelöscht werden Name, Profil-ID, Kommentartext, Kommentar-ID, Zeitpunkt und
                Nachrichteninhalte, die bei uns gespeichert sind. Daten, die wir aus gesetzlichen
                Gründen aufbewahren müssen, sperren wir bis zum Ablauf der Frist und löschen sie danach.
                Deine Daten bei Meta (Facebook, Instagram, WhatsApp) verwaltest du direkt in deinen
                Meta-Kontoeinstellungen.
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
