import type { SiteGroup, SiteGroupColors } from "../types";

const PALESTINE_COLORS: SiteGroupColors = {
  brand: "#009639",
  brandHover: "#007b2f",
  brandOnDark: "#009639",
  brandMuted: "#2d5a38",
  accent: "#ed3039",
  accentOnDark: "#ed3039",
  accentMuted: "#8b2a30",
};

/**
 * Site ids are written out, not read from the site files: main.tsx loads this
 * file for the colors, and the site data is large. validateSites.test.ts keeps
 * the two in step.
 */
export const SITE_GROUPS = {
  gaza: {
    id: "gaza",
    name: "Gaza",
    nameArabic: "غزة",
    // Slightly north of true center, to fit the strip in the viewport
    center: [31.42, 34.38],
    zoom: 10.5,
    // Shifted east of the main center to show less sea
    miniMap: { center: [31.4, 34.4], zoom: 8.5 },
    colors: PALESTINE_COLORS,
    siteIds: [
      "great-omari-mosque",
      "church-st-porphyrius",
      "qasr-al-basha",
      "hammam-al-samra",
      "sayed-al-hashim-mosque",
      "ibn-uthman-mosque",
      "ibn-marwan-mosque",
      "byzantine-church-jabaliya",
      "al-qarara-cultural-museum",
      "rashad-shawa-cultural-center",
      "anthedon-harbour",
      "tell-el-ajjul",
      "tell-es-sakan",
      "central-archives-gaza",
      "saint-hilarion-monastery",
      "ard-al-moharbeen-cemetery",
      "israa-university-museum",
      "rafah-museum",
      "omari-mosque-jabaliya",
      "al-saqqa-palace",
      "al-ghussein-house",
      "al-qissariya-market",
      "commonwealth-war-cemetery",
      "mathaf-al-funduq",
      "deir-al-balah-museum",
      "tell-ruqeish",
      "samir-mansour-bookshop",
      "dar-assaada-manuscript-center",
      "sabil-ar-rifaiya",
      "khader-tarazi-house",
      "ministry-storage-sheikh-radwan",
      "zofor-domri-mosque",
      "akkad-museum",
      "shababeek-art-center",
      "katib-wilaya-mosque",
      "al-shawa-house",
      "sheikh-radwan-cemetery",
      "shaikh-zakaria-mosque",
      "al-mughrabi-mosque",
      "sett-ruqayya-mosque",
      "ali-ibn-marwan-shrine",
      "abu-al-azm-shamshon-shrine",
      "unknown-soldier-memorial-gaza",
      "tell-al-muntar",
      "tell-rafah",
      "al-bureij-mosaic",
      "english-cemetery-az-zawaida",
      "old-gaza-municipality-building",
      "an-nassr-cinema",
      "as-samer-cinema",
      "baptist-hospital-emergency-building",
      "baptist-hospital-surgery-building",
      "ebaf-storage-facility",
      "hani-saba-house",
      "raghib-al-alami-house",
      "historic-gaza-old-city-residential-a",
      "historic-daraj-quarter-buildings",
      "historic-gaza-commercial-public-buildings",
      "historic-gaza-zaytoun-quarter-buildings",
      "barquq-castle",
      "great-mosque-khan-yunis",
      "holy-family-church-gaza",
      "abasan-mosaics",
      "islamic-university-central-library",
      "gaza-municipal-library",
      "al-kalima-library",
      "ataa-library-beit-hanoun",
      "ibrahim-abu-shaar-heritage-diwan",
      "mavi-marmara-memorial",
      "othman-ibn-qushqar-mosque",
      "gaza-war-cemetery-al-tuffah",
      "edward-said-public-library",
      "al-aqsa-university-library",
      "eltiqa-gallery",
      "diana-tamari-sabbagh-library",
      "enaim-library",
      "al-nahda-library",
      "kanaan-educational-institute",
      "umm-al-nasr-mosque",
      "al-amin-muhammad-mosque",
      "edward-said-conservatory-gaza",
      "maiuma-ancient-port",
      "atfaluna-society-deaf-children",
      "al-quds-open-university-library-gaza",
      "shahwan-museum",
      "al-sununu-foundation",
      "al-shorouq-al-daem-library",
      "lubbud-library",
      "al-shifa-hospital",
      "al-ahli-arab-hospital",
      "nasser-medical-complex",
      "al-quds-hospital",
      "kamal-adwan-hospital",
      "indonesian-hospital",
      "islamic-university-gaza",
      "al-azhar-university-gaza",
      "university-college-applied-sciences",
      "al-aqsa-university",
      "unrwa-schools-gaza-north",
      "european-gaza-hospital",
      "al-awda-hospital-jabalia",
      "abu-yousuf-al-najjar-hospital",
      "al-rantisi-hospital",
      "gaza-psychiatric-hospital",
      "abu-hussein-school-jabalia",
      "al-sardi-school-nuseirat",
      "al-israa-university",
      "rafah-refugee-camp-school-cluster",
      "deir-el-balah-bronze-age-cemetery",
      "souq-al-zawiya",
      "khalid-ibn-walid-mosque-al-qarara",
      "al-faruq-mosque-khan-yunis",
      "shuhada-al-aqsa-mosque-deir-balah",
      "lifta-mosque",
      "umar-ibn-al-khattab-mosque-ein-karem",
      "iqrit-church",
      "zirin-mosque",
      "qaqun-fortress",
      "birim-church",
      "sheikh-eid-mosque-mughrabi-quarter",
      "bou-medyan-zaouia",
      "imwas-mosque",
      "yalo-village",
      "beit-nuba-mosque",
      "ibrahim-al-maqadma-mosque",
      "american-international-school-gaza",
      "islamic-university-gaza-library",
      "imad-akel-mosque",
      "al-omari-mosque-jabaliya",
      "mahkamah-mosque",
      "ibby-library-beit-hanoun",
      "al-husseini-shrine",
      "ali-abu-al-kass-shrine",
      "al-ghussein-shrine-cemetery",
      "zawiya-al-ahmadiya",
      "aybaki-mosque",
      "al-soussi-mosque",
      "al-hassaina-mosque",
      "sheikh-khalid-mosque",
      "st-philip-episcopal-church",
      "khan-abu-shaban",
      "ash-sheikh-sad-mosque",
      "rajab-abedrabboh-house-shop",
      "hathat-house",
      "theater-day-productions",
      "palestinian-institute-of-music",
      "riyad-al-qishawi-beit-sitti",
    ],
  },
  "west-bank": {
    id: "west-bank",
    name: "West Bank",
    center: [31.95, 35.25],
    zoom: 9,
    miniMap: { center: [31.95, 35.25], zoom: 7 },
    colors: PALESTINE_COLORS,
    siteIds: [
      "al-khadra-mosque-nablus",
      "an-nasr-mosque-nablus",
    ],
  },
  lebanon: {
    id: "lebanon",
    name: "Lebanon",
    center: [33.87, 35.85],
    zoom: 8,
    miniMap: { center: [33.87, 35.85], zoom: 6 },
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
    siteIds: [
      "st-george-church-derdghaya",
      "sursock-palace-beirut",
    ],
  },
  cuba: {
    id: "cuba",
    name: "Cuba",
    center: [21.6, -79.5],
    zoom: 5,
    miniMap: { center: [21.6, -79.5], zoom: 4 },
    colors: {
      brand: "#002a8f",
      brandHover: "#001f6b",
      brandOnDark: "#3b7ddd",
      brandMuted: "#1f3a6e",
      accent: "#cb1515",
      accentOnDark: "#ed3039",
      accentMuted: "#7d1f24",
    },
    siteIds: [
      "hotel-saratoga-havana",
      "el-cobre-basilica",
    ],
  },
  ukraine: {
    id: "ukraine",
    name: "Ukraine",
    center: [48.4, 31.2],
    zoom: 5,
    miniMap: { center: [48.4, 31.2], zoom: 4 },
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
    siteIds: [
      "savur-mohyla-memorial",
      "skovoroda-museum",
    ],
  },
} satisfies Record<string, SiteGroup>;

export type SiteGroupId = keyof typeof SITE_GROUPS;

const DEFAULT_GROUP: SiteGroupId = "gaza";

/**
 * Read the group from a URL path. The group is the last segment of the
 * app's base path: "/now-and-then/gaza/" in production, "/gaza" or "/" in dev.
 *
 * @returns the group id, and the router basename that keeps in-app links on it
 */
export function resolveGroup(pathname: string): { id: SiteGroupId; basename: string } {
  const segments = pathname.split("/");
  const index = segments.findIndex((segment) => Object.hasOwn(SITE_GROUPS, segment));
  if (index === -1) return { id: DEFAULT_GROUP, basename: "" };
  return {
    id: segments[index] as SiteGroupId,
    basename: segments.slice(0, index + 1).join("/"),
  };
}

// ponytail: read once at load, because switching group is a full page load.
// Move to a context if switching ever has to happen without one.
export const { id: CURRENT_GROUP_ID, basename: BASENAME } = resolveGroup(window.location.pathname);

export const CURRENT_GROUP: SiteGroup = SITE_GROUPS[CURRENT_GROUP_ID];

/** Where a group lives, next to the current one: "/now-and-then/cuba/", or "/cuba/" in dev */
export function groupUrl(id: SiteGroupId, basename: string = BASENAME): string {
  return `${basename.slice(0, basename.lastIndexOf("/"))}/${id}/`;
}

/** Hand the group's colors to the theme tokens in index.css */
export function applyGroupColors({ colors }: SiteGroup): void {
  const { style } = document.documentElement;
  style.setProperty("--group-brand", colors.brand);
  style.setProperty("--group-brand-hover", colors.brandHover);
  style.setProperty("--group-brand-on-dark", colors.brandOnDark);
  style.setProperty("--group-brand-muted", colors.brandMuted);
  style.setProperty("--group-accent", colors.accent);
  style.setProperty("--group-accent-on-dark", colors.accentOnDark);
  style.setProperty("--group-accent-muted", colors.accentMuted);
}
