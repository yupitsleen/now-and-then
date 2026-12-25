import { memo } from "react";
import { Marker, CircleMarker, Popup } from "react-leaflet";
import type { SiteWithEvents } from "../../types";
import { createMarkerIcon } from "../../utils/mapHelpers";
import { getStatusHexColor } from "../../utils/colorHelpers";
import { eventAsOf, latestEvent } from "../../utils/events";
import { SitePopup } from "./SitePopup";

interface MapMarkersProps {
  sites: SiteWithEvents[];
  highlightedSiteId?: string | null;
  onSiteClick?: (site: SiteWithEvents) => void;
  onSiteHighlight?: (siteId: string | null) => void;
  currentTimestamp?: Date;
}

/**
 * MapMarkers - Renders heritage site markers on the map
 * - Highlighted sites: Teardrop marker (Marker component)
 * - Default sites: Circle marker (CircleMarker component)
 * - Colored by the status of the site's latest event, or the latest as of
 *   `currentTimestamp` when given; gray without one
 */
export const MapMarkers = memo(function MapMarkers({
  sites,
  highlightedSiteId,
  onSiteClick,
  onSiteHighlight,
  currentTimestamp,
}: MapMarkersProps) {
  return (
    <>
      {sites.map((site) => {
        const isHighlighted = site.id === highlightedSiteId;
        const event = currentTimestamp ? eventAsOf(site, currentTimestamp) : latestEvent(site);

        if (isHighlighted) {
          return (
            <Marker
              key={site.id}
              position={site.coordinates}
              icon={createMarkerIcon(event?.status, isHighlighted)}
              eventHandlers={{
                click: () => {
                  onSiteHighlight?.(site.id);
                },
              }}
            >
              <Popup className="heritage-popup" maxWidth={320} maxHeight={400}>
                <SitePopup site={site} onViewMore={() => onSiteClick?.(site)} />
              </Popup>
            </Marker>
          );
        }

        return (
          <CircleMarker
            key={site.id}
            center={site.coordinates}
            radius={3} // Match timeline dot size
            pathOptions={{
              fillColor: getStatusHexColor(event?.status),
              fillOpacity: 0.8,
              color: "#000000",
              weight: 1,
            }}
            eventHandlers={{
              click: () => {
                onSiteHighlight?.(site.id);
              },
            }}
          >
            <Popup className="heritage-popup" maxWidth={320} maxHeight={400}>
              <SitePopup site={site} onViewMore={() => onSiteClick?.(site)} />
            </Popup>
          </CircleMarker>
        );
      })}
    </>
  );
});
