import React from 'react';

interface PreTestimonialProps {
  excludeImages?: string[];
}

export const PRE_TESTIMONIAL_IMAGES = [
   "/images/6adc641e1a348_p202302soulplan-feedback-leandra-schmetterling.jpg",
   "/images/696f79b55b384_p202302soulplan-feedback-lotti-Dkm9R9tn.jpg",
   "/images/6a1925991c367_p202302soulplan-feedback-stelzer-CG8khSIm.jpg",
   "/images/694006db8df87_p202302soulplan-feedback-astrid-BCc_0nno.jpg",
   "/images/68f1cd878aaa4_p202302soulplan-testimonial-gabrieleb-CAHl0uSX.jpg",
   "/images/a9d687aa8b697_p202302soulplan-feedback-karin-buchs.jpg",
   "/images/67d39c74d97fb_p202301soulplan-feedback-sandra-rohrer1-edit-HuUFbeUQ.jpg",
   "/images/p202302soulplan-feedback-prihoda.jpg",
   "/images/6936b4851314f_p202302soulplan-feedback-mueller-DlnorUZV.jpg",
   "/images/68f772462d755_p202302soulplan-testimonial-ivanka-D-_kU4T5.jpg",
   "/images/6a0514c635bd1_p202302soulplan-feedback-anne-kristin-EYqJtKfQ.jpg"
];

const PreTestimonial: React.FC<PreTestimonialProps> = ({ excludeImages = [] }) => {
   const mainImage = "/images/69dcbb260a02d_202403melayasandrahirsch-dsc00303-slim-tief-verstanden-DAprxWz2.jpg";
   const images = PRE_TESTIMONIAL_IMAGES.filter(img => !excludeImages.includes(img));

   return (
      <section className="pt-4 md:pt-8 pb-16 bg-white text-center">
         <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col items-center justify-center">
               <div className="w-full max-w-lg mb-12">
                  <img loading="lazy"   
                     src={mainImage} 
                     alt="Kundenfeedback Hervorgehoben" 
                     className="w-full h-auto block mx-auto"
                  />
               </div>
               <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 w-full max-w-6xl">
                  {images.map((src, idx) => (
                     <div key={idx} className="break-inside-avoid mb-6 w-full inline-block">
                        <img loading="lazy"   
                           src={src} 
                           alt={src.includes('karin-buchs') ? "Feedback Karin Buchs zum Seelenplan-Report" : src.includes('leandra') ? "Facebook-Kommentar von Leandra Schmetterling zum Seelenplan" : "Kundenfeedback"} 
                           className="w-full h-auto block"
                        />
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </section>
   );
};

export default PreTestimonial;
