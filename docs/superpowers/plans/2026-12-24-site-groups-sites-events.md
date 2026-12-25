# Site Groups, Sites and Events Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the app into a general tool for places and named events: `SiteGroup` holds site ids, `Site` holds event ids, `SiteEvent` holds what happened.

**Architecture:** Data stays in TypeScript files. Groups, sites and events are three flat lists linked by id, joined once at load into `SiteWithEvents`, which is what components receive. All event logic lives in `src/utils/events.ts`.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind v4, Leaflet, D3, Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-23-site-events-design.md`

## Global Constraints

- `SiteEvent.name` and `SiteEvent.date` are required. The default name is exactly `Event at [site name]`.
- Dates are `YYYY-MM-DD`, `YYYY-MM` or `YYYY`. Never invent precision.
- No site is dropped. Existing descriptions, sources, statuses and event dates are kept.
- No identifier, label or column mentions destruction, survey, Islamic dates or verification when Task 13 is done. Site descriptions, event names and status labels are data and keep their words.
- English everywhere; Arabic on Gaza only. New labels go in `en.ts` and `ar.ts`.
- TypeScript strict, no `any`, explicit return types. Text contrast at least 4.5:1.
- LF line endings. Check `git diff --stat` before each commit.
- Per step, run only affected tests (`npx vitest --run --changed HEAD`). Run the full suite once per pull request.
- Leave the dev server on port 5173 running.
- Never read or edit `.env.development` or `.env.production`. Their backend variables become unused and harmless; eilee can clear them.
- Pushing and opening each pull request needs eilee's go-ahead.

## Review Focus

1. An event dated only "2004" or "2023-10" against a range starting mid-period: it matches, because the period overlaps. (Task 5, 8)
2. Someone who chose Arabic on Gaza opens Cuba, then returns: Cuba is English, Gaza is still Arabic. (Task 4)
3. A site with no events is selected while "sync map" is on: the maps stay put and nothing breaks. (Task 11)
4. A group whose visible sites have no events: the timeline opens empty, without an error. (Task 11)
5. A shared event whose first site is filtered out: its dot and Previous/Next select a site that is visible. (Task 11)

## File Structure

| File | Responsibility |
|---|---|
| `src/types/index.ts` | `Site`, `SiteEvent`, `SiteGroup`, `SiteWithEvents` |
| `src/data/events.ts` (new) | `events: SiteEvent[]` |
| `src/data/siteGroups.ts` (new) | `SITE_GROUPS`, plus the URL and color helpers from `src/config/locations.ts` |
| `src/data/groupSites.ts` (new) | Joins groups, sites and events. Replaces `src/data/locationSites.ts` |
| `src/utils/events.ts` (new) | Every rule about events |
| `src/test-utils/makeSite.ts` (new) | Test factories |

---

# Pull request 1: Remove

Branch `refactor/remove-unused` from `origin/main`. If git refuses the switch because local `.claude/` files would be overwritten, stop and ask eilee; do not delete them.

### Task 1: Delete the backend

**Files:**
- Delete: `server/`, `database/`, `docker-compose.yml`, `src/api/`, `src/constants/api.ts`, `src/hooks/useAsyncQuery.ts`, `src/hooks/useSites.ts`, `src/hooks/useSiteById.ts`, `src/types/errors.ts`, `src/components/Error/ErrorMessage.tsx`, and their tests
- Modify: `package.json`, `package-lock.json`, `vitest.config.ts:44-45`, `playwright.config.ts`, `.github/workflows/{deploy,e2e-tests,pr-checks}.yml`, `.env.example`, `DEPLOYMENT.md`, `README.md`, `CLAUDE.md`

- [ ] **Step 1:** Commit the spec and this plan: `docs: design and plan for site groups, sites and events`.
- [ ] **Step 2:** Delete the files. Remove the `server:*`, `db:*` and `dev:full` scripts.
- [ ] **Step 3:** `npm uninstall @supabase/supabase-js @tanstack/react-query cors dotenv express express-rate-limit pino pino-pretty postgres uuid concurrently nodemon msw`, and remove the `msw` block from `package.json`. Before each one, confirm nothing outside the deleted folders imports it.
- [ ] **Step 4:** Remove `VITE_USE_MOCK_API`, `VITE_USE_LOCAL_BACKEND` and `VITE_SUPABASE_*` from the workflows, `.env.example` and docs. In `CLAUDE.md`, remove "Backend Modes", the Supabase and Docker rows, and the `api/`, `database/`, `server/` entries.
- [ ] **Step 5:** Run `npm run lint && npm run build && npx vitest --run`. Expected: all pass.
- [ ] **Step 6:** Commit: `refactor: delete the unused backend and API layer`.

### Task 2: Delete unused frontend code

**Files:**
- Delete: `src/components/Map/{HeritageMap,MapGlowLayer,MapMarkersWithClustering,StatusLegend}.tsx`, `src/hooks/{useMapGlow,useAppState,useFilterState,useModalState,useSiteSelection}.ts`, `src/utils/calculations/{glowContributions,heritageMetrics,significance}.ts`, `src/config/filters.ts`, `src/types/filterConfig.ts`, `src/utils/{filterStateAdapter,queryBuilder}.ts`, `src/constants/statistics.ts`, and tests that cover only these
- Modify: `src/hooks/useFilteredSites.ts` (import `FilterState` from `../types/filters`), `src/types/index.ts`, `vite.config.ts` (its `leaflet.heat` reference), `package.json`

- [ ] **Step 1:** Fix the `FilterState` import, then delete the files. A test that also covers a kept file keeps those cases.
- [ ] **Step 2:** Remove from `Site` and the data files: `historicalEvents`, `isUnique`, `religiousSignificance`, `communityGatheringPlace`. Only the deleted glow and significance code and the GeoJSON `isUnique` property read them; drop that property too. Keep `unescoListed`, `artifactCount` and `metadata`.
- [ ] **Step 3:** `npm uninstall leaflet.heat leaflet.markercluster @types/leaflet.heat @types/leaflet.markercluster`.
- [ ] **Step 4:** Run `npm run lint && npm run build && npx vitest --run`. Expected: all pass.
- [ ] **Step 5:** Commit: `refactor: delete unused map, glow and filter code`.

### Task 3: Remove Islamic dates and certification

**Files:**
- Delete: `src/contexts/CalendarContext.tsx` and its test
- Modify: `src/App.tsx`, `src/types/{index,i18n,csvColumns}.ts`, `src/data/{mockSites,westBankSites,lebanonSites,cubaSites,ukraineSites}.ts`, `src/data/validateSites.test.ts`, `src/components/SitesTable/*`, `src/components/SiteDetail/SiteDetailPanel.tsx`, `src/hooks/{useTableResize.ts,useTableSort.tsx}`, `src/constants/layout.ts`, `src/config/csvColumns.ts`, `src/i18n/{en,ar,it}.ts`, `.claude/skills/add-location/SKILL.md`, `CLAUDE.md`

- [ ] **Step 1:** Before touching data, write `{id, status, dateDestroyed, sourceAssessmentDate, sources, description}` for every site in `LOCATION_SITES` to `before.json` in the scratchpad. Tasks 3 and 7 compare against it.
- [ ] **Step 2: Write the failing test** in `src/data/validateSites.test.ts`:

```typescript
it("sites carry no Islamic dates or certification", () => {
  const dropped = ["yearBuiltIslamic", "dateDestroyedIslamic", "verifiedBy", "verified"];
  allSites.forEach((site) => {
    dropped.forEach((key) => expect(site, site.id).not.toHaveProperty(key));
  });
});
```

- [ ] **Step 3:** Run `npx vitest --run src/data`. Expected: FAIL on the first site.
- [ ] **Step 4:** Remove those four fields from the type and, with a throwaway script, from the data, along with comments that only explain them. Remove their columns, sort fields, breakpoints, the `showIslamicDates` toggle, the verified mark and tooltip, labels, CSV columns and the Islamic conversion tests. Keep `parseYearBuilt`'s AH parsing: a `yearBuilt` value uses it.
- [ ] **Step 5:** Run `npm run lint && npm run build && npx vitest --run --changed HEAD`. Expected: pass. Compare the data with `before.json`. Expected: no differences.
- [ ] **Step 6:** Commit: `refactor: remove Islamic dates and certification`.

### Task 4: English everywhere, Arabic on Gaza only

**Files:**
- Delete: `src/i18n/it.ts`
- Modify: `src/types/i18n.ts` (`LocaleCode = "en" | "ar"`), `src/i18n/index.ts`, `src/config/{locales,locations}.ts`, `src/contexts/LocaleContext.tsx`, `src/components/AdvancedTimeline/WaybackSettings.tsx:161-180`, `src/components/Layout/{AppHeader,AppFooter,LocationPicker}.tsx`, `src/main.tsx:15`, `src/utils/exporters/{json,geojson}.ts`, `CLAUDE.md`
- Test: `src/contexts/LocaleContext.test.tsx`, `src/i18n/i18n.test.ts`, `e2e/preferences.spec.ts`

**Interfaces:**
- Produces: `LocationConfig.name: string` and `nameArabic?: string` (Gaza only, `"غزة"`); `localizedName(place: { name: string; nameArabic?: string }, locale: LocaleCode): string` in `src/config/locations.ts`; `LocaleProvider` prop `arabicAvailable?: boolean`, default `LOCATION.nameArabic !== undefined`.

- [ ] **Step 1: Write the failing tests** in `LocaleContext.test.tsx`, rendering with `arabicAvailable={false}`:

```typescript
it("stays in English and keeps the saved Arabic choice where Arabic is unavailable", () => {
  localStorage.setItem("heritage-tracker-locale", "ar");
  renderLocale({ arabicAvailable: false });
  expect(document.documentElement.lang).toBe("en-US");
  expect(localStorage.getItem("heritage-tracker-locale")).toBe("ar");
});

it("ignores an Arabic browser where Arabic is unavailable", () => {
  vi.spyOn(navigator, "language", "get").mockReturnValue("ar-EG");
  renderLocale({ arabicAvailable: false });
  expect(document.documentElement.lang).toBe("en-US");
});
```

- [ ] **Step 2:** Run `npx vitest --run src/contexts/LocaleContext.test.tsx`. Expected: FAIL.
- [ ] **Step 3:** Implement. When Arabic is unavailable, the provider neither reads nor writes the saved locale. `WaybackSettings` renders the language selector only when Arabic is available. Delete Italian.
- [ ] **Step 4:** In `e2e/preferences.spec.ts`, add: on `/cuba`, the settings tab has no language combobox. The existing Arabic test on `/` stays.
- [ ] **Step 5:** Delete translation keys no reachable code uses: list each key in `en.ts`, search `src` for its section and name, and check keys built at run time (`siteStatus.*`, `siteTypes.*`, `timeline.tab*`) by hand.
- [ ] **Step 6:** Run `npm run lint && npm run build && npm test`. Expected: all pass, including e2e.
- [ ] **Step 7:** Commit: `refactor: English everywhere, Arabic on Gaza only`. Pull request 1 is ready.

---

# Pull request 2: Split

Branch `refactor/site-events` from `main` once pull request 1 merges, or from its branch if not.

### Task 5: Event types and rules

**Files:**
- Create: `src/utils/events.ts`, `src/test-utils/makeSite.ts`
- Modify: `src/types/index.ts`, `src/utils/format.ts`
- Test: `src/utils/events.test.ts`, `src/utils/format.test.ts`

**Interfaces:**
- Produces, in `src/types/index.ts`:

```typescript
export interface SiteEvent {
  id: string;
  name: string;
  date: string;
  status?: string;
  description?: string;
  sources?: Source[];
}
export type SiteWithEvents = Site & { events: SiteEvent[] }; // oldest first
```

- Produces, in `src/utils/events.ts`:

```typescript
export type DatePrecision = "day" | "month" | "year";
export function datePrecision(date: string): DatePrecision;
/** First and last instant (UTC) the date could mean. */
export function eventPeriod(date: string): { start: Date; end: Date };
export function latestEvent(site: Pick<SiteWithEvents, "events">): SiteEvent | undefined;
/** Latest event whose period starts on or before `day`. */
export function eventAsOf(site: Pick<SiteWithEvents, "events">, day: Date): SiteEvent | undefined;
export function eventInRange(event: SiteEvent, start: Date | null, end: Date | null): boolean;
export function createEvent(input: Omit<SiteEvent, "name"> & { name?: string }, siteName: string): SiteEvent;
/** Oldest first by latest event; sites without events last. */
export function sortByLatestEvent<T extends Pick<SiteWithEvents, "events">>(sites: T[]): T[];
```

- Produces, in `src/test-utils/makeSite.ts`: `makeEvent(overrides?: Partial<SiteEvent>): SiteEvent` and `makeSite(overrides?: Partial<SiteWithEvents>): SiteWithEvents`.

- [ ] **Step 1: Write the failing tests:**

```typescript
const a = makeEvent({ id: "a", date: "2004" });
const b = makeEvent({ id: "b", date: "2023-10" });

it("reads periods from each precision", () => {
  expect(eventPeriod("2004").start.toISOString()).toBe("2004-01-01T00:00:00.000Z");
  expect(eventPeriod("2004").end.toISOString()).toBe("2004-12-31T23:59:59.999Z");
  expect(eventPeriod("2023-10").end.toISOString()).toBe("2023-10-31T23:59:59.999Z");
  expect(eventPeriod("2023-10-07").end.toISOString()).toBe("2023-10-07T23:59:59.999Z");
});
it("takes the latest event, or none", () => {
  expect(latestEvent({ events: [a, b] })?.id).toBe("b");
  expect(latestEvent({ events: [] })).toBeUndefined();
});
it("takes the event as of a day", () => {
  expect(eventAsOf({ events: [a, b] }, new Date("2020-01-01"))?.id).toBe("a");
  expect(eventAsOf({ events: [a, b] }, new Date("2003-12-31"))).toBeUndefined();
});
it("matches a range that overlaps an imprecise date", () => {
  expect(eventInRange(a, new Date("2004-06-01"), null)).toBe(true);
  expect(eventInRange(b, null, new Date("2023-10-15"))).toBe(true);
  expect(eventInRange(b, new Date("2023-11-01"), null)).toBe(false);
});
it("names an event after its site when the name is missing or blank", () => {
  const input = { id: "x", date: "2024" };
  expect(createEvent(input, "Hotel Saratoga").name).toBe("Event at Hotel Saratoga");
  expect(createEvent({ ...input, name: "  " }, "Hotel Saratoga").name).toBe("Event at Hotel Saratoga");
  expect(createEvent({ ...input, name: "Gas explosion" }, "Hotel Saratoga").name).toBe("Gas explosion");
});
```

In `format.test.ts`: `formatDateCompact("2004")`, `formatDateStandard("2004")` and `formatDateLong("2004")` all return `"2004"`.

- [ ] **Step 2:** Run both test files. Expected: FAIL.
- [ ] **Step 3:** Implement. `latestEvent` relies on `events` being sorted by period start.
- [ ] **Step 4:** Run them again. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: add site events and their rules`.

### Task 6: Site groups

**Files:**
- Create: `src/data/siteGroups.ts`
- Rename: `src/config/locations.test.ts` → `src/data/siteGroups.test.ts`, `LocationPicker.tsx` → `GroupPicker.tsx`
- Delete: `src/config/locations.ts`
- Modify: `src/types/index.ts`, `src/types/filters.ts`, every importer of `config/locations`, the path in the `deploy.yml` comment, `e2e/locations.spec.ts`

**Interfaces:**
- Produces, in `src/types/index.ts`: `SiteGroup { id: string; name: string; nameArabic?: string; siteIds: string[]; center: [number, number]; zoom: number; miniMap: { center: [number, number]; zoom: number }; colors: SiteGroupColors }`. `SiteGroupColors` is today's `LocationConfig["colors"]`, unchanged.
- Produces, in `src/data/siteGroups.ts`: `SITE_GROUPS`, `SiteGroupId`, `CURRENT_GROUP`, `CURRENT_GROUP_ID`, `BASENAME`, `resolveGroup(pathname)`, `groupUrl(id, basename?)`, `applyGroupColors(group)`, `localizedName(place, locale)`. Signatures match the functions they replace.

- [ ] **Step 1: Write the failing tests.** In `siteGroups.test.ts`, keep the renamed URL tests and add: each group's `id` equals its key, and every `siteIds` list has no duplicates. In `validateSites.test.ts`: every site id in a group exists, and every site is in at least one group. In `e2e/locations.spec.ts`: on `/`, the sidebar's count reads `Showing N of N sites` with both numbers equal.
- [ ] **Step 2:** Run `npx vitest --run src/data`. Expected: FAIL.
- [ ] **Step 3:** Implement. Write `siteIds` out as literal ids, generated from the current lists. Do not import site data into this file: `main.tsx` loads it for the colors, and the site data is large. Drop `defaultDates`; both filter date defaults become `null`.
- [ ] **Step 4:** Run `npx vitest --run --changed HEAD && npx playwright test e2e/locations.spec.ts`. Expected: PASS.
- [ ] **Step 5:** Commit: `refactor: replace locations with site groups`.

### Task 7: Convert the data

**Files:**
- Create: `src/data/events.ts`, `src/data/groupSites.ts`
- Delete: `src/data/locationSites.ts`
- Modify: `src/types/index.ts`, the five site data files, `src/data/validateSites.test.ts`, `src/pages/Timeline.tsx:52`, `scripts/check-links.mjs`, `.claude/skills/add-location/SKILL.md`, `CLAUDE.md`

**Interfaces:**
- Produces: `Site.eventIds: string[]`; `Site` no longer has `status`, `dateDestroyed`, `sourceAssessmentDate`.
- Produces, in `src/data/groupSites.ts`: `joinEvents(sites: Site[], events: SiteEvent[]): SiteWithEvents[]` (sorts by date, throws on an unknown id); `sitesInGroup(group: SiteGroup): SiteWithEvents[]`; `otherSitesWithEvent(eventId: string, siteId: string): Site[]`.
- Temporary bridge so later tasks can move one area at a time: `SiteWithEvents` also has `status?: string` and `dateDestroyed?: string`, filled by `joinEvents` from `latestEvent`. Mark it `// TEMP: removed in Task 12`.

Conversion rules, in order:

| Site has | Event `id` | Event `name` | Event `date` |
|---|---|---|---|
| `dateDestroyed` | `<site id>-<status>` | `destroyed` → "Destruction of X", `heavily-damaged` → "Heavy damage to X", `damaged` → "Damage to X", `abandoned` → "Abandonment of X" | `dateDestroyed` |
| only `sourceAssessmentDate` | `<site id>-survey` | "Survey of X" | `sourceAssessmentDate` |
| neither | none; `eventIds: []` | | |

`status` is copied in the first two rows.

- [ ] **Step 1: Write the failing tests** in `validateSites.test.ts`, replacing the old status and date tests:
  - every id in `eventIds` exists in `events`, and every event is held by at least one site
  - event ids are unique; every `name.trim()` is non-empty
  - every `date` matches `/^\d{4}(-\d{2}(-\d{2})?)?$/` and is a real calendar date
  - every `status` is a key of `STATUS_REGISTRY`
  - `joinEvents` throws for an unknown id, and sorts events oldest first
- [ ] **Step 2:** Run `npx vitest --run src/data`. Expected: FAIL.
- [ ] **Step 3:** Convert with a throwaway script in the scratchpad that edits the files as text, so formatting and comments survive. Comments explaining a status or date move above the matching event.
- [ ] **Step 4:** Compare with `before.json`. Expected: same site ids, descriptions and sources; 119 events from event dates, 35 from survey dates, and only `deir-el-balah-bronze-age-cemetery` without one; every status and date per the table. Read the diff for the Cuba and Ukraine files and check that no comment was lost.
- [ ] **Step 5:** Include `events[].sources` in `check-links.mjs`. Update the skill and `CLAUDE.md` for the three-object shape.
- [ ] **Step 6:** Run `npm run build && npx vitest --run --changed HEAD`. Expected: PASS.
- [ ] **Step 7:** Commit: `refactor: move status and dates from sites to events`.

### Task 8: Filters

**Files:**
- Modify: `src/types/filters.ts`, `src/utils/siteFilters.ts`, `src/hooks/{useFilteredSites,useActiveFilters,useDefaultDateRange}.ts`, `src/components/FilterBar/FilterBar.tsx`, `src/config/data.config.ts`, `src/types/siteStatus.ts`, `src/i18n/{en,ar}.ts`, and their tests

**Interfaces:**
- Produces: `FilterState` with `eventDateStart` and `eventDateEnd` in place of the destruction fields, and no `showUnknownDates`; `filterSitesByEventDate(sites, start, end)`; `isEventDateFilterActive(start, end)`, which replaces both destruction-range functions.

- [ ] **Step 1: Write the failing tests:** with no range, a site without events is returned; with any range, it is not; a site matches when only its older event is in range; an event dated `"2004"` matches a range starting `2004-06-01`; the status filter uses the latest event; the default range spans the first period start to the last period end across all events.
- [ ] **Step 2:** Run `npx vitest --run src/utils/siteFilters.test.ts src/hooks`. Expected: FAIL.
- [ ] **Step 3:** Implement. Remove the "show unknown dates" controls (three places in `FilterBar.tsx`). Labels: "Event date" / "تاريخ الحدث". Remove `severity` from the status registry; `getStatuses()` returns registry order. With no events, the default range is one year ago to today.
- [ ] **Step 4:** Run `npx vitest --run --changed HEAD && npx playwright test e2e/filters.spec.ts`. Expected: PASS.
- [ ] **Step 5:** Commit: `refactor: filter by event date`.

### Task 9: Sites table

**Files:**
- Modify: `src/components/SitesTable/*`, `src/hooks/{useTableSort.tsx,useTableResize.ts}`, `src/constants/layout.ts`, `src/components/MobilePortrait/{TimelineMobilePortrait,TimelineMobileLandscape}.tsx`, `src/i18n/{en,ar}.ts`, and their tests

**Interfaces:**
- Produces: `SortField = "name" | "type" | "event" | "eventDate" | "yearBuilt" | "lastUpdated"`. Column ids are the same six. Breakpoints: `event: 360`, `eventDate: 480`, `yearBuilt: 650`.

- [ ] **Step 1: Write the failing tests:** a site without events has a row with blank event and date cells, not "Unknown" or "N/A"; the event cell shows the latest event's name; sorting by event date puts sites without events last in both directions.
- [ ] **Step 2:** Run `npx vitest --run src/components/SitesTable.test.tsx`. Expected: FAIL.
- [ ] **Step 3:** Implement. Labels: "Event" / "الحدث" and "Event date" / "تاريخ الحدث". The event name uses its status color, or the normal text color without a status. Both mobile layouts order sites with `sortByLatestEvent`.
- [ ] **Step 4:** Run `npx vitest --run --changed HEAD`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: show events in the sites table`.

### Task 10: Map, popup and site page

**Files:**
- Modify: `src/components/Map/{MapMarkers,SitePopup,SiteDetailView}.tsx`, `src/components/SiteDetail/SiteDetailPanel.tsx`, `src/components/StatusBadge.tsx`, `src/utils/{colorHelpers,mapHelpers}.ts`, `src/config/data.config.ts`, `src/i18n/{en,ar}.ts`, and their tests

**Interfaces:**
- Produces: `StatusBadge({ event, className })`, showing the event name on its status color; `getStatusHexColor(status?: string)`, `getStatusColor(status: string | undefined, variant?)` and `getMarkerColor(status?: string)`, which fall back to gray for a missing or unknown status.

- [ ] **Step 1: Write the failing tests:**
  - `getStatusHexColor(undefined)` and `getStatusHexColor("custom")` return `"#6b7280"`
  - `getMarkerColor(undefined)`, `("abandoned")` and `("unknown")` return `"grey"`. The marker images have no "gray" or "lightgray", so those pins are broken today
  - with `currentTimestamp`, a marker uses `eventAsOf`; without it, `latestEvent`; with no event, `"#6b7280"`
  - `SiteDetailView` passes `currentTimestamp` only once it is past the timeline's start. The clock starts before every event, so every marker would otherwise load gray
  - the site page lists events oldest first, names other sites sharing an event, and shows "No events yet" when there are none
- [ ] **Step 2:** Run `npx vitest --run src/components/Map src/components/SiteDetail`. Expected: FAIL.
- [ ] **Step 3:** Implement. Every circle marker has radius 3, replacing the shrink-to-black "destroyed" look. The events list replaces the status, destruction and survey rows; each entry shows name, date, status, description and source links when present. Labels: "Events" / "الأحداث", "Also at" / "أيضًا في", "No events yet" / "لا توجد أحداث بعد". Badge text must reach 4.5:1; darken `#d97706` and `#ca8a04` for badge backgrounds if they do not.
- [ ] **Step 4:** Run `npx vitest --run --changed HEAD`. Expected: PASS. In the browser, check a Gaza site, Iqrit (abandoned) and the Deir el-Balah cemetery (no event).
- [ ] **Step 5:** Commit: `feat: show events on the map and site page`.

### Task 11: Timeline

**Files:**
- Modify: `src/hooks/useTimelineData.ts`, `src/utils/{d3Timeline,timelineCalculations}.ts`, `src/components/Timeline/TimelineScrubber.tsx`, `src/contexts/AnimationContext.tsx`, `src/pages/Timeline.tsx:283-324`, and their tests

**Interfaces:**
- Produces: `TimelineEvent { eventId: string; name: string; siteIds: string[]; date: Date; status?: string; datePrecision?: DatePrecision; markDate?: Date }`. `siteIds` holds only sites passed in, in table order.
- Produces: `SiteHighlightHandler = (siteId: string | null, eventId?: string | null) => void`. `Timeline.tsx` keeps `highlightedEventId` beside `highlightedSiteId`. Any selection without an event id clears it.

- [ ] **Step 1: Write the failing tests:**
  - two sites sharing an event give one timeline event with both `siteIds`; dropping the first site leaves the second
  - a site with two events gives two timeline events
  - year-only events spread across their year, as month-only ones do across their month
  - Next from a site's first event reaches its second, then another site's; Previous walks back the same way
  - no events at all renders an empty timeline without throwing
  - with sync on, selecting a site without events leaves both imagery dates unchanged
- [ ] **Step 2:** Run `npx vitest --run src/hooks src/utils src/__tests__/TimelineScrubber.test.tsx`. Expected: FAIL.
- [ ] **Step 3:** Implement. The current position is the event matching `highlightedEventId`; without one, the highlighted site's latest event; otherwise by timestamp, as now. Dots, Previous and Next select `siteIds[0]` with the event id. Tooltips show the event name, then the date at its own precision with "(day not recorded)" or "(month not recorded)". Sync uses the selected event, else the site's latest: "after" is the first release past `eventPeriod(date).end`, "before" is worked out from `.start`. With no events, the timeline spans one year ago to today.
- [ ] **Step 4:** Run `npx vitest --run --changed HEAD`. Expected: PASS.
- [ ] **Step 5:** Commit: `feat: step the timeline by event`.

### Task 12: Exports, and remove the bridge

**Files:**
- Modify: `src/config/csvColumns.ts`, `src/types/csvColumns.ts`, `src/utils/exporters/{csv,json,geojson}.ts`, `src/data/groupSites.ts`, `src/types/index.ts`, `src/utils/format.ts`, `docs/EXPORTS.md`, and their tests

- [ ] **Step 1: Write the failing tests:** CSV has `event` and `eventDate` columns and no status or destruction column; a site without events exports both blank; JSON and GeoJSON contain the full `events` array; the export description reads `Sites and events in Gaza`.
- [ ] **Step 2:** Run `npx vitest --run src/utils/exporters`. Expected: FAIL.
- [ ] **Step 3:** Implement. Remove the bridge fields, `getEffectiveDestructionDate`, `sortByEffectiveDestructionDate` and `hasUnknownDestructionDate`.
- [ ] **Step 4:** Search `src` for `dateDestroyed|sourceAssessment|estructionDate|TEMP: removed`. Expected: no matches.
- [ ] **Step 5:** Run `npm run lint && npm run build && npm test`. Expected: all pass.
- [ ] **Step 6:** Commit: `refactor: export events and drop destruction dates`.

### Task 13: Neutral wording

**Files:**
- Modify: `src/i18n/{en,ar}.ts`, `src/components/Help/TimelineHelpModal.tsx`, `src/config/tooltips.ts`, comments and names in the timeline and map code, `README.md`, `CLAUDE.md`

- [ ] **Step 1: Write the failing test** in `i18n.test.ts`: no English string outside `siteStatus` matches `/destr|survey|islamic|verified/i`.
- [ ] **Step 2:** Run it. Expected: FAIL, listing the strings.
- [ ] **Step 3:** Reword them, and their Arabic versions. Exact copy: "Before" and "After" for the two image labels; "Go to previous event" and "Go to next event"; the interval tooltips end in "the event date"; "What was lost" becomes "Cultural value". Leave Gaza's own title and subtitle: they describe that group, not the app.
- [ ] **Step 4:** In `CLAUDE.md`, replace the opening description and data schema, and drop rules that no longer apply (verification, "destruction" wording). Keep the rule that researched data links its sources.
- [ ] **Step 5:** Run `npm run lint && npm run build && npm test`. Expected: all pass.
- [ ] **Step 6:** Commit: `refactor: neutral wording for sites and events`. Pull request 2 is ready.

---

**Deferred by eilee, 2026-12-24:** closing the timeline by default and widening the table.
