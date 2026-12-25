import { useMemo } from "react";
import type { SiteWithEvents } from "../types";
import { withMarkDates, type TimelineEvent } from "../utils/d3Timeline";
import { datePrecision, eventPeriod } from "../utils/events";

/**
 * Every event at the sites, in the order the timeline draws them. An event
 * shared by several sites appears once, with those sites in the order given.
 */
export function useTimelineData(sites: SiteWithEvents[]): { events: TimelineEvent[] } {
  return useMemo(() => {
    const byId = new Map<string, TimelineEvent>();
    for (const site of sites) {
      for (const { id, name, date, status } of site.events) {
        const known = byId.get(id);
        if (known) {
          known.siteIds.push(site.id);
        } else {
          byId.set(id, {
            eventId: id,
            name,
            siteIds: [site.id],
            date: eventPeriod(date).start,
            status,
            datePrecision: datePrecision(date),
          });
        }
      }
    }

    // Ordered by where each mark is drawn, not by its timestamp. Events without
    // a known day spread across their month or year, so the two orders differ —
    // and stepping through events with Previous/Next has to follow the marks, or
    // it walks backwards along the strip.
    return { events: withMarkDates([...byId.values()]) };
  }, [sites]);
}
