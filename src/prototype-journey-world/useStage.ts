// PROTOTYPE: in-memory stage index, shared by the variants.
import { useState } from "react";
import { stages } from "./stages.ts";

export function useStage() {
  const [index, setIndex] = useState(0);
  const last = stages.length - 1;
  return {
    index,
    stage: stages[Math.min(index, last)] ?? stages[0],
    isFirst: index === 0,
    isLast: index === last,
    next: () => setIndex((i) => Math.min(i + 1, last)),
    back: () => setIndex((i) => Math.max(i - 1, 0)),
    goTo: setIndex,
  };
}
