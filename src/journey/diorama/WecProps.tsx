import { scenePalette } from "../../scenePalette.ts";
import type { Vec3 } from "./board.ts";
import { Box, SmallFigure, Wheel } from "./blocks.tsx";

/*
 * WEC's Location props (ADR-0003): low-poly blocks centred on the origin and
 * about 4 units across, in `structure` greys (DESIGN.md: Location props never
 * use the accent). `locationProps.ts` registers them.
 */

/**
 * The stylised, unbranded closed-cockpit prototype: a low body with
 * covered wheels, a canopy, an engine-cover fin and a full-width rear wing.
 */
function Prototype({ p = [0, 0, 0] }: { p?: Vec3 }) {
  const { bodywork, carbon } = scenePalette;
  return (
    <group position={p} scale={0.8}>
      <Box p={[0, 0.3, 0]} s={[3.6, 0.4, 1.7]} c={bodywork} />
      <Box p={[1.95, 0.18, 0]} s={[0.3, 0.12, 1.7]} c={carbon} />
      <Box p={[0.15, 0.68, 0]} s={[1.1, 0.36, 0.8]} c={carbon} />
      <Box p={[-0.95, 0.75, 0]} s={[1.2, 0.5, 0.06]} c={bodywork} />
      <Box p={[-1.7, 0.95, 0]} s={[0.35, 0.06, 1.7]} c={carbon} />
      {[-1.2, 1.2].flatMap((x) =>
        [-0.72, 0.72].map((z) => (
          <Wheel key={`${x},${z}`} p={[x, 0.3, z]} radius={0.32} width={0.3} />
        ))
      )}
    </group>
  );
}

/** The car on track, with one of its crew of drivers aboard. */
export function WecCockpit() {
  return (
    <group>
      <Prototype />
      <SmallFigure p={[0.15, 0.35, 0]} scale={0.5} />
    </group>
  );
}
