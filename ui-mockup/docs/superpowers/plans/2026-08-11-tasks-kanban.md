# Tasks (Kanban) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a Jira-style, project-scoped Kanban task board ("Tasks") to Compass — dynamic per-project columns, free task assignment across employees, drag-and-drop, a list view, comments, and a home-dashboard summary card.

**Architecture:** Two new pages (`tasks.html` — project list, `task-board.html?id=` — one project's board) plus two new mock-data catalogs (`WL_TASK_PROJECTS`, `WL_TASKS`) following the project's existing `_SEED` + `localStorage` persistence pattern. Drag-and-drop reuses the native HTML5 DnD technique already established in `business/settings.html`'s Ssenariy-step builder (dual-purpose drop target: reorder within a list, or receive from elsewhere). No backend, no build step — matches every other page in this repo.

**Tech Stack:** Vanilla HTML/CSS/JS, no frameworks, no dependencies. `localStorage` for persistence. Native HTML5 Drag-and-Drop API.

**Spec:** `docs/superpowers/specs/2026-08-11-tasks-kanban-design.md` (read this first — it has the full rationale for every decision below).

## Global Constraints

- No external libraries/CDNs — this project has a strict no-dependency rule (matches every existing page).
- All new UI strings go through `i18n.js` (`data-i18n`/`data-i18n-ph` attributes or `wlT()`), fully translated UZ/RU/EN for structure (labels/buttons/titles) — free-text mock content (seed task titles/descriptions/comments) may stay Uzbek-only, per the project's established i18n scope boundary (see `plan.md`, "Til (i18n)" section).
- Persistence is always `_SEED` (const) → `let WL_X = WL_X_SEED` → `try { load from localStorage } catch {}` → `wlSaveX()` — copy this pattern exactly, do not invent a different one.
- Reuse existing CSS classes wherever one already fits (`.card`, `.chip`, `.modal-overlay`, `.field`, `.grid.cols-2/cols-3`, `.wl-table`, `.segmented`, `.news-comment*`, `.news-composer`, `.icon-btn`, `.btn`) — only add new CSS for things that genuinely don't exist yet (the Kanban board/column/card layout).
- No `confirm()`/`prompt()`/`alert()` — this codebase always uses its own `.modal-overlay` skeleton for confirmations (verified: zero uses of native dialogs anywhere in the repo).
- This repo has no test runner and no browser automation available in this environment. "Tests" mean: (a) for testing a single already-defined `function` in isolation, a small `node -e` script that extracts it from its file via regex and `eval()`s it (safe for functions — `function` declarations leak out of a direct `eval()` call into the surrounding scope); (b) for testing `mock-data.js`'s catalogs and the functions that touch them together, concatenate a `localStorage` shim + the full file + the checks into one physical `.js` file with `cat`/heredocs and run that file with plain `node` — **never** `eval()` the whole file and then reference its top-level `const`/`let` bindings afterward in the same string, because those do not leak out of `eval()` the way `function` declarations do, and doing so throws `ReferenceError` even though the file has no syntax error (confirmed by hand before this plan was written — see Task 1's verification step for the exact working pattern); (c) `node --check` for syntax, plus a link/reference-integrity grep sweep. There is no headless browser here — each task's final step also lists what to click through manually in a real browser before moving on.
- After every task, update `plan.md` with a short dated entry (`## ✅ 2026-08-11 (davomi #N) — ...`), matching the file's existing changelog convention — this file is the project's single source of history and must never fall behind the code.

---

## File Map

| File | Change |
|---|---|
| `mock-data.js` | Add `WL_TASK_PROJECTS`/`WL_TASKS` catalogs + CRUD helpers; add `'tasks'` to `WL_MAIN_NAV_KEYS` |
| `app.js` | Add `checklist` icon to `WL_ICONS`; add `tasks` entry to `WL_NAV`'s VOSITALAR section; add `'my-tasks'` to `WL_DASHBOARD_CARD_RENDERERS` and `WL_DASHBOARD_CARDS_SEED` (in `mock-data.js`) |
| `i18n.js` | New key block for Tasks strings |
| `styles.css` | New `.wl-kanban-*` rules for the board/columns/cards |
| `tasks.html` | **New** — project list page |
| `task-board.html` | **New** — single project's Kanban/List board |

---

### Task 1: Data model — `WL_TASK_PROJECTS` / `WL_TASKS` in `mock-data.js`

**Files:**
- Modify: `mock-data.js` (insert after `wlTeamMemberIds()`, currently the line reading `function wlTeamMemberIds(teamId) { return WL_TEAM_MEMBERS.filter(m => m.teamId === teamId).map(m => m.employeeId); }` — insert the new block immediately after it, before the `/* Compass Owner (SaaS...` comment block)
- Modify: `mock-data.js` (the `WL_MAIN_NAV_KEYS` array, currently reading `const WL_MAIN_NAV_KEYS = ['news', 'directory', ... 'projects', 'reports', 'security-cameras'];`)

**Interfaces:**
- Produces (used by every later task):
  - `WL_TASK_PROJECTS` (array), `wlSaveTaskProjects()`
  - `WL_TASKS` (array), `wlSaveTasks()`
  - `wlTaskProject(id)` → project object or `undefined`
  - `wlCreateTaskProject(name, description, ownerId)` → new project object (already pushed + saved)
  - `wlTaskProjectProgress(project)` → `{ done, total, pct }`
  - `wlTasksForProject(projectId)` → array of tasks (unsorted, all columns)
  - `wlCreateTask(projectId, columnId, title, opts)` → new task object (already pushed + saved). `opts`: `{ description, assigneeId, priority, dueDate }`, all optional.
  - `wlMoveTask(taskId, targetColumnId, targetIndex)` → mutates + saves, no return value
  - `wlAddTaskComment(taskId, text)` → mutates + saves, no return value
  - `wlAddTaskColumn(project, name, color)` → new column id (string), mutates `project.columns` + saves
  - `wlRenameTaskColumn(project, columnId, newName, color, isDone)` → mutates + saves
  - `wlDeleteTaskColumn(project, columnId, fallbackColumnId)` → moves that column's tasks to `fallbackColumnId`, removes the column, saves both catalogs

- [ ] **Step 1: Write the data model, seed data, and helper functions**

Open `mock-data.js`, find this exact line:

```js
function wlTeamMemberIds(teamId) { return WL_TEAM_MEMBERS.filter(m => m.teamId === teamId).map(m => m.employeeId); }
```

Insert immediately after it:

```js

/* ============================================================
   Tasks (Kanban) — 2026-08-11. Jira-uslubidagi, loyiha-asosli vazifa
   taxtasi. Mavjud `WL_PROJECTS` (rahbariyat-darajasidagi portfel,
   projects.html) bilan ATAYLAB bog'lanmagan — bu butunlay mustaqil,
   engil tizim (foydalanuvchi aniq tasdiqladi, brainstorming orqali).
   To'liq dizayn: docs/superpowers/specs/2026-08-11-tasks-kanban-design.md.

   Loyiha/vazifa yaratish va biriktirish CHEKLOVSIZ — istalgan xodim
   istalgan loyihani ochadi, istalgan xodimga vazifa beradi (a'zolik
   tushunchasi yo'q).

   `columns[].isDone` — nega kerak: ustunlar erkin qayta nomlanadigan/
   o'chiriladigan bo'lgani uchun, progress-hisoblash va "menga
   biriktirilgan tugallanmagan vazifalar" (dashboard-karta) mantig'i
   qattiq kodlangan `columnId === 'done'` tekshiruviga tayanolmaydi —
   buning o'rniga har ustun o'zining `isDone` bayrog'iga ega. */
const WL_TASK_PROJECTS_SEED = [
  {
    id: 'tp-1', name: 'Veb-sayt yangilanishi', description: "Kompaniya veb-saytining yangi dizaynga o'tishi.",
    ownerId: 'u-nigora', createdAt: '2026-07-20',
    columns: [
      { id: 'backlog', name: 'Backlog', color: 'slate', isDone: false },
      { id: 'todo', name: 'To Do', color: 'blue', isDone: false },
      { id: 'inprogress', name: 'In Progress', color: 'amber', isDone: false },
      { id: 'testing', name: 'Testing', color: 'primary', isDone: false },
      { id: 'done', name: 'Done', color: 'green', isDone: true },
    ],
  },
  {
    id: 'tp-2', name: 'Mobil ilova — MVP', description: "iOS/Android uchun birinchi bosqich ilovasi.",
    ownerId: 'u-otabek', createdAt: '2026-07-25',
    columns: [
      { id: 'backlog', name: 'Backlog', color: 'slate', isDone: false },
      { id: 'todo', name: 'To Do', color: 'blue', isDone: false },
      { id: 'inprogress', name: 'In Progress', color: 'amber', isDone: false },
      { id: 'testing', name: 'Testing', color: 'primary', isDone: false },
      { id: 'done', name: 'Done', color: 'green', isDone: true },
    ],
  },
];
let WL_TASK_PROJECTS = WL_TASK_PROJECTS_SEED;
try { const s = localStorage.getItem('wl_task_projects'); if (s) WL_TASK_PROJECTS = JSON.parse(s); } catch (e) {}
function wlSaveTaskProjects() { localStorage.setItem('wl_task_projects', JSON.stringify(WL_TASK_PROJECTS)); }
function wlTaskProject(id) { return WL_TASK_PROJECTS.find(p => p.id === id); }

const WL_TASKS_SEED = [
  { id: 'tk-1', projectId: 'tp-1', columnId: 'todo', order: 0, title: 'Bosh sahifa dizaynini tasdiqlash', description: "Figma'dagi yangi bosh sahifa maketini jamoa bilan ko'rib chiqish.", assigneeId: 'u-nigora', priority: 'high', dueDate: '2026-08-15', createdBy: 'u-otabek', createdAt: '2026-07-21', comments: [
    { id: 'tkc-1', authorId: 'u-otabek', text: "Figma havolasini komментга qo'shdim, iltimos ko'rib chiqing.", createdAt: '2026-07-22' },
  ] },
  { id: 'tk-2', projectId: 'tp-1', columnId: 'inprogress', order: 0, title: 'Navigatsiya komponentini kodlash', description: '', assigneeId: 'u-aziz', priority: 'medium', dueDate: '2026-08-18', createdBy: 'u-nigora', createdAt: '2026-07-22', comments: [] },
  { id: 'tk-3', projectId: 'tp-1', columnId: 'backlog', order: 0, title: "SEO-optimallashtirish", description: '', assigneeId: null, priority: 'low', dueDate: null, createdBy: 'u-otabek', createdAt: '2026-07-20', comments: [] },
  { id: 'tk-4', projectId: 'tp-1', columnId: 'testing', order: 0, title: 'Mobil ko\'rinishni sinash', description: '', assigneeId: 'u-bekzod', priority: 'urgent', dueDate: '2026-08-10', createdBy: 'u-nigora', createdAt: '2026-07-23', comments: [] },
  { id: 'tk-5', projectId: 'tp-1', columnId: 'done', order: 0, title: 'Loyiha rejasini tuzish', description: '', assigneeId: 'u-otabek', priority: 'medium', dueDate: '2026-07-24', createdBy: 'u-otabek', createdAt: '2026-07-20', comments: [] },
  { id: 'tk-6', projectId: 'tp-2', columnId: 'todo', order: 0, title: "Login oqimini loyihalash", description: '', assigneeId: 'u-madina', priority: 'high', dueDate: '2026-08-20', createdBy: 'u-otabek', createdAt: '2026-07-26', comments: [] },
  { id: 'tk-7', projectId: 'tp-2', columnId: 'backlog', order: 0, title: 'Push-bildirishnoma integratsiyasi', description: '', assigneeId: null, priority: 'low', dueDate: null, createdBy: 'u-otabek', createdAt: '2026-07-25', comments: [] },
  { id: 'tk-8', projectId: 'tp-2', columnId: 'inprogress', order: 0, title: 'API endpoint-larini ulash', description: '', assigneeId: 'u-aziz', priority: 'medium', dueDate: '2026-08-22', createdBy: 'u-madina', createdAt: '2026-07-27', comments: [] },
];
let WL_TASKS = WL_TASKS_SEED;
try { const s = localStorage.getItem('wl_tasks'); if (s) WL_TASKS = JSON.parse(s); } catch (e) {}
function wlSaveTasks() { localStorage.setItem('wl_tasks', JSON.stringify(WL_TASKS)); }

function wlTasksForProject(projectId) { return WL_TASKS.filter(t => t.projectId === projectId); }

function wlTaskProjectProgress(project) {
  const tasks = wlTasksForProject(project.id);
  const total = tasks.length;
  if (!total) return { done: 0, total: 0, pct: 0 };
  const doneColumnIds = project.columns.filter(c => c.isDone).map(c => c.id);
  const done = tasks.filter(t => doneColumnIds.includes(t.columnId)).length;
  return { done, total, pct: Math.round(done / total * 100) };
}

function wlCreateTaskProject(name, description, ownerId) {
  const project = {
    id: 'tp-' + Date.now(), name, description: description || '', ownerId,
    createdAt: wlDateStr(new Date()),
    columns: [
      { id: 'backlog', name: 'Backlog', color: 'slate', isDone: false },
      { id: 'todo', name: 'To Do', color: 'blue', isDone: false },
      { id: 'inprogress', name: 'In Progress', color: 'amber', isDone: false },
      { id: 'testing', name: 'Testing', color: 'primary', isDone: false },
      { id: 'done', name: 'Done', color: 'green', isDone: true },
    ],
  };
  WL_TASK_PROJECTS.push(project);
  wlSaveTaskProjects();
  return project;
}

function wlCreateTask(projectId, columnId, title, opts) {
  opts = opts || {};
  const siblings = WL_TASKS.filter(t => t.projectId === projectId && t.columnId === columnId);
  const task = {
    id: 'tk-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    projectId, columnId, order: siblings.length,
    title, description: opts.description || '',
    assigneeId: opts.assigneeId || null,
    priority: opts.priority || 'medium',
    dueDate: opts.dueDate || null,
    createdBy: WL_ME_ID, createdAt: wlDateStr(new Date()),
    comments: [],
  };
  WL_TASKS.push(task);
  wlSaveTasks();
  return task;
}

/* Ustunlar orasida VA bitta ustun ichida tartib bo'yicha ko'chirish —
   business/settings.html'ning Ssenariy-qadamlari drag-and-drop naqshi
   bilan bir xil g'oya (kutubxonadan tortish + ichki qayta tartiblash),
   bu yerda N ustunga umumlashtirilgan. `targetIndex` — task olib
   tashlangandan KEYINGI, maqsad ustunidagi joriy tartib bo'yicha
   ro'yxatdagi joy (0-asosli). */
function wlMoveTask(taskId, targetColumnId, targetIndex) {
  const task = WL_TASKS.find(t => t.id === taskId);
  if (!task) return;
  task.columnId = targetColumnId;
  const siblings = WL_TASKS
    .filter(t => t.projectId === task.projectId && t.columnId === targetColumnId && t.id !== taskId)
    .sort((a, b) => a.order - b.order);
  const clamped = Math.max(0, Math.min(targetIndex, siblings.length));
  siblings.splice(clamped, 0, task);
  siblings.forEach((t, i) => { t.order = i; });
  wlSaveTasks();
}

function wlAddTaskComment(taskId, text) {
  const task = WL_TASKS.find(t => t.id === taskId);
  if (!task || !text.trim()) return;
  task.comments.push({ id: 'tkc-' + Date.now(), authorId: WL_ME_ID, text: text.trim(), createdAt: wlDateStr(new Date()) });
  wlSaveTasks();
}

function wlAddTaskColumn(project, name, color) {
  const id = 'col-' + Date.now();
  project.columns.push({ id, name, color: color || 'slate', isDone: false });
  wlSaveTaskProjects();
  return id;
}
function wlRenameTaskColumn(project, columnId, newName, color, isDone) {
  const col = project.columns.find(c => c.id === columnId);
  if (!col) return;
  col.name = newName;
  col.color = color;
  col.isDone = !!isDone;
  wlSaveTaskProjects();
}
function wlDeleteTaskColumn(project, columnId, fallbackColumnId) {
  WL_TASKS.filter(t => t.projectId === project.id && t.columnId === columnId).forEach(t => { t.columnId = fallbackColumnId; });
  project.columns = project.columns.filter(c => c.id !== columnId);
  wlSaveTasks();
  wlSaveTaskProjects();
}

/* Bosh sahifa "Menga biriktirilgan vazifalar" kartasi uchun (app.js,
   WL_DASHBOARD_CARD_RENDERERS['my-tasks']) — joriy foydalanuvchiga
   biriktirilgan, hali TUGALLANMAGAN (joriy ustuni isDone:false)
   vazifalar. */
function wlMyOpenTasks() {
  return WL_TASKS.filter(t => t.assigneeId === WL_ME_ID).filter(t => {
    const project = wlTaskProject(t.projectId);
    if (!project) return false;
    const col = project.columns.find(c => c.id === t.columnId);
    return col && !col.isDone;
  });
}
```

- [ ] **Step 2: Add `'tasks'` to the Owner subscription-plan gate**

Find in `mock-data.js`:

```js
const WL_MAIN_NAV_KEYS = [
  'news', 'directory', 'badges', 'certificates', 'three-sixty',
  'vacancies', 'learn',
  'surveys', 'ideas',
  'calendar', 'rooms', 'life-events', 'discounts', 'my-equipment',
  'copilot', 'hub',
  'hr-inbox', 'hr-scenarios', 'hr-employees', 'hr-teams', 'hr-surveys', 'hr-reminders', 'hr-recruiting', 'hr-calendar',
  'hr-payroll',
  'projects', 'reports', 'security-cameras',
];
```

Change the `'copilot', 'hub',` line to:

```js
  'copilot', 'hub', 'tasks',
```

(Leave `WL_SUBSCRIPTION_PLANS_SEED`'s Basic/Standard lists untouched — `'tasks'` reaches them only through Enterprise's `mainModules: [...WL_MAIN_NAV_KEYS]` spread, matching how `hr-recruiting`/`three-sixty` were introduced.)

- [ ] **Step 3: Verify with an isolated Node script**

**Do not run this as `node -e` with `eval()` inside it.** `mock-data.js` declares its catalogs with top-level `const`/`let` (e.g. `const WL_TASK_PROJECTS_SEED = ...; let WL_TASK_PROJECTS = ...`). Those bindings are scoped to the `eval()` call itself and do **not** become visible to code written after the `eval(...)` line in the same `node -e` string — only `function`-declared names (like `wlTaskProject`) leak out that way, plain data bindings do not. Referencing `WL_TASK_PROJECTS`/`WL_TASKS` directly after an `eval()` throws `ReferenceError: WL_TASK_PROJECTS is not defined`, even though the file loaded with no syntax error. Instead, build one combined script file (mock-data.js's own source plus the checks, concatenated into a single file with no `eval()` boundary between them) and run that file directly:

```bash
cat > .superpowers/sdd/2026-08-11-tasks-kanban/task1-verify.js << 'JSHEAD'
global.localStorage = { getItem: () => null, setItem: () => {} };
JSHEAD
cat mock-data.js >> .superpowers/sdd/2026-08-11-tasks-kanban/task1-verify.js
cat >> .superpowers/sdd/2026-08-11-tasks-kanban/task1-verify.js << 'JSCHECKS'

// 1. seed shape
if (WL_TASK_PROJECTS.length !== 2) throw new Error('expected 2 seed projects, got ' + WL_TASK_PROJECTS.length);
if (WL_TASKS.length !== 8) throw new Error('expected 8 seed tasks, got ' + WL_TASKS.length);

// 2. progress calc
const p1 = wlTaskProject('tp-1');
const prog = wlTaskProjectProgress(p1);
if (!(prog.total === 5 && prog.done === 1 && prog.pct === 20)) throw new Error('tp-1 progress should be 1/5 = 20%, got ' + JSON.stringify(prog));

// 3. create project + task
const np = wlCreateTaskProject('Test loyiha', '', WL_ME_ID);
if (!(np.columns.length === 5 && np.columns[4].isDone === true)) throw new Error('new project should have 5 columns, last isDone');
const nt = wlCreateTask(np.id, 'todo', 'Yangi vazifa', { assigneeId: WL_ME_ID, priority: 'high' });
if (!(nt.order === 0 && nt.priority === 'high')) throw new Error('new task should have order 0 and given priority');

// 4. move task between columns
wlMoveTask(nt.id, 'inprogress', 0);
if (WL_TASKS.find(t => t.id === nt.id).columnId !== 'inprogress') throw new Error('task should have moved to inprogress');

// 5. reorder within same column
const a = wlCreateTask(np.id, 'backlog', 'A', {});
const b = wlCreateTask(np.id, 'backlog', 'B', {});
wlMoveTask(b.id, 'backlog', 0);
const backlogOrder = WL_TASKS.filter(t => t.projectId === np.id && t.columnId === 'backlog').sort((x, y) => x.order - y.order).map(t => t.title);
if (!(backlogOrder[0] === 'B' && backlogOrder[1] === 'A')) throw new Error('B should now be before A, got ' + backlogOrder);

// 6. comments
wlAddTaskComment(nt.id, 'Test izoh');
if (WL_TASKS.find(t => t.id === nt.id).comments.length !== 1) throw new Error('comment should be added');

// 7. column CRUD
const colId = wlAddTaskColumn(np, 'Review', 'primary');
if (np.columns.find(c => c.id === colId).name !== 'Review') throw new Error('new column should exist');
wlDeleteTaskColumn(np, colId, 'todo');
if (np.columns.find(c => c.id === colId)) throw new Error('column should be removed');

// 8. my open tasks: only mine, and includes a non-done one (tk-2 is assigned to WL_ME_ID's
// default 'u-aziz' and sits in 'inprogress', which is not a done column)
const mine = wlMyOpenTasks();
if (!mine.every(t => t.assigneeId === WL_ME_ID)) throw new Error('wlMyOpenTasks should only return my tasks');
if (WL_ME_ID === 'u-aziz' && !mine.some(t => t.id === 'tk-2')) throw new Error('tk-2 is assigned to u-aziz and not done, must be present when WL_ME_ID is u-aziz');

console.log('ALL TASK 1 CHECKS PASSED');
JSCHECKS
node .superpowers/sdd/2026-08-11-tasks-kanban/task1-verify.js
rm .superpowers/sdd/2026-08-11-tasks-kanban/task1-verify.js
```

Expected output: `ALL TASK 1 CHECKS PASSED` and nothing else. Any thrown error means the corresponding function is wrong — fix it before continuing. (`WL_ME_ID` resolves to `localStorage.getItem('wl_active_user') || 'u-aziz'`, and the `localStorage` shim always returns `null` from `getItem`, so it deterministically evaluates to `'u-aziz'` — the check above accounts for that without hardcoding it twice.)

- [ ] **Step 4: `node --check` and commit**

```bash
node --check mock-data.js
git add mock-data.js
git commit -m "Add Tasks (Kanban) data model: WL_TASK_PROJECTS/WL_TASKS + CRUD helpers"
```

---

### Task 2: Icon, nav entry, and i18n keys

**Files:**
- Modify: `app.js` (`WL_ICONS` object, `WL_NAV` array's `nav_section_tools` group)
- Modify: `i18n.js` (insert new key block)

**Interfaces:**
- Consumes: nothing from Task 1.
- Produces: `wlIcon('checklist')` works; `WL_NAV` contains `{key:'tasks', ...}`; `wlT('nav_tasks')` and all `task_*`/`priority_*` keys resolve in all three languages.

- [ ] **Step 1: Add the `checklist` icon**

In `app.js`, find:

```js
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z"/>',
  /* Pomodoro-kartaning burchak-tutqichlaridagi o'lchamni o'zgartirish
     belgisi — klassik uch-chiziqli "resize grip" naqshi. */
  resize: '<path d="M20 4L4 20M20 11.5L11.5 20M20 19L19 20"/>',
};
```

Change to:

```js
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z"/>',
  /* Pomodoro-kartaning burchak-tutqichlaridagi o'lchamni o'zgartirish
     belgisi — klassik uch-chiziqli "resize grip" naqshi. */
  resize: '<path d="M20 4L4 20M20 11.5L11.5 20M20 19L19 20"/>',
  /* Tasks (Kanban) bo'limi (2026-08-11) — uch qatorli checklist, ikkitasi
     belgilangan. Mavjud `kanban` ikonkasi allaqachon `projects`/
     `dashboard-layout` tomonidan band bo'lgani uchun yangi glif. */
  checklist: '<rect x="3.5" y="4.5" width="4.5" height="4.5" rx="1.2"/><path d="M4.6 6.75l0.9 0.9 1.7-1.7"/><path d="M10.5 6.75h10"/><rect x="3.5" y="10.75" width="4.5" height="4.5" rx="1.2"/><path d="M4.6 13l0.9 0.9 1.7-1.7"/><path d="M10.5 13h10"/><rect x="3.5" y="17" width="4.5" height="4.5" rx="1.2"/><path d="M10.5 19.25h10"/>',
};
```

- [ ] **Step 2: Add the nav entry**

In `app.js`, find:

```js
  { section: 'nav_section_tools', items: [
    { key: 'copilot', label: 'nav_copilot', icon: 'copilot', href: 'copilot.html' },
    { key: 'hub', label: 'nav_hub', icon: 'hub', href: 'company-hub.html' },
  ]},
```

Change to:

```js
  { section: 'nav_section_tools', items: [
    { key: 'copilot', label: 'nav_copilot', icon: 'copilot', href: 'copilot.html' },
    { key: 'hub', label: 'nav_hub', icon: 'hub', href: 'company-hub.html' },
    { key: 'tasks', label: 'nav_tasks', icon: 'checklist', href: 'tasks.html' },
  ]},
```

- [ ] **Step 3: Add the i18n keys**

In `i18n.js`, find:

```js
  plan_more_count: { uz: "+{n} ko'proq", ru: 'ещё {n}', en: '+{n} more' },

  // leadership: reports
```

Change to:

```js
  plan_more_count: { uz: "+{n} ko'proq", ru: 'ещё {n}', en: '+{n} more' },

  // tools: tasks (kanban)
  nav_tasks: { uz: 'Vazifalar', ru: 'Задачи', en: 'Tasks' },
  tasks_title: { uz: 'Vazifalar', ru: 'Задачи', en: 'Tasks' },
  tasks_sub: { uz: "Loyihalar bo'yicha vazifalar taxtasi — o'zingizga yoki hamkasbingizga vazifa yarating.", ru: 'Доска задач по проектам — создавайте задачи для себя или коллеги.', en: 'A project task board — create tasks for yourself or a colleague.' },
  tasks_add_project: { uz: 'Yangi loyiha', ru: 'Новый проект', en: 'New project' },
  tasks_no_projects: { uz: "Hali loyiha yo'q — birinchisini yarating.", ru: 'Проектов пока нет — создайте первый.', en: 'No projects yet — create the first one.' },
  tasks_project_owner: { uz: 'Egasi', ru: 'Владелец', en: 'Owner' },
  task_field_project_name: { uz: 'Loyiha nomi', ru: 'Название проекта', en: 'Project name' },
  task_field_project_description: { uz: 'Tavsif (ixtiyoriy)', ru: 'Описание (необязательно)', en: 'Description (optional)' },
  task_back_to_projects: { uz: 'Loyihalarga qaytish', ru: 'Назад к проектам', en: 'Back to projects' },
  task_view_kanban: { uz: 'Kanban', ru: 'Канбан', en: 'Kanban' },
  task_view_list: { uz: "Ro'yxat", ru: 'Список', en: 'List' },
  task_add_task: { uz: 'Vazifa qo\'shish', ru: 'Добавить задачу', en: 'Add task' },
  task_add_column: { uz: "Ustun qo'shish", ru: 'Добавить колонку', en: 'Add column' },
  task_col_empty: { uz: "Vazifa yo'q", ru: 'Нет задач', en: 'No tasks' },
  task_col_menu: { uz: 'Ustunni tahrirlash', ru: 'Редактировать колонку', en: 'Edit column' },
  task_col_name: { uz: 'Ustun nomi', ru: 'Название колонки', en: 'Column name' },
  task_col_color: { uz: 'Rangi', ru: 'Цвет', en: 'Color' },
  task_col_is_done: { uz: "Bu ustun 'Tugallangan' sifatida hisoblansin", ru: "Считать эту колонку 'Завершено'", en: "Count this column as 'Done'" },
  task_col_new_title: { uz: 'Yangi ustun', ru: 'Новая колонка', en: 'New column' },
  task_col_edit_title: { uz: 'Ustunni tahrirlash', ru: 'Редактирование колонки', en: 'Edit column' },
  task_col_delete_blocked_last: { uz: "Loyihada kamida bitta ustun qolishi kerak.", ru: 'В проекте должна остаться хотя бы одна колонка.', en: 'The project must keep at least one column.' },
  task_col_delete_confirm_title: { uz: "Ustunni o'chirish", ru: 'Удалить колонку', en: 'Delete column' },
  task_col_delete_confirm_text: { uz: "Bu ustunda {n} ta vazifa bor — o'chirilsa ular tanlangan ustunga ko'chiriladi.", ru: 'В этой колонке {n} задач(и) — при удалении они будут перемещены в выбранную колонку.', en: 'This column has {n} task(s) — deleting it will move them to the column you choose.' },
  task_col_delete_move_to: { uz: "Vazifalarni qaysi ustunga ko'chirish", ru: 'В какую колонку перенести задачи', en: 'Move tasks to which column' },
  task_title_ph: { uz: 'Vazifa nomi...', ru: 'Название задачи...', en: 'Task title...' },
  task_detail_title: { uz: 'Vazifa tafsilotlari', ru: 'Детали задачи', en: 'Task details' },
  task_field_title: { uz: 'Sarlavha', ru: 'Заголовок', en: 'Title' },
  task_field_description: { uz: 'Tavsif', ru: 'Описание', en: 'Description' },
  task_field_assignee: { uz: 'Mas\'ul', ru: 'Ответственный', en: 'Assignee' },
  task_field_priority: { uz: 'Prioritet', ru: 'Приоритет', en: 'Priority' },
  task_field_due_date: { uz: 'Muddat', ru: 'Срок', en: 'Due date' },
  task_field_column: { uz: 'Ustun', ru: 'Колонка', en: 'Column' },
  task_unassigned: { uz: 'Biriktirilmagan', ru: 'Не назначено', en: 'Unassigned' },
  task_comments_title: { uz: 'Izohlar', ru: 'Комментарии', en: 'Comments' },
  task_comment_ph: { uz: 'Izoh yozing...', ru: 'Напишите комментарий...', en: 'Write a comment...' },
  task_no_comments: { uz: "Hali izoh yo'q", ru: 'Комментариев пока нет', en: 'No comments yet' },
  task_saved_toast: { uz: 'Vazifa saqlandi.', ru: 'Задача сохранена.', en: 'Task saved.' },
  task_deleted_toast: { uz: "Vazifa o'chirildi.", ru: 'Задача удалена.', en: 'Task deleted.' },
  priority_low: { uz: 'Past', ru: 'Низкий', en: 'Low' },
  priority_medium: { uz: "O'rta", ru: 'Средний', en: 'Medium' },
  priority_high: { uz: 'Yuqori', ru: 'Высокий', en: 'High' },
  priority_urgent: { uz: 'Shoshilinch', ru: 'Срочно', en: 'Urgent' },
  dash_my_tasks_title: { uz: 'Menga biriktirilgan vazifalar', ru: 'Назначенные мне задачи', en: 'Tasks assigned to me' },
  dash_my_tasks_empty: { uz: 'Sizga biriktirilgan ochiq vazifa yo\'q.', ru: 'Нет открытых задач, назначенных вам.', en: "You have no open tasks assigned." },

  // leadership: reports
```

- [ ] **Step 2: Verify**

```bash
node --check app.js
node --check i18n.js
node -e "
const fs = require('fs');
const app = fs.readFileSync('app.js', 'utf8');
console.assert(app.includes(\"checklist:\"), 'checklist icon missing');
console.assert(/key: 'tasks', label: 'nav_tasks'/.test(app), 'tasks nav entry missing');
const i18n = fs.readFileSync('i18n.js', 'utf8');
['nav_tasks','tasks_title','task_field_title','task_field_assignee','priority_low','priority_medium','priority_high','priority_urgent','dash_my_tasks_title'].forEach(k => {
  const re = new RegExp(k + ':\\\\s*\\\\{[^}]*uz:[^}]*ru:[^}]*en:', 's');
  console.assert(re.test(i18n), 'missing or incomplete i18n key: ' + k);
});
console.log('ALL TASK 2 CHECKS PASSED');
"
```

- [ ] **Step 3: Commit**

```bash
git add app.js i18n.js
git commit -m "Add Tasks nav entry, checklist icon, and i18n strings"
```

---

### Task 3: Kanban board/column/card CSS

**Files:**
- Modify: `styles.css` (append new section — insert right after the `.wl-table.lg td { ... }` rule, i.e. immediately before the `.file-drop-row { ... }` comment block)

**Interfaces:**
- Produces CSS classes consumed by Task 5+: `.wl-kanban-board`, `.wl-kanban-col`, `.wl-kanban-col-head`, `.wl-kanban-col-title`, `.wl-kanban-col-count`, `.wl-kanban-col-body`, `.wl-kanban-col-body.drop-target`, `.wl-kanban-add-task`, `.wl-kanban-add-col`, `.wl-kanban-card`, `.wl-kanban-card.dragging`, `.wl-kanban-card.drop-target`, `.wl-kanban-card.priority-{low,medium,high,urgent}`, `.wl-kanban-card-title`, `.wl-kanban-card-meta`, `.wl-kanban-card-due`, `.wl-kanban-card-due.overdue`, `.wl-kanban-quickadd`, `.wl-task-project-card`.

- [ ] **Step 1: Add the CSS**

In `styles.css`, find:

```css
.wl-table.lg th { font-size: 12px; }
.wl-table.lg td { font-size: 14px; padding: 13px 12px; }

.file-drop-row { display:flex; align-items:center; gap: 12px; padding: 14px 16px; border: 1.5px dashed var(--border-strong); border-radius: var(--radius); background: var(--surface-2); }
```

Change to:

```css
.wl-table.lg th { font-size: 12px; }
.wl-table.lg td { font-size: 14px; padding: 13px 12px; }

/* ============================================================
   Tasks (Kanban) — 2026-08-11. `tasks.html` (loyihalar ro'yxati) va
   `task-board.html` (bitta loyihaning Kanban/Ro'yxat ko'rinishi).
   ============================================================ */
.wl-task-project-card { cursor: pointer; }
.wl-task-project-card:hover { box-shadow: var(--shadow); transform: translateY(-1px); }

.wl-kanban-board { display: flex; gap: 14px; overflow-x: auto; padding-bottom: 10px; align-items: flex-start; }
.wl-kanban-col {
  flex: 0 0 280px; width: 280px; background: var(--surface-2); border-radius: var(--radius-lg);
  padding: 12px; display: flex; flex-direction: column;
}
.wl-kanban-col-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 2px 4px 10px; }
.wl-kanban-col-title { display: flex; align-items: center; gap: 8px; min-width: 0; }
.wl-kanban-col-count { font-size: 10.5px; font-weight: 700; color: var(--muted); background: var(--surface); border-radius: var(--radius-pill); padding: 1px 7px; flex-shrink: 0; }
.wl-kanban-col-body { display: flex; flex-direction: column; gap: 8px; min-height: 46px; border-radius: var(--radius); transition: background var(--dur-fast) var(--ease-standard); }
.wl-kanban-col-body.drop-target { background: var(--primary-50); }
.wl-kanban-add-task {
  margin-top: 8px; padding: 9px; border-radius: var(--radius-sm); border: 1.5px dashed var(--border-strong);
  background: transparent; color: var(--text-3); font-size: 11.5px; font-weight: 700; cursor: pointer; text-align: center;
  transition: border-color var(--dur-fast) var(--ease-standard), color var(--dur-fast) var(--ease-standard);
}
.wl-kanban-add-task:hover { border-color: var(--primary); color: var(--primary); }
.wl-kanban-add-col {
  flex: 0 0 220px; display: flex; align-items: center; justify-content: center; min-height: 60px;
  border-radius: var(--radius-lg); border: 1.5px dashed var(--border-strong); color: var(--text-3);
  font-size: 12.5px; font-weight: 700; cursor: pointer; background: transparent;
  transition: border-color var(--dur-fast) var(--ease-standard), color var(--dur-fast) var(--ease-standard);
}
.wl-kanban-add-col:hover { border-color: var(--primary); color: var(--primary); }

.wl-kanban-card {
  background: var(--surface); border-radius: var(--radius); border-left: 3px solid var(--slate-100);
  box-shadow: var(--shadow-sm); padding: 10px 12px; cursor: grab;
  transition: box-shadow var(--dur-fast) var(--ease-standard), outline-color var(--dur-fast) var(--ease-standard);
}
.wl-kanban-card:hover { box-shadow: var(--shadow); }
.wl-kanban-card.dragging { opacity: .4; }
.wl-kanban-card.drop-target { outline: 2px solid var(--primary); outline-offset: 2px; }
.wl-kanban-card.priority-low { border-left-color: var(--slate-100); }
.wl-kanban-card.priority-medium { border-left-color: var(--blue); }
.wl-kanban-card.priority-high { border-left-color: var(--amber); }
.wl-kanban-card.priority-urgent { border-left-color: var(--rose); }
.wl-kanban-card-title { font-size: 12.5px; font-weight: 700; line-height: 1.35; }
.wl-kanban-card-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 10px; }
.wl-kanban-card-due { font-size: 10.5px; font-weight: 700; color: var(--text-3); }
.wl-kanban-card-due.overdue { color: var(--rose); }

.wl-kanban-quickadd { margin-top: 4px; }
.wl-kanban-quickadd input {
  width: 100%; padding: 8px 10px; border: 1px solid var(--border); border-radius: var(--radius-sm);
  font-size: 12.5px; background: var(--surface); color: var(--text);
}

.file-drop-row { display:flex; align-items:center; gap: 12px; padding: 14px 16px; border: 1.5px dashed var(--border-strong); border-radius: var(--radius); background: var(--surface-2); }
```

- [ ] **Step 2: Verify brace balance and commit**

```bash
node -e "
const css = require('fs').readFileSync('styles.css', 'utf8');
const open = (css.match(/\{/g) || []).length;
const close = (css.match(/\}/g) || []).length;
console.assert(open === close, 'CSS brace mismatch: ' + open + ' vs ' + close);
console.log('open:', open, 'close:', close);
"
git add styles.css
git commit -m "Add Kanban board/column/card CSS for Tasks"
```

---

### Task 4: `tasks.html` — project list page

**Files:**
- Create: `tasks.html`

**Interfaces:**
- Consumes: `wlRenderShell`, `wlIcon`, `wlAvatar`, `wlEmployee`, `wlT`, `wlApplyI18n`, `wlOpenModal`/`wlCloseModal`/`wlInitModals`, `wlToast`, `wlBtnLoading` (all from `app.js`); `WL_TASK_PROJECTS`, `wlCreateTaskProject`, `wlTaskProjectProgress`, `WL_ME_ID` (from `mock-data.js`, Task 1).
- Produces: navigable page at `tasks.html`; links to `task-board.html?id=<projectId>`.

- [ ] **Step 1: Create the file**

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compass — Vazifalar</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="styles.css">
<script>try{var t=localStorage.getItem('wl_theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);}catch(e){}</script>
</head>
<body>
<div class="shell">
  <nav class="sidebar" id="wl-sidebar"></nav>
  <div>
    <header class="topbar" id="wl-topbar"></header>
    <main class="page">
      <div class="page-head" style="display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:12px;">
        <div>
          <h1 data-i18n="tasks_title"></h1>
          <p data-i18n="tasks_sub"></p>
        </div>
        <button class="btn primary" id="wl-tasks-add" data-i18n="tasks_add_project"></button>
      </div>

      <div id="wl-tasks-list" class="grid cols-2" style="gap:16px;"></div>
    </main>
  </div>
</div>

<div class="modal-overlay" id="wl-newproject-modal">
  <div class="modal">
    <div class="modal-head"><h3 data-i18n="tasks_add_project"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label data-i18n="task_field_project_name"></label><input id="wl-newproject-name"></div>
      <div class="field"><label data-i18n="task_field_project_description"></label><textarea id="wl-newproject-description" rows="3"></textarea></div>
    </div>
    <div class="modal-foot">
      <button class="btn" data-modal-cancel data-i18n="cancel"></button>
      <button class="btn primary" id="wl-newproject-save" data-i18n="save"></button>
    </div>
  </div>
</div>

<script src="mock-data.js"></script>
<script src="i18n.js"></script>
<script src="app.js"></script>
<script>
wlRenderShell('tasks', 'nav_tasks');
wlInitModals();

function renderTaskProjects() {
  const list = document.getElementById('wl-tasks-list');
  if (!WL_TASK_PROJECTS.length) {
    list.innerHTML = `<p class="muted" style="font-size:12.5px;">${wlT('tasks_no_projects')}</p>`;
    return;
  }
  list.innerHTML = WL_TASK_PROJECTS.map(p => {
    const owner = wlEmployee(p.ownerId);
    const progress = wlTaskProjectProgress(p);
    return `
    <div class="card wl-task-project-card" onclick="location.href='task-board.html?id=${p.id}'">
      <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px;">
        <div>
          <div style="font-size:14.5px; font-weight:800;">${p.name}</div>
          ${p.description ? `<p class="muted" style="font-size:11.5px; margin-top:4px;">${p.description}</p>` : ''}
        </div>
      </div>
      <div style="display:flex; align-items:center; gap:8px; margin-top:16px;">
        ${owner ? wlAvatar(owner, 26) : ''}
        <div>
          <div class="muted" style="font-size:10px; text-transform:uppercase; letter-spacing:.03em;" data-i18n="tasks_project_owner"></div>
          <div style="font-size:12px; font-weight:700;">${owner ? owner.name : '—'}</div>
        </div>
      </div>
      <div style="margin-top:14px;">
        <div class="label" style="margin-bottom:6px;">${wlT('project_tasks')} — ${progress.done}/${progress.total} (${progress.pct}%)</div>
        <div class="bar-track"><div class="bar-fill" style="width:${progress.pct}%"></div></div>
      </div>
    </div>`;
  }).join('');
  wlApplyI18n(list);
}
renderTaskProjects();

document.getElementById('wl-tasks-add').onclick = () => {
  document.getElementById('wl-newproject-name').value = '';
  document.getElementById('wl-newproject-description').value = '';
  wlOpenModal('wl-newproject-modal');
};
document.getElementById('wl-newproject-save').onclick = (e) => {
  const name = document.getElementById('wl-newproject-name').value.trim();
  if (!name) { wlToast("Loyiha nomini kiriting."); return; }
  const description = document.getElementById('wl-newproject-description').value.trim();
  wlBtnLoading(e.currentTarget, () => {
    const project = wlCreateTaskProject(name, description, WL_ME_ID);
    wlCloseModal('wl-newproject-modal');
    location.href = 'task-board.html?id=' + project.id;
  });
};

wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 2: Verify**

```bash
node -e "
const fs = require('fs');
const html = fs.readFileSync('tasks.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach((s, i) => { try { new Function(s); } catch (e) { console.log('script#' + i, 'SYNTAX ERROR:', e.message); process.exitCode = 1; } });
console.log('syntax OK');
"
```

Manually in a browser: open `login.html` → log in → go to Vazifalar (sidebar, VOSITALAR) → confirm the 2 seed projects render as cards with correct owner avatar/name and progress bar (Veb-sayt yangilanishi should show 1/5, 20%). Click "Yangi loyiha", create one, confirm it redirects into a `task-board.html?id=...` page (this will 404-equivalent/blank until Task 5 exists — that's expected here).

- [ ] **Step 3: Commit**

```bash
git add tasks.html
git commit -m "Add tasks.html project list page"
```

---

### Task 5: `task-board.html` — skeleton + read-only Kanban rendering

**Files:**
- Create: `task-board.html`

**Interfaces:**
- Consumes: `WL_TASK_PROJECTS`, `wlTaskProject`, `WL_TASKS`, `wlTasksForProject` (Task 1); `.wl-kanban-*` CSS (Task 3).
- Produces: global `wlBoardProject` (the current project object, resolved once at load from `?id=`); `wlRenderKanbanBoard()`, `wlKanbanCardHtml(task)` — both consumed by Tasks 6–7.

- [ ] **Step 1: Create the file with the page skeleton and read-only board renderer**

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compass — Loyiha taxtasi</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="styles.css">
<script>try{var t=localStorage.getItem('wl_theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t);}catch(e){}</script>
</head>
<body>
<div class="shell">
  <nav class="sidebar" id="wl-sidebar"></nav>
  <div>
    <header class="topbar" id="wl-topbar"></header>
    <main class="page">
      <div class="page-head" style="display:flex; align-items:flex-end; justify-content:space-between; flex-wrap:wrap; gap:12px;">
        <div>
          <a href="tasks.html" class="muted" style="font-size:11.5px; font-weight:700;" data-i18n="task_back_to_projects"></a>
          <h1 id="wl-board-title" style="margin-top:4px;"></h1>
          <p id="wl-board-description" class="muted"></p>
        </div>
        <div class="segmented" id="wl-board-view-toggle"></div>
      </div>

      <div id="wl-kanban-board" class="wl-kanban-board"></div>
      <div id="wl-list-view" class="card" style="display:none;"></div>
    </main>
  </div>
</div>

<script src="mock-data.js"></script>
<script src="i18n.js"></script>
<script src="app.js"></script>
<script>
wlRenderShell('tasks', 'nav_tasks');

const wlBoardProjectId = new URLSearchParams(location.search).get('id');
let wlBoardProject = wlTaskProject(wlBoardProjectId);
if (!wlBoardProject) { location.href = 'tasks.html'; }

document.getElementById('wl-board-title').textContent = wlBoardProject.name;
document.getElementById('wl-board-description').textContent = wlBoardProject.description || '';

function wlKanbanCardHtml(t) {
  const assignee = t.assigneeId ? wlEmployee(t.assigneeId) : null;
  const overdue = t.dueDate && t.dueDate < wlTodayDateStr();
  return `
  <div class="wl-kanban-card priority-${t.priority}" draggable="true" data-task-id="${t.id}" onclick="wlOpenTaskModal('${t.id}')">
    <div class="wl-kanban-card-title">${t.title}</div>
    <div class="wl-kanban-card-meta">
      ${assignee ? wlAvatar(assignee, 22) : `<span class="muted" style="font-size:10px;">${wlT('task_unassigned')}</span>`}
      ${t.dueDate ? `<span class="wl-kanban-card-due ${overdue ? 'overdue' : ''}">${t.dueDate}</span>` : '<span></span>'}
    </div>
  </div>`;
}

function wlRenderKanbanBoard() {
  const container = document.getElementById('wl-kanban-board');
  const cols = wlBoardProject.columns;
  container.innerHTML = cols.map(col => {
    const tasks = WL_TASKS.filter(t => t.projectId === wlBoardProject.id && t.columnId === col.id).sort((a, b) => a.order - b.order);
    return `
    <div class="wl-kanban-col">
      <div class="wl-kanban-col-head">
        <div class="wl-kanban-col-title">
          <span class="chip ${col.color}">${col.name}</span>
          <span class="wl-kanban-col-count">${tasks.length}</span>
        </div>
        <button class="icon-btn" style="width:24px; height:24px;" title="${wlT('task_col_menu')}" onclick="wlOpenColumnModal('${col.id}')">${wlIcon('edit')}</button>
      </div>
      <div class="wl-kanban-col-body" data-column-id="${col.id}">
        ${tasks.length ? tasks.map(wlKanbanCardHtml).join('') : `<p class="muted" style="font-size:11px; text-align:center; padding:14px 0;">${wlT('task_col_empty')}</p>`}
      </div>
      <button type="button" class="wl-kanban-add-task" onclick="wlShowQuickAdd('${col.id}')">+ ${wlT('task_add_task')}</button>
    </div>`;
  }).join('') + `<div class="wl-kanban-add-col" onclick="wlOpenColumnModal(null)">+ ${wlT('task_add_column')}</div>`;
}

wlRenderKanbanBoard();
wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 2: Verify**

```bash
node -e "
const fs = require('fs');
const html = fs.readFileSync('task-board.html', 'utf8');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach((s, i) => { try { new Function(s); } catch (e) { console.log('script#' + i, 'SYNTAX ERROR:', e.message); process.exitCode = 1; } });
console.log('syntax OK');
"
```

Manually in a browser: `tasks.html` → click "Veb-sayt yangilanishi" → confirm 5 columns render (Backlog/To Do/In Progress/Testing/Done) with the correct seeded cards in each, correct card counts, and the "Mobil ilova" project shows its own 3-column-populated set when opened separately. Clicking a card does nothing yet (expected — `wlOpenTaskModal` doesn't exist until Task 7). Clicking a column's edit icon or "+ Ustun qo'shish" does nothing yet (expected — Task 10).

- [ ] **Step 3: Commit**

```bash
git add task-board.html
git commit -m "Add task-board.html skeleton with read-only Kanban rendering"
```

---

### Task 6: Drag-and-drop between and within columns

**Files:**
- Modify: `task-board.html`

**Interfaces:**
- Consumes: `wlMoveTask(taskId, columnId, index)` (Task 1); `wlRenderKanbanBoard()` (Task 5).
- Produces: `wlInitKanbanDrag()` — called at the end of every `wlRenderKanbanBoard()` run (DOM is replaced each render, so listeners must be re-attached every time, same reasoning as `business/settings.html`'s `wlInitStepDrag()`).

- [ ] **Step 1: Add the drag-and-drop wiring**

In `task-board.html`, find:

```js
wlRenderKanbanBoard();
wlApplyI18n();
```

Change to:

```js
let wlDraggedTaskId = null;

/* Ustunlar orasida VA bitta ustun ichida qayta tartiblash — business/
   settings.html'ning Ssenariy-qadamlari drag-and-drop naqshi (kutubxonadan
   tortish + ichki qayta tartiblash) bilan bir xil g'oya, N ustunga
   umumlashtirilgan. Har render()dan keyin qayta ulanadi, chunki DOM har
   safar butunlay almashtiriladi. */
function wlInitKanbanDrag() {
  document.querySelectorAll('.wl-kanban-card').forEach(card => {
    card.addEventListener('dragstart', () => {
      wlDraggedTaskId = card.dataset.taskId;
      card.classList.add('dragging');
    });
    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
      document.querySelectorAll('.drop-target').forEach(x => x.classList.remove('drop-target'));
    });
    card.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (card.dataset.taskId !== wlDraggedTaskId) card.classList.add('drop-target');
    });
    card.addEventListener('dragleave', () => card.classList.remove('drop-target'));
    card.addEventListener('drop', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!wlDraggedTaskId || wlDraggedTaskId === card.dataset.taskId) return;
      const body = card.closest('.wl-kanban-col-body');
      const columnId = body.dataset.columnId;
      const cardsInColumn = [...body.querySelectorAll('.wl-kanban-card')];
      const targetIndex = cardsInColumn.indexOf(card);
      wlMoveTask(wlDraggedTaskId, columnId, targetIndex);
      wlDraggedTaskId = null;
      wlRenderKanbanBoard();
    });
  });

  document.querySelectorAll('.wl-kanban-col-body').forEach(body => {
    body.addEventListener('dragover', (e) => { if (wlDraggedTaskId) e.preventDefault(); });
    body.addEventListener('drop', (e) => {
      if (!wlDraggedTaskId) return;
      if (e.target.closest('.wl-kanban-card')) return; // handled by the card's own listener above
      e.preventDefault();
      const columnId = body.dataset.columnId;
      const count = body.querySelectorAll('.wl-kanban-card').length;
      wlMoveTask(wlDraggedTaskId, columnId, count);
      wlDraggedTaskId = null;
      wlRenderKanbanBoard();
    });
  });
}

wlRenderKanbanBoard();
wlApplyI18n();
```

Also update `wlRenderKanbanBoard()`'s final line (still inside its own function body) — find:

```js
  }).join('') + `<div class="wl-kanban-add-col" onclick="wlOpenColumnModal(null)">+ ${wlT('task_add_column')}</div>`;
}
```

Change to:

```js
  }).join('') + `<div class="wl-kanban-add-col" onclick="wlOpenColumnModal(null)">+ ${wlT('task_add_column')}</div>`;
  wlInitKanbanDrag();
}
```

- [ ] **Step 2: Verify with an isolated Node script (pure logic, no DOM needed)**

This re-runs the same `wlMoveTask` checks from Task 1 (already covered) — for this task, the new surface area is DOM wiring, which cannot be exercised without a browser. Instead verify statically that the wiring code was inserted correctly:

```bash
node -e "
const fs = require('fs');
const html = fs.readFileSync('task-board.html', 'utf8');
console.assert(html.includes('function wlInitKanbanDrag'), 'wlInitKanbanDrag missing');
console.assert(html.includes('wlInitKanbanDrag();') && html.match(/wlInitKanbanDrag\(\);/g).length >= 1, 'wlInitKanbanDrag not called');
console.assert((html.match(/wlRenderKanbanBoard\(\);/g) || []).length >= 2, 'wlRenderKanbanBoard should be called from drop handlers too');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach((s, i) => { try { new Function(s); } catch (e) { console.log('script#' + i, 'SYNTAX ERROR:', e.message); process.exitCode = 1; } });
console.log('syntax + wiring checks OK');
"
```

- [ ] **Step 3: Manual browser verification (required — this is the core interaction of the whole feature)**

Open a project's board. Drag a card from "Backlog" into "In Progress" — confirm it appears there and disappears from Backlog, and the column counts update. Drag a card to a specific position between two other cards in the same column — confirm it lands there and stays after a page refresh (localStorage persisted). Drag a card into an empty column (drop on the empty-state text, not on another card) — confirm it's added there.

- [ ] **Step 4: Commit**

```bash
git add task-board.html
git commit -m "Add drag-and-drop between/within Kanban columns"
```

---

### Task 7: Quick-add + task detail modal (create/edit/delete)

**Files:**
- Modify: `task-board.html`

**Interfaces:**
- Consumes: `wlCreateTask`, `wlMoveTask` (Task 1); `wlRenderKanbanBoard` (Task 5).
- Produces: `wlShowQuickAdd(columnId)`, `wlSubmitQuickAdd(columnId)`, `wlOpenTaskModal(taskId)` (save/delete are wired as inline `onclick` handlers on `#wl-task-save`/`#wl-task-delete`, not separate named functions — matches the existing convention in `projects.html`'s `#wl-pr-save`) — `wlOpenTaskModal` is what Task 8 (comments) and the card's `onclick` (already wired in Task 5) depend on.

- [ ] **Step 1: Add the two modals to the HTML body**

In `task-board.html`, find:

```html
      <div id="wl-kanban-board" class="wl-kanban-board"></div>
      <div id="wl-list-view" class="card" style="display:none;"></div>
    </main>
  </div>
</div>
```

Change to:

```html
      <div id="wl-kanban-board" class="wl-kanban-board"></div>
      <div id="wl-list-view" class="card" style="display:none;"></div>
    </main>
  </div>
</div>

<div class="modal-overlay" id="wl-task-modal">
  <div class="modal" style="max-width:640px;">
    <div class="modal-head"><h3 data-i18n="task_detail_title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label data-i18n="task_field_title"></label><input id="wl-task-title"></div>
      <div class="field"><label data-i18n="task_field_description"></label><textarea id="wl-task-description" rows="3"></textarea></div>
      <div class="grid cols-2">
        <div class="field"><label data-i18n="task_field_assignee"></label><select id="wl-task-assignee"></select></div>
        <div class="field"><label data-i18n="task_field_priority"></label>
          <select id="wl-task-priority">
            <option value="low" data-i18n="priority_low"></option>
            <option value="medium" data-i18n="priority_medium"></option>
            <option value="high" data-i18n="priority_high"></option>
            <option value="urgent" data-i18n="priority_urgent"></option>
          </select>
        </div>
      </div>
      <div class="grid cols-2">
        <div class="field"><label data-i18n="task_field_due_date"></label><input type="date" id="wl-task-due"></div>
        <div class="field"><label data-i18n="task_field_column"></label><select id="wl-task-column"></select></div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="wl-task-delete" data-i18n="action_delete"></button>
      <button class="btn" data-modal-cancel data-i18n="cancel"></button>
      <button class="btn primary" id="wl-task-save" data-i18n="save"></button>
    </div>
  </div>
</div>
```

- [ ] **Step 2: Add the JS**

In `task-board.html`, find:

```js
wlRenderKanbanBoard();
wlApplyI18n();
```

Change to:

```js
wlInitModals();
document.getElementById('wl-task-assignee').innerHTML =
  `<option value="">${wlT('task_unassigned')}</option>` +
  WL_EMPLOYEES.map(e => `<option value="${e.id}">${e.name} — ${wlRoleOf(e)}</option>`).join('');

function wlShowQuickAdd(columnId) {
  document.querySelectorAll('.wl-kanban-quickadd').forEach(x => x.remove());
  const body = document.querySelector(`.wl-kanban-col-body[data-column-id="${columnId}"]`);
  const form = document.createElement('div');
  form.className = 'wl-kanban-quickadd';
  form.innerHTML = `
    <input type="text" placeholder="${wlT('task_title_ph')}" id="wl-quickadd-input">
    <div style="display:flex; gap:6px; margin-top:6px;">
      <button type="button" class="btn primary sm" onclick="wlSubmitQuickAdd('${columnId}')">${wlT('task_add_task')}</button>
      <button type="button" class="btn sm" onclick="wlRenderKanbanBoard()">${wlT('cancel')}</button>
    </div>`;
  body.appendChild(form);
  const input = document.getElementById('wl-quickadd-input');
  input.focus();
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') wlSubmitQuickAdd(columnId); });
}
function wlSubmitQuickAdd(columnId) {
  const input = document.getElementById('wl-quickadd-input');
  const title = input.value.trim();
  if (!title) return;
  const task = wlCreateTask(wlBoardProject.id, columnId, title, {});
  wlRenderKanbanBoard();
  wlOpenTaskModal(task.id);
}

let wlOpenTaskId = null;
function wlOpenTaskModal(taskId) {
  const task = WL_TASKS.find(t => t.id === taskId);
  if (!task) return;
  wlOpenTaskId = taskId;
  document.getElementById('wl-task-title').value = task.title;
  document.getElementById('wl-task-description').value = task.description || '';
  document.getElementById('wl-task-assignee').value = task.assigneeId || '';
  document.getElementById('wl-task-priority').value = task.priority;
  document.getElementById('wl-task-due').value = task.dueDate || '';
  document.getElementById('wl-task-column').innerHTML = wlBoardProject.columns.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  document.getElementById('wl-task-column').value = task.columnId;
  wlOpenModal('wl-task-modal');
}

document.getElementById('wl-task-save').onclick = (e) => {
  const task = WL_TASKS.find(t => t.id === wlOpenTaskId);
  if (!task) return;
  const title = document.getElementById('wl-task-title').value.trim();
  if (!title) { wlToast("Sarlavhani kiriting."); return; }
  wlBtnLoading(e.currentTarget, () => {
    task.title = title;
    task.description = document.getElementById('wl-task-description').value.trim();
    task.assigneeId = document.getElementById('wl-task-assignee').value || null;
    task.priority = document.getElementById('wl-task-priority').value;
    task.dueDate = document.getElementById('wl-task-due').value || null;
    const newColumnId = document.getElementById('wl-task-column').value;
    if (newColumnId !== task.columnId) {
      const count = WL_TASKS.filter(t => t.projectId === task.projectId && t.columnId === newColumnId).length;
      wlMoveTask(task.id, newColumnId, count);
    } else {
      wlSaveTasks();
    }
    wlCloseModal('wl-task-modal');
    wlRenderKanbanBoard();
    wlToast(wlT('task_saved_toast'));
  });
};
document.getElementById('wl-task-delete').onclick = () => {
  WL_TASKS = WL_TASKS.filter(t => t.id !== wlOpenTaskId);
  wlSaveTasks();
  wlCloseModal('wl-task-modal');
  wlRenderKanbanBoard();
  wlToast(wlT('task_deleted_toast'));
};

wlRenderKanbanBoard();
wlApplyI18n();
```

- [ ] **Step 3: Verify**

```bash
node -e "
const fs = require('fs');
const html = fs.readFileSync('task-board.html', 'utf8');
['wlShowQuickAdd', 'wlSubmitQuickAdd', 'wlOpenTaskModal'].forEach(fn => {
  console.assert(html.includes('function ' + fn), fn + ' missing');
});
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach((s, i) => { try { new Function(s); } catch (e) { console.log('script#' + i, 'SYNTAX ERROR:', e.message); process.exitCode = 1; } });
console.log('syntax + presence checks OK');
"
```

Manually: click "+ Vazifa qo'shish" on a column, type a title, press Enter — confirm a new card appears AND the detail modal opens immediately. Fill in assignee/priority/due date, Save — confirm the card reflects assignee avatar and due date, and re-opening it shows the saved values. Change the "Ustun" dropdown to a different column and Save — confirm the card moved. Click "O'chirish" — confirm the card disappears and the column count decreases.

- [ ] **Step 4: Commit**

```bash
git add task-board.html
git commit -m "Add quick-add and task detail modal (create/edit/delete)"
```

---

### Task 8: Comments thread in the task detail modal

**Files:**
- Modify: `task-board.html`

**Interfaces:**
- Consumes: `wlAddTaskComment(taskId, text)` (Task 1); `wlOpenTaskModal` (Task 7, extended here).
- Reuses: `.news-comment`, `.news-comment-body`, `.news-comment-head`, `.news-composer` CSS classes (already defined in `styles.css` for `news.html` — do not duplicate).

- [ ] **Step 1: Add the comments section to the modal HTML**

In `task-board.html`, find:

```html
      <div class="grid cols-2">
        <div class="field"><label data-i18n="task_field_due_date"></label><input type="date" id="wl-task-due"></div>
        <div class="field"><label data-i18n="task_field_column"></label><select id="wl-task-column"></select></div>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="wl-task-delete" data-i18n="action_delete"></button>
```

Change to:

```html
      <div class="grid cols-2">
        <div class="field"><label data-i18n="task_field_due_date"></label><input type="date" id="wl-task-due"></div>
        <div class="field"><label data-i18n="task_field_column"></label><select id="wl-task-column"></select></div>
      </div>
      <div class="divider" style="margin:16px 0;"></div>
      <div class="label" style="margin-bottom:8px;" data-i18n="task_comments_title"></div>
      <div id="wl-task-comments"></div>
      <div class="news-composer" style="margin-top:10px;">
        <input id="wl-task-comment-input" data-i18n-ph="task_comment_ph">
        <button type="button" class="btn primary sm" onclick="wlPostTaskComment()" data-i18n="send"></button>
      </div>
    </div>
    <div class="modal-foot">
      <button class="btn" id="wl-task-delete" data-i18n="action_delete"></button>
```

- [ ] **Step 2: Render comments when the modal opens, and add the post-comment handler**

In `task-board.html`, find:

```js
  document.getElementById('wl-task-column').innerHTML = wlBoardProject.columns.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  document.getElementById('wl-task-column').value = task.columnId;
  wlOpenModal('wl-task-modal');
}
```

Change to:

```js
  document.getElementById('wl-task-column').innerHTML = wlBoardProject.columns.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  document.getElementById('wl-task-column').value = task.columnId;
  wlRenderTaskComments(task);
  document.getElementById('wl-task-comment-input').value = '';
  wlOpenModal('wl-task-modal');
}

function wlRenderTaskComments(task) {
  const el = document.getElementById('wl-task-comments');
  if (!task.comments.length) {
    el.innerHTML = `<p class="muted" style="font-size:12px;">${wlT('task_no_comments')}</p>`;
    return;
  }
  el.innerHTML = task.comments.map(c => {
    const author = wlEmployee(c.authorId) || wlEmployee(WL_ME_ID);
    return `
    <div class="news-comment">
      ${wlAvatar(author, 28)}
      <div class="news-comment-body">
        <div class="news-comment-head"><b>${author.name}</b><span class="muted">${c.createdAt}</span></div>
        <p>${c.text}</p>
      </div>
    </div>`;
  }).join('');
}
function wlPostTaskComment() {
  const input = document.getElementById('wl-task-comment-input');
  if (!input.value.trim()) return;
  wlAddTaskComment(wlOpenTaskId, input.value);
  input.value = '';
  wlRenderTaskComments(WL_TASKS.find(t => t.id === wlOpenTaskId));
}
```

- [ ] **Step 3: Verify**

Same rule as Task 1's verification: no `eval()`-then-reference-the-data pattern (`WL_TASKS` would be a `ReferenceError` outside the `eval()` call). Build one combined file instead:

```bash
cat > .superpowers/sdd/2026-08-11-tasks-kanban/task8-verify.js << 'JSHEAD'
global.localStorage = { getItem: () => null, setItem: () => {} };
JSHEAD
cat mock-data.js >> .superpowers/sdd/2026-08-11-tasks-kanban/task8-verify.js
cat >> .superpowers/sdd/2026-08-11-tasks-kanban/task8-verify.js << 'JSCHECKS'

const before = WL_TASKS.find(t => t.id === 'tk-2').comments.length;
wlAddTaskComment('tk-2', 'Node orqali test izohi');
const after = WL_TASKS.find(t => t.id === 'tk-2').comments.length;
if (after !== before + 1) throw new Error('comment count should increase by 1, got ' + before + ' -> ' + after);
console.log('ALL TASK 8 CHECKS PASSED');
JSCHECKS
node .superpowers/sdd/2026-08-11-tasks-kanban/task8-verify.js
rm .superpowers/sdd/2026-08-11-tasks-kanban/task8-verify.js
node -e "
const html = require('fs').readFileSync('task-board.html', 'utf8');
['wlRenderTaskComments', 'wlPostTaskComment'].forEach(fn => console.assert(html.includes('function ' + fn), fn + ' missing'));
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach((s, i) => { try { new Function(s); } catch (e) { console.log('script#' + i, 'SYNTAX ERROR:', e.message); process.exitCode = 1; } });
console.log('syntax OK');
"
```

Manually: open the seeded task "Bosh sahifa dizaynini tasdiqlash" — confirm the existing seed comment from Otabek shows with avatar/name/date. Add a new comment, confirm it appears immediately, close and reopen the task — confirm it persisted.

- [ ] **Step 4: Commit**

```bash
git add task-board.html
git commit -m "Add comments thread to the task detail modal"
```

---

### Task 9: List view toggle

**Files:**
- Modify: `task-board.html`

**Interfaces:**
- Consumes: `WL_TASKS`, `wlBoardProject` (Tasks 1, 5); `.wl-table` CSS (already exists project-wide).
- Produces: `wlRenderListView()`, `wlSetBoardView(mode)`, `wlBoardViewMode()` — the view-mode toggle persists in `localStorage` the same way `rooms.html`'s `wlRoomsViewMode()` does.

- [ ] **Step 1: Add the view-mode functions and wire the segmented toggle**

In `task-board.html`, find:

```js
document.getElementById('wl-board-title').textContent = wlBoardProject.name;
document.getElementById('wl-board-description').textContent = wlBoardProject.description || '';
```

Change to:

```js
document.getElementById('wl-board-title').textContent = wlBoardProject.name;
document.getElementById('wl-board-description').textContent = wlBoardProject.description || '';

/* Kanban/Ro'yxat almashtirgichi — rooms.html'ning Bino/Calendar
   almashtirgichi bilan bir xil naqsh (tanlov localStorage'da saqlanadi). */
function wlBoardViewMode() {
  try { return localStorage.getItem('wl_task_board_view') || 'kanban'; } catch (e) { return 'kanban'; }
}
function wlSetBoardView(mode) {
  try { localStorage.setItem('wl_task_board_view', mode); } catch (e) {}
}
function wlInitBoardViewToggle() {
  const wrap = document.getElementById('wl-board-view-toggle');
  wrap.innerHTML = `
    <button data-view="kanban">${wlT('task_view_kanban')}</button>
    <button data-view="list">${wlT('task_view_list')}</button>
  `;
  const mode = wlBoardViewMode();
  wrap.querySelectorAll('button').forEach(b => {
    b.classList.toggle('active', b.dataset.view === mode);
    b.onclick = () => {
      wlSetBoardView(b.dataset.view);
      wrap.querySelectorAll('button').forEach(x => x.classList.toggle('active', x === b));
      wlRenderBoard();
    };
  });
}

const WL_TASK_PRIORITY_CHIP = { low: 'slate', medium: 'blue', high: 'amber', urgent: 'rose' };
function wlRenderListView() {
  const tasks = wlTasksForProject(wlBoardProject.id);
  const el = document.getElementById('wl-list-view');
  if (!tasks.length) {
    el.innerHTML = `<p class="muted" style="font-size:12.5px;">${wlT('task_col_empty')}</p>`;
    return;
  }
  el.innerHTML = `
    <div style="overflow-x:auto;">
      <table class="wl-table">
        <thead>
          <tr>
            <th>${wlT('task_field_title')}</th>
            <th>${wlT('task_field_column')}</th>
            <th>${wlT('task_field_assignee')}</th>
            <th>${wlT('task_field_priority')}</th>
            <th>${wlT('task_field_due_date')}</th>
          </tr>
        </thead>
        <tbody>
          ${tasks.map(t => {
            const col = wlBoardProject.columns.find(c => c.id === t.columnId);
            const assignee = t.assigneeId ? wlEmployee(t.assigneeId) : null;
            return `
            <tr style="cursor:pointer;" onclick="wlOpenTaskModal('${t.id}')">
              <td style="font-weight:700;">${t.title}</td>
              <td><span class="chip ${col ? col.color : 'slate'}">${col ? col.name : '—'}</span></td>
              <td>${assignee ? assignee.name : wlT('task_unassigned')}</td>
              <td><span class="chip ${WL_TASK_PRIORITY_CHIP[t.priority]}">${wlT('priority_' + t.priority)}</span></td>
              <td class="muted">${t.dueDate || '—'}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>`;
}

function wlRenderBoard() {
  const isList = wlBoardViewMode() === 'list';
  document.getElementById('wl-kanban-board').style.display = isList ? 'none' : 'flex';
  document.getElementById('wl-list-view').style.display = isList ? 'block' : 'none';
  if (isList) wlRenderListView(); else wlRenderKanbanBoard();
}
```

- [ ] **Step 2: Replace the direct `wlRenderKanbanBoard()` calls with `wlRenderBoard()` at the bottom of the script, and initialize the toggle**

Find (the final two lines of the script, which by now also has `wlInitModals();` and assignee-select population above them from Task 7):

```js
wlRenderKanbanBoard();
wlApplyI18n();
```

Change to:

```js
wlInitBoardViewToggle();
wlRenderBoard();
wlApplyI18n();
```

Also replace every remaining call to `wlRenderKanbanBoard()` **outside of `wlRenderBoard()`'s own body** with `wlRenderBoard()` — otherwise saving/moving/deleting a task while the List view is active would silently re-render the (hidden) Kanban view instead of refreshing what's on screen. **Do NOT touch the `wlRenderKanbanBoard()` call inside `wlRenderBoard()` itself** (the `if (isList) wlRenderListView(); else wlRenderKanbanBoard();` line you just added above) — changing that one would make `wlRenderBoard()` call itself forever. The call sites that DO need changing, all from earlier tasks, by exact string:
- Inside `wlShowQuickAdd` (Task 7): the cancel button's `onclick="wlRenderKanbanBoard()"` → `onclick="wlRenderBoard()"`.
- Inside `wlSubmitQuickAdd` (Task 7): `wlRenderKanbanBoard();` right after `const task = wlCreateTask(...)` → `wlRenderBoard();`.
- Inside the `#wl-task-save` click handler (Task 7): `wlRenderKanbanBoard();` right before `wlToast(wlT('task_saved_toast'));` → `wlRenderBoard();`.
- Inside the `#wl-task-delete` click handler (Task 7): `wlRenderKanbanBoard();` right before `wlToast(wlT('task_deleted_toast'));` → `wlRenderBoard();`.
- Inside the card `drop` listener and the column-body `drop` listener, both added in `wlInitKanbanDrag()` (Task 6): the `wlRenderKanbanBoard();` line in each → `wlRenderBoard();`.

That is 6 call sites to change. Combined with the one definition-internal call left untouched inside `wlRenderBoard()`, and the bottom-of-script call already replaced in this step, the file should contain the literal text `wlRenderKanbanBoard();` exactly once afterward (Step 3 below asserts this).

- [ ] **Step 3: Verify**

```bash
node -e "
const fs = require('fs');
const html = fs.readFileSync('task-board.html', 'utf8');
const calls = (html.match(/wlRenderKanbanBoard\(\);/g) || []).length;
console.assert(calls === 1, 'wlRenderKanbanBoard() should only be called once now, from inside wlRenderBoard() — found ' + calls + ' calls');
console.assert(html.includes('function wlRenderListView'), 'wlRenderListView missing');
console.assert(html.includes('function wlRenderBoard'), 'wlRenderBoard missing');
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach((s, i) => { try { new Function(s); } catch (e) { console.log('script#' + i, 'SYNTAX ERROR:', e.message); process.exitCode = 1; } });
console.log('syntax + call-site checks OK');
"
```

Manually: switch to "Ro'yxat" view — confirm all tasks for the project show in one flat table with correct column/assignee/priority/due-date chips, sorted by nothing in particular (insertion order is fine). Click a row — confirm the task detail modal opens. Edit and save it — confirm the list view (not the Kanban view) refreshes and shows the change. Switch back to Kanban — confirm it still works. Refresh the page — confirm the view choice persisted.

- [ ] **Step 4: Commit**

```bash
git add task-board.html
git commit -m "Add List view toggle for the task board"
```

---

### Task 10: Column management (add / rename / recolor / mark-done / delete)

**Files:**
- Modify: `task-board.html`

**Interfaces:**
- Consumes: `wlAddTaskColumn`, `wlRenameTaskColumn`, `wlDeleteTaskColumn` (Task 1).
- Produces: `wlOpenColumnModal(columnId)` (already referenced by Task 5's column-edit button and "+ Ustun qo'shish"; `columnId === null` means "creating a new column").

- [ ] **Step 1: Add the two modals**

In `task-board.html`, find:

```html
<div class="modal-overlay" id="wl-task-modal">
```

Insert immediately before it:

```html
<div class="modal-overlay" id="wl-col-modal">
  <div class="modal">
    <div class="modal-head"><h3 id="wl-col-modal-title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label data-i18n="task_col_name"></label><input id="wl-col-name"></div>
      <div class="field"><label data-i18n="task_col_color"></label>
        <select id="wl-col-color">
          <option value="slate">Slate</option>
          <option value="blue">Blue</option>
          <option value="amber">Amber</option>
          <option value="primary">Primary</option>
          <option value="green">Green</option>
          <option value="rose">Rose</option>
        </select>
      </div>
      <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; font-weight:600; margin-top:4px;">
        <input type="checkbox" id="wl-col-isdone"><span data-i18n="task_col_is_done"></span>
      </label>
    </div>
    <div class="modal-foot">
      <button class="btn" id="wl-col-delete" style="display:none;" data-i18n="action_delete"></button>
      <button class="btn" data-modal-cancel data-i18n="cancel"></button>
      <button class="btn primary" id="wl-col-save" data-i18n="save"></button>
    </div>
  </div>
</div>

<div class="modal-overlay" id="wl-col-delete-confirm-modal">
  <div class="modal">
    <div class="modal-head"><h3 data-i18n="task_col_delete_confirm_title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body">
      <p id="wl-col-delete-confirm-text"></p>
      <div class="field"><label data-i18n="task_col_delete_move_to"></label><select id="wl-col-delete-target"></select></div>
    </div>
    <div class="modal-foot">
      <button class="btn" data-modal-cancel data-i18n="cancel"></button>
      <button class="btn primary" id="wl-col-delete-confirm-btn" data-i18n="action_delete"></button>
    </div>
  </div>
</div>
```

- [ ] **Step 2: Add the JS**

In `task-board.html`, find:

```js
wlInitBoardViewToggle();
wlRenderBoard();
wlApplyI18n();
```

Insert immediately before it:

```js
let wlOpenColumnId = null;
function wlOpenColumnModal(columnId) {
  wlOpenColumnId = columnId;
  const col = columnId ? wlBoardProject.columns.find(c => c.id === columnId) : null;
  document.getElementById('wl-col-modal-title').textContent = col ? wlT('task_col_edit_title') : wlT('task_col_new_title');
  document.getElementById('wl-col-name').value = col ? col.name : '';
  document.getElementById('wl-col-color').value = col ? col.color : 'slate';
  document.getElementById('wl-col-isdone').checked = col ? col.isDone : false;
  document.getElementById('wl-col-delete').style.display = col ? '' : 'none';
  wlOpenModal('wl-col-modal');
}
document.getElementById('wl-col-save').onclick = (e) => {
  const name = document.getElementById('wl-col-name').value.trim();
  if (!name) { wlToast("Ustun nomini kiriting."); return; }
  const color = document.getElementById('wl-col-color').value;
  const isDone = document.getElementById('wl-col-isdone').checked;
  wlBtnLoading(e.currentTarget, () => {
    if (wlOpenColumnId) {
      wlRenameTaskColumn(wlBoardProject, wlOpenColumnId, name, color, isDone);
    } else {
      wlAddTaskColumn(wlBoardProject, name, color);
    }
    wlCloseModal('wl-col-modal');
    wlRenderBoard();
  });
};
document.getElementById('wl-col-delete').onclick = () => {
  if (wlBoardProject.columns.length <= 1) { wlToast(wlT('task_col_delete_blocked_last')); return; }
  const columnId = wlOpenColumnId;
  const count = WL_TASKS.filter(t => t.projectId === wlBoardProject.id && t.columnId === columnId).length;
  wlCloseModal('wl-col-modal');
  const targetSelect = document.getElementById('wl-col-delete-target');
  targetSelect.innerHTML = wlBoardProject.columns.filter(c => c.id !== columnId).map(c => `<option value="${c.id}">${c.name}</option>`).join('');
  document.getElementById('wl-col-delete-confirm-text').textContent = count > 0 ? wlT('task_col_delete_confirm_text').replace('{n}', count) : '';
  document.getElementById('wl-col-delete-confirm-btn').onclick = () => {
    wlDeleteTaskColumn(wlBoardProject, columnId, targetSelect.value);
    wlCloseModal('wl-col-delete-confirm-modal');
    wlRenderBoard();
  };
  wlOpenModal('wl-col-delete-confirm-modal');
};
```

- [ ] **Step 3: Verify**

```bash
node -e "
global.localStorage = { getItem: () => null, setItem: () => {} };
const fs = require('fs');
global.WL_ME_ID = 'u-aziz';
global.wlDateStr = (d) => d.toISOString().slice(0,10);
eval(fs.readFileSync('mock-data.js', 'utf8'));
const p = wlTaskProject('tp-2');
const before = p.columns.length;
const id = wlAddTaskColumn(p, 'Review', 'primary');
console.assert(p.columns.length === before + 1, 'column should be added');
wlRenameTaskColumn(p, id, 'Code Review', 'amber', true);
console.assert(p.columns.find(c => c.id === id).name === 'Code Review' && p.columns.find(c => c.id === id).isDone === true, 'column rename/isDone should persist');
wlDeleteTaskColumn(p, id, 'todo');
console.assert(p.columns.length === before, 'column should be removed back to original count');
console.log('ALL TASK 10 CHECKS PASSED');
"
node -e "
const html = require('fs').readFileSync('task-board.html', 'utf8');
['wlOpenColumnModal'].forEach(fn => console.assert(html.includes('function ' + fn), fn + ' missing'));
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
scripts.forEach((s, i) => { try { new Function(s); } catch (e) { console.log('script#' + i, 'SYNTAX ERROR:', e.message); process.exitCode = 1; } });
console.log('syntax OK');
"
```

Manually: click "+ Ustun qo'shish", create "Review" (amber) — confirm it appears at the end of the board. Click its edit icon, rename it, change color, check "Tugallangan sifatida hisoblansin", Save — confirm the chip color/name updated and it now counts toward the progress bar on `tasks.html`. Add a task into it, then try to delete it — confirm the "N ta vazifa" confirmation appears with a column picker, and after confirming, that task now shows in the chosen target column. Try deleting columns down to exactly one, then attempt to delete the last one — confirm it's blocked with the toast message instead of a broken empty board.

- [ ] **Step 4: Commit**

```bash
git add task-board.html
git commit -m "Add column management: add/rename/recolor/mark-done/delete"
```

---

### Task 11: Home dashboard integration — "Menga biriktirilgan vazifalar" card

**Files:**
- Modify: `mock-data.js` (`WL_DASHBOARD_CARDS_SEED`)
- Modify: `app.js` (`WL_DASHBOARD_CARD_RENDERERS`)

**Interfaces:**
- Consumes: `wlMyOpenTasks()`, `wlTaskProject()` (Task 1).
- Produces: nothing further downstream — this is the last feature-visible task.

- [ ] **Step 1: Register the card key**

In `mock-data.js`, find:

```js
  { key: 'my-team',         titleKey: 'dash_my_team_title',     enabled: true, order: 8, width: 1, height: 'md' },
];
```

Change to:

```js
  { key: 'my-team',         titleKey: 'dash_my_team_title',     enabled: true, order: 8, width: 1, height: 'md' },
  { key: 'my-tasks',        titleKey: 'dash_my_tasks_title',    enabled: true, order: 9, width: 1, height: 'sm' },
];
```

- [ ] **Step 2: Add the renderer**

In `app.js`, find:

```js
  'my-team'() {
    const team = wlTeamOf(WL_ME_ID);
    if (!team.length) return '';
    const head = `<div class="card-head"><h3>${wlT('dash_my_team_title')}</h3><a class="link" href="my-team.html">${wlT('view_all')}</a></div>`;
    return head + wlTeamListHtml(team, WL_ME_ID);
  },
};
```

Change to:

```js
  'my-team'() {
    const team = wlTeamOf(WL_ME_ID);
    if (!team.length) return '';
    const head = `<div class="card-head"><h3>${wlT('dash_my_team_title')}</h3><a class="link" href="my-team.html">${wlT('view_all')}</a></div>`;
    return head + wlTeamListHtml(team, WL_ME_ID);
  },
  /* "Menga biriktirilgan vazifalar" — 2026-08-11, Tasks (Kanban) bo'limi.
     `my-team` bilan bir xil konvensiya: hech qanday ochiq vazifa yo'q
     bo'lsa, karta o'zi (o'rovchi bilan birga) BUTUNLAY ko'rinmaydi. */
  'my-tasks'() {
    const tasks = wlMyOpenTasks();
    if (!tasks.length) return '';
    const head = `<div class="card-head"><h3>${wlT('dash_my_tasks_title')}</h3></div>`;
    const rows = tasks.slice(0, 5).map((t, i) => {
      const project = wlTaskProject(t.projectId);
      return `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 0; ${i > 0 ? 'border-top:1px solid var(--border-faint);' : ''}">
        <a class="link" style="font-size:12.5px; font-weight:700; color:var(--text);" href="task-board.html?id=${t.projectId}">${t.title}</a>
        <span class="muted" style="font-size:10.5px; flex-shrink:0;">${project ? project.name : ''}</span>
      </div>`;
    }).join('');
    return head + rows;
  },
};
```

- [ ] **Step 3: Verify**

```bash
node -e "
global.localStorage = { getItem: () => null, setItem: () => {} };
const fs = require('fs');
console.assert(fs.readFileSync('mock-data.js', 'utf8').includes(\"key: 'my-tasks'\"), 'my-tasks card not registered in WL_DASHBOARD_CARDS_SEED');
console.assert(fs.readFileSync('app.js', 'utf8').includes(\"'my-tasks'()\"), 'my-tasks renderer missing');
console.log('registration checks OK');
"
node --check app.js
node --check mock-data.js
```

Manually: log in as `u-aziz` (has open tasks tk-2, tk-8 assigned per seed data) on `index.html` — confirm the "Menga biriktirilgan vazifalar" card appears with those tasks listed, each linking into the right project's board. Switch the demo user (topbar switch-user) to someone with no assigned open tasks — confirm the card disappears entirely (no empty card left behind).

- [ ] **Step 4: Commit**

```bash
git add mock-data.js app.js
git commit -m "Add 'Menga biriktirilgan vazifalar' dashboard card"
```

---

### Task 12: Final verification sweep + `plan.md` changelog entry

**Files:**
- Modify: `plan.md` (append changelog entry)
- No code files modified — this task only verifies.

- [ ] **Step 1: Full syntax sweep across every touched/created file**

```bash
node --check mock-data.js
node --check app.js
node --check i18n.js
node -e "
const fs = require('fs');
['tasks.html', 'task-board.html'].forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  scripts.forEach((s, i) => { try { new Function(s); } catch (e) { console.log(f, 'script#' + i, 'SYNTAX ERROR:', e.message); process.exitCode = 1; } });
});
console.log('all HTML inline scripts OK');
"
node -e "
const css = require('fs').readFileSync('styles.css', 'utf8');
const open = (css.match(/\{/g) || []).length;
const close = (css.match(/\}/g) || []).length;
console.assert(open === close, 'CSS brace mismatch');
console.log('CSS balanced:', open, close);
"
```

- [ ] **Step 2: Link-integrity check**

```bash
node -e "
const fs = require('fs');
['tasks.html', 'task-board.html'].forEach(f => {
  const html = fs.readFileSync(f, 'utf8');
  const links = [...html.matchAll(/(?:href|src)=\"([^\"]+)\"/g)].map(m => m[1]).filter(l => !l.startsWith('http') && !l.startsWith('#') && !l.includes('\${'));
  links.forEach(l => {
    const path = l.split('?')[0];
    if (!fs.existsSync(path)) { console.log(f, 'BROKEN LINK:', l); process.exitCode = 1; }
  });
});
console.log('link check done');
"
```

- [ ] **Step 3: Full manual browser walkthrough**

Run through this checklist in an actual browser (this repo has no headless-browser access in this environment, so this step is not optional — it is the only way any of the drag-and-drop, modal, and cross-page navigation behavior gets real coverage):

1. `login.html` → log in → sidebar shows "Vazifalar" under VOSITALAR.
2. `tasks.html` shows both seed projects with correct progress bars.
3. Create a new project → lands on its (empty, 5-default-column) board.
4. Add a task, drag it across all 5 columns one at a time, confirm counts/positions update each time and survive a page refresh.
5. Open a task, edit every field including moving it via the column dropdown, save, reopen to confirm persistence.
6. Add and read back a comment.
7. Switch to List view, confirm all tasks show with correct chips, edit one from there.
8. Add a custom column, mark it done, delete a different column that has tasks in it and confirm the move-to-column picker works; attempt (and get blocked) deleting down to zero columns.
9. As `u-aziz`, confirm the home-page "Menga biriktirilgan vazifalar" card appears and links correctly; switch users to someone with none and confirm it's gone.
10. Toggle dark mode and confirm the Kanban board/cards/chips still read clearly (no invisible text, no unstyled native `<select>`/`<input>` elements).

- [ ] **Step 4: Append the `plan.md` changelog entry**

Open `plan.md`, go to the end of the file, and append (following the file's existing `## ✅ YYYY-MM-DD (davomi #N) — ...` convention exactly):

```markdown

## ✅ 2026-08-11 (davomi #9) — Tasks (Kanban) bo'limi qo'shildi: loyiha-asosli, dinamik-ustunli vazifa taxtasi

Foydalanuvchi Jira-uslubidagi vazifa boshqaruv bo'limini so'radi (brainstorming orqali to'liq loyihalandi — `docs/superpowers/specs/2026-08-11-tasks-kanban-design.md`): har loyiha o'zining moslashtiriladigan ustunlariga (Backlog/To Do/In Progress/Testing/Done, keyin erkin tahrirlanadigan) ega Kanban-taxtasi, istalgan xodim istalgan loyiha ochib o'ziga/boshqasiga vazifa biriktira oladi. Mavjud `WL_PROJECTS` (rahbariyat portfeli) bilan ATAYLAB bog'lanmagan — mustaqil tizim.

- **Ma'lumot modeli** (`mock-data.js`) — `WL_TASK_PROJECTS`/`WL_TASKS`, standart `_SEED`+`localStorage` naqshida. Har ustun o'zining `isDone` bayrog'iga ega (progress-hisoblash ustun-nomiga emas, shu bayroqqa tayanadi — ustunlar erkin qayta nomlanishi/o'chirilishi mumkin bo'lgani uchun).
- **`tasks.html`** — loyihalar ro'yxati (kartalar, progress-bar, "+ Yangi loyiha").
- **`task-board.html?id=`** — Kanban (native HTML5 drag-and-drop, `business/settings.html`ning Ssenariy-qadamlari bilan bir xil texnika) + Ro'yxat ko'rinishi (`.segmented`, `rooms.html`dagi bilan bir xil naqsh), vazifa-detal modali (tahrirlash + izohlar tasmasi, `news.html`ning `.news-comment*` klasslarini qayta ishlatadi), ustun boshqaruvi (qo'shish/tahrirlash/rang/"Tugallangan"-belgi/o'chirish, vazifalari bo'lsa ko'chirish-tanlovi bilan).
- **Bosh sahifa** — yangi `my-tasks` dashboard-karta (`WL_DASHBOARD_CARD_RENDERERS`), `my-team` bilan bir xil konvensiya: ochiq vazifa yo'q bo'lsa karta butunlay ko'rinmaydi.
- **Navigatsiya** — `WL_NAV`ning VOSITALAR bo'limiga qo'shildi, yangi `checklist` ikonka. Lavozim-asosidagi sidebar-cheklov 2026-08-08'da olib tashlangani uchun (tuzatildi: spec dastlab buni noto'g'ri, endi mavjud bo'lmagan `WL_BASELINE_NAV_KEYS`ga bog'lagan edi) — yangi bo'lim hammaga avtomatik ko'rinadi; faqat Owner'ning subscription-plan gate'iga (`WL_MAIN_NAV_KEYS`) qo'shildi.
- **Qamrov chegaralari** (ataylab): haqiqiy Jira integratsiyasi yo'q (faqat mockup); loyiha/vazifaga a'zolik yoki ruxsat cheklovi yo'q; bildirishnoma yo'q; teg/label va fayl-biriktirish yo'q — spec-hujjatda batafsil.

Tekshirildi: har bosqichda Node orqali izolyatsiya qilingan funksional testlar (ma'lumot modeli, drag-and-drop mantig'i, ustun CRUD, dashboard-karta filtri) + to'liq `node --check`/CSS-balans/havola-butunligi sweep + qo'lda brauzer-tekshiruvi (12-Vazifa, Qadam 3'dagi 10-bandli ro'yxat).
```

- [ ] **Step 5: Commit**

```bash
git add plan.md
git commit -m "Document Tasks (Kanban) feature in plan.md changelog"
```

---

## Self-Review Notes (completed while writing this plan)

- **Spec coverage**: every section of the design spec maps to a task — data model → Task 1; pages → Tasks 4/5; drag-and-drop → Task 6; comments → Task 8; list view → Task 9; column management + edge cases (empty column, delete-with-tasks, last-column-guard, empty title) → Tasks 7/10; dashboard card → Task 11; i18n/nav → Task 2; CSS reuse vs. new → Task 3.
- **Placeholder scan**: no TBD/TODO; every step has literal code, not a description of code.
- **Type/name consistency check performed**: `wlMoveTask(taskId, columnId, index)` signature is identical everywhere it's called (Tasks 6, 7, 9); `wlRenderKanbanBoard()` vs. the later `wlRenderBoard()` wrapper (Task 9) — Task 9 explicitly calls out finding and replacing every other call site so this rename doesn't leave a stale reference, since Tasks 6/7 were written before the List view existed and legitimately call the older name.
- **Corrected during planning**: the spec's Navigation section referenced `WL_BASELINE_NAV_KEYS`/`wlHasNavPermission`, a position-gating mechanism that was fully removed from this codebase on 2026-08-08. Verified by reading `mock-data.js` directly. The spec file itself was corrected (and committed) before this plan was written, and Task 2 implements the real, current mechanism (plain `WL_NAV` entry + `WL_MAIN_NAV_KEYS` for Owner plan-gating only).
- **Load-bearing bug found and fixed via actual execution, not just re-reading**: Tasks 1 and 8's verification scripts originally did `eval(fs.readFileSync('mock-data.js', 'utf8'))` inside a `node -e "..."` string and then referenced `WL_TASK_PROJECTS`/`WL_TASKS` by bare name in the lines after. Running this for real (against the current `mock-data.js`, substituting `WL_TEAMS` for the not-yet-added `WL_TASK_PROJECTS`) reproduced `ReferenceError: WL_TEAMS is not defined` — `const`/`let` declared inside a direct `eval()` call never leak into the calling scope, only `function` declarations do. Every implementer would have hit this immediately. Fixed by switching both to the "concatenate into one physical file, run with plain `node`" pattern (verified working, same experiment, swapping in `WL_TEAMS`) and documented the distinction in Global Constraints so it isn't reintroduced in a fix round. While fixing this, also removed a leftover contradictory pair of assertions in Task 1 (`!mine.some(...)` immediately followed by `mine.some(...)` on the same data) and a stray `renderTaskProjects: false;` label statement in Task 5's file content that served no purpose.
