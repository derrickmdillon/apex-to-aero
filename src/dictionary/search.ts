import type { Prose, ProseInline, Term } from "../catalogue/index.ts";

/** Lowercase words only, so "Constructors' Championship" matches "constructors championship". */
function normalise(text: string): string {
  return text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

function inlineText(inlines: readonly ProseInline[]): string {
  return inlines
    .map((inline) =>
      inline.type === "text" ? inline.value : inlineText(inline.children)
    )
    .join("");
}

function proseText(prose: Prose): string {
  return prose
    .map((block) =>
      block.type === "paragraph"
        ? inlineText(block.children)
        : block.items.map(inlineText).join(" ")
    )
    .join(" ");
}

/** How well a Term matches: 0 by name start, 1 within a name, 2 in its definition. */
function rank(term: Term, query: string): number | null {
  const names = [term.name, ...term.alternativeNames].map(normalise);
  if (names.some((name) => name.startsWith(query))) return 0;
  if (names.some((name) => name.includes(query))) return 1;
  if (normalise(proseText(term.definition)).includes(query)) return 2;
  return null;
}

/**
 * The Terms a Dictionary search finds, matching names and alternative names
 * first, then definitions. Ignores case and punctuation; an empty search
 * lists every Term in its original order.
 */
export function searchTerms(
  terms: readonly Term[],
  query: string
): readonly Term[] {
  const wanted = normalise(query);
  if (wanted === "") return terms;
  return terms
    .map((term) => ({ term, rank: rank(term, wanted) }))
    .filter((hit): hit is { term: Term; rank: number } => hit.rank !== null)
    .sort((a, b) => a.rank - b.rank)
    .map((hit) => hit.term);
}
