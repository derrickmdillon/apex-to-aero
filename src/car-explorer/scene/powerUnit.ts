// The power unit (a 90-degree V6 with its turbocharger, exhaust and MGU-K),
// its energy store, fuel cell and cooling, all sized to sit inside the
// bodywork behind the cockpit.
import {
  CatmullRomCurve3,
  CylinderGeometry,
  TorusGeometry,
  TubeGeometry,
  Vector3,
  type Mesh,
} from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { CarMaterials } from "./materials.ts";
import { part, sideName, sides } from "./parts.ts";

/** Engine block length along the car, front face to rear face. */
const BLOCK = { front: -0.14, rear: -0.86 } as const;
const BLOCK_LENGTH = BLOCK.front - BLOCK.rear;
const BLOCK_X = (BLOCK.front + BLOCK.rear) / 2;
const BANK_ANGLE = Math.PI / 4;

function bank(side: 1 | -1, m: CarMaterials) {
  const name = sideName(side);
  const head = new RoundedBoxGeometry(BLOCK_LENGTH, 0.2, 0.13, 3, 0.02);
  head.rotateX(-BANK_ANGLE * side);
  head.translate(BLOCK_X, 0.34, 0.085 * side);
  const camCover = new RoundedBoxGeometry(
    BLOCK_LENGTH - 0.06,
    0.05,
    0.11,
    3,
    0.02
  );
  camCover.translate(0, 0.11, 0);
  camCover.rotateX(-BANK_ANGLE * side);
  camCover.translate(BLOCK_X, 0.34, 0.085 * side);
  return [
    part(`cylinder-bank-${name}`, head, m.rim),
    part(`cam-cover-${name}`, camCover, m.carbonMatte),
  ];
}

/** Turbine, shaft and compressor on one axis behind the engine. */
export function buildTurbocharger(m: CarMaterials): Mesh[] {
  const compressor = new TorusGeometry(0.065, 0.03, 16, 48);
  compressor.rotateY(Math.PI / 2);
  compressor.translate(-0.94, 0.38, 0);
  const shaft = new CylinderGeometry(0.035, 0.035, 0.16, 24);
  shaft.rotateZ(Math.PI / 2);
  shaft.translate(-1.0, 0.38, 0);
  const turbine = new TorusGeometry(0.06, 0.028, 16, 48);
  turbine.rotateY(Math.PI / 2);
  turbine.translate(-1.07, 0.38, 0);
  return [
    part("compressor", compressor, m.metal),
    part("turbo-shaft", shaft, m.rim),
    part("turbine", turbine, m.metal),
  ];
}

/** Exhaust primaries from each bank to the turbine, and the tailpipe. */
export function buildExhaust(m: CarMaterials): Mesh[] {
  const primaries = sides.map((side) =>
    part(
      `exhaust-manifold-${sideName(side)}`,
      new TubeGeometry(
        new CatmullRomCurve3([
          new Vector3(-0.2, 0.3, 0.2 * side),
          new Vector3(-0.55, 0.28, 0.23 * side),
          new Vector3(-0.9, 0.3, 0.14 * side),
          new Vector3(-1.07, 0.36, 0.05 * side),
        ]),
        48,
        0.022,
        12,
        false
      ),
      m.metal
    )
  );
  const tailpipe = part(
    "tailpipe",
    new TubeGeometry(
      new CatmullRomCurve3([
        new Vector3(-1.1, 0.38, 0),
        new Vector3(-1.4, 0.4, 0),
        new Vector3(-1.9, 0.42, 0),
      ]),
      32,
      0.04,
      16,
      false
    ),
    m.metal
  );
  return [...primaries, tailpipe];
}

/** The V6 engine: crankcase, both cylinder banks and the intake plenum. */
export function buildEngine(m: CarMaterials): Mesh[] {
  const crankcase = new RoundedBoxGeometry(BLOCK_LENGTH, 0.16, 0.26, 3, 0.025);
  crankcase.translate(BLOCK_X, 0.2, 0);
  const plenum = new CylinderGeometry(0.05, 0.05, BLOCK_LENGTH - 0.1, 24);
  plenum.rotateZ(Math.PI / 2);
  plenum.translate(BLOCK_X, 0.47, 0);
  return [
    part("crankcase", crankcase, m.rim),
    ...sides.flatMap((side) => bank(side, m)),
    part("plenum", plenum, m.carbon),
  ];
}

/** The MGU-K, alongside the engine. */
export function buildMguK(m: CarMaterials): Mesh[] {
  const mguk = new CylinderGeometry(0.06, 0.06, 0.2, 32);
  mguk.rotateZ(Math.PI / 2);
  mguk.translate(-0.3, 0.17, -0.19);
  return [part("mgu-k", mguk, m.carbonMatte)];
}

/** The energy store: the battery under the fuel tank, inside the chassis. */
export function buildEnergyStore(m: CarMaterials): Mesh[] {
  const battery = new RoundedBoxGeometry(0.36, 0.065, 0.44, 3, 0.012);
  battery.translate(0.06, 0.118, 0);
  return [part("energy-store", battery, m.carbonMatte)];
}

/** The power unit's control electronics, sealed in with the energy store. */
export function buildControlElectronics(m: CarMaterials): Mesh[] {
  const box = new RoundedBoxGeometry(0.1, 0.04, 0.3, 2, 0.008);
  box.translate(-0.06, 0.172, 0);
  return [part("control-electronics", box, m.rim)];
}

/** The fuel cell: one rubber bladder behind the driver's seat. */
export function buildFuelCell(m: CarMaterials): Mesh[] {
  const cell = new RoundedBoxGeometry(0.22, 0.42, 0.5, 4, 0.05);
  cell.translate(-0.015, 0.415, 0);
  return [part("fuel-cell", cell, m.duct)];
}

/** The FIA fuel flow meter, which sits inside the fuel cell. */
export function buildFuelFlowMeter(m: CarMaterials): Mesh[] {
  const meter = new CylinderGeometry(0.025, 0.025, 0.09, 20);
  meter.translate(-0.05, 0.26, 0.12);
  return [part("fuel-flow-meter", meter, m.metal)];
}

/** A radiator core inside each sidepod, leaning back behind the inlet. */
export function buildRadiators(m: CarMaterials): Mesh[] {
  return sides.map((side) => {
    const core = new RoundedBoxGeometry(0.045, 0.32, 0.22, 2, 0.006);
    core.rotateZ(0.45);
    core.translate(0.38, 0.37, 0.52 * side);
    return part(`radiator-${sideName(side)}`, core, m.metal);
  });
}

/** The charge air cooler, which cools the air from the turbocharger. */
export function buildChargeAirCooler(m: CarMaterials): Mesh[] {
  const core = new RoundedBoxGeometry(0.05, 0.24, 0.17, 2, 0.006);
  core.rotateZ(0.45);
  core.translate(0.02, 0.33, 0.48);
  return [part("charge-air-cooler", core, m.rim)];
}
