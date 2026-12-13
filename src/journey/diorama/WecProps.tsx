import type { ReactNode } from "react";
import { scenePalette } from "../../scenePalette.ts";
import type { Vec3 } from "./board.ts";
import {
  Box,
  DataHall,
  Desk,
  Figure,
  FuelTank,
  Headquarters,
  Room,
  Screen,
  SmallFigure,
  Tyre,
  Wheel,
} from "./blocks.tsx";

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
        <Tyre p={[0.74, 0.19, -1.25]} />
        <Tyre p={[0.74, 0.47, -1.25]} />
      </Bay>
      <Bay x={1.1}>
        <GtCar p={[0, 0.04, 0.15]} turn={NOSE_TO_PIT_LANE} scale={0.55} />
        <Figure p={[0.8, 0.04, 1.1]} />
        <Figure p={[-0.8, 0.04, 0.3]} />
        <Tyre p={[-0.74, 0.19, -1.25]} />
        <Tyre p={[-0.74, 0.47, -1.25]} />
      </Bay>
      <Box p={[0, 1, -1.6]} s={[4.4, 2, 0.1]} c={structure} />
      {[-2.2, 0, 2.2].map((x) => (
        <Box key={x} p={[x, 1, 0]} s={[0.1, 2, 3.2]} c={structure} />
      ))}
      {/* A canopy over the back wall only, so the cars and screens show. */}
      <Box p={[0, 2.05, -1.3]} s={[4.5, 0.1, 0.6]} c={carbon} />
      {[-1.1, 1.1].map((x) => (
        <Screen key={x} p={[x, 1.4, -1.53]} s={[1.1, 0.5, 0.04]} />
      ))}
    </group>
  );
}

/**
 * The operations room at the factory: one row of desks, a few engineers
 * following each car's data, before a screen per car, in a room opened up at
 * the front so the camera can see in.
 */
export function WecRemoteOperations() {
  return (
    <group>
      <Room
        width={4.2}
        depth={3}
        height={2.2}
        walls="back-and-sides"
        quartered={false}
      />
      {[-1, 1].map((x) => (
        <Screen key={x} p={[x, 1.4, -1.37]} s={[1.7, 0.9, 0.04]} />
      ))}
      {[-1.4, -0.5, 0.5, 1.4].map((x) => (
        <Desk key={x} p={[x, 0.1, -0.2]} staffed={x !== 1.4} />
      ))}
    </group>
  );
}

/**
 * The factory, cut open into its four areas: the design office, the wind
 * tunnel with a prototype in it, the build floor with a bare chassis on
 * stands, and the GT car being prepared.
 */
export function WecFactory() {
  const { structureLight, carbon } = scenePalette;
  return (
    <group>
      <Room
        width={5.4}
        depth={4.2}
        height={2.8}
        walls="back-and-left"
        quartered
      />

      {/* Design office (back left): desks with screens. */}
      {[-1.9, -0.7].map((x) => (
        <Desk key={x} p={[x, 0.1, -1.3]} />
      ))}

      {/* Build floor (front left): a bare chassis on stands. */}
      <group position={[-1.35, 0.1, 1.05]}>
        {[-0.7, 0.7].map((x) => (
          <Box
            key={x}
            p={[x, 0.2, 0]}
            s={[0.15, 0.4, 0.9]}
            c={structureLight}
          />
        ))}
        <Box p={[0, 0.55, 0]} s={[1.9, 0.3, 0.8]} c={carbon} />
        <Box p={[0.2, 0.8, 0]} s={[0.7, 0.25, 0.55]} c={carbon} />
        <Figure p={[0.4, 0, 0.75]} />
      </group>

      {/* Wind tunnel (back right): a closed loop of duct. */}
      <group position={[1.35, 0.1, -1.05]}>
        <Box p={[0, 0.35, -0.5]} s={[2.2, 0.5, 0.45]} c={structureLight} />
        <Box p={[0, 0.35, 0.5]} s={[2.2, 0.5, 0.45]} c={structureLight} />
        <Box p={[-1.1, 0.35, 0]} s={[0.45, 0.5, 1.45]} c={structureLight} />
        <Box p={[1.1, 0.35, 0]} s={[0.45, 0.5, 1.45]} c={structureLight} />
        <Prototype p={[0, 0.6, 0.5]} scale={0.3} />
      </group>

      {/* The GT car (front right), being prepared. */}
      <GtCar p={[1.35, 0.1, 1.05]} scale={0.5} />
      <Figure p={[2.3, 0.1, 1.5]} />
    </group>
  );
}

/**
 * The organisations around the team: the two Sanctioning Bodies'
 * headquarters side by side, a Manufacturer's works, a chassis maker's hall
 * with a bare chassis outside, two tyre stores, one per Class, fuel tanks
 * and a timing hall with a mast.
 */
export function WecEcosystem() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.05, 0]} s={[5.4, 0.1, 4.2]} c={structureLight} />

      {/* Sanctioning Bodies: two headquarters side by side. */}
      {[-0.8, 0.8].map((x) => (
        <Headquarters key={x} p={[x, 0.1, -1.3]} />
      ))}

      {/* Manufacturer: a long works hall with roof lights. */}
      <group position={[-1.9, 0.1, 0.1]}>
        <Box p={[0, 0.45, 0]} s={[1.2, 0.9, 1.2]} c={carbon} />
        {[-0.3, 0.3].map((x) => (
          <Box
            key={x}
            p={[x, 0.98, 0]}
            s={[0.3, 0.16, 1.1]}
            c={structureLight}
          />
        ))}
      </group>

      {/* Chassis and hybrid suppliers: a low hall and a bare chassis. */}
      <group position={[0, 0.1, 0.4]}>
        <Box p={[0, 0.3, -0.2]} s={[1.1, 0.6, 0.7]} c={structure} />
        <Box p={[0, 0.15, 0.5]} s={[0.9, 0.15, 0.4]} c={carbon} />
      </group>

      {/* Tyre suppliers: a stack of tyres for each Class. */}
      {[-1.9, -1.2].map((x) => (
        <group key={x} position={[x, 0.1, 1.5]}>
          <Tyre p={[0, 0.15, 0]} />
          <Tyre p={[0, 0.43, 0]} />
        </group>
      ))}

      {/* Fuel supplier: two upright tanks. */}
      {[1.7, 2.3].map((x) => (
        <FuelTank key={x} p={[x, 0.1, -1.2]} />
      ))}

      {/* Timing and the compulsory equipment: a hall and a mast. */}
      <DataHall p={[1.7, 0.1, 0.9]} />

      <Figure p={[0.4, 0.1, 1.5]} />
      <Figure p={[-0.4, 0.1, 1.2]} />
    </group>
  );
}

/** One car's signalling area: a desk with screens, three seats, a pit board. */
function SignallingArea({ x }: { x: number }) {
  const { structure, carbon } = scenePalette;
  return (
    <group position={[x, 0.3, 0]}>
      <Box p={[0, 0.25, 0.35]} s={[2, 0.06, 0.4]} c={structure} />
      <Box p={[0, 0.12, 0.52]} s={[2, 0.24, 0.08]} c={structure} />
      {[-0.5, 0.5].map((dx) => (
        <Screen key={dx} p={[dx, 0.5, 0.42]} s={[0.6, 0.3, 0.04]} />
      ))}
      {[-0.6, 0, 0.6].map((dx) => (
        <SmallFigure key={dx} p={[dx, 0, -0.15]} scale={0.75} />
      ))}
      <Box p={[0.88, 0.55, 0.62]} s={[0.05, 1.1, 0.05]} c={carbon} />
      <Box p={[0.88, 1.15, 0.64]} s={[0.5, 0.3, 0.04]} c={carbon} />
    </group>
  );
}

/**
 * The team's stretch of pit wall, facing the track: two signalling areas
 * side by side, the Hypercar's and the LMGT3 car's, each with at most three
 * people and its own pit board. Sunshades are banned, so there is no canopy.
 */
export function WecPitWall() {
  const { structure, structureLight } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.15, 0]} s={[4.6, 0.3, 1.2]} c={structureLight} />
      <Box p={[0, 0.6, 0]} s={[0.06, 0.6, 1.1]} c={structure} />
      {[-1.15, 1.15].map((x) => (
        <SignallingArea key={x} x={x} />
      ))}
    </group>
  );
}

/**
 * The engineers' office beside the garages: a team truck with its side
 * opened, a row of engineers at screens inside, and two more desks on the
 * floor in front of it.
 */
export function WecEngineeringOffice() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.02, 0.6]} s={[4.2, 0.04, 1.4]} c={structureLight} />
      <group position={[0, 0, -0.6]}>
        <Box p={[0, 0.45, 0]} s={[4.2, 0.1, 1.4]} c={structureLight} />
        <Box p={[0, 1.2, -0.67]} s={[4.2, 1.5, 0.06]} c={structure} />
        {[-2.07, 2.07].map((x) => (
          <Box key={x} p={[x, 1.2, 0]} s={[0.06, 1.5, 1.4]} c={structure} />
        ))}
        <Box p={[0, 1.97, 0]} s={[4.2, 0.06, 1.4]} c={carbon} />
        {[-1.5, 1.5].flatMap((x) =>
          [-0.55, 0.55].map((z) => (
            <Wheel key={`${x},${z}`} p={[x, 0.2, z]} radius={0.2} width={0.2} />
          ))
        )}
        {[-1.3, 0, 1.3].map((x) => (
          <Desk key={x} p={[x, 0.5, -0.35]} />
        ))}
      </group>
      {[-0.9, 0.9].map((x) => (
        <Desk key={x} p={[x, 0.04, 0.5]} />
      ))}
    </group>
  );
}

/** A Driver lying down along x, on a surface at the height of `p`. */
function LyingFigure({ p }: { p: Vec3 }) {
  return (
    <group position={p} rotation-z={-Math.PI / 2}>
      <SmallFigure p={[0, -0.45, 0]} scale={0.75} />
    </group>
  );
}

/**
 * The drivers' room, cut open so the camera sees in: one Driver resting on a
 * bed, one on the physio's table with the physio beside it, and one at a
 * desk going over the data from their last stint.
 */
export function WecDriverRoom() {
  const { structure, carbon } = scenePalette;
  return (
    <group>
      <Room
        width={4.2}
        depth={3}
        height={2}
        walls="back-and-sides"
        quartered={false}
      />
      {/* A bed against the back wall, with a Driver resting on it. */}
      <Box p={[-1.2, 0.3, -1]} s={[1.5, 0.4, 0.7]} c={carbon} />
      <LyingFigure p={[-1.2, 0.6, -1]} />
      {/* The physio's table, a Driver on it and the physio beside it. */}
      <Box p={[0.9, 0.45, -0.7]} s={[1.4, 0.08, 0.6]} c={structure} />
      {[0.35, 1.45].map((x) => (
        <Box key={x} p={[x, 0.25, -0.7]} s={[0.08, 0.35, 0.5]} c={structure} />
      ))}
      <LyingFigure p={[0.9, 0.62, -0.7]} />
      <Figure p={[0.9, 0.1, -0.1]} />
      {/* A Driver at a desk, going over the data. */}
      <Desk p={[-1.1, 0.1, 0.5]} />
    </group>
  );
}
