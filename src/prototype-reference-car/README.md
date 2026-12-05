# PROTOTYPE: photoreal procedural Reference Car

Throwaway. An exploration of how photoreal an F1-style Reference Car can look
when it is built entirely in code (ADR-0002), on `/car-explorer` (dev server
only; production still shows "Coming soon").

- Geometry: lofted superellipse sections (body, sidepods, nose), NACA-style
  aerofoil lofts (wings), bevelled extrusions (endplates, floor, fin),
  lathes (tyres, rims) and faired struts (suspension). Every Assembly is a
  named `Group`, ready for an exploded view.
- Rendering: a softbox studio built in code the way three's
  `RoomEnvironment` is (dim dome plus emissive panels) through
  `PMREMGenerator`, so no downloaded assets. ACES Filmic tone mapping,
  clearcoat paint, a procedural carbon weave, a shadow-casting key light, a
  canvas-painted contact shadow, a faint `Reflector` floor and GTAO ambient
  occlusion through `EffectComposer`.
- `?view=front34|side|rear34|wheel` fixes the camera for screenshots.

It deliberately ignores DESIGN.md's low-poly, flat-shaded 3D rule. Unbranded:
neutral paints only, lime on one part (the rear-wing endplate pinstripe).
Delete this folder once the direction is decided.
