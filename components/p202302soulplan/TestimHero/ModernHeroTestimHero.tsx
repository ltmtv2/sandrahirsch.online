import React, { useState } from "react";
import SectionHeading from "../../ui/SectionHeading";
import PrimaryButton from "../../ui/PrimaryButton";
import { useCheckoutUrl } from '../useCheckoutUrl';
import { getSplitTestVersion } from '../splitTest';
import { useHeroTitleSplitTest } from '../heroSplitTest';
import {
  SEELENPLAN_HERO_IFRAME_SRC,
  SEELENPLAN_HERO_POSTER_IFRAME_SRC,
  useLoadSeelenplanHeroVideoImmediately,
} from '../seelenplanHeroVideo';

export default function ModernHeroTestimHero({ 
  customTitle, 
  hideIntroQuestions,
  customIntroQuestions,
  isSylvia: isSylviaProp,
  isStefan: isStefanProp,
  isLos
}: { 
  customTitle?: React.ReactNode; 
  hideIntroQuestions?: boolean;
  customIntroQuestions?: React.ReactNode;
  isSylvia?: boolean;
  isStefan?: boolean;
  isLos?: boolean;
}) {
  const { titleNode: splitTestTitleNode } = useHeroTitleSplitTest();
  const version = getSplitTestVersion();
  const isSylvia = isSylviaProp !== undefined ? isSylviaProp : (version === 'sylviaschoofs' || (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('sylvia')));
  const isStefan = isStefanProp !== undefined ? isStefanProp : (version === 'stefankleinbichlerlicht' || (typeof window !== 'undefined' && (window.location.pathname.toLowerCase().includes('stefan') || window.location.pathname.toLowerCase().includes('stefankleinbichlerlicht'))));

  // Dynamic Headline Logic for /los
  let dynamicTitle: React.ReactNode | undefined = customTitle;
  let dynamicIntro: React.ReactNode | undefined = customIntroQuestions;
  
  if (isLos && typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const refParam = params.get('ref');
    
    if (refParam === 'DeinWegWirdKlarer') {
      dynamicTitle = (
        <>
          Mach sichtbar, was verborgen war: Deine Analyse bringt dir{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 italic">
            Ordnung und Klarheit
          </span>{" "}
          für deinen Weg.
        </>
      );
      dynamicIntro = (
        <>
          <p className="mb-0 text-xs sm:text-[13px] md:text-sm">
            "Welche Geschichte läuft in meinem Leben{" "}
            <strong className="font-semibold not-italic">jetzt aus</strong>?"
          </p>
          <p className="mb-0 text-xs sm:text-[13px] md:text-sm">
            "Welche tiefe Wahrheit braucht endlich{" "}
            <strong className="font-semibold not-italic">mehr Raum</strong>?"
          </p>
          <p className="text-[11px] sm:text-xs md:text-[13px] mt-1.5 not-italic">
            Erkennen. Ordnen. Und bewusst <strong>LOS</strong>lassen 👇
          </p>
        </>
      );
    } else if (refParam === 'GeldBlockade') {
      dynamicTitle = (
        <>
          Schluss mit dem ständigen{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 italic">
            Mangeldenken
          </span>
        </>
      );
    }
  }

  const heroBtnText = isSylvia || isStefan ? 'Sandra beauftragen: 25€' : 'Sandra beauftragen: 27€';
  const checkoutUrl = useCheckoutUrl('hero', heroBtnText);
  const loadHeroVideoImmediately = useLoadSeelenplanHeroVideoImmediately();
  const [posterClicked, setPosterClicked] = useState(false);
  const showPlayer = loadHeroVideoImmediately || posterClicked;
 return (
  <section 
   className="relative overflow-hidden pt-[52px] md:pt-[68px] pb-8 md:pb-12 w-full bg-[#faf8f5] bg-top bg-no-repeat bg-[length:100%_auto]"
   style={{ backgroundImage: "url('/images/66e326ae81edb_c202409souljourney-background_1.jpg')" }}
  >
   {/* 10% White Overlay */}
   <div className="absolute inset-0 bg-white/10 pointer-events-none z-0" />

   {/* Bottom Fade */}
   <div className="absolute inset-x-0 bottom-0 h-48 md:h-64 bg-gradient-to-t from-[#faf8f5] to-transparent pointer-events-none z-0" />

   {/* Decorative background elements */}
   <div className="absolute inset-x-0 top-0 h-96 bg-gradient-to-b from-purple-100/50 to-transparent" />
   <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-200/40 rounded-full blur-3xl opacity-50 pointer-events-none" />
   <div className="absolute top-48 -left-24 w-72 h-72 bg-emerald-200/40 rounded-full blur-3xl opacity-50 pointer-events-none" />

   <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* Top Centered Header Area */}
    <div className="mx-auto text-center mb-0 md:mb-4 lg:mb-8">
     {dynamicIntro ? (
      <div className="text-slate-600/90 font-medium italic mb-4 md:mb-6 leading-snug">
       {dynamicIntro}
      </div>
     ) : !hideIntroQuestions ? (
      <div className="text-slate-600/90 font-medium italic mb-4 md:mb-6 leading-snug">
       <p className="mb-0 text-xs sm:text-[13px] md:text-sm">
        "Was ist mein{" "}
        <strong className="font-semibold not-italic">Lebenszweck</strong>
        ?"
       </p>
       <p className="mb-0 text-xs sm:text-[13px] md:text-sm">
        "Was sind meine einzigartigen{" "}
        <strong className="font-semibold not-italic">Geschenke</strong>?"
       </p>
       <p className="mb-0 text-xs sm:text-[13px] md:text-sm">
        "Was ist mein{" "}
        <strong className="font-semibold not-italic">
         größtes Potential
        </strong>
        ?"
       </p>
       <p className="text-[11px] sm:text-xs md:text-[13px] mt-1.5 not-italic">
        uvm. - bekomme Antworten 👇
       </p>
      </div>
     ) : null}

     <SectionHeading
      level={1}
      className="!leading-[1.05] text-[28px] sm:text-4xl md:text-5xl font-serif lg:px-4"
      align="center"
     >
      {dynamicTitle || splitTestTitleNode}
     </SectionHeading>
    </div>

    {/* Two Columns Layout */}
    <div className="-mt-4 md:mt-0 grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-20 items-center lg:items-start">
     {/* Left Column: Video & Author */}
     <div className="flex flex-col items-center">
      {/* Video Container */}
      <div className="relative w-full aspect-video rounded-xl md:rounded-2xl overflow-hidden shadow-2xl bg-black mb-4 md:mb-5 group">
       {!showPlayer ? (
        <div 
         className="absolute inset-0 w-full h-full cursor-pointer flex items-center justify-center group"
         onClick={() => setPosterClicked(true)}
        >
         <img src="/images/p202302soulplan-wistia-preload-3ubDcfAN.jpg"
          alt="Video zur Analyse abspielen"
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90"
         />
        </div>
       ) : (
        <iframe
         src={loadHeroVideoImmediately ? SEELENPLAN_HERO_IFRAME_SRC : SEELENPLAN_HERO_POSTER_IFRAME_SRC}
         title="Video zur Analyse"
         allow="autoplay; fullscreen"
         className="absolute inset-0 w-full h-full border-0"
        ></iframe>
       )}
      </div>

      {/* Author Info */}
      <div className="text-center px-4 mb-0">
       <p className="text-xs md:text-sm text-slate-700 font-medium leading-relaxed">
        Sandra Hirsch - die bekannteste{" "}
        <br className="hidden sm:block" />
        Expertin für Analysen in 🇩🇪🇦🇹🇨🇭 mit über 1000 persönlichen Auswertungen
       </p>
      </div>
     </div>

     {/* Right Column: Offer Card */}
     <div className="flex flex-col items-center text-center w-full max-w-md mx-auto lg:max-w-none mt-1 lg:mt-0 pt-0">

      {/* 4.5 Testimonials (Social Proof) */}
      <div className="w-full mt-2 mb-[10px] space-y-[10px]">
        <div className="w-full overflow-hidden rounded-xl">
          <img 
            src="/images/664f8508c5980_p202301soulplan-feedback-herchenhan-wl1xPsdv.png" 
            alt="Kundenstimme Seelenplan 1" 
            className="w-full h-auto block rounded-xl"
            loading="lazy"
          />
        </div>
        <div className="w-full overflow-hidden rounded-xl">
          <img 
            src="/images/644e0abe7e55a_p202301soulplan-feedback-rosesbackride1-D9-bnG0_.jpg" 
            alt="Kundenstimme Seelenplan 2" 
            className="w-full h-auto block rounded-xl"
            loading="lazy"
          />
        </div>
        <div className="w-full overflow-hidden rounded-xl">
          <img 
            src="/images/64e2b9eaaf7ab_p202302soulread-testimonial-sabrina1-tLPcv7h_.jpg" 
            alt="Kundenstimme Seelenplan 3" 
            className="w-full h-auto block rounded-xl"
            loading="lazy"
          />
        </div>
      </div>
      
      {/* Mobile CTA Button (Above Mockup) */}
      <PrimaryButton
       as="a"
       href={checkoutUrl}
       target="_blank"
       rel="noopener noreferrer"
       className="w-full sm:w-auto min-w-[280px] sm:min-w-[320px] text-slate-800 font-bold border-none shadow-md mt-[10px] mb-[10px] lg:mb-4 !flex lg:!hidden flex-col items-center !px-3 sm:!px-5 !py-3 sm:!py-3.5 !rounded-md"
      >
       <div className="text-[17px] xs:text-[19px] sm:text-[22px] leading-tight flex flex-wrap items-center justify-center gap-x-2 gap-y-1 mb-0 font-bold text-center">
        <span className="whitespace-nowrap">Sandra beauftragen:</span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
         <del className="text-red-500 font-bold opacity-80">67€</del>
         <span>{isSylvia || isStefan ? '25€' : '27€'}</span>
         <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-external-link w-[1.1em] h-[1.1em] shrink-0"
         >
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
         </svg>
        </span>
       </div>
       <div className="text-[13px] sm:text-[16px] leading-snug font-semibold text-slate-700 tracking-wide mt-1">
        100% zufrieden oder Geld zurück
       </div>
      </PrimaryButton>
      
      {isStefan && (
        <div className="w-full flex lg:hidden justify-center mt-2 mb-2">
          <div className="text-sm font-medium text-slate-600 text-center">
            ✨ Exklusiv für Stefan Kleinbichler Licht Community
          </div>
        </div>
      )}
      {isSylvia && (
        <div className="w-full flex lg:hidden justify-center mt-2 mb-2">
          <div className="text-sm font-medium text-slate-600 text-center">
            ✨ Exklusiv für Sylvia Schoofs Community
          </div>
        </div>
      )}

      {/* Product Mockup */}
      <div className="w-full max-w-[450px] sm:max-w-[520px] lg:max-w-[620px] flex items-center justify-center mb-0 relative z-0 mt-[20px] sm:mt-[10px] lg:mt-0 pt-2 sm:pt-0">
       <img 
        src="/images/661cd99d29744_p202302soulplan-ebook-03-mockup3-sandra-hirsch-DcjGv6NS.png" 
        alt="Mockup der Analyse" 
        className="w-full h-auto drop-shadow-2xl scale-100 sm:scale-100 transform origin-bottom" 
       />
      </div>

      {/* Desktop CTA Button (Below Mockup) */}
      <PrimaryButton
       as="a"
       href={checkoutUrl}
       target="_blank"
       rel="noopener noreferrer"
       className="!hidden lg:!flex w-full sm:w-auto min-w-[280px] sm:min-w-[320px] text-slate-800 font-bold border-none shadow-md mb-0 flex-col items-center !px-4 !py-3 sm:!py-3.5 !rounded-md"
      >
       <div className="text-[19px] sm:text-[22px] leading-tight flex flex-wrap items-center justify-center gap-x-2 gap-y-1 mb-0 font-bold text-center">
        <span className="whitespace-nowrap">Sandra beauftragen:</span>
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
         <del className="text-red-500 font-bold opacity-80">67€</del>
         <span>{isSylvia || isStefan ? '25€' : '27€'}</span>
         <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="lucide lucide-external-link w-[1.1em] h-[1.1em] shrink-0"
         >
          <path d="M15 3h6v6" />
          <path d="M10 14 21 3" />
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
         </svg>
        </span>
       </div>
       <div className="text-[14px] sm:text-[16px] leading-snug font-semibold text-slate-700 tracking-wide mt-1">
        100% zufrieden oder Geld zurück
       </div>
      </PrimaryButton>

      {isStefan && (
        <div className="hidden lg:flex w-full justify-center mt-2 mb-2">
          <div className="text-sm font-medium text-slate-600 text-center">
            ✨ Exklusiv für Stefan Kleinbichler Licht Community
          </div>
        </div>
      )}
      {isSylvia && (
        <div className="hidden lg:flex w-full justify-center mt-2 mb-2">
          <div className="text-sm font-medium text-slate-600 text-center">
            ✨ Exklusiv für Sylvia Schoofs Community
          </div>
        </div>
      )}

      {/* Guarantee and Security */}
      <div className="w-full flex flex-col items-center justify-center mt-2 lg:mt-2 gap-2">
       <img loading="lazy"
        src="/images/6a027c6a4efaf_arbitrary-gauarantee-badge-180-white-deutsch-happyme1-B1s0xYBs.png"
        alt="Garantie & Sicherheit"
        className="w-full max-w-[320px] h-auto object-contain"
       />
       <img loading="lazy"
        src="/images/69ba96f1dd87d_zahlungen-digistore1-D36OnSEp.png"
        alt="Zahlungsarten"
        className="w-full max-w-[200px] h-auto object-contain opacity-70 mb-2"
       />
      </div>
     </div>
    </div>

   </div>
  </section>
 );
}
