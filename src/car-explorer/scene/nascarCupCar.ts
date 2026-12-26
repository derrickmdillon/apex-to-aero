// The NASCAR Cup Series Reference Car (the Next Gen car, in its short track
// and road course setup): which Assemblies and Components it is built from,
// and where each moves when the car is exploded or an Assembly is opened.
import type { AssemblyModel } from "./referenceCar.ts";
import {
  buildBodyPanels,
  buildCentreSection,
  buildFrontClip,
  buildHood,
  buildRearClip,
  buildRoof,
  buildSpoilerBlade,
} from "./stockCar.ts";
import {
  buildFrontCoilOvers,
  buildFrontControlArms,
  buildRearCoilOvers,
  buildRearControlArms,
  buildSteeringRack,
  buildSteeringWheel,
  buildSteeringShaft,
  stockCarWheels,
} from "./stockCarRunning.ts";
import {
  buildBrakeDiscs,
  buildCallipers,
  buildRims,
  buildTyres,
  buildWheelNuts,
  tenSpokes,
} from "./running.ts";
import {
  buildAPostFlaps,
  buildDriverDisplay,
  buildEcu,
  buildEngineInterfaceUnit,
  buildFrontBumper,
  buildFuelCell,
  buildHoodLouvres,
  buildIncidentDataRecorder,
  buildIntakeAndSpacer,
  buildPropshaft,
  buildRadiator,
  buildRearBumper,
  buildRoofFlaps,
  buildSeat,
  buildShifter,
  buildSplitter,
  buildDiffuser,
  buildTransaxle,
  buildUndertray,
  buildEngineBlock,
  buildWindowNet,
} from "./stockCarSystems.ts";

/**
 * The NASCAR Cup Series Reference Car's Assemblies. To add one, add its
 * content file with its Components, write one builder per Component (meshes
 * in car space) and list it here. `content.test.ts` checks these match the
 * content.
 */
export const nascarCupAssemblyModels: readonly AssemblyModel[] = [
  {
    id: "nascar-cup/chassis",
    explode: [0, 0, 0],
    components: [
      { id: "centre-section", build: buildCentreSection, open: [0, 0, 0] },
      { id: "front-clip", build: buildFrontClip, open: [0.6, 0, 0] },
      { id: "rear-clip", build: buildRearClip, open: [-0.6, 0, 0] },
    ],
  },
  {
    id: "nascar-cup/body",
    explode: [0, 1.3, 0],
    components: [
      { id: "panels", build: buildBodyPanels, open: [0, 0, 0] },
      { id: "hood", build: buildHood, open: [0.25, 0.45, 0] },
      { id: "roof", build: buildRoof, open: [0, 0.35, 0] },
    ],
  },
  {
    id: "nascar-cup/rear-spoiler",
    explode: [0.15, 1.55, 0],
    components: [{ id: "blade", build: buildSpoilerBlade, open: [0, 0, 0] }],
  },
  {
    id: "nascar-cup/underwing",
    explode: [0, 0, 0],
    components: [
      { id: "splitter", build: buildSplitter, open: [0.4, 0, 0] },
      { id: "undertray", build: buildUndertray, open: [0, 0, 0] },
      { id: "diffuser", build: buildDiffuser, open: [-0.4, 0, 0] },
    ],
  },
  {
    id: "nascar-cup/safety-flaps",
    explode: [0, 1.2, 1.6],
    components: [
      { id: "roof-flaps", build: buildRoofFlaps, open: [0, 0.2, 0] },
      {
        id: "a-post-flaps",
        build: buildAPostFlaps,
        open: [0.2, 0, 0],
        spread: 0.15,
      },
    ],
  },
  {
    id: "nascar-cup/bumpers",
    explode: [0, 0.1, 0],
    components: [
      { id: "front-bumper", build: buildFrontBumper, open: [0.45, 0, 0] },
      { id: "rear-bumper", build: buildRearBumper, open: [-0.45, 0, 0] },
    ],
  },
  {
    id: "nascar-cup/safety-cell",
    explode: [-0.3, 0.3, -1.6],
    components: [
      { id: "seat", build: buildSeat, open: [0, 0, 0] },
      { id: "window-net", build: buildWindowNet, open: [0, 0.2, -0.35] },
    ],
  },
  {
    id: "nascar-cup/engine",
    explode: [0.6, 0.55, 0],
    components: [
      { id: "block", build: buildEngineBlock, open: [0, 0, 0] },
      { id: "tapered-spacer", build: buildIntakeAndSpacer, open: [0, 0.3, 0] },
    ],
  },
  {
    id: "nascar-cup/cooling",
    explode: [0.85, 0.5, 0],
    components: [
      { id: "radiator", build: buildRadiator, open: [0.2, 0, 0] },
      { id: "hood-louvres", build: buildHoodLouvres, open: [0, 0.3, 0] },
    ],
  },
  {
    id: "nascar-cup/transaxle",
    explode: [-0.9, 0.35, 0],
    components: [
      { id: "gearbox", build: buildTransaxle, open: [-0.25, 0, 0] },
      { id: "propshaft", build: buildPropshaft, open: [0.2, 0.2, 0] },
    ],
  },
  {
    id: "nascar-cup/front-suspension",
    explode: [0.35, 0.3, 0],
    spread: 0.35,
    components: [
      { id: "control-arms", build: buildFrontControlArms, open: [0, 0, 0] },
      {
        id: "coil-overs",
        build: buildFrontCoilOvers,
        open: [0, 0.2, 0],
        spread: 0.15,
      },
    ],
  },
  {
    id: "nascar-cup/rear-suspension",
    explode: [-0.35, 0.3, 0],
    spread: 0.35,
    components: [
      { id: "control-arms", build: buildRearControlArms, open: [0, 0, 0] },
      {
        id: "coil-overs",
        build: buildRearCoilOvers,
        open: [0, 0.2, 0],
        spread: 0.15,
      },
    ],
  },
  {
    id: "nascar-cup/steering",
    explode: [0.9, 0.15, 0],
    components: [
      {
        id: "steering-wheel",
        build: buildSteeringWheel,
        open: [-0.25, 0.1, 0],
      },
      { id: "steering-shaft", build: buildSteeringShaft, open: [0, 0.1, 0] },
      { id: "rack", build: buildSteeringRack, open: [0.25, 0, 0] },
    ],
  },
  {
    id: "nascar-cup/brakes",
    explode: [0, 0, 0],
    spread: 0.42,
    components: [
      {
        id: "rotors",
        build: (m) => buildBrakeDiscs(stockCarWheels, m),
        open: [0, 0, 0],
        spread: 0.3,
      },
      {
        id: "callipers",
        build: (m) => buildCallipers(stockCarWheels, m),
        open: [0, 0.15, 0],
        spread: 0.3,
      },
    ],
  },
  {
    id: "nascar-cup/wheels-and-tyres",
    explode: [0, 0, 0],
    spread: 0.8,
    components: [
      {
        id: "tyres",
        build: (m) => buildTyres(stockCarWheels, m),
        open: [0, 0, 0],
        spread: 0.35,
      },
      {
        id: "wheels",
        build: (m) => buildRims(stockCarWheels, tenSpokes, m),
        open: [0, 0, 0],
        spread: 0.15,
      },
      {
        id: "lug-nut",
        build: (m) => buildWheelNuts(stockCarWheels, m),
        open: [0, 0, 0],
        spread: 0.45,
      },
    ],
  },
  {
    id: "nascar-cup/fuel-system",
    explode: [-0.8, 0.75, 0],
    components: [{ id: "fuel-cell", build: buildFuelCell, open: [0, 0, 0] }],
  },
  {
    id: "nascar-cup/electronics",
    explode: [0, 0.4, 1.2],
    components: [
      { id: "ecu", build: buildEcu, open: [0, 0, 0.15] },
      {
        id: "engine-interface-unit",
        build: buildEngineInterfaceUnit,
        open: [0.15, 0, 0.15],
      },
      {
        id: "incident-data-recorder",
        build: buildIncidentDataRecorder,
        open: [0, 0, -0.2],
      },
    ],
  },
  {
    id: "nascar-cup/cockpit",
    explode: [0.2, 0.55, -1.0],
    components: [
      { id: "shifter", build: buildShifter, open: [0, 0.15, 0.1] },
      { id: "display", build: buildDriverDisplay, open: [0.15, 0.1, 0] },
    ],
  },
];
