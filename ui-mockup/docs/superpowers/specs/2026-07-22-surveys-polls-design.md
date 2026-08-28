# Surveys & Polls platform — design

Date: 2026-07-22

## Purpose

A new, general-purpose "Surveys & Polls" (So'rovnomalar) system spanning both
platforms: Compass Owner gets a builder for creating recurring or one-time
surveys/polls (rating-criteria style or simple choice polls), and Compass gets a
participant-facing hub where employees see, respond to, and (if their role
permits) view aggregate results. Mockup only — no backend, no real notification
delivery, no build step.

## Scope decisions (confirmed with user during brainstorming)

- **Independent of the existing "360°" feature**: `three-sixty.html` and its
  `WL_360_CRITERIA`/`WL_360_SCORES` are untouched. This system is for *other*
  surveys/polls, not a replacement or generalization of 360°. Explicitly confirmed
  after initially proposing the opposite.
- **Two survey types**:
  1. **Baholash (rating)** — a list of criteria (name + color), each rated 1-10 by
     the respondent. Same interaction shape as 360° conceptually, but standalone
     data and usable for any topic (e.g. "Ish muhiti so'rovi").
  2. **Poll** — one question + a list of options, single- or multi-select voting.
- **Audience is configurable per survey**: "Barcha xodimlar" (all employees) or a
  specific organization unit (reusing the existing `WL_ORG_UNITS` picker UI already
  built for `hr-employees.html`'s org-unit field — same modal, pick mode).
- **Results visibility, corrected during implementation planning**: the original
  plan tied this to `WL_ROLES`/`WL_POSITIONS` (Owner's RBAC role system). That
  system is **not actually linked to `WL_EMPLOYEES`** yet — employees only carry a
  free-text `role` (job title string), not a role-id; real RBAC sync is already a
  separate, deferred sub-project per `plan.md`'s open questions. Wiring survey
  visibility to it would produce a check that can never actually match anyone.
  Substituted with a **direct employee picker**: each survey has a
  `resultViewerIds: [empId]` list — those specific people see everyone's results
  (aggregate + individual); everyone else sees only their own submitted response.
  Functionally the same real-world outcome the user asked for ("HR yoki CEO
  ko'radi") — pick the actual HR/CEO employees — just built on data that exists.
- **Three schedule modes**, chosen per survey:
  1. **Bir martalik (once)** — active between a fixed `startDate` and `endDate`.
  2. **Oylik (monthly)** — active on a specific day-of-month (e.g. the 29th) every month.
  3. **Haftalik (weekly)** — active on a specific day-of-week (e.g. Friday) every week.
  "Active" is computed live against the real current date (`new Date()`), matching
  how `calendar.html` already treats "today" — no separate mock clock.
- **Compass hub shows both active and non-active-today surveys**: since this
  project's "today" is whatever date it's actually opened on, showing *only*
  currently-active surveys would make the page look empty most days. The hub
  therefore lists **Faol** (respondable today) and **Boshqalar** (scheduled but not
  today — shown greyed out with their schedule description, not respondable) so the
  feature always has something to look at.
- **Build order**: Owner builder (Phase 1) before the Compass hub (Phase 2) — the
  hub has nothing to show without survey data existing first.

## Data model (`mock-data.js`)

Same `_SEED` + `let` + `wlSave*()` `localStorage`-persistence pattern used
throughout this project.

```js
WL_SURVEYS: [{
  id, name, type: 'rating' | 'poll',
  // type === 'rating':
  criteria: [{ name: string, pal: string }],   // pal = existing palette class, e.g. 'pal-1'
  // type === 'poll':
  question: string,
  options: [{ id: string, text: string }],
  multiSelect: boolean,
  // shared:
  audience: { mode: 'all' | 'orgUnit', orgUnitId: string | null },
  resultViewerIds: [empId: string],            // specific employees who see everyone's results
  schedule: {
    mode: 'once' | 'monthly' | 'weekly',
    startDate: 'YYYY-MM-DD' | null,            // 'once' only
    endDate: 'YYYY-MM-DD' | null,               // 'once' only
    day: number | null,                         // 'monthly' only, 1-31
    weekday: number | null,                     // 'weekly' only, 0=Sunday..6=Saturday
  },
}]

WL_SURVEY_RESPONSES: [{
  id, surveyId, empId, submittedAt: 'YYYY-MM-DD',
  scores: [number] | null,      // rating type: one 1-10 score per criterion, same order
  optionIds: [string] | null,   // poll type: selected option id(s)
}]
```

Helper functions (`mock-data.js`):
- `wlIsSurveyActive(survey, date = new Date())` — evaluates the schedule mode against `date`.
- `wlSurveyAudienceIds(survey)` — resolves `audience` to a concrete list of employee ids
  (all employees, or everyone under the chosen org unit — reusing the existing
  `WL_ORG_UNITS` tree-descendant logic already used elsewhere).
- `wlCanSeeAllResults(survey, empId)` — true if `empId` is in `survey.resultViewerIds`.
- `wlResponsesFor(surveyId)`, `wlMyResponse(surveyId, empId)`.
- `wlSubmitResponse(surveyId, empId, {scores, optionIds})` / `wlSaveSurveys()` / `wlSaveSurveyResponses()`.

**Seed data**: 3 surveys — one rating-type ("Ish muhiti so'rovi", 3 criteria with
distinct colors, monthly on the 29th, all employees, `resultViewerIds: ['u-shahnoza', 'u-ceo']`
— the actual HR Manager and CEO employees), one poll ("Yangi yil kechasi qayerda
o'tkazamiz?", 3 options, single-select, weekly on Friday for demo variety, all
employees, `resultViewerIds` includes `WL_ME_ID`'s seed identity `u-aziz` too so the
demo user can see aggregate results without switching users), one poll scoped to a
single org unit (multi-select, one-time date range). A handful of seed
`WL_SURVEY_RESPONSES` so the results view has something to aggregate.

## Phase 1 — Compass Owner: `owner/surveys.html`

- New Owner nav entry (matches `owner/roles.html`/`owner/settings.html` conventions).
- List of existing surveys/polls as cards: name, type chip, schedule summary
  (e.g. "Har oyning 29-kunida"), audience summary, edit/delete.
- "+ Yangi so'rovnoma" opens a modal:
  - Name, type select (Baholash / Poll) — toggles which fields below show.
  - Baholash: repeatable criteria rows (text input + color-picker, add/remove),
    reusing `wlPalPickerHtml`/`wlPalPickerInit` from `app.js`.
  - Poll: question text + repeatable option rows (add/remove), single/multi-select toggle.
  - Audience: radio "Barcha xodimlar" / "Bo'lim tanlash" — the latter opens the
    existing org-unit picker modal (list/chart tabs, same as `hr-employees.html`).
  - Natija ko'rish huquqi: a searchable multi-select checkbox list over
    `WL_EMPLOYEES` (pick the specific people who see everyone's results —
    e.g. the HR Manager and CEO).
  - Jadval: radio Bir martalik/Oylik/Haftalik, each revealing its own fields
    (date range inputs / day-of-month number input / weekday select).
  - Save persists via `wlSaveSurveys()`.

## Phase 2 — Compass: `surveys.html`

- New nav entry, new nav section "So'rovnomalar" (or folded into an existing
  section — placed as its own section for visibility, matching how `news`/`home`
  get their own top section).
- Two lists: **Faol so'rovnomalar** (from `wlIsSurveyActive` + audience match +
  `wlMyResponse` not yet submitted) — each opens a participation view inline
  (rating: one 1-10 slider or star-row per criterion, colored per `criteria[].pal`;
  poll: radio or checkbox list of options depending on `multiSelect`) with a Submit
  button calling `wlSubmitResponse()`. **Boshqa so'rovnomalar** — audience-matched
  but not active today (or already responded), shown greyed with their schedule
  description, not interactive.
- After submitting (or if already submitted), the card shows either "Sizning
  javobingiz" (own submission only) or, if `wlCanSeeAllResults()` is true for
  `WL_ME_ID`, an aggregate view: for rating — average per criterion; for poll — a
  bar per option with vote count/percentage.

## i18n & nav

New nav keys for both the Owner entry and the Compass entry. All chrome text
bilingual UZ/RU. Survey/poll names, criteria names, poll questions/options are
Uzbek-only mock content (free-text, per project convention).

## Explicitly out of scope

- No real push notifications when a survey becomes active — the hub page is the
  only place surveys are surfaced (matches how `hr-reminders.html` is already
  documented as "boshqaruv oynasi" only, no real push infra in this project).
- No editing/withdrawing an already-submitted response.
- No per-criterion or per-option analytics beyond simple averages/counts (no
  breakdown by department, trend-over-time, etc.).
- No changes to `three-sixty.html` or its data model.
