# Kameralar grid+zoom va Loyiha rejalari — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add an all-cameras grid view with a zoomable enlarge modal to `security-cameras.html`, and add a per-project "plans" (rejalar) list shown in a shared modal, surfaced from both `projects.html` and a new "Loyihalar" summary card on `reports.html`.

**Architecture:** Pure static HTML/CSS/vanilla-JS additions, following this repo's existing per-page-inline-`<script>` convention. Two small shared helpers go in `app.js` (icons + the project-plans modal renderer) because they're consumed by two pages; everything camera-specific stays inline in `security-cameras.html` since only that page needs it. No new build step, no new dependencies.

**Tech Stack:** Vanilla JS, `styles.css` design tokens, existing `wlOpenModal`/`wlCloseModal`/`wlInitModals`/`wlInitTabs`/`wlIcon`/`wlT`/`wlApplyI18n` helpers from `app.js`.

## Global Constraints

- This repository has **no backend, no build step, and no automated test runner** (confirmed via `README.md`/`plan.md`) — every "verify" step below means: open the specific `.html` file directly in a browser and check the described behavior. Use the `run` skill if available to launch/screenshot, otherwise open the file manually.
- This directory is **not a git repository** (`git rev-parse --is-inside-work-tree` fails) — do **not** include `git add`/`git commit` steps. Just save the files.
- All new UI strings (buttons, tab labels, headings, chip labels) must be added to `i18n.js` with both `uz` and `ru` values — this repo's i18n policy requires structural chrome text (not free-text mock content) to always be bilingual.
- Follow existing code style exactly: template-literal `.map().join('')` rendering, `wlT('key')` for every user-facing string, `wlApplyI18n()` called after any DOM rebuild that contains `data-i18n` attributes, inline `style="..."` for one-off layout (this file does not use a CSS framework or utility classes beyond the ones already in `styles.css`).
- Reuse existing design tokens/classes (`.chip`, `.card`, `.modal-overlay`/`.modal`, `.tabs`/`.tab-btn`/`.tab-panel`, `.bar-track`/`.bar-fill`, `var(--green-50)` etc.) — do not invent new colors.

---

### Task 1: Mock data — add `plans[]` to each project

**Files:**
- Modify: `mock-data.js:200-229` (the `WL_PROJECTS` array)

**Interfaces:**
- Produces: `WL_PROJECTS[i].plans` — an array of `{ name: string, status: 'in_progress'|'done', startDate: 'YYYY-MM-DD', endDate: 'YYYY-MM-DD'|null }`, consumed by Task 3's `wlProjectPlansModalBody()`.

- [ ] **Step 1: Replace the `WL_PROJECTS` array**

Open `mock-data.js`, find the block at lines 200-229 (starts with `const WL_PROJECTS = [` and ends with the matching `];`). Replace the whole block with:

```js
const WL_PROJECTS = [
  {
    id: 'pr-1', name: 'XB Cashbox — ATM Gateway integratsiyasi', stage: 'coding', progress: 68,
    lead: 'u-otabek', team: ['u-aziz', 'u-bekzod'],
    startDate: '2026-05-01', dueDate: '2026-08-15', tasksTotal: 42, tasksDone: 28,
    stoppers: [
      { text: 'IABS tomonidan test muhiti hali tayyor emas', needsHelpFrom: 'company', resolved: false },
    ],
    plans: [
      { name: "Talablarni yig'ish", status: 'done', startDate: '2026-05-01', endDate: '2026-05-10' },
      { name: 'API dizayni va arxitektura', status: 'done', startDate: '2026-05-11', endDate: '2026-05-28' },
      { name: 'Backend integratsiya (IABS)', status: 'in_progress', startDate: '2026-05-29', endDate: null },
      { name: 'Xavfsizlik testlari', status: 'in_progress', startDate: '2026-07-05', endDate: null },
    ],
  },
  {
    id: 'pr-2', name: 'Compas Portal — mobil versiya', stage: 'analysis', progress: 15,
    lead: 'u-nigora', team: ['u-nigora'],
    startDate: '2026-07-01', dueDate: '2026-10-01', tasksTotal: 20, tasksDone: 3,
    stoppers: [
      { text: "Dizayn maketlari hali tasdiqlanmagan", needsHelpFrom: 'u-shahnoza', resolved: false },
    ],
    plans: [
      { name: "Talablar va foydalanuvchi intervyulari", status: 'done', startDate: '2026-07-01', endDate: '2026-07-08' },
      { name: 'Dizayn maketlarini ishlab chiqish', status: 'in_progress', startDate: '2026-07-09', endDate: null },
    ],
  },
  {
    id: 'pr-3', name: 'DevOps — CI/CD yangilash', stage: 'not_started', progress: 0,
    lead: 'u-madina', team: ['u-madina'],
    startDate: '2026-08-01', dueDate: '2026-09-30', tasksTotal: 0, tasksDone: 0,
    stoppers: [],
    plans: [],
  },
  {
    id: 'pr-4', name: 'HR — Onboarding avtomatlashtirish', stage: 'done', progress: 100,
    lead: 'u-rm', team: ['u-rm', 'u-shahnoza'],
    startDate: '2026-03-01', dueDate: '2026-06-01', tasksTotal: 18, tasksDone: 18,
    stoppers: [],
    plans: [
      { name: 'Jarayonlarni tahlil qilish', status: 'done', startDate: '2026-03-01', endDate: '2026-03-15' },
      { name: 'Tizim arxitekturasi', status: 'done', startDate: '2026-03-16', endDate: '2026-04-05' },
      { name: 'Ishlab chiqish va integratsiya', status: 'done', startDate: '2026-04-06', endDate: '2026-05-10' },
      { name: 'Test va joriy etish', status: 'done', startDate: '2026-05-11', endDate: '2026-06-01' },
    ],
  },
];
```

- [ ] **Step 2: Verify**

Open `projects.html` directly in a browser (no server needed). Confirm the page still renders 4 project cards exactly as before (stage pipeline, progress bar, lead/team, stoppers) — this step only adds a new field, so nothing visible should change yet. Open the browser dev console and confirm no errors.

---

### Task 2: i18n — add new keys

**Files:**
- Modify: `i18n.js:88` (after `project_field_stage`, before the `// leadership: reports` comment)
- Modify: `i18n.js:111` (after `cam_live_placeholder`, before the `// common` comment)

**Interfaces:**
- Produces: i18n keys `project_no_plans`, `plan_status_inprogress`, `plan_status_done`, `plan_started`, `rep_projects`, `cam_view_floors`, `cam_view_grid`, `cam_enlarge`, `cam_zoom_reset` — consumed by Tasks 3, 5, 6, 7 via `wlT('<key>')`.

- [ ] **Step 1: Add project-plans keys**

In `i18n.js`, immediately after this existing line (currently line 88):

```js
  project_field_stage: { uz: 'Boshlang\'ich bosqich', ru: 'Начальный этап' },
```

insert:

```js
  project_plans_title: { uz: 'Rejalar', ru: 'Планы' },
  project_no_plans: { uz: "Hali reja belgilanmagan", ru: 'Планы пока не определены' },
  plan_status_inprogress: { uz: 'Jarayonda', ru: 'В процессе' },
  plan_status_done: { uz: 'Tugallangan', ru: 'Завершено' },
  plan_started: { uz: 'Boshlangan', ru: 'Начато' },
```

- [ ] **Step 2: Add reports + camera keys**

Immediately after this existing line (currently line 91, right after Step 1's insertion shifts numbers — search for the text instead of the line number):

```js
  rep_badges: { uz: 'Berilgan badgelar', ru: 'Выданные бейджи' },
```

insert directly after it:

```js
  rep_projects: { uz: 'Loyihalar', ru: 'Проекты' },
```

- [ ] **Step 3: Add camera view/zoom keys**

Immediately after this existing line:

```js
  cam_live_placeholder: { uz: "Jonli efir (mockup — real oqim yo'q)", ru: 'Прямой эфир (мокап — реального потока нет)' },
```

insert:

```js
  cam_view_floors: { uz: 'Qavat bo\'yicha', ru: 'По этажам' },
  cam_view_grid: { uz: 'Barcha kameralar', ru: 'Все камеры' },
  cam_enlarge: { uz: 'Kattalashtirish', ru: 'Увеличить' },
  cam_zoom_reset: { uz: 'Asl holat', ru: 'Сбросить' },
```

- [ ] **Step 4: Verify**

Open `projects.html` in a browser, open dev console, run `wlT('plan_status_done')` — expect it to return `"Tugallangan"` (or `"Завершено"` if `ru` is active). Run `wlT('cam_view_grid')` — expect `"Barcha kameralar"`. No console errors on page load.

---

### Task 3: Shared helpers in `app.js` — icons + project-plans modal renderer

**Files:**
- Modify: `app.js:58` (inside `WL_ICONS`, after the `kanban` entry, before the closing `};`)
- Modify: `app.js:488` (after the `wlInitModals` function, before `/* Salary reveal */`)

**Interfaces:**
- Consumes: `WL_PROJECTS[i].plans` (Task 1), `wlT()` (existing), i18n keys from Task 2.
- Produces:
  - `wlIcon('minus')`, `wlIcon('expand')` — new icon names usable anywhere `wlIcon(name, cls)` is called.
  - `wlProjectPlansModalBody(project)` → returns an HTML string (inner content for the modal body).
  - `wlOpenProjectPlansModal(project)` → fills `#wl-plans-title`/`#wl-plans-body` (must exist in the calling page) and calls `wlOpenModal('wl-plans-modal')`. Used by `projects.html` and `reports.html` (Tasks 5 and 6), each of which must include a `#wl-plans-modal` skeleton with those two IDs inside it.

- [ ] **Step 1: Add two new icons**

In `app.js`, find this line (currently line 58):

```js
  kanban: '<rect x="3" y="4" width="6" height="16" rx="1.5"/><rect x="9.5" y="4" width="6" height="10" rx="1.5"/><rect x="16" y="4" width="6" height="13" rx="1.5"/>',
```

Add two new entries directly after it (still inside the `WL_ICONS` object, before the closing `};`):

```js
  minus: '<path d="M5 12h14"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
```

- [ ] **Step 2: Add the shared project-plans modal renderer**

In `app.js`, find `wlInitModals` (currently ends around line 488, right before the `/* Salary reveal */` comment). Insert this new block immediately after the closing `}` of `wlInitModals`:

```js
/* Project plans modal — shared by projects.html and reports.html.
   Both pages must include a #wl-plans-modal skeleton with #wl-plans-title/#wl-plans-body. */
function wlProjectPlansModalBody(project) {
  const plans = project.plans || [];
  if (!plans.length) {
    return `<p class="muted" style="font-size:12.5px;">${wlT('project_no_plans')}</p>`;
  }
  const inProgress = plans.filter(p => p.status === 'in_progress');
  const done = plans.filter(p => p.status === 'done');
  const row = (p, bg) => `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 12px; background:${bg}; border-radius:var(--radius-sm); margin-bottom:6px;">
      <span style="font-size:12.5px; font-weight:700;">${p.name}</span>
      <span class="muted" style="font-size:11px; flex-shrink:0;">${p.status === 'done' ? p.startDate + ' → ' + p.endDate : wlT('plan_started') + ': ' + p.startDate}</span>
    </div>`;
  const group = (title, items, bg) => !items.length ? '' : `
    <div style="margin-bottom:14px;">
      <div class="label" style="margin-bottom:8px;">${title}</div>
      ${items.map(p => row(p, bg)).join('')}
    </div>`;
  return group(wlT('plan_status_inprogress'), inProgress, 'var(--surface-2)') +
         group(wlT('plan_status_done'), done, 'var(--green-50)');
}

function wlOpenProjectPlansModal(project) {
  document.getElementById('wl-plans-title').textContent = project.name;
  document.getElementById('wl-plans-body').innerHTML = wlProjectPlansModalBody(project);
  wlOpenModal('wl-plans-modal');
}
```

- [ ] **Step 3: Verify**

Open `projects.html` in a browser, open dev console. Run:

```js
wlProjectPlansModalBody(WL_PROJECTS[0])
```

Expect an HTML string containing `"Backend integratsiya (IABS)"` and `"API dizayni va arxitektura"`. Run `wlProjectPlansModalBody(WL_PROJECTS[2])` (the `not_started` project with `plans: []`) — expect it to return the "Hali reja belgilanmagan" paragraph. No console errors.

---

### Task 4: CSS — camera grid tiles, enlarge button, zoom controls

**Files:**
- Modify: `styles.css:587` (right after the `.cam-feed.offline` rule, before the `/* Project stage pipeline` comment)

**Interfaces:**
- Produces classes consumed by Task 7: `.cam-tile`, `.cam-feed .enlarge-btn`, `.cam-zoom-wrap`, `.cam-zoom-controls`.

- [ ] **Step 1: Add the new rules**

In `styles.css`, find this line (currently line 587):

```css
.cam-feed.offline { background: linear-gradient(160deg, #2a2a2a, #1a1a1a); }
```

Insert directly after it:

```css
/* Camera grid tiles ("Barcha kameralar" tab) */
.cam-tile { cursor: pointer; transition: transform .15s ease; }
.cam-tile:hover { transform: translateY(-2px); }
.cam-tile .cam-feed { aspect-ratio: 16 / 10; margin-bottom: 8px; }
.cam-tile .cam-feed svg { width: 26px; height: 26px; }

/* Enlarge button overlaid on the selected-camera feed panel */
.cam-feed .enlarge-btn {
  position: absolute; top: 12px; right: 12px; width: 30px; height: 30px; border-radius: 50%;
  background: rgba(0,0,0,0.45); border: none; color: #fff; cursor: pointer; display: grid; place-items: center;
}
.cam-feed .enlarge-btn svg { width: 15px; height: 15px; }
.cam-feed .enlarge-btn:hover { background: rgba(0,0,0,0.65); }

/* Camera enlarge modal — zoom */
.cam-zoom-wrap { aspect-ratio: 16 / 9; border-radius: var(--radius-lg); overflow: hidden; display: flex; align-items: center; justify-content: center; background: #0f0d1c; }
.cam-zoom-wrap .cam-feed { width: 100%; height: 100%; aspect-ratio: auto; transition: transform .15s ease; }
.cam-zoom-controls { display: flex; align-items: center; justify-content: center; gap: 12px; margin-top: 12px; }
.cam-zoom-controls .btn { width: 34px; height: 34px; padding: 0; display: grid; place-items: center; }
.cam-zoom-controls span { font-size: 12.5px; font-weight: 700; min-width: 44px; text-align: center; }
```

- [ ] **Step 2: Verify**

Open `styles.css` and confirm no duplicate/unbalanced braces around your insertion (the file should still have matching `{`/`}` count — visually check the block you added is self-contained). This step has no visual effect on its own since no HTML uses these classes yet; verification happens visually in Task 7.

---

### Task 5: `projects.html` — clickable cards + plans modal

**Files:**
- Modify: `projects.html:26` (right after the closing `</div>` of `<div id="wl-pr-list">`, before the existing `<div class="modal-overlay" id="wl-pr-modal">`)
- Modify: `projects.html:80-81` (the opening `<div class="card">` of each rendered project card, inside `renderProjects()`)

**Interfaces:**
- Consumes: `wlOpenProjectPlansModal(project)` (Task 3), `WL_PROJECTS[i].plans` (Task 1).

- [ ] **Step 1: Add the plans-modal skeleton**

In `projects.html`, find line 26-27:

```html
      <div id="wl-pr-list" style="display:flex; flex-direction:column; gap:16px;"></div>
    </main>
```

Directly after the existing `<div class="modal-overlay" id="wl-pr-modal">...</div>` block (which currently ends at line 51), insert a new modal block:

```html

<div class="modal-overlay" id="wl-plans-modal">
  <div class="modal">
    <div class="modal-head"><h3 id="wl-plans-title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body" id="wl-plans-body"></div>
  </div>
</div>
```

(Place it as a sibling right after the `wl-pr-modal` block's closing `</div>`, before the `<script src="mock-data.js">` line.)

- [ ] **Step 2: Make each project card open the plans modal**

In `projects.html`, inside the `renderProjects()` function, find this line (currently line 80):

```js
    <div class="card">
```

Replace it with:

```js
    <div class="card" style="cursor:pointer;" onclick="wlOpenProjectPlansModal(WL_PROJECTS.find(x => x.id === '${p.id}'))">
```

- [ ] **Step 3: Verify**

Open `projects.html` in a browser. Click on the "XB Cashbox — ATM Gateway integratsiyasi" card (anywhere on it). Expect a modal to open titled with the project name, showing a "Jarayonda" group with 2 items (Backend integratsiya, Xavfsizlik testlari) and a "Tugallangan" group with 2 items, each showing dates. Click the "DevOps — CI/CD yangilash" card — expect the modal to show "Hali reja belgilanmagan" instead. Click the modal's `&times;` button — expect it to close. Confirm clicking "Yangi loyiha" (top-right button) still opens the *original* add-project modal, unaffected.

---

### Task 6: `reports.html` — "Loyihalar" card + plans modal

**Files:**
- Modify: `reports.html:58` (right after the closing `</div>` of the Badges card, before `</main>`)
- Modify: `reports.html:151` (before `wlApplyI18n();` at the end of the inline script)

**Interfaces:**
- Consumes: `wlOpenProjectPlansModal(project)` (Task 3), `WL_PROJECTS` (Task 1), `wlT('rep_projects')`/`stage_*` keys (Task 2 / existing).

- [ ] **Step 1: Add the new card markup**

In `reports.html`, find lines 55-58:

```html
      <div class="card">
        <div class="card-head"><h3 data-i18n="rep_badges"></h3></div>
        <div id="wl-rep-badge-list" style="display:flex; flex-direction:column; gap:10px;"></div>
      </div>
```

Insert a new card directly after this block (still before `</main>`):

```html

      <div class="card" style="margin-top:16px;">
        <div class="card-head"><h3 data-i18n="rep_projects"></h3></div>
        <div id="wl-rep-projects-list" style="display:flex; flex-direction:column; gap:10px;"></div>
      </div>
```

- [ ] **Step 2: Add the shared plans-modal skeleton**

Also in `reports.html`, right after `</div>` that closes `<div class="shell">` (currently line 61) and before the `<script src="mock-data.js">` line, insert:

```html

<div class="modal-overlay" id="wl-plans-modal">
  <div class="modal">
    <div class="modal-head"><h3 id="wl-plans-title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body" id="wl-plans-body"></div>
  </div>
</div>
```

- [ ] **Step 3: Call `wlInitModals()`**

In `reports.html`'s inline `<script>` block, find:

```js
wlRenderShell('reports', 'nav_reports');
```

Change it to:

```js
wlRenderShell('reports', 'nav_reports');
wlInitModals();
```

- [ ] **Step 4: Render the projects list**

In `reports.html`, find the final line of the script (currently line 151):

```js
wlApplyI18n();
```

Insert directly before it:

```js
/* --- Projects --- */
const STAGE_CHIP = { not_started: 'slate', analysis: 'blue', coding: 'primary', done: 'green' };
document.getElementById('wl-rep-projects-list').innerHTML = WL_PROJECTS.map(p => `
  <div style="display:flex; align-items:center; gap:10px; cursor:pointer;" onclick="wlOpenProjectPlansModal(WL_PROJECTS.find(x => x.id === '${p.id}'))">
    <div style="flex:1; min-width:0;">
      <div style="font-size:12.5px; font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${p.name}</div>
      <div class="bar-track" style="margin-top:6px;"><div class="bar-fill" style="width:${p.progress}%"></div></div>
    </div>
    <span class="chip ${STAGE_CHIP[p.stage]}" style="flex-shrink:0;">${wlT('stage_' + p.stage)}</span>
  </div>
`).join('');
```

(Leave the trailing `wlApplyI18n();` in place, now running after this block.)

- [ ] **Step 5: Verify**

Open `reports.html` in a browser. Confirm a new "Loyihalar" card appears at the bottom with 4 rows, each showing project name, a progress bar, and a stage chip (e.g. "Coding" in the primary color, "Tugallangan" in green). Click a row — expect the same plans modal from Task 5 to open with that project's plans. Confirm the existing Attendance/Payroll/Lateness/Feedback/Badges cards are all unchanged.

---

### Task 7: `security-cameras.html` — tabs, grid view, enlarge+zoom modal

**Files:**
- Modify: `security-cameras.html:15-30` (page body — wrap existing content in tabs, add grid tab panel)
- Modify: `security-cameras.html` (add the cam modal skeleton before the closing `</div>` of `.shell`)
- Modify: `security-cameras.html:69-105` (script — `wlSelectCam`/`renderCamPanel`, add grid render + modal/zoom logic)

**Interfaces:**
- Consumes: `wlIcon('expand')`/`wlIcon('minus')` (Task 3), `.cam-tile`/`.cam-zoom-wrap`/`.cam-zoom-controls`/`.enlarge-btn` CSS (Task 4), `wlFloor(id)`/`wlIcon`/`wlT`/`wlOpenModal`/`wlInitTabs` (existing), `WL_CAMERAS` (existing, unmodified).

- [ ] **Step 1: Replace the page body markup**

In `security-cameras.html`, replace lines 15-30:

```html
      <div class="page-head">
        <h1 data-i18n="cameras_title"></h1>
        <p data-i18n="cameras_sub"></p>
      </div>

      <div class="grid dash">
        <div class="wl-building">
          <div class="wl-building-roof"></div>
          <div id="wl-cam-floors"></div>
        </div>

        <div class="card">
          <div class="cam-feed" id="wl-cam-feed"></div>
          <div id="wl-cam-info" style="margin-top:16px;"></div>
        </div>
      </div>
```

with:

```html
      <div class="page-head">
        <h1 data-i18n="cameras_title"></h1>
        <p data-i18n="cameras_sub"></p>
      </div>

      <div class="tabs" id="wl-cam-tabs">
        <button class="tab-btn active" data-tab="wl-cam-tab-floors" data-i18n="cam_view_floors"></button>
        <button class="tab-btn" data-tab="wl-cam-tab-grid" data-i18n="cam_view_grid"></button>
      </div>

      <div class="tab-panel active" id="wl-cam-tab-floors">
        <div class="grid dash">
          <div class="wl-building">
            <div class="wl-building-roof"></div>
            <div id="wl-cam-floors"></div>
          </div>

          <div class="card">
            <div class="cam-feed" id="wl-cam-feed"></div>
            <div id="wl-cam-info" style="margin-top:16px;"></div>
          </div>
        </div>
      </div>

      <div class="tab-panel" id="wl-cam-tab-grid">
        <div class="grid" id="wl-cam-grid" style="grid-template-columns: repeat(auto-fill, minmax(200px,1fr)); gap:14px;"></div>
      </div>
```

- [ ] **Step 2: Add the enlarge/zoom modal skeleton**

In `security-cameras.html`, find the closing of `.shell` (the `</div>` right before `<script src="mock-data.js">`, currently around line 33-35):

```html
    </main>
  </div>
</div>

<script src="mock-data.js"></script>
```

Insert a new modal block between `</div>` (closing `.shell`) and `<script src="mock-data.js">`:

```html
    </main>
  </div>
</div>

<div class="modal-overlay" id="wl-cam-modal">
  <div class="modal" style="max-width:640px;">
    <div class="modal-head"><h3 id="wl-cam-modal-title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body">
      <div class="cam-zoom-wrap">
        <div class="cam-feed" id="wl-cam-modal-feed"></div>
      </div>
      <div class="cam-zoom-controls">
        <button class="btn" id="wl-cam-zoom-out">&minus;</button>
        <span id="wl-cam-zoom-pct">100%</span>
        <button class="btn" id="wl-cam-zoom-in">+</button>
        <button class="btn" id="wl-cam-zoom-reset" data-i18n="cam_zoom_reset"></button>
      </div>
      <div id="wl-cam-modal-info" style="margin-top:14px;"></div>
    </div>
  </div>
</div>

<script src="mock-data.js"></script>
```

- [ ] **Step 3: Update the script — init tabs/modals, render grid, add zoom + modal logic**

In `security-cameras.html`'s inline `<script>`, find:

```js
wlRenderShell('security-cameras', 'nav_cameras');
```

Replace it with:

```js
wlRenderShell('security-cameras', 'nav_cameras');
wlInitTabs();
wlInitModals();
```

Next, find `renderCamPanel()`'s body (the function currently spans roughly lines 76-104). Replace the whole function with:

```js
function renderCamPanel() {
  const c = wlSelectedCam;
  const feed = document.getElementById('wl-cam-feed');
  const info = document.getElementById('wl-cam-info');
  if (!c) {
    feed.className = 'cam-feed';
    feed.innerHTML = `${wlIcon('camera')}<span style="font-size:12.5px; font-weight:600;">${wlT('cam_select_hint')}</span>`;
    info.innerHTML = '';
    return;
  }
  feed.className = 'cam-feed' + (c.status === 'offline' ? ' offline' : '');
  feed.innerHTML = `
    ${c.status === 'online' ? `<div class="live-badge"><span class="dot"></span>LIVE</div>` : ''}
    <button class="enlarge-btn" id="wl-cam-enlarge" title="${wlT('cam_enlarge')}">${wlIcon('expand')}</button>
    ${wlIcon('camera')}
    <span style="font-size:12px; font-weight:600;">${c.status === 'online' ? wlT('cam_live_placeholder') : wlT('cam_status_offline')}</span>
  `;
  document.getElementById('wl-cam-enlarge').onclick = () => wlOpenCamModal(c);
  const fl = wlFloor(c.floor);
  info.innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
      <div style="font-size:14px; font-weight:800;">${c.name}</div>
      <span class="chip ${c.status === 'online' ? 'green' : 'slate'}">${c.status === 'online' ? wlT('cam_status_online') : wlT('cam_status_offline')}</span>
    </div>
    <div class="muted" style="font-size:12px; margin-bottom:6px;">${fl.name} &middot; ${fl.level}</div>
    <div style="display:flex; justify-content:space-between; font-size:12px; padding-top:10px; border-top:1px solid var(--border);">
      <span class="muted" data-i18n="cam_last_motion"></span><span style="font-weight:700;">${c.lastMotion}</span>
    </div>
  `;
  wlApplyI18n();
}
renderCamPanel();
```

(This is the same function as before, plus the `.enlarge-btn` in the feed markup and its `onclick` wiring — everything else is unchanged.)

Immediately after `renderCamPanel();` (the call, not the function), add the grid render and the modal/zoom logic:

```js
/* --- "Barcha kameralar" grid tab --- */
function renderCamGrid() {
  document.getElementById('wl-cam-grid').innerHTML = WL_CAMERAS.map(c => {
    const fl = wlFloor(c.floor);
    return `
    <div class="cam-tile" onclick='wlOpenCamModal(WL_CAMERAS.find(x => x.id === "${c.id}"))'>
      <div class="cam-feed ${c.status === 'offline' ? 'offline' : ''}">
        ${c.status === 'online' ? `<div class="live-badge"><span class="dot"></span>LIVE</div>` : ''}
        ${wlIcon('camera')}
      </div>
      <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
        <span style="font-size:12px; font-weight:700; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${c.name}</span>
        <span class="chip ${c.status === 'online' ? 'green' : 'slate'}" style="flex-shrink:0; font-size:10px; padding:3px 8px;">${c.status === 'online' ? wlT('cam_status_online') : wlT('cam_status_offline')}</span>
      </div>
      <div class="muted" style="font-size:10.5px; margin-top:2px;">${fl.name}</div>
    </div>`;
  }).join('');
}
renderCamGrid();

/* --- Enlarge + zoom modal (used by both the floor-panel enlarge button and grid tiles) --- */
let wlCamZoom = 1;
function wlSetCamZoom(z) {
  wlCamZoom = Math.min(2.5, Math.max(1, Math.round(z * 100) / 100));
  document.getElementById('wl-cam-modal-feed').style.transform = 'scale(' + wlCamZoom + ')';
  document.getElementById('wl-cam-zoom-pct').textContent = Math.round(wlCamZoom * 100) + '%';
}
document.getElementById('wl-cam-zoom-in').onclick = () => wlSetCamZoom(wlCamZoom + 0.25);
document.getElementById('wl-cam-zoom-out').onclick = () => wlSetCamZoom(wlCamZoom - 0.25);
document.getElementById('wl-cam-zoom-reset').onclick = () => wlSetCamZoom(1);

function wlOpenCamModal(c) {
  document.getElementById('wl-cam-modal-title').textContent = c.name;
  const modalFeed = document.getElementById('wl-cam-modal-feed');
  modalFeed.className = 'cam-feed' + (c.status === 'offline' ? ' offline' : '');
  modalFeed.innerHTML = `
    ${c.status === 'online' ? `<div class="live-badge"><span class="dot"></span>LIVE</div>` : ''}
    ${wlIcon('camera')}
    <span style="font-size:12px; font-weight:600;">${c.status === 'online' ? wlT('cam_live_placeholder') : wlT('cam_status_offline')}</span>
  `;
  const fl = wlFloor(c.floor);
  document.getElementById('wl-cam-modal-info').innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between;">
      <span class="chip ${c.status === 'online' ? 'green' : 'slate'}">${c.status === 'online' ? wlT('cam_status_online') : wlT('cam_status_offline')}</span>
      <span class="muted" style="font-size:11.5px;">${fl.name} &middot; ${fl.level}</span>
    </div>
    <div style="display:flex; justify-content:space-between; font-size:12px; padding-top:10px; margin-top:10px; border-top:1px solid var(--border);">
      <span class="muted">${wlT('cam_last_motion')}</span><span style="font-weight:700;">${c.lastMotion}</span>
    </div>
  `;
  wlSetCamZoom(1);
  wlOpenModal('wl-cam-modal');
}
```

Leave the final `wlApplyI18n();` at the end of the script as-is (it now also picks up the new tab labels and zoom-reset button).

- [ ] **Step 4: Verify — floor view (unchanged behavior + new enlarge)**

Open `security-cameras.html` in a browser. Confirm the default "Qavat bo'yicha" tab looks identical to before (building with floors, camera buttons). Click a camera button (e.g. "Resepshn") — confirm the right panel updates as before, and a small circular enlarge icon now appears in the top-right of the feed. Click the enlarge icon — expect the zoom modal to open, titled "Resepshn", showing "100%" and the placeholder feed.

- [ ] **Step 5: Verify — grid view**

Click the "Barcha kameralar" tab — expect a grid of 7 tiles, each with a mini feed placeholder, camera name, an online/offline chip, and floor name. Click any tile — expect the same enlarge modal to open for that camera.

- [ ] **Step 6: Verify — zoom controls**

With the modal open, click `+` three times — expect the percentage label to go 100% → 125% → 150% → 175% and the placeholder visibly scales up (clipped by the dark rounded container, no overflow outside it). Click `−` once — expect it to drop to 150%. Click "Asl holat" — expect it to reset to 100%. Click `+` past 2.5x (ten times) — expect it to cap at 250% and not go higher. Close the modal and reopen it on a different camera — expect zoom to start back at 100%.

- [ ] **Step 7: Verify — language toggle**

Switch the language toggle (topbar) to Russian, reload if needed. Confirm the tab labels read "По этажам" / "Все камеры", and the zoom-reset button reads "Сбросить". Switch back to Uzbek.

---

### Task 8: `plan.md` — document the new functionality

**Files:**
- Modify: `plan.md:70` (the `projects.html` row)
- Modify: `plan.md:72` (the `security-cameras.html` row)
- Modify: `plan.md:71` (the `reports.html` row)
- Modify: `plan.md:97` (the "Xonalar/Kameralar" design-system bullet)
- Modify: `plan.md:141` (the "Projects:" line in the ma'lumot modeli section)

- [ ] **Step 1: Update the `projects.html` sahifalar-table row**

Find (currently line 70):

```
| `projects.html` | Loyihalar portfeli — bosqich pipeline (Boshlanmagan→Analitika→Coding→Tugallangan), % bajarilgan, yetakchi/jamoa, to'siqlar (kimdan yordam kerak), yangi loyiha qo'shish |
```

Replace with:

```
| `projects.html` | Loyihalar portfeli — bosqich pipeline (Boshlanmagan→Analitika→Coding→Tugallangan), % bajarilgan, yetakchi/jamoa, to'siqlar (kimdan yordam kerak), yangi loyiha qo'shish; kartaga bosilganda rejalar (vazifalar) ro'yxati modalda ochiladi — jarayondagi va tugallangan, sanalari bilan |
```

- [ ] **Step 2: Update the `reports.html` row**

Find (currently line 71):

```
| `reports.html` | Umumiy davomat, oylik fondi, kechikishlar reytingi, olingan feedbacklar, berilgan badgelar |
```

Replace with:

```
| `reports.html` | Umumiy davomat, oylik fondi, kechikishlar reytingi, olingan feedbacklar, berilgan badgelar, loyihalar holati (qatorga bosilganda `projects.html` bilan bir xil rejalar modali) |
```

- [ ] **Step 3: Update the `security-cameras.html` row**

Find (currently line 72):

```
| `security-cameras.html` | Kuzatuv kameralari — bino ko'rinishida (rooms.html bilan bir xil qavat-vizual), qavat bo'yicha kamera ikonkalari, tanlansa o'ng panelda holat/oxirgi harakat |
```

Replace with:

```
| `security-cameras.html` | Kuzatuv kameralari — bino ko'rinishida (rooms.html bilan bir xil qavat-vizual), qavat bo'yicha kamera ikonkalari, tanlansa o'ng panelda holat/oxirgi harakat; "Barcha kameralar" tab — hammasi grid ko'rinishida; istalgan kameraga bosilganda kattalashtirilgan modal, zoom in/out bilan |
```

- [ ] **Step 4: Update the design-system "Xonalar/Kameralar" bullet**

Find (currently line 97):

```
- **Xonalar/Kameralar** — 5 qavat (`WL_FLOORS`), "bino ko'rinishidagi ramka" (`.wl-building`) ichida, teskari tartibda (4-qavat/Washington tepada → yer osti/California pastda). Bu vizual metafora ikkala sahifada (`rooms.html`, `security-cameras.html`) bir xil.
```

Replace with:

```
- **Xonalar/Kameralar** — 5 qavat (`WL_FLOORS`), "bino ko'rinishidagi ramka" (`.wl-building`) ichida, teskari tartibda (4-qavat/Washington tepada → yer osti/California pastda). Bu vizual metafora ikkala sahifada (`rooms.html`, `security-cameras.html`) bir xil. `security-cameras.html`da qo'shimcha "Barcha kameralar" grid tab (`.cam-tile`) va kattalashtirish modali bor — modal ichida placeholder feed CSS `transform: scale()` orqali zoom in/out qilinadi (real video yo'q, faqat vizual; `wlOpenCamModal()`/`wlSetCamZoom()`, 100%–250%).
```

- [ ] **Step 5: Update the "Projects:" data-model line**

Find (currently line 141):

```
- Projects: `stage: 'not_started'|'analysis'|'coding'|'done'`, `progress` (%), `stoppers: [{text, needsHelpFrom: 'company'|empId, resolved}]`.
```

Replace with:

```
- Projects: `stage: 'not_started'|'analysis'|'coding'|'done'`, `progress` (%), `stoppers: [{text, needsHelpFrom: 'company'|empId, resolved}]`, `plans: [{name, status: 'in_progress'|'done', startDate, endDate}]` — loyiha kartasiga (`projects.html`) yoki `reports.html`dagi "Loyihalar" qatoriga bosilganda umumiy modalda (`wlOpenProjectPlansModal()`, `app.js`) jarayonda/tugallangan guruhlangan holda ko'rsatiladi.
```

- [ ] **Step 6: Verify**

Read through the edited sections of `plan.md` once more and confirm: no leftover placeholder text, the new sentences read grammatically in Uzbek, and every fact stated (function names, class names, i18n key names) matches what was actually implemented in Tasks 1-7.

---

## Final Check (after all 8 tasks)

- [ ] Open `security-cameras.html`, `projects.html`, and `reports.html` once more, one after another, and click through every new interaction described in Tasks 5-7's verify steps in a single pass, to catch any cross-page regression (e.g. confirm `#wl-plans-modal` doesn't collide with any other existing element ID on `reports.html` or `projects.html`).
- [ ] Toggle UZ/RU on each of the three pages and confirm no key shows up as a raw `key_name` string (a missing/typo'd i18n key) anywhere in the new UI.
