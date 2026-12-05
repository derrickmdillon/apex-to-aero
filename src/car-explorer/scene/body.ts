// Survival cell, halo, sidepods and engine cover, and mirrors.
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
  plate,
  sectionAlong,
  sectionRing,
  station,
  stationLoft,
  strut,
  type Station,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";

const SEGS = 144;

/** A shut line between panels, traced just outside the bodywork at x. */
function seam(name: string, x: number, m: CarMaterials) {
  const section = sectionAlong(spine)(x);
  const centre = new Vector3(x, section.mid, section.cz);
  const points = sectionRing(section, x, 96).points.map((p) => {
    const outwards = p.clone().sub(centre).normalize().multiplyScalar(0.0015);
    return p.clone().add(outwards);
  });
  return part(
    name,
    new TubeGeometry(new CatmullRomCurve3(points, true), 192, 0.0018, 5, true),
    m.seam
  );
}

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

/** The survival cell itself: the carbon monocoque around the driver. */
export function buildMonocoque(m: CarMaterials): Mesh[] {
  return [part("monocoque", loft(1.3, -0.1, false, false), m.paintShaded)];
}

/** The nose: the front impact structure, from its tip to the front bulkhead. */
export function buildFrontImpactStructure(m: CarMaterials): Mesh[] {
  return [
    part("nose-cone", loft(2.775, 1.3, true, false), [m.paint, m.paint]),
    seam("nose-shut-line", 1.302, m),
  ];
}

/** Two impact-absorbing tubes on each side of the cockpit (Article C13.5). */
export function buildSideImpactStructures(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) =>
    [
      { x: 0.45, y: 0.5 },
      { x: 0.5, y: 0.22 },
    ].map(({ x, y }, i) => {
      const tube = new CylinderGeometry(0.045, 0.05, 0.36, 20);
      tube.rotateX(Math.PI / 2);
      tube.translate(x, y, 0.46 * side);
      return part(
        `side-impact-structure-${sideName(side)}-${i + 1}`,
        tube,
        m.carbonMatte
      );
    })
  );
}

/** The removable headrest padding around the back of the driver's helmet. */
export function buildHeadrest(m: CarMaterials): Mesh[] {
  return [
    part(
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
    ),
  ];
}

/** The driver's seat, moulded to them and lifted out with them in a crash. */
export function buildSeat(m: CarMaterials): Mesh[] {
  const shell = stationLoft(
    [
      station(0.45, 0.15, 0.22, 0.27, { nTop: 2, nBottom: 3 }),
      station(0.25, 0.19, 0.2, 0.3, { nTop: 2, nBottom: 3 }),
      station(0.08, 0.2, 0.2, 0.5, { nTop: 2.5, nBottom: 3 }),
    ],
    0.45,
    0.08,
    { steps: 12, segs: 40, capStart: true, capEnd: true }
  );
  return [part("seat", shell, m.carbonMatte)];
}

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

/** The halo's titanium hoop over the cockpit. */
export function buildHaloHoop(m: CarMaterials): Mesh[] {
  return [
    part("halo", new TubeGeometry(haloCurve, 120, 0.027, 16, false), m.carbon),
  ];
}

/** The halo's single front pillar, fixed to the top of the chassis. */
export function buildHaloPillar(m: CarMaterials): Mesh[] {
  return [
    part(
      "halo-pillar",
      strut(
        new Vector3(0.665, 0.875, 0),
        new Vector3(0.93, 0.6, 0),
        0.045,
        0.075
      ),
      m.carbon
    ),
  ];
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

/** The engine cover over the power unit, tapering to the gearbox. */
export function buildEngineCover(m: CarMaterials): Mesh[] {
  return [
    part("engine-cover", loft(-0.1, -2.12, false, true), [
      m.paint,
      m.paint,
      m.carbonMatte,
    ]),
    seam("engine-cover-shut-line", -0.102, m),
  ];
}

/** The airbox: the intake above the driver's head, around the roll hoop. */
export function buildAirbox(m: CarMaterials): Mesh[] {
  return [
    part(
      "airbox",
      stationLoft(airbox, -0.02, -1.45, {
        steps: 50,
        segs: 48,
        capStart: true,
        capEnd: false,
      }),
      [m.paint, m.duct]
    ),
  ];
}

/** The fin along the top of the engine cover. */
export function buildFin(m: CarMaterials): Mesh[] {
  return [part("fin", plate(finShape(), 0.008, 0.002), m.paint)];
}

/** Radiator vanes across a sidepod inlet, so it reads as an opening. */
export function buildInletVanes(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => inletVanes(side, m));
}

function inletVanes(side: 1 | -1, m: CarMaterials) {
  return [0.4, 0.44, 0.48, 0.52].map((y, i) => {
    const vane = new BoxGeometry(0.006, 0.006, 0.2);
    vane.rotateX(0.12 * side);
    vane.translate(0.624, y, 0.53 * side);
    return part(`sidepod-vane-${sideName(side)}-${i + 1}`, vane, m.carbonMatte);
  });
}

/** Both sidepods, with their radiator inlets. */
export function buildSidepods(m: CarMaterials): Mesh[] {
  return sides.map((side) =>
    part(
      `sidepod-${sideName(side)}`,
      stationLoft(sidepodStations(side), 0.62, -1.35, {
        steps: 70,
        segs: 56,
        capStart: true,
        capEnd: true,
      }),
      [m.paint, m.duct, m.paint]
    )
  );
}

/** The mirror bodies and their glass, one each side (Article C14.2). */
export function buildMirrorHousings(m: CarMaterials): Mesh[] {
  return sides.map((side) => {
    const cz = 0.55 * side;
    return part(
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
  });
}

/** The stalks that hold the mirrors out beside the cockpit. */
export function buildMirrorStalks(m: CarMaterials): Mesh[] {
  return sides.map((side) =>
    part(
      `mirror-stalk-${sideName(side)}`,
      strut(
        new Vector3(0.74, 0.6, 0.3 * side),
        new Vector3(0.76, 0.68, 0.5 * side),
        0.035,
        0.012
      ),
      m.carbon
    )
  );
}
