// The IndyCar Reference Car's wheels, suspension, steering and brakes. Its
// 15-inch wheels are smaller than the F1 car's, with much wider rears.
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  BoxGeometry,
  CylinderGeometry,
  TorusGeometry,
  Vector3,
  type Mesh,
} from "three";
import { tube, type Point } from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";
import { members, type Link, type WheelLayout } from "./running.ts";

/** Where the axles sit: a 3.05 m wheelbase, inside the 2.985 to 3.086 m allowed. */
export const AXLES = { front: 1.45, rear: -1.6 } as const;

/** A 15-inch wheel's rim radius. */
const RIM_RADIUS = 0.1905;

/**
 * The wheels, 1.935 m wide over the front tyres and 1.94 m over the rears:
 * 10-inch front rims with 25.5-inch tyres, 14-inch rear rims with 27-inch
 * tyres (docs/research/indycar.md, "Dimensions").
 */
export const indycarWheels = {
  front: {
    x: AXLES.front,
    z: 0.825,
    width: 0.285,
    tyreRadius: 0.324,
    rimRadius: RIM_RADIUS,
    disc: 0.15,
  },
  rear: {
    x: AXLES.rear,
    z: 0.78,
    width: 0.38,
    tyreRadius: 0.343,
    rimRadius: RIM_RADIUS,
    disc: 0.15,
  },
} as const satisfies WheelLayout;

const frontHubs = {
  lower: [AXLES.front, 0.17, 0.7],
  upper: [AXLES.front - 0.01, 0.46, 0.69],
} as const satisfies Record<string, Point>;

const rearHubs = {
  lower: [AXLES.rear, 0.17, 0.62],
  upper: [AXLES.rear, 0.48, 0.61],
} as const satisfies Record<string, Point>;

const frontWishbones: readonly Link[] = [
  ["lower-wishbone-front-leg", [1.74, 0.17, 0.16], frontHubs.lower],
  ["lower-wishbone-rear-leg", [1.06, 0.17, 0.24], frontHubs.lower],
  ["upper-wishbone-front-leg", [1.64, 0.43, 0.17], frontHubs.upper],
  ["upper-wishbone-rear-leg", [1.14, 0.48, 0.23], frontHubs.upper],
];
const frontPushrod: Link = [
  "pushrod",
  [AXLES.front, 0.2, 0.66],
  [1.38, 0.52, 0.18],
];
const trackRod: Link = ["track-rod", [1.6, 0.27, 0.17], [1.58, 0.28, 0.69]];

const rearWishbones: readonly Link[] = [
  ["lower-wishbone-front-leg", [-1.22, 0.17, 0.18], rearHubs.lower],
  ["lower-wishbone-rear-leg", [-1.9, 0.2, 0.09], rearHubs.lower],
  ["upper-wishbone-front-leg", [-1.28, 0.42, 0.13], rearHubs.upper],
  ["upper-wishbone-rear-leg", [-1.86, 0.36, 0.08], rearHubs.upper],
];
const rearPushrod: Link = [
  "pushrod",
  [AXLES.rear, 0.2, 0.58],
  [-1.46, 0.43, 0.11],
];
const toeLink: Link = ["toe-link", [-1.84, 0.27, 0.09], [-1.8, 0.28, 0.61]];

function uprights([x, , z]: Point, m: CarMaterials): Mesh[] {
  return sides.map((side) =>
    part(
      `upright-${sideName(side)}`,
      new BoxGeometry(0.1, 0.32, 0.05).translate(x, 0.32, (z + 0.02) * side),
      m.carbonMatte
    )
  );
}

/** Front upper and lower wishbones, both sides. */
export function buildIndycarFrontWishbones(m: CarMaterials): Mesh[] {
  return members(frontWishbones, m);
}

/** Front pushrods, from the lower wishbones up into the chassis. */
export function buildIndycarFrontPushrods(m: CarMaterials): Mesh[] {
  return members([frontPushrod], m);
}

/** Front uprights, which carry the wheel and brake. */
export function buildIndycarFrontUprights(m: CarMaterials): Mesh[] {
  return uprights(frontHubs.lower, m);
}

/** Rear upper and lower wishbones, both sides. */
export function buildIndycarRearWishbones(m: CarMaterials): Mesh[] {
  return members(rearWishbones, m);
}

/** Rear pushrods, from the lower wishbones up beside the gearbox. */
export function buildIndycarRearPushrods(m: CarMaterials): Mesh[] {
  return members([rearPushrod], m);
}

/** Rear toe links, which hold the rear wheels' alignment. */
export function buildIndycarToeLinks(m: CarMaterials): Mesh[] {
  return members([toeLink], m);
}

/** Rear uprights. */
export function buildIndycarRearUprights(m: CarMaterials): Mesh[] {
  return uprights(rearHubs.lower, m);
}

/** The track rods, from the rack out to the front uprights. */
export function buildIndycarTrackRods(m: CarMaterials): Mesh[] {
  return members([trackRod], m);
}

/** The steering wheel, inside the cockpit behind the aeroscreen. */
export function buildIndycarSteeringWheel(m: CarMaterials): Mesh[] {
  const tilt = -0.35;
  const rim = new TorusGeometry(0.125, 0.014, 10, 48);
  rim
    .scale(1, 0.66, 1)
    .rotateY(Math.PI / 2)
    .rotateZ(tilt);
  rim.translate(0.5, 0.58, 0);
  const display = new BoxGeometry(0.03, 0.08, 0.14).rotateZ(tilt);
  display.translate(0.505, 0.58, 0);
  return [
    part("steering-wheel", rim, m.carbonMatte),
    part("steering-wheel-display", display, m.void),
  ];
}

/**
 * The plain backing plates behind the brakes, which take the place of the
 * cooling ducts in the superspeedway setup.
 */
export function buildIndycarBackingPlates(m: CarMaterials): Mesh[] {
  return [indycarWheels.front, indycarWheels.rear].flatMap((wheel) =>
    sides.map((side) =>
      part(
        `brake-backing-plate-${wheel.x > 0 ? "front" : "rear"}-${sideName(side)}`,
        new CylinderGeometry(0.17, 0.17, 0.012, 48)
          .rotateX(Math.PI / 2)
          .translate(
            wheel.x,
            wheel.tyreRadius,
            (wheel.z - wheel.width / 2 + 0.03) * side
          ),
        m.carbonMatte
      )
    )
  );
}

/**
 * The wheel restraints: tethers that run beside the wishbones and tie each
 * wheel's upright to the car.
 */
export function buildIndycarWheelRestraints(m: CarMaterials): Mesh[] {
  const along = [...frontWishbones, ...rearWishbones].filter(([name]) =>
    name.endsWith("rear-leg")
  );
  const lift = 0.028;
  return along.flatMap(([name, [ax, ay, az], [bx, by, bz]]) =>
    sides.map((side) => {
      const axle = bx > 0 ? "front" : "rear";
      return tube(
        `wheel-restraint-${axle}-${name.split("-")[0] ?? ""}-${sideName(side)}`,
        new Vector3(ax, ay + lift, az * side),
        new Vector3(bx, by + lift, bz * side),
        m,
        0.013
      );
    })
  );
}

/** The driveshafts, from the gearbox out to the rear wheels. */
export function buildIndycarDriveshafts(m: CarMaterials): Mesh[] {
  return sides.map((side) =>
    tube(
      `driveshaft-${sideName(side)}`,
      new Vector3(AXLES.rear, 0.3, 0.1 * side),
      new Vector3(AXLES.rear, 0.32, 0.62 * side),
      m,
      0.04
    )
  );
}
