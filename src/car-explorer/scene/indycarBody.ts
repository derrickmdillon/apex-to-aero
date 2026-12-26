// The IndyCar Reference Car's survival cell and bodywork: a boxy, wedge-nosed
// chassis with a bare roll hoop, wide sidepods and a tall ramp ahead of each
// rear tyre. Unbranded, and a copy of no team's car (ADR-0001).
// Overall length, height and the tyre ramps' size are published; sidepod and
// cockpit shapes aren't, so they are judged from the rulebook's drawings and
// photographs, as proportions only (docs/research/indycar.md).
// Car axes: x forward, y up, z to the right. Units are metres.
import {
  BufferGeometry,
  CatmullRomCurve3,
  TubeGeometry,
  Vector3,
  type Mesh,
} from "three";
import {
  loftRings,
  loftSteps,
  monotone,
  sectionAlong,
  sectionRing,
  smoothstep,
  station,
  stationLoft,
  strut,
  surfaceSheet,
  type Ring,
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

/**
 * A patch of the centre section's skin, `lift` proud of it, between two places
 * along the car. `around` runs from the bottom (0) up the right-hand side to
 * the top (0.5) and down the left.
 */
function spinePatch(
  [from, to]: readonly [number, number],
  around: readonly [number, number],
  lift: number
): (u: number, v: number) => Vector3 {
  const section = sectionAlong(spine);
  // A sheet asks for many points at each x, and a ring this fine is slow to
  // make: without keeping them, the car took most of a second longer to build.
  const rings = new Map<number, { mid: number; points: readonly Vector3[] }>();
  const ringAt = (x: number) => {
    const made = rings.get(x);
    if (made !== undefined) return made;
    const at = section(x);
    const ring = { mid: at.mid, points: sectionRing(at, x, 480).points };
    rings.set(x, ring);
    return ring;
  };
  return (u, v) => {
    const x = from + (to - from) * u;
    const { mid, points } = ringAt(x);
    const place = Math.round((around[0] + (around[1] - around[0]) * v) * 480);
    const p = points[place % 480] ?? new Vector3(x, mid, 0);
    const out = new Vector3(0, p.y - mid, p.z).normalize();
    return p.clone().addScaledVector(out, lift);
  };
}

/**
 * The anti-intrusion panels on the chassis sides, beside the driver: painted
 * and blended in, so they only show once the survival cell is open.
 */
export function buildIndycarAntiIntrusionPanels(m: CarMaterials): Mesh[] {
  return sides.map((side) => {
    const around = side > 0 ? ([0.15, 0.28] as const) : ([0.72, 0.85] as const);
    const geometry = surfaceSheet(
      32,
      16,
      spinePatch([-0.12, 0.5], around, 0.002)
    );
    return part(
      `anti-intrusion-panel-${sideName(side)}`,
      geometry,
      m.paintDoubleSided
    );
  });
}

/** Where the damper cover lies, between the nose and the aeroscreen. */
const DAMPER_COVER = { front: 1.6, back: 1.21 } as const;

/** The cover over the front dampers, flush with the top of the chassis. */
export function buildIndycarDamperCover(m: CarMaterials): Mesh[] {
  const at = spinePatch(
    [DAMPER_COVER.front, DAMPER_COVER.back],
    [0.4, 0.6],
    0.0015
  );
  const steps = Array.from({ length: 24 }, (_, i) => i / 24);
  const outline = [
    ...steps.map((t) => at(t, 0)),
    ...steps.map((t) => at(1, t)),
    ...steps.map((t) => at(1 - t, 1)),
    ...steps.map((t) => at(0, 1 - t)),
  ];
  return [
    part("damper-cover", surfaceSheet(32, 32, at), m.paintDoubleSided),
    part(
      "damper-cover-shut-line",
      new TubeGeometry(new CatmullRomCurve3(outline, true), 240, 0.0018, 5),
      m.seam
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

/**
 * The roll hoop's right half, from its foot in the engine cover to its top:
 * its height, its distance from the centre line, where its front edge is and
 * how far back it reaches. The legs grow into long, thin skins that flow
 * into the engine cover, so it reads as part of the car's structure.
 */
const hoopHalf: readonly {
  y: number;
  z: number;
  front: number;
  chord: number;
}[] = [
  { y: 0.58, z: 0.215, front: -0.17, chord: 0.8 },
  { y: 0.7, z: 0.178, front: -0.2, chord: 0.62 },
  { y: 0.82, z: 0.138, front: -0.23, chord: 0.38 },
  { y: 0.92, z: 0.098, front: -0.255, chord: 0.2 },
  { y: 0.981, z: 0.058, front: -0.27, chord: 0.13 },
  { y: 0.998, z: 0, front: -0.275, chord: 0.11 },
];

/** The bare roll hoop behind the driver's head, the car's highest point. */
export function buildIndycarRollHoop(m: CarMaterials): Mesh[] {
  const left = hoopHalf.slice(0, -1).map((p) => ({ ...p, z: -p.z }));
  const all = [...hoopHalf].reverse();
  const whole = [...left, ...all];
  const along = whole.map((_, i) => i);
  const track = (pick: (p: (typeof whole)[number]) => number) =>
    monotone(along, whole.map(pick));
  const path = new CatmullRomCurve3(
    whole.map(({ y, z }) => new Vector3(0, y, z))
  );
  const front = track((p) => p.front);
  const chord = track((p) => p.chord);
  const steps = 120;
  const rings = Array.from({ length: steps + 1 }, (_, i): Ring => {
    const t = i / steps;
    const at = path.getPoint(t);
    const outwards = path.getTangent(t).cross(new Vector3(1, 0, 0));
    const place = t * (whole.length - 1);
    const length = chord(place);
    return {
      // Blunt at the front and drawn out to a fine edge behind.
      points: Array.from({ length: 36 }, (__, k) => {
        const a = (k / 36) * Math.PI * 2;
        const back = (1 - Math.cos(a)) / 2;
        const thick = 0.024 * Math.sin(a) * (1 - 0.65 * back);
        return at
          .clone()
          .addScaledVector(outwards, thick)
          .add(new Vector3(front(place) - length * back, 0, 0));
      }),
    };
  });
  return [
    part("roll-hoop", loftRings(rings, { start: true, end: true }), m.paint),
  ];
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
  station(-0.4, 0.15, 0.46, 0.92, { nTop: 2 }),
  station(-0.5, 0.175, 0.42, 0.9, { nTop: 2 }),
  station(-0.65, 0.2, 0.38, 0.822, { nTop: 2 }),
  station(-0.85, 0.205, 0.35, 0.725, { nTop: 1.9 }),
  station(-1.25, 0.16, 0.3, 0.56, { nTop: 1.8 }),
  station(-1.8, 0.09, 0.26, 0.395, { nTop: 2 }),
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
      stationLoft(hump, -0.4, -1.8, {
        steps: 60,
        segs: 48,
        capStart: true,
        capEnd: true,
      }),
      [m.paint, m.duct, m.paint]
    ),
    seam("engine-cover-shut-line", spine, JOINTS.cockpitBack, m),
  ];
}

/**
 * Where a sidepod starts, at its inlet; where its panel meets the tyre
 * ramp's; and where the ramp stops, just ahead of the rear tyre.
 */
const SIDEPOD = { front: 0.6, joint: -0.62, rear: -1.2 } as const;
/** How far out from the centre line a sidepod's inner edge is buried. */
const SIDEPOD_INNER = 0.17;
/** The tyre ramp's published top, above the floor. */
const RAMP_TOP = 0.682;

/** A value along the car, smooth through the given x and value pairs. */
function alongX(...pairs: readonly (readonly [number, number])[]) {
  const sorted = [...pairs].sort(([a], [b]) => a - b);
  return monotone(
    sorted.map(([x]) => x),
    sorted.map(([, value]) => value)
  );
}

/** The sidepod's outer edge, which only ever widens towards the ramp. */
const podOuter = alongX(
  [0.6, 0.77],
  [0.45, 0.815],
  [0.1, 0.865],
  [-0.4, 0.895],
  [-0.8, 0.945],
  [-1.08, 0.985],
  [-1.2, 0.985]
);
/** The top of the sidepod beside the engine cover, falling to the back. */
const podTop = alongX(
  [0.6, 0.495],
  [0.45, 0.545],
  [0.15, 0.592],
  [-0.2, 0.562],
  [-0.5, 0.485],
  [-0.8, 0.41],
  [-1.2, 0.345]
);
/** The sidepod's lowest surface, under the inlet and then on the floor. */
const podFloor = alongX([0.6, 0.15], [0.42, 0.08], [0.2, 0.035], [-1.2, 0.035]);
/** Its widest line: the sidepod is cut away below this. */
const podLip = alongX([0.6, 0.32], [0, 0.35], [-0.7, 0.36], [-1.2, 0.38]);
/** Where the cut-away below the lip reaches the floor. */
const podFoot = alongX([0.6, 0.58], [0.2, 0.52], [-0.6, 0.45], [-1.2, 0.4]);

/** The top surface: the sidepod's, sweeping up outboard into the ramp. */
function podUpper(x: number, z: number): number {
  const base = podTop(x);
  const sweep = Math.min(Math.max((-0.3 - x) / 0.9, 0), 1) ** 2;
  return base + (RAMP_TOP - base) * sweep * smoothstep(0.42, 0.68, z);
}

/** How far the underside has risen to leave the ramp a thin blade. */
const hollowed = (x: number) => smoothstep(-0.7, -1.17, x);
/** The blade's thickness, closing to an edge at the very back. */
const bladeAt = (x: number) =>
  0.001 + 0.023 * smoothstep(SIDEPOD.rear, SIDEPOD.rear + 0.05, x);

/**
 * The one skin of a sidepod and its tyre ramp, cut at x: over the top from
 * the chassis to the outer lip, then back underneath, cut away above the
 * floor and, towards the rear tyre, hollowed until only a blade is left.
 */
function podRing(x: number, side: 1 | -1): Ring {
  const outer = podOuter(x);
  const across = (s: number) => SIDEPOD_INNER + (outer - SIDEPOD_INNER) * s;
  const hollow = hollowed(x);
  const lip =
    podLip(x) + (podUpper(x, outer) - bladeAt(x) / 2 - podLip(x)) * hollow;
  const round = 4 + 8 * smoothstep(-0.4, -1.1, x);
  const eased = Array.from({ length: 49 }, (_, i) =>
    Math.sin((i / 48) * (Math.PI / 2))
  );
  // The inlet's upper lip reaches further forward than its foot.
  const rake = 0.28 * smoothstep(0.3, SIDEPOD.front, x);
  const point = (z: number, y: number) =>
    new Vector3(x + rake * (y - 0.32), y, z * side);
  const over = eased.map((s) => {
    const z = across(s);
    const shoulder = (1 - s ** round) ** (1 / round);
    return point(z, lip + (podUpper(x, z) - lip) * shoulder);
  });
  // Back from the lip to the foot, then along the floor to the chassis.
  const foot = podFoot(x);
  const inwards = [
    ...Array.from(
      { length: 28 },
      (_, i) => outer + ((foot - outer) * (i + 1)) / 28
    ),
    ...Array.from(
      { length: 12 },
      (_, i) => foot + ((SIDEPOD_INNER - foot) * (i + 1)) / 12
    ),
  ];
  const under = inwards.map((z) => {
    const rise = Math.max(0, (z - foot) / (outer - foot)) ** 0.8;
    const solid = podFloor(x) + (podLip(x) - podFloor(x)) * rise;
    const blade = podUpper(x, z) - bladeAt(x);
    return point(z, solid + (Math.min(blade, lip) - solid) * hollow);
  });
  return {
    points: [...over, ...under],
    // The hollow under the ramp darkens, so the blade above it stands out.
    shade: [...over.map(() => 1), ...under.map(() => 1 - 0.88 * hollow)],
  };
}

/** The sidepod's skin between two places along the car. */
function podSkin(from: number, to: number, side: 1 | -1) {
  const steps = loftSteps(from, to);
  return loftRings(
    Array.from({ length: steps + 1 }, (_, i) =>
      podRing(from + ((to - from) * i) / steps, side)
    ),
    { start: false, end: false }
  );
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
  const mouth = podRing(SIDEPOD.front, side).points;
  const back = mouth.map((p) =>
    p.clone().add(new Vector3(-0.3, 0.02 * Math.sign(0.3 - p.y), 0))
  );
  const duct = loftRings([{ points: mouth }, { points: back }], {
    start: false,
    end: true,
  });
  return part(`sidepod-duct-${sideName(side)}`, insideOut(duct), m.carbonMatte);
}

/** The sidepod's slim tail, tucked in between the rear wheels. */
function sidepodTail(side: 1 | -1, m: CarMaterials) {
  const tail = (x: number, outer: number, top: number) =>
    station(x, (outer - 0.1) / 2, 0.055, top, {
      cz: ((outer + 0.1) / 2) * side,
      nTop: 2.8,
      nBottom: 6,
    });
  return part(
    `sidepod-tail-${sideName(side)}`,
    stationLoft(
      [
        tail(-0.6, 0.48, 0.42),
        tail(-0.95, 0.45, 0.365),
        tail(-1.25, 0.37, 0.32),
        tail(-1.55, 0.24, 0.26),
      ],
      -0.6,
      -1.55,
      { steps: 40, segs: 56, capStart: true, capEnd: true }
    ),
    m.paint
  );
}

/** A shut line round the sidepod's skin at x. */
function podSeam(name: string, x: number, side: 1 | -1, m: CarMaterials) {
  const centre = new Vector3(x, 0.32, 0.5 * side);
  const points = podRing(x, side).points.map((p) =>
    p.addScaledVector(p.clone().sub(centre).normalize(), 0.0008)
  );
  return part(
    name,
    new TubeGeometry(new CatmullRomCurve3(points, true), 240, 0.0018, 5, true),
    m.seam
  );
}

/** Both sidepods: broad at the shoulder and cut away above the floor. */
export function buildIndycarSidepods(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => [
    part(
      `sidepod-${sideName(side)}`,
      podSkin(SIDEPOD.front, SIDEPOD.joint, side),
      m.paintShaded
    ),
    inletDuct(side, m),
    sidepodTail(side, m),
  ]);
}

/**
 * The tyre ramps: the sidepods' own surface carried on, sweeping up and out
 * into a blade that lifts the air over each rear tyre.
 */
export function buildIndycarTyreRamps(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => [
    part(
      `tyre-ramp-${sideName(side)}`,
      podSkin(SIDEPOD.joint, SIDEPOD.rear, side),
      m.paintShaded
    ),
    podSeam(`tyre-ramp-shut-line-${sideName(side)}`, SIDEPOD.joint, side, m),
  ]);
}

/** The flaps on top of the tyre ramps, which rise if the car spins. */
export function buildIndycarTyreRampFlaps(m: CarMaterials): Mesh[] {
  return sides.map((side) =>
    part(
      `tyre-ramp-flap-${sideName(side)}`,
      surfaceSheet(24, 12, (u, v) => {
        const x = -1.05 - 0.125 * v;
        const z = 0.69 + 0.24 * (side > 0 ? u : 1 - u);
        return new Vector3(x, podUpper(x, z) + 0.002, z * side);
      }),
      m.carbon
    )
  );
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

/** Height of the stability wickers, and of the lower ones on the damper cover. */
const WICKER = { ramp: 0.0125, cover: 0.0095 } as const;

/** A low, thin strip standing on a surface along the car, tapered at its ends. */
function wicker(
  name: string,
  from: number,
  to: number,
  height: number,
  foot: (x: number) => Vector3,
  m: CarMaterials
): Mesh {
  const strip = surfaceSheet(40, 1, (u, v) => {
    const taper = Math.min(1, u * 8, (1 - u) * 8);
    return foot(from + (to - from) * u).add(
      new Vector3(0, -0.002 + (height * taper + 0.002) * v, 0)
    );
  });
  return part(name, strip, m.duct);
}

/** The stability wickers: a strip on each tyre ramp and on the damper cover. */
export function buildIndycarStabilityWickers(m: CarMaterials): Mesh[] {
  const crown = sectionAlong(spine);
  return [
    ...sides.map((side) =>
      wicker(
        `stability-wicker-ramp-${sideName(side)}`,
        -0.62,
        -1.04,
        WICKER.ramp,
        (x) => new Vector3(x, podUpper(x, 0.66), 0.66 * side),
        m
      )
    ),
    wicker(
      "stability-wicker-damper-cover",
      DAMPER_COVER.front - 0.02,
      DAMPER_COVER.back + 0.02,
      WICKER.cover,
      (x) => new Vector3(x, crown(x).top + 0.002, 0),
      m
    ),
  ];
}
