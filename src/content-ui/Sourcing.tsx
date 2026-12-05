import type { Sourced } from "../catalogue/index.ts";

/** Whether a person has checked an item's sources: Verified or Unconfirmed. */
export function VerifiedBadge({ verified }: { verified: boolean }) {
  return (
    <span
      className={`badge label ${verified ? "badge--verified" : "badge--unconfirmed"}`}
    >
      {verified ? "Verified" : "Unconfirmed"}
    </span>
  );
}

/** An item's cited public sources and its Verified badge. */
export function Sourcing({ item, label }: { item: Sourced; label: string }) {
  return (
    <aside className="sourcing" aria-label={`Sources for ${label}`}>
      <VerifiedBadge verified={item.verified} />
      <ul className="sourcing__list">
        {item.sources.map((source) => (
          <li key={source.url + source.title}>
            <a href={source.url} target="_blank" rel="noreferrer">
              {source.title}
            </a>{" "}
            <span className="sourcing__publisher">({source.publisher})</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
