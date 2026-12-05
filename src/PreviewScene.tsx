import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";
import { scenePalette as c } from "./scenePalette.ts";

function Placeholder({ onFirstFrame }: { onFirstFrame: () => void }) {
  const group = useRef<Group>(null);
  const drawn = useRef(false);
  // Wide screens: shift the car right so it clears the hero copy.
  const offsetX = useThree((state) => (state.viewport.aspect > 1 ? 0.9 : 0));
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.25;
    if (!drawn.current) {
      drawn.current = true;
      onFirstFrame();
    }
  });

  return (
    <group ref={group} position={[offsetX, 0.3, 0]}>
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[3, 0.35, 1]} />
        <meshStandardMaterial color={c.bodywork} roughness={0.6} flatShading />
      </mesh>
      <mesh position={[1.7, 0.2, 0]}>
        <boxGeometry args={[0.3, 0.08, 1.8]} />
        <meshStandardMaterial color={c.carbon} roughness={0.4} />
      </mesh>
      <mesh position={[-1.5, 0.75, 0]}>
        <boxGeometry args={[0.3, 0.08, 1.2]} />
        <meshStandardMaterial color={c.carbon} roughness={0.4} />
      </mesh>
      <mesh position={[-1.5, 0.81, 0]}>
        <boxGeometry args={[0.3, 0.04, 1.2]} />
        <meshStandardMaterial color={c.accent} roughness={0.5} />
      </mesh>
      {[-1.1, 1.1].flatMap((x) =>
        [-0.75, 0.75].map((z) => (
          <mesh
            key={`${x},${z}`}
            position={[x, 0.3, z]}
            rotation-x={Math.PI / 2}
          >
            <cylinderGeometry args={[0.33, 0.33, 0.3, 12]} />
            <meshStandardMaterial color={c.tyre} roughness={0.9} flatShading />
          </mesh>
        ))
      )}
    </group>
  );
}

/** A placeholder scene in the house style until the Reference Car exists. */
export default function PreviewScene({
  onFirstFrame,
}: {
  onFirstFrame: () => void;
}) {
  return (
    <Canvas camera={{ position: [3.5, 2, 4.5], fov: 40 }}>
      <color attach="background" args={[c.background]} />
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.6}
        color={c.keyLight}
      />
      <directionalLight
        position={[-5, 3, -6]}
        intensity={1.2}
        color={c.rimLight}
      />
      <Placeholder onFirstFrame={onFirstFrame} />
    </Canvas>
  );
}
