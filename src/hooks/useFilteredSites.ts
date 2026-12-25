import { useMemo } from "react";
import type { SiteWithEvents } from "../types";
import {
  filterSitesByTypeAndStatus,
  filterSitesByEventDate,
  filterSitesByCreationYear,
  filterSitesBySearch,
} from "../utils/siteFilters";
import type { FilterState } from "../types/filters";

/**
 * Hook to filter sites based on filter criteria
 * Implements memoized filter pipeline
 *
 * @param sites - Array of all sites
 * @param filters - Filter state object
 * @returns Filtered sites and counts
 */
export function useFilteredSites(
  sites: SiteWithEvents[],
  filters: FilterState
) {
  const {
    selectedTypes,
    selectedStatuses,
    eventDateStart,
    eventDateEnd,
    creationYearStart,
    creationYearEnd,
    searchTerm,
  } = filters;

  // Filter pipeline - each step depends on previous
  const typeAndStatusFiltered = useMemo(
    () => filterSitesByTypeAndStatus(sites, selectedTypes, selectedStatuses),
    [sites, selectedTypes, selectedStatuses]
  );

  const eventDateFiltered = useMemo(
    () =>
      filterSitesByEventDate(
        typeAndStatusFiltered,
        eventDateStart,
        eventDateEnd
      ),
    [typeAndStatusFiltered, eventDateStart, eventDateEnd]
  );

  const yearFiltered = useMemo(
    () =>
      filterSitesByCreationYear(
        eventDateFiltered,
        creationYearStart,
        creationYearEnd
      ),
    [eventDateFiltered, creationYearStart, creationYearEnd]
  );

  const searchFiltered = useMemo(
    () => filterSitesBySearch(yearFiltered, searchTerm),
    [yearFiltered, searchTerm]
  );

  return {
    filteredSites: searchFiltered,
    count: searchFiltered.length,
    total: sites.length,
  };
}
