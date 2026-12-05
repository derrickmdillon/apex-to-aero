import { catalogue, type SeriesId } from "../catalogue/index.ts";
import { DepartmentStage } from "./DepartmentStage.tsx";
import "./journey.css";
import { JourneyWorld } from "./JourneyWorld.tsx";
import { DeepDiveStage } from "./DeepDiveStage.tsx";
import { currentLocation, openDeepDive } from "./progress/index.ts";
import { SeriesOverviewStage } from "./SeriesOverviewStage.tsx";
import { StageList, StepControls } from "./StageList.tsx";
import { useJourney } from "./useJourney.ts";

/**
 * A Series' Journey: the Series Overview, then each Location in the
 * diorama, resuming wherever the Learner left off. `department` is the ID of
 * a Department a link asked to show instead, or `null`.
 */
export function JourneyScreen({
  series,
  department,
}: {
  series: SeriesId;
  department: string | null;
}) {
  const linked =
    department === null ? undefined : catalogue.find("department", department);
  if (linked?.series === series) return <DepartmentStage department={linked} />;
  return <GuidedJourney series={series} />;
}

function GuidedJourney({ series }: { series: SeriesId }) {
  const journey = useJourney(series);
  const location = currentLocation(journey.progress);
  const deepDiveId = openDeepDive(journey.progress);
  const deepDive =
    deepDiveId === null ? undefined : catalogue.find("deep-dive", deepDiveId);

  if (deepDive !== undefined) {
    return (
      <DeepDiveStage key={deepDive.id} deepDive={deepDive} journey={journey} />
    );
  }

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
