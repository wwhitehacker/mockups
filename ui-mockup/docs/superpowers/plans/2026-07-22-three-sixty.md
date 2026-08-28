# 360° Employee Evaluation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Project-specific override:** not a git repo, no test framework — every "commit" step is replaced with a **syntax verification** step (`node --check` for `.js`, an inline-`<script>` extractor for `.html`). No automated tests exist or are written.

**Goal:** Add a standalone `three-sixty.html` page visualizing 360-degree employee evaluations as a radar chart (self vs. others-average across 5 criteria) plus a 6-month trend sparkline, both hand-drawn in inline SVG, with an employee list that redraws the panel in place (no page navigation).

**Architecture:** One new page. A new, read-only (no `localStorage` persistence — nothing is editable yet) mock data block in `mock-data.js`: `WL_360_CRITERIA` + `WL_360_SCORES`. Pure-JS trigonometry builds the SVG polygon/polyline point strings at render time — no charting library, no build step.

**Tech Stack:** Vanilla HTML/CSS/JS, inline SVG. Shared includes: `mock-data.js` → `i18n.js` → `app.js`.

## Global Constraints

- No backend, no build step, no charting library — SVG built by hand with `Math.cos`/`Math.sin`.
- Chrome text (title, empty state, sparkline label, legend) bilingual UZ/RU via `i18n.js`/`data-i18n`. `WL_360_CRITERIA` values are Uzbek-only mock content.
- Read-only this round: no rating-submission UI, no `wlSave*()` — this is the one new mock catalog in this project that is intentionally NOT `localStorage`-persisted, because nothing mutates it.
- Only seed `WL_360_SCORES` for a handful of employees; everyone else shows an honest empty state (no fabricated data), matching the `wlIsDemoMe` convention already used in `index.html`.
- Verification: `node --check <file>.js` for JS; for `.html`, extract every non-`src=` `<script>` block and run `new Function(body)`.

---

### Task 1: Data model — `mock-data.js`

**Files:**
- Modify: `mock-data.js` — append a new section right after the Recruiting block added earlier (after the `wlMatchedTags` function, before the `/* author/role are derived from empId... */ const WL_FEEDBACK` comment)

**Interfaces:**
- Consumes: nothing new
- Produces (used by Task 3): `WL_360_CRITERIA` (array of 5 strings), `WL_360_SCORES` (object keyed by `empId`), `wlHas360(empId)`

- [ ] **Step 1: Append the 360° data model block**

Insert this exact block immediately before the line `/* author/role are derived from empId via wlEmployee()/wlRoleOf() at render time — not duplicated here */`:

```js
/* ============================================================
   360° evaluation (three-sixty.html) — read-only visualization,
   no submission form yet, so no localStorage persistence: nothing
   mutates this data. Only a handful of employees have seed data;
   everyone else gets an honest empty state (no fabricated scores).
   ============================================================ */
const WL_360_CRITERIA = ['Liderlik', 'Muloqot', 'Jamoaviy ish', "Texnik ko'nikmalar", "Mas'uliyat"];

const WL_360_SCORES = {
  'u-aziz':   { self: [7, 8, 9, 8, 7], others: [6, 7, 8, 9, 8], month: '2026-07', trend: [6.8, 7.0, 7.2, 7.4, 7.6, 7.6] },
  'u-otabek': { self: [8, 6, 7, 9, 8], others: [6, 7, 8, 8, 7], month: '2026-07', trend: [6.6, 6.8, 7.0, 7.1, 7.3, 7.2] },
  'u-nigora': { self: [6, 9, 8, 7, 8], others: [7, 9, 8, 7, 9], month: '2026-07', trend: [7.4, 7.6, 7.8, 7.9, 8.0, 8.0] },
  'u-madina': { self: [9, 7, 6, 8, 9], others: [7, 6, 6, 7, 8], month: '2026-07', trend: [6.5, 6.6, 6.8, 6.9, 6.9, 6.8] },
};

function wlHas360(empId) { return empId in WL_360_SCORES; }
```

- [ ] **Step 2: Verify syntax**

Run: `node --check mock-data.js`
Expected: no output (exit code 0).

---

### Task 2: Nav entry + i18n keys

**Files:**
- Modify: `app.js` — add `three-sixty` to `nav_section_people` (after `certificates`)
- Modify: `i18n.js` — add `nav_three_sixty` and all `t360_*` keys

**Interfaces:**
- Consumes: existing `WL_NAV` array, `WL_DICT` object
- Produces: `nav_three_sixty` active-nav-state key + all `t360_*` keys consumed by Task 3

- [ ] **Step 1: Add the nav entry in `app.js`**

Find:

```js
  { section: 'nav_section_people', items: [
    { key: 'directory', label: 'nav_directory', icon: 'people', href: 'directory.html' },
    { key: 'my-team', label: 'nav_my_team', icon: 'pulse', href: 'my-team.html' },
    { key: 'badges', label: 'nav_badges', icon: 'badge', href: 'badges.html' },
    { key: 'certificates', label: 'nav_certificates', icon: 'cert', href: 'certificates.html' },
  ]},
```

Replace with:

```js
  { section: 'nav_section_people', items: [
    { key: 'directory', label: 'nav_directory', icon: 'people', href: 'directory.html' },
    { key: 'my-team', label: 'nav_my_team', icon: 'pulse', href: 'my-team.html' },
    { key: 'badges', label: 'nav_badges', icon: 'badge', href: 'badges.html' },
    { key: 'certificates', label: 'nav_certificates', icon: 'cert', href: 'certificates.html' },
    { key: 'three-sixty', label: 'nav_three_sixty', icon: 'radar', href: 'three-sixty.html' },
  ]},
```

Note: `radar` is a new icon key — added in Step 2 below (a simple concentric-rings glyph fits the "360°" theme better than reusing an unrelated existing icon).

- [ ] **Step 2: Add a `radar` icon to `WL_ICONS` in `app.js`**

Find the `WL_ICONS` object (near the top of `app.js`) and add this entry (matches the existing inline-SVG-path-string convention used by every other icon in the object — a set of concentric circles plus one crosshair line, evoking a radar/compass dial):

```js
  radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2"/><path d="M12 3v18M3 12h18"/>',
```

- [ ] **Step 3: Add i18n keys to `i18n.js`**

Insert this block right after the last `recruit_*` key (`recruit_source_telegram`):

```js
  // 360° evaluation (three-sixty.html)
  nav_three_sixty: { uz: '360° Baholash', ru: 'Оценка 360°' },
  t360_title: { uz: '360° Baholash', ru: 'Оценка 360°' },
  t360_sub: { uz: "Xodimning o'zini o'zi baholashi va boshqalar (rahbar/hamkasb/bo'ysunuvchi) bahosi solishtiriladi.", ru: 'Самооценка сотрудника сравнивается с оценкой других (руководитель/коллеги/подчинённые).' },
  t360_search_ph: { uz: 'Xodim qidirish...', ru: 'Поиск сотрудника...' },
  t360_legend_self: { uz: "O'zini o'zi baholashi", ru: 'Самооценка' },
  t360_legend_others: { uz: 'Boshqalar bahosi', ru: 'Оценка других' },
  t360_trend_label: { uz: "So'nggi 6 oy", ru: 'Последние 6 месяцев' },
  t360_empty: { uz: "Bu xodim uchun hali 360° baholash o'tkazilmagan.", ru: 'Для этого сотрудника оценка 360° пока не проводилась.' },
```

- [ ] **Step 4: Verify syntax**

Run: `node --check app.js && node --check i18n.js`
Expected: no output (exit code 0).

---

### Task 3: `three-sixty.html`

**Files:**
- Create: `three-sixty.html`

**Interfaces:**
- Consumes: `WL_360_CRITERIA`, `WL_360_SCORES`, `wlHas360` (Task 1); `nav_three_sixty` active-state + all `t360_*` keys (Task 2); `wlRenderShell`, `wlToast`, `wlApplyI18n`, `wlIcon`, `wlAvatar`, `wlRoleOf`, `WL_EMPLOYEES`, `WL_ME_ID` (existing in `app.js`/`mock-data.js`)
- Produces: nothing consumed elsewhere (leaf page)

- [ ] **Step 1: Create `three-sixty.html` with this exact content**

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compass — 360° Baholash</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<div class="shell">
  <nav class="sidebar" id="wl-sidebar"></nav>
  <div>
    <header class="topbar" id="wl-topbar"></header>
    <main class="page">
      <div class="page-head" style="display:flex; align-items:center; gap:14px;">
        <svg width="52" height="52" viewBox="0 0 52 52" style="flex-shrink:0;">
          <circle cx="26" cy="26" r="23" fill="none" stroke="var(--border)" stroke-width="1.5"/>
          <circle cx="26" cy="26" r="17" fill="none" stroke="var(--border)" stroke-width="1"/>
          <g stroke="var(--primary)" stroke-width="1.5">
            <line x1="26" y1="3" x2="26" y2="8"/>
            <line x1="26" y1="44" x2="26" y2="49"/>
            <line x1="3" y1="26" x2="8" y2="26"/>
            <line x1="44" y1="26" x2="49" y2="26"/>
          </g>
          <text x="26" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="var(--primary)">360</text>
          <text x="26" y="34" text-anchor="middle" font-size="9" fill="var(--primary)">&deg;</text>
        </svg>
        <div>
          <h1 data-i18n="t360_title"></h1>
          <p data-i18n="t360_sub"></p>
        </div>
      </div>

      <div class="grid" style="grid-template-columns:280px 1fr; gap:16px; align-items:start;">
        <div class="card">
          <div class="search" style="margin-bottom:10px;"><input id="wl-360-search" data-i18n-ph="t360_search_ph" style="border:none; background:transparent; outline:none; width:100%; font-size:13px; color:var(--text);"></div>
          <div id="wl-360-list" style="display:flex; flex-direction:column; gap:0;"></div>
        </div>

        <div class="card" id="wl-360-detail"></div>
      </div>
    </main>
  </div>
</div>

<script src="mock-data.js"></script>
<script src="i18n.js"></script>
<script src="app.js"></script>
<script>
wlRenderShell('three-sixty', 'nav_three_sixty');

let wl360Selected = WL_EMPLOYEES.find(e => wlHas360(e.id)) || WL_EMPLOYEES[0];

function renderList(filter) {
  const q = (filter || '').toLowerCase();
  const list = WL_EMPLOYEES.filter(e => e.name.toLowerCase().includes(q));
  document.getElementById('wl-360-list').innerHTML = list.map((e, i) => `
    <div class="wl-switch-user-row ${e.id === wl360Selected.id ? 'active' : ''}" style="${i > 0 ? 'border-top:1px solid var(--border);' : ''}" onclick="wlSelect360('${e.id}')">
      ${wlAvatar(e, 32)}
      <div style="flex:1; min-width:0;">
        <div style="font-size:12.5px; font-weight:700;">${e.name}</div>
        <div class="muted" style="font-size:11px;">${wlRoleOf(e)}</div>
      </div>
    </div>
  `).join('');
}
renderList('');

document.getElementById('wl-360-search').addEventListener('input', (e) => renderList(e.target.value));

function wlSelect360(empId) {
  wl360Selected = wlEmployee(empId);
  renderList(document.getElementById('wl-360-search').value);
  renderDetail();
}

/* Radar geometry: 5 axes at 72deg apart starting from straight up (like a
   compass north), point radius scaled 0-10 against a fixed chart radius. */
function polarPoint(cx, cy, radius, angleDeg, score) {
  const rad = (angleDeg - 90) * Math.PI / 180;
  const r = radius * (score / 10);
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

function renderRadar(scores) {
  const cx = 150, cy = 150, radius = 110;
  const n = WL_360_CRITERIA.length;
  const ringLevels = [0.2, 0.4, 0.6, 0.8, 1.0];
  const rings = ringLevels.map(level => {
    const pts = WL_360_CRITERIA.map((_, i) => polarPoint(cx, cy, radius, i * (360 / n), level * 10).join(',')).join(' ');
    return `<polygon points="${pts}" fill="none" stroke="var(--border)" stroke-width="1"/>`;
  }).join('');
  const spokes = WL_360_CRITERIA.map((label, i) => {
    const [x, y] = polarPoint(cx, cy, radius, i * (360 / n), 10);
    const [lx, ly] = polarPoint(cx, cy, radius + 22, i * (360 / n), 10);
    return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="var(--border)" stroke-width="1"/>
      <text x="${lx}" y="${ly}" text-anchor="middle" dominant-baseline="middle" font-size="10.5" fill="var(--text-2)">${label}</text>`;
  }).join('');
  const selfPts = scores.self.map((s, i) => polarPoint(cx, cy, radius, i * (360 / n), s).join(',')).join(' ');
  const otherPts = scores.others.map((s, i) => polarPoint(cx, cy, radius, i * (360 / n), s).join(',')).join(' ');
  return `
  <svg width="100%" height="320" viewBox="0 0 300 300">
    ${rings}
    ${spokes}
    <polygon points="${otherPts}" fill="var(--blue)" fill-opacity="0.18" stroke="var(--blue)" stroke-width="2"/>
    <polygon points="${selfPts}" fill="var(--primary)" fill-opacity="0.18" stroke="var(--primary)" stroke-width="2"/>
  </svg>`;
}

function renderSparkline(trend) {
  const w = 240, h = 40;
  const pts = trend.map((v, i) => `${(i / (trend.length - 1)) * w},${h - (v / 10) * h}`).join(' ');
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><polyline points="${pts}" fill="none" stroke="var(--primary)" stroke-width="2"/></svg>`;
}

function renderDetail() {
  const e = wl360Selected;
  const scores = WL_360_SCORES[e.id];
  const el = document.getElementById('wl-360-detail');
  if (!scores) {
    el.innerHTML = `
      <div style="display:flex; align-items:center; gap:12px; margin-bottom:16px;">
        ${wlAvatar(e, 44)}
        <div><div style="font-size:14px; font-weight:700;">${e.name}</div><div class="muted" style="font-size:12px;">${wlRoleOf(e)}</div></div>
      </div>
      <p class="muted" style="font-size:12.5px;" data-i18n="t360_empty"></p>`;
    wlApplyI18n(el);
    return;
  }
  el.innerHTML = `
    <div style="display:flex; align-items:center; gap:12px; margin-bottom:10px;">
      ${wlAvatar(e, 44)}
      <div><div style="font-size:14px; font-weight:700;">${e.name}</div><div class="muted" style="font-size:12px;">${wlRoleOf(e)}</div></div>
    </div>
    <div style="display:flex; gap:14px; margin-bottom:6px;">
      <span style="display:flex; align-items:center; gap:6px; font-size:11.5px;"><span style="width:10px; height:10px; border-radius:50%; background:var(--primary); display:inline-block;"></span><span data-i18n="t360_legend_self"></span></span>
      <span style="display:flex; align-items:center; gap:6px; font-size:11.5px;"><span style="width:10px; height:10px; border-radius:50%; background:var(--blue); display:inline-block;"></span><span data-i18n="t360_legend_others"></span></span>
    </div>
    <div style="text-align:center;">${renderRadar(scores)}</div>
    <div class="divider"></div>
    <div style="display:flex; align-items:center; gap:14px;">
      <span class="muted" style="font-size:11.5px;" data-i18n="t360_trend_label"></span>
      ${renderSparkline(scores.trend)}
      <span class="muted" style="font-size:11px;">${scores.month}</span>
    </div>`;
  wlApplyI18n(el);
}
renderDetail();

wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 2: Verify syntax**

Run:
```bash
node "<scratchpad>/check-html.js" three-sixty.html
```
Expected: `All inline scripts OK: three-sixty.html`

---

### Task 4: Full verification pass + `plan.md` update

**Files:**
- Modify: `plan.md` — add `three-sixty.html` to the "ODAMLAR" page table and a short subsection after the Recruiting write-up

- [ ] **Step 1: Re-run syntax checks**

```bash
node --check mock-data.js && node --check app.js && node --check i18n.js && echo "core OK"
node "<scratchpad>/check-html.js" three-sixty.html
```
Expected: `core OK` then `All inline scripts OK: three-sixty.html`

- [ ] **Step 2: Cross-check `data-i18n` references against `WL_DICT`**

```bash
node -e '
const fs = require("fs");
const i18nSrc = fs.readFileSync("i18n.js", "utf8");
const dictKeys = new Set([...i18nSrc.matchAll(/^\s*([A-Za-z0-9_]+):\s*\{\s*uz:/gm)].map(m => m[1]));
const src = fs.readFileSync("three-sixty.html", "utf8");
const refs = new Set();
for (const m of src.matchAll(/data-i18n="([^"]+)"/g)) refs.add(m[1]);
for (const m of src.matchAll(/data-i18n-ph="([^"]+)"/g)) refs.add(m[1]);
let missing = [];
for (const r of refs) if (r && !dictKeys.has(r)) missing.push(r);
console.log(missing.length ? missing.join("\n") : "All i18n keys referenced exist in WL_DICT");
'
```
Expected: `All i18n keys referenced exist in WL_DICT`

- [ ] **Step 3: Update `plan.md`**

Add a row to the "ODAMLAR" section of the "Sahifalar" table:

```
| `three-sixty.html` | 360° Baholash — o'zini o'zi baholashi vs boshqalar bahosi radar diagrammada, 6 oylik trend sparkline |
```

Add a short subsection after the Recruiting write-up describing the data model, the radar/sparkline SVG approach, and that it's intentionally read-only/unpersisted this round — referencing `docs/superpowers/specs/2026-07-22-three-sixty-design.md`.

- [ ] **Step 4: Manual smoke check (report to user)**

Report: opening `three-sixty.html` from the sidebar, confirming the radar chart renders two overlaid polygons for a seeded employee (e.g. `u-aziz`), confirming the sparkline draws below it, confirming search filters the employee list and clicking a name redraws the panel without a page reload, and confirming an unseeeded employee shows the empty-state message instead of a broken chart.

---

## Self-review notes

- **Spec coverage:** every bullet in `2026-07-22-three-sixty-design.md` maps to a task — data model (Task 1), nav/icon/i18n (Task 2), page + SVG rendering (Task 3), verification (Task 4).
- **No placeholders:** all steps contain literal code.
- **Type/name consistency:** `WL_360_CRITERIA`/`WL_360_SCORES`/`wlHas360` used identically across Tasks 1 and 3; the 5 criteria strings match between the seed data (implicitly, since `self`/`others` are positional arrays) and the axis labels drawn from `WL_360_CRITERIA` directly (no duplication/drift risk since both radar-axis labels and per-criterion scores are keyed by the same array's index order).
