// The IndyCar Reference Car's aeroscreen: a clear screen under a heavy,
// halo-like titanium loop that ties in at the roll hoop. No dimensions are
// published for it, so its size is judged from photographs, as proportions
// only.
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  CatmullRomCurve3,
  CylinderGeometry,
  Vector3,
  type BufferGeometry,
  type Mesh,
} from "three";
import {
  loftRings,
  smoothstep,
  station,
  stationLoft,
  strut,
  surfaceSheet,
  type Point,
  type Ring,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";

/**
 * Half of each edge of the aeroscreen, from the middle of its front round to
 * the roll hoop. The two run in step, so the same place on each is joined by
 * the screen between them.
 */
const topEdge: readonly Point[] = [
  [0.64, 0.918, 0],
  [0.615, 0.92, 0.1],
  [0.52, 0.927, 0.192],
  [0.36, 0.937, 0.238],
  [0.15, 0.946, 0.25],
  [-0.05, 0.945, 0.232],
  [-0.2, 0.924, 0.17],
  [-0.34, 0.885, 0.095],
];
const baseEdge: readonly Point[] = [
  [0.99, 0.643, 0],
  [0.96, 0.645, 0.105],
  [0.85, 0.656, 0.2],
  [0.66, 0.667, 0.262],
  [0.4, 0.68, 0.302],
  [0.1, 0.692, 0.318],
  [-0.14, 0.692, 0.312],
  [-0.38, 0.62, 0.21],
];

/** A whole edge, from its left end round the front to its right end. */
function wholeEdge(half: readonly Point[]): CatmullRomCurve3 {
  const right = half.map(([x, y, z]) => new Vector3(x, y, z));
  const left = half.slice(1).map(([x, y, z]) => new Vector3(x, y, -z));
  return new CatmullRomCurve3([...left.reverse(), ...right]);
}

const top = wholeEdge(topEdge);
const base = wholeEdge(baseEdge);

/** How far round each side the clear screen reaches, from 0 to 1. */
const CLEAR = 0.6;

/** A point on an edge; `around` runs from -1 (left end) to 1 (right end). */
const onEdge = (edge: CatmullRomCurve3, around: number) =>
  edge.getPoint((around + 1) / 2);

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
  return surfaceSheet(72, 12, (u, v) =>
    onScreen(
      around[0] + (around[1] - around[0]) * u,
      up[0] + (up[1] - up[0]) * v,
      outwards
    )
  );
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
  return [clearPart("aeroscreen-screen", sheet([-CLEAR, CLEAR], [0, 1], 0), m)];
}

/**
 * A flattened bar swept along an edge. `reach` is how wide it is at each
 * place round the edge, laid flat towards the cockpit.
 */
function bar(
  name: string,
  edge: CatmullRomCurve3,
  reach: (around: number) => number,
  height: number,
  m: CarMaterials
): Mesh {
  const rings = Array.from({ length: 97 }, (_, i): Ring => {
    const around = -1 + i / 48;
    const centre = onEdge(edge, around);
    const along = edge.getTangent((around + 1) / 2);
    const inwards = new Vector3(along.z, 0, -along.x).normalize();
    if (inwards.dot(new Vector3(0.1 - centre.x, 0, -centre.z)) < 0)
      inwards.negate();
    const up = new Vector3().crossVectors(along, inwards).normalize();
    // Both ends taper away into the bodywork.
    const taper = 1 - 0.85 * smoothstep(0.86, 1, Math.abs(around));
    const half = (reach(around) / 2) * taper;
    centre.addScaledVector(inwards, half - 0.012);
    return {
      points: Array.from({ length: 24 }, (__, k) => {
        const a = (k / 24) * Math.PI * 2;
        const square = (v: number) => Math.sign(v) * Math.abs(v) ** 0.7;
        return centre
          .clone()
          .addScaledVector(inwards, half * square(Math.cos(a)))
          .addScaledVector(up, (height / 2) * taper * square(Math.sin(a)));
      }),
    };
  });
  return part(name, loftRings(rings, { start: true, end: true }), m.rim);
}

/**
 * The titanium frame: a heavy loop round the top that runs back into the
 * roll hoop, a rail round the base, a slim pillar up the middle, solid sides
 * behind the clear screen that join the loop to the chassis, and a flange that
 * closes the gap between the rail and the chassis below it.
 */
export function buildAeroscreenFrame(m: CarMaterials): Mesh[] {
  const pillarFoot = onEdge(base, 0).add(new Vector3(-0.035, 0, 0));
  const pillarHead = onEdge(top, 0).add(new Vector3(-0.03, 0, 0));
  const cheeks = sides.map((side) =>
    part(
      `aeroscreen-side-${sideName(side)}`,
      sheet(side > 0 ? [CLEAR, 1] : [-1, -CLEAR], [0, 1], 0.001),
      m.paintDoubleSided
    )
  );
  // Down from the rail and slightly inwards, until it is inside the chassis.
  const flange = surfaceSheet(96, 4, (u, v) => {
    const p = onEdge(base, 2 * u - 1);
    const inwards = new Vector3(0.1 - p.x, 0, -p.z).normalize();
    return p
      .addScaledVector(inwards, 0.004 + 0.016 * v)
      .add(new Vector3(0, -0.12 * v, 0));
  });
  return [
    part("aeroscreen-lower-flange", flange, m.paintDoubleSided),
    bar(
      "aeroscreen-loop",
      top,
      (around) => 0.11 - 0.035 * smoothstep(0.1, 0.6, Math.abs(around)),
      0.05,
      m
    ),
    bar("aeroscreen-base-rail", base, () => 0.03, 0.026, m),
    part(
      "aeroscreen-centre-pillar",
      strut(pillarFoot, pillarHead, 0.02, 0.045),
      m.rim
    ),
    ...cheeks,
  ];
}

/** The clear film over the front of the screen, pulled off at a stop. */
export function buildAeroscreenTearOffs(m: CarMaterials): Mesh[] {
  return [
    clearPart(
      "aeroscreen-tear-off",
      sheet([-0.45, 0.45], [0.08, 0.88], 0.006),
      m
    ),
  ];
}

/**
 * The inlet at the foot of the screen, a low cowl that rises out of the
 * chassis top with a slot at its front, and the two tubes in the nose.
 */
export function buildAeroscreenCoolingInlets(m: CarMaterials): Mesh[] {
  const cowl = stationLoft(
    [
      station(1.2, 0.16, 0.53, 0.632, { nTop: 2.6 }),
      station(1.1, 0.19, 0.51, 0.65, { nTop: 2.6 }),
      station(0.9, 0.23, 0.5, 0.657, { nTop: 3 }),
    ],
    1.2,
    0.9,
    { steps: 16, segs: 72, capStart: true, capEnd: true }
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
    part("aeroscreen-cooling-inlet", cowl, [m.paint, m.void, m.paint]),
    ...tubes,
  ];
}
