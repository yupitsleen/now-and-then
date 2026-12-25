import { describe, it, expect } from "vitest";
import { getStatuses, getMarkerColor } from "../config/data.config";
import { getStatusColor, getStatusHexColor, getStatusTextColor } from "./colorHelpers";

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (light + 0.05) / (dark + 0.05);
}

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
    expect(contrast(`#${hex}`, "#ffffff")).toBeGreaterThanOrEqual(4.5);
  });

  // Backgrounds of table rows: plain, striped and hovered
  it.each([undefined, ...getStatuses().map(({ id }) => id)])("%s text is readable on table rows", (status) => {
    for (const row of ["#ffffff", "#fee2e2", "#fecaca"]) {
      expect(contrast(getStatusTextColor(status, false), row)).toBeGreaterThanOrEqual(4.5);
    }
    for (const row of ["#000000", "#121212", "#1f2937", "#374151"]) {
      expect(contrast(getStatusTextColor(status, true), row)).toBeGreaterThanOrEqual(4.5);
    }
  });
});
