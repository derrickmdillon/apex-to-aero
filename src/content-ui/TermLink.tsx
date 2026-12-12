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
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const trigger = useRef<HTMLButtonElement>(null);
  const popover = useRef<HTMLDivElement>(null);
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
      const width = popover.current?.offsetWidth ?? 0;
      const height = popover.current?.offsetHeight ?? 0;
      if (anchor === undefined) return;
      const maxLeft = window.innerWidth - width - EDGE_PX;
      // Open above the Term when there's no room below it but there is above.
      // Below the fold, the Learner would scroll to reach the popover, which
      // moves the Term out from under the pointer and closes it.
      const fitsBelow =
        anchor.bottom + GAP_PX + height <= window.innerHeight - EDGE_PX;
      const fitsAbove = anchor.top - GAP_PX - height >= EDGE_PX;
      const top =
        !fitsBelow && fitsAbove
          ? anchor.top - GAP_PX - height
          : anchor.bottom + GAP_PX;
      setPosition({
        top: top + window.scrollY,
        left:
          Math.max(EDGE_PX, Math.min(anchor.left, maxLeft)) + window.scrollX,
      });
    };
    place();
    if (focusOnOpen.current) {
      focusOnOpen.current = false;
      popover.current?.querySelector("a")?.focus();
    }
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open]);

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
            style={position}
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
            <TermCard entry={entry} />
          </div>,
          document.body
        )}
    </>
  );
}

function TermCard({ entry }: { entry: Term }) {
  return (
    <>
      <span className="accent-rule term-popover__rule" aria-hidden="true" />
      <p className="term-popover__name">{entry.name}</p>
      {entry.alternativeNames.length > 0 && (
        <p className="term-popover__also">
          Also called {entry.alternativeNames.join(", ")}
        </p>
      )}
      <PlainTerms>
        <Prose prose={entry.definition} />
      </PlainTerms>
      <div className="term-popover__foot">
        <a className="label text-link" href={dictionaryHref(entry.id)}>
          Open in the Dictionary
        </a>
        <VerifiedBadge verified={entry.verified} />
      </div>
    </>
  );
}
