/**
 * Site Status Configuration Types
 *
 * Extensible status system for heritage site damage states.
 * Replaces hard-coded enum to allow dynamic status registration.
 */

export interface StatusConfig {
  /** Unique identifier for the status */
  id: string;
  /** Marker color for map display */
  markerColor: string;
  /** Description of the status */
  description?: string;
}
