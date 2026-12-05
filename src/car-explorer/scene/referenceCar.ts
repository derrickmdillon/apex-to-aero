// The F1 Reference Car (ADR-0002): procedural Assemblies keyed by Content
// Catalogue IDs, plus the bodywork not yet modelled as an Assembly.
import {
  Group,
  Mesh,
  MeshStandardMaterial,
  Vector3,
  type Material,
  type Object3D,
} from "three";
import {
  buildDiffuser,
  buildFloor,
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
import { buildPowerUnit } from "./powerUnit.ts";
import { buildSuspension, buildWheels } from "./running.ts";

/** Car-space offset in metres: x forward, y up, z right. */
type Offset = readonly [number, number, number];

/**
 * How one Assembly is drawn: the builder for its meshes and where it moves
 * in the exploded view. `id` is the Assembly's Content Catalogue ID.
 */
export interface AssemblyModel {
  readonly id: string;
  build(materials: CarMaterials): Group;
  /** Where the Assembly moves to when the car is exploded. */
  readonly explode: Offset;
}

/** Where the bodywork that isn't an Assembly yet moves when exploded. */
const CONTEXT_EXPLODE: Offset = [0, 0.45, 0];

/**
 * The F1 Reference Car's Assemblies. To add one (#12), add its content file,
 * move its builder out of `buildContext` and list it here.
 */
export const f1AssemblyModels: readonly AssemblyModel[] = [
  {
    id: "f1/front-wing",
    build: buildFrontWing,
    explode: [0.8, 0.45, 0],
  },
  {
    id: "f1/floor",
    build: (m) => assembly("floor", buildFloor(m), buildDiffuser(m)),
    explode: [0, 0, 0],
  },
  {
    id: "f1/power-unit",
    build: buildPowerUnit,
    explode: [0, 0.45, 1.35],
  },
];

/** Bodywork and running gear not yet split into Assemblies. */
function buildContext(m: CarMaterials): Group {
  return assembly(
    "context",
    buildChassis(m),
    buildNose(m),
    buildSidepods(m),
    buildEngineCover(m),
    buildRearWing(m),
    buildSuspension(m),
    buildWheels(m),
    buildMirrors(m)
  );
}

/** A piece of the car that moves when it explodes. */
export interface Movable {
  readonly group: Group;
  readonly exploded: Vector3;
}

/** An Assembly on the car, with its own materials so it can be highlighted. */
export interface KeyedPart extends Movable {
  /** The Content Catalogue ID; also the group's name. */
  readonly id: string;
  readonly materials: readonly MeshStandardMaterial[];
}

/** The built car. */
export interface ReferenceCar {
  readonly root: Group;
  readonly parts: readonly KeyedPart[];
  readonly context: Movable;
  /** The lime detail shown while nothing is selected (DESIGN.md). */
  readonly accentMarks: readonly Object3D[];
}

function ownMaterials(group: Group): MeshStandardMaterial[] {
  const clones = new Map<Material, MeshStandardMaterial>();
  const own = (material: Material): Material => {
    if (!(material instanceof MeshStandardMaterial)) return material;
    const clone = clones.get(material) ?? material.clone();
    clones.set(material, clone);
    return clone;
  };
  group.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    const material: unknown = o.material;
    if (Array.isArray(material)) {
      o.material = material.filter(isMaterial).map(own);
    } else if (isMaterial(material)) {
      o.material = own(material);
    }
  });
  return [...clones.values()];
}

function isMaterial(value: unknown): value is Material {
  return value !== null && typeof value === "object" && "isMaterial" in value;
}

function usesMaterial(object: Object3D, material: Material): boolean {
  if (!(object instanceof Mesh)) return false;
  const used: unknown = object.material;
  return Array.isArray(used) ? used.includes(material) : used === material;
}

/**
 * Builds a Reference Car from its Assembly models: x forward, y up, z right,
 * metres, sitting on y = 0. Each Assembly is a group named by its ID.
 */
export function buildReferenceCar(
  models: readonly AssemblyModel[],
  m: CarMaterials
): ReferenceCar {
  const parts = models.map((model): KeyedPart => {
    const group = model.build(m);
    group.name = model.id;
    return {
      id: model.id,
      group,
      exploded: new Vector3(...model.explode),
      materials: ownMaterials(group),
    };
  });
  const context: Movable = {
    group: buildContext(m),
    exploded: new Vector3(...CONTEXT_EXPLODE),
  };
  const root = assembly(
    "reference-car",
    context.group,
    ...parts.map((p) => p.group)
  );
  const accentMarks: Object3D[] = [];
  root.traverse((o) => {
    if (usesMaterial(o, m.accent)) accentMarks.push(o);
  });
  return { root, parts, context, accentMarks };
}

/** The ID of the Assembly an object belongs to, or null for other bodywork. */
export function partIdOf(
  car: ReferenceCar,
  object: Object3D | null
): string | null {
  const ids = new Set(car.parts.map((p) => p.id));
  for (let o = object; o !== null; o = o.parent) {
    if (ids.has(o.name)) return o.name;
  }
  return null;
}
