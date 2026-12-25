import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { SITE_GROUPS, CURRENT_GROUP_ID, groupUrl, type SiteGroupId } from "../../data/siteGroups";
import type { SiteGroup } from "../../types";
import { Z_INDEX } from "../../constants/layout";
import { useLocale } from "../../contexts/LocaleContext";
import { FlagIcon } from "../Icons/FlagIcon";
import { ChevronIcon } from "../Icons";

const GROUP_IDS = Object.keys(SITE_GROUPS) as SiteGroupId[];

/**
 * Header menu for switching site group. The items are plain links, so choosing
 * one loads that group's page fresh.
 */
export function GroupPicker({ compact = false }: { /** Flag only, for narrow screens */ compact?: boolean }) {
  const { t, getLabel } = useLocale();
  const nameOf = (id: SiteGroupId): string => {
    const { name, nameArabic }: SiteGroup = SITE_GROUPS[id];
    return getLabel(name, nameArabic);
  };
  const current = nameOf(CURRENT_GROUP_ID);

  return (
    <Menu>
      <MenuButton
        className="h-full px-2 flex items-center gap-2 text-sm font-medium hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#fefefe]"
        aria-label={`${t("aria.changeLocation")}: ${current}`}
      >
        <FlagIcon group={CURRENT_GROUP_ID} />
        {!compact && <span>{current}</span>}
        <ChevronIcon direction="down" className="w-3 h-3" />
      </MenuButton>
      {/* Portaled, and flips upward where the header sits low on the screen (portrait phones) */}
      <MenuItems
        anchor={{ to: "bottom end", gap: 4, padding: 8 }}
        className="min-w-36 rounded border border-white/20 bg-[#121212] py-1 text-sm text-[#fefefe] shadow-xl focus:outline-none"
        style={{ zIndex: Z_INDEX.HEADER_DROPDOWN }}
      >
        {GROUP_IDS.map((id) => (
          <MenuItem key={id}>
            <a
              href={groupUrl(id)}
              aria-current={id === CURRENT_GROUP_ID ? "page" : undefined}
              className="flex items-center gap-2 px-3 py-2 data-[focus]:bg-white/15 aria-[current]:font-bold"
            >
              <FlagIcon group={id} />
              {nameOf(id)}
            </a>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}
