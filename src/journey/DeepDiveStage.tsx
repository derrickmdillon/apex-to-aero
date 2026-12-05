import { useEffect, useState } from "react";
import { catalogue, type DeepDive } from "../catalogue/index.ts";
import { placeOf } from "../content-ui/places.ts";
import { Prose } from "../content-ui/Prose.tsx";
import { Sourcing } from "../content-ui/Sourcing.tsx";
import { stageTitle } from "./stageTitle.ts";
import type { JourneyState } from "./useJourney.ts";

/** Links that open the Car Explorer at each Component a section discusses. */
function OnTheCar({ components }: { components: readonly string[] }) {
  if (components.length === 0) return null;
  return (
    <section className="on-the-car" aria-labelledby="deep-dive-on-the-car">
      <h3 id="deep-dive-on-the-car" className="label on-the-car__title">
        See it on the Reference Car
      </h3>
      <ul className="owned-assemblies__list">
        {components.map((id) => {
          const place = placeOf({ kind: "component", id });
          return (
            <li key={id}>
              <a className="label text-link" href={place.href ?? undefined}>
                {place.name}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/*
 * The section being read is kept in the browser history entry, so that after
 * following a link out (such as to the Car Explorer) Back returns to the same
 * section rather than to section 1.
 */
const SECTION_KEY = "deepDiveSection";

function sectionInHistory(deepDive: string): number {
  const state: unknown = window.history.state;
  if (typeof state !== "object" || state === null) return 0;
  const saved: unknown = (state as Record<string, unknown>)[SECTION_KEY];
  if (typeof saved !== "object" || saved === null) return 0;
  const { id, index } = saved as Record<string, unknown>;
  return id === deepDive && typeof index === "number" ? index : 0;
}

function withSection(section: { id: string; index: number } | undefined) {
  const state: unknown = window.history.state;
  const base =
    typeof state === "object" && state !== null
      ? (state as Record<string, unknown>)
      : {};
  window.history.replaceState({ ...base, [SECTION_KEY]: section }, "");
}

function rememberSection(deepDive: string, index: number) {
  withSection({ id: deepDive, index });
}

function forgetSection() {
  withSection(undefined);
}

/**
 * A Deep Dive the Learner entered from a Location: its introduction, then
 * one section at a time. Finishing the last section records it as completed;
 * either way out returns the Learner to the Location they came from.
 */
export function DeepDiveStage({
  deepDive,
  journey,
}: {
  deepDive: DeepDive;
  journey: JourneyState;
}) {
  const { progress, dispatch: dispatchJourney } = journey;
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      Math.min(sectionInHistory(deepDive.id), deepDive.sections.length - 1)
    )
  );
  useEffect(() => {
    rememberSection(deepDive.id, index);
    window.scrollTo({ top: 0 });
  }, [deepDive.id, index]);
  const dispatch: typeof dispatchJourney = (event) => {
    forgetSection();
    dispatchJourney(event);
  };

  const series = catalogue.get("series", deepDive.series);
  const from = stageTitle(progress.current);
  const section = deepDive.sections[index] ?? deepDive.sections[0];
  const count = deepDive.sections.length;
  const isLast = index >= count - 1;
  const completed = progress.completedDeepDives.includes(deepDive.id);

  return (
    <main className="page overview deep-dive">
      <header className="overview__header">
        <span className="accent-rule overview__marker" aria-hidden="true" />
        <p className="label overview__tag">
          {series.name} Journey · Deep Dive · from {from}
        </p>
        <h1 className="display-lg">{deepDive.title}</h1>
        {completed ? <p className="label deep-dive__done">Completed</p> : null}
        {index === 0 ? (
          <div className="lead">
            <Prose prose={deepDive.body} />
          </div>
        ) : null}
      </header>

      <nav className="deep-dive__contents" aria-label="Deep Dive sections">
        <p className="label stage-list__count">
          Section {index + 1} of {count}
        </p>
        <ol className="stage-list__stages">
          {deepDive.sections.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                className="is-reached"
                aria-current={i === index ? "step" : undefined}
                onClick={() => setIndex(i)}
              >
                {i + 1}. {s.title}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      {section === undefined ? null : (
        <section
          className="overview__section"
          aria-labelledby="deep-dive-section"
        >
          <h2 id="deep-dive-section" className="overview__title">
            {section.title}
          </h2>
          <Prose prose={section.body} />
          <OnTheCar components={section.components} />
        </section>
      )}

      <footer className="journey-bar">
        <div className="step-controls">
          {index === 0 ? null : (
            <button
              type="button"
              className="button"
              onClick={() => setIndex(index - 1)}
            >
              Previous section
            </button>
          )}
          {isLast ? (
            <button
              type="button"
              className="button button--primary"
              onClick={() =>
                dispatch({ type: "deep-dive-completed", deepDive: deepDive.id })
              }
            >
              Finish Deep Dive
              <span className="button__hint">Back to {from}</span>
            </button>
          ) : (
            <button
              type="button"
              className="button button--primary"
              aria-label={`Next section: ${deepDive.sections[index + 1]?.title ?? ""}`}
              onClick={() => setIndex(index + 1)}
            >
              Next section
              <span className="button__hint">
                {deepDive.sections[index + 1]?.title}
              </span>
            </button>
          )}
        </div>
        <p className="deep-dive__leave">
          <button
            type="button"
            className="label text-button"
            onClick={() => dispatch({ type: "deep-dive-left" })}
          >
            Back to {from} without finishing
          </button>
        </p>
        <Sourcing item={deepDive} label={deepDive.title} />
      </footer>
    </main>
  );
}
