import { describe, it, expect } from "vitest";
import {
  formatDateCompact,
  formatDateLong,
  formatDateStandard,
} from "./format";

describe("month-precision date formatting", () => {
  it("formatDateCompact renders YYYY-MM without a day", () => {
    expect(formatDateCompact("2023-12")).toBe("Dec 23");
  });

  it("formatDateStandard renders YYYY-MM without a day", () => {
    expect(formatDateStandard("2023-12")).toBe("Dec 2023");
  });

  it("formatDateLong renders YYYY-MM without a day", () => {
    expect(formatDateLong("2023-11")).toBe("November 2023");
  });

  it("renders YYYY as the year alone", () => {
    expect(formatDateCompact("2004")).toBe("2004");
    expect(formatDateStandard("2004")).toBe("2004");
    expect(formatDateLong("2004")).toBe("2004");
  });

  it("renders the recorded day in every timezone", () => {
    expect(formatDateCompact("2023-12-07")).toBe("Dec 7, 23");
    expect(formatDateStandard("2023-12-07")).toBe("Dec 7, 2023");
    expect(formatDateLong("2023-12-07")).toBe("December 7, 2023");
  });
});
