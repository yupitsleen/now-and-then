import type { Site } from "../types";

/** Sites for the Cuba location. Fact-checked 2026-12-21 against the sources listed on each site. */
export const cubaSites: Site[] = [
  {
    id: "hotel-saratoga-havana",
    name: "Hotel Saratoga",
    type: "historic-building",
    yearBuilt: "1880",
    coordinates: [23.13361, -82.35806],
    // Not "destroyed": no source found confirms the remains were demolished
    status: "heavily-damaged",
    dateDestroyed: "2022-05-06",
    lastUpdated: "2026-12-21",
    description:
      "19th-century building on Paseo del Prado in Old Havana, about 100 meters from the Capitol. An explosion on May 6, 2022, attributed to a gas leak while the hotel was being resupplied, sheared off its facade and gutted the interior, killing 47 people. It was closed for renovation and had no guests.",
    historicalSignificance:
      "Built in 1880 as a warehouse and remodeled into a hotel in 1933. It was rebuilt behind its original street facades and reopened in 2005 as a 96-room luxury hotel.",
    culturalValue:
      "A landmark of the Paseo del Prado whose Aires Libres terrace was a cultural gathering place in the 20th century. The blast also damaged the neighboring Martí Theater, Calvary Baptist Church and Capitol.",
    verifiedBy: ["Associated Press"],
    sources: [
      {
        organization: "Associated Press / PBS NewsHour",
        title: "Powerful blast at Havana hotel kills at least 22",
        url: "https://www.pbs.org/newshour/world/powerful-blast-at-havana-hotel-kills-at-least-11-injures-40",
        date: "2022-05-07",
        type: "journalism",
      },
      {
        organization: "Wikipedia",
        title: "Hotel Saratoga",
        url: "https://en.wikipedia.org/wiki/Hotel_Saratoga",
        date: "2026-08-24",
        type: "reference",
      },
      {
        organization: "Wikipedia",
        title: "Hotel Saratoga explosion",
        url: "https://en.wikipedia.org/wiki/Hotel_Saratoga_explosion",
        date: "2026-07-30",
        type: "reference",
      },
    ],
  },
];
