// PROTOTYPE variant B, Board: one tabletop paddock map, camera dives from overview into each zone.
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import type { Mesh } from "three";
import { scenePalette } from "../scenePalette.ts";
import { Box, LocationProp } from "./props.tsx";
import { tone } from "./tone.ts";
import { CameraRig, Lights } from "./rig.tsx";
import { stages, type StageKey } from "./stages.ts";
import { useStage } from "./useStage.ts";

export const name = "Board";

type V3 = [number, number, number];
const where: Record<StageKey, { p: V3; ry: number }> = {
  cockpit: { p: [-7, 0.35, 7], ry: 0 },
  garage: { p: [-7, 0.3, -0.5], ry: 0 },
  "pit-wall": { p: [1, 0.3, 4.4], ry: 0 },
  "remote-ops": { p: [3, 0.3, -6], ry: 0 },
  factory: { p: [10, 0.3, -6], ry: 0 },
  ecosystem: { p: [-8, 0.3, -8], ry: 0 },
};

function Beacon({ p }: { p: V3 }) {
  const ref = useRef<Mesh>(null);
  useFrame((_, d) => {
    if (ref.current) ref.current.rotation.y += d * 1.5;
  });
  return (
    <mesh ref={ref} position={[p[0], p[1] + 3.2, p[2]]}>
      <octahedronGeometry args={[0.35, 0]} />
      <meshStandardMaterial
        color={scenePalette.accent}
        emissive={scenePalette.accent}
        emissiveIntensity={0.4}
        flatShading
      />
    </mesh>
  );
}

function Paddock() {
  return (
    <group>
      <Box p={[0, -0.3, -1]} s={[32, 0.6, 22]} c={tone.floor} />
      <Box p={[0, 0.02, 7]} s={[32, 0.04, 3]} c={tone.carbon} />
      <Box p={[0, 0.02, 3]} s={[26, 0.04, 1.6]} c={tone.wall} />
      <Box p={[0, 0.25, 5.25]} s={[26, 0.5, 0.12]} c={tone.mid} />
      {[-11, -3.5, 5].map((x) => (
        <Box key={x} p={[x, 0.02, -0.5]} s={[4.4, 0.04, 3.2]} c={tone.wall} />
      ))}
    </group>
  );
}

export function VariantB() {
  const s = useStage();
  const [overview, setOverview] = useState(true);
  const { p } = where[s.stage.key];
  const cam: V3 = overview ? [4, 22, 22] : [p[0] + 6, p[1] + 7, p[2] + 11];
  const target: V3 = overview ? [0, 0, -1] : [p[0], p[1] + 0.6, p[2]];
  const go = (i: number) => {
    s.goTo(i);
    setOverview(false);
  };
  return (
    <div className="pjw">
      <Canvas
        camera={{ position: [4, 22, 22], fov: 40 }}
        style={{ width: "calc(100% - 340px)" }}
      >
        <Lights />
        <CameraRig position={cam} target={target} speed={1.8} />
        <Paddock />
        {stages.map((st) => (
          <group
            key={st.key}
            position={where[st.key].p}
            rotation-y={where[st.key].ry}
          >
            <LocationProp stage={st.key} />
          </group>
        ))}
        <Beacon p={p} />
      </Canvas>
      <aside className="pjw-b-side">
        <span className="label entry__tag">F1 Journey</span>
        <ol className="pjw-b-list">
          {stages.map((st, i) => (
            <li key={st.key}>
              <button
                aria-current={i === s.index ? "step" : undefined}
                onClick={() => go(i)}
              >
                {i + 1}. {st.title}
              </button>
            </li>
          ))}
        </ol>
        <div className="pjw-b-detail">
          <h2 className="pjw-title">{s.stage.title}</h2>
          <p>{s.stage.blurb}</p>
          <ul className="pjw-roles">
            {s.stage.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <div className="pjw-actions">
            <button
              className="pjw-button"
              onClick={() => setOverview((o) => !o)}
            >
              {overview ? "Zoom in" : "Overview"}
            </button>
            <button
              className="pjw-button pjw-button--solid"
              disabled={s.isLast}
              onClick={() => go(s.index + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
