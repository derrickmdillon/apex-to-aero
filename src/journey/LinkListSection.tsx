/** One link in a `LinkListSection`. */
export interface ListedLink {
  readonly key: string;
  readonly label: string;
  /** Where the link goes; a link with nowhere to go renders without one. */
  readonly href: string | undefined;
}

/**
 * A headed section listing links to other content, such as the Assemblies a
 * Department owns or a Role's comparable Roles. Nothing when there are none.
 */
export function LinkListSection({
  id,
  title,
  heading: Heading,
  className,
  headingClassName,
  links,
}: {
  /** The heading's ID, which names the section. */
  id: string;
  title: string;
  /** The heading's level where the section sits. */
  heading: "h2" | "h3" | "h4";
  className: string;
  headingClassName: string;
  links: readonly ListedLink[];
}) {
  if (links.length === 0) return null;

  return (
    <section className={className} aria-labelledby={id}>
      <Heading id={id} className={headingClassName}>
        {title}
      </Heading>
      <ul className="link-list">
        {links.map((link) => (
          <li key={link.key}>
            <a className="label text-link" href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
