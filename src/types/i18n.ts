/**
 * Internationalization (i18n) type definitions
 *
 * Defines structure for multi-language support including
 * translation keys, locale configuration, and RTL support.
 */

/**
 * Supported locale codes (BCP 47 language tags)
 */
export type LocaleCode = "en" | "ar";

/**
 * Text direction for locale
 */
export type TextDirection = "ltr" | "rtl";

/**
 * Locale configuration
 */
export interface LocaleConfig {
  /** BCP 47 locale code */
  code: LocaleCode;

  /** Full BCP 47 tag for date/number formatting */
  bcp47: string;

  /** Display name in English */
  name: string;

  /** Display name in native language */
  nativeName: string;

  /** Text direction */
  direction: TextDirection;

  /** Whether this is the default locale */
  isDefault?: boolean;
}

/**
 * Translation namespace structure
 *
 * Organizes translations by feature area for better maintainability.
 */
export interface Translations {
  /** Common UI elements */
  common: {
    loading: string;
    close: string;
    next: string;
    previous: string;
    reset: string;
    help: string;
    unknown: string; // "Unknown"
  };

  /** Header navigation */
  header: {
    title: string;
  };

  /** Map component */
  map: {
    switchTo: string;
    satelliteImagery: string;
  };

  /** Timeline component */
  timeline: {
    play: string;
    pause: string;
    playTooltip: string;
    speed: string;
    syncMap: string;
    showUnknownDates: string;
    showUnknownDatesTooltip: string;
    zoomToSite: string;
    showMapMarkers: string;
    comparisonMode: string;
    previousAriaLabel: string;
    previousTitle: string;
    nextAriaLabel: string;
    nextTitle: string;
    to: string;
    tooltipDefault: string;
    tooltipAdvanced: string;
    tooltipImagery: string;
    interval: string;
    intervalAsLargeAsPossible: string;
    intervalAsLargeAsPossibleTooltip: string;
    intervalAsSmallAsPossible: string;
    intervalAsSmallAsPossibleTooltip: string;
    interval1Month: string;
    interval1MonthTooltip: string;
    interval1Year: string;
    interval1YearTooltip: string;
    interval5Years: string;
    interval5YearsTooltip: string;
    syncMapVersion: string;
    syncMapVersionTooltip: string;
    beforeImageryDate: string;
    afterImageryDate: string;
    manualMapVersion: string;
    manualMapVersionTooltip: string;
    unknownDate: string;
    noImageryAvailable: string;
    separateTimelines: string;
    separateTimelinesTooltip: string;
    tabImagery: string;
    tabSites: string;
    advancedSettings: string;
    darkMode: string;
    language: string;
  };

  /** Table component */
  table: {
    type: string;
    status: string;
    yearBuilt: string;
    dateDestroyed: string;
    viewDetails: string;
    heritageSites: string;
    expandTable: string;
    selectExportFormat: string;
    export: string;
    siteName: string;
    destructionDate: string;
    surveyDate: string;
    showing: string;
    site: string;
    sites: string;
    description: string;
    coordinates: string;
    sources: string;
    tooltip: string;
    tooltipDataPage: string;
    lastUpdated: string;
  };

  /** Filter bar */
  filters: {
    filters: string;
    filterActive: string;
    settings: string;
    sites: string;
    clear: string;
    clearAll: string;
    searchPlaceholder: string;
    search: string;
    clearSearch: string;
    openFilters: string;
    hideFilters: string;
    showFilters: string;
    switchToSidebar: string;
    switchToTopBar: string;
    siteType: string;
    selectTypes: string;
    selectStatus: string;
    destructionDate: string;
    yearBuilt: string;
    showingCount: string;
    apply: string;
    closeFilters: string;
    fromDate: string;
    toDate: string;
    fromYear: string;
    toYear: string;
  };

  /** Site types */
  siteTypes: {
    mosque: string;
    church: string;
    archaeological: string;
    museum: string;
    historicBuilding: string;
    hospital: string;
    school: string;
    monument: string;
    cemetery: string;
    archive: string;
  };

  /** Site statuses */
  siteStatus: {
    destroyed: string;
    heavilyDamaged: string;
    looted: string;
    damaged: string;
    abandoned: string;
    unknown: string;
    unharmed: string;
  };

  /** Site detail panel */
  siteDetail: {
    historicalSignificance: string;
    sources: string;
    images: string;
    coordinates: string;
    coordinatesApproximate: string;
    siteType: string;
    yearBuilt: string;
    status: string;
    dateDestroyed: string;
    surveyDate: string;
    lastUpdated: string;
    description: string;
    whatWasLost: string;
    beforeDestruction: string;
    afterDestruction: string;
    seeMore: string;
  };

  /** Accessibility labels */
  aria: {
    changeLocation: string;
    viewGithub: string;
    resizeTable: string;
    dragToResizeTable: string;
  };

  /** Pagination component */
  pagination: {
    showingPage: string;
    of: string;
    totalSites: string;
    previous: string;
    next: string;
    goToPage: string;
  };

  /** Loading states */
  loading: {
    message: string;
    pleaseWait: string;
  };

  /** Footer component */
  footer: {
    title: string;
    github: string;
  };
}

/**
 * Type-safe translation key paths
 *
 * Allows dot-notation access to nested translation keys
 * e.g., "common.loading", "map.satelliteView"
 */
export type TranslationKey =
  | `common.${keyof Translations["common"]}`
  | `header.${keyof Translations["header"]}`
  | `map.${keyof Translations["map"]}`
  | `timeline.${keyof Translations["timeline"]}`
  | `table.${keyof Translations["table"]}`
  | `filters.${keyof Translations["filters"]}`
  | `siteTypes.${keyof Translations["siteTypes"]}`
  | `siteStatus.${keyof Translations["siteStatus"]}`
  | `siteDetail.${keyof Translations["siteDetail"]}`
  | `aria.${keyof Translations["aria"]}`
  | `pagination.${keyof Translations["pagination"]}`
  | `loading.${keyof Translations["loading"]}`
  | `footer.${keyof Translations["footer"]}`;

/**
 * Translation function type
 */
export type TranslateFunction = (key: TranslationKey, params?: Record<string, string | number>) => string;
