import type { SiteEvent, SiteWithEvents } from "../types";

export function makeEvent(overrides: Partial<SiteEvent> = {}): SiteEvent {
  return { id: "event", name: "Test event", date: "2023-10-07", status: "destroyed", ...overrides };
}

export function makeSite(overrides: Partial<SiteWithEvents> = {}): SiteWithEvents {
  return {
    id: "site",
    name: "Test Site",
    type: "mosque",
    yearBuilt: "1200",
    coordinates: [31.5, 34.45],
    eventIds: [],
    status: "destroyed",
    lastUpdated: "2024-01-01",
    description: "A test site.",
    historicalSignificance: "Test significance.",
    culturalValue: "Test value.",
    sources: [],
    events: [],
    ...overrides,
  };
}
