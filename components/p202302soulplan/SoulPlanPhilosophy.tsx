import React from "react";
import SectionHeading from "../ui/SectionHeading";

const SoulPlanPhilosophy: React.FC = () => {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 space-y-16 lg:space-y-32">
        {/* Section 1 */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-2xl md:rounded-3xl overflow-hidden aspect-[4/3]">
              <img 
                loading="lazy" 
                src="/images/64f01f6d64824_p202301soulplan-portrait-of-a-man-and-woman-in-their-40ies-looking2-C-2Qvw5u.jpg"
                alt="Mann und Frau schauen reflektierend"
                width={600}
                height={450}
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-6">
            <SectionHeading level={2}>
              Was dein Geburtsname{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 italic">
                mit dem Report zu tun hat
              </span>
            </SectionHeading>
            <div className="space-y-4 text-lg text-slate-600 leading-relaxed -mt-4">
              <p>
                Grundlage ist dein vollständiger Geburtsname. Jeder Buchstabe bekommt nach festen Regeln einen Zahlenwert. Daraus ergeben sich sieben Positionen mit je einem Zahlenpaar.
              </p>
              <p>
                Zu jeder Position bekommst du einen Text. Du liest ihn und fragst dich: Trifft das auf mich zu?
              </p>
            </div>
          </div>
        </div>

        {/* Section 2 */}
        <div className="flex flex-col-reverse lg:flex-row gap-8 lg:gap-12 items-center">
          <div className="w-full lg:w-1/2 space-y-6">
            <SectionHeading level={2}>
              Warum dein{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 italic">
                Geburtsname?
              </span>
            </SectionHeading>
            <div className="space-y-4 text-base sm:text-lg text-slate-600 leading-relaxed -mt-4">
              <p>
                Die Methode rechnet nur mit dem Namen aus deiner ursprünglichen Geburtsurkunde, mit allen Vornamen.
              </p>
              <p>
                Ein Name nach einer Heirat oder ein Spitzname zählt nicht.
              </p>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <img 
                src="/images/64f0190152c5d_p202301soulplan-parents-loog-at-their-new-born1-CunR8wCA.jpg"
                alt="Eltern schauen ihr Neugeborenes an"
                width={600}
                height={450}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>

        {/* Section 3 */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
              <img 
                src="/images/64f03ccdd2aba_p202301soulplan-celestial-being-incarnation-cosmic-vibration-epic1-DNnZZkwZ.jpg"
                alt="Aquarell einer Frau mit geschlossenen Augen in Violett und Rosa"
                width={600}
                height={450}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="w-full lg:w-1/2 space-y-6">
            <SectionHeading level={2}>
              Das steht in{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 italic">
                deinem Report
              </span>
            </SectionHeading>
            <div className="space-y-4 text-lg text-slate-600 leading-relaxed -mt-4">
              <p>
                Sieben Positionen: zwei Herausforderungen, zwei Talente, zwei Ziele und eine Zusammenfassung in der Mitte.
              </p>
              <p>
                Zu jeder Position gibt es eine schriftliche Deutung. Dazu bekommst du Affirmationen für den Alltag.
              </p>
              <p>
                Ein Programm berechnet die Zahlen aus deinem Namen. Sandra erstellt die Deutung persönlich.
              </p>
              <p>
                Der Report sagt keine Zukunft voraus. Er stellt keine Diagnose.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoulPlanPhilosophy;
