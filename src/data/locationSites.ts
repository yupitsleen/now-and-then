import type { Site } from "../types";
import type { LocationId } from "../config/locations";
import { cubaSites } from "./cubaSites";
import { mockSites } from "./mockSites";

/** Sites shown for each location. Gaza stays in mockSites.ts, which also seeds the database. */
export const LOCATION_SITES: Record<LocationId, Site[]> = {
  gaza: mockSites,
  cuba: cubaSites,
};
