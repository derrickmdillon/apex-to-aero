import { stageIndex } from "./progress/index.ts";
import { stageTitle } from "./stageTitle.ts";
import type { JourneyState } from "./useJourney.ts";

/**
 * The progress indicator: every stage in Journey order, the current one
 * marked, and stages already reached open on a click.
 */
export function StageList({ journey }: { journey: JourneyState }) {
  const { path, progress, dispatch } = journey;
  const { index, count } = stageIndex(path, progress);

  return (
    <nav className="stage-list" aria-label="Journey progress">
      <p className="label stage-list__count">
        Stage {index + 1} of {count}
      </p>
      <ol className="stage-list__stages">
        {path.stages.map((stage, i) => {
          const reached = progress.reached.includes(stage);
          return (
            <li key={stage}>
              <button
                type="button"
                className={reached ? "is-reached" : undefined}
                aria-current={stage === progress.current ? "step" : undefined}
                disabled={!reached}
                onClick={() => dispatch({ type: "stage-chosen", stage })}
              >
                {i + 1}. {stageTitle(stage)}
              </button>
            </li>
          );
        })}
      </ol>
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

/** Back and Next, naming the stage each one leads to. */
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
        <p className="step-controls__end">More of the Journey is on its way.</p>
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
