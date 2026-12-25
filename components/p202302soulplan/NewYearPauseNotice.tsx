import React from 'react';
import {
  isSoulplanNewYearPauseActiveNow,
  SOULPLAN_NEWYEAR_PAUSE_BODY,
  SOULPLAN_NEWYEAR_PAUSE_TITLE,
} from '../../lib/soulplanNewYearPause';

/**
 * Calm top notice, only visible inside the New Year pause window.
 * The clock is read during render (not in an effect) to avoid a flash.
 */
export default function NewYearPauseNotice() {
  if (!isSoulplanNewYearPauseActiveNow()) return null;
  return (
    <aside role="status" aria-live="polite" className="w-full bg-[#faf8f5] px-4 py-6 sm:py-7 text-center">
      <p className="font-serif text-xl sm:text-2xl md:text-[1.75rem] leading-snug font-light tracking-tight text-[#04253e]">
        {SOULPLAN_NEWYEAR_PAUSE_TITLE}
      </p>
      <p className="mt-2.5 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed font-light">
        {SOULPLAN_NEWYEAR_PAUSE_BODY}
      </p>
    </aside>
  );
}
