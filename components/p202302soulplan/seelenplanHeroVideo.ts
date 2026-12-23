import { useLocation } from 'react-router-dom';
import { isStartseitePath } from '../../lib/gtm';

/**
 * Hero on / and /seelenplan (Wistia i9boo8h8b6, 16:9).
 *
 * true  — mount the player on first paint. The embed sets no autoPlay
 *         parameter; playback is configured on the Wistia media.
 * false — restore the click-to-load poster
 *         (/images/p202302soulplan-wistia-preload-3ubDcfAN.jpg). That click
 *         still loads the player with autoPlay=true.
 */
export const LOAD_SEELENPLAN_HERO_VIDEO_IMMEDIATELY = true;

const WISTIA_MEDIA_ID = 'i9boo8h8b6';

/** Plain embed. Autoplay stays a Wistia media setting, not a URL parameter. */
export const SEELENPLAN_HERO_IFRAME_SRC =
  `https://fast.wistia.net/embed/iframe/${WISTIA_MEDIA_ID}?videoFoam=true`;

/** Previous poster-click URL. Only used when the switch above is false. */
export const SEELENPLAN_HERO_POSTER_IFRAME_SRC =
  `${SEELENPLAN_HERO_IFRAME_SRC}&autoPlay=true`;

/** True only on / and /seelenplan, and only while the switch above is on. */
export function useLoadSeelenplanHeroVideoImmediately(): boolean {
  const { pathname } = useLocation();
  return LOAD_SEELENPLAN_HERO_VIDEO_IMMEDIATELY && isStartseitePath(pathname);
}
