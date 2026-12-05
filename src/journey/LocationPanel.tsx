import {
  catalogue,
  type Department,
  type EcosystemEntity,
  type EcosystemType,
  type Location,
  type Role,
} from "../catalogue/index.ts";
import { Prose } from "../content-ui/Prose.tsx";
import { Sourcing } from "../content-ui/Sourcing.tsx";
import { pathFor } from "../screens.ts";
import { OwnedAssemblies } from "./DepartmentStage.tsx";
import { localName } from "./diorama/board.ts";

function RoleCard({ role }: { role: Role }) {
  const department = catalogue.get("department", role.department);
  return (
    <article className="info-card" aria-labelledby={`${role.id}-title`}>
      <p className="label info-card__tag">{department.name}</p>
      <h3 id={`${role.id}-title`} className="info-card__title">
        {role.name}
      </h3>
      <Prose prose={role.summary} />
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

/** Locations, by name within their Series, where the car is close enough to open the Car Explorer. */
const CAR_EXPLORER_ENTRIES: ReadonlySet<string> = new Set([
  "cockpit",
  "garage",
]);

function CarExplorerEntry({ location }: { location: Location }) {
  if (!CAR_EXPLORER_ENTRIES.has(localName(location.id))) return null;

  return (
    <p className="location-panel__entry">
      <a className="button" href={pathFor("car-explorer")}>
        Open the Car Explorer
      </a>
    </p>
  );
}

/** A Location's description, then the Roles that work there and their Departments. */
export function LocationPanel({ locationId }: { locationId: string }) {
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

      {localName(location.id) === "ecosystem" ? (
        <Ecosystem series={location.series} />
      ) : null}
    </div>
  );
}

const ECOSYSTEM_GROUPS: readonly {
  readonly type: EcosystemType;
  readonly heading: string;
}[] = [
  { type: "sanctioning-body", heading: "Sanctioning Body" },
  { type: "manufacturer", heading: "Manufacturers" },
  { type: "supplier", heading: "Suppliers" },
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

/** The organisations outside the team, grouped as Sanctioning Body, Manufacturers and Suppliers. */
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
              {heading}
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
