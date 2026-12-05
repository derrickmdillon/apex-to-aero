/** A top-level screen of the app. */
export type Screen = "landing" | "f1-journey" | "car-explorer";

/** The path that opens a screen. */
export function pathFor(screen: Screen): string {
  switch (screen) {
    case "landing":
      return "/";
    case "f1-journey":
      return "/journey/f1";
    case "car-explorer":
      return "/car-explorer";
  }
}

/** The screen a path opens; an unknown path opens the landing screen. */
export function screenFor(pathname: string): Screen {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === pathFor("f1-journey")) return "f1-journey";
  if (path === pathFor("car-explorer")) return "car-explorer";
  return "landing";
}
