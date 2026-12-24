import { useTheme } from "../../contexts/ThemeContext";
import { COLORS } from "../../config/colorThemes";
import { Z_INDEX } from "../../constants/layout";
import { OPACITY } from "../../constants/opacity";

interface FlagTriangleProps {
  /**
   * Width of the triangle in pixels
   * @default 800
   */
  width?: number;
  /**
   * Opacity value (0-100)
   * @default OPACITY.HOVER_STATE (50)
   */
  opacity?: number;
  /**
   * Z-index value for layering control
   * @default Z_INDEX.BACKGROUND_DECORATION
   */
  zIndex?: number;
}

/**
 * Flag Triangle - Decorative Background Element
 *
 * Renders a fixed-position triangle on the left side of the screen,
 * in the location's accent color. The triangle adapts to
 * theme (light/dark) and supports customizable width and opacity.
 *
 * Visual effect: Creates a distinctive left-aligned triangle that
 * extends from top-left to middle-right, staying behind content.
 *
 * @example
 * ```tsx
 * // Default usage (800px width, 50% opacity)
 * <FlagTriangle />
 *
 * // Custom width (e.g., responsive to table width)
 * <FlagTriangle width={tableWidth + 600} />
 *
 * // Custom opacity
 * <FlagTriangle opacity={30} />
 * ```
 */
export function FlagTriangle({
  width = 800,
  opacity = OPACITY.HOVER_STATE,
  zIndex = Z_INDEX.BACKGROUND_DECORATION,
}: FlagTriangleProps) {
  const { isDark } = useTheme();

  // Convert opacity from 0-100 to 0-1 decimal for inline styles
  const opacityDecimal = opacity / 100;

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none transition-colors duration-200"
      style={{
        width: `${width}px`,
        height: '100vh',
        background: isDark ? COLORS.ACCENT_MUTED : COLORS.ACCENT,
        clipPath: `polygon(0 0, 0 100%, ${width}px 50%)`,
        opacity: opacityDecimal,
        zIndex,
      }}
      aria-hidden="true"
    />
  );
}
