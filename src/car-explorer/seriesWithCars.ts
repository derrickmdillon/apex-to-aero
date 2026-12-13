import type { Catalogue } from "../catalogue/catalogue.ts";
import type { ClassId, SeriesId } from "../catalogue/model.ts";

/**
 * Which Reference Car: a Class of a Series (ADR-0004). A Series may have a
 * Reference Car for each of its Classes.
 */
export interface CarKey {
  readonly series: SeriesId;
  /** The Class's ID within its Series, such as `next-gen`. */
  readonly class: ClassId;
}

/**
 * Every Series and Class with a Reference Car, in catalogue order: the
 * Classes with Assemblies. This is the one answer to "which Series and
 * Classes have a Reference Car?". The content check keeps it and the
 * registered Reference Cars (`scene/referenceCars.ts`) in step, so the answer
 * comes from the catalogue without loading the 3D models.
 */
export function referenceCarsIn(catalogue: Catalogue): CarKey[] {
  return catalogue.allSeries().flatMap((series) => {
    const assemblies = catalogue.list("assembly", series.id);
    return series.classes
      .filter((c) => assemblies.some((a) => a.class === c.id))
      .map((c) => ({ series: series.id, class: c.id }));
  });
}

/** The Series that have at least one Reference Car, in catalogue order. */
export function seriesWithReferenceCars(catalogue: Catalogue): SeriesId[] {
  return [...new Set(referenceCarsIn(catalogue).map((car) => car.series))];
}

/**
 * The one answer to "does this Series have several Classes?" for the Car
 * Explorer: whether more than one of its Classes has a Reference Car. Only
 * then do its Car Explorer addresses, links and header name a Class, so F1
 * and the NASCAR Cup Series keep `/car-explorer/<series>`. A Class without a
 * Reference Car isn't counted, because an address naming it opens the
 * Series' first car anyway.
 */
export function hasSeveralReferenceCars(
  catalogue: Catalogue,
  series: SeriesId
): boolean {
  return (
    referenceCarsIn(catalogue).filter((c) => c.series === series).length > 1
  );
}

/**
 * The Reference Car a Series opens on: that of its first Class with one.
 * Ask only for a Series with a Reference Car.
 */
export function firstReferenceCarOf(
  catalogue: Catalogue,
  series: SeriesId
): CarKey {
  const car = referenceCarsIn(catalogue).find((c) => c.series === series);
  if (car === undefined) {
    throw new Error(`${series} has no Reference Car`);
  }
  return car;
}

/**
 * The Reference Car the Car Explorer shows for a Series and the Class its
 * address names: that Class's car, or the Series' first car when the
 * address names no Class (`null`) or one without a Reference Car. Ask only
 * for a Series with a Reference Car.
 */
export function referenceCarFor(
  catalogue: Catalogue,
  series: SeriesId,
  carClass: ClassId | null
): CarKey {
  return (
    referenceCarsIn(catalogue).find(
      (c) => c.series === series && c.class === carClass
    ) ?? firstReferenceCarOf(catalogue, series)
  );
}

/** A registered Reference Car and the IDs of every part it draws. */
export interface RegisteredParts {
  readonly car: CarKey;
  /** Every Assembly and Component ID the car draws a model for. */
  readonly parts: readonly string[];
}

function sameCar(a: CarKey, b: CarKey) {
  return a.series === b.series && a.class === b.class;
}

function describeCar(car: CarKey) {
  return `Class ${car.class} of ${car.series}`;
}

/** Where a registered car and its Class's content disagree, part by part. */
function partProblems(catalogue: Catalogue, registered: RegisteredParts) {
  const { car } = registered;
  const assemblies = catalogue
    .list("assembly", car.series)
    .filter((a) => a.class === car.class);
  const inContent = new Set([
    ...assemblies.map((a) => a.id),
    ...assemblies.flatMap((a) => a.components.map((c) => c.id)),
  ]);
  const drawn = new Set(registered.parts);
  return [
    ...[...inContent]
      .filter((id) => !drawn.has(id))
      .map(
        (id) => `${id} has no model on the Reference Car of ${describeCar(car)}`
      ),
    ...[...drawn]
      .filter((id) => !inContent.has(id))
      .map(
        (id) =>
          `the Reference Car of ${describeCar(car)} draws ${id}, which isn't one of that Class's Assemblies or Components`
      ),
  ];
}

/**
 * Where the registered Reference Cars and the catalogue disagree: an
 * Assembly whose Class has no Reference Car, a car registered for a Class
 * with no Assemblies, or, per Class, a part without a model or a model
 * without a part. Empty when they match.
 */
export function referenceCarProblems(
  catalogue: Catalogue,
  registered: readonly RegisteredParts[]
): string[] {
  const inCatalogue = referenceCarsIn(catalogue);
  const unregistered = inCatalogue.filter(
    (car) => !registered.some((r) => sameCar(r.car, car))
  );
  return [
    ...unregistered.flatMap((car) =>
      catalogue
        .list("assembly", car.series)
        .filter((a) => a.class === car.class)
        .map((a) => `${a.id}'s ${describeCar(car)} has no Reference Car`)
    ),
    ...registered
      .filter((r) => !inCatalogue.some((car) => sameCar(r.car, car)))
      .map(
        (r) =>
          `a Reference Car is registered for ${describeCar(r.car)}, which has no Assemblies`
      ),
    ...registered
      .filter((r) => inCatalogue.some((car) => sameCar(r.car, car)))
      .flatMap((r) => partProblems(catalogue, r)),
  ];
}
