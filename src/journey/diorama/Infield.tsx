import type { ComponentType } from "react";
import type { SeriesId } from "../../catalogue/index.ts";
import { IndycarInfield } from "./IndycarProps.tsx";
import { NascarCupInfield } from "./NascarCupProps.tsx";

/**
 * What each Series on an oval board parks inside the track, besides its
 * Locations. To dress a Series' infield, build it in that Series' props file
 * in board coordinates, and add it here.
 */
const infields: Readonly<Record<SeriesId, ComponentType>> = {
  indycar: IndycarInfield,
  "nascar-cup": NascarCupInfield,
};

/** A Series' own dressing for its oval's infield, or nothing if it has none. */
export function Infield({ series }: { series: SeriesId }) {
  const Dressing = infields[series];
  return Dressing === undefined ? null : <Dressing />;
}
