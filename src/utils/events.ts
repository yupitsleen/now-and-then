import type { SiteEvent, SiteWithEvents } from "../types";

export type DatePrecision = "day" | "month" | "year";

export function datePrecision(date: string): DatePrecision {
  return date.length === 4 ? "year" : date.length === 7 ? "month" : "day";
}

/** First and last instant (UTC) the date could mean. */
export function eventPeriod(date: string): { start: Date; end: Date } {
  const start = new Date(date);
  const next = new Date(start);
  const precision = datePrecision(date);
  if (precision === "year") next.setUTCFullYear(next.getUTCFullYear() + 1);
  else if (precision === "month") next.setUTCMonth(next.getUTCMonth() + 1);
  else next.setUTCDate(next.getUTCDate() + 1);
  return { start, end: new Date(next.getTime() - 1) };
}

/** `events` is oldest first, so the latest is the last. */
export function latestEvent(site: Pick<SiteWithEvents, "events">): SiteEvent | undefined {
  return site.events.at(-1);
}

/** Latest event whose period starts on or before `day`. */
export function eventAsOf(site: Pick<SiteWithEvents, "events">, day: Date): SiteEvent | undefined {
  return site.events.filter((event) => eventPeriod(event.date).start <= day).at(-1);
}

/** Whether any part of the event's period falls in the range. A null bound is open. */
export function eventInRange(event: SiteEvent, start: Date | null, end: Date | null): boolean {
  const period = eventPeriod(event.date);
  return (!start || period.end >= start) && (!end || period.start <= end);
}

export function createEvent(
  input: Omit<SiteEvent, "name"> & { name?: string },
  siteName: string
): SiteEvent {
  return { ...input, name: input.name?.trim() || `Event at ${siteName}` };
}

/** Oldest first by latest event; sites without events last. */
export function sortByLatestEvent<T extends Pick<SiteWithEvents, "events">>(sites: T[]): T[] {
  const time = (site: T): number => {
    const event = latestEvent(site);
    return event ? eventPeriod(event.date).start.getTime() : Number.MAX_VALUE;
  };
  return [...sites].sort((a, b) => time(a) - time(b));
}
