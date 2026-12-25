import type { SiteWithEvents } from "../../types";
import { getStatusTextColor } from "../../utils/colorHelpers";
import { formatDateStandard } from "../../utils/format";
import { latestEvent } from "../../utils/events";
import { ArabicStatus } from "../ArabicStatus";
import { SiteTypeIcon, getSiteTypeLabel } from "../Icons/SiteTypeIcon";
import { useTheme } from "../../contexts/ThemeContext";
import { useThemeClasses } from "../../hooks/useThemeClasses";
import type { CSSProperties } from "react";

interface SiteTableRowProps {
  site: SiteWithEvents;
  onSiteClick?: (site: SiteWithEvents) => void;
  onSiteTypeClick?: (site: SiteWithEvents) => void;
  onSiteHighlight?: (siteId: string | null) => void;
  highlightedSiteId?: string | null;
  variant: "compact" | "expanded";
  isColumnVisible: (columnName: string) => boolean;
  style?: CSSProperties; // For virtualizer positioning
  clickableRow?: boolean; // If true, entire row opens site detail (for Data page)
}

/**
 * Individual table row component for virtual scrolling
 */
export function SiteTableRow({
  site,
  onSiteClick,
  onSiteTypeClick,
  onSiteHighlight,
  highlightedSiteId,
  variant,
  isColumnVisible,
  style,
  clickableRow = false,
}: SiteTableRowProps) {
  const { isDark } = useTheme();
  const t = useThemeClasses();

  const event = latestEvent(site);

  return (
    <tr
      style={style}
      className={`transition-colors duration-150 border-b ${t.border.default} ${
        highlightedSiteId === site.id
          ? isDark
            ? "bg-brand/20 ring-2 ring-brand ring-inset"
            : "bg-brand/5 ring-2 ring-brand ring-inset"
          : `${t.bg.primary}/50 ${t.bg.hover}`
      } ${clickableRow ? "cursor-pointer" : ""}`}
      onClick={() => {
        if (clickableRow && onSiteClick) {
          onSiteClick(site);
        } else {
          onSiteHighlight?.(site.id);
        }
      }}
    >
      {isColumnVisible("name") && (
        <td className={t.table.td}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSiteClick?.(site);
            }}
            className="text-left w-full hover:underline"
          >
            <div className="font-semibold text-base text-brand hover:text-brand-hover">{site.name}</div>
            {site.nameArabic && (
              <div
                className={`${
                  variant === "compact" ? "text-xs" : "text-sm"
                } ${t.text.muted} mt-1`}
                dir="rtl"
              >
                {site.nameArabic}
              </div>
            )}
          </button>
        </td>
      )}
      {isColumnVisible("type") && (
        <td className="px-1 py-3 text-center">
          {/* Only a control when it actually does something — otherwise a plain
              icon, so keyboard users never land on a no-op button. */}
          {onSiteTypeClick || onSiteClick ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                (onSiteTypeClick ?? onSiteClick)?.(site);
              }}
              className="inline-flex items-center justify-center cursor-pointer hover:opacity-70"
              title={getSiteTypeLabel(site.type)}
              aria-label={`${getSiteTypeLabel(site.type)} - ${site.name}`}
            >
              <SiteTypeIcon type={site.type} className={`w-3 h-3 ${t.text.body}`} />
            </button>
          ) : (
            <span className="inline-flex items-center justify-center" title={getSiteTypeLabel(site.type)}>
              <SiteTypeIcon type={site.type} className={`w-3 h-3 ${t.text.body}`} />
            </span>
          )}
        </td>
      )}
      {isColumnVisible("event") && (
        <td className={t.table.td}>
          <span
            className={`font-semibold text-sm ${t.text.heading}`}
            style={event?.status ? { color: getStatusTextColor(event.status, isDark) } : undefined}
          >
            {event?.name}
            <ArabicStatus status={event?.status} />
          </span>
        </td>
      )}
      {isColumnVisible("eventDate") && (
        <td className={`${t.table.td} text-sm ${t.text.subheading}`}>
          {event && formatDateStandard(event.date)}
        </td>
      )}
      {isColumnVisible("yearBuilt") && (
        <td className={`${t.table.td} text-sm ${t.text.subheading}`}>{site.yearBuilt}</td>
      )}
    </tr>
  );
}
