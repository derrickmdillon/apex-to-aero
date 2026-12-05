/**
 * Where each Location sits on the Journey world's one board (DESIGN.md,
 * "Journey world"): the track and pit lane at the front (+z), the garages
 * and pit wall beside them, remote operations, the factory and the
 * Ecosystem towards the back (-z).
 */

/** A point in the diorama, in scene units. */
export type Vec3 = readonly [number, number, number];

/**
 * Board positions keyed by a Location's name within its Series (the part of
 * its ID after `<series>/`), so every Series' Journey shares one layout.
 * Later Locations (#8, #9) already have a slot.
 */
const slots: Readonly<Record<string, Vec3>> = {
  cockpit: [-7, 0.35, 7],
  garage: [-7, 0.3, -0.5],
  "pit-wall": [1, 0.3, 4.4],
  "remote-operations": [3, 0.3, -6],
  factory: [10, 0.3, -6],
  ecosystem: [-8, 0.3, -8],
};

/** A Location's name within its Series: `f1/garage` → `garage`. */
export function localName(locationId: string): string {
  return locationId.slice(locationId.indexOf("/") + 1);
}

/**
 * Where a Location stands on the board. A Location without a slot yet is
 * set along the back edge, by its place in the Journey, so it still shows.
 */
export function placeOf(locationId: string, journeyIndex: number): Vec3 {
  return slots[localName(locationId)] ?? [-12 + journeyIndex * 4, 0.3, -9.5];
}

/** The camera's high view of the whole board, and the point it looks at. */
export const boardView = {
  position: [4, 22, 22],
  target: [0, 0, -1],
} as const satisfies { position: Vec3; target: Vec3 };

/** A three-quarter view in to a Location standing at `place`. */
export function locationView(place: Vec3): { position: Vec3; target: Vec3 } {
  const [x, y, z] = place;
  return { position: [x + 6, y + 7, z + 11], target: [x, y + 0.6, z] };
}
