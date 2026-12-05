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

/** Where a Learner is on a Journey, and every stage they have reached. */
export interface JourneyProgress {
  readonly current: StageId;
  /** In Journey order; always includes the Series Overview. */
  readonly reached: readonly StageId[];
  /**
   * Whether the Learner has finished the guided path. A finished Journey is
   * in free roam: every stage opens directly.
   */
  readonly finished: boolean;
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
  | { readonly type: "reset-pressed" };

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
  };
}

/** The Location the Learner is at, or `null` on the Series Overview. */
export function currentLocation(progress: JourneyProgress): string | null {
  return progress.current === SERIES_OVERVIEW ? null : progress.current;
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
  };
}

/**
 * The Journey's reducer: the progress after an event. Pure, so it can drive
 * `useReducer` and be tested with event sequences.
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
    }
  };
}
