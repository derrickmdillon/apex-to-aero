// A closed-cockpit endurance prototype: a generic, symmetric, unbranded
// LMDh-style car with no manufacturer styling (ADR-0001, ADR-0002). The
// builders are for the kind of car, not for one Series, so every Series
// that races a prototype (WEC's Hypercar, IMSA's GTP) can draw its own
// Assemblies from them (ADR-0004).
// Car axes: x forward, y up, z to the right. Units are metres.
import { BoxGeometry, CylinderGeometry, type Mesh } from "three";
import {
  loftSteps,
  plate,
  roundedOutline,
  station,
  stationLoft,
  type Station,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";
import type { WheelLayout } from "./running.ts";

const SEGS = 72;

/** Where the axles sit along the car: a wheelbase of about 3.1 m. */
const AXLES = { front: 1.6, rear: -1.5 } as const;

/**
 * The wheels: 18-inch wheels, the rear tyres wider than the fronts
 * (29/71-18 and 34/71-18), set just inside the fenders.
 */
export const prototypeWheels: WheelLayout = {
  front: { x: AXLES.front, z: 0.84, width: 0.29, disc: 0.17 },
  rear: { x: AXLES.rear, z: 0.82, width: 0.34, disc: 0.17 },
};

/**
 * The centre body, nose to tail: a low, flat nose, the full-width floor
 * between the wheels, and a wide tail.
 */
const centreBody: Station[] = [
  station(2.5, 0.5, 0.09, 0.2, { nTop: 2.4, nBottom: 5 }),
  station(2.25, 0.62, 0.06, 0.3, { nTop: 2.6, nBottom: 6 }),
  station(1.6, 0.6, 0.05, 0.42, { nTop: 3, nBottom: 6 }),
  station(1.0, 0.82, 0.05, 0.5, { nTop: 4, nBottom: 7 }),
  station(0.3, 0.98, 0.05, 0.52, { nTop: 5, nBottom: 8 }),
  station(-0.6, 0.98, 0.05, 0.54, { nTop: 5, nBottom: 8 }),
  station(-1.0, 0.72, 0.06, 0.56, { nTop: 4, nBottom: 7 }),
  station(-1.6, 0.62, 0.08, 0.58, { nTop: 3, nBottom: 6 }),
  station(-2.2, 0.86, 0.18, 0.6, { nTop: 4, nBottom: 6 }),
  station(-2.5, 0.96, 0.24, 0.6, { nTop: 5, nBottom: 6 }),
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

/** A fender over one axle, on the centre line of that side's wheel. */
function fender(axleX: number, z: number, height: number): Station[] {
  const shape = { nTop: 2.4, nBottom: 3, cz: z };
  return [
    station(axleX + 0.62, 0.14, 0.4, 0.5, shape),
    station(axleX + 0.3, 0.2, 0.38, height - 0.04, shape),
    station(axleX - 0.1, 0.21, 0.38, height, shape),
    station(axleX - 0.6, 0.15, 0.4, 0.58, shape),
  ];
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
 * The body panels: the centre body from nose to tail, a fender over each
 * wheel, and the closed cockpit with its dark windscreen and side glass.
 */
export function buildPrototypeBodyPanels(m: CarMaterials): Mesh[] {
  const fenders = sides.flatMap((side) => [
    part(
      `front-fender-${sideName(side)}`,
      lofted(fender(AXLES.front, prototypeWheels.front.z * side, 0.8)),
      m.paint
    ),
    part(
      `rear-fender-${sideName(side)}`,
      lofted(fender(AXLES.rear, prototypeWheels.rear.z * side, 0.84)),
      m.paint
    ),
  ]);
  const glass = canopy.map((s) => ({ ...s, hw: s.hw + 0.006 }));
  return [
    part("centre-body", lofted(centreBody), m.paint),
    ...fenders,
    part("canopy", lofted(canopy), m.paint),
    part("windscreen", loft(glass, 1.13, 0.25), m.glass),
  ];
}

/**
 * The engine cover behind the cockpit, and the upright fin along its top,
 * with the accent pinstripe on the fin's top edge (DESIGN.md).
 */
export function buildPrototypeEngineCover(m: CarMaterials): Mesh[] {
  const fin = plate(
    roundedOutline([
      [-0.45, 0.96, 0.05],
      [-0.7, 1.22, 0.08],
      [-2.3, 1.12, 0.06],
      [-2.4, 0.66, 0.02],
      [-1.2, 0.82, 0.02],
    ]),
    0.012,
    0.003
  );
  const stripe = new BoxGeometry(1.62, 0.008, 0.014);
  stripe.rotateZ(Math.atan2(1.22 - 1.12, -0.7 + 2.3));
  stripe.translate(-1.5, 1.172, 0);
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
