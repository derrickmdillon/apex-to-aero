// PROTOTYPE variant A, Islands: one floating plinth per Location, camera glides along the row.
import { Canvas } from "@react-three/fiber";
import { scenePalette } from "../scenePalette.ts";
import { LocationProp } from "./props.tsx";
import { tone } from "./tone.ts";
import { CameraRig, Lights } from "./rig.tsx";
import { stages, type StageKey } from "./stages.ts";
import { useStage } from "./useStage.ts";

export const name = "Islands";

const spot = (i: number): [number, number, number] => [
  i * 10,
  0,
  i % 2 === 0 ? 0 : -3,
];

function Plinth({
  i,
  active,
  stage,
}: {
  i: number;
  active: boolean;
  stage: StageKey;
}) {
  const [x, y, z] = spot(i);
  return (
    <group position={[x, y, z]}>
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[3.4, 2.6, 1.2, 8]} />
        <meshStandardMaterial color={tone.floor} roughness={0.8} flatShading />
      </mesh>
      {active ? (
        <mesh
          position={[0, 0.01, 0]}
          rotation-x={-Math.PI / 2}
          rotation-z={Math.PI / 8}
        >
          <ringGeometry args={[3.15, 3.35, 8]} />
          <meshStandardMaterial color={scenePalette.accent} roughness={0.6} />
        </mesh>
      ) : null}
      <LocationProp stage={stage} />
    </group>
  );
}

export function VariantA() {
  const s = useStage();
  const [x, , z] = spot(s.index);
  return (
    <div className="pjw">
      <Canvas camera={{ position: [6, 5, 9], fov: 40 }}>
        <Lights />
        <CameraRig position={[x + 7, 6, z + 10.5]} target={[x, 0.6, z]} />
        {stages.map((st, i) => (
          <Plinth key={st.key} i={i} active={i === s.index} stage={st.key} />
        ))}
      </Canvas>
      <aside className="pjw-a-panel">
        <div
          className="pjw-a-progress"
          aria-label={`Stage ${s.index + 1} of ${stages.length}`}
        >
          {stages.map((st, i) => (
            <span
              key={st.key}
              className={i < s.index ? "done" : i === s.index ? "current" : ""}
            />
          ))}
        </div>
        <span className="label entry__tag">
          Location {s.index + 1} of {stages.length}
        </span>
        <h2 className="pjw-title">{s.stage.title}</h2>
        <p>{s.stage.blurb}</p>
        <ul className="pjw-roles">
          {s.stage.roles.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <div className="pjw-actions">
          <button className="pjw-button" disabled={s.isFirst} onClick={s.back}>
            Back
          </button>
          <button
            className="pjw-button pjw-button--solid"
            disabled={s.isLast}
            onClick={s.next}
          >
            Next
          </button>
        </div>
      </aside>
    </div>
  );
}
