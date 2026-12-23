import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { isSoulplanChristmasPauseActiveNow } from '../../lib/soulplanChristmasPause';
import { isSoulplanNewYearPauseActiveNow, SOULPLAN_NEWYEAR_FAQ } from '../../lib/soulplanNewYearPause';

const SoulPlanFAQ: React.FC = () => {
  const christmasPause = isSoulplanChristmasPauseActiveNow();
  const newYearPause = isSoulplanNewYearPauseActiveNow();
  const faqs = [
    { 
      q: christmasPause || newYearPause
        ? "Ich habe gekauft, aber noch kein PDF per Email erhalten"
        : "Ich habe gekauft, aber nach 24h noch kein PDF per Email erhalten",
      a: (
        <>
          {christmasPause ? (
            <>
              In der Weihnachtspause am 24. und 25. Dezember werden Bestellungen ab dem 23.12. direkt nach Weihnachten erstellt und am 26.12. ab ca. 09:00 Uhr (MEZ) per E-Mail ausgeliefert.<br /><br />
            </>
          ) : null}
          {newYearPause ? (
            <>
              {SOULPLAN_NEWYEAR_FAQ}<br /><br />
            </>
          ) : null}
          Bitte prüfe auch deinen Spam Ordner und kontrolliere, ob dein Email-Postfach nicht voll ist. Wenn wir Emails aus diesem Grund zurück bekommen haken wir einige Male selbständig natürlich nach und versuchen deinen Seelenplan zuzustellen.<br /><br />
          Allerdings waren in der Vergangenheit Kunden-Postfächer bereits so voll, dass sogar datenschonende Text-Emails um auf das volle Postfach hinzuweisen nicht durchgekommen sind.<br /><br />
          Das verschickte PDF hat ca. 3 MB. Wenn dein Postfach keine Nachrichten empfangen kann haben wir leider sonst keine Möglichkeiten dir eine Nachricht zu schicken, da wir nicht zu dir durchkommen.<br /><br />
          Das tut mir persönlich sehr leid, sollte irgendwo ein Fehler bei uns passiert sein - ich werde persönlich nachsehen was schiefgelaufen ist und mich darum kümmern! Schreibe bitte an <a href="mailto:support@me.jetzt" className="text-purple-600 hover:underline">support@me.jetzt</a> oder schicke eine Whatsapp Nachricht an das ME Team <a href="https://wa.me/+4368120220103" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">+4368120220103</a>
        </>
      )
    },
    { 
      q: "Hat das hier etwas mit Medizin zu tun? (NEIN!)", 
      a: "Ich, dieser Report bzw. ein eventuelles späteres Reading stellen unter keinen Umständen medizinische Beratungen dar. Ich bin kein Mediziner und behaupte auch nicht, einer zu sein. Alle Inhalte hier oder auf unseren Webseiten sind kein Ersatz für eine professionelle medizinische Beratung, Diagnose oder Behandlung. Wenn du glaubst, dass du unter physischen oder psychischen Problemen leidest kaufe hier nichts und suche unbedingt zeitnah einen Arzt auf." 
    },
    { 
      q: "Jemand hat den gleichen Geburtsnamen wie ich! Haben wir den gleichen Seelenplan?", 
      a: "Ja, die Zahlenpaare sind gleich. Trotzdem seid ihr zwei verschiedene Menschen. Kindheit, Umfeld und Entscheidungen prägen dich. Der Report ist eine Vorlage zum Nachdenken, keine Beschreibung deiner ganzen Persönlichkeit." 
    },
    { 
      q: "Was ist der Unterschied zwischen einem Seelenplan Reading und einem persönlich erstellen Horoskops", 
      a: "Der Seelenplan nutzt nur deinen Geburtsnamen. Ein Horoskop nutzt Datum, Uhrzeit und Ort deiner Geburt." 
    },
    { 
      q: "Ich wurde adoptiert und habe nun einen anderen Namen", 
      a: "Es zählt der Name aus deiner ursprünglichen Geburtsurkunde. Kennst du ihn nicht, schreib vor dem Kauf an support@me.jetzt." 
    },
    { 
      q: "Ab welchem Alter kann kann man einen Seelenplan Report / Reading buchen?", 
      a: (
        <>
          Ein Seelenplan Report und Reading ist in der Regel für Erwachsene gedacht, die bereits eine gewisse Reife und Selbstreflexion erreicht haben. Es gibt kein bestimmtes Alter, ab dem ein Seelenplan Report / Reading empfohlen wird oder nicht empfohlen wird, da jeder Mensch individuell ist und unterschiedliche Bedürfnisse hat.<br /><br />
          Jedoch sollten Personen, die sich für den Seelenplan interessieren, in der Lage sein, sich auf den Prozess einzulassen und bereit sein, sich mit ihren Lebenserfahrungen auseinanderzusetzen. Es kann daher sinnvoll sein, erst ab einem gewissen Alter ein Seelenplan anzufordern, um eine ausreichende Reife und Lebenserfahrung zu haben, um den Prozess vollständig zu verstehen und davon zu profitieren.<br /><br />
          In der Regel empfehlen ich ein Seelenplan Reading für Erwachsene ab einem Alter von 18 Jahren oder älter. Wenn jedoch ein Jugendlicher oder ein Kind ein Seelenplan Reading wünscht, kann dies natürlich gerne stattfinden.
        </>
      ) 
    },
    { 
      q: "Wenn ich den Seelenplan Report storniere, verliere ich auch Zugang zu allen Bonussen?", 
      a: "Selbstverständlich." 
    },
    { 
      q: "Meine Geburtsurkunde ist aus einem Nicht-Latainischen Schriftsystem (Chinesisch, Kyrillisch, etc.)", 
      a: (
        <>
          Falls der Name nicht in lateinische Buchstaben (darin bin ich ausgebildet) geschrieben ist, könnte es erforderlich sein, ihn mithilfe eines anerkannten Transliterationssystems wie dem ISO-9-System zu transkribieren und so nach der Bestellung für den Seelenplan Report einzureichen - am besten einfach mit <a href="https://translate.google.com" target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">https://translate.google.com</a><br /><br />
          Dies soll sicherstellen, dass der Name korrekt phonetisch berechnet wird. Ich empfehle auch, mit mir dann Rücksprache zu halten, um die richtige Aussprache deines Namens zu bestätigen und eventuelle kulturelle oder sprachliche Nuancen zu berücksichtigen, die die Interpretation der Bedeutung deines Namens beeinflussen können.
        </>
      ) 
    },
    { 
      q: "Was bedeutet das, wenn ich an zwei verschiedenen Stellen identische Werte habe?", 
      a: "Dann kommt dasselbe Thema an zwei Positionen vor. Lies beide Texte nacheinander. Frag dich, wo du dieses Thema aus deinem Leben kennst." 
    },
    { 
      q: "Kann man irgendwo mehr über Seelenplan erfahren?", 
      a: "Ja, im Buch von Blue Marsden. Er hat die heutige Methode entwickelt."
    },
    { 
      q: "Muss ich den Geburtstag, oder Geburtsort angeben?", 
      a: "Nein. Wir brauchen nur deinen vollständigen Geburtsnamen, so wie er in deiner Geburtsurkunde steht." 
    },
    { 
      q: "Was kann ich mit den Erkenntnissen aus der Seelenplan Methode machen?", 
      a: "Lies den Report in Ruhe. Markiere, was auf dich zutrifft. Streiche, was nicht passt. Such dir dann ein Thema aus, das du im Alltag angehen möchtest."
    },
    { 
      q: "Hat die Seelenplan Methodik etwas mit Human Design zu tun?", 
      a: "Nein. Der Seelenplan nutzt nur deinen Geburtsnamen. Human Design nutzt Datum, Uhrzeit und Ort deiner Geburt."
    },
    { 
      q: "Ist das so wie ein Birthchart Reading?", 
      a: "Nein. Ein Birthchart nutzt die Positionen der Planeten bei deiner Geburt. Der Seelenplan nutzt nur deinen Geburtsnamen."
    },
    { 
      q: "Wie wird mein Seelenplan Report zugestellt und gespeichert?", 
      a: (
        <>
          Sandra erstellt deinen Seelenplan persönlich als PDF-Dokument.<br /><br />
          Zustellung erfolgt via Mail: Für die Zustellung Des Reports nutzen wir einen individuellen Download-Link. Der Hintergrund ist einfach: In der Vergangenheit wurden PDF-Anhänge bei manchen E-Mail-Anbietern blockiert oder sind im Spam-Ordner gelandet. Über einen sicheren Download-Link stellen wir eine zuverlässige Zustellung sicher.<br /><br />
          Die Datei wird technisch über einen Google-Cloud-Dienst gespeichert und bereitgestellt. Der Zugriff erfolgt ausschließlich über den persönlichen Link, den du per E-Mail erhältst.<br /><br />
          Diese Lösung dient der stabilen Zustellbarkeit und einer reibungslosen Bereitstellung deines persönlichen Reports.
        </>
      )
    }
  ];

  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleOpen = (idx: number) => {
    setOpenIndices(prev => 
      prev.includes(idx) 
        ? prev.filter(i => i !== idx) 
        : [...prev, idx]
    );
  };

  return (
    <section id="faq" className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.1] font-light tracking-tight text-center text-slate-900 mb-12">Manchmal gestellte Fragen</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndices.includes(idx);
            return (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <button 
                type="button"
                onClick={() => toggleOpen(idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-50 transition-colors"
                aria-expanded={isOpen}
              >
                <span className="font-bold text-slate-900 pr-8">{faq.q}</span>
                <motion.div
                  initial={false}
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-slate-400 flex-shrink-0" />
                </motion.div>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: { opacity: 1, height: "auto" },
                      collapsed: { opacity: 0, height: 0 }
                    }}
                    transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                  >
                    <div className="p-6 pt-0 text-slate-600 border-t border-slate-50 leading-relaxed text-sm">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )})}
        </div>
      </div>
    </section>
  );
};

export default SoulPlanFAQ;
