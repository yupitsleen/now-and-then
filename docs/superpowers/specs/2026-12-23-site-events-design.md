# Site Groups, Sites and Events: Design Spec

**Date:** 2026-12-23, revised 2026-12-24
**Status:** Approved 2026-12-24

## Intent

The app becomes a friendly personal tool for looking at places and what happened to
them. A site is any place. An event is anything that happened there, with a name the
user chooses. Nothing in the model assumes destruction, Palestine or a certified source.

Direction from eilee, 2026-12-24.

## Goals

- `SiteGroup` is a named set of sites, such as Gaza, Cuba or Ukraine.
- `Site` is only a place. `SiteEvent` is a named thing that happened to it.
- Sites appear in the table whether or not they have an event.
- No destruction dates, survey dates, Islamic dates or certification, in data or code.
- All existing sites, descriptions, sources, statuses and event dates are kept.

## Non-goals (later)

- Making the events timeline secondary to the sites table and maps.
- Creating and editing groups, sites or events in the app, and where that data would be saved.
- New statuses. The current ones stay as they are.
- Researching more events. Earlier events mentioned in descriptions stay as prose.

## Approaches

| Approach | Trade-off |
|---|---|
| **Separate events, sites hold event ids (picked by eilee)** | One event can cover several sites and is written once. Needs a lookup, and a test that every id exists. |
| Events nested in their site | Nothing to link, but a cause that hit two sites is recorded twice. |
| Keep the flat fields, add a list of extra events | Smallest change, but the site is still not just a place. |

## Data shape

```typescript
interface SiteEvent {
  id: string;            // unique across all events
  name: string;          // never empty; defaults to "Event at [site name]"
  date: string;          // "YYYY-MM-DD", "YYYY-MM" or "YYYY"; never invent precision
  status?: string;       // condition after the event; colors the marker
  description?: string;
  sources?: Source[];
}
```

```typescript
interface SiteGroup {
  id: string;            // also the web address: "gaza", "cuba"
  name: string;
  nameArabic?: string;   // Gaza only
  siteIds: string[];
  center: [number, number];
  zoom: number;
  miniMap: { center: [number, number]; zoom: number };
  colors: { ... };       // unchanged
}
```

`SiteGroup` replaces today's "location", which is split between a settings entry and a
separate list of its sites. It loses `defaultDates` (see What changes on screen) and the Italian
and per-language names. The link works like events: a group holds site ids, a site does
not name its groups, and a site can be in several groups or none.

The five current locations become the five groups, with the same sites, colors and web
addresses. The app still shows one group at a time, chosen with the flag picker.

`Site` gains `eventIds: string[]`, which may be empty. Events live in their own list, and
several sites can hold the same id. An event does not list its sites, so the link is
stored in one place only.

The default name is filled in when an event is created without one, using the site it is
created from.

A shared event has one status for all its sites. If two sites came out of it in different
conditions, they need separate events.

`Site` loses:

- Moved to the event: `status`, `dateDestroyed`.
- Dropped: `sourceAssessmentDate`, `dateDestroyedIslamic`, `yearBuiltIslamic`,
  `verifiedBy`, `verified`, `historicalEvents`.

`sources` stays on the site as plain "read more" links. Arabic site names stay.

## Converting the data

A throwaway script creates one event per site and puts its id on the site:

| Site has today | Sites | Event name | Event date |
|---|---|---|---|
| A date | 119 | "Destruction of X", "Heavy damage to X", "Damage to X", "Abandonment of X" | that date |
| Only a survey date | 35 | "Survey of X" | the survey date |
| Neither | 1 | no event | |

- `status` is copied to the event in the first two rows.
- "Survey of X" is true as stated: on that date the site was recorded in that condition.
- Code comments that explain a date or status move with it.

**Known loss:** Deir el-Balah Bronze Age Cemetery has a status but no date of any kind, so it gets no
event. Its status stays in git history.

## Rules

1. **Current event:** the site's latest event. Fills
   the table row, popup, badge, status filter and exports. No event means blank cells.
2. **Event on a given day:** the latest event dated up to that day. Colors the map marker.
3. **No ranking.** `severity` is removed: with free-form events, none is "worse".

## What changes on screen

- **Table:** columns are type, name, event, event date, year built and last updated.
  Every site is listed by default. The Gaza page currently opens filtered to October
  2023 to October 2024, which hides sites; that default goes.
- **Filters:** "Event date" replaces "Destruction date". A site matches if any event is in
  range. Setting a range hides sites without events; clearing it brings them back. The "show
  unknown dates" switch goes.
- **Site page:** an events list, naming any other sites that share an event, replaces the status and destruction rows. The
  verified/unverified mark and "Verified by" go.
- **Timeline:** stays where it is, with one dot per event, however many sites share it.
  Clicking a dot selects the event's first visible site.
- **Previous/Next:** follows the selected event, not the site. Today a site with two events
  would trap the user in a loop.
- **"Sync map" setting:** uses the selected event's date.
- **Wording:** neutral throughout, such as "event" for "destruction event" and
  "before/after" for "before/after destruction".
- **Exports:** CSV has `event` and `eventDate` columns in place of status, destruction,
  Islamic and verification columns. JSON and GeoJSON carry each site's full events.

Phones keep their map-first layout and get the same site data.

## Languages

- Italian is deleted.
- English is used everywhere. Arabic stays available on the Gaza page only, and the
  language setting is hidden elsewhere.
- Other locations always load in English, even if Arabic was saved or is the browser
  language.

## Code removed

- `CalendarContext` and all Islamic date columns, labels and tests.
- `HeritageMap`, the glow layer and the heritage-loss calculations. No page uses them.
- Destruction-date helpers, replaced by helpers for the rules above.
- Translation text that nothing uses, once confirmed.

## Backend

Deleted: `server/`, `database/`, `src/api/` and the hooks, scripts and dependencies that
only serve them. The page reads the data files directly and never calls the API layer, so
nothing on screen changes. Saving user-created data later needs its own design.

Decided by eilee, 2026-12-24. The alternative was converting it all for no visible effect.

## Delivery

Two pull requests, branched from `main`. The app works after each.

1. **Remove:** Islamic dates, certification, Italian, the backend, dead code.
2. **Split:** groups, sites and events, conversion, helpers, table, filters, site page, exports.
   Neutral wording lands here too.

Deferred by eilee, 2026-12-24: closing the timeline by default, and a wider table.

`CLAUDE.md` and the `add-location` skill are updated along with the changes they describe.

## Tests

- The conversion: every site is kept, and every status and date matches the table above.
- Every site id in a group exists, and every site is in at least one group today.
- Every event id on a site exists, and every event belongs to at least one site.
- One event shared by two sites shows on both, with a single timeline dot.
- An event created without a name gets the default.
- The two event rules: no events, month-only, year-only and several events.
- The table lists a site with no events, and the Gaza page opens with every site.
- Previous/Next passes through both events of a two-event site and out the other side.
- Arabic is offered on Gaza and not elsewhere.

## Settled during implementation

Helper names, the look of the events list, and the marker color for a site with no event
or no status. Colors must be readable: text contrast of at least 4.5:1 (WCAG AA).
