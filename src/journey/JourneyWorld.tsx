import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { catalogue, type SeriesId } from "../catalogue/index.ts";
import { NoWebGL, RendererBoundary } from "../Stage.tsx";
import { isWebGLAvailable } from "../webgl.ts";
import { LocationPanel } from "./LocationPanel.tsx";
import { LinkNotice, StageList, StepControls } from "./StageList.tsx";
import { stageTitle } from "./stageTitle.ts";
import type { JourneyState } from "./useJourney.ts";

const Diorama = lazy(() => import("./diorama/Diorama.tsx"));

function Scene({
  series,
  locations,
  current,
  zoomedOut,
  onPick,
}: {
  series: SeriesId;
  locations: readonly string[];
  current: string;
  zoomedOut: boolean;
  onPick: ((locationId: string) => void) | null;
}) {
  const [hasWebGL] = useState(isWebGLAvailable);
  const [drawn, setDrawn] = useState(false);
  const view = `${current}, ${zoomedOut ? "whole map" : "zoomed in"}`;
  const [arrivedAt, setArrivedAt] = useState<string | null>(null);
  if (!hasWebGL) return <NoWebGL />;
  const board = catalogue.board(series);
  const { name } = catalogue.get("series", series);

  return (
    <RendererBoundary>
      <div
        className="journey-world__scene"
        role="img"
        aria-label={`Map of the ${name} race weekend, at the ${stageTitle(current)}`}
        aria-busy={arrivedAt !== view}
      >
        <Suspense fallback={null}>
          <Diorama
            board={board}
            locations={locations}
            current={current}
            zoomedOut={zoomedOut}
            onFirstFrame={() => setDrawn(true)}
            onArrive={() => setArrivedAt(view)}
            onPick={onPick}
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
  series,
  journey,
  location,
}: {
  series: SeriesId;
  journey: JourneyState;
  location: string;
}) {
  const [zoomedOutAt, setZoomedOutAt] = useState<string | null>(null);
  const zoomedOut = zoomedOutAt === location;
  const panel = useRef<HTMLElement>(null);
  useEffect(() => {
    panel.current?.scrollTo({ top: 0 });
    // On a phone the page scrolls instead of the panel: Next sits at the
    // foot, so start the new stage at the diorama's flight.
    window.scrollTo({ top: 0 });
  }, [location]);

  const locations = journey.path.stages.slice(1);
  const { dispatch } = journey;
  const onPick = journey.progress.finished
    ? (stage: string) => {
        setZoomedOutAt(null);
        dispatch({ type: "stage-chosen", stage });
      }
    : null;

  return (
    <main className="journey-world">
      <div className="journey-world__stage">
        <Scene
          series={series}
          locations={locations}
          current={location}
          zoomedOut={zoomedOut}
          onPick={onPick}
        />
        <button
          type="button"
          className="button journey-world__zoom"
          aria-pressed={zoomedOut}
          onClick={() => setZoomedOutAt(zoomedOut ? null : location)}
        >
          {zoomedOut ? "Zoom in" : "Whole map"}
        </button>
      </div>
      <aside ref={panel} className="journey-world__panel" aria-label="Journey">
        <LinkNotice journey={journey} />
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
