import { useMemo, useRef, useCallback } from "react";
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
 * dates. Click to move the nearest scrubber; arrows, Home/End and PageUp/PageDown work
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
  const timelineRef = useRef<HTMLDivElement>(null);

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
  const currentPositionPercent = releasePositions[currentIndex]?.position ?? 0;
  const beforePositionPercent = releasePositions[beforeIndex]?.position ?? 0;

  // Handle timeline click - find nearest release
  const handleTimelineClick = useCallback((event: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return;

    const rect = timelineRef.current.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const clickPercent = (clickX / rect.width) * 100;

    // Find the release closest to this position
    let closestIndex = 0;
    let closestDistance = Math.abs(releasePositions[0].position - clickPercent);

    for (let i = 1; i < releasePositions.length; i++) {
      const distance = Math.abs(releasePositions[i].position - clickPercent);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    }

    // In comparison mode, determine which scrubber to move based on proximity
    if (comparisonMode && onBeforeIndexChange) {
      const distanceToGreenScrubber = Math.abs(currentPositionPercent - clickPercent);
      const distanceToYellowScrubber = Math.abs(beforePositionPercent - clickPercent);

      // Move the scrubber that's closer to the click position
      if (distanceToYellowScrubber < distanceToGreenScrubber) {
        onBeforeIndexChange(closestIndex);
      } else {
        onIndexChange(closestIndex);
      }
    } else {
      // Single mode: always move the "after" scrubber
      onIndexChange(closestIndex);
    }
  }, [releasePositions, onIndexChange, comparisonMode, onBeforeIndexChange, currentPositionPercent, beforePositionPercent]);

  // Comparison mode steps both scrubbers as a fixed-width window: the gap
  // between before/after is what the user (or the sync interval) chose, so
  // navigation slides it instead of collapsing it to one release.
  const dualMode = comparisonMode && !!onBeforeIndexChange;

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

  // Date shown while pointing at a tick
  const hoverTooltipClass = "hidden group-hover:block absolute bottom-full mb-1 left-0 px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap pointer-events-none bg-gray-800 text-white shadow-md z-10";

  // White ring so the scrubbers stand out from the line
  const scrubber = (testId: string, position: number, color: string) => (
    <div
      data-testid={testId}
      className="absolute top-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-full shadow-md"
      style={{ left: `${position}%`, backgroundColor: color }}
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
        ref={timelineRef}
        className="relative h-3 cursor-pointer rounded focus:ring-2 focus:ring-brand focus:outline-none"
        onClick={handleTimelineClick}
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
              <div className={hoverTooltipClass} style={{ transform: `translateX(-${position}%)` }}>
                {date}
              </div>
            </div>
          );
        })}

        {comparisonMode && beforeRelease &&
          scrubber("wayback-before-scrubber", beforePositionPercent, COLORS.COMPARE_BEFORE)}
        {scrubber("wayback-current-scrubber", currentPositionPercent, COLORS.COMPARE_AFTER)}
      </div>
    </div>
  );
}
