import type { ReactNode } from "react";
import { useTheme } from "../../contexts/ThemeContext";
import { useLocale } from "../../contexts/LocaleContext";
import { CURRENT_GROUP } from "../../data/siteGroups";
import { useNavigate } from "react-router-dom";
import { Z_INDEX } from "../../constants/layout";
import { GroupPicker } from "./GroupPicker";
import logo from "../../assets/HeritageTrackerLogo.png";

/**
 * Application header: a single left-aligned lockup — logo, place, then the
 * framing. Black background with the location's flag colors.
 */
export function AppHeader({
  leading,
  titleLeft,
  centered = false,
}: {
  leading?: ReactNode;
  /**
   * Where the lockup starts (px). Pass the map's left edge *as if the panel
   * were open* — it stays there whether the panel is open or railed.
   */
  titleLeft?: number;
  /** Center the lockup instead of pinning it at `titleLeft` (portrait, no sidebar to align with). */
  centered?: boolean;
}) {
  const { isDark } = useTheme();
  const { t, getLabel } = useLocale();
  const place = getLabel(CURRENT_GROUP.name, CURRENT_GROUP.nameArabic);
  const navigate = useNavigate();

  // ponytail: split on "&" — every locale keeps the latin "Then & Now".
  const [then, now] = t("header.title").split("&");

  return (
    <div
      className={`sticky top-0 transition-colors duration-200 ${
        isDark ? "bg-gray-900" : "bg-[#121212]"
      }`}
      style={{ zIndex: Z_INDEX.STICKY }}
      dir="ltr"
    >
      <header className="on-dark relative h-10 bg-[#121212] text-[#fefefe] shadow-lg">
        {/* Top-left square slot — absolute so it never shifts the lockup. */}
        {leading && <div className="absolute inset-y-0 left-0">{leading}</div>}

        {/* The lockup shrink-wraps and parks past the leading square, so it
            never covers the toggle button or eats its clicks. */}
        <button
          onClick={() => navigate("/")}
          className={`absolute inset-y-0 flex items-center gap-3 cursor-default focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#fefefe] ${
            centered ? "inset-x-0 justify-center" : ""
          }`}
          style={centered ? undefined : { left: titleLeft ?? 48 }}
          aria-label="Go to home page"
        >
          <img src={logo} alt="" className="h-7 w-auto" />
          {/* The wordmark is split across spans for colour, which leaves screen
              readers to run the words together — name the heading explicitly. */}
          <h1
            className="flex items-center gap-3 leading-none"
            aria-label={`${place} ${t("header.title")}`}
          >
            <span className="text-xl font-bold uppercase tracking-[-0.01em]">
              {place}
            </span>
            <span className="h-4 w-px bg-[#fefefe]/25" aria-hidden="true" />
            <span className="text-[15px] font-medium tracking-wide">
              <span className="text-brand">{then.trim()}</span>
              <span className="text-[#fefefe]/60"> &amp; </span>
              <span className="text-accent">{now?.trim()}</span>
            </span>
          </h1>
        </button>

        <div className="absolute inset-y-0 right-0">
          <GroupPicker compact={centered} />
        </div>
      </header>
    </div>
  );
}
