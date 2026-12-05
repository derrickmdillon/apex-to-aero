import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { NoWebGL, RendererBoundary } from "../Stage.tsx";
import { isWebGLAvailable } from "../webgl.ts";
import { LocationPanel } from "./LocationPanel.tsx";
import { StageList, StepControls } from "./StageList.tsx";
import { stageTitle } from "./stageTitle.ts";
import type { JourneyState } from "./useJourney.ts";

const Diorama = lazy(() => import("./diorama/Diorama.tsx"));

function Scene({
  locations,
  current,
  zoomedOut,
}: {
  locations: readonly string[];
  current: string;
  zoomedOut: boolean;
}) {
  const [hasWebGL] = useState(isWebGLAvailable);
  const [drawn, setDrawn] = useState(false);
  if (!hasWebGL) return <NoWebGL />;

  return (
    <RendererBoundary>
      <div
        className="journey-world__scene"
        role="img"
        aria-label={`Map of the paddock, at the ${stageTitle(current)}`}
      >
        <Suspense fallback={null}>
          <Diorama
            locations={locations}
            current={current}
            zoomedOut={zoomedOut}
            onFirstFrame={() => setDrawn(true)}
          />
        </Suspense>
        {drawn ? null : (
          <p className="stage--message stage__overlay" role="status">
            Preparing 3D…
          </p>
        )}
      </div>
    </RendererBoundary>
  );
}

/**
 * A Location stage of the Journey: the diorama with the camera at the
 * current Location, and a side panel with the stage list, the Location's
 * Roles and Departments, and the Back and Next controls.
 */
export function JourneyWorld({
  journey,
  location,
}: {
  journey: JourneyState;
  location: string;
}) {
  const [zoomedOutAt, setZoomedOutAt] = useState<string | null>(null);
  const zoomedOut = zoomedOutAt === location;
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    panel.current?.scrollTo({ top: 0 });
  }, [location]);

  const locations = journey.path.stages.slice(1);

  return (
    <main className="journey-world">
      <div className="journey-world__stage">
        <Scene locations={locations} current={location} zoomedOut={zoomedOut} />
        <button
          type="button"
          className="button journey-world__zoom"
          aria-pressed={zoomedOut}
          onClick={() => setZoomedOutAt(zoomedOut ? null : location)}
        >
          {zoomedOut ? "Zoom in" : "Whole paddock"}
        </button>
      </div>
      <aside ref={panel} className="journey-world__panel" aria-label="Journey">
        <StageList journey={journey} />
        <LocationPanel
          locationId={location}
          completedDeepDives={journey.progress.completedDeepDives}
          onEnterDeepDive={(deepDive) =>
            journey.dispatch({ type: "deep-dive-entered", deepDive })
          }
        />
        <StepControls journey={journey} />
      </aside>
    </main>
  );
}
