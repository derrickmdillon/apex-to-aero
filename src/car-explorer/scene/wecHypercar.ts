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
import { buildRims, buildTyres, buildWheelNuts } from "./running.ts";

/**
 * The WEC Hypercar's Assemblies. To add one, add its content file with its
 * Components, write one builder per Component (meshes in car space) and
 * list it here. `content.test.ts` checks these match the content.
 */
export const wecHypercarAssemblyModels: readonly AssemblyModel[] = [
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
        build: (m) => buildRims(prototypeWheels, m),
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
];
