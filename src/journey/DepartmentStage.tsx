import { catalogue, type Department } from "../catalogue/index.ts";
import { Prose } from "../content-ui/Prose.tsx";
import { Sourcing } from "../content-ui/Sourcing.tsx";
import { assemblyHref } from "../deepLinks.ts";
import { ComparableRoles } from "./ComparableRoles.tsx";

/**
 * The Assemblies a Department owns, each a link that opens the Car Explorer
 * with it selected. Nothing when the Department owns none.
 */
export function OwnedAssemblies({
  department,
  heading: Heading,
  className,
  headingClassName,
}: {
  department: Department;
  /** The heading's level where the list sits. */
  heading: "h2" | "h4";
  className: string;
  headingClassName: string;
}) {
  const assemblies = catalogue.assembliesOwnedBy(department.id);
  if (assemblies.length === 0) return null;

  const headingId = `${department.id}-assemblies`;
  return (
    <section className={className} aria-labelledby={headingId}>
      <Heading id={headingId} className={headingClassName}>
        Assemblies it owns
      </Heading>
      <ul className="owned-assemblies__list">
        {assemblies.map((assembly) => (
          <li key={assembly.id}>
            <a className="label text-link" href={assemblyHref(assembly)}>
              {assembly.name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RolesIn({ department }: { department: Department }) {
  const roles = catalogue.rolesIn(department.id);
  if (roles.length === 0) return null;

  return (
    <section className="overview__section" aria-labelledby="department-roles">
      <h2 id="department-roles" className="overview__title">
        Its Roles
      </h2>
      <ul>
        {roles.map((role) => (
          <li key={role.id}>
            <strong>{role.name}</strong>, at{" "}
            {role.locations
              .map((id) => catalogue.get("location", id).name)
              .join(", ")}
            <ComparableRoles
              role={role}
              heading="h3"
              headingClassName="label department-role__tag"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}

/**
 * A Department as a link from the Car Explorer opens it in the Journey: its
 * responsibility, its Roles and where they work, and the Assemblies it owns.
 * It sits beside the guided path and leaves the Learner's place in it alone.
 */
export function DepartmentStage({ department }: { department: Department }) {
  const series = catalogue.get("series", department.series);

  return (
    <main className="page overview">
      <header className="overview__header">
        <span className="accent-rule overview__marker" aria-hidden="true" />
        <p className="label overview__tag">
          {series.name} Journey · Department
        </p>
        <h1 className="display-lg">{department.name}</h1>
        <div className="lead">
          <Prose prose={department.responsibility} />
        </div>
        <Sourcing item={department} label={department.name} />
      </header>
      <RolesIn department={department} />
      <OwnedAssemblies
        department={department}
        heading="h2"
        className="overview__section"
        headingClassName="overview__title"
      />
      <footer className="journey-bar">
        <a className="button" href={`/journey/${department.series}`}>
          Continue the Journey
        </a>
      </footer>
    </main>
  );
}
