import type { Site, SiteEvent, SiteGroup, SiteWithEvents } from "../types";
import { eventPeriod, latestEvent } from "../utils/events";
import { cubaSites } from "./cubaSites";
import { events } from "./events";
import { lebanonSites } from "./lebanonSites";
import { mockSites } from "./mockSites";
import { ukraineSites } from "./ukraineSites";
import { westBankSites } from "./westBankSites";

/** Every site, in any group or none. */
export const allSites: Site[] = [
  ...mockSites,
  ...westBankSites,
  ...lebanonSites,
  ...cubaSites,
  ...ukraineSites,
];

/** Replace each site's event ids with the events, oldest first. */
export function joinEvents(sites: Site[], allEvents: SiteEvent[]): SiteWithEvents[] {
  const byId = new Map(allEvents.map((event) => [event.id, event]));
  return sites.map((site) => {
    const siteEvents = site.eventIds
      .map((id) => {
        const event = byId.get(id);
        if (!event) throw new Error(`Site ${site.id} has an unknown event: ${id}`);
        return event;
      })
      .sort((a, b) => eventPeriod(a.date).start.getTime() - eventPeriod(b.date).start.getTime());
    const latest = latestEvent({ events: siteEvents });
    return {
      ...site,
      events: siteEvents,
      // TEMP: removed in Task 12
      status: latest?.status ?? "unknown",
      dateDestroyed: latest?.date,
    };
  });
}

/** The group's sites, in the order it lists them. */
export function sitesInGroup(group: SiteGroup): SiteWithEvents[] {
  const byId = new Map(allSites.map((site) => [site.id, site]));
  return joinEvents(
    group.siteIds.flatMap((id) => byId.get(id) ?? []),
    events
  );
}

export function otherSitesWithEvent(eventId: string, siteId: string): Site[] {
  return allSites.filter((site) => site.id !== siteId && site.eventIds.includes(eventId));
}
