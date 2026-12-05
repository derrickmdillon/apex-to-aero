// The F1 Reference Car (ADR-0002): procedural Assemblies made of Components,
// keyed by Content Catalogue IDs, plus the bodywork not yet an Assembly.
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
  buildFloorBody,
  buildFloorFences,
  buildFrontWingEndplates,
  buildFrontWingFlaps,
  buildFrontWingMainPlane,
  buildPlank,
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
import {
  buildEngine,
  buildExhaust,
  buildMguK,
  buildTurbocharger,
} from "./powerUnit.ts";
import { buildSuspension, buildWheels } from "./running.ts";

/** Car-space offset in metres: x forward, y up, z right. */
type Offset = readonly [number, number, number];

/**
 * How one Component is drawn: the builder for its meshes, in car space, and
 * where it moves, relative to its Assembly, when the Assembly is opened.
 */
export interface ComponentModel {
  /** The Component's `id` in its Assembly's content file, such as `plank`. */
  readonly id: string;
  build(materials: CarMaterials): readonly (Mesh | Group)[];
  /** Where the Component moves when its Assembly is opened. */
  readonly open: Offset;
}

/**
 * How one Assembly is drawn: its Components, and where it moves in the
 * exploded view. `id` is the Assembly's Content Catalogue ID. Every mesh of
 * an Assembly belongs to one of its Components.
 */
export interface AssemblyModel {
  readonly id: string;
  readonly components: readonly ComponentModel[];
  /** Where the Assembly moves to when the car is exploded. */
  readonly explode: Offset;
}

/** Where the bodywork that isn't an Assembly yet moves when exploded. */
const CONTEXT_EXPLODE: Offset = [0, 0.45, 0];

/**
 * The F1 Reference Car's Assemblies. To add one (#12), add its content file
 * with its Components, move its builders out of `buildContext`, split them
 * into one builder per Component and list it here. `content.test.ts`
 * checks these match the content.
 */
export const f1AssemblyModels: readonly AssemblyModel[] = [
  {
    id: "f1/front-wing",
    explode: [0.8, 0.45, 0],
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
    id: "f1/power-unit",
    explode: [0, 0.45, 1.35],
    components: [
      { id: "ice", build: buildEngine, open: [0, 0, 0] },
      { id: "turbocharger", build: buildTurbocharger, open: [-0.35, 0.3, 0] },
      { id: "mgu-k", build: buildMguK, open: [0.15, -0.05, -0.4] },
      { id: "exhaust", build: buildExhaust, open: [-0.1, 0.45, 0] },
    ],
  },
];

/** The Content Catalogue ID of one of an Assembly model's Components. */
export function componentId(model: AssemblyModel, component: ComponentModel) {
  return `${model.id}/${component.id}`;
}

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

/** A piece of the car that moves, with its own materials so it can be tinted. */
export interface Movable {
  readonly group: Group;
  /** Where it moves to: exploded for an Assembly, opened for a Component. */
  readonly moved: Vector3;
  readonly materials: readonly MeshStandardMaterial[];
}

/** A Component on the car. */
export interface KeyedComponent extends Movable {
  /** The Content Catalogue ID; also the group's name. */
  readonly id: string;
}

/** An Assembly on the car, made of its Components. */
export interface KeyedPart extends Movable {
  /** The Content Catalogue ID; also the group's name. */
  readonly id: string;
  readonly components: readonly KeyedComponent[];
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

/** Builds an Assembly; `owned` gives each Component its own materials. */
function buildPart(
  model: AssemblyModel,
  m: CarMaterials,
  owned: (group: Group) => MeshStandardMaterial[]
): KeyedPart {
  const components = model.components.map((component): KeyedComponent => {
    const id = componentId(model, component);
    const group = assembly(id, ...component.build(m));
    return {
      id,
      group,
      moved: new Vector3(...component.open),
      materials: owned(group),
    };
  });
  return {
    id: model.id,
    group: assembly(model.id, ...components.map((c) => c.group)),
    moved: new Vector3(...model.explode),
    materials: components.flatMap((c) => c.materials),
    components,
  };
}

/**
 * Builds a Reference Car from its Assembly models: x forward, y up, z right,
 * metres, sitting on y = 0. Each Assembly is a group named by its ID, holding
 * a group per Component named by the Component's ID.
 */
export function buildReferenceCar(
  models: readonly AssemblyModel[],
  m: CarMaterials
): ReferenceCar {
  // Find the accent marks before each piece gets its own copy of the materials.
  const accentMarks: Object3D[] = [];
  const owned = (group: Group) => {
    group.traverse((o) => {
      if (usesMaterial(o, m.accent)) accentMarks.push(o);
    });
    return ownMaterials(group);
  };
  const parts = models.map((model) => buildPart(model, m, owned));
  const contextGroup = buildContext(m);
  const context: Movable = {
    group: contextGroup,
    moved: new Vector3(...CONTEXT_EXPLODE),
    materials: owned(contextGroup),
  };
  const root = assembly(
    "reference-car",
    context.group,
    ...parts.map((p) => p.group)
  );
  return { root, parts, context, accentMarks };
}

/**
 * The ID of the part an object belongs to, or null for other bodywork: the
 * Component if its Assembly is open, otherwise the Assembly.
 */
export function partIdOf(
  car: ReferenceCar,
  object: Object3D | null,
  openAssembly: string | null
): string | null {
  const open = car.parts.find((p) => p.id === openAssembly);
  const ids = new Set([
    ...car.parts.map((p) => p.id),
    ...(open?.components.map((c) => c.id) ?? []),
  ]);
  for (let o = object; o !== null; o = o.parent) {
    if (ids.has(o.name)) return o.name;
  }
  return null;
}

const noRaycast = () => {};

/**
 * Makes a piece of the car pickable or not. A faded piece lets the pointer
 * through to the open Assembly behind it.
 */
export function setPickable(group: Group, pickable: boolean) {
  group.traverse((o) => {
    if (!(o instanceof Mesh)) return;
    // Removing the override restores the Mesh's own raycast.
    if (pickable) Reflect.deleteProperty(o, "raycast");
    else o.raycast = noRaycast;
  });
}
