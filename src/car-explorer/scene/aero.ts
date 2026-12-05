// Front wing, rear wing, floor and diffuser.
import {
  BoxGeometry,
  CatmullRomCurve3,
  Shape,
  TubeGeometry,
  Vector3,
  type Group,
} from "three";
import {
  airfoil,
  plate,
  roundedOutline,
  smoothstep,
  station,
  stationLoft,
  wingLoft,
  type WingStation,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { assembly, part, sideName, sides } from "./parts.ts";

const frontProfile = airfoil(56, 0.09, 0.06);
const rearProfile = airfoil(56, 0.11, 0.08);

/** Front wing elements, main plane first; each slots under the next. */
const frontElements: WingStation[] = [
  { x: 2.86, y: 0.07, chord: 0.3, angle: -2 },
  { x: 2.595, y: 0.08, chord: 0.17, angle: 12 },
  { x: 2.462, y: 0.13, chord: 0.14, angle: 24 },
  { x: 2.366, y: 0.2, chord: 0.11, angle: 36 },
];

function frontElementAt(base: WingStation, index: number) {
  return (z: number): WingStation => {
    const outboard = smoothstep(0.55, 0.95, Math.abs(z));
    const inboard = 1 - smoothstep(0.12, 0.42, Math.abs(z));
    const flap = index > 0 ? 1 : 0;
    return {
      x: base.x - 0.06 * outboard - 0.03 * inboard * flap,
      y: base.y + 0.02 * outboard + 0.045 * inboard * flap * (index / 3),
      chord: base.chord * (1 - 0.12 * outboard),
      angle: base.angle - 7 * outboard * flap + 5 * inboard * flap,
    };
  };
}

function endplate(
  name: string,
  corners: [number, number, number][],
  z: number,
  m: CarMaterials
) {
  const mesh = part(
    name,
    plate(roundedOutline(corners), 0.012, 0.004),
    m.carbon
  );
  mesh.position.z = z;
  return mesh;
}

/** Multi-element front wing with endplates. */
export function buildFrontWing(m: CarMaterials): Group {
  const elements = frontElements.map((base, i) =>
    part(
      `front-wing-element-${i + 1}`,
      wingLoft(frontProfile, -0.95, 0.95, 90, frontElementAt(base, i)),
      m.carbon
    )
  );
  const plates = sides.map((side) =>
    endplate(
      `front-wing-endplate-${sideName(side)}`,
      [
        [2.93, 0.025, 0.02],
        [2.92, 0.13, 0.06],
        [2.6, 0.22, 0.1],
        [2.26, 0.27, 0.05],
        [2.24, 0.07, 0.03],
        [2.4, 0.025, 0.03],
      ],
      0.955 * side,
      m
    )
  );
  const strakes = sides.map((side) => {
    const strake = plate(
      roundedOutline([
        [2.86, 0.1, 0.01],
        [2.84, 0.13, 0.02],
        [2.36, 0.15, 0.02],
        [2.34, 0.12, 0.01],
      ]),
      0.006,
      0.0015
    );
    strake.translate(0, 0, 0.966 * side);
    return part(`front-wing-strake-${sideName(side)}`, strake, m.carbon);
  });
  return assembly("front-wing", ...elements, ...plates, ...strakes);
}

function rearElement(base: WingStation, droop: number) {
  return (z: number): WingStation => {
    const tip = smoothstep(0.3, 0.5, Math.abs(z));
    return { ...base, y: base.y - droop * tip, angle: base.angle - 4 * tip };
  };
}

function accentStripe(side: 1 | -1, m: CarMaterials) {
  const z = 0.505 * side + 0.0075 * side;
  const curve = new CatmullRomCurve3([
    new Vector3(-2.27, 0.84, z),
    new Vector3(-2.36, 0.935, z),
    new Vector3(-2.52, 0.975, z),
    new Vector3(-2.75, 0.982, z),
  ]);
  return part(
    `rear-wing-pinstripe-${sideName(side)}`,
    new TubeGeometry(curve, 40, 0.0045, 8, false),
    m.accent
  );
}

function pylonShape(): Shape {
  return roundedOutline([
    [-2.12, 0.27, 0.02],
    [-2.3, 0.8, 0.04],
    [-2.44, 0.8, 0.02],
    [-2.42, 0.29, 0.02],
  ]);
}

/** Rear wing: main plane, DRS-style flap, beam wing, endplates, pylons. */
export function buildRearWing(m: CarMaterials): Group {
  const main = part(
    "rear-wing-main-plane",
    wingLoft(
      rearProfile,
      -0.5,
      0.5,
      60,
      rearElement({ x: -2.32, y: 0.79, chord: 0.3, angle: 9 }, 0.04)
    ),
    m.carbon
  );
  const flap = part(
    "drs-flap",
    wingLoft(
      rearProfile,
      -0.5,
      0.5,
      60,
      rearElement({ x: -2.585, y: 0.865, chord: 0.2, angle: 30 }, 0.03)
    ),
    m.carbon
  );
  const beams = [
    { x: -2.24, y: 0.3, chord: 0.13, angle: 6 },
    { x: -2.37, y: 0.345, chord: 0.11, angle: 22 },
  ].map((base, i) =>
    part(
      `beam-wing-${i + 1}`,
      wingLoft(frontProfile, -0.5, 0.5, 30, () => base),
      m.carbon
    )
  );
  const plates = sides.map((side) =>
    endplate(
      `rear-wing-endplate-${sideName(side)}`,
      [
        [-2.27, 0.53, 0.04],
        [-2.27, 0.85, 0.14],
        [-2.48, 0.985, 0.12],
        [-2.77, 0.99, 0.05],
        [-2.79, 0.64, 0.06],
        [-2.6, 0.52, 0.06],
      ],
      0.505 * side,
      m
    )
  );
  const pylons = [-0.06, 0.06].map((z, i) => {
    const mesh = part(
      `rear-wing-pylon-${i + 1}`,
      plate(pylonShape(), 0.012, 0.003),
      m.carbon
    );
    mesh.position.z = z;
    return mesh;
  });
  const stripes = sides.map((side) => accentStripe(side, m));
  const louvres = sides.flatMap((side) =>
    [0.62, 0.66, 0.7, 0.74].map((y, i) => {
      const slot = new BoxGeometry(0.2, 0.008, 0.004);
      slot.rotateZ(-0.12);
      slot.translate(-2.55, y, (0.505 + 0.0075) * side);
      return part(`rear-wing-louvre-${sideName(side)}-${i + 1}`, slot, m.seam);
    })
  );
  return assembly(
    "rear-wing",
    main,
    flap,
    ...beams,
    ...plates,
    ...pylons,
    ...stripes,
    ...louvres
  );
}

/** Floor plate with edge lips and leading-edge fences. */
export function buildFloor(m: CarMaterials): Group {
  const outline = roundedOutline([
    [1.15, 0.17, 0.05],
    [0.62, 0.8, 0.25],
    [-1.25, 0.8, 0.1],
    [-1.5, 0.6, 0.08],
    [-1.62, 0.52, 0.02],
    [-1.62, -0.52, 0.02],
    [-1.5, -0.6, 0.08],
    [-1.25, -0.8, 0.1],
    [0.62, -0.8, 0.25],
    [1.15, -0.17, 0.05],
  ]);
  const deck = plate(outline, 0.024, 0.006);
  deck.rotateX(-Math.PI / 2);
  deck.translate(0, 0.045, 0);
  const lips = sides.map((side) => {
    const z = (v: number) => v * side;
    const curve = new CatmullRomCurve3([
      new Vector3(0.45, 0.05, z(0.79)),
      new Vector3(0.0, 0.075, z(0.805)),
      new Vector3(-0.7, 0.085, z(0.805)),
      new Vector3(-1.22, 0.065, z(0.79)),
    ]);
    return part(
      `floor-edge-${sideName(side)}`,
      new TubeGeometry(curve, 60, 0.011, 10, false),
      m.carbon
    );
  });
  const fences = [-0.42, -0.3, 0.3, 0.42].map((z, i) => {
    const mesh = part(
      `floor-fence-${i + 1}`,
      plate(
        roundedOutline([
          [1.02, 0.05, 0.01],
          [0.98, 0.2, 0.06],
          [0.5, 0.22, 0.02],
          [0.5, 0.05, 0.0],
        ]),
        0.008,
        0.002
      ),
      m.carbon
    );
    mesh.position.z = z;
    return mesh;
  });
  return assembly(
    "floor",
    part("floor-plate", deck, m.carbonMatte),
    ...lips,
    ...fences
  );
}

const roofHeight = (x: number) => 0.045 + 0.27 * smoothstep(-1.5, -2.32, x);

/** Diffuser roof and strakes behind the floor. */
export function buildDiffuser(m: CarMaterials): Group {
  const xs = [-1.5, -1.7, -1.9, -2.1, -2.32];
  const roof = part(
    "diffuser-roof",
    stationLoft(
      xs.map((x) =>
        station(x, 0.53, roofHeight(x), roofHeight(x) + 0.014, {
          nTop: 10,
          nBottom: 10,
          mid: roofHeight(x) + 0.007,
        })
      ),
      -1.5,
      -2.32,
      { steps: 30, segs: 48, capStart: true, capEnd: true }
    ),
    m.carbon
  );
  const strakes = [-0.53, -0.36, -0.2, 0, 0.2, 0.36, 0.53].map((z, i) => {
    const shape = new Shape();
    shape.moveTo(-1.55, 0.035);
    shape.lineTo(-2.32, 0.035);
    for (let k = 0; k <= 10; k++) {
      const x = -2.32 + (0.77 * k) / 10;
      shape.lineTo(x, roofHeight(x) + 0.005);
    }
    shape.closePath();
    const mesh = part(
      `diffuser-strake-${i + 1}`,
      plate(shape, 0.008, 0.002),
      m.carbon
    );
    mesh.position.z = z;
    return mesh;
  });
  return assembly("diffuser", roof, ...strakes);
}
