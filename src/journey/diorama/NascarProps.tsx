import { scenePalette } from "../../scenePalette.ts";
import type { Vec3 } from "./board.ts";
import {
  Box,
  Desk,
  Figure,
  Room,
  Screen,
  Simulator,
  SmallFigure,
  Tyre,
  Wheel,
} from "./blocks.tsx";

/*
 * The NASCAR Cup Series' Location props (ADR-0003), and the hauler its board
 * parks in the infield, in the same low-poly block style as the Formula 1
 * props (DESIGN.md, "Journey world").
 */

/**
 * The stylised, unbranded Next Gen stock car, facing +x: a closed body over
 * its wheels, an open-sided greenhouse so the Driver shows, a splitter and a
 * rear spoiler.
 */
function StockCar({ p = [0, 0, 0] }: { p?: Vec3 }) {
  const { bodywork, carbon } = scenePalette;
  return (
    <group position={p} scale={0.8}>
      <Box p={[0, 0.42, 0]} s={[3.3, 0.42, 1.3]} c={bodywork} />
      <Box p={[1.55, 0.3, 0]} s={[0.35, 0.18, 1.28]} c={bodywork} />
      <Box p={[1.72, 0.12, 0]} s={[0.25, 0.04, 1.3]} c={carbon} />
      <Box p={[-0.2, 1.03, 0]} s={[1.1, 0.05, 1.05]} c={bodywork} />
      {[0.38, -0.78].flatMap((x) =>
        [-0.5, 0.5].map((z) => (
          <Box
            key={`${x},${z}`}
            p={[x, 0.82, z]}
            s={[0.06, 0.4, 0.06]}
            c={carbon}
            r={[0, 0, x > 0 ? 0.6 : -0.6]}
          />
        ))
      )}
      <Box p={[-1.62, 0.72, 0]} s={[0.05, 0.2, 1.2]} c={carbon} />
      {[-1.05, 1.05].flatMap((x) =>
        [-0.6, 0.6].map((z) => (
          <Wheel
            key={`${x},${z}`}
            p={[x, 0.33, z]}
            radius={0.33}
            width={0.24}
          />
        ))
      )}
    </group>
  );
}

/**
 * A NASCAR Cup Series team's hauler, unmarked: a tractor unit and a long
 * trailer, facing +x, about 5 units long.
 */
export function Hauler({ p = [0, 0, 0] }: { p?: Vec3 }) {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group position={p}>
      <Box p={[-0.6, 0.85, 0]} s={[3.8, 1.4, 1]} c={structureLight} />
      <Box p={[-0.6, 0.12, 0]} s={[3.6, 0.1, 0.9]} c={carbon} />
      <Box p={[1.85, 0.6, 0]} s={[0.9, 0.9, 0.95]} c={structure} />
      <Box p={[2.15, 0.78, 0]} s={[0.32, 0.36, 0.8]} c={carbon} />
      {[-2.1, -1.6, 1.0, 2.0].flatMap((x) =>
        [-0.4, 0.4].map((z) => (
          <Wheel
            key={`${x},${z}`}
            p={[x, 0.2, z]}
            radius={0.2}
            width={0.16}
            segments={8}
          />
        ))
      )}
    </group>
  );
}

/** The stock car on the front stretch, with its Driver aboard. */
export function NascarCockpit() {
  return (
    <group>
      <StockCar />
      <SmallFigure p={[-0.15, 0.4, 0.15]} scale={0.5} />
    </group>
  );
}

/**
 * One car's stall in the infield garage, open at the front, with the car,
 * its road crew, a tool cart, stacked tyres and a screen under a canopy at
 * the back. The team's hauler is parked beside it on the board.
 */
export function NascarGarage() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.02, 0]} s={[4.2, 0.04, 2.8]} c={structureLight} />
      <Box p={[0, 1, -1.4]} s={[4.2, 2, 0.1]} c={structure} />
      <Box p={[-2.1, 1, 0]} s={[0.1, 2, 2.8]} c={structure} />
      <Box p={[2.1, 1, 0]} s={[0.1, 2, 2.8]} c={structure} />
      <Box p={[0, 2.05, -1]} s={[4.3, 0.1, 0.9]} c={carbon} />
      <StockCar p={[-0.2, 0.04, 0.1]} />
      <Figure p={[-0.9, 0.04, 1.1]} />
      <Figure p={[1.2, 0.04, 1]} />
      <Figure p={[0.6, 0.04, -0.9]} />
      <Box p={[-1.5, 0.45, -1.05]} s={[0.8, 0.9, 0.45]} c={carbon} />
      <group position={[-1.7, 0.04, 1]}>
        <Tyre p={[0, 0.15, 0]} />
        <Tyre p={[0, 0.43, 0]} />
        <Tyre p={[0, 0.71, 0]} />
      </group>
      <Screen p={[0, 1.2, -1.33]} s={[2, 0.8, 0.04]} />
    </group>
  );
}

/**
 * The team's cart behind the pit wall, with the Crew Chief and an engineer
 * on its deck under an awning, screens facing the track, and stacked tyres
 * beside it; in front, over the wall, the car in its marked pit box on pit
 * road with the over-the-wall crew round it. The board draws the pit wall
 * and pit road between them.
 */
export function NascarPitBox() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      {/* The cart, its deck, the screens and the awning. */}
      <Box p={[0, 0.55, -0.1]} s={[2.2, 1.1, 0.9]} c={structure} />
      <Box p={[0, 1.13, -0.1]} s={[2.4, 0.06, 1.1]} c={carbon} />
      <Box p={[0, 1.3, 0.3]} s={[2.1, 0.3, 0.22]} c={carbon} />
      {[-0.55, 0.55].map((x) => (
        <Screen key={x} p={[x, 1.58, 0.32]} s={[0.7, 0.32, 0.04]} />
      ))}
      {[-0.45, 0.45].map((x) => (
        <SmallFigure key={x} p={[x, 1.16, -0.25]} scale={0.7} />
      ))}
      {[-1.12, 1.12].map((x) => (
        <Box key={x} p={[x, 1.7, -0.6]} s={[0.06, 1.1, 0.06]} c={structure} />
      ))}
      <Box p={[0, 2.25, -0.1]} s={[2.5, 0.05, 1.3]} c={structureLight} />
      <group position={[-1.6, 0, 0.1]}>
        <Tyre p={[0, 0.15, 0]} />
        <Tyre p={[0, 0.43, 0]} />
      </group>

      {/* The pit box on pit road: its lines, the car and its crew. */}
      {[-1.6, 1.6].map((x) => (
        <Box
          key={x}
          p={[x, 0.035, 1.3]}
          s={[0.06, 0.01, 0.9]}
          c={structureLight}
        />
      ))}
      <StockCar p={[0, 0.02, 1.3]} />
      <SmallFigure p={[0, 0.02, 2.05]} scale={0.8} />
      <SmallFigure p={[0.85, 0.02, 2.05]} scale={0.8} />
      <SmallFigure p={[-0.85, 0.02, 2.05]} scale={0.8} />
      <group position={[0.45, 0.02, 2.35]}>
        <SmallFigure p={[0, 0, 0]} scale={0.8} />
        <Wheel p={[0.25, 0.3, 0]} radius={0.26} width={0.2} />
      </group>
      <group position={[-1.45, 0.02, 0.95]}>
        <SmallFigure p={[0, 0, 0]} scale={0.8} />
        <Box p={[0.22, 0.5, 0]} s={[0.14, 0.3, 0.14]} c={carbon} />
      </group>
    </group>
  );
}

/**
 * The spotter stand on the grandstand's roof: a railed platform facing the
 * track, with two spotters at the rail and a radio mast behind them.
 */
export function NascarSpotterStand() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.03, 0]} s={[2, 0.06, 0.72]} c={structure} />
      <Box p={[0, 0.25, -0.34]} s={[2, 0.05, 0.04]} c={structureLight} />
      {[-0.98, 0.98].map((x) => (
        <Box
          key={x}
          p={[x, 0.15, 0]}
          s={[0.04, 0.25, 0.72]}
          c={structureLight}
        />
      ))}
      {[-0.45, 0.35].map((x) => (
        <SmallFigure key={x} p={[x, 0.06, -0.08]} scale={0.75} />
      ))}
      <Box p={[0.85, 0.7, 0.25]} s={[0.05, 1.3, 0.05]} c={carbon} />
      <Box p={[0.85, 1.3, 0.25]} s={[0.4, 0.04, 0.04]} c={carbon} />
    </group>
  );
}

/**
 * The race-day war room at the race shop, its front opened up: a wall of
 * screens with the race and its data, and two rows of engineers' desks
 * facing it, the back row raised.
 */
export function NascarRemoteOperations() {
  const { structure } = scenePalette;
  return (
    <group>
      <Room
        width={4.2}
        depth={3.2}
        height={2.1}
        walls="back-and-sides"
        quartered={false}
      />
      <Screen p={[0, 1.35, -1.47]} s={[2.2, 1, 0.04]} />
      {[-1.5, 1.5].map((x) => (
        <Screen key={x} p={[x, 1.35, -1.47]} s={[0.6, 1, 0.04]} />
      ))}
      {[-0.6, 0.6].map((x) => (
        <Desk key={x} p={[x, 0.1, -0.6]} />
      ))}
      <Box p={[0, 0.2, 0.75]} s={[4, 0.2, 1.2]} c={structure} />
      {[-1.2, 0, 1.2].map((x) => (
        <Desk key={x} p={[x, 0.3, 0.5]} />
      ))}
    </group>
  );
}

/**
 * The race shop, cut open into four areas: the assembly floor where a car
 * is built from supplied parts, the parts racks, the metrology bench where
 * parts are measured, and the simulator.
 */
export function NascarRaceShop() {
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

      {/* Assembly (front left): a car on a stand with its builders. */}
      <Box p={[-1.35, 0.25, 1.05]} s={[2.2, 0.3, 0.8]} c={carbon} />
      <group position={[-1.35, 0.4, 1.05]} scale={0.75}>
        <StockCar />
      </group>
      <Figure p={[-2.1, 0.1, 1.75]} />
      <Figure p={[-0.6, 0.1, 1.75]} />

      {/* Parts racks (back left): shelves of supplied parts. */}
      {[-2.1, -1.1].map((x) => (
        <group key={x} position={[x, 0.1, -1.6]}>
          {[0.3, 0.8, 1.3].map((y) => (
            <Box key={y} p={[0, y, 0]} s={[0.85, 0.06, 0.5]} c={carbon} />
          ))}
          {[0.45, 0.95].map((y) => (
            <Box
              key={y}
              p={[0.1, y, 0]}
              s={[0.4, 0.2, 0.3]}
              c={structureLight}
            />
          ))}
        </group>
      ))}
      <Figure p={[-0.6, 0.1, -0.9]} />

      {/* Metrology (back right): a measuring bench with an arm and a screen. */}
      <group position={[1.1, 0.1, -1.2]}>
        <Box p={[0, 0.4, 0]} s={[1.2, 0.8, 0.8]} c={structureLight} />
        <Box p={[-0.3, 0.9, 0]} s={[0.3, 0.2, 0.25]} c={carbon} />
        <Box
          p={[0.1, 1.05, -0.15]}
          s={[0.07, 0.55, 0.07]}
          c={carbon}
          r={[0, 0, -0.5]}
        />
        <Box p={[0.35, 1.2, -0.15]} s={[0.5, 0.06, 0.06]} c={carbon} />
        <Screen p={[1.1, 0.9, -0.6]} s={[0.7, 0.45, 0.04]} />
        <Figure p={[0.55, 0, 0.75]} />
      </group>

      {/* Simulator (front right), with an engineer's desk beside it. */}
      <Simulator p={[1.35, 0.1, 1.05]} />
      <Desk p={[2.25, 0.1, 1.25]} />
    </group>
  );
}

/**
 * The organisations around a Cup team, as a cluster of unmarked buildings:
 * NASCAR's headquarters in the middle, three Manufacturers' engine shops in
 * a row, a supplier's parts warehouse with crates, a tyre store, fuel tanks
 * and an electronics lab with a mast.
 */
export function NascarEcosystem() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.05, 0]} s={[5.2, 0.1, 4.2]} c={structureLight} />

      {/* NASCAR: a tall, stepped headquarters. */}
      <Box p={[0, 0.9, -0.5]} s={[1.3, 1.6, 1]} c={structure} />
      <Box p={[0, 1.9, -0.5]} s={[0.9, 0.4, 0.7]} c={structure} />
      <Screen p={[0, 1.1, 0.02]} s={[0.8, 0.3, 0.04]} />

      {/* Manufacturers and their engine builders: three engine shops. */}
      {[-2.05, -1.35, 1.35].map((x) => (
        <group key={x} position={[x, 0.1, -1.4]}>
          <Box p={[0, 0.35, 0]} s={[0.6, 0.7, 1]} c={carbon} />
          <Box p={[0, 0.75, 0]} s={[0.45, 0.1, 0.9]} c={structureLight} />
        </group>
      ))}

      {/* Single-source parts suppliers: a warehouse with crates outside. */}
      <group position={[-1.7, 0.1, 0.8]}>
        <Box p={[0, 0.4, -0.2]} s={[1.2, 0.8, 0.8]} c={structure} />
        {[-0.35, 0.1, 0.55].map((x) => (
          <Box
            key={x}
            p={[x, 0.15, 0.55]}
            s={[0.35, 0.3, 0.35]}
            c={structureLight}
          />
        ))}
        <Box p={[0.1, 0.45, 0.55]} s={[0.3, 0.3, 0.3]} c={structureLight} />
      </group>

      {/* Tyre supplier: stacks of tyres. */}
      {[-0.35, 0.3].map((x) => (
        <group key={x} position={[x, 0.1, 1.4]}>
          <Tyre p={[0, 0.15, 0]} />
          <Tyre p={[0, 0.43, 0]} />
        </group>
      ))}

      {/* Fuel supplier: two upright tanks. */}
      {[-1.6, -0.9].map((z) => (
        <mesh key={z} position={[2.15, 0.55, z]}>
          <cylinderGeometry args={[0.28, 0.28, 0.9, 10]} />
          <meshStandardMaterial color={structure} roughness={0.6} flatShading />
        </mesh>
      ))}

      {/* Electronics supplier: a lab with screens and a mast. */}
      <group position={[1.5, 0.1, 1]}>
        <Box p={[0, 0.35, 0]} s={[1.1, 0.7, 0.9]} c={carbon} />
        {[-0.25, 0.05, 0.35].map((x) => (
          <Screen key={x} p={[x, 0.4, 0.46]} s={[0.18, 0.4, 0.02]} />
        ))}
        <Box p={[0.7, 1, -0.2]} s={[0.08, 2, 0.08]} c={structureLight} />
      </group>

      <Figure p={[0.4, 0.1, 0.4]} />
      <Figure p={[-0.5, 0.1, 0.1]} />
    </group>
  );
}
