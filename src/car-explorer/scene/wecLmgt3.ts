// The WEC LMGT3 Reference Car (a front-engined GT3 coupé): which Assemblies
// and Components it is built from, and where each moves when the car is
// exploded or an Assembly is opened.
import type { AssemblyModel } from "./referenceCar.ts";
import {
  buildGt3BodyShell,
  buildGt3Engine,
  buildGt3RearWing,
  buildGt3Splitter,
  gt3Wheels,
} from "./gt3Car.ts";
import { buildRims, buildTyres, buildWheelNuts } from "./running.ts";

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
    ],
  },
  {
    id: "wec/lmgt3-aerodynamics",
    explode: [0, 1.55, 0],
    components: [
      { id: "splitter", build: buildGt3Splitter, open: [0.45, -0.04, 0] },
      { id: "rear-wing", build: buildGt3RearWing, open: [-0.35, 0.45, 0] },
    ],
  },
  {
    id: "wec/lmgt3-engine",
    explode: [0, 0.35, -1.6],
    components: [
      { id: "engine-block", build: buildGt3Engine, open: [0, 0, 0] },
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
        build: (m) => buildRims(gt3Wheels, m),
        open: [0, 0, 0],
        spread: 0.15,
      },
      {
        id: "wheel-nuts",
        build: (m) => buildWheelNuts(gt3Wheels, m),
        open: [0, 0, 0],
        spread: 0.45,
      },
    ],
  },
];
