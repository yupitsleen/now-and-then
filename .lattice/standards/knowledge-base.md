---
feature: "Now & Then Knowledge Base"
mode: override
created: "2026-05-18"
---

> This is the knowledge base for Now & Then. It primes AI with project-specific context -- tech stack, architecture, trusted sources, and project structure -- so generated code fits this codebase rather than defaulting to generic patterns.

---

## 1. Architecture Overview

A personal tool for exploring places and the events that happened at them, with before-and-after satellite imagery. Static single-page React app; there is no backend.

- **Frontend SPA** — React 19 + Vite, one page (Timeline); the URL path picks the site group
- **Map Layer** — Leaflet with ESRI Wayback imagery, two maps side by side
- **Data Layer** — files in `src/data/`: `SiteGroup`, `Site` and `SiteEvent`, linked by id (see `CLAUDE.md`)
- **External APIs** — ESRI Wayback (`s3-us-west-2.amazonaws.com/config.maptiles.arcgis.com/waybackconfig.json`) for satellite imagery metadata

State is managed via custom hooks + React Context (no Redux). Components communicate via props and shared hooks, not a global store.

---

## 2. Tech Stack and Versions

- **Language**: TypeScript 5.9 (strict mode — no `any`)
- **Frontend**: React 19, Vite 7
- **Styling**: Tailwind CSS v4 (not v3, not styled-components, not CSS modules)
- **Mapping**: Leaflet + react-leaflet (not Mapbox, not Google Maps)
- **Visualization**: D3.js
- **Performance**: TanStack Virtual for the sites table
- **State**: React Context + custom hooks (not Redux, not Zustand)
- **Testing**: Vitest + Testing Library (not Jest); Playwright for E2E (chromium only)
- **i18n**: Custom implementation in `src/i18n/` (not i18next, not react-intl)
- **Build**: Vite 7 with manual chunk splitting (vendor / leaflet / d3)

---

## 3. Curated Knowledge Sources

### Official Documentation
| Topic | Source |
|-------|--------|
| React 19 | https://react.dev |
| Leaflet | https://leafletjs.com/reference.html |
| D3.js | https://observablehq.com/@d3/gallery |
| Tailwind CSS v4 | https://tailwindcss.com/docs |
| ESRI Wayback | https://www.arcgis.com/home/item.html?id=08b4d8a8c0c44c559e021deae91f3a85 |

### Internal References
| Topic | Path |
|-------|------|
| Full developer guide | `CLAUDE.md` |
| Deployment guide | `DEPLOYMENT.md` |
| Known bugs | `bugs.md` |
| Adding places and sites | `.claude/skills/add-location/SKILL.md` |

---

## 4. Project Structure

```
src/
├── components/          # feature components (co-located tests + types)
│   ├── AdvancedTimeline/ # WaybackSlider (line under the maps), WaybackSettings, IntervalSelector
│   ├── Timeline/        # TimelineScrubber
│   ├── Map/             # ComparisonMapView, SiteDetailView, MiniMap
│   ├── FilterBar/       # Filter sidebar
│   ├── SitesTable/      # Virtual-scrolling table
│   └── Layout/          # AppHeader, AppFooter
├── pages/               # Timeline.tsx
├── hooks/               # useFilteredSites, useWaybackReleases…
├── contexts/            # ThemeContext, LocaleContext, AnimationContext
├── services/            # waybackService
├── config/              # colorThemes, comparisonIntervals, tooltips…
├── constants/           # layout, timeline, map, wayback constants
├── i18n/                # en.ts, ar.ts (Arabic is offered on Gaza only)
├── data/                # siteGroups.ts, *Sites.ts, events.ts, groupSites.ts
├── types/               # Site, SiteEvent, FilterState…
└── utils/               # events, siteFilters, format, calculations

e2e/                     # Playwright E2E specs
```

---

## 5. Project Conventions

- **Commits**: Conventional format — `feat:`, `fix:`, `refactor:`, `perf:` (enforced as quality gate)
- **Exports**: Named exports preferred over default exports
- **Text**: All UI labels must go through `src/i18n/` — no hardcoded strings in components
- **Dates**: BC/BCE dates use `"BCE YYYY"` string format; use `parseYearBuilt()` from `src/utils/siteFilters.ts` for comparisons
- **Tests**: Co-located with source (`Component.test.tsx` next to `Component.tsx`)
- **Quality gate**: All unit + E2E tests must pass before every commit (never write hardcoded counts in docs — code is the source of truth)

---
*Generated for Heritage Tracker on 2026-05-18. Mode: override.*
*Produced by the knowledge-priming-refiner skill.*
