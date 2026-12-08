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
    explode: [0, 1.4, 0],
    components: [
      { id: "panels", build: buildBodyPanels, open: [0, 0, 0] },
      { id: "hood", build: buildHood, open: [0.25, 0.45, 0] },
      { id: "roof", build: buildRoof, open: [0, 0.45, 0] },
    ],
  },
  {
    id: "nascar-cup/rear-spoiler",
    explode: [-0.35, 0.35, 0],
    components: [{ id: "blade", build: buildSpoilerBlade, open: [0, 0, 0] }],
  },
];
