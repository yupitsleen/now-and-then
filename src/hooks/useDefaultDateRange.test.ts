import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useDefaultDateRange } from "./useDefaultDateRange";
import { makeEvent, makeSite } from "../test-utils/makeSite";
import type { SiteWithEvents } from "../types";

describe("useDefaultDateRange", () => {
  const mockSites: SiteWithEvents[] = [
    {
      id: "1",
      name: "Test Site 1",
      type: "mosque",
      yearBuilt: "1900",
      coordinates: [31.5, 34.5],
      status: "destroyed",
      eventIds: [],
      events: [makeEvent({ id: "1-event", date: "2023-10-15", status: "destroyed" })],
      dateDestroyed: "2023-10-15",
      description: "Test",
      historicalSignificance: "High",
      culturalValue: "High",
      sources: [],
    },
    {
      id: "2",
      name: "Test Site 2",
      type: "church",
      yearBuilt: "1850",
      coordinates: [31.6, 34.6],
      status: "destroyed",
      eventIds: [],
      events: [makeEvent({ id: "2-event", date: "2023-12-20", status: "destroyed" })],
      dateDestroyed: "2023-12-20",
      description: "Test",
      historicalSignificance: "High",
      culturalValue: "High",
      sources: [],
    },
  ];

  it("spans every event's whole period", () => {
    const { result } = renderHook(() => useDefaultDateRange(mockSites));

    expect(result.current.defaultStartDate).toEqual(new Date("2023-10-15"));
    expect(result.current.defaultEndDate).toEqual(new Date("2023-12-20T23:59:59.999Z"));
  });

  it.each([
    ["no sites", []],
    ["no events", [makeSite({ events: [] })]],
  ])("spans the last year when there are %s", (_, sites) => {
    const { defaultStartDate, defaultEndDate } = renderHook(() => useDefaultDateRange(sites)).result.current;
    const days = (defaultEndDate.getTime() - defaultStartDate.getTime()) / 86_400_000;

    expect(days).toBeGreaterThanOrEqual(365);
    expect(days).toBeLessThanOrEqual(366);
    expect(Math.abs(Date.now() - defaultEndDate.getTime())).toBeLessThan(60_000);
  });

  it("includes older events and imprecise dates", () => {
    const site = makeSite({ events: [makeEvent({ id: "a", date: "2004" }), makeEvent({ id: "b", date: "2023-10" })] });
    const { result } = renderHook(() => useDefaultDateRange([site]));

    expect(result.current.defaultStartDate).toEqual(new Date("2004-01-01"));
    expect(result.current.defaultEndDate).toEqual(new Date("2023-10-31T23:59:59.999Z"));
  });

  it("handles single site correctly", () => {
    const singleSite: SiteWithEvents[] = [mockSites[0]];
    const { result } = renderHook(() => useDefaultDateRange(singleSite));

    expect(result.current.defaultStartDate).toEqual(new Date("2023-10-15"));
    expect(result.current.defaultEndDate).toEqual(new Date("2023-10-15T23:59:59.999Z"));
  });
});
