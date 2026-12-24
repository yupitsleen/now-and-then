import { describe, it, expect } from "vitest";
import { locationUrl, resolveLocation } from "./locations";

describe("resolveLocation", () => {
  it.each([
    ["/now-and-then/gaza/", "gaza", "/now-and-then/gaza"],
    ["/gaza", "gaza", "/gaza"],
    ["/now-and-then/cuba/", "cuba", "/now-and-then/cuba"],
    ["/cuba", "cuba", "/cuba"],
    ["/now-and-then/west-bank/", "west-bank", "/now-and-then/west-bank"],
    ["/now-and-then/lebanon/", "lebanon", "/now-and-then/lebanon"],
    ["/now-and-then/ukraine/", "ukraine", "/now-and-then/ukraine"],
  ])("%s → %s", (pathname, id, basename) => {
    expect(resolveLocation(pathname)).toEqual({ id, basename });
  });

  it.each(["/", "/atlantis", "/toString"])("%s falls back to Gaza at the root", (pathname) => {
    expect(resolveLocation(pathname)).toEqual({ id: "gaza", basename: "" });
  });
});

describe("locationUrl", () => {
  it.each([
    ["/now-and-then/gaza", "/now-and-then/cuba/"],
    ["/gaza", "/cuba/"],
    ["", "/cuba/"],
  ])("from basename '%s' → %s", (basename, url) => {
    expect(locationUrl("cuba", basename)).toBe(url);
  });
});
