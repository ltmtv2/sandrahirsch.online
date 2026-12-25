import { isNewYear, soulplanChristmasPauseNowMs } from './soulplanChristmasPause';

/** New Year pause window comes from config/holidayBanners.ts (Europe/Berlin). */
export const SOULPLAN_NEWYEAR_PAUSE_TITLE = 'Neujahrspause am 31. Dezember & 1. Januar';
export const SOULPLAN_NEWYEAR_PAUSE_BODY =
  'Du kannst deine persönliche Analyse weiterhin jederzeit bestellen. Alle Bestellungen ab dem 30.12. werden direkt nach Neujahr erstellt und am 02.01. ab ca. 09:00 Uhr (MEZ) per E-Mail ausgeliefert.';
export const SOULPLAN_NEWYEAR_DELIVERY_SHORT = 'Neujahrslieferung am 02.01. ab ca. 09:00 Uhr (MEZ)';
export const SOULPLAN_NEWYEAR_DELIVERY_BODY =
  'Deine Analyse wird von Sandra persönlich erstellt. Bestellungen ab dem 30.12. entstehen direkt nach Neujahr und kommen am 02.01. ab ca. 09:00 Uhr (MEZ) per E-Mail.';
export const SOULPLAN_NEWYEAR_FAQ =
  'In der Neujahrspause am 31. Dezember und 1. Januar werden Bestellungen ab dem 30.12. direkt nach Neujahr erstellt und am 02.01. ab ca. 09:00 Uhr (MEZ) per E-Mail ausgeliefert.';

export function isSoulplanNewYearPauseActive(nowMs: number): boolean {
  return isNewYear(nowMs);
}
export function isSoulplanNewYearPauseActiveNow(nowMs?: number): boolean {
  return isSoulplanNewYearPauseActive(soulplanChristmasPauseNowMs(nowMs));
}
