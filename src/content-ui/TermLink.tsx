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
/** The least height a popover is squeezed to before it covers its Term. */
const MIN_HEIGHT_PX = 240;

/** Where a popover sits on the page, and its height when it is shortened. */
interface Position {
  readonly top: number;
  readonly left: number;
  readonly maxHeight: number | undefined;
}

/**
 * The top (in the window) and height for a popover that wants
 * `naturalHeight`: whole below its Term, or whole above it, or shortened on
 * the roomier side. Where neither side leaves a readable height, such as a
 * phone on its side, it covers the Term instead.
 */
function popoverPlace(
  anchor: { readonly top: number; readonly bottom: number },
  naturalHeight: number,
  windowHeight: number
): { top: number; height: number } {
  const below = windowHeight - EDGE_PX - (anchor.bottom + GAP_PX);
  const above = anchor.top - GAP_PX - EDGE_PX;
  const room =
    naturalHeight <= below || (naturalHeight > above && below >= above)
      ? below
      : above;
  if (room < Math.min(naturalHeight, MIN_HEIGHT_PX)) {
    const height = Math.min(naturalHeight, windowHeight - 2 * EDGE_PX);
    const lowest = windowHeight - EDGE_PX - height;
    return {
      top: Math.max(EDGE_PX, Math.min(anchor.bottom + GAP_PX, lowest)),
      height,
    };
  }
  const height = Math.min(naturalHeight, room);
  const top =
    room === below ? anchor.bottom + GAP_PX : anchor.top - GAP_PX - height;
  return { top, height };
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
      const naturalHeight =
        box.offsetHeight - text.clientHeight + text.scrollHeight;
      const { top, height } = popoverPlace(
        anchor,
        naturalHeight,
        window.innerHeight
      );
      const maxLeft = window.innerWidth - box.offsetWidth - EDGE_PX;
      setPosition({
        top: top + window.scrollY,
        left:
          Math.max(EDGE_PX, Math.min(anchor.left, maxLeft)) + window.scrollX,
        // Set only when needed: rounding could otherwise add a scroll bar.
        maxHeight: height < naturalHeight ? height : undefined,
      });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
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
        {...(scrolls && {
          role: "group",
          "aria-label": `Definition of ${entry.name}`,
          tabIndex: 0,
        })}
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
