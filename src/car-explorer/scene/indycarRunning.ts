// The IndyCar Reference Car's wheels, suspension, steering and brakes. Its
// 15-inch wheels are smaller than the F1 car's, with much wider rears.
// Car axes: x forward, y up, z to the right. Units are metres.
import { BoxGeometry, CylinderGeometry, Vector3, type Mesh } from "three";
import { strut, tube, type Point } from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";
import {
  buildSteeringWheel,
  members,
  rimScale,
  uprights,
  type Link,
  type SpokeDesign,
  type WheelLayout,
} from "./running.ts";
import { at, box, coil, rod, type Winding } from "./shapes.ts";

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
/** The right-hand end of the steering rack, where a track rod joins it. */
export const RACK_END: Point = [1.6, 0.27, 0.17];
const trackRod: Link = ["track-rod", RACK_END, [1.58, 0.28, 0.69]];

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

const UPRIGHT = { height: 0.32, y: 0.32 } as const;

/** Front upper and lower wishbones, both sides. */
export function buildIndycarFrontWishbones(m: CarMaterials): Mesh[] {
  return members(frontWishbones, m);
}

/** Front pushrods, from the lower wishbones up into the chassis. */
export function buildIndycarFrontPushrods(m: CarMaterials): Mesh[] {
  return members([frontPushrod], m);
}

/** An axle's uprights, each with the hub that carries its wheel. */
function uprightsAndHubs(axle: "front" | "rear", m: CarMaterials): Mesh[] {
  const { x, z, tyreRadius } = indycarWheels[axle];
  const upright = (axle === "front" ? frontHubs : rearHubs).lower;
  const face = upright[2] + 0.055;
  const hub = (name: string, radius: number, from: number, to: number) =>
    sides.map((side) =>
      rod(
        `${axle}-${name}-${sideName(side)}`,
        at(x, tyreRadius, from * side),
        at(x, tyreRadius, to * side),
        radius,
        m.metal
      )
    );
  return [
    ...uprights(upright, UPRIGHT, m),
    ...hub("bearing-housing", 0.062, face - 0.06, face + 0.012),
    ...hub("hub", 0.034, face, z + 0.03),
    ...hub("hub-flange", 0.055, z - 0.005, z + 0.007),
  ];
}

/** Front uprights and hubs, which carry the wheel and brake. */
export function buildIndycarFrontUprights(m: CarMaterials): Mesh[] {
  return uprightsAndHubs("front", m);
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

/** Rear uprights and hubs. */
export function buildIndycarRearUprights(m: CarMaterials): Mesh[] {
  return uprightsAndHubs("rear", m);
}

/** The links from the rack, and the arms on the uprights they turn. */
export function buildIndycarSteeringArms(m: CarMaterials): Mesh[] {
  const [, , [x, y, z]] = trackRod;
  return [
    ...members([trackRod], m),
    ...sides.map((side) =>
      box(
        `steering-arm-${sideName(side)}`,
        [x - AXLES.front, 0.03, 0.02],
        [(x + AXLES.front) / 2, y, (z + 0.012) * side],
        m.metal
      )
    ),
  ];
}

/** The steering wheel inside the cockpit, with the gear paddles behind it. */
export function buildIndycarSteeringWheel(m: CarMaterials): Mesh[] {
  const [x, y] = [0.5, 0.58];
  return [
    ...buildSteeringWheel([x, y, 0], m),
    ...sides.map((side) =>
      box(
        `shift-paddle-${sideName(side)}`,
        [0.005, 0.05, 0.05],
        [x + 0.035, y + 0.005, 0.085 * side],
        m.carbon,
        -0.35
      )
    ),
  ];
}

/**
 * The inboard end of one axle's suspension, on the right: a rocker that the
 * pushrod turns, and a damper from it to the chassis with a spring round it.
 * The third spring joins the two rockers' work on the centre line, and the
 * anti-roll bar ties them together.
 */
interface Inboard {
  readonly axle: "front" | "rear";
  readonly rocker: Point;
  readonly damper: readonly [Point, Point];
  readonly third: readonly [Point, Point];
  readonly bar: Point;
}

const frontInboard: Inboard = {
  axle: "front",
  rocker: [1.38, 0.495, 0.13],
  damper: [
    [1.36, 0.485, 0.1],
    [1.12, 0.485, 0.11],
  ],
  third: [
    [1.36, 0.485, 0],
    [1.16, 0.485, 0],
  ],
  bar: [1.5, 0.43, 0.15],
};

const rearInboard: Inboard = {
  axle: "rear",
  rocker: [-1.45, 0.385, 0.09],
  damper: [
    [-1.42, 0.39, 0.072],
    [-1.16, 0.41, 0.09],
  ],
  third: [
    [-1.42, 0.415, 0],
    [-1.2, 0.43, 0],
  ],
  bar: [-1.12, 0.405, 0.1],
};

const cornerSpring: Winding = { radius: 0.03, wire: 0.005, turns: 7 };
const thirdSpringWinding: Winding = { radius: 0.022, wire: 0.004, turns: 7 };

const mirrored = ([x, y, z]: Point, side: 1 | -1) =>
  new Vector3(x, y, z * side);

function rockers({ axle, rocker, damper }: Inboard, m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const centre = mirrored(rocker, side);
    return [
      part(
        `${axle}-rocker-${sideName(side)}`,
        new BoxGeometry(0.03, 0.05, 0.075).translate(
          centre.x,
          centre.y,
          centre.z
        ),
        m.metal
      ),
      rod(
        `${axle}-rocker-pivot-${sideName(side)}`,
        centre,
        mirrored(damper[0], side),
        0.012,
        m.rim
      ),
    ];
  });
}

function dampers({ axle, damper: [a, b] }: Inboard, m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    const from = mirrored(a, side);
    const to = mirrored(b, side);
    return [
      rod(`${axle}-damper-rod-${s}`, from, to, 0.007, m.metal),
      rod(
        `${axle}-damper-body-${s}`,
        from.clone().lerp(to, 0.42),
        to,
        0.019,
        m.carbonMatte
      ),
      rod(
        `${axle}-damper-adjuster-${s}`,
        from.clone().lerp(to, 0.9),
        from.clone().lerp(to, 0.97),
        0.023,
        m.metal
      ),
    ];
  });
}

function springs({ axle, damper: [a, b] }: Inboard, m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const from = mirrored(a, side);
    const to = mirrored(b, side);
    return coil(
      `${axle}-spring-${sideName(side)}`,
      from.clone().lerp(to, 0.12),
      from.clone().lerp(to, 0.75),
      cornerSpring,
      m
    );
  });
}

function thirdSpring({ axle, third: [a, b] }: Inboard, m: CarMaterials) {
  const from = new Vector3(...a);
  const to = new Vector3(...b);
  return [
    rod(`${axle}-third-spring-shaft`, from, to, 0.008, m.metal),
    ...coil(
      `${axle}-third-spring`,
      from.clone().lerp(to, 0.1),
      from.clone().lerp(to, 0.9),
      thirdSpringWinding,
      m
    ),
  ];
}

function antiRollBar({ axle, bar, rocker }: Inboard, m: CarMaterials): Mesh[] {
  return [
    rod(
      `${axle}-anti-roll-bar`,
      mirrored(bar, 1),
      mirrored(bar, -1),
      0.011,
      m.metal
    ),
    ...sides.map((side) =>
      rod(
        `${axle}-anti-roll-bar-blade-${sideName(side)}`,
        mirrored(bar, side),
        mirrored(rocker, side),
        0.006,
        m.metal
      )
    ),
  ];
}

/** Front rockers, which turn the pushrods' movement into the dampers'. */
export const buildIndycarFrontRockers = (m: CarMaterials) =>
  rockers(frontInboard, m);
/** Front dampers, one to each corner, lying along the top of the chassis. */
export const buildIndycarFrontDampers = (m: CarMaterials) =>
  dampers(frontInboard, m);
/** The coil spring round each front damper. */
export const buildIndycarFrontSprings = (m: CarMaterials) =>
  springs(frontInboard, m);
/** The front third spring, on the centre line between the dampers. */
export const buildIndycarFrontThirdSpring = (m: CarMaterials) =>
  thirdSpring(frontInboard, m);
/** The front anti-roll bar, across the chassis between the rockers. */
export const buildIndycarFrontAntiRollBar = (m: CarMaterials) =>
  antiRollBar(frontInboard, m);

/** Rear rockers, above the gearbox. */
export const buildIndycarRearRockers = (m: CarMaterials) =>
  rockers(rearInboard, m);
/** Rear dampers, one to each corner, lying along the top of the gearbox. */
export const buildIndycarRearDampers = (m: CarMaterials) =>
  dampers(rearInboard, m);
/** The coil spring round each rear damper. */
export const buildIndycarRearSprings = (m: CarMaterials) =>
  springs(rearInboard, m);
/** The rear third spring, on the centre line between the dampers. */
export const buildIndycarRearThirdSpring = (m: CarMaterials) =>
  thirdSpring(rearInboard, m);
/** The rear anti-roll bar, across the car above the gearbox. */
export const buildIndycarRearAntiRollBar = (m: CarMaterials) =>
  antiRollBar(rearInboard, m);

/** The one weight jacker, on the end of the right rear damper. */
export function buildIndycarWeightJacker(m: CarMaterials): Mesh[] {
  const [a, b] = rearInboard.damper;
  const from = new Vector3(...a);
  const to = new Vector3(...b);
  return [
    rod(
      "weight-jacker",
      from.clone().lerp(to, 0.77),
      from.clone().lerp(to, 0.88),
      0.031,
      m.metal
    ),
    rod(
      "weight-jacker-ring",
      from.clone().lerp(to, 0.8),
      from.clone().lerp(to, 0.83),
      0.034,
      m.rim
    ),
  ];
}

/**
 * Five broad, bright spokes that each fork towards the rim, dished in from a
 * polished lip, so the small 15-inch wheel stands out inside its deep tyre.
 */
export const fiveTwinSpokes: SpokeDesign = (wheel, m) => {
  const face = -wheel.width / 2;
  const reach = 0.212 * rimScale(wheel);
  const polar = (angle: number, radius: number, y: number) =>
    new Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
  const lip = new CylinderGeometry(
    reach + 0.016,
    reach - 0.004,
    0.05,
    72,
    1,
    true
  );
  lip.scale(1, -1, 1).translate(0, face + 0.05, 0);
  const spokes = Array.from({ length: 5 }, (_, i) => {
    const a = (i / 5) * Math.PI * 2 + Math.PI / 2;
    const fork = polar(a, 0.095, face + 0.052);
    return [
      strut(polar(a, 0.04, face + 0.04), fork, 0.058, 0.026),
      ...[-0.27, 0.27].map((turn) =>
        strut(fork, polar(a + turn, reach, face + 0.07), 0.03, 0.022)
      ),
    ].map((geometry, k) => part(`spoke-${i + 1}-${k + 1}`, geometry, m.metal));
  });
  return [part("rim-dish", lip, m.metal), ...spokes.flat()];
};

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
