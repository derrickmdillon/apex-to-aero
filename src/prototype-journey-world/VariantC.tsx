// PROTOTYPE variant C, Rings: cockpit at the centre, Locations on terraced rings outward; camera pulls back each stage.
import { Canvas } from "@react-three/fiber";
import { scenePalette } from "../scenePalette.ts";
import { LocationProp } from "./props.tsx";
import { tone } from "./tone.ts";
import { CameraRig, Lights } from "./rig.tsx";
import { stages } from "./stages.ts";
import { useStage } from "./useStage.ts";

export const name = "Rings";

const RING = 5.5;
const DROP = 0.5;
const angle = (i: number) => -0.5 + i * 0.95;
const spot = (i: number): [number, number, number] =>
  i === 0
    ? [0, 0, 0]
    : [Math.sin(angle(i)) * i * RING, -i * DROP, Math.cos(angle(i)) * i * RING];

function Terrace({ i, active }: { i: number; active: boolean }) {
  const outer = i * RING + 2.6;
  return (
    <group position={[0, -i * DROP, 0]}>
      <mesh position={[0, -0.15, 0]}>
        <cylinderGeometry args={[outer, outer, 0.3, 48]} />
        <meshStandardMaterial
          color={i % 2 === 0 ? tone.floor : "#181818"}
          roughness={0.85}
        />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[outer - (active ? 0.12 : 0.04), outer, 96]} />
        <meshStandardMaterial
          color={active ? scenePalette.accent : tone.wall}
        />
      </mesh>
    </group>
  );
}

export function VariantC() {
  const s = useStage();
  const i = s.index;
  const [x, y, z] = spot(i);
  const back = 9 + i * 5;
  return (
    <div className="pjw">
      <Canvas camera={{ position: [6, 5, 9], fov: 40 }}>
        <Lights />
        <CameraRig
          position={[x * 0.5 + back * 0.55, 4 + i * 3.5, z * 0.5 + back]}
          target={[x * 0.75, y, z * 0.75]}
          speed={1.6}
        />
        {/* draw outermost first so inner terraces sit on top */}
        {stages
          .map((_, n) => stages.length - 1 - n)
          .map((n) => (
            <Terrace key={n} i={n} active={n === i} />
          ))}
        {stages.map((st, n) => (
          <group key={st.key} position={spot(n)} rotation-y={angle(n)}>
            <LocationProp stage={st.key} />
          </group>
        ))}
      </Canvas>
      <nav className="pjw-c-crumbs label" aria-label="Journey progress">
        {stages.map((st, n) => (
          <span
            key={st.key}
            className={n < i ? "done" : n === i ? "current" : ""}
          >
            {st.title}
          </span>
        ))}
      </nav>
      <div className="pjw-c-caption">
        <div>
          <h2 className="pjw-title">{s.stage.title}</h2>
          <p className="lead">{s.stage.blurb}</p>
          <ul className="pjw-roles">
            {s.stage.roles.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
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
      </div>
    </div>
  );
}
