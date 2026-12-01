import type { Lang } from '../i18n/ui';

const TZ = 'Europe/Rome';
const locale = (lang: Lang) => (lang === 'it' ? 'it-IT' : 'en-GB');

/** Parse an ISO day (YYYY-MM-DD) as noon UTC – stable across time zones for display. */
export function day(iso: string): Date {
  return new Date(`${iso}T12:00:00Z`);
}

export function formatDate(iso: string, lang: Lang, opts: Intl.DateTimeFormatOptions = {}) {
  return new Intl.DateTimeFormat(locale(lang), {
    timeZone: TZ,
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...opts,
  }).format(day(iso));
}

export function weekday(iso: string, lang: Lang) {
  return new Intl.DateTimeFormat(locale(lang), { timeZone: TZ, weekday: 'long' }).format(day(iso));
}

/** { dd: '13', mon: 'DIC', mm: '12', yyyy: '2026' } for plate-style dates. */
export function dateParts(iso: string, lang: Lang) {
  const [yyyy, mm, dd] = iso.split('-');
  const mon = new Intl.DateTimeFormat(locale(lang), { timeZone: TZ, month: 'short' })
    .format(day(iso))
    .replace('.', '')
    .toUpperCase();
  return { dd, mm, yyyy, mon };
}

/** Today's date in Rome as YYYY-MM-DD. */
export function todayRome(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

/** Calendar days from today (Rome) to `iso`. Same maths as the client countdown. */
export function daysUntil(iso: string, now = new Date()): number {
  return Math.round((Date.parse(iso) - Date.parse(todayRome(now))) / 86_400_000);
}

export function addDays(iso: string, n: number): string {
  const d = day(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

/**
 * Entry deadline per Regolamento art. 6: 24:00 of the Thursday before the race
 * (= Friday 00:00 Europe/Rome). Returned as an ISO instant with the correct offset.
 */
export function entryDeadline(raceIso: string): { thursday: string; instant: string } {
  const race = day(raceIso);
  const back = (race.getUTCDay() + 7 - 4) % 7 || 7; // days back to Thursday
  const thursday = addDays(raceIso, -back);
  const friday = addDays(thursday, 1);
  // Offset of Rome at that date (+01:00 winter / +02:00 summer).
  const offset = romeOffset(friday);
  return { thursday, instant: `${friday}T00:00:00${offset}` };
}

function romeOffset(iso: string): string {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: TZ, timeZoneName: 'shortOffset' }).formatToParts(day(iso));
  const name = parts.find((p) => p.type === 'timeZoneName')?.value ?? 'GMT+1';
  const m = name.match(/GMT([+-])(\d+)/);
  if (!m) return '+01:00';
  return `${m[1]}${m[2].padStart(2, '0')}:00`;
}
