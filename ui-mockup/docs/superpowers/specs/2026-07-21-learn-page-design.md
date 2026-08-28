# Learn — video-hub design

Date: 2026-07-21

## Purpose

A new "Learn" section on the main Compass platform (not Compass Owner) — an internal
video-hub where employees form technology groups (.NET, Vue.js, Design, etc.), and
designated speakers within each group post talks/lessons and recommended links.
Mockup only — no backend, no real permission enforcement, matches the shape of
existing catalog/feed features (badges, news).

## Scope decisions (confirmed with user during brainstorming)

- **Group creation**: HR/leadership territory conceptually, but — matching how
  `hr-employees.html` etc. are open to everyone in this mockup — the "+ Yangi guruh"
  button lives right on `learn.html` with no access check.
- **Lesson/link authorship**: only a group's designated **speakers** (a marked subset
  of members) can post lessons or recommended links — not every member.
- **Membership vs. speaker management**: also handled directly on `learn-group.html`
  (add member, toggle speaker) — no separate HR admin page.
- **Video content**: real `<video controls>` playback. A lesson can attach a video
  **file** (uploaded via the existing drag&drop + FileReader dataURL pattern from
  news.html) **or** an external video URL (YouTube link → iframe embed; otherwise a
  plain `<video src>` attempt). Neither is required — a lesson can be text-only.
- **Reactions**: single like-button, same pattern as `news.html` (`reactedBy: []`,
  toggle, show reactor avatars/count).
- **Recommended links**: scoped per-group (not a single company-wide list), same
  authorship rule as lessons (speakers only).
- **Page structure**: two pages — `learn.html` (group grid + a "recent lessons across
  all groups" feed) and `learn-group.html?id=` (one group's members/lessons/links) —
  mirrors the existing `directory.html` → `colleague-profile.html?id=` pattern.
- **Visibility**: every group/lesson/link is viewable by the whole company (no
  view-level access restriction) — only *posting* is restricted to speakers, and only
  by conditionally hiding the add-buttons for the currently-active user (switch-user
  aware), not by any real enforcement.
- Seed lessons ship with **no video attached** (honest empty state) rather than a
  fabricated external video URL — consistent with how missing per-employee data was
  handled earlier in this project (no invented content where none exists).

## Data model (`mock-data.js`)

Same `_SEED` constant + `let` variable hydrated from `localStorage` + `wlSave*()`
function pattern used for `WL_BUILDINGS`/`WL_BADGES`/`WL_CERTIFICATES`/`WL_DISCOUNTS`/
`WL_HUB_CORE`/`WL_HUB_LINKS`/`WL_NEWS` — so changes make it across page navigations.

```js
WL_LEARN_GROUPS: [{ id, name, desc, icon, pal, memberIds: [empId], speakerIds: [empId] }]
// speakerIds is always a subset of memberIds

WL_LESSONS: [{ id, groupId, title, desc, speakerId, date, videoFile: dataURL|null, videoUrl: string|null, reactedBy: [empId] }]

WL_LEARN_LINKS: [{ id, groupId, name, url }]
```

Helper functions (`mock-data.js`):
- `wlLearnGroup(id)`, `wlLessonsOf(groupId)`, `wlLinksOf(groupId)` — lookups, sorted newest-first.
- `wlIsGroupSpeaker(group, empId)` — `group.speakerIds.includes(empId)`.
- `wlHasReactedLesson(lesson)` / `wlToggleLessonReaction(id)` — same shape as the existing `wlHasReacted`/`wlToggleNewsReaction` for news, persists via `wlSaveLessons()`.

**Seed data**: 3 groups —
- `.NET guruhi` — members drawn from backend-leaning employees (u-aziz, u-otabek, u-bekzod), 1 speaker (u-otabek).
- `Vue.js guruhi` — frontend-leaning (u-nigora, u-aziz), 1 speaker (u-nigora).
- `Design guruhi` — (u-madina, u-em), 1 speaker (u-madina).

Each group gets 1–2 seed lessons (title/desc/date, no video attached) and 1–2 seed links.

## Pages

### `learn.html`
- Page head + "+ Yangi guruh" button (opens a modal: name, desc, icon-picker, color-picker — reusing `wlIconPickerHtml`/`wlPalPickerHtml`/`wlIconPickerInit`/`wlPalPickerInit` from `app.js`, same as `owner/settings.html`). New group starts with the creator as its only member+speaker.
- Grid of group cards: icon/color tile, name, desc, member count, lesson count — click → `learn-group.html?id=`.
- "So'nggi darslar" card below: flat list of the newest N lessons across all groups (title, speaker, group-name chip, date), each linking to its group page.

### `learn-group.html?id=`
- Group header: icon/color, name, desc, member avatars row, "+ A'zo qo'shish" (checkbox picker modal of employees not yet members) and a "Ma'ruzachi qilish/olib tashlash" toggle per member row (star-style indicator) — both always visible, no permission gating (matches `owner/roles.html`-style admin lists elsewhere in the app).
- "Darslar" section: each lesson card shows title/desc/speaker/date, video (`<video controls>` for an uploaded file, iframe for a YouTube link, plain `<video>` for any other URL, or an honest "Video biriktirilmagan" placeholder when neither is set), and the like-reaction button. "+ Yangi dars" button appears **only when `WL_ME_ID` is in `group.speakerIds`** — modal: title, desc, video file-drop (FileReader dataURL, reusing `wlSetupFileZone`) **or** video URL text field.
- "Havolalar" section: name+url list, delete button, "+ Havola qo'shish" button — same speaker-only visibility rule as lessons.

## Nav & i18n

- New `WL_NAV` entry: `{ key: 'learn', label: 'nav_learn', icon: 'monitor', href: 'learn.html' }`, placed in `nav_section_growth` (alongside Level-Up/Feedback/Onboarding/Vacancies).
- New i18n keys for all chrome text (page titles, field labels, buttons, empty states) — bilingual UZ/RU per project convention; lesson/link/group free-text content stays Uzbek-only mock content.

## Explicitly out of scope (per project convention)

- No real video hosting/transcoding — just a data URL or a link.
- No real RBAC enforcement — speaker-only buttons are hidden via a simple `WL_ME_ID` check, not a permission system.
- No comments/discussion thread on lessons — only the like-reaction, per the original request wording ("havolalar/tavsiyalar, reaksiyalar" — no mention of comments).
