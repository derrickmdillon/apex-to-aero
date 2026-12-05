import { catalogue, type Department, type Role } from "../catalogue/index.ts";
import { Prose } from "../content-ui/Prose.tsx";
import { Sourcing } from "../content-ui/Sourcing.tsx";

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
      <Sourcing item={department} label={department.name} />
    </article>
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
    </div>
  );
}
