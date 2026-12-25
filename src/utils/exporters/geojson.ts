/**
 * GeoJSON exporter for Now & Then
 *
 * Exports site data in GeoJSON format (RFC 7946) for use with:
 * - QGIS, ArcGIS, and other GIS tools
 * - Leaflet, Mapbox, and web mapping libraries
 * - Geospatial analysis tools
 *
 * @see https://geojson.org/
 * @see https://tools.ietf.org/html/rfc7946
 */

import { CURRENT_GROUP, CURRENT_GROUP_ID } from "../../data/siteGroups";
import type { SiteWithEvents } from "../../types";
import type { ExportConfig, ExportFunction } from "../../types/export";

/**
 * GeoJSON Feature properties (all site metadata except coordinates)
 */
interface GeoJSONProperties {
  id: string;
  name: string;
  nameArabic?: string;
  type: string;
  yearBuilt: string;
  status: string;
  dateDestroyed?: string;
  coordinatesApproximate?: boolean;
  unescoListed?: boolean;
  artifactCount?: number;
}

/**
 * GeoJSON Feature (single site)
 */
interface GeoJSONFeature {
  type: "Feature";
  geometry: {
    type: "Point";
    coordinates: [number, number]; // [longitude, latitude] - GeoJSON spec
  };
  properties: GeoJSONProperties;
}

/**
 * GeoJSON FeatureCollection (complete export)
 */
interface GeoJSONFeatureCollection {
  type: "FeatureCollection";
  features: GeoJSONFeature[];
  // Optional metadata
  metadata?: {
    title: string;
    description: string;
    generated: string;
    source: string;
    license: string;
    siteCount: number;
  };
}

/**
 * Convert a single Site to a GeoJSON Feature
 *
 * IMPORTANT: GeoJSON uses [longitude, latitude] order (opposite of Leaflet)
 * Leaflet uses [lat, lng], GeoJSON uses [lng, lat]
 */
function siteToGeoJSONFeature(site: SiteWithEvents): GeoJSONFeature {
  const [lat, lng] = site.coordinates; // Leaflet format: [lat, lng]

  return {
    type: "Feature",
    geometry: {
      type: "Point",
      coordinates: [lng, lat], // GeoJSON format: [lng, lat]
    },
    properties: {
      id: site.id,
      name: site.name,
      nameArabic: site.nameArabic,
      type: site.type,
      yearBuilt: site.yearBuilt,
      status: site.status,
      dateDestroyed: site.dateDestroyed,
      coordinatesApproximate: site.coordinatesApproximate,
      unescoListed: site.unescoListed,
      artifactCount: site.artifactCount,
    },
  };
}

/**
 * Export sites as GeoJSON FeatureCollection
 *
 * @param sites - Array of sites to export
 * @returns GeoJSON string (RFC 7946 compliant)
 */
export const exportGeoJSON: ExportFunction = (sites: SiteWithEvents[]): string => {
  const featureCollection: GeoJSONFeatureCollection = {
    type: "FeatureCollection",
    features: sites.map(siteToGeoJSONFeature),
    metadata: {
      title: `${CURRENT_GROUP.name} Heritage Sites`,
      description: `Cultural heritage sites damaged or destroyed in ${CURRENT_GROUP.name}`,
      generated: new Date().toISOString(),
      source: `Now & Then (https://yupitsleen.github.io/now-and-then/${CURRENT_GROUP_ID}/)`,
      license: "Educational Fair Use - Attribution Required",
      siteCount: sites.length,
    },
  };

  // Pretty-print with 2-space indentation for readability
  return JSON.stringify(featureCollection, null, 2);
};

/**
 * GeoJSON export configuration
 */
export const GEOJSON_CONFIG: ExportConfig = {
  id: "geojson",
  label: "GeoJSON",
  labelArabic: "جيو جيسون",
  fileExtension: "geojson",
  mimeType: "application/geo+json",
  description: "Geographic data format for GIS tools (QGIS, ArcGIS, Leaflet)",
  icon: "🌍",
  recommended: {
    gis: true,
    analysis: false,
    api: false,
  },
};
