import { useThemeClasses } from "../../hooks/useThemeClasses";

const SECTIONS = [
  {
    title: "Maps",
    items: [
      "The left map (green) shows older satellite imagery and the right map (red) shows newer. They start at the earliest and latest dates available.",
      "The date in a map's corner is the imagery it shows. Click it to pick another date, or use ⏮ and ⏭ to step one image at a time.",
      "Zoom to Site moves the map to the site you select. Show Map Markers adds a dot for every site.",
      "A marker's color shows the site's condition after its latest event. Gray means none is recorded.",
      "Hold Ctrl and scroll to zoom.",
    ],
  },
  {
    title: "Imagery line",
    items: [
      "The line under the maps covers every imagery date, oldest on the left. Each notch is one date; point at it to see which.",
      "Drag the green or red dot, or click the line, to change what a map shows.",
      "With the line selected, the arrow keys move the dots too.",
    ],
  },
  {
    title: "Sites list",
    items: [
      "Click a site to show it on the maps. Click its name again to open its details.",
      "Use the Filters tab to search and narrow the list, or expand the list to see every column and export it.",
    ],
  },
  {
    title: "Events timeline",
    items: [
      "It starts minimized. Click Timeline below the maps to open it.",
      "Each dot is one event, placed on its date. Hollow yellow dots below the line are events whose exact day isn't recorded.",
      "Click a dot, or use ⏮ and ⏭, to go to an event and its site.",
    ],
  },
  {
    title: "Settings",
    items: [
      "Comparison Mode switches between two maps and one.",
      "Sync Map Version changes the imagery to just before and after each site's event. Interval sets how far back the older image goes.",
      "Manual Map Version Range keeps the dates you picked as you move between sites.",
    ],
  },
];

/** Help content for the page, opened from the Settings tab. */
export function TimelineHelpModal() {
  const t = useThemeClasses();

  return (
    <div className="p-6">
      <h2 className={`text-2xl font-bold mb-4 ${t.text.heading}`}>How to use this page</h2>

      <div className={`space-y-4 ${t.text.body}`}>
        {SECTIONS.map(({ title, items }) => (
          <section key={title}>
            <h3 className={`text-lg font-semibold mb-2 ${t.text.subheading}`}>{title}</h3>
            <ul className="text-sm space-y-1 list-disc pl-5">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
