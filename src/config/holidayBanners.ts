/**
 * Central holiday/closure banners for sandrahirsch.online.
 *
 * Business rule: only 24.12. is a non-working day; banners must disappear by 25.12. 00:00.
 * showFrom and showUntil are inclusive Europe/Berlin wall times (YYYY-MM-DDTHH:mm:ss).
 */

export const HOLIDAY_BANNER_TIME_ZONE = 'Europe/Berlin';

export type HolidayBanner = {
  id: string;
  title: string;
  body: string;
  /** Inclusive start as Europe/Berlin wall time `YYYY-MM-DDTHH:mm:ss`. */
  showFrom: string;
  /** Inclusive end as Europe/Berlin wall time `YYYY-MM-DDTHH:mm:ss`. */
  showUntil: string;
  /** When true, the month/day/time window repeats every year. */
  repeatYearly?: boolean;
};

export const HOLIDAY_BANNERS: HolidayBanner[] = [
  {
    id: 'christmas-2026',
    title: 'Weihnachtspause am 24. & 25. Dezember',
    body: 'Du kannst deine persönliche Analyse weiterhin jederzeit bestellen. Alle Bestellungen ab dem 23.12. werden direkt nach Weihnachten erstellt und am 26.12. ab ca. 09:00 Uhr (MEZ) per E-Mail ausgeliefert.',
    showFrom: '2026-12-23T00:00:00',
    showUntil: '2026-12-24T23:59:59',
  },
  {
    id: 'christmas',
    title: 'Weihnachtspause am 24. & 25. Dezember',
    body: 'Du kannst deine persönliche Analyse weiterhin jederzeit bestellen. Alle Bestellungen ab dem 23.12. werden direkt nach Weihnachten erstellt und am 26.12. ab ca. 09:00 Uhr (MEZ) per E-Mail ausgeliefert.',
    showFrom: '2026-12-23T00:00:00',
    showUntil: '2026-12-24T23:59:59',
    repeatYearly: true,
  },
  {
    id: 'newyear',
    title: 'Neujahrspause am 31. Dezember & 1. Januar',
    body: 'Du kannst deine persönliche Analyse weiterhin jederzeit bestellen. Alle Bestellungen ab dem 30.12. werden direkt nach Neujahr erstellt und am 02.01. ab ca. 09:00 Uhr (MEZ) per E-Mail ausgeliefert.',
    showFrom: '2026-12-30T00:00:00',
    showUntil: '2027-01-02T08:59:59',
    repeatYearly: true,
  },
];

const BERLIN_STAMP_FORMAT = new Intl.DateTimeFormat('en-GB', {
  timeZone: HOLIDAY_BANNER_TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
});

const WALL_TIME = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2}:\d{2})$/;

type WallParts = {
  year: number;
  month: number;
  day: number;
  time: string;
};

/** Calendar stamp of an instant in Europe/Berlin, `YYYY-MM-DDTHH:mm:ss`. */
export function holidayBannerBerlinStamp(nowMs: number): string {
  const parts = BERLIN_STAMP_FORMAT.formatToParts(new Date(nowMs));
  const read = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((part) => part.type === type)?.value ?? '00';
  let hour = read('hour');
  // Some engines emit 24 for midnight even with hourCycle h23.
  if (hour === '24') hour = '00';
  return `${read('year')}-${read('month')}-${read('day')}T${hour}:${read('minute')}:${read('second')}`;
}

function parseWallTime(stamp: string): WallParts {
  const match = WALL_TIME.exec(stamp);
  if (!match) {
    throw new Error(`Holiday banner timestamp must be YYYY-MM-DDTHH:mm:ss, got ${stamp}`);
  }
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    time: match[4],
  };
}

function stampFromParts(year: number, month: number, day: number, time: string): string {
  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}T${time}`;
}

function yearlyWindow(banner: HolidayBanner, startYear: number): { showFrom: string; showUntil: string } {
  const from = parseWallTime(banner.showFrom);
  const until = parseWallTime(banner.showUntil);
  const untilYear = until.month < from.month || (until.month === from.month && until.day < from.day)
    ? startYear + 1
    : startYear;
  return {
    showFrom: stampFromParts(startYear, from.month, from.day, from.time),
    showUntil: stampFromParts(untilYear, until.month, until.day, until.time),
  };
}

function stampInWindow(nowStamp: string, showFrom: string, showUntil: string): boolean {
  return nowStamp >= showFrom && nowStamp <= showUntil;
}

/** True when `nowMs` falls inside the banner window in Europe/Berlin. */
export function isHolidayBannerVisible(banner: HolidayBanner, nowMs: number): boolean {
  const nowStamp = holidayBannerBerlinStamp(nowMs);
  if (!banner.repeatYearly) {
    return stampInWindow(nowStamp, banner.showFrom, banner.showUntil);
  }
  const year = Number(nowStamp.slice(0, 4));
  for (const startYear of [year - 1, year, year + 1]) {
    const window = yearlyWindow(banner, startYear);
    if (stampInWindow(nowStamp, window.showFrom, window.showUntil)) return true;
  }
  return false;
}

/** First matching banner for this instant, or null when every banner is outside its window. */
export function activeHolidayBanner(
  nowMs: number,
  banners: HolidayBanner[] = HOLIDAY_BANNERS,
): HolidayBanner | null {
  for (const banner of banners) {
    if (isHolidayBannerVisible(banner, nowMs)) return banner;
  }
  return null;
}
