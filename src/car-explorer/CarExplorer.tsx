import {
  lazy,
  Suspense,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import {
  catalogue,
  type Assembly,
  type Component,
  type ClassId,
  type SeriesId,
} from "../catalogue/index.ts";
import { Prose } from "../content-ui/Prose.tsx";
import { Sourcing } from "../content-ui/Sourcing.tsx";
import { departmentHref } from "../deepLinks.ts";
import { pathFor } from "../screens.ts";
import { NoWebGL, RendererBoundary } from "../Stage.tsx";
import { isWebGLAvailable } from "../webgl.ts";
import "./car-explorer.css";
import {
  explorerReducer,
  initialExplorer,
  openAssembly,
  type ExplorerEvent,
  type ExplorerState,
} from "./explorer.ts";
import { prefersReducedMotion } from "./scene/quality.ts";
import {
  hasSeveralReferenceCars,
  referenceCarFor,
  referenceCarsIn,
  type CarKey,
} from "./seriesWithCars.ts";
import type { PointerAt } from "./scene/CarScene.tsx";

const CarScene = lazy(() => import("./scene/CarScene.tsx"));

type Dispatch = (event: ExplorerEvent) => void;

/** The name of an Assembly or Component, by its ID. */
function partName(id: string): string | undefined {
  return (catalogue.find("assembly", id) ?? catalogue.find("component", id))
    ?.name;
}

function CarStage({
  car,
  state,
  dispatch,
}: {
  car: CarKey;
  state: ExplorerState;
  dispatch: Dispatch;
}) {
  const [hasWebGL] = useState(isWebGLAvailable);
  const [drawn, setDrawn] = useState(false);
  const [pointer, setPointer] = useState<PointerAt | null>(null);
  const hovered = state.hovered === null ? undefined : partName(state.hovered);

  if (!hasWebGL) return <NoWebGL />;

  return (
    <RendererBoundary>
      <div
        className="car-explorer__stage"
        data-hovering={state.hovered !== null}
      >
        <div
          className="car-explorer__scene"
          role="img"
          aria-label="The Reference Car in 3D"
        >
          <Suspense fallback={null}>
            <CarScene
              car={car}
              state={state}
              dispatch={dispatch}
              onPointerAt={setPointer}
              onFirstFrame={() => setDrawn(true)}
            />
          </Suspense>
        </div>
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
            {hovered}
          </p>
        ) : null}
      </div>
    </RendererBoundary>
  );
}

/** One part in the parts tree, shared with the 3D view's hover and selection. */
function PartButton({
  id,
  name,
  state,
  dispatch,
}: {
  id: string;
  name: string;
  state: ExplorerState;
  dispatch: Dispatch;
}) {
  return (
    <button
      type="button"
      className="car-explorer__part"
      aria-pressed={id === state.selected}
      data-hovered={id === state.hovered}
      onClick={() => dispatch({ type: "part-picked", id })}
      onPointerEnter={() => dispatch({ type: "part-hovered", id })}
      onPointerLeave={() => dispatch({ type: "hover-ended", id })}
    >
      {name}
    </button>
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
            <PartButton
              id={assembly.id}
              name={assembly.name}
              state={state}
              dispatch={dispatch}
            />
            {assembly.id === openAssembly(state) ? (
              <ul
                className="car-explorer__components"
                aria-label={`${assembly.name} Components`}
              >
                {assembly.components.map((component) => (
                  <li key={component.id}>
                    <PartButton
                      id={component.id}
                      name={component.name}
                      state={state}
                      dispatch={dispatch}
                    />
                  </li>
                ))}
              </ul>
            ) : null}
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
      <p className="car-explorer__hint">
        Its {assembly.components.length} Components are opened out on the car.
        Choose one in the list or on the car to learn what it does.
      </p>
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

function ComponentPanel({
  component,
  dispatch,
}: {
  component: Component;
  dispatch: Dispatch;
}) {
  const assembly = catalogue.get("assembly", component.assembly);
  const headingId = `panel-${component.id}`;
  return (
    <section className="car-explorer__panel" aria-labelledby={headingId}>
      <span className="accent-rule car-explorer__marker" aria-hidden="true" />
      <p className="label car-explorer__tag">Component · {assembly.name}</p>
      <h2 id={headingId} className="car-explorer__title">
        {component.name}
      </h2>
      <Prose prose={component.summary} />
      {component.lifing === null ? null : (
        <section
          className="car-explorer__lifing"
          aria-labelledby={`${headingId}-lifing`}
        >
          <h3
            id={`${headingId}-lifing`}
            className="label car-explorer__heading"
          >
            Lifing
          </h3>
          <Prose prose={component.lifing.summary} />
          <Sourcing
            item={{
              sources: component.lifing.sources,
              verified: component.verified,
            }}
            label={`${component.name} Lifing`}
          />
        </section>
      )}
      <Sourcing item={component} label={component.name} />
      <div className="car-explorer__actions">
        <button
          type="button"
          className="car-explorer__button"
          onClick={() => dispatch({ type: "part-picked", id: assembly.id })}
        >
          Back to {assembly.name}
        </button>
        <button
          type="button"
          className="car-explorer__button"
          onClick={() => dispatch({ type: "panel-closed" })}
        >
          Close
        </button>
      </div>
    </section>
  );
}

/** The info panel for the selected Assembly or Component, or a hint. */
function SelectedPanel({
  selected,
  dispatch,
}: {
  selected: string | null;
  dispatch: Dispatch;
}) {
  const assembly =
    selected === null ? undefined : catalogue.find("assembly", selected);
  if (assembly !== undefined)
    return <AssemblyPanel assembly={assembly} dispatch={dispatch} />;
  const component =
    selected === null ? undefined : catalogue.find("component", selected);
  if (component !== undefined)
    return <ComponentPanel component={component} dispatch={dispatch} />;
  return (
    <p className="car-explorer__hint">
      Choose an Assembly in the list or on the car to learn what it does.
    </p>
  );
}

/**
 * Links to each Class of the shown car's Series that has a Reference Car,
 * the shown one marked current. Nothing for a Series with only one.
 */
function ClassSwitcher({ car }: { car: CarKey }) {
  if (!hasSeveralReferenceCars(catalogue, car.series)) return null;
  const { classes } = catalogue.get("series", car.series);
  const withCars = referenceCarsIn(catalogue).filter(
    (c) => c.series === car.series
  );
  return (
    <nav className="car-explorer__classes" aria-label="Classes">
      <ul>
        {withCars.map((c) => (
          <li key={c.class}>
            <a
              className="car-explorer__class label"
              href={pathFor({
                screen: "car-explorer",
                series: c.series,
                class: c.class,
              })}
              aria-current={c.class === car.class ? "page" : undefined}
            >
              {classes.find((k) => k.id === c.class)?.name ?? c.class}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Where the panel sits above the parts tree, under the pinned car. */
const PHONE = "(max-width: 767px)";

/**
 * On a phone, brings the selected part's panel into view whenever the
 * Learner picks another part (in the tree below it, or on the car above).
 */
function useRevealOnPhone(selected: string | null) {
  const panel = useRef<HTMLDivElement>(null);
  const shown = useRef(selected);
  useEffect(() => {
    if (selected === shown.current) return;
    shown.current = selected;
    if (selected === null || !window.matchMedia(PHONE).matches) return;
    panel.current?.scrollIntoView({
      block: "start",
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [selected]);
  return panel;
}

/** The Assembly an Assembly or Component belongs to, by the part's ID. */
function assemblyOf(part: string): Assembly | undefined {
  const component = catalogue.find("component", part);
  return catalogue.find("assembly", component?.assembly ?? part);
}

/**
 * The Car Explorer as a link opens it: with the linked Assembly or Component
 * selected (a Component's Assembly opened out), if it is on the car shown.
 */
function openedAt(car: CarKey, part: string | null): ExplorerState {
  const assembly = part === null ? undefined : assemblyOf(part);
  return part !== null &&
    assembly?.series === car.series &&
    assembly.class === car.class
    ? { ...initialExplorer, selected: part }
    : initialExplorer;
}

/**
 * The Car Explorer: a Class's Reference Car in 3D beside its parts tree and
 * the info panel of the selected Assembly or Component. `carClass` is the
 * Class the address names (`null` for the Series' first Class), and `part`
 * the ID of the Assembly or Component a link asked to open selected, or
 * `null`.
 */
export function CarExplorer({
  series,
  carClass,
  part,
}: {
  series: SeriesId;
  carClass: ClassId | null;
  part: string | null;
}) {
  const car = useMemo(
    () => referenceCarFor(catalogue, series, carClass),
    [series, carClass]
  );
  const [state, dispatch] = useReducer(explorerReducer, part, (linked) =>
    openedAt(car, linked)
  );
  const { name, classes } = catalogue.get("series", series);
  const shownClass = classes.find((c) => c.id === car.class);
  const assemblies = catalogue
    .list("assembly", series)
    .filter((assembly) => assembly.class === car.class);
  const panel = useRevealOnPhone(state.selected);
  // A Series with several Reference Cars names the Class shown.
  const named = hasSeveralReferenceCars(catalogue, series)
    ? shownClass?.name
    : undefined;
  const setup = shownClass?.setup ?? null;

  return (
    <main className="car-explorer">
      <CarStage car={car} state={state} dispatch={dispatch} />
      <aside className="car-explorer__sidebar" aria-label="Car Explorer">
        <header className="car-explorer__header">
          <p className="label car-explorer__tag">
            {[name, named, "Reference Car"]
              .filter((s) => s !== undefined)
              .join(" · ")}
          </p>
          <h1 className="car-explorer__h1">Car Explorer</h1>
          <ClassSwitcher car={car} />
          <p className="car-explorer__note">
            A stylised, unbranded Reference Car built to teach the parts of{" "}
            {named === undefined
              ? `${/^[AEIOU]/.test(name) ? "an" : "a"} ${name} car`
              : `a car in the ${named} Class of the ${name}`}
            . It is not any real team's car.
          </p>
          {setup === null ? null : (
            <p className="car-explorer__note">{setup}</p>
          )}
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
        <div className="car-explorer__selected" ref={panel}>
          <SelectedPanel selected={state.selected} dispatch={dispatch} />
        </div>
      </aside>
    </main>
  );
}
