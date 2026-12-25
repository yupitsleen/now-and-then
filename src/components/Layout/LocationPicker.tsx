import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { LOCATIONS, LOCATION_ID, locationUrl, type LocationConfig, type LocationId } from "../../config/locations";
import { Z_INDEX } from "../../constants/layout";
import { useLocale } from "../../contexts/LocaleContext";
import { FlagIcon } from "../Icons/FlagIcon";
import { ChevronIcon } from "../Icons";

const LOCATION_IDS = Object.keys(LOCATIONS) as LocationId[];

/**
 * Header menu for switching location. The items are plain links, so choosing
 * one loads that location's page fresh.
 */
export function LocationPicker({ compact = false }: { /** Flag only, for narrow screens */ compact?: boolean }) {
  const { t, getLabel } = useLocale();
  const nameOf = (id: LocationId): string => {
    const { name, nameArabic }: LocationConfig = LOCATIONS[id];
    return getLabel(name, nameArabic);
  };
  const current = nameOf(LOCATION_ID);

  return (
    <Menu>
      <MenuButton
        className="h-full px-2 flex items-center gap-2 text-sm font-medium hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#fefefe]"
        aria-label={`${t("aria.changeLocation")}: ${current}`}
      >
        <FlagIcon location={LOCATION_ID} />
        {!compact && <span>{current}</span>}
        <ChevronIcon direction="down" className="w-3 h-3" />
      </MenuButton>
      {/* Portaled, and flips upward where the header sits low on the screen (portrait phones) */}
      <MenuItems
        anchor={{ to: "bottom end", gap: 4, padding: 8 }}
        className="min-w-36 rounded border border-white/20 bg-[#121212] py-1 text-sm text-[#fefefe] shadow-xl focus:outline-none"
        style={{ zIndex: Z_INDEX.HEADER_DROPDOWN }}
      >
        {LOCATION_IDS.map((id) => (
          <MenuItem key={id}>
            <a
              href={locationUrl(id)}
              aria-current={id === LOCATION_ID ? "page" : undefined}
              className="flex items-center gap-2 px-3 py-2 data-[focus]:bg-white/15 aria-[current]:font-bold"
            >
              <FlagIcon location={id} />
              {nameOf(id)}
            </a>
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
}
