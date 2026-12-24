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
  {
    id: "el-cobre-basilica",
    name: "Basilica of Our Lady of Charity of El Cobre",
    type: "church",
    yearBuilt: "1927",
    coordinates: [20.05074, -75.94909],
    status: "damaged",
    dateDestroyed: "2025-10-29",
    lastUpdated: "2026-12-23",
    description:
      "National shrine in the town of El Cobre, west of Santiago de Cuba. Hurricane Melissa struck on October 29, 2025 as a Category 3 storm, tearing masonry from the walls, breaking stained-glass windows and letting in water. The rector called the damage partial. Restoration of the roof, woodwork and sculpture was under way by February 2026.",
    historicalSignificance:
      "The present church was inaugurated in September 1927, after the old shrine collapsed in 1906, and was made a basilica in 1977. Popes Benedict XVI and Francis visited in 2012 and 2015.",
    culturalValue:
      "Home of the image of Our Lady of Charity, patroness of Cuba, and the country's main Catholic pilgrimage site. More than 500 people visited each day before the storm.",
    verifiedBy: ["Catholic News Agency"],
    religiousSignificance: true,
    communityGatheringPlace: true,
    sources: [
      {
        organization: "Catholic News Agency / National Catholic Register",
        title: "Cuba's National Marian Shrine Damaged by Hurricane Melissa",
        url: "https://www.ncregister.com/cna/cuba-hurricane-melissa-damage",
        date: "2025-10-31",
        type: "journalism",
      },
      {
        organization: "OnCubaNews",
        title: "Sanctuary of Our Lady of Charity of El Cobre needs help after damage from Melissa",
        url: "https://oncubanews.com/en/cuba/sanctuary-of-our-lady-of-charity-of-el-cobre-needs-help-after-damage-from-melissa/",
        date: "2025-10-30",
        type: "journalism",
      },
      {
        organization: "CiberCuba",
        title: "This is how the Sanctuary of the Cobre is recovering after Hurricane Melissa",
        url: "https://en.cibercuba.com/noticias/2026-02-18-u1-e135253-s27061-nid321157-asi-recupera-santuario-cobre-despues-huracan-melissa",
        date: "2026-02-18",
        type: "journalism",
      },
      {
        organization: "EcuRed",
        title: "Santuario de Nuestra Señora de la Virgen de la Caridad del Cobre",
        url: "https://www.ecured.cu/Bas%C3%ADlica_y_Santuario_del_Cobre",
        type: "reference",
      },
      {
        organization: "Wikipedia (Spanish)",
        title: "Basílica Santuario Nacional de Nuestra Señora de la Caridad del Cobre",
        url: "https://es.wikipedia.org/wiki/Bas%C3%ADlica_Santuario_Nacional_de_Nuestra_Se%C3%B1ora_de_la_Caridad_del_Cobre",
        type: "reference",
      },
    ],
  },
];
