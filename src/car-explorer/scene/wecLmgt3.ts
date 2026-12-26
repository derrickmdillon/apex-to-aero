// The WEC LMGT3 Reference Car (a front-engined GT3 coupé): which Assemblies
// and Components it is built from, and where each moves when the car is
// exploded or an Assembly is opened.
import type { AssemblyModel } from "./referenceCar.ts";
import {
  buildGt3BodyShell,
  buildGt3Diffuser,
  buildGt3Engine,
  buildGt3LiftingPoints,
  buildGt3Mirrors,
  buildGt3RearWing,
  buildGt3Splitter,
  gt3Wheels,
} from "./gt3Car.ts";
import {
  buildGt3Abs,
  buildGt3AirConditioning,
  buildGt3AirJacks,
  buildGt3BallastBox,
  buildGt3DataLogger,
  buildGt3DisplayPanels,
  buildGt3Driveshafts,
  buildGt3Exhaust,
  buildGt3FrontSuspension,
  buildGt3FuelFlowMeter,
  buildGt3FuelTank,
  buildGt3Gearbox,
  buildGt3Propshaft,
  buildGt3RearSuspension,
  buildGt3RefuellingCouplings,
  buildGt3Steering,
  buildGt3TractionControl,
} from "./gt3Systems.ts";
import {
  buildBrakeDiscs,
  buildBrakeDucts,
  buildCallipers,
  buildRims,
  buildTyres,
  buildWheelNuts,
  tenSpokes,
} from "./running.ts";

/**
 * The WEC LMGT3 car's Assemblies. To add one, add its content file with its
 * Components, write one builder per Component (meshes in car space) and
 * list it here. `content.test.ts` checks these match the content.
 */
export const wecLmgt3AssemblyModels: readonly AssemblyModel[] = [
  {
    id: "wec/lmgt3-body-and-chassis",
    explode: [0, 1.3, 0],
    components: [
      { id: "body-shell", build: buildGt3BodyShell, open: [0, 0, 0] },
      {
        id: "mirrors",
        build: buildGt3Mirrors,
        open: [0.2, 0.15, 0],
        spread: 0.3,
      },
      {
        id: "lifting-points",
        build: buildGt3LiftingPoints,
        open: [0, -0.1, 0],
        spread: 0.3,
      },
    ],
  },
  {
    id: "wec/lmgt3-aerodynamics",
    explode: [0, 1.55, 0],
    components: [
      { id: "splitter", build: buildGt3Splitter, open: [0.45, -0.04, 0] },
      { id: "diffuser", build: buildGt3Diffuser, open: [-0.45, -0.1, 0] },
      { id: "rear-wing", build: buildGt3RearWing, open: [-0.35, 0.45, 0] },
    ],
  },
  {
    id: "wec/lmgt3-engine",
    explode: [0, 0.35, -1.6],
    components: [
      { id: "engine-block", build: buildGt3Engine, open: [0, 0.2, 0] },
      { id: "exhaust", build: buildGt3Exhaust, open: [0, -0.2, 0] },
    ],
  },
  {
    id: "wec/lmgt3-transmission",
    explode: [-0.3, 0.35, 1.6],
    components: [
      { id: "gearbox", build: buildGt3Gearbox, open: [-0.3, 0.15, 0] },
      { id: "propshaft", build: buildGt3Propshaft, open: [0.2, 0, 0] },
      {
        id: "driveshafts",
        build: buildGt3Driveshafts,
        open: [0, -0.1, 0],
        spread: 0.25,
      },
    ],
  },
  {
    id: "wec/lmgt3-driver-aids",
    explode: [0.9, 1.1, 1.2],
    components: [
      { id: "abs", build: buildGt3Abs, open: [0.2, 0.15, 0] },
      {
        id: "traction-control",
        build: buildGt3TractionControl,
        open: [-0.2, 0.2, 0],
      },
    ],
  },
  {
    id: "wec/lmgt3-brakes",
    explode: [0, 0, 0],
    spread: 0.45,
    components: [
      {
        id: "discs",
        build: (m) => buildBrakeDiscs(gt3Wheels, m),
        open: [0, 0, 0],
        spread: 0.25,
      },
      {
        id: "callipers",
        build: (m) => buildCallipers(gt3Wheels, m),
        open: [0, 0.1, 0],
        spread: 0.35,
      },
      {
        id: "brake-ducts",
        build: (m) => buildBrakeDucts(gt3Wheels, m),
        open: [0, 0, 0],
        spread: 0.1,
      },
    ],
  },
  {
    id: "wec/lmgt3-suspension",
    explode: [0, -0.3, 0],
    spread: 0.3,
    components: [
      {
        id: "front-suspension",
        build: buildGt3FrontSuspension,
        open: [0.3, 0, 0],
      },
      {
        id: "rear-suspension",
        build: buildGt3RearSuspension,
        open: [-0.3, 0, 0],
      },
      { id: "steering", build: buildGt3Steering, open: [0, 0.25, 0] },
    ],
  },
  {
    id: "wec/lmgt3-wheels-and-tyres",
    explode: [0, 0, 0],
    spread: 0.8,
    components: [
      {
        id: "tyres",
        build: (m) => buildTyres(gt3Wheels, m),
        open: [0, 0, 0],
        spread: 0.35,
      },
      {
        id: "wheels",
        build: (m) => buildRims(gt3Wheels, tenSpokes, m),
        open: [0, 0, 0],
        spread: 0.15,
      },
      {
        id: "wheel-nuts",
        build: (m) => buildWheelNuts(gt3Wheels, m),
        open: [0, 0, 0],
        spread: 0.45,
      },
      { id: "air-jacks", build: buildGt3AirJacks, open: [0, -0.25, 0] },
    ],
  },
  {
    id: "wec/lmgt3-fuel-and-energy",
    explode: [-0.6, 0.9, -1.3],
    components: [
      { id: "fuel-tank", build: buildGt3FuelTank, open: [0, 0, 0] },
      {
        id: "refuelling-couplings",
        build: buildGt3RefuellingCouplings,
        open: [0, 0.15, 0],
        spread: 0.25,
      },
      {
        id: "fuel-flow-meter",
        build: buildGt3FuelFlowMeter,
        open: [0.25, 0, 0],
      },
    ],
  },
  {
    id: "wec/lmgt3-cockpit",
    explode: [0, 2.1, 0],
    components: [
      { id: "ballast-box", build: buildGt3BallastBox, open: [-0.2, 0, 0.2] },
      { id: "data-logger", build: buildGt3DataLogger, open: [0.2, 0.15, 0.2] },
      {
        id: "display-panels",
        build: buildGt3DisplayPanels,
        open: [0, 0, 0],
        spread: 0.3,
      },
      {
        id: "air-conditioning",
        build: buildGt3AirConditioning,
        open: [0.2, 0.1, -0.15],
      },
    ],
  },
];
