import type { SiteWithEvents } from "../types";
import { eventInRange, latestEvent } from "./events";

/**
 * Filter sites by type, and by the status their latest event left them in
 * Returns all sites if no filters are selected
 */
export const filterSitesByTypeAndStatus = (
  sites: SiteWithEvents[],
  selectedTypes: Array<SiteWithEvents["type"]>,
  selectedStatuses: string[]
): SiteWithEvents[] => {
  return sites.filter((site) => {
    // Type filter (only filter if types are selected)
    if (selectedTypes.length > 0 && !selectedTypes.includes(site.type)) {
      return false;
    }

    // Status filter (only filter if statuses are selected)
    if (selectedStatuses.length > 0) {
      const status = latestEvent(site)?.status;
      if (!status || !selectedStatuses.includes(status)) return false;
    }

    return true;
  });
};

/**
 * Sites with any event in the range. Without a range every site is returned,
 * including those with no events.
 */
export const filterSitesByEventDate = (
  sites: SiteWithEvents[],
  startDate: Date | null,
  endDate: Date | null
): SiteWithEvents[] => {
  if (!startDate && !endDate) return sites;
  return sites.filter((site) => site.events.some((event) => eventInRange(event, startDate, endDate)));
};

/**
 * Parse yearBuilt string to numeric year
 *
 * Supports multiple formats:
 * - Explicit years: "800 BCE", "1200 CE", "1950"
 * - Ranges: "800-900 CE" (returns midpoint)
 * - Approximations: "circa 1200", "~1500", "ca. 1200"
 * - Centuries: "7th century" (returns midpoint)
 *
 * Exported for use in calculations and filters
 *
 * @param yearBuilt - Year built string from site data
 * @returns Numeric year (negative for BCE) or null if unparseable
 */
export const parseYearBuilt = (yearBuilt: string): number | null => {
  if (!yearBuilt || typeof yearBuilt !== 'string') {
    return null;
  }

  const normalized = yearBuilt.trim();

  // Handle date ranges (e.g., "800-900 CE", "1200-1300")
  const rangeMatch = normalized.match(/(\d+)\s*-\s*(\d+)\s*(BCE|BC|CE|AD)?/i);
  if (rangeMatch) {
    const start = parseInt(rangeMatch[1]);
    const end = parseInt(rangeMatch[2]);
    const era = rangeMatch[3]?.toUpperCase();
    const midpoint = Math.floor((start + end) / 2);

    if (era === 'BCE' || era === 'BC') {
      return -midpoint;
    }
    return midpoint;
  }

  // Handle approximations (circa, ~, ca.) - strip markers and continue parsing
  const approximationMatch = normalized.match(/(?:circa|ca\.|~)\s*(.+)/i);
  const parseString = approximationMatch ? approximationMatch[1] : normalized;

  // Try to extract explicit year with BCE/BC
  const bceMatch = parseString.match(/(\d+)\s*(BCE|BC)/i);
  if (bceMatch) {
    return -parseInt(bceMatch[1]);
  }

  // Try to extract explicit year with CE/AD
  const ceMatch = parseString.match(/(\d+)\s*(CE|AD)/i);
  if (ceMatch) {
    return parseInt(ceMatch[1]);
  }

  // Try to extract standalone 3-4 digit year (e.g., "425" or "1200")
  const yearMatch = parseString.match(/\b(\d{3,4})\b/);
  if (yearMatch) {
    return parseInt(yearMatch[1]);
  }

  // Handle century format (e.g., "7th century", "16th century")
  const centuryMatch = parseString.match(/(\d+)(st|nd|rd|th)\s+century/i);
  if (centuryMatch) {
    const century = parseInt(centuryMatch[1]);
    // Convert century to approximate midpoint year
    // 7th century = 601-700, midpoint = 650
    return (century - 1) * 100 + 50;
  }

  return null;
};

/**
 * Filter sites by creation year range
 * Returns all sites if no year range is specified
 */
export const filterSitesByCreationYear = (
  sites: SiteWithEvents[],
  startYear: number | null,
  endYear: number | null
): SiteWithEvents[] => {
  if (!startYear && !endYear) return sites;

  return sites.filter((site) => {
    if (!site.yearBuilt) return true;

    const builtYear = parseYearBuilt(site.yearBuilt);
    if (builtYear === null) return true;

    // Check start year
    if (startYear !== null && builtYear < startYear) {
      return false;
    }

    // Check end year
    if (endYear !== null && builtYear > endYear) {
      return false;
    }

    return true;
  });
};

/**
 * Filter sites by search term (searches English and Arabic names)
 * Returns all sites if search term is empty
 */
export const filterSitesBySearch = (
  sites: SiteWithEvents[],
  searchTerm: string
): SiteWithEvents[] => {
  if (!searchTerm || searchTerm.trim().length === 0) return sites;

  const lowerSearch = searchTerm.toLowerCase().trim();

  return sites.filter((site) => {
    // Search in English name
    if (site.name.toLowerCase().includes(lowerSearch)) {
      return true;
    }

    // Search in Arabic name if it exists
    if (site.nameArabic && site.nameArabic.includes(searchTerm.trim())) {
      return true;
    }

    return false;
  });
};
