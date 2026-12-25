/**
 * Core type definitions for Now & Then MVP
 * Only includes types we're actively using - following JIT principle
 */

/**
 * Re-export FilterState for convenient imports
 */
export type { FilterState } from "./filters";

/**
 * Source documentation reference
 */
export interface Source {
  organization: string;
  title: string;
  url?: string;
  date?: string;
  type: string; // Now accepts any string - use SOURCE_TYPE_REGISTRY for valid types
}

/**
 * Image with attribution information
 */
export interface ImageWithAttribution {
  url: string;
  credit: string; // Photographer, organization, or source name
  license?: string; // e.g., "CC BY-SA 4.0", "Fair Use", "Public Domain"
  sourceUrl?: string; // Link to original source
  date?: string; // When photo was taken
  description?: string; // Additional context about the image
}

/**
 * Heritage site (MVP simplified schema)
 */
export interface Site {
  id: string;
  name: string;
  nameArabic?: string;
  type: string; // Now accepts any string - use SITE_TYPE_REGISTRY for valid types
  yearBuilt: string;
  coordinates: [number, number]; // [latitude, longitude] - Leaflet format

  /**
   * True when no source publishes building-level coordinates for this site
   * (private museums, razed 1948/1967 village buildings, aggregate entries).
   * The coordinates are a neighborhood/village-level placement, not the building.
   */
  coordinatesApproximate?: boolean;

  status: string; // Now accepts any string - use STATUS_REGISTRY for valid statuses

  /**
   * Date when the site was destroyed or damaged.
   *
   * "YYYY-MM-DD" when sources support day precision; "YYYY-MM" when sources
   * only support the month — never invent a day. Leave undefined if only a
   * survey/assessment date is available.
   */
  dateDestroyed?: string;

  lastUpdated: string; // ISO date string - tracks when WE last modified this data row

  /**
   * Survey Date - Date when verification source assessed/surveyed the site (ISO date string).
   *
   * **Purpose:** Archival timestamp for when damage was documented, not when it occurred.
   *
   * **Usage:**
   * - Acts as fallback timeline date when `dateDestroyed` is unknown
   * - Display as "Survey Date" in UI (not "Source Assessment Date")
   * - Used by `getEffectiveDestructionDate()` for timeline positioning
   *
   * **Examples:**
   * - Site destroyed in Oct 2023, surveyed in May 2024 → use `dateDestroyed`
   * - Site damage date unknown, surveyed in Oct 2025 → use `sourceAssessmentDate`
   *
   * **Display Guidelines:**
   * - Tables: Show in "Survey Date" column (separate from destruction date)
   * - Site Detail: Show "Survey Date: [date]" when destruction date is "Unknown"
   * - Timeline: Include dot for survey date (hollow if no destruction date)
   */
  sourceAssessmentDate?: string;

  description: string;
  historicalSignificance: string;
  culturalValue: string;
  images?: {
    before?: ImageWithAttribution;
    after?: ImageWithAttribution;
    satellite?: ImageWithAttribution;
  };
  sources: Source[];

  // Timeline animation enhancements (Phase 2+)
  unescoListed?: boolean;
  artifactCount?: number;

  // Metadata for grouped collections
  metadata?: {
    isCollection?: boolean;
    estimatedBuildingCount?: string;
    collectionRationale?: string;
  };
}

/** Something that happened at one or more sites. */
export interface SiteEvent {
  id: string;
  /** Never empty. createEvent() fills in "Event at [site name]". */
  name: string;
  /** "YYYY-MM-DD", "YYYY-MM" or "YYYY". Never invent precision the sources don't give. */
  date: string;
  /** Condition after the event, a STATUS_REGISTRY key. Colors the marker. */
  status?: string;
  description?: string;
  sources?: Source[];
}

/** A site joined with its events, oldest first. */
export type SiteWithEvents = Site & { events: SiteEvent[] };

/** From the flag. Reach components as Tailwind classes (bg-brand, text-accent, ...) */
export interface SiteGroupColors {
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
}

/** A named set of sites, shown one at a time. Sites don't name their groups. */
export interface SiteGroup {
  /** Also the web address: "gaza", "cuba" */
  id: string;
  /** Shown in the header, footer, tab title and exports */
  name: string;
  /** Set only where the interface is offered in Arabic */
  nameArabic?: string;
  siteIds: string[];
  /** Main maps when no site is selected: [latitude, longitude] */
  center: [number, number];
  zoom: number;
  /** Small locator map beside the timeline */
  miniMap: { center: [number, number]; zoom: number };
  colors: SiteGroupColors;
}
