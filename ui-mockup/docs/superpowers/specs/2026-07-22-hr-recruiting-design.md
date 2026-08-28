# HR Recruiting — AI-sourced candidates design

Date: 2026-07-22

> **Revised same-day, post-implementation:** after the first version was built, the
> user corrected two points: (1) an always-visible "AI activity log" is not wanted —
> removed entirely; (2) the AI does not send offers autonomously — it only *finds*
> candidates, and HR sends the offer via a manual button. This document reflects the
> **final, corrected** design; see the note inline where each point changed.

## Purpose

A new HR-facing "Recruiting" page (`hr-recruiting.html`) that shows two related but
distinct candidate pipelines: candidates an AI sourcing agent found on external
channels (HH.uz, an "IT Jobs" Telegram channel) whose skills match the company's
currently open vacancies, and candidates who applied directly to the company's own
vacancy listing on those channels. Mockup only — no real scraping/API integration,
no build step, no backend. Matches the shape of other HR admin pages (`hr-inbox.html`,
`hr-employees.html`).

## Scope decisions (confirmed with user during brainstorming)

- **No live external integration**: HH.uz/Telegram sourcing is presented as
  believable seeded mock data, not a real integration. Confirmed explicitly with the
  user given this project has no backend.
- **Technology matching source**: technologies come from **each vacancy's own tech
  tags** (`WL_VACANCIES[].techTags`), not a separate globally-configured tracked-tech
  list — simpler, no new settings surface needed.
- **No activity log** *(corrected after initial build)*: the page does **not** show
  an automatic "what the AI did" log/timeline. The AI's role is implicit — it
  populates the sourced-candidates list; nothing more is shown about its activity.
- **AI sources, HR decides** *(corrected after initial build)*: the AI agent does
  **not** send offers on its own. Sourced candidates start at `status: 'found'` — HR
  reviews them and clicks "Taklif yuborish" (Send offer) to move a candidate to
  `'offered'`. Only after that does HR record the candidate's response
  (`'interested'`/`'declined'`/`'no_response'`).
- **Two distinct pipelines**, both requested explicitly by the user:
  1. **Sourced candidates** (`WL_SOURCED_CANDIDATES`) — outbound: AI found them on an
     external channel; HR decides whether/when to send an offer.
  2. **Applications** (`WL_APPLICATIONS`) — inbound, candidates who applied directly
     to the company's own vacancy listing on that external channel. Several
     candidates can apply to the same vacancy. Explicitly requested so the user can
     track "candidates who applied to our own open vacancies" as well as
     agent-sourced ones, for full visibility into the process.
- **Status changes are real, not decorative**: unlike `hr-inbox.html`'s approve/reject
  (which only fades the row, no persistence), both pipelines here persist status
  changes to `localStorage` — the user explicitly wants to "fully track the process."
- **Button convention**: sourced-candidate outcome buttons follow the
  `approve`/`reject` visual convention already established in `hr-inbox.html`
  (primary + plain button pair), but actually mutate and save state.

## Data model (`mock-data.js`)

Same `_SEED` + `let` + `wlSave*()` `localStorage`-persistence pattern used throughout
this project (`WL_BUILDINGS`, `WL_BADGES`, `WL_NEWS`, `WL_LEARN_GROUPS`, etc.).

```js
// Existing WL_VACANCIES gains a techTags field per entry:
WL_VACANCIES: [{ id, title, titleRu, dept, location, type, techTags: [string] }]

WL_SOURCED_CANDIDATES: [{
  id, name, source: 'hh.uz' | 'telegram', vacancyId,
  techTags: [string], experienceYears: number, location: string,
  foundDate: 'YYYY-MM-DD',
  status: 'found' | 'offered' | 'interested' | 'declined' | 'no_response', // starts 'found'
}]

WL_APPLICATIONS: [{
  id, name, source: 'hh.uz' | 'telegram', vacancyId,
  appliedDate: 'YYYY-MM-DD', note: string, // short free-text, e.g. self-summary
  status: 'new' | 'reviewing' | 'interview' | 'hired' | 'rejected', // starts 'new'
}]
```

Helper functions:
- `wlSourcedFor(vacancyId)`, `wlApplicationsFor(vacancyId)` — filtered + grouped lookups.
- `wlMatchedTags(candidateTags, vacancyTags)` — returns the intersecting tags (for
  highlighting which skills matched).
- `wlSetSourcedStatus(id, status)` / `wlSaveSourcedCandidates()`.
- `wlSetApplicationStatus(id, status)` / `wlSaveApplications()`.

**Seed data**: reuses the 4 existing `WL_VACANCIES` entries with added tags:
- Senior Backend (.NET) → `['.NET', 'C#', 'SQL']`
- Frontend (React) → `['React', 'JavaScript', 'CSS']`
- DevOps Muhandis → `['Docker', 'Kubernetes', 'CI/CD']`
- HR Bo'yicha Mutaxassis → `['HR', 'Recruiting']`

5 seed `WL_SOURCED_CANDIDATES` spanning all three statuses (`found`/`offered`/
resolved), and 6 seed `WL_APPLICATIONS` with **multiple candidates against the same
vacancy** (e.g. 3 applicants for the Frontend/React vacancy) to reflect that several
people can apply to one opening, split across `hh.uz`/`telegram` sources.

## Page: `hr-recruiting.html`

- Added to `WL_NAV`'s `nav_section_hr` (after `hr-reminders`), icon `search`.
- No top summary/activity card — the page goes straight from the page head into tabs.
- **Tabs** (`.tabs`/`wlInitTabs()`):
  - **"AI orqali topilgan"**: `WL_SOURCED_CANDIDATES` grouped by vacancy (card per
    vacancy, candidates listed under it). Each row: name, source chip, matched tags
    highlighted against the vacancy's `techTags`, experience/location, status control.
    Three states: `'found'` → single "Taklif yuborish" button (→ `'offered'`, calls
    `wlSendOffer()`); `'offered'` → two buttons, "Qiziqish bildirdi" (→ `interested`,
    primary) / "Rad etdi" (→ `declined`, plain) — matching the `hr-inbox.html`
    approve/reject visual pattern, but calling `wlSetSourcedStatus()` (persists +
    re-renders, with a `wlToast()`); resolved (`interested`/`declined`/`no_response`)
    → only the status chip shows, no buttons.
  - **"Ariza topshirganlar"**: `WL_APPLICATIONS` grouped by vacancy, same visual
    shape. Status shown as a `<select>` (new/reviewing/interview/hired/rejected) that
    calls `wlSetApplicationStatus()` on change — matches how status pipelines with
    more than two outcomes are handled elsewhere (referrals' `statusMeta` chip set,
    generalized into an editable control since this page is HR-authoring, not
    read-only like `vacancies.html`'s referral list).

## i18n & nav

New nav key `nav_hr_recruiting`. All chrome text (page title/sub, tab labels, button
labels, status labels, empty states) gets bilingual UZ/RU keys per project
convention. Candidate names and notes are Uzbek-only mock content.

## Explicitly out of scope

- No real HH.uz/Telegram API or scraping — seed data only.
- No automatic AI-activity log/timeline.
- No automatic offer-sending — every offer is a manual HR action.
- No separate configurable "tracked technologies" list — tags live on the vacancy.
- No connection to the existing `WL_REFERRALS`/employee-referral pipeline in
  `vacancies.html` — sourced/applied candidates are a distinct, AI/external-driven
  pipeline, not employee referrals.
