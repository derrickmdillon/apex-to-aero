// A Reference Car (ADR-0002) built from procedural Assemblies made of
// Components, keyed by Content Catalogue IDs.
import {
  Box3,
  Group,
  Mesh,
  MeshStandardMaterial,
  Vector3,
  type Material,
  type Object3D,
} from "three";
import type { CarMaterials } from "./materials.ts";
import { assembly } from "./parts.ts";

/** Car-space offset in metres: x forward, y up, z right. */
export type Offset = readonly [number, number, number];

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
  /**
   * How far, in metres, its left and right halves move apart sideways when
   * its Assembly is opened, on top of `open`. Leave it out for none.
   */
  readonly spread?: number;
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
  /**
   * How far, in metres, its left and right halves move apart sideways when
   * the car is exploded, on top of `explode`, so wheels and suspension
   * corners fan out. Leave it out for none.
   */
  readonly spread?: number;
  /**
   * Set while the Assembly is drawn but its content isn't written yet, so a
   * car can have its full shape first. It moves and fades with the car, but
   * can't be picked, and the content check doesn't expect its content.
   * Delete this line when its content file lands: the check fails until then.
   */
  readonly awaitingContent?: true;
}

/** The Content Catalogue ID of one of an Assembly model's Components. */
export function componentId(model: AssemblyModel, component: ComponentModel) {
  return `${model.id}/${component.id}`;
}

/** A piece of the car that moves, with its own materials so it can be tinted. */
export interface Movable {
  readonly group: Group;
  /** Where it moves to: exploded for an Assembly, opened for a Component. */
  readonly moved: Vector3;
  readonly materials: readonly MeshStandardMaterial[];
}

/** The meshes of one side of a Component, which spread sideways together. */
export interface SideGroup {
  readonly group: Group;
  /** +1 for the right (+z), -1 for the left. */
  readonly side: 1 | -1;
}

/** A Component on the car. */
export interface KeyedComponent extends Movable {
  /** The Content Catalogue ID; also the group's name. */
  readonly id: string;
  /** Sideways spread when its Assembly is opened, in metres. */
  readonly spread: number;
  /** Its left and right halves, when it or its Assembly spreads. */
  readonly sides: readonly SideGroup[];
}

/** An Assembly on the car, made of its Components. */
export interface KeyedPart extends Movable {
  /** The Content Catalogue ID; also the group's name. */
  readonly id: string;
  /** Sideways spread when the car is exploded, in metres. */
  readonly spread: number;
  readonly components: readonly KeyedComponent[];
  /** Whether a Learner can pick it: not while it waits for its content. */
  readonly explorable: boolean;
}

/** The built car. */
export interface ReferenceCar {
  readonly root: Group;
  readonly parts: readonly KeyedPart[];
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

/** Which side of the car an object's centre lies on, or 0 on the centre line. */
function sideOf(object: Object3D): 1 | -1 | 0 {
  object.updateMatrixWorld(true);
  const z = new Box3().setFromObject(object).getCenter(new Vector3()).z;
  if (z > 0.03) return 1;
  if (z < -0.03) return -1;
  return 0;
}

/**
 * Groups a Component's meshes into a group per side, so the sides can move
 * apart; meshes on the centre line stay directly in the Component's group.
 */
function splitSides(
  id: string,
  pieces: readonly (Mesh | Group)[]
): { group: Group; sides: SideGroup[] } {
  const centre = pieces.filter((p) => sideOf(p) === 0);
  const sides = ([1, -1] as const)
    .map((side): SideGroup => {
      const onSide = pieces.filter((p) => sideOf(p) === side);
      return {
        group: assembly(side > 0 ? "right" : "left", ...onSide),
        side,
      };
    })
    .filter((s) => s.group.children.length > 0);
  return {
    group: assembly(id, ...centre, ...sides.map((s) => s.group)),
    sides,
  };
}

/** Builds an Assembly; `owned` gives each Component its own materials. */
function buildPart(
  model: AssemblyModel,
  m: CarMaterials,
  owned: (group: Group) => MeshStandardMaterial[]
): KeyedPart {
  const partSpread = model.spread ?? 0;
  const components = model.components.map((component): KeyedComponent => {
    const id = componentId(model, component);
    const spread = component.spread ?? 0;
    const pieces = component.build(m);
    const { group, sides } =
      spread > 0 || partSpread > 0
        ? splitSides(id, pieces)
        : { group: assembly(id, ...pieces), sides: [] };
    return {
      id,
      group,
      moved: new Vector3(...component.open),
      materials: owned(group),
      spread,
      sides,
    };
  });
  return {
    id: model.id,
    group: assembly(model.id, ...components.map((c) => c.group)),
    moved: new Vector3(...model.explode),
    materials: components.flatMap((c) => c.materials),
    spread: partSpread,
    components,
    explorable: model.awaitingContent !== true,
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
  const root = assembly("reference-car", ...parts.map((p) => p.group));
  return { root, parts, accentMarks };
}

/**
 * The ID of the part an object belongs to, or null for anything else: the
 * Component if its Assembly is open, otherwise the Assembly. An Assembly
 * still waiting for its content has nothing to open, so it gives null.
 */
export function partIdOf(
  car: ReferenceCar,
  object: Object3D | null,
  openAssembly: string | null
): string | null {
  const open = car.parts.find((p) => p.id === openAssembly);
  const ids = new Set([
    ...car.parts.filter((p) => p.explorable).map((p) => p.id),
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
