import {
  SERIES_OVERVIEW,
  startProgress,
  type JourneyPath,
  type JourneyProgress,
} from "./journeyProgress.ts";
import type { ProgressStorage } from "./storage.ts";

/** Bump when the saved shape changes incompatibly; older saves start afresh. */
const VERSION = 1;

function keyFor(path: JourneyPath): string {
  return `apex-to-aero:journey:${path.series}`;
}

function parse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function stringsIn(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

/** Saves a Learner's progress on a Journey. */
export function saveProgress(
  path: JourneyPath,
  progress: JourneyProgress,
  storage: ProgressStorage
): void {
  storage.write(
    keyFor(path),
    JSON.stringify({ version: VERSION, ...progress })
  );
}

/**
 * A Learner's saved progress on a Journey, or a new Journey when nothing
 * readable was saved. Stages the path no longer has are dropped.
 */
export function loadProgress(
  path: JourneyPath,
  storage: ProgressStorage
): JourneyProgress {
  const text = storage.read(keyFor(path));
  const saved = text === null ? null : parse(text);
  if (!isRecord(saved) || saved["version"] !== VERSION) return startProgress();

  const stages: readonly string[] = path.stages;
  const reached = new Set([SERIES_OVERVIEW, ...stringsIn(saved["reached"])]);
  const current = saved["current"];
  return {
    current:
      typeof current === "string" &&
      stages.includes(current) &&
      reached.has(current)
        ? current
        : SERIES_OVERVIEW,
    reached: stages.filter((stage) => reached.has(stage)),
    // Older saves have no `finished`: read them as not finished.
    finished: saved["finished"] === true,
  };
}
