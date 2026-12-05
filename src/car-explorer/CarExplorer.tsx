import { lazy, Suspense, useReducer, useState } from "react";
import { catalogue, type Assembly, type SeriesId } from "../catalogue/index.ts";
import { Prose } from "../content-ui/Prose.tsx";
import { Sourcing } from "../content-ui/Sourcing.tsx";
import { departmentHref } from "../deepLinks.ts";
import { NoWebGL, RendererBoundary } from "../Stage.tsx";
import { isWebGLAvailable } from "../webgl.ts";
import "./car-explorer.css";
import {
  explorerReducer,
  initialExplorer,
  type ExplorerEvent,
  type ExplorerState,
} from "./explorer.ts";
import type { PointerAt } from "./scene/CarScene.tsx";

const CarScene = lazy(() => import("./scene/CarScene.tsx"));

type Dispatch = (event: ExplorerEvent) => void;

function CarStage({
  state,
  dispatch,
  assemblies,
}: {
  state: ExplorerState;
  dispatch: Dispatch;
  assemblies: readonly Assembly[];
}) {
  const [hasWebGL] = useState(isWebGLAvailable);
  const [drawn, setDrawn] = useState(false);
  const [pointer, setPointer] = useState<PointerAt | null>(null);
  const hovered = assemblies.find((a) => a.id === state.hovered);

  if (!hasWebGL) return <NoWebGL />;

  return (
    <RendererBoundary>
      <div
        className="car-explorer__stage"
        data-hovering={state.hovered !== null}
      >
        <Suspense fallback={null}>
          <CarScene
            state={state}
            dispatch={dispatch}
            onPointerAt={setPointer}
            onFirstFrame={() => setDrawn(true)}
          />
        </Suspense>
        {drawn ? null : (
          <p className="stage--message stage__overlay" role="status">
            Preparing 3D…
          </p>
        )}
        {hovered !== undefined && pointer !== null ? (
          <p
            className="car-explorer__hover-label label"
            style={{ left: pointer.x, top: pointer.y }}
            aria-hidden="true"
          >
            {hovered.name}
          </p>
        ) : null}
      </div>
    </RendererBoundary>
  );
}

function PartsTree({
  state,
  dispatch,
  assemblies,
}: {
  state: ExplorerState;
  dispatch: Dispatch;
  assemblies: readonly Assembly[];
}) {
  return (
    <nav className="car-explorer__parts" aria-label="Parts">
      <h2 className="label car-explorer__heading">Assemblies</h2>
      <ul>
        {assemblies.map((assembly) => (
          <li key={assembly.id}>
            <button
              type="button"
              className="car-explorer__part"
              aria-pressed={assembly.id === state.selected}
              data-hovered={assembly.id === state.hovered}
              onClick={() => dispatch({ type: "part-picked", id: assembly.id })}
              onPointerEnter={() =>
                dispatch({ type: "part-hovered", id: assembly.id })
              }
              onPointerLeave={() =>
                dispatch({ type: "hover-ended", id: assembly.id })
              }
            >
              {assembly.name}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function AssemblyPanel({
  assembly,
  dispatch,
}: {
  assembly: Assembly;
  dispatch: Dispatch;
}) {
  const owner = catalogue.get("department", assembly.owner);
  const headingId = `panel-${assembly.id}`;
  return (
    <section className="car-explorer__panel" aria-labelledby={headingId}>
      <span className="accent-rule car-explorer__marker" aria-hidden="true" />
      <p className="label car-explorer__tag">Assembly</p>
      <h2 id={headingId} className="car-explorer__title">
        {assembly.name}
      </h2>
      <p className="label car-explorer__owner">
        Owned by{" "}
        <a className="text-link" href={departmentHref(owner)}>
          {owner.name}
        </a>
      </p>
      <Prose prose={assembly.summary} />
      <Sourcing item={assembly} label={assembly.name} />
      <button
        type="button"
        className="car-explorer__button"
        onClick={() => dispatch({ type: "panel-closed" })}
      >
        Close
      </button>
    </section>
  );
}

/** The Car Explorer as a link opens it: with the linked Assembly selected, if it is in the Series. */
function openedAt(series: SeriesId, assembly: string | null): ExplorerState {
  const linked =
    assembly === null ? undefined : catalogue.find("assembly", assembly);
  return linked?.series === series
    ? { ...initialExplorer, selected: linked.id }
    : initialExplorer;
}

/**
 * The Car Explorer: a Series' Reference Car in 3D beside its parts tree and
 * the info panel of the selected Assembly. `assembly` is the ID a link asked
 * to open selected, or `null`.
 */
export function CarExplorer({
  series,
  assembly,
}: {
  series: SeriesId;
  assembly: string | null;
}) {
  const [state, dispatch] = useReducer(explorerReducer, assembly, (linked) =>
    openedAt(series, linked)
  );
  const { name } = catalogue.get("series", series);
  const assemblies = catalogue.list("assembly", series);
  const selected = assemblies.find((a) => a.id === state.selected);

  return (
    <main className="car-explorer">
      <CarStage state={state} dispatch={dispatch} assemblies={assemblies} />
      <aside className="car-explorer__sidebar" aria-label="Car Explorer">
        <header className="car-explorer__header">
          <p className="label car-explorer__tag">{name} · Reference Car</p>
          <h1 className="car-explorer__h1">Car Explorer</h1>
          <p className="car-explorer__note">
            A stylised, unbranded Reference Car built to teach the parts of a{" "}
            {name} car. It is not any real team's car.
          </p>
          <button
            type="button"
            className="car-explorer__button"
            aria-pressed={state.exploded}
            onClick={() => dispatch({ type: "explode-toggled" })}
          >
            Explode
          </button>
        </header>
        <PartsTree state={state} dispatch={dispatch} assemblies={assemblies} />
        {selected === undefined ? (
          <p className="car-explorer__hint">
            Choose an Assembly in the list or on the car to learn what it does.
          </p>
        ) : (
          <AssemblyPanel assembly={selected} dispatch={dispatch} />
        )}
      </aside>
    </main>
  );
}
