import { describe, it, expect } from "vitest";
import { resolveLocation } from "./locations";

describe("resolveLocation", () => {
  it.each([
    ["/now-and-then/gaza/", "gaza", "/now-and-then/gaza"],
    ["/gaza", "gaza", "/gaza"],
    ["/now-and-then/cuba/", "cuba", "/now-and-then/cuba"],
    ["/cuba", "cuba", "/cuba"],
  ])("%s → %s", (pathname, id, basename) => {
    expect(resolveLocation(pathname)).toEqual({ id, basename });
  });

  it.each(["/", "/atlantis", "/toString"])("%s falls back to Gaza at the root", (pathname) => {
    expect(resolveLocation(pathname)).toEqual({ id: "gaza", basename: "" });
  });
});
