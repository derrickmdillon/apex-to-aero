// PROTOTYPE: low-poly props for each Location, centred on the origin, ~4 units wide.
import type { ReactNode } from "react";
import { scenePalette } from "../scenePalette.ts";
import type { StageKey } from "./stages.ts";
import { tone } from "./tone.ts";

type V3 = [number, number, number];

export function Box({ p, s, c, r }: { p: V3; s: V3; c: string; r?: V3 }) {
  return (
    <mesh position={p} rotation={r}>
      <boxGeometry args={s} />
      <meshStandardMaterial color={c} roughness={0.7} flatShading />
    </mesh>
  );
}

function Screen({ p, s, r }: { p: V3; s: V3; r?: V3 }) {
  return (
    <mesh position={p} rotation={r}>
      <boxGeometry args={s} />
      <meshStandardMaterial
        color={tone.screen}
        emissive={tone.screen}
        emissiveIntensity={0.35}
        roughness={0.4}
      />
    </mesh>
  );
}

function Tyre({ p }: { p: V3 }) {
  return (
    <mesh position={p}>
      <cylinderGeometry args={[0.3, 0.3, 0.28, 10]} />
      <meshStandardMaterial color={tone.tyre} roughness={0.9} flatShading />
    </mesh>
  );
}

export function Car({
  p = [0, 0, 0],
  ry = 0,
  accent = true,
}: {
  p?: V3;
  ry?: number;
  accent?: boolean;
}) {
  return (
    <group position={p} rotation-y={ry} scale={0.8}>
      <Box p={[0, 0.25, 0]} s={[3, 0.35, 1]} c={tone.light} />
      <Box p={[0.2, 0.5, 0]} s={[0.7, 0.25, 0.5]} c={tone.carbon} />
      <Box p={[1.7, 0.2, 0]} s={[0.3, 0.08, 1.8]} c={tone.carbon} />
      <Box
        p={[-1.5, 0.75, 0]}
        s={[0.3, 0.08, 1.2]}
        c={accent ? scenePalette.accent : tone.carbon}
      />
      {[-1.1, 1.1].flatMap((x) =>
        [-0.75, 0.75].map((z) => (
          <mesh
            key={`${x},${z}`}
            position={[x, 0.3, z]}
            rotation-x={Math.PI / 2}
          >
            <cylinderGeometry args={[0.33, 0.33, 0.3, 10]} />
            <meshStandardMaterial
              color={tone.tyre}
              roughness={0.9}
              flatShading
            />
          </mesh>
        ))
      )}
    </group>
  );
}

function Cockpit() {
  return <Car />;
}

function Garage() {
  return (
    <group>
      <Box p={[0, 0.02, 0]} s={[4.2, 0.04, 3]} c={tone.mid} />
      <Box p={[0, 1, -1.5]} s={[4.2, 2, 0.1]} c={tone.wall} />
      <Box p={[-2.1, 1, 0]} s={[0.1, 2, 3]} c={tone.wall} />
      <Box p={[2.1, 1, 0]} s={[0.1, 2, 3]} c={tone.wall} />
      <Box p={[0, 2.05, 0]} s={[4.3, 0.1, 3.1]} c={tone.carbon} />
      <Car p={[0, 0.05, 0.2]} accent={false} />
      <Box p={[-1.5, 0.5, -1.2]} s={[0.8, 1, 0.4]} c={tone.carbon} />
      <Tyre p={[1.6, 0.15, -1.1]} />
      <Tyre p={[1.6, 0.43, -1.1]} />
      <Tyre p={[1.6, 0.71, -1.1]} />
      <Screen p={[0, 1.4, -1.43]} s={[1.4, 0.6, 0.04]} />
    </group>
  );
}

function PitWall() {
  return (
    <group>
      <Box p={[0, 0.5, 0]} s={[4, 1, 1]} c={tone.wall} />
      <Box p={[0, 1.6, 0.3]} s={[4, 0.08, 1.4]} c={tone.carbon} />
      {[-1.4, 0, 1.4].map((x) => (
        <group key={x}>
          <Screen p={[x, 1.25, 0.1]} s={[1, 0.45, 0.05]} r={[-0.2, 0, 0]} />
          <Box p={[x, 0.6, 0.9]} s={[0.4, 0.6, 0.4]} c={tone.mid} />
        </group>
      ))}
      <Box p={[-1.95, 0.8, 0.3]} s={[0.08, 1.6, 0.08]} c={tone.carbon} />
      <Box p={[1.95, 0.8, 0.3]} s={[0.08, 1.6, 0.08]} c={tone.carbon} />
    </group>
  );
}

function RemoteOps() {
  return (
    <group>
      <Box p={[0, 0.02, 0]} s={[4, 0.04, 3]} c={tone.floor} />
      <Screen p={[0, 1.2, -1.4]} s={[3.6, 1.4, 0.06]} />
      {[0, 1].map((row) => (
        <group key={row} position={[0, row * 0.25, -0.2 + row * 1]}>
          <Box p={[0, 0.4, 0]} s={[3.2, 0.08, 0.6]} c={tone.wall} />
          {[-1.1, 0, 1.1].map((x) => (
            <Screen key={x} p={[x, 0.62, -0.15]} s={[0.6, 0.35, 0.04]} />
          ))}
        </group>
      ))}
    </group>
  );
}

function Factory() {
  return (
    <group>
      <Box p={[-0.6, 0.8, 0]} s={[2.6, 1.6, 2.4]} c={tone.wall} />
      {[-1.5, -0.6, 0.3].map((x) => (
        <Box
          key={x}
          p={[x, 1.75, 0]}
          s={[0.9, 0.3, 2.4]}
          r={[0, 0, 0.35]}
          c={tone.mid}
        />
      ))}
      <mesh position={[1.6, 0.5, 0]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.5, 0.5, 2.6, 8]} />
        <meshStandardMaterial color={tone.light} roughness={0.6} flatShading />
      </mesh>
    </group>
  );
}

function Ecosystem() {
  return (
    <group>
      <Box p={[-1.3, 1.2, 0]} s={[0.9, 2.4, 0.9]} c={tone.light} />
      <Box p={[0.3, 0.6, 0.3]} s={[1.4, 1.2, 1.4]} c={tone.wall} />
      <Box p={[1.6, 0.4, -0.5]} s={[1, 0.8, 1.6]} c={tone.mid} />
      <Tyre p={[1.6, 0.95, -0.5]} />
    </group>
  );
}

const byKey: Record<StageKey, () => ReactNode> = {
  cockpit: Cockpit,
  garage: Garage,
  "pit-wall": PitWall,
  "remote-ops": RemoteOps,
  factory: Factory,
  ecosystem: Ecosystem,
};

export function LocationProp({ stage }: { stage: StageKey }) {
  const Prop = byKey[stage];
  return <Prop />;
}
