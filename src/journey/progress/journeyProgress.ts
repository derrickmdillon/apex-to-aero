import type { SeriesId } from "../../catalogue/index.ts";

/** The stage ID of a Journey's first stage, its Series Overview. */
export const SERIES_OVERVIEW = "overview";

/** A Journey stage: `SERIES_OVERVIEW`, or a Location's catalogue ID. */
export type StageId = string;

/**
 * The guided path through one Series: its Series Overview, then its Locations
 * in Journey order.
 */
export interface JourneyPath {
  readonly series: SeriesId;
  readonly stages: readonly [typeof SERIES_OVERVIEW, ...StageId[]];
}

/** A Deep Dive the Learner is reading, and the stage to return to after it. */
export interface DeepDiveVisit {
  /** The Deep Dive's catalogue ID. */
  readonly id: string;
  /** The stage the Learner entered it from; they come back here. */
  readonly returnTo: StageId;
}

/** Where a Learner is on a Journey, and every stage they have reached. */
export interface JourneyProgress {
  /** While a Deep Dive is open, still the stage it was entered from. */
  readonly current: StageId;
  /** In Journey order; always includes the Series Overview. */
  readonly reached: readonly StageId[];
  /**
   * Whether the Learner has finished the guided path. A finished Journey is
   * in free roam: every stage opens directly.
   */
  readonly finished: boolean;
  /** The Deep Dive open now, or `null` on the main Journey. */
  readonly deepDive: DeepDiveVisit | null;
  /** IDs of the Deep Dives finished, in the order first finished. */
  readonly completedDeepDives: readonly string[];
}

/** Something the Learner did on the Journey. */
export type JourneyEvent =
  | { readonly type: "next-pressed" }
  | { readonly type: "back-pressed" }
  /**
   * Picked a stage, from the stage list, the diorama or a link. It opens only
   * when `canOpen` allows it.
   */
  | { readonly type: "stage-chosen"; readonly stage: StageId }
  /** Finished the guided path; only counts at the last stage. */
  | { readonly type: "finish-pressed" }
  | { readonly type: "reset-pressed" }
  /** Opened a Deep Dive offered at the current stage. */
  | { readonly type: "deep-dive-entered"; readonly deepDive: string }
  /** Went back to the Journey without finishing the open Deep Dive. */
  | { readonly type: "deep-dive-left" }
  /** Finished the open Deep Dive, which also returns to the Journey. */
  | { readonly type: "deep-dive-completed"; readonly deepDive: string };

/** The path for a Series, from its Locations' IDs in Journey order. */
export function journeyPath(
  series: SeriesId,
  locations: readonly string[]
): JourneyPath {
  return { series, stages: [SERIES_OVERVIEW, ...locations] };
}

/** A new Journey: on the Series Overview, with nothing else reached. */
export function startProgress(): JourneyProgress {
  return {
    current: SERIES_OVERVIEW,
    reached: [SERIES_OVERVIEW],
    finished: false,
    deepDive: null,
    completedDeepDives: [],
  };
}

/** The Location the Learner is at, or `null` on the Series Overview. */
export function currentLocation(progress: JourneyProgress): string | null {
  return progress.current === SERIES_OVERVIEW ? null : progress.current;
}

/** The ID of the Deep Dive the Learner is reading, or `null`. */
export function openDeepDive(progress: JourneyProgress): string | null {
  return progress.deepDive?.id ?? null;
}

/** The Learner's place on the path: a 0-based index and the stage count. */
export function stageIndex(
  path: JourneyPath,
  progress: JourneyProgress
): { readonly index: number; readonly count: number } {
  return {
    index: Math.max(0, path.stages.indexOf(progress.current)),
    count: path.stages.length,
  };
}

/**
 * Whether the Learner can open a stage directly: one already reached, or
 * any stage of the Journey once the guided path is finished (free roam).
 */
export function canOpen(
  path: JourneyPath,
  progress: JourneyProgress,
  stage: StageId
): boolean {
  const stages: readonly StageId[] = path.stages;
  return (
    stages.includes(stage) &&
    (progress.finished || progress.reached.includes(stage))
  );
}

function moveTo(
  path: JourneyPath,
  progress: JourneyProgress,
  stage: StageId | undefined
): JourneyProgress {
  if (stage === undefined) return progress;
  const reached = new Set([...progress.reached, stage]);
  return {
    ...progress,
    current: stage,
    reached: path.stages.filter((s) => reached.has(s)),
    deepDive: null,
  };
}

/** Back on the Journey, at the stage the open Deep Dive was entered from. */
function leaveDeepDive(progress: JourneyProgress): JourneyProgress {
  if (progress.deepDive === null) return progress;
  return { ...progress, current: progress.deepDive.returnTo, deepDive: null };
}

function complete(
  progress: JourneyProgress,
  deepDive: string
): JourneyProgress {
  if (progress.deepDive?.id !== deepDive) return progress;
  const completedDeepDives = progress.completedDeepDives.includes(deepDive)
    ? progress.completedDeepDives
    : [...progress.completedDeepDives, deepDive];
  return { ...leaveDeepDive(progress), completedDeepDives };
}

/**
 * The Journey's reducer: the progress after an event. Pure, so it can drive
 * `useReducer` and be tested with event sequences. Moving along the Journey
 * leaves any open Deep Dive.
 */
export function journeyReducer(
  path: JourneyPath
): (progress: JourneyProgress, event: JourneyEvent) => JourneyProgress {
  return (progress, event) => {
    const { index } = stageIndex(path, progress);
    switch (event.type) {
      case "next-pressed":
        return moveTo(path, progress, path.stages[index + 1]);
      case "back-pressed":
        return moveTo(path, progress, path.stages[index - 1]);
      case "stage-chosen":
        return canOpen(path, progress, event.stage)
          ? moveTo(path, progress, event.stage)
          : progress;
      case "finish-pressed":
        return index === path.stages.length - 1
          ? { ...progress, finished: true }
          : progress;
      case "reset-pressed":
        return startProgress();
      case "deep-dive-entered": {
        const onJourney = leaveDeepDive(progress);
        return {
          ...onJourney,
          deepDive: { id: event.deepDive, returnTo: onJourney.current },
        };
      }
      case "deep-dive-left":
        return leaveDeepDive(progress);
      case "deep-dive-completed":
        return complete(progress, event.deepDive);
    }
  };
}
