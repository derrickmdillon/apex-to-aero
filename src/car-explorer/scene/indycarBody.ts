// The IndyCar Reference Car's survival cell and bodywork: a boxy, wedge-nosed
// chassis with a bare roll hoop, wide sidepods and a tall ramp ahead of each
// rear tyre. Unbranded, and a copy of no team's car (ADR-0001).
// Overall length, height and the tyre ramps' size are published; sidepod and
// cockpit shapes aren't, so they are judged from the rulebook's drawings and
// photographs, as proportions only (docs/research/indycar.md).
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  BoxGeometry,
  BufferGeometry,
  CatmullRomCurve3,
  Matrix4,
  TubeGeometry,
  Vector3,
  type Mesh,
} from "three";
import {
  loftSteps,
  sectionAlong,
  sectionRing,
  station,
  stationLoft,
  strut,
  type Station,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";

const SEGS = 120;

/** Where one body panel meets the next, from nose to tail. */
const JOINTS = { nose: 1.85, cockpitBack: -0.2, tail: -1.98 } as const;
const NOSE_TIP = 2.703;
const TAIL_END = -2.42;

/** The body's centre section, from the blunt nose tip to the attenuator. */
const spine: Station[] = [
  station(NOSE_TIP, 0.1, 0.165, 0.222, { nTop: 4, nBottom: 4 }),
  station(2.675, 0.128, 0.15, 0.246, { nTop: 5.5, nBottom: 4 }),
  station(2.45, 0.15, 0.135, 0.315, { nTop: 5.5 }),
  station(2.0, 0.188, 0.125, 0.43, { nTop: 5 }),
  station(1.45, 0.235, 0.1, 0.55, { nTop: 4 }),
  station(1.05, 0.275, 0.075, 0.632, { nTop: 4 }),
  station(0.8, 0.297, 0.065, 0.655, { nTop: 4 }),
  station(0.64, 0.31, 0.06, 0.662, { nTop: 4, dip: 0.24, dipW: 0.2 }),
  station(0.35, 0.325, 0.06, 0.672, { nTop: 4, dip: 0.36, dipW: 0.235 }),
  station(0.02, 0.33, 0.06, 0.69, { nTop: 4, dip: 0.34, dipW: 0.235 }),
  station(-0.14, 0.325, 0.06, 0.69, { nTop: 3.6, dipW: 0.235 }),
  station(-0.6, 0.265, 0.07, 0.585, { nTop: 3 }),
  station(-1.1, 0.19, 0.09, 0.475, { nTop: 2.8 }),
  station(-1.6, 0.135, 0.13, 0.395, { nTop: 2.8 }),
  station(-2.0, 0.1, 0.175, 0.35, { nTop: 3 }),
  station(-2.38, 0.075, 0.2, 0.325, { nTop: 3.5 }),
  station(TAIL_END, 0.065, 0.21, 0.315, { nTop: 3.5 }),
];

const loft = (from: number, to: number, capStart: boolean, capEnd: boolean) =>
  stationLoft(spine, from, to, {
    steps: loftSteps(from, to),
    segs: SEGS,
    capStart,
    capEnd,
  });

/** A shut line round a body, given by its stations, at x. */
function seam(name: string, stations: Station[], x: number, m: CarMaterials) {
  const section = sectionAlong(stations)(x);
  const centre = new Vector3(x, section.mid, section.cz);
  const points = sectionRing(section, x, 96).points.map((p) =>
    p.addScaledVector(p.clone().sub(centre).normalize(), 0.0015)
  );
  return part(
    name,
    new TubeGeometry(new CatmullRomCurve3(points, true), 192, 0.002, 5, true),
    m.seam
  );
}

/** The survival cell: the carbon-fibre monocoque round the driver. */
export function buildIndycarMonocoque(m: CarMaterials): Mesh[] {
  return [
    part(
      "monocoque",
      loft(JOINTS.nose, JOINTS.cockpitBack, false, false),
      m.paintShaded
    ),
  ];
}

/** The nose: a flat-sided wedge with a blunt tip. */
export function buildIndycarNose(m: CarMaterials): Mesh[] {
  return [
    part("nose", loft(NOSE_TIP, JOINTS.nose, true, false), [m.paint, m.paint]),
    seam("nose-shut-line", spine, JOINTS.nose, m),
  ];
}

/** How far back the roll hoop leans, in metres per metre of height. */
const HOOP_LEAN = 0.3;

/** The bare roll hoop behind the driver's head, the car's highest point. */
export function buildIndycarRollHoop(m: CarMaterials): Mesh[] {
  const curve = new CatmullRomCurve3(
    [
      [0.6, 0.155],
      [0.8, 0.13],
      [0.93, 0.09],
      [0.985, 0.045],
      [0.994, 0],
      [0.985, -0.045],
      [0.93, -0.09],
      [0.8, -0.13],
      [0.6, -0.155],
    ].map(([y = 0, z = 0]) => new Vector3(0, y, z))
  );
  // A round tube, stretched fore and aft into a blade, then leaned back.
  const hoop = new TubeGeometry(curve, 96, 0.021, 16)
    .scale(2, 1, 1)
    .applyMatrix4(new Matrix4().makeShear(0, 0, HOOP_LEAN, 0, 0, 0))
    .translate(-0.55, 0, 0);
  return [part("roll-hoop", hoop, m.paint)];
}

/** The padding round the back of the driver's helmet. */
export function buildIndycarHeadrest(m: CarMaterials): Mesh[] {
  return [
    part(
      "headrest",
      stationLoft(
        [
          station(0.1, 0.215, 0.4, 0.63, { nTop: 4 }),
          station(0, 0.23, 0.4, 0.7, { nTop: 4 }),
          station(-0.16, 0.21, 0.4, 0.79, { nTop: 3 }),
        ],
        0.1,
        -0.16,
        { steps: 10, segs: 48, capStart: true, capEnd: true }
      ),
      m.carbonMatte
    ),
  ];
}

/** The rear attenuator, the crash structure at the very back of the car. */
export function buildIndycarRearAttenuator(m: CarMaterials): Mesh[] {
  return [
    part("rear-attenuator", loft(JOINTS.tail, TAIL_END, false, true), [
      m.carbon,
      m.carbon,
      m.carbonMatte,
    ]),
  ];
}

/** The low spine that fairs the roll hoop into the engine cover. */
const hump: Station[] = [
  station(-0.32, 0.12, 0.5, 0.815, { nTop: 2 }),
  station(-0.42, 0.14, 0.48, 0.82, { nTop: 1.9 }),
  station(-0.8, 0.135, 0.42, 0.7, { nTop: 1.8 }),
  station(-1.25, 0.1, 0.36, 0.545, { nTop: 1.8 }),
  station(-1.75, 0.05, 0.3, 0.395, { nTop: 2 }),
];

/** The engine cover: low and narrow, with no airbox above it. */
export function buildIndycarEngineCover(m: CarMaterials): Mesh[] {
  return [
    part("engine-cover", loft(JOINTS.cockpitBack, JOINTS.tail, false, true), [
      m.paint,
      m.paint,
      m.carbonMatte,
    ]),
    part(
      "engine-cover-spine",
      stationLoft(hump, -0.32, -1.75, {
        steps: 60,
        segs: 48,
        capStart: true,
        capEnd: true,
      }),
      m.paint
    ),
    seam("engine-cover-shut-line", spine, JOINTS.cockpitBack, m),
  ];
}

/** Where a sidepod starts, at its inlet, and where it ends. */
const SIDEPOD = { front: 0.6, rear: -1.62 } as const;
/** How far out from the centre line a sidepod's inner edge is buried. */
const SIDEPOD_INNER = 0.17;

/** A sidepod section reaching from inside the chassis out to `outer`. */
function podStation(
  x: number,
  outer: number,
  bottom: number,
  top: number,
  side: 1 | -1,
  extra: Partial<Station> = {}
): Station {
  return station(x, (outer - SIDEPOD_INNER) / 2, bottom, top, {
    cz: ((outer + SIDEPOD_INNER) / 2) * side,
    nTop: 3.6,
    nBottom: 8,
    ...extra,
  });
}

function sidepodStations(side: 1 | -1): Station[] {
  return [
    podStation(SIDEPOD.front, 0.76, 0.165, 0.5, side, { nTop: 5 }),
    podStation(0.57, 0.785, 0.145, 0.532, side, { nTop: 5 }),
    podStation(0.42, 0.82, 0.105, 0.575, side, { nTop: 4.5 }),
    podStation(0.1, 0.85, 0.06, 0.605, side, { nTop: 4 }),
    podStation(-0.3, 0.855, 0.05, 0.575, side, { nTop: 3.6 }),
    podStation(-0.75, 0.79, 0.05, 0.485, side, { nTop: 3 }),
    podStation(-1.1, 0.6, 0.05, 0.375, side, { nTop: 2.8 }),
    podStation(-1.4, 0.36, 0.06, 0.29, side, { nTop: 2.6 }),
    podStation(SIDEPOD.rear, 0.22, 0.09, 0.24, side, { nTop: 2.6 }),
  ];
}

/** Turns a closed surface inside out, so it is seen from within. */
function insideOut(geometry: BufferGeometry): BufferGeometry {
  const index = geometry.getIndex();
  if (index !== null) {
    for (let i = 0; i + 2 < index.count; i += 3) {
      const b = index.getX(i + 1);
      index.setX(i + 1, index.getX(i + 2));
      index.setX(i + 2, b);
    }
  }
  geometry.computeVertexNormals();
  return geometry;
}

/** The dark duct behind a sidepod's inlet, so the inlet is a real opening. */
function inletDuct(side: 1 | -1, m: CarMaterials) {
  const duct = stationLoft(
    [
      podStation(SIDEPOD.front, 0.76, 0.165, 0.5, side, { nTop: 5 }),
      podStation(0.3, 0.72, 0.15, 0.48, side, { nTop: 5 }),
    ],
    SIDEPOD.front,
    0.3,
    { steps: 8, segs: 72, capStart: false, capEnd: true }
  );
  return part(`sidepod-duct-${sideName(side)}`, insideOut(duct), m.carbonMatte);
}

/** Both sidepods: wide and rounded, high at the front, with deep inlets. */
export function buildIndycarSidepods(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => [
    part(
      `sidepod-${sideName(side)}`,
      stationLoft(sidepodStations(side), SIDEPOD.front, SIDEPOD.rear, {
        steps: 90,
        segs: 72,
        capStart: false,
        capEnd: true,
      }),
      m.paint
    ),
    inletDuct(side, m),
    seam(`sidepod-shut-line-${sideName(side)}`, sidepodStations(side), 0.32, m),
  ]);
}

/** The tyre ramps' published outer edge and top, and where they stop. */
const RAMP = { inner: 0.5, outer: 0.985, top: 0.682, rear: -1.2 } as const;

function rampStation(
  x: number,
  inner: number,
  outer: number,
  top: number,
  side: 1 | -1
) {
  return station(x, (outer - inner) / 2, 0.055, top, {
    cz: ((outer + inner) / 2) * side,
    nTop: 9,
    nBottom: 12,
    mid: 0.055 + (top - 0.055) * 0.3,
  });
}

/**
 * The tyre ramps: tall panels that sweep up from the sidepods to lift the
 * air over each rear tyre.
 */
export function buildIndycarTyreRamps(m: CarMaterials): Mesh[] {
  return sides.map((side) =>
    part(
      `tyre-ramp-${sideName(side)}`,
      stationLoft(
        [
          rampStation(-0.18, 0.55, 0.74, 0.2, side),
          rampStation(-0.5, 0.56, 0.862, 0.32, side),
          rampStation(-0.8, 0.54, 0.94, 0.44, side),
          rampStation(-1.02, 0.52, RAMP.outer, 0.562, side),
          rampStation(RAMP.rear, RAMP.inner, RAMP.outer, RAMP.top, side),
        ],
        -0.18,
        RAMP.rear,
        { steps: 60, segs: 96, capStart: true, capEnd: true }
      ),
      [m.paint, m.paint, m.duct]
    )
  );
}

/** The flaps on top of the tyre ramps, which rise if the car spins. */
export function buildIndycarTyreRampFlaps(m: CarMaterials): Mesh[] {
  return sides.map((side) => {
    const flap = new BoxGeometry(0.17, 0.008, 0.36);
    flap.rotateZ(-0.59);
    flap.translate(-1.11, 0.6245, 0.742 * side);
    return part(`tyre-ramp-flap-${sideName(side)}`, flap, m.carbon);
  });
}

/** The mirrors, on stalks from the sidepods. */
export function buildIndycarMirrors(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const cz = 0.56 * side;
    const housing = stationLoft(
      [
        station(0.7, 0.05, 0.725, 0.75, { cz, nTop: 3, nBottom: 3 }),
        station(0.66, 0.1, 0.705, 0.77, { cz, nTop: 4, nBottom: 4 }),
        station(0.58, 0.105, 0.7, 0.775, { cz, nTop: 5, nBottom: 5 }),
      ],
      0.7,
      0.58,
      { steps: 10, segs: 40, capStart: true, capEnd: true }
    );
    return [
      part(`mirror-${sideName(side)}`, housing, [m.paint, m.paint, m.mirror]),
      part(
        `mirror-stalk-${sideName(side)}`,
        strut(
          new Vector3(0.5, 0.54, 0.54 * side),
          new Vector3(0.62, 0.72, 0.55 * side),
          0.014,
          0.05
        ),
        m.carbon
      ),
    ];
  });
}

/** The radiators, seen through the sidepod inlets. */
export function buildIndycarRadiators(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) =>
    Array.from({ length: 9 }, (_, i) =>
      part(
        `radiator-fin-${sideName(side)}-${i + 1}`,
        new BoxGeometry(0.01, 0.006, 0.4).translate(
          0.33,
          0.19 + i * 0.032,
          0.48 * side
        ),
        m.rim
      )
    )
  );
}
