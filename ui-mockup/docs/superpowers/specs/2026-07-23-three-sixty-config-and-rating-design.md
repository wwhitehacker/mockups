# 360° — configurable criteria, rater rules, and real ratings

Date: 2026-07-23

## Purpose

Turn the existing read-only `three-sixty.html` (built 2026-07-22, hardcoded
`WL_360_CRITERIA`/`WL_360_SCORES`) into an actually configurable and interactive
system: Owner configures the evaluation criteria and who is allowed to evaluate
whom, and Compass gains a real "submit a rating" flow instead of only displaying
pre-seeded numbers.

## Scope decisions (confirmed with user during brainstorming)

- **Rater eligibility is rule-based, not a manual assignment matrix**: Owner
  toggles 3 boolean rules — manager↔report, peers in the same `dept`, RM↔assigned
  employee. Eligibility is derived live from each employee's existing
  `manager`/`dept`/`rm` fields; no new per-employee assignment table. Self-
  assessment is always allowed regardless of these toggles.
- **Criteria become an Owner-editable catalog**, added as a 5th tab ("360°
  Baholash") in `owner/settings.html`, reusing that page's established
  list+add/edit/delete-modal pattern (same shape as its Badge/Certificate/Discount
  tabs) — not the repeatable-rows-within-one-form pattern used in
  `owner/surveys.html` (that pattern fit building one survey's criteria set as a
  sub-part of a larger form; here criteria are themselves the top-level catalog).
- **Criterion color reuses the existing pal-picker system** (`wlPalPickerHtml`/
  `wlPalPickerInit`, `WL_PICKABLE_PALS`) instead of the bespoke `WL_360_COLORS`
  CSS-variable array from the previous round — for consistency with every other
  color picker in the app. Charts need raw color values (SVG `fill`/`stroke`,
  inline styles), so a small shared lookup (`WL_PAL_HEX`) resolves a `pal` class
  name to its actual hex value.
- **Ratings are anonymous**: `raterEmpId` is stored in the data (so eligibility/
  duplicate-submission logic works), but no UI anywhere shows who submitted a
  given rating — a target only ever sees the aggregate "others" average.
- **Resubmittable, not historical**: submitting again for the same (rater,
  target) pair overwrites the previous entry — there is one current rating per
  pair, not a log of every past submission.
- **Trend sparkline stays a separate, still-seeded cosmetic feature** — explicitly
  NOT derived from real `WL_360_RESPONSES` in this round. This is a deliberate
  scope boundary (building real historical monthly snapshots of aggregated
  responses is out of scope), not an oversight.
- **Viewing is unrestricted** (unchanged from the previous round) — anyone can
  browse anyone's results on `three-sixty.html`. Only *evaluating* (submitting a
  rating) is gated by the rater-eligibility rules.

## Data model (`mock-data.js`)

```js
WL_360_CRITERIA: [{ id, name, pal }]   // _SEED + localStorage, replaces the old string array
WL_360_RULES: { managerToReport: bool, peersSameDept: bool, rmToAssigned: bool }  // _SEED + localStorage, singleton object
WL_360_RESPONSES: [{ id, targetEmpId, raterEmpId, scores: [number, one per WL_360_CRITERIA entry, 1-10], submittedAt }]  // _SEED + localStorage
```

Helpers:
- `wlSaveCriteria360()`, `wlSave360Rules()`, `wlSaveResponses360()`.
- `wlCanEvaluate360(raterId, targetId)` — true if `raterId === targetId`
  (self-assessment), or any enabled rule matches (`target.manager === raterId`
  for `managerToReport`, `rater.dept === target.dept` for `peersSameDept`,
  `target.rm === raterId` for `rmToAssigned`).
- `wl360SelfResponse(targetId)` — the response where `raterEmpId === targetEmpId`.
- `wl360OthersAverage(targetId)` — per-criterion average across all responses
  where `raterEmpId !== targetEmpId`, or `null` if none exist yet.
- `wlSubmit360(targetId, raterId, scores)` — upserts (by `targetEmpId`+
  `raterEmpId`) into `WL_360_RESPONSES`, saves.
- `WL_PAL_HEX` (in `app.js`, since it's a general-purpose pal→color lookup, not
  360-specific) — `{'': 'var(--primary)', 'pal-2': '#5b6472', 'pal-3': '#3f6b8f',
  'pal-4': '#4a7a6b', 'pal-5': '#6e5a86', 'pal-6': '#7a6350'}`, matching the exact
  hex values already defined for `.avatar.pal-*` in `styles.css`.

**Migration of existing seed data**: the previous round's `WL_360_SCORES` (self/
others arrays for `u-aziz`/`u-otabek`/`u-nigora`/`u-madina`) is converted into
equivalent `WL_360_RESPONSES` seed entries — one self-assessment response per
employee, plus 1-2 "other" responses each (from a plausible rater per the new
rules, e.g. a manager or same-dept peer) so the demo continues to show a
populated others-average out of the box. The old `WL_360_SCORES`/`WL_360_COLORS`
constants are removed entirely (superseded).

## Owner: `owner/settings.html` — new "360° Baholash" tab

- Criteria list (name, color swatch, edit/delete) + "+ Yangi mezon" opening a
  modal (name input + `wlPalPickerHtml`/`wlPalPickerInit`), same shape as the
  existing Badge/Certificate/Discount tabs' add/edit modal.
- Below the list, a small "Baholovchi qoidalari" card with 3 checkboxes bound to
  `WL_360_RULES` fields + a Save button (`wlSave360Rules()` + toast).

## Compass: `three-sixty.html` — evaluate flow

- When the selected employee is eligible per `wlCanEvaluate360(WL_ME_ID,
  selectedId)` (including always-true self-assessment), a "Baholash" button
  appears next to their name.
- Clicking it opens a modal with one 1-10 range slider per `WL_360_CRITERIA`
  entry (same slider UI already used in `surveys.html`'s rating-type
  participation flow), pre-filled with the rater's own existing response to that
  target if one exists (so re-rating starts from your last submission, not from
  scratch). Submit calls `wlSubmit360()`, closes the modal, re-renders the detail
  panel (so a self-assessment or new "others" data point shows up immediately).
- The results panel (radar/bar/gap charts + numeric list) now reads
  `wl360SelfResponse()`/`wl360OthersAverage()` instead of the old static
  `WL_360_SCORES[empId]`. If neither exists yet, the existing empty-state message
  is shown; if only one of the two exists, that half of the comparison is shown
  and the other half rendered as "Hali baholanmagan" rather than a zero/blank chart.

## Explicitly out of scope

- No manual per-employee rater assignment table — only the 3 rule toggles.
- No real notification when someone becomes eligible to rate you.
- No historical response log / audit trail (resubmission overwrites).
- No change to the trend sparkline's data source (stays seeded, not
  response-derived).
- No change to who can *view* results (still unrestricted, as before).
