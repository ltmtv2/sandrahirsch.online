import React, { Suspense } from 'react';
import ModernHeroTestimHero from './ModernHeroTestimHero';
import PreTestimonial from '../PreTestimonial';
import WideImageBanner from '../WideImageBanner';
import Author from '../Author';
import SoulPlanPhilosophy from '../SoulPlanPhilosophy';
import SoulPlanFAQ from '../SoulPlanFAQ';
import Footer from '../../Footer';
import SylviaVideoSection from '../SylviaVideoSection';
import WorkLoveVideoSection from '../WorkLoveVideoSection';

// Local version-specific components
import { 
  LegacyTestimonials, 
  LegacyPotential, 
  LegacyBonus, 
  LegacyMethodik, 
  LegacyLieferung, 
  LegacyGarantie, 
  LegacyCTA 
} from './LegacyContent';
import StickyOfferBar from './StickyOfferBar';
import ChatSupport from '../../ChatSupport';
import ChristmasPauseNotice from '../ChristmasPauseNotice';
import NewYearPauseNotice from '../NewYearPauseNotice';

const SectionMarker: React.FC<{ id: string | number; name: string; children: React.ReactNode }> = ({ id, name, children }) => (
  <section id={String(id)} className="scroll-mt-[100px] sm:scroll-mt-[120px]">
    {children}
  </section>
);

const EXCLUDED_HERO_TESTIMONIALS = [
  "/images/664f8508c5980_p202301soulplan-feedback-herchenhan-wl1xPsdv.png",
  "/images/644e0abe7e55a_p202301soulplan-feedback-rosesbackride1-D9-bnG0_.jpg",
  "/images/64e2b9eaaf7ab_p202302soulread-testimonial-sabrina1-tLPcv7h_.jpg"
];

export default function PageTestimHero({ version }: { version?: string }) {
  const activeVersion = version || "TestimHero";
  const isSylvia = activeVersion === 'sylviaschoofs' || (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('sylvia'));
  const isStefan = activeVersion === 'stefankleinbichlerlicht' || (typeof window !== 'undefined' && (window.location.pathname.toLowerCase().includes('stefan') || window.location.pathname.toLowerCase().includes('stefankleinbichlerlicht')));
  const isLos = activeVersion === 'los';

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 overflow-x-hidden" id="page_testimhero">
      <ChristmasPauseNotice />
      <NewYearPauseNotice />
      <main>
        {isSylvia && (
          <SectionMarker id="sylvia-video" name="Sylvia Video Botschaft">
            <SylviaVideoSection partnerName="Sylvia" />
          </SectionMarker>
        )}
        {isStefan && (
          <SectionMarker id="stefan-video" name="Stefan Video Botschaft">
            <SylviaVideoSection partnerName="Stefan" mediaId="868gyuzup5" aspectRatio="1.7777777777777777" paddingTop="56.25%" />
          </SectionMarker>
        )}
        <SectionMarker id="hero" name="Hero">
          <ModernHeroTestimHero isSylvia={isSylvia} isStefan={isStefan} isLos={isLos} />
        </SectionMarker>
        <Suspense fallback={<div className="h-64 flex items-center justify-center text-slate-400">Lade Inhalte...</div>}>
          <SectionMarker id="testimonials" name="Testimonials Preview">
            <PreTestimonial excludeImages={EXCLUDED_HERO_TESTIMONIALS} />
          </SectionMarker>
          <SectionMarker id="ich-liebe-meine-arbeit" name="Ich liebe meine Arbeit">
            <WorkLoveVideoSection />
          </SectionMarker>
          <SectionMarker id="banner" name="Bild Banner">
            <WideImageBanner />
          </SectionMarker>
          <SectionMarker id="erfahrungen" name="Testimonials Galerie">
            <LegacyTestimonials />
          </SectionMarker>
          <SectionMarker id="about" name="Author & Profil">
            <Author />
          </SectionMarker>
          <SectionMarker id="potential" name="Die 4 Seelenfragen">
            <LegacyPotential />
          </SectionMarker>
          <SectionMarker id="philosophie" name="Philosophie">
            <SoulPlanPhilosophy />
          </SectionMarker>
          <SectionMarker id="bonus" name="Content & CTA">
            <LegacyBonus />
          </SectionMarker>
          <SectionMarker id="methodik" name="Was sind Seelenpläne?">
            <LegacyMethodik />
          </SectionMarker>
          <SectionMarker id="lieferung" name="Lieferung binnen 24h">
            <LegacyLieferung />
          </SectionMarker>
          <SectionMarker id="garantie" name="happyME Garantie">
            <LegacyGarantie />
          </SectionMarker>
          <SectionMarker id="cta" name="Bottom CTA">
            <LegacyCTA />
          </SectionMarker>
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <StickyOfferBar isSylvia={isSylvia} isStefan={isStefan} />
      </Suspense>

      <Suspense fallback={<div className="h-32 bg-slate-900"></div>}>
        <SectionMarker id="faq" name="FAQ">
          <SoulPlanFAQ />
        </SectionMarker>
        <SectionMarker id="support" name="Support Sektion">
          <ChatSupport />
        </SectionMarker>
        <SectionMarker id={28} name="Footer">
          <Footer version={activeVersion} />
        </SectionMarker>
      </Suspense>
    </div>
  );
}
