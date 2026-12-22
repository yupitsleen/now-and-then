import type { LocaleCode } from "../types/i18n";

/**
 * Everything that differs between places. Adding a location = one entry here,
 * its sites in data/locationSites.ts, and its id in deploy.yml.
 */
export interface LocationConfig {
  /** Shown in the header, footer, tab title and exports */
  name: Record<LocaleCode, string>;
  /** Main maps when no site is selected: [latitude, longitude] */
  center: [number, number];
  zoom: number;
  /** Small locator map beside the timeline */
  miniMap: { center: [number, number]; zoom: number };
}

export const LOCATIONS = {
  gaza: {
    name: { en: "Gaza", ar: "غزة", it: "Gaza" },
    // Slightly north of true center, to fit the strip in the viewport
    center: [31.42, 34.38],
    zoom: 10.5,
    // Shifted east of the main center to show less sea
    miniMap: { center: [31.4, 34.4], zoom: 8.5 },
  },
} satisfies Record<string, LocationConfig>;

export type LocationId = keyof typeof LOCATIONS;

const DEFAULT_LOCATION: LocationId = "gaza";

/**
 * Read the location from a URL path. The location is the last segment of the
 * app's base path: "/now-and-then/gaza/" in production, "/gaza" or "/" in dev.
 *
 * @returns the location id, and the router basename that keeps in-app links on it
 */
export function resolveLocation(pathname: string): { id: LocationId; basename: string } {
  const segments = pathname.split("/");
  const index = segments.findIndex((segment) => Object.hasOwn(LOCATIONS, segment));
  if (index === -1) return { id: DEFAULT_LOCATION, basename: "" };
  return {
    id: segments[index] as LocationId,
    basename: segments.slice(0, index + 1).join("/"),
  };
}

// ponytail: read once at load, because switching location is a full page load.
// Move to a context if switching ever has to happen without one.
export const { id: LOCATION_ID, basename: BASENAME } = resolveLocation(window.location.pathname);

export const LOCATION: LocationConfig = LOCATIONS[LOCATION_ID];
