/**
 * Colors for inline styles, D3 and SVG. Components should prefer the Tailwind
 * classes for the same tokens (bg-brand, text-accent, ...).
 *
 * Flag colors are CSS variables so they follow the current location and theme.
 */
export const COLORS = {
  BRAND: "var(--color-brand)",
  ACCENT: "var(--color-accent)",
  ACCENT_MUTED: "var(--color-accent-muted)", // for dark mode

  FLAG_WHITE: '#fefefe',

  // Comparison mode: "before" (intact) vs "after" (destroyed)
  COMPARE_BEFORE: "var(--color-brand)",
  COMPARE_AFTER: "var(--color-accent)",

  // Grays
  GRAY_LIGHT: '#f5f5f5',
  GRAY_MEDIUM: '#a3a3a3',
  GRAY_DARK: '#404040',
  GRAY_SUBTLE: '#525252',

  // Border colors
  BORDER_DEFAULT_LIGHT: '#404040',
  BORDER_BLACK: '#000000',
} as const;
