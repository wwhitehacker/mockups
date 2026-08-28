# Compas Owner — Bino Konfiguratsiyasi (4-sub-loyiha) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build `owner/building.html` — a multi-building bino/qavat/xona/kamera configuration tool in Compas Owner, as a 4-step "creative" wizard (Bino → Qavatlar → Xonalar → Kameralar) with a live building-preview and delight animations, per `docs/superpowers/specs/2026-07-20-building-configuration-design.md`.

**Architecture:** New `WL_BUILDINGS` mock data (nested floors→rooms, flat cameras with floor/room FKs), rendered entirely by one self-contained inline `<script>` in `owner/building.html` (no new shared JS file needed — reuses `wlIcon`/`wlT`/`wlToast`/`wlBtnLoading`/`wlConfettiBurst`/`wlOpenModal` etc. from `../app.js`). `rooms.html`/`security-cameras.html` are **not** touched — they keep using the existing flat `WL_FLOORS`/`WL_ROOMS`/`WL_CAMERAS` (deferred integration, matching the RBAC sub-project's pattern).

**Tech Stack:** Vanilla JS, `styles.css` design tokens, existing `.wl-building`/`.wl-floor`/`.badge-tile`/`.segmented`/`.wl-perm-check`/`.tabs` component classes.

## Global Constraints

- No backend, no build step, no automated test runner — every "verify" step means opening the file in a browser and checking the described behavior.
- Not a git repository — no `git add`/`git commit` steps.
- New UI strings go in `i18n.js` with both `uz` and `ru` values. Toast messages stay plain Uzbek text (not run through `wlT()`), matching the rest of the codebase's established convention.
- Brand names (Hikvision/Dahua/Axis/Uniview) are free text, not translated (matches the project's i18n boundary for proper nouns / free-text mock content).
- Reuse existing classes: `.card`, `.chip`, `.field`, `.wl-building`/`.wl-building-roof`/`.wl-floor`/`.wl-floor-name`, `.badge-tile`/`.badge-ico`, `.segmented` (+ `.warn`/`.danger` modifiers), `.wl-perm-check`, `.tabs`/`.tab-btn`, `.icon-btn`. Do not duplicate what already exists.

---

### Task 1: `mock-data.js` — `WL_FLOOR_AMENITIES` + `WL_BUILDINGS`

**Files:**
- Modify: `mock-data.js` (append after `WL_ROLES`, at the end of the file)

**Interfaces:**
- Produces: `WL_FLOOR_AMENITIES` (array of amenity keys), `WL_BUILDINGS` (array of `{id, name, address, floors: [{id, name, bathroomCount, amenities: [...], rooms: [{id, name, cap, status}]}], cameras: [{id, name, floorId, roomId, manufacturer, address, status}]}`) — consumed by Task 4.

- [ ] **Step 1: Append the data**

At the very end of `mock-data.js`, after the `WL_ROLES` array's closing `];`, add:

```js

/* ============================================================
   Compas Owner — Building configuration (owner/building.html)
   A company can have multiple buildings; each building has floors,
   each floor has rooms + amenities, cameras are flat per-building with
   floorId/roomId FKs (roomId null = common area). Independent from
   WL_FLOORS/WL_ROOMS/WL_CAMERAS (used by rooms.html/security-cameras.html)
   — wiring those together is a later sub-project.
   ============================================================ */
const WL_FLOOR_AMENITIES = ['ablution', 'coffee', 'water', 'fridge'];

const WL_BUILDINGS = [
  {
    id: 'bld-1', name: 'Toshkent bosh ofisi', address: "Amir Temur ko'chasi, 1",
    floors: [
      { id: 'bfl-1', name: 'Yer osti qavati', bathroomCount: 2, amenities: ['coffee'], rooms: [
        { id: 'brm-1', name: 'Golden Gate', cap: 8, status: 'active' },
        { id: 'brm-2', name: 'Hollywood', cap: 4, status: 'active' },
      ]},
      { id: 'bfl-2', name: '1-qavat', bathroomCount: 3, amenities: ['ablution', 'coffee', 'water'], rooms: [
        { id: 'brm-3', name: 'Manhattan', cap: 12, status: 'active' },
        { id: 'brm-4', name: 'Brooklyn', cap: 6, status: 'inactive' },
      ]},
      { id: 'bfl-3', name: '2-qavat', bathroomCount: 2, amenities: ['water', 'fridge'], rooms: [
        { id: 'brm-5', name: 'Shibuya', cap: 4, status: 'active' },
      ]},
    ],
    cameras: [
      { id: 'bcam-1', name: 'Kirish eshigi', floorId: 'bfl-1', roomId: null, manufacturer: 'Hikvision', address: '192.168.1.10', status: 'online' },
      { id: 'bcam-2', name: 'Manhattan xonasi', floorId: 'bfl-2', roomId: 'brm-3', manufacturer: 'Dahua', address: '192.168.1.11', status: 'online' },
    ],
  },
];
```

- [ ] **Step 2: Verify**

Open any page (e.g. `owner/index.html`) in a browser, dev console, run `WL_BUILDINGS[0].floors.length` — expect `3`. Run `WL_BUILDINGS[0].cameras[1].roomId` — expect `'brm-3'`. No console errors.

---

### Task 2: `i18n.js` — building-wizard keys

**Files:**
- Modify: `i18n.js` (insert after `owner_position_no_roles`, the last key added in the RBAC round)

**Interfaces:**
- Produces all `owner_building_*`/`owner_step_*`/`owner_floor_*`/`owner_room_*`/`owner_camera_*`/`owner_wizard_*`/`owner_stat_*`/`owner_amenity_*` keys consumed by Task 4.

- [ ] **Step 1: Insert the keys**

In `i18n.js`, find:

```js
  owner_position_no_roles: { uz: 'Rol biriktirilmagan', ru: 'Роли не назначены' },
```

Insert directly after it:

```js
  owner_buildings_list_title: { uz: 'Binolar', ru: 'Здания' },
  owner_building_add: { uz: "Yangi bino qo'shish", ru: 'Добавить здание' },
  owner_building_field_name: { uz: 'Bino nomi', ru: 'Название здания' },
  owner_building_field_address: { uz: 'Manzil', ru: 'Адрес' },
  owner_step_building_title: { uz: 'Bino haqida', ru: 'О здании' },
  owner_step_floors_title: { uz: 'Qavatlar', ru: 'Этажи' },
  owner_step_rooms_title: { uz: 'Xonalar', ru: 'Переговорные' },
  owner_step_cameras_title: { uz: 'Kameralar', ru: 'Камеры' },
  owner_floor_field_name: { uz: 'Qavat nomi', ru: 'Название этажа' },
  owner_floor_field_bathrooms: { uz: 'Hojatxonalar soni', ru: 'Количество санузлов' },
  owner_floor_field_amenities: { uz: 'Qulayliklar', ru: 'Удобства' },
  owner_floor_add: { uz: "Qavat qo'shish", ru: 'Добавить этаж' },
  owner_amenity_ablution: { uz: 'Taxoratxona', ru: 'Комната для омовения' },
  owner_amenity_coffee: { uz: 'Kofe-mashina', ru: 'Кофемашина' },
  owner_amenity_water: { uz: 'Suv mashinasi', ru: 'Кулер с водой' },
  owner_amenity_fridge: { uz: 'Muzlatgich', ru: 'Холодильник' },
  owner_building_preview: { uz: "Bino ko'rinishi", ru: 'Вид здания' },
  owner_room_field_name: { uz: 'Xona nomi', ru: 'Название переговорной' },
  owner_room_field_capacity: { uz: "Sig'imi", ru: 'Вместимость' },
  owner_room_status_active: { uz: 'Faol', ru: 'Активна' },
  owner_room_status_inactive: { uz: 'Faol emas', ru: 'Не активна' },
  owner_room_add: { uz: "Xona qo'shish", ru: 'Добавить переговорную' },
  owner_camera_common_area: { uz: 'Umumiy zona', ru: 'Общая зона' },
  owner_camera_field_name: { uz: 'Kamera nomi', ru: 'Название камеры' },
  owner_camera_field_manufacturer: { uz: 'Ishlab chiqaruvchi', ru: 'Производитель' },
  owner_camera_field_address: { uz: 'IP/stream manzili', ru: 'IP-адрес/ссылка потока' },
  owner_camera_manufacturer_other: { uz: 'Boshqa', ru: 'Другой' },
  owner_camera_connect: { uz: 'Ulash', ru: 'Подключить' },
  owner_wizard_prev: { uz: 'Orqaga', ru: 'Назад' },
  owner_wizard_next: { uz: 'Keyingi', ru: 'Далее' },
  owner_wizard_finish: { uz: 'Yakunlash', ru: 'Завершить' },
  owner_wizard_done_title: { uz: 'Bino konfiguratsiyasi tayyor!', ru: 'Настройка здания завершена!' },
  owner_wizard_done_sub: { uz: 'Endi bu bino Compas platformasida ishlatilishi mumkin.', ru: 'Теперь это здание можно использовать в платформе Compas.' },
  owner_wizard_back_to_list: { uz: "Binolar ro'yxatiga qaytish", ru: 'Вернуться к списку зданий' },
  owner_stat_floors: { uz: '{n} qavat', ru: '{n} этажей' },
  owner_stat_rooms: { uz: '{n} xona', ru: '{n} переговорных' },
  owner_stat_cameras: { uz: '{n} kamera', ru: '{n} камер' },
```

- [ ] **Step 2: Verify**

Open any page in a browser, dev console, run `wlT('owner_wizard_finish')` — expect `"Yakunlash"`. Run `wlT('owner_stat_rooms').replace('{n}', 5)` — expect `"5 xona"`.

---

### Task 3: `styles.css` — wizard progress bar, stepper, floor-grow animation

**Files:**
- Modify: `styles.css` (append after the `.wl-perm-check` rules added in the RBAC round)

**Interfaces:**
- Produces: `.wl-wizard-progress`/`.seg`, `.wl-stepper`, `.wl-floor-grow-anim` — consumed by Task 4.

- [ ] **Step 1: Add the rules**

In `styles.css`, find:

```css
.wl-perm-check { display:flex; align-items:center; gap:5px; font-size:11.5px; color:var(--text-2); cursor:pointer; white-space:nowrap; }
.wl-perm-check input { cursor:pointer; }
```

Insert directly after it:

```css
/* Building configuration wizard (owner/building.html) */
.wl-wizard-progress { display:flex; gap:6px; margin-bottom:20px; }
.wl-wizard-progress .seg { flex:1; height:4px; border-radius:2px; background:var(--slate-100); transition: background .2s ease; }
.wl-wizard-progress .seg.done { background:var(--primary); }

.wl-stepper { display:flex; align-items:center; gap:14px; }
.wl-stepper button { width:30px; height:30px; border-radius:50%; border:1px solid var(--border); background:var(--surface-2); font-weight:800; font-size:15px; cursor:pointer; display:grid; place-items:center; color:var(--text-2); }
.wl-stepper button:hover { border-color:var(--primary-100); background:var(--primary-50); color:var(--primary-700); }
.wl-stepper .val { font-size:17px; font-weight:800; min-width:22px; text-align:center; }

@keyframes wl-floor-grow { from { opacity:0; transform: scaleY(.7); } to { opacity:1; transform: scaleY(1); } }
.wl-floor-grow-anim { animation: wl-floor-grow .32s ease-out; transform-origin: top; }
```

- [ ] **Step 2: Verify**

No visible effect yet (no HTML uses these classes until Task 4). Confirm the file still opens without errors by loading any existing page.

---

### Task 4: `owner/building.html` — the wizard (full rewrite)

**Files:**
- Modify: `owner/building.html` (currently the scaffold's stub page — replaced entirely)

**Interfaces:**
- Consumes: `WL_BUILDINGS`/`WL_FLOOR_AMENITIES` (Task 1), i18n keys (Task 2), CSS (Task 3), `wlRenderOwnerShell`/`wlInitModals` (existing, `owner-app.js`), `wlIcon`/`wlT`/`wlApplyI18n`/`wlToast`/`wlBtnLoading`/`wlConfettiBurst` (existing, `../app.js`).

- [ ] **Step 1: Replace the whole file**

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

      <div id="wl-bld-landing">
        <div class="card">
          <div class="card-head">
            <h3 data-i18n="owner_buildings_list_title"></h3>
            <button class="btn sm primary" id="wl-bld-add" data-i18n="owner_building_add"></button>
          </div>
          <div class="grid cols-2" id="wl-bld-list"></div>
        </div>
      </div>

      <div id="wl-bld-wizard" style="display:none;">
        <div class="wl-wizard-progress" id="wl-wizard-progress"></div>

        <div class="card">
          <div id="wl-step-1" class="wl-wizard-step">
            <h3 style="margin-bottom:14px;" data-i18n="owner_step_building_title"></h3>
            <div class="field"><label data-i18n="owner_building_field_name"></label><input id="wl-bld-name" placeholder="Masalan: Toshkent bosh ofisi"></div>
            <div class="field"><label data-i18n="owner_building_field_address"></label><input id="wl-bld-address" placeholder="Manzil"></div>
          </div>

          <div id="wl-step-2" class="wl-wizard-step" style="display:none;">
            <div class="grid cols-2" style="align-items:start; gap:24px;">
              <div>
                <h3 style="margin-bottom:14px;" data-i18n="owner_step_floors_title"></h3>
                <div class="field"><label data-i18n="owner_floor_field_name"></label><input id="wl-floor-name" placeholder="Masalan: 5-qavat"></div>
                <div class="field">
                  <label data-i18n="owner_floor_field_bathrooms"></label>
                  <div class="wl-stepper">
                    <button type="button" id="wl-floor-bath-minus">−</button>
                    <span class="val" id="wl-floor-bath-val">1</span>
                    <button type="button" id="wl-floor-bath-plus">+</button>
                  </div>
                </div>
                <div class="field">
                  <label data-i18n="owner_floor_field_amenities"></label>
                  <div id="wl-floor-amenities" style="display:flex; flex-wrap:wrap; gap:12px;"></div>
                </div>
                <button class="btn primary" id="wl-floor-add" style="margin-top:6px;" data-i18n="owner_floor_add"></button>
                <div id="wl-floor-list" style="margin-top:18px; display:flex; flex-direction:column; gap:8px;"></div>
              </div>
              <div>
                <div class="label" style="margin-bottom:8px;" data-i18n="owner_building_preview"></div>
                <div class="wl-building" id="wl-bld-preview" style="max-width:280px;">
                  <div class="wl-building-roof"></div>
                  <div id="wl-bld-preview-floors"></div>
                </div>
              </div>
            </div>
          </div>

          <div id="wl-step-3" class="wl-wizard-step" style="display:none;">
            <h3 style="margin-bottom:14px;" data-i18n="owner_step_rooms_title"></h3>
            <div class="tabs" id="wl-room-floor-tabs"></div>
            <div id="wl-room-floor-panels"></div>
          </div>

          <div id="wl-step-4" class="wl-wizard-step" style="display:none;">
            <h3 style="margin-bottom:14px;" data-i18n="owner_step_cameras_title"></h3>
            <div class="tabs" id="wl-cam-floor-tabs"></div>
            <div id="wl-cam-floor-panels"></div>
          </div>

          <div id="wl-step-done" class="wl-wizard-step" style="display:none; text-align:center; padding:40px 20px;">
            <div class="badge-ico avatar" id="wl-done-icon" style="margin:0 auto 16px; background:linear-gradient(135deg, var(--primary), #8a5cf6);"></div>
            <h3 style="font-size:16px; font-weight:800;" data-i18n="owner_wizard_done_title"></h3>
            <p class="muted" style="margin-top:8px;" data-i18n="owner_wizard_done_sub"></p>
            <button class="btn primary" id="wl-wizard-finish" style="margin-top:18px;" data-i18n="owner_wizard_back_to_list"></button>
          </div>

          <div id="wl-wizard-nav" style="margin-top:20px; padding-top:16px; border-top:1px solid var(--border); display:flex; justify-content:space-between;">
            <button class="btn" id="wl-wizard-prev" data-i18n="owner_wizard_prev"></button>
            <button class="btn primary" id="wl-wizard-next"></button>
          </div>
        </div>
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
document.getElementById('wl-done-icon').innerHTML = wlIcon('check');

/* --- Landing: buildings list --- */
function renderBuildingsList() {
  document.getElementById('wl-bld-list').innerHTML = WL_BUILDINGS.map(b => {
    const roomCount = b.floors.reduce((s, f) => s + f.rooms.length, 0);
    return `
    <div class="card" style="cursor:pointer;" onclick="wlOpenBuildingWizard('${b.id}')">
      <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:10px;">
        <div>
          <div style="font-size:14px; font-weight:800;">${b.name || '—'}</div>
          <p class="muted" style="font-size:12px; margin-top:4px;">${b.address || ''}</p>
        </div>
        <button class="icon-btn" style="flex-shrink:0;" title="${wlT('action_delete')}" onclick="event.stopPropagation(); wlDeleteBuilding('${b.id}')">${wlIcon('minus')}</button>
      </div>
      <div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
        <span class="chip slate">${wlT('owner_stat_floors').replace('{n}', b.floors.length)}</span>
        <span class="chip slate">${wlT('owner_stat_rooms').replace('{n}', roomCount)}</span>
        <span class="chip slate">${wlT('owner_stat_cameras').replace('{n}', b.cameras.length)}</span>
      </div>
    </div>`;
  }).join('') || `<p class="muted" style="font-size:12.5px;">—</p>`;
}
function wlDeleteBuilding(id) {
  const idx = WL_BUILDINGS.findIndex(b => b.id === id);
  if (idx > -1) WL_BUILDINGS.splice(idx, 1);
  renderBuildingsList();
  wlToast("Bino o'chirildi.");
}
renderBuildingsList();
document.getElementById('wl-bld-add').onclick = () => wlOpenBuildingWizard(null);

/* --- Wizard state + navigation --- */
let wlWizardBuilding = null;
let wlWizardStep = 1;
let wlWizardIsNew = false;
let wlActiveFloorTabRooms = null;
let wlActiveFloorTabCams = null;

function wlOpenBuildingWizard(buildingId) {
  let building;
  if (buildingId) {
    building = WL_BUILDINGS.find(b => b.id === buildingId);
    wlWizardIsNew = false;
  } else {
    building = { id: 'bld-' + Date.now(), name: '', address: '', floors: [], cameras: [] };
    WL_BUILDINGS.push(building);
    wlWizardIsNew = true;
  }
  wlWizardBuilding = building;
  wlActiveFloorTabRooms = null;
  wlActiveFloorTabCams = null;
  document.getElementById('wl-bld-name').value = building.name;
  document.getElementById('wl-bld-address').value = building.address;
  document.getElementById('wl-bld-landing').style.display = 'none';
  document.getElementById('wl-bld-wizard').style.display = 'block';
  goToStep(1);
}

function goToStep(n) {
  wlWizardStep = n;
  ['1', '2', '3', '4', 'done'].forEach(s => {
    document.getElementById('wl-step-' + s).style.display = (String(n) === s) ? 'block' : 'none';
  });
  const nav = document.getElementById('wl-wizard-nav');
  nav.style.display = (n === 'done') ? 'none' : 'flex';
  if (n !== 'done') {
    document.getElementById('wl-wizard-prev').style.visibility = (n === 1) ? 'hidden' : 'visible';
    document.getElementById('wl-wizard-next').textContent = (n === 4) ? wlT('owner_wizard_finish') : wlT('owner_wizard_next');
  }
  const numStep = (n === 'done') ? 4 : n;
  const progress = document.getElementById('wl-wizard-progress');
  progress.innerHTML = [1, 2, 3, 4].map(i => `<div class="seg ${i <= numStep ? 'done' : ''}" data-step="${i}" style="${!wlWizardIsNew ? 'cursor:pointer;' : ''}"></div>`).join('');
  if (!wlWizardIsNew) {
    progress.querySelectorAll('.seg').forEach(seg => { seg.onclick = () => goToStep(Number(seg.dataset.step)); });
  }

  if (n === 2) { renderFloorAmenityChecklist(); renderFloorList(); renderBuildingPreview(); }
  if (n === 3) { renderRoomFloorTabs(); }
  if (n === 4) { renderCamFloorTabs(); }
}

document.getElementById('wl-wizard-prev').onclick = () => { if (wlWizardStep > 1) goToStep(wlWizardStep - 1); };
document.getElementById('wl-wizard-next').onclick = () => {
  if (wlWizardStep === 1) {
    const name = document.getElementById('wl-bld-name').value.trim();
    if (!name) { wlToast("Bino nomini kiriting."); return; }
    wlWizardBuilding.name = name;
    wlWizardBuilding.address = document.getElementById('wl-bld-address').value.trim();
    renderBuildingsList();
    goToStep(2);
  } else if (wlWizardStep === 2) {
    if (!wlWizardBuilding.floors.length) { wlToast("Kamida bitta qavat qo'shing."); return; }
    goToStep(3);
  } else if (wlWizardStep === 3) {
    goToStep(4);
  } else if (wlWizardStep === 4) {
    goToStep('done');
    wlConfettiBurst(document.getElementById('wl-done-icon'));
  }
};
document.getElementById('wl-wizard-finish').onclick = () => {
  document.getElementById('wl-bld-wizard').style.display = 'none';
  document.getElementById('wl-bld-landing').style.display = 'block';
  renderBuildingsList();
};

/* --- Step 2: floors + live preview --- */
let wlFloorBathCount = 1;
document.getElementById('wl-floor-bath-minus').onclick = () => { wlFloorBathCount = Math.max(0, wlFloorBathCount - 1); document.getElementById('wl-floor-bath-val').textContent = wlFloorBathCount; };
document.getElementById('wl-floor-bath-plus').onclick = () => { wlFloorBathCount = Math.min(10, wlFloorBathCount + 1); document.getElementById('wl-floor-bath-val').textContent = wlFloorBathCount; };

function renderFloorAmenityChecklist() {
  document.getElementById('wl-floor-amenities').innerHTML = WL_FLOOR_AMENITIES.map(a => `
    <label class="wl-perm-check"><input type="checkbox" value="${a}"> ${wlT('owner_amenity_' + a)}</label>
  `).join('');
}

document.getElementById('wl-floor-add').onclick = () => {
  const name = document.getElementById('wl-floor-name').value.trim();
  if (!name) { wlToast("Qavat nomini kiriting."); return; }
  const amenities = [...document.querySelectorAll('#wl-floor-amenities input:checked')].map(cb => cb.value);
  wlWizardBuilding.floors.push({ id: 'fl-' + Date.now(), name, bathroomCount: wlFloorBathCount, amenities, rooms: [] });
  document.getElementById('wl-floor-name').value = '';
  wlFloorBathCount = 1;
  document.getElementById('wl-floor-bath-val').textContent = '1';
  renderFloorAmenityChecklist();
  renderFloorList();
  renderBuildingPreview();
  renderBuildingsList();
  wlToast("Qavat qo'shildi.");
};

function renderFloorList() {
  document.getElementById('wl-floor-list').innerHTML = wlWizardBuilding.floors.map(fl => `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 12px; background:var(--surface-2); border-radius:var(--radius-sm);">
      <div>
        <div style="font-size:12.5px; font-weight:700;">${fl.name}</div>
        <div class="muted" style="font-size:10.5px; margin-top:2px;">${fl.bathroomCount} hojatxona${fl.amenities.length ? ' · ' + fl.amenities.map(a => wlT('owner_amenity_' + a)).join(', ') : ''}</div>
      </div>
      <button class="icon-btn" title="${wlT('action_delete')}" onclick="wlDeleteFloor('${fl.id}')">${wlIcon('minus')}</button>
    </div>
  `).join('') || `<p class="muted" style="font-size:12px;">—</p>`;
}

function wlDeleteFloor(id) {
  wlWizardBuilding.floors = wlWizardBuilding.floors.filter(f => f.id !== id);
  wlWizardBuilding.cameras = wlWizardBuilding.cameras.filter(c => c.floorId !== id);
  renderFloorList();
  renderBuildingPreview();
  renderBuildingsList();
  wlToast("Qavat o'chirildi.");
}

function renderBuildingPreview() {
  const floors = [...wlWizardBuilding.floors].reverse();
  document.getElementById('wl-bld-preview-floors').innerHTML = floors.map((fl, i) => `
    <div class="wl-floor ${i === 0 ? 'wl-floor-grow-anim' : ''}" style="padding:10px 14px;">
      <div class="wl-floor-name" style="font-size:12px;">${fl.name}</div>
    </div>
  `).join('') || `<div class="wl-floor"><p class="muted" style="font-size:11px;">—</p></div>`;
}

/* --- Step 3: rooms --- */
function renderRoomFloorTabs() {
  const floors = wlWizardBuilding.floors;
  if (!wlActiveFloorTabRooms || !floors.find(f => f.id === wlActiveFloorTabRooms)) {
    wlActiveFloorTabRooms = floors[0] ? floors[0].id : null;
  }
  document.getElementById('wl-room-floor-tabs').innerHTML = floors.map(fl => `
    <button class="tab-btn ${fl.id === wlActiveFloorTabRooms ? 'active' : ''}" data-floor="${fl.id}">${fl.name}</button>
  `).join('');
  document.querySelectorAll('#wl-room-floor-tabs .tab-btn').forEach(b => {
    b.onclick = () => { wlActiveFloorTabRooms = b.dataset.floor; renderRoomFloorTabs(); };
  });
  renderRoomPanel();
}

function renderRoomPanel() {
  const floor = wlWizardBuilding.floors.find(f => f.id === wlActiveFloorTabRooms);
  const panel = document.getElementById('wl-room-floor-panels');
  if (!floor) { panel.innerHTML = ''; return; }
  panel.innerHTML = `
    <div class="field"><label data-i18n="owner_room_field_name"></label><input id="wl-room-name" placeholder="Masalan: Manhattan"></div>
    <div class="field">
      <label data-i18n="owner_room_field_capacity"></label>
      <div class="wl-stepper"><button type="button" id="wl-room-cap-minus">−</button><span class="val" id="wl-room-cap-val">4</span><button type="button" id="wl-room-cap-plus">+</button></div>
    </div>
    <button class="btn primary" id="wl-room-add" data-i18n="owner_room_add"></button>
    <div id="wl-room-list" style="margin-top:16px; display:flex; flex-direction:column; gap:8px;"></div>
  `;
  wlApplyI18n();
  let cap = 4;
  document.getElementById('wl-room-cap-minus').onclick = () => { cap = Math.max(1, cap - 1); document.getElementById('wl-room-cap-val').textContent = cap; };
  document.getElementById('wl-room-cap-plus').onclick = () => { cap = Math.min(50, cap + 1); document.getElementById('wl-room-cap-val').textContent = cap; };
  document.getElementById('wl-room-add').onclick = () => {
    const name = document.getElementById('wl-room-name').value.trim();
    if (!name) { wlToast("Xona nomini kiriting."); return; }
    floor.rooms.push({ id: 'rm-' + Date.now(), name, cap, status: 'active' });
    document.getElementById('wl-room-name').value = '';
    cap = 4;
    document.getElementById('wl-room-cap-val').textContent = '4';
    renderRoomListFor(floor);
    renderBuildingsList();
    wlToast("Xona qo'shildi.");
  };
  renderRoomListFor(floor);
}

function renderRoomListFor(floor) {
  document.getElementById('wl-room-list').innerHTML = floor.rooms.map(r => `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 12px; background:var(--surface-2); border-radius:var(--radius-sm); flex-wrap:wrap;">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:12.5px; font-weight:700;">${r.name}</span>
        <span class="muted" style="font-size:11px;">${r.cap} kishi</span>
      </div>
      <div style="display:flex; align-items:center; gap:8px;">
        <div class="segmented">
          <button class="${r.status === 'active' ? 'active' : ''}" onclick="wlSetRoomStatus('${floor.id}','${r.id}','active')">${wlT('owner_room_status_active')}</button>
          <button class="danger ${r.status === 'inactive' ? 'active' : ''}" onclick="wlSetRoomStatus('${floor.id}','${r.id}','inactive')">${wlT('owner_room_status_inactive')}</button>
        </div>
        <button class="icon-btn" title="${wlT('action_delete')}" onclick="wlDeleteRoom('${floor.id}','${r.id}')">${wlIcon('minus')}</button>
      </div>
    </div>
  `).join('') || `<p class="muted" style="font-size:12px;">—</p>`;
}

function wlSetRoomStatus(floorId, roomId, status) {
  const floor = wlWizardBuilding.floors.find(f => f.id === floorId);
  const room = floor.rooms.find(r => r.id === roomId);
  room.status = status;
  renderRoomListFor(floor);
}
function wlDeleteRoom(floorId, roomId) {
  const floor = wlWizardBuilding.floors.find(f => f.id === floorId);
  floor.rooms = floor.rooms.filter(r => r.id !== roomId);
  wlWizardBuilding.cameras = wlWizardBuilding.cameras.filter(c => c.roomId !== roomId);
  renderRoomListFor(floor);
  renderBuildingsList();
  wlToast("Xona o'chirildi.");
}

/* --- Step 4: cameras --- */
function renderCamFloorTabs() {
  const floors = wlWizardBuilding.floors;
  if (!wlActiveFloorTabCams || !floors.find(f => f.id === wlActiveFloorTabCams)) {
    wlActiveFloorTabCams = floors[0] ? floors[0].id : null;
  }
  document.getElementById('wl-cam-floor-tabs').innerHTML = floors.map(fl => `
    <button class="tab-btn ${fl.id === wlActiveFloorTabCams ? 'active' : ''}" data-floor="${fl.id}">${fl.name}</button>
  `).join('');
  document.querySelectorAll('#wl-cam-floor-tabs .tab-btn').forEach(b => {
    b.onclick = () => { wlActiveFloorTabCams = b.dataset.floor; renderCamFloorTabs(); };
  });
  renderCamPanel();
}

function renderCamPanel() {
  const floor = wlWizardBuilding.floors.find(f => f.id === wlActiveFloorTabCams);
  const panel = document.getElementById('wl-cam-floor-panels');
  if (!floor) { panel.innerHTML = ''; return; }
  const tiles = [{ id: null, name: wlT('owner_camera_common_area') }, ...floor.rooms];
  panel.innerHTML = `<div class="grid cols-4" id="wl-cam-tiles" style="margin-bottom:18px;"></div><div id="wl-cam-form"></div>`;
  document.getElementById('wl-cam-tiles').innerHTML = tiles.map(t => {
    const tileKey = t.id || 'common';
    const existing = wlWizardBuilding.cameras.filter(c => c.floorId === floor.id && c.roomId === t.id);
    return `
    <div class="badge-tile" id="wl-cam-tile-${tileKey}" onclick="wlSelectCamTile('${floor.id}','${t.id || ''}')">
      <div class="badge-ico avatar" style="background:linear-gradient(135deg, var(--primary), #8a5cf6);">${wlIcon('camera')}</div>
      <div class="bname">${t.name}</div>
      <div class="bcount">${existing.length ? existing.length + ' kamera' : '—'}</div>
    </div>`;
  }).join('');
}

function wlSelectCamTile(floorId, roomId) {
  const rid = roomId || null;
  document.getElementById('wl-cam-form').innerHTML = `
    <div class="card" style="background:var(--surface-2);">
      <div class="field"><label data-i18n="owner_camera_field_name"></label><input id="wl-cam-name" placeholder="Masalan: Kirish eshigi"></div>
      <div class="grid cols-2">
        <div class="field"><label data-i18n="owner_camera_field_manufacturer"></label>
          <select id="wl-cam-manufacturer">
            <option>Hikvision</option><option>Dahua</option><option>Axis</option><option>Uniview</option><option value="other" data-i18n="owner_camera_manufacturer_other"></option>
          </select>
        </div>
        <div class="field"><label data-i18n="owner_camera_field_address"></label><input id="wl-cam-address" placeholder="192.168.1.50"></div>
      </div>
      <button class="btn primary" id="wl-cam-connect" data-i18n="owner_camera_connect"></button>
    </div>
  `;
  wlApplyI18n();
  document.getElementById('wl-cam-connect').onclick = (e) => {
    const name = document.getElementById('wl-cam-name').value.trim();
    if (!name) { wlToast("Kamera nomini kiriting."); return; }
    const manufacturer = document.getElementById('wl-cam-manufacturer').value;
    const address = document.getElementById('wl-cam-address').value.trim();
    wlBtnLoading(e.currentTarget, () => {
      wlWizardBuilding.cameras.push({ id: 'cam-' + Date.now(), name, floorId, roomId: rid, manufacturer, address, status: 'online' });
      wlToast("Kamera ulandi va ishlay boshladi.");
      const tileEl = document.getElementById('wl-cam-tile-' + (rid || 'common'));
      if (tileEl) wlConfettiBurst(tileEl);
      renderCamPanel();
      renderBuildingsList();
    }, 600);
  };
}

wlApplyI18n();
</script>
</body>
</html>
```

- [ ] **Step 2: Verify — landing + create flow**

Open `owner/building.html` in a browser. Confirm the "Binolar" card shows one seed building ("Toshkent bosh ofisi") with "3 qavat · 5 xona · 2 kamera" chips. Click "Yangi bino qo'shish" — expect the wizard to open at step 1 with empty fields, progress bar showing 1/4 filled, "Orqaga" hidden. Click "Keyingi" without typing a name — expect a toast asking for the name. Type a name, click "Keyingi" — expect step 2 (Qavatlar) with an empty building preview on the right.

- [ ] **Step 3: Verify — floors + live preview**

On step 2, type a floor name, adjust the hojatxona stepper, check 2 amenity boxes, click "Qavat qo'shish". Expect: the floor appears in the list below (with bathroom count + amenity names), and a new band animates into the building preview on the right. Add a second floor — expect the preview to now show 2 bands, newest on top. Click "Keyingi" — expect step 3 (Xonalar) with floor tabs matching the floors you added.

- [ ] **Step 4: Verify — rooms**

On step 3, with a floor tab selected, add a room (name + capacity stepper), confirm it appears in the list with a "Faol"/"Faol emas" segmented toggle and a delete button. Click "Faol emas" — expect the button to highlight in rose/red. Switch to a different floor tab — expect the room list to update to that floor's (empty) rooms. Click "Keyingi" — expect step 4 (Kameralar).

- [ ] **Step 5: Verify — cameras**

On step 4, with a floor tab selected, confirm tiles appear: "Umumiy zona" + one tile per room on that floor. Click a room tile — expect an inline form (name, manufacturer select, address) to appear below the tiles. Fill it in, click "Ulash" — expect a brief spinner (via `wlBtnLoading`), then a toast, a small confetti burst from the tile, and the tile's count updating to "1 kamera". Click "Keyingi" (now labeled "Yakunlash") — expect the celebration screen with confetti, then click "Binolar ro'yxatiga qaytish" — expect to land back on the landing list, now showing the new building with correct floor/room/camera counts.

- [ ] **Step 6: Verify — edit flow (free step navigation)**

From the landing list, click the seed building ("Toshkent bosh ofisi") — expect the wizard to open pre-filled with its existing name/address/floors/rooms/cameras. Confirm the progress-bar segments are now clickable — click segment 4 directly (skipping 2 and 3) — expect it to jump straight to the Kameralar step showing the seed cameras already placed on their tiles. Confirm no confetti/toast fires just from viewing (only from actual actions like connecting a new camera).

- [ ] **Step 7: Verify — language toggle**

Switch to Russian from the topbar. Reload `owner/building.html`. Confirm step titles, field labels, button text ("Далее", "Назад", room status labels, amenity names) are all in Russian, and no raw i18n key names are visible anywhere across all 4 steps. Switch back to Uzbek.

---

### Task 5: `owner/index.html` — mark the Building card as ready

**Files:**
- Modify: `owner/index.html`

**Interfaces:**
- None new — this only flips a flag already read by existing code.

- [ ] **Step 1: Update the flag**

In `owner/index.html`, find:

```js
  { href: 'building.html', icon: 'building', title: 'owner_nav_building', desc: 'owner_card_building_desc', ready: false },
```

Replace with:

```js
  { href: 'building.html', icon: 'building', title: 'owner_nav_building', desc: 'owner_card_building_desc', ready: true },
```

- [ ] **Step 2: Verify**

Open `owner/index.html`. Confirm the "Bino konfiguratsiyasi" card no longer shows the "Tez orada" chip, while "Tashkilot sozlamalari" still does.

---

### Task 6: `plan.md` — document the building configurator

**Files:**
- Modify: `plan.md` (the Compas Owner roadmap list, and append a new subsection)

- [ ] **Step 1: Update the roadmap item**

Find:

```
4. Bino konfiguratsiyasi — qavatlar/xonalar (sig'imi)/kameralar (soni + integratsiya). *(hali qurilmagan)*
```

Replace with:

```
4. **Bino konfiguratsiyasi** ✅ — `owner/building.html`, ko'p-bino, 4-bosqichli wizard. Batafsili pastda.
```

- [ ] **Step 2: Append a subsection**

After the existing "Bo'limlar ko'rinishi va Rollar/Lavozimlar" subsection (right before "## Ochiq savollar" if that heading follows, otherwise at the end of the Compas Owner section), add:

```markdown

### Bino konfiguratsiyasi (`owner/building.html`)

Ko'p-bino qo'llab-quvvatlanadi (kompaniya bir nechta filialga ega bo'lishi mumkin). Landing — "Binolar" kartalar ro'yxati + "Yangi bino qo'shish". Yangi bino 4-bosqichli **majburiy ketma-ket** wizard orqali quriladi (Bino → Qavatlar → Xonalar → Kameralar); mavjud binoga bosilsa xuddi shu wizard ochiladi, lekin progress-bar segmentlari **erkin bosiladigan** (tahrirlash uchun istalgan bosqichga sakrash mumkin).

**Ma'lumot modeli** (`mock-data.js`): `WL_FLOOR_AMENITIES` (`ablution`/`coffee`/`water`/`fridge` katalogi) + `WL_BUILDINGS` (`{id, name, address, floors: [{id, name, bathroomCount, amenities, rooms: [{id, name, cap, status: 'active'|'inactive'}]}], cameras: [{id, name, floorId, roomId (null=umumiy zona), manufacturer, address, status: 'online'|'offline'}]}`). **Mustaqil** — `rooms.html`/`security-cameras.html` hali eski tekis `WL_FLOORS`/`WL_ROOMS`/`WL_CAMERAS`dan ishlaydi; ularni shu yangi modelga ulash keyingi bosqich.

**"Creative" elementlar**: 2-bosqichda (Qavatlar) yon panelda jonli bino-kesim önizleme (`rooms.html`dagi `.wl-building` vizual naqshi) — har qavat qo'shilganda yangi band `wl-floor-grow` animatsiyasi bilan paydo bo'ladi. 4-bosqichda (Kameralar) xonalar `.badge-tile` plitkalar sifatida — plitkaga bosib kamera biriktiriladi (nomi, ishlab chiqaruvchi, IP/stream manzili), "Ulash" bosilganda `wlBtnLoading()` + `wlConfettiBurst()` bilan ulanish simulyatsiya qilinadi. Wizard yakunida to'liq ekran tabriklash + confetti.
```

- [ ] **Step 3: Verify**

Read through the new/edited sections once more, confirm no placeholder text and every function/class name matches what was implemented in Task 4.

---

## Final Check (after all 6 tasks)

- [ ] Repeat Task 4's Steps 2-7 once more end-to-end in a single pass (create a second test building from scratch, add 2 floors, 1 room each, 1 camera each, finish) to confirm no state leaks between the seed building and a freshly created one (e.g. `wlActiveFloorTabRooms`/`wlActiveFloorTabCams` correctly reset per building via `wlOpenBuildingWizard`).
- [ ] Confirm deleting a floor that has cameras placed on it also removes those cameras from `wlWizardBuilding.cameras` (check via dev console: `wlWizardBuilding.cameras` after deleting a floor that had a camera).
- [ ] Confirm deleting a building from the landing list (icon button) does not also open its wizard (i.e. `event.stopPropagation()` in the delete button's `onclick` is working).
