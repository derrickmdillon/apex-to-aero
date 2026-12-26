// Named meshes in the plain shapes the cars' hidden systems are made of.
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  CylinderGeometry,
  Quaternion,
  TorusGeometry,
  Vector3,
  type Material,
  type Mesh,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Point } from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part } from "./parts.ts";

/** A point in car space. */
export const at = (x: number, y: number, z: number) => new Vector3(x, y, z);

/** A rounded box of the given size, centred at `centre`, turned by `tilt` radians about z. */
export function box(
  name: string,
  size: Point,
  centre: Point,
  material: Material,
  tilt = 0
): Mesh {
  const radius = Math.min(0.01, ...size.map((s) => s / 3));
  const geometry = new RoundedBoxGeometry(...size, 2, radius);
  geometry.rotateZ(tilt);
  geometry.translate(...centre);
  return part(name, geometry, material);
}

/** A cylinder of `radius` along the line from a to b. */
export function rod(
  name: string,
  a: Vector3,
  b: Vector3,
  radius: number,
  material: Material
): Mesh {
  const axis = new Vector3().subVectors(b, a);
  const geometry = new CylinderGeometry(radius, radius, axis.length(), 24);
  geometry.applyQuaternion(
    new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), axis.normalize())
  );
  const mid = a.clone().lerp(b, 0.5);
  geometry.translate(mid.x, mid.y, mid.z);
  return part(name, geometry, material);
}

/** How a coil spring is wound: its radius, its wire's and its turns. */
export interface Winding {
  readonly radius: number;
  readonly wire: number;
  readonly turns: number;
}

/** A coil spring wound along the line from a to b. */
export function coil(
  name: string,
  a: Vector3,
  b: Vector3,
  { radius, wire, turns }: Winding,
  m: CarMaterials
): Mesh[] {
  const axis = new Vector3().subVectors(b, a);
  const turn = new Quaternion().setFromUnitVectors(
    new Vector3(0, 0, 1),
    axis.clone().normalize()
  );
  return Array.from({ length: turns }, (_, i) => {
    const centre = a.clone().addScaledVector(axis, (i + 0.5) / turns);
    const ring = new TorusGeometry(radius, wire, 6, 24);
    ring.applyQuaternion(turn);
    ring.translate(centre.x, centre.y, centre.z);
    return part(`${name}-coil-${i + 1}`, ring, m.rim);
  });
}
