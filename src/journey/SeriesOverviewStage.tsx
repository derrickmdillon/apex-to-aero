import type { ReactNode } from "react";
import { catalogue, type SeriesId } from "../catalogue/index.ts";
import { Prose } from "../content-ui/Prose.tsx";
import { Sourcing } from "../content-ui/Sourcing.tsx";

/** The first stage of a Series' Journey: its Series Overview, then `children` (the Journey controls). */
export function SeriesOverviewStage({
  series,
  children,
}: {
  series: SeriesId;
  children: ReactNode;
}) {
  const { name, regulationEra } = catalogue.get("series", series);
  const overview = catalogue.overview(series);

  return (
    <main className="page overview">
      <header className="overview__header">
        <span className="accent-rule overview__marker" aria-hidden="true" />
        <p className="label overview__tag">
          {name} Journey · Stage 1 · Series Overview
        </p>
        <h1 className="display-lg">{overview.title}</h1>
        <p className="label era">{regulationEra} Regulation Era</p>
        <div className="lead">
          <Prose prose={overview.body} />
        </div>
        <Sourcing item={overview} label="the Series Overview" />
      </header>
      {overview.sections.map((section) => (
        <section
          key={section.id}
          className="overview__section"
          aria-labelledby={section.id}
        >
          <h2 id={section.id} className="overview__title">
            {section.title}
          </h2>
          <Prose prose={section.body} />
          <Sourcing item={section} label={section.title} />
        </section>
      ))}
      {children}
    </main>
  );
}
