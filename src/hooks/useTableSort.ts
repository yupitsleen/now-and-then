import { useState, useMemo, useCallback } from "react";
import type { SiteWithEvents } from "../types";
import { eventPeriod, latestEvent } from "../utils/events";

export type SortDirection = "asc" | "desc";

export type SortField = "name" | "type" | "event" | "eventDate" | "yearBuilt" | "lastUpdated";

function sortValue(site: SiteWithEvents, field: SortField): string | number | undefined {
  const event = latestEvent(site);
  if (field === "event") return event?.name.toLowerCase();
  if (field === "eventDate") return event && eventPeriod(event.date).start.getTime();
  return site[field]?.toLowerCase();
}

/**
 * Sorting state for the sites table, and the sites in that order.
 * Sites without a value for the field come last in both directions.
 */
export function useTableSort(
  sites: SiteWithEvents[],
  initialField: SortField,
  initialDirection: SortDirection = "asc"
): {
  sortedSites: SiteWithEvents[];
  sortField: SortField;
  sortDirection: SortDirection;
  handleSort: (field: SortField) => void;
} {
  const [sortField, setSortField] = useState<SortField>(initialField);
  const [sortDirection, setSortDirection] = useState<SortDirection>(initialDirection);

  const handleSort = useCallback(
    (field: SortField) => {
      setSortDirection(sortField === field && sortDirection === "asc" ? "desc" : "asc");
      setSortField(field);
    },
    [sortField, sortDirection]
  );

  const sortedSites = useMemo(() => {
    const sign = sortDirection === "asc" ? 1 : -1;
    return [...sites].sort((a, b) => {
      const aValue = sortValue(a, sortField);
      const bValue = sortValue(b, sortField);
      if (aValue === bValue) return 0;
      if (aValue === undefined) return 1;
      if (bValue === undefined) return -1;
      return aValue < bValue ? -sign : sign;
    });
  }, [sites, sortField, sortDirection]);

  return { sortedSites, sortField, sortDirection, handleSort };
}
