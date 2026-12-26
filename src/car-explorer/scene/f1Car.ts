// The F1 Reference Car: which Assemblies and Components it is built from,
// and where each moves when the car is exploded or an Assembly is opened.
import {
  buildDiffuser,
  buildFloorBody,
  buildFloorFences,
  buildFrontWingEndplates,
  buildFrontWingFlaps,
  buildFrontWingMainPlane,
  buildPlank,
  buildRearWingEndplates,
  buildRearWingFlap,
  buildRearWingMainPlane,
  buildRearWingPylons,
} from "./aero.ts";
import {
  buildAirbox,
  buildEngineCover,
  buildFin,
  buildFrontImpactStructure,
  buildHaloHoop,
  buildHaloPillar,
  buildHeadrest,
  buildInletVanes,
  buildMirrorHousings,
  buildMirrorStalks,
  buildMonocoque,
  buildSeat,
  buildSideImpactStructures,
  buildSidepods,
} from "./body.ts";
import {
  buildDriveshafts,
  buildGearboxCase,
  buildGears,
  buildRearImpactStructure,
} from "./drivetrain.ts";
import {
  buildAccidentDataRecorder,
  buildRearLights,
  buildStandardEcu,
  buildTelemetryUnit,
} from "./electronics.ts";
import type { CarMaterials } from "./materials.ts";
import {
  buildChargeAirCooler,
  buildControlElectronics,
  buildEngine,
  buildEnergyStore,
  buildExhaust,
  buildFuelCell,
  buildFuelFlowMeter,
  buildMguK,
  buildRadiators,
  buildTurbocharger,
} from "./powerUnit.ts";
import type { AssemblyModel } from "./referenceCar.ts";
import {
  buildBrakeDiscs,
  buildBrakeDucts,
  buildCallipers,
  buildFrontRockersAndDampers,
  buildFrontUprights,
  buildFrontWishbones,
  buildPullrods,
  buildPushrods,
  buildRearUprights,
  buildRearWishbones,
  buildRims,
  buildSteeringColumn,
  buildSteeringRack,
  buildSteeringWheel,
  buildToeLinks,
  buildTrackRods,
  buildTyres,
  buildWheelNuts,
  f1Wheels,
  tenSpokes,
} from "./running.ts";

/** Both a radiator and its inlet vanes, so the radiators read through the inlet. */
const buildRadiatorsWithVanes = (m: CarMaterials) => [
  ...buildRadiators(m),
  ...buildInletVanes(m),
];

/**
 * The F1 Reference Car's Assemblies. To add one, add its content file with
 * its Components, write one builder per Component (meshes in car space) and
 * list it here. `content.test.ts` checks these match the content.
 */
export const f1AssemblyModels: readonly AssemblyModel[] = [
  {
    id: "f1/survival-cell",
    explode: [0, 0.55, 0],
    components: [
      { id: "monocoque", build: buildMonocoque, open: [0, 0, 0] },
      {
        id: "front-impact-structure",
        build: buildFrontImpactStructure,
        open: [0.45, 0.1, 0],
      },
      {
        id: "side-impact-structures",
        build: buildSideImpactStructures,
        open: [0, 0.1, 0],
        spread: 0.35,
      },
      { id: "headrest", build: buildHeadrest, open: [-0.1, 0.45, 0] },
      { id: "seat", build: buildSeat, open: [0, 0.65, 0] },
    ],
  },
  {
    id: "f1/halo",
    explode: [0.1, 1.15, 0],
    components: [
      { id: "hoop", build: buildHaloHoop, open: [0, 0, 0] },
      { id: "front-pillar", build: buildHaloPillar, open: [0.25, -0.1, 0] },
    ],
  },
  {
    id: "f1/front-wing",
    explode: [0.75, 0.3, 0],
    components: [
      { id: "main-plane", build: buildFrontWingMainPlane, open: [0, 0, 0] },
      { id: "flaps", build: buildFrontWingFlaps, open: [-0.2, 0.32, 0] },
      { id: "endplates", build: buildFrontWingEndplates, open: [0.3, 0.6, 0] },
    ],
  },
  {
    id: "f1/floor",
    explode: [0, 0, 0],
    components: [
      { id: "floor-body", build: buildFloorBody, open: [0, 0, 0] },
      { id: "fences", build: buildFloorFences, open: [0.25, 0.35, 0] },
      { id: "diffuser", build: buildDiffuser, open: [-0.5, 0.1, 0] },
      { id: "plank", build: buildPlank, open: [0, 0.02, 1.35] },
    ],
  },
  {
    id: "f1/bodywork",
    explode: [-0.2, 1.0, 0],
    spread: 0.35,
    components: [
      { id: "engine-cover", build: buildEngineCover, open: [0, 0, 0] },
      { id: "airbox", build: buildAirbox, open: [0.1, 0.35, 0] },
      { id: "fin", build: buildFin, open: [-0.2, 0.55, 0] },
      { id: "sidepods", build: buildSidepods, open: [0.1, 0, 0], spread: 0.45 },
    ],
  },
  {
    id: "f1/mirrors",
    explode: [0.25, 1.1, 0],
    spread: 0.45,
    components: [
      { id: "housings", build: buildMirrorHousings, open: [0.1, 0.12, 0] },
      { id: "stalks", build: buildMirrorStalks, open: [0, 0, 0] },
    ],
  },
  {
    id: "f1/rear-wing",
    explode: [-0.9, 0.95, 0],
    components: [
      { id: "main-plane", build: buildRearWingMainPlane, open: [0, 0, 0] },
      { id: "flap", build: buildRearWingFlap, open: [-0.15, 0.3, 0] },
      {
        id: "endplates",
        build: buildRearWingEndplates,
        open: [0, 0.1, 0],
        spread: 0.3,
      },
      { id: "pylons", build: buildRearWingPylons, open: [0.15, -0.3, 0] },
    ],
  },
  {
    id: "f1/power-unit",
    explode: [-0.25, 0.5, 0],
    components: [
      { id: "ice", build: buildEngine, open: [0, 0, 0] },
      { id: "turbocharger", build: buildTurbocharger, open: [-0.35, 0.3, 0] },
      { id: "mgu-k", build: buildMguK, open: [0.15, -0.05, -0.4] },
      { id: "exhaust", build: buildExhaust, open: [-0.1, 0.45, 0] },
    ],
  },
  {
    id: "f1/energy-store",
    explode: [0, 0.2, 1.4],
    components: [
      { id: "battery", build: buildEnergyStore, open: [0, 0, 0] },
      {
        id: "control-electronics",
        build: buildControlElectronics,
        open: [-0.1, 0.25, 0],
      },
    ],
  },
  {
    id: "f1/fuel-system",
    explode: [0, 0.3, -1.4],
    components: [
      { id: "fuel-cell", build: buildFuelCell, open: [0, 0, 0] },
      {
        id: "fuel-flow-meter",
        build: buildFuelFlowMeter,
        open: [0.3, 0.1, 0.25],
      },
    ],
  },
  {
    id: "f1/cooling",
    explode: [0.1, 0.5, 0],
    spread: 0.3,
    components: [
      {
        id: "radiators",
        build: buildRadiatorsWithVanes,
        open: [0, 0, 0],
        spread: 0.25,
      },
      {
        id: "charge-air-cooler",
        build: buildChargeAirCooler,
        open: [-0.2, 0.2, 0.2],
      },
    ],
  },
  {
    id: "f1/gearbox",
    explode: [-0.9, 0.35, 0],
    components: [
      { id: "case", build: buildGearboxCase, open: [0, 0, 0] },
      { id: "gears", build: buildGears, open: [0, 0.4, 0] },
      {
        id: "driveshafts",
        build: buildDriveshafts,
        open: [0, 0, 0],
        spread: 0.3,
      },
      {
        id: "rear-impact-structure",
        build: buildRearImpactStructure,
        open: [-0.35, 0, 0],
      },
    ],
  },
  {
    id: "f1/front-suspension",
    explode: [0.35, 0.55, 0],
    spread: 0.35,
    components: [
      { id: "wishbones", build: buildFrontWishbones, open: [0, 0, 0] },
      { id: "pushrods", build: buildPushrods, open: [0, 0.2, 0], spread: 0.1 },
      {
        id: "uprights",
        build: buildFrontUprights,
        open: [0, 0, 0],
        spread: 0.25,
      },
      {
        id: "rockers-and-dampers",
        build: buildFrontRockersAndDampers,
        open: [0, 0.35, 0],
      },
    ],
  },
  {
    id: "f1/rear-suspension",
    explode: [-0.35, 0.55, 0],
    spread: 0.35,
    components: [
      { id: "wishbones", build: buildRearWishbones, open: [0, 0, 0] },
      { id: "pullrods", build: buildPullrods, open: [0, 0.25, 0], spread: 0.1 },
      { id: "toe-links", build: buildToeLinks, open: [-0.2, 0, 0] },
      {
        id: "uprights",
        build: buildRearUprights,
        open: [0, 0, 0],
        spread: 0.25,
      },
    ],
  },
  {
    id: "f1/steering",
    explode: [0.6, 0.95, 0],
    components: [
      {
        id: "steering-wheel",
        build: (m) => buildSteeringWheel([0.5, 0.5, 0], m),
        open: [-0.25, 0.3, 0],
      },
      { id: "steering-column", build: buildSteeringColumn, open: [0, 0, 0] },
      { id: "steering-rack", build: buildSteeringRack, open: [0.2, 0, 0] },
      {
        id: "track-rods",
        build: buildTrackRods,
        open: [0.2, 0, 0],
        spread: 0.15,
      },
    ],
  },
  {
    id: "f1/brakes",
    explode: [0, 0, 0],
    spread: 0.42,
    components: [
      {
        id: "discs",
        build: (m) => buildBrakeDiscs(f1Wheels, m),
        open: [0, 0, 0],
        spread: 0.3,
      },
      {
        id: "callipers",
        build: (m) => buildCallipers(f1Wheels, m),
        open: [0, 0.1, 0],
        spread: 0.3,
      },
      {
        id: "ducts",
        build: (m) => buildBrakeDucts(f1Wheels, m),
        open: [0, 0, 0],
        spread: 0.08,
      },
    ],
  },
  {
    id: "f1/wheels-and-tyres",
    explode: [0, 0, 0],
    spread: 0.8,
    components: [
      {
        id: "tyres",
        build: (m) => buildTyres(f1Wheels, m),
        open: [0, 0, 0],
        spread: 0.35,
      },
      {
        id: "rims",
        build: (m) => buildRims(f1Wheels, tenSpokes, m),
        open: [0, 0, 0],
        spread: 0.15,
      },
      {
        id: "wheel-nuts",
        build: (m) => buildWheelNuts(f1Wheels, m),
        open: [0, 0, 0],
        spread: 0.45,
      },
    ],
  },
  {
    id: "f1/electronics",
    explode: [0.2, 1.2, 0],
    components: [
      { id: "standard-ecu", build: buildStandardEcu, open: [0, 0.3, -0.2] },
      { id: "telemetry-unit", build: buildTelemetryUnit, open: [0, 0.3, 0.2] },
      {
        id: "accident-data-recorder",
        build: buildAccidentDataRecorder,
        open: [0.2, 0.5, 0],
      },
      { id: "rear-lights", build: buildRearLights, open: [-0.3, 0.2, 0] },
    ],
  },
];
