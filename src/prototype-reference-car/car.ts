// PROTOTYPE: assembles the procedural Reference Car from named Assemblies.
import type { Group, Object3D } from "three";
import {
  buildFloor,
  buildDiffuser,
  buildFrontWing,
  buildRearWing,
} from "./aero.ts";
import {
  buildChassis,
  buildEngineCover,
  buildMirrors,
  buildNose,
  buildSidepods,
} from "./body.ts";
import type { CarMaterials } from "./materials.ts";
import { assembly } from "./parts.ts";
import { buildSuspension, buildWheels } from "./running.ts";

/** The built car and the parts that animate. */
export interface ReferenceCar {
  root: Group;
  /** Wheel groups that rotate about the axle (local z). */
  spinners: Object3D[];
}

/**
 * Builds the Reference Car: x forward, y up, z right, metres, sitting on
 * y = 0. Each top-level child is one Assembly.
 */
export function buildReferenceCar(m: CarMaterials): ReferenceCar {
  const wheels = buildWheels(m);
  const root = assembly(
    "reference-car",
    buildChassis(m),
    buildNose(m),
    buildFrontWing(m),
    buildSidepods(m),
    buildEngineCover(m),
    buildFloor(m),
    buildDiffuser(m),
    buildRearWing(m),
    buildSuspension(m),
    wheels,
    buildMirrors(m)
  );
  const spinners: Object3D[] = [];
  wheels.traverse((o) => {
    if (o.name === "spin") spinners.push(o);
  });
  return { root, spinners };
}
