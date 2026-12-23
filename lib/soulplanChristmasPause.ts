import { isProductionHost } from './gtm.ts';

/**
 * Christmas delivery pause for the Soul Plan report (p202302soulplan).
 * December is CET (UTC+1 / MEZ). The window is inclusive at the start
 * and exclusive at the end:
 *   jedes Jahr 23.12. 00:00 → 26.12. 09:00 (Europe/Berlin)
 *
 * Comparisons use UTC milliseconds from Date.parse, so Node and the
 * browser agree without locale or timezone conversion.
 */
/** Yearly windows, evaluated in Europe/Berlin wall-clock time (no fixed years). */
export const SOULPLAN_CHRISTMAS_PAUSE_START = '23.12. 00:00 (Europe/Berlin, jedes Jahr)';
export const SOULPLAN_CHRISTMAS_PAUSE_END = '26.12. 09:00 (Europe/Berlin, jedes Jahr)';

export function berlinParts(nowMs: number): { month: number; day: number; hour: number } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Berlin', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date(nowMs));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? '0');
  return { month: get('month'), day: get('day'), hour: get('hour') };
}

export const SOULPLAN_CHRISTMAS_PAUSE_TITLE = 'Weihnachtspause am 24. & 25. Dezember';
export const SOULPLAN_CHRISTMAS_PAUSE_BODY =
  'Du kannst deinen persönlichen Seelenplan weiterhin jederzeit bestellen. Alle Bestellungen ab dem 23.12. werden direkt nach Weihnachten erstellt und am 26.12. ab ca. 09:00 Uhr (MEZ) per E-Mail ausgeliefert.';

export const SOULPLAN_CHRISTMAS_DELIVERY_HEADING =
  'Weihnachtslieferung am 26.12. ab ca. 09:00 Uhr (MEZ)';
export const SOULPLAN_CHRISTMAS_DELIVERY_BODY =
  'Dein Seelenplan Report wird von Sandra persönlich erstellt. Bestellungen ab dem 23.12. entstehen direkt nach Weihnachten und kommen am 26.12. ab ca. 09:00 Uhr (MEZ) per E-Mail.';
export const SOULPLAN_CHRISTMAS_DELIVERY_SHORT =
  'Weihnachtslieferung am 26.12. ab ca. 09:00 Uhr (MEZ)';

export const SOULPLAN_DEFAULT_DELIVERY_HEADING = 'Lieferung binnen 24h';
export const SOULPLAN_DEFAULT_DELIVERY_BODY =
  'Dein Seelenplan Report wird nach Zahlung binnen 24h von Sandra persönlich erstellt und an die Email Adresse mit der gekauft wurde verschickt.';

/**
 * Vite replaces this identifier. True for local builds and Vercel preview,
 * false when VERCEL_ENV is production. Live hosts ignore ?christmasPauseNow=.
 */
declare const __SOULPLAN_ALLOW_CHRISTMAS_PAUSE_OVERRIDE__: boolean;

/** Inclusive start, exclusive end. */
export function isSoulplanChristmasPauseActive(nowMs: number): boolean {
  const { month, day, hour } = berlinParts(nowMs);
  if (month !== 12) return false;
  return day === 23 || day === 24 || day === 25 || (day === 26 && hour < 9);
}

export function soulplanChristmasPauseBuildAllowsOverride(): boolean {
  try {
    return __SOULPLAN_ALLOW_CHRISTMAS_PAUSE_OVERRIDE__ === true;
  } catch {
    return false;
  }
}

export function isSoulplanChristmasPauseOverrideHost(hostname: string): boolean {
  const host = hostname.toLowerCase().split(':')[0];
  if (host === 'localhost' || host === '127.0.0.1' || host === '::1' || host === '[::1]') return true;
  return host.endsWith('.vercel.app');
}

/** ?christmasPauseNow= works on the dev server and on Vercel preview, never on the live domain. */
export function isSoulplanChristmasPauseOverrideAllowed(hostname: string, buildAllowsOverride: boolean): boolean {
  if (isProductionHost(hostname)) return false;
  if (!buildAllowsOverride) return false;
  return isSoulplanChristmasPauseOverrideHost(hostname);
}

export function resolveSoulplanChristmasPauseNow(
  search: string,
  hostname: string,
  buildAllowsOverride: boolean,
  clockMs: number = Date.now(),
): number {
  if (!isSoulplanChristmasPauseOverrideAllowed(hostname, buildAllowsOverride)) return clockMs;
  const raw = new URLSearchParams(search.startsWith('?') || search === '' ? search : `?${search}`).get(
    'christmasPauseNow',
  );
  if (!raw) return clockMs;
  // Query strings decode "+" as a space, so 2026-12-24T12:00:00+01:00 arrives as "...00 01:00".
  const parsed = Date.parse(raw);
  if (!Number.isNaN(parsed)) return parsed;
  const restored = Date.parse(raw.replace(' ', '+'));
  if (Number.isNaN(restored)) return clockMs;
  return restored;
}

/**
 * One clock snapshot per browser document so every component agrees.
 * On the server there is no window: each call uses the current clock
 * (or an explicit nowMs from the caller).
 */
let cachedClientNowMs: number | null = null;

export function soulplanChristmasPauseNowMs(nowMs?: number): number {
  if (typeof nowMs === 'number') return nowMs;
  if (typeof window === 'undefined') return Date.now();
  if (cachedClientNowMs === null) {
    cachedClientNowMs = resolveSoulplanChristmasPauseNow(
      window.location.search,
      window.location.hostname,
      soulplanChristmasPauseBuildAllowsOverride(),
    );
  }
  return cachedClientNowMs;
}

/** Shared render-time check. Safe on the server: no window access without a guard. */
export function isSoulplanChristmasPauseActiveNow(nowMs?: number): boolean {
  return isSoulplanChristmasPauseActive(soulplanChristmasPauseNowMs(nowMs));
}

export function soulplanDeliveryHeading(nowMs?: number): string {
  if (isNewYear(soulplanChristmasPauseNowMs(nowMs))) return 'Neujahrslieferung am 02.01. ab ca. 09:00 Uhr (MEZ)';
  return isSoulplanChristmasPauseActiveNow(nowMs)
    ? SOULPLAN_CHRISTMAS_DELIVERY_HEADING
    : SOULPLAN_DEFAULT_DELIVERY_HEADING;
}

export function soulplanDeliveryBody(nowMs?: number): string {
  if (isNewYear(soulplanChristmasPauseNowMs(nowMs))) return 'Dein Seelenplan Report wird von Sandra persönlich erstellt. Bestellungen ab dem 30.12. entstehen direkt nach Neujahr und kommen am 02.01. ab ca. 09:00 Uhr (MEZ) per E-Mail.';
  return isSoulplanChristmasPauseActiveNow(nowMs)
    ? SOULPLAN_CHRISTMAS_DELIVERY_BODY
    : SOULPLAN_DEFAULT_DELIVERY_BODY;
}

/** Test helper: drop the cached browser snapshot. */
export function resetSoulplanChristmasPauseClockCache(): void {
  cachedClientNowMs = null;
}

/** New Year window (every year): 30.12. 00:00 – 02.01. 09:00 Europe/Berlin. */
export function isNewYear(nowMs: number): boolean {
  const { month, day, hour } = berlinParts(nowMs);
  if (month === 12) return day === 30 || day === 31;
  if (month === 1) return day === 1 || (day === 2 && hour < 9);
  return false;
}
