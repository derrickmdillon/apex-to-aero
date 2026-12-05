import { catalogue } from "../catalogue/index.ts";
import { canOpen, stageIndex } from "./progress/index.ts";
import { stageTitle } from "./stageTitle.ts";
import type { JourneyState } from "./useJourney.ts";

/**
 * The progress indicator: every stage in Journey order, the current one
 * marked, and stages the Learner may open (reached ones, or every one in
 * free roam) open on a click.
 */
export function StageList({ journey }: { journey: JourneyState }) {
  const { path, progress, dispatch } = journey;
  const { index, count } = stageIndex(path, progress);

  return (
    <nav className="stage-list" aria-label="Journey progress">
      <p className="label stage-list__count">
        {progress.finished ? "Free roam · " : null}Stage {index + 1} of {count}
      </p>
      <ol className="stage-list__stages">
        {path.stages.map((stage, i) => {
          const open = canOpen(path, progress, stage);
          return (
            <li key={stage}>
              <button
                type="button"
                className={open ? "is-reached" : undefined}
                aria-current={stage === progress.current ? "step" : undefined}
                disabled={!open}
                onClick={() => dispatch({ type: "stage-chosen", stage })}
              >
                {i + 1}. {stageTitle(stage)}
              </button>
            </li>
          );
        })}
      </ol>
      <DeepDiveProgress journey={journey} />
      <button
        type="button"
        className="label text-button"
        onClick={() => dispatch({ type: "reset-pressed" })}
      >
        Start again
      </button>
    </nav>
  );
}

function EndOfPath({ journey }: { journey: JourneyState }) {
  if (journey.progress.finished) {
    return (
      <p className="step-controls__end">
        You've finished the Journey. Open any stage from the list, or pick a
        Location on the board.
      </p>
    );
  }
  return (
    <button
      type="button"
      className="button button--primary"
      aria-label="Finish the Journey"
      onClick={() => journey.dispatch({ type: "finish-pressed" })}
    >
      Finish
      <span className="button__hint">Then roam freely</span>
    </button>
  );
}

/**
 * Every Deep Dive in the Series, where it is offered and whether the Learner
 * has completed it.
 */
function DeepDiveProgress({ journey }: { journey: JourneyState }) {
  const { path, progress } = journey;
  const deepDives = catalogue.list("deep-dive", path.series);
  if (deepDives.length === 0) return null;
  const done = deepDives.filter((d) =>
    progress.completedDeepDives.includes(d.id)
  ).length;

  return (
    <section
      className="deep-dive-progress"
      aria-labelledby="deep-dive-progress"
    >
      <h2 id="deep-dive-progress" className="label stage-list__count">
        Deep Dives · {done} of {deepDives.length} completed
      </h2>
      <ul className="deep-dive-progress__list">
        {deepDives.map((deepDive) => {
          const completed = progress.completedDeepDives.includes(deepDive.id);
          return (
            <li
              key={deepDive.id}
              className={completed ? "is-completed" : undefined}
            >
              <span className="deep-dive-progress__title">
                {deepDive.title}
              </span>{" "}
              <span className="deep-dive-progress__status">
                {completed ? "Completed" : "Not yet"} · at{" "}
                {deepDive.locations.map(stageTitle).join(", ")}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Back and Next, naming the stage each one leads to; Finish at the end. */
export function StepControls({ journey }: { journey: JourneyState }) {
  const { path, progress, dispatch } = journey;
  const { index } = stageIndex(path, progress);
  const previous = path.stages[index - 1];
  const next = path.stages[index + 1];

  return (
    <div className="step-controls">
      {previous === undefined ? null : (
        <button
          type="button"
          className="button"
          onClick={() => dispatch({ type: "back-pressed" })}
        >
          Back
        </button>
      )}
      {next === undefined ? (
        <EndOfPath journey={journey} />
      ) : (
        <button
          type="button"
          className="button button--primary"
          aria-label={`Next: ${stageTitle(next)}`}
          onClick={() => dispatch({ type: "next-pressed" })}
        >
          Next
          <span className="button__hint">{stageTitle(next)}</span>
        </button>
      )}
    </div>
  );
}

/**
 * Says why a link to a Location didn't open it: the Learner hasn't reached
 * it yet and hasn't finished the Journey.
 */
export function LinkNotice({ journey }: { journey: JourneyState }) {
  if (journey.refusedLink === null) return null;
  return (
    <p className="link-notice" role="note">
      The link was to “{stageTitle(journey.refusedLink)}”, which opens once you
      reach it on the Journey. Finish the Journey to go anywhere directly.
    </p>
  );
}
