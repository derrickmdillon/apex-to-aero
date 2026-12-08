import { catalogue, type Role } from "../catalogue/index.ts";
import { departmentHref } from "../deepLinks.ts";

/**
 * "Comparable to" links from a Role to Roles in other Series, each opening
 * that Series' Journey at the Role's Department. Nothing when the Role has
 * no fair comparison.
 */
export function ComparableRoles({
  role,
  heading: Heading,
  headingClassName,
}: {
  role: Role;
  /** The heading's level where the list sits. */
  heading: "h3" | "h4";
  headingClassName: string;
}) {
  const comparable = catalogue.comparableRoles(role.id);
  if (comparable.length === 0) return null;

  const headingId = `${role.id}-comparable`;
  return (
    <section className="comparable-roles" aria-labelledby={headingId}>
      <Heading id={headingId} className={headingClassName}>
        Comparable to
      </Heading>
      <ul className="comparable-roles__list">
        {comparable.map((other) => (
          <li key={other.id}>
            <a
              className="label text-link"
              href={departmentHref(
                catalogue.get("department", other.department)
              )}
            >
              {other.name}, {catalogue.get("series", other.series).name}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
