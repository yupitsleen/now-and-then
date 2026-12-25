/**
 * JSON exporter for Now & Then
 *
 * Exports site data in simple JSON format for:
 * - API integration
 * - Database imports
 * - Web applications
 * - Data exchange
 */

import { CURRENT_GROUP, CURRENT_GROUP_ID } from "../../data/siteGroups";
import type { SiteWithEvents } from "../../types";
import type { ExportConfig, ExportFunction } from "../../types/export";

/**
 * JSON export wrapper with metadata
 */
interface JSONExport {
  metadata: {
    title: string;
    description: string;
    generated: string;
    source: string;
    license: string;
    siteCount: number;
    version: string;
  };
  sites: SiteWithEvents[];
}

/**
 * Export sites as JSON
 *
 * @param sites - Array of sites to export
 * @returns JSON string with metadata wrapper
 */
export const exportJSON: ExportFunction = (sites: SiteWithEvents[]): string => {
  const jsonExport: JSONExport = {
    metadata: {
      title: `${CURRENT_GROUP.name} Heritage Sites`,
      description: `Cultural heritage sites damaged or destroyed in ${CURRENT_GROUP.name}`,
      generated: new Date().toISOString(),
      source: `Now & Then (https://yupitsleen.github.io/now-and-then/${CURRENT_GROUP_ID}/)`,
      license: "Educational Fair Use - Attribution Required",
      siteCount: sites.length,
      version: "1.0",
    },
    sites,
  };

  // Pretty-print with 2-space indentation for readability
  return JSON.stringify(jsonExport, null, 2);
};

/**
 * JSON export configuration
 */
export const JSON_CONFIG: ExportConfig = {
  id: "json",
  label: "JSON",
  labelArabic: "جيسون",
  fileExtension: "json",
  mimeType: "application/json",
  description: "Standard JSON format for API integration and data exchange",
  icon: "📄",
  recommended: {
    gis: false,
    analysis: false,
    api: true,
  },
};
