// A GT3 car: a generic, symmetric, unbranded front-engined coupé with no
// manufacturer styling (ADR-0001, ADR-0002). The builders are for the kind
// of car, not for one Series, so every Series that races a GT3 car (WEC's
// LMGT3, IMSA's GTD Pro and GTD) can draw its own Assemblies from them
// (ADR-0004).
// Car axes: x forward, y up, z to the right. Units are metres.
import { BoxGeometry, CircleGeometry, type Mesh } from "three";
import {
  airfoil,
  loftSteps,
  plate,
  roundedOutline,
  station,
  stationLoft,
  wingLoft,
  type Station,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";
import { TYRE_RADIUS, type WheelLayout } from "./running.ts";

const SEGS = 72;

/** Where the axles sit along the car: a wheelbase of about 2.7 m. */
const AXLES = { front: 1.4, rear: -1.3 } as const;

/** The wheels: the rear tyres a little wider than the fronts, inside the wings. */
export const gt3Wheels: WheelLayout = {
  front: { x: AXLES.front, z: 0.8, width: 0.3, disc: 0.18 },
  rear: { x: AXLES.rear, z: 0.8, width: 0.33, disc: 0.17 },
};

/** The half width of the body's flat sides, inside the wheels' outer faces. */
const BODY_HALF_WIDTH = 0.86;

/**
 * The lower body, nose to tail: a low nose, the long bonnet over the engine
 * rising to the windscreen, the sills, and a high, square tail.
 */
const lowerBody: Station[] = [
  station(2.3, 0.76, 0.1, 0.5, { nTop: 3, nBottom: 6 }),
  station(2.1, 0.84, 0.08, 0.66, { nTop: 4, nBottom: 7 }),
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

/**
 * A wing over one axle on `side`: it rises out of the lower body ahead of
 * the wheel, arches over the tyre, and drops back into the body behind it.
 */
function wheelWing(axleX: number, side: 1 | -1, height: number): Station[] {
  const shape = { nTop: 2.4, nBottom: 3, cz: 0.74 * side };
  return [
    station(axleX + 0.62, 0.14, 0.3, height - 0.2, shape),
    station(axleX + 0.4, 0.2, 0.5, height - 0.06, shape),
    station(axleX, 0.21, 0.72, height, shape),
    station(axleX - 0.4, 0.2, 0.5, height - 0.06, shape),
    station(axleX - 0.6, 0.15, 0.3, height - 0.2, shape),
  ];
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
  ];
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
