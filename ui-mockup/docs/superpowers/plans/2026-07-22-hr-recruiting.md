# HR Recruiting Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Project-specific override:** not a git repo, no test framework — every "commit" step is replaced with a **syntax verification** step (`node --check` for `.js`, and an inline-`<script>` extractor for `.html`). No automated tests exist or are written.

**Goal:** Add an HR-facing "Recruiting" page showing two candidate pipelines framed as the work of an autonomous AI sourcing agent: candidates it found and already offered on external channels (HH.uz/Telegram), and candidates who applied directly to the company's own open vacancies on those channels.

**Architecture:** One new page, `hr-recruiting.html`, added to the existing `nav_section_hr` nav group. Three new `localStorage`-persisted mock arrays in `mock-data.js` (`WL_SOURCED_CANDIDATES`, `WL_APPLICATIONS`, `WL_AI_AGENT_LOG`) plus a `techTags` field added to the existing `WL_VACANCIES` seed entries, following the exact `_SEED`+`let`+`wlSave*()` pattern used for every other mutable mock catalog in this project.

**Tech Stack:** Vanilla HTML/CSS/JS, no build step. Shared includes: `mock-data.js` → `i18n.js` → `app.js`.

## Global Constraints

- No backend, no live external API/scraping — everything is seeded mock data plus a believable activity log.
- Chrome text (headers, buttons, labels, empty states, status labels) must be bilingual UZ/RU via `i18n.js`/`data-i18n`. Candidate names/notes/log text stay Uzbek-only mock content.
- Status changes must persist to `localStorage` (unlike `hr-inbox.html`'s decorative approve/reject) — this page is explicitly about tracking real state across navigations.
- Follow existing conventions: `.tabs`/`wlInitTabs()` for tab switching, `.chip` classes for status, `wlToast()` after any mutating action, `.card`/`.card-head` layout.
- Verification: `node --check <file>.js` for JS; for `.html`, extract every non-`src=` `<script>` block and run `new Function(body)`.

---

### Task 1: Data model — `mock-data.js`

**Files:**
- Modify: `mock-data.js` — add `techTags` to the existing `WL_VACANCIES` seed (lines ~115-120), and append a new section right after the `WL_VACANCIES`/`WL_REFERRALS` block (before the `WL_HIRING_INBOX` object at line ~167, which already references `WL_REFERRALS`)

**Interfaces:**
- Consumes: nothing new (pure data + pure functions)
- Produces (used by Task 3): `WL_VACANCIES[].techTags`, `WL_SOURCED_CANDIDATES`, `wlSaveSourcedCandidates()`, `wlSourcedFor(vacancyId)`, `wlSetSourcedStatus(id, status)`, `WL_APPLICATIONS`, `wlSaveApplications()`, `wlApplicationsFor(vacancyId)`, `wlSetApplicationStatus(id, status)`, `WL_AI_AGENT_LOG`, `wlMatchedTags(candidateTags, vacancyTags)`

- [ ] **Step 1: Add `techTags` to the existing `WL_VACANCIES` array**

Find (around line 115):

```js
const WL_VACANCIES = [
  { id: 'v-1', title: 'Senior Backend dasturchi (.NET)', titleRu: 'Senior Backend-разработчик (.NET)', dept: 'Backend', location: 'Toshkent', type: "To'liq stavka" },
  { id: 'v-2', title: 'Frontend dasturchi (React)', titleRu: 'Frontend-разработчик (React)', dept: 'Frontend', location: 'Toshkent / Masofaviy', type: "To'liq stavka" },
  { id: 'v-3', title: 'DevOps Muhandis', titleRu: 'DevOps-инженер', dept: 'Platform', location: 'Toshkent', type: "To'liq stavka" },
  { id: 'v-4', title: 'HR Bo\'yicha Mutaxassis', titleRu: 'HR-специалист', dept: 'People Ops', location: 'Toshkent', type: "To'liq stavka" },
];
```

Replace with:

```js
const WL_VACANCIES = [
  { id: 'v-1', title: 'Senior Backend dasturchi (.NET)', titleRu: 'Senior Backend-разработчик (.NET)', dept: 'Backend', location: 'Toshkent', type: "To'liq stavka", techTags: ['.NET', 'C#', 'SQL'] },
  { id: 'v-2', title: 'Frontend dasturchi (React)', titleRu: 'Frontend-разработчик (React)', dept: 'Frontend', location: 'Toshkent / Masofaviy', type: "To'liq stavka", techTags: ['React', 'JavaScript', 'CSS'] },
  { id: 'v-3', title: 'DevOps Muhandis', titleRu: 'DevOps-инженер', dept: 'Platform', location: 'Toshkent', type: "To'liq stavka", techTags: ['Docker', 'Kubernetes', 'CI/CD'] },
  { id: 'v-4', title: 'HR Bo\'yicha Mutaxassis', titleRu: 'HR-специалист', dept: 'People Ops', location: 'Toshkent', type: "To'liq stavka", techTags: ['HR', 'Recruiting'] },
];
```

- [ ] **Step 2: Append the Recruiting data model block**

Insert this exact block immediately after the `WL_REFERRALS` array's closing `];` (the block that starts `const WL_REFERRALS = [` around line 122) and before the `const WL_HIRING_INBOX = {` object that follows it:

```js
/* ============================================================
   HR Recruiting — AI sourcing agent (hr-recruiting.html)
   Two distinct pipelines: candidates the (mock) AI agent proactively
   found and already offered on external channels, vs. candidates who
   applied directly to our own posted vacancy on those channels.
   ============================================================ */
const WL_SOURCED_CANDIDATES_SEED = [
  { id: 'sc-1', name: 'Aziz Rahimov',    source: 'hh.uz',    vacancyId: 'v-1', techTags: ['.NET', 'SQL'],           experienceYears: 4, location: 'Toshkent', foundDate: '2026-07-18', status: 'offered' },
  { id: 'sc-2', name: 'Diyora Yusupova', source: 'telegram', vacancyId: 'v-1', techTags: ['.NET', 'C#', 'SQL'],     experienceYears: 6, location: 'Toshkent', foundDate: '2026-07-17', status: 'interested' },
  { id: 'sc-3', name: 'Jasur Toshtemirov', source: 'hh.uz',  vacancyId: 'v-2', techTags: ['React', 'JavaScript'],   experienceYears: 3, location: 'Farg\'ona / Masofaviy', foundDate: '2026-07-19', status: 'offered' },
  { id: 'sc-4', name: 'Kamron Ergashev', source: 'telegram', vacancyId: 'v-3', techTags: ['Docker', 'CI/CD'],       experienceYears: 5, location: 'Toshkent', foundDate: '2026-07-15', status: 'no_response' },
  { id: 'sc-5', name: 'Sevara Nortojiyeva', source: 'hh.uz', vacancyId: 'v-3', techTags: ['Kubernetes', 'Docker'],  experienceYears: 2, location: 'Toshkent', foundDate: '2026-07-20', status: 'declined' },
];

let WL_SOURCED_CANDIDATES = WL_SOURCED_CANDIDATES_SEED;
try { const s = localStorage.getItem('wl_sourced_candidates'); if (s) WL_SOURCED_CANDIDATES = JSON.parse(s); } catch (e) {}
function wlSaveSourcedCandidates() { localStorage.setItem('wl_sourced_candidates', JSON.stringify(WL_SOURCED_CANDIDATES)); }
function wlSourcedFor(vacancyId) { return WL_SOURCED_CANDIDATES.filter(c => c.vacancyId === vacancyId); }
function wlSetSourcedStatus(id, status) {
  const c = WL_SOURCED_CANDIDATES.find(x => x.id === id);
  if (!c) return;
  c.status = status;
  wlSaveSourcedCandidates();
}

const WL_APPLICATIONS_SEED = [
  { id: 'ap-1', name: 'Farrux Olimov',   source: 'hh.uz',    vacancyId: 'v-1', appliedDate: '2026-07-16', note: "5 yillik .NET tajribasi, bank sohasida ishlagan.", status: 'reviewing' },
  { id: 'ap-2', name: 'Malika Ismoilova', source: 'hh.uz',   vacancyId: 'v-2', appliedDate: '2026-07-14', note: "React va TypeScript bo'yicha 3 yillik tajriba.", status: 'interview' },
  { id: 'ap-3', name: 'Bekzod Yoldoshev', source: 'telegram', vacancyId: 'v-4', appliedDate: '2026-07-11', note: "HR sohasida 2 yillik tajriba, recruiting'ga qiziqadi.", status: 'new' },
];

let WL_APPLICATIONS = WL_APPLICATIONS_SEED;
try { const s = localStorage.getItem('wl_applications'); if (s) WL_APPLICATIONS = JSON.parse(s); } catch (e) {}
function wlSaveApplications() { localStorage.setItem('wl_applications', JSON.stringify(WL_APPLICATIONS)); }
function wlApplicationsFor(vacancyId) { return WL_APPLICATIONS.filter(a => a.vacancyId === vacancyId); }
function wlSetApplicationStatus(id, status) {
  const a = WL_APPLICATIONS.find(x => x.id === id);
  if (!a) return;
  a.status = status;
  wlSaveApplications();
}

const WL_AI_AGENT_LOG = [
  { id: 'log-1', date: '2026-07-20', text: "AI agent HH.uz'dan Kubernetes/Docker tajribasiga ega 1 ta nomzodni topdi (Sevara Nortojiyeva) va avtomatik taklif yubordi." },
  { id: 'log-2', date: '2026-07-19', text: "AI agent HH.uz'dan React/JavaScript nomzodini topdi (Jasur Toshtemirov) va avtomatik taklif yubordi." },
  { id: 'log-3', date: '2026-07-18', text: "AI agent HH.uz'dan .NET/SQL nomzodini topdi (Aziz Rahimov) va avtomatik taklif yubordi." },
  { id: 'log-4', date: '2026-07-17', text: "AI agent Telegram \"IT Jobs UZ\" kanalidan .NET nomzodini topdi (Diyora Yusupova) va avtomatik taklif yubordi." },
];

function wlMatchedTags(candidateTags, vacancyTags) {
  return candidateTags.filter(t => vacancyTags.includes(t));
}
```

- [ ] **Step 3: Verify syntax**

Run: `node --check mock-data.js`
Expected: no output (exit code 0).

---

### Task 2: Nav entry + i18n keys

**Files:**
- Modify: `app.js` — add `hr-recruiting` to `nav_section_hr`
- Modify: `i18n.js` — add `nav_hr_recruiting` and all `recruit_*` keys

**Interfaces:**
- Consumes: existing `WL_NAV` array, `WL_DICT` object
- Produces: `nav_hr_recruiting` active-nav-state key + all `recruit_*` keys consumed by Task 3's `data-i18n` attributes

- [ ] **Step 1: Add the nav entry in `app.js`**

Find:

```js
  { section: 'nav_section_hr', items: [
    { key: 'hr-inbox', label: 'nav_hr_inbox', icon: 'inbox', href: 'hr-inbox.html' },
    { key: 'hr-employees', label: 'nav_hr_employees', icon: 'people', href: 'hr-employees.html' },
    { key: 'hr-onboarding', label: 'nav_hr_onboarding', icon: 'onboard', href: 'hr-onboarding.html' },
    { key: 'hr-campus', label: 'nav_hr_campus', icon: 'campus', href: 'hr-campus.html' },
    { key: 'hr-reminders', label: 'nav_hr_reminders', icon: 'bell', href: 'hr-reminders.html' },
  ]},
```

Replace with:

```js
  { section: 'nav_section_hr', items: [
    { key: 'hr-inbox', label: 'nav_hr_inbox', icon: 'inbox', href: 'hr-inbox.html' },
    { key: 'hr-employees', label: 'nav_hr_employees', icon: 'people', href: 'hr-employees.html' },
    { key: 'hr-onboarding', label: 'nav_hr_onboarding', icon: 'onboard', href: 'hr-onboarding.html' },
    { key: 'hr-campus', label: 'nav_hr_campus', icon: 'campus', href: 'hr-campus.html' },
    { key: 'hr-reminders', label: 'nav_hr_reminders', icon: 'bell', href: 'hr-reminders.html' },
    { key: 'hr-recruiting', label: 'nav_hr_recruiting', icon: 'search', href: 'hr-recruiting.html' },
  ]},
```

- [ ] **Step 2: Add i18n keys to `i18n.js`**

Insert this block right after the `learn_no_links` key added for the Learn feature (the last entry of the `// Learn —` block):

```js
  // HR Recruiting — AI sourcing agent (hr-recruiting.html)
  nav_hr_recruiting: { uz: 'Recruiting', ru: 'Рекрутинг' },
  recruit_title: { uz: 'Recruiting', ru: 'Рекрутинг' },
  recruit_sub: { uz: "AI agent tashqi kanallardan (HH.uz, Telegram) nomzod qidiradi va mos vakansiyalarga taklif yuboradi.", ru: 'AI-агент ищет кандидатов на внешних каналах (HH.uz, Telegram) и отправляет предложения на подходящие вакансии.' },
  recruit_agent_activity: { uz: 'AI agent faoliyati', ru: 'Активность AI-агента' },
  recruit_stat_found: { uz: 'Topilgan', ru: 'Найдено' },
  recruit_stat_offered: { uz: 'Taklif yuborilgan', ru: 'Отправлено предложений' },
  recruit_stat_applied: { uz: 'Ariza tushgan', ru: 'Подано заявок' },
  recruit_tab_sourced: { uz: 'AI orqali topilgan', ru: 'Найдено через AI' },
  recruit_tab_applications: { uz: 'Ariza topshirganlar', ru: 'Подавшие заявки' },
  recruit_no_sourced: { uz: "Bu vakansiya uchun hali nomzod topilmagan", ru: 'Кандидатов по этой вакансии пока нет' },
  recruit_no_applications: { uz: "Bu vakansiyaga hali ariza tushmagan", ru: 'Заявок по этой вакансии пока нет' },
  recruit_mark_interested: { uz: 'Qiziqish bildirdi', ru: 'Заинтересован(а)' },
  recruit_mark_declined: { uz: 'Rad etdi', ru: 'Отказался(-лась)' },
  recruit_status_offered: { uz: 'Taklif yuborilgan', ru: 'Предложение отправлено' },
  recruit_status_interested: { uz: 'Qiziqish bildirdi', ru: 'Заинтересован(а)' },
  recruit_status_declined: { uz: 'Rad etdi', ru: 'Отказался(-лась)' },
  recruit_status_no_response: { uz: 'Javob yo\'q', ru: 'Нет ответа' },
  recruit_status_new: { uz: 'Yangi', ru: 'Новая' },
  recruit_status_reviewing: { uz: "Ko'rib chiqilmoqda", ru: 'На рассмотрении' },
  recruit_status_interview: { uz: 'Suhbatda', ru: 'Собеседование' },
  recruit_status_hired: { uz: 'Ishga qabul qilindi', ru: 'Принят(а) на работу' },
  recruit_status_rejected: { uz: 'Rad etildi', ru: 'Отклонено' },
  recruit_source_hh: { uz: 'HH.uz', ru: 'HH.uz' },
  recruit_source_telegram: { uz: 'Telegram', ru: 'Telegram' },
```

- [ ] **Step 3: Verify syntax**

Run: `node --check app.js && node --check i18n.js`
Expected: no output (exit code 0).

---

### Task 3: `hr-recruiting.html`

**Files:**
- Create: `hr-recruiting.html`

**Interfaces:**
- Consumes: `WL_VACANCIES` (with `techTags`), `WL_SOURCED_CANDIDATES`/`wlSourcedFor`/`wlSetSourcedStatus`, `WL_APPLICATIONS`/`wlApplicationsFor`/`wlSetApplicationStatus`, `WL_AI_AGENT_LOG`, `wlMatchedTags` (Task 1); `nav_hr_recruiting` active-state + all `recruit_*` keys (Task 2); `wlRenderShell`, `wlInitTabs`, `wlToast`, `wlApplyI18n`, `wlIcon`, `wlFmtDateUz`, `wlT` (existing in `app.js`)
- Produces: nothing consumed elsewhere (leaf page)

- [ ] **Step 1: Create `hr-recruiting.html` with this exact content**

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compass — Recruiting</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="styles.css">
</head>
<body>
<div class="shell">
  <nav class="sidebar" id="wl-sidebar"></nav>
  <div>
    <header class="topbar" id="wl-topbar"></header>
    <main class="page">
      <div class="page-head">
        <h1 data-i18n="recruit_title"></h1>
        <p data-i18n="recruit_sub"></p>
      </div>

      <div class="card" style="margin-bottom:16px;">
        <div class="card-head"><h3 data-i18n="recruit_agent_activity"></h3></div>
        <div style="display:flex; gap:10px; margin-bottom:14px;" id="wl-recruit-stats"></div>
        <div class="timeline" id="wl-recruit-log"></div>
      </div>

      <div class="tabs">
        <button class="tab-btn active" data-tab="wl-recruit-sourced" data-i18n="recruit_tab_sourced"></button>
        <button class="tab-btn" data-tab="wl-recruit-applications" data-i18n="recruit_tab_applications"></button>
      </div>

      <div id="wl-recruit-sourced" class="tab-panel active"></div>
      <div id="wl-recruit-applications" class="tab-panel"></div>
    </main>
  </div>
</div>

<script src="mock-data.js"></script>
<script src="i18n.js"></script>
<script src="app.js"></script>
<script>
wlRenderShell('hr-recruiting', 'nav_hr_recruiting');
wlInitTabs();

const SOURCE_LABEL = { 'hh.uz': 'HH.uz', telegram: 'Telegram' };
const SOURCED_STATUS_CHIP = { offered: 'blue', interested: 'green', declined: 'rose', no_response: 'slate' };
const APP_STATUS_CHIP = { new: 'slate', reviewing: 'blue', interview: 'amber', hired: 'green', rejected: 'rose' };

document.getElementById('wl-recruit-stats').innerHTML = `
  <span class="chip slate">${wlT('recruit_stat_found')}: ${WL_SOURCED_CANDIDATES.length}</span>
  <span class="chip blue">${wlT('recruit_stat_offered')}: ${WL_SOURCED_CANDIDATES.filter(c => c.status !== 'no_response').length}</span>
  <span class="chip green">${wlT('recruit_stat_applied')}: ${WL_APPLICATIONS.length}</span>
`;

document.getElementById('wl-recruit-log').innerHTML = [...WL_AI_AGENT_LOG].sort((a, b) => b.date.localeCompare(a.date)).map(l => `
  <div class="tl-item">
    <div class="tl-dot">${wlIcon('search')}</div>
    <div class="tl-body">
      <div class="tl-title">${l.text}</div>
      <div class="tl-meta">${wlFmtDateUz(l.date)}</div>
    </div>
  </div>
`).join('');

function renderSourced() {
  document.getElementById('wl-recruit-sourced').innerHTML = WL_VACANCIES.map(v => {
    const candidates = wlSourcedFor(v.id);
    if (!candidates.length) return '';
    return `
    <div class="card" style="margin-bottom:16px;">
      <div class="card-head"><h3>${v.title}</h3><span class="chip slate">${v.techTags.join(', ')}</span></div>
      <div style="display:flex; flex-direction:column; gap:0;">
        ${candidates.map((c, i) => {
          const matched = wlMatchedTags(c.techTags, v.techTags);
          return `
          <div style="display:flex; align-items:center; gap:12px; padding:12px 0; ${i > 0 ? 'border-top:1px solid var(--border);' : ''}">
            <div style="flex:1; min-width:0;">
              <div style="font-size:13px; font-weight:700;">${c.name}</div>
              <div class="muted" style="font-size:11.5px; margin-top:2px;">
                ${SOURCE_LABEL[c.source]} &middot; ${c.experienceYears} yil tajriba &middot; ${c.location}
              </div>
              <div style="margin-top:6px; display:flex; gap:4px; flex-wrap:wrap;">
                ${c.techTags.map(t => `<span class="chip ${matched.includes(t) ? 'primary' : 'slate'}" style="font-size:10px;">${t}</span>`).join('')}
              </div>
            </div>
            ${c.status === 'offered' ? `
              <div style="display:flex; gap:6px; flex-shrink:0;">
                <button class="btn sm primary" data-i18n="recruit_mark_interested" onclick="wlMarkSourced('${c.id}', 'interested')"></button>
                <button class="btn sm" data-i18n="recruit_mark_declined" onclick="wlMarkSourced('${c.id}', 'declined')"></button>
              </div>
            ` : `<span class="chip ${SOURCED_STATUS_CHIP[c.status]}">${wlT('recruit_status_' + c.status)}</span>`}
          </div>`;
        }).join('')}
      </div>
    </div>`;
  }).join('') || `<p class="muted" style="font-size:12.5px;" data-i18n="recruit_no_sourced"></p>`;
  wlApplyI18n(document.getElementById('wl-recruit-sourced'));
}
renderSourced();

function wlMarkSourced(id, status) {
  wlSetSourcedStatus(id, status);
  renderSourced();
  wlToast("Holat yangilandi.");
}

function renderApplications() {
  document.getElementById('wl-recruit-applications').innerHTML = WL_VACANCIES.map(v => {
    const apps = wlApplicationsFor(v.id);
    if (!apps.length) return '';
    return `
    <div class="card" style="margin-bottom:16px;">
      <div class="card-head"><h3>${v.title}</h3></div>
      <div style="display:flex; flex-direction:column; gap:0;">
        ${apps.map((a, i) => `
          <div style="display:flex; align-items:center; gap:12px; padding:12px 0; ${i > 0 ? 'border-top:1px solid var(--border);' : ''}">
            <div style="flex:1; min-width:0;">
              <div style="font-size:13px; font-weight:700;">${a.name}</div>
              <div class="muted" style="font-size:11.5px; margin-top:2px;">${SOURCE_LABEL[a.source]} &middot; ${wlFmtDateUz(a.appliedDate)}</div>
              <p class="text-2" style="font-size:12px; margin-top:6px;">${a.note}</p>
            </div>
            <select onchange="wlMarkApplication('${a.id}', this.value)" style="flex-shrink:0;">
              ${['new', 'reviewing', 'interview', 'hired', 'rejected'].map(s => `<option value="${s}" ${a.status === s ? 'selected' : ''}>${wlT('recruit_status_' + s)}</option>`).join('')}
            </select>
          </div>
        `).join('')}
      </div>
    </div>`;
  }).join('') || `<p class="muted" style="font-size:12.5px;" data-i18n="recruit_no_applications"></p>`;
  wlApplyI18n(document.getElementById('wl-recruit-applications'));
}
renderApplications();

function wlMarkApplication(id, status) {
  wlSetApplicationStatus(id, status);
  renderApplications();
  wlToast("Holat yangilandi.");
}

wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 2: Verify syntax**

Run:
```bash
node "<scratchpad>/check-html.js" hr-recruiting.html
```
Expected: `All inline scripts OK: hr-recruiting.html`

---

### Task 4: Full verification pass + `plan.md` update

**Files:**
- Modify: `plan.md` — add `hr-recruiting.html` to the page table (HR section) and a short subsection near the Learn write-up

- [ ] **Step 1: Re-run syntax checks**

```bash
node --check mock-data.js && node --check app.js && node --check i18n.js && echo "core OK"
node "<scratchpad>/check-html.js" hr-recruiting.html
```
Expected: `core OK` then `All inline scripts OK: hr-recruiting.html`

- [ ] **Step 2: Cross-check `data-i18n`/`wlT()` references against `WL_DICT`**

```bash
node -e '
const fs = require("fs");
const i18nSrc = fs.readFileSync("i18n.js", "utf8");
const dictKeys = new Set([...i18nSrc.matchAll(/^\s*([A-Za-z0-9_]+):\s*\{\s*uz:/gm)].map(m => m[1]));
const src = fs.readFileSync("hr-recruiting.html", "utf8");
const refs = new Set();
for (const m of src.matchAll(/data-i18n="([^"]+)"/g)) refs.add(m[1]);
for (const m of src.matchAll(/wlT\(.([A-Za-z0-9_]+)./g)) refs.add(m[1]);
for (const m of src.matchAll(/wlT\(.recruit_status_.\s*\+\s*\w+\)/g)) {} // dynamic key, checked manually below
let missing = [];
for (const r of refs) if (r && !dictKeys.has(r)) missing.push(r);
console.log(missing.length ? missing.join("\n") : "All static i18n keys referenced exist in WL_DICT");
'
```
Expected: `All static i18n keys referenced exist in WL_DICT`

Note: `wlT('recruit_status_' + c.status)` and `wlT('recruit_status_' + s)` are
dynamic lookups the regex above cannot resolve — manually confirm all 9 possible
suffixes (`offered`, `interested`, `declined`, `no_response`, `new`, `reviewing`,
`interview`, `hired`, `rejected`) exist as `recruit_status_*` keys in `i18n.js`
(added in Task 2, Step 2).

- [ ] **Step 3: Update `plan.md`**

Add a row to the HR section of the "Sahifalar" table:

```
| `hr-recruiting.html` | Recruiting — AI agent faoliyat jurnali, "AI orqali topilgan" va "Ariza topshirganlar" tablari, vakansiya bo'yicha texnologiya-mos nomzodlar |
```

Add a short subsection after the Learn write-up describing: the two-pipeline data model, the AI-agent framing (no real integration), and the persisted status-change actions — referencing `docs/superpowers/specs/2026-07-22-hr-recruiting-design.md`.

- [ ] **Step 4: Manual smoke check (report to user)**

Report: opening `hr-recruiting.html` from the sidebar (HR section), confirming seed candidates appear grouped by vacancy with matched tags highlighted, clicking "Qiziqish bildirdi"/"Rad etdi" on an `'offered'` sourced candidate and confirming the buttons disappear and the status chip persists after a page reload, and changing an application's status via the dropdown and confirming it persists.

---

## Self-review notes

- **Spec coverage:** every bullet in `2026-07-22-hr-recruiting-design.md` maps to a task — data model + techTags (Task 1), nav/i18n (Task 2), page (Task 3), verification (Task 4).
- **No placeholders:** all steps contain literal code.
- **Type/name consistency:** `WL_SOURCED_CANDIDATES`/`wlSourcedFor`/`wlSetSourcedStatus` and `WL_APPLICATIONS`/`wlApplicationsFor`/`wlSetApplicationStatus` are used identically across Tasks 1 and 3; status string values (`'offered'/'interested'/'declined'/'no_response'` and `'new'/'reviewing'/'interview'/'hired'/'rejected'`) match between the seed data, the `SOURCED_STATUS_CHIP`/`APP_STATUS_CHIP` maps, and the `recruit_status_*` i18n keys.
