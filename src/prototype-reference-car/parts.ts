// PROTOTYPE: small scene-graph helpers shared by the car's assemblies.
import { Group, Mesh, type BufferGeometry, type Material } from "three";

/** A named mesh that casts and receives shadows. */
export function part(
  name: string,
  geometry: BufferGeometry,
  material: Material | Material[]
): Mesh {
  const mesh = new Mesh(geometry, material);
  mesh.name = name;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** A named group holding the given children. */
export function assembly(name: string, ...children: (Mesh | Group)[]): Group {
  const group = new Group();
  group.name = name;
  if (children.length > 0) group.add(...children);
  return group;
}

/** The two sides of the car: +1 is right (+z), -1 is left. */
export const sides = [1, -1] as const;

/** Names a side for part names. */
export function sideName(side: 1 | -1): string {
  return side > 0 ? "right" : "left";
}
