// PROTOTYPE: fixed camera views, chosen with ?view= for screenshots.

/** A camera position and the point it looks at. */
export interface View {
  position: [number, number, number];
  target: [number, number, number];
}

/** Named views; "orbit" is the default auto-rotating one. */
export const views = {
  orbit: { position: [5.6, 1.9, 5.2], target: [0, 0.38, 0] },
  front34: { position: [5.4, 1.55, 4.3], target: [0.1, 0.36, 0] },
  side: { position: [0.1, 0.62, 8.6], target: [0.05, 0.42, 0] },
  rear34: { position: [-5.4, 1.85, -4.4], target: [-0.2, 0.4, 0] },
  wheel: { position: [3.05, 0.78, 2.3], target: [1.72, 0.34, 0.6] },
} satisfies Record<string, View>;

/** A view name. */
export type ViewKey = keyof typeof views;

const viewKeys: ViewKey[] = ["orbit", "front34", "side", "rear34", "wheel"];

/** The view named in the URL, or null for the default orbit. */
export function viewFromUrl(search: string): ViewKey | null {
  const v = new URLSearchParams(search).get("view");
  return viewKeys.find((k) => k === v) ?? null;
}
