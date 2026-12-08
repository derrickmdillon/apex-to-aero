// The NASCAR Cup Series Reference Car's chassis, body and rear spoiler: a
// generic, symmetric, unbranded stock car (ADR-0001, ADR-0002). Also the
// body shape and tubing helpers the car's other Assemblies fit around.
// Car axes: x forward, y up, z to the right. Units are metres.
import { BoxGeometry, CylinderGeometry, Vector3, type Mesh } from "three";
import {
  loftSteps,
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
export const AXLES = [1.4, -1.4] as const;

/** Where the centre section meets the front clip and the rear clip. */
const CLIP_JOINS = { front: 0.95, rear: -0.95 } as const;

/** The two hoops of the roll cage: their x, and the height of their tops. */
const HOOPS = { front: 0.05, main: -0.6, top: 1.12, halfWidth: 0.66 } as const;

/** Where the driver sits: on the left of the car. */
export const DRIVER_Z = -0.37;

/** Frame tubing: about 4 cm across. */
const TUBE = 0.04;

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

/** The greenhouse: windscreen, side windows and rear window. */
const greenhouse: Station[] = [
  station(0.72, 0.84, 0.77, 0.8, { nTop: 6, nBottom: 8 }),
  station(0.1, 0.76, 0.78, 1.2, { nTop: 4, nBottom: 8, mid: 0.82 }),
  station(-0.55, 0.74, 0.79, 1.25, { nTop: 4, nBottom: 8, mid: 0.83 }),
  station(-1.05, 0.77, 0.82, 1.06, { nTop: 4, nBottom: 8, mid: 0.85 }),
  station(-1.55, 0.86, 0.85, 0.88, { nTop: 6, nBottom: 8 }),
];

/** The lower body's section at any x; its `top` is the hood and deck line. */
export const lowerBodyAt = sectionAlong(lowerBody);
/** The greenhouse's section at any x. */
export const greenhouseAt = sectionAlong(greenhouse);

function loft(stations: Station[], from: number, to: number) {
  return stationLoft(stations, from, to, {
    steps: loftSteps(from, to),
    segs: SEGS,
    capStart: true,
    capEnd: true,
  });
}

/** A length of metal tubing from a to b, `size` across. */
export function tube(
  name: string,
  a: Vector3,
  b: Vector3,
  m: CarMaterials,
  size: number
): Mesh {
  return part(name, strut(a, b, size, size), m.metal);
}

/** A length of frame tubing from a to b. */
function frameTube(name: string, a: Vector3, b: Vector3, m: CarMaterials) {
  return tube(name, a, b, m, TUBE);
}

/** A point in car space. */
export const at = (x: number, y: number, z: number) => new Vector3(x, y, z);

/**
 * A box frame between two stations: a lower and upper rail on each side,
 * joined by cross members and uprights at each end.
 */
function frame(
  name: string,
  ends: { front: number; back: number },
  halfWidth: number,
  heights: { low: number; high: number },
  m: CarMaterials
): Mesh[] {
  const { front, back } = ends;
  const { low, high } = heights;
  const rails = sides.flatMap((side) => {
    const z = halfWidth * side;
    const s = sideName(side);
    return [
      frameTube(
        `${name}-lower-rail-${s}`,
        at(front, low, z),
        at(back, low, z),
        m
      ),
      frameTube(
        `${name}-upper-rail-${s}`,
        at(front, high, z),
        at(back, high, z),
        m
      ),
      frameTube(
        `${name}-front-post-${s}`,
        at(front, low, z),
        at(front, high, z),
        m
      ),
      frameTube(
        `${name}-back-post-${s}`,
        at(back, low, z),
        at(back, high, z),
        m
      ),
      frameTube(`${name}-brace-${s}`, at(front, high, z), at(back, low, z), m),
    ];
  });
  const across = (end: string, x: number, level: string, y: number) =>
    frameTube(
      `${name}-${end}-${level}-cross-member`,
      at(x, y, -halfWidth),
      at(x, y, halfWidth),
      m
    );
  return [
    ...rails,
    across("front", front, "lower", low),
    across("front", front, "upper", high),
    across("back", back, "lower", low),
    across("back", back, "upper", high),
  ];
}

/** The front clip: the frame ahead of the driver. */
export function buildFrontClip(m: CarMaterials): Mesh[] {
  return frame(
    "front-clip",
    { front: 2.25, back: CLIP_JOINS.front },
    0.38,
    { low: 0.2, high: 0.55 },
    m
  );
}

/** The rear clip: the frame behind the driver. */
export function buildRearClip(m: CarMaterials): Mesh[] {
  return frame(
    "rear-clip",
    { front: CLIP_JOINS.rear, back: -2.2 },
    0.45,
    { low: 0.2, high: 0.6 },
    m
  );
}

/** The centre section: the cage and door bars around the driver. */
export function buildCentreSection(m: CarMaterials): Mesh[] {
  const hw = 0.72;
  const floor = 0.18;
  const { front, rear } = CLIP_JOINS;
  const top = HOOPS.top;
  const cage = sides.flatMap((side) => {
    const z = hw * side;
    const hoopZ = HOOPS.halfWidth * side;
    const s = sideName(side);
    return [
      frameTube(`sill-${s}`, at(front, floor, z), at(rear, floor, z), m),
      frameTube(`door-bar-low-${s}`, at(0.8, 0.38, z), at(-0.8, 0.38, z), m),
      frameTube(`door-bar-high-${s}`, at(0.8, 0.56, z), at(-0.8, 0.56, z), m),
      frameTube(
        `door-bar-diagonal-${s}`,
        at(0.8, 0.56, z),
        at(-0.8, 0.38, z),
        m
      ),
      frameTube(`a-post-${s}`, at(front, floor, z), at(0.62, 0.78, z), m),
      frameTube(
        `windscreen-bar-${s}`,
        at(0.62, 0.78, z),
        at(HOOPS.front, top, hoopZ),
        m
      ),
      frameTube(
        `main-hoop-leg-${s}`,
        at(HOOPS.main, floor, z),
        at(HOOPS.main, top, hoopZ),
        m
      ),
      frameTube(
        `roof-rail-${s}`,
        at(HOOPS.front, top, hoopZ),
        at(HOOPS.main, top, hoopZ),
        m
      ),
      frameTube(
        `rear-stay-${s}`,
        at(HOOPS.main, top, hoopZ),
        at(rear, 0.6, 0.45 * side),
        m
      ),
    ];
  });
  const hoopTop = (name: string, x: number) =>
    frameTube(
      name,
      at(x, top, -HOOPS.halfWidth),
      at(x, top, HOOPS.halfWidth),
      m
    );
  return [
    ...cage,
    hoopTop("main-hoop-top", HOOPS.main),
    hoopTop("front-hoop-top", HOOPS.front),
    frameTube("floor-front", at(front, floor, -hw), at(front, floor, hw), m),
    frameTube("floor-back", at(rear, floor, -hw), at(rear, floor, hw), m),
  ];
}

/** The dark opening of one wheel arch, just proud of the side of the body. */
function wheelArch(x: number, side: 1 | -1, m: CarMaterials): Mesh {
  const geometry = new CylinderGeometry(0.39, 0.39, 0.01, 48);
  geometry.rotateX(Math.PI / 2);
  geometry.translate(x, 0.37, 1.004 * side);
  return part(
    `wheel-arch-${x > 0 ? "front" : "rear"}-${sideName(side)}`,
    geometry,
    m.void
  );
}

/** The body panels: the lower body from nose to tail, with its wheel arches. */
export function buildBodyPanels(m: CarMaterials): Mesh[] {
  return [
    part("lower-body", loft(lowerBody, 2.5, -2.45), m.paint),
    ...AXLES.flatMap((x) => sides.map((side) => wheelArch(x, side, m))),
  ];
}

/** A thin skin that follows the top of the lower body, from x0 back to x1. */
function hoodSkin(x0: number, x1: number): Station[] {
  return [x0, (x0 + x1) / 2, x1].map((x) => {
    const top = lowerBodyAt(x).top;
    return station(x, 0.84, top - 0.025, top + 0.015, { nTop: 6, nBottom: 10 });
  });
}

/** The hood over the engine. */
export function buildHood(m: CarMaterials): Mesh[] {
  return [part("hood-panel", loft(hoodSkin(2.2, 0.75), 2.2, 0.75), m.paint)];
}

/** A thin skin over the top of the greenhouse, for the painted roof panel. */
function roofSkin(): Station[] {
  return [0.05, -0.25, -0.6, -0.9].map((x) => {
    const s = greenhouseAt(x);
    return station(x, s.hw * 0.94, s.top - 0.06, s.top + 0.008, {
      nTop: 4,
      nBottom: 10,
    });
  });
}

/** The greenhouse, the roof panel on it and the windscreen pillars. */
export function buildRoof(m: CarMaterials): Mesh[] {
  const pillars = sides.map((side) =>
    part(
      `a-pillar-${sideName(side)}`,
      strut(
        at(0.7, 0.8, 0.8 * side),
        at(0.08, greenhouseAt(0.08).top - 0.05, 0.68 * side),
        0.09,
        0.05
      ),
      m.paint
    )
  );
  return [
    part("greenhouse", loft(greenhouse, 0.72, -1.55), m.glass),
    part("roof-panel", loft(roofSkin(), 0.05, -0.9), m.paint),
    ...pillars,
  ];
}

/** The 3-inch spoiler blade of the short track and road course package. */
export function buildSpoilerBlade(m: CarMaterials): Mesh[] {
  const deck = lowerBodyAt(-2.3).top;
  const height = 0.076;
  const blade = new BoxGeometry(0.012, height, 1.6);
  blade.rotateZ(0.25);
  blade.translate(-2.3, deck + height / 2, 0);
  const pinstripe = new BoxGeometry(0.014, 0.006, 1.6);
  pinstripe.rotateZ(0.25);
  pinstripe.translate(-2.31, deck + height, 0);
  return [
    part("spoiler-blade", blade, m.carbon),
    part("spoiler-pinstripe", pinstripe, m.accent),
  ];
}
