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
  /** Destruction dates shown on first load; null bounds show every site */
  defaultDates: { start: Date | null; end: Date | null };
  /** From the flag. Reach components as Tailwind classes (bg-brand, text-accent, ...) */
  colors: {
    /** Buttons, focus rings, footer, "before" imagery */
    brand: string;
    brandHover: string;
    /** `brand` for dark mode and the always-black header. Aim for 4.5:1 on #121212. */
    brandOnDark: string;
    /** Dark-mode footer and pressed toggles */
    brandMuted: string;
    /** Triangle, timeline dots, "after" imagery */
    accent: string;
    accentOnDark: string;
    accentMuted: string;
  };
}

const PALESTINE_COLORS: LocationConfig["colors"] = {
  brand: "#009639",
  brandHover: "#007b2f",
  brandOnDark: "#009639",
  brandMuted: "#2d5a38",
  accent: "#ed3039",
  accentOnDark: "#ed3039",
  accentMuted: "#8b2a30",
};

export const LOCATIONS = {
  gaza: {
    name: { en: "Gaza", ar: "غزة", it: "Gaza" },
    // Slightly north of true center, to fit the strip in the viewport
    center: [31.42, 34.38],
    zoom: 10.5,
    // Shifted east of the main center to show less sea
    miniMap: { center: [31.4, 34.4], zoom: 8.5 },
    defaultDates: { start: new Date("2023-10-01"), end: new Date("2024-10-01") },
    colors: PALESTINE_COLORS,
  },
  "west-bank": {
    name: { en: "West Bank", ar: "الضفة الغربية", it: "Cisgiordania" },
    center: [31.95, 35.25],
    zoom: 9,
    miniMap: { center: [31.95, 35.25], zoom: 7 },
    defaultDates: { start: null, end: null },
    colors: PALESTINE_COLORS,
  },
  lebanon: {
    name: { en: "Lebanon", ar: "لبنان", it: "Libano" },
    center: [33.87, 35.85],
    zoom: 8,
    miniMap: { center: [33.87, 35.85], zoom: 6 },
    defaultDates: { start: null, end: null },
    colors: {
      // The cedar's green, darkened for white text
      brand: "#007a3d",
      brandHover: "#006231",
      brandOnDark: "#009a4b",
      brandMuted: "#2a5a40",
      accent: "#ed1c24",
      accentOnDark: "#f0353c",
      accentMuted: "#8b2228",
    },
  },
  cuba: {
    name: { en: "Cuba", ar: "كوبا", it: "Cuba" },
    center: [21.6, -79.5],
    zoom: 5,
    miniMap: { center: [21.6, -79.5], zoom: 4 },
    defaultDates: { start: null, end: null },
    colors: {
      brand: "#002a8f",
      brandHover: "#001f6b",
      brandOnDark: "#3b7ddd",
      brandMuted: "#1f3a6e",
      accent: "#cb1515",
      accentOnDark: "#ed3039",
      accentMuted: "#7d1f24",
    },
  },
  ukraine: {
    name: { en: "Ukraine", ar: "أوكرانيا", it: "Ucraina" },
    center: [48.4, 31.2],
    zoom: 5,
    miniMap: { center: [48.4, 31.2], zoom: 4 },
    defaultDates: { start: null, end: null },
    colors: {
      brand: "#0057b7",
      brandHover: "#004494",
      brandOnDark: "#4a90e2",
      brandMuted: "#1f3f6e",
      // Not in the flag: its yellow is unreadable behind the white text on accent buttons
      accent: "#cb1515",
      accentOnDark: "#ed3039",
      accentMuted: "#7d1f24",
    },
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

/** Where a location lives, next to the current one: "/now-and-then/cuba/", or "/cuba/" in dev */
export function locationUrl(id: LocationId, basename: string = BASENAME): string {
  return `${basename.slice(0, basename.lastIndexOf("/"))}/${id}/`;
}

/** Hand the location's colors to the theme tokens in index.css */
export function applyLocationColors({ colors }: LocationConfig): void {
  const { style } = document.documentElement;
  style.setProperty("--location-brand", colors.brand);
  style.setProperty("--location-brand-hover", colors.brandHover);
  style.setProperty("--location-brand-on-dark", colors.brandOnDark);
  style.setProperty("--location-brand-muted", colors.brandMuted);
  style.setProperty("--location-accent", colors.accent);
  style.setProperty("--location-accent-on-dark", colors.accentOnDark);
  style.setProperty("--location-accent-muted", colors.accentMuted);
}
