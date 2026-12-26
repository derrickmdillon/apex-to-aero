// Every Reference Car (ADR-0001, ADR-0002, ADR-0004), registered in one
// place by Series and Class: a car is added here and nowhere else. Which
// Series and Classes have a car is read from the catalogue
// (`referenceCarsIn`); the content check keeps this registry equal to it.
import type { SeriesId } from "../../catalogue/model.ts";
import type { CarKey, RegisteredParts } from "../seriesWithCars.ts";
import { f1AssemblyModels } from "./f1Car.ts";
import { indycarAssemblyModels } from "./indycarCar.ts";
import { indycarWheels } from "./indycarRunning.ts";
import { nascarCupAssemblyModels } from "./nascarCupCar.ts";
import { stockCarWheels } from "./stockCarRunning.ts";
import { prototypeWheels } from "./prototypeCar.ts";
import { wecHypercarAssemblyModels } from "./wecHypercar.ts";
import { gt3Wheels } from "./gt3Car.ts";
import { wecLmgt3AssemblyModels } from "./wecLmgt3.ts";
import { componentId, type AssemblyModel } from "./referenceCar.ts";
import type { ShadowFootprint } from "./studio.ts";

/** How a Class's Reference Car is built and shown. */
export interface RegisteredCar {
  /**
   * Every Assembly, keyed by Content Catalogue ID. `content.test.ts` checks
   * these match the Class's Assemblies and Components exactly.
   */
  readonly assemblies: readonly AssemblyModel[];
  /**
   * The exterior Assemblies that make the car recognisable on the landing
   * hero. The hidden systems stay in the Car Explorer, so the landing page
   * doesn't spend GPU and setup time on geometry nobody can see. A car with
   * none isn't on the landing hero.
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

/** The registered cars, by Series and then by Class ID. */
const referenceCars: Readonly<
  Record<SeriesId, Readonly<Record<string, RegisteredCar>>>
> = {
  f1: {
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
  },
  indycar: {
    indycar: {
      assemblies: indycarAssemblyModels,
      // Not on the landing hero yet: a fourth car needs new framing (#74).
      landing: new Set(),
      shadow: {
        body: { x: -0.35, halfLength: 1.75, halfWidth: 0.98 },
        nose: { x: 2.0, length: 0.62, halfWidth: 0.85 },
        tyres: tyrePairs(indycarWheels.front, indycarWheels.rear),
      },
    },
  },
  "nascar-cup": {
    "next-gen": {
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
  },
  wec: {
    hypercar: {
      assemblies: wecHypercarAssemblyModels,
      landing: new Set([
        "wec/survival-cell",
        "wec/bodywork",
        "wec/underfloor",
        "wec/rear-wing",
        "wec/brakes",
        "wec/wheels-and-tyres",
        "wec/lights",
      ]),
      shadow: {
        body: { x: 0, halfLength: 2.5, halfWidth: 0.98 },
        nose: null,
        tyres: tyrePairs(prototypeWheels.front, prototypeWheels.rear),
      },
    },
    lmgt3: {
      assemblies: wecLmgt3AssemblyModels,
      // Never on the landing hero: the hero shows one car per Series.
      landing: new Set(),
      shadow: {
        body: { x: 0, halfLength: 2.3, halfWidth: 0.92 },
        nose: null,
        tyres: tyrePairs(gt3Wheels.front, gt3Wheels.rear),
      },
    },
  },
};

/**
 * Every registered car with the ID of each part it draws, leaving out the
 * Assemblies marked as waiting for their content. Only the content
 * check reads this, to keep it equal to `referenceCarsIn`, which the app asks
 * instead.
 */
export function registeredCarParts(): RegisteredParts[] {
  return Object.entries(referenceCars).flatMap(([series, classes]) =>
    Object.entries(classes).map(([carClass, car]) => ({
      car: { series, class: carClass },
      parts: car.assemblies
        .filter((model) => model.awaitingContent !== true)
        .flatMap((model) => [
          model.id,
          ...model.components.map((c) => componentId(model, c)),
        ]),
    }))
  );
}

/**
 * The IDs of the Assemblies drawn on a registered car before their content is
 * written. The content check pins the list, so none is left out unnoticed.
 */
export function assembliesAwaitingContent(): string[] {
  return Object.values(referenceCars)
    .flatMap((classes) => Object.values(classes))
    .flatMap((car) => car.assemblies)
    .filter((model) => model.awaitingContent === true)
    .map((model) => model.id);
}

/** Thrown when asked for the Reference Car of a Class that has none. */
export class UnregisteredCarError extends Error {
  constructor(car: CarKey) {
    super(`No Reference Car is registered for ${car.series}/${car.class}`);
    this.name = "UnregisteredCarError";
  }
}

/**
 * A Class's registered Reference Car. Callers ask only for Classes with a
 * Reference Car, and the content check registers each of those, so a miss
 * is a bug.
 */
function carOf(key: CarKey): RegisteredCar {
  const car = referenceCars[key.series]?.[key.class];
  if (car === undefined) throw new UnregisteredCarError(key);
  return car;
}

/** A Class's Reference Car Assemblies. */
export function assemblyModelsOf(car: CarKey): readonly AssemblyModel[] {
  return carOf(car).assemblies;
}

/** Where a Class's Reference Car meets the floor. */
export function shadowOf(car: CarKey): ShadowFootprint {
  return carOf(car).shadow;
}

/** The Assemblies the landing hero draws for a Class's Reference Car. */
export function landingModelsOf(key: CarKey): readonly AssemblyModel[] {
  const car = carOf(key);
  return car.assemblies.filter((model) => car.landing.has(model.id));
}
