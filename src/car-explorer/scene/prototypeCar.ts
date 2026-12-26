// A closed-cockpit endurance prototype: a generic, symmetric, unbranded
// LMDh-style car with no manufacturer styling (ADR-0001, ADR-0002). The
// builders are for the kind of car, not for one Series, so every Series
// that races a prototype (WEC's Hypercar, IMSA's GTP) can draw its own
// Assemblies from them (ADR-0004).
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  BoxGeometry,
  CircleGeometry,
  CylinderGeometry,
  Shape,
  type Mesh,
} from "three";
import {
  loftSteps,
  plate,
  roundedOutline,
  sectionAlong,
  station,
  stationLoft,
  type Station,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";
import { EIGHTEEN_INCH, TYRE_RADIUS, type WheelLayout } from "./running.ts";

const SEGS = 72;

/** Where the axles sit along the car: a wheelbase of about 3.1 m. */
export const AXLES = { front: 1.6, rear: -1.5 } as const;

/**
 * The wheels: 18-inch wheels, the rear tyres wider than the fronts
 * (29/71-18 and 34/71-18), set just inside the fenders.
 */
export const prototypeWheels: WheelLayout = {
  front: { x: AXLES.front, z: 0.84, width: 0.29, disc: 0.17, ...EIGHTEEN_INCH },
  rear: { x: AXLES.rear, z: 0.82, width: 0.34, disc: 0.17, ...EIGHTEEN_INCH },
};

/**
 * The half width of the body's flat sides: inside the wheels' outer faces,
 * so the wheels stand proud of the body in their arches.
 */
const BODY_HALF_WIDTH = 0.9;

/**
 * The lower body, nose to tail: full width all the way, so it wraps the
 * wheels; a low, wide nose, the sidepods between the wheels, a wide tail.
 */
const lowerBody: Station[] = [
  station(2.5, 0.86, 0.08, 0.2, { nTop: 3, nBottom: 6 }),
  station(2.25, 0.94, 0.06, 0.32, { nTop: 5, nBottom: 7 }),
  station(1.6, BODY_HALF_WIDTH, 0.05, 0.44, { nTop: 7, nBottom: 8 }),
  station(0.6, BODY_HALF_WIDTH, 0.05, 0.52, { nTop: 7, nBottom: 8 }),
  station(-0.6, BODY_HALF_WIDTH, 0.05, 0.54, { nTop: 7, nBottom: 8 }),
  station(-1.5, BODY_HALF_WIDTH, 0.07, 0.56, { nTop: 7, nBottom: 8 }),
  station(-2.2, BODY_HALF_WIDTH, 0.16, 0.6, { nTop: 6, nBottom: 7 }),
  station(-2.5, 0.94, 0.24, 0.6, { nTop: 5, nBottom: 6 }),
];

/** The cockpit canopy, from the base of the windscreen to the roll hoop. */
const canopy: Station[] = [
  station(1.15, 0.3, 0.4, 0.56, { nTop: 2.4, nBottom: 4 }),
  station(0.75, 0.46, 0.4, 0.92, { nTop: 2.6, nBottom: 4 }),
  station(0.2, 0.5, 0.4, 1.04, { nTop: 2.8, nBottom: 4 }),
  station(-0.4, 0.46, 0.4, 1.04, { nTop: 2.8, nBottom: 4 }),
  station(-0.9, 0.32, 0.4, 0.86, { nTop: 2.6, nBottom: 4 }),
];

/** The engine cover, from behind the roll hoop to the tail. */
const engineCover: Station[] = [
  station(-0.5, 0.34, 0.45, 1.0, { nTop: 2.6, nBottom: 4 }),
  station(-1.2, 0.32, 0.45, 0.88, { nTop: 2.6, nBottom: 4 }),
  station(-2.0, 0.24, 0.45, 0.72, { nTop: 2.6, nBottom: 4 }),
  station(-2.45, 0.2, 0.45, 0.66, { nTop: 2.4, nBottom: 4 }),
];

const lowerBodyAt = sectionAlong(lowerBody);

/** The height of the lower body's top surface at x, a distance z from the centre line. */
export function bodyTopAt(x: number, z: number): number {
  const s = lowerBodyAt(x);
  const across = Math.min(Math.abs(z - s.cz) / s.hw, 1);
  return s.mid + (s.top - s.mid) * (1 - across ** s.nTop) ** (1 / s.nTop);
}

/** Where each fender's crown sits across the car. */
const FENDER_Z = 0.78;

/** How high the front fenders' crowns stand. */
const FRONT_FENDER_HEIGHT = 0.8;

/**
 * A fender over one axle on `side`: a lip that grows out of the lower body
 * ahead of the wheel, arches over the tyre without covering it, and sinks
 * back into the body behind it. Its ends are thin and just under the body's
 * surface, so the lip blends into the body instead of ending in a cap. Its
 * outer face sits just proud of the tyre.
 */
function fender(axleX: number, side: 1 | -1, height: number): Station[] {
  const shape = { nTop: 2.4, nBottom: 3 };
  // Inside the body's side and under its top surface, so nothing shows.
  const sunk = (x: number, hw: number) => {
    const outer = BODY_HALF_WIDTH - 0.04;
    const top = bodyTopAt(x, outer) - 0.015;
    const cz = (outer - hw) * side;
    return station(x, hw, top - 0.1, top, { ...shape, cz });
  };
  // Rising out of the body: its underside is below the body's top.
  const rising = (x: number) => {
    const bottom = bodyTopAt(x, FENDER_Z) - 0.08;
    return station(x, 0.21, bottom, height - 0.12, {
      ...shape,
      cz: FENDER_Z * side,
    });
  };
  return [
    sunk(axleX + 0.74, 0.05),
    sunk(axleX + 0.6, 0.14),
    rising(axleX + 0.4),
    station(axleX, 0.22, 0.75, height, { ...shape, cz: FENDER_Z * side }),
    rising(axleX - 0.4),
    sunk(axleX - 0.58, 0.14),
    sunk(axleX - 0.72, 0.05),
  ];
}

/**
 * How high the dark arch reaches behind the wheel: from the body's bottom
 * edge up under the fender's lip.
 */
const ARCH_SPAN = { bottom: 0.06, top: 0.8 } as const;

/**
 * The dark opening of one wheel arch on the body side, behind the wheel:
 * a disc around the wheel, trimmed to the body side below the fender.
 */
function wheelArch(axle: "front" | "rear", side: 1 | -1, m: CarMaterials) {
  const centreY = TYRE_RADIUS;
  const geometry = new CircleGeometry(0.385, 48);
  const positions = geometry.getAttribute("position");
  for (let i = 0; i < positions.count; i++) {
    const y = positions.getY(i) + centreY;
    // Never above the body: ahead of the wheel the nose is lower than the
    // arch, and a disc standing above it shows as dark slits under the lip.
    const top = Math.min(
      ARCH_SPAN.top,
      bodyTopAt(AXLES[axle] + positions.getX(i) * side, 0) - 0.02
    );
    const trimmed = Math.min(Math.max(y, ARCH_SPAN.bottom), top);
    positions.setY(i, trimmed - centreY);
  }
  geometry.computeVertexNormals();
  if (side < 0) geometry.rotateY(Math.PI);
  geometry.translate(AXLES[axle], centreY, (BODY_HALF_WIDTH + 0.003) * side);
  return part(`wheel-arch-${axle}-${sideName(side)}`, geometry, m.void);
}

/** How far inboard of the fender's crown a front wheel well's inner wall stands. */
const WELL_INSET = 0.16;

/**
 * The inner wall of a front wheel well on `side`: a dark panel from the
 * nose up to the fender's underside, so the arch reads as a closed well
 * instead of a gap between the fender and the nose.
 */
function frontWheelWell(side: 1 | -1, m: CarMaterials) {
  const fenderAt = sectionAlong(fender(AXLES.front, side, FRONT_FENDER_HEIGHT));
  const z = FENDER_Z - WELL_INSET;
  const underside = (x: number) => {
    const s = fenderAt(x);
    const across = Math.min(Math.abs(z * side - s.cz) / s.hw, 1);
    const fall = (1 - across ** s.nBottom) ** (1 / s.nBottom);
    return s.mid - (s.mid - s.bottom) * fall;
  };
  const floor = (x: number) => bodyTopAt(x, z) - 0.02;
  const xs = Array.from({ length: 17 }, (_, i) => AXLES.front - 0.4 + i * 0.05);
  const outline = new Shape();
  outline.moveTo(AXLES.front - 0.4, floor(AXLES.front - 0.4));
  for (const x of xs) outline.lineTo(x, floor(x));
  for (const x of [...xs].reverse()) {
    outline.lineTo(x, Math.max(underside(x) + 0.01, floor(x)));
  }
  const wall = plate(outline, 0.02, 0);
  wall.translate(0, 0, z * side);
  return part(`front-wheel-well-${sideName(side)}`, wall, m.void);
}

function loft(stations: readonly Station[], from: number, to: number) {
  return stationLoft([...stations], from, to, {
    steps: loftSteps(from, to),
    segs: SEGS,
    capStart: true,
    capEnd: true,
  });
}

function ends(stations: readonly Station[]): [number, number] {
  const xs = stations.map((s) => s.x);
  return [Math.max(...xs), Math.min(...xs)];
}

function lofted(stations: readonly Station[]) {
  return loft(stations, ...ends(stations));
}

/**
 * The body panels: the lower body from nose to tail, a fender and a wheel
 * arch at each wheel, and the closed cockpit: a dark windscreen ahead of a
 * painted roof.
 */
export function buildPrototypeBodyPanels(m: CarMaterials): Mesh[] {
  const atWheels = sides.flatMap((side) => [
    part(
      `front-fender-${sideName(side)}`,
      lofted(fender(AXLES.front, side, FRONT_FENDER_HEIGHT)),
      m.paint
    ),
    part(
      `rear-fender-${sideName(side)}`,
      lofted(fender(AXLES.rear, side, 0.84)),
      m.paint
    ),
    wheelArch("front", side, m),
    wheelArch("rear", side, m),
    frontWheelWell(side, m),
  ]);
  // The roof runs forward under the glass. The glass stands just proud of
  // it at the front and sinks just under it towards the back, so the two
  // meet along a curve on the canopy, not at the glass's square end.
  const glass = canopy.map((s) => {
    const proud = s.x > 0.5 ? 0.006 : -0.012;
    return { ...s, hw: s.hw + proud, top: s.top + proud };
  });
  return [
    part("lower-body", lofted(lowerBody), m.paint),
    ...atWheels,
    part("roof", loft(canopy, 0.9, -0.9), m.paint),
    part("windscreen", loft(glass, 1.13, 0.1), m.glass),
  ];
}

/**
 * The engine cover behind the cockpit, and the upright fin along its top,
 * with the accent pinstripe on the fin's top edge (DESIGN.md).
 */
export function buildPrototypeEngineCover(m: CarMaterials): Mesh[] {
  const fin = plate(
    roundedOutline([
      [-0.5, 0.97, 0.04],
      [-0.85, 1.13, 0.06],
      [-2.3, 1.07, 0.05],
      [-2.4, 0.66, 0.02],
      [-1.3, 0.84, 0.02],
    ]),
    0.012,
    0.003
  );
  const stripe = new BoxGeometry(1.4, 0.008, 0.014);
  stripe.rotateZ(Math.atan2(1.13 - 1.07, 2.3 - 0.85));
  stripe.translate(-1.57, 1.104, 0);
  return [
    part("engine-cover", lofted(engineCover), m.paint),
    part("fin", fin, m.carbon),
    part("fin-pinstripe", stripe, m.accent),
  ];
}

/** The hybrid motor generator, in the bellhousing between engine and gearbox. */
export function buildPrototypeMotorGenerator(m: CarMaterials): Mesh[] {
  const housing = new CylinderGeometry(0.15, 0.15, 0.24, 40);
  housing.rotateZ(Math.PI / 2);
  housing.translate(-1.25, 0.3, 0);
  const terminal = new BoxGeometry(0.1, 0.06, 0.1);
  terminal.translate(-1.25, 0.47, 0);
  return [
    part("motor-generator-housing", housing, m.metal),
    part("motor-generator-terminal", terminal, m.duct),
  ];
}

/** The hybrid battery, low behind the driver's seat. */
export function buildPrototypeBattery(m: CarMaterials): Mesh[] {
  const pack = new BoxGeometry(0.34, 0.2, 0.56);
  pack.translate(-0.7, 0.2, 0);
  return [part("battery-pack", pack, m.carbonMatte)];
}

/** The hybrid's inverter and control units, beside the battery. */
export function buildPrototypeHybridControls(m: CarMaterials): Mesh[] {
  return sides.map((side) => {
    const box = new BoxGeometry(0.2, 0.1, 0.16);
    box.translate(-0.95, 0.36, 0.24 * side);
    return part(`hybrid-control-unit-${sideName(side)}`, box, m.duct);
  });
}
