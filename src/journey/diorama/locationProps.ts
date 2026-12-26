/*
 * The Locations that have a diorama prop. Each Series builds its own places
 * (ADR-0003) in its own props file (such as `F1Props.tsx`);
 * to add a Location, list its ID here and `LocationProp.tsx` won't compile
 * until it maps the ID to a prop. The content check fails for a Location
 * missing from this list, so every Location is drawn.
 */

const LOCATIONS_WITH_PROPS = [
  "f1/cockpit",
  "f1/garage",
  "f1/pit-wall",
  "f1/remote-operations",
  "f1/factory",
  "f1/ecosystem",
  "indycar/cockpit",
  "indycar/garage",
  "indycar/timing-stand",
  "indycar/spotter-stand",
  "indycar/remote-operations",
  "indycar/race-shop",
  "indycar/ecosystem",
  "nascar-cup/cockpit",
  "nascar-cup/garage",
  "nascar-cup/pit-box",
  "nascar-cup/spotter-stand",
  "nascar-cup/remote-operations",
  "nascar-cup/race-shop",
  "nascar-cup/ecosystem",
  "wec/cockpit",
  "wec/garage",
  "wec/pit-wall",
  "wec/engineering-office",
  "wec/driver-room",
  "wec/remote-operations",
  "wec/factory",
  "wec/ecosystem",
] as const;

/** The ID of a Location that has a diorama prop. */
export type PropLocationId = (typeof LOCATIONS_WITH_PROPS)[number];

/** Whether a Location has a diorama prop. */
export function hasLocationProp(
  locationId: string
): locationId is PropLocationId {
  return LOCATIONS_WITH_PROPS.some((id) => id === locationId);
}

/** Thrown when asked to draw a Location that has no prop. */
export class MissingLocationPropError extends Error {
  constructor(locationId: string) {
    super(`No diorama prop is built for ${locationId}`);
    this.name = "MissingLocationPropError";
  }
}
