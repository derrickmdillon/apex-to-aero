/**
 * Journey Progress: where a Learner is on a Series' Journey, as a pure
 * reducer over events, saved through a storage adapter that falls back to
 * memory when browser storage is blocked.
 *
 * ```ts
 * const path = journeyPath("f1", locationIds);
 * const storage = browserProgressStorage();
 * let progress = loadProgress(path, storage);
 * progress = journeyReducer(path)(progress, { type: "next-pressed" });
 * saveProgress(path, progress, storage);
 * ```
 */
export {
  canOpen,
  currentLocation,
  journeyPath,
  journeyReducer,
  openDeepDive,
  SERIES_OVERVIEW,
  stageIndex,
  startProgress,
} from "./journeyProgress.ts";
export type {
  DeepDiveVisit,
  JourneyEvent,
  JourneyPath,
  JourneyProgress,
  StageId,
} from "./journeyProgress.ts";
export { loadProgress, saveProgress } from "./persistence.ts";
export {
  browserProgressStorage,
  memoryStorage,
  webStorage,
} from "./storage.ts";
export type { ProgressStorage, WebStorageLike } from "./storage.ts";
