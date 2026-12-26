// The IndyCar Reference Car, in its superspeedway setup: which Assemblies
// and Components it is built from, and where each moves when the car is
// exploded or an Assembly is opened.
import {
  buildIndycarFrontEndplates,
  buildIndycarFrontMainplane,
  buildIndycarFrontWingAdjuster,
  buildIndycarRearEndplates,
  buildIndycarRearMainplane,
  buildIndycarRearWingAdjuster,
  buildIndycarRearWingPillars,
  buildIndycarSkids,
  buildIndycarUnderwingDeck,
  buildIndycarUnderwingFlap,
  buildIndycarUnderwingSideWalls,
  buildIndycarUnderwingTunnels,
} from "./indycarAero.ts";
import {
  buildAeroscreenCoolingInlets,
  buildAeroscreenFrame,
  buildAeroscreenScreen,
  buildAeroscreenTearOffs,
} from "./indycarAeroscreen.ts";
import {
  buildIndycarAntiIntrusionPanels,
  buildIndycarDamperCover,
  buildIndycarEngineCover,
  buildIndycarHeadrest,
  buildIndycarMirrors,
  buildIndycarMonocoque,
  buildIndycarNose,
  buildIndycarRearAttenuator,
  buildIndycarRollHoop,
  buildIndycarSidepods,
  buildIndycarStabilityWickers,
  buildIndycarTyreRampFlaps,
  buildIndycarTyreRamps,
} from "./indycarBody.ts";
import {
  buildIndycarBackingPlates,
  buildIndycarDriveshafts,
  buildIndycarFrontAntiRollBar,
  buildIndycarFrontDampers,
  buildIndycarFrontPushrods,
  buildIndycarFrontRockers,
  buildIndycarFrontSprings,
  buildIndycarFrontThirdSpring,
  buildIndycarFrontUprights,
  buildIndycarFrontWishbones,
  buildIndycarRearAntiRollBar,
  buildIndycarRearDampers,
  buildIndycarRearPushrods,
  buildIndycarRearRockers,
  buildIndycarRearSprings,
  buildIndycarRearThirdSpring,
  buildIndycarRearUprights,
  buildIndycarRearWishbones,
  buildIndycarSteeringArms,
  buildIndycarSteeringWheel,
  buildIndycarToeLinks,
  buildIndycarWeightJacker,
  buildIndycarWheelRestraints,
  fiveTwinSpokes,
  indycarWheels,
} from "./indycarRunning.ts";
import {
  buildIndycarBattery,
  buildIndycarBellhousing,
  buildIndycarBiasAdjuster,
  buildIndycarClutch,
  buildIndycarDataLogger,
  buildIndycarDifferential,
  buildIndycarEcu,
  buildIndycarEnergyStore,
  buildIndycarEngineBlock,
  buildIndycarExhausts,
  buildIndycarFuelCell,
  buildIndycarFuelCollector,
  buildIndycarFuelFiller,
  buildIndycarFuelFlowSensor,
  buildIndycarGearboxCase,
  buildIndycarGears,
  buildIndycarLooms,
  buildIndycarMarshallingLight,
  buildIndycarMasterCylinders,
  buildIndycarMotorGenerator,
  buildIndycarOilCooler,
  buildIndycarQuickRelease,
  buildIndycarRackAndPinion,
  buildIndycarRadiatorBlanking,
  buildIndycarRadiatorScreens,
  buildIndycarRainLight,
  buildIndycarSensors,
  buildIndycarTransponder,
  buildIndycarTurbochargers,
  buildIndycarWaterRadiators,
} from "./indycarSystems.ts";
import type { AssemblyModel } from "./referenceCar.ts";
import {
  buildBrakeDiscs,
  buildBrakePads,
  buildCallipers,
  buildRims,
  buildTyres,
  buildWheelNuts,
} from "./running.ts";

/**
 * The IndyCar Reference Car's Assemblies. `content.test.ts` checks that they
 * match the Assemblies and Components in the content.
 */
export const indycarAssemblyModels: readonly AssemblyModel[] = [
  {
    id: "indycar/aeroscreen",
    explode: [0.1, 1.05, 0],
    components: [
      { id: "screen", build: buildAeroscreenScreen, open: [0.15, 0.3, 0] },
      { id: "frame", build: buildAeroscreenFrame, open: [0, 0, 0] },
      { id: "tear-offs", build: buildAeroscreenTearOffs, open: [0.5, 0.42, 0] },
      {
        id: "cooling-inlets",
        build: buildAeroscreenCoolingInlets,
        open: [0.35, -0.12, 0],
      },
    ],
  },
  {
    id: "indycar/rear-wing",
    explode: [-0.75, 0.6, 0],
    components: [
      { id: "mainplane", build: buildIndycarRearMainplane, open: [0, 0.2, 0] },
      {
        id: "endplates",
        build: buildIndycarRearEndplates,
        open: [0, 0.05, 0],
        spread: 0.25,
      },
      { id: "pillars", build: buildIndycarRearWingPillars, open: [0, -0.1, 0] },
      {
        id: "adjuster",
        build: buildIndycarRearWingAdjuster,
        open: [-0.35, 0, 0],
      },
    ],
  },
  {
    id: "indycar/wheels-and-tyres",
    explode: [0, 0, 0],
    spread: 0.7,
    components: [
      {
        id: "tyres",
        build: (m) => buildTyres(indycarWheels, m),
        open: [0, 0, 0],
        spread: 0.4,
      },
      {
        id: "wheels",
        build: (m) => [
          ...buildRims(indycarWheels, fiveTwinSpokes, m),
          ...buildWheelNuts(indycarWheels, m),
        ],
        open: [0, 0, 0],
        spread: 0.05,
      },
      {
        id: "wheel-restraints",
        build: buildIndycarWheelRestraints,
        open: [0, 0.12, 0],
      },
    ],
  },
  {
    id: "indycar/front-wing",
    explode: [0.45, 0.2, 0],
    components: [
      { id: "mainplane", build: buildIndycarFrontMainplane, open: [0, 0, 0] },
      {
        id: "endplates",
        build: buildIndycarFrontEndplates,
        open: [0, 0.05, 0],
        spread: 0.2,
      },
      {
        id: "adjuster",
        build: buildIndycarFrontWingAdjuster,
        open: [0, 0.15, 0],
      },
    ],
  },
  {
    id: "indycar/underwing",
    explode: [0, 0, 0],
    components: [
      { id: "deck", build: buildIndycarUnderwingDeck, open: [0.2, 0.15, 0] },
      {
        id: "tunnels",
        build: buildIndycarUnderwingTunnels,
        open: [-0.3, 0.15, 0],
      },
      {
        id: "side-walls",
        build: buildIndycarUnderwingSideWalls,
        open: [-0.3, 0.15, 0],
        spread: 0.25,
      },
      {
        id: "trailing-edge-flap",
        build: buildIndycarUnderwingFlap,
        open: [-0.55, 0.25, 0],
      },
      { id: "skids", build: buildIndycarSkids, open: [0.2, 0, 0] },
    ],
  },
  {
    id: "indycar/survival-cell",
    explode: [0, 0.4, 0],
    components: [
      { id: "monocoque", build: buildIndycarMonocoque, open: [0, 0, 0] },
      { id: "nose", build: buildIndycarNose, open: [0.4, 0, 0] },
      { id: "roll-hoop", build: buildIndycarRollHoop, open: [0, 0.3, 0] },
      { id: "headrest", build: buildIndycarHeadrest, open: [0.15, 0.5, 0] },
      {
        id: "anti-intrusion-panels",
        build: buildIndycarAntiIntrusionPanels,
        open: [0, 0, 0],
        spread: 0.3,
      },
      {
        id: "rear-attenuator",
        build: buildIndycarRearAttenuator,
        open: [-0.35, 0, 0],
      },
    ],
  },
  {
    id: "indycar/bodywork",
    explode: [-0.25, 0.75, 0],
    spread: 0.35,
    components: [
      { id: "engine-cover", build: buildIndycarEngineCover, open: [0, 0.2, 0] },
      {
        id: "damper-cover",
        build: buildIndycarDamperCover,
        open: [0, 0.15, 0],
      },
      {
        id: "sidepods",
        build: buildIndycarSidepods,
        open: [0, 0, 0],
        spread: 0.3,
      },
      {
        id: "tyre-ramps",
        build: buildIndycarTyreRamps,
        open: [-0.2, 0.1, 0],
        spread: 0.5,
      },
      {
        id: "tyre-ramp-flaps",
        build: buildIndycarTyreRampFlaps,
        open: [-0.2, 0.35, 0],
        spread: 0.5,
      },
      {
        id: "stability-wickers",
        build: buildIndycarStabilityWickers,
        open: [-0.2, 0.25, 0],
        spread: 0.5,
      },
      {
        id: "mirrors",
        build: buildIndycarMirrors,
        open: [0.2, 0.2, 0],
        spread: 0.3,
      },
    ],
  },
  {
    id: "indycar/steering",
    explode: [0.9, 0.6, 0],
    components: [
      {
        id: "steering-wheel",
        build: buildIndycarSteeringWheel,
        open: [-0.3, 0.12, 0],
      },
      {
        id: "quick-release",
        build: buildIndycarQuickRelease,
        open: [-0.12, 0.05, 0],
      },
      {
        id: "rack-and-pinion",
        build: buildIndycarRackAndPinion,
        open: [0, 0, 0],
      },
      {
        id: "steering-arms",
        build: buildIndycarSteeringArms,
        open: [0, 0, 0],
        spread: 0.15,
      },
    ],
  },
  {
    id: "indycar/front-suspension",
    explode: [0.3, 0.35, 0],
    spread: 0.3,
    components: [
      { id: "wishbones", build: buildIndycarFrontWishbones, open: [0, 0, 0] },
      {
        id: "pushrods",
        build: buildIndycarFrontPushrods,
        open: [0, 0.12, 0],
        spread: 0.05,
      },
      { id: "rockers", build: buildIndycarFrontRockers, open: [0.1, 0.3, 0] },
      { id: "dampers", build: buildIndycarFrontDampers, open: [-0.1, 0.3, 0] },
      { id: "springs", build: buildIndycarFrontSprings, open: [-0.1, 0.45, 0] },
      {
        id: "third-spring",
        build: buildIndycarFrontThirdSpring,
        open: [-0.1, 0.6, 0],
      },
      {
        id: "anti-roll-bar",
        build: buildIndycarFrontAntiRollBar,
        open: [0.25, 0.15, 0],
      },
      {
        id: "uprights-and-hubs",
        build: buildIndycarFrontUprights,
        open: [0, 0, 0],
        spread: 0.25,
      },
    ],
  },
  {
    id: "indycar/rear-suspension",
    explode: [-0.3, 0.35, 0],
    spread: 0.3,
    components: [
      { id: "wishbones", build: buildIndycarRearWishbones, open: [0, 0, 0] },
      {
        id: "pushrods",
        build: buildIndycarRearPushrods,
        open: [0, 0.12, 0],
        spread: 0.05,
      },
      { id: "toe-links", build: buildIndycarToeLinks, open: [-0.2, 0, 0] },
      { id: "rockers", build: buildIndycarRearRockers, open: [-0.1, 0.3, 0] },
      { id: "dampers", build: buildIndycarRearDampers, open: [0.1, 0.3, 0] },
      { id: "springs", build: buildIndycarRearSprings, open: [0.1, 0.45, 0] },
      {
        id: "third-spring",
        build: buildIndycarRearThirdSpring,
        open: [0.1, 0.6, 0],
      },
      {
        id: "anti-roll-bar",
        build: buildIndycarRearAntiRollBar,
        open: [0.3, 0.15, 0],
      },
      {
        id: "weight-jacker",
        build: buildIndycarWeightJacker,
        open: [0.22, 0.3, 0],
      },
      {
        id: "uprights-and-hubs",
        build: buildIndycarRearUprights,
        open: [0, 0, 0],
        spread: 0.25,
      },
    ],
  },
  {
    id: "indycar/engine",
    explode: [-0.4, 1.55, 0],
    components: [
      { id: "block", build: buildIndycarEngineBlock, open: [0, 0.1, 0] },
      {
        id: "turbochargers",
        build: buildIndycarTurbochargers,
        open: [-0.2, 0.05, 0],
        spread: 0.12,
      },
      {
        id: "exhausts",
        build: buildIndycarExhausts,
        open: [-0.1, -0.05, 0],
        spread: 0.25,
      },
      { id: "clutch", build: buildIndycarClutch, open: [-0.2, 0, 0] },
    ],
  },
  {
    id: "indycar/hybrid-system",
    explode: [-0.95, 1.55, 0],
    components: [
      {
        id: "motor-generator",
        build: buildIndycarMotorGenerator,
        open: [0.25, 0, 0],
      },
      {
        id: "energy-store",
        build: buildIndycarEnergyStore,
        open: [0.25, 0.15, 0],
      },
      { id: "bellhousing", build: buildIndycarBellhousing, open: [-0.1, 0, 0] },
    ],
  },
  {
    id: "indycar/gearbox",
    explode: [-1.4, 1.55, 0],
    components: [
      { id: "case", build: buildIndycarGearboxCase, open: [0, 0, 0] },
      { id: "gears", build: buildIndycarGears, open: [0.1, 0.32, 0] },
      {
        id: "differential",
        build: buildIndycarDifferential,
        open: [-0.05, 0.3, 0],
      },
      {
        id: "driveshafts",
        build: buildIndycarDriveshafts,
        open: [0, 0, 0],
        spread: 0.12,
      },
    ],
  },
  {
    id: "indycar/cooling",
    explode: [0.1, 0.35, 0],
    spread: 0.35,
    components: [
      { id: "radiators", build: buildIndycarWaterRadiators, open: [0, 0, 0] },
      { id: "oil-cooler", build: buildIndycarOilCooler, open: [-0.2, 0, 0] },
      { id: "screens", build: buildIndycarRadiatorScreens, open: [0.2, 0, 0] },
      {
        id: "blanking-panels",
        build: buildIndycarRadiatorBlanking,
        open: [-0.1, 0, 0],
      },
    ],
  },
  {
    id: "indycar/fuel-system",
    explode: [-0.1, 2, 0],
    components: [
      { id: "fuel-cell", build: buildIndycarFuelCell, open: [0, 0, 0] },
      { id: "collector", build: buildIndycarFuelCollector, open: [0.5, 0, 0] },
      { id: "filler", build: buildIndycarFuelFiller, open: [0, 0.1, -0.15] },
      {
        id: "flow-sensor",
        build: buildIndycarFuelFlowSensor,
        open: [-0.15, 0, 0],
      },
    ],
  },
  {
    id: "indycar/brakes",
    explode: [0, 0, 0],
    spread: 0.35,
    components: [
      {
        id: "discs",
        build: (m) => buildBrakeDiscs(indycarWheels, m),
        open: [0, 0, 0],
      },
      {
        id: "pads",
        build: (m) => buildBrakePads(indycarWheels, m),
        open: [0, 0.2, 0],
      },
      {
        id: "calipers",
        build: (m) => buildCallipers(indycarWheels, m),
        open: [0, 0.32, 0],
      },
      {
        id: "backing-plates",
        build: buildIndycarBackingPlates,
        open: [-0.25, 0, 0],
      },
      {
        id: "master-cylinders",
        build: buildIndycarMasterCylinders,
        open: [0, 0, 0],
      },
      {
        id: "bias-adjuster",
        build: buildIndycarBiasAdjuster,
        open: [0, 0.1, 0],
      },
    ],
  },
  {
    id: "indycar/electronics",
    explode: [0.2, 0.75, -1.7],
    components: [
      { id: "data-logger", build: buildIndycarDataLogger, open: [0, 0.18, 0] },
      { id: "ecu", build: buildIndycarEcu, open: [0, 0.05, 0] },
      { id: "battery", build: buildIndycarBattery, open: [-0.1, 0.1, 0] },
      { id: "sensors", build: buildIndycarSensors, open: [0, 0.05, 0] },
      { id: "looms", build: buildIndycarLooms, open: [0, 0, 0] },
      { id: "transponder", build: buildIndycarTransponder, open: [0.12, 0, 0] },
      {
        id: "marshalling-light",
        build: buildIndycarMarshallingLight,
        open: [0, 0.15, 0],
      },
      { id: "rain-light", build: buildIndycarRainLight, open: [-0.1, 0, 0] },
    ],
  },
];
