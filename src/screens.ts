const screens = {
  landing: { path: "/", title: "Apex to Aero" },
  "f1-journey": { path: "/journey/f1", title: "F1 Journey" },
  "car-explorer": { path: "/car-explorer", title: "Car Explorer" },
  dictionary: { path: "/dictionary", title: "Dictionary" },
} as const satisfies Record<string, { path: string; title: string }>;

/** A top-level screen of the app. */
export type Screen = keyof typeof screens;

/** The path that opens a screen. */
export function pathFor(screen: Screen): string {
  return screens[screen].path;
}

/** The title a Learner sees for a screen. */
export function titleOf(screen: Screen): string {
  return screens[screen].title;
}

function isScreen(key: string): key is Screen {
  return key in screens;
}

/** The screen a path opens; an unknown path opens the landing screen. */
export function screenFor(pathname: string): Screen {
  const path = pathname.replace(/\/+$/, "") || "/";
  const match = Object.entries(screens).find(([, s]) => s.path === path);
  return match && isScreen(match[0]) ? match[0] : "landing";
}
