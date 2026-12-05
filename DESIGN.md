---
version: 0.1
name: apex-to-aero
description: A dark, engineered interface. Black canvas, white uppercase display type over light body type, sharp rectangles, and the 3D scene doing the visual work. The only decoration is the sector stripe, three timing-screen colours used sparingly.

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
  hairline-strong: "#262626"
  sector-purple: "#b36bff"
  sector-green: "#2fd158"
  sector-yellow: "#ffd60a"
  focus: "{colors.sector-purple}"
  warning: "#f4b400"
  success: "#0fa336"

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
  stripe-height: 4px
  content-max: 1440px
---

# Apex to Aero design system

The tokens above are the source of truth. `src/tokens.css` mirrors them as CSS
custom properties and `src/scenePalette.ts` mirrors the colours the 3D scenes
use. Change a value here first, then in the mirror.

## Principles

- **The scene is the hero.** The 3D stage fills its band edge to edge, like a
  photograph. Interface chrome stays small, white and quiet around it.
- **Engineered, not loud.** Heavy uppercase display type (700) against light
  body type (300). The weight contrast is the signature; don't blur it with
  medium weights.
- **Sharp rectangles.** Radius is 0 for buttons, cards, inputs and panels.
  `rounded.full` is only for circular icon buttons.
- **Brand-neutral.** No team, manufacturer, series or sponsor colours, logos
  or typefaces anywhere in the interface or the scenes. Series and teams are
  subjects the app teaches, not brands it wears.

## Colour

- **Canvas** is true black and is the floor of every screen, including 3D
  scene backgrounds. Depth comes from `surface-card` and `surface-elevated`
  over it, never from shadows or gradients.
- **Text:** `ink` for headings and primary text, `body` for running text,
  `body-strong` for lead paragraphs, `muted` for tags, captions and secondary
  metadata. `muted` is the lightest grey that still passes WCAG AA on
  `surface-card`.
- **Hairlines** (1px `hairline`) separate sections and outline cards when a
  surface change isn't enough.
- **Sector stripe:** purple, green and yellow in three equal hard-edged
  segments, borrowed from the colours of a live-timing screen. It is the only
  decorative element. Use it to mark identity and significance: under the
  wordmark, at the top of a major panel, on a Journey stage marker. Never as
  a button fill, a background or a text colour.
- **Focus** uses `sector-purple` as a 2px outline, so keyboard focus is always
  visible against black and white.
- **Warning** and **success** are for state only and are rare.

## Typography

Inter Variable is self-hosted, so the app needs no font CDN.

- `display-xl` / `display-lg` are UPPERCASE with -0.5px tracking: page and
  hero headings. Set the case in CSS (`text-transform`), not in the content,
  so screen readers and tests see normal words.
- `title-*` for card titles and lead copy, sentence case.
- `label` is the "machined" voice: tags, text links, buttons, tabs. Uppercase,
  1.5px tracking, never less.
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

- **Top nav:** 64px black bar with a 1px `hairline-strong` bottom edge. The
  wordmark is "Apex to Aero" in `label` with a 2px sector stripe under it.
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
- **Status and alert messages** on the stage are centred `body` text on
  canvas; the loading message uses `muted`.

## 3D scenes

These are the starting point for the prototype session in #3 and will be
refined there.

- **Background:** `canvas` black, no fog or skybox, so the scene sits inside
  the page.
- **Materials:** matte `meshStandardMaterial` (roughness 0.4 to 0.9) with
  `flatShading` on curved parts for the low-poly look. Bodywork is a light
  neutral grey, aero parts `carbon`, tyres `surface-card`. `sector-purple` is
  allowed on one small highlighted part, such as a selected Assembly.
- **Lighting:** a white key light from front-above, a cool blue-grey rim light
  from behind, and low ambient (about 0.25). Shape comes from the light, not
  from colour.
- **Camera:** about 40° field of view, slow idle rotation (0.25 rad/s). On
  wide screens the subject sits right of centre so it clears the hero copy.

## Don't

- Don't use team, manufacturer, series or sponsor colours or marks.
- Don't round buttons or cards, add drop shadows, or put gradients behind
  type.
- Don't use the sector stripe as a fill, a button or a text colour.
- Don't inline hex values in components; use the tokens.
- Don't put two text-only bands in a row on a long page; alternate with a 3D
  stage or a card grid.
