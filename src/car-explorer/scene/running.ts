// Wheels (tyres, rims, brake drums) and suspension.
import {
  BoxGeometry,
  CylinderGeometry,
  Group,
  LatheGeometry,
  SplineCurve,
  TorusGeometry,
  Vector2,
  Vector3,
} from "three";
import { strut } from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { assembly, part, sideName, sides } from "./parts.ts";

/** Tyre outer radius: 18-inch wheel, 0.72 m tyre. */
export const TYRE_RADIUS = 0.36;
const RIM_RADIUS = 0.2286;

/** Axle positions and tyre widths. */
export const axles = {
  front: { x: 1.8, z: 0.85, width: 0.305 },
  rear: { x: -1.8, z: 0.81, width: 0.38 },
} as const;

/** Tyre profile for a lathe around y: bead, bulged sidewall, slick tread. */
function tyreProfile(width: number): Vector2[] {
  const h = width / 2;
  const r = RIM_RADIUS;
  const R = TYRE_RADIUS;
  const control = [
    [r + 0.006, -h + 0.016],
    [r + 0.03, -h + 0.002],
    [r + 0.065, -h - 0.006],
    [R - 0.05, -h - 0.004],
    [R - 0.022, -h + 0.012],
    [R - 0.005, -h + 0.045],
    [R, -h + 0.09],
    [R + 0.002, 0],
    [R, h - 0.09],
    [R - 0.005, h - 0.045],
    [R - 0.022, h - 0.012],
    [R - 0.05, h + 0.004],
    [r + 0.065, h + 0.006],
    [r + 0.03, h - 0.002],
    [r + 0.006, h - 0.016],
  ].map(([a = 0, b = 0]) => new Vector2(a, b));
  return new SplineCurve(control).getPoints(90);
}

function rimProfile(width: number): Vector2[] {
  const h = width / 2;
  return [
    [0.2, -h + 0.025],
    [0.232, -h + 0.02],
    [0.236, -h + 0.028],
    [0.226, -h + 0.04],
    [0.214, -h + 0.07],
    [0.212, h - 0.06],
    [0.226, h - 0.035],
    [0.234, h - 0.022],
  ].map(([a = 0, b = 0]) => new Vector2(a, b));
}

function spokes(width: number, m: CarMaterials) {
  const y = -width / 2 + 0.055;
  return Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    const dir = new Vector3(Math.cos(a), 0, Math.sin(a));
    return part(
      `spoke-${i + 1}`,
      strut(
        dir
          .clone()
          .multiplyScalar(0.055)
          .setY(y - 0.012),
        dir
          .clone()
          .multiplyScalar(0.214)
          .setY(y + 0.012),
        0.04,
        0.02
      ),
      m.rim
    );
  });
}

/** One wheel; its "spin" child turns about the axle (world z). */
function buildWheel(
  name: string,
  width: number,
  side: 1 | -1,
  m: CarMaterials
): Group {
  const tyre = part("tyre", new LatheGeometry(tyreProfile(width), 96), m.tyre);
  const rim = part("rim", new LatheGeometry(rimProfile(width), 96), m.rim);
  const hub = part(
    "hub",
    new CylinderGeometry(0.06, 0.07, 0.05, 32).translate(
      0,
      -width / 2 + 0.05,
      0
    ),
    m.rim
  );
  const nut = part(
    "wheel-nut",
    new CylinderGeometry(0.032, 0.032, 0.04, 6).translate(
      0,
      -width / 2 + 0.025,
      0
    ),
    m.metal
  );
  const drum = part(
    "brake-drum",
    new CylinderGeometry(0.195, 0.195, width - 0.11, 48).translate(0, 0.03, 0),
    m.carbonMatte
  );
  const band = part(
    "sidewall-band",
    new TorusGeometry(0.302, 0.004, 8, 120)
      .rotateX(Math.PI / 2)
      .scale(1, 0.4, 1)
      .translate(0, -width / 2 - 0.0058, 0),
    m.marking
  );
  const lip = part(
    "rim-lip",
    new TorusGeometry(0.232, 0.005, 8, 96)
      .rotateX(Math.PI / 2)
      .translate(0, -width / 2 + 0.022, 0),
    m.metal
  );
  const oriented = assembly(
    "oriented",
    tyre,
    band,
    rim,
    lip,
    hub,
    nut,
    drum,
    ...spokes(width, m)
  );
  oriented.rotation.x = (-Math.PI / 2) * side;
  const spin = assembly("spin", oriented);
  return assembly(name, spin);
}

/** All four wheels, positioned on their axles. */
export function buildWheels(m: CarMaterials): Group {
  const wheels = (["front", "rear"] as const).flatMap((axle) =>
    sides.map((side) => {
      const a = axles[axle];
      const wheel = buildWheel(
        `wheel-${axle}-${sideName(side)}`,
        a.width,
        side,
        m
      );
      wheel.position.set(a.x, TYRE_RADIUS, a.z * side);
      return wheel;
    })
  );
  return assembly("wheels", ...wheels);
}

type Link = [string, [number, number, number], [number, number, number]];

const frontLinks: Link[] = [
  ["lower-wishbone-front-leg", [2.08, 0.2, 0.14], [1.8, 0.19, 0.71]],
  ["lower-wishbone-rear-leg", [1.42, 0.2, 0.2], [1.8, 0.19, 0.71]],
  ["upper-wishbone-front-leg", [2.0, 0.44, 0.16], [1.78, 0.52, 0.69]],
  ["upper-wishbone-rear-leg", [1.45, 0.47, 0.21], [1.78, 0.52, 0.69]],
  ["pushrod", [1.8, 0.22, 0.67], [1.6, 0.53, 0.18]],
  ["track-rod", [1.93, 0.3, 0.16], [1.9, 0.31, 0.69]],
];

const rearLinks: Link[] = [
  ["lower-wishbone-front-leg", [-1.4, 0.17, 0.16], [-1.8, 0.17, 0.64]],
  ["lower-wishbone-rear-leg", [-2.05, 0.17, 0.12], [-1.8, 0.17, 0.64]],
  ["upper-wishbone-front-leg", [-1.5, 0.5, 0.14], [-1.8, 0.53, 0.62]],
  ["upper-wishbone-rear-leg", [-2.0, 0.46, 0.1], [-1.8, 0.53, 0.62]],
  ["pullrod", [-1.77, 0.5, 0.6], [-1.6, 0.2, 0.13]],
  ["toe-link", [-2.0, 0.3, 0.11], [-1.98, 0.32, 0.62]],
];

function corner(name: string, links: Link[], side: 1 | -1, m: CarMaterials) {
  const v = ([x, y, z]: [number, number, number]) =>
    new Vector3(x, y, z * side);
  const meshes = links.map(([linkName, a, b]) =>
    part(linkName, strut(v(a), v(b), 0.05, 0.02), m.carbon)
  );
  const [first] = links;
  const hubPoint = first ? v(first[2]) : new Vector3();
  const upright = part(
    "upright",
    new BoxGeometry(0.1, 0.36, 0.05).translate(
      hubPoint.x,
      0.36,
      hubPoint.z + 0.03 * side
    ),
    m.carbonMatte
  );
  return assembly(`${name}-${sideName(side)}`, ...meshes, upright);
}

/** Front pushrod and rear pullrod suspension, both sides. */
export function buildSuspension(m: CarMaterials): Group {
  const front = assembly(
    "front-suspension",
    ...sides.map((s) => corner("front-corner", frontLinks, s, m))
  );
  const rear = assembly(
    "rear-suspension",
    ...sides.map((s) => corner("rear-corner", rearLinks, s, m))
  );
  return assembly("suspension", front, rear);
}
