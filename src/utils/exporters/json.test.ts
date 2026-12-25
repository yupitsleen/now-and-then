import { describe, it, expect } from "vitest";
import { exportGeoJSON } from "./geojson";
import { exportJSON } from "./json";
import { makeEvent, makeSite } from "../../test-utils/makeSite";

const events = [
  makeEvent({ id: "a", name: "Raid", date: "2004" }),
  makeEvent({ id: "b", name: "Fire", date: "2023-10", status: undefined }),
];
const sites = [makeSite({ events, eventIds: ["a", "b"] }), makeSite({ id: "none" })];

describe.each([
  ["JSON", (): string => exportJSON(sites), "sites"],
  ["GeoJSON", (): string => exportGeoJSON(sites), "features"],
])("%s export", (_format, run, list) => {
  const parsed = JSON.parse(run());
  const [site, siteWithout] = parsed[list].map(
    (item: { properties?: unknown }) => item.properties ?? item
  );

  it("lists every event of a site", () => {
    expect(site.events).toEqual(JSON.parse(JSON.stringify(events)));
    expect(siteWithout.events).toEqual([]);
  });

  it("has no status or destruction date on the site", () => {
    expect(site).not.toHaveProperty("status");
    expect(site).not.toHaveProperty("dateDestroyed");
  });

  it("describes its contents neutrally", () => {
    expect(parsed.metadata.description).toBe("Sites and events in Gaza");
  });
});
