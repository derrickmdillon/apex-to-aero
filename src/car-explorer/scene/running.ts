// Running gear. The wheel, tyre and brake builders serve every Reference
// Car, each drawing at the WheelLayout it is given; the suspension and
// steering builders below them are the F1 car's.
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  BoxGeometry,
  CylinderGeometry,
  Group,
  LatheGeometry,
  SplineCurve,
  TorusGeometry,
  Vector2,
  Vector3,
  type Mesh,
} from "three";
import { strut, type Point } from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { assembly, part, sideName, sides } from "./parts.ts";

/** Tyre outer radius on an 18-inch wheel: a 0.72 m tyre. */
export const TYRE_RADIUS = 0.36;
/** The rim radius the wheel's own shape is drawn at; others scale from it. */
const RIM_RADIUS = 0.2286;

/** An 18-inch wheel and its tyre, for a WheelLayout's axles. */
export const EIGHTEEN_INCH = {
  tyreRadius: TYRE_RADIUS,
  rimRadius: RIM_RADIUS,
} as const;

type Axle = "front" | "rear";

/** One axle's wheels, in metres: where they sit and how big they are. */
export interface AxleWheels {
  readonly x: number;
  /** The middle of the right-hand tyre, from the car's centre line. */
  readonly z: number;
  /** The tyre's width. */
  readonly width: number;
  readonly tyreRadius: number;
  readonly rimRadius: number;
  /** The brake disc's radius. */
  readonly disc: number;
}

/** Where a car's wheels sit, and their sizes. */
export type WheelLayout = Readonly<Record<Axle, AxleWheels>>;

/** The F1 car's axle positions, tyre widths and brake disc radii (Article C11.3). */
export const f1Wheels = {
  front: { x: 1.8, z: 0.85, width: 0.305, disc: 0.165, ...EIGHTEEN_INCH },
  rear: { x: -1.8, z: 0.81, width: 0.38, disc: 0.135, ...EIGHTEEN_INCH },
} as const satisfies WheelLayout;

/** Tyre profile for a lathe around y: bead, bulged sidewall, slick tread. */
function tyreProfile({ width, tyreRadius, rimRadius }: AxleWheels): Vector2[] {
  const h = width / 2;
  const r = rimRadius;
  const R = tyreRadius;
  const control = [
    [r + 0.006, -h + 0.016],
    [r + 0.03, -h + 0.002],
    [r + 0.065, -h - 0.006],
    [R - 0.05, -h - 0.004],
    [R - 0.022, -h + 0.012],
    [R - 0.005, -h + 0.045],
    [R, -h + 0.09],
    [R + 0.002, 0],
    [R, h - 0.09],
    [R - 0.005, h - 0.045],
    [R - 0.022, h - 0.012],
    [R - 0.05, h + 0.004],
    [r + 0.065, h + 0.006],
    [r + 0.03, h - 0.002],
    [r + 0.006, h - 0.016],
  ].map(([a = 0, b = 0]) => new Vector2(a, b));
  return new SplineCurve(control).getPoints(90);
}

/** How a wheel's radii scale from the 18-inch wheel they are drawn at. */
export const rimScale = ({ rimRadius }: AxleWheels) => rimRadius / RIM_RADIUS;

function rimProfile(wheel: AxleWheels): Vector2[] {
  const h = wheel.width / 2;
  const k = rimScale(wheel);
  return [
    [0.2, -h + 0.025],
    [0.232, -h + 0.02],
    [0.236, -h + 0.028],
    [0.226, -h + 0.04],
    [0.214, -h + 0.07],
    [0.212, h - 0.06],
    [0.226, h - 0.035],
    [0.234, h - 0.022],
  ].map(([a = 0, b = 0]) => new Vector2(a * k, b));
}

/** Draws a wheel's spokes, in wheel space (see `atEachWheel`). */
export type SpokeDesign = (wheel: AxleWheels, m: CarMaterials) => Mesh[];

/** Ten slim, dark spokes, for the cars on 18-inch wheels. */
export const tenSpokes: SpokeDesign = (wheel, m) => {
  const y = -wheel.width / 2 + 0.055;
  const k = rimScale(wheel);
  return Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    const dir = new Vector3(Math.cos(a), 0, Math.sin(a));
    return part(
      `spoke-${i + 1}`,
      strut(
        dir
          .clone()
          .multiplyScalar(0.055)
          .setY(y - 0.012),
        dir
          .clone()
          .multiplyScalar(0.214 * k)
          .setY(y + 0.012),
        0.04,
        0.02
      ),
      m.rim
    );
  });
};

/** What a wheel-mounted builder knows about the corner it draws. */
interface Corner {
  readonly side: 1 | -1;
  readonly wheel: AxleWheels;
}

/**
 * Draws something at each of the four wheels. `make` works in wheel space:
 * the axle along y, with -y outboard (the wheel nut) and +y inboard; local z
 * points up on both sides.
 */
function atEachWheel(
  layout: WheelLayout,
  name: string,
  make: (corner: Corner) => Mesh[]
): Group[] {
  return (["front", "rear"] as const).flatMap((axle) =>
    sides.map((side) => {
      const a = layout[axle];
      const oriented = assembly("oriented", ...make({ side, wheel: a }));
      oriented.rotation.x = (-Math.PI / 2) * side;
      const wheel = assembly(`${name}-${axle}-${sideName(side)}`, oriented);
      wheel.position.set(a.x, a.tyreRadius, a.z * side);
      return wheel;
    })
  );
}

/** The four tyres, with their sidewall markings, laid out by `layout`. */
export function buildTyres(layout: WheelLayout, m: CarMaterials): Group[] {
  return atEachWheel(layout, "tyre", ({ wheel }) => [
    part("tyre", new LatheGeometry(tyreProfile(wheel), 96), m.tyre),
    part(
      "sidewall-band",
      new TorusGeometry(
        wheel.rimRadius + 0.56 * (wheel.tyreRadius - wheel.rimRadius),
        0.004,
        8,
        120
      )
        .rotateX(Math.PI / 2)
        .scale(1, 0.4, 1)
        .translate(0, -wheel.width / 2 - 0.0058, 0),
      m.marking
    ),
  ]);
}

/** Four wheel rims, with hubs, spokes and polished lips, laid out by `layout`. */
export function buildRims(
  layout: WheelLayout,
  spokes: SpokeDesign,
  m: CarMaterials
): Group[] {
  return atEachWheel(layout, "rim", ({ wheel }) => [
    part("rim", new LatheGeometry(rimProfile(wheel), 96), m.rim),
    part(
      "rim-lip",
      new TorusGeometry(0.232 * rimScale(wheel), 0.005, 8, 96)
        .rotateX(Math.PI / 2)
        .translate(0, -wheel.width / 2 + 0.022, 0),
      m.metal
    ),
    part(
      "hub",
      new CylinderGeometry(0.06, 0.07, 0.05, 32).translate(
        0,
        -wheel.width / 2 + 0.05,
        0
      ),
      m.rim
    ),
    ...spokes(wheel, m),
  ]);
}

/** The single wheel nut at the centre of each wheel, laid out by `layout`. */
export function buildWheelNuts(layout: WheelLayout, m: CarMaterials): Group[] {
  return atEachWheel(layout, "wheel-nut", ({ wheel }) => [
    part(
      "wheel-nut",
      new CylinderGeometry(0.032, 0.032, 0.04, 6).translate(
        0,
        -wheel.width / 2 + 0.025,
        0
      ),
      m.metal
    ),
  ]);
}

/** Where the brake disc sits along the axle, inboard of the spokes. */
const discY = (width: number) => width / 2 - 0.09;

/** The four carbon brake discs inside the wheels, laid out by `layout`. */
export function buildBrakeDiscs(layout: WheelLayout, m: CarMaterials): Group[] {
  return atEachWheel(layout, "brake-disc", ({ wheel: { width, disc } }) => [
    part(
      "brake-disc",
      new CylinderGeometry(disc, disc, 0.032, 48).translate(0, discY(width), 0),
      m.carbonMatte
    ),
    part(
      "brake-disc-bell",
      new CylinderGeometry(0.075, 0.075, 0.05, 32).translate(
        0,
        discY(width) - 0.03,
        0
      ),
      m.metal
    ),
  ]);
}

/** One calliper per wheel, gripping the top-rear of its disc, laid out by `layout`. */
export function buildCallipers(layout: WheelLayout, m: CarMaterials): Group[] {
  return atEachWheel(
    layout,
    "brake-calliper",
    ({ side, wheel: { width, disc } }) => {
      const calliper = new BoxGeometry(0.11, 0.07, 0.05);
      calliper.rotateY(0.6 * side);
      calliper.translate(-disc * 0.55, discY(width), disc * 0.85 * side);
      return [part("brake-calliper", calliper, m.metal)];
    }
  );
}

/** Two pads per wheel, one on each face of the disc under its calliper, laid out by `layout`. */
export function buildBrakePads(layout: WheelLayout, m: CarMaterials): Group[] {
  return atEachWheel(layout, "brake-pads", ({ side, wheel: { width, disc } }) =>
    [1, -1].map((face) => {
      const pad = new BoxGeometry(0.09, 0.011, 0.045);
      pad.rotateY(0.6 * side);
      pad.translate(
        -disc * 0.5,
        discY(width) + 0.022 * face,
        disc * 0.76 * side
      );
      return part(face > 0 ? "inner-pad" : "outer-pad", pad, m.rim);
    })
  );
}

/** The brake ducts: the drums around each brake that feed it cooling air, laid out by `layout`. */
export function buildBrakeDucts(layout: WheelLayout, m: CarMaterials): Group[] {
  return atEachWheel(layout, "brake-duct", ({ wheel }) => [
    part(
      "brake-duct",
      new CylinderGeometry(
        0.195 * rimScale(wheel),
        0.195 * rimScale(wheel),
        wheel.width - 0.11,
        48,
        1,
        true
      ).translate(0, 0.03, 0),
      m.carbonMatte
    ),
  ]);
}

/** A suspension member: its name, then its inboard and outboard ends on the right. */
export type Link = readonly [string, Point, Point];

const front = {
  wishbones: [
    ["lower-wishbone-front-leg", [2.08, 0.2, 0.14], [1.8, 0.19, 0.71]],
    ["lower-wishbone-rear-leg", [1.42, 0.2, 0.2], [1.8, 0.19, 0.71]],
    ["upper-wishbone-front-leg", [2.0, 0.44, 0.16], [1.78, 0.52, 0.69]],
    ["upper-wishbone-rear-leg", [1.45, 0.47, 0.21], [1.78, 0.52, 0.69]],
  ],
  pushrod: ["pushrod", [1.8, 0.22, 0.67], [1.6, 0.53, 0.18]],
  trackRod: ["track-rod", [1.93, 0.3, 0.16], [1.9, 0.31, 0.69]],
  hub: [1.8, 0.19, 0.71],
} as const satisfies Record<string, Link | readonly Link[] | Point>;

const rear = {
  wishbones: [
    ["lower-wishbone-front-leg", [-1.4, 0.17, 0.16], [-1.8, 0.17, 0.64]],
    ["lower-wishbone-rear-leg", [-2.05, 0.17, 0.12], [-1.8, 0.17, 0.64]],
    ["upper-wishbone-front-leg", [-1.5, 0.5, 0.14], [-1.8, 0.53, 0.62]],
    ["upper-wishbone-rear-leg", [-2.0, 0.46, 0.1], [-1.8, 0.53, 0.62]],
  ],
  pullrod: ["pullrod", [-1.77, 0.5, 0.6], [-1.6, 0.2, 0.13]],
  toeLink: ["toe-link", [-2.0, 0.3, 0.11], [-1.98, 0.32, 0.62]],
  hub: [-1.8, 0.17, 0.64],
} as const satisfies Record<string, Link | readonly Link[] | Point>;

const onSide = ([x, y, z]: Point, side: 1 | -1) => new Vector3(x, y, z * side);

/** Both sides' copies of the given suspension members, as carbon struts. */
export function members(links: readonly Link[], m: CarMaterials): Mesh[] {
  return sides.flatMap((side) =>
    links.map(([name, a, b]) =>
      part(
        `${name}-${sideName(side)}`,
        strut(onSide(a, side), onSide(b, side), 0.05, 0.02),
        m.carbon
      )
    )
  );
}

const F1_UPRIGHT = { height: 0.36, y: 0.36 } as const;

/** Both sides' uprights: `height` tall, centred at `y`, just outboard of `hub`. */
export function uprights(
  [x, , z]: Point,
  { height, y }: { height: number; y: number },
  m: CarMaterials
): Mesh[] {
  return sides.map((side) =>
    part(
      `upright-${sideName(side)}`,
      new BoxGeometry(0.1, height, 0.05).translate(x, y, (z + 0.03) * side),
      m.carbonMatte
    )
  );
}

/** Front upper and lower wishbones, both sides. */
export function buildFrontWishbones(m: CarMaterials): Mesh[] {
  return members(front.wishbones, m);
}

/** Front pushrods, from the lower wishbone up to the rockers. */
export function buildPushrods(m: CarMaterials): Mesh[] {
  return members([front.pushrod], m);
}

/** Front uprights, which carry the wheel and brake. */
export function buildFrontUprights(m: CarMaterials): Mesh[] {
  return uprights(front.hub, F1_UPRIGHT, m);
}

/** Rockers and spring-dampers inside the front of the chassis. */
export function buildFrontRockersAndDampers(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const rocker = new BoxGeometry(0.06, 0.05, 0.08);
    rocker.translate(1.6, 0.53, 0.18 * side);
    const damper = new CylinderGeometry(0.018, 0.018, 0.22, 16);
    damper.rotateZ(Math.PI / 2);
    damper.rotateY(-0.35 * side);
    damper.translate(1.47, 0.54, 0.13 * side);
    return [
      part(`front-rocker-${sideName(side)}`, rocker, m.rim),
      part(`front-damper-${sideName(side)}`, damper, m.metal),
    ];
  });
}

/** Rear upper and lower wishbones, both sides. */
export function buildRearWishbones(m: CarMaterials): Mesh[] {
  return members(rear.wishbones, m);
}

/** Rear pullrods, from the upper wishbone down to the rockers. */
export function buildPullrods(m: CarMaterials): Mesh[] {
  return members([rear.pullrod], m);
}

/** Rear toe links, which hold the rear wheels' alignment. */
export function buildToeLinks(m: CarMaterials): Mesh[] {
  return members([rear.toeLink], m);
}

/** Rear uprights. */
export function buildRearUprights(m: CarMaterials): Mesh[] {
  return uprights(rear.hub, F1_UPRIGHT, m);
}

/** Steering wheel rim and its display, centred at `at` in the cockpit. */
export function buildSteeringWheel([x, y, z]: Point, m: CarMaterials): Mesh[] {
  const rim = new TorusGeometry(0.13, 0.014, 10, 48);
  rim.scale(1, 0.62, 1);
  rim.rotateY(Math.PI / 2);
  rim.rotateZ(-0.35);
  rim.translate(x, y, z);
  const display = new BoxGeometry(0.03, 0.07, 0.14);
  display.rotateZ(-0.35);
  display.translate(x + 0.005, y, z);
  return [
    part("steering-wheel", rim, m.carbonMatte),
    part("steering-wheel-display", display, m.void),
  ];
}

/** The steering column, from the wheel forward to the rack. */
export function buildSteeringColumn(m: CarMaterials): Mesh[] {
  return [
    part(
      "steering-column",
      strut(new Vector3(0.5, 0.5, 0), new Vector3(1.9, 0.32, 0), 0.03, 0.03),
      m.metal
    ),
  ];
}

/** The steering rack across the front of the chassis. */
export function buildSteeringRack(m: CarMaterials): Mesh[] {
  const rack = new CylinderGeometry(0.025, 0.025, 0.34, 20);
  rack.rotateX(Math.PI / 2);
  rack.translate(1.93, 0.3, 0);
  return [part("steering-rack", rack, m.rim)];
}

/** The track rods, from the rack out to the front uprights. */
export function buildTrackRods(m: CarMaterials): Mesh[] {
  return members([front.trackRod], m);
}
