import {
  catalogue,
  type DeepDive,
  type Department,
  type EcosystemEntity,
  type EcosystemType,
  type Location,
  type Role,
} from "../catalogue/index.ts";
import { ecosystemStageOf } from "../content-ui/places.ts";
import { Prose } from "../content-ui/Prose.tsx";
import { Sourcing } from "../content-ui/Sourcing.tsx";
import { pathFor } from "../screens.ts";
import { ComparableRoles } from "./ComparableRoles.tsx";
import { OwnedAssemblies } from "./DepartmentStage.tsx";

function RoleCard({ role }: { role: Role }) {
  const department = catalogue.get("department", role.department);
  return (
    <article className="info-card" aria-labelledby={`${role.id}-title`}>
      <p className="label info-card__tag">{department.name}</p>
      <h3 id={`${role.id}-title`} className="info-card__title">
        {role.name}
      </h3>
      <Prose prose={role.summary} />
      <ComparableRoles
        role={role}
        heading="h4"
        headingClassName="label info-card__tag"
      />
      <Sourcing item={role} label={role.name} />
    </article>
  );
}

function DepartmentCard({ department }: { department: Department }) {
  return (
    <article className="info-card" aria-labelledby={`${department.id}-title`}>
      <h3 id={`${department.id}-title`} className="info-card__title">
        {department.name}
      </h3>
      <Prose prose={department.responsibility} />
      <OwnedAssemblies
        department={department}
        heading="h4"
        className="owned-assemblies"
        headingClassName="label info-card__tag"
      />
      <Sourcing item={department} label={department.name} />
    </article>
  );
}

/**
 * The Locations, by Location ID, where the car is close enough to open the
 * Car Explorer. Each Series' Locations are its own (ADR-0003), so each is
 * listed by its full ID.
 */
const CAR_EXPLORER_ENTRIES: ReadonlySet<string> = new Set([
  "f1/cockpit",
  "f1/garage",
  "indycar/cockpit",
  "indycar/garage",
  "nascar-cup/cockpit",
  "nascar-cup/garage",
  "wec/cockpit",
  "wec/garage",
]);

function CarExplorerEntry({ location }: { location: Location }) {
  if (!CAR_EXPLORER_ENTRIES.has(location.id)) return null;

  return (
    <p className="location-panel__entry">
      <a
        className="button"
        href={pathFor({
          screen: "car-explorer",
          series: location.series,
          class: null,
        })}
      >
        Open the Car Explorer
      </a>
    </p>
  );
}

function DeepDiveCard({
  deepDive,
  completed,
  onEnter,
}: {
  deepDive: DeepDive;
  completed: boolean;
  onEnter: (id: string) => void;
}) {
  const titleId = `${deepDive.id}-title`;
  return (
    <article className="info-card deep-dive-card" aria-labelledby={titleId}>
      <p className="label info-card__tag">
        Deep Dive · {deepDive.sections.length} sections
        {completed ? (
          <span className="deep-dive-card__done"> · Completed</span>
        ) : null}
      </p>
      <h3 id={titleId} className="info-card__title">
        {deepDive.title}
      </h3>
      <Prose prose={deepDive.body} />
      <p className="deep-dive-card__entry">
        <button
          type="button"
          className="button"
          aria-label={`${completed ? "Read again" : "Start"}: ${deepDive.title}`}
          onClick={() => onEnter(deepDive.id)}
        >
          {completed ? "Read again" : "Start Deep Dive"}
        </button>
      </p>
    </article>
  );
}

/** The Deep Dives that branch off a Location, if any. */
function DeepDivesHere({
  locationId,
  completed,
  onEnter,
}: {
  locationId: string;
  completed: readonly string[];
  onEnter: (id: string) => void;
}) {
  const deepDives = catalogue.deepDivesAt(locationId);
  if (deepDives.length === 0) return null;

  return (
    <section aria-labelledby="deep-dives-here">
      <h2 id="deep-dives-here" className="label location-panel__heading">
        Deep Dives here
      </h2>
      {deepDives.map((deepDive) => (
        <DeepDiveCard
          key={deepDive.id}
          deepDive={deepDive}
          completed={completed.includes(deepDive.id)}
          onEnter={onEnter}
        />
      ))}
    </section>
  );
}

/**
 * A Location's description, the Deep Dives offered there, then the Roles
 * that work there and their Departments.
 */
export function LocationPanel({
  locationId,
  completedDeepDives,
  onEnterDeepDive,
}: {
  locationId: string;
  completedDeepDives: readonly string[];
  onEnterDeepDive: (id: string) => void;
}) {
  const location = catalogue.get("location", locationId);
  const roles = catalogue.rolesAt(locationId);
  const departments = [...new Set(roles.map((role) => role.department))]
    .map((id) => catalogue.get("department", id))
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="location-panel">
      <h1 className="location-panel__title">{location.name}</h1>
      <Prose prose={location.body} />
      <Sourcing item={location} label={location.name} />
      <CarExplorerEntry location={location} />
      <DeepDivesHere
        locationId={locationId}
        completed={completedDeepDives}
        onEnter={onEnterDeepDive}
      />

      {roles.length === 0 ? null : (
        <>
          <section aria-labelledby="roles-here">
            <h2 id="roles-here" className="label location-panel__heading">
              Roles here
            </h2>
            {roles.map((role) => (
              <RoleCard key={role.id} role={role} />
            ))}
          </section>

          <section aria-labelledby="departments-here">
            <h2 id="departments-here" className="label location-panel__heading">
              Their Departments
            </h2>
            {departments.map((department) => (
              <DepartmentCard key={department.id} department={department} />
            ))}
          </section>
        </>
      )}

      {location.id === ecosystemStageOf(location.series) ? (
        <Ecosystem series={location.series} />
      ) : null}
    </div>
  );
}

const ECOSYSTEM_GROUPS: readonly {
  readonly type: EcosystemType;
  /** The heading over one entity of this type, and over several. */
  readonly heading: readonly [one: string, several: string];
}[] = [
  {
    type: "sanctioning-body",
    heading: ["Sanctioning Body", "Sanctioning Bodies"],
  },
  { type: "manufacturer", heading: ["Manufacturers", "Manufacturers"] },
  { type: "supplier", heading: ["Suppliers", "Suppliers"] },
];

function EcosystemCard({ entity }: { entity: EcosystemEntity }) {
  return (
    <article
      id={entity.id}
      className="info-card"
      aria-labelledby={`${entity.id}-title`}
    >
      <h3 id={`${entity.id}-title`} className="info-card__title">
        {entity.name}
      </h3>
      <Prose prose={entity.summary} />
      <Sourcing item={entity} label={entity.name} />
    </article>
  );
}

/** The organisations outside the team, grouped as Sanctioning Bodies, Manufacturers and Suppliers. */
function Ecosystem({ series }: { series: string }) {
  const entities = catalogue.list("ecosystem", series);
  return (
    <>
      {ECOSYSTEM_GROUPS.map(({ type, heading }) => {
        const group = entities.filter((entity) => entity.type === type);
        if (group.length === 0) return null;
        return (
          <section key={type} aria-labelledby={`ecosystem-${type}`}>
            <h2
              id={`ecosystem-${type}`}
              className="label location-panel__heading"
            >
              {group.length === 1 ? heading[0] : heading[1]}
            </h2>
            {group.map((entity) => (
              <EcosystemCard key={entity.id} entity={entity} />
            ))}
          </section>
        );
      })}
    </>
  );
}
