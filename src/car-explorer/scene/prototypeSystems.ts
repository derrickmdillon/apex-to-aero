// The closed-cockpit prototype's structure, aero, powertrain, running gear,
// electronics, lights and cockpit (ADR-0001, ADR-0002, ADR-0004). Like
// prototypeCar.ts, these builders are for the kind of car, not for one
// Series. Car axes: x forward, y up, z to the right. Units are metres.
import {
  BoxGeometry,
  CylinderGeometry,
  Quaternion,
  SphereGeometry,
  TorusGeometry,
  Vector3,
  type Mesh,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  airfoil,
  loftSteps,
  plate,
  roundedOutline,
  station,
  stationLoft,
  strut,
  tube,
  wingLoft,
  type Point,
  type Station,
} from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";
import { AXLES, bodyTopAt } from "./prototypeCar.ts";
import { TYRE_RADIUS } from "./running.ts";

type Material = CarMaterials[keyof CarMaterials];

const at = (x: number, y: number, z: number) => new Vector3(x, y, z);

/** A rounded box of the given size, centred at `centre`, turned by `tilt` radians about z. */
function box(
  name: string,
  size: Point,
  centre: Point,
  material: Material,
  tilt = 0
): Mesh {
  const radius = Math.min(0.01, ...size.map((s) => s / 3));
  const geometry = new RoundedBoxGeometry(...size, 2, radius);
  geometry.rotateZ(tilt);
  geometry.translate(...centre);
  return part(name, geometry, material);
}

/** A cylinder of `radius` lying along x, from x0 to x1, at (y, z). */
function alongX(
  name: string,
  radius: number,
  [x0, x1]: [number, number],
  [y, z]: [number, number],
  material: Material
): Mesh {
  const geometry = new CylinderGeometry(radius, radius, Math.abs(x1 - x0), 28);
  geometry.rotateZ(Math.PI / 2);
  geometry.translate((x0 + x1) / 2, y, z);
  return part(name, geometry, material);
}

// Survival cell --------------------------------------------------------------

/** The tub around the driver, from the front bulkhead to behind the seat. */
const tub: Station[] = [
  station(1.45, 0.22, 0.08, 0.42, { nTop: 3, nBottom: 5 }),
  station(0.9, 0.34, 0.06, 0.6, { nTop: 3, nBottom: 5 }),
  station(0.0, 0.4, 0.06, 0.64, { nTop: 3.5, nBottom: 5 }),
  station(-0.5, 0.4, 0.06, 0.66, { nTop: 3.5, nBottom: 5 }),
];

/** The carbon monocoque, with a door shut line on each side. */
export function buildPrototypeMonocoque(m: CarMaterials): Mesh[] {
  const shell = stationLoft([...tub], 1.45, -0.5, {
    steps: loftSteps(1.45, -0.5),
    segs: 48,
    capStart: true,
    capEnd: true,
  });
  const doorLines = sides.map((side) =>
    box(
      `door-shut-line-${sideName(side)}`,
      [0.9, 0.006, 0.006],
      [0.1, 0.62, 0.38 * side],
      m.seam
    )
  );
  return [part("monocoque", shell, m.carbon), ...doorLines];
}

/** A hoop of tubing across the cockpit at x, its top at `top`. */
function hoop(
  name: string,
  x: number,
  top: number,
  halfWidth: number,
  m: CarMaterials
) {
  return [
    ...sides.map((side) =>
      tube(
        `${name}-leg-${sideName(side)}`,
        at(x, 0.62, halfWidth * side),
        at(x, top, (halfWidth - 0.08) * side),
        m,
        0.04
      )
    ),
    tube(
      `${name}-top`,
      at(x, top, halfWidth - 0.08),
      at(x, top, -(halfWidth - 0.08)),
      m,
      0.04
    ),
  ];
}

/** The roll hoop behind the driver's head and the front roll structure. */
export function buildPrototypeRollStructures(m: CarMaterials): Mesh[] {
  return [
    ...hoop("roll-hoop", -0.42, 0.98, 0.36, m),
    ...hoop("front-roll-structure", 0.75, 0.86, 0.32, m),
  ];
}

/** The crash structures in the nose and behind the gearbox. */
export function buildPrototypeCrashStructures(m: CarMaterials): Mesh[] {
  return [
    box(
      "front-impact-structure",
      [0.8, 0.2, 0.36],
      [1.85, 0.22, 0],
      m.carbonMatte
    ),
    box(
      "rear-impact-structure",
      [0.42, 0.16, 0.3],
      [-2.15, 0.3, 0],
      m.carbonMatte
    ),
  ];
}

/** Ballast plates low in the tub, between the axles. */
export function buildPrototypeBallast(m: CarMaterials): Mesh[] {
  return sides.map((side) =>
    box(
      `ballast-${sideName(side)}`,
      [0.3, 0.04, 0.16],
      [0.45, 0.09, 0.22 * side],
      m.metal
    )
  );
}

// Underfloor -----------------------------------------------------------------

/** The flat floor, with skid blocks at the front and rear. */
export function buildPrototypeFloor(m: CarMaterials): Mesh[] {
  return [
    box("floor", [3.8, 0.014, 1.72], [0.0, 0.035, 0], m.carbonMatte),
    box("front-skid-block", [0.4, 0.012, 0.12], [1.2, 0.024, 0], m.metal),
    box("rear-skid-block", [0.4, 0.012, 0.12], [-1.0, 0.024, 0], m.metal),
  ];
}

/** The splitter blade under the nose. */
export function buildPrototypeSplitter(m: CarMaterials): Mesh[] {
  return [box("splitter", [0.4, 0.016, 1.68], [2.42, 0.045, 0], m.carbon)];
}

/** How steeply the diffuser rises towards the tail. */
const DIFFUSER_TILT = -0.28;

/** The diffuser behind the rear wheels, with its strakes. */
export function buildPrototypeDiffuser(m: CarMaterials): Mesh[] {
  const centre: Point = [-2.22, 0.12, 0];
  const strakes = [0.25, 0.55].flatMap((z, i) =>
    sides.map((side) =>
      box(
        `diffuser-strake-${i === 0 ? "inner" : "outer"}-${sideName(side)}`,
        [0.6, 0.1, 0.01],
        [centre[0], centre[1] - 0.04, z * side],
        m.carbon,
        DIFFUSER_TILT
      )
    )
  );
  return [
    box("diffuser-ramp", [0.66, 0.014, 1.5], centre, m.carbon, DIFFUSER_TILT),
    ...strakes,
  ];
}

// Rear wing ------------------------------------------------------------------

const wingProfile = airfoil(56, 0.11, 0.08);
/** Half the span between the endplates. */
const WING_HALF_SPAN = 0.84;

function wingElement(
  name: string,
  x: number,
  y: number,
  chord: number,
  angle: number
) {
  return (m: CarMaterials) =>
    part(
      name,
      wingLoft(wingProfile, -WING_HALF_SPAN, WING_HALF_SPAN, 60, () => ({
        x,
        y,
        chord,
        angle,
      })),
      m.carbon
    );
}

/** The main plane and flap, with the gurney along the flap's trailing edge. */
export function buildPrototypeWingElements(m: CarMaterials): Mesh[] {
  const gurney = new BoxGeometry(0.006, 0.025, 2 * WING_HALF_SPAN);
  gurney.translate(-2.61, 1.235, 0);
  return [
    wingElement("rear-wing-main-plane", -2.18, 1.14, 0.3, 6)(m),
    wingElement("rear-wing-flap", -2.44, 1.18, 0.17, 24)(m),
    part("rear-wing-gurney", gurney, m.carbon),
  ];
}

/** An endplate at each end of the wing. */
export function buildPrototypeWingEndplates(m: CarMaterials): Mesh[] {
  return sides.map((side) => {
    const mesh = part(
      `rear-wing-endplate-${sideName(side)}`,
      plate(
        roundedOutline([
          [-2.12, 1.0, 0.04],
          [-2.14, 1.26, 0.06],
          [-2.64, 1.3, 0.05],
          [-2.64, 0.92, 0.05],
        ]),
        0.012,
        0.004
      ),
      m.carbon
    );
    mesh.position.z = (WING_HALF_SPAN + 0.006) * side;
    return mesh;
  });
}

/** The two swan-neck pylons that hang the wing from the engine cover. */
export function buildPrototypeWingSupports(m: CarMaterials): Mesh[] {
  return sides.map((side) => {
    const mesh = part(
      `rear-wing-support-${sideName(side)}`,
      plate(
        roundedOutline([
          [-2.05, 0.62, 0.02],
          [-2.14, 1.26, 0.05],
          [-2.3, 1.26, 0.03],
          [-2.22, 0.6, 0.02],
        ]),
        0.014,
        0.003
      ),
      m.carbon
    );
    mesh.position.z = 0.3 * side;
    return mesh;
  });
}

// Engine and gearbox ---------------------------------------------------------

/** The engine sits behind the battery, ahead of the gearbox. */
const ENGINE = { x: -0.78, length: 0.38 } as const;

/** The engine block, its cylinder banks in a V, and the sump. */
export function buildPrototypeEngineBlock(m: CarMaterials): Mesh[] {
  const banks = sides.map((side) => {
    const bank = new RoundedBoxGeometry(ENGINE.length, 0.12, 0.16, 2, 0.01);
    bank.rotateX(0.55 * side);
    bank.translate(ENGINE.x, 0.56, 0.12 * side);
    return part(`cylinder-bank-${sideName(side)}`, bank, m.metal);
  });
  return [
    box("engine-block", [ENGINE.length, 0.2, 0.24], [ENGINE.x, 0.44, 0], m.rim),
    box("sump", [ENGINE.length - 0.06, 0.06, 0.2], [ENGINE.x, 0.31, 0], m.rim),
    ...banks,
  ];
}

/** An exhaust pipe from each bank to the tail. */
export function buildPrototypeExhaust(m: CarMaterials): Mesh[] {
  return sides.map((side) =>
    tube(
      `exhaust-${sideName(side)}`,
      at(ENGINE.x - 0.1, 0.6, 0.2 * side),
      at(-2.55, 0.5, 0.22 * side),
      m,
      0.06
    )
  );
}

/** The gearbox's main and differential housings, behind the bellhousing. */
export function buildPrototypeGearboxCase(m: CarMaterials): Mesh[] {
  return [
    box("gearbox-main-housing", [0.4, 0.2, 0.22], [-1.58, 0.33, 0], m.rim),
    box("differential-housing", [0.18, 0.2, 0.3], [-1.5, 0.3, 0], m.metal),
  ];
}

/** A driveshaft to each rear wheel, each with its torque sensor. */
export function buildPrototypeDriveshafts(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const inboard = at(AXLES.rear, 0.3, 0.15 * side);
    const hub = at(AXLES.rear, TYRE_RADIUS, 0.68 * side);
    const sensor = new CylinderGeometry(0.035, 0.035, 0.06, 20);
    sensor.rotateX(Math.PI / 2);
    const middle = inboard.clone().lerp(hub, 0.25);
    sensor.translate(middle.x, middle.y, middle.z);
    return [
      tube(`driveshaft-${sideName(side)}`, inboard, hub, m, 0.04),
      part(`torque-sensor-${sideName(side)}`, sensor, m.duct),
    ];
  });
}

// Fuel system ----------------------------------------------------------------

/** The fuel cell behind the seat, ahead of the battery. */
export function buildPrototypeFuelCell(m: CarMaterials): Mesh[] {
  return [box("fuel-cell", [0.2, 0.42, 0.62], [-0.42, 0.34, 0], m.carbonMatte)];
}

/** The refuelling coupling in the right-hand side of the body. */
export function buildPrototypeRefuellingCoupling(m: CarMaterials): Mesh[] {
  const z = 0.9;
  return [
    alongZ(
      "refuelling-coupling",
      0.04,
      [z - 0.04, z + 0.01],
      [-0.35, 0.42],
      m.metal
    ),
    alongZ(
      "refuelling-coupling-valve",
      0.022,
      [z + 0.005, z + 0.015],
      [-0.35, 0.42],
      m.void
    ),
  ];
}

/** A cylinder of `radius` lying along z, from z0 to z1, at (x, y). */
function alongZ(
  name: string,
  radius: number,
  [z0, z1]: [number, number],
  [x, y]: [number, number],
  material: Material
): Mesh {
  const geometry = new CylinderGeometry(radius, radius, Math.abs(z1 - z0), 28);
  geometry.rotateX(Math.PI / 2);
  geometry.translate(x, y, (z0 + z1) / 2);
  return part(name, geometry, material);
}

/** The fuel flow meter between the fuel cell and the engine. */
export function buildPrototypeFuelFlowMeter(m: CarMaterials): Mesh[] {
  return [alongX("fuel-flow-meter", 0.03, [-0.52, -0.62], [0.6, 0], m.metal)];
}

// Cooling --------------------------------------------------------------------

/** A radiator in each side of the car, leaning forward. */
export function buildPrototypeRadiators(m: CarMaterials): Mesh[] {
  return sides.map((side) =>
    box(
      `radiator-${sideName(side)}`,
      [0.06, 0.3, 0.32],
      [0.05, 0.3, 0.64 * side],
      m.duct,
      -0.35
    )
  );
}

/** The oil tank over the gearbox, and its catch tank. */
export function buildPrototypeOilSystem(m: CarMaterials): Mesh[] {
  return [
    alongX("oil-tank", 0.07, [-1.5, -1.8], [0.53, 0], m.metal),
    alongX("oil-catch-tank", 0.04, [-1.62, -1.76], [0.64, 0], m.rim),
  ];
}

// Suspension -----------------------------------------------------------------

/** Where each hub sits inside its wheel, on the right side. */
const HUB_Z = 0.68;

/** Upper and lower wishbones and an upright at each wheel of an axle. */
function wishbones(
  axleX: number,
  inboardZ: number,
  upperY: number,
  m: CarMaterials
): Mesh[] {
  return sides.flatMap((side) => {
    const s = sideName(side);
    const hub = (y: number) => at(axleX, y, HUB_Z * side);
    const leg = (name: string, dx: number, y: number, hubY: number) =>
      part(
        `${name}-${s}`,
        strut(at(axleX + dx, y, inboardZ * side), hub(hubY), 0.05, 0.02),
        m.carbon
      );
    return [
      leg("lower-wishbone-front-leg", 0.26, 0.16, 0.16),
      leg("lower-wishbone-rear-leg", -0.26, 0.16, 0.16),
      leg("upper-wishbone-front-leg", 0.22, upperY, 0.52),
      leg("upper-wishbone-rear-leg", -0.22, upperY, 0.52),
      part(
        `upright-${s}`,
        new BoxGeometry(0.1, 0.42, 0.05).translate(
          axleX,
          0.35,
          (HUB_Z - 0.02) * side
        ),
        m.carbonMatte
      ),
    ];
  });
}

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
    const ring = new TorusGeometry(0.04, 0.007, 6, 24);
    ring.applyQuaternion(turn);
    ring.translate(centre.x, centre.y, centre.z);
    return part(`${name}-coil-${i + 1}`, ring, m.rim);
  });
}

/**
 * Inboard dampers lying along the car over an axle, with their springs, a
 * pushrod down to each lower wishbone and the anti-roll bar across.
 */
function dampers(
  axleX: number,
  toward: 1 | -1,
  y: number,
  m: CarMaterials
): Mesh[] {
  const perSide = sides.flatMap((side) => {
    const s = sideName(side);
    const front = at(axleX, y, 0.12 * side);
    const back = at(axleX - 0.36 * toward, y, 0.16 * side);
    return [
      tube(`damper-${s}`, front, back, m, 0.04),
      ...coil(
        `spring-${s}`,
        front.clone().lerp(back, 0.15),
        front.clone().lerp(back, 0.65),
        m
      ),
      part(
        `pushrod-${s}`,
        strut(at(axleX, 0.18, (HUB_Z - 0.06) * side), front, 0.03, 0.02),
        m.carbon
      ),
    ];
  });
  return [
    ...perSide,
    tube(
      "anti-roll-bar",
      at(axleX + 0.04 * toward, y - 0.04, 0.2),
      at(axleX + 0.04 * toward, y - 0.04, -0.2),
      m,
      0.025
    ),
  ];
}

/** The front wishbones and uprights. */
export function buildPrototypeFrontWishbones(m: CarMaterials): Mesh[] {
  return wishbones(AXLES.front, 0.2, 0.38, m);
}

/** The front dampers, springs and anti-roll bar, over the front bulkhead. */
export function buildPrototypeFrontDampers(m: CarMaterials): Mesh[] {
  return dampers(AXLES.front, 1, 0.36, m);
}

/** The steering rack across the front, with a track rod to each upright. */
export function buildPrototypeSteeringRack(m: CarMaterials): Mesh[] {
  const x = AXLES.front + 0.14;
  const y = 0.3;
  return [
    tube("steering-rack", at(x, y, 0.22), at(x, y, -0.22), m, 0.045),
    ...sides.map((side) =>
      tube(
        `track-rod-${sideName(side)}`,
        at(x, y, 0.22 * side),
        at(AXLES.front + 0.1, y + 0.01, (HUB_Z - 0.03) * side),
        m,
        0.02
      )
    ),
  ];
}

/** The rear wishbones and uprights, mounted to the gearbox. */
export function buildPrototypeRearWishbones(m: CarMaterials): Mesh[] {
  return wishbones(AXLES.rear, 0.14, 0.5, m);
}

/** The rear dampers, springs and anti-roll bar, over the gearbox. */
export function buildPrototypeRearDampers(m: CarMaterials): Mesh[] {
  return dampers(AXLES.rear, -1, 0.56, m);
}

// Brakes ---------------------------------------------------------------------

/** The rear brake-by-wire unit, beside the gearbox. */
export function buildPrototypeBrakeByWire(m: CarMaterials): Mesh[] {
  return [
    box("brake-by-wire-unit", [0.14, 0.08, 0.1], [-1.2, 0.2, 0.32], m.duct),
  ];
}

// Electronics ----------------------------------------------------------------

/** The engine control unit, low in the left of the car. */
export function buildPrototypeEcu(m: CarMaterials): Mesh[] {
  return [box("ecu", [0.22, 0.06, 0.16], [0.7, 0.16, -0.55], m.rim)];
}

/** The compulsory data logger, low in the right of the car. */
export function buildPrototypeDataLogger(m: CarMaterials): Mesh[] {
  return [box("data-logger", [0.18, 0.05, 0.14], [0.7, 0.16, 0.55], m.rim)];
}

/** The telemetry and marshalling unit, ahead of the cockpit, with its antenna. */
export function buildPrototypeTelemetryUnit(m: CarMaterials): Mesh[] {
  return [
    box("telemetry-unit", [0.14, 0.05, 0.12], [1.12, 0.48, 0.0], m.rim),
    tube("telemetry-antenna", at(-0.7, 0.98, 0), at(-0.7, 1.06, 0), m, 0.012),
  ];
}

/** The accident data recorder, on the floor of the tub. */
export function buildPrototypeAccidentDataRecorder(m: CarMaterials): Mesh[] {
  return [
    box("accident-data-recorder", [0.12, 0.05, 0.08], [0.95, 0.12, 0], m.metal),
  ];
}

// Lights ---------------------------------------------------------------------

/** A headlight unit lying on the nose at each side. */
export function buildPrototypeHeadlights(m: CarMaterials): Mesh[] {
  return sides.flatMap((side) => {
    const x = 2.1;
    const z = 0.6 * side;
    const y = bodyTopAt(x, Math.abs(z));
    const lens = new SphereGeometry(0.1, 24, 12);
    lens.scale(1.4, 0.22, 0.75);
    lens.translate(x, y, z);
    // A silver reflector, so the lamp reads as a light, not a hole.
    return [part(`headlight-${sideName(side)}`, lens, m.metal)];
  });
}

/** The rear light bar across the tail, and the rain light in the middle. */
export function buildPrototypeRearLights(m: CarMaterials): Mesh[] {
  return [
    ...sides.map((side) =>
      box(
        `rear-light-${sideName(side)}`,
        [0.014, 0.03, 0.5],
        [-2.505, 0.5, 0.55 * side],
        m.marking
      )
    ),
    box("rain-light", [0.016, 0.06, 0.1], [-2.51, 0.36, 0], m.marking),
  ];
}

/** The hybrid safety light on top of the roof. */
export function buildPrototypeSafetyLight(m: CarMaterials): Mesh[] {
  const dome = new SphereGeometry(
    0.035,
    20,
    10,
    0,
    Math.PI * 2,
    0,
    Math.PI / 2
  );
  dome.translate(-0.1, 1.035, 0);
  return [part("safety-light", dome, m.marking)];
}

// Cockpit --------------------------------------------------------------------

/** The seat shell, reclined behind the front roll structure. */
export function buildPrototypeSeat(m: CarMaterials): Mesh[] {
  return [
    box("seat-base", [0.46, 0.06, 0.42], [0.05, 0.12, 0], m.carbonMatte, 0.08),
    box("seat-back", [0.06, 0.6, 0.44], [-0.25, 0.42, 0], m.carbonMatte, 0.45),
    box("seat-insert", [0.3, 0.04, 0.34], [0.03, 0.17, 0], m.duct, 0.08),
  ];
}

/** The steering wheel in front of the driver. */
export function buildPrototypeSteeringWheel(m: CarMaterials): Mesh[] {
  const rim = new TorusGeometry(0.13, 0.016, 10, 40);
  rim.scale(1, 0.75, 1);
  rim.rotateY(Math.PI / 2);
  rim.rotateZ(-0.35);
  rim.translate(0.55, 0.6, 0);
  return [
    part("steering-wheel-rim", rim, m.carbonMatte),
    box(
      "steering-wheel-centre",
      [0.03, 0.12, 0.2],
      [0.56, 0.6, 0],
      m.carbon,
      -0.35
    ),
  ];
}

/** The driver's display at the base of the windscreen. */
export function buildPrototypeDisplay(m: CarMaterials): Mesh[] {
  return [
    box(
      "display-housing",
      [0.05, 0.12, 0.28],
      [0.78, 0.66, 0],
      m.carbonMatte,
      -0.4
    ),
    box("display-screen", [0.01, 0.1, 0.24], [0.755, 0.66, 0], m.glass, -0.4),
  ];
}
