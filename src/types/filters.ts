import type { SiteWithEvents } from "./index";

/** Whether either end of the event-date range is set. */
export function isEventDateFilterActive(start: Date | null, end: Date | null): boolean {
  return start !== null || end !== null;
}

/**
 * Filter state interface
 * Represents the active filters applied to the sites list
 */
export interface FilterState {
  selectedTypes: Array<SiteWithEvents["type"]>;
  selectedStatuses: string[];
  eventDateStart: Date | null;
  eventDateEnd: Date | null;
  creationYearStart: number | null;
  creationYearEnd: number | null;
  searchTerm: string;
}

/**
 * Creates an empty filter state with all filters cleared
 */
export function createEmptyFilterState(): FilterState {
  return {
    selectedTypes: [],
    selectedStatuses: [],
    eventDateStart: null,
    eventDateEnd: null,
    creationYearStart: null,
    creationYearEnd: null,
    searchTerm: "",
  };
}

/**
 * Checks if a filter state is empty (no filters applied)
 */
export function isFilterStateEmpty(state: FilterState): boolean {
  return (
    state.selectedTypes.length === 0 &&
    state.selectedStatuses.length === 0 &&
    !isEventDateFilterActive(state.eventDateStart, state.eventDateEnd) &&
    state.creationYearStart === null &&
    state.creationYearEnd === null &&
    state.searchTerm.trim().length === 0
  );
}

/**
 * Compares two filter states for equality
 * Used to detect if filters have changed (e.g., unapplied changes in modal)
 *
 * @param a - First filter state
 * @param b - Second filter state
 * @returns true if filter states are equal
 */
export function areFiltersEqual(a: FilterState, b: FilterState): boolean {
  // Compare arrays (order-independent)
  const typesEqual =
    JSON.stringify([...a.selectedTypes].sort()) ===
    JSON.stringify([...b.selectedTypes].sort());

  const statusesEqual =
    JSON.stringify([...a.selectedStatuses].sort()) ===
    JSON.stringify([...b.selectedStatuses].sort());

  // Compare dates (by timestamp)
  const startDateEqual =
    a.eventDateStart?.getTime() === b.eventDateStart?.getTime();

  const endDateEqual =
    a.eventDateEnd?.getTime() === b.eventDateEnd?.getTime();

  // Compare numbers and strings
  const creationStartEqual = a.creationYearStart === b.creationYearStart;
  const creationEndEqual = a.creationYearEnd === b.creationYearEnd;
  const searchEqual = a.searchTerm === b.searchTerm;

  return (
    typesEqual &&
    statusesEqual &&
    startDateEqual &&
    endDateEqual &&
    creationStartEqual &&
    creationEndEqual &&
    searchEqual
  );
}
