# Loyiha Rejalari Jadvali va Sahifa O'tish Animatsiyasi Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix two issues reported on the main platform: (1) the project-plans modal is too small/cramped — replace it with a proper wide `<table>` (bigger text, task/status/priority/date columns, new `priority` field), and show a short preview of a project's plans directly on its card in `projects.html`; (2) the compass-spin page transition is too abrupt — soften it with a proper fade-in/out, and add a brief "dim + compass" exit transition when clicking a sidebar nav item, before the browser actually navigates.

**Architecture:** Pure additive changes to the existing static HTML/CSS/vanilla-JS mockup — no new files, no new dependencies. The plans-table change touches the existing shared `wlProjectPlansModalBody()` helper in `app.js` (already used by both `projects.html` and `reports.html`) plus the mock data and modal markup in those two pages. The transition change touches the existing shared `wlLoaderOn`/`wlLoaderOff`/`wlPageLoadFlash` helpers in `app.js` (used by every page in both the main platform and `owner/`) plus a new delegated click handler for `.nav-item` links.

**Tech Stack:** Vanilla JS, `styles.css` design tokens, existing `wlIcon`/`wlT`/`wlOpenModal`/`wlApplyI18n` helpers.

## Global Constraints

- No backend, no build step, no automated test runner — every "verify" step means opening the file in a browser and checking the described behavior.
- Not a git repository — no `git add`/`git commit` steps.
- New UI strings go in `i18n.js` with both `uz` and `ru` values.
- The reserved brand accent (`.chip.accent`, coral/amber `--accent`) stays reserved for badge/coin gamification only. The priority chips use the already-existing **status** chip colors (`.chip.green/.chip.amber/.chip.rose`), which are a separate, already-established vocabulary used elsewhere for things like lateness severity (`reports.html`) — this is not the reserved accent.
- Reuse the existing `.wl-table` component (used by `hr-payroll.html`/`hr-attendance.html`/`hr-employees.html`) via an additive `.lg` modifier — do not modify the base `.wl-table` rule, since that would change those other pages too.
- The nav-item click interception must not break standard browser affordances: Ctrl/Cmd/Shift/Alt-click and middle-click must still work normally (open in new tab, etc.) — only a plain left-click gets the custom transition.

---

### Task 1: `mock-data.js` — add `priority` to every plan item

**Files:**
- Modify: `mock-data.js` (the `plans` arrays inside `WL_PROJECTS`, added in the previous feature)

**Interfaces:**
- Produces: `WL_PROJECTS[i].plans[j].priority` — `'low' | 'medium' | 'high'`, consumed by Task 4's rewritten `wlProjectPlansModalBody()` and Task 5's card-preview block.

- [ ] **Step 1: Add `priority` to each plan entry**

In `mock-data.js`, find the `WL_PROJECTS` array's `plans` entries and add a `priority` field to each object. Replace the four `plans` blocks with:

For `pr-1`:
```js
    plans: [
      { name: "Talablarni yig'ish", status: 'done', priority: 'low', startDate: '2026-05-01', endDate: '2026-05-10' },
      { name: 'API dizayni va arxitektura', status: 'done', priority: 'medium', startDate: '2026-05-11', endDate: '2026-05-28' },
      { name: 'Backend integratsiya (IABS)', status: 'in_progress', priority: 'high', startDate: '2026-05-29', endDate: null },
      { name: 'Xavfsizlik testlari', status: 'in_progress', priority: 'high', startDate: '2026-07-05', endDate: null },
    ],
```

For `pr-2`:
```js
    plans: [
      { name: "Talablar va foydalanuvchi intervyulari", status: 'done', priority: 'low', startDate: '2026-07-01', endDate: '2026-07-08' },
      { name: 'Dizayn maketlarini ishlab chiqish', status: 'in_progress', priority: 'medium', startDate: '2026-07-09', endDate: null },
    ],
```

`pr-3`'s `plans: []` stays unchanged.

For `pr-4`:
```js
    plans: [
      { name: 'Jarayonlarni tahlil qilish', status: 'done', priority: 'low', startDate: '2026-03-01', endDate: '2026-03-15' },
      { name: 'Tizim arxitekturasi', status: 'done', priority: 'medium', startDate: '2026-03-16', endDate: '2026-04-05' },
      { name: 'Ishlab chiqish va integratsiya', status: 'done', priority: 'high', startDate: '2026-04-06', endDate: '2026-05-10' },
      { name: 'Test va joriy etish', status: 'done', priority: 'medium', startDate: '2026-05-11', endDate: '2026-06-01' },
    ],
```

- [ ] **Step 2: Verify**

Open `projects.html` in a browser, dev console, run `WL_PROJECTS[0].plans[0].priority` — expect `"low"`. No console errors.

---

### Task 2: `i18n.js` — add table/priority/preview keys

**Files:**
- Modify: `i18n.js` (insert after the `plan_started` key added in the previous feature)

**Interfaces:**
- Produces: `plans_col_task`, `plans_col_status`, `plans_col_priority`, `plans_col_date`, `plan_priority_low`, `plan_priority_medium`, `plan_priority_high`, `plan_more_count` — consumed by Task 4 and Task 5.

- [ ] **Step 1: Insert the keys**

In `i18n.js`, find:

```js
  plan_started: { uz: 'Boshlangan', ru: 'Начато' },
```

Insert directly after it:

```js
  plans_col_task: { uz: 'Vazifa', ru: 'Задача' },
  plans_col_status: { uz: 'Holat', ru: 'Статус' },
  plans_col_priority: { uz: 'Prioritet', ru: 'Приоритет' },
  plans_col_date: { uz: 'Sana', ru: 'Дата' },
  plan_priority_low: { uz: 'Past', ru: 'Низкий' },
  plan_priority_medium: { uz: "O'rta", ru: 'Средний' },
  plan_priority_high: { uz: 'Yuqori', ru: 'Высокий' },
  plan_more_count: { uz: "+{n} ko'proq", ru: 'ещё {n}' },
```

- [ ] **Step 2: Verify**

Open `projects.html`, dev console, run `wlT('plan_priority_high')` — expect `"Yuqori"`. Run `wlT('plan_more_count').replace('{n}', 2)` — expect `"+2 ko'proq"`.

---

### Task 3: `styles.css` — `.wl-table.lg` modifier + softer loader overlay

**Files:**
- Modify: `styles.css` (the `.wl-table` block, and the `.wl-loader-overlay` block)

**Interfaces:**
- Produces: `.wl-table.lg` class (Task 4), `.wl-loader-overlay.show`/`.dim` classes (Task 4).

- [ ] **Step 1: Add the `.wl-table.lg` modifier**

In `styles.css`, find:

```css
.wl-table td.num, .wl-table th.num { text-align: right; font-variant-numeric: tabular-nums; }
```

Insert directly after it:

```css
.wl-table.lg th { font-size: 12px; }
.wl-table.lg td { font-size: 14px; padding: 13px 12px; }
```

- [ ] **Step 2: Rework the loader overlay for fade-in + a dim variant**

In `styles.css`, find:

```css
.wl-loader-overlay {
  position: fixed; inset: 0; background: var(--bg); z-index: 500;
  display:flex; align-items:center; justify-content:center;
  opacity: 1; transition: opacity .25s ease;
}
.wl-loader-overlay.hide { opacity: 0; pointer-events: none; }
.wl-loader-compass { width: 40px; height: 40px; color: var(--primary); animation: wl-compass-spin .9s linear infinite; }
```

Replace with:

```css
.wl-loader-overlay {
  position: fixed; inset: 0; background: var(--bg); z-index: 500;
  display:flex; align-items:center; justify-content:center;
  opacity: 0; pointer-events: none;
  transition: opacity .22s ease, background-color .22s ease, backdrop-filter .22s ease;
}
.wl-loader-overlay.show { opacity: 1; pointer-events: auto; }
.wl-loader-overlay.hide { opacity: 0; pointer-events: none; }
.wl-loader-overlay.dim {
  background: rgba(23, 21, 43, 0.45);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}
.wl-loader-overlay.dim .wl-loader-compass { color: #fff; }
.wl-loader-compass { width: 40px; height: 40px; color: var(--primary); animation: wl-compass-spin .9s linear infinite; }
```

- [ ] **Step 3: Verify**

No visible effect yet until Task 4 updates the JS to use the new classes. Confirm the stylesheet still parses (open any page, sidebar/topbar should still render normally — the `.wl-loader-overlay` rule change alone doesn't break anything since Task 4 lands next).

---

### Task 4: `app.js` — table-based plans modal, softer loader, nav-click transition

**Files:**
- Modify: `app.js` (the `wlProjectPlansModalBody` function added previously)
- Modify: `app.js` (the `wlLoaderOn`/`wlLoaderOff`/`wlPageLoadFlash` functions)
- Modify: `app.js` (add a new delegated click handler near the bottom of the shared-helpers section)

**Interfaces:**
- Consumes: `WL_PROJECTS[i].plans[j].priority` (Task 1), i18n keys (Task 2), `.wl-table.lg`/`.wl-loader-overlay.show/.dim` (Task 3).
- Produces: `wlProjectPlansModalBody(project)` — same signature as before, now returns a `<table>`. `wlLoaderOn(dim = false)` — new optional parameter, backward compatible (existing zero-arg calls in `login.html`/`owner/login.html`/`wlWithLoader` keep working unchanged). `wlNavigate(href)` — new function, not called directly by other pages (wired automatically via the new delegated listener).

- [ ] **Step 1: Rewrite `wlProjectPlansModalBody`**

In `app.js`, find the whole function (added in the previous feature):

```js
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
```

Replace it with:

```js
const WL_PLAN_PRIORITY_CHIP = { low: 'green', medium: 'amber', high: 'rose' };

function wlProjectPlansModalBody(project) {
  const plans = project.plans || [];
  if (!plans.length) {
    return `<p class="muted" style="font-size:12.5px;">${wlT('project_no_plans')}</p>`;
  }
  const sorted = [...plans].sort((a, b) => (a.status === b.status) ? 0 : (a.status === 'in_progress' ? -1 : 1));
  return `
    <div style="overflow-x:auto;">
      <table class="wl-table lg">
        <thead>
          <tr>
            <th>${wlT('plans_col_task')}</th>
            <th>${wlT('plans_col_status')}</th>
            <th>${wlT('plans_col_priority')}</th>
            <th>${wlT('plans_col_date')}</th>
          </tr>
        </thead>
        <tbody>
          ${sorted.map(p => `
            <tr>
              <td style="font-weight:700;">${p.name}</td>
              <td><span class="chip ${p.status === 'done' ? 'green' : 'blue'}">${p.status === 'done' ? wlT('plan_status_done') : wlT('plan_status_inprogress')}</span></td>
              <td><span class="chip ${WL_PLAN_PRIORITY_CHIP[p.priority] || 'slate'}">${wlT('plan_priority_' + (p.priority || 'medium'))}</span></td>
              <td class="muted">${p.status === 'done' ? p.startDate + ' → ' + p.endDate : p.startDate + ' → —'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>`;
}
```

- [ ] **Step 2: Update the loader functions**

Find:

```js
function wlLoaderOn() {
  if (document.getElementById('wl-page-loader')) return;
  const ov = document.createElement('div');
  ov.className = 'wl-loader-overlay';
  ov.id = 'wl-page-loader';
  ov.innerHTML = `<div class="wl-loader-compass">${wlIcon('compass')}</div>`;
  document.body.appendChild(ov);
}
function wlLoaderOff() {
  const ov = document.getElementById('wl-page-loader');
  if (!ov) return;
  ov.classList.add('hide');
  setTimeout(() => ov.remove(), 260);
}
function wlPageLoadFlash() {
  wlLoaderOn();
  setTimeout(wlLoaderOff, 260);
}
```

Replace with:

```js
function wlLoaderOn(dim = false) {
  let ov = document.getElementById('wl-page-loader');
  if (!ov) {
    ov = document.createElement('div');
    ov.className = 'wl-loader-overlay';
    ov.id = 'wl-page-loader';
    ov.innerHTML = `<div class="wl-loader-compass">${wlIcon('compass')}</div>`;
    document.body.appendChild(ov);
  }
  ov.classList.toggle('dim', dim);
  ov.classList.remove('hide');
  requestAnimationFrame(() => ov.classList.add('show'));
}
function wlLoaderOff() {
  const ov = document.getElementById('wl-page-loader');
  if (!ov) return;
  ov.classList.remove('show');
  ov.classList.add('hide');
  setTimeout(() => ov.remove(), 260);
}
function wlPageLoadFlash() {
  wlLoaderOn();
  setTimeout(wlLoaderOff, 340);
}
```

- [ ] **Step 3: Add the nav-item exit transition**

Find:

```js
function wlWithLoader(callback, delay = 450) {
  wlLoaderOn();
  setTimeout(() => { callback(); wlLoaderOff(); }, delay);
}
```

Insert directly after it (still before `wlBtnLoading`):

```js
/* Soft "exit" transition for sidebar navigation: dim + blur the current
   page and show the compass for a beat before the hard page-navigation
   happens, so switching sections doesn't feel like an instant hard cut.
   Plain left-clicks only — Ctrl/Cmd/Shift/Alt-click and middle-click keep
   the browser's normal new-tab behavior. */
function wlNavigate(href) {
  wlLoaderOn(true);
  setTimeout(() => { location.href = href; }, 320);
}

document.addEventListener('click', (e) => {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = e.target.closest('.nav-item[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || link.target === '_blank') return;
  e.preventDefault();
  wlNavigate(href);
});
```

- [ ] **Step 4: Verify**

Open `projects.html` in a browser, dev console. Run `wlProjectPlansModalBody(WL_PROJECTS[0])` — expect an HTML string containing `<table class="wl-table lg">` and `"Yuqori"` (the high-priority chip label). Click "XB Cashbox — ATM Gateway integratsiyasi" — expect the modal to show a real table with 4 columns and 4 rows, larger text than before. Click any sidebar nav item (e.g. "Xodimlar") — expect: the current page visibly dims/blurs with the compass fading in over roughly a third of a second, then the browser navigates to `directory.html`, where the compass fades in again briefly before fading out to reveal the page. Ctrl-click (or Cmd-click on Mac) a sidebar nav item — expect it to open in a new tab exactly as before, with no dim transition.

---

### Task 5: `projects.html` — wider modal + plans preview on each card

**Files:**
- Modify: `projects.html` (the `#wl-plans-modal` markup)
- Modify: `projects.html` (inside `renderProjects()`, the project card template)

**Interfaces:**
- Consumes: `wlProjectPlansModalBody`/`WL_PLAN_PRIORITY_CHIP` indirectly via `wlOpenProjectPlansModal` (Task 4), `project_plans_title`/`plan_more_count`/`plan_status_done`/`plan_status_inprogress` i18n keys (existing + Task 2).

- [ ] **Step 1: Widen the modal**

In `projects.html`, find:

```html
<div class="modal-overlay" id="wl-plans-modal">
  <div class="modal">
    <div class="modal-head"><h3 id="wl-plans-title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body" id="wl-plans-body"></div>
  </div>
</div>
```

Replace with:

```html
<div class="modal-overlay" id="wl-plans-modal">
  <div class="modal" style="max-width:720px;">
    <div class="modal-head"><h3 id="wl-plans-title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body" id="wl-plans-body"></div>
  </div>
</div>
```

- [ ] **Step 2: Add the plans preview to each card**

In `projects.html`, inside `renderProjects()`, find the end of the card template (the closing of the `.grid.cols-2` block, right before the card's closing `</div>`):

```js
        <div>
          <div class="label" style="margin-bottom:8px;" data-i18n="project_stoppers"></div>
          ${p.stoppers.length ? p.stoppers.map(s => `
            <div style="display:flex; align-items:flex-start; gap:8px; padding:9px 12px; background:var(--rose-50); border-radius:var(--radius); margin-bottom:8px;">
              <span style="color:var(--rose); flex-shrink:0; margin-top:1px;">${wlIcon('bug', '')}</span>
              <div>
                <p style="font-size:12px; color:var(--text-2); line-height:1.4;">${s.text}</p>
                <span class="chip rose" style="margin-top:6px; font-size:10.5px;">${s.needsHelpFrom === 'company' ? wlT('project_needs_help_company') : wlEmployee(s.needsHelpFrom).name}</span>
              </div>
            </div>
          `).join('') : `<p class="muted" style="font-size:12px;" data-i18n="project_no_stoppers"></p>`}
        </div>
      </div>
    </div>`;
  }).join('');
```

Replace with:

```js
        <div>
          <div class="label" style="margin-bottom:8px;" data-i18n="project_stoppers"></div>
          ${p.stoppers.length ? p.stoppers.map(s => `
            <div style="display:flex; align-items:flex-start; gap:8px; padding:9px 12px; background:var(--rose-50); border-radius:var(--radius); margin-bottom:8px;">
              <span style="color:var(--rose); flex-shrink:0; margin-top:1px;">${wlIcon('bug', '')}</span>
              <div>
                <p style="font-size:12px; color:var(--text-2); line-height:1.4;">${s.text}</p>
                <span class="chip rose" style="margin-top:6px; font-size:10.5px;">${s.needsHelpFrom === 'company' ? wlT('project_needs_help_company') : wlEmployee(s.needsHelpFrom).name}</span>
              </div>
            </div>
          `).join('') : `<p class="muted" style="font-size:12px;" data-i18n="project_no_stoppers"></p>`}
        </div>
      </div>

      ${p.plans && p.plans.length ? `
      <div style="margin-top:16px; padding-top:16px; border-top:1px solid var(--border);">
        <div class="label" style="margin-bottom:8px;">${wlT('project_plans_title')}</div>
        <div style="display:flex; flex-direction:column; gap:6px;">
          ${p.plans.slice(0, 3).map(pl => `
            <div style="display:flex; align-items:center; gap:8px; font-size:12px;">
              <span class="chip ${pl.status === 'done' ? 'green' : 'blue'}" style="padding:2px 7px; font-size:9.5px; flex-shrink:0;">${pl.status === 'done' ? wlT('plan_status_done') : wlT('plan_status_inprogress')}</span>
              <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${pl.name}</span>
            </div>
          `).join('')}
          ${p.plans.length > 3 ? `<div class="muted" style="font-size:11px; margin-top:2px;">${wlT('plan_more_count').replace('{n}', p.plans.length - 3)}</div>` : ''}
        </div>
      </div>` : ''}
    </div>`;
  }).join('');
```

- [ ] **Step 3: Verify**

Open `projects.html`. Confirm each project card with plans now shows a "Rejalar" section below the existing content, listing up to 3 plan names each with a small status chip, and a "+N ko'proq" line if there are more than 3 (the XB Cashbox card has 4 plans, so it should show 3 + "+1 ko'proq"). Confirm the "DevOps — CI/CD yangilash" card (no plans) shows no "Rejalar" section at all. Click any card — confirm the wider modal (Task 4's table) opens correctly, and the card's own click-to-open behavior still works (clicking the plans-preview area, which is part of the card, also opens the modal since the whole card remains the click target).

---

### Task 6: `reports.html` — widen the shared modal

**Files:**
- Modify: `reports.html` (the `#wl-plans-modal` markup)

**Interfaces:**
- Consumes: `wlOpenProjectPlansModal` (unchanged signature, now renders the Task 4 table).

- [ ] **Step 1: Widen the modal**

In `reports.html`, find:

```html
<div class="modal-overlay" id="wl-plans-modal">
  <div class="modal">
    <div class="modal-head"><h3 id="wl-plans-title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body" id="wl-plans-body"></div>
  </div>
</div>
```

Replace with:

```html
<div class="modal-overlay" id="wl-plans-modal">
  <div class="modal" style="max-width:720px;">
    <div class="modal-head"><h3 id="wl-plans-title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body" id="wl-plans-body"></div>
  </div>
</div>
```

- [ ] **Step 2: Verify**

Open `reports.html`, click any row in the "Loyihalar" card — expect the same wide table modal as `projects.html`. Confirm the rest of `reports.html` (Attendance/Payroll/Lateness/Feedback/Badges cards) is unchanged.

---

### Task 7: `plan.md` — document both fixes

**Files:**
- Modify: `plan.md` (the `projects.html`/`security-cameras.html` rows added previously, and the "Projects:" data-model line, and the compass-spin loader design-system bullet)

- [ ] **Step 1: Update the `projects.html` row**

Find:

```
| `projects.html` | Loyihalar portfeli — bosqich pipeline (Boshlanmagan→Analitika→Coding→Tugallangan), % bajarilgan, yetakchi/jamoa, to'siqlar (kimdan yordam kerak), yangi loyiha qo'shish; kartaga bosilganda rejalar (vazifalar) ro'yxati modalda ochiladi — jarayondagi va tugallangan, sanalari bilan |
```

Replace with:

```
| `projects.html` | Loyihalar portfeli — bosqich pipeline (Boshlanmagan→Analitika→Coding→Tugallangan), % bajarilgan, yetakchi/jamoa, to'siqlar (kimdan yordam kerak), yangi loyiha qo'shish, rejalarning birinchi 3 tasi karta ichida oldindan ko'rinadi; kartaga bosilganda to'liq rejalar jadvali (Vazifa/Holat/Prioritet/Sana) kengroq modalda ochiladi |
```

- [ ] **Step 2: Update the "Projects:" data-model line**

Find:

```
- Projects: `stage: 'not_started'|'analysis'|'coding'|'done'`, `progress` (%), `stoppers: [{text, needsHelpFrom: 'company'|empId, resolved}]`, `plans: [{name, status: 'in_progress'|'done', startDate, endDate}]` — loyiha kartasiga (`projects.html`) yoki `reports.html`dagi "Loyihalar" qatoriga bosilganda umumiy modalda (`wlOpenProjectPlansModal()`, `app.js`) jarayonda/tugallangan guruhlangan holda ko'rsatiladi.
```

Replace with:

```
- Projects: `stage: 'not_started'|'analysis'|'coding'|'done'`, `progress` (%), `stoppers: [{text, needsHelpFrom: 'company'|empId, resolved}]`, `plans: [{name, status: 'in_progress'|'done', priority: 'low'|'medium'|'high', startDate, endDate}]` — loyiha kartasida (`projects.html`) birinchi 3 tasi oldindan ko'rinadi (`+N ko'proq`), to'liq ro'yxat loyiha kartasiga yoki `reports.html`dagi "Loyihalar" qatoriga bosilganda kengroq modalda `<table class="wl-table lg">` (Vazifa/Holat/Prioritet/Sana) sifatida ko'rsatiladi (`wlOpenProjectPlansModal()`/`wlProjectPlansModalBody()`, `app.js`).
```

- [ ] **Step 3: Update the compass-spin loader bullet**

Find:

```
- **Compass-spin loader** (`wlLoaderOn/Off`, `wlPageLoadFlash`, `wlWithLoader`, `wlBtnLoading`) — platformaning barcha "kutish" holatlari (sahifa yuklanishi, saqlash/yangilash/o'chirish) kompas ikonkasi aylanishi bilan ko'rsatiladi, brend nomiga mos ravishda. `wlPageLoadFlash()` har sahifa ochilganda `wlRenderShell()` orqali avtomatik ishlaydi (~260ms flash). `wlBtnLoading(btn, callback)` — tugma bosilganda uning ichini kichik aylanuvchi kompasga almashtiradi, `callback` tugagach asl holiga qaytaradi; hozircha badges (send), hr-reminders/hr-onboarding/hr-campus (save), life-events (send), login (submit + kayfiyat tanlash)da qo'llangan — **qolgan save/update/delete tugmalariga ham shu pattern qo'shilishi kerak** (pastdagi "Ochiq savollar"ga qarang).
```

Replace with:

```
- **Compass-spin loader** (`wlLoaderOn/Off`, `wlPageLoadFlash`, `wlWithLoader`, `wlBtnLoading`, `wlNavigate`) — platformaning barcha "kutish" holatlari (sahifa yuklanishi, saqlash/yangilash/o'chirish) kompas ikonkasi aylanishi bilan ko'rsatiladi, brend nomiga mos ravishda. Overlay endi yumshoq fade-in/fade-out bilan ishlaydi (`.wl-loader-overlay.show`/`.hide`, `opacity` transition), bir zumda paydo bo'lib-yo'qolmaydi. `wlPageLoadFlash()` har sahifa ochilganda `wlRenderShell()`/`wlRenderOwnerShell()` orqali avtomatik ishlaydi (~340ms flash). Sidebar'dagi `.nav-item`ga bosilganda (oddiy chap-klik, Ctrl/Cmd/Shift/Alt-klik va o'rta-klik bundan mustasno) `wlNavigate()` avval joriy sahifani xiralashtiradi/loyqalantiradi (`wlLoaderOn(true)` → `.wl-loader-overlay.dim`, `backdrop-filter: blur()`) va kompasni ko'rsatadi, so'ng ~320ms'dan keyin yangi sahifaga o'tadi — bu ikkala platformada ham (asosiy va Owner) umumiy `app.js` orqali ishlaydi. `wlBtnLoading(btn, callback)` — tugma bosilganda uning ichini kichik aylanuvchi kompasga almashtiradi, `callback` tugagach asl holiga qaytaradi; hozircha badges (send), hr-reminders/hr-onboarding/hr-campus (save), life-events (send), login (submit + kayfiyat tanlash)da qo'llangan — **qolgan save/update/delete tugmalariga ham shu pattern qo'shilishi kerak** (pastdagi "Ochiq savollar"ga qarang).
```

- [ ] **Step 4: Verify**

Read through the edited sections once more, confirm no leftover placeholder text and every function/class name mentioned matches what was actually implemented in Tasks 1-6.

---

## Final Check (after all 7 tasks)

- [ ] Click through `projects.html` and `reports.html` once more: card previews, "+N ko'proq", wide table modal (task/status/priority/date columns, larger text), UZ/RU toggle shows no raw i18n key names.
- [ ] Click through at least 4 different sidebar nav items in a row (both in the main platform and in `owner/`) and confirm the dim+compass exit transition feels consistent and the destination page's own entrance flash doesn't double up awkwardly with the exit dim (i.e. no jarring double-flash).
- [ ] Confirm `wlBtnLoading` (e.g. on `badges.html`'s send button) still works exactly as before — it doesn't use `wlLoaderOn`/`wlLoaderOff` at all, so it should be completely unaffected by this plan's changes.
