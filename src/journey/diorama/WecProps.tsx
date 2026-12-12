import type { ReactNode } from "react";
import { scenePalette } from "../../scenePalette.ts";
import type { Vec3 } from "./board.ts";
import { Box, Figure, Screen, SmallFigure, Tyre, Wheel } from "./blocks.tsx";

/*
 * WEC's Location props (ADR-0003): low-poly blocks centred on the origin and
 * about 4 units across, in `structure` greys (DESIGN.md: Location props never
 * use the accent). `locationProps.ts` registers them.
 */

/** Where a car stands and which way it faces, at what size. */
interface Placing {
  readonly p?: Vec3;
  /** Turn about the vertical axis, in radians; 0 faces +x. */
  readonly turn?: number;
  readonly scale?: number;
}

/** A turn that points a car's nose (+x) towards the viewer (+z). */
const NOSE_TO_PIT_LANE = -Math.PI / 2;

/** Four wheels at the given axle positions and track. */
function Wheels({
  axles,
  track,
  radius,
}: {
  axles: readonly number[];
  track: number;
  radius: number;
}) {
  return (
    <>
      {axles.flatMap((x) =>
        [-track, track].map((z) => (
          <Wheel
            key={`${x},${z}`}
            p={[x, radius, z]}
            radius={radius}
            width={0.3}
          />
        ))
      )}
    </>
  );
}

/**
 * The stylised, unbranded closed-cockpit prototype: a long, low body over
 * covered wheels, a canopy set forward, an engine-cover fin running back to
 * a full-width rear wing between endplates, and a splitter under the nose.
 */
function Prototype({ p = [0, 0, 0], turn = 0, scale = 0.8 }: Placing) {
  const { bodywork, carbon } = scenePalette;
  return (
    <group position={p} rotation-y={turn} scale={scale}>
      <Box p={[0, 0.3, 0]} s={[3.8, 0.34, 1.75]} c={bodywork} />
      {[-1.2, 1.2].flatMap((x) =>
        [-0.72, 0.72].map((z) => (
          <Box
            key={`${x},${z}`}
            p={[x, 0.5, z]}
            s={[0.9, 0.22, 0.32]}
            c={bodywork}
          />
        ))
      )}
      <Box p={[2.0, 0.12, 0]} s={[0.4, 0.06, 1.75]} c={carbon} />
      <Box p={[0.35, 0.62, 0]} s={[1.2, 0.3, 0.75]} c={carbon} />
      <Box p={[-0.75, 0.62, 0]} s={[1.6, 0.3, 0.5]} c={bodywork} />
      <Box p={[-1.0, 0.86, 0]} s={[1.4, 0.36, 0.05]} c={bodywork} />
      <Box p={[-1.8, 1.0, 0]} s={[0.4, 0.06, 1.8]} c={carbon} />
      {[-0.88, 0.88].map((z) => (
        <Box key={z} p={[-1.8, 0.8, z]} s={[0.5, 0.42, 0.04]} c={carbon} />
      ))}
      <Wheels axles={[-1.2, 1.2]} track={0.72} radius={0.32} />
    </group>
  );
}

/**
 * The stylised, unbranded GT3 coupé: a road car's shape, with a long bonnet
 * over the front-mounted engine, a cabin with a roof set back, a splitter,
 * and a rear wing standing on two stays.
 */
function GtCar({ p = [0, 0, 0], turn = 0, scale = 0.8 }: Placing) {
  const { bodywork, carbon } = scenePalette;
  return (
    <group position={p} rotation-y={turn} scale={scale}>
      <Box p={[0, 0.42, 0]} s={[3.6, 0.46, 1.6]} c={bodywork} />
      <Box p={[-0.45, 0.88, 0]} s={[1.5, 0.46, 1.3]} c={carbon} />
      <Box p={[-0.45, 1.14, 0]} s={[1.2, 0.06, 1.24]} c={bodywork} />
      <Box p={[1.85, 0.16, 0]} s={[0.3, 0.06, 1.6]} c={carbon} />
      {[-0.4, 0.4].map((z) => (
        <Box key={z} p={[-1.6, 0.8, z]} s={[0.12, 0.34, 0.05]} c={carbon} />
      ))}
      <Box p={[-1.62, 1.0, 0]} s={[0.4, 0.05, 1.6]} c={carbon} />
      <Wheels axles={[-1.15, 1.15]} track={0.7} radius={0.34} />
    </group>
  );
}

/** The car on track, with one of its crew of drivers aboard. */
export function WecCockpit() {
  return (
    <group>
      <Prototype />
      <SmallFigure p={[0.28, 0.38, 0]} scale={0.5} />
    </group>
  );
}

/** One car's bay: a pale floor with the car facing the pit lane. */
function Bay({ x, children }: { x: number; children: ReactNode }) {
  return (
    <group position={[x, 0, 0]}>
      <Box
        p={[0, 0.02, 0]}
        s={[2.15, 0.04, 3.2]}
        c={scenePalette.structureLight}
      />
      {children}
    </group>
  );
}

/**
 * The team's two garages, open to the pit lane: the Hypercar and the LMGT3
 * car side by side, each in its own bay with its own mechanics, a stack of
 * tyres at the back and a screen on the back wall.
 */
export function WecGarage() {
  const { structure, carbon } = scenePalette;
  return (
    <group>
      <Bay x={-1.1}>
        <Prototype p={[0, 0.04, 0.15]} turn={NOSE_TO_PIT_LANE} scale={0.55} />
        <Figure p={[-0.8, 0.04, 1.1]} />
        <Figure p={[0.8, 0.04, 0.3]} />
        <Tyre p={[0.78, 0.19, -1.25]} />
        <Tyre p={[0.78, 0.47, -1.25]} />
      </Bay>
      <Bay x={1.1}>
        <GtCar p={[0, 0.04, 0.15]} turn={NOSE_TO_PIT_LANE} scale={0.55} />
        <Figure p={[0.8, 0.04, 1.1]} />
        <Figure p={[-0.8, 0.04, 0.3]} />
        <Tyre p={[-0.78, 0.19, -1.25]} />
        <Tyre p={[-0.78, 0.47, -1.25]} />
      </Bay>
      <Box p={[0, 1, -1.6]} s={[4.4, 2, 0.1]} c={structure} />
      {[-2.2, 0, 2.2].map((x) => (
        <Box key={x} p={[x, 1, 0]} s={[0.1, 2, 3.2]} c={structure} />
      ))}
      {/* The roof covers only the back of the bays, so light reaches the cars. */}
      <Box p={[0, 2.05, -0.6]} s={[4.5, 0.1, 2.1]} c={carbon} />
      {[-1.1, 1.1].map((x) => (
        <Screen key={x} p={[x, 1.4, -1.53]} s={[1.1, 0.5, 0.04]} />
      ))}
    </group>
  );
}
