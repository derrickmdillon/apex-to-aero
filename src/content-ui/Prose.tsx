import type { Prose as ProseModel, ProseInline } from "../catalogue/index.ts";
import { TermLink } from "./TermLink.tsx";

function Inlines({ inlines }: { inlines: readonly ProseInline[] }) {
  return inlines.map((inline, i) => <Inline key={i} inline={inline} />);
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
