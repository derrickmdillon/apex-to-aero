/**
 * Where things stand on a Series' Journey board (DESIGN.md, "Journey
 * world"). Each Series lays out its own Locations in its `board.yaml`
 * (ADR-0003); the board's shape decides the ground drawn under them and the
 * camera's view of the whole board.
 */
import type {
  BoardLayout,
  BoardPoint,
  BoardShape,
} from "../../catalogue/index.ts";

/** A point in the diorama, in scene units. */
export type Vec3 = BoardPoint;

/** A camera position and the point it looks at. */
export interface View {
  readonly position: Vec3;
  readonly target: Vec3;
}

/** A Location's name within its Series: `f1/garage` → `garage`. */
export function localName(locationId: string): string {
  return locationId.slice(locationId.indexOf("/") + 1);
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
  oval: { position: [3, 27, 26], target: [0, 0, -2] },
};

/** The camera's high view of a whole board. */
export function boardView(shape: BoardShape): View {
  return boardViews[shape];
}

/** A three-quarter view in to a Location standing at `place`. */
export function locationView(place: Vec3): View {
  const [x, y, z] = place;
  return { position: [x + 6, y + 7, z + 11], target: [x, y + 0.6, z] };
}
