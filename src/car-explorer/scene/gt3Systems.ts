// The GT3 car's drivetrain, driver aids, running gear, fuel system and
// cockpit (ADR-0001, ADR-0002, ADR-0004). Like gt3Car.ts, these builders
// are for the kind of car, not for one Series.
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  CylinderGeometry,
  Quaternion,
  TorusGeometry,
  Vector3,
  type Mesh,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { plate, roundedOutline, tube, type Point } from "./geometry.ts";
import { GT3_AXLES, GT3_BODY_HALF_WIDTH } from "./gt3Car.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";

type Material = CarMaterials[keyof CarMaterials];

const at = (x: number, y: number, z: number) => new Vector3(x, y, z);

/** The driver sits on the left; the passenger side, on the right, carries the ballast. */
const DRIVER_Z = -0.36;
const PASSENGER_Z = 0.36;

/** Where each hub sits inside its wheel, on the right side. */
const HUB_Z = 0.64;

/** A rounded box of the given size, centred at `centre`. */
function box(
  name: string,
  size: Point,
  centre: Point,
  material: Material
): Mesh {
  const radius = Math.min(0.012, ...size.map((s) => s / 3));
  const geometry = new RoundedBoxGeometry(...size, 2, radius);
  geometry.translate(...centre);
  return part(name, geometry, material);
}

/** A cylinder of `radius` along the line from a to b. */
function rod(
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

// Engine ---------------------------------------------------------------------

/**
 * The exhaust: a pipe from each bank of the engine, down and back under the
 * floor to an exit in the sill ahead of each rear wheel.
 */
export function buildGt3Exhaust(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    const manifold = at(0.95, 0.36, 0.3 * side);
    const under = at(0.55, 0.16, 0.42 * side);
    const exit = at(-0.62, 0.17, (GT3_BODY_HALF_WIDTH - 0.04) * side);
    const tip = new CylinderGeometry(0.045, 0.045, 0.08, 24);
    tip.rotateX(Math.PI / 2);
    tip.translate(exit.x, exit.y, (GT3_BODY_HALF_WIDTH - 0.02) * side);
    return [
      rod(`exhaust-manifold-${s}`, manifold, under, 0.032, m.metal),
      rod(`exhaust-pipe-${s}`, under, exit, 0.035, m.metal),
      part(`exhaust-tip-${s}`, tip, m.duct),
    ];
  });
}

// Transmission ---------------------------------------------------------------

/** The gearbox and differential, in one case between the rear wheels. */
const GEARBOX = { x: GT3_AXLES.rear + 0.05, y: 0.34 } as const;

/** The gearbox: its case and the differential housing on its side. */
export function buildGt3Gearbox(m: CarMaterials): Mesh[] {
  const diff = new CylinderGeometry(0.13, 0.13, 0.34, 32);
  diff.rotateX(Math.PI / 2);
  diff.translate(GT3_AXLES.rear, GEARBOX.y, 0);
  return [
    box(
      "gearbox-case",
      [0.5, 0.26, 0.26],
      [GEARBOX.x + 0.3, GEARBOX.y + 0.02, 0],
      m.metal
    ),
    part("differential-housing", diff, m.metal),
  ];
}

/** The propshaft from the back of the engine to the gearbox. */
export function buildGt3Propshaft(m: CarMaterials): Mesh[] {
  return [
    rod(
      "propshaft",
      at(0.62, 0.3, 0),
      at(GEARBOX.x + 0.56, GEARBOX.y, 0),
      0.035,
      m.metal
    ),
  ];
}

/** A driveshaft from the differential to each rear hub, with its torquemeter. */
export function buildGt3Driveshafts(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    const inner = at(GT3_AXLES.rear, GEARBOX.y, 0.17 * side);
    const hub = at(GT3_AXLES.rear, 0.36, HUB_Z * side);
    const meter = new CylinderGeometry(0.055, 0.055, 0.07, 28);
    meter.rotateX(Math.PI / 2);
    meter.translate(GT3_AXLES.rear, 0.345, 0.34 * side);
    return [
      rod(`driveshaft-${s}`, inner, hub, 0.03, m.metal),
      part(`torquemeter-${s}`, meter, m.carbonMatte),
    ];
  });
}

// Driver aids ----------------------------------------------------------------

/** The ABS: its hydraulic unit at the front, with brake lines out to each front wheel. */
export function buildGt3Abs(m: CarMaterials): Mesh[] {
  const unit = at(1.78, 0.5, 0.42);
  const lines = sides.map((side) =>
    tube(
      `abs-line-${sideName(side)}`,
      unit,
      at(GT3_AXLES.front + 0.05, 0.42, (HUB_Z - 0.04) * side),
      m,
      0.012
    )
  );
  return [
    box("abs-unit", [0.16, 0.12, 0.14], [unit.x, unit.y, unit.z], m.metal),
    box(
      "abs-valve-block",
      [0.1, 0.06, 0.1],
      [unit.x, unit.y + 0.09, unit.z],
      m.carbonMatte
    ),
    ...lines,
  ];
}

/** The traction control unit, on the passenger side of the dashboard. */
export function buildGt3TractionControl(m: CarMaterials): Mesh[] {
  return [
    box(
      "traction-control-unit",
      [0.16, 0.06, 0.2],
      [0.55, 0.46, PASSENGER_Z],
      m.carbonMatte
    ),
  ];
}

// Suspension and steering ----------------------------------------------------

/** A coil spring wound along the line from a to b. */
function coil(name: string, a: Vector3, b: Vector3, m: CarMaterials): Mesh[] {
  const axis = new Vector3().subVectors(b, a);
  const turn = new Quaternion().setFromUnitVectors(
    new Vector3(0, 0, 1),
    axis.clone().normalize()
  );
  const turns = 6;
  return Array.from({ length: turns }, (_, i) => {
    const centre = a.clone().addScaledVector(axis, (i + 0.5) / turns);
    const ring = new TorusGeometry(0.048, 0.008, 6, 24);
    ring.applyQuaternion(turn);
    ring.translate(centre.x, centre.y, centre.z);
    return part(`${name}-coil-${i + 1}`, ring, m.rim);
  });
}

/** Double wishbones, an upright and a coil-over damper at both ends of an axle. */
function corner(axleX: number, m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    const hub = (y: number) => at(axleX, y, HUB_Z * side);
    const inboard = (dx: number, y: number, z: number) =>
      at(axleX + dx, y, z * side);
    const low = at(axleX - 0.06, 0.22, 0.56 * side);
    const high = at(axleX - 0.06, 0.66, 0.4 * side);
    return [
      tube(
        `lower-arm-front-${s}`,
        inboard(0.24, 0.18, 0.24),
        hub(0.18),
        m,
        0.03
      ),
      tube(
        `lower-arm-rear-${s}`,
        inboard(-0.24, 0.18, 0.24),
        hub(0.18),
        m,
        0.03
      ),
      tube(
        `upper-arm-front-${s}`,
        inboard(0.18, 0.54, 0.32),
        hub(0.54),
        m,
        0.026
      ),
      tube(
        `upper-arm-rear-${s}`,
        inboard(-0.18, 0.54, 0.32),
        hub(0.54),
        m,
        0.026
      ),
      part(
        `upright-${s}`,
        new CylinderGeometry(0.035, 0.035, 0.4, 16).translate(
          axleX,
          0.36,
          HUB_Z * side
        ),
        m.rim
      ),
      tube(`damper-${s}`, low, high, m, 0.032),
      ...coil(
        `spring-${s}`,
        low.clone().lerp(high, 0.2),
        low.clone().lerp(high, 0.8),
        m
      ),
    ];
  });
}

/** The front wishbones, uprights and coil-over dampers. */
export function buildGt3FrontSuspension(m: CarMaterials): Mesh[] {
  return corner(GT3_AXLES.front, m);
}

/** The rear wishbones, uprights and coil-over dampers. */
export function buildGt3RearSuspension(m: CarMaterials): Mesh[] {
  return corner(GT3_AXLES.rear, m);
}

/** Where the steering wheel's hub sits, in front of the driver. */
const WHEEL_HUB = at(0.12, 0.72, DRIVER_Z);

/** Where the rack sits across the car, ahead of the front axle. */
const RACK = { x: GT3_AXLES.front + 0.16, y: 0.3, halfWidth: 0.4 } as const;

/** The steering wheel, column, rack and the track rods out to the front uprights. */
export function buildGt3Steering(m: CarMaterials): Mesh[] {
  const rim = new TorusGeometry(0.16, 0.018, 10, 48);
  rim.rotateY(Math.PI / 2);
  rim.rotateZ(0.3);
  rim.translate(WHEEL_HUB.x, WHEEL_HUB.y, WHEEL_HUB.z);
  const rack = new CylinderGeometry(0.028, 0.028, RACK.halfWidth * 2, 20);
  rack.rotateX(Math.PI / 2);
  rack.translate(RACK.x, RACK.y, 0);
  const trackRods = sides.map((side) =>
    tube(
      `track-rod-${sideName(side)}`,
      at(RACK.x, RACK.y, RACK.halfWidth * side),
      at(GT3_AXLES.front + 0.12, RACK.y + 0.02, (HUB_Z - 0.03) * side),
      m,
      0.02
    )
  );
  return [
    part("steering-wheel", rim, m.carbonMatte),
    tube(
      "steering-column",
      WHEEL_HUB.clone().add(new Vector3(0.04, -0.01, 0)),
      at(RACK.x - 0.02, RACK.y + 0.04, -0.2),
      m,
      0.03
    ),
    part("steering-rack", rack, m.rim),
    ...trackRods,
  ];
}

// Wheels and tyres -----------------------------------------------------------

/** The air jacks: one at the front, two at the back, with the air inlet on the left. */
export function buildGt3AirJacks(m: CarMaterials): Mesh[] {
  const jack = (name: string, x: number, z: number) =>
    part(
      name,
      new CylinderGeometry(0.035, 0.035, 0.44, 20).translate(x, 0.32, z),
      m.metal
    );
  const inlet = new CylinderGeometry(0.03, 0.03, 0.05, 20);
  inlet.rotateX(Math.PI / 2);
  inlet.translate(-1.95, 0.9, -(GT3_BODY_HALF_WIDTH + 0.01));
  return [
    jack("air-jack-front", 1.95, 0),
    ...sides.map((side) =>
      jack(`air-jack-rear-${sideName(side)}`, -1.75, 0.42 * side)
    ),
    part("air-jack-inlet", inlet, m.duct),
  ];
}

// Fuel and energy ------------------------------------------------------------

/** The fuel tank, low in the car ahead of the rear axle. */
export function buildGt3FuelTank(m: CarMaterials): Mesh[] {
  return [box("fuel-tank", [0.42, 0.3, 0.9], [-0.86, 0.3, 0], m.carbonMatte)];
}

/** The refuelling couplings, one in each rear side window. */
export function buildGt3RefuellingCouplings(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    const z = 0.74 * side;
    const cap = new CylinderGeometry(0.045, 0.045, 0.05, 24);
    cap.rotateX(Math.PI / 2);
    cap.translate(-1.25, 0.98, z);
    const flange = new TorusGeometry(0.055, 0.008, 8, 32);
    flange.translate(-1.25, 0.98, z + 0.025 * side);
    return [
      part(`refuelling-coupling-${s}`, cap, m.metal),
      part(`coupling-flange-${s}`, flange, m.duct),
    ];
  });
}

/** The fuel flow meter on the feed line from the tank, ahead of the engine's high-pressure pump. */
export function buildGt3FuelFlowMeter(m: CarMaterials): Mesh[] {
  const meter = new CylinderGeometry(0.04, 0.04, 0.12, 24);
  meter.rotateZ(Math.PI / 2);
  meter.translate(0.45, 0.24, 0.2);
  return [
    part("fuel-flow-meter", meter, m.metal),
    tube("fuel-feed-line", at(-0.64, 0.2, 0.2), at(0.39, 0.24, 0.2), m, 0.014),
  ];
}

// Cockpit and electronics ----------------------------------------------------

/** The ballast box on the floor of the passenger side, with its sealed plates. */
export function buildGt3BallastBox(m: CarMaterials): Mesh[] {
  return [
    box("ballast-box", [0.42, 0.12, 0.34], [-0.45, 0.16, PASSENGER_Z], m.duct),
    box(
      "ballast-plates",
      [0.36, 0.06, 0.28],
      [-0.45, 0.25, PASSENGER_Z],
      m.metal
    ),
  ];
}

/** The data logger, on the passenger side of the dashboard. */
export function buildGt3DataLogger(m: CarMaterials): Mesh[] {
  return [
    box(
      "data-logger",
      [0.2, 0.08, 0.22],
      [0.5, 0.6, PASSENGER_Z],
      m.carbonMatte
    ),
  ];
}

/** The lit display panel on each door. */
export function buildGt3DisplayPanels(m: CarMaterials): Mesh[] {
  return sides.map((side) => {
    const panel = plate(
      roundedOutline([
        [0.15, 0.56, 0.02],
        [-0.35, 0.56, 0.02],
        [-0.35, 0.7, 0.02],
        [0.15, 0.7, 0.02],
      ]),
      0.006,
      0.002
    );
    panel.translate(0, 0, (GT3_BODY_HALF_WIDTH + 0.004) * side);
    return part(`door-display-panel-${sideName(side)}`, panel, m.marking);
  });
}

/** The air conditioning unit under the dashboard, with a duct to the driver. */
export function buildGt3AirConditioning(m: CarMaterials): Mesh[] {
  return [
    box("air-conditioning-unit", [0.22, 0.16, 0.3], [0.4, 0.56, 0.05], m.metal),
    tube(
      "air-conditioning-duct",
      at(0.32, 0.56, -0.1),
      at(0.02, 0.5, DRIVER_Z + 0.12),
      m,
      0.05
    ),
  ];
}
