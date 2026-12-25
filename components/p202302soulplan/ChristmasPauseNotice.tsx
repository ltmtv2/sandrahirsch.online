import React from 'react';
import {
  isSoulplanChristmasPauseActiveNow,
  SOULPLAN_CHRISTMAS_PAUSE_BODY,
  SOULPLAN_CHRISTMAS_PAUSE_TITLE,
} from '../../lib/soulplanChristmasPause';

/**
 * Warm Christmas-pause notice for Soul Plan sales and thank-you pages.
 * Returns null outside the Berlin window so the page stays unchanged.
 * The clock is read during render (not in an effect) to avoid a flash
 * and to keep server and client markup aligned.
 * Business rule: only 24.12. is a non-working day; banners must disappear by 25.12. 00:00.
 */
export default function ChristmasPauseNotice() {
  if (!isSoulplanChristmasPauseActiveNow()) return null;

  return (
    <aside
      role="status"
      aria-live="polite"
      className="w-full bg-[#faf8f5] px-4 py-6 sm:py-7 text-center"
    >
      <p className="font-serif text-xl sm:text-2xl md:text-[1.75rem] leading-snug font-light tracking-tight text-[#04253e]">
        {SOULPLAN_CHRISTMAS_PAUSE_TITLE}
      </p>
      <p className="mt-2.5 max-w-2xl mx-auto text-sm sm:text-base text-slate-600 leading-relaxed font-light">
        {SOULPLAN_CHRISTMAS_PAUSE_BODY}
      </p>
    </aside>
  );
}
