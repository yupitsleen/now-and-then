import { describe, it, expect } from "vitest";
import { SITE_GROUPS, groupUrl, resolveGroup } from "./siteGroups";

describe("resolveGroup", () => {
  it.each([
    ["/now-and-then/gaza/", "gaza", "/now-and-then/gaza"],
    ["/gaza", "gaza", "/gaza"],
    ["/now-and-then/cuba/", "cuba", "/now-and-then/cuba"],
    ["/cuba", "cuba", "/cuba"],
    ["/now-and-then/west-bank/", "west-bank", "/now-and-then/west-bank"],
    ["/now-and-then/lebanon/", "lebanon", "/now-and-then/lebanon"],
    ["/now-and-then/ukraine/", "ukraine", "/now-and-then/ukraine"],
  ])("%s → %s", (pathname, id, basename) => {
    expect(resolveGroup(pathname)).toEqual({ id, basename });
  });

  it.each(["/", "/atlantis", "/toString"])("%s falls back to Gaza at the root", (pathname) => {
    expect(resolveGroup(pathname)).toEqual({ id: "gaza", basename: "" });
  });
});

describe("groupUrl", () => {
  it.each([
    ["/now-and-then/gaza", "/now-and-then/cuba/"],
    ["/gaza", "/cuba/"],
    ["", "/cuba/"],
  ])("from basename '%s' → %s", (basename, url) => {
    expect(groupUrl("cuba", basename)).toBe(url);
  });
});

describe("SITE_GROUPS", () => {
  it.each(Object.entries(SITE_GROUPS))("%s is keyed by its id and lists each site once", (key, group) => {
    expect(group.id).toBe(key);
    expect(new Set(group.siteIds).size).toBe(group.siteIds.length);
  });
});
