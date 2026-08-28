# Compas Owner — Skelet va Kirish Nuqtasi (1-qism) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Stand up the `owner/` folder as the scaffold for a second, independent "Compas Owner" admin platform — its own login (no mood step), its own shell (sidebar/topbar) reusing the existing design system, a dashboard with 4 module cards, and 4 "Tez orada" stub pages for the modules that later sub-projects (RBAC, building config, org settings) will fill in. Add the two explicitly-requested entry links from the main platform.

**Architecture:** `owner/` is a sibling folder to the existing root pages. Its HTML files include the *same* shared scripts as every root page (`../mock-data.js`, `../i18n.js`, `../app.js`) via relative paths — no duplication of icons, i18n dictionary, or modal/tab/loader helpers. The only new JS is `owner/owner-app.js`, which defines `OWNER_NAV` and `wlRenderOwnerShell()` — a shell renderer parallel to `app.js`'s `wlRenderShell()` but simpler (no avatar/mood-widget/news-bubbles, since this is an admin tool, not an employee daily-use app).

**Tech Stack:** Vanilla JS, `styles.css` design tokens, existing `wlIcon`/`wlT`/`wlSetLang`/`wlApplyI18n`/`wlPageLoadFlash`/`wlLoaderOn`/`wlLoaderOff` helpers from `app.js`/`i18n.js`.

## Global Constraints

- No backend, no build step, no automated test runner in this repo — every "verify" step means opening the specific `.html` file in a browser and checking the described behavior.
- Not a git repository — no `git add`/`git commit` steps; just save the files.
- All new UI strings must be added to `i18n.js` with both `uz` and `ru` values (this repo's i18n policy for structural chrome text).
- The customer/organization name is never hardcoded — always read from `WL_COMPANY.name`. The **product** name "Compas" *is* hardcoded (matches existing convention in `login.html`/`app.js`'s `wlRenderShell()`, both of which hardcode the literal string `"Compas"` for the brand mark next to the compass logo).
- The reserved accent color (coral/amber) is **not** used for the Owner/admin distinction (per `plan.md`: that color is reserved for badge/coin gamification only). Use a neutral muted pill instead.
- Reuse existing classes/tokens (`.card`, `.chip`, `.badge-ico`, `.sidebar`, `.brand`, `.nav-section`, `.nav-item`, `.topbar`, `.lang-toggle`, `.icon-btn`) — do not invent parallel versions of things that already exist.

---

### Task 1: `app.js` — add the `gear` icon

**Files:**
- Modify: `app.js` (inside `WL_ICONS`, the two lines added in the previous feature — find the line ending `expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',`)

**Interfaces:**
- Produces: `wlIcon('gear')` — used by Task 4 (Owner sidebar "Tashkilot sozlamalari" nav item) and Task 7 (settings.html stub icon).

- [ ] **Step 1: Add the icon**

In `app.js`, find:

```js
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
};
```

Replace with:

```js
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 4v2.2M12 17.8V20M4 12h2.2M17.8 12H20M6.3 6.3l1.5 1.5M16.2 16.2l1.5 1.5M6.3 17.7l1.5-1.5M16.2 7.8l1.5-1.5"/>',
};
```

- [ ] **Step 2: Verify**

Open any existing page (e.g. `index.html`) in a browser, open dev console, run `wlIcon('gear')` — expect an `<svg>` string containing a `<circle>` and a `<path>`. No console errors.

---

### Task 2: `i18n.js` — add all `owner_*` keys

**Files:**
- Modify: `i18n.js` (insert a new block after `login_mood_ok_confirm`, before the `// my equipment` comment)

**Interfaces:**
- Produces every i18n key consumed by Tasks 4-9: `owner_nav_section_main`, `owner_nav_section_access`, `owner_nav_section_org`, `owner_nav_home`, `owner_nav_roles`, `owner_nav_positions`, `owner_nav_building`, `owner_nav_settings`, `owner_login_h1`, `owner_login_tagline`, `owner_login_link`, `owner_dashboard_title`, `owner_dashboard_sub`, `owner_card_roles_desc`, `owner_card_positions_desc`, `owner_card_building_desc`, `owner_card_settings_desc`, `owner_coming_soon`, `owner_coming_soon_title`, `owner_roles_sub`, `owner_roles_desc`, `owner_positions_sub`, `owner_positions_desc`, `owner_building_sub`, `owner_building_desc`, `owner_settings_sub`, `owner_settings_desc`.

- [ ] **Step 1: Insert the block**

In `i18n.js`, find:

```js
  login_mood_ok_confirm: { uz: "Ajoyib! Ish kuningiz yaxshi o'tsin.", ru: 'Отлично! Хорошего рабочего дня.' },

  // my equipment
```

Replace with:

```js
  login_mood_ok_confirm: { uz: "Ajoyib! Ish kuningiz yaxshi o'tsin.", ru: 'Отлично! Хорошего рабочего дня.' },

  // Compas Owner (owner/ platform — admin control panel)
  owner_nav_section_main: { uz: 'ASOSIY', ru: 'ОСНОВНОЕ' },
  owner_nav_section_access: { uz: 'RUXSATLAR', ru: 'ДОСТУП' },
  owner_nav_section_org: { uz: 'TASHKILOT', ru: 'ОРГАНИЗАЦИЯ' },
  owner_nav_home: { uz: 'Bosh sahifa', ru: 'Главная' },
  owner_nav_roles: { uz: 'Rollar va ruxsatlar', ru: 'Роли и доступ' },
  owner_nav_positions: { uz: 'Lavozimlarga rol biriktirish', ru: 'Роли для должностей' },
  owner_nav_building: { uz: 'Bino konfiguratsiyasi', ru: 'Конфигурация здания' },
  owner_nav_settings: { uz: 'Tashkilot sozlamalari', ru: 'Настройки организации' },
  owner_login_h1: { uz: 'Tashkilotingizni boshqaring.', ru: 'Управляйте вашей организацией.' },
  owner_login_tagline: { uz: '{company} uchun Compas boshqaruv paneli.', ru: 'Панель управления Compas для {company}.' },
  owner_login_link: { uz: 'Compas Owner sifatida kirish', ru: 'Войти как Compas Owner' },
  owner_dashboard_title: { uz: 'Compas Owner', ru: 'Compas Owner' },
  owner_dashboard_sub: { uz: 'Tashkilotingiz uchun Compas platformasini shu yerdan sozlaysiz.', ru: 'Здесь вы настраиваете платформу Compas для вашей организации.' },
  owner_card_roles_desc: { uz: "Rollar yarating, har bo'lim uchun ko'rish/qo'shish va ko'rinish doirasini belgilang.", ru: 'Создавайте роли, настраивайте просмотр/добавление и область видимости по разделам.' },
  owner_card_positions_desc: { uz: 'Har lavozimga bitta rol biriktiring — xodimga lavozim berilganda ruxsatlar avtomatik ishlaydi.', ru: 'Назначьте одну роль на каждую должность — права применяются автоматически при назначении должности.' },
  owner_card_building_desc: { uz: "Qavatlar, xonalar (sig'imi) va kameralar sonini sozlang.", ru: 'Настройте этажи, переговорные (вместимость) и количество камер.' },
  owner_card_settings_desc: { uz: 'Badge, sertifikat, jihoz, ariza turlari va boshqa kataloglarni boshqaring.', ru: 'Управляйте бейджами, сертификатами, оборудованием, типами заявок и другими каталогами.' },
  owner_coming_soon: { uz: 'Tez orada', ru: 'Скоро' },
  owner_coming_soon_title: { uz: "Bu bo'lim keyingi bosqichda quriladi", ru: 'Этот раздел будет построен на следующем этапе' },
  owner_roles_sub: { uz: 'Rollar va ruxsatlarni boshqarish.', ru: 'Управление ролями и доступом.' },
  owner_roles_desc: { uz: "Bu yerda rollar yaratiladi va har bir bo'lim uchun ko'rish/qo'shish huquqi hamda 'faqat o'zi'/'barcha hodimlar' ko'rinish doirasi belgilanadi.", ru: 'Здесь создаются роли и настраиваются права просмотра/добавления, а также область видимости («только свои»/«все сотрудники») по разделам.' },
  owner_positions_sub: { uz: 'Lavozimlarga rol biriktirish.', ru: 'Назначение ролей должностям.' },
  owner_positions_desc: { uz: 'Bu yerda har bir lavozimga bitta rol biriktiriladi — xodimga shu lavozim berilganda barcha ruxsatlar avtomatik beriladi.', ru: 'Здесь каждой должности назначается одна роль — при назначении должности сотруднику права предоставляются автоматически.' },
  owner_building_sub: { uz: 'Bino, xona va kameralarni sozlash.', ru: 'Настройка здания, переговорных и камер.' },
  owner_building_desc: { uz: "Bu yerda qavatlar soni, har bir xonaning sig'imi va kameralar soni hamda integratsiya konfiguratsiyasi kiritiladi.", ru: 'Здесь задаётся количество этажей, вместимость переговорных, количество камер и конфигурация их интеграции.' },
  owner_settings_sub: { uz: 'Tashkilot uchun umumiy sozlamalar.', ru: 'Общие настройки организации.' },
  owner_settings_desc: { uz: 'Bu yerda badge/sertifikat katalogi, jihoz turlari, ariza turlari, chegirma hamkorlari va boshqa kataloglar boshqariladi.', ru: 'Здесь управляются каталог бейджей/сертификатов, типы оборудования, типы заявок, партнёры по скидкам и другие каталоги.' },

  // my equipment
```

- [ ] **Step 2: Verify**

Open `index.html` in a browser, dev console, run `wlT('owner_nav_roles')` — expect `"Rollar va ruxsatlar"`. Run `wlT('owner_login_tagline').replace('{company}', 'Test LLC')` — expect `"Test LLC uchun Compas boshqaruv paneli."`. No console errors on page load.

---

### Task 3: `styles.css` — add the `.owner-badge` pill

**Files:**
- Modify: `styles.css:106` (right after `.sidebar .brand-sub`)

**Interfaces:**
- Produces: `.owner-badge` class, consumed by Task 4 (sidebar brand block) and Task 5 (login brand panel, which adds its own dark-background override in its own `<style>` block).

- [ ] **Step 1: Add the rule**

In `styles.css`, find:

```css
.sidebar .brand-sub  { font-size: 10.5px; color: var(--muted); margin-top: 1px; letter-spacing: 0.03em; }
```

Insert directly after it:

```css
.owner-badge { display:inline-flex; align-items:center; padding:2px 8px; border-radius: var(--radius-pill); font-size:9.5px; font-weight:800; letter-spacing:.04em; text-transform:uppercase; background: var(--slate-50); color: var(--text-2); border:1px solid var(--border); }
```

- [ ] **Step 2: Verify**

No visible effect yet (no HTML uses this class until Tasks 4-5). Confirm the file still opens without errors by loading any existing page and checking the sidebar renders unchanged.

---

### Task 4: `owner/owner-app.js` — Owner nav + shell renderer (new file)

**Files:**
- Create: `owner/owner-app.js`

**Interfaces:**
- Consumes: `wlIcon`, `wlPageLoadFlash`, `wlApplyI18n`, `wlSetLang`, `WL_COMPANY` (all from `../app.js`/`../i18n.js`/`../mock-data.js`, loaded by the page before this script).
- Produces: `OWNER_NAV` (array), `wlRenderOwnerShell(activeKey, crumbKey)` — called by every page in Tasks 5-7 (Task 5's login page does not call it — it has no shell).

- [ ] **Step 1: Create the file**

```js
/* Compas Owner — shell for the owner/ admin platform.
   Reuses ../app.js (icons, i18n helpers, modal/tab helpers, loader) and
   ../i18n.js / ../mock-data.js. This file only adds what's specific to the
   Owner shell: its own nav structure and its own (simpler) shell renderer —
   no avatar/mood-widget/news-bubbles, since this is an admin tool, not the
   employee daily-use app. */

const OWNER_NAV = [
  { section: 'owner_nav_section_main', items: [
    { key: 'home', label: 'owner_nav_home', icon: 'home', href: 'index.html' },
  ]},
  { section: 'owner_nav_section_access', items: [
    { key: 'roles', label: 'owner_nav_roles', icon: 'lock', href: 'roles.html' },
    { key: 'positions', label: 'owner_nav_positions', icon: 'people', href: 'positions.html' },
  ]},
  { section: 'owner_nav_section_org', items: [
    { key: 'building', label: 'owner_nav_building', icon: 'building', href: 'building.html' },
    { key: 'settings', label: 'owner_nav_settings', icon: 'gear', href: 'settings.html' },
  ]},
];

function wlRenderOwnerShell(activeKey, crumbKey) {
  wlPageLoadFlash();

  const sections = OWNER_NAV.map(sec => `
    <div class="nav-section">
      <div class="nav-section-title" data-i18n="${sec.section}"></div>
      ${sec.items.map(it => `
        <a class="nav-item ${it.key === activeKey ? 'active' : ''}" href="${it.href}">
          ${wlIcon(it.icon)}
          <span data-i18n="${it.label}"></span>
        </a>
      `).join('')}
    </div>
  `).join('');

  const sidebar = document.getElementById('wl-sidebar');
  if (sidebar) {
    sidebar.innerHTML = `
      <div class="brand">
        <div class="brand-mark">${wlIcon('compass')}</div>
        <div>
          <div class="brand-name">Compas <span class="owner-badge">Owner</span></div>
          <div class="brand-sub">${WL_COMPANY.name}</div>
        </div>
      </div>
      ${sections}
      <div class="sidebar-footer"><strong>${WL_COMPANY.name}</strong> &middot; Compas Owner</div>
    `;
  }

  const topbar = document.getElementById('wl-topbar');
  if (topbar) {
    topbar.innerHTML = `
      <div class="crumbs" data-i18n="${crumbKey}"></div>
      <div class="topbar-right">
        <div class="lang-toggle">
          <button data-lang="uz">UZ</button>
          <button data-lang="ru">RU</button>
        </div>
        <div class="icon-btn" title="Chiqish" onclick="location.href='login.html'">${wlIcon('door')}</div>
      </div>
    `;
    topbar.querySelectorAll('.lang-toggle button').forEach(b => b.onclick = () => wlSetLang(b.dataset.lang));
  }

  wlApplyI18n();
}
```

- [ ] **Step 2: Verify**

This file has no visible effect until a page includes it (Task 5 onward). Confirm the file is syntactically valid by checking `node --check owner/owner-app.js` if Node is available, or simply visually confirm the braces/backticks are balanced (one top-level `const`, one top-level `function`).

---

### Task 5: `owner/login.html` and `owner/index.html` (new files)

**Files:**
- Create: `owner/login.html`
- Create: `owner/index.html`

**Interfaces:**
- Consumes: `OWNER_NAV`, `wlRenderOwnerShell` (Task 4), `owner_*` i18n keys (Task 2), `.owner-badge` (Task 3), `WL_COMPANY` (existing `mock-data.js`).

- [ ] **Step 1: Create `owner/login.html`**

This is `login.html`'s split-screen template with the mood step removed, paths adjusted for the `owner/` subfolder, and the Owner badge added next to the brand name:

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compas Owner — Kirish</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="../styles.css">
<style>
  body { overflow: hidden; }
  .wl-login-shell { display: grid; grid-template-columns: 1fr 1fr; min-height: 100vh; }
  @media (max-width: 860px) { .wl-login-shell { grid-template-columns: 1fr; } .wl-login-brand { display: none; } }

  .wl-login-brand {
    position: relative; overflow: hidden;
    background: linear-gradient(160deg, var(--primary) 0%, #4a2fd6 55%, #2f1f8f 100%);
    display: flex; flex-direction: column; justify-content: center;
    padding: 44px 48px; color: #fff;
  }
  .wl-login-brand::before, .wl-login-brand::after {
    content: ""; position: absolute; border-radius: 50%; background: rgba(255,255,255,0.07);
  }
  .wl-login-brand::before { width: 420px; height: 420px; top: -140px; right: -160px; }
  .wl-login-brand::after { width: 300px; height: 300px; bottom: -120px; left: -100px; background: rgba(255,122,69,0.14); }
  .wl-login-brand-top { display:flex; align-items:center; gap:12px; position: absolute; top: 44px; left: 48px; z-index: 1; }
  .wl-login-brand-mark {
    width: 42px; height: 42px; border-radius: 12px; background: rgba(255,255,255,0.14);
    display:grid; place-items:center; backdrop-filter: blur(2px);
  }
  .wl-login-brand-mark svg { width: 24px; height: 24px; }
  .wl-login-brand-name { font-size: 17px; font-weight: 800; letter-spacing: -0.01em; display:flex; align-items:center; gap:8px; }
  .wl-login-brand-name .owner-badge { background: rgba(255,255,255,0.16); color:#fff; border-color: rgba(255,255,255,0.28); }

  .wl-login-brand-mid { position: relative; z-index: 1; max-width: 420px; }
  .wl-login-brand-mid h1 { font-size: 34px; font-weight: 800; line-height: 1.25; letter-spacing: -0.01em; }
  .wl-login-brand-mid p { margin-top: 14px; font-size: 14.5px; line-height: 1.6; color: rgba(255,255,255,0.82); }

  .wl-login-right { display:flex; align-items:center; justify-content:center; padding: 32px; background: var(--bg); position: relative; }
  .wl-login-lang { position: absolute; top: 28px; right: 32px; }
  .wl-login-card { width: 100%; max-width: 380px; }
  .wl-login-card h2 { font-size: 22px; font-weight: 800; letter-spacing: -0.01em; }
  .wl-login-card .sub { margin-top: 6px; font-size: 13.5px; color: var(--text-3); }

  .wl-login-field { margin-top: 20px; }
  .wl-login-field label { display:block; font-size: 12.5px; font-weight: 700; color: var(--text-2); margin-bottom: 6px; }
  .wl-login-input-wrap { position: relative; }
  .wl-login-input-wrap svg { position:absolute; left: 13px; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: var(--muted); }
  .wl-login-input-wrap input {
    width: 100%; padding: 11px 14px 11px 38px; border: 1px solid var(--border); border-radius: var(--radius-sm);
    font-size: 13.5px; background: var(--surface); color: var(--text); transition: border-color .15s ease, box-shadow .15s ease;
  }
  .wl-login-input-wrap input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px var(--primary-100); }
  .wl-login-toggle-pw { position:absolute; right: 10px; top: 50%; transform: translateY(-50%); border:none; background:none; cursor:pointer; color: var(--muted); padding: 4px; }
  .wl-login-toggle-pw svg { width: 16px; height: 16px; }

  .wl-login-submit { width: 100%; margin-top: 24px; padding: 12px; font-size: 14px; }
  .wl-login-hint { margin-top: 16px; text-align: center; font-size: 12px; color: var(--muted); }
</style>
</head>
<body>
<div class="wl-login-shell">

  <div class="wl-login-brand">
    <div class="wl-login-brand-top">
      <div class="wl-login-brand-mark" id="wl-login-mark"></div>
      <div class="wl-login-brand-name">
        <span id="wl-login-company-name"></span>
        <span class="owner-badge">Owner</span>
      </div>
    </div>

    <div class="wl-login-brand-mid">
      <h1 data-i18n="owner_login_h1"></h1>
      <p id="wl-login-tagline"></p>
    </div>
  </div>

  <div class="wl-login-right">
    <div class="wl-login-lang lang-toggle">
      <button data-lang="uz">UZ</button>
      <button data-lang="ru">RU</button>
    </div>

    <div class="wl-login-card">
      <h2 data-i18n="login_welcome"></h2>
      <p class="sub" data-i18n="login_welcome_sub"></p>

      <form id="wl-login-form">
        <div class="wl-login-field">
          <label for="wl-login-user" data-i18n="login_field_user"></label>
          <div class="wl-login-input-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-3.3 3.1-6 7-6s7 2.7 7 6"/></svg>
            <input id="wl-login-user" type="text" placeholder="ism.familiya" required>
          </div>
        </div>
        <div class="wl-login-field">
          <label for="wl-login-pass" data-i18n="login_field_pass"></label>
          <div class="wl-login-input-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="10.5" width="13" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>
            <input id="wl-login-pass" type="password" placeholder="••••••••" required>
            <button type="button" class="wl-login-toggle-pw" id="wl-login-toggle-pw">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>
            </button>
          </div>
        </div>
        <button type="submit" class="btn primary wl-login-submit" data-i18n="login_submit"></button>
        <p class="wl-login-hint" data-i18n="login_demo_hint"></p>
      </form>
    </div>
  </div>
</div>

<script src="../mock-data.js"></script>
<script src="../i18n.js"></script>
<script src="../app.js"></script>
<script>
wlPageLoadFlash();
document.getElementById('wl-login-mark').innerHTML = wlIcon('compass');
document.getElementById('wl-login-company-name').textContent = 'Compas';
document.getElementById('wl-login-tagline').textContent = wlT('owner_login_tagline').replace('{company}', WL_COMPANY.name);

document.querySelectorAll('.lang-toggle button').forEach(b => {
  b.classList.toggle('active', b.dataset.lang === WL_LANG);
  b.onclick = () => wlSetLang(b.dataset.lang);
});

document.getElementById('wl-login-toggle-pw').onclick = () => {
  const input = document.getElementById('wl-login-pass');
  input.type = input.type === 'password' ? 'text' : 'password';
};

document.getElementById('wl-login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  wlLoaderOn();
  setTimeout(() => {
    wlLoaderOff();
    location.href = 'index.html';
  }, 500);
});

wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 2: Create `owner/index.html`**

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compas Owner — Bosh sahifa</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="../styles.css">
</head>
<body>
<div class="shell">
  <nav class="sidebar" id="wl-sidebar"></nav>
  <div>
    <header class="topbar" id="wl-topbar"></header>
    <main class="page">
      <div class="page-head">
        <h1 data-i18n="owner_dashboard_title"></h1>
        <p data-i18n="owner_dashboard_sub"></p>
      </div>

      <div class="grid cols-2" id="wl-owner-cards"></div>
    </main>
  </div>
</div>

<script src="../mock-data.js"></script>
<script src="../i18n.js"></script>
<script src="../app.js"></script>
<script src="owner-app.js"></script>
<script>
wlRenderOwnerShell('home', 'owner_dashboard_title');

const OWNER_CARDS = [
  { href: 'roles.html', icon: 'lock', title: 'owner_nav_roles', desc: 'owner_card_roles_desc' },
  { href: 'positions.html', icon: 'people', title: 'owner_nav_positions', desc: 'owner_card_positions_desc' },
  { href: 'building.html', icon: 'building', title: 'owner_nav_building', desc: 'owner_card_building_desc' },
  { href: 'settings.html', icon: 'gear', title: 'owner_nav_settings', desc: 'owner_card_settings_desc' },
];
document.getElementById('wl-owner-cards').innerHTML = OWNER_CARDS.map(c => `
  <a class="card" style="text-decoration:none; display:block;" href="${c.href}">
    <div style="display:flex; align-items:center; gap:14px;">
      <div class="badge-ico avatar" style="background:linear-gradient(135deg, var(--primary), #8a5cf6); flex-shrink:0;">${wlIcon(c.icon)}</div>
      <div style="flex:1;">
        <div style="font-size:13.5px; font-weight:800; color:var(--text);">${wlT(c.title)}</div>
        <div class="muted" style="font-size:11.5px; margin-top:3px; line-height:1.4;">${wlT(c.desc)}</div>
      </div>
      <span class="chip slate" style="flex-shrink:0;" data-i18n="owner_coming_soon"></span>
    </div>
  </a>
`).join('');

wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 3: Verify**

Open `owner/login.html` directly in a browser. Confirm: split-screen layout renders, "Compas" + "OWNER" pill show in the top-left brand area, heading/tagline show Owner-specific text, no mood-related UI exists anywhere on the page. Type anything in both fields, click "Kirish" — expect a brief loader flash then navigation to `owner/index.html`. On `owner/index.html`, confirm: sidebar shows "Compas OWNER" brand + 3 sections (ASOSIY/RUXSATLAR/TASHKILOT) with 5 nav items total, "Bosh sahifa" is highlighted active, topbar shows only a language toggle and an exit icon (no avatar/search/bell), and the main area shows 4 clickable cards each with an icon, title, description, and a "Tez orada" chip. Open dev console — no errors on either page.

---

### Task 6: `owner/roles.html`, `owner/positions.html`, `owner/building.html`, `owner/settings.html` (new stub files)

**Files:**
- Create: `owner/roles.html`
- Create: `owner/positions.html`
- Create: `owner/building.html`
- Create: `owner/settings.html`

**Interfaces:**
- Consumes: `wlRenderOwnerShell` (Task 4), `owner_*` i18n keys (Task 2).

- [ ] **Step 1: Create `owner/roles.html`**

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compas Owner — Rollar va ruxsatlar</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="../styles.css">
</head>
<body>
<div class="shell">
  <nav class="sidebar" id="wl-sidebar"></nav>
  <div>
    <header class="topbar" id="wl-topbar"></header>
    <main class="page">
      <div class="page-head">
        <h1 data-i18n="owner_nav_roles"></h1>
        <p data-i18n="owner_roles_sub"></p>
      </div>

      <div class="card" style="text-align:center; padding:56px 24px;">
        <div class="badge-ico avatar" id="wl-stub-icon" style="margin:0 auto 16px; background:linear-gradient(135deg, var(--primary), #8a5cf6);"></div>
        <h3 style="font-size:15px; font-weight:800;" data-i18n="owner_coming_soon_title"></h3>
        <p class="muted" style="font-size:12.5px; margin-top:8px; max-width:420px; margin-left:auto; margin-right:auto; line-height:1.5;" data-i18n="owner_roles_desc"></p>
      </div>
    </main>
  </div>
</div>

<script src="../mock-data.js"></script>
<script src="../i18n.js"></script>
<script src="../app.js"></script>
<script src="owner-app.js"></script>
<script>
wlRenderOwnerShell('roles', 'owner_nav_roles');
document.getElementById('wl-stub-icon').innerHTML = wlIcon('lock');
wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 2: Create `owner/positions.html`**

Same template as Step 1, with these substitutions: `<title>Compas Owner — Lavozimlarga rol biriktirish</title>`, `data-i18n="owner_nav_positions"` (both the `<h1>` and the shell call's `crumbKey`), `data-i18n="owner_positions_sub"`, `data-i18n="owner_positions_desc"`, `wlRenderOwnerShell('positions', 'owner_nav_positions')`, and `wlIcon('people')`:

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compas Owner — Lavozimlarga rol biriktirish</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="../styles.css">
</head>
<body>
<div class="shell">
  <nav class="sidebar" id="wl-sidebar"></nav>
  <div>
    <header class="topbar" id="wl-topbar"></header>
    <main class="page">
      <div class="page-head">
        <h1 data-i18n="owner_nav_positions"></h1>
        <p data-i18n="owner_positions_sub"></p>
      </div>

      <div class="card" style="text-align:center; padding:56px 24px;">
        <div class="badge-ico avatar" id="wl-stub-icon" style="margin:0 auto 16px; background:linear-gradient(135deg, var(--primary), #8a5cf6);"></div>
        <h3 style="font-size:15px; font-weight:800;" data-i18n="owner_coming_soon_title"></h3>
        <p class="muted" style="font-size:12.5px; margin-top:8px; max-width:420px; margin-left:auto; margin-right:auto; line-height:1.5;" data-i18n="owner_positions_desc"></p>
      </div>
    </main>
  </div>
</div>

<script src="../mock-data.js"></script>
<script src="../i18n.js"></script>
<script src="../app.js"></script>
<script src="owner-app.js"></script>
<script>
wlRenderOwnerShell('positions', 'owner_nav_positions');
document.getElementById('wl-stub-icon').innerHTML = wlIcon('people');
wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 3: Create `owner/building.html`**

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compas Owner — Bino konfiguratsiyasi</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="../styles.css">
</head>
<body>
<div class="shell">
  <nav class="sidebar" id="wl-sidebar"></nav>
  <div>
    <header class="topbar" id="wl-topbar"></header>
    <main class="page">
      <div class="page-head">
        <h1 data-i18n="owner_nav_building"></h1>
        <p data-i18n="owner_building_sub"></p>
      </div>

      <div class="card" style="text-align:center; padding:56px 24px;">
        <div class="badge-ico avatar" id="wl-stub-icon" style="margin:0 auto 16px; background:linear-gradient(135deg, var(--primary), #8a5cf6);"></div>
        <h3 style="font-size:15px; font-weight:800;" data-i18n="owner_coming_soon_title"></h3>
        <p class="muted" style="font-size:12.5px; margin-top:8px; max-width:420px; margin-left:auto; margin-right:auto; line-height:1.5;" data-i18n="owner_building_desc"></p>
      </div>
    </main>
  </div>
</div>

<script src="../mock-data.js"></script>
<script src="../i18n.js"></script>
<script src="../app.js"></script>
<script src="owner-app.js"></script>
<script>
wlRenderOwnerShell('building', 'owner_nav_building');
document.getElementById('wl-stub-icon').innerHTML = wlIcon('building');
wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 4: Create `owner/settings.html`**

```html
<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<title>Compas Owner — Tashkilot sozlamalari</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<link rel="stylesheet" href="../styles.css">
</head>
<body>
<div class="shell">
  <nav class="sidebar" id="wl-sidebar"></nav>
  <div>
    <header class="topbar" id="wl-topbar"></header>
    <main class="page">
      <div class="page-head">
        <h1 data-i18n="owner_nav_settings"></h1>
        <p data-i18n="owner_settings_sub"></p>
      </div>

      <div class="card" style="text-align:center; padding:56px 24px;">
        <div class="badge-ico avatar" id="wl-stub-icon" style="margin:0 auto 16px; background:linear-gradient(135deg, var(--primary), #8a5cf6);"></div>
        <h3 style="font-size:15px; font-weight:800;" data-i18n="owner_coming_soon_title"></h3>
        <p class="muted" style="font-size:12.5px; margin-top:8px; max-width:420px; margin-left:auto; margin-right:auto; line-height:1.5;" data-i18n="owner_settings_desc"></p>
      </div>
    </main>
  </div>
</div>

<script src="../mock-data.js"></script>
<script src="../i18n.js"></script>
<script src="../app.js"></script>
<script src="owner-app.js"></script>
<script>
wlRenderOwnerShell('settings', 'owner_nav_settings');
document.getElementById('wl-stub-icon').innerHTML = wlIcon('gear');
wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 5: Verify**

Open `owner/index.html` and click each of the 4 cards in turn. For each: confirm the matching stub page loads, its sidebar highlights the correct nav item as active, the page-head title/subtitle match that module, the centered card shows the right icon and "Bu bo'lim keyingi bosqichda quriladi" message with a module-specific description, and the browser back button (or a sidebar click on another item) navigates correctly. Toggle UZ/RU on one stub page — confirm all text switches and no raw key name (e.g. `owner_roles_desc`) is visible anywhere.

---

### Task 7: `login.html` — add the entry link

**Files:**
- Modify: `login.html:116-118`

**Interfaces:**
- Consumes: `owner_login_link` i18n key (Task 2).

- [ ] **Step 1: Add the link**

In `login.html`, find:

```html
        <button type="submit" class="btn primary wl-login-submit" data-i18n="login_submit"></button>
        <p class="wl-login-hint" data-i18n="login_demo_hint"></p>
      </form>
```

Replace with:

```html
        <button type="submit" class="btn primary wl-login-submit" data-i18n="login_submit"></button>
        <p class="wl-login-hint" data-i18n="login_demo_hint"></p>
        <p class="wl-login-hint" style="margin-top:6px;"><a href="owner/login.html" style="color: var(--text-2); font-weight:700; text-decoration:none;" data-i18n="owner_login_link"></a></p>
      </form>
```

- [ ] **Step 2: Verify**

Open `login.html` in a browser. Confirm a new muted link reading "Compas Owner sifatida kirish" appears below the demo hint, above the form's closing edge. Click it — confirm it navigates to `owner/login.html`. Confirm the existing login form (submit → mood step → `index.html`) still works exactly as before.

---

### Task 8: `index.html` — add the bottom-of-page link

**Files:**
- Modify: `index.html:134-144`

**Interfaces:**
- Consumes: `owner_login_link` i18n key (Task 2).

- [ ] **Step 1: Add the link**

In `index.html`, find:

```html
      <div class="grid cols-2">
        <div class="card">
          <div class="card-head"><h3>Bugungi rejalar</h3><a class="link" data-i18n="view_all" href="calendar.html"></a></div>
          <div id="wl-today-list" style="display:flex; flex-direction:column; gap:10px;"></div>
        </div>
        <div class="card">
          <div class="card-head"><h3 data-i18n="levelup_status_title"></h3><a class="link" data-i18n="view_all" href="level-up.html"></a></div>
          <div id="wl-levelup-status"></div>
        </div>
      </div>
    </main>
```

Replace with:

```html
      <div class="grid cols-2">
        <div class="card">
          <div class="card-head"><h3>Bugungi rejalar</h3><a class="link" data-i18n="view_all" href="calendar.html"></a></div>
          <div id="wl-today-list" style="display:flex; flex-direction:column; gap:10px;"></div>
        </div>
        <div class="card">
          <div class="card-head"><h3 data-i18n="levelup_status_title"></h3><a class="link" data-i18n="view_all" href="level-up.html"></a></div>
          <div id="wl-levelup-status"></div>
        </div>
      </div>

      <div style="text-align:center; margin-top:24px;">
        <a href="owner/login.html" class="muted" style="font-size:11.5px; text-decoration:none;" data-i18n="owner_login_link"></a>
      </div>
    </main>
```

- [ ] **Step 2: Verify**

Open `index.html` in a browser. Scroll to the bottom of the main content — confirm a small centered muted link reading "Compas Owner sifatida kirish" appears below the "Bugungi rejalar"/"Level Up holati" cards, and is not present on any other page (e.g. check `directory.html` — should be unchanged). Click it — confirm it navigates to `owner/login.html`.

---

### Task 9: `plan.md` — add the "Compas Owner" section

**Files:**
- Modify: `plan.md` (append a new `##` section at the end of the file, after the existing "## Ochiq savollar / keyingi bosqich uchun eslatma" section)

- [ ] **Step 1: Append the section**

At the very end of `plan.md`, after its last line (`- Real autentifikatsiya yo'q — \`login.html\` istalgan login/parol bilan kiradi (demo).`), add:

```markdown

## Compas Owner — boshqaruv platformasi (2-platforma)

Compas'ning asosiy platformasi (yuqoridagi barcha sahifalar) — xodimlar uchun kunlik foydalanish ilovasi. **Compas Owner** (`owner/` papkasi) — uni to'liq boshqaradigan alohida admin platforma: sidebar'da qaysi bo'limlar ko'rinishi, RBAC (rollar, har bo'lim uchun ko'rish/qo'shish va ko'rinish doirasi — "faqat o'zi" yoki "barcha hodimlar"), lavozimlarga rol biriktirish, bino konfiguratsiyasi va tashkilot uchun oldindan kerak bo'ladigan boshqa barcha sozlamalar.

Mustaqil sub-loyihalarga bo'lingan:

1. **Skelet va kirish nuqtasi** ✅ — `owner/` papkasi, o'z shell'i (`owner/owner-app.js`), `login.html`/`index.html`dan havola, to'liq sidebar skeleti + "Tez orada" stub sahifalar (`roles.html`, `positions.html`, `building.html`, `settings.html`).
2. RBAC yadrosi — Rollar CRUD, har bo'lim uchun ruxsatlar, Lavozimga Rol biriktirish. *(hali qurilmagan)*
3. 1-platforma bilan integratsiya — `hr-employees.html`dagi lavozim biriktirilganda rol avtomatik ishlashi, sidebar (`WL_NAV`) haqiqatan rolga qarab filtrlanishi. *(hali qurilmagan)*
4. Bino konfiguratsiyasi — qavatlar/xonalar (sig'imi)/kameralar (soni + integratsiya). *(hali qurilmagan)*
5. Boshqa tashkilot sozlamalari — tashkilot profili (`WL_COMPANY`), badge/sertifikat katalogi, jihoz turlari, ariza/voqea turlari, chegirma hamkorlari, Company Hub havolalari, onboarding shabloni, Campus dasturi sozlamalari. *(hali qurilmagan)*

### Fayllar (1-qism)

- `owner/login.html` — mustaqil kirish oynasi (kayfiyat bosqichisiz), demo autentifikatsiya, UZ/RU almashtirgich, "OWNER" yorlig'i bilan.
- `owner/index.html` — dashboard, 4 ta bo'lim kartasi (hozircha barchasi "Tez orada").
- `owner/roles.html`, `owner/positions.html`, `owner/building.html`, `owner/settings.html` — stub sahifalar, keyingi sub-loyihalarda to'ldiriladi.
- `owner/owner-app.js` — `OWNER_NAV` + `wlRenderOwnerShell()` — asosiy platformaning `wlRenderShell()`iga o'xshash, lekin avatar/mood-widget/yangiliklar-bubble'siz (bu admin vositasi, xodim identifikatsiyasi emas).
- Mavjud `../styles.css`, `../mock-data.js`, `../i18n.js`, `../app.js` to'liq qayta ishlatiladi (ikonalar, i18n, modal/tab helperlari, compass-spin loader) — Owner uchun hech narsa takrorlanmagan.

### Havolalar

- `login.html` — "demo hint" ostida "Compas Owner sifatida kirish" havolasi (`owner/login.html`).
- `index.html` — sahifa kontentining eng pastida xuddi shu havola. Boshqa 28 sahifada ataylab ko'rinmaydi.

### Vizual farqlash

Owner platformasi bir xil dizayn tizimidan (`styles.css`) foydalanadi, lekin neytral `.owner-badge` yorlig'i (sidebar brend blokida va login brend panelida) bilan farqlanadi — amber/coral aksent ishlatilmaydi, chunki bu rang loyihada faqat badge/coin gamifikatsiyasi uchun band.
```

- [ ] **Step 2: Verify**

Read through the appended section once more and confirm: no leftover placeholder text, every file/function name mentioned matches what was actually created in Tasks 1-8, and the roadmap numbering (1-5) matches the decomposition already agreed with the user.

---

## Final Check (after all 9 tasks)

- [ ] Starting from `login.html`, click through the full new path once: `login.html` → (owner link) → `owner/login.html` → submit → `owner/index.html` → click each of the 4 cards → back to `owner/index.html` via sidebar "Bosh sahifa". Confirm no broken links, no console errors, no raw i18n key names visible anywhere.
- [ ] Confirm the existing employee flow is completely unaffected: `login.html`'s original form/mood-step still leads to `index.html` as before, and `index.html`'s existing content (identity header, hours, tabs, today's plan, level-up status) is unchanged above the new bottom link.
- [ ] Toggle UZ/RU from within `owner/` (any page) and confirm the language choice is shared with the root platform (e.g. switch to RU inside `owner/`, then open `index.html` directly — it should already be in RU, since `wlSetLang` uses `localStorage`, not a path-scoped value).
