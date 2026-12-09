import type { Catalogue } from "../catalogue/catalogue.ts";
import type { SeriesId } from "../catalogue/model.ts";

/**
 * The Series that have a Reference Car, in catalogue order: those with
 * Assemblies. This is the one answer to "does this Series have a Reference
 * Car?". The content check keeps it and the registered Reference Cars
 * (`scene/referenceCars.ts`) in step, so the answer comes from the catalogue
 * without loading the 3D models.
 */
export function seriesWithReferenceCars(catalogue: Catalogue): SeriesId[] {
  return catalogue
    .allSeries()
    .filter((series) => catalogue.list("assembly", series.id).length > 0)
    .map((series) => series.id);
}
