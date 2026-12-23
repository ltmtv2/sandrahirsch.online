import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Footer from "./Footer";

export default function PageAGB() {
  useEffect(() => {
    document.title = "AGB & Nutzungsbedingungen | Sandra Hirsch";

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (!robotsMeta) {
      robotsMeta = document.createElement("meta");
      robotsMeta.setAttribute("name", "robots");
      document.head.appendChild(robotsMeta);
    }
    robotsMeta.setAttribute("content", "index,follow");

    let canonical = document.querySelector('link[rel="canonical"]');
    const prevCanonical = canonical?.getAttribute("href") || null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `${window.location.origin}/admin/agb`);

    window.scrollTo(0, 0);

    return () => {
      if (prevCanonical) {
        canonical?.setAttribute("href", prevCanonical);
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
          Allgemeine Geschäftsbedingungen
        </h1>
        <div className="mt-2 text-sm text-slate-500 font-medium">Stand: 2026</div>

        <div className="mt-10 space-y-10 text-base leading-relaxed text-slate-700">
          {/* Inhalte aus me.jetzt/admin/agb/ */}
          <section className="space-y-4 pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">1. Geltungsbereich und anwendbares Recht</h2>
          
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">1.1 Geltungsbereich</h3>
            <p className="text-slate-700 leading-relaxed">(1) Diese Allgemeinen Geschäftsbedingungen (AGB) gelten insbesondere für Verträge, die Kunden unmittelbar mit Metatron Media House LLP, Registration No. LL01574, Horseshoe Way, 1103 – 11871 V7A 5H5 Richmond, Canada, schließen. Solche Direktverträge können über unsere Webseite, telefonisch, per E-Mail, schriftlich oder über andere Kommunikationsmittel zustande kommen.</p>
            <p className="text-slate-700 leading-relaxed">(2) Ein Teil unserer Produkte und Dienstleistungen wird über Reseller, insbesondere Digistore24, angeboten. Für den über Digistore24 geschlossenen Kaufvertrag ist das im jeweiligen Digistore24-Bestellprozess als Verkäufer ausgewiesene Unternehmen Vertragspartner des Kunden. Diese AGB regeln bei solchen Verkäufen nur diejenigen Rechtsbeziehungen und Leistungen von Metatron Media House LLP, die nicht bereits Bestandteil des Kaufvertrags zwischen dem Kunden und dem jeweiligen Digistore24-Verkäufer sind.</p>
            <p className="text-slate-700 leading-relaxed">(3) Für alle Vertragsabschlüsse mit Metatron Media House LLP steht die Sprache Deutsch zur Verfügung. Übersetzungen dienen ausschließlich der Information; im Zweifel hat die deutsche Fassung Vorrang.</p>
            <p className="text-slate-700 leading-relaxed">(4) Für Direktverträge mit Metatron Media House LLP gelten ausschließlich diese AGB, soweit keine individuelle Vereinbarung etwas Abweichendes vorsieht. Individuelle Vereinbarungen haben im Falle eines Widerspruchs Vorrang.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">1.2 Anwendbares Recht und Verbraucherschutzvorschriften</h3>
            <p className="text-slate-700 leading-relaxed">(1) Es gilt das Recht der Provinz British Columbia und das anwendbare Bundesrecht Kanadas. Gegenüber Verbrauchern darf diese Rechtswahl nicht dazu führen, dass ihnen der Schutz zwingender gesetzlicher Bestimmungen entzogen wird, der ihnen nach dem Recht ihres gewöhnlichen Aufenthalts zusteht.</p>
            <p className="text-slate-700 leading-relaxed">(2) Verbraucher im Sinne dieser Bedingungen ist jede natürliche Person, die ein Geschäft zu einem Zweck abschließt, der weder einer gewerblichen noch selbstständigen beruflichen Tätigkeit zuzurechnen ist. Unternehmer ist jede natürliche oder juristische Person, die bei Abschluss eines Geschäfts in Ausübung ihrer gewerblichen oder selbstständigen beruflichen Tätigkeit handelt.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">1.3 Hinweise zur Nutzung der Website und Haftungsausschluss</h3>
            <p className="text-slate-700 leading-relaxed">(1) Die bloße Nutzung unserer Website begründet keinen Vertrag mit Metatron Media House LLP. Für direkte Verträge gelten diese AGB im Umfang von Abschnitt 1.1. Änderungen dieser AGB richten sich nach Abschnitt 9.1.</p>
            <p className="text-slate-700 leading-relaxed">(2) Informationen zu einem über Digistore24 geschlossenen Kaufvertrag, insbesondere zu Zahlungsabwicklung, Rechnung, Widerruf und Rückerstattung, findest du in den beim jeweiligen Digistore24-Bestellvorgang bereitgestellten Informationen und Bedingungen.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">1.4 Partnerangebote</h3>
            <p className="text-slate-700 leading-relaxed">(1) Die auf unserer Website dargestellten Partnerangebote werden nicht direkt von Metatron Media House LLP bereitgestellt. Metatron Media House LLP hat keinen Einfluss auf die langfristige Verfügbarkeit dieser Angebote.</p>
            <p className="text-slate-700 leading-relaxed">(2) Metatron Media House LLP wählt Partner sorgfältig aus, übernimmt jedoch keine Garantie für die Qualität, Verfügbarkeit oder Beständigkeit der Angebote. Für Fragen oder Bedenken zu Partnerangeboten wende dich bitte direkt an den jeweiligen Anbieter. Die Nutzung der Partnerangebote erfolgt auf eigenes Risiko; Metatron Media House LLP übernimmt keine Haftung für Unannehmlichkeiten, Probleme oder Schäden, die ausschließlich durch den jeweiligen Anbieter verursacht werden.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">1.5 Haftungsausschluss: Keine Gewinnprognosen, Versprechen oder Zusicherungen</h3>
            <p className="text-slate-700 leading-relaxed">(1) Wir geben keine Aussagen, Garantien oder Versprechen zu zukünftigen Gewinnmöglichkeiten oder Einnahmen in Verbindung mit Produkten und Dienstleistungen von Metatron Media House LLP ab. Alle Angaben zu möglichen Einnahmen sind lediglich Schätzungen und bieten keine Sicherheit, dass du ähnliche Ergebnisse erzielen wirst.</p>
            <p className="text-slate-700 leading-relaxed">(2) Erfolge, die durch Produkte und/oder Dienstleistungen von Metatron Media House LLP erzielt wurden, können durch wirtschaftliche Faktoren beeinflusst werden und bieten keine Garantie für zukünftige Ergebnisse. Der Erfolg hängt von individuellen Faktoren wie Engagement, Motivation und Geschäftskenntnissen ab, auf die wir keinen Einfluss haben.</p>
            <p className="text-slate-700 leading-relaxed">(3) Die Nutzung unserer Materialien, insbesondere im Internet, birgt Risiken, und es können keine Garantien für spezifische Ergebnisse oder Einnahmen gegeben werden. Alle zukunftsgerichteten Aussagen sind lediglich unsere Einschätzung und keine verbindlichen Prognosen für den tatsächlichen Erfolg.</p>
          </div>
        </section>

        <section className="space-y-4 pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">2. Vertragsgegenstand, Preise, Zahlungsbedingungen und Laufzeit</h2>
          
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">2.1 Vertragsgegenstand</h3>
            <p className="text-slate-700 leading-relaxed">(1) Der Vertragsgegenstand umfasst insbesondere folgende Dienstleistungen und Produkte:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-700 leading-relaxed">
              <li>Beratungen und Einzel-Coachings</li>
              <li>Teilnahme an Programmen und Kursen</li>
              <li>digitale Produkte wie Online-Kurse</li>
              <li>Mitgliedschaften in Online-Communities</li>
              <li>individuell erstellte Reports</li>
              </ul>
            <p className="text-slate-700 leading-relaxed">(2) Diese Leistungen können entweder unmittelbar von Metatron Media House LLP oder über einen Reseller, insbesondere Digistore24, angeboten werden. Die jeweils geltenden Vertrags- und Zahlungsbedingungen richten sich nach dem gewählten Vertriebsweg.</p>
            <p className="text-slate-700 leading-relaxed">(3) Die auf unserer Webseite und in unseren Angeboten dargestellten Dienstleistungen und Produkte sind freibleibend und unverbindlich und stellen noch kein verbindliches Vertragsangebot dar.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">2.2 Preise, Zahlungsbedingungen und Fälligkeiten</h3>
            <p className="text-slate-700 leading-relaxed">(1) Bei direkten Verträgen mit Metatron Media House LLP ist der individuell vereinbarte beziehungsweise in unserem Angebot oder unserer Rechnung ausgewiesene Gesamtpreis maßgeblich.</p>
            <p className="text-slate-700 leading-relaxed">(2) Bei Verkäufen über Digistore24 ist ausschließlich der im jeweiligen Digistore24-Bestellprozess angezeigte Preis maßgeblich.</p>
            <p className="text-slate-700 leading-relaxed">(3) Ratenzahlungen oder andere Zahlungspläne können für Direktverträge individuell vereinbart werden. Die jeweiligen Bedingungen werden vor Vertragsschluss festgelegt.</p>
            <p className="text-slate-700 leading-relaxed">(4) Bei Zahlungsverzug im Rahmen eines Direktvertrags können die nach dem jeweils anwendbaren Recht zulässigen Verzugszinsen, Mahnkosten und sonstigen erforderlichen Kosten geltend gemacht werden. Gegenüber Verbrauchern werden ausschließlich gesetzlich zulässige Kosten berechnet.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">2.3 Direkte Rechnungsstellung und Überweisung</h3>
            <p className="text-slate-700 leading-relaxed">(1) Bei individuell vereinbarten Coachings, Beratungen oder sonstigen Leistungen kann die Abrechnung unmittelbar durch Metatron Media House LLP erfolgen.</p>
            <p className="text-slate-700 leading-relaxed">(2) Der Kunde erhält in diesem Fall eine Rechnung mit den vereinbarten Zahlungsbedingungen. Die Zahlung erfolgt auf das darin angegebene Konto beziehungsweise über die individuell vereinbarte Zahlungsart.</p>
            <p className="text-slate-700 leading-relaxed">(3) Soweit nichts anderes vereinbart wurde, ist der Rechnungsbetrag mit Zugang der Rechnung fällig.</p>
            <p className="text-slate-700 leading-relaxed">(4) Individuelle Vereinbarungen zu Leistungsumfang, Terminen, Zahlungsplan oder Fälligkeit gehen diesen allgemeinen Regelungen vor.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">2.4 Laufzeit und Kündigung des Vertrages</h3>
            <p className="text-slate-700 leading-relaxed">(1) Die Laufzeit des Vertrages richtet sich nach dem gebuchten Programm oder der Leistung und endet automatisch mit Erfüllung der vereinbarten Leistung.</p>
            <p className="text-slate-700 leading-relaxed">(2) Das Recht beider Parteien zur außerordentlichen Kündigung aus wichtigem Grund bleibt unberührt. Ein wichtiger Grund liegt insbesondere vor, wenn einer Partei unter Berücksichtigung aller Umstände des Einzelfalls und der Interessen beider Vertragsparteien die Fortsetzung des Vertragsverhältnisses nicht zugemutet werden kann.</p>
          </div>
        </section>

        <section className="space-y-4 pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">3. Zustandekommen direkter Verträge und Bestellungen über Digistore24</h2>
          
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">3.1 Zustandekommen direkter Verträge</h3>
            <p className="text-slate-700 leading-relaxed">(1) Die Kontaktaufnahme zur Buchung direkt mit Metatron Media House LLP kann telefonisch, schriftlich, per E-Mail oder über ein Online-Buchungssystem erfolgen. Ein kostenloses Erstgespräch zur Feststellung des Kundenbedarfs kann je nach Angebot eingeschlossen sein und dauert üblicherweise 30 Minuten. Es wird entweder per Telefon oder Videokonferenz (z. B. Zoom) durchgeführt.</p>
            <p className="text-slate-700 leading-relaxed">(2) Bei Verträgen, die unmittelbar mit Metatron Media House LLP geschlossen werden, gibt der Kunde durch seine Buchung, schriftliche Beauftragung oder Annahme eines individuellen Angebots ein verbindliches Angebot zum Vertragsschluss ab.</p>
            <p className="text-slate-700 leading-relaxed">(3) Der Vertrag kommt durch unsere ausdrückliche Annahme, Auftragsbestätigung, Rechnungsstellung oder den Beginn der vereinbarten Leistung zustande, soweit aus den Umständen nicht ausdrücklich etwas anderes hervorgeht.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">3.2 Nutzung unseres Buchungssystems</h3>
            <p className="text-slate-700 leading-relaxed">(1) Die Buchung von Erstgesprächen und Dienstleistungen, die unmittelbar mit Metatron Media House LLP vereinbart werden, kann über unser Buchungssystem (z. B. über Calendly) erfolgen. Der Kunde wählt einen Termin und gibt dabei seinen Namen, seine E-Mail-Adresse und gegebenenfalls eine kurze Beschreibung seiner Anforderungen an.</p>
            <p className="text-slate-700 leading-relaxed">(2) Die Verfügbarkeit von Dienstleistungen und Terminen richtet sich nach den aktuellen Kapazitäten. Wir behalten uns vor, Änderungen an Terminen und Verfügbarkeiten vorzunehmen und informieren den Kunden rechtzeitig über solche Änderungen.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">3.3 Bestellungen über Digistore24</h3>
            <p className="text-slate-700 leading-relaxed">(1) Soweit der Kunde ein Produkt oder eine Dienstleistung über ein Bestellformular von Digistore24 erwirbt, erfolgt der Verkauf über das Reseller-Modell von Digistore24.</p>
            <p className="text-slate-700 leading-relaxed">(2) Vertragspartner des Kunden für den Kauf ist in diesem Fall das im jeweiligen Digistore24-Bestellprozess als Verkäufer ausgewiesene Unternehmen.</p>
            <p className="text-slate-700 leading-relaxed">(3) Metatron Media House LLP stellt als Vendor beziehungsweise Leistungserbringer das bestellte Produkt oder die vereinbarte Leistung entsprechend der übermittelten Bestellung bereit.</p>
            <p className="text-slate-700 leading-relaxed">(4) Für Zahlungsabwicklung, Rechnungsstellung, Widerruf und Rückerstattung gelten insoweit die beim jeweiligen Digistore24-Bestellvorgang bereitgestellten Bedingungen.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">3.4 Angaben im Bestellprozess und elektronische Zustellung</h3>
            <p className="text-slate-700 leading-relaxed">(1) Der Kunde ist dafür verantwortlich, die im Bestellprozess angegebenen Daten vor Abschluss der Bestellung auf Vollständigkeit und Richtigkeit zu prüfen. Dies gilt insbesondere für Namen, personenbezogene Angaben und die angegebene E-Mail-Adresse.</p>
            <p className="text-slate-700 leading-relaxed">(2) Maßgeblich für die Bearbeitung und Zustellung einer Bestellung sind die Daten, die uns im Rahmen der abgeschlossenen Bestellung durch unseren Zahlungs- bzw. Bestellabwickler übermittelt werden.</p>
            <p className="text-slate-700 leading-relaxed">(3) Werden Daten durch Funktionen des verwendeten Geräts, Browsers oder Zahlungsdienstes automatisch eingefügt oder übernommen – beispielsweise durch Autofill oder eine digitale Wallet –, liegt es in der Verantwortung des Kunden, diese Angaben vor Abschluss der Bestellung zu überprüfen.</p>
            <p className="text-slate-700 leading-relaxed">(4) Eine gesonderte Identitätsprüfung des Inhabers der angegebenen E-Mail-Adresse findet grundsätzlich nicht statt. Ebenso überprüfen wir nicht, ob die angegebene E-Mail-Adresse dem Besteller selbst oder einer anderen Person gehört. Digitale Inhalte und individuell erstellte Reports werden an die mit der abgeschlossenen Bestellung übermittelte E-Mail-Adresse versendet.</p>
            <p className="text-slate-700 leading-relaxed">(5) Erfolgt eine Bestellung für eine andere Person, ist der Besteller dafür verantwortlich, die erforderlichen Angaben korrekt zu übermitteln und sicherzustellen, dass er zur Übermittlung und Verwendung der personenbezogenen Daten dieser Person im Rahmen der Bestellung berechtigt ist.</p>
            <p className="text-slate-700 leading-relaxed">(6) Stellt der Kunde nach Abschluss der Bestellung einen Fehler in den übermittelten Daten fest, sollte er uns unverzüglich kontaktieren, damit eine Korrektur – soweit noch möglich – vorgenommen werden kann.</p>
            <p className="text-slate-700 leading-relaxed">(7) Dies gilt nicht, soweit fehlerhafte Daten oder eine fehlerhafte Zustellung von uns verursacht wurden. Gesetzliche Verbraucher-, Datenschutz- und Haftungsrechte bleiben unberührt.</p>
          </div>
        </section>

        <section className="space-y-4 pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">4. Widerrufsrecht und Stornierungsbedingungen</h2>
          
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">4.1 Widerrufsrecht für Verbraucher</h3>
            <p className="text-slate-700 leading-relaxed">(1) Verbrauchern stehen bei direkten Verträgen mit Metatron Media House LLP die jeweils zwingend anwendbaren gesetzlichen Widerrufs- beziehungsweise Rücktrittsrechte zu. Soweit gesetzlich erforderlich, erhält der Verbraucher vor oder bei Vertragsschluss eine entsprechende Widerrufsbelehrung.</p>
            <p className="text-slate-700 leading-relaxed">(2) Bei Dienstleistungen, mit deren Durchführung auf ausdrücklichen Wunsch des Verbrauchers bereits während einer gesetzlichen Widerrufsfrist begonnen werden soll, gelten die dafür vorgesehenen gesetzlichen Regelungen.</p>
            <p className="text-slate-700 leading-relaxed">(3) Bei Verkäufen über Digistore24 gelten hinsichtlich des Kaufvertrags die vom jeweiligen Digistore24-Verkäufer bereitgestellten Informationen und Bedingungen zum Widerruf.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">4.2 Stornierung von Terminen und Programmen</h3>
            <p className="text-slate-700 leading-relaxed">(1) Bei direkten Verträgen ist eine Stornierung des gebuchten Coachings, Programms oder einer anderen Dienstleistung bis zu 48 Stunden vor dem geplanten Termin kostenlos möglich, soweit keine individuelle Vereinbarung etwas anderes bestimmt. Erfolgt die Stornierung weniger als 48 Stunden vor dem Termin, behalten wir uns vor, den Termin vollständig zu berechnen. Dem Kunden bleibt der Nachweis vorbehalten, dass durch die verspätete Stornierung kein oder ein wesentlich geringerer Schaden entstanden ist, soweit dies nach dem jeweils anwendbaren Recht erforderlich ist.</p>
            <p className="text-slate-700 leading-relaxed">(2) Falls eine direkt mit Metatron Media House LLP vereinbarte Dienstleistung unsererseits abgesagt werden muss, bieten wir nach Möglichkeit einen Ersatztermin an. Sollte dies nicht möglich sein, wird eine für die nicht erbrachte Leistung bereits geleistete Zahlung erstattet. Weitere Ansprüche, wie etwa Erstattungen für Reisekosten, sind im gesetzlich zulässigen Umfang ausgeschlossen.</p>
            <p className="text-slate-700 leading-relaxed">(3) Bricht der Kunde einen direkt mit Metatron Media House LLP vereinbarten laufenden Vertrag eigenständig ab, besteht vorbehaltlich zwingender gesetzlicher Rechte und individueller Vereinbarungen kein Anspruch auf Erstattung bereits geleisteter Zahlungen.</p>
          </div>
        </section>

        <section className="space-y-4 pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">5. Rechte und Pflichten des Kunden</h2>
          
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">5.1 Zugang zu digitalen Inhalten und Programmen</h3>
            <p className="text-slate-700 leading-relaxed">(1) Der Zugang zu unseren Programmen, Kursen und digitalen Produkten ist persönlich und nicht übertragbar. Eine physische Lieferung von Waren erfolgt nicht; der Zugang wird ausschließlich digital bereitgestellt.</p>
            <p className="text-slate-700 leading-relaxed">(2) Der Kunde erhält die Zugangsdaten, soweit erforderlich, per E-Mail und ist verpflichtet, diese vertraulich zu behandeln und nicht an Dritte weiterzugeben.</p>
            <p className="text-slate-700 leading-relaxed">(3) Falls der Kunde den Verdacht hat, dass seine Zugangsdaten von Dritten unberechtigt verwendet werden, ist er verpflichtet, uns unverzüglich zu benachrichtigen, damit wir entsprechende Schutzmaßnahmen ergreifen können.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">5.2 Nutzungsrechte an digitalen Inhalten</h3>
            <p className="text-slate-700 leading-relaxed">(1) Die bereitgestellten Inhalte wie Audio- und Videodateien, PDF-Dokumente oder andere digitale Materialien dürfen ausschließlich für den eigenen Gebrauch heruntergeladen und gespeichert werden. Eine Weitergabe an Dritte, unabhängig ob entgeltlich oder unentgeltlich, ist nicht gestattet.</p>
            <p className="text-slate-700 leading-relaxed">(2) Der Kunde darf die heruntergeladenen Materialien für persönliche Zwecke verwenden und ggf. mit technischer Unterstützung eines Dritten (z. B. Copyshop) ausdrucken. Die Inhalte und Materialien sind jedoch nicht für den weiteren Vertrieb oder für Beratungszwecke Dritter bestimmt.</p>
            <p className="text-slate-700 leading-relaxed">(3) Für jede Nutzung, die über den eigenen Bedarf des Kunden hinausgeht, ist unsere vorherige schriftliche Zustimmung erforderlich. Dies gilt auch nach Beendigung der Vertragslaufzeit oder bei Kündigung.</p>
          </div>
        </section>

        <section className="space-y-4 pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">6. Datenschutz und IT-Infrastruktur</h2>
          
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">6.1 Datenschutz</h3>
            <p className="text-slate-700 leading-relaxed">(1) Personenbezogene Daten werden nach Maßgabe der jeweils anwendbaren Datenschutzbestimmungen und unserer <Link to="/admin/datenschutz" className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors">Datenschutzerklärung</Link> verarbeitet.</p>
            <p className="text-slate-700 leading-relaxed">(2) Die <Link to="/admin/datenschutz" className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors">Datenschutzerklärung</Link> informiert insbesondere über die Zwecke und Rechtsgrundlagen der Verarbeitung, Empfänger und eingesetzte Dienstleister, Speicherdauer sowie die Rechte betroffener Personen.</p>
            <p className="text-slate-700 leading-relaxed">(3) Bei Bestellungen über Digistore24 verarbeitet der jeweilige Digistore24-Vertragspartner personenbezogene Daten im Rahmen seiner eigenen Verantwortlichkeit. Daten, die im Rahmen der Bestellabwicklung an Metatron Media House LLP übermittelt werden, werden nach Maßgabe unserer <Link to="/admin/datenschutz" className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors">Datenschutzerklärung</Link> verarbeitet.</p>
            <p className="text-slate-700 leading-relaxed">(4) Für die Verantwortung des Kunden hinsichtlich der im Bestellprozess angegebenen Daten gilt ergänzend Abschnitt 3.4.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">6.2 IT-Infrastruktur und technische Anforderungen</h3>
            <p className="text-slate-700 leading-relaxed">(1) Der Kunde ist verantwortlich für die Bereitstellung der zur Nutzung der digitalen Inhalte und Programme notwendigen technischen Ausrüstung, einschließlich eines geeigneten Internetzugangs, entsprechender Hardware sowie der erforderlichen Software (z. B. aktuelle Webbrowser und PDF-Programme).</p>
            <p className="text-slate-700 leading-relaxed">(2) Für Online-Meetings oder Video-Coachings ist die Installation und Nutzung der entsprechenden Konferenzsoftware, wie z. B. Zoom, erforderlich. Die Teilnahme und technische Funktionalität liegt in der Eigenverantwortung des Kunden.</p>
            <p className="text-slate-700 leading-relaxed">(3) Sollte es technische Schwierigkeiten beim Zugriff auf unsere Inhalte oder Programme geben, kann der Kunde unseren Support kontaktieren, um Unterstützung zu erhalten.</p>
          </div>
        </section>

        <section className="space-y-4 pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">7. Haftung und Geheimhaltung</h2>
          
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">7.1 Haftungsbeschränkung</h3>
            <p className="text-slate-700 leading-relaxed">(1) Wir haften für Schäden des Kunden nur bei Vorsatz oder grober Fahrlässigkeit. Bei leichter Fahrlässigkeit haften wir nur, wenn wesentliche Vertragspflichten verletzt werden, deren Erfüllung die ordnungsgemäße Durchführung des Vertrages überhaupt erst ermöglicht und auf deren Einhaltung der Kunde regelmäßig vertrauen darf.</p>
            <p className="text-slate-700 leading-relaxed">(2) In Fällen leichter Fahrlässigkeit ist unsere Haftung auf den vertragstypischen und vorhersehbaren Schaden begrenzt. Wir haften nicht für indirekte Schäden, entgangenen Gewinn oder sonstige Vermögensschäden des Kunden.</p>
            <p className="text-slate-700 leading-relaxed">(3) Die vorgenannten Haftungsausschlüsse gelten nicht bei Verletzung von Leben, Körper oder Gesundheit sowie bei zwingenden gesetzlichen Vorschriften, wie der Produkthaftung.</p>
            <p className="text-slate-700 leading-relaxed">(4) Die Datenübertragung im Internet kann naturgemäß Sicherheitslücken aufweisen, daher können wir keine Haftung für die ununterbrochene Verfügbarkeit und Fehlerfreiheit unserer Webseite und digitalen Inhalte übernehmen.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">7.2 Geheimhaltung</h3>
            <p className="text-slate-700 leading-relaxed">(1) Der Kunde verpflichtet sich, sämtliche im Rahmen der Vertragsdurchführung erhaltenen vertraulichen Informationen geheim zu halten und nicht an Dritte weiterzugeben, es sei denn, es liegt unsere ausdrückliche Zustimmung vor.</p>
            <p className="text-slate-700 leading-relaxed">(2) Diese Verpflichtung zur Geheimhaltung gilt über die Dauer der Vertragsbeziehung hinaus. Ausgenommen von dieser Regelung sind Informationen, die allgemein bekannt sind oder dem Kunden bereits vor Vertragsschluss bekannt waren.</p>
            <p className="text-slate-700 leading-relaxed">(3) Verstößt der Kunde gegen die Geheimhaltungsverpflichtung, behält sich Metatron Media House LLP vor, Schadensersatz geltend zu machen.</p>
          </div>
        </section>

        <section className="space-y-4 pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">8. Höhere Gewalt</h2>
          
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">8.1 Definition und Folgen</h3>
            <p className="text-slate-700 leading-relaxed">(1) Höhere Gewalt liegt vor, wenn äußere, unvorhersehbare und unvermeidbare Ereignisse die Vertragsdurchführung behindern, wie Naturkatastrophen, Pandemien, Krieg oder ähnliche außergewöhnliche Umstände.</p>
            <p className="text-slate-700 leading-relaxed">(2) In Fällen höherer Gewalt sind die Parteien bei direkten Verträgen vorübergehend von ihren Leistungspflichten befreit. Sobald das Ereignis endet, wird die Vertragserfüllung fortgesetzt. Bereits gezahlte Beträge werden auf noch zu erbringende Leistungen angerechnet; zwingende gesetzliche Rechte bleiben unberührt.</p>
            <p className="text-slate-700 leading-relaxed">(3) Dauert die Behinderung durch höhere Gewalt länger als sechs Monate an, haben beide Parteien bei direkten Verträgen das Recht, den Vertrag mit einer Frist von drei Wochen zum Monatsende schriftlich zu kündigen. In diesem Fall werden bereits erbrachte Leistungen entsprechend abgerechnet und etwaige Vorauszahlungen für nicht erbrachte Leistungen erstattet. Für über Digistore24 geschlossene Kaufverträge gelten die dort bereitgestellten Bedingungen.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">8.2 Haftungsausschluss bei höherer Gewalt</h3>
            <p className="text-slate-700 leading-relaxed">(1) Beide Parteien tragen eigene Verluste und Kosten, die aus Ereignissen höherer Gewalt resultieren. Es erfolgt keine Übernahme zusätzlicher Kosten durch Metatron Media House LLP, soweit nicht zwingende gesetzliche Vorschriften etwas anderes vorsehen.</p>
          </div>
        </section>

        <section className="space-y-4 pt-4 border-t border-slate-100 first:border-t-0 first:pt-0">
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900">9. Schlussbestimmungen</h2>
          
          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">9.1 Änderung der AGB</h3>
            <p className="text-slate-700 leading-relaxed">(1) Metatron Media House LLP kann diese AGB für künftig geschlossene direkte Verträge bei Bedarf anpassen, insbesondere bei Gesetzesänderungen oder zur Anpassung an neue Angebote.</p>
            <p className="text-slate-700 leading-relaxed">(2) Für bereits laufende direkte Verträge gelten Änderungen nur, soweit dies gesetzlich zulässig ist oder eine wirksame Vereinbarung mit dem Kunden getroffen wird. Zwingende Verbraucherrechte bleiben unberührt.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">9.2 Unwirksame Bestimmungen</h3>
            <p className="text-slate-700 leading-relaxed">(1) Sollten einzelne Bestimmungen dieser AGB ganz oder teilweise unwirksam sein oder nicht wirksam in den Vertrag einbezogen worden sein, bleibt der Vertrag im Übrigen wirksam, soweit dies gesetzlich zulässig ist. An die Stelle der unwirksamen oder nicht einbezogenen Bestimmung treten die jeweils anwendbaren gesetzlichen Vorschriften.</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-base font-semibold text-slate-800">9.3 Gerichtsstand</h3>
            <p className="text-slate-700 leading-relaxed">(1) Für Unternehmer gilt bei direkten Verträgen mit Metatron Media House LLP Richmond, Kanada, als ausschließlicher Gerichtsstand, soweit gesetzlich zulässig. Die Regelung zum anwendbaren Recht in Abschnitt 1.2 und zwingende Verbraucherrechte bleiben unberührt.</p>
          </div>
        </section>

          {/* Ergänzende Bedingungen & Nutzungsregeln */}
          <section className="space-y-6 pt-12 border-t-2 border-slate-200">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-slate-900">
                Besondere Nutzungsbedingungen
              </h2>
              <p className="mt-1 text-sm text-slate-500 font-medium">
                Automatische Antworten, Messenger &amp; Social-Media-Kanäle
              </p>
            </div>

            <div className="space-y-6 pt-2">
              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-900">1. Anbieter</h3>
                <p className="text-slate-700 leading-relaxed">
                  Georg Martinka, Metatron Media House LLP, Registration No. LL01574, Horseshoe Way, 1103 –
                  11871, V7A 5H5 Richmond, Kanada. Telefon:{" "}
                  <a href="tel:068120220103" className="hover:text-slate-900 transition-colors">
                    068120220103
                  </a>
                  . E-Mail:{" "}
                  <a
                    href="mailto:support@me.jetzt"
                    className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
                  >
                    support@me.jetzt
                  </a>
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-900">2. Geltungsbereich</h3>
                <p className="text-slate-700 leading-relaxed">
                  Diese Bedingungen gelten für die Nutzung der automatischen Antworten auf unseren
                  Facebook-Seiten „Sandra Hirsch“ und „Georg Martinka ME Community“ und künftig auf
                  unseren Instagram- und WhatsApp-Business-Kanälen sowie für die Inanspruchnahme der
                  digitalen Informations- und Service-Angebote auf sandrahirsch.com.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-900">3. Leistungsbeschreibung</h3>
                <p className="text-slate-700 leading-relaxed">
                  Wenn du unter einem unserer Beiträge einen Kommentar mit einem genannten Stichwort
                  schreibst, sendet unsere App „ME Commenter“ dir genau eine private Nachricht mit einem
                  Link zu den angefragten Informationen. Zusätzlich antworten wir öffentlich auf deinen
                  Kommentar und markieren ihn mit „Gefällt mir“. Die Leistung ist kostenlos. Ein Anspruch
                  auf eine Antwort besteht nicht.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-900">4. Keine Garantie für Erreichbarkeit</h3>
                <p className="text-slate-700 leading-relaxed">
                  Die automatischen Antworten hängen von den Diensten von Meta und weiteren Anbietern ab.
                  Wir übernehmen keine Garantie dafür, dass die Antworten jederzeit, vollständig oder
                  ohne Verzögerung zugestellt werden. Wir können den Dienst jederzeit ändern oder
                  einstellen.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-900">5. Haftung</h3>
                <p className="text-slate-700 leading-relaxed">
                  Wir haften unbeschränkt für Vorsatz und grobe Fahrlässigkeit sowie für Schäden aus der
                  Verletzung von Leben, Körper oder Gesundheit. Bei einfacher Fahrlässigkeit haften wir nur
                  für die Verletzung wesentlicher Pflichten und begrenzt auf den typischerweise
                  vorhersehbaren Schaden. Im Übrigen ist die Haftung ausgeschlossen. Die bereitgestellten
                  Inhalte sind allgemeine Informationen und ersetzen keine medizinische, rechtliche oder
                  finanzielle Beratung.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-900">6. Datenschutz &amp; Datenlöschung</h3>
                <p className="text-slate-700 leading-relaxed">
                  Informationen zur Verarbeitung deiner Daten findest du in unserer{" "}
                  <Link
                    to="/admin/datenschutz"
                    className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
                  >
                    Datenschutzerklärung
                  </Link>
                  . Die Löschung deiner Daten kannst du jederzeit formlos oder über den Abschnitt zur{" "}
                  <Link
                    to="/admin/datenschutz#datenloeschung"
                    className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
                  >
                    Datenlöschung
                  </Link>{" "}
                  in unserer Datenschutzerklärung anfordern.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-900">7. Geltendes Recht</h3>
                <p className="text-slate-700 leading-relaxed">
                  Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Für Verbraucher gilt diese Rechtswahl nur, soweit ihnen dadurch nicht der Schutz zwingender Vorschriften ihres Aufenthaltsstaats entzogen wird.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-semibold text-slate-900">8. Kontakt</h3>
                <p className="text-slate-700 leading-relaxed">
                  Fragen zu diesen Bedingungen richtest du bitte direkt an{" "}
                  <a
                    href="mailto:support@me.jetzt"
                    className="text-purple-700 hover:text-purple-900 underline underline-offset-2 transition-colors"
                  >
                    support@me.jetzt
                  </a>
                  .
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Footer für Admin-Seiten: Nur Impressum und Datenschutz */}
      <Footer version="admin" isAdmin={true} />
    </div>
  );
}
