// PROTOTYPE entry: photoreal procedural Reference Car on /car-explorer, dev only.
import { useState } from "react";
import { paintKeys, paints, type PaintKey } from "./materials.ts";
import "./prototype.css";
import { ReferenceCarScene } from "./Scene.tsx";
import { viewFromUrl } from "./views.ts";

export default function ReferenceCarPrototype() {
  const [paint, setPaint] = useState<PaintKey>("pearl");
  const [view] = useState(() => viewFromUrl(window.location.search));
  const [drawn, setDrawn] = useState(false);
  return (
    <main className="prc" data-drawn={drawn}>
      <ReferenceCarScene
        paint={paint}
        view={view}
        onFirstFrame={() => setDrawn(true)}
      />
      {drawn ? null : (
        <p className="prc-status" role="status">
          Preparing 3D…
        </p>
      )}
      <div className="prc-panel">
        <span className="label prc-tag">Reference Car · prototype</span>
        <div className="prc-swatches" role="group" aria-label="Paint">
          {paintKeys.map((key) => (
            <button
              key={key}
              type="button"
              className="prc-swatch"
              aria-pressed={key === paint}
              onClick={() => setPaint(key)}
            >
              <span
                className="prc-chip"
                style={{ background: paints[key].color }}
                aria-hidden="true"
              />
              {paints[key].label}
            </button>
          ))}
        </div>
      </div>
    </main>
  );
}
