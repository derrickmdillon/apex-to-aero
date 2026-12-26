import { createCatalogue, type Catalogue } from "../catalogue.ts";
import type { Prose, ProseInline } from "../model.ts";
import { CONTENT_DIR, readContentFiles } from "./files.ts";
import { parseContent } from "./parse.ts";
import { formatProblems } from "./vitePlugin.ts";

/** The real content files, parsed and checked, for the real-content tests. */
export const realContent = parseContent(readContentFiles(CONTENT_DIR));

/** The catalogue of the real content files; fails the test if they don't load. */
export function realCatalogue(): Catalogue {
  if (!realContent.ok) {
    throw new Error(
      `The content files don't load:\n${formatProblems(realContent.problems)}`
    );
  }
  return createCatalogue(realContent.content);
}

/** The text a Learner reads in some prose, with line breaks as spaces. */
export function plainText(prose: Prose): string {
  const inline = (nodes: readonly ProseInline[]): string =>
    nodes
      .map((node) =>
        node.type === "text" ? node.value : inline(node.children)
      )
      .join("");
  return prose
    .map((block) =>
      block.type === "paragraph"
        ? inline(block.children)
        : block.items.map(inline).join(" ")
    )
    .join(" ")
    .replace(/\s+/g, " ");
}
