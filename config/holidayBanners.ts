/**
 * Central holiday/closure banner windows.
 * showFrom / showUntil are Europe/Berlin wall-clock times (inclusive).
 *
 * Business rule: only 24.12. is a non-working day; banners must disappear by 25.12. 00:00.
 */

export const HOLIDAY_BANNER_TIME_ZONE = 'Europe/Berlin';

export type HolidayBannerId = 'christmas' | 'newYear';

export type HolidayBannerWindow = {
  id: HolidayBannerId;
  /** Inclusive start, Europe/Berlin local time: YYYY-MM-DDTHH:mm:ss */
  showFrom: string;
  /** Inclusive end, Europe/Berlin local time: YYYY-MM-DDTHH:mm:ss */
  showUntil: string;
};

export const HOLIDAY_BANNERS: readonly HolidayBannerWindow[] = [
  {
    id: 'christmas',
    showFrom: '2026-12-23T00:00:00',
    showUntil: '2026-12-24T23:59:59',
  },
  {
    id: 'newYear',
    showFrom: '2026-12-30T00:00:00',
    showUntil: '2027-01-02T08:59:59',
  },
];

type BerlinStamp = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
};

function berlinStamp(nowMs: number): BerlinStamp {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: HOLIDAY_BANNER_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(nowMs));
  const get = (type: string) => Number(parts.find((part) => part.type === type)?.value ?? '0');
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour'),
    minute: get('minute'),
    second: get('second'),
  };
}

function parseBerlinLocal(value: string): BerlinStamp {
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})$/.exec(value);
  if (!match) {
    throw new Error(`Holiday banner time must be YYYY-MM-DDTHH:mm:ss (Europe/Berlin): ${value}`);
  }
  return {
    year: Number(match[1]),
    month: Number(match[2]),
    day: Number(match[3]),
    hour: Number(match[4]),
    minute: Number(match[5]),
    second: Number(match[6]),
  };
}

function stampKey(stamp: BerlinStamp): number {
  return (
    stamp.year * 1e10 +
    stamp.month * 1e8 +
    stamp.day * 1e6 +
    stamp.hour * 1e4 +
    stamp.minute * 1e2 +
    stamp.second
  );
}

export function holidayBannerById(id: HolidayBannerId): HolidayBannerWindow {
  const banner = HOLIDAY_BANNERS.find((entry) => entry.id === id);
  if (!banner) {
    throw new Error(`Missing holiday banner config: ${id}`);
  }
  return banner;
}

/** Inclusive window in Europe/Berlin. Safe on the server and in the browser. */
export function isHolidayBannerVisible(id: HolidayBannerId, nowMs: number): boolean {
  const banner = holidayBannerById(id);
  const nowKey = stampKey(berlinStamp(nowMs));
  return nowKey >= stampKey(parseBerlinLocal(banner.showFrom)) && nowKey <= stampKey(parseBerlinLocal(banner.showUntil));
}
