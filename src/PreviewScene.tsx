import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Group } from "three";

function Placeholder() {
  const group = useRef<Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.4;
  });

  return (
    <group ref={group}>
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[3, 0.35, 1]} />
        <meshStandardMaterial color="#d9d9d9" />
      </mesh>
      <mesh position={[1.7, 0.2, 0]}>
        <boxGeometry args={[0.3, 0.08, 1.8]} />
        <meshStandardMaterial color="#e10600" />
      </mesh>
      <mesh position={[-1.5, 0.75, 0]}>
        <boxGeometry args={[0.3, 0.08, 1.2]} />
        <meshStandardMaterial color="#e10600" />
      </mesh>
      {[-1.1, 1.1].flatMap((x) =>
        [-0.75, 0.75].map((z) => (
          <mesh
            key={`${x},${z}`}
            position={[x, 0.3, z]}
            rotation-x={Math.PI / 2}
          >
            <cylinderGeometry args={[0.33, 0.33, 0.3, 24]} />
            <meshStandardMaterial color="#222" />
          </mesh>
        ))
      )}
    </group>
  );
}

/** A placeholder scene until the prototype session sets the visual style. */
export default function PreviewScene() {
  return (
    <Canvas camera={{ position: [3.5, 2.2, 3.5], fov: 45 }}>
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 8, 5]} intensity={1.2} />
      <Placeholder />
    </Canvas>
  );
}
