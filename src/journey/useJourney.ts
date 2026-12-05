import { useEffect, useMemo, useReducer, useState } from "react";
import { catalogue, type SeriesId } from "../catalogue/index.ts";
import {
  browserProgressStorage,
  canOpen,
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
  /**
   * A Location a link asked to open that the Learner can't open yet, while
   * they are still where the link left them; otherwise `null`.
   */
  readonly refusedLink: string | null;
}

/** The progress a visit starts with, and the linked Location it refused. */
function openAt(
  path: JourneyPath,
  saved: JourneyProgress,
  linked: string | null
): { progress: JourneyProgress; refused: string | null } {
  if (linked === null) return { progress: saved, refused: null };
  const progress = journeyReducer(path)(saved, {
    type: "stage-chosen",
    stage: linked,
  });
  const stages: readonly string[] = path.stages;
  const refused = !canOpen(path, saved, linked) && stages.includes(linked);
  return { progress, refused: refused ? linked : null };
}

/**
 * Runs a Series' Journey: the path from the Content Catalogue, progress
 * loaded from and saved to browser storage, and the Journey reducer.
 * `linkedLocation` is a Location a link asked to open, or `null`: it opens
 * if the Learner may go there (see `canOpen`).
 */
export function useJourney(
  series: SeriesId,
  linkedLocation: string | null
): JourneyState {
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
  const [opening] = useState(() =>
    openAt(path, loadProgress(path, storage), linkedLocation)
  );
  const [progress, dispatch] = useReducer(reducer, opening.progress);
  useEffect(() => {
    saveProgress(path, progress, storage);
  }, [path, progress, storage]);

  const refusedLink =
    progress.current === opening.progress.current ? opening.refused : null;
  return { path, progress, dispatch, refusedLink };
}
