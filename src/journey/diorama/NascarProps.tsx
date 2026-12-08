import { scenePalette } from "../../scenePalette.ts";
import type { Vec3 } from "./board.ts";
import { Box, Figure, Screen, Tyre, Wheel } from "./blocks.tsx";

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
      <group position={[-0.15, 0.4, 0.15]} scale={0.5}>
        <Figure p={[0, 0, 0]} />
      </group>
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
      <Figure p={[-1.7, 0.04, 0.9]} />
      <Figure p={[1.2, 0.04, 1]} />
      <Figure p={[0.6, 0.04, -0.9]} />
      <Box p={[-1.5, 0.45, -1.05]} s={[0.8, 0.9, 0.45]} c={carbon} />
      <group position={[1.75, 0.04, -0.2]}>
        <Tyre p={[0, 0.15, 0]} />
        <Tyre p={[0, 0.43, 0]} />
        <Tyre p={[0, 0.71, 0]} />
      </group>
      <Screen p={[0, 1.2, -1.33]} s={[2, 0.8, 0.04]} />
    </group>
  );
}
