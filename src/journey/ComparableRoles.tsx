import { catalogue, type Role } from "../catalogue/index.ts";
import { departmentHref } from "../deepLinks.ts";
import { LinkListSection } from "./LinkListSection.tsx";

/**
 * "Comparable to" links from a Role to Roles in other Series, each opening
 * that Series' Journey at the Role's Department. Nothing when the Role has
 * no fair comparison.
 */
export function ComparableRoles({
  role,
  heading,
  headingClassName,
}: {
  role: Role;
  /** The heading's level where the list sits. */
  heading: "h3" | "h4";
  headingClassName: string;
}) {
  return (
    <LinkListSection
      id={`${role.id}-comparable`}
      title="Comparable to"
      heading={heading}
      className="comparable-roles"
      headingClassName={headingClassName}
      links={catalogue.comparableRoles(role.id).map((other) => ({
        key: other.id,
        label: `${other.name}, ${catalogue.get("series", other.series).name}`,
        href: departmentHref(catalogue.get("department", other.department)),
      }))}
    />
  );
}
