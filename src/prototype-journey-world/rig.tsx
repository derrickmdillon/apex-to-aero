// PROTOTYPE: shared camera flight and lighting.
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Vector3 } from "three";
import { scenePalette } from "../scenePalette.ts";

type V3 = [number, number, number];

/** Eases the camera towards a position, looking at a target. */
export function CameraRig({
  position,
  target,
  speed = 2.2,
}: {
  position: V3;
  target: V3;
  speed?: number;
}) {
  const look = useRef(new Vector3(...target));
  const goalPos = new Vector3(...position);
  const goalLook = new Vector3(...target);
  useFrame(({ camera }, delta) => {
    const t = 1 - Math.exp(-speed * delta);
    camera.position.lerp(goalPos, t);
    look.current.lerp(goalLook, t);
    camera.lookAt(look.current);
  });
  return null;
}

export function Lights() {
  return (
    <>
      <color attach="background" args={[scenePalette.background]} />
      <ambientLight intensity={0.25} />
      <directionalLight
        position={[6, 10, 8]}
        intensity={1.6}
        color={scenePalette.keyLight}
      />
      <directionalLight
        position={[-8, 1.5, -8]}
        intensity={0.9}
        color={scenePalette.rimLight}
      />
    </>
  );
}
