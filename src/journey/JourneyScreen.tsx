import type { SeriesId } from "../catalogue/index.ts";
import "./journey.css";
import { JourneyWorld } from "./JourneyWorld.tsx";
import { currentLocation } from "./progress/index.ts";
import { SeriesOverviewStage } from "./SeriesOverviewStage.tsx";
import { StageList, StepControls } from "./StageList.tsx";
import { useJourney } from "./useJourney.ts";

/**
 * A Series' Journey: the Series Overview, then each Location in the
 * diorama, resuming wherever the Learner left off.
 */
export function JourneyScreen({ series }: { series: SeriesId }) {
  const journey = useJourney(series);
  const location = currentLocation(journey.progress);

  if (location === null) {
    return (
      <SeriesOverviewStage series={series}>
        <footer className="journey-bar">
          <StageList journey={journey} />
          <StepControls journey={journey} />
        </footer>
      </SeriesOverviewStage>
    );
  }
  return <JourneyWorld journey={journey} location={location} />;
}
