// Every Series' Reference Car (ADR-0001, ADR-0002), registered in one place:
// a Series' car is added here and nowhere else. Which Series have a car is
// read from the catalogue (`seriesWithReferenceCars`); the content check
// keeps this registry equal to it.
import type { SeriesId } from "../../catalogue/model.ts";
import { f1AssemblyModels } from "./f1Car.ts";
import { nascarCupAssemblyModels } from "./nascarCupCar.ts";
import { stockCarWheels } from "./stockCarRunning.ts";
import type { AssemblyModel } from "./referenceCar.ts";
import type { ShadowFootprint } from "./studio.ts";

/** How a Series' Reference Car is built and shown. */
export interface RegisteredCar {
  /**
   * Every Assembly, keyed by Content Catalogue ID. `content.test.ts` checks
   * these match the Series' Assemblies and Components exactly.
   */
  readonly assemblies: readonly AssemblyModel[];
  /**
   * The exterior Assemblies that make the car recognisable on the landing
   * hero. The hidden systems stay in the Car Explorer, so the landing page
   * doesn't spend GPU and setup time on geometry nobody can see.
   */
  readonly landing: ReadonlySet<string>;
  /** Where the car meets the floor, for its painted contact shadow. */
  readonly shadow: ShadowFootprint;
}

/** Both sides' tyres on axles at the given x, with the tyres' z and width. */
function tyrePairs(
  ...axles: readonly { x: number; z: number; width: number }[]
): ShadowFootprint["tyres"] {
  return axles.flatMap(({ x, z, width }) => [
    { x, z, width },
    { x, z: -z, width },
  ]);
}

/** The F1 car's footprint: a narrow body, a wide front wing, four wheels. */
const f1Shadow: ShadowFootprint = {
  body: { x: -0.3, halfLength: 1.85, halfWidth: 0.7 },
  nose: { x: 2.2, length: 0.75, halfWidth: 0.95 },
  tyres: tyrePairs(
    { x: 1.8, z: 0.85, width: 0.3 },
    { x: -1.8, z: 0.81, width: 0.38 }
  ),
};

const referenceCars: Readonly<Record<SeriesId, RegisteredCar>> = {
  f1: {
    assemblies: f1AssemblyModels,
    landing: new Set([
      "f1/survival-cell",
      "f1/halo",
      "f1/front-wing",
      "f1/floor",
      "f1/bodywork",
      "f1/mirrors",
      "f1/rear-wing",
      "f1/front-suspension",
      "f1/rear-suspension",
      "f1/steering",
      "f1/brakes",
      "f1/wheels-and-tyres",
    ]),
    shadow: f1Shadow,
  },
  "nascar-cup": {
    assemblies: nascarCupAssemblyModels,
    landing: new Set([
      "nascar-cup/body",
      "nascar-cup/rear-spoiler",
      "nascar-cup/underwing",
      "nascar-cup/safety-flaps",
      "nascar-cup/wheels-and-tyres",
    ]),
    shadow: {
      body: { x: 0, halfLength: 2.4, halfWidth: 0.92 },
      nose: null,
      tyres: tyrePairs(stockCarWheels.front, stockCarWheels.rear),
    },
  },
};

/**
 * The Series registered here. Only the content check reads this, to keep it
 * equal to `seriesWithReferenceCars`, which the app asks instead.
 */
export function registeredSeries(): readonly SeriesId[] {
  return Object.keys(referenceCars);
}

/** Thrown when asked for the Reference Car of a Series that has none. */
export class UnregisteredCarError extends Error {
  constructor(series: SeriesId) {
    super(`No Reference Car is registered for ${series}`);
    this.name = "UnregisteredCarError";
  }
}

/**
 * A Series' registered Reference Car. Callers ask only for Series with a
 * Reference Car, and the content check registers each of those, so a miss
 * is a bug.
 */
function carOf(series: SeriesId): RegisteredCar {
  const car = referenceCars[series];
  if (car === undefined) throw new UnregisteredCarError(series);
  return car;
}

/** A Series' Reference Car Assemblies. */
export function assemblyModelsOf(series: SeriesId): readonly AssemblyModel[] {
  return carOf(series).assemblies;
}

/** Where a Series' Reference Car meets the floor. */
export function shadowOf(series: SeriesId): ShadowFootprint {
  return carOf(series).shadow;
}

/** The Assemblies the landing hero draws for a Series' Reference Car. */
export function landingModelsOf(series: SeriesId): readonly AssemblyModel[] {
  const car = carOf(series);
  return car.assemblies.filter((model) => car.landing.has(model.id));
}
