import React from 'react';
import AlleErfahrungenLink from '../AlleErfahrungenLink';
import { testimonialImages } from '../TestimonialsData';
import SeelenplanAnonymQuote from '../SeelenplanAnonymQuote';
import { PRE_TESTIMONIAL_IMAGES } from '../PreTestimonial';
import { ShieldCheck, Gift, Star } from 'lucide-react';
import SectionHeading from '../../ui/SectionHeading';
import PrimaryButton from '../../ui/PrimaryButton';
import { useCheckoutUrl } from '../useCheckoutUrl';
import { getSplitTestVersion } from '../splitTest';
import { soulplanDeliveryBody, soulplanDeliveryHeading } from '../../../lib/soulplanChristmasPause';

export function LegacyHero() {
  const version = getSplitTestVersion();
  const isSylvia = version === 'sylviaschoofs' || (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('sylvia'));
  const isStefan = version === 'stefankleinbichlerlicht' || (typeof window !== 'undefined' && (window.location.pathname.toLowerCase().includes('stefan') || window.location.pathname.toLowerCase().includes('stefankleinbichlerlicht')));
  const isSpecialPartner = isSylvia || isStefan;
  const btnText = isSpecialPartner ? 'Sandra beauftragen: 25€' : 'Sandra beauftragen: 27€';
  const checkoutUrl = useCheckoutUrl('legacy_hero', btnText);
  return (
    <div className="bg-white">
      {/* 1. HERO EQUIVALENT */}
      <section className="relative overflow-hidden bg-slate-50 pt-20 pb-24 border-b border-slate-200">
        <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-purple-100/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          
          <div className="inline-flex items-center justify-center rounded-lg bg-white border border-slate-200 p-4 shadow-sm mb-10 max-w-xl mx-auto">
            <p className="text-slate-600 font-medium text-sm sm:text-base italic">
              "Was ist mein Lebenszweck?" <br />
              "Was sind meine einzigartigen Geschenke?" <br />
              "Was ist mein größtes Potential?" <br />
              <span className="font-bold text-slate-800 not-italic mt-2 block">uvm. - bekomme Antworten 👇</span>
            </p>
          </div>

          <h1 className="font-serif text-5xl md:text-6xl lg:text-[5rem] leading-[1.1] font-light tracking-tight text-purple-800 mb-8 max-w-4xl mx-auto">
            Im Einklang mit dem eigenen Seelenplan zu leben öffnet die Tore zu Liebe, Lebensfreude und Erfüllung
          </h1>

          <img 
            src="/images/68a177f845ab4_p202302soulplan-unterschrift-sandra-hirsch-202508-400px-CtnqCEDN.png" 
            alt="Sandra Hirsch Signature"
            width={400}
            height={142}
            className="h-16 w-auto mx-auto mb-16 opacity-90 object-contain drop-shadow-sm"
          />

          <div className="flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
            <div className="relative">
              <img 
                src="/images/661cd99d29744_p202302soulplan-ebook-03-mockup3-sandra-hirsch-DcjGv6NS.png" 
                alt="Seelenplan Report Preview" 
                width={500}
                height={379}
                className="max-w-[280px] sm:max-w-[320px] w-full h-auto drop-shadow-2xl" 
              />
            </div>

            <div className="flex flex-col gap-4 text-center md:text-left items-center md:items-start max-w-sm">
               <PrimaryButton as="a" href={checkoutUrl} id="legacy_hero_btn" target="_blank" rel="noopener noreferrer">
                 <div className="flex flex-col w-full">
                    <span>Sandra beauftragen: {isSpecialPartner ? '25€' : '27€'}</span>
                    <span className="text-xs sm:text-sm font-normal opacity-80 mt-1">Statt <del>67€</del></span>
                 </div>
               </PrimaryButton>
               {isSylvia && (
                 <div className="text-sm font-medium text-slate-600 text-center">
                   ✨ Exklusiv für Sylvia Schoofs Community
                 </div>
               )}
               {isStefan && (
                 <div className="text-sm font-medium text-slate-600 text-center">
                   ✨ Exklusiv für Stefan Kleinbichler Licht Community
                 </div>
               )}
               <p className="text-center text-[10px] sm:text-xs text-stone-500/80 font-medium mt-3">
                  Einmalzahlung, kein Abo, keine Folgekosten
               </p>
               
               <div className="flex gap-4 items-center justify-center md:justify-start w-full opacity-60 grayscale hover:grayscale-0 transition-all mt-2">
                 <img loading="lazy" src="/images/68d356ccca2be_arbitrary-digistore24-logo-BDbvcDHO.svg" width={150} height={24} className="h-4 w-auto" alt="Seelenplan Graphic" />
                 <img loading="lazy" src="/images/69ba96f1dd87d_zahlungen-digistore1-D36OnSEp.png" width={763} height={351} className="h-6 w-auto" alt="Seelenplan Graphic" />
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const HERO_EXCLUDED_TESTIMONIALS = [
  "/images/664f8508c5980_p202301soulplan-feedback-herchenhan-wl1xPsdv.png",
  "/images/644e0abe7e55a_p202301soulplan-feedback-rosesbackride1-D9-bnG0_.jpg",
  "/images/64e2b9eaaf7ab_p202302soulread-testimonial-sabrina1-tLPcv7h_.jpg",
  ...PRE_TESTIMONIAL_IMAGES
];

export function LegacyTestimonials() {
  const filteredTestimonials = Array.from(new Set(
    testimonialImages
      .filter(Boolean)
      .filter(img => !HERO_EXCLUDED_TESTIMONIALS.includes(img))
  ));

  return (
    <div className="bg-white">
      {/* 2. ERFAHRUNGEN GRID */}
      <section className="py-20 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-16">
               <SectionHeading level={2} align="center">Sandra Hirsch Seelenplan Erfahrungen</SectionHeading>
               <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
                 Danke an alle unsere werten KlientInnen 🙏 für euer Feedback! Schicke uns auch dein Feedback an <a href="mailto:support@me.jetzt" className="underline text-purple-600 hover:text-purple-800">support@me.jetzt</a>
               </p>
               
               <img loading="lazy"   
                 src="/images/68a179f55cd18_arbitrary-gauarantee-badge-180-white-georg-martinka-sandra-hirsch-portrait-202508-fkMNMf-R.png" 
                 className="max-w-[400px] mx-auto mt-10" 
                 alt="Georg & Sandra" 
               />
               <p className="mt-4 text-sm font-bold text-slate-800">Sandra Hirsch & Georg Martinka <span className="font-normal text-slate-500 block">(Gründer ME Community)</span></p>
            </div>

            {/* Testimonials Masonry / Grid */}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-6 mb-12 space-y-6">
               {filteredTestimonials.map((img, i) => (
                  <React.Fragment key={img}>
                  <div className="break-inside-avoid mb-6 w-full inline-block">
                     <img loading="lazy"   
                        src={img} 
                        alt={img.includes('seelenplan-report-erfahrung-doris-l') ? "Seelenplan-Report Erfahrung von Doris L." : img.includes('seelenplan-report-erfahrung-nicole-s') ? "Seelenplan-Report Erfahrung von Nicole S." : img.includes('romana-mudretzkyj') ? "Facebook-Kommentar von Romana Mudretzkyj zum Seelenplan" : img.includes('renata-foehn') ? "Seelenplan Report Erfahrung von Renata Föhn" : img.includes('amely-friedenstaube') ? "Facebook-Kommentar von Amely Friedenstaube zum Seelenplan" : img.includes('isabelle-hetzler') ? "Facebook-Kommentar von Isabelle Hetzler zum Seelenplan" : img.includes('beate-m') ? "Seelenplan Report Erfahrung von Beate M." : img.includes('leandra') ? "Facebook-Kommentar von Leandra Schmetterling zum Seelenplan" : `Testimonial Feedback ${i + 1}`}
                        className="w-full h-auto block" 
                     />
                  </div>
                  {img.includes('seelenplan-report-erfahrung-nicole-s') ? <SeelenplanAnonymQuote /> : null}
                  </React.Fragment>
               ))}
            </div>
            <AlleErfahrungenLink />
         </div>
      </section>
    </div>
  );
}

export function LegacyBonus() { 
  return (
    <div className="bg-white">
      {/* 4. BONUS M+H+B */}
      <section className="py-20 bg-white relative overflow-hidden border-b border-slate-200">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="bg-white rounded-3xl p-8 md:p-16 border-2 border-dashed border-amber-400 shadow-lg flex flex-col items-center gap-12 max-w-4xl mx-auto text-center">
               
               <div className="w-full space-y-6">
                  <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                     <Gift size={16} />
                     Inkludierter Bonus (Wert 297€)
                  </div>
                  <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.1] font-light tracking-tight text-purple-900">
                     Der Herzens-Business Kongress <span className="underline decoration-amber-400 decoration-4">mit 100 Speakern</span>
                  </h2>
                  <p className="text-slate-700 text-lg leading-relaxed max-w-2xl mx-auto">
                     Downloade den Mind+Heart+Business-Kongress und lasse dich von 100 ExpertInnen wie Kurt Tepperwein, Bahar Yilmaz, Lea Hamann, Bruno Würtenberger uvm. an die Hand nehmen, wenn du lernen möchtest, wie du mit deinen Gaben die Welt veränderst.
                  </p>
                  <p className="font-medium text-lg pt-4">
                     <s className="text-red-500 italic mr-2">Normalpreis: 297€</s> 
                     <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-1 rounded">Kostenlos inkludiert!</span>
                  </p>
               </div>

               <div className="w-full max-w-3xl relative">
                  <img loading="lazy"   
                     src="/images/62a8ae95c3f5d_p202004meditationpackage-graphicriver-3gn38k6g-clay-device-screen-mockup-scene-9-sleep-plus-bonus-3k-ob1uYqVE.png" 
                     className="w-full drop-shadow-2xl mx-auto" 
                     alt="Kongress Mockup" 
                  />
               </div>

            </div>
         </div>
      </section>
    </div>
  ); 
}

export function LegacyMethodik() { 
  return (
    <div className="bg-white">
      {/* 5. METHODIK & VIDEO */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.1] font-light tracking-tight text-slate-900 mb-6">Was sind Seelenpläne?</h2>
            
            <div className="max-w-4xl mx-auto text-left space-y-6 text-slate-600 text-[15px] sm:text-base md:text-lg leading-relaxed mb-16 px-4">
               <p>
                  Ein Seelenplan ist eine Deutung deines vollständigen Geburtsnamens. Er dient der Selbstreflexion.
               </p>
            </div>

            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.1] font-light tracking-tight text-slate-900 mb-10">Was ist die Methodik?</h2>
            
            <div className="max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl bg-black aspect-video mb-12">
               {/* Youtube Video */}
               <iframe 
                  loading="lazy"
                  className="w-full h-full" 
                  src="https://www.youtube-nocookie.com/embed/XHJ2_j64cYU?controls=1&modestbranding=1" 
                  allowFullScreen 
                  title="Methodology Video" 
               />
            </div>

            <div className="max-w-3xl mx-auto text-left space-y-4 text-slate-600 text-[15px] sm:text-base md:text-lg px-4">
               <p>
                  Dein Report beschreibt Herausforderungen, Talente und Ziele. Du nutzt ihn, um über dich nachzudenken.
               </p>

               <div className="pt-8 border-t border-slate-200 mt-8 space-y-4">
                 <h4 className="font-bold text-slate-800 mb-2 mt-6">Woher kommt die Methode?</h4>
                 <p>
                    Die Methode deutet Buchstaben als Zahlen. Ihre Grundlage ist das hebräische Alphabet mit 22 Buchstaben. Der Amerikaner Frank Alper (1930–2007) hat daraus ein System entwickelt. Der Brite Blue Marsden hat es zur heutigen Methode ausgebaut. Sandra arbeitet nach Blue Marsden.
                 </p>
               </div>
            </div>
         </div>
      </section>
    </div>
  ); 
}

export function LegacyPotential() { 
  return (
    <div className="bg-white">
      {/* 6. DIE 4 FRAGEN (POTENTIAL) */}
      <section className="py-20 bg-white">
         <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
               
               {/* Card 1 */}
               <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 flex flex-col text-center shadow-sm">
                  <img loading="lazy"   src="/images/633693404a9a1_koenigsweg-sacred-geometry-2-D5by-q_U.png" width={80} height={80} className="w-20 h-20 mx-auto mb-6 opacity-80"  alt="Seelenplan Graphic" />
                  <p className="text-slate-400 font-bold uppercase text-xs tracking-wider mb-2">Du bekommst Antwort auf die Frage</p>
                  <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl leading-[1.2] font-light tracking-tight text-slate-900 mb-6 px-4">Was ist mein Lebenszweck?</h3>
                  <p className="text-slate-600 leading-relaxed text-sm md:text-base flex-grow text-left">
                     Was ist dir im Leben wirklich wichtig? Der Report gibt dir dazu eine schriftliche Deutung und Anstöße zum Nachdenken. Die Antwort findest du selbst.
                  </p>
               </div>

               {/* Card 2 */}
               <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 flex flex-col text-center shadow-sm">
                  <img loading="lazy"   src="/images/6336934025b54_koenigsweg-sacred-geometry-4-BYdNy8fw.png" width={80} height={80} className="w-20 h-20 mx-auto mb-6 opacity-80"  alt="Seelenplan Graphic" />
                  <p className="text-slate-400 font-bold uppercase text-xs tracking-wider mb-2">Du bekommst Antwort auf die Frage</p>
                  <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl leading-[1.2] font-light tracking-tight text-slate-900 mb-6 px-4">Wie kann ich Herausforderungen meistern?</h3>
                  <p className="text-slate-600 leading-relaxed text-sm md:text-base flex-grow text-left">
                     Welche Themen kehren in deinem Leben immer wieder? Der Report beschreibt zwei Herausforderungen. Du vergleichst sie mit deinen eigenen Erfahrungen.
                  </p>
               </div>

               {/* Card 3 */}
               <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 flex flex-col text-center shadow-sm">
                  <img loading="lazy"   src="/images/6336933fa1654_koenigsweg-sacred-geometry-3-BRs6oY2l.png" width={80} height={80} className="w-20 h-20 mx-auto mb-6 opacity-80"  alt="Seelenplan Graphic" />
                  <p className="text-slate-400 font-bold uppercase text-xs tracking-wider mb-2">Du bekommst Antwort auf die Frage</p>
                  <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl leading-[1.2] font-light tracking-tight text-slate-900 mb-6 px-4">Was sind meine einzigartigen Geschenke?</h3>
                  <p className="text-slate-600 leading-relaxed text-sm md:text-base flex-grow text-left">
                     Was kannst du gut, ohne es zu merken? Der Report beschreibt zwei Talente. Du prüfst, wo du sie im Alltag schon nutzt.
                  </p>
               </div>

               {/* Card 4 */}
               <div className="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-100 flex flex-col text-center shadow-sm">
                  <img loading="lazy"   src="/images/6336933f222b6_koenigsweg-sacred-geometry-1-CjIgBa-I.png" width={80} height={80} className="w-20 h-20 mx-auto mb-6 opacity-80"  alt="Seelenplan Graphic" />
                  <p className="text-slate-400 font-bold uppercase text-xs tracking-wider mb-2">Du bekommst Antwort auf die Frage</p>
                  <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl leading-[1.2] font-light tracking-tight text-slate-900 mb-6 px-4">Was ist mein größtes Potential?</h3>
                  <p className="text-slate-600 leading-relaxed text-sm md:text-base flex-grow text-left">
                     Wohin möchtest du dich entwickeln? Der Report beschreibt zwei Ziele und fasst alles in einer siebten Position zusammen.
                  </p>
               </div>

            </div>
         </div>
      </section>
    </div>
  ); 
}

export function LegacyLieferung() { 
  return (
    <div className="bg-white">
      {/* 7. LIEFERUNG & APP */}
      <section className="py-20 bg-slate-900 relative border-t-8 border-cyan-500 overflow-hidden text-center z-10">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[400px] bg-cyan-900/30 rounded-full blur-[100px] -z-10 pointer-events-none" />
         
         <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-20">
            <div className="mb-16">
               <div className="w-16 h-16 mx-auto bg-cyan-500/20 rounded-full flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
               </div>
               <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.1] font-light tracking-tight text-white mb-6">{soulplanDeliveryHeading()}</h2>
               <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed px-4">
                  {soulplanDeliveryBody()}
               </p>
            </div>
         </div>
      </section>
    </div>
  ); 
}

export function LegacyGarantie() { 
  return (
    <div className="bg-white">
      {/* 8. GARANTIE */}
      <section className="py-24 bg-amber-400 border-y border-amber-500 relative overflow-hidden text-slate-900">
         <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center">
            <img loading="lazy"   
               src="/images/6226e8839cc47_arbitrary-gauarantee-badge-180-Bm2TI7AN.png" 
               alt="180 Tage Garantie"
               width={300}
               height={287}
               className="w-28 h-auto mx-auto mb-8 drop-shadow-xl"
            />
            <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.1] font-light tracking-tight mb-8">
               #happyME Garantie
            </h2>
            <p className="text-[15px] sm:text-base md:text-lg md:text-xl font-medium leading-relaxed max-w-3xl mx-auto mb-6 px-4">
               Wo oftmals nur 14 Tage gesetzliche Rückgabefrist angeboten werden, BIETEN WIR 180 TAGE Geld-zurück-Garantie ohne "Wenn und Aber" (das ist 13 mal mehr als üblich - mehr Tage erlaubt mir mein Zahlungsanbieter nicht), damit du auch mehr als genug Zeit hast ALLES zu integrieren. Nicht zurfrieden? Ein Mail an support@me.jetzt reicht.
            </p>
            <p className="text-[15px] sm:text-base md:text-lg md:text-xl font-medium leading-relaxed max-w-3xl mx-auto mb-6 px-4">
               Mit deinem Kauf erhältst du auch Vergünstigungen für aus der ME-Community. Diese kannst du bei neuen Produkten einlösen und so sparen. Eine einfache Möglichkeit, Teil unserer Entwicklungen zu bleiben und von exklusiven Vorteilen zu profitieren.
            </p>
         </div>
      </section>
    </div>
  ); 
}

export function LegacyCTA() { 
  const version = getSplitTestVersion();
  const isSylvia = version === 'sylviaschoofs' || (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('sylvia'));
  const isStefan = version === 'stefankleinbichlerlicht' || (typeof window !== 'undefined' && (window.location.pathname.toLowerCase().includes('stefan') || window.location.pathname.toLowerCase().includes('stefankleinbichlerlicht')));
  const isSpecialPartner = isSylvia || isStefan;
  const btnText = isSpecialPartner ? 'Mit Geld-zurück-Garantie bestellen (25€)' : 'Mit Geld-zurück-Garantie bestellen (27€)';
  const checkoutUrl = useCheckoutUrl('legacy_cta', btnText);
  return (
    <div className="bg-white">
      {/* 9. BOTTOM CTA */}
      <section className="pt-20 pb-8 md:pb-12 bg-slate-50 border-b border-slate-200">
         <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-8">
            <div className="inline-flex justify-center flex-col items-center">
               <ShieldCheck className="w-12 h-12 text-emerald-500 mb-4" />
               <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-[1.1] font-light tracking-tight text-slate-800">100% risikofrei</h2>
            </div>
            <p className="text-lg text-slate-600 px-4">
               Sollte dir meine Arbeit nicht gefallen bekommst du gerne <span className="font-bold underline">alles zurück</span>. Garantiert über Zahlungsanbieter digistore24.com.
            </p>

            <PrimaryButton as="a" href={checkoutUrl} id="legacy_cta_btn" target="_blank" rel="noopener noreferrer">
               {btnText}
            </PrimaryButton>
            {isStefan && (
               <div className="mt-2 text-sm font-medium text-slate-600 text-center">
                 ✨ Exklusiv für Stefan Kleinbichler Licht Community
               </div>
            )}
            {isSylvia && (
               <div className="mt-2 text-sm font-medium text-slate-600 text-center">
                 ✨ Exklusiv für Sylvia Schoofs Community
               </div>
            )}
               <p className="text-center text-[10px] sm:text-xs text-stone-500/80 font-medium mt-3">
                  Einmalzahlung, kein Abo, keine Folgekosten
               </p>

            <div className="mt-4 bg-purple-50 border border-purple-100 px-5 py-4 rounded-xl max-w-md mx-auto text-center relative shadow-sm">
              {isStefan ? (
                <p className="text-[13px] text-purple-950 font-medium leading-relaxed italic">
                  "Exklusiv für die Community von <strong>Stefan Kleinbichler Licht</strong>: Sichere dir dieses besondere Angebot für nur <strong>25€</strong> statt 67€ (Gutscheincode <strong>SoulPlanStefanLicht</strong> bereits im Link aktiviert) und starte risikofrei!" ✨ <span className="font-semibold block mt-1 text-purple-700 not-italic">— Deine Sandra</span>
                </p>
              ) : isSylvia ? (
                <p className="text-[13px] text-purple-950 font-medium leading-relaxed italic">
                  "Exklusiv für die Community von <strong>Sylvia Schoofs</strong>: Sichere dir dieses besondere Angebot für nur <strong>25€</strong> statt 67€ (Gutscheincode <strong>SoulPlanSylvia</strong> bereits im Link aktiviert) und starte risikofrei!" ✨ <span className="font-semibold block mt-1 text-purple-700 not-italic">— Deine Sandra</span>
                </p>
              ) : (
                <p className="text-[13px] text-purple-950 font-medium leading-relaxed italic">
                  "Weil ich mein großes Jubiläum von über <strong>1.000 Auswertungen</strong> feiere, möchte ich diesen besonderen Meilenstein mit dir teilen. Sichere dir das Angebot jetzt und starte risikofrei!" ✨ <span className="font-semibold block mt-1 text-purple-700 not-italic">— Deine Sandra</span>
                </p>
              )}
            </div>

            <div className="pt-8 flex flex-col items-center justify-center opacity-60">
               <img loading="lazy" src="/images/68d356ccca2be_arbitrary-digistore24-logo-BDbvcDHO.svg" width={150} height={24} className="h-4 w-auto mb-4" alt="Seelenplan Graphic" />
               <img loading="lazy" src="/images/69ba96f1dd87d_zahlungen-digistore1-D36OnSEp.png" width={763} height={351} className="w-[200px] h-auto" alt="Seelenplan Graphic" />
            </div>
         </div>
      </section>
    </div>
  ); 
}
