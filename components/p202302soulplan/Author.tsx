import React from 'react';
import { Award, Sparkles } from 'lucide-react';

const Author: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-32 lg:py-40 bg-slate-900 text-slate-300 overflow-hidden relative">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-purple-900/20 rounded-full blur-[100px] sm:blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-pink-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-start gap-12 sm:gap-16">
          
          {/* Portrait Column (Sticky on Desktop) */}
          <div className="w-full lg:w-5/12 lg:sticky lg:top-24 relative max-w-sm sm:max-w-md lg:max-w-none mx-auto">
            <div className="relative z-10 rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl border border-slate-700 group bg-slate-800">
              <img 
                src="/images/202403MelayaSandraHirsch-DSC00251-small-CYUyAkON.JPG" 
                alt="Sandra" 
                width={480}
                height={600}
                loading="lazy"
                className="w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
              
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-white font-serif text-2xl sm:text-3xl mb-1">Sandra</p>
                <p className="text-purple-400 font-medium tracking-wide uppercase text-xs sm:text-sm mb-4">Certified Seelenplan Practitioner</p>
                <div className="h-1 w-12 bg-purple-500 rounded-full" />
              </div>
            </div>
            
            {/* Float Badge */}
            <div className="absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-6 bg-white text-slate-900 p-4 sm:p-6 rounded-xl sm:rounded-2xl shadow-xl hidden sm:block border border-slate-100 max-w-[180px] sm:max-w-[240px]">
              <div className="flex items-center gap-3 mb-2">
                <div className="bg-purple-100 p-2 rounded-full text-purple-600">
                  <Award size={16} className="sm:w-[20px] sm:h-[20px]" />
                </div>
                <p className="font-bold text-base sm:text-lg leading-tight">Zertifiziert</p>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 leading-relaxed">Certified Seelenplan Practitioner</p>
            </div>
          </div>

          {/* Text Column (Blog Post Flow) */}
          <div className="w-full lg:w-7/12 space-y-6 sm:space-y-8 text-left">

            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.1] font-light tracking-tight text-white">
              Hallo, ich bin <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Sandra</span>
            </h2>
            
            <div className="space-y-6 text-base sm:text-lg leading-relaxed text-slate-300 font-light">
              <p>
                Seit 2001 begleite ich Menschen und Tiere. Ich schaue mit dir auf deine Themen, Talente, Herausforderungen und Entwicklungsmöglichkeiten.
              </p>

              <p>
                Meine Arbeit verbindet sehr unterschiedliche Erfahrungsfelder: Polizei, Sterbebegleitung, Naturheilkunde, Sichtbarkeit, Mentoring, Körpererfahrung, Gemeinschaftsarbeit und die Verbindung zwischen Mensch und Tier.
              </p>
              
              {/* Georg's Testimonial / Editorial Quote */}
              <div className="bg-slate-800/50 border-l-4 border-purple-500 p-6 rounded-r-xl">
                <h4 className="text-white font-bold flex items-center gap-2 mb-2">
                  Eine Urkraft mit Herz
                </h4>
                <p className="text-sm mb-3 italic text-slate-400/90 leading-relaxed">
                  "Sandra Hirsch ist eine Urkraft mit Herz – tief verbunden, klar im Geist, wild im Schöpfen. Ein Phönix in Menschengestalt, der sich immer wieder neu erfindet und aus jedem Umbruch ein Geschenk macht. Sie verwandelt Chaos in Klarheit, Schmerz in Weisheit und Ideen in Wirkung. Sandra ist Mentorin und Visionärin, intuitiv und gleichzeitig glasklar im Tun. Ihr Herz schlägt für Wahrheit, und ihre Worte wecken. Sie erschafft keine simplen Angebote – sie hinterlässt Spuren. Sie baut keine Community – sie ruft eine Bewegung ins Leben. Jedes Projekt, das sie berührt, flüstert: „Es gibt immer einen Weg.“ Sandra ist hier, um zu erinnern. Zu inspirieren. Zu führen. Und das tut sie mit Klarheit und Tiefe."
                </p>
                <p className="text-sm font-medium text-purple-300">
                  – Georg Martinka, Gründer ME Community
                </p>
              </div>

              <p className="font-serif text-xl sm:text-2xl text-white mt-8 mb-4 border-b border-slate-800 pb-2">
                Mein Weg führte mich durch sehr unterschiedliche Erfahrungsräume
              </p>

              <p>
                Ich war <strong>Polizeibeamtin</strong> und habe dort gelernt, auch in angespannten Situationen klar, ruhig und präsent zu bleiben. Diese Erfahrung prägt meine Arbeit bis heute. Sie hat mir gezeigt, wie wichtig Klarheit, innere Stabilität und ein guter Blick für Menschen sind.
              </p>

              <p>
                Später habe ich Menschen als ausgebildete <strong>Hospizbegleiterin</strong> auf ihrem letzten Lebensweg begleitet. Diese Arbeit hat meinen Blick auf das Leben, auf Übergänge und auf das Wesentliche stark geprägt.
              </p>

              <p>
                Als <strong>Naturheilkundeberaterin</strong> habe ich Menschen auf ihrem Weg zu mehr körperlichem Wohlbefinden unterstützt. Dabei war für mich immer wichtig, den Menschen nicht nur über einzelne Symptome zu betrachten, sondern Körper, Seele und Lebenssituation gemeinsam wahrzunehmen.
              </p>

              <p>
                Als <strong>Sichtbarkeitscoach und ME Mentorin</strong> begleite ich Menschen dabei, ihre Berufung klarer zu erkennen, sich mit ihrem Wirken zu zeigen und aus inneren Erfahrungen einen stimmigen Ausdruck nach außen zu entwickeln.
              </p>

              <p>
                Als <strong>Veranstalterin</strong> habe ich Räume für Körpererfahrung, Begegnung und Gemeinschaft geschaffen. Auch dort ging es immer darum, Menschen wieder näher zu sich selbst, zu ihrem Körper und zu ihrer eigenen Wahrnehmung zu führen.
              </p>

              <p>
                Als <strong>Pferdefrau</strong> arbeite ich seit vielen Jahren mit der besonderen Verbindung zwischen Mensch und Pferd. Pferde zeigen sehr direkt, wo ein Mensch klar ist, wo Unsicherheit entsteht und wo mehr Verbindung möglich wird.
              </p>

              {/* --- Embedded Image in-between (Simple, clean, blog-style - NOT inside a tile/card) --- */}
              <img 
                src="/images/p202302soulplan-about-sandra-hirsch.png" 
                alt="Sandra" 
                width={800}
                height={533}
                loading="lazy"
                className="w-full h-auto my-8 object-cover"
                referrerPolicy="no-referrer"
              />

              <p>
                Ich bin außerdem <strong>Mama einer wundervollen Tochter</strong>. Auch dadurch ist mir wichtig, dass tiefe innere Arbeit nicht abgehoben bleibt. Sie muss im echten Leben tragen: in Beziehungen, in Familie, im Beruf, in Entscheidungen und in der Art, wie wir unseren Alltag gestalten.
              </p>

              <p>
                Heute arbeite ich ortsunabhängig und selbstbestimmt. Dieser Weg ist für mich nicht nur ein äußeres Lebensmodell. Er ist Teil meiner eigenen Entwicklung geworden.
              </p>

              <p>
                Ich weiß aus eigener Erfahrung, wie wichtig es ist, den inneren Ruf nicht nur zu hören, sondern ihm Schritt für Schritt Form zu geben. Im Leben. Im Beruf. Im eigenen Wirken.
              </p>

              <p>
                Deshalb begleite ich auch Menschen, die ihre Berufung, ihre Selbstständigkeit oder ihren eigenen Ausdruck klarer ausrichten möchten. Menschen, die spüren, dass ihre persönliche Tiefe nicht getrennt von ihrem Beruf, ihrem Alltag oder ihrem Wirken stehen soll.
              </p>

              <p>
                Viele Menschen kommen zu mir, weil sie ihren Seelenplan besser verstehen möchten. Im Seelenplan-Report wird sichtbar, welche Herausforderungen, Talente und Ziele im Geburtsnamen angelegt sind und wie sich diese Themen im eigenen Leben zeigen können.
              </p>

              <p>
                Dabei geht es nicht nur um Information. Es geht darum, die eigenen Muster besser einordnen zu können, die eigenen Fähigkeiten ernster zu nehmen und den nächsten Schritt klarer zu sehen.
              </p>

              <p>
                Für manche entsteht dadurch ein neuer Blick auf bisherige Lebenserfahrungen. Für andere wird deutlicher, warum bestimmte Themen immer wieder auftauchen. Und wieder andere erkennen, dass ihre Sensibilität, ihre Interessen, ihre Sehnsucht nach Sinn oder ihr Wunsch nach freiem Wirken schon lange Teil ihres Weges waren.
              </p>

              <p>
                Meine Arbeit ist klar, praktisch und persönlich. Ich möchte nicht, dass Menschen nach einer Begleitung mit schönen Worten zurückbleiben. Mir ist wichtig, dass Erkenntnisse im Alltag ankommen: in Entscheidungen, in Beziehungen, im Körpergefühl, in der beruflichen Ausrichtung und im eigenen Ausdruck.
              </p>

              <p className="bg-purple-950/40 border-l-4 border-purple-400 p-6 rounded-r-xl text-slate-300">
                Darum beginnt jede tiefere Zusammenarbeit mit mir mit einem persönlichen Seelenplan-Report. Er beschreibt Herausforderungen, Talente und Ziele, die nach dieser Methode zu deinem Geburtsnamen gehören. Du prüfst selbst, was davon auf dich zutrifft. Wer danach tiefer eintauchen möchte, kann diesen Weg in einem persönlichen Reading mit mir weiter erforschen.
              </p>

              {/* Signature Image */}
              <div className="pt-4">
                <img 
                  src="/images/68a177f845ab4_p202302soulplan-unterschrift-sandra-hirsch-202508-400px-CtnqCEDN.png" 
                  alt="Sandra Hirsch Unterschrift" 
                  width={400}
                  height={142}
                  loading="lazy"
                  className="h-16 w-auto opacity-80 invert brightness-0" 
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            
            {/* Certifications and Badges */}
            <div className="pt-8 border-t border-slate-800 grid sm:grid-cols-2 gap-6">
              <div className="flex gap-4 items-center">
                <div className="bg-slate-800 p-2.5 rounded-lg text-purple-400">
                  <Award size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Zertifiziert</h4>
                  <p className="text-xs text-slate-500">Seelenplan Practitioner</p>
                </div>
              </div>
              
              <div className="flex gap-4 items-center">
                <div className="bg-slate-800 p-2.5 rounded-lg text-pink-400">
                  <Sparkles size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Mentoring</h4>
                  <p className="text-xs text-slate-500">The ME Method Mentor</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Author;
