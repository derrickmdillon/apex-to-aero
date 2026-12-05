import type { PhrasingContent, RootContent } from "mdast";
import { fromMarkdown } from "mdast-util-from-markdown";
import type { ProseBlock, ProseInline } from "../model.ts";

/** Where the parser reports what it finds. */
export interface ProseListener {
  /** Markdown the app has no way to show, such as a heading or a table. */
  unsupported(what: string): void;
  /** A Term named in the text, as written after `term:`; returns its ID. */
  term(ref: string): string;
}

const TERM_SCHEME = "term:";

/**
 * Parses Markdown into the catalogue's prose model. Supports paragraphs,
 * lists, bold, italics and links; `[text](term:id)` marks a Term.
 */
export function parseProse(
  markdown: string,
  listener: ProseListener
): ProseBlock[] {
  return fromMarkdown(markdown).children.flatMap((node) =>
    block(node, listener)
  );
}

function block(node: RootContent, listener: ProseListener): ProseBlock[] {
  if (node.type === "paragraph") {
    return [{ type: "paragraph", children: inlines(node.children, listener) }];
  }
  if (node.type === "list") {
    return [
      {
        type: "list",
        ordered: node.ordered === true,
        items: node.children.map((item) => {
          const [first, ...rest] = item.children;
          if (first?.type !== "paragraph" || rest.length > 0) {
            listener.unsupported("a list item that isn't one paragraph");
            return [];
          }
          return inlines(first.children, listener);
        }),
      },
    ];
  }
  listener.unsupported(node.type);
  return [];
}

function inlines(
  nodes: readonly PhrasingContent[],
  listener: ProseListener
): ProseInline[] {
  return nodes.flatMap((node) => inline(node, listener));
}

function inline(node: PhrasingContent, listener: ProseListener): ProseInline[] {
  switch (node.type) {
    case "text":
      return [{ type: "text", value: node.value }];
    case "break":
      return [{ type: "text", value: " " }];
    case "strong":
      return [{ type: "strong", children: inlines(node.children, listener) }];
    case "emphasis":
      return [{ type: "emphasis", children: inlines(node.children, listener) }];
    case "link":
      return [link(node.url, inlines(node.children, listener), listener)];
    case "inlineCode":
    case "image":
    case "imageReference":
    case "linkReference":
    case "footnoteReference":
    case "delete":
    case "html":
      listener.unsupported(node.type);
      return [];
  }
}

function link(
  url: string,
  children: ProseInline[],
  listener: ProseListener
): ProseInline {
  if (url.startsWith(TERM_SCHEME)) {
    const term = listener.term(url.slice(TERM_SCHEME.length));
    return { type: "term", term, children };
  }
  if (!/^https?:\/\//.test(url)) {
    listener.unsupported(`a link to "${url}" (use https:// or term:)`);
  }
  return { type: "link", href: url, children };
}
