---
version: 0.1
name: apex-to-aero
description: A dark, engineered interface. Black canvas, white uppercase display type over light body type, sharp rectangles, and the 3D scene doing the visual work. The only decoration is a thin rule in a single accent colour, used sparingly.

colors:
  canvas: "#000000"
  surface-soft: "#0d0d0d"
  surface-card: "#1a1a1a"
  surface-elevated: "#262626"
  carbon: "#2b2b2b"
  ink: "#ffffff"
  body-strong: "#e6e6e6"
  body: "#bbbbbb"
  muted: "#8c8c8c"
  hairline: "#3c3c3c"
  hairline-faint: "#262626"
  accent: "#d4ff3a"
  focus: "{colors.accent}"
  warning: "#f4b400"
  success: "#0fa336"

scene:
  background: "{colors.canvas}"
  bodywork: "#d9d9d9"
  carbon: "{colors.carbon}"
  tyre: "{colors.surface-card}"
  accent: "{colors.accent}"
  key-light: "#ffffff"
  rim-light: "#9fb4ff"
  board: "#1f1f1f"
  structure: "#3a3a3a"
  structure-light: "#6b6b6b"
  screen: "#9fb4ff"

typography:
  family: "Inter Variable (self-hosted via @fontsource-variable/inter), system sans fallback"
  display-xl:
    {
      size: "clamp(48px, 7vw, 80px)",
      weight: 700,
      lineHeight: 1,
      tracking: -0.5px,
      case: upper,
    }
  display-lg:
    {
      size: "clamp(40px, 5vw, 56px)",
      phone: 32px,
      weight: 700,
      lineHeight: 1.05,
      tracking: -0.5px,
      case: upper,
    }
  display-md: { size: 40px, weight: 700, lineHeight: 1.1 }
  display-sm: { size: 32px, weight: 700, lineHeight: 1.15 }
  title-lg: { size: 24px, weight: 700, lineHeight: 1.3 }
  title-md: { size: 20px, weight: 300, lineHeight: 1.4 }
  title-sm: { size: 18px, weight: 400, lineHeight: 1.4 }
  label:
    { size: 14px, weight: 700, lineHeight: 1.3, tracking: 1.5px, case: upper }
  body-md: { size: 16px, weight: 300, lineHeight: 1.5 }
  body-sm: { size: 14px, weight: 300, lineHeight: 1.5 }
  caption: { size: 12px, weight: 400, lineHeight: 1.4, tracking: 0.5px }

rounded:
  none: 0
  full: 9999px

spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 40px
  xxl: 64px
  section: 96px

sizes:
  nav-height: 64px
  control-height: 48px
  tap-min: 44px
  rule-height: 2px
  focus-width: 2px
  stage-height: "max(70vh, 420px)"
  stage-height-narrow: 50vh
  stage-height-pinned: 40vh
  measure-lead: 40ch
  content-max: 1440px
---

# Apex to Aero design system

The tokens above are the source of truth. `src/tokens.css` mirrors them as CSS
custom properties (line heights 1, 1.05, 1.3, 1.4 and 1.5 become
`--leading-*` tokens) and `src/scenePalette.ts` mirrors the `scene` colours. Change a value here first, then in the mirror.

## Principles

- **The scene is the hero.** The 3D stage fills its band edge to edge, like a
  photograph. Interface chrome stays small, white and quiet around it.
- **Engineered, not loud.** Heavy uppercase display type (700) against light
  body type (300). The weight contrast is the signature; don't blur it with
  medium weights.
- **Sharp rectangles.** Radius is 0 for buttons, cards, inputs and panels.
  `rounded.full` is only for circular icon buttons.
- **Brand-neutral.** No team, manufacturer, series or sponsor colours, logos
  or typefaces anywhere in the interface or the scenes, and no colour schemes
  that belong to a series' broadcast graphics. Series and teams are subjects
  the app teaches, not brands it wears.

## Colour

- **Canvas** is true black and is the floor of every screen, including 3D
  scene backgrounds. Depth comes from `surface-card` and `surface-elevated`
  over it, never from shadows or gradients.
- **Text:** `ink` for headings and primary text, `body` for running text,
  `body-strong` for lead paragraphs, `muted` for tags, captions and secondary
  metadata. Keep text at WCAG AA (4.5:1) or better: `muted` on `surface-card`
  is about 5.2:1, so don't use a darker grey for text.
- **Hairlines** (1px `hairline`, or `hairline-faint` where a line should
  barely show) separate sections and outline cards when a
  surface change isn't enough.
- **Accent** is a single electric lime, picked to avoid any team or series
  primary colour. It is one token, so it is cheap to change. It appears as a 2px accent rule (under the
  wordmark, at the top of a major panel, on a Journey stage marker), as the
  focus outline, and on at most one highlighted part in a 3D scene. Never as
  a button fill, a background or a text colour.
- **Focus** uses `accent` as a 2px outline, so keyboard focus is always
  visible against the canvas and cards.
- **Warning** and **success** are for state only and are rare.

## Typography

Inter Variable is self-hosted, so the app needs no font CDN.

- `display-xl` / `display-lg` are UPPERCASE with -0.5px tracking: page and
  hero headings. Set the case in CSS (`text-transform`), not in the content,
  so screen readers and tests see normal words.
- On phones (below 480px) `display-lg` drops to 32px, so a long word such as
  "Aerodynamics" fits a 320px screen. Headings break a word rather than
  widen the page.
- `title-*` for card titles and lead copy, sentence case.
- `label` is the "machined" voice: tags, text links, buttons, tabs. Uppercase,
  1.5px tracking, never less, with one exception: below 480px the series
  chooser's links use `caption` size and tracking, because four Series don't
  fit one row of a 320px screen in `label` type.
- Body is 300 (Light) at 16px; fine print is 300 at 14px. Don't bold body
  copy.

## Layout

- 4px base unit; use the spacing tokens, not ad-hoc values.
- Content is centred to `content-max` (1440px) with `lg` side padding. Hero
  stages bleed full width.
- `section` (96px) between major bands, `xxl` (64px) inside hero bands, `lg`
  (24px) inside cards and between cards in a grid.
- Card grids collapse by dropping columns (auto-fit, 320px minimum), never by
  shrinking cards.
- Below 768px the hero copy moves under the stage instead of over it.

## Components

- **Top nav:** 64px black bar with a 1px `hairline-faint` bottom edge. The
  wordmark is "Apex to Aero" in `label` with an accent rule under it. On the
  right, the series chooser lists every Series by its short name in `label`
  (the current one in `ink`, the others `muted`), then a `hairline` divider
  and the Dictionary link. Below 768px the bar grows to two rows: the
  wordmark and the Dictionary link, then the series chooser on its own row
  under a `hairline-faint` rule, so every full short name fits a 320px
  screen; below 480px those names drop to `caption` size and tracking (still
  bold and uppercase), so four Series share one row. On phones each of these
  links is at least `tap-min` (44px) tall, the minimum tap height on phones.
- **Hero band:** full-width 3D stage (70vh, minimum 420px) with the h1 in
  `display-xl` and a `title-md` lead overlaid bottom-left. Overlaid copy
  doesn't take pointer events, so the scene stays interactive.
- **Entry card:** `surface-card`, radius 0, `lg` padding. A `muted` `label`
  tag, a `title-lg` title, `body-sm` description and a `label` text link at
  the foot. Hover swaps the border to `ink`.
- **Text link:** `label` with a trailing "→", no underline.
- **Buttons** (when needed): 48px tall, radius 0, `label` type, padding 16px
  by 32px. Primary is a 1px `ink` outline on transparent; it fills `ink` with
  `canvas` text when pressed.
- **Class switcher:** in the Car Explorer header, under the h1, a row of
  segments, one per Class of the Series that has a Reference Car, each a
  link to that Class's address with the Class's name in `label` type. The
  segments are 48px tall, radius 0, with a shared 1px `ink` outline
  (neighbours overlap by 1px); the Class shown fills `ink` with `canvas`
  text and is marked as the current page, and hover tints the others
  `hairline-faint`. It is shown only when a Series has more than one Class
  with a Reference Car, so F1, IndyCar and the NASCAR Cup Series have none.
- **Term popover:** `surface-elevated` with a `hairline` edge, up to 360px
  wide and 16px clear of the window's edges. It opens whole below its Term, or
  whole above it; when neither side has room it is shortened to the roomier
  one. In a window too low for a readable height (a phone on its side, a
  zoomed-in desktop) it opens to the left or right of the Term instead, down
  to 240px wide. Only in a window with no room there either does it cover its
  Term, and then only when clicked, tapped or opened from the keyboard: a
  popover under a hovering pointer would take the click meant for the Term.
- **A shortened popover** scrolls only the definition, between the Term's name
  and the Dictionary link. The text fades into `surface-elevated` at the foot
  while there is more to read; this is the one gradient over type. Opened from
  the keyboard, a definition that scrolls takes the focus, so the arrow keys
  read it.
- **Terms in prose:** punctuation touching a Term (a comma, a possessive 's,
  an opening bracket) stays on the Term's line.
- **Status and alert messages** on the stage are centred `body` text on
  canvas; the loading message uses `muted`.

## 3D scenes

Settled in the #3 prototype sessions. The prototype that chose the Journey
world (three variants) is kept on the `prototype/journey-world` branch; the
one that chose the Car Explorer look is on `prototype/reference-car`.

Scenes come in two styles:

- **Stylised** (the Journey world): low-poly and flat-shaded, as described
  below. These scenes show how places and people relate, so simple shapes read
  best.
- **Studio** (the Car Explorer and landing hero): physically lit and close to
  photoreal, because the Reference Car should make the parts worth exploring.
  See [Car Explorer](#car-explorer) and [Landing hero](#landing-hero).

Both styles share the black background, unbranded neutral paint and the
one-lime-part rule.

### Landing hero

- **Studio-lite Reference Cars.** The landing hero shows every registered
  Reference Car (F1 nearest, then the IndyCar, the NASCAR Cup Series car and
  the WEC Hypercar; one car per Series, so the LMGT3 car stays in the Car
  Explorer) with the same procedural, unbranded materials as the Car
  Explorer, but only their exterior, recognisable Assemblies, each on its own
  contact shadow. It is a static three-quarter view, not an interactive
  explorer.
- **Framing:** the stage's shape decides how the cars stand. On a wide stage
  they stand in one line, staggered back like a grid, right of centre to clear
  the overlaid copy. On an upright stage (a phone, or a tablet held upright)
  they stand in two rows of two seen from higher up, because four cars in one
  line are tiny there: centred where the copy moves under the stage (below
  768px), and moved up to clear the copy where it overlays it. A phone on its
  side keeps the one line, centred.
  Every width shows all four cars. A stage narrower than its view was framed for pulls the camera
  back so every car always fits, down to a 320px phone.
- **Budget:** render at 1x pixel density and on demand. Use direct studio
  lighting and a painted contact shadow; omit shadow maps, reflections,
  post-processing and the hidden power-unit/electronic Assemblies. The Car
  Explorer keeps those higher-cost details for deliberate inspection.

- **Background:** `canvas` black, no fog or skybox, so the scene sits inside
  the page.
- **Materials (stylised):** matte `meshStandardMaterial` (roughness 0.4 to 0.9) with
  `flatShading` on curved parts for the low-poly look. Bodywork is a light
  neutral grey, aero parts `carbon`, tyres `surface-card`. `accent` is
  allowed on one small highlighted part, such as a selected Assembly.
- **Lighting (stylised):** a white key light from front-above, a cool blue-grey rim light
  from low behind (about 1.5 units up, intensity 0.9) so it catches edges
  without tinting floors blue, and low ambient (about 0.25). Shape comes from
  the light, not from colour.
- **Camera (stylised):** about 40° field of view, slow idle rotation (0.25 rad/s). On
  wide screens the subject sits right of centre so it clears the hero copy.

### Journey world

- **One board per Series.** A Series' whole Journey is a single low-poly
  tabletop map on a dark `board` slab floating on black. Each Series names
  its board's shape and places every Location on it in
  `content/<series>/board.yaml` (ADR-0003). The F1 board is a paddock: the
  track and pit lane at the front, the garages and pit wall beside them, and
  remote operations, the factory and the Ecosystem buildings towards the
  back. The NASCAR Cup Series board is an oval: the front stretch and pit
  road towards the viewer, a grandstand beyond the front stretch with the
  spotter stand on its roof, the garage stalls and haulers in the infield,
  and the team's home base past the back stretch. The oval itself (track,
  pit road and grandstand) is shared; each Series on one supplies its own
  infield dressing, such as NASCAR's haulers, or none. The IndyCar board is
  the same oval, set at the Indianapolis 500: a row of three garages under
  pitched roofs, one for each of the team's cars, nose out, with the
  transporters side by side behind them, each a two-storey base with a tent,
  and a plain scoring pylon towards turn one. Its timing stand is an open,
  raised deck under a tilted canopy just behind the pit wall, with a
  row of people at their screens and a fuel tank beside it; in front, the
  car is in its pit box with its crew of seven round it. Its spotter stand,
  on the grandstand's roof, is two separate railed platforms, because the
  500 requires two spotters. Past the back stretch stand its race shop, cut
  open to show three car bays, workbenches, upstairs offices and a practice
  pit box; remote operations, an upper floor of engineers facing a wall of
  monitors over the assembly bays; and an Ecosystem with two separate
  Sanctioning Body buildings and two engine works. Its car is an open-wheel car
  with a clear, faintly blue aeroscreen, wide sidepods and small, low wings,
  so it isn't mistaken for the F1 car. The WEC board is a paddock like F1's;
  its garage is two bays side by side, the Hypercar in one and the LMGT3 car
  in the other, because the team races both. Every Location is always
  visible in its place, so the Learner sees how they relate.
- **Locations are simple block props,** about 4 units across, built from
  boxes and low-segment cylinders in `structure` and `structure-light`
  greys. Screens use `screen` with a faint glow. Location props don't use
  `accent`. Every Location has its own prop, and the content check fails
  for one without; there is no placeholder block. Pieces of the board
  itself, such as the NASCAR Cup Series haulers parked in the infield
  (about 5 units long), are not Location props and may be larger.
- **Where you are:** a small spinning `accent` octahedron floats above the
  current Location. It floats at one height over most props, but a
  Location can set its own, so the marker reads as over a low prop (the
  car on the front stretch, the pit box) or the spotter stand on the
  grandstand's roof rather than over what stands behind it. Nothing else
  in the world is lime.
- **Camera:** opens on a high overview of the whole board. Choosing a
  Location (Next, or the list) flies the camera in to a three-quarter view
  of it, eased with exponential damping (about 1.8/s), never a cut. The map
  is marked busy (`aria-busy`) until the camera arrives. An
  Overview control flies back out.
- **Panel:** a right-hand sidebar on `surface-soft` with a hairline left
  edge. It lists every Location in order with the current one marked by an
  `accent` rule (stages not yet reached are muted and can't be opened) and
  a "Start again" text button. Below it come the current Location's title in
  uppercase display type, its description, and a `surface-card` panel for
  each Role and each of their Departments, with sources and the Verified
  badge. Back and Next stay pinned to the foot of the sidebar; Next names the
  stage it leads to. A "Whole map" / "Zoom in" button over the
  bottom-left of the canvas flies the camera out and back. The canvas takes
  the rest of the width; below 768px the sidebar stacks under a 50vh canvas,
  and the board is framed a little higher so the button clears it.
- **Performance:** the board draws on demand, while the camera flies or the
  marker spins, and not at all while its canvas is scrolled off screen.
  Everything but the marker stands still, so blocks of one material are
  merged into one draw (`StillBlocks`); a prop that moves goes outside it.
- **Series Overview stage:** the Journey's first stage stays a text page;
  the same stage list and Next close it, and the diorama first appears when
  the Learner reaches the first Location.
- **Ecosystem stage and free roam:** the last stage, the Ecosystem, shows its
  organisations as `surface-card` panels grouped under "Sanctioning Body"
  ("Sanctioning Bodies" for a Series with more than one, such as WEC),
  "Manufacturers" and "Suppliers" instead of Roles. Its prop is a cluster of
  unmarked buildings (headquarters, works hall, tyre store, fuel tanks, a
  server hall with a mast). In place of Next, a primary "Finish" button ends
  the guided path; after that the stage count reads "Free roam", every stage
  in the list opens, and clicking a Location's prop on the board flies there.
  A link to a Location the Learner can't open yet shows a short note above
  the stage list instead of jumping ahead.

### Car Explorer

- **Studio style.** The Reference Car is still built in code (ADR-0002), but
  with smooth, physically based materials instead of flat shading: clearcoat
  paint, a carbon-weave texture on aero parts, rubber tyres, metal
  suspension and dark, glossy window glass. Paint is a neutral off-white,
  silver or graphite, never a team colour.
- **The IndyCar Reference Car** is shown in its superspeedway setup, to the
  published dimensions in `docs/research/indycar.md`. What tells it apart
  from the F1 car: a clear, faintly blue aeroscreen under a heavy, dark,
  halo-like loop that ties in at the roll hoop; a roll hoop that flows into
  the engine cover, with no airbox; a flat-sided wedge nose; sidepods cut away
  above the floor, whose surface sweeps up into a thin blade ahead of each
  rear tyre; bright five-spoke 15-inch wheels; and thin single-element wings
  with no flaps. Its hidden systems have no published sizes, so they are drawn
  as recognisable shapes that stay inside the body. Of these the exhaust
  mouths, the fuel filler, the front wing's adjuster knob, the rain light, the
  radiator screens in the inlets and, through the aeroscreen, the cockpit
  controls and dash light show on the assembled car. Clear screens use the
  `clear` material: 20% opaque, with no shadow, so the cockpit shows through.
- **Lighting:** ACES Filmic tone mapping, an image-based studio environment
  generated in code (soft panels on a dim dome, no downloaded HDR), plus a
  shadow-casting key light and a cool rim light.
- **Ground:** the background stays `canvas` black, but the car sits on a
  near-black floor with a soft contact shadow and a faint reflection, so it
  reads as standing on something. Screen-space ambient occlusion darkens
  the joins between parts.
- **Camera:** a narrow, lens-like field of view (about 30°) with orbit, zoom
  and pan.
- **Accent:** lime marks only the selected Assembly or Component (or, with
  nothing selected, one small detail such as an endplate pinstripe). Its
  openings, such as inlets and wheel arches, stay dark, so the lime covers
  only its surfaces.
- **Opening an Assembly:** selecting an Assembly, or one of its
  Components, opens it: its Components glide apart around it, and the rest
  of the car fades to a faint ghost that the pointer passes through. Clicking
  empty space steps back out one level (Component, then Assembly). In the
  parts tree the open Assembly's Components are listed, indented, under it.
- **Performance:** this is the heaviest scene in the app. Shadows, the
  reflection and ambient occlusion are the first things to drop on
  low-powered devices.
  On a software renderer (no GPU) it also drops multisampling and the
  prefiltered studio reflections (a flat sky light stands in), because both
  cost seconds of CPU. The scene draws only while something moves: the idle
  turn stops for good at the first touch, and never starts when the Learner
  prefers reduced motion.
- **Phones:** below 768px the stage is pinned to the top of the screen at
  `stage-height-pinned` while the sidebar scrolls under it, and the selected
  part's panel sits above the parts tree. Choosing a part scrolls its panel
  into view. Drag turns the car, pinch zooms and two fingers pan.
- **Known gaps** to close in the real build: no panel lines or sharp creases
  yet, flat black inlets, an empty cockpit, plain rims and plain endplates.

## Don't

- Don't use team, manufacturer, series or sponsor colours or marks.
- Don't round buttons or cards, add drop shadows, or put gradients behind
  type.
- Don't use the accent as a fill, a button or a text colour, and don't add a
  second accent colour.
- Don't inline hex values in components; use the tokens.
- Don't put two text-only bands in a row on a long page; alternate with a 3D
  stage or a card grid.
