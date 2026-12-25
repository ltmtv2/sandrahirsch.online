import React from 'react';
import { soulplanChristmasPauseNowMs } from '../../lib/soulplanChristmasPause';
import { activeHolidayBanner } from '../../src/config/holidayBanners';

/** Calm top notice, only visible inside the New Year banner window. */
export default function NewYearPauseNotice() {
  const banner = activeHolidayBanner(soulplanChristmasPauseNowMs());
  if (!banner || banner.id !== 'newyear') return null;
  return (
    <aside role="status" aria-live="polite" className="w-full bg-[#faf8f5] px-4 py-6 sm:py-7 text-center">
      <p className="font-serif text-xl sm:text-2xl md:text-[1.75rem] leading-snug font-light tracking-tight text-[#04253e]">
        {banner.title}
      </p>
      <p className="mt-2.5 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed font-light">
        {banner.body}
      </p>
    </aside>
  );
}
