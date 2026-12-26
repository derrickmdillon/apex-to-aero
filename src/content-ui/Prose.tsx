import type { Prose as ProseModel, ProseInline } from "../catalogue/index.ts";
import { TermLink } from "./TermLink.tsx";

/** Closing punctuation, or a possessive 's, straight after a Term. */
const AFTER_TERM = /^(?:['’]s(?![\p{L}\p{N}])|[^\s\p{L}\p{N}])+/u;
/** An opening bracket or quotation mark straight before a Term. */
const BEFORE_TERM = /(?<![^\s])["'\p{Ps}\p{Pi}]+$/u;

function startsWithTerm(inline: ProseInline | undefined): boolean {
  if (inline === undefined || inline.type === "text") return false;
  return inline.type === "term" || startsWithTerm(inline.children[0]);
}

function endsWithTerm(inline: ProseInline | undefined): boolean {
  if (inline === undefined || inline.type === "text") return false;
  return inline.type === "term" || endsWithTerm(inline.children.at(-1));
}

/**
 * The text at `index`, split into the punctuation that belongs with the Term
 * before it, the text itself, and the punctuation for the Term after it.
 */
function splitText(
  inlines: readonly ProseInline[],
  index: number
): { before: string; text: string; after: string } {
  const inline = inlines[index];
  if (inline?.type !== "text") return { before: "", text: "", after: "" };
  const before = endsWithTerm(inlines[index - 1])
    ? (AFTER_TERM.exec(inline.value)?.[0] ?? "")
    : "";
  const rest = inline.value.slice(before.length);
  const after = startsWithTerm(inlines[index + 1])
    ? (BEFORE_TERM.exec(rest)?.[0] ?? "")
    : "";
  return { before, text: rest.slice(0, rest.length - after.length), after };
}

/** Inline prose, keeping the punctuation beside each Term on its line. */
function Inlines({ inlines }: { inlines: readonly ProseInline[] }) {
  return inlines.map((inline, i) => {
    if (inline.type === "text") return splitText(inlines, i).text;
    const opening = startsWithTerm(inline)
      ? splitText(inlines, i - 1).after
      : "";
    const closing = endsWithTerm(inline)
      ? splitText(inlines, i + 1).before
      : "";
    if (opening === "" && closing === "") {
      return <Inline key={i} inline={inline} />;
    }
    return (
      <span key={i} className="term-line">
        {opening}
        <Inline inline={inline} />
        {closing}
      </span>
    );
  });
}

function Inline({ inline }: { inline: ProseInline }) {
  switch (inline.type) {
    case "text":
      return inline.value;
    case "strong":
      return (
        <strong>
          <Inlines inlines={inline.children} />
        </strong>
      );
    case "emphasis":
      return (
        <em>
          <Inlines inlines={inline.children} />
        </em>
      );
    case "link":
      return (
        <a href={inline.href} target="_blank" rel="noreferrer">
          <Inlines inlines={inline.children} />
        </a>
      );
    case "term":
      return (
        <TermLink term={inline.term}>
          <Inlines inlines={inline.children} />
        </TermLink>
      );
  }
}

/**
 * Learner-facing text from the Content Catalogue. Terms in it are
 * highlighted and show their definition on hover or click (see `TermLink`).
 */
export function Prose({ prose }: { prose: ProseModel }) {
  return (
    <div className="prose">
      {prose.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={i}>
                <Inlines inlines={block.children} />
              </p>
            );
          case "list": {
            const items = block.items.map((item, j) => (
              <li key={j}>
                <Inlines inlines={item} />
              </li>
            ));
            return block.ordered ? (
              <ol key={i}>{items}</ol>
            ) : (
              <ul key={i}>{items}</ul>
            );
          }
        }
      })}
    </div>
  );
}
