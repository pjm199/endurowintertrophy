import { getCollection, type CollectionEntry } from 'astro:content';
import { todayRome, entryDeadline } from './dates';

export type EventEntry = CollectionEntry<'events'>;

export async function getEvents(season?: number): Promise<EventEntry[]> {
  const all = await getCollection('events', (e) => (season ? e.data.season === season : true));
  return all.sort((a, b) => a.data.date.localeCompare(b.data.date));
}

export type EventState = 'completed' | 'next' | 'upcoming';

/**
 * Build-time state. Pages also embed ISO dates so a tiny client script can
 * correct the state if the static build is older than the race (see SiteScripts).
 */
export function eventStates(events: EventEntry[], now = new Date()) {
  const today = todayRome(now);
  const nextIdx = events.findIndex((e) => e.data.date >= today);
  return events.map((e, i) => ({
    entry: e,
    state: (e.data.date < today ? 'completed' : i === nextIdx ? 'next' : 'upcoming') as EventState,
  }));
}

export function nextEvent(events: EventEntry[], now = new Date()): EventEntry | undefined {
  const today = todayRome(now);
  return events.find((e) => e.data.date >= today);
}

export function lastCompleted(events: EventEntry[], now = new Date()): EventEntry | undefined {
  const today = todayRome(now);
  return [...events].reverse().find((e) => e.data.date < today);
}

export function registrationOpen(e: EventEntry, now = new Date()): boolean {
  if (!e.data.registrationUrl) return false;
  return now < new Date(entryDeadline(e.data.date).instant);
}

export const roundLabel = (n: number) => `RD#${n}`;
export const roundPad = (n: number) => String(n).padStart(2, '0');
