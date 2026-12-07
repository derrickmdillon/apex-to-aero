import type {
  Assembly,
  Component,
  ContentSet,
  Prose,
  ProseBlock,
  ProseInline,
  Term,
} from "../model.ts";

/** Finds the Terms named in plain text and marks them as `term` nodes. */
interface Highlighter {
  /** Marks Terms in prose; `self` is a Term whose own name is left alone. */
  prose(prose: Prose, self?: string): Prose;
}

/** The names a Term goes by, as people write them in prose. */
export function namesOf(term: Term): readonly string[] {
  return [term.name, ...term.alternativeNames];
}

/** A name as compared for clashes and matching: case and spacing ignored. */
export function normaliseName(name: string): string {
  return name.toLowerCase().replace(/\s+/g, " ").replace(/’/g, "'").trim();
}

/** A regex fragment matching `name` however it is wrapped or capitalised. */
function namePattern(name: string): string {
  return name
    .trim()
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    .replace(/['’]/g, "['’]")
    .replace(/\s+/g, "\\s+");
}

function highlighter(terms: readonly Term[]): Highlighter {
  const names = terms
    .flatMap((term) => namesOf(term).map((name) => ({ name, id: term.id })))
    .sort((a, b) => b.name.length - a.name.length);
  if (names.length === 0) return { prose: (prose) => prose };

  // One capturing group per name, longest first, so "Sprint Qualifying"
  // wins over "Sprint". A trailing "s" or "es" covers plurals.
  const groups = names.map(({ name }) => `(${namePattern(name)}(?:e?s)?)`);
  const source = `(?<![\\p{L}\\p{N}])(?:${groups.join("|")})(?![\\p{L}\\p{N}])`;

  function text(value: string, self: string | undefined): ProseInline[] {
    const out: ProseInline[] = [];
    let last = 0;
    for (const match of value.matchAll(new RegExp(source, "giu"))) {
      const index = match.slice(1).findIndex((group) => group !== undefined);
      const id = names[index]?.id;
      if (id === undefined || id === self) continue;
      if (match.index > last) {
        out.push({ type: "text", value: value.slice(last, match.index) });
      }
      out.push({
        type: "term",
        term: id,
        children: [{ type: "text", value: match[0] }],
      });
      last = match.index + match[0].length;
    }
    if (last < value.length)
      out.push({ type: "text", value: value.slice(last) });
    return out;
  }

  function inlines(
    nodes: readonly ProseInline[],
    self: string | undefined
  ): ProseInline[] {
    return nodes.flatMap((node): ProseInline[] => {
      switch (node.type) {
        case "text":
          return text(node.value, self);
        case "strong":
        case "emphasis":
          return [{ ...node, children: inlines(node.children, self) }];
        case "link":
        case "term":
          return [node];
      }
    });
  }

  function block(node: ProseBlock, self: string | undefined): ProseBlock {
    switch (node.type) {
      case "paragraph":
        return { ...node, children: inlines(node.children, self) };
      case "list":
        return { ...node, items: node.items.map((i) => inlines(i, self)) };
    }
  }

  return { prose: (prose, self) => prose.map((b) => block(b, self)) };
}

/**
 * Marks every Term named in the content's prose, by its name or an
 * alternative name, so Terms are highlighted without manual markup. Matching
 * ignores case, allows a plural, and stays within one Series. Text a writer
 * already marked, and text inside a web link, is left as it is.
 */
export function highlightTerms(content: ContentSet): ContentSet {
  const bySeries = new Map<string, Highlighter>();
  for (const series of content.series) {
    bySeries.set(
      series.id,
      highlighter(content.terms.filter((t) => t.series === series.id))
    );
  }
  const none: Highlighter = { prose: (prose) => prose };
  const mark = (series: string) => bySeries.get(series) ?? none;

  const component = (c: Component): Component => ({
    ...c,
    summary: mark(c.series).prose(c.summary),
    lifing:
      c.lifing === null
        ? null
        : { ...c.lifing, summary: mark(c.series).prose(c.lifing.summary) },
  });
  const assembly = (a: Assembly): Assembly => ({
    ...a,
    summary: mark(a.series).prose(a.summary),
    components: a.components.map(component),
  });

  return {
    series: content.series,
    overviews: content.overviews.map((o) => ({
      ...o,
      body: mark(o.series).prose(o.body),
      sections: o.sections.map((s) => ({
        ...s,
        body: mark(s.series).prose(s.body),
      })),
    })),
    locations: content.locations.map((l) => ({
      ...l,
      body: mark(l.series).prose(l.body),
    })),
    boards: content.boards,
    departments: content.departments.map((d) => ({
      ...d,
      responsibility: mark(d.series).prose(d.responsibility),
    })),
    roles: content.roles.map((r) => ({
      ...r,
      summary: mark(r.series).prose(r.summary),
    })),
    assemblies: content.assemblies.map(assembly),
    deepDives: content.deepDives.map((d) => ({
      ...d,
      body: mark(d.series).prose(d.body),
      sections: d.sections.map((s) => ({
        ...s,
        body: mark(d.series).prose(s.body),
      })),
    })),
    terms: content.terms.map((t) => ({
      ...t,
      definition: mark(t.series).prose(t.definition, t.id),
    })),
    ecosystem: content.ecosystem.map((e) => ({
      ...e,
      summary: mark(e.series).prose(e.summary),
    })),
  };
}
