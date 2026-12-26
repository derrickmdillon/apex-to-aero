// A GT3 car: a generic, symmetric, unbranded front-engined coupé with no
// manufacturer styling (ADR-0001, ADR-0002). The builders are for the kind
// of car, not for one Series, so every Series that races a GT3 car (WEC's
// LMGT3, IMSA's GTD Pro and GTD) can draw its own Assemblies from them
// (ADR-0004).
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  BoxGeometry,
  CircleGeometry,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  type Mesh,
} from "three";
import {
  airfoil,
  loftSteps,
  plate,
  roundedOutline,
  station,
  stationLoft,
  tube,
  wingLoft,
  type Station,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";
import { EIGHTEEN_INCH, TYRE_RADIUS, type WheelLayout } from "./running.ts";

const SEGS = 72;

/** Where the axles sit along the car: a wheelbase of about 2.7 m. */
export const GT3_AXLES = { front: 1.4, rear: -1.3 } as const;
const AXLES = GT3_AXLES;

/** The wheels: the rear tyres a little wider than the fronts, inside the wings. */
export const gt3Wheels: WheelLayout = {
  front: { x: AXLES.front, z: 0.8, width: 0.3, disc: 0.18, ...EIGHTEEN_INCH },
  rear: { x: AXLES.rear, z: 0.8, width: 0.33, disc: 0.17, ...EIGHTEEN_INCH },
};

/** The half width of the body's flat sides, inside the wheels' outer faces. */
export const GT3_BODY_HALF_WIDTH = 0.86;
const BODY_HALF_WIDTH = GT3_BODY_HALF_WIDTH;

/**
 * The lower body, nose to tail: a low nose, the long bonnet over the engine
 * rising to the windscreen, the sills, and a high, square tail.
 */
const lowerBody: Station[] = [
  station(2.4, 0.6, 0.14, 0.4, { nTop: 2.4, nBottom: 4 }),
  station(2.3, 0.78, 0.1, 0.52, { nTop: 3, nBottom: 6 }),
  station(2.1, 0.85, 0.08, 0.66, { nTop: 4, nBottom: 7 }),
  station(1.4, BODY_HALF_WIDTH, 0.08, 0.8, { nTop: 6, nBottom: 8 }),
  station(0.7, BODY_HALF_WIDTH, 0.08, 0.9, { nTop: 6, nBottom: 8 }),
  station(-0.4, BODY_HALF_WIDTH, 0.08, 0.94, { nTop: 6, nBottom: 8 }),
  station(-1.3, BODY_HALF_WIDTH, 0.08, 0.98, { nTop: 6, nBottom: 8 }),
  station(-1.95, BODY_HALF_WIDTH, 0.12, 1.0, { nTop: 6, nBottom: 7 }),
  station(-2.25, 0.82, 0.22, 0.98, { nTop: 5, nBottom: 6 }),
];

/**
 * The glasshouse, from the base of the windscreen over the roof to the boot
 * lid: the windscreen, side windows and rear window.
 */
const cabin: Station[] = [
  station(0.95, 0.64, 0.84, 0.9, { nTop: 3, nBottom: 4 }),
  station(0.4, 0.72, 0.84, 1.24, { nTop: 3.4, nBottom: 4 }),
  station(-0.3, 0.73, 0.84, 1.32, { nTop: 3.6, nBottom: 4 }),
  station(-0.9, 0.7, 0.84, 1.26, { nTop: 3.4, nBottom: 4 }),
  station(-1.5, 0.62, 0.84, 1.1, { nTop: 3, nBottom: 4 }),
  station(-1.95, 0.56, 0.84, 1.0, { nTop: 2.6, nBottom: 4 }),
];

/** The painted roof panel over the glasshouse, between the pillars. */
const roof: Station[] = cabin.map((s) => ({
  ...s,
  hw: s.hw + 0.006,
  top: s.top + 0.006,
  bottom: s.top - 0.06,
  mid: s.top - 0.05,
}));

/** Where a wing's inner edge sits, buried in the lower body. */
const WING_INNER = 0.5;

/**
 * One section of a wing: `dx` from the axle, its outer face `outer` from the
 * centre line, its lower edge (the arch over the tyre) at `bottom` and its
 * top `drop` below the wing's crest.
 */
const wingSections = [
  { dx: 0.68, outer: 0.862, bottom: 0.14, drop: 0.2 },
  { dx: 0.44, outer: 0.9, bottom: 0.4, drop: 0.08 },
  { dx: 0.24, outer: 0.935, bottom: 0.64, drop: 0.02 },
  { dx: 0, outer: 0.95, bottom: 0.74, drop: 0 },
  { dx: -0.24, outer: 0.935, bottom: 0.64, drop: 0.02 },
  { dx: -0.44, outer: 0.9, bottom: 0.4, drop: 0.08 },
  { dx: -0.68, outer: 0.862, bottom: 0.14, drop: 0.2 },
] as const;

/**
 * A wing over one axle on `side`: it swells out of the body side ahead of
 * the wheel, flares just past the tyre with the wheel arch cut under it, and
 * blends back into the body side behind it.
 */
function wheelWing(axleX: number, side: 1 | -1, height: number): Station[] {
  return wingSections.map(({ dx, outer, bottom, drop }) =>
    station(axleX + dx, (outer - WING_INNER) / 2, bottom, height - drop, {
      nTop: 2.4,
      nBottom: 8,
      cz: ((outer + WING_INNER) / 2) * side,
    })
  );
}

/** How high the dark arch reaches behind the wheel. */
const ARCH_SPAN = { bottom: 0.1, top: 0.8 } as const;

/** The dark opening of one wheel arch on the body side, behind the wheel. */
function wheelArch(axle: "front" | "rear", side: 1 | -1, m: CarMaterials) {
  const geometry = new CircleGeometry(0.385, 48);
  const positions = geometry.getAttribute("position");
  for (let i = 0; i < positions.count; i++) {
    const y = positions.getY(i) + TYRE_RADIUS;
    const trimmed = Math.min(Math.max(y, ARCH_SPAN.bottom), ARCH_SPAN.top);
    positions.setY(i, trimmed - TYRE_RADIUS);
  }
  geometry.computeVertexNormals();
  if (side < 0) geometry.rotateY(Math.PI);
  geometry.translate(
    AXLES[axle],
    TYRE_RADIUS,
    (BODY_HALF_WIDTH + 0.003) * side
  );
  return part(`wheel-arch-${axle}-${sideName(side)}`, geometry, m.void);
}

function loft(stations: readonly Station[], from: number, to: number) {
  return stationLoft([...stations], from, to, {
    steps: loftSteps(from, to),
    segs: SEGS,
    capStart: true,
    capEnd: true,
  });
}

function lofted(stations: readonly Station[]) {
  const xs = stations.map((s) => s.x);
  return loft(stations, Math.max(...xs), Math.min(...xs));
}

/**
 * The body shell: the lower body from nose to tail, a wing and a wheel arch
 * at each wheel, and the cabin: dark glass all round under a painted roof.
 */
export function buildGt3BodyShell(m: CarMaterials): Mesh[] {
  const atWheels = sides.flatMap((side) => [
    part(
      `front-wing-${sideName(side)}`,
      lofted(wheelWing(AXLES.front, side, 0.88)),
      m.paint
    ),
    part(
      `rear-wing-panel-${sideName(side)}`,
      lofted(wheelWing(AXLES.rear, side, 1.0)),
      m.paint
    ),
    wheelArch("front", side, m),
    wheelArch("rear", side, m),
  ]);
  return [
    part("lower-body", lofted(lowerBody), m.paint),
    ...atWheels,
    part("glasshouse", lofted(cabin), m.glass),
    part("roof", loft(roof, 0.35, -1.05), m.paint),
    ...nose(m),
    ...tail(m),
    ...rollCage(m),
  ];
}

/** The nose: a headlight in each corner above a wide, dark grille. */
function nose(m: CarMaterials): Mesh[] {
  const grille = plate(
    roundedOutline([
      [-0.44, 0.17, 0.05],
      [0.44, 0.17, 0.05],
      [0.4, 0.34, 0.05],
      [-0.4, 0.34, 0.05],
    ]),
    0.03,
    0.006
  );
  grille.rotateY(Math.PI / 2);
  grille.translate(2.385, 0, 0);
  const headlights = sides.map((side) => {
    const lens = new SphereGeometry(0.5, 32, 16);
    lens.scale(0.36, 0.08, 0.2);
    lens.rotateZ(-0.22);
    lens.rotateY(0.3 * side);
    lens.translate(2.14, 0.6, 0.6 * side);
    return part(`headlight-${sideName(side)}`, lens, m.glass);
  });
  return [part("grille", grille, m.void), ...headlights];
}

/** The tail: a light bar across the top and a dark panel under it. */
function tail(m: CarMaterials): Mesh[] {
  const lights = new BoxGeometry(0.03, 0.06, 1.36);
  lights.translate(-2.255, 0.86, 0);
  const panel = new BoxGeometry(0.03, 0.22, 1.2);
  panel.translate(-2.255, 0.5, 0);
  return [
    part("tail-lights", lights, m.glass),
    part("tail-panel", panel, m.void),
  ];
}

/** The steel roll cage inside the cabin, seen through the windows. */
function rollCage(m: CarMaterials): Mesh[] {
  const at = (x: number, y: number, z: number) => new Vector3(x, y, z);
  const hoop = -0.75;
  const front = 0.3;
  const perSide = sides.flatMap((side) => {
    const s = sideName(side);
    const z = 0.58 * side;
    return [
      tube(
        `main-hoop-leg-${s}`,
        at(hoop, 0.12, z),
        at(hoop, 1.16, z * 0.9),
        m,
        0.04
      ),
      tube(
        `a-pillar-bar-${s}`,
        at(0.8, 0.5, z),
        at(front, 1.16, z * 0.9),
        m,
        0.04
      ),
      tube(
        `roof-bar-${s}`,
        at(front, 1.16, z * 0.9),
        at(hoop, 1.16, z * 0.9),
        m,
        0.04
      ),
      tube(
        `door-bar-${s}`,
        at(0.75, 0.42, z * 1.08),
        at(hoop, 0.42, z * 1.08),
        m,
        0.04
      ),
      tube(
        `rear-stay-${s}`,
        at(hoop, 1.16, z * 0.9),
        at(-1.5, 0.5, z),
        m,
        0.035
      ),
    ];
  });
  return [
    ...perSide,
    tube("main-hoop-top", at(hoop, 1.16, -0.53), at(hoop, 1.16, 0.53), m, 0.04),
    tube(
      "main-hoop-diagonal",
      at(hoop, 0.14, -0.58),
      at(hoop, 1.14, 0.5),
      m,
      0.035
    ),
  ];
}

/** The door mirrors, each a housing on a stalk with the mirror glass facing back. */
export function buildGt3Mirrors(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    const housing = new BoxGeometry(0.1, 0.1, 0.18);
    housing.translate(0.86, 1.0, 0.93 * side);
    const glass = new BoxGeometry(0.006, 0.08, 0.15);
    glass.translate(0.808, 1.0, 0.93 * side);
    return [
      part(`mirror-housing-${s}`, housing, m.paint),
      part(`mirror-glass-${s}`, glass, m.mirror),
      tube(
        `mirror-stalk-${s}`,
        new Vector3(0.9, 0.88, 0.66 * side),
        new Vector3(0.87, 0.97, 0.85 * side),
        m,
        0.025
      ),
    ];
  });
}

/** The lifting points: a marked socket in each sill. */
export function buildGt3LiftingPoints(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    const z = (BODY_HALF_WIDTH + 0.006) * side;
    const ring = new TorusGeometry(0.04, 0.007, 8, 32);
    ring.translate(-0.15, 0.3, z);
    const socket = new CircleGeometry(0.032, 24);
    if (side < 0) socket.rotateY(Math.PI);
    socket.translate(-0.15, 0.3, z);
    return [
      part(`lifting-point-ring-${s}`, ring, m.marking),
      part(`lifting-point-socket-${s}`, socket, m.void),
    ];
  });
}

/** The diffuser: a carbon ramp under the tail, split by strakes. */
export function buildGt3Diffuser(m: CarMaterials): Mesh[] {
  const ramp = new BoxGeometry(0.62, 0.02, 1.5);
  ramp.rotateZ(0.22);
  ramp.translate(-1.98, 0.17, 0);
  const strakes = [-0.45, -0.15, 0.15, 0.45].map((z, i) => {
    const strake = plate(
      roundedOutline([
        [-1.7, 0.1, 0.01],
        [-2.28, 0.1, 0.01],
        [-2.28, 0.3, 0.01],
      ]),
      0.012,
      0.003
    );
    strake.translate(0, 0, z);
    return part(`diffuser-strake-${i + 1}`, strake, m.carbon);
  });
  return [part("diffuser-ramp", ramp, m.carbon), ...strakes];
}

/** The splitter: a flat carbon blade under the front bumper. */
export function buildGt3Splitter(m: CarMaterials): Mesh[] {
  const blade = new BoxGeometry(0.42, 0.022, 1.66);
  blade.translate(2.22, 0.075, 0);
  return [part("splitter-blade", blade, m.carbon)];
}

const wingProfile = airfoil(48, 0.1, 0.07);

/**
 * The rear wing above the boot lid: one element on two swan-neck pylons,
 * with an endplate at each tip and the accent pinstripe along its trailing
 * edge (DESIGN.md).
 */
export function buildGt3RearWing(m: CarMaterials): Mesh[] {
  const span = 0.86;
  const element = wingLoft(wingProfile, -span, span, 60, () => ({
    x: -1.78,
    y: 1.3,
    chord: 0.34,
    angle: 8,
  }));
  const pylons = sides.map((side) => {
    const pylon = plate(
      roundedOutline([
        [-1.86, 1.3, 0.02],
        [-1.98, 1.28, 0.02],
        [-2.02, 0.98, 0.01],
        [-1.9, 1.0, 0.01],
      ]),
      0.016,
      0.004
    );
    pylon.translate(0, 0, 0.32 * side);
    return part(`wing-pylon-${sideName(side)}`, pylon, m.carbon);
  });
  const endplates = sides.map((side) => {
    const endplate = plate(
      roundedOutline([
        [-1.74, 1.38, 0.03],
        [-2.16, 1.4, 0.03],
        [-2.16, 1.2, 0.03],
        [-1.78, 1.22, 0.03],
      ]),
      0.012,
      0.003
    );
    endplate.translate(0, 0, (span + 0.006) * side);
    return part(`wing-endplate-${sideName(side)}`, endplate, m.carbon);
  });
  const stripe = new BoxGeometry(0.012, 0.008, 2 * span - 0.04);
  stripe.translate(-2.115, 1.335, 0);
  return [
    part("wing-element", element, m.carbon),
    ...pylons,
    ...endplates,
    part("wing-pinstripe", stripe, m.accent),
  ];
}

/**
 * The engine, front-mid under the bonnet behind the front axle: the block,
 * a cam cover on each bank and the intake plenum between them.
 */
export function buildGt3Engine(m: CarMaterials): Mesh[] {
  const block = new BoxGeometry(0.62, 0.32, 0.46);
  block.translate(0.95, 0.38, 0);
  const banks = sides.map((side) => {
    const cover = new BoxGeometry(0.58, 0.08, 0.14);
    cover.rotateX(0.35 * side);
    cover.translate(0.95, 0.58, 0.17 * side);
    return part(`cam-cover-${sideName(side)}`, cover, m.carbonMatte);
  });
  const plenum = new BoxGeometry(0.5, 0.1, 0.16);
  plenum.translate(0.95, 0.62, 0);
  return [
    part("engine-block", block, m.metal),
    ...banks,
    part("intake-plenum", plenum, m.duct),
  ];
}
