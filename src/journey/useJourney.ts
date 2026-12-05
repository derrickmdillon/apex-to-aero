import { useEffect, useMemo, useReducer, useState } from "react";
import { catalogue, type SeriesId } from "../catalogue/index.ts";
import {
  browserProgressStorage,
  journeyPath,
  journeyReducer,
  loadProgress,
  saveProgress,
  type JourneyEvent,
  type JourneyPath,
  type JourneyProgress,
} from "./progress/index.ts";

/** A Series' Journey as the screen sees it: its path, progress and dispatch. */
export interface JourneyState {
  readonly path: JourneyPath;
  readonly progress: JourneyProgress;
  readonly dispatch: (event: JourneyEvent) => void;
}

/**
 * Runs a Series' Journey: the path from the Content Catalogue, progress
 * loaded from and saved to browser storage, and the Journey reducer.
 */
export function useJourney(series: SeriesId): JourneyState {
  const [storage] = useState(browserProgressStorage);
  const path = useMemo(
    () =>
      journeyPath(
        series,
        catalogue.list("location", series).map((location) => location.id)
      ),
    [series]
  );
  const reducer = useMemo(() => journeyReducer(path), [path]);
  const [progress, dispatch] = useReducer(reducer, path, (p) =>
    loadProgress(p, storage)
  );
  useEffect(() => {
    saveProgress(path, progress, storage);
  }, [path, progress, storage]);

  return { path, progress, dispatch };
}
