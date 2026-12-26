import {
  createContext,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
  type Ref,
} from "react";
import { createPortal } from "react-dom";
import { catalogue, type Term } from "../catalogue/index.ts";
import { dictionaryHref } from "./places.ts";
import { Prose } from "./Prose.tsx";
import { VerifiedBadge } from "./Sourcing.tsx";

/** When true, Terms are highlighted but not interactive (inside a popover). */
const PlainTermsContext = createContext(false);

/**
 * Shows Terms in its children highlighted but not as buttons. Wrap prose
 * that sits inside a link or button, where a nested button isn't allowed.
 */
export function PlainTerms({ children }: { children: ReactNode }) {
  return <PlainTermsContext value={true}>{children}</PlainTermsContext>;
}

/** How long the pointer may be away before a hover popover closes. */
const HOVER_GRACE_MS = 150;
const GAP_PX = 8;
const EDGE_PX = 16;
/** The least height and width a popover is squeezed to beside its Term. */
const MIN_SIZE_PX = 240;

/** Where a popover sits on the page, and its height when it is shortened. */
interface Position {
  readonly top: number;
  readonly left: number;
  readonly maxHeight: number | undefined;
}

/** A popover's place in the window. */
interface Place {
  readonly top: number;
  readonly left: number;
  readonly height: number;
  /** Whether it lies over its Term, for want of room anywhere else. */
  readonly covers: boolean;
}

/** The popover's height with its whole definition showing. */
function naturalHeightOf(box: HTMLElement, definition: HTMLElement): number {
  const text = definition.firstElementChild?.clientHeight ?? 0;
  return box.offsetHeight - definition.offsetHeight + text;
}

/**
 * Where the popover `box` goes for its Term at `anchor`: whole below it, or
 * whole above it, or shortened on the roomier side. Where neither side leaves
 * a readable height, such as on a phone on its side, it goes to the left or
 * right of the Term, made narrower to fit. In a window too small even for
 * that, it covers the Term. Sets the box's width, which its height rests on.
 */
function placeBeside(
  anchor: DOMRect,
  box: HTMLElement,
  definition: HTMLElement
): Place & { readonly naturalHeight: number } {
  const { innerWidth, innerHeight } = window;
  box.style.width = "";
  const naturalHeight = naturalHeightOf(box, definition);
  const below = innerHeight - EDGE_PX - (anchor.bottom + GAP_PX);
  const above = anchor.top - GAP_PX - EDGE_PX;
  const isBelow =
    naturalHeight <= below || (naturalHeight > above && below >= above);
  const room = isBelow ? below : above;
  const lowest = (height: number) => innerHeight - EDGE_PX - height;
  const maxLeft = innerWidth - box.offsetWidth - EDGE_PX;
  const left = Math.max(EDGE_PX, Math.min(anchor.left, maxLeft));
  if (room >= Math.min(naturalHeight, MIN_SIZE_PX)) {
    const height = Math.min(naturalHeight, room);
    const top = isBelow ? anchor.bottom + GAP_PX : anchor.top - GAP_PX - height;
    return { top, left, height, covers: false, naturalHeight };
  }

  const toLeft = anchor.left - GAP_PX - EDGE_PX;
  const toRight = innerWidth - EDGE_PX - (anchor.right + GAP_PX);
  const side = Math.max(toLeft, toRight);
  const covers = side < MIN_SIZE_PX;
  if (!covers && side < box.offsetWidth) box.style.width = `${side}px`;
  const wanted = naturalHeightOf(box, definition);
  const height = Math.min(wanted, innerHeight - 2 * EDGE_PX);
  const besideLeft =
    toRight >= toLeft
      ? anchor.right + GAP_PX
      : anchor.left - GAP_PX - box.offsetWidth;
  return {
    top: Math.max(EDGE_PX, Math.min(anchor.top, lowest(height))),
    left: covers ? left : besideLeft,
    height,
    covers,
    naturalHeight: wanted,
  };
}

/**
 * Closes the Term popover that is open now, if any. Only one shows at a time:
 * moving the pointer from one Term to the next (or a page scrolling under a
 * still pointer) would otherwise leave the first open for its grace period.
 */
let closeOpenPopover: (() => void) | null = null;

/** Open by hovering (closes when the pointer leaves) or pinned by a click. */
type Openness = "closed" | "hover" | "pinned";

/**
 * A Term named in prose: highlighted, and showing its definition and a link
 * to its Dictionary entry on hover or click.
 */
export function TermLink({
  term,
  children,
}: {
  term: string;
  children: ReactNode;
}) {
  const plain = useContext(PlainTermsContext);
  const entry = catalogue.find("term", term);
  if (plain || entry === undefined) {
    return (
      <span className="term term--plain" data-term={term}>
        {children}
      </span>
    );
  }
  return <TermButton entry={entry}>{children}</TermButton>;
}

function TermButton({ entry, children }: { entry: Term; children: ReactNode }) {
  const [openness, setOpenness] = useState<Openness>("closed");
  const [position, setPosition] = useState<Position | null>(null);
  const scrolls = position?.maxHeight !== undefined;
  const trigger = useRef<HTMLButtonElement>(null);
  const popover = useRef<HTMLDivElement>(null);
  const definition = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const focusOnOpen = useRef(false);
  const id = useId();
  const open = openness !== "closed";

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(
      () => setOpenness((o) => (o === "hover" ? "closed" : o)),
      HOVER_GRACE_MS
    );
  };
  const close = (refocus: boolean) => {
    cancelClose();
    setOpenness("closed");
    if (refocus) trigger.current?.focus();
  };

  useEffect(() => cancelClose, []);

  useLayoutEffect(() => {
    if (!open) return undefined;
    const closeThis = () => {
      cancelClose();
      setOpenness("closed");
    };
    closeOpenPopover?.();
    closeOpenPopover = closeThis;
    return () => {
      if (closeOpenPopover === closeThis) closeOpenPopover = null;
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return undefined;
    const place = () => {
      const anchor = trigger.current?.getBoundingClientRect();
      const box = popover.current;
      const text = definition.current;
      if (anchor === undefined || box === null || text === null) return;
      const { top, left, height, covers, naturalHeight } = placeBeside(
        anchor,
        box,
        text
      );
      // Under a hovering pointer it would take the click meant for the Term.
      if (covers) setOpenness((o) => (o === "hover" ? "closed" : o));
      setPosition({
        top: top + window.scrollY,
        left: left + window.scrollX,
        // Set only when needed: rounding could otherwise add a scroll bar.
        maxHeight: height < naturalHeight ? height : undefined,
      });
    };
    const onScroll = ({ target }: Event) => {
      // Reading a long definition moves nothing but its own text.
      if (target instanceof Node && popover.current?.contains(target)) return;
      place();
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", onScroll, true);
      setPosition(null);
    };
  }, [open]);

  // After placing, which decides whether the definition scrolls. One that
  // does takes the focus, so the arrow keys scroll it from its start.
  useLayoutEffect(() => {
    if (position === null || !focusOnOpen.current) return;
    focusOnOpen.current = false;
    const target = scrolls
      ? definition.current
      : popover.current?.querySelector("a");
    target?.focus({ preventScroll: true });
  }, [openness, position, scrolls]);

  useEffect(() => {
    if (openness !== "pinned") return undefined;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (trigger.current?.contains(target)) return;
      if (popover.current?.contains(target)) return;
      close(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [openness]);

  const onClick = (event: MouseEvent) => {
    cancelClose();
    // A keyboard press arrives as a click with no pointer detail.
    focusOnOpen.current = event.detail === 0 && openness !== "pinned";
    setOpenness((o) => (o === "pinned" ? "closed" : "pinned"));
  };

  const onKeyDown = (event: { key: string }) => {
    if (event.key === "Escape" && open) close(true);
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="term"
        data-term={entry.id}
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-haspopup="dialog"
        onClick={onClick}
        onKeyDown={onKeyDown}
        onMouseEnter={() => {
          cancelClose();
          setOpenness((o) => (o === "closed" ? "hover" : o));
        }}
        onMouseLeave={closeSoon}
      >
        {children}
      </button>
      {open &&
        createPortal(
          <div
            ref={popover}
            id={id}
            role="dialog"
            aria-label={entry.name}
            className="term-popover"
            style={position ?? undefined}
            onMouseEnter={cancelClose}
            onMouseLeave={closeSoon}
            onKeyDown={onKeyDown}
            onBlur={(event) => {
              const next = event.relatedTarget;
              if (next instanceof Node && popover.current?.contains(next)) {
                return;
              }
              if (next !== null && next === trigger.current) return;
              if (openness === "pinned" && next !== null) close(false);
            }}
          >
            <TermCard entry={entry} definition={definition} scrolls={scrolls} />
          </div>,
          document.body
        )}
    </>
  );
}

/**
 * A Term's name, definition and Dictionary link. When the popover is too
 * short for the definition (`scrolls`), only the definition scrolls, and the
 * keyboard can reach it.
 */
function TermCard({
  entry,
  definition,
  scrolls,
}: {
  entry: Term;
  definition: Ref<HTMLDivElement>;
  scrolls: boolean;
}) {
  return (
    <>
      <span className="accent-rule term-popover__rule" aria-hidden="true" />
      <p className="term-popover__name">{entry.name}</p>
      {entry.alternativeNames.length > 0 && (
        <p className="term-popover__also">
          Also called {entry.alternativeNames.join(", ")}
        </p>
      )}
      <div
        ref={definition}
        className="term-popover__definition"
        role="group"
        aria-label={`Definition of ${entry.name}`}
        // -1 rather than none when it doesn't scroll: if the window grows
        // while the Learner reads, the focus stays, and Escape still works.
        tabIndex={scrolls ? 0 : -1}
      >
        <PlainTerms>
          <Prose prose={entry.definition} />
        </PlainTerms>
      </div>
      <div className="term-popover__foot">
        <a className="label text-link" href={dictionaryHref(entry.id)}>
          Open in the Dictionary
        </a>
        <VerifiedBadge verified={entry.verified} />
      </div>
    </>
  );
}
