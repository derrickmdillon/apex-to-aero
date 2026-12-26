// The Car Explorer's studio scene: the Reference Car, lit and staged as
// DESIGN.md's studio style describes, with picking and the explode animation.
import {
  Canvas,
  useFrame,
  useThree,
  type ThreeEvent,
} from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import { Color, Vector3, type Material } from "three";
import type { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { CarKey } from "../seriesWithCars.ts";
import { scenePalette } from "../../scenePalette.ts";
import {
  openAssembly,
  type ExplorerEvent,
  type ExplorerState,
} from "../explorer.ts";
import {
  CLEAR_MATERIAL,
  CLEAR_OPACITY,
  createMaterials,
  HOLE_MATERIAL,
} from "./materials.ts";
import {
  detectQuality,
  prefersReducedMotion,
  type Quality,
} from "./quality.ts";
import { assemblyModelsOf, shadowOf } from "./referenceCars.ts";
import {
  buildReferenceCar,
  partIdOf,
  setPickable,
  type KeyedPart,
  type ReferenceCar,
} from "./referenceCar.ts";
import {
  configureRenderer,
  createComposer,
  createControls,
  createGrid,
  createMirror,
  disposeTree,
  installEnvironment,
  resizeComposer,
  startView,
} from "./runtime.ts";
import { contactShadow, FLOOR_COLOR, SHADOW_SIZE } from "./studio.ts";

/** Where the pointer is over the canvas, in CSS pixels from its top left. */
export interface PointerAt {
  readonly x: number;
  readonly y: number;
}

/** What the scene needs from the Car Explorer screen. */
export interface CarSceneProps {
  /** Which Reference Car to show. */
  readonly car: CarKey;
  readonly state: ExplorerState;
  readonly dispatch: (event: ExplorerEvent) => void;
  /** Called as the pointer moves over a part, and with null when it leaves. */
  readonly onPointerAt: (at: PointerAt | null) => void;
  readonly onFirstFrame: () => void;
}

/** Per second: how quickly parts glide to their exploded or assembled place. */
const EXPLODE_RATE = 4;
/** How visible the rest of the car stays while one Assembly is open. */
const FADED_OPACITY = 0.05;
const HOVER_GLOW = new Color(scenePalette.keyLight);
const SELECTED_GLOW = new Color(scenePalette.accent);
const NO_GLOW = new Color(0, 0, 0);
const ORIGIN = new Vector3();
/** Closer than this (in metres or opacity), a moving piece snaps home. */
const SETTLED = 1e-3;
/**
 * The longest step one frame animates. The scene only draws while something
 * moves, so the first frame after a pause would otherwise jump to the end.
 */
const MAX_STEP_S = 1 / 30;

/** Softbox reflections, prefiltered on the GPU when the scene opens. */
function StudioEnvironment() {
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const uninstall = installEnvironment(gl, scene);
    invalidate();
    return uninstall;
  }, [gl, scene, invalidate]);
  return null;
}

/**
 * Stands in for the studio reflections on a software renderer, where
 * prefiltering them takes seconds of CPU before the first frame.
 */
function FlatEnvironment() {
  return (
    <>
      <fog attach="fog" args={[scenePalette.background, 9, 24]} />
      <hemisphereLight
        args={[scenePalette.keyLight, scenePalette.background, 1.4]}
      />
    </>
  );
}

/** Orbit, zoom and pan; asks for frames while the camera moves. */
function Controls() {
  const camera = useThree((s) => s.camera);
  const gl = useThree((s) => s.gl);
  const invalidate = useThree((s) => s.invalidate);
  const controls = useRef<OrbitControls | null>(null);
  useEffect(() => {
    const c = createControls(camera, gl.domElement, !prefersReducedMotion());
    const onChange = () => invalidate();
    c.addEventListener("change", onChange);
    controls.current = c;
    invalidate();
    return () => {
      c.removeEventListener("change", onChange);
      c.dispose();
    };
  }, [camera, gl, invalidate]);
  useFrame((_, delta) => {
    if (controls.current?.update(Math.min(delta, MAX_STEP_S))) invalidate();
  });
  return null;
}

function highlight(car: ReferenceCar, state: ExplorerState) {
  for (const part of car.parts) {
    for (const component of part.components) {
      // Picking an Assembly tints all its Components; picking one, just it.
      const is = (id: string | null) => id === part.id || id === component.id;
      const selected = is(state.selected);
      const hovered = is(state.hovered);
      const glow = selected ? SELECTED_GLOW : hovered ? HOVER_GLOW : NO_GLOW;
      const intensity = selected ? 0.16 : hovered ? 0.12 : 0;
      for (const material of component.materials) {
        if (material.name === HOLE_MATERIAL) continue;
        material.emissive.copy(glow);
        material.emissiveIntensity = intensity;
      }
    }
  }
  for (const mark of car.accentMarks) mark.visible = state.selected === null;
}

/** Eases a position towards a target; true while it is still on its way. */
function glide(position: Vector3, target: Vector3, t: number): boolean {
  if (position.distanceTo(target) < SETTLED) {
    position.copy(target);
    return false;
  }
  position.lerp(target, t);
  return true;
}

/** Eases a number towards a target, snapping once close. */
function ease(current: number, target: number, t: number): number {
  return Math.abs(target - current) < SETTLED
    ? target
    : current + (target - current) * t;
}

/** How opaque a material is while its piece of the car isn't faded. */
function solidOpacity(material: Material | undefined): number {
  return material?.name === CLEAR_MATERIAL ? CLEAR_OPACITY : 1;
}

/**
 * Eases a piece of the car towards an opacity, fading it out or back in;
 * true while it is still fading.
 */
function fadeTowards(piece: KeyedPart, target: number, t: number): boolean {
  const [first] = piece.materials;
  const current = (first?.opacity ?? 1) / solidOpacity(first);
  const next = ease(current, target, t);
  for (const material of piece.materials) {
    const opacity = next * solidOpacity(material);
    const seeThrough = opacity < 1;
    if (material.transparent !== seeThrough) {
      material.transparent = seeThrough;
      material.depthWrite = !seeThrough;
      material.needsUpdate = true;
    }
    material.opacity = opacity;
  }
  return next !== target;
}

/** The Assemblies that stay solid: all of them, or the open one. */
function isSolid(part: KeyedPart, open: string | null) {
  return open === null || part.id === open;
}

/**
 * Glides the Assemblies and Components towards where they belong now; true
 * while anything is still moving.
 */
function moveParts(
  car: ReferenceCar,
  exploded: boolean,
  open: string | null,
  t: number
): boolean {
  let moving = false;
  for (const part of car.parts) {
    moving =
      glide(part.group.position, exploded ? part.moved : ORIGIN, t) || moving;
    moving =
      fadeTowards(part, isSolid(part, open) ? 1 : FADED_OPACITY, t) || moving;
    const opened = part.id === open;
    for (const component of part.components) {
      moving =
        glide(component.group.position, opened ? component.moved : ORIGIN, t) ||
        moving;
      const spread =
        (exploded ? part.spread : 0) + (opened ? component.spread : 0);
      for (const { group, side } of component.sides) {
        const z = group.position.z;
        group.position.z = ease(z, spread * side, t);
        moving = group.position.z !== spread * side || moving;
      }
    }
  }
  return moving;
}

function Car({
  car,
  state,
  dispatch,
  onPointerAt,
  onFirstFrame,
}: CarSceneProps) {
  const materials = useMemo(() => createMaterials(), []);
  const model = useMemo(
    () => buildReferenceCar(assemblyModelsOf(car), materials),
    [car, materials]
  );
  const drawn = useRef(false);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => () => disposeTree(model.root), [model]);
  const open = openAssembly(state);
  useEffect(() => {
    highlight(model, state);
    invalidate();
  }, [model, state, invalidate]);
  useEffect(() => {
    for (const part of model.parts)
      setPickable(part.group, isSolid(part, open));
  }, [model, open]);

  useFrame((_, delta) => {
    const t = 1 - Math.exp(-EXPLODE_RATE * Math.min(delta, MAX_STEP_S));
    if (moveParts(model, state.exploded, open, t)) invalidate();
    if (!drawn.current) {
      drawn.current = true;
      onFirstFrame();
    }
  });

  function onPointerMove(e: ThreeEvent<PointerEvent>) {
    e.stopPropagation();
    const id = partIdOf(model, e.object, open);
    if (id === null) {
      if (state.hovered !== null)
        dispatch({ type: "hover-ended", id: state.hovered });
      onPointerAt(null);
      return;
    }
    if (id !== state.hovered) dispatch({ type: "part-hovered", id });
    onPointerAt({ x: e.nativeEvent.offsetX, y: e.nativeEvent.offsetY });
  }

  function onPointerOut() {
    if (state.hovered !== null)
      dispatch({ type: "hover-ended", id: state.hovered });
    onPointerAt(null);
  }

  function onClick(e: ThreeEvent<MouseEvent>) {
    if (e.delta > 4) return;
    e.stopPropagation();
    const id = partIdOf(model, e.object, open);
    dispatch(
      id === null ? { type: "background-clicked" } : { type: "part-picked", id }
    );
  }

  return (
    <primitive
      object={model.root}
      onPointerMove={onPointerMove}
      onPointerOut={onPointerOut}
      onClick={onClick}
    />
  );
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

function Floor({ quality, car }: { quality: Quality; car: CarKey }) {
  const shadow = useMemo(() => contactShadow(shadowOf(car)), [car]);
  const grid = useMemo(() => createGrid(), []);
  const mirror = useMemo(
    () => (quality === "high" ? createMirror() : null),
    [quality]
  );
  return (
    <group>
      {mirror === null ? null : <primitive object={mirror} />}
      <mesh rotation-x={-Math.PI / 2} position-y={0.001} receiveShadow>
        <circleGeometry args={[24, 96]} />
        <meshStandardMaterial
          color={FLOOR_COLOR}
          roughness={0.62}
          metalness={0}
          transparent
          opacity={mirror === null ? 1 : 0.92}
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

function Lights({ quality }: { quality: Quality }) {
  return (
    <>
      <directionalLight
        position={[2.5, 9, 3.5]}
        intensity={1.8}
        color={scenePalette.keyLight}
        castShadow={quality === "high"}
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
        color={scenePalette.rimLight}
      />
    </>
  );
}

/** The Reference Car in a dark studio, with orbit, zoom and pan. */
export default function CarScene(props: CarSceneProps) {
  const [quality] = useState(detectQuality);
  const { dispatch } = props;
  return (
    <Canvas
      shadows={quality === "high" ? "percentage" : false}
      dpr={quality === "high" ? [1, 2] : 1}
      gl={{ antialias: quality !== "software" }}
      // Draws only while something moves (DESIGN.md: Performance).
      frameloop="demand"
      camera={{ fov: 30, near: 0.1, far: 80, position: startView.position }}
      onCreated={({ gl }) => configureRenderer(gl)}
      onPointerMissed={() => dispatch({ type: "background-clicked" })}
    >
      <color attach="background" args={[scenePalette.background]} />
      {quality === "software" ? <FlatEnvironment /> : <StudioEnvironment />}
      <Lights quality={quality} />
      <Floor quality={quality} car={props.car} />
      <Car {...props} />
      <Controls />
      {quality === "high" ? <Effects /> : null}
    </Canvas>
  );
}
