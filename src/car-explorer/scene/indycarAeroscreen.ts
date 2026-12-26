// The IndyCar Reference Car's aeroscreen: a clear screen wrapped round the
// cockpit on a titanium frame. No dimensions are published for it, so its
// size is judged from photographs, as proportions only.
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  BufferGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  Float32BufferAttribute,
  TubeGeometry,
  Vector3,
  type Mesh,
} from "three";
import { station, stationLoft, strut } from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";

/** One edge of the screen in plan: a squared-off U, open at the back. */
interface Edge {
  /** How far forward its front reaches from its open end. */
  readonly rear: number;
  readonly front: number;
  readonly halfWidth: number;
  /** Heights at the front and at the open end. */
  readonly yFront: number;
  readonly yRear: number;
}

const base: Edge = {
  rear: -0.08,
  front: 0.98,
  halfWidth: 0.305,
  yFront: 0.645,
  yRear: 0.685,
};
const top: Edge = {
  rear: -0.16,
  front: 0.62,
  halfWidth: 0.262,
  yFront: 0.925,
  yRear: 0.955,
};

/** How square the screen's front corners are: 2 is an ellipse. */
const SQUARENESS = 2.7;

/** A point on an edge; `around` runs from -1 (left end) to 1 (right end). */
function onEdge(edge: Edge, around: number): Vector3 {
  const a = (around * Math.PI) / 2;
  const forward = Math.abs(Math.cos(a)) ** (2 / SQUARENESS);
  const across = Math.abs(Math.sin(a)) ** (2 / SQUARENESS) * Math.sign(a);
  return new Vector3(
    edge.rear + (edge.front - edge.rear) * forward,
    edge.yRear + (edge.yFront - edge.yRear) * forward,
    edge.halfWidth * across
  );
}

/** A point on the screen: `up` runs from 0 at its base to 1 at its top. */
function onScreen(around: number, up: number, outwards: number): Vector3 {
  const p = onEdge(base, around).lerp(onEdge(top, around), up);
  const out = new Vector3(p.x - 0.1, 0.25, p.z * 2).normalize();
  // A slight bulge, so the screen catches the light as a curved sheet.
  return p.addScaledVector(out, outwards + 0.012 * Math.sin(Math.PI * up));
}

/** A patch of the screen's surface, as one sheet. */
function sheet(
  around: readonly [number, number],
  up: readonly [number, number],
  outwards: number
): BufferGeometry {
  const columns = 96;
  const rows = 12;
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= columns; i++) {
      const u = i / columns;
      const v = j / rows;
      const p = onScreen(
        around[0] + (around[1] - around[0]) * u,
        up[0] + (up[1] - up[0]) * v,
        outwards
      );
      positions.push(p.x, p.y, p.z);
      uvs.push(u, v);
      if (i === columns || j === rows) continue;
      const a = j * (columns + 1) + i;
      const c = a + columns + 1;
      index.push(a, c, a + 1, a + 1, c, c + 1);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}

/** A clear part casts no shadow, so the cockpit behind it stays lit. */
function clearPart(name: string, geometry: BufferGeometry, m: CarMaterials) {
  const mesh = part(name, geometry, m.clear);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  return mesh;
}

/** The clear polycarbonate screen. */
export function buildAeroscreenScreen(m: CarMaterials): Mesh[] {
  return [clearPart("aeroscreen-screen", sheet([-1, 1], [0, 0.94], 0), m)];
}

function rail(name: string, edge: Edge, radius: number, m: CarMaterials) {
  const points = Array.from({ length: 41 }, (_, i) =>
    onEdge(edge, -1 + i / 20)
  );
  return part(
    name,
    new TubeGeometry(new CatmullRomCurve3(points), 160, radius, 12, false),
    m.rim
  );
}

/**
 * The titanium frame: a rail round the base, a hoop round the top, a slim
 * pillar up the middle, and a post at each side behind the driver.
 */
export function buildAeroscreenFrame(m: CarMaterials): Mesh[] {
  const pillarFoot = onEdge(base, 0).add(new Vector3(-0.035, 0, 0));
  const pillarHead = onEdge(top, 0).add(new Vector3(-0.02, 0, 0));
  const posts = sides.map((side) =>
    part(
      `aeroscreen-post-${sideName(side)}`,
      strut(onEdge(base, side), onEdge(top, side), 0.03, 0.055),
      m.rim
    )
  );
  // The top hoop is a deep band that follows the screen's own surface.
  const band = part("aeroscreen-top-band", sheet([-1, 1], [0.86, 1], 0.004), [
    m.rim,
  ]);
  band.geometry.addGroup(0, Infinity, 0);
  return [
    rail("aeroscreen-base-rail", base, 0.02, m),
    rail("aeroscreen-top-hoop", top, 0.017, m),
    band,
    part(
      "aeroscreen-centre-pillar",
      strut(pillarFoot, pillarHead, 0.02, 0.045),
      m.rim
    ),
    ...posts,
  ];
}

/** The clear film over the front of the screen, pulled off at a stop. */
export function buildAeroscreenTearOffs(m: CarMaterials): Mesh[] {
  return [
    clearPart(
      "aeroscreen-tear-off",
      sheet([-0.62, 0.62], [0.08, 0.84], 0.006),
      m
    ),
  ];
}

/** The inlet at the foot of the screen, and the two tubes in the nose. */
export function buildAeroscreenCoolingInlets(m: CarMaterials): Mesh[] {
  const scoop = stationLoft(
    [
      station(1.16, 0.12, 0.6, 0.662, { nTop: 4 }),
      station(1.08, 0.135, 0.6, 0.668, { nTop: 4 }),
      station(0.9, 0.13, 0.6, 0.65, { nTop: 4 }),
    ],
    1.16,
    0.9,
    { steps: 12, segs: 48, capStart: true, capEnd: true }
  );
  const tubes = sides.map((side) =>
    part(
      `nose-cooling-tube-${sideName(side)}`,
      new CylinderGeometry(0.014, 0.014, 0.05, 24)
        .rotateZ(Math.PI / 2)
        .translate(2.68, 0.196, 0.055 * side),
      m.void
    )
  );
  return [
    part("aeroscreen-cooling-inlet", scoop, [m.carbon, m.void, m.carbon]),
    ...tubes,
  ];
}
