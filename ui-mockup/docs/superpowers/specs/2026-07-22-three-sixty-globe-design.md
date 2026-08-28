# 360° evaluation — CSS 3D wireframe globe redesign

Date: 2026-07-22

## Purpose

Replace the flat inline-SVG radar chart on `three-sixty.html` (built earlier the
same day) with a more creative, draggable **CSS-only 3D wireframe globe** —
requested explicitly by the user as "yanada kreativroq... aylantirib ko'rsa
bo'ladigan globus ko'rinishida" (more creative, a rotatable globe view). No
external 3D library — this project has zero external dependencies anywhere, and
that convention holds here too.

## Scope decisions (confirmed with user during brainstorming)

- **Literal draggable 3D sphere**, not a different 2D metaphor — built from CSS 3D
  transforms (`perspective`, `transform-style: preserve-3d`, `rotateX`/`rotateY`),
  not an SVG/canvas pseudo-3D trick.
- **Globe fully replaces the radar chart** — no toggle between the two views, one
  visual per employee.
- **Explicitly a stylized wireframe illusion, not physically accurate 3D**: no
  lighting, shading, or occlusion culling. Dots on the sphere's "far side" remain
  visible through the wireframe rather than being hidden — an accepted, deliberate
  simplification given the no-library constraint. Confirmed explicitly with the user.
- **Numeric breakdown list is kept** (added the previous round specifically because
  the radar chart alone wasn't clear) — sits beside the globe, unchanged in content/format.
- **Trend sparkline is kept**, unchanged, below the globe+list row.
- **Data mapping**: 5 criteria, each assigned a fixed longitude 72° apart (same
  spacing logic as the old radar's 5 axes). For each criterion, two dots are placed
  on the sphere surface at that longitude: one for the self score, one for the
  others score. A dot's **latitude** (how far toward the top vs. bottom pole)
  encodes its score — score 10 near the north pole, score 1 near the south pole.
  Same colors as before: self = `var(--primary)`, others = `var(--blue)`.
- **Interaction**: mouse-drag rotates the globe (standard drag-to-spin: track
  `mousedown`→`mousemove` deltas, adjust `rotateY` from horizontal delta and
  `rotateX` from vertical delta, clamp `rotateX` to a reasonable range so the globe
  doesn't flip disorientingly upside down). When not being dragged, a slow
  auto-rotation runs continuously (a CSS `@keyframes` spin on `rotateY`, paused via a
  class toggle the instant the user grabs it, resumed on release).

## Visual construction (pure CSS/JS, no library)

A `.wl-globe-stage` container (`perspective: 900px`) holds `.wl-globe`
(`transform-style: preserve-3d`), which contains:

- **Meridian rings**: 6 circular divs (border-only, transparent fill,
  `border-radius: 50%`), each the sphere's diameter, centered, each rotated by
  `rotateY(i * 30deg)` for `i` in 0–5 — six half-rings spaced 30° apart around the
  vertical axis, giving the classic "wireframe globe" look.
- **Latitude rings**: 3 more circular divs, each rotated `rotateX(90deg)` then
  scaled down on one axis (`transform: rotateX(90deg) scale(1, 0.5)` etc. at a few
  different vertical offsets) to suggest the equator + two tropic bands.
- **10 score dots**: small absolutely-positioned circles (5 self + 5 others),
  each positioned with `transform: translate3d(x, y, z)` computed once at render
  time from spherical coordinates:
  ```
  lon = i * 72deg                          // i = criterion index 0-4
  lat = -60deg + (score - 1) / 9 * 120deg  // score 1-10 → latitude -60..+60
  x = R * cos(lat) * sin(lon)
  y = -R * sin(lat)                        // negated: higher score = higher on screen
  z = R * cos(lat) * cos(lon)
  ```
  (`R` = sphere radius in px, a fixed constant.)

All of the above lives inside `.wl-globe`, so the drag/auto-spin rotation applied
to that single element rotates the rings and dots together as one rigid body —
no per-element rotation math needed at drag time, only at initial placement.

## Interaction implementation

- `mousedown` on `.wl-globe-stage` starts a drag: record starting mouse position
  and current `rotateX`/`rotateY` values (kept in two JS variables, not read back
  from computed style, to avoid drift).
- `mousemove` (listened on `document` while dragging, removed on `mouseup`) updates
  `rotateY += deltaX * sensitivity`, `rotateX = clamp(rotateX - deltaY * sensitivity, -60, 60)`,
  and writes both into the element's inline `transform`.
- Auto-spin: a CSS class `.wl-globe-autospin` applies a `@keyframes` rule that
  animates `rotateY` continuously; it's added on page load and on `mouseup`, and
  removed on `mousedown` (a CSS animation and an inline `transform` written by JS
  cannot coexist on the same property, so switching between "auto" and "manual"
  drag toggles which one is active rather than trying to blend them).

## Explicitly out of scope

- No lighting/shading/depth-based dot sizing — every dot renders at the same
  visual weight regardless of which hemisphere it's on.
- No occlusion — dots on the far side of the globe are not hidden.
- No toggle back to the old flat radar chart — it's fully replaced.
- No changes to the numeric breakdown list's content, or the sparkline/trend
  section — both are carried over unchanged, just repositioned next to the globe
  instead of the old SVG radar.
