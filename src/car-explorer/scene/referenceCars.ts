// Every Series' Reference Car (ADR-0001, ADR-0002), registered in one place.
// The Car Explorer, the landing hero and the content check all read this
// list, so a Series' car is added here and nowhere else.
import type { SeriesId } from "../../catalogue/model.ts";
import { f1AssemblyModels } from "./f1Car.ts";
import { nascarCupAssemblyModels } from "./nascarCupCar.ts";
import type { AssemblyModel } from "./referenceCar.ts";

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
}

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
  },
  "nascar-cup": {
    assemblies: nascarCupAssemblyModels,
    landing: new Set(["nascar-cup/body", "nascar-cup/rear-spoiler"]),
  },
};

/** The Series that have a Reference Car. */
export function registeredSeries(): readonly SeriesId[] {
  return Object.keys(referenceCars);
}

/** A Series' Reference Car Assemblies; none for a Series without a car yet. */
export function assemblyModelsOf(series: SeriesId): readonly AssemblyModel[] {
  return referenceCars[series]?.assemblies ?? [];
}

/** The Assemblies the landing hero draws for a Series' Reference Car. */
export function landingModelsOf(series: SeriesId): readonly AssemblyModel[] {
  const car = referenceCars[series];
  if (car === undefined) return [];
  return car.assemblies.filter((model) => car.landing.has(model.id));
}
