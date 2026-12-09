import { catalogue, type SeriesId } from "../catalogue/index.ts";
import { DepartmentStage } from "./DepartmentStage.tsx";
import "./journey.css";
import { JourneyWorld } from "./JourneyWorld.tsx";
import { DeepDiveStage } from "./DeepDiveStage.tsx";
import { currentLocation, openDeepDive } from "./progress/index.ts";
import { SeriesOverviewStage } from "./SeriesOverviewStage.tsx";
import { LinkNotice, StageList, StepControls } from "./StageList.tsx";
import { useJourney } from "./useJourney.ts";

/**
 * A Series' Journey: the Series Overview, then each Location in the
 * diorama, resuming wherever the Learner left off. `department` is the ID of
 * a Department a link asked to show instead, and `location` the ID of a
 * Location a link asked to open; each is `null` when there is none.
 */
export function JourneyScreen({
  series,
  department,
  location,
}: {
  series: SeriesId;
  department: string | null;
  location: string | null;
}) {
  const linked =
    department === null ? undefined : catalogue.find("department", department);
  if (linked?.series === series) return <DepartmentStage department={linked} />;
  return <GuidedJourney series={series} linkedLocation={location} />;
}

function GuidedJourney({
  series,
  linkedLocation,
}: {
  series: SeriesId;
  linkedLocation: string | null;
}) {
  const journey = useJourney(series, linkedLocation);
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
          <LinkNotice journey={journey} />
          <StageList journey={journey} />
          <StepControls journey={journey} />
        </footer>
      </SeriesOverviewStage>
    );
  }
  return <JourneyWorld series={series} journey={journey} location={location} />;
}
