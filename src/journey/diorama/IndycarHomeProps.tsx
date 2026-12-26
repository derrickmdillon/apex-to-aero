import { scenePalette } from "../../scenePalette.ts";
import { NOSE_OUT, type Vec3 } from "./board.ts";
import {
  Box,
  DataHall,
  Desk,
  FuelTank,
  Headquarters,
  Room,
  Screen,
  SmallFigure,
  Tyre,
  Wheel,
} from "./blocks.tsx";
import { IndycarCar } from "./IndycarCar.tsx";

/*
 * The IndyCar Series' Location props past the back stretch (ADR-0003): the
 * team's home base and the Ecosystem, in the same low-poly block style as its
 * trackside props in `IndycarProps.tsx`. `locationProps.ts` registers them.
 */

/** A car on two stands with its wheels off, nose out. */
function CarOnStands({ p, scale }: { p: Vec3; scale: number }) {
  return (
    <group position={p}>
      {[-0.4, 0.45].map((z) => (
        <Box
          key={z}
          p={[0, 0.1, z]}
          s={[0.44, 0.2, 0.1]}
          c={scenePalette.carbon}
        />
      ))}
      <IndycarCar
        p={[0, 0.16, 0]}
        turn={NOSE_OUT}
        scale={scale}
        wheels={false}
      />
    </group>
  );
}

/**
 * The control room at the race shop: two rows of engineers on an upper floor,
 * facing a wall of monitors, over the bays where the cars are put together.
 */
export function IndycarRemoteOperations() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.05, 0]} s={[4.2, 0.1, 3.8]} c={structureLight} />

      {/* The upper floor, on a solid block so the monitors stand high. */}
      <Box p={[0, 0.6, -0.7]} s={[4.2, 1, 2.4]} c={structure} />
      <Box p={[0, 1.13, -0.7]} s={[4.2, 0.06, 2.4]} c={structureLight} />
      <Box p={[0, 1.95, -1.87]} s={[4.2, 1.6, 0.08]} c={structure} />
      {[1.62, 2.24].flatMap((y) =>
        [-1.5, -0.5, 0.5, 1.5].map((x) => (
          <Screen key={`${x},${y}`} p={[x, y, -1.8]} s={[0.9, 0.52, 0.04]} />
        ))
      )}
      {[-1.4, 0, 1.4].map((x) => (
        <Desk key={x} p={[x, 1.16, -1.25]} />
      ))}
      {[-0.7, 0.7].map((x) => (
        <Desk key={x} p={[x, 1.16, -0.2]} />
      ))}
      {/* The rail the engineers look out over. */}
      <Box p={[0, 1.32, 0.47]} s={[4.2, 0.06, 0.05]} c={carbon} />

      {/* The assembly floor below. */}
      {[-1.1, 1.1].map((x) => (
        <CarOnStands key={x} p={[x, 0.1, 1.15]} scale={0.36} />
      ))}
      <SmallFigure p={[0, 0.1, 1.3]} scale={0.8} />
      <SmallFigure p={[1.75, 0.1, 1.4]} scale={0.8} />
    </group>
  );
}

/** A workbench with a machine on it and someone working at it. */
function Workbench({ p }: { p: Vec3 }) {
  const { structure, carbon } = scenePalette;
  return (
    <group position={p}>
      <Box p={[0, 0.3, 0]} s={[0.9, 0.6, 0.5]} c={carbon} />
      <Box p={[-0.15, 0.78, -0.05]} s={[0.36, 0.36, 0.34]} c={structure} />
      <SmallFigure p={[0, 0, 0.5]} scale={0.8} />
    </group>
  );
}

/** The team's practice pit box: a low wall, a set of wheels and two crew. */
function PitPractice({ p }: { p: Vec3 }) {
  const { structure, carbon } = scenePalette;
  return (
    <group position={p}>
      <Box p={[0, 0.02, 0]} s={[1.2, 0.03, 1.8]} c={carbon} />
      <Box p={[-0.66, 0.16, 0]} s={[0.1, 0.32, 1.8]} c={structure} />
      {[-0.5, 0.35].flatMap((z) =>
        [-0.28, 0.44].map((x) => (
          <Wheel key={`${x},${z}`} p={[x, 0.2, z]} radius={0.17} width={0.17} />
        ))
      )}
      <SmallFigure p={[-0.38, 0.03, 0.65]} scale={0.7} />
      <SmallFigure p={[0.5, 0.03, 0.65]} scale={0.7} />
    </group>
  );
}

/**
 * The race shop, cut open: the team's three cars in their bays, one of them
 * stripped, with machine and fabrication benches along the back wall, the
 * engineers' offices upstairs and a practice pit box to the right.
 */
export function IndycarRaceShop() {
  const { structure, structureLight } = scenePalette;
  return (
    <group>
      <Room
        width={5.4}
        depth={4.2}
        height={2.6}
        walls="back-and-left"
        quartered={false}
      />

      {/* The car bays, one for each of the team's cars. */}
      {[-2, 0].map((x) => (
        <IndycarCar key={x} p={[x, 0.1, 0.9]} turn={NOSE_OUT} scale={0.4} />
      ))}
      <CarOnStands p={[-1, 0.1, 0.9]} scale={0.4} />
      {[-1.5, -0.5].map((x) => (
        <Box key={x} p={[x, 0.12, 0.9]} s={[0.04, 0.04, 2]} c={structure} />
      ))}
      <Wheel p={[-0.66, 0.26, 1.7]} radius={0.16} width={0.16} />
      <SmallFigure p={[-1.34, 0.1, 1.6]} scale={0.8} />

      {/* The machine and fabrication shops, along the back wall. */}
      {[-1.9, -0.7].map((x) => (
        <Workbench key={x} p={[x, 0.1, -1.6]} />
      ))}

      {/* The engineers' offices, upstairs. */}
      <group position={[1.4, 0.1, -1.25]}>
        <Box p={[0, 0.5, 0]} s={[2.4, 1, 1.5]} c={structure} />
        <Box p={[0, 1.03, 0]} s={[2.4, 0.06, 1.5]} c={structureLight} />
        {[-0.6, 0.6].map((x) => (
          <Desk key={x} p={[x, 1.06, -0.25]} />
        ))}
      </group>

      <PitPractice p={[1.75, 0.1, 0.95]} />
    </group>
  );
}

/** An engine maker's works: a long hall with sawtooth roof lights. */
function EngineWorks({ p }: { p: Vec3 }) {
  const { structureLight, carbon } = scenePalette;
  return (
    <group position={p}>
      <Box p={[0, 0.35, 0]} s={[1.2, 0.7, 0.9]} c={carbon} />
      {[-0.4, 0, 0.4].map((x) => (
        <Box
          key={x}
          p={[x, 0.74, 0]}
          s={[0.34, 0.1, 0.86]}
          c={structureLight}
          r={[0, 0, 0.45]}
        />
      ))}
    </group>
  );
}

/**
 * The organisations around an IndyCar team, as a cluster of unmarked
 * buildings: two Sanctioning Bodies side by side but apart, the taller one
 * writing the rules; the two Manufacturers' engine works; the chassis maker
 * with a bare car outside; and the tyre, fuel and electronics suppliers.
 */
export function IndycarEcosystem() {
  const { structure, structureLight } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.05, 0]} s={[4.8, 0.1, 3.8]} c={structureLight} />

      {/* INDYCAR, and INDYCAR Officiating in a building of its own. */}
      <Headquarters p={[-0.75, 0.1, -1.1]} />
      <group position={[0.75, 0.1, -1.1]} scale={0.72}>
        <Headquarters p={[0, 0, 0]} />
      </group>

      {/* The two engine Manufacturers. */}
      {[-0.35, 0.85].map((z) => (
        <EngineWorks key={z} p={[-1.7, 0.1, z]} />
      ))}

      {/* The chassis supplier: a low hall and a bare car. */}
      <Box p={[0, 0.35, 0.15]} s={[1.3, 0.5, 0.6]} c={structure} />
      <IndycarCar p={[0, 0.1, 1.25]} scale={0.45} wheels={false} />

      {/* The tyre supplier: two stacks. */}
      {[1.3, 1.95].map((x) => (
        <group key={x} position={[x, 0.1, 1.5]}>
          <Tyre p={[0, 0.15, 0]} />
          <Tyre p={[0, 0.43, 0]} />
        </group>
      ))}

      {/* The fuel supplier's tanks and the electronics suppliers' hall. */}
      {[1.55, 2.1].map((x) => (
        <FuelTank key={x} p={[x, 0.1, -0.35]} />
      ))}
      <DataHall p={[1.45, 0.1, 0.5]} />

      <SmallFigure p={[-0.9, 0.1, 1.55]} scale={0.8} />
    </group>
  );
}
