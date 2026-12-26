/**
 * Where things stand on a Series' Journey board (DESIGN.md, "Journey
 * world"). Each Series lays out its own Locations in its `board.yaml`
 * (ADR-0003); the board's shape decides the ground drawn under them and the
 * camera's view of the whole board.
 */
import type { BoardLayout, BoardShape } from "../../catalogue/index.ts";

/**
 * A position, size or rotation in the diorama, in scene units: x right, y
 * up, z towards the viewer. A board's places (`BoardPoint`) are positions.
 */
export type Vec3 = readonly [number, number, number];

/** Where a prop's car stands and which way it faces, at what size. */
export interface Placing {
  readonly p?: Vec3;
  /** Turn about the vertical axis, in radians; 0 faces +x. */
  readonly turn?: number;
  readonly scale?: number;
}

/** A turn that points a car's nose (+x) towards the viewer (+z). */
export const NOSE_OUT = -Math.PI / 2;

/** A camera position and the point it looks at. */
export interface View {
  readonly position: Vec3;
  readonly target: Vec3;
}

/** Thrown when asked to draw a Location its Series' board has no place for. */
export class UnplacedLocationError extends Error {
  constructor(board: BoardLayout, locationId: string) {
    super(`The ${board.series} board has no place for ${locationId}`);
    this.name = "UnplacedLocationError";
  }
}

/**
 * Where a Location stands on its Series' board. The content build checks
 * every Location has a place, so a miss is a bug.
 */
export function placeOf(board: BoardLayout, locationId: string): Vec3 {
  const place = board.places[locationId];
  if (place === undefined) throw new UnplacedLocationError(board, locationId);
  return place;
}

const boardViews: Readonly<Record<BoardShape, View>> = {
  paddock: { position: [4, 22, 22], target: [0, 0, -1] },
  oval: { position: [3, 30, 29], target: [0, 0, -1] },
};

/** The camera's high view of a whole board. */
export function boardView(shape: BoardShape): View {
  return boardViews[shape];
}

/** How high the "you are here" marker floats over most Location props. */
const MARKER_HEIGHT = 3.2;

/**
 * Props whose marker sits nearer, so it reads as over them, not over what
 * stands behind them: low props, and the spotter stand, which is already
 * high on the grandstand's roof.
 */
const markerHeights: Readonly<Record<string, number>> = {
  "indycar/cockpit": 1.8,
  "indycar/garage": 2.6,
  "indycar/timing-stand": 2.9,
  "indycar/spotter-stand": 1.05,
  "nascar-cup/cockpit": 1.8,
  "nascar-cup/pit-box": 2.7,
  "nascar-cup/spotter-stand": 1.05,
  "wec/cockpit": 1.8,
  "wec/pit-wall": 1.8,
};

/** How high above a Location's place the "you are here" marker floats. */
export function markerHeightOf(locationId: string): number {
  return markerHeights[locationId] ?? MARKER_HEIGHT;
}

/** A three-quarter view in to a Location standing at `place`. */
export function locationView(place: Vec3): View {
  const [x, y, z] = place;
  return { position: [x + 6, y + 7, z + 11], target: [x, y + 0.6, z] };
}
