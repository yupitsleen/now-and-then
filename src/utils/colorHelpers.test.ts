import { describe, it, expect } from "vitest";
import { getStatuses, getMarkerColor } from "../config/data.config";
import { getStatusColor, getStatusHexColor } from "./colorHelpers";

describe("status colors", () => {
  it.each([undefined, "custom", "unknown"])("falls back to gray for %s", (status) => {
    expect(getStatusHexColor(status)).toBe("#6b7280");
    expect(getStatusColor(status)).toBe("bg-[#6b7280]");
  });

  // The marker image set has "grey", but no "gray" or "lightgray".
  it.each([undefined, "custom", "abandoned", "unknown"])("gives %s a gray pin that exists", (status) => {
    expect(getMarkerColor(status)).toBe("grey");
  });

  it.each(getStatuses().map(({ id }) => id))("white text on the %s badge is readable", (status) => {
    const hex = getStatusColor(status).match(/#(\w{6})/)![1];
    const [r, g, b] = [0, 2, 4]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));

    expect(1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05)).toBeGreaterThanOrEqual(4.5);
  });
});
