import { catalogue } from "../catalogue/index.ts";
import { SERIES_OVERVIEW, type StageId } from "./progress/index.ts";

/** The title a Learner sees for a Journey stage. */
export function stageTitle(stage: StageId): string {
  return stage === SERIES_OVERVIEW
    ? "Series Overview"
    : catalogue.get("location", stage).name;
}
