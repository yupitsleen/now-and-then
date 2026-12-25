import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useTimelineData } from "./useTimelineData";
import { makeEvent, makeSite } from "../test-utils/makeSite";
import type { SiteWithEvents } from "../types";
import type { TimelineEvent } from "../utils/d3Timeline";

const timelineEvents = (sites: SiteWithEvents[]): TimelineEvent[] =>
  renderHook(() => useTimelineData(sites)).result.current.events;

describe("useTimelineData", () => {
  it("lists every event of every site, oldest first", () => {
    const events = timelineEvents([
      makeSite({ id: "a", events: [makeEvent({ id: "a1", date: "2004-05-01" }), makeEvent({ id: "a2", date: "2023-12-01" })] }),
      makeSite({ id: "b", events: [makeEvent({ id: "b1", date: "2023-10-01", name: "Fire", status: "damaged" })] }),
      makeSite({ id: "none", events: [] }),
    ]);

    expect(events.map(({ eventId, siteIds }) => [eventId, siteIds])).toEqual([
      ["a1", ["a"]],
      ["b1", ["b"]],
      ["a2", ["a"]],
    ]);
    expect(events[1]).toMatchObject({ name: "Fire", status: "damaged", datePrecision: "day" });
  });

  it("merges an event shared by several sites, keeping only the sites given", () => {
    const shared = makeEvent({ id: "raid" });
    const first = makeSite({ id: "first", events: [shared] });
    const second = makeSite({ id: "second", events: [shared] });

    expect(timelineEvents([first, second]).map((e) => e.siteIds)).toEqual([["first", "second"]]);
    expect(timelineEvents([second]).map((e) => e.siteIds)).toEqual([["second"]]);
  });

  it("is empty without events", () => {
    expect(timelineEvents([makeSite()])).toEqual([]);
  });
});
