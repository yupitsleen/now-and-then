import type { Site } from "../types";

/** Sites for the Ukraine location. Fact-checked 2026-12-23 against the sources listed on each site. */
export const ukraineSites: Site[] = [
  {
    id: "savur-mohyla-memorial",
    name: "Savur-Mohyla Memorial",
    type: "monument",
    // The opening year in Meduza, AiF and Izvestia. English Wikipedia says 1963, Ukrainian Wikipedia 1969-1975
    yearBuilt: "1967",
    // OpenStreetMap's point for the obelisk on the summit. Wikipedia's is about 100 m north, on the slope
    coordinates: [47.92204, 38.74037],
    status: "destroyed",
    // The day the obelisk fell. The soldier statue had already fallen by August 10
    dateDestroyed: "2014-08-21",
    dateDestroyedIslamic: "25 Shawwal 1435 AH",
    lastUpdated: "2026-12-23",
    description:
      "Second World War memorial on a hilltop in Donetsk Oblast, fought over by Ukrainian forces and Russian-backed separatists in the summer of 2014. By August 10 its nine-meter statue of a soldier had fallen, and the carved pylons were badly damaged. On August 21 artillery fire brought down the 36-meter obelisk. Ukrainian reports that day did not say who fired; Russia's defense ministry blames Ukrainian shelling. Russia, which occupies the area, opened a rebuilt memorial on September 8, 2022, adding images of separatist commanders.",
    historicalSignificance:
      "Commemorated the Soviet capture of the hill from German forces in 1943, after battles that killed many thousands. The hill, 277 meters high, overlooks the road from Donetsk to Luhansk and Russia, which made it a military position again in 2014.",
    culturalValue:
      "One of the best-known war memorials of the Donbas, paid for in part by young people from nearby towns who gave their weekend wages.",
    verifiedBy: ["TSN", "Censor.NET"],
    sources: [
      {
        organization: "TSN",
        title: "В результате артобстрела на Саур-Могиле упал обелиск мемориального комплекса",
        url: "https://tsn.ua/ru/politika/v-rezultate-artobstrela-na-saur-mogile-upal-obelisk-memorialnogo-kompleksa-382655.html",
        date: "2014-08-21",
        type: "journalism",
      },
      {
        organization: "Censor.NET",
        title: "Savur-Mohyla Left Without Obelisk Because of Shelling",
        url: "https://censor.net/en/photonews/299092/savurmohyla_left_without_obelisk_because_of_shelling_photo",
        date: "2014-08-21",
        type: "journalism",
      },
      {
        organization: "Argumenty i Fakty",
        title: "Военный монумент на Саур-Могиле разрушен во время боев",
        url: "https://aif.ru/politics/1313248",
        date: "2014-08-10",
        type: "journalism",
      },
      {
        // Cited for the Russian defense ministry's position and the architect's account of the ruins
        organization: "Izvestia",
        title: "Работы по восстановлению мемориального комплекса Саур-Могила завершились в ДНР",
        url: "https://iz.ru/1391533/2022-09-06/raboty-po-vosstanovleniiu-memorialnogo-kompleksa-saur-mogila-zavershilis-v-dnr",
        date: "2022-09-06",
        type: "journalism",
      },
      {
        organization: "Kyiv Post",
        title: "The Kremlin's Monument War: Rewriting History in Occupied Ukraine",
        url: "https://www.kyivpost.com/post/65048",
        date: "2025-11-30",
        type: "journalism",
      },
      {
        organization: "Meduza",
        title:
          "Russia is remaking occupied Ukraine's monuments to legitimize the invasion and propagate a shared history",
        url: "https://meduza.io/en/feature/2025/11/25/russia-is-remaking-occupied-ukraine-s-monuments-to-legitimize-the-invasion-and-propagate-a-shared-history",
        date: "2025-11-25",
        type: "journalism",
      },
    ],
  },
  {
    id: "skovoroda-museum",
    name: "Hryhorii Skovoroda Museum",
    type: "museum",
    yearBuilt: "18th century",
    // OpenStreetMap's outline of the museum building. Ukrainian Wikipedia's point is about 90 m east, in the park
    coordinates: [50.15698, 35.76733],
    // Not "destroyed", as in the headlines: Suspilne's reporters found the walls standing
    status: "heavily-damaged",
    // The director was phoned at 22:50 and prosecutors say 23:30, so May 6, not the "May 7" of some reports
    dateDestroyed: "2022-05-06",
    dateDestroyedIslamic: "5 Shawwal 1443 AH",
    lastUpdated: "2026-12-23",
    description:
      "Museum in the village of Skovorodynivka, Kharkiv Oblast, dedicated to the philosopher Hryhorii Skovoroda. A Russian missile hit it late on May 6, 2022. The roof and ceilings were lost and fire gutted the building, leaving only the walls. The director's son, who was guarding it, was injured. The most valuable exhibits had been moved to safety. Ukrainian prosecutors say the museum was targeted deliberately and have charged a Russian general; Russia's defense ministry confirmed strikes in the area that day. A drone damaged the shelter built over the ruins on May 12, 2026.",
    historicalSignificance:
      "An 18th-century building on the estate of the Kovalivsky family, where Skovoroda spent his last years and died in 1794. It was a school before it became the museum in 1972.",
    culturalValue:
      "The main museum of one of Ukraine's most important thinkers, whose grave is nearby. It was hit in the year of his 300th birthday. His statue survived the fire and became a symbol of resilience.",
    verifiedBy: ["Suspilne", "Prosecutor General's Office of Ukraine"],
    sources: [
      {
        organization: "Suspilne",
        title: "\"Це варвари\". Російські окупанти зруйнували музей Сковороди, його обіцяють відновити",
        url: "https://suspilne.media/kharkiv/236846-ce-varvari-rosijski-okupanti-zrujnuvali-muzej-skovorodi-jogo-obicaut-vidnoviti/",
        date: "2022-05-07",
        type: "journalism",
      },
      {
        organization: "Ukrainska Pravda",
        title: "Kharkiv region: Russians destroy Skovoroda Museum with missile strike, one injured",
        url: "https://www.pravda.com.ua/eng/news/2022/05/07/7344584/",
        date: "2022-05-07",
        type: "journalism",
      },
      {
        // Cited for the Russian defense ministry's confirmation of strikes in the area
        organization: "Novaya Gazeta Europe",
        title: "В Харьковской области разрушен литературно-мемориальный музей поэта Григория Сковороды",
        url: "https://novayagazeta.eu/articles/2022/05/07/v-kharkovskoi-oblasti-razrushen-literaturno-memorialnyi-muzei-poeta-grigoriia-skovorody-v-nego-popal-odin-iz-snariadov-news",
        date: "2022-05-07",
        type: "journalism",
      },
      {
        organization: "The New Voice of Ukraine",
        title: "Russian general born in Ukraine charged with missile strike on Skovoroda Museum",
        url: "https://english.nv.ua/nation/russian-general-charged-in-skovoroda-museum-hit-50654502.html",
        date: "2026-10-29",
        type: "journalism",
      },
      {
        organization: "Ukrainska Pravda",
        title: "Skovoroda Museum in Kharkiv Oblast damaged again by Russian attack",
        url: "https://www.pravda.com.ua/eng/news/2026/05/15/8034866/",
        date: "2026-05-15",
        type: "journalism",
      },
    ],
  },
];
