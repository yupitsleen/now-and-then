import type { Translations } from "../types/i18n";

/**
 * English translations
 *
 * Default language for Now & Then application.
 */
export const en: Translations = {
  common: {
    loading: "Loading...",
    close: "Close",
    next: "Next",
    previous: "Previous",
    reset: "Reset",
    help: "Help",
    unknown: "Unknown",
  },

  header: {
    title: "Then & Now",
  },

  map: {
    switchTo: "Switch to",
    satelliteImagery: "satellite imagery",
  },

  timeline: {
    play: "Play",
    pause: "Pause",
    playTooltip: "Animate the left map to show site destruction events over time",
    speed: "Speed",
    syncMap: "Sync Map",
    showUnknownDates: "Show Unknown Dates",
    showUnknownDatesTooltip:
      "Sites without destruction dates are shown using their survey date instead",
    zoomToSite: "Zoom to Site",
    showMapMarkers: "Show Map Markers",
    comparisonMode: "Comparison Mode",
    previousAriaLabel: "Go to previous destruction event",
    previousTitle: "Navigate to previous site destruction event",
    nextAriaLabel: "Go to next destruction event",
    nextTitle: "Navigate to next site destruction event",
    to: "to",
    tooltipDefault:
      "Click Play to animate through destruction events on the left map. Use the date filter to focus on specific time periods. Click dots to see site details.",
    tooltipAdvanced:
      "Sites timeline: each dot is one heritage site, placed on the date it was destroyed.\n" +
      "• Dots stacked into a column were destroyed on the same day, so a taller column is a heavier day.\n" +
      "• Hollow rings below the axis are sites whose sources record the month but not the day. They spread across that month to show the window, not an exact date.\n" +
      "Click a dot to select that site on the maps and in the sites list; use Previous/Next to step between events. Switch to the Imagery tab to move through the dates of available satellite imagery instead.",
    tooltipImagery:
      "Imagery timeline: each tick is a date the satellite archive has imagery for. Drag a handle to change which imagery the maps show. Switch to the Sites tab to browse heritage sites by their destruction date instead.",
    interval: "Interval",
    intervalAsLargeAsPossible: "As large as possible",
    intervalAsLargeAsPossibleTooltip:
      "Before map is the earliest available release, and After map is the latest available release.",
    intervalAsSmallAsPossible: "As small as possible",
    intervalAsSmallAsPossibleTooltip:
      "Before map is the last release preceding the destruction date.",
    interval1Month: "1 month (30 days)",
    interval1MonthTooltip: "Before map is dated 30 days before the destruction date.",
    interval1Year: "1 year",
    interval1YearTooltip: "Before map is dated 1 year before the destruction date.",
    interval5Years: "5 years",
    interval5YearsTooltip: "Before map is dated 5 years before the destruction date.",
    syncMapVersion: "Sync Map Version",
    syncMapVersionTooltip:
      "Automatically jumps to the satellite imagery release closest to (and after) each site's destruction date",
    beforeImageryDate: "Before imagery",
    afterImageryDate: "After imagery",
    manualMapVersion: "Manual Map Version Range",
    manualMapVersionTooltip:
      "Keeps the satellite imagery you picked on the slider when you click a site",
    unknownDate: "Unknown",
    noImageryAvailable: "No imagery releases available",
    separateTimelines: "Separate Timelines",
    separateTimelinesTooltip:
      "Show the imagery slider and the site timeline stacked instead of as tabs",
    tabImagery: "Imagery",
    tabSites: "Sites",
    advancedSettings: "Advanced Settings",
    darkMode: "Dark Mode",
    language: "Language",
  },

  table: {
    type: "Type",
    status: "Status",
    yearBuilt: "Year Built",
    dateDestroyed: "Date Destroyed",
    viewDetails: "View Details",
    heritageSites: "Heritage Sites",
    expandTable: "Expand table to see all columns",
    selectExportFormat: "Select export format",
    export: "Export",
    siteName: "Site Name",
    destructionDate: "Destruction Date",
    surveyDate: "Survey Date",
    tooltip:
      "Click any site row to view detailed information. Use column headers to sort.",
    tooltipDataPage:
      "Browse and filter all heritage sites. Click any row to view detailed information. Use column headers to sort. Export filtered data using the export button above.",
    showing: "Showing",
    site: "site",
    sites: "sites",
    description: "Description",
    coordinates: "Coordinates",
    sources: "Sources",
    lastUpdated: "Last Updated",
  },

  filters: {
    filters: "Filters",
    filterActive: "Filter active",
    settings: "Settings",
    sites: "Sites",
    clear: "Clear",
    clearAll: "Clear All",
    searchPlaceholder: "Search...",
    search: "Search",
    clearSearch: "Clear search",
    openFilters: "Open filters menu",
    hideFilters: "Hide",
    showFilters: "Show filters",
    switchToSidebar: "Switch to sidebar",
    switchToTopBar: "Switch to top bar",
    siteType: "Site Type",
    selectTypes: "Select types...",
    selectStatus: "Select status...",
    destructionDate: "Destruction Date Range",
    yearBuilt: "Year Built Range",
    showingCount: "Showing {{filtered}} of {{total}} sites",
    apply: "Apply",
    closeFilters: "Close filters",
    fromDate: "From",
    toDate: "To",
    fromYear: "From year",
    toYear: "To year",
  },

  siteTypes: {
    mosque: "Mosque",
    church: "Church",
    archaeological: "Archaeological Site",
    museum: "Museum",
    historicBuilding: "Historic Building",
    hospital: "Hospital",
    school: "School / University",
    monument: "Monument",
    cemetery: "Cemetery",
    archive: "Archive",
  },

  siteStatus: {
    destroyed: "Destroyed",
    heavilyDamaged: "Severely Damaged",
    looted: "Looted",
    damaged: "Moderately Damaged",
    abandoned: "Abandoned",
    unknown: "Unverified",
    unharmed: "Undamaged",
  },

  siteDetail: {
    historicalSignificance: "Historical Significance",
    sources: "Sources",
    images: "Images",
    coordinates: "Coordinates",
    coordinatesApproximate: "approximate",
    siteType: "Site Type",
    yearBuilt: "Year Built",
    status: "Status",
    dateDestroyed: "Date Destroyed/Damaged",
    surveyDate: "Survey Date",
    lastUpdated: "Last Updated",
    description: "Description",
    whatWasLost: "What Was Lost",
    beforeDestruction: "Before destruction",
    afterDestruction: "After destruction",
    seeMore: "See More",
  },

  aria: {
    changeLocation: "Change location",
    viewGithub: "View source code on GitHub",
    resizeTable: "Resize table",
    dragToResizeTable: "Drag to resize table",
  },

  pagination: {
    showingPage: "Showing page",
    of: "of",
    totalSites: "total sites",
    previous: "Previous",
    next: "Next",
    goToPage: "Go to page",
  },

  loading: {
    message: "Loading...",
    pleaseWait: "Loading content, please wait...",
  },

  footer: {
    title: "{location}: Then & Now",
    github: "Github",
  },

};
