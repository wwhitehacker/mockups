# 360° Globe Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Project-specific override:** not a git repo, no test framework, no browser available to the implementer — every "commit" step is replaced with a **syntax verification** step (`node --check`/inline-`<script>` extractor). Because there is no browser in this environment, the exact visual proportions of the 3D globe **cannot be visually verified** before reporting completion — this must be disclosed to the user, not silently assumed correct.

**Goal:** Replace `three-sixty.html`'s flat SVG radar chart with a CSS-only 3D wireframe globe (draggable, auto-spinning when idle), keeping the numeric breakdown list and trend sparkline unchanged.

**Architecture:** Pure CSS 3D transforms (`perspective`, `transform-style: preserve-3d`) for a stage/globe/rings/dots hierarchy; a small JS module computes each dot's `translate3d(x,y,z)` from spherical coordinates once per render, and a mousedown/mousemove/mouseup drag handler plus a `setInterval` idle-spin loop both write `rotateX()/rotateY()` onto the single `.wl-globe` element (JS-driven rotation throughout — no CSS `@keyframes`, to avoid animation/inline-style conflicts).

**Tech Stack:** Vanilla HTML/CSS/JS, no library.

## Global Constraints

- No external library/CDN — same as every other page in this project.
- Radius/geometry constants: sphere radius `R = 130px` for both rings and dot placement (must match, or dots won't sit on the ring surface).
- Colors match the existing legend: self = `var(--primary)`, others = `var(--blue)`.
- Verification: `node --check` for JS; inline-`<script>` extractor for `.html`. **No visual/rendering verification is possible in this environment** — flag this explicitly in the final report.

---

### Task 1: CSS — globe stage, rings, dots

**Files:**
- Modify: `styles.css` — append new rules

**Interfaces:**
- Produces: `.wl-globe-stage`, `.wl-globe`, `.wl-globe-ring`, `.wl-globe-dot` classes consumed by Task 2's HTML/JS

- [ ] **Step 1: Append this block to `styles.css`**

```css
.wl-globe-stage { width: 260px; height: 260px; perspective: 900px; margin: 0 auto; cursor: grab; flex-shrink: 0; }
.wl-globe-stage.dragging { cursor: grabbing; }
.wl-globe { width: 100%; height: 100%; position: relative; transform-style: preserve-3d; }
.wl-globe-ring { position: absolute; top: 50%; left: 50%; width: 260px; height: 260px; margin: -130px; border-radius: 50%; border: 1px solid var(--border); box-sizing: border-box; }
.wl-globe-dot { position: absolute; top: 50%; left: 50%; width: 12px; height: 12px; margin: -6px; border-radius: 50%; box-shadow: 0 0 0 2px var(--surface-1, #fff); }
.wl-globe-dot.self { background: var(--primary); }
.wl-globe-dot.others { background: var(--blue); }
```

- [ ] **Step 2: Verify `styles.css` has no syntax issues**

Run: `node -e "require('fs').readFileSync('styles.css','utf8')" && echo "read OK"` (a plain read is sufficient since CSS has no JS syntax checker in this toolchain; visually confirm braces balance by eye in the diff).

---

### Task 2: `three-sixty.html` — replace the radar with the globe

**Files:**
- Modify: `three-sixty.html`

**Interfaces:**
- Consumes: `WL_360_CRITERIA`, `WL_360_SCORES` (existing), `.wl-globe-stage`/`.wl-globe`/`.wl-globe-ring`/`.wl-globe-dot` (Task 1)
- Removes: `renderRadar()` (the flat SVG version) — no longer called anywhere
- Produces: `renderGlobe(scores)` returning an HTML string; a drag/idle-spin controller function `wlInitGlobeDrag(stageEl, globeEl)` called once after each `renderGlobe()` insertion (since the stage element is replaced by `innerHTML` each time an employee is selected, listeners must be re-attached)

- [ ] **Step 1: Replace the `renderRadar` function**

Find the entire `renderRadar` function (from `function renderRadar(scores) {` through its closing `}`) and replace it with:

```js
const WL_GLOBE_R = 130;

function wlSpherePos(lonDeg, latDeg) {
  const lon = lonDeg * Math.PI / 180, lat = latDeg * Math.PI / 180;
  const x = WL_GLOBE_R * Math.cos(lat) * Math.sin(lon);
  const y = -WL_GLOBE_R * Math.sin(lat);
  const z = WL_GLOBE_R * Math.cos(lat) * Math.cos(lon);
  return [x, y, z];
}

function renderGlobe(scores) {
  const n = WL_360_CRITERIA.length;
  const meridians = [0, 1, 2, 3, 4, 5].map(i => `<div class="wl-globe-ring" style="transform: rotateY(${i * 30}deg);"></div>`).join('');
  const latRings = [0, -65, 65].map(h => {
    const scale = Math.sqrt(Math.max(0, 1 - (h / WL_GLOBE_R) ** 2));
    return `<div class="wl-globe-ring" style="transform: translateY(${h}px) rotateX(90deg) scale(${scale.toFixed(3)});"></div>`;
  }).join('');
  const dots = WL_360_CRITERIA.map((_, i) => {
    const lon = i * (360 / n);
    const latSelf = -60 + (scores.self[i] - 1) / 9 * 120;
    const latOther = -60 + (scores.others[i] - 1) / 9 * 120;
    const [sx, sy, sz] = wlSpherePos(lon, latSelf);
    const [ox, oy, oz] = wlSpherePos(lon, latOther);
    return `
      <div class="wl-globe-dot self" style="transform: translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, ${sz.toFixed(1)}px);" title="${WL_360_CRITERIA[i]}: ${scores.self[i]}"></div>
      <div class="wl-globe-dot others" style="transform: translate3d(${ox.toFixed(1)}px, ${oy.toFixed(1)}px, ${oz.toFixed(1)}px);" title="${WL_360_CRITERIA[i]}: ${scores.others[i]}"></div>`;
  }).join('');
  return `
  <div class="wl-globe-stage" id="wl-globe-stage">
    <div class="wl-globe" id="wl-globe" style="transform: rotateX(-15deg) rotateY(20deg);">
      ${meridians}
      ${latRings}
      ${dots}
    </div>
  </div>`;
}

function wlInitGlobeDrag() {
  const stage = document.getElementById('wl-globe-stage');
  const globe = document.getElementById('wl-globe');
  if (!stage || !globe) return;
  let rotX = -15, rotY = 20;
  let dragging = false, startX = 0, startY = 0, startRotX = rotX, startRotY = rotY;

  function apply() { globe.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`; }

  stage.addEventListener('mousedown', (e) => {
    dragging = true;
    stage.classList.add('dragging');
    startX = e.clientX; startY = e.clientY;
    startRotX = rotX; startRotY = rotY;
  });
  document.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    rotY = startRotY + (e.clientX - startX) * 0.4;
    rotX = Math.max(-70, Math.min(70, startRotX - (e.clientY - startY) * 0.4));
    apply();
  });
  document.addEventListener('mouseup', () => {
    dragging = false;
    stage.classList.remove('dragging');
  });

  setInterval(() => {
    if (dragging) return;
    rotY += 0.3;
    apply();
  }, 50);
}
```

- [ ] **Step 2: Update `renderDetail()` to call `renderGlobe`/`wlInitGlobeDrag` instead of `renderRadar`**

Find this line inside `renderDetail()`:

```js
    <div style="display:flex; gap:20px; align-items:center; flex-wrap:wrap;">
      <div style="flex-shrink:0;">${renderRadar(scores)}</div>
```

Replace with:

```js
    <div style="display:flex; gap:20px; align-items:center; flex-wrap:wrap;">
      <div style="flex-shrink:0;">${renderGlobe(scores)}</div>
```

Then find the end of `renderDetail()`:

```js
    <div class="divider"></div>
    <div style="display:flex; align-items:center; gap:14px;">
      <span class="muted" style="font-size:11.5px;" data-i18n="t360_trend_label"></span>
      ${renderSparkline(scores.trend)}
      <span class="muted" style="font-size:11px;">${scores.month}</span>
    </div>`;
  wlApplyI18n(el);
}
```

Replace the closing of the function with (adds the drag-init call after the new HTML is in the DOM):

```js
    <div class="divider"></div>
    <div style="display:flex; align-items:center; gap:14px;">
      <span class="muted" style="font-size:11.5px;" data-i18n="t360_trend_label"></span>
      ${renderSparkline(scores.trend)}
      <span class="muted" style="font-size:11px;">${scores.month}</span>
    </div>`;
  wlApplyI18n(el);
  wlInitGlobeDrag();
}
```

- [ ] **Step 3: Verify syntax**

Run:
```bash
node "<scratchpad>/check-html.js" three-sixty.html
```
Expected: `All inline scripts OK: three-sixty.html`

---

### Task 3: Update spec/plan docs + `plan.md`

**Files:**
- Modify: `plan.md` — update the 360° subsection to describe the globe instead of the radar

- [ ] **Step 1: Update the 360° subsection in `plan.md`**

Replace the sentence describing the radar/pentagon visual with one describing the
CSS 3D wireframe globe (meridian + latitude rings, draggable, auto-spin when idle,
dots positioned by spherical coordinates), and add a line noting this redesign is
**visually unverified** (no browser available in the implementer's environment) and
should be checked by the user in an actual browser.

- [ ] **Step 2: Manual smoke check (report to user, with the verification caveat)**

Report: opening `three-sixty.html`, confirming a wireframe sphere renders where the
radar chart used to be, that it can be dragged to rotate, that it slowly auto-spins
when left alone, and that hovering a dot shows its criterion+score as a tooltip
(the `title` attribute). Explicitly flag that exact visual proportions/appearance
have not been seen in a real browser and may need follow-up adjustment.

---

## Self-review notes

- **Spec coverage:** globe construction (Task 1 CSS + Task 2 JS geometry), drag +
  auto-spin interaction (Task 2), numeric list/sparkline unchanged (untouched by
  this plan, confirmed by only replacing the `renderRadar` call site). Occlusion/
  lighting explicitly out of scope per spec — not attempted.
- **No placeholders:** all steps contain literal code.
- **Type/name consistency:** `renderGlobe(scores)` takes the same `scores` shape
  (`{self, others, trend, month}`) that `renderRadar(scores)` used to; `WL_GLOBE_R`
  is shared between the ring CSS (`260px`/`margin:-130px` = diameter 260 → radius
  130) and the dot placement math (`WL_GLOBE_R = 130`) — kept as a single JS
  constant plus a matching hardcoded CSS value, called out explicitly so a future
  edit to one doesn't silently desync from the other.
