import { useThemeClasses } from "../../hooks/useThemeClasses";

/**
 * TimelineHelpModal
 * Help content for the Satellite Timeline page
 * Explains how to use Wayback imagery, comparison mode, and timeline scrubber
 */
export function TimelineHelpModal() {
  const t = useThemeClasses();

  return (
    <div className="p-6">
      <h2 className={`text-2xl font-bold mb-4 ${t.text.heading}`}>How to Use Satellite Timeline</h2>

      <div className={`space-y-4 ${t.text.body}`}>
        <section>
          <h3 className={`text-lg font-semibold mb-2 ${t.text.subheading}`}>Overview</h3>
          <p className="text-sm">
            The Satellite Timeline provides access to historical satellite imagery from
            ESRI Wayback. This specialized view lets you see how the landscape has changed over time,
            with precise timestamps for each satellite image capture.
          </p>
        </section>

        <section>
          <h3 className={`text-lg font-semibold mb-2 ${t.text.subheading}`}>Satellite Map</h3>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li>Full-screen satellite view showing the entire region</li>
            <li>Click on site markers to view detailed information</li>
            <li>Markers update to match the currently selected satellite imagery date</li>
            <li>Each marker's color shows the site's status as of the displayed date</li>
          </ul>
        </section>

        <section>
          <h3 className={`text-lg font-semibold mb-2 ${t.text.subheading}`}>Imagery Line</h3>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li>The thin line under the maps covers every available imagery date, oldest on the left</li>
            <li><strong>Gray Lines:</strong> Each one is a satellite imagery date; point at it to see the date</li>
            <li><strong>Colored Dots:</strong> The dates the maps show now, green for the left map and red for the right</li>
            <li>Click anywhere on the line to move the nearest dot there</li>
          </ul>
        </section>

        <section>
          <h3 className={`text-lg font-semibold mb-2 ${t.text.subheading}`}>Comparison Mode</h3>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li><strong>Toggle:</strong> Turn on Comparison Mode in Settings to see two maps side by side</li>
            <li><strong>Two Maps:</strong> View "before" imagery (left) and "after" imagery (right) simultaneously</li>
            <li><strong>Green Dot:</strong> Sets the "before" date</li>
            <li><strong>Red Dot:</strong> Sets the "after" date</li>
            <li><strong>Auto-Sync:</strong> When clicking site dots with sync enabled, automatically sets before/after imagery around the event date</li>
            <li>Perfect for comparing satellite imagery before and after an event</li>
          </ul>
        </section>

        <section>
          <h3 className={`text-lg font-semibold mb-2 ${t.text.subheading}`}>Navigation Controls</h3>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li><strong>Reset:</strong> Return to the earliest imagery on the left and the latest on the right</li>
            <li><strong>Previous (⏮):</strong> Go to the previous year marker</li>
            <li><strong>Play/Pause (▶/⏸):</strong> Automatically advance through time</li>
            <li><strong>Next (⏭):</strong> Jump to the next year marker</li>
          </ul>
        </section>

        <section>
          <h3 className={`text-lg font-semibold mb-2 ${t.text.subheading}`}>Site Timeline (Bottom)</h3>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li>Starts minimized; click Timeline below the maps to open it</li>
            <li>Shows the events at every site</li>
            <li>Click a red dot to highlight the site on the map</li>
            <li>Highlighted sites show with a black dot and enlarged marker</li>
            <li>Use the "Sync map on dot click" toggle to automatically jump to the event date in Wayback imagery</li>
          </ul>
        </section>

        <section>
          <h3 className={`text-lg font-semibold mb-2 ${t.text.subheading}`}>Tips</h3>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li>Compare satellite imagery before and after an event</li>
            <li>Watch seasonal changes in the landscape over the years</li>
            <li>Notice the density of gray lines - ESRI updates imagery more frequently in recent years</li>
            <li>Use the footer links to access Statistics, About, and donation information</li>
          </ul>
        </section>
      </div>
    </div>
  );
}
