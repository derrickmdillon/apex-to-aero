// The WEC Hypercar Reference Car (an LMDh-style prototype): which
// Assemblies and Components it is built from, and where each moves when the
// car is exploded or an Assembly is opened.
import type { AssemblyModel } from "./referenceCar.ts";
import {
  buildPrototypeBattery,
  buildPrototypeBodyPanels,
  buildPrototypeEngineCover,
  buildPrototypeHybridControls,
  buildPrototypeMotorGenerator,
  prototypeWheels,
} from "./prototypeCar.ts";
import {
  buildPrototypeAccidentDataRecorder,
  buildPrototypeBallast,
  buildPrototypeBrakeByWire,
  buildPrototypeCrashStructures,
  buildPrototypeDataLogger,
  buildPrototypeDiffuser,
  buildPrototypeDisplay,
  buildPrototypeDriveshafts,
  buildPrototypeEcu,
  buildPrototypeEngineBlock,
  buildPrototypeExhaust,
  buildPrototypeFloor,
  buildPrototypeFrontDampers,
  buildPrototypeFrontWishbones,
  buildPrototypeFuelCell,
  buildPrototypeFuelFlowMeter,
  buildPrototypeGearboxCase,
  buildPrototypeHeadlights,
  buildPrototypeMonocoque,
  buildPrototypeOilSystem,
  buildPrototypeRadiators,
  buildPrototypeRearDampers,
  buildPrototypeRearLights,
  buildPrototypeRearWishbones,
  buildPrototypeRefuellingCoupling,
  buildPrototypeRollStructures,
  buildPrototypeSafetyLight,
  buildPrototypeSeat,
  buildPrototypeSplitter,
  buildPrototypeSteeringRack,
  buildPrototypeSteeringWheel,
  buildPrototypeTelemetryUnit,
  buildPrototypeWingElements,
  buildPrototypeWingEndplates,
  buildPrototypeWingSupports,
} from "./prototypeSystems.ts";
import {
  buildBrakeDiscs,
  buildCallipers,
  buildRims,
  buildTyres,
  buildWheelNuts,
  tenSpokes,
} from "./running.ts";

/**
 * The WEC Hypercar's Assemblies. To add one, add its content file with its
 * Components, write one builder per Component (meshes in car space) and
 * list it here. `content.test.ts` checks these match the content.
 */
export const wecHypercarAssemblyModels: readonly AssemblyModel[] = [
  {
    id: "wec/survival-cell",
    explode: [0, 0, 0],
    components: [
      { id: "monocoque", build: buildPrototypeMonocoque, open: [0, 0, 0] },
      {
        id: "roll-structures",
        build: buildPrototypeRollStructures,
        open: [0, 0.35, 0],
      },
      {
        id: "crash-structures",
        build: buildPrototypeCrashStructures,
        open: [0, 0, 0],
        spread: 0,
      },
      { id: "ballast", build: buildPrototypeBallast, open: [0, -0.15, 0] },
    ],
  },
  {
    id: "wec/bodywork",
    explode: [0, 1.3, 0],
    components: [
      { id: "panels", build: buildPrototypeBodyPanels, open: [0, 0, 0] },
      {
        id: "engine-cover",
        build: buildPrototypeEngineCover,
        open: [-0.3, 0.45, 0],
      },
    ],
  },
  {
    id: "wec/underfloor",
    explode: [0, -0.35, 0],
    components: [
      { id: "floor", build: buildPrototypeFloor, open: [0, 0, 0] },
      { id: "splitter", build: buildPrototypeSplitter, open: [0.4, 0, 0] },
      { id: "diffuser", build: buildPrototypeDiffuser, open: [-0.4, 0, 0] },
    ],
  },
  {
    id: "wec/rear-wing",
    explode: [-0.5, 1.6, 0],
    components: [
      {
        id: "wing-elements",
        build: buildPrototypeWingElements,
        open: [0, 0.2, 0],
      },
      {
        id: "endplates",
        build: buildPrototypeWingEndplates,
        open: [0, 0, 0],
        spread: 0.2,
      },
      { id: "supports", build: buildPrototypeWingSupports, open: [0, -0.2, 0] },
    ],
  },
  {
    id: "wec/engine",
    explode: [0, 0.9, -1.2],
    components: [
      { id: "block", build: buildPrototypeEngineBlock, open: [0, 0, 0] },
      { id: "exhaust", build: buildPrototypeExhaust, open: [-0.3, 0.2, 0] },
    ],
  },
  {
    id: "wec/hybrid-system",
    explode: [0, 0.35, -1.5],
    components: [
      {
        id: "motor-generator",
        build: buildPrototypeMotorGenerator,
        open: [-0.25, 0.1, 0],
      },
      { id: "battery", build: buildPrototypeBattery, open: [0.2, 0, 0] },
      {
        id: "control-electronics",
        build: buildPrototypeHybridControls,
        open: [0, 0.25, 0],
        spread: 0.15,
      },
    ],
  },
  {
    id: "wec/gearbox",
    explode: [-0.8, 0.5, 0],
    components: [
      { id: "case", build: buildPrototypeGearboxCase, open: [-0.25, 0, 0] },
      {
        id: "driveshafts",
        build: buildPrototypeDriveshafts,
        open: [0, 0, 0],
        spread: 0.2,
      },
    ],
  },
  {
    id: "wec/fuel-system",
    explode: [0, 1.0, 1.4],
    components: [
      { id: "fuel-cell", build: buildPrototypeFuelCell, open: [0, 0, 0] },
      {
        id: "refuelling-coupling",
        build: buildPrototypeRefuellingCoupling,
        open: [0, 0, 0.3],
      },
      {
        id: "fuel-flow-meter",
        build: buildPrototypeFuelFlowMeter,
        open: [-0.2, 0.15, 0],
      },
    ],
  },
  {
    id: "wec/cooling",
    explode: [0.3, 0.6, 0],
    spread: 0.6,
    components: [
      {
        id: "radiators",
        build: buildPrototypeRadiators,
        open: [0, 0, 0],
        spread: 0.2,
      },
      { id: "oil-system", build: buildPrototypeOilSystem, open: [0, 0.25, 0] },
    ],
  },
  {
    id: "wec/front-suspension",
    explode: [0.4, 0.3, 0],
    spread: 0.35,
    components: [
      {
        id: "wishbones",
        build: buildPrototypeFrontWishbones,
        open: [0, 0, 0],
      },
      {
        id: "dampers",
        build: buildPrototypeFrontDampers,
        open: [0, 0.25, 0],
        spread: 0.1,
      },
      {
        id: "steering-rack",
        build: buildPrototypeSteeringRack,
        open: [0.25, 0, 0],
      },
    ],
  },
  {
    id: "wec/rear-suspension",
    explode: [-0.4, 0.3, 0],
    spread: 0.35,
    components: [
      { id: "wishbones", build: buildPrototypeRearWishbones, open: [0, 0, 0] },
      {
        id: "dampers",
        build: buildPrototypeRearDampers,
        open: [0, 0.25, 0],
        spread: 0.1,
      },
    ],
  },
  {
    id: "wec/brakes",
    explode: [0, 0, 0],
    spread: 0.42,
    components: [
      {
        id: "discs",
        build: (m) => buildBrakeDiscs(prototypeWheels, m),
        open: [0, 0, 0],
        spread: 0.3,
      },
      {
        id: "callipers",
        build: (m) => buildCallipers(prototypeWheels, m),
        open: [0, 0.15, 0],
        spread: 0.3,
      },
      {
        id: "brake-by-wire",
        build: buildPrototypeBrakeByWire,
        open: [0, 0.2, 0],
      },
    ],
  },
  {
    id: "wec/wheels-and-tyres",
    explode: [0, 0, 0],
    spread: 0.8,
    components: [
      {
        id: "tyres",
        build: (m) => buildTyres(prototypeWheels, m),
        open: [0, 0, 0],
        spread: 0.35,
      },
      {
        id: "wheels",
        build: (m) => buildRims(prototypeWheels, tenSpokes, m),
        open: [0, 0, 0],
        spread: 0.15,
      },
      {
        id: "wheel-nuts",
        build: (m) => buildWheelNuts(prototypeWheels, m),
        open: [0, 0, 0],
        spread: 0.45,
      },
    ],
  },
  {
    id: "wec/electronics",
    explode: [0.6, 0.5, -1.3],
    components: [
      { id: "ecu", build: buildPrototypeEcu, open: [0, 0, -0.15] },
      {
        id: "data-logger",
        build: buildPrototypeDataLogger,
        open: [0, 0, 0.15],
      },
      {
        id: "telemetry-unit",
        build: buildPrototypeTelemetryUnit,
        open: [0.15, 0.15, 0],
      },
      {
        id: "accident-data-recorder",
        build: buildPrototypeAccidentDataRecorder,
        open: [0, -0.15, 0],
      },
    ],
  },
  {
    id: "wec/lights",
    explode: [0.4, 0.8, 0],
    components: [
      {
        id: "headlights",
        build: buildPrototypeHeadlights,
        open: [0.25, 0.1, 0],
      },
      {
        id: "rear-lights",
        build: buildPrototypeRearLights,
        open: [-0.25, 0, 0],
      },
      {
        id: "safety-light",
        build: buildPrototypeSafetyLight,
        open: [0, 0.2, 0],
      },
    ],
  },
  {
    id: "wec/cockpit",
    explode: [0.4, 1.0, 1.3],
    components: [
      { id: "seat", build: buildPrototypeSeat, open: [-0.15, 0, 0] },
      {
        id: "steering-wheel",
        build: buildPrototypeSteeringWheel,
        open: [0.15, 0.1, 0],
      },
      { id: "display", build: buildPrototypeDisplay, open: [0.3, 0.15, 0] },
    ],
  },
];
