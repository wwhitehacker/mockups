# 360° employee evaluation — design

Date: 2026-07-22

## Purpose

A new standalone page (`three-sixty.html`) visualizing 360-degree employee
evaluations — self-assessment vs. an aggregated "others" score (manager/peer/
subordinate averaged) across five criteria, displayed as a radar/spider chart, with
a small trend sparkline for the last 6 months. Mockup only — read-only visualization
of seeded mock data, no rating-submission form in this round.

## Scope decisions (confirmed with user during brainstorming)

- **Standalone page**, not a tab on existing profile pages — added to `nav_section_people`
  (after `certificates.html`), since it's its own distinct concept, not a facet of an
  existing profile view.
- **Single-page interaction, no navigation**: an employee list (same search
  interaction as `directory.html`) on one side; clicking a name re-renders the chart
  panel in place via JS — no `?id=` page hop. Chosen for a snappier, more
  "instrument-like" feel appropriate to the visual ambition of this feature.
- **Radar chart axes = rating criteria, not rater types**: 5 axes, one per
  criterion (Liderlik, Muloqot, Jamoaviy ish, Texnik ko'nikmalar, Mas'uliyat) — not
  one axis per rater group. 5 axes × 72° apart sum to exactly 360°, which the design
  leans into visually (see Visual identity below).
- **Two overlaid series per employee**: "O'zini o'zi baholashi" (self) and "Boshqalar
  bahosi" (others, pre-averaged across manager/peer/subordinate in the mock data —
  no separate per-rater-type breakdown is stored or shown). The gap between the two
  polygons is the point of the feature.
- **Monthly cycle, simplified**: only the latest month's radar is drawn at full
  detail; a small sparkline below shows the last 6 months' overall average score.
  No month-picker/full history browsing in this round.
- **Read-only, no input form**: no self/manager/peer/subordinate rating-submission
  UI in this round — purely a visualization of pre-seeded mock results. Explicitly
  confirmed with the user to keep scope to the visual deliverable.
- **Honest empty state for unseeeded employees**: only a handful of employees get
  full mock 360° history (matching how `index.html` already gates Career/Skills/
  Portfolio behind `wlIsDemoMe` rather than fabricating data for all 10 employees).
  Employees without seed data show "Bu xodim uchun hali 360° baholash o'tkazilmagan."
- **Visual identity**: the page leans on the fact that this app is literally named
  "Compass" and a compass reads a full 360° circle. The page header includes a
  circular dial/ring mark (tick marks, like a compass rose) with "360°" set inside
  it. The radar chart itself uses a circular grid (concentric rings + spokes)
  rather than a plain pentagon-grid look, reinforcing the same motif.

## Data model (`mock-data.js`)

No `_SEED`/`localStorage` persistence needed — this is read-only, un-editable mock
data in this round (unlike every other catalog added this project, which needs
persistence because it's user-editable; this one currently is not).

```js
const WL_360_CRITERIA = ['Liderlik', 'Muloqot', 'Jamoaviy ish', 'Texnik ko\'nikmalar', 'Mas\'uliyat'];

const WL_360_SCORES = {
  // empId: { self: [5 numbers 1-10, one per WL_360_CRITERIA entry, in order],
  //          others: [5 numbers 1-10, same order],
  //          month: 'YYYY-MM' (latest evaluated month),
  //          trend: [6 numbers 1-10, oldest→newest, overall average per month] }
};
```

Helper: `wlHas360(empId)` → `empId in WL_360_SCORES`.

**Seed data**: full entries for 3–4 employees (e.g. `u-aziz`, `u-otabek`, `u-nigora`,
`u-madina` — reusing names already established as "demo-rich" employees elsewhere in
this project, e.g. `u-aziz` already has full Career/Skills/Portfolio data in
`index.html`). Every other employee in `WL_EMPLOYEES` intentionally has no entry.

## Page: `three-sixty.html`

- Added to `WL_NAV`'s `nav_section_people` (after `certificates.html`).
- **Header**: page title + a circular SVG dial mark (tick marks around a ring,
  "360°" centered inside) as the section's visual signature.
- **Body — two-column layout**:
  - Left: searchable employee list (text input filters by name, same interaction
    pattern as `directory.html`'s search box), each row clickable.
  - Right: detail panel for the selected employee (defaults to the first seeded
    employee on page load). Contains:
    - Name/avatar header.
    - The radar chart: inline SVG, circular grid (concentric rings at 20/40/60/80/
      100%, five spokes at 72° apart labeled with `WL_360_CRITERIA`), two overlaid
      filled polygons (self vs. others) in distinct colors, with a small legend.
    - Below the chart: a sparkline (small inline SVG polyline) of `trend`, labeled
      "So'nggi 6 oy" with the latest month label (`month`) shown next to it.
    - If the selected employee has no `WL_360_SCORES` entry: the chart area is
      replaced with the empty-state message instead of a broken/empty chart.

## Rendering approach (inline SVG, no library)

Both charts are computed with plain trigonometry in a `<script>` block:
- Radar polygon points: for criterion index `i` (0-based, 5 total), angle =
  `-90 + i * 72` degrees (start pointing up, matching a compass-style "north"
  orientation), point radius scaled by `score / 10` against a fixed chart radius.
  `x = cx + r * cos(angle)`, `y = cy + r * sin(angle)` (angle in radians).
- Sparkline: evenly spaced x-coordinates across `trend.length` points, y scaled
  against a fixed height by score/10, rendered as a single `<polyline>`.

## i18n & nav

New nav key `nav_three_sixty`. Chrome text (title, empty state, "So'nggi 6 oy"
label, legend labels) gets bilingual UZ/RU keys. `WL_360_CRITERIA` labels are
Uzbek-only mock content (like other free-text catalog entries in this project).

## Explicitly out of scope

- No rating-submission form (self/manager/peer/subordinate input) — visualization only.
- No month-by-month history browsing — only latest snapshot + 6-month sparkline.
- No per-rater-type breakdown in the chart (only self vs. pre-averaged others).
- No connection to `feedback.html` (1:1) or Level-Up — this is a distinct, separate
  evaluation concept per the user's explicit framing during the initial explanation.
