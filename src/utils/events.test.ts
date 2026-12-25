import { describe, it, expect } from "vitest";
import {
  createEvent,
  datePrecision,
  eventAsOf,
  eventInRange,
  eventPeriod,
  latestEvent,
  sortByLatestEvent,
} from "./events";
import { makeEvent, makeSite } from "../test-utils/makeSite";

const a = makeEvent({ id: "a", date: "2004" });
const b = makeEvent({ id: "b", date: "2023-10" });

describe("event dates", () => {
  it.each([
    ["2004", "year"],
    ["2023-10", "month"],
    ["2023-10-07", "day"],
  ])("%s has %s precision", (date, precision) => {
    expect(datePrecision(date)).toBe(precision);
  });

  it("reads periods from each precision", () => {
    expect(eventPeriod("2004").start.toISOString()).toBe("2004-01-01T00:00:00.000Z");
    expect(eventPeriod("2004").end.toISOString()).toBe("2004-12-31T23:59:59.999Z");
    expect(eventPeriod("2023-10").end.toISOString()).toBe("2023-10-31T23:59:59.999Z");
    expect(eventPeriod("2023-12").end.toISOString()).toBe("2023-12-31T23:59:59.999Z");
    expect(eventPeriod("2023-10-07").end.toISOString()).toBe("2023-10-07T23:59:59.999Z");
  });

  it("matches a range that overlaps an imprecise date", () => {
    expect(eventInRange(a, new Date("2004-06-01"), null)).toBe(true);
    expect(eventInRange(b, null, new Date("2023-10-15"))).toBe(true);
    expect(eventInRange(b, new Date("2023-11-01"), null)).toBe(false);
    expect(eventInRange(b, null, new Date("2023-09-30"))).toBe(false);
    expect(eventInRange(b, null, null)).toBe(true);
  });
});

describe("a site's events", () => {
  it("takes the latest event, or none", () => {
    expect(latestEvent({ events: [a, b] })?.id).toBe("b");
    expect(latestEvent({ events: [] })).toBeUndefined();
  });

  it("takes the event as of a day", () => {
    expect(eventAsOf({ events: [a, b] }, new Date("2020-01-01"))?.id).toBe("a");
    expect(eventAsOf({ events: [a, b] }, new Date("2003-12-31"))).toBeUndefined();
  });

  it("sorts sites by latest event, with event-less sites last", () => {
    const none = makeSite({ id: "none", events: [] });
    const late = makeSite({ id: "late", events: [a, b] });
    const early = makeSite({ id: "early", events: [a] });
    const sites = [none, late, early];

    expect(sortByLatestEvent(sites).map((s) => s.id)).toEqual(["early", "late", "none"]);
    expect(sites[0]).toBe(none);
  });
});

describe("createEvent", () => {
  it("names an event after its site when the name is missing or blank", () => {
    const input = { id: "x", date: "2024" };
    expect(createEvent(input, "Hotel Saratoga").name).toBe("Event at Hotel Saratoga");
    expect(createEvent({ ...input, name: "  " }, "Hotel Saratoga").name).toBe("Event at Hotel Saratoga");
    expect(createEvent({ ...input, name: "Gas explosion" }, "Hotel Saratoga").name).toBe("Gas explosion");
  });
});
