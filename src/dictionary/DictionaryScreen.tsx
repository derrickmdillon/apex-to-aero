import { useEffect, useState } from "react";
import { catalogue, type Series, type Term } from "../catalogue/index.ts";
import { placeOf, type Place } from "../content-ui/places.ts";
import { Prose } from "../content-ui/Prose.tsx";
import { Sourcing } from "../content-ui/Sourcing.tsx";
import { searchTerms } from "./search.ts";

function PlaceLink({ place }: { place: Place }) {
  return (
    <li>
      <span className="dictionary__kind">{place.kind}</span>{" "}
      {place.href === null ? place.name : <a href={place.href}>{place.name}</a>}
    </li>
  );
}

function Entry({ term }: { term: Term }) {
  const refs = catalogue.whereTaught(term.id);
  const taught = refs.filter((ref) => ref.kind !== "term").map(placeOf);
  const related = refs.filter((ref) => ref.kind === "term").map(placeOf);
  const headingId = `${term.id}-name`;

  return (
    <article
      id={term.id}
      className="dictionary__entry"
      aria-labelledby={headingId}
    >
      <h3 id={headingId} className="dictionary__name">
        {term.name}
      </h3>
      {term.alternativeNames.length > 0 && (
        <p className="dictionary__also">
          <span className="label dictionary__kind">Also called</span>{" "}
          {term.alternativeNames.join(", ")}
        </p>
      )}
      <Prose prose={term.definition} />
      <h4 className="label dictionary__subhead">Where it’s taught</h4>
      {taught.length === 0 ? (
        <p className="dictionary__none">Not taught in a lesson yet.</p>
      ) : (
        <ul className="dictionary__places">
          {taught.map((place) => (
            <PlaceLink key={`${place.kind}:${place.name}`} place={place} />
          ))}
        </ul>
      )}
      {related.length > 0 && (
        <>
          <h4 className="label dictionary__subhead">Named in</h4>
          <ul className="dictionary__places">
            {related.map((place) => (
              <PlaceLink key={place.name} place={place} />
            ))}
          </ul>
        </>
      )}
      <Sourcing item={term} label={term.name} />
    </article>
  );
}

function SeriesTerms({ series, query }: { series: Series; query: string }) {
  const terms = searchTerms(catalogue.list("term", series.id), query);
  const headingId = `${series.id}-terms`;
  return (
    <section className="dictionary__series" aria-labelledby={headingId}>
      <h2 id={headingId} className="label dictionary__series-name">
        {series.name}
      </h2>
      <p className="dictionary__count" role="status">
        {terms.length === 1 ? "1 Term" : `${terms.length} Terms`}
      </p>
      {terms.map((term) => (
        <Entry key={term.id} term={term} />
      ))}
    </section>
  );
}

/** Brings the entry named in the URL's fragment into view once it exists. */
function useScrollToFragment() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id !== "") document.getElementById(id)?.scrollIntoView();
  }, []);
}

/** The Dictionary: every Term, searchable by name, alternative name or definition. */
export function DictionaryScreen() {
  const [query, setQuery] = useState("");
  useScrollToFragment();

  return (
    <main className="page dictionary">
      <header className="dictionary__header">
        <span className="accent-rule dictionary__marker" aria-hidden="true" />
        <h1 className="display-lg">Dictionary</h1>
        <p className="lead">
          Every Term the lessons use, with the other names people call it and
          where it’s taught.
        </p>
        <label className="dictionary__search">
          <span className="label">Search the Dictionary</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="A word you heard, such as budget cap"
          />
        </label>
      </header>
      {catalogue.allSeries().map((series) => (
        <SeriesTerms key={series.id} series={series} query={query} />
      ))}
    </main>
  );
}
