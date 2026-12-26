// The IndyCar Reference Car's superspeedway wings and underwing, to the
// published inspection dimensions in docs/research/indycar.md. The wings are
// single elements with no flaps; chords and curves, which aren't published,
// are judged by eye.
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  BoxGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  Shape,
  TubeGeometry,
  Vector3,
  type Mesh,
} from "three";
import {
  airfoil,
  plate,
  roundedOutline,
  smoothstep,
  station,
  stationLoft,
  wingLoft,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";

const profile = airfoil(48, 0.09, 0.03);
const thin = airfoil(40, 0.035, 0.1);

/** Half the front wing's width inside and outside its endplates. */
const FRONT = { inside: 0.714, outside: 0.888 } as const;
/** The front endplates' thickness: they sit just outside FRONT.inside. */
const FIN = 0.01;

/** The front wing's one element, drooping from the nose out to the endplates. */
export function buildIndycarFrontMainplane(m: CarMaterials): Mesh[] {
  const at = (z: number) => {
    const out = smoothstep(0.08, FRONT.inside, Math.abs(z));
    return {
      x: 2.665 - 0.13 * out,
      y: 0.185 - 0.05 * out,
      chord: 0.29 - 0.06 * out,
      angle: 3,
    };
  };
  return [
    part(
      "front-wing-mainplane",
      wingLoft(profile, -FRONT.inside, FRONT.inside, 72, at),
      m.carbon
    ),
  ];
}

/**
 * The front wing's endplates: an upright fin, and outside it a blade that
 * carries on from the wing's tip and curls up ahead of the front tyre.
 */
export function buildIndycarFrontEndplates(m: CarMaterials): Mesh[] {
  const middle = FRONT.inside + FIN / 2;
  return sides.flatMap((side) => {
    const fin = plate(
      roundedOutline([
        [2.6, 0.092, 0.01],
        [2.57, 0.16, 0.03],
        [2.26, 0.27, 0.12],
        [2.08, 0.334, 0.02],
        [2.09, 0.092, 0.02],
      ]),
      FIN,
      0.003
    );
    fin.translate(0, 0, middle * side);
    const blade = wingLoft(
      thin,
      middle * side,
      FRONT.outside * side,
      20,
      (z) => {
        const out = (Math.abs(z) - middle) / (FRONT.outside - middle);
        return {
          x: 2.54 - 0.1 * out * out,
          y: 0.13 - 0.02 * out,
          chord: 0.42 - 0.07 * out,
          angle: 15 + 7 * out,
        };
      }
    );
    return [
      part(`front-wing-endplate-${sideName(side)}`, fin, m.carbon),
      part(`front-wing-endplate-blade-${sideName(side)}`, blade, m.carbon),
    ];
  });
}

/** The one adjuster for the front wing, whose knob sits on top of the nose. */
export function buildIndycarFrontWingAdjuster(m: CarMaterials): Mesh[] {
  const x = 2.56;
  return [
    new CylinderGeometry(0.007, 0.007, 0.13, 16).translate(x, 0.235, 0),
    new CylinderGeometry(0.016, 0.018, 0.014, 6).translate(x, 0.297, 0),
  ].map((geometry, i) =>
    part(
      i === 0 ? "front-wing-adjuster-rod" : "front-wing-adjuster-knob",
      geometry,
      m.metal
    )
  );
}

/** Half the rear wing's width, over its endplates. */
const REAR_HALF_WIDTH = 0.6635;
/** The rear wing's trailing edge: 0.607 m behind the rear axle, 0.72 m up. */
const REAR_EDGE = { x: -2.207, y: 0.718 } as const;
const REAR_CHORD = 0.29;

/** The rear wing's one, nearly flat element, its tips turning down. */
export function buildIndycarRearMainplane(m: CarMaterials): Mesh[] {
  const reach = REAR_HALF_WIDTH - 0.008;
  const at = (z: number) => {
    const tip = Math.max(0, Math.abs(z) - (reach - 0.06)) / 0.06;
    return {
      x: REAR_EDGE.x + REAR_CHORD,
      y: REAR_EDGE.y - 0.045 * (1 - Math.sqrt(1 - Math.min(tip, 1) ** 2)),
      chord: REAR_CHORD,
      angle: 0,
    };
  };
  return [
    part(
      "rear-wing-mainplane",
      wingLoft(airfoil(56, 0.1, 0.035), -reach, reach, 200, at),
      m.carbon
    ),
  ];
}

function pinstripe(side: 1 | -1, m: CarMaterials) {
  const z = (REAR_HALF_WIDTH + 0.001) * side;
  const line = new CatmullRomCurve3([
    new Vector3(-1.93, 0.6, z),
    new Vector3(-2.08, 0.594, z),
    new Vector3(-2.21, 0.6, z),
  ]);
  return part(
    `rear-wing-pinstripe-${sideName(side)}`,
    new TubeGeometry(line, 24, 0.004, 8, false),
    m.accent
  );
}

/** The rear wing's small endplates, which hang below its tips. */
export function buildIndycarRearEndplates(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const fence = plate(
      roundedOutline([
        [-1.885, 0.69, 0.05],
        [-1.9, 0.572, 0.04],
        [-2.23, 0.572, 0.04],
        [-2.235, 0.69, 0.02],
      ]),
      0.012,
      0.004
    );
    fence.translate(0, 0, (REAR_HALF_WIDTH - 0.006) * side);
    return [
      part(`rear-wing-endplate-${sideName(side)}`, fence, m.paint),
      pinstripe(side, m),
    ];
  });
}

/** The twin pillars that carry the rear wing above the rear of the car. */
export function buildIndycarRearWingPillars(m: CarMaterials): Mesh[] {
  return sides.map((side) => {
    const pillar = plate(
      roundedOutline([
        [-1.86, 0.3, 0.03],
        [-1.99, 0.68, 0.03],
        [-2.14, 0.68, 0.03],
        [-2.16, 0.27, 0.03],
      ]),
      0.012,
      0.004
    );
    pillar.translate(0, 0, 0.055 * side);
    return part(`rear-wing-pillar-${sideName(side)}`, pillar, m.carbon);
  });
}

/** The adjuster between the pillars, which sets the wing's angle. */
export function buildIndycarRearWingAdjuster(m: CarMaterials): Mesh[] {
  return [
    part(
      "rear-wing-adjuster",
      new BoxGeometry(0.05, 0.13, 0.04).rotateZ(0.12).translate(-2.1, 0.61, 0),
      m.metal
    ),
    part(
      "rear-wing-adjuster-pivot",
      new BoxGeometry(0.035, 0.035, 0.13).translate(-1.99, 0.66, 0),
      m.metal
    ),
  ];
}

/** The underwing's flat deck: a dark shelf wider than the sidepods. */
export function buildIndycarUnderwingDeck(m: CarMaterials): Mesh[] {
  const half: [number, number, number][] = [
    [1.0, 0.2, 0.05],
    [0.86, 0.62, 0.3],
    [0.62, 0.992, 0.16],
    [-1.18, 0.992, 0.04],
    [-1.22, 0.56, 0.06],
    [-1.4, 0.51, 0.03],
  ];
  const mirrored = [...half]
    .reverse()
    .map(([x, z, r]): [number, number, number] => [x, -z, r]);
  const deck = plate(roundedOutline([...half, ...mirrored]), 0.026, 0.008);
  deck.rotateX(-Math.PI / 2);
  deck.translate(0, 0.045, 0);
  return [part("underwing-deck", deck, m.carbonMatte)];
}

const EXIT = { from: -1.32, to: -2.02, halfWidth: 0.508 } as const;
const tunnelRoof = (x: number) =>
  0.045 + 0.173 * smoothstep(EXIT.from + 0.1, EXIT.to - 0.15, x);

/** The roof and inner walls of the two tunnels that rise to the underwing's exit behind the gearbox. */
export function buildIndycarUnderwingTunnels(m: CarMaterials): Mesh[] {
  const roof = stationLoft(
    [EXIT.from, -1.5, -1.68, -1.85, EXIT.to].map((x) =>
      station(x, EXIT.halfWidth, tunnelRoof(x), tunnelRoof(x) + 0.016, {
        nTop: 10,
        nBottom: 10,
        mid: tunnelRoof(x) + 0.008,
      })
    ),
    EXIT.from,
    EXIT.to,
    { steps: 28, segs: 48, capStart: true, capEnd: true }
  );
  return [
    part("underwing-tunnel-roof", roof, m.carbon),
    ...sides.map((side) => tunnelWall("underwing-inner-wall", 0.14, side, m)),
  ];
}

/** An upright wall that follows the tunnels' roof, `z` from the centre line. */
function tunnelWall(name: string, z: number, side: 1 | -1, m: CarMaterials) {
  const outline = new Shape();
  outline.moveTo(EXIT.from, 0.03);
  outline.lineTo(EXIT.to, 0.03);
  for (let k = 0; k <= 12; k++) {
    const x = EXIT.to + ((EXIT.from - EXIT.to) * k) / 12;
    outline.lineTo(x, tunnelRoof(x) + 0.006);
  }
  outline.closePath();
  const wall = plate(outline, 0.01, 0.003);
  wall.translate(0, 0, z * side);
  return part(`${name}-${sideName(side)}`, wall, m.carbon);
}

/** The side walls that close the tunnels' outer edges. */
export function buildIndycarUnderwingSideWalls(m: CarMaterials): Mesh[] {
  return sides.map((side) => tunnelWall("underwing-side-wall", 0.505, side, m));
}

/** The skids under the centre of the floor, in a front and a rear length. */
export function buildIndycarSkids(m: CarMaterials): Mesh[] {
  return [
    { name: "front", from: 0.86, to: -0.1 },
    { name: "rear", from: -0.13, to: -1.15 },
  ].map(({ name, from, to }) =>
    part(
      `skid-${name}`,
      new BoxGeometry(from - to, 0.006, 0.2).translate(
        (from + to) / 2,
        0.029,
        0
      ),
      m.metal
    )
  );
}

/** The flap along the underwing's trailing edge. */
export function buildIndycarUnderwingFlap(m: CarMaterials): Mesh[] {
  return [
    part(
      "underwing-trailing-edge-flap",
      wingLoft(thin, -0.505, 0.505, 8, () => ({
        x: EXIT.to + 0.02,
        y: 0.235,
        chord: 0.07,
        angle: 38,
      })),
      m.carbon
    ),
  ];
}
