import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useTimelineData } from "./useTimelineData";
import { makeEvent } from "../test-utils/makeSite";
import type { SiteWithEvents } from "../types";

describe("useTimelineData", () => {
  const mockSiteWithDestructionDate: SiteWithEvents = {
    id: "1",
    name: "Site with destruction date",
    nameArabic: "",
    type: "mosque",
    yearBuilt: "1200",
    coordinates: [31.5, 34.5],
    status: "destroyed",
    eventIds: [],
    events: [makeEvent({ id: "1-event", date: "2023-10-15", status: "destroyed" })],
    dateDestroyed: "2023-10-15",
    sourceAssessmentDate: "2023-11-01",
    lastUpdated: "2024-01-01",
    description: "Test site",
    historicalSignificance: "Test significance",
    culturalValue: "Test value",
    sources: [],
  };

  const mockSiteWithOnlySurveyDate: SiteWithEvents = {
    id: "2",
    name: "Site with only survey date",
    nameArabic: "",
    type: "church",
    yearBuilt: "1300",
    coordinates: [31.6, 34.6],
    status: "damaged",
    eventIds: [],
    events: [makeEvent({ id: "2-event", date: "2023-12-01", status: "damaged" })],
    dateDestroyed: undefined,
    sourceAssessmentDate: "2023-12-01",
    lastUpdated: "2024-01-01",
    description: "Test site 2",
    historicalSignificance: "Test significance 2",
    culturalValue: "Test value 2",
    sources: [],
  };

  const mockSiteWithNoDates: SiteWithEvents = {
    id: "3",
    name: "Site with no dates",
    nameArabic: "",
    type: "archaeological_site",
    yearBuilt: "BCE 500",
    coordinates: [31.7, 34.7],
    status: "threatened",
    eventIds: [],
    events: [],
    dateDestroyed: undefined,
    sourceAssessmentDate: undefined,
    lastUpdated: "2024-01-01",
    description: "Test site 3",
    historicalSignificance: "Test significance 3",
    culturalValue: "Test value 3",
    sources: [],
  };

  describe("filtering behavior", () => {
    it("includes sites with destruction dates", () => {
      const { result } = renderHook(() =>
        useTimelineData([mockSiteWithDestructionDate])
      );

      expect(result.current.events).toHaveLength(1);
      expect(result.current.events[0].siteId).toBe("1");
      expect(result.current.totalEvents).toBe(1);
    });

    it("includes sites with only survey dates (sourceAssessmentDate)", () => {
      const { result } = renderHook(() =>
        useTimelineData([mockSiteWithOnlySurveyDate])
      );

      expect(result.current.events).toHaveLength(1);
      expect(result.current.events[0].siteId).toBe("2");
      expect(result.current.totalEvents).toBe(1);
    });

    it("excludes sites with no dates", () => {
      const { result } = renderHook(() =>
        useTimelineData([mockSiteWithNoDates])
      );

      expect(result.current.events).toHaveLength(0);
      expect(result.current.totalEvents).toBe(0);
    });

    it("includes both destruction dates and survey dates", () => {
      const { result } = renderHook(() =>
        useTimelineData(
          [mockSiteWithDestructionDate, mockSiteWithOnlySurveyDate, mockSiteWithNoDates]
        )
      );

      expect(result.current.events).toHaveLength(2);
      expect(result.current.totalEvents).toBe(2);
    });

    it("respects pre-filtered sites (filtering done by useFilteredSites)", () => {
      // If sites are pre-filtered to exclude ones with only survey dates
      const preFilteredSites = [mockSiteWithDestructionDate];

      const { result } = renderHook(() =>
        useTimelineData(preFilteredSites)
      );

      expect(result.current.events).toHaveLength(1);
      expect(result.current.events[0].siteId).toBe("1");
      expect(result.current.totalEvents).toBe(1);
    });
  });

  describe("event sorting", () => {
    it("sorts events chronologically", () => {
      const site1: SiteWithEvents = {
        ...mockSiteWithDestructionDate,
        id: "site1",
        dateDestroyed: "2023-12-01",
      };
      const site2: SiteWithEvents = {
        ...mockSiteWithDestructionDate,
        id: "site2",
        dateDestroyed: "2023-10-01",
      };
      const site3: SiteWithEvents = {
        ...mockSiteWithDestructionDate,
        id: "site3",
        dateDestroyed: "2023-11-01",
      };

      const { result } = renderHook(() => useTimelineData([site1, site2, site3]));

      expect(result.current.events).toHaveLength(3);
      expect(result.current.events[0].siteId).toBe("site2"); // Oct
      expect(result.current.events[1].siteId).toBe("site3"); // Nov
      expect(result.current.events[2].siteId).toBe("site1"); // Dec
    });
  });
});
