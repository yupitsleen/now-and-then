---
name: add-location
description: Use when adding a place (country, region, city) to Then & Now, or adding a sourced heritage site to a non-Gaza location, e.g. "let's do Syria next" or "give Cuba another site".
---

# Add a location

A location is a site group: one entry in `siteGroups.ts`, a file of sites, and the events that happened there. A
site is only a place; what happened to it is an event, which several sites can share. The code is quick; the facts are the work.
Wrong facts about destruction and deaths do real harm, so nothing goes in from memory or a search summary.

To add only a site, do steps 1, 2, 4 and 5, and add its id to the group's `siteIds`.

## 1. Pick sites

Start with **two sites whose events are years apart**: one event cannot exercise the timeline.

- Prefer events after 2014, when the satellite archive starts, so before and after can be compared.
- Prefer losses visible from above, and buildings with a published position.
- If the user gave no site, choose and say why in a line. If the place's name, flag or status is contested, ask first.

## 2. Verify each fact

Search results are leads. **Open each source and read it** before citing it. If a site blocks you, either
drop the claim or tell the user which facts rest on an excerpt.

| Field | Rule |
|---|---|
| `coordinates` | Compare two independent sources (OpenStreetMap, Wikipedia, a local listing), then look at the satellite view. Wikipedia has been over 1 km off. |
| `coordinatesApproximate` | `true` when no source gives the building, or the sources and imagery disagree. Never move a pin to rubble that no source identifies. |
| event `status` | Optional. The condition after the event: `destroyed`, `heavily-damaged`, `damaged`, `abandoned`. Follow descriptions of the damage, not headlines: "destroyed" is often used for a building still standing. |
| event `date` | `YYYY-MM-DD`, or `YYYY-MM` or `YYYY` when sources give no more. Never invent a day or month. |
| event `name` | What happened, e.g. "Destruction of X" or "Gas explosion at X". Never empty. |
| `eventIds` | The site's events. `[]` when nothing is recorded. |
| `yearBuilt` | The present building. When sources disagree, pick one and name the other in a code comment. |
| `nameArabic` | Only for places where Arabic is used, copied from a source. |
| `description` | Attribute disputed claims, death tolls and blame, and include the accused party's response. Say if it was rebuilt. |
| `sources` | Two or more, at least one not Wikipedia. |

Put a short comment on any value where you had to choose between sources.

## 3. Wire it up

The id is the URL segment: lowercase, hyphenated (`west-bank`).

| File | Change |
|---|---|
| `src/data/<name>Sites.ts` | New `Site[]`; copy the shape of `lebanonSites.ts` |
| `src/data/events.ts` | The sites' events, each `id` listed in its site's `eventIds` |
| `src/data/groupSites.ts` | Import and add to `allSites` |
| `src/data/siteGroups.ts` | Id, name, maps, colors, `siteIds` |
| `src/components/Icons/FlagIcon.tsx` | SVG flag in a 60x30 box; reuse a shared one if the flag is the same |
| `scripts/check-links.mjs` | Import and add to `sites` |
| `.github/workflows/deploy.yml` | Add to `mkdir` and add a `cp` line. **Nothing fails if you forget; the page just 404s in production.** |
| `src/data/validateSites.test.ts` | Bounding-box test for the place |
| `src/data/siteGroups.test.ts` | URL case |
| `e2e/locations.spec.ts` | Heading and first site are visible |

**Maps:** show the whole place, not one city, so later sites fit. Whole-number zooms only; Leaflet rounds the rest.

**Colors:** take them from the flag. `brand` needs 4.5:1 against white text; the `OnDark` shades need 4.5:1 on
`#121212`. Keep `accent` red where the flag allows, because it marks destruction.

## 4. Check in the browser

Tests do not catch these. Open `/<id>` with the `dev` preview and confirm:

- Both maps and the mini-map contain every site before one is selected.
- Every event has a dot on the timeline, and the axis labels do not overlap.
- Next and Previous step through the events, and the pin sits on the right building.
- The before and after images differ. Remote areas can show the same old photo in both; tell the user if so.
- The flag is right in the header and the menu, and there are no console errors.

If the shared timeline or map code is at fault, fix it there with a test, not with location-specific values.

## 5. Finish

1. Run `npx vitest --run`, then `npm run lint`, `npm run build` and `npx playwright test e2e/locations.spec.ts`.
   Do not run the unit suite alongside the others: under load it fails tests that pass alone.
2. Run `npm run test:links`. Only failures on your own URLs matter; 403 and 429 are bot-blocking.
3. Report what the user should check: approximate pins, source disagreements, facts you could not open a source for.

Commit, push or open a PR only when asked. Commit fixes to shared code separately from the location.
