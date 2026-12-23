import type { Site } from "../types";

/** Sites for the West Bank location. Fact-checked 2026-12-23 against the sources listed on each site. */
export const westBankSites: Site[] = [
  {
    id: "al-khadra-mosque-nablus",
    name: "Al-Khadra Mosque",
    nameArabic: "مسجد الخضرة",
    type: "mosque",
    yearBuilt: "1290",
    yearBuiltIslamic: "689 AH",
    // From the Palestinian tourism listing below. Wikipedia's point is over 1 km away, outside the Old City.
    coordinates: [32.21946, 35.25831],
    // The listing says Ras al-Ein Street borders the mosque, but this point is about 100 m east of it
    coordinatesApproximate: true,
    status: "heavily-damaged",
    // ICOMOS dates the bombardment to 3-21 April; no source gives the day the mosque was hit
    dateDestroyed: "2002-04",
    lastUpdated: "2026-12-23",
    description:
      "Mosque at the southwestern edge of the Old City of Nablus. During the Israeli military assault on the city of April 3-21, 2002, tank fire and a bulldozer destroyed large parts of it, including the main prayer hall and facade. ICOMOS Palestine rated the damage grade 4 of 5. It was rebuilt in 2004.",
    historicalSignificance:
      "Described by ICOMOS as the oldest mosque in Nablus. A Crusader church on the site became a mosque in 1187, and an inscription records its rebuilding under the Mamluk sultan Qalawun, who added the square minaret.",
    culturalValue:
      "Served the Yasmina and Qaryun quarters of the Old City. Local Muslim tradition holds that Jacob wept here for his son Joseph, and Samaritan tradition places an earlier synagogue on the site.",
    verifiedBy: ["ICOMOS Palestine"],
    religiousSignificance: true,
    sources: [
      {
        organization: "ICOMOS",
        title: "Heritage at Risk 2002: Palestine - Destruction in the West Bank, April 2002",
        url: "https://www.icomos.org/public/risk/2002/palestine2002.htm",
        date: "2002",
        type: "official",
      },
      {
        organization: "Taawon (Welfare Association)",
        title: "Al-Khadrah Mosque",
        url: "https://yallafalasteen.taawon.org/en/Article/33/Al-Khadrah-Mosque",
        type: "documentation",
      },
      {
        organization: "Destination Palestine",
        title: "Al-Khadra Mosque or Hizn Sidna Yaq'ub Mosque",
        url: "https://assets.destinationpalestine.io/node/287",
        type: "documentation",
      },
      {
        organization: "Wikipedia",
        title: "Al-Khadra Mosque",
        url: "https://en.wikipedia.org/wiki/Al-Khadra_Mosque",
        type: "reference",
      },
    ],
  },
];
