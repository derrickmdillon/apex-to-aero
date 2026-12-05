// PROTOTYPE: monocoque, nose, engine cover, sidepods, halo and mirrors.
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  CatmullRomCurve3,
  Shape,
  TubeGeometry,
  Vector3,
  type Group,
} from "three";
import {
  plate,
  station,
  stationLoft,
  strut,
  type Station,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { assembly, part, sideName, sides } from "./parts.ts";

const SEGS = 144;

/** One continuous section table from nose tip to gearbox. */
const spine: Station[] = [
  station(2.775, 0.02, 0.13, 0.16, { nTop: 2, nBottom: 2 }),
  station(2.74, 0.065, 0.095, 0.2, { nTop: 2.2, nBottom: 2.6 }),
  station(2.5, 0.105, 0.1, 0.27, { nTop: 2.3 }),
  station(2.1, 0.145, 0.13, 0.37, { nTop: 2.4 }),
  station(1.65, 0.195, 0.15, 0.48),
  station(1.3, 0.235, 0.12, 0.56),
  station(0.95, 0.275, 0.09, 0.615),
  station(0.8, 0.29, 0.08, 0.635),
  station(0.62, 0.305, 0.08, 0.64, { dip: 0.3, dipW: 0.2 }),
  station(0.3, 0.33, 0.08, 0.645, { dip: 0.34, dipW: 0.225 }),
  station(0.04, 0.35, 0.08, 0.66, { dip: 0.34, dipW: 0.235 }),
  station(-0.1, 0.36, 0.08, 0.675, { dipW: 0.235 }),
  station(-0.5, 0.345, 0.08, 0.675),
  station(-1.0, 0.27, 0.09, 0.6),
  station(-1.45, 0.18, 0.11, 0.48),
  station(-1.85, 0.12, 0.14, 0.38),
  station(-2.12, 0.075, 0.17, 0.31),
];

const airbox: Station[] = [
  station(-0.02, 0.1, 0.64, 0.94, { nTop: 1.6, nBottom: 2.5, mid: 0.76 }),
  station(-0.12, 0.118, 0.6, 0.955, { nTop: 1.8, mid: 0.76 }),
  station(-0.5, 0.1, 0.55, 0.89, { nTop: 2 }),
  station(-1.0, 0.07, 0.5, 0.73),
  station(-1.45, 0.045, 0.44, 0.55),
];

function sidepodStations(side: 1 | -1): Station[] {
  const z = (v: number) => v * side;
  return [
    station(0.62, 0.14, 0.36, 0.57, {
      cz: z(0.53),
      nTop: 5,
      nBottom: 2.4,
      mid: 0.5,
    }),
    station(0.5, 0.2, 0.26, 0.6, {
      cz: z(0.53),
      nTop: 5,
      nBottom: 2,
      mid: 0.48,
    }),
    station(0.15, 0.22, 0.12, 0.6, {
      cz: z(0.51),
      nTop: 4.5,
      nBottom: 2,
      mid: 0.44,
    }),
    station(-0.35, 0.2, 0.09, 0.54, {
      cz: z(0.45),
      nTop: 4,
      nBottom: 2.2,
      mid: 0.36,
    }),
    station(-0.85, 0.14, 0.09, 0.4, { cz: z(0.35), nTop: 3.5 }),
    station(-1.35, 0.055, 0.1, 0.25, { cz: z(0.24), nTop: 2.5 }),
  ];
}

const loft = (from: number, to: number, capStart: boolean, capEnd: boolean) =>
  stationLoft(spine, from, to, {
    steps: Math.ceil(Math.abs(to - from) * 64),
    segs: SEGS,
    capStart,
    capEnd,
  });

/** Monocoque with the cockpit opening and the halo. */
export function buildChassis(m: CarMaterials): Group {
  const tub = part("monocoque", loft(1.3, -0.1, false, false), m.paintShaded);
  const haloCurve = new CatmullRomCurve3(
    [
      new Vector3(-0.03, 0.63, -0.3),
      new Vector3(0.1, 0.79, -0.31),
      new Vector3(0.36, 0.865, -0.27),
      new Vector3(0.6, 0.875, -0.14),
      new Vector3(0.69, 0.875, 0),
      new Vector3(0.6, 0.875, 0.14),
      new Vector3(0.36, 0.865, 0.27),
      new Vector3(0.1, 0.79, 0.31),
      new Vector3(-0.03, 0.63, 0.3),
    ],
    false,
    "centripetal"
  );
  const halo = part(
    "halo",
    new TubeGeometry(haloCurve, 120, 0.027, 16, false),
    m.carbon
  );
  const pillar = part(
    "halo-pillar",
    strut(
      new Vector3(0.665, 0.875, 0),
      new Vector3(0.93, 0.6, 0),
      0.045,
      0.075
    ),
    m.carbon
  );
  const seat = part(
    "headrest",
    stationLoft(
      [
        station(0.12, 0.2, 0.36, 0.56, { nTop: 3 }),
        station(0.02, 0.23, 0.36, 0.6, { nTop: 3 }),
        station(-0.08, 0.23, 0.36, 0.62, { nTop: 3 }),
      ],
      0.12,
      -0.08,
      { steps: 8, segs: 40, capStart: true, capEnd: true }
    ),
    m.carbonMatte
  );
  return assembly("chassis", tub, halo, pillar, seat);
}

/** The nose, from its tip back to the front bulkhead. */
export function buildNose(m: CarMaterials): Group {
  return assembly(
    "nose",
    part("nose-cone", loft(2.775, 1.3, true, false), [m.paint, m.paint])
  );
}

function finShape(): Shape {
  const s = new Shape();
  s.moveTo(-0.62, 0.8);
  s.quadraticCurveTo(-0.8, 0.86, -1.05, 0.835);
  s.quadraticCurveTo(-1.7, 0.7, -2.05, 0.47);
  s.quadraticCurveTo(-2.12, 0.42, -2.12, 0.36);
  s.lineTo(-2.1, 0.28);
  s.lineTo(-1.5, 0.42);
  s.lineTo(-1.0, 0.54);
  s.lineTo(-0.66, 0.62);
  s.closePath();
  return s;
}

/** Engine cover with the airbox, shark fin and rear impact structure. */
export function buildEngineCover(m: CarMaterials): Group {
  const cover = part("engine-cover", loft(-0.1, -2.12, false, true), [
    m.paint,
    m.paint,
    m.carbonMatte,
  ]);
  const intake = part(
    "airbox",
    stationLoft(airbox, -0.02, -1.45, {
      steps: 50,
      segs: 48,
      capStart: true,
      capEnd: false,
    }),
    [m.paint, m.void]
  );
  const fin = part("fin", plate(finShape(), 0.008, 0.002), m.paint);
  const crash = part(
    "rear-impact-structure",
    stationLoft(
      [station(-2.0, 0.075, 0.19, 0.33), station(-2.5, 0.05, 0.215, 0.305)],
      -2.0,
      -2.5,
      { steps: 10, segs: 32, capStart: false, capEnd: true }
    ),
    [m.carbon, m.carbon, m.void]
  );
  return assembly("engine-cover", cover, intake, fin, crash);
}

/** Both sidepods with dark inlets. */
export function buildSidepods(m: CarMaterials): Group {
  const pods = sides.map((side) =>
    part(
      `sidepod-${sideName(side)}`,
      stationLoft(sidepodStations(side), 0.62, -1.35, {
        steps: 70,
        segs: 56,
        capStart: true,
        capEnd: true,
      }),
      [m.paint, m.void, m.paint]
    )
  );
  return assembly("sidepods", ...pods);
}

/** Two mirrors on stalks beside the cockpit. */
export function buildMirrors(m: CarMaterials): Group {
  const mirrors = sides.map((side) => {
    const cz = 0.55 * side;
    const housing = part(
      `mirror-housing-${sideName(side)}`,
      stationLoft(
        [
          station(0.8, 0.01, 0.695, 0.705, { cz, nTop: 2, nBottom: 2 }),
          station(0.78, 0.07, 0.668, 0.732, { cz, nTop: 3.5, nBottom: 3.5 }),
          station(0.73, 0.085, 0.66, 0.74, { cz, nTop: 5, nBottom: 5 }),
        ],
        0.8,
        0.73,
        { steps: 10, segs: 40, capStart: false, capEnd: true }
      ),
      [m.carbon, m.carbon, m.mirror]
    );
    const stalk = part(
      `mirror-stalk-${sideName(side)}`,
      strut(
        new Vector3(0.74, 0.6, 0.3 * side),
        new Vector3(0.76, 0.68, 0.5 * side),
        0.035,
        0.012
      ),
      m.carbon
    );
    return assembly(`mirror-${sideName(side)}`, housing, stalk);
  });
  return assembly("mirrors", ...mirrors);
}
