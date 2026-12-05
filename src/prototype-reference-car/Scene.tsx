// PROTOTYPE: the photoreal studio scene for the Reference Car.
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import type { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { buildReferenceCar } from "./car.ts";
import { applyPaint, createMaterials, type PaintKey } from "./materials.ts";
import {
  configureRenderer,
  createComposer,
  createControls,
  createGrid,
  createMirror,
  resizeComposer,
  disposeTree,
  installEnvironment,
  scrollGrid,
  spinWheels,
} from "./runtime.ts";
import { contactShadow, SHADOW_SIZE } from "./studio.ts";
import { views, type ViewKey } from "./views.ts";

function StudioEnvironment() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  useEffect(() => installEnvironment(gl, scene), [gl, scene]);
  return null;
}

function Controls({ view }: { view: ViewKey | null }) {
  const camera = useThree((s) => s.camera);
  const gl = useThree((s) => s.gl);
  const controls = useRef<OrbitControls | null>(null);
  useEffect(() => {
    const c = createControls(camera, gl.domElement, view);
    controls.current = c;
    return () => c.dispose();
  }, [camera, gl, view]);
  useFrame((_, delta) => controls.current?.update(delta));
  return null;
}

function Car({
  paint,
  onFirstFrame,
}: {
  paint: PaintKey;
  onFirstFrame: () => void;
}) {
  const materials = useMemo(() => createMaterials(), []);
  const car = useMemo(() => buildReferenceCar(materials), [materials]);
  const drawn = useRef(false);
  useEffect(() => applyPaint(materials, paint), [materials, paint]);
  useEffect(() => () => disposeTree(car.root), [car]);
  useFrame((_, delta) => {
    spinWheels(car, delta);
    if (!drawn.current) {
      drawn.current = true;
      onFirstFrame();
    }
  });
  return <primitive object={car.root} />;
}

function Effects() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  const composer = useMemo(
    () => createComposer(gl, scene, camera),
    [gl, scene, camera]
  );
  useEffect(
    () => resizeComposer(composer, gl, size.width, size.height),
    [composer, gl, size]
  );
  useEffect(() => () => composer.dispose(), [composer]);
  useFrame(() => composer.render(), 1);
  return null;
}

function Floor() {
  const shadow = useMemo(() => contactShadow(), []);
  const grid = useMemo(() => createGrid(), []);
  const mirror = useMemo(() => createMirror(), []);
  useFrame(({ clock }) => scrollGrid(grid, clock.elapsedTime));
  return (
    <group>
      <primitive object={mirror} />
      <mesh rotation-x={-Math.PI / 2} position-y={0.001} receiveShadow>
        <circleGeometry args={[24, 96]} />
        <meshStandardMaterial
          color="#080808"
          roughness={0.62}
          metalness={0}
          transparent
          opacity={0.92}
        />
      </mesh>
      <primitive object={grid} />
      <mesh rotation-x={-Math.PI / 2} position-y={0.004}>
        <planeGeometry args={[SHADOW_SIZE.length, SHADOW_SIZE.width]} />
        <meshBasicMaterial
          map={shadow}
          transparent
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

function Lights() {
  return (
    <>
      <directionalLight
        position={[2.5, 9, 3.5]}
        intensity={1.8}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
        shadow-camera-near={1}
        shadow-camera-far={20}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-radius={3}
      />
      <directionalLight
        position={[-6, 1.5, -5]}
        intensity={1.3}
        color="#dfe6ff"
      />
    </>
  );
}

/** The Reference Car in a dark studio, with orbit controls. */
export function ReferenceCarScene({
  paint,
  view,
  onFirstFrame,
}: {
  paint: PaintKey;
  view: ViewKey | null;
  onFirstFrame: () => void;
}) {
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 2]}
      gl={{ antialias: true }}
      camera={{ fov: 30, near: 0.1, far: 80, position: views.orbit.position }}
      onCreated={({ gl }) => configureRenderer(gl)}
    >
      <color attach="background" args={["#000000"]} />
      <StudioEnvironment />
      <Lights />
      <Floor />
      <Car paint={paint} onFirstFrame={onFirstFrame} />
      <Controls view={view} />
      <Effects />
    </Canvas>
  );
}
