---
mode: override
---

> These are the architecture principles for Now & Then: a static React app with no backend. This document is the sole reference for the `architecture` atom — there are no embedded defaults.

## 1. Layers

| Layer | Responsibility | Directory |
|-------|---------------|-----------|
| UI | Rendering, event wiring, layout, local UI state | `pages/`, `components/` |
| Application | Hooks: filtering, derived state, loading and error state | `hooks/`, `contexts/` |
| Data | Site groups, sites and events, joined by `groupSites.ts` | `data/` |
| Services | The only network calls: ESRI Wayback metadata | `services/` |
| Shared | Types, config, constants, translations, pure functions | `types/`, `config/`, `constants/`, `i18n/`, `utils/` |

## 2. Dependency rules

- UI imports hooks, data, shared. Hooks import data, services, shared. Never the reverse.
- `data/` and `services/` contain no React.
- Components take `SiteWithEvents`; only `groupSites.ts` turns `eventIds` into events.
- Which event represents a site, and how partial dates are read, is decided in `utils/events.ts` only.

## 3. Key flow

```
URL path → CURRENT_GROUP (siteGroups.ts)
  → sitesInGroup() (groupSites.ts) → SiteWithEvents[]
    → useFilteredSites() → table, maps, timeline

useWaybackReleases() → waybackService → before/after imagery
```

## 4. Checklist

Before presenting code, verify:

1. **Placement**: domain rules and calculations in hooks or `utils/`, rendering in components.
2. **Direction**: no hook imports a component; nothing in `utils/` imports React.
3. **Text**: UI strings go through `translate()`, with `en` and `ar` entries.
4. **Neutral wording**: the interface does not say what kind of event happened; the event's name does.
5. **No duplicates**: filtering lives in `useFilteredSites` and `utils/siteFilters.ts`; event rules in `utils/events.ts`.

## 5. Ambiguity signals

Present options rather than silently choosing when conditional logic in a component could be rendering logic (stays) or domain logic (moves to a hook or `utils/`). If it involves data shape or calculations, it moves.
