// Tailwind needs these class names written out in full. Amber, gold and green are
// darker than their hex counterparts so white text on them is readable.
const BADGE_CLASSES: Record<string, string> = {
  destroyed: "bg-[#b91c1c]",
  "heavily-damaged": "bg-[#b45309]",
  looted: "bg-[#9333ea]",
  damaged: "bg-[#a16207]",
  unharmed: "bg-[#15803d]",
};

const HEX_COLORS: Record<string, string> = {
  destroyed: "#b91c1c",
  "heavily-damaged": "#d97706",
  looted: "#9333ea",
  damaged: "#ca8a04",
  unharmed: "#16a34a",
};

// [on light rows, on dark rows]
const TEXT_COLORS: Record<string, [string, string]> = {
  destroyed: ["#991b1b", "#fca5a5"],
  "heavily-damaged": ["#92400e", "#fdba74"],
  looted: ["#6b21a8", "#d8b4fe"],
  damaged: ["#713f12", "#fde047"],
  unharmed: ["#166534", "#86efac"],
};

/** Background class for white text; gray when the status is missing or has no color. */
export function getStatusColor(status?: string): string {
  return (status && BADGE_CLASSES[status]) || "bg-[#6b7280]";
}

/** Color for markers and dots; gray when the status is missing or has no color. */
export function getStatusHexColor(status?: string): string {
  return (status && HEX_COLORS[status]) || "#6b7280";
}

/** Color for event names in the table; gray when the status is missing or has no color. */
export function getStatusTextColor(status: string | undefined, isDark: boolean): string {
  return ((status && TEXT_COLORS[status]) || ["#374151", "#d1d5db"])[isDark ? 1 : 0];
}
