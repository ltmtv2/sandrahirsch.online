import React from 'react';

const WorkLoveVideoSection: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column (Mobile: top): Responsive 9:16 YouTube Video */}
          <div className="w-full flex justify-center">
            <div className="relative w-full max-w-[360px] aspect-[9/16] rounded-2xl overflow-hidden bg-slate-100 shadow-sm">
              <iframe
                src="https://www.youtube.com/embed/_dlkGjwgb4M"
                title="Ich liebe meine Arbeit – Sandra Hirsch"
                className="w-full h-full border-0 absolute inset-0"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column (Mobile: below): Heading & Transcript */}
          <div className="w-full flex flex-col justify-center text-left">
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-purple-950 tracking-tight mb-4 sm:mb-6">
              Ich liebe meine Arbeit
            </h2>
            <div className="text-slate-700 font-light text-base sm:text-lg leading-relaxed sm:leading-loose">
              <p className="italic text-slate-700">
                „Warum ich die Arbeit mit dem Seelenplan so sehr liebe, ist das Gefühl, anderen Menschen weiterhelfen zu können auf ganz unterschiedliche Fragen ihres Lebens. Gerade eben hatte ich ein wundervolles Gespräch mit einer Frau, die sehr an sich selbst gezweifelt hat und die Dinge zwar in sich fühlt und eigentlich weiß, so wie du wahrscheinlich auch, so wie wir alle, wir wissen es eigentlich. Aber manchmal braucht es einfach Unterstützung von außen und auch den sicheren Raum, um die Dinge klar auf den Punkt zu bringen und auch mal auszusprechen. Das kann sehr heilsam sein und das passiert in meinen Räumen und deswegen bin ich so froh, dass ich diese Arbeit machen darf.“
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-purple-100/80 flex items-center justify-between">
              <span className="font-serif italic text-purple-900 text-sm sm:text-base font-normal">
                Sandra Hirsch
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkLoveVideoSection;
