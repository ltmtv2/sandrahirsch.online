import React, { useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

export default function SylviaVideoSection({ 
  partnerName = "Sylvia",
  mediaId: mediaIdProp,
  aspectRatio: aspectRatioProp,
  paddingTop: paddingTopProp
}: { 
  partnerName?: string;
  mediaId?: string;
  aspectRatio?: string;
  paddingTop?: string;
}) {
  const isStefan = partnerName.toLowerCase().includes('stefan');
  const mediaId = mediaIdProp || (isStefan ? '868gyuzup5' : 'szrztfq3hs');
  const aspectRatio = aspectRatioProp || (isStefan ? '1.7777777777777777' : '1.5789473684210527');
  const paddingTop = paddingTopProp || (isStefan ? '56.25%' : '63.33%');

  useEffect(() => {
    // Dynamically load Wistia scripts
    const script1 = document.createElement('script');
    script1.src = "https://fast.wistia.com/player.js";
    script1.async = true;
    document.head.appendChild(script1);

    const script2 = document.createElement('script');
    script2.src = `https://fast.wistia.com/embed/${mediaId}.js`;
    script2.async = true;
    script2.type = "module";
    document.head.appendChild(script2);

    return () => {
      if (document.head.contains(script1)) document.head.removeChild(script1);
      if (document.head.contains(script2)) document.head.removeChild(script2);
    };
  }, [mediaId]);

  return (
    <section 
      id={`${partnerName.toLowerCase()}-video-intro`} 
      className="relative overflow-hidden pt-8 md:pt-12 pb-[50px] md:pb-[70px] w-full bg-gradient-to-b from-[#fdfbf9] via-[#f7f3ee] to-[#faf8f5] border-b border-amber-100/60"
    >
      {/* Wistia Player CSS for custom swatch & aspect ratio */}
      {isStefan && (
        <style>{`
          wistia-player[media-id='868gyuzup5']:not(:defined) {
            background: center / contain no-repeat url('https://fast.wistia.com/embed/medias/868gyuzup5/swatch');
            display: block;
            filter: blur(5px);
            padding-top: 56.25%;
          }
        `}</style>
      )}

      {/* Decorative ambient blurs */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-72 bg-purple-200/30 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto mb-8 sm:mb-10 text-center">
          {isStefan ? (
            <>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium mb-2">
                <strong>Stefan Kleinbichler Licht:</strong> Public Reading &{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 italic font-bold">
                  persönliche Erfahrung
                </span>
              </p>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Tauche ein in das persönliche Seelenplan Reading mit Sandra Hirsch und erfahre, wie dein Seelenplan dir Klarheit, Orientierung und tiefe Erkenntnis schenkt.
              </p>
            </>
          ) : (
            <>
              <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-medium mb-2">
                <strong>{partnerName}:</strong> Der{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-500 italic font-bold">
                  rote Faden,
                </span>{" "}
                den ich so lange nicht sehen konnte.
              </p>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                Mein Seelenplan hat mir geholfen, mein Leben aus einer völlig neuen Sicht zu betrachten.
              </p>
            </>
          )}
        </div>

        {/* Wistia Video Player Container */}
        <div 
          key={mediaId} 
          className="relative mx-auto w-full md:w-[68%] max-w-3xl rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-3 border-amber-300/80 bg-slate-950"
        >
          {isStefan ? (
            <div className="w-full">
              {React.createElement('wistia-player', {
                'media-id': '868gyuzup5',
                seo: 'false',
                aspect: '1.7777777777777777'
              })}
            </div>
          ) : (
            <div className="relative w-full" style={{ paddingBottom: paddingTop }}>
              <iframe
                key={`iframe-${mediaId}`}
                src={`https://fast.wistia.net/embed/iframe/${mediaId}?videoFoam=true`}
                title={`${partnerName} Video – Persönliches Seelenplan Reading Erfahrung`}
                allow="autoplay; fullscreen"
                allowFullScreen
                frameBorder="0"
                scrolling="no"
                className="absolute inset-0 w-full h-full rounded-xl sm:rounded-2xl"
                name="wistia_embed"
              />
            </div>
          )}
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 sm:mt-12 flex flex-col items-center justify-center opacity-80">
          <span className="text-sm sm:text-base font-semibold text-slate-700 mb-1">
            Exklusiven Rabattcode einlösen
          </span>
          <span className="text-xs text-slate-500 mb-3">
            Scrolle nach unten
          </span>
          <ChevronDown className="w-6 h-6 text-slate-400 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
