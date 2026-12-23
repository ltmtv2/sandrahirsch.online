import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart } from 'lucide-react';
import { useCheckoutUrl } from '../useCheckoutUrl';
import { getSplitTestVersion } from '../splitTest';

export default function StickyOfferBar({ isSylvia: isSylviaProp, isStefan: isStefanProp }: { isSylvia?: boolean; isStefan?: boolean }) {
  const [isVisible, setIsVisible] = useState(false);
  const version = getSplitTestVersion();
  const isSylvia = isSylviaProp !== undefined ? isSylviaProp : (version === 'sylviaschoofs' || (typeof window !== 'undefined' && window.location.pathname.toLowerCase().includes('sylvia')));
  const isStefan = isStefanProp !== undefined ? isStefanProp : (version === 'stefankleinbichlerlicht' || (typeof window !== 'undefined' && (window.location.pathname.toLowerCase().includes('stefan') || window.location.pathname.toLowerCase().includes('stefankleinbichlerlicht'))));

  const isSpecialPartner = isSylvia || isStefan;
  const desktopBtnText = isSpecialPartner ? 'Bestellen 67€ 25€' : 'Bestellen 67€ 27€';
  const mobileBtnText = isSpecialPartner ? '67€ 25€' : '67€ 27€';

  const checkoutUrlDesktop = useCheckoutUrl('stickybar', desktopBtnText);
  const checkoutUrlMobile = useCheckoutUrl('stickybar', mobileBtnText);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 left-0 w-full bg-[#735fad] bg-no-repeat bg-left border-b border-[#735fad] text-white z-50 shadow-[0_10px_30px_rgba(0,0,0,0.15)]"
          style={{ 
            backgroundImage: "url('/images/p202301soulplan-stickybar-strip-sandra-DSC00251.jpg')", 
            backgroundSize: 'auto 100%', 
            backgroundPosition: 'left center', 
            backgroundRepeat: 'no-repeat' 
          }}
        >
          <div className="container mx-auto px-4 py-2 sm:py-3 flex flex-row flex-nowrap justify-end items-center gap-3 text-[11px] sm:text-sm md:text-base whitespace-nowrap overflow-hidden">
            <span className="flex flex-col sm:flex-row items-end sm:items-center gap-0.5 sm:gap-2 text-slate-200 truncate font-normal">
              {isSylvia ? (
                <>
                  <span className="hidden sm:inline text-white">Seelenplan Report Gutschein für Sylvias Community</span>
                  <span className="flex flex-col sm:hidden text-right leading-tight pb-0.5 text-[10px] text-white font-normal">
                    <span>Seelenplan Report Gutschein</span>
                    <span>für Sylvias Community</span>
                  </span>
                </>
              ) : isStefan ? (
                <>
                  <span className="hidden sm:inline text-white">Seelenplan Report Gutschein für Stefans Community</span>
                  <span className="flex flex-col sm:hidden text-right leading-tight pb-0.5 text-[10px] text-white font-normal">
                    <span>Seelenplan Report Gutschein</span>
                    <span>für Stefans Community</span>
                  </span>
                </>
              ) : (
                <>
                  <span className="hidden sm:inline text-white">🎉 1.000 Auswertungen Jubiläum! Spare heute 40€.</span>
                  <span className="flex flex-col sm:hidden text-right leading-tight pb-0.5 text-[10px] text-white font-normal">
                    <span>1.000 Auswertungen Jubiläum!</span>
                    <span>🎉 Spare heute 40€</span>
                  </span>
                </>
              )}
            </span>

            {/* Mobile-only Link with strike-through and clean dynamic parameters */}
            <a 
              href={checkoutUrlMobile}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden bg-[#fdd13b] hover:bg-[#fbd652] text-slate-900 font-bold px-4 py-1 flex items-center justify-center gap-1.5 rounded-full transition-colors tracking-wide shadow-sm shrink-0"
              id="stickybar_v4spare40euro_mobile_btn"
            >
              <ShoppingCart size={18} />
              <span>
                <span className="line-through opacity-70 font-normal mr-1">67€</span> {isSpecialPartner ? '25€' : '27€'}
              </span>
            </a>

            {/* Desktop-only Link with strike-through and clean dynamic parameters */}
            <a 
              href={checkoutUrlDesktop}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex bg-[#fdd13b] hover:bg-[#fbd652] text-slate-900 font-bold px-4 py-1 items-center justify-center gap-1.5 rounded-full transition-colors tracking-wide shadow-sm shrink-0"
              id="stickybar_v4spare40euro_desktop_btn"
            >
              <ShoppingCart size={18} />
              <span>
                Bestellen <span className="line-through opacity-70 font-normal mr-1">67€</span> {isSpecialPartner ? '25€' : '27€'}
              </span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
