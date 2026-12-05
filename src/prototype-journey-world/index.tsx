// PROTOTYPE entry: Journey world variants on /journey/f1, dev server only.
import { useEffect, useState } from "react";
import "./prototype.css";
import * as A from "./VariantA.tsx";
import * as B from "./VariantB.tsx";
import * as C from "./VariantC.tsx";

const variants = {
  A: { name: A.name, View: A.VariantA },
  B: { name: B.name, View: B.VariantB },
  C: { name: C.name, View: C.VariantC },
};
type Key = keyof typeof variants;
const keys: Key[] = ["A", "B", "C"];

function read(): Key {
  const v = new URLSearchParams(window.location.search).get("variant");
  return keys.find((k) => k === v) ?? "A";
}

function Switcher({
  current,
  onChange,
}: {
  current: Key;
  onChange: (k: Key) => void;
}) {
  const step = (d: number) =>
    keys[(keys.indexOf(current) + d + keys.length) % keys.length] ?? "A";
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = document.activeElement;
      if (
        el instanceof HTMLInputElement ||
        el instanceof HTMLTextAreaElement ||
        (el instanceof HTMLElement && el.isContentEditable)
      )
        return;
      if (e.key === "ArrowLeft") onChange(step(-1));
      if (e.key === "ArrowRight") onChange(step(1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  return (
    <div className="pjw-switcher">
      <button aria-label="Previous variant" onClick={() => onChange(step(-1))}>
        ←
      </button>
      <span>
        {current} ({variants[current].name})
      </span>
      <button aria-label="Next variant" onClick={() => onChange(step(1))}>
        →
      </button>
    </div>
  );
}

export default function JourneyWorldPrototype() {
  const [current, setCurrent] = useState(read);
  const change = (k: Key) => {
    const url = new URL(window.location.href);
    url.searchParams.set("variant", k);
    window.history.replaceState(null, "", url);
    setCurrent(k);
  };
  const { View } = variants[current];
  return (
    <>
      <View key={current} />
      <Switcher current={current} onChange={change} />
    </>
  );
}
