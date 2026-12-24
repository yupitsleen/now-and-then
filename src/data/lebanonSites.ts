import type { Site } from "../types";

/** Sites for the Lebanon location. Fact-checked 2026-12-23 against the sources listed on each site. */
export const lebanonSites: Site[] = [
  {
    id: "st-george-church-derdghaya",
    name: "St. George Melkite Catholic Church",
    nameArabic: "كنيسة مار جاورجيوس",
    type: "church",
    // NPR's dating. AP says 18th century
    yearBuilt: "19th century",
    // OpenStreetMap's point for Derdghaya village; no source gives the building's coordinates
    coordinates: [33.28019, 35.37029],
    coordinatesApproximate: true,
    // Not "destroyed": AP uses that word, but NPR and L'Orient-Le Jour describe a lost facade on a standing building
    status: "heavily-damaged",
    dateDestroyed: "2024-10-09",
    dateDestroyedIslamic: "6 Rabi' al-Thani 1446 AH",
    lastUpdated: "2026-12-23",
    description:
      "Melkite Greek Catholic church in the village of Derdghaya, near Tyre. Israeli airstrikes on October 9, 2024 sheared off one of its walls and left the interior in rubble. Lebanese officials said eight people were killed in and around the church, which was sheltering displaced people. The Israeli military confirmed the strikes and said they targeted \"terrorists\".",
    historicalSignificance:
      "Expanded in 1911 and restored in 1980 and 2017. Its priest told AP that the church lost its western wall in the 1978 Israeli invasion and that its residential rooms were hit in 1992.",
    culturalValue:
      "The church of the village's Melkite community, serving about 30 families. After the strike, Mass moved to a small underground room beside the ruins.",
    verifiedBy: ["NPR", "Associated Press"],
    religiousSignificance: true,
    communityGatheringPlace: true,
    sources: [
      {
        organization: "NPR",
        title: "What the Israel-Hezbollah war did to Lebanon's cultural heritage sites",
        url: "https://www.npr.org/2024/12/23/nx-s1-5213230/lebanon-cultural-heritage-israel-war-Hezbollah",
        date: "2024-12-23",
        type: "journalism",
      },
      {
        organization: "Associated Press / iNFOnews",
        title: "In the ruins of a bombed-out church in Lebanon, there's now a tiny Christmas tree",
        url: "https://infonews.ca/?p=4527476",
        date: "2024-12-23",
        type: "journalism",
      },
      {
        organization: "L'Orient-Le Jour",
        title: "A churchless Christmas in Derdghaya",
        url: "https://today.lorientlejour.com/article/1441208/a-churchless-christmas-in-derdghaya.html",
        date: "2024-12-26",
        type: "journalism",
      },
      {
        organization: "Aid to the Church in Need",
        title: "At least eight killed in airstrike on church in Lebanon",
        url: "https://www.churchinneed.org/at-least-eight-killed-in-airstrike-on-church-in-lebanon/",
        date: "2024-10-12",
        type: "documentation",
      },
    ],
  },
  {
    id: "sursock-palace-beirut",
    name: "Sursock Palace",
    nameArabic: "قصر موسى سرسق",
    type: "historic-building",
    // The family's and AP's date. Wikipedia argues for the late 1870s: it is absent from an 1876 map
    yearBuilt: "1860",
    coordinates: [33.89367, 35.51756],
    status: "heavily-damaged",
    dateDestroyed: "2020-08-04",
    dateDestroyedIslamic: "14 Dhu al-Hijjah 1441 AH",
    lastUpdated: "2026-12-23",
    description:
      "Three-story mansion in the Achrafieh district, overlooking the port of Beirut. The port explosion of August 4, 2020 blew off its roof, brought down the top-floor ceilings and some walls, and shattered almost every window and door. Its owner said the damage was ten times worse than that of the 15-year civil war.",
    historicalSignificance:
      "Built for Moussa Sursock, of one of Beirut's leading merchant families, and home to five generations of it. Repairing its civil war damage had taken 20 years.",
    culturalValue:
      "A listed heritage building holding the family's art collection and Ottoman-era furniture. Lady Yvonne Sursock Cochrane, who campaigned for Beirut's old houses, was inside during the blast and died on August 31, 2020.",
    verifiedBy: ["Associated Press"],
    sources: [
      {
        organization: "Associated Press / Inquirer",
        title: "Blast destroyed landmark 19th century palace in Beirut",
        url: "https://newsinfo.inquirer.net/1319492/blast-destroyed-landmark-19th-century-palace-in-beirut",
        date: "2020-08-10",
        type: "journalism",
      },
      {
        organization: "The Irish Times",
        title: "Putting Beirut's Sursock Palace back together",
        url: "https://www.irishtimes.com/life-and-style/homes-and-property/putting-beirut-s-sursock-palace-back-together-1.4661043",
        date: "2021-09-04",
        type: "journalism",
      },
      {
        organization: "Sursock Palace",
        title: "History",
        url: "https://www.sursockpalace.com/history",
        type: "documentation",
      },
      {
        organization: "Wikipedia",
        title: "Moussa Sursock Palace",
        url: "https://en.wikipedia.org/wiki/Sursock_Palace",
        type: "reference",
      },
    ],
  },
];
