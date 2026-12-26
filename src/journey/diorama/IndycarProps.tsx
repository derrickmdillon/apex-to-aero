import { scenePalette } from "../../scenePalette.ts";
import { NOSE_OUT, type Vec3 } from "./board.ts";
import { Box, Figure, Screen, SmallFigure, Tyre, Wheel } from "./blocks.tsx";
import { IndycarCar } from "./IndycarCar.tsx";

/*
 * The IndyCar Series' Location props (ADR-0003), and the dressing of its
 * board's infield, in the same low-poly block style as the other Series'
 * (DESIGN.md, "Journey world"). `locationProps.ts` registers the props and
 * `Infield.tsx` the dressing.
 */

/** The car on the front stretch, its Driver behind the aeroscreen. */
export function IndycarCockpit() {
  return (
    <group>
      <IndycarCar />
      <SmallFigure p={[0.12, 0.34, 0]} scale={0.4} />
    </group>
  );
}

/** A pitched roof, its ridge running along z, over a bay `width` wide. */
function PitchedRoof({
  p,
  width,
  depth,
}: {
  p: Vec3;
  width: number;
  depth: number;
}) {
  return (
    <group position={p}>
      {[-1, 1].map((side) => (
        <Box
          key={side}
          p={[(side * width) / 4, 0.16, 0]}
          s={[width / 2 + 0.06, 0.07, depth]}
          c={scenePalette.carbon}
          r={[0, 0, side * -0.4]}
        />
      ))}
    </group>
  );
}

/** The width of one car's garage. */
const BAY = 1.42;
/** The size of the cars in the garage, to fit their bays. */
const GARAGE_CAR = 0.55;

/**
 * Three garages side by side under pitched roofs, one for each of the team's
 * cars, open at the front with the cars nose out. The middle car is up on
 * stands with its wheels off; each has its own crew.
 */
export function IndycarGarage() {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group>
      <Box p={[0, 0.02, 0.2]} s={[BAY * 3, 0.04, 3.2]} c={structureLight} />
      <Box p={[0, 0.75, -1.35]} s={[BAY * 3, 1.5, 0.1]} c={structure} />
      {[-1.5, -0.5, 0.5, 1.5].map((bay) => (
        <Box
          key={bay}
          p={[bay * BAY, 0.75, -0.75]}
          s={[0.08, 1.5, 1.3]}
          c={structure}
        />
      ))}
      {[-BAY, 0, BAY].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <PitchedRoof p={[0, 1.5, -0.95]} width={BAY} depth={0.9} />
          <Screen p={[0, 0.95, -1.28]} s={[0.7, 0.4, 0.04]} />
        </group>
      ))}

      {/* The outer cars, ready to run. */}
      {[-BAY, BAY].map((x) => (
        <IndycarCar
          key={x}
          p={[x, 0.04, 0.35]}
          turn={NOSE_OUT}
          scale={GARAGE_CAR}
        />
      ))}

      {/* The middle car on stands, its wheels leaning beside it. */}
      {[-0.5, 1.1].map((z) => (
        <Box key={z} p={[0, 0.14, z]} s={[0.5, 0.2, 0.12]} c={carbon} />
      ))}
      <IndycarCar
        p={[0, 0.2, 0.35]}
        turn={NOSE_OUT}
        scale={GARAGE_CAR}
        wheels={false}
      />
      {[-0.2, 0.15].map((z) => (
        <Wheel key={z} p={[0.56, 0.22, z]} radius={0.18} width={0.18} />
      ))}

      {/* The crews: one beside each car, and two on the middle one. */}
      <SmallFigure p={[-0.76, 0.04, 1.25]} scale={0.8} />
      <SmallFigure p={[-0.5, 0.04, 0.45]} scale={0.8} />
      <SmallFigure p={[0.6, 0.04, 1.35]} scale={0.8} />
      <SmallFigure p={[2, 0.04, 1.25]} scale={0.8} />
    </group>
  );
}

/**
 * A transporter parked as a base: a tall trailer with a glazed upper floor of
 * offices, and a tent beside it over stacked tyres.
 */
function TransporterBase({ p }: { p: Vec3 }) {
  const { structure, structureLight, carbon } = scenePalette;
  return (
    <group position={p}>
      <Box p={[0, 0.6, 0]} s={[1, 0.9, 3]} c={structureLight} />
      <Box p={[0, 1.3, 0]} s={[1.15, 0.5, 2.6]} c={structure} />
      <Box p={[0, 1.6, 0]} s={[1.25, 0.06, 2.7]} c={carbon} />
      <Screen p={[0, 1.32, 1.31]} s={[0.9, 0.28, 0.04]} />
      {[-1.1, -0.75, 0.9].flatMap((z) =>
        [-0.42, 0.42].map((x) => (
          <Box
            key={`${x},${z}`}
            p={[x, 0.14, z]}
            s={[0.14, 0.28, 0.28]}
            c={carbon}
          />
        ))
      )}
      <Box
        p={[1.15, 1.02, 0.1]}
        s={[1.3, 0.05, 2.4]}
        c={structureLight}
        r={[0, 0, -0.14]}
      />
      {[-1, 1.2].map((z) => (
        <Box key={z} p={[1.72, 0.47, z]} s={[0.05, 0.94, 0.05]} c={carbon} />
      ))}
      <Tyre p={[1.2, 0.15, -0.5]} />
      <Tyre p={[1.2, 0.43, -0.5]} />
      <Figure p={[1.15, 0, 0.6]} />
    </group>
  );
}

/** A tall, plain scoring pylon: a column of lit rows, one for each place. */
function ScoringPylon({ p }: { p: Vec3 }) {
  const { structure, carbon } = scenePalette;
  return (
    <group position={p}>
      <Box p={[0, 0.1, 0]} s={[1, 0.2, 1]} c={structure} />
      <Box p={[0, 1.9, 0]} s={[0.5, 3.6, 0.5]} c={carbon} />
      {[0.7, 1.1, 1.5, 1.9, 2.3, 2.7, 3.1, 3.5].map((y) => (
        <Screen key={y} p={[0, y, 0.26]} s={[0.36, 0.2, 0.03]} />
      ))}
    </group>
  );
}

/**
 * The IndyCar Series infield: the teams' transporters side by side behind the
 * garages, each with its tent, and a scoring pylon towards turn one. The
 * ground behind pit road, right of the garages, is left clear for the timing
 * stand.
 */
export function IndycarInfield() {
  return (
    <group>
      {[-5, -1.8, 1.4, 4.6].map((x) => (
        <TransporterBase key={x} p={[x, 0, -4.1]} />
      ))}
      <ScoringPylon p={[8.6, 0, -0.4]} />
    </group>
  );
}
