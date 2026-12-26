import { DoubleSide } from "three";
import { scenePalette } from "../../scenePalette.ts";
import { NOSE_OUT, type Placing, type Vec3 } from "./board.ts";
import { Box, Wheel } from "./blocks.tsx";

/** Half the wheelbase, from the car's middle to each axle, before scaling. */
export const INDYCAR_AXLE = 1.2;
/** How far each wheel's middle sits from the car's centre line. */
const HALF_TRACK = 0.76;

/**
 * The aeroscreen: a clear, curved screen round the front of the cockpit,
 * leaning back, with a dark frame along its top edge and down its middle.
 */
function Aeroscreen({ p }: { p: Vec3 }) {
  const { carbon, screen } = scenePalette;
  return (
    <group position={p}>
      <mesh>
        <cylinderGeometry
          args={[0.25, 0.36, 0.34, 8, 1, true, -0.35, Math.PI + 0.7]}
        />
        <meshStandardMaterial
          color={screen}
          transparent
          opacity={0.5}
          roughness={0.4}
          side={DoubleSide}
          flatShading
        />
      </mesh>
      <mesh position={[0, 0.18, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.25, 0.03, 4, 8, Math.PI * 2]} />
        <meshStandardMaterial color={carbon} roughness={0.7} flatShading />
      </mesh>
      <Box p={[0.3, 0, 0]} s={[0.04, 0.36, 0.04]} c={carbon} r={[0, 0, 0.3]} />
    </group>
  );
}

/**
 * The stylised, unbranded IndyCar in its superspeedway setup, facing +x: a
 * long, low nose, an aeroscreen round the cockpit, wide sidepods with a ramp
 * ahead of each rear tyre, and small, flat wings, the rear one low between
 * the wheels. With `wheels` off it is a car being worked on.
 */
export function IndycarCar({
  p = [0, 0, 0],
  turn = 0,
  scale = 0.8,
  wheels = true,
}: Placing & { readonly wheels?: boolean }) {
  const { bodywork, carbon } = scenePalette;
  return (
    <group position={p} rotation-y={turn} scale={scale}>
      {/* The floor, and the tub narrowing to a long nose. */}
      <Box p={[-0.35, 0.1, 0]} s={[2.1, 0.06, 1.3]} c={carbon} />
      <Box p={[0.05, 0.34, 0]} s={[1.5, 0.4, 0.58]} c={bodywork} />
      <Box
        p={[1.12, 0.3, 0]}
        s={[0.95, 0.26, 0.36]}
        c={bodywork}
        r={[0, 0, -0.1]}
      />
      <Box
        p={[1.75, 0.2, 0]}
        s={[0.5, 0.16, 0.24]}
        c={bodywork}
        r={[0, 0, -0.14]}
      />

      {/* Sidepods, with a dark inlet, and the ramp before each rear tyre. */}
      {[-0.47, 0.47].map((z) => (
        <group key={z} position={[0, 0, z]}>
          <Box p={[-0.2, 0.29, 0]} s={[0.95, 0.32, 0.42]} c={bodywork} />
          <Box p={[0.29, 0.3, 0]} s={[0.05, 0.22, 0.34]} c={carbon} />
          <Box
            p={[-0.72, 0.24, z > 0 ? 0.16 : -0.16]}
            s={[0.3, 0.2, 0.42]}
            c={carbon}
            r={[0, 0, -0.35]}
          />
        </group>
      ))}

      {/* The cockpit opening, the aeroscreen and the engine cover. */}
      <Box p={[0.22, 0.55, 0]} s={[0.5, 0.03, 0.4]} c={carbon} />
      <Aeroscreen p={[0.2, 0.7, 0]} />
      <Box p={[-0.24, 0.72, 0]} s={[0.3, 0.44, 0.3]} c={bodywork} />
      <Box
        p={[-0.85, 0.56, 0]}
        s={[1.1, 0.28, 0.26]}
        c={bodywork}
        r={[0, 0, 0.2]}
      />

      {/* Superspeedway wings: single, flat and low. */}
      <Box p={[1.88, 0.12, 0]} s={[0.24, 0.04, 1.62]} c={carbon} />
      {[-0.81, 0.81].map((z) => (
        <Box key={z} p={[1.86, 0.18, z]} s={[0.34, 0.16, 0.04]} c={carbon} />
      ))}
      <Box p={[-1.72, 0.5, 0]} s={[0.26, 0.04, 1.2]} c={carbon} />
      {[-0.6, 0.6].map((z) => (
        <Box key={z} p={[-1.72, 0.46, z]} s={[0.36, 0.2, 0.04]} c={carbon} />
      ))}
      <Box p={[-1.5, 0.3, 0]} s={[0.4, 0.26, 0.2]} c={carbon} />

      {/* Suspension arms out to the exposed wheels. */}
      {[-INDYCAR_AXLE, INDYCAR_AXLE].map((x) => (
        <Box
          key={x}
          p={[x, 0.32, 0]}
          s={[0.08, 0.05, HALF_TRACK * 2]}
          c={carbon}
        />
      ))}
      {wheels &&
        [-HALF_TRACK, HALF_TRACK].flatMap((z) => [
          <Wheel
            key={`front,${z}`}
            p={[INDYCAR_AXLE, 0.31, z]}
            radius={0.31}
            width={0.25}
          />,
          <Wheel
            key={`rear,${z}`}
            p={[-INDYCAR_AXLE, 0.34, z]}
            radius={0.34}
            width={0.36}
          />,
        ])}
    </group>
  );
}

/** An IndyCar being worked on: up on two stands, wheels off, nose out. */
export function CarOnStands({
  p = [0, 0, 0],
  turn = NOSE_OUT,
  scale = 0.55,
}: Placing) {
  return (
    <group position={p} rotation-y={turn} scale={scale}>
      {[-1.55, 1.36].map((x) => (
        <Box
          key={x}
          p={[x, 0.18, 0]}
          s={[0.22, 0.36, 0.91]}
          c={scenePalette.carbon}
        />
      ))}
      <IndycarCar p={[0, 0.29, 0]} scale={1} wheels={false} />
    </group>
  );
}
