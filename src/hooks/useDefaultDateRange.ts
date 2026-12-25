import { useMemo } from "react";
import type { SiteWithEvents } from "../types";
import { eventPeriod } from "../utils/events";

/**
 * The span of every event at the sites, or the last year when there are none.
 * Used by the date filter to show meaningful defaults.
 */
export function useDefaultDateRange(sites: SiteWithEvents[]): {
  defaultStartDate: Date;
  defaultEndDate: Date;
} {
  return useMemo(() => {
    const periods = sites.flatMap((site) => site.events.map((event) => eventPeriod(event.date)));

    if (periods.length === 0) {
      const defaultEndDate = new Date();
      const defaultStartDate = new Date(defaultEndDate);
      defaultStartDate.setFullYear(defaultStartDate.getFullYear() - 1);
      return { defaultStartDate, defaultEndDate };
    }

    return {
      defaultStartDate: new Date(Math.min(...periods.map(({ start }) => start.getTime()))),
      defaultEndDate: new Date(Math.max(...periods.map(({ end }) => end.getTime()))),
    };
  }, [sites]);
}
