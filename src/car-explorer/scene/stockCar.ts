// The NASCAR Cup Series Reference Car's chassis, body and rear spoiler: a
// generic, symmetric, unbranded stock car (ADR-0001, ADR-0002).
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  BoxGeometry,
  CylinderGeometry,
  Quaternion,
  Vector3,
  type Mesh,
} from "three";
import {
  sectionAlong,
  station,
  stationLoft,
  strut,
  type Station,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";

const SEGS = 96;

/** Where the axles sit along the car (a wheelbase of about 2.8 m). */
const AXLES = [1.4, -1.4] as const;

/** The lower body, nose to tail: boxy sections with rounded edges. */
const lowerBody: Station[] = [
  station(2.5, 0.82, 0.14, 0.52, { nTop: 3, nBottom: 3 }),
  station(2.42, 0.94, 0.11, 0.64, { nTop: 5, nBottom: 6 }),
  station(2.1, 0.99, 0.1, 0.71, { nTop: 8, nBottom: 8 }),
  station(0.7, 1.0, 0.1, 0.79, { nTop: 9, nBottom: 9 }),
  station(-1.4, 1.0, 0.1, 0.86, { nTop: 9, nBottom: 9 }),
  station(-2.3, 0.98, 0.12, 0.88, { nTop: 8, nBottom: 8 }),
  station(-2.45, 0.92, 0.17, 0.87, { nTop: 5, nBottom: 5 }),
];

/** The glasshouse: windscreen, side windows and rear window. */
const greenhouse: Station[] = [
  station(0.72, 0.84, 0.77, 0.8, { nTop: 6, nBottom: 8 }),
  station(0.1, 0.76, 0.78, 1.2, { nTop: 4, nBottom: 8, mid: 0.82 }),
  station(-0.55, 0.74, 0.79, 1.25, { nTop: 4, nBottom: 8, mid: 0.83 }),
  station(-1.05, 0.77, 0.82, 1.06, { nTop: 4, nBottom: 8, mid: 0.85 }),
  station(-1.55, 0.86, 0.85, 0.88, { nTop: 6, nBottom: 8 }),
];

const beltLine = sectionAlong(lowerBody);
const glassAt = sectionAlong(greenhouse);

function loft(stations: Station[], from: number, to: number, caps: boolean) {
  return stationLoft(stations, from, to, {
    steps: Math.ceil(Math.abs(to - from) * 32),
    segs: SEGS,
    capStart: caps,
    capEnd: caps,
  });
}

/** A length of rectangular steel tube from a to b. */
function tube(name: string, a: Vector3, b: Vector3, m: CarMaterials): Mesh {
  const along = new Vector3().subVectors(b, a);
  const geometry = new BoxGeometry(along.length(), 0.04, 0.04);
  geometry.applyQuaternion(
    new Quaternion().setFromUnitVectors(
      new Vector3(1, 0, 0),
      along.clone().normalize()
    )
  );
  const centre = new Vector3().addVectors(a, b).multiplyScalar(0.5);
  geometry.translate(centre.x, centre.y, centre.z);
  return part(name, geometry, m.metal);
}

const at = (x: number, y: number, z: number) => new Vector3(x, y, z);

/**
 * A box frame between two stations: a lower and upper rail on each side,
 * joined by cross members and uprights at each end.
 */
function frame(
  name: string,
  ends: readonly [number, number],
  halfWidth: number,
  heights: readonly [number, number],
  m: CarMaterials
): Mesh[] {
  const [front, back] = ends;
  const [low, high] = heights;
  const rails = sides.flatMap((side) => {
    const z = halfWidth * side;
    const s = sideName(side);
    return [
      tube(`${name}-lower-rail-${s}`, at(front, low, z), at(back, low, z), m),
      tube(`${name}-upper-rail-${s}`, at(front, high, z), at(back, high, z), m),
      tube(`${name}-front-post-${s}`, at(front, low, z), at(front, high, z), m),
      tube(`${name}-back-post-${s}`, at(back, low, z), at(back, high, z), m),
      tube(`${name}-brace-${s}`, at(front, high, z), at(back, low, z), m),
    ];
  });
  const crossMembers = [front, back].flatMap((x, i) =>
    [low, high].map((y, j) =>
      tube(
        `${name}-cross-${i}-${j}`,
        at(x, y, -halfWidth),
        at(x, y, halfWidth),
        m
      )
    )
  );
  return [...rails, ...crossMembers];
}

/** The front clip: the frame ahead of the driver. */
export function buildFrontClip(m: CarMaterials): Mesh[] {
  return frame("front-clip", [2.25, 0.95], 0.38, [0.2, 0.55], m);
}

/** The rear clip: the frame behind the driver. */
export function buildRearClip(m: CarMaterials): Mesh[] {
  return frame("rear-clip", [-0.95, -2.2], 0.45, [0.2, 0.6], m);
}

/** The centre section: the roll cage and door bars around the driver. */
export function buildCentreSection(m: CarMaterials): Mesh[] {
  const hw = 0.72;
  const floor = 0.18;
  const roof = 1.12;
  const cage = sides.flatMap((side) => {
    const z = hw * side;
    const top = 0.66 * side;
    const s = sideName(side);
    return [
      tube(`sill-${s}`, at(0.95, floor, z), at(-0.95, floor, z), m),
      tube(`door-bar-low-${s}`, at(0.8, 0.38, z), at(-0.8, 0.38, z), m),
      tube(`door-bar-high-${s}`, at(0.8, 0.56, z), at(-0.8, 0.56, z), m),
      tube(`door-bar-cross-${s}`, at(0.8, 0.56, z), at(-0.8, 0.38, z), m),
      tube(`a-post-${s}`, at(0.95, floor, z), at(0.62, 0.78, z), m),
      tube(`windscreen-bar-${s}`, at(0.62, 0.78, z), at(0.05, roof, top), m),
      tube(`main-hoop-leg-${s}`, at(-0.6, floor, z), at(-0.6, roof, top), m),
      tube(`roof-rail-${s}`, at(0.05, roof, top), at(-0.6, roof, top), m),
      tube(
        `rear-stay-${s}`,
        at(-0.6, roof, top),
        at(-0.95, 0.6, 0.45 * side),
        m
      ),
    ];
  });
  return [
    ...cage,
    tube("main-hoop-top", at(-0.6, roof, -0.66), at(-0.6, roof, 0.66), m),
    tube("front-hoop-top", at(0.05, roof, -0.66), at(0.05, roof, 0.66), m),
    tube("floor-front", at(0.95, floor, -hw), at(0.95, floor, hw), m),
    tube("floor-back", at(-0.95, floor, -hw), at(-0.95, floor, hw), m),
  ];
}

/** The dark opening of one wheel arch, flush with the side of the body. */
function wheelArch(x: number, side: 1 | -1, m: CarMaterials): Mesh {
  const geometry = new CylinderGeometry(0.34, 0.34, 0.02, 40);
  geometry.rotateX(Math.PI / 2);
  geometry.translate(x, 0.35, 0.995 * side);
  return part(
    `wheel-arch-${x > 0 ? "front" : "rear"}-${sideName(side)}`,
    geometry,
    m.void
  );
}

/** The body panels: the lower body from nose to tail, with its wheel arches. */
export function buildBodyPanels(m: CarMaterials): Mesh[] {
  return [
    part("lower-body", loft(lowerBody, 2.5, -2.45, true), m.paint),
    ...AXLES.flatMap((x) => sides.map((side) => wheelArch(x, side, m))),
  ];
}

/** A thin skin that follows the top of the lower body, from x0 back to x1. */
function hoodSkin(x0: number, x1: number): Station[] {
  return [x0, (x0 + x1) / 2, x1].map((x) => {
    const top = beltLine(x).top;
    return station(x, 0.84, top - 0.025, top + 0.015, { nTop: 6, nBottom: 10 });
  });
}

/** The hood over the engine, with louvres to let out the radiator's air. */
export function buildHood(m: CarMaterials): Mesh[] {
  const louvres = sides.flatMap((side) =>
    [0, 1, 2, 3].map((i) => {
      const x = 1.95 - i * 0.07;
      const geometry = new BoxGeometry(0.03, 0.012, 0.32);
      geometry.translate(x, beltLine(x).top + 0.018, 0.38 * side);
      return part(`louvre-${i}-${sideName(side)}`, geometry, m.duct);
    })
  );
  return [
    part("hood-panel", loft(hoodSkin(2.2, 0.75), 2.2, 0.75, true), m.paint),
    ...louvres,
  ];
}

/** A thin skin over the top of the glasshouse, for the painted roof panel. */
function roofSkin(): Station[] {
  return [0.05, -0.25, -0.6, -0.9].map((x) => {
    const s = glassAt(x);
    return station(x, s.hw * 0.94, s.top - 0.06, s.top + 0.008, {
      nTop: 4,
      nBottom: 10,
    });
  });
}

/** The roof panel, the glasshouse under it and the windscreen pillars. */
export function buildRoof(m: CarMaterials): Mesh[] {
  const pillars = sides.map((side) =>
    part(
      `a-pillar-${sideName(side)}`,
      strut(
        at(0.7, 0.8, 0.8 * side),
        at(0.08, glassAt(0.08).top - 0.05, 0.68 * side),
        0.09,
        0.05
      ),
      m.paint
    )
  );
  return [
    part("glasshouse", loft(greenhouse, 0.72, -1.55, true), m.carbonMatte),
    part("roof-panel", loft(roofSkin(), 0.05, -0.9, true), m.paint),
    ...pillars,
  ];
}

/** The 3-inch spoiler blade of the short track and road course package. */
export function buildSpoilerBlade(m: CarMaterials): Mesh[] {
  const deck = beltLine(-2.4).top;
  const height = 0.076;
  const blade = new BoxGeometry(0.012, height, 1.7);
  blade.rotateZ(0.25);
  blade.translate(-2.42, deck + height / 2, 0);
  const pinstripe = new BoxGeometry(0.014, 0.006, 1.7);
  pinstripe.rotateZ(0.25);
  pinstripe.translate(-2.43, deck + height, 0);
  return [
    part("spoiler-blade", blade, m.carbon),
    part("spoiler-pinstripe", pinstripe, m.accent),
  ];
}
