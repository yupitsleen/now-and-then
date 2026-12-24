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
  {
    id: "an-nasr-mosque-nablus",
    name: "An-Nasr Mosque",
    nameArabic: "مسجد النصر",
    type: "mosque",
    // The present building; the site has been a mosque since 1187
    yearBuilt: "1935",
    coordinates: [32.21896, 35.26155],
    status: "damaged",
    dateDestroyed: "2025-03-07",
    dateDestroyedIslamic: "7 Ramadan 1446 AH",
    lastUpdated: "2026-12-23",
    description:
      "Mosque on the central square of the Old City of Nablus, partially burned during an Israeli military raid on March 7, 2025, the first Friday of Ramadan. Witnesses said the fire destroyed the imam's quarters and damaged walls and carpets. Palestinian officials said Israeli forces set the fire and blocked firefighters; the Israeli army gave AFP no immediate comment. It reopened in June 2025.",
    historicalSignificance:
      "Stands on the site of a Byzantine and later Crusader church that became a mosque in 1187. The earlier mosque was destroyed by the 1927 earthquake and replaced by the present building in 1935.",
    culturalValue:
      "Its turquoise dome is a landmark of the Old City. The Nablus municipality describes it as a historical mosque and an important heritage landmark.",
    verifiedBy: ["Agence France-Presse"],
    religiousSignificance: true,
    sources: [
      {
        organization: "Agence France-Presse / Al-Monitor",
        title: "Palestinian officials accuse Israeli forces of damaging historic West Bank mosque",
        url: "https://www.al-monitor.com/originals/2025/03/palestinian-officials-accuse-israeli-forces-damaging-historic-west-bank-mosque",
        date: "2025-03-07",
        type: "journalism",
      },
      {
        organization: "Middle East Monitor",
        title: "Israeli forces set fire to Nablus mosque, stop dawn prayers",
        url: "https://www.middleeastmonitor.com/20250307-israeli-forces-set-fire-to-nablus-mosque-stop-dawn-prayers/",
        date: "2025-03-07",
        type: "journalism",
      },
      {
        organization: "Wikipedia",
        title: "An-Nasr Mosque",
        url: "https://en.wikipedia.org/wiki/An-Nasr_Mosque",
        type: "reference",
      },
    ],
  },
];
