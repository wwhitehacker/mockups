# Learn (video-hub) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Project-specific override:** this repo is **not a git repo** and has **no test framework** — every "commit" step below is replaced with a **syntax verification** step (`node --check` for `.js` files, and a small inline-`<script>` extractor for `.html` files — see Task 5 for the exact commands), and there are no automated tests to write/run. Skip any generic sub-skill instructions that assume git or a test runner.

**Goal:** Add a "Learn" video-hub section to the Compass mockup — technology groups (.NET, Vue.js, Design, ...) where designated speakers post video lessons and recommended links, viewable company-wide.

**Architecture:** Two new static pages (`learn.html`, `learn-group.html?id=`) following the existing `directory.html` → `colleague-profile.html?id=` pattern, backed by three new `localStorage`-persisted mock arrays in `mock-data.js` (`WL_LEARN_GROUPS`, `WL_LESSONS`, `WL_LEARN_LINKS`) that follow the exact `_SEED` + `let` + `wlSave*()` pattern already used for `WL_BUILDINGS`/`WL_BADGES`/`WL_NEWS`. Reuses existing shared UI helpers (icon/color pickers, image-drop, modals, tabs-free card layout) from `app.js`.

**Tech Stack:** Vanilla HTML/CSS/JS, no build step, no framework. Shared includes on every page: `mock-data.js` → `i18n.js` → `app.js`.

## Global Constraints

- No backend, no build step — everything is static files opened directly or served as-is.
- No real RBAC/permission enforcement — "speaker-only" buttons are hidden via a plain `WL_ME_ID` membership check, not a security boundary.
- Chrome text (headers, buttons, field labels, empty states) must be bilingual UZ/RU via `i18n.js` (`WL_DICT`, `data-i18n` attributes, `wlT()`). Mock free-text content (seed lesson/group descriptions, etc.) stays Uzbek-only per project convention.
- Any new mock catalog that a user can add/edit from a page must persist to `localStorage` (seed + `let` + `wlSave*()` pattern) so it survives page navigation — this project's pages are separate full page loads, not an SPA.
- Follow existing code conventions exactly: single quotes in JS object literals, `wlBtnLoading`/`wlToast`/`wlOpenModal`/`wlCloseModal`/`wlApplyI18n` for all interactive save actions, `.icon-btn` + `wlIcon('minus')` for delete actions, `.card`/`.card-head`/`.field`/`.chip` CSS classes already defined in `styles.css`.
- Verification method: `node --check <file>.js` for JS files; for `.html` files, extract every non-`src=` `<script>` block and run it through `new Function(body)` to catch syntax errors (matches how every prior sub-project in this codebase was verified — no browser/test-runner available).

---

### Task 1: Data model — `mock-data.js`

**Files:**
- Modify: `mock-data.js` (append a new section; the file already ends with several similar `_SEED`-pattern sections, e.g. `WL_HUB_CORE_SEED`/`WL_HUB_LINKS_SEED` and `WL_NEWS_SEED` — add this new section immediately after the `WL_NEWS`/`wlAddNewsComment` block, i.e. right before the `/* HR — onboarding planning for new hires ... */` comment)

**Interfaces:**
- Consumes: `WL_COMPANY.domain` (for link URLs), `WL_ME_ID` (existing global, defined earlier in the same file)
- Produces (used by Tasks 3–4):
  - `WL_LEARN_GROUPS` (array), `wlSaveLearnGroups()`, `wlLearnGroup(id)`, `wlIsGroupSpeaker(group, empId)`
  - `WL_LESSONS` (array), `wlSaveLessons()`, `wlLessonsOf(groupId)`, `wlHasReactedLesson(lesson)`, `wlToggleLessonReaction(lessonId)`
  - `WL_LEARN_LINKS` (array), `wlSaveLearnLinks()`, `wlLinksOf(groupId)`

- [ ] **Step 1: Add the Learn data model block to `mock-data.js`**

Insert this exact block right before the line `/* HR — onboarding planning for new hires (separate from WL_ONBOARDING, which is` (search for that comment — it currently follows the `wlAddNewsComment` function):

```js
/* ============================================================
   Learn — technology-group video hub (learn.html / learn-group.html)
   Groups are opened by anyone in this mockup (no HR-only gate — matches
   how every other "admin" list in this app is open, e.g. hr-employees.html).
   Only a group's speakerIds (always a subset of memberIds) can post
   lessons/links — enforced by simply hiding the add-buttons for whoever
   is NOT currently a speaker (WL_ME_ID-aware, switch-user aware).
   ============================================================ */
const WL_LEARN_GROUPS_SEED = [
  { id: 'lg-net',    name: '.NET guruhi',    desc: "Backend/.NET texnologiyalari bo'yicha ichki bilim almashish.", icon: 'laptop',  pal: 'pal-3', memberIds: ['u-aziz', 'u-otabek', 'u-bekzod'], speakerIds: ['u-otabek'] },
  { id: 'lg-vue',    name: 'Vue.js guruhi',  desc: "Frontend va Vue.js ekotizimi bo'yicha tajriba almashish.",     icon: 'monitor', pal: 'pal-2', memberIds: ['u-nigora', 'u-aziz'],             speakerIds: ['u-nigora'] },
  { id: 'lg-design', name: 'Design guruhi',  desc: "UI/UX va mahsulot dizayni bo'yicha ichki darslar.",            icon: 'idea',    pal: 'pal-5', memberIds: ['u-madina', 'u-em'],               speakerIds: ['u-madina'] },
];

let WL_LEARN_GROUPS = WL_LEARN_GROUPS_SEED;
try { const s = localStorage.getItem('wl_learn_groups'); if (s) WL_LEARN_GROUPS = JSON.parse(s); } catch (e) {}
function wlSaveLearnGroups() { localStorage.setItem('wl_learn_groups', JSON.stringify(WL_LEARN_GROUPS)); }
function wlLearnGroup(id) { return WL_LEARN_GROUPS.find(g => g.id === id); }
function wlIsGroupSpeaker(group, empId) { return !!group && group.speakerIds.includes(empId); }

const WL_LESSONS_SEED = [
  { id: 'ls-1', groupId: 'lg-net',    title: '.NET 8 da Minimal API va Clean Architecture', desc: "Minimal API yondashuvini loyihalarimizda qanday qo'llayotganimiz haqidagi qisqa ma'ruza.", speakerId: 'u-otabek', date: '2026-07-10', videoFile: null, videoUrl: null, reactedBy: ['u-aziz'] },
  { id: 'ls-2', groupId: 'lg-net',    title: 'EF Core performance — N+1 muammosidan qochish', desc: "Real loyihada uchragan sekin so'rovlar va ularni optimallashtirish misollari.",             speakerId: 'u-otabek', date: '2026-06-28', videoFile: null, videoUrl: null, reactedBy: [] },
  { id: 'ls-3', groupId: 'lg-vue',    title: 'Vue 3 Composition API — amaliy misollar',       desc: "Composition API'ga o'tishda duch kelgan qiyinchiliklar va yechimlar.",                       speakerId: 'u-nigora', date: '2026-07-05', videoFile: null, videoUrl: null, reactedBy: ['u-aziz', 'u-bekzod'] },
  { id: 'ls-4', groupId: 'lg-design', title: "Figma'da komponent tizimini qurish",            desc: "Dizayn tizimini boshqarish va uni dasturchilarga topshirish jarayoni.",                       speakerId: 'u-madina', date: '2026-07-12', videoFile: null, videoUrl: null, reactedBy: [] },
];

let WL_LESSONS = WL_LESSONS_SEED;
try { const s = localStorage.getItem('wl_lessons'); if (s) WL_LESSONS = JSON.parse(s); } catch (e) {}
function wlSaveLessons() { localStorage.setItem('wl_lessons', JSON.stringify(WL_LESSONS)); }
function wlLessonsOf(groupId) { return WL_LESSONS.filter(l => l.groupId === groupId).sort((a, b) => b.date.localeCompare(a.date)); }
function wlHasReactedLesson(lesson) { return lesson.reactedBy.includes(WL_ME_ID); }
function wlToggleLessonReaction(lessonId) {
  const l = WL_LESSONS.find(x => x.id === lessonId);
  if (!l) return;
  const i = l.reactedBy.indexOf(WL_ME_ID);
  if (i === -1) l.reactedBy.push(WL_ME_ID); else l.reactedBy.splice(i, 1);
  wlSaveLessons();
}

const WL_LEARN_LINKS_SEED = [
  { id: 'll-1', groupId: 'lg-net',    name: ".NET — ichki qo'llanma",             url: `https://confluence.${WL_COMPANY.domain}/net/best-practices` },
  { id: 'll-2', groupId: 'lg-vue',    name: 'Vue.js — komponent standartlari',    url: `https://confluence.${WL_COMPANY.domain}/frontend/vue-standards` },
  { id: 'll-3', groupId: 'lg-design', name: 'Figma komponent kutubxonasi',        url: `https://confluence.${WL_COMPANY.domain}/design/component-library` },
];

let WL_LEARN_LINKS = WL_LEARN_LINKS_SEED;
try { const s = localStorage.getItem('wl_learn_links'); if (s) WL_LEARN_LINKS = JSON.parse(s); } catch (e) {}
function wlSaveLearnLinks() { localStorage.setItem('wl_learn_links', JSON.stringify(WL_LEARN_LINKS)); }
function wlLinksOf(groupId) { return WL_LEARN_LINKS.filter(l => l.groupId === groupId); }
```

- [ ] **Step 2: Verify syntax**

Run: `node --check mock-data.js`
Expected: no output (exit code 0).

---

### Task 2: i18n keys, nav entry, and video-preview support in the shared image-drop helper

**Files:**
- Modify: `i18n.js` (add ~29 new keys)
- Modify: `app.js` (add one `WL_NAV` entry; extend `wlInitImageDrop` to preview video files, not just images — needed because Task 4 reuses this helper for the lesson video upload)

**Interfaces:**
- Consumes: existing `WL_DICT` object literal in `i18n.js`; existing `WL_NAV` array and `wlInitImageDrop(dropEl, inputEl, getValue, setValue)` in `app.js`
- Produces: `nav_learn` and all `learn_*` i18n keys (consumed by Tasks 3–4's `data-i18n` attributes); `WL_NAV` entry with `key: 'learn'` (makes the sidebar link + active-state highlighting work via existing `wlRenderShell()`); `wlInitImageDrop` now also renders `<video controls>` previews when the stored value is a `data:video/...` URL

- [ ] **Step 1: Add the new nav entry to `app.js`**

In `app.js`, find the `nav_section_growth` section of `WL_NAV` (around line 116-121):

```js
  { section: 'nav_section_growth', items: [
    { key: 'levelup', label: 'nav_levelup', icon: 'levelup', href: 'level-up.html' },
    { key: 'feedback', label: 'nav_feedback', icon: 'feedback', href: 'feedback.html' },
    { key: 'onboarding', label: 'nav_onboarding', icon: 'onboard', href: 'onboarding.html' },
    { key: 'vacancies', label: 'nav_vacancies', icon: 'vacancy', href: 'vacancies.html' },
  ]},
```

Replace with:

```js
  { section: 'nav_section_growth', items: [
    { key: 'levelup', label: 'nav_levelup', icon: 'levelup', href: 'level-up.html' },
    { key: 'feedback', label: 'nav_feedback', icon: 'feedback', href: 'feedback.html' },
    { key: 'onboarding', label: 'nav_onboarding', icon: 'onboard', href: 'onboarding.html' },
    { key: 'vacancies', label: 'nav_vacancies', icon: 'vacancy', href: 'vacancies.html' },
    { key: 'learn', label: 'nav_learn', icon: 'monitor', href: 'learn.html' },
  ]},
```

- [ ] **Step 2: Extend `wlInitImageDrop` in `app.js` to preview video files**

Find the current `wlInitImageDrop` function in `app.js` (added earlier this project for `owner/settings.html`'s badge/cert/discount image uploads):

```js
function wlInitImageDrop(dropEl, inputEl, getValue, setValue) {
  function render() {
    const val = getValue();
    dropEl.classList.toggle('has-file', !!val);
    dropEl.innerHTML = val
      ? `<img src="${val}" alt="" style="max-width:100%; max-height:120px; border-radius:var(--radius-sm); display:block; margin:0 auto;">`
      : `${wlIcon('upload')}<div style="margin-top:6px;" data-i18n="owner_image_drop_hint"></div>`;
    wlApplyI18n(dropEl);
  }
  render();
  wlSetupFileZone(dropEl, inputEl, (file) => {
    const reader = new FileReader();
    reader.onload = () => { setValue(reader.result); render(); };
    reader.readAsDataURL(file);
  });
  return render;
}
```

Replace with (only the `render()` body changes — everything else is identical):

```js
function wlInitImageDrop(dropEl, inputEl, getValue, setValue) {
  function render() {
    const val = getValue();
    dropEl.classList.toggle('has-file', !!val);
    if (!val) {
      dropEl.innerHTML = `${wlIcon('upload')}<div style="margin-top:6px;" data-i18n="owner_image_drop_hint"></div>`;
    } else if (val.startsWith('data:video')) {
      dropEl.innerHTML = `<video src="${val}" controls style="max-width:100%; max-height:140px; border-radius:var(--radius-sm); display:block; margin:0 auto;"></video>`;
    } else {
      dropEl.innerHTML = `<img src="${val}" alt="" style="max-width:100%; max-height:120px; border-radius:var(--radius-sm); display:block; margin:0 auto;">`;
    }
    wlApplyI18n(dropEl);
  }
  render();
  wlSetupFileZone(dropEl, inputEl, (file) => {
    const reader = new FileReader();
    reader.onload = () => { setValue(reader.result); render(); };
    reader.readAsDataURL(file);
  });
  return render;
}
```

- [ ] **Step 3: Add i18n keys to `i18n.js`**

Find the line `owner_image_or_icon_hint: { uz: ... }` (the last of the `owner_settings_tab_*`/`owner_*` block added for `owner/settings.html`) and insert this new block immediately after it:

```js
  // Learn — technology-group video hub (learn.html, learn-group.html)
  nav_learn: { uz: 'Learn', ru: 'Learn' },
  learn_title: { uz: 'Learn', ru: 'Learn' },
  learn_sub: { uz: "Texnologiya guruhlari — ichki ma'ruza, dars va foydali havolalar.", ru: 'Технологические группы — внутренние лекции, уроки и полезные ссылки.' },
  learn_groups_title: { uz: 'Guruhlar', ru: 'Группы' },
  learn_add_group: { uz: 'Yangi guruh', ru: 'Новая группа' },
  learn_group_field_name: { uz: 'Guruh nomi', ru: 'Название группы' },
  learn_group_field_desc: { uz: 'Tavsif', ru: 'Описание' },
  learn_group_field_icon: { uz: 'Icon', ru: 'Иконка' },
  learn_group_field_color: { uz: 'Rang', ru: 'Цвет' },
  learn_recent_lessons: { uz: "So'nggi darslar", ru: 'Последние уроки' },
  learn_no_recent_lessons: { uz: "Hali dars qo'shilmagan", ru: 'Уроков пока нет' },
  learn_back_to_groups: { uz: '← Guruhlarga qaytish', ru: '← Назад к группам' },
  learn_members_title: { uz: "A'zolar", ru: 'Участники' },
  learn_add_member: { uz: "A'zo qo'shish", ru: 'Добавить участника' },
  learn_member_field_emp: { uz: 'Xodim', ru: 'Сотрудник' },
  learn_make_speaker: { uz: "Ma'ruzachi qilish", ru: 'Сделать докладчиком' },
  learn_unmake_speaker: { uz: "Ma'ruzachilikdan olish", ru: 'Убрать из докладчиков' },
  learn_speaker_badge: { uz: "Ma'ruzachi", ru: 'Докладчик' },
  learn_no_members: { uz: "Hali a'zo yo'q", ru: 'Участников пока нет' },
  learn_lessons_title: { uz: 'Darslar', ru: 'Уроки' },
  learn_add_lesson: { uz: 'Yangi dars', ru: 'Новый урок' },
  learn_lesson_field_title: { uz: 'Dars nomi', ru: 'Название урока' },
  learn_lesson_field_desc: { uz: 'Tavsif', ru: 'Описание' },
  learn_lesson_field_video: { uz: 'Video', ru: 'Видео' },
  learn_lesson_video_hint: { uz: 'Video fayl yuklang YOKI pastga havola qo\'ying (ikkalasi ham shart emas).', ru: 'Загрузите видеофайл ИЛИ укажите ссылку ниже (необязательно и то, и другое).' },
  learn_no_video: { uz: 'Video biriktirilmagan', ru: 'Видео не прикреплено' },
  learn_no_lessons: { uz: "Bu guruhda hali dars yo'q", ru: 'В этой группе пока нет уроков' },
  learn_links_title: { uz: 'Havolalar', ru: 'Ссылки' },
  learn_add_link: { uz: "Havola qo'shish", ru: 'Добавить ссылку' },
  learn_link_field_name: { uz: 'Nomi', ru: 'Название' },
  learn_link_field_url: { uz: 'Havola (URL)', ru: 'Ссылка (URL)' },
  learn_no_links: { uz: "Bu guruhda hali havola yo'q", ru: 'В этой группе пока нет ссылок' },
```

- [ ] **Step 4: Verify syntax**

Run: `node --check app.js && node --check i18n.js`
Expected: no output (exit code 0).

---

### Task 3: `learn.html` — groups grid + create-group modal + recent-lessons feed

**Files:**
- Create: `learn.html`

**Interfaces:**
- Consumes: `WL_LEARN_GROUPS`, `wlSaveLearnGroups()`, `wlLessonsOf(groupId)`, `WL_LESSONS`, `wlLearnGroup(id)` (Task 1); `nav_learn` active-state + all `learn_*` keys (Task 2); `wlRenderShell`, `wlInitModals`, `wlIconPickerHtml`/`wlIconPickerInit`/`wlPalPickerHtml`/`wlPalPickerInit`, `wlOpenModal`/`wlCloseModal`, `wlBtnLoading`, `wlToast`, `wlApplyI18n`, `wlAvatar`, `wlEmployee`, `wlFmtDateUz`, `wlIcon`, `WL_ME_ID` (all pre-existing in `app.js`/`mock-data.js`)
- Produces: navigable links to `learn-group.html?id=<groupId>` (consumed by Task 4)

- [ ] **Step 1: Create `learn.html` with this exact content**

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compass — Learn</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<div class="shell">
  <nav class="sidebar" id="wl-sidebar"></nav>
  <div>
    <header class="topbar" id="wl-topbar"></header>
    <main class="page">
      <div class="page-head" style="display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:12px;">
        <div>
          <h1 data-i18n="learn_title"></h1>
          <p data-i18n="learn_sub"></p>
        </div>
        <button class="btn primary" id="wl-learn-group-add" data-i18n="learn_add_group"></button>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head"><h3 data-i18n="learn_groups_title"></h3></div>
        <div class="grid cols-4" id="wl-learn-groups"></div>
      </div>

      <div class="card">
        <div class="card-head"><h3 data-i18n="learn_recent_lessons"></h3></div>
        <div id="wl-learn-recent" style="display:flex; flex-direction:column; gap:0;"></div>
      </div>
    </main>
  </div>
</div>

<div class="modal-overlay" id="wl-learn-group-modal">
  <div class="modal">
    <div class="modal-head"><h3 data-i18n="learn_add_group"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label data-i18n="learn_group_field_name"></label><input id="wl-learn-group-name"></div>
      <div class="field"><label data-i18n="learn_group_field_desc"></label><textarea id="wl-learn-group-desc"></textarea></div>
      <div class="field"><label data-i18n="learn_group_field_icon"></label><div class="wl-icon-picker" id="wl-learn-group-icon-picker"></div></div>
      <div class="field"><label data-i18n="learn_group_field_color"></label><div class="wl-pal-picker" id="wl-learn-group-pal-picker"></div></div>
    </div>
    <div class="modal-foot">
      <button class="btn" data-modal-cancel data-i18n="cancel"></button>
      <button class="btn primary" id="wl-learn-group-save" data-i18n="save"></button>
    </div>
  </div>
</div>

<script src="mock-data.js"></script>
<script src="i18n.js"></script>
<script src="app.js"></script>
<script>
wlRenderShell('learn', 'nav_learn');
wlInitModals();

function renderLearnGroups() {
  document.getElementById('wl-learn-groups').innerHTML = WL_LEARN_GROUPS.map(g => `
    <a class="card" style="text-align:center; text-decoration:none;" href="learn-group.html?id=${g.id}">
      <div class="badge-ico avatar ${g.pal}" style="margin:0 auto 10px;">${wlIcon(g.icon)}</div>
      <div style="font-size:13px; font-weight:700; color:var(--text-1);">${g.name}</div>
      <p class="muted" style="font-size:11.5px; margin-top:6px; line-height:1.4;">${g.desc}</p>
      <div style="margin-top:10px; display:flex; justify-content:center; gap:6px;">
        <span class="chip slate" style="font-size:10px;">${g.memberIds.length} a'zo</span>
        <span class="chip slate" style="font-size:10px;">${wlLessonsOf(g.id).length} dars</span>
      </div>
    </a>
  `).join('') || `<p class="muted" style="font-size:12.5px;">—</p>`;
}
renderLearnGroups();

function renderRecentLessons() {
  const recent = [...WL_LESSONS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  document.getElementById('wl-learn-recent').innerHTML = recent.map((l, i) => {
    const g = wlLearnGroup(l.groupId);
    const speaker = wlEmployee(l.speakerId);
    return `
    <a href="learn-group.html?id=${l.groupId}" style="display:flex; align-items:center; gap:12px; padding:12px 0; ${i > 0 ? 'border-top:1px solid var(--border);' : ''} text-decoration:none;">
      ${wlAvatar(speaker, 36)}
      <div style="flex:1; min-width:0;">
        <div style="font-size:13px; font-weight:700; color:var(--text-1);">${l.title}</div>
        <div class="muted" style="font-size:11px;">${speaker.name} &middot; ${wlFmtDateUz(l.date)}</div>
      </div>
      <span class="chip primary" style="font-size:10px;">${g ? g.name : ''}</span>
    </a>`;
  }).join('') || `<p class="muted" style="font-size:12.5px; padding:14px 0;" data-i18n="learn_no_recent_lessons"></p>`;
  wlApplyI18n(document.getElementById('wl-learn-recent'));
}
renderRecentLessons();

const wlLearnGroupIconPicker = document.getElementById('wl-learn-group-icon-picker');
const wlLearnGroupPalPicker = document.getElementById('wl-learn-group-pal-picker');
let wlLearnGroupSelectedIcon = 'monitor';
let wlLearnGroupSelectedPal = '';

document.getElementById('wl-learn-group-add').onclick = () => {
  document.getElementById('wl-learn-group-name').value = '';
  document.getElementById('wl-learn-group-desc').value = '';
  wlLearnGroupSelectedIcon = 'monitor';
  wlLearnGroupSelectedPal = '';
  wlLearnGroupIconPicker.innerHTML = wlIconPickerHtml(wlLearnGroupSelectedIcon);
  wlIconPickerInit(wlLearnGroupIconPicker, (icon) => wlLearnGroupSelectedIcon = icon);
  wlLearnGroupPalPicker.innerHTML = wlPalPickerHtml(wlLearnGroupSelectedPal);
  wlPalPickerInit(wlLearnGroupPalPicker, (pal) => wlLearnGroupSelectedPal = pal);
  wlOpenModal('wl-learn-group-modal');
};

document.getElementById('wl-learn-group-save').onclick = (e) => {
  const name = document.getElementById('wl-learn-group-name').value.trim();
  if (!name) { wlToast("Guruh nomini kiriting."); return; }
  const desc = document.getElementById('wl-learn-group-desc').value.trim();
  wlBtnLoading(e.currentTarget, () => {
    WL_LEARN_GROUPS.push({
      id: 'lg-' + Date.now(), name, desc,
      icon: wlLearnGroupSelectedIcon, pal: wlLearnGroupSelectedPal,
      memberIds: [WL_ME_ID], speakerIds: [WL_ME_ID],
    });
    wlSaveLearnGroups();
    renderLearnGroups();
    wlCloseModal('wl-learn-group-modal');
    wlToast("Guruh yaratildi.");
  });
};

wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 2: Verify syntax**

Run the project's HTML-script checker (a `new Function()` extractor over every inline `<script>` block — same tool used for every prior sub-project in this codebase):

```bash
node "<scratchpad>/check-html.js" learn.html
```
Expected: `All inline scripts OK: learn.html`

(If the checker script from earlier sessions no longer exists on disk, recreate it: it reads each file argument, regex-matches `<script(?:\s[^>]*)?>([\s\S]*?)<\/script>`, skips any tag whose opening `<script ...>` contains `src=`, and runs `new Function(body)` on the rest, printing any thrown syntax error with the file name.)

---

### Task 4: `learn-group.html` — group detail (members, lessons, links)

**Files:**
- Create: `learn-group.html`

**Interfaces:**
- Consumes: everything from Task 1 (`wlLearnGroup`, `wlIsGroupSpeaker`, `WL_LEARN_GROUPS`/`wlSaveLearnGroups`, `WL_LESSONS`/`wlLessonsOf`/`wlSaveLessons`/`wlHasReactedLesson`/`wlToggleLessonReaction`, `WL_LEARN_LINKS`/`wlLinksOf`/`wlSaveLearnLinks`) and Task 2's extended `wlInitImageDrop` (now video-aware) plus all `learn_*` i18n keys
- Produces: nothing consumed elsewhere (leaf page)

- [ ] **Step 1: Create `learn-group.html` with this exact content**

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compass — Learn guruhi</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<div class="shell">
  <nav class="sidebar" id="wl-sidebar"></nav>
  <div>
    <header class="topbar" id="wl-topbar"></header>
    <main class="page">
      <a href="learn.html" class="muted" style="font-size:12px; display:inline-block; margin-bottom:10px;" data-i18n="learn_back_to_groups"></a>

      <div class="page-head" id="wl-learn-group-head"></div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head">
          <h3 data-i18n="learn_members_title"></h3>
          <button class="btn sm primary" id="wl-learn-member-add" data-i18n="learn_add_member"></button>
        </div>
        <div id="wl-learn-members" style="display:flex; flex-direction:column; gap:0;"></div>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head">
          <h3 data-i18n="learn_lessons_title"></h3>
          <button class="btn sm primary" id="wl-learn-lesson-add" style="display:none;" data-i18n="learn_add_lesson"></button>
        </div>
        <div id="wl-learn-lessons" style="display:flex; flex-direction:column; gap:16px;"></div>
      </div>

      <div class="card">
        <div class="card-head">
          <h3 data-i18n="learn_links_title"></h3>
          <button class="btn sm primary" id="wl-learn-link-add" style="display:none;" data-i18n="learn_add_link"></button>
        </div>
        <div id="wl-learn-links" style="display:flex; flex-direction:column; gap:0;"></div>
      </div>
    </main>
  </div>
</div>

<div class="modal-overlay" id="wl-learn-member-modal">
  <div class="modal">
    <div class="modal-head"><h3 data-i18n="learn_add_member"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body">
      <div class="field">
        <label data-i18n="learn_member_field_emp"></label>
        <select id="wl-learn-member-select"></select>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" data-modal-cancel data-i18n="cancel"></button>
      <button class="btn primary" id="wl-learn-member-save" data-i18n="save"></button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="wl-learn-lesson-modal">
  <div class="modal" style="max-width:560px;">
    <div class="modal-head"><h3 data-i18n="learn_add_lesson"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label data-i18n="learn_lesson_field_title"></label><input id="wl-learn-lesson-title"></div>
      <div class="field"><label data-i18n="learn_lesson_field_desc"></label><textarea id="wl-learn-lesson-desc"></textarea></div>
      <div class="field">
        <label data-i18n="learn_lesson_field_video"></label>
        <div class="file-drop" id="wl-learn-lesson-video-drop"></div>
        <input type="file" id="wl-learn-lesson-video-input" accept="video/*" style="display:none;">
        <p class="muted" style="font-size:11px; margin-top:6px;" data-i18n="learn_lesson_video_hint"></p>
        <input id="wl-learn-lesson-video-url" placeholder="https://youtube.com/..." style="margin-top:8px;">
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" data-modal-cancel data-i18n="cancel"></button>
      <button class="btn primary" id="wl-learn-lesson-save" data-i18n="save"></button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="wl-learn-link-modal">
  <div class="modal">
    <div class="modal-head"><h3 data-i18n="learn_add_link"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label data-i18n="learn_link_field_name"></label><input id="wl-learn-link-name"></div>
      <div class="field"><label data-i18n="learn_link_field_url"></label><input id="wl-learn-link-url" placeholder="https://..."></div>
    </div>
    <div class="modal-foot">
      <button class="btn" data-modal-cancel data-i18n="cancel"></button>
      <button class="btn primary" id="wl-learn-link-save" data-i18n="save"></button>
    </div>
  </div>
</div>

<script src="mock-data.js"></script>
<script src="i18n.js"></script>
<script src="app.js"></script>
<script>
wlRenderShell('learn', 'nav_learn');
wlInitModals();

const wlLearnGroupId = new URLSearchParams(location.search).get('id');
const wlLearnGroup_ = wlLearnGroup(wlLearnGroupId);
if (!wlLearnGroup_) { location.href = 'learn.html'; }

function renderGroupHead() {
  const g = wlLearnGroup_;
  document.getElementById('wl-learn-group-head').innerHTML = `
    <div style="display:flex; align-items:center; gap:14px;">
      <div class="badge-ico avatar ${g.pal}" style="width:56px; height:56px;">${wlIcon(g.icon)}</div>
      <div>
        <h1 style="margin:0;">${g.name}</h1>
        <p style="margin:4px 0 0;">${g.desc}</p>
      </div>
    </div>`;
}
renderGroupHead();

function renderMembers() {
  const g = wlLearnGroup_;
  document.getElementById('wl-learn-members').innerHTML = g.memberIds.map((empId, i) => {
    const e = wlEmployee(empId);
    const isSpeaker = g.speakerIds.includes(empId);
    return `
    <div style="display:flex; align-items:center; gap:12px; padding:12px 0; ${i > 0 ? 'border-top:1px solid var(--border);' : ''}">
      ${wlAvatar(e, 36)}
      <div style="flex:1; min-width:0;">
        <div style="font-size:13px; font-weight:700;">${e.name}</div>
        <div class="muted" style="font-size:11px;">${wlRoleOf(e)}</div>
      </div>
      ${isSpeaker ? `<span class="chip primary" style="font-size:10px;" data-i18n="learn_speaker_badge"></span>` : ''}
      <button class="btn sm" onclick="wlToggleSpeaker('${empId}')">${isSpeaker ? wlT('learn_unmake_speaker') : wlT('learn_make_speaker')}</button>
      <button class="icon-btn" title="${wlT('action_delete')}" onclick="wlRemoveMember('${empId}')">${wlIcon('minus')}</button>
    </div>`;
  }).join('') || `<p class="muted" style="font-size:12.5px; padding:14px 0;" data-i18n="learn_no_members"></p>`;
  wlApplyI18n(document.getElementById('wl-learn-members'));
}
renderMembers();

function wlToggleSpeaker(empId) {
  const g = wlLearnGroup_;
  const i = g.speakerIds.indexOf(empId);
  if (i === -1) g.speakerIds.push(empId); else g.speakerIds.splice(i, 1);
  wlSaveLearnGroups();
  renderMembers();
  renderLessonsAndLinksButtons();
  renderLinks();
}

function wlRemoveMember(empId) {
  const g = wlLearnGroup_;
  g.memberIds = g.memberIds.filter(id => id !== empId);
  g.speakerIds = g.speakerIds.filter(id => id !== empId);
  wlSaveLearnGroups();
  renderMembers();
  renderLessonsAndLinksButtons();
  renderLinks();
}

document.getElementById('wl-learn-member-add').onclick = () => {
  const g = wlLearnGroup_;
  document.getElementById('wl-learn-member-select').innerHTML = WL_EMPLOYEES
    .filter(e => !g.memberIds.includes(e.id))
    .map(e => `<option value="${e.id}">${e.name} — ${wlRoleOf(e)}</option>`).join('');
  wlOpenModal('wl-learn-member-modal');
};
document.getElementById('wl-learn-member-save').onclick = (e) => {
  const empId = document.getElementById('wl-learn-member-select').value;
  if (!empId) { wlToast("Xodimni tanlang."); return; }
  wlBtnLoading(e.currentTarget, () => {
    wlLearnGroup_.memberIds.push(empId);
    wlSaveLearnGroups();
    renderMembers();
    wlCloseModal('wl-learn-member-modal');
    wlToast("A'zo qo'shildi.");
  });
};

function wlLessonVideoHtml(l) {
  if (l.videoFile) return `<video controls src="${l.videoFile}" style="width:100%; border-radius:var(--radius-sm); margin-top:10px; max-height:320px;"></video>`;
  if (l.videoUrl) {
    const yt = l.videoUrl.match(/(?:youtu\.be\/|youtube\.com\/watch\?v=)([\w-]+)/);
    if (yt) return `<iframe src="https://www.youtube.com/embed/${yt[1]}" style="width:100%; aspect-ratio:16/9; border:0; border-radius:var(--radius-sm); margin-top:10px;" allowfullscreen></iframe>`;
    return `<video controls src="${l.videoUrl}" style="width:100%; border-radius:var(--radius-sm); margin-top:10px; max-height:320px;"></video>`;
  }
  return `<div class="muted" style="font-size:11.5px; margin-top:10px; padding:14px; text-align:center; background:var(--surface-2); border-radius:var(--radius-sm);" data-i18n="learn_no_video"></div>`;
}

function renderLessons() {
  const lessons = wlLessonsOf(wlLearnGroupId);
  document.getElementById('wl-learn-lessons').innerHTML = lessons.map(l => {
    const speaker = wlEmployee(l.speakerId);
    const iReacted = wlHasReactedLesson(l);
    return `
    <div class="card">
      <div style="display:flex; align-items:center; gap:10px;">
        ${wlAvatar(speaker, 32)}
        <div style="flex:1; min-width:0;">
          <div style="font-size:13px; font-weight:700;">${l.title}</div>
          <div class="muted" style="font-size:11px;">${speaker.name} &middot; ${wlFmtDateUz(l.date)}</div>
        </div>
      </div>
      ${l.desc ? `<p class="text-2" style="font-size:12.5px; margin-top:10px;">${l.desc}</p>` : ''}
      ${wlLessonVideoHtml(l)}
      <div style="margin-top:10px;">
        <button class="news-react ${iReacted ? 'active' : ''}" onclick="wlToggleLessonReaction('${l.id}'); renderLessons();">
          ${wlIcon('events')}<span>${l.reactedBy.length}</span>
        </button>
      </div>
    </div>`;
  }).join('') || `<p class="muted" style="font-size:12.5px;" data-i18n="learn_no_lessons"></p>`;
  wlApplyI18n(document.getElementById('wl-learn-lessons'));
}
renderLessons();

let wlLessonVideoFile = null;
const wlRenderLessonVideoDrop = wlInitImageDrop(
  document.getElementById('wl-learn-lesson-video-drop'),
  document.getElementById('wl-learn-lesson-video-input'),
  () => wlLessonVideoFile,
  (v) => { wlLessonVideoFile = v; }
);

document.getElementById('wl-learn-lesson-add').onclick = () => {
  document.getElementById('wl-learn-lesson-title').value = '';
  document.getElementById('wl-learn-lesson-desc').value = '';
  document.getElementById('wl-learn-lesson-video-url').value = '';
  wlLessonVideoFile = null;
  wlRenderLessonVideoDrop();
  wlOpenModal('wl-learn-lesson-modal');
};
document.getElementById('wl-learn-lesson-save').onclick = (e) => {
  const title = document.getElementById('wl-learn-lesson-title').value.trim();
  if (!title) { wlToast("Dars nomini kiriting."); return; }
  const desc = document.getElementById('wl-learn-lesson-desc').value.trim();
  const videoUrl = document.getElementById('wl-learn-lesson-video-url').value.trim() || null;
  wlBtnLoading(e.currentTarget, () => {
    WL_LESSONS.unshift({
      id: 'ls-' + Date.now(), groupId: wlLearnGroupId, title, desc,
      speakerId: WL_ME_ID, date: new Date().toISOString().slice(0, 10),
      videoFile: wlLessonVideoFile, videoUrl: wlLessonVideoFile ? null : videoUrl,
      reactedBy: [],
    });
    wlSaveLessons();
    renderLessons();
    wlCloseModal('wl-learn-lesson-modal');
    wlToast("Dars qo'shildi.");
  });
};

function renderLinks() {
  const links = wlLinksOf(wlLearnGroupId);
  const amSpeaker = wlIsGroupSpeaker(wlLearnGroup_, WL_ME_ID);
  document.getElementById('wl-learn-links').innerHTML = links.map((l, i) => `
    <div style="display:flex; align-items:center; gap:12px; padding:12px 0; ${i > 0 ? 'border-top:1px solid var(--border);' : ''}">
      <div style="width:32px; height:32px; border-radius:8px; background:var(--slate-50); display:grid; place-items:center; color:var(--text-2); flex-shrink:0;">${wlIcon('cert', 'ico-sm')}</div>
      <a href="${l.url}" target="_blank" rel="noopener" style="flex:1; min-width:0; text-decoration:none;">
        <div style="font-size:13px; font-weight:700; color:var(--text-1);">${l.name}</div>
        <div class="muted" style="font-size:11px; word-break:break-all;">${l.url}</div>
      </a>
      ${amSpeaker ? `<button class="icon-btn" title="${wlT('action_delete')}" onclick="wlDeleteLearnLink('${l.id}')">${wlIcon('minus')}</button>` : ''}
    </div>
  `).join('') || `<p class="muted" style="font-size:12.5px; padding:14px 0;" data-i18n="learn_no_links"></p>`;
  wlApplyI18n(document.getElementById('wl-learn-links'));
}
renderLinks();

document.getElementById('wl-learn-link-add').onclick = () => {
  document.getElementById('wl-learn-link-name').value = '';
  document.getElementById('wl-learn-link-url').value = '';
  wlOpenModal('wl-learn-link-modal');
};
document.getElementById('wl-learn-link-save').onclick = (e) => {
  const name = document.getElementById('wl-learn-link-name').value.trim();
  const url = document.getElementById('wl-learn-link-url').value.trim();
  if (!name || !url) { wlToast("Nomi va havolani to'ldiring."); return; }
  wlBtnLoading(e.currentTarget, () => {
    WL_LEARN_LINKS.unshift({ id: 'll-' + Date.now(), groupId: wlLearnGroupId, name, url });
    wlSaveLearnLinks();
    renderLinks();
    wlCloseModal('wl-learn-link-modal');
    wlToast("Havola qo'shildi.");
  });
};

function wlDeleteLearnLink(id) {
  const idx = WL_LEARN_LINKS.findIndex(l => l.id === id);
  if (idx > -1) WL_LEARN_LINKS.splice(idx, 1);
  wlSaveLearnLinks();
  renderLinks();
  wlToast("Havola o'chirildi.");
}

function renderLessonsAndLinksButtons() {
  const amSpeakerNow = wlIsGroupSpeaker(wlLearnGroup_, WL_ME_ID);
  document.getElementById('wl-learn-lesson-add').style.display = amSpeakerNow ? '' : 'none';
  document.getElementById('wl-learn-link-add').style.display = amSpeakerNow ? '' : 'none';
}
renderLessonsAndLinksButtons();

wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 2: Verify syntax**

Run:
```bash
node "<scratchpad>/check-html.js" learn-group.html
```
Expected: `All inline scripts OK: learn-group.html`

---

### Task 5: Full verification pass + `plan.md` roadmap update

**Files:**
- Modify: `plan.md` (add `learn.html`/`learn-group.html` to the page table near the top, and a short "Learn" subsection near the other feature write-ups, following the same style as the "Tashkilot sozlamalari" subsection added for `owner/settings.html`)

- [ ] **Step 1: Re-run syntax checks on every touched/created file in one pass**

```bash
node --check mock-data.js && node --check app.js && node --check i18n.js && echo "core OK"
node "<scratchpad>/check-html.js" learn.html learn-group.html
```
Expected: `core OK` then `All inline scripts OK: learn.html, learn-group.html`

- [ ] **Step 2: Cross-check every `data-i18n`/`wlT('key')` reference in the two new files against `WL_DICT`**

```bash
node -e '
const fs = require("fs");
const i18nSrc = fs.readFileSync("i18n.js", "utf8");
const dictKeys = new Set([...i18nSrc.matchAll(/^\s*([A-Za-z0-9_]+):\s*\{\s*uz:/gm)].map(m => m[1]));
const files = ["learn.html", "learn-group.html"];
let missing = [];
for (const f of files) {
  const src = fs.readFileSync(f, "utf8");
  const refs = new Set();
  for (const m of src.matchAll(/data-i18n="([^"]+)"/g)) refs.add(m[1]);
  for (const m of src.matchAll(/wlT\(.([A-Za-z0-9_]+)./g)) refs.add(m[1]);
  for (const r of refs) if (r && !dictKeys.has(r)) missing.push(f + " -> " + r);
}
console.log(missing.length ? missing.join("\n") : "All i18n keys referenced exist in WL_DICT");
'
```
Expected: `All i18n keys referenced exist in WL_DICT`

- [ ] **Step 3: Update `plan.md`**

Add a row to the "Sahifalar" table (near the top, alongside other page rows like `badges.html`/`certificates.html`):

```
| `learn.html` | Learn — texnologiya guruhlari (kartalar), so'nggi darslar tasmasi, guruh yaratish |
| `learn-group.html?id=` | Bitta guruh — a'zolar/ma'ruzachilar boshqaruvi, darslar (video + reaksiya), tavsiya havolalar |
```

Add a short subsection (near the end of the file, after any existing feature write-ups) describing the feature the same way other sub-projects are documented — data model, page structure, and the speaker-only-button access pattern — referencing `docs/superpowers/specs/2026-07-21-learn-page-design.md` for full detail.

- [ ] **Step 4: Manual smoke check (describe to the user, since there is no automated browser test in this project)**

Report back covering: group creation via "+ Yangi guruh" on `learn.html`, navigating into a seeded group, confirming "+ Yangi dars"/"+ Havola qo'shish" are hidden for a non-speaker `WL_ME_ID` and visible after using "Ma'ruzachi qilish" on yourself, adding a lesson with a YouTube URL and confirming the iframe embed renders, and confirming a like-reaction toggle persists after a page reload (because `WL_LESSONS` is now `localStorage`-backed).

---

## Self-review notes

- **Spec coverage:** every bullet in `2026-07-21-learn-page-design.md` maps to a step above — data model (Task 1), nav/i18n/video-preview infra (Task 2), `learn.html` (Task 3), `learn-group.html` (Task 4), verification (Task 5). No spec requirement was left without a task.
- **No placeholders:** every step has literal, complete code — no "add appropriate handling" language.
- **Type/name consistency checked:** `wlLearnGroup_`, `wlLearnGroupId`, `WL_LEARN_GROUPS`/`WL_LESSONS`/`WL_LEARN_LINKS`, and every `wlSave*`/`wl*Of`/`wlIsGroupSpeaker`/`wlHasReactedLesson`/`wlToggleLessonReaction` name is used identically across Tasks 1, 3, and 4.
