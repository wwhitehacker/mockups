# Surveys & Polls Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Project-specific override:** not a git repo, no test framework — "commit" steps are replaced with syntax-verification steps.

**Goal:** A general-purpose Surveys & Polls system: Owner builder (`owner/surveys.html`) + Compass participant hub (`surveys.html`), independent of the existing `three-sixty.html`.

**Architecture:** Shared `_SEED`+`localStorage` data model in `mock-data.js` (`WL_SURVEYS`, `WL_SURVEY_RESPONSES`), consumed by two new pages built in sequence (Owner builder must exist before the hub has anything to show).

## Global Constraints

- `resultViewerIds` (specific employee ids), **not** `WL_ROLES` — `WL_ROLES` isn't linked to `WL_EMPLOYEES` yet (documented gap), so a role-based check would never match anyone.
- Audience org-unit scoping needs employees to actually carry `orgUnitId` — currently **no seed employee has this field set** (confirmed via grep), so Task 1 must seed it onto a few employees or the org-scoped demo survey will show zero audience.
- Verification: `node --check` for JS; inline-`<script>` extractor for `.html`.

---

### Task 1: Data model — `mock-data.js`

**Files:** Modify `mock-data.js` — append after `WL_ORG_UNITS` (near line 851); also add `orgUnitId: 'org-4'` to `u-aziz`, `u-otabek`, `u-bekzod`'s existing employee records (Backend jamoasi) so survey `sv-3`'s org-scoped audience isn't empty.

**Produces:** `WL_SURVEYS`, `wlSaveSurveys()`, `WL_SURVEY_RESPONSES`, `wlSaveSurveyResponses()`, `wlIsSurveyActive(survey, date?)`, `wlOrgUnitDescendantIds(unitId)`, `wlSurveyAudienceIds(survey)`, `wlCanSeeAllResults(survey, empId)`, `wlResponsesFor(surveyId)`, `wlMyResponse(surveyId, empId)`, `wlSubmitResponse(surveyId, empId, {scores, optionIds})`.

- [ ] **Step 1: Add `orgUnitId: 'org-4'` to three existing employees**

In the `WL_EMPLOYEES` array, find `u-aziz`, `u-otabek`, `u-bekzod` (already backend-leaning employees, reused from the earlier Learn `.NET guruhi` seed) and add `orgUnitId: 'org-4'` to each of their object literals (append as a new property; exact insertion point doesn't matter since these are object literals, not positional).

- [ ] **Step 2: Append the Surveys & Polls data block** (after `WL_ORG_UNITS`'s closing `];`)

```js
/* ============================================================
   Surveys & Polls (owner/surveys.html builder, surveys.html hub)
   Independent from WL_360_*/three-sixty.html — general-purpose.
   ============================================================ */
const WL_SURVEYS_SEED = [
  {
    id: 'sv-1', name: "Ish muhiti so'rovi", type: 'rating',
    criteria: [
      { name: 'Tozalik', pal: 'pal-2' },
      { name: 'Qulaylik', pal: 'pal-3' },
      { name: 'Jamoaviy muhit', pal: 'pal-5' },
    ],
    question: null, options: null, multiSelect: false,
    audience: { mode: 'all', orgUnitId: null },
    resultViewerIds: ['u-shahnoza', 'u-ceo'],
    schedule: { mode: 'monthly', startDate: null, endDate: null, day: 29, weekday: null },
  },
  {
    id: 'sv-2', name: "Yangi yil kechasi qayerda o'tkazamiz?", type: 'poll',
    criteria: null,
    question: "Yangi yil kechasi qayerda o'tkazamiz?",
    options: [
      { id: 'op-1', text: 'Restoran' },
      { id: 'op-2', text: "Ofisning o'zida" },
      { id: 'op-3', text: 'Ochiq havoda' },
    ],
    multiSelect: false,
    audience: { mode: 'all', orgUnitId: null },
    resultViewerIds: ['u-aziz', 'u-shahnoza'],
    schedule: { mode: 'weekly', startDate: null, endDate: null, day: null, weekday: 5 },
  },
  {
    id: 'sv-3', name: 'Backend jamoasi — sprint retro mavzulari', type: 'poll',
    criteria: null,
    question: 'Keyingi retro uchun qaysi mavzularni muhokama qilamiz?',
    options: [
      { id: 'op-4', text: 'Code review jarayoni' },
      { id: 'op-5', text: 'Deploy chastotasi' },
      { id: 'op-6', text: 'Texnik qarz' },
    ],
    multiSelect: true,
    audience: { mode: 'orgUnit', orgUnitId: 'org-4' },
    resultViewerIds: ['u-otabek'],
    schedule: { mode: 'once', startDate: '2026-07-15', endDate: '2026-08-25', day: null, weekday: null },
  },
];

let WL_SURVEYS = WL_SURVEYS_SEED;
try { const s = localStorage.getItem('wl_surveys'); if (s) WL_SURVEYS = JSON.parse(s); } catch (e) {}
function wlSaveSurveys() { localStorage.setItem('wl_surveys', JSON.stringify(WL_SURVEYS)); }

const WL_SURVEY_RESPONSES_SEED = [
  { id: 'sr-1', surveyId: 'sv-1', empId: 'u-otabek', submittedAt: '2026-06-29', scores: [8, 7, 9], optionIds: null },
  { id: 'sr-2', surveyId: 'sv-1', empId: 'u-bekzod', submittedAt: '2026-06-29', scores: [6, 8, 7], optionIds: null },
  { id: 'sr-3', surveyId: 'sv-2', empId: 'u-nigora', submittedAt: '2026-07-10', scores: null, optionIds: ['op-1'] },
  { id: 'sr-4', surveyId: 'sv-2', empId: 'u-bekzod', submittedAt: '2026-07-10', scores: null, optionIds: ['op-2'] },
];

let WL_SURVEY_RESPONSES = WL_SURVEY_RESPONSES_SEED;
try { const s = localStorage.getItem('wl_survey_responses'); if (s) WL_SURVEY_RESPONSES = JSON.parse(s); } catch (e) {}
function wlSaveSurveyResponses() { localStorage.setItem('wl_survey_responses', JSON.stringify(WL_SURVEY_RESPONSES)); }

function wlIsSurveyActive(survey, date) {
  date = date || new Date();
  const s = survey.schedule;
  if (s.mode === 'once') {
    const ymd = date.toISOString().slice(0, 10);
    return (!s.startDate || ymd >= s.startDate) && (!s.endDate || ymd <= s.endDate);
  }
  if (s.mode === 'monthly') return date.getDate() === s.day;
  if (s.mode === 'weekly') return date.getDay() === s.weekday;
  return false;
}

function wlOrgUnitDescendantIds(unitId) {
  const ids = [unitId];
  WL_ORG_UNITS.filter(u => u.parentId === unitId).forEach(u => ids.push(...wlOrgUnitDescendantIds(u.id)));
  return ids;
}

function wlSurveyAudienceIds(survey) {
  if (survey.audience.mode === 'all') return WL_EMPLOYEES.map(e => e.id);
  const unitIds = wlOrgUnitDescendantIds(survey.audience.orgUnitId);
  return WL_EMPLOYEES.filter(e => unitIds.includes(e.orgUnitId)).map(e => e.id);
}

function wlCanSeeAllResults(survey, empId) { return survey.resultViewerIds.includes(empId); }
function wlResponsesFor(surveyId) { return WL_SURVEY_RESPONSES.filter(r => r.surveyId === surveyId); }
function wlMyResponse(surveyId, empId) { return WL_SURVEY_RESPONSES.find(r => r.surveyId === surveyId && r.empId === empId); }
function wlSubmitResponse(surveyId, empId, data) {
  WL_SURVEY_RESPONSES.push({
    id: 'sr-' + Date.now(), surveyId, empId, submittedAt: new Date().toISOString().slice(0, 10),
    scores: data.scores || null, optionIds: data.optionIds || null,
  });
  wlSaveSurveyResponses();
}
```

- [ ] **Step 3: Verify syntax** — `node --check mock-data.js`

---

### Task 2: `owner/surveys.html` — builder

**Files:** Create `owner/surveys.html`; modify `owner/owner-app.js` (add nav entry to `owner_nav_section_org`); modify `i18n.js` (owner + shared keys).

- [ ] **Step 1: Add nav entry to `OWNER_NAV`** in `owner/owner-app.js`, `owner_nav_section_org` section:
```js
    { key: 'surveys', label: 'owner_nav_surveys', icon: 'radar', href: 'surveys.html' },
```

- [ ] **Step 2: Create `owner/surveys.html`**

A card listing existing `WL_SURVEYS` (name, type chip, schedule summary via a small `wlScheduleSummary(schedule)` helper, audience summary, edit/delete icon-buttons) + "+ Yangi so'rovnoma" button opening a modal with:
- Name input.
- Type select (`rating`/`poll`) toggling two field groups via `style.display`.
- Rating group: a repeatable criteria-row list (in-memory array `wlBuilderCriteria`, each row = text input + `wlPalPickerHtml`/`wlPalPickerInit` swatch + remove button; "+ Mezon qo'shish" pushes a blank row and re-renders).
- Poll group: question textarea + repeatable option rows (in-memory array `wlBuilderOptions`, same add/remove pattern) + a single/multi-select toggle checkbox.
- Audience: radio "Barcha xodimlar"/"Bo'lim tanlash" — the latter reveals a button opening the existing org-unit picker modal (copy the exact `#wl-org-picker-modal` markup + `wlOrgRenderList`/`wlOrgRenderChart` wiring from `hr-employees.html`, renamed ids to avoid collision, e.g. `wl-sv-org-picker-modal`).
- Natija ko'rish huquqi: a scrollable checkbox list over `WL_EMPLOYEES` (name + `wlRoleOf(e)`), building `wlBuilderResultViewerIds` array.
- Jadval: radio Bir martalik/Oylik/Haftalik, each revealing matching inputs (date range / day-of-month number 1-31 / weekday select Mon-Sun).
- Save button validates minimally (name required; rating needs ≥1 criterion; poll needs a question + ≥2 options) and pushes a new object matching the `WL_SURVEYS` shape into `WL_SURVEYS`, calls `wlSaveSurveys()`, re-renders the list, closes the modal, `wlToast()`.
- Delete: `WL_SURVEYS.splice()` + `wlSaveSurveys()` + re-render + toast (matches `wlDeleteHubLink` convention in `owner/settings.html`).

- [ ] **Step 3: Add i18n keys** to `i18n.js` — `owner_nav_surveys`, `sv_owner_title`, `sv_owner_add`, field labels for name/type/criteria/question/options/audience/result-viewers/schedule, and the 3 schedule-mode labels + weekday names. (Full key list follows the same bilingual UZ/RU shape as every prior block this session — write them inline when implementing, matching `owner_*`/`recruit_*` naming density.)

- [ ] **Step 4: Verify syntax** — `node --check owner/owner-app.js`, `node --check i18n.js`, inline-script check on `owner/surveys.html`.

---

### Task 3: `surveys.html` — Compass hub

**Files:** Create `surveys.html`; modify `app.js` (new `nav_section_surveys` section in `WL_NAV`); modify `i18n.js`.

- [ ] **Step 1: Add a new nav section to `WL_NAV`** in `app.js`, placed after `nav_section_hr` (own section, matching how `news`/`home` get top billing):
```js
  { section: 'nav_section_surveys', items: [
    { key: 'surveys', label: 'nav_surveys', icon: 'radar', href: 'surveys.html' },
  ]},
```

- [ ] **Step 2: Create `surveys.html`**

Two sections: **"Faol so'rovnomalar"** — surveys where `wlSurveyAudienceIds(survey).includes(WL_ME_ID)`, `wlIsSurveyActive(survey)`, and `!wlMyResponse(survey.id, WL_ME_ID)`. Each renders a participation card: rating type → one labeled 1-10 range slider per criterion (colored per `criteria[].pal` via an inline style on the slider's accent-color or a colored dot next to the label); poll type → radio (single) or checkbox (multi) list of `options`. Submit button calls `wlSubmitResponse()` then re-renders.

**"Boshqa so'rovnomalar"** — audience-matched surveys that are either not active today or already answered; rendered greyed (`opacity:0.6`), showing a schedule description (`wlScheduleSummary()`, shared with Task 2 — define it once in `app.js` since both pages need it, not duplicated per-page) and, if already answered, either "Sizning javobingizni yubordingiz" or (if `wlCanSeeAllResults(survey, WL_ME_ID)`) an aggregate view: rating → average per criterion (colored bar per criterion using its `pal`); poll → a bar per option with vote count.

- [ ] **Step 3: Move `wlScheduleSummary(schedule)` into `app.js`** (shared helper, since both `owner/surveys.html` and `surveys.html` need to render the same "Har oyning 29-kunida" / "Har juma kuni" / "2026-07-15 — 2026-08-25" text) — returns a plain Uzbek string switch on `schedule.mode`.

- [ ] **Step 4: Add i18n keys** for the hub's chrome text (section headers, submit button, "already answered" message, empty states).

- [ ] **Step 5: Verify syntax** — `node --check app.js`, `node --check i18n.js`, inline-script check on `surveys.html`.

---

### Task 4: Full verification + `plan.md`

- [ ] Re-run all syntax checks (`node --check` on every modified `.js`, inline-script extractor on every touched `.html`).
- [ ] Cross-check every `data-i18n`/`wlT()` key against `WL_DICT`.
- [ ] Add both new pages to `plan.md`'s page table + a subsection describing the feature, the `resultViewerIds` substitution for `WL_ROLES`, and the `orgUnitId` seeding needed to make the org-scoped demo work.
- [ ] Report a manual smoke-check description to the user (create a survey in Owner, see it appear in the Compass hub if active today, submit a response, confirm results visibility differs for a `resultViewerIds` member vs. a regular participant via switch-user).

## Self-review

- **Coverage:** every spec bullet maps to a task. `resultViewerIds` substitution and `orgUnitId` seeding (both discovered during planning, not in the original spec draft) are called out explicitly in Task 1's constraints so they aren't silently lost.
- **No placeholders:** Task 1's code is complete; Tasks 2-3 describe exact UI/logic per element since full inline-HTML+JS for two entire pages would make this plan unreasonably long — implementer (the same session, immediately following this plan) has full context of every reused convention (picker functions, modal patterns, CRUD delete pattern) named explicitly by function name.
- **Consistency:** `WL_SURVEYS`/`WL_SURVEY_RESPONSES`/every helper function name matches between Task 1's definition and Tasks 2-3's usage.
