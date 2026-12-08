// The NASCAR Cup Series Reference Car's other Assemblies: underwing, safety
// flaps, bumpers, safety cell, engine, cooling, transaxle, fuel system,
// electronics and cockpit. Car axes: x forward, y up, z to the right.
// Units are metres.
import {
  CylinderGeometry,
  SphereGeometry,
  type Mesh,
  type Vector3,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { strut } from "./geometry.ts";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";
import { at, greenhouseAt, lowerBodyAt, tube } from "./stockCar.ts";

type Material = CarMaterials[keyof CarMaterials];
type Triple = readonly [number, number, number];

/** A rounded box of the given size, centred at `centre`, turned by `tilt` radians about z. */
function box(
  name: string,
  size: Triple,
  centre: Triple,
  material: Material,
  tilt = 0
): Mesh {
  const radius = Math.min(0.01, ...size.map((s) => s / 3));
  const geometry = new RoundedBoxGeometry(...size, 2, radius);
  geometry.rotateZ(tilt);
  geometry.translate(...centre);
  return part(name, geometry, material);
}

/** Where the driver sits: on the left of the car. */
const DRIVER_Z = -0.37;

// Underwing --------------------------------------------------------------

/** The stepped splitter under the nose. */
export function buildSplitter(m: CarMaterials): Mesh[] {
  return [
    box("splitter-lower-step", [0.5, 0.018, 1.72], [2.32, 0.07, 0], m.carbon),
    box("splitter-upper-step", [0.18, 0.018, 1.5], [2.5, 0.1, 0], m.carbon),
  ];
}

/** The flat undertray, nose to tail between the wheels. */
export function buildUndertray(m: CarMaterials): Mesh[] {
  return [box("undertray", [4.0, 0.015, 1.4], [0.1, 0.085, 0], m.carbonMatte)];
}

/** How steeply the diffuser rises towards the tail. */
const DIFFUSER_TILT = -0.32;

/** The diffuser at the tail, with the fewer strakes of this setup. */
export function buildStockDiffuser(m: CarMaterials): Mesh[] {
  const centre: Triple = [-2.2, 0.18, 0];
  const strakes = [0.22, 0.52].flatMap((z) =>
    sides.map((side) =>
      box(
        `diffuser-strake-${z === 0.22 ? "inner" : "outer"}-${sideName(side)}`,
        [0.55, 0.12, 0.01],
        [centre[0], centre[1] - 0.06, z * side],
        m.carbon,
        DIFFUSER_TILT
      )
    )
  );
  return [
    box("diffuser-ramp", [0.62, 0.015, 1.4], centre, m.carbon, DIFFUSER_TILT),
    ...strakes,
  ];
}

// Safety flaps -----------------------------------------------------------

/** The two roof flaps, lying closed in the roof. */
export function buildRoofFlaps(m: CarMaterials): Mesh[] {
  return [-0.5, -0.78].map((x, i) =>
    box(
      `roof-flap-${i === 0 ? "front" : "rear"}`,
      [0.2, 0.012, 0.62],
      [x, greenhouseAt(x).top + 0.016, 0],
      m.carbonMatte
    )
  );
}

/** A flap lying along each windscreen pillar. */
export function buildAPostFlaps(m: CarMaterials): Mesh[] {
  const top = greenhouseAt(0.08).top - 0.05;
  return sides.map((side) =>
    part(
      `a-post-flap-${sideName(side)}`,
      strut(
        at(0.56, 0.87, 0.8 * side),
        at(0.26, top - 0.1, 0.74 * side),
        0.07,
        0.014
      ),
      m.carbonMatte
    )
  );
}

// Bumpers ----------------------------------------------------------------

/** A bumper beam across the car at x, with struts back to the frame at `frameX`. */
function bumper(name: string, x: number, frameX: number, m: CarMaterials) {
  return [
    tube(`${name}-beam`, at(x, 0.32, -0.78), at(x, 0.32, 0.78), m, 0.07),
    ...sides.map((side) =>
      tube(
        `${name}-strut-${sideName(side)}`,
        at(x, 0.32, 0.5 * side),
        at(frameX, 0.34, 0.38 * side),
        m,
        0.045
      )
    ),
  ];
}

/** The front bumper structure. */
export function buildFrontBumper(m: CarMaterials): Mesh[] {
  return bumper("front-bumper", 2.42, 2.22, m);
}

/** The rear bumper structure. */
export function buildRearBumper(m: CarMaterials): Mesh[] {
  return bumper("rear-bumper", -2.36, -2.18, m);
}

// Safety cell ------------------------------------------------------------

/** The driver's seat, with foam either side of the head. */
export function buildSeat(m: CarMaterials): Mesh[] {
  return [
    box(
      "seat-base",
      [0.46, 0.07, 0.44],
      [-0.12, 0.24, DRIVER_Z],
      m.carbonMatte
    ),
    box(
      "seat-back",
      [0.07, 0.72, 0.46],
      [-0.42, 0.6, DRIVER_Z],
      m.carbonMatte,
      0.22
    ),
    ...sides.map((side) =>
      box(
        `head-surround-${sideName(side)}`,
        [0.22, 0.22, 0.07],
        [-0.46, 0.98, DRIVER_Z + 0.17 * side],
        m.duct
      )
    ),
  ];
}

/** The net across the driver's door window. */
export function buildWindowNet(m: CarMaterials): Mesh[] {
  const z = -0.76;
  const [front, back, low, high] = [0.05, -0.5, 0.86, 1.08];
  const strand = (name: string, a: Vector3, b: Vector3) =>
    part(name, strut(a, b, 0.008, 0.008), m.marking);
  const uprights = Array.from({ length: 7 }, (_, i) => {
    const x = front + ((back - front) * i) / 6;
    return strand(`window-net-strand-${i + 1}`, at(x, low, z), at(x, high, z));
  });
  const rows = Array.from({ length: 5 }, (_, i) => {
    const y = low + ((high - low) * i) / 4;
    return strand(`window-net-row-${i + 1}`, at(front, y, z), at(back, y, z));
  });
  return [...uprights, ...rows];
}

// Engine -----------------------------------------------------------------

/** The engine sits behind the front axle, between the front wheels. */
const ENGINE = { x: 1.12, length: 0.62 } as const;

/** The V8: the block, its two cylinder banks and the sump. */
export function buildV8(m: CarMaterials): Mesh[] {
  // Each bank leans out from the centre line, making the V.
  const banks = sides.map((side) => {
    const bank = new RoundedBoxGeometry(ENGINE.length, 0.14, 0.2, 2, 0.01);
    bank.rotateX(0.6 * side);
    bank.translate(ENGINE.x, 0.5, 0.16 * side);
    return part(`cylinder-bank-${sideName(side)}`, bank, m.metal);
  });
  return [
    box("engine-block", [ENGINE.length, 0.24, 0.3], [ENGINE.x, 0.36, 0], m.rim),
    box("sump", [ENGINE.length - 0.1, 0.08, 0.26], [ENGINE.x, 0.2, 0], m.rim),
    ...banks,
  ];
}

/** The intake manifold, and the tapered spacer on top of it. */
export function buildIntakeAndSpacer(m: CarMaterials): Mesh[] {
  const spacer = new CylinderGeometry(0.08, 0.06, 0.03, 24);
  spacer.translate(ENGINE.x, 0.67, 0);
  return [
    box("intake-manifold", [0.42, 0.07, 0.24], [ENGINE.x, 0.62, 0], m.metal),
    part("tapered-spacer", spacer, m.rim),
  ];
}

// Cooling ----------------------------------------------------------------

/** The radiator behind the grille, leaning back. */
export function buildRadiator(m: CarMaterials): Mesh[] {
  return [box("radiator", [0.06, 0.34, 0.82], [2.12, 0.38, 0], m.duct, 0.35)];
}

/** Slatted louvres in the hood where the radiator's air leaves. */
export function buildHoodLouvres(m: CarMaterials): Mesh[] {
  return [1.84, 1.9, 1.96, 2.02, 2.08].flatMap((x, i) =>
    sides.map((side) =>
      box(
        `louvre-${i + 1}-${sideName(side)}`,
        [0.03, 0.012, 0.34],
        [x, lowerBodyAt(x).top + 0.022, 0.24 * side],
        m.seam
      )
    )
  );
}

// Transaxle ---------------------------------------------------------------

/** The transaxle between the rear wheels. */
export function buildTransaxle(m: CarMaterials): Mesh[] {
  return [
    box("transaxle-case", [0.34, 0.24, 0.36], [-1.4, 0.36, 0], m.rim),
    box("bell-housing", [0.14, 0.18, 0.2], [-1.17, 0.34, 0], m.metal),
  ];
}

/** The propshaft from the engine back to the transaxle. */
export function buildPropshaft(m: CarMaterials): Mesh[] {
  return [tube("propshaft", at(0.8, 0.3, 0), at(-1.1, 0.33, 0), m, 0.05)];
}

// Fuel system ------------------------------------------------------------

/** The fuel cell in the rear clip. */
export function buildFuelCell(m: CarMaterials): Mesh[] {
  return [box("fuel-cell", [0.42, 0.3, 0.8], [-1.92, 0.34, 0], m.carbonMatte)];
}

// Electronics ------------------------------------------------------------

/** The engine control unit, on the passenger side. */
export function buildEcu(m: CarMaterials): Mesh[] {
  return [box("ecu", [0.22, 0.06, 0.16], [0.1, 0.3, 0.45], m.rim)];
}

/** The engine interface unit, near the engine. */
export function buildEngineInterfaceUnit(m: CarMaterials): Mesh[] {
  return [
    box("engine-interface-unit", [0.16, 0.05, 0.12], [0.72, 0.4, 0.42], m.rim),
  ];
}

/** NASCAR's incident data recorder, on the left frame rail. */
export function buildIncidentDataRecorder(m: CarMaterials): Mesh[] {
  return [
    box(
      "incident-data-recorder",
      [0.12, 0.05, 0.08],
      [0.3, 0.23, -0.64],
      m.metal
    ),
  ];
}

// Cockpit ----------------------------------------------------------------

/** The gear shifter, to the driver's right. */
export function buildShifter(m: CarMaterials): Mesh[] {
  const knob = new SphereGeometry(0.03, 16, 12);
  knob.translate(0.06, 0.52, -0.13);
  return [
    tube("shifter-lever", at(0.0, 0.24, -0.12), at(0.06, 0.5, -0.13), m, 0.018),
    part("shifter-knob", knob, m.carbonMatte),
  ];
}

/** The digital display in front of the driver. */
export function buildDriverDisplay(m: CarMaterials): Mesh[] {
  return [
    box(
      "display-housing",
      [0.05, 0.14, 0.3],
      [0.45, 0.68, DRIVER_Z],
      m.carbonMatte,
      -0.3
    ),
    box(
      "display-screen",
      [0.01, 0.11, 0.26],
      [0.42, 0.67, DRIVER_Z],
      m.glass,
      -0.3
    ),
  ];
}
