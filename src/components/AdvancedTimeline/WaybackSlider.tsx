import { useMemo, useState, useCallback } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { useThemeClasses } from "../../hooks/useThemeClasses";
import type { WaybackRelease } from "../../services/waybackService";
import { COLORS } from "../../config/colorThemes";

/**
 * Callback type for Wayback release index changes
 */
export type IndexChangeHandler = (index: number) => void;

/**
 * WaybackSlider props
 *
 * Comparison-mode *settings* (toggle, interval, sync) live in WaybackSettings;
 * this component only needs to know the resulting mode and the before index.
 */
export interface WaybackSliderProps {
  releases: WaybackRelease[];
  currentIndex: number;
  onIndexChange: IndexChangeHandler;
  // Comparison mode support
  comparisonMode?: boolean;
  beforeIndex?: number;
  onBeforeIndexChange?: IndexChangeHandler;
}

/**
 * WaybackSlider - thin line of Wayback imagery releases, right under the maps
 *
 * Only a line, a tick per release and the scrubbers: the maps above already show the
 * dates. Click or drag to move the nearest scrubber; arrows, Home/End and PageUp/PageDown work
 * while the line has focus.
 */
export function WaybackSlider({
  releases,
  currentIndex,
  onIndexChange,
  comparisonMode = false,
  beforeIndex = 0,
  onBeforeIndexChange,
}: WaybackSliderProps) {
  const { isDark } = useTheme();
  const t = useThemeClasses();
  // The scrubber being dragged and the release under it. The maps change on release only,
  // so a drag doesn't download imagery for every date it passes.
  const [drag, setDrag] = useState<{ before: boolean; index: number } | null>(null);

  const currentRelease = releases[currentIndex];
  const beforeRelease = comparisonMode && beforeIndex !== undefined ? releases[beforeIndex] : null;

  // Ticks sit on their true dates, first release at one end and last at the other
  const releasePositions = useMemo(() => {
    const times = releases.map(({ releaseDate }) => new Date(releaseDate).getTime());
    const range = times[times.length - 1] - times[0] || 1; // a single release has no range
    return releases.map(({ releaseDate }, index) => ({
      index,
      position: ((times[index] - times[0]) / range) * 100,
      date: releaseDate,
    }));
  }, [releases]);
  const positionOf = (index: number): number => releasePositions[index]?.position ?? 0;

  // Comparison mode steps both scrubbers as a fixed-width window: the gap
  // between before/after is what the user (or the sync interval) chose, so
  // navigation slides it instead of collapsing it to one release.
  const dualMode = comparisonMode && !!onBeforeIndexChange;

  const percentAt = (e: React.PointerEvent<HTMLDivElement>): number => {
    const { left, width } = e.currentTarget.getBoundingClientRect();
    return ((e.clientX - left) / width) * 100;
  };
  const releaseAt = (e: React.PointerEvent<HTMLDivElement>): number => {
    const distance = (index: number): number => Math.abs(positionOf(index) - percentAt(e));
    return releasePositions.reduce(
      (best, { index }) => (distance(index) < distance(best) ? index : best),
      0
    );
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>): void => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId); // keep the drag when it leaves the thin line
    const percent = percentAt(e);
    const before =
      dualMode &&
      Math.abs(positionOf(beforeIndex) - percent) < Math.abs(positionOf(currentIndex) - percent);
    setDrag({ before, index: releaseAt(e) });
  };
  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>): void => {
    if (drag) setDrag({ ...drag, index: releaseAt(e) });
  };
  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>): void => {
    if (!drag) return;
    (drag.before ? onBeforeIndexChange : onIndexChange)?.(releaseAt(e));
    setDrag(null);
  };

  const step = useCallback(
    (delta: number) => {
      const lo = dualMode ? Math.min(currentIndex, beforeIndex) : currentIndex;
      const hi = dualMode ? Math.max(currentIndex, beforeIndex) : currentIndex;
      // Clamp so neither scrubber leaves the track; the window stops as a unit.
      const applied = Math.max(-lo, Math.min(delta, releases.length - 1 - hi));
      if (applied === 0) return;

      onIndexChange(currentIndex + applied);
      if (dualMode && onBeforeIndexChange) onBeforeIndexChange(beforeIndex + applied);
    },
    [dualMode, currentIndex, beforeIndex, releases.length, onIndexChange, onBeforeIndexChange]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const deltas: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      PageUp: -10,
      PageDown: 10,
      Home: -releases.length,
      End: releases.length,
    };
    const delta = deltas[e.key];
    if (delta === undefined) return;
    e.preventDefault();
    e.stopPropagation(); // the events timeline listens for arrows on the window
    step(delta);
  };

  if (releases.length === 0) return null;

  // Date shown while pointing at a tick or dragging
  const dateClass =
    "absolute bottom-full mb-1 left-0 px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap pointer-events-none bg-gray-800 text-white shadow-md z-10";

  // White ring so the scrubbers stand out from the line
  const scrubber = (testId: string, index: number, color: string) => (
    <div
      data-testid={testId}
      className={`absolute top-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-full shadow-md ${drag ? "cursor-grabbing" : "cursor-grab"}`}
      style={{ left: `${positionOf(index)}%`, backgroundColor: color }}
    />
  );

  return (
    // Same box as the minimized timeline bar. z-20 lifts the hover dates over the maps.
    <div
      className={`relative z-20 flex-shrink-0 px-3 py-1.5 rounded shadow-xl ${t.border.primary2} ${t.containerBg.solid}`}
      dir="ltr"
      data-testid="wayback-slider"
    >
      <div
        className="relative h-3 cursor-pointer touch-none rounded focus:ring-2 focus:ring-brand focus:outline-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => setDrag(null)}
        onKeyDown={handleKeyDown}
        role="slider"
        aria-label="Wayback imagery timeline scrubber"
        aria-valuemin={0}
        aria-valuemax={releases.length - 1}
        aria-valuenow={currentIndex}
        aria-valuetext={`${currentRelease?.releaseDate || 'Unknown date'}, release ${currentIndex + 1} of ${releases.length}`}
        tabIndex={0}
      >
        <div className={`absolute inset-0 rounded ${isDark ? "bg-gray-600" : "bg-gray-300"}`} />

        {/* Release tick marks with tooltips - wider hover area for easier interaction */}
        {releasePositions.map(({ index, position, date }) => {
          return (
            <div
              key={index}
              className="absolute top-0 bottom-0 -translate-x-1/2 group cursor-pointer"
              style={{ left: `${position}%` }}
            >
              {/* Invisible wider hitbox for easier hovering (8px wide) */}
              <div className="absolute inset-0 w-2 -ml-1" />

              <div className={`h-full w-px ${isDark ? "bg-gray-400" : "bg-gray-500"}`} />

              {/* Shifted by its own position, so the first and last dates stay on the page */}
              <div className={`hidden ${drag ? "" : "group-hover:block"} ${dateClass}`} style={{ transform: `translateX(-${position}%)` }}>
                {date}
              </div>
            </div>
          );
        })}

        {comparisonMode &&
          beforeRelease &&
          scrubber("wayback-before-scrubber", drag?.before ? drag.index : beforeIndex, COLORS.COMPARE_BEFORE)}
        {scrubber(
          "wayback-current-scrubber",
          drag && !drag.before ? drag.index : currentIndex,
          COLORS.COMPARE_AFTER
        )}

        {drag && (
          <div className="absolute top-0" style={{ left: `${positionOf(drag.index)}%` }}>
            <div
              data-testid="wayback-drag-date"
              className={dateClass}
              style={{ transform: `translateX(-${positionOf(drag.index)}%)` }}
            >
              {releases[drag.index].releaseDate}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
