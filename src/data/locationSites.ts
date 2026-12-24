import type { Site } from "../types";
import type { LocationId } from "../config/locations";
import { cubaSites } from "./cubaSites";
import { lebanonSites } from "./lebanonSites";
import { mockSites } from "./mockSites";
import { ukraineSites } from "./ukraineSites";
import { westBankSites } from "./westBankSites";

/** Sites shown for each location. Gaza stays in mockSites.ts, which also seeds the database. */
export const LOCATION_SITES: Record<LocationId, Site[]> = {
  gaza: mockSites,
  "west-bank": westBankSites,
  lebanon: lebanonSites,
  cuba: cubaSites,
  ukraine: ukraineSites,
};
