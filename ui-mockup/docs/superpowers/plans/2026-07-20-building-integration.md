# Bino Konfiguratsiyasini Compas'ga Ulash Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Retire the old flat `WL_FLOORS`/`WL_ROOMS`/`WL_CAMERAS` mock data and make `rooms.html`/`security-cameras.html` read from `WL_BUILDINGS` instead (with a building switcher, since multiple buildings now exist), add floor "level" naming and per-room operating hours/weekday availability to the Owner building wizard, and have `rooms.html` use those to generate real bookable slots.

**Architecture:** `mock-data.js`'s `WL_BUILDINGS[0]` is migrated to contain exactly the old demo content (same floor/room/camera names) so the visible result is unchanged for the default building, but now driven by the richer model. A second small seed building is added so the new building switcher has something to switch to. `owner/building.html`'s wizard gains two floor/room fields. `rooms.html` and `security-cameras.html` get a small building-switcher control (reusing `.tabs`) and their rendering logic is rewired from `WL_FLOORS`/`WL_ROOMS`/`WL_CAMERAS`/`wlFloor()` to the selected building's `floors`/`rooms`/`cameras`.

**Tech Stack:** Vanilla JS, existing `.wl-building`/`.wl-floor`/`.room-card`/`.slot`/`.cam-btn`/`.cam-feed`/`.tabs` components.

## Global Constraints

- No backend, no build step, no automated test runner — every "verify" step means opening the file in a browser and checking the described behavior.
- Not a git repository — no `git add`/`git commit` steps.
- New UI strings go in `i18n.js` with both `uz` and `ru` values.
- `WL_FLOORS`, `WL_ROOMS`, `WL_CAMERAS`, and `wlFloor()` are used **only** by `rooms.html` and `security-cameras.html` (verified via project-wide search) — safe to remove entirely once those two files no longer reference them.
- Weekday abbreviations match the existing `WL_ATTENDANCE_DAYS` style (`Du`, `Se`, `Chor`, `Pay`, `Ju`) — extended with `Sha` (Saturday) and `Ya` (Sunday).

---

### Task 1: `mock-data.js` — migrate to `WL_BUILDINGS`, retire the old flat arrays

**Files:**
- Modify: `mock-data.js` (replace the `WL_FLOORS`/`WL_ROOMS` block, replace the `WL_CAMERAS` block, replace the `WL_BUILDINGS` block, remove `wlFloor()`)

**Interfaces:**
- Produces: `WL_BUILDINGS[i].floors[j]` now has `level` (string) in addition to `name`. `WL_BUILDINGS[i].floors[j].rooms[k]` now has `hoursStart`, `hoursEnd` (`'HH:MM'` strings) and `workDays` (array of `'mon'|'tue'|'wed'|'thu'|'fri'|'sat'|'sun'`) in addition to `status`. Consumed by Tasks 3-5.
- Removes: `WL_FLOORS`, `WL_ROOMS`, `WL_CAMERAS`, `wlFloor()` — no longer defined anywhere after this task.

- [ ] **Step 1: Delete the old `WL_FLOORS`/`WL_ROOMS`/`wlFloor()`/`WL_CAMERAS` blocks**

In `mock-data.js`, find and delete these four blocks entirely (they currently sit near the top and around line ~297-306 respectively):

```js
function wlFloor(id) { return WL_FLOORS.find(f => f.id === id); }
```

```js
const WL_FLOORS = [
  { id: 'fl-basement', name: 'California', level: 'Yer osti qavati' },
  { id: 'fl-1', name: 'New York', level: '1-qavat' },
  { id: 'fl-2', name: 'Tokyo', level: '2-qavat' },
  { id: 'fl-3', name: 'Zurich', level: '3-qavat' },
  { id: 'fl-4', name: 'Washington', level: '4-qavat' },
];

const WL_ROOMS = [
  { id: 'rm-1', name: 'Golden Gate', floor: 'fl-basement', cap: 8,  slots: [['09:00',true],['10:00',false],['11:00',false],['12:00',true],['13:00',false],['14:00',true],['15:00',false],['16:00',false]] },
  { id: 'rm-2', name: 'Hollywood',   floor: 'fl-basement', cap: 4,  slots: [['09:00',false],['10:00',true],['11:00',true],['12:00',false],['13:00',false],['14:00',false],['15:00',true],['16:00',false]] },
  { id: 'rm-3', name: 'Manhattan',   floor: 'fl-1', cap: 12, slots: [['09:00',true],['10:00',true],['11:00',false],['12:00',false],['13:00',true],['14:00',false],['15:00',false],['16:00',false]] },
  { id: 'rm-4', name: 'Brooklyn',    floor: 'fl-1', cap: 6,  slots: [['09:00',false],['10:00',false],['11:00',true],['12:00',false],['13:00',false],['14:00',true],['15:00',false],['16:00',true]] },
  { id: 'rm-5', name: 'Shibuya',     floor: 'fl-2', cap: 4,  slots: [['09:00',false],['10:00',false],['11:00',false],['12:00',false],['13:00',false],['14:00',true],['15:00',true],['16:00',false]] },
  { id: 'rm-6', name: 'Ginza',       floor: 'fl-2', cap: 10, slots: [['09:00',true],['10:00',false],['11:00',true],['12:00',true],['13:00',false],['14:00',false],['15:00',false],['16:00',true]] },
  { id: 'rm-7', name: 'Alps', floor: 'fl-3', cap: 8,  slots: [['09:00',false],['10:00',true],['11:00',false],['12:00',false],['13:00',true],['14:00',false],['15:00',true],['16:00',false]] },
  { id: 'rm-8', name: 'Capitol',     floor: 'fl-4', cap: 2,  slots: [['09:00',false],['10:00',false],['11:00',false],['12:00',false],['13:00',false],['14:00',true],['15:00',true],['16:00',false]] },
];
```

```js
/* Security cameras — placed on WL_FLOORS, same building metaphor as rooms.html */
const WL_CAMERAS = [
  { id: 'cam-1', floor: 'fl-basement', name: 'Kirish eshigi', status: 'online', lastMotion: '5 daqiqa oldin' },
  { id: 'cam-2', floor: 'fl-basement', name: 'Avtoturargoh', status: 'online', lastMotion: '22 daqiqa oldin' },
  { id: 'cam-3', floor: 'fl-1', name: 'Resepshn', status: 'online', lastMotion: '2 daqiqa oldin' },
  { id: 'cam-4', floor: 'fl-1', name: "Everest zali yo'lagi", status: 'online', lastMotion: '18 daqiqa oldin' },
  { id: 'cam-5', floor: 'fl-2', name: 'Backend jamoa zali', status: 'offline', lastMotion: '3 soat oldin' },
  { id: 'cam-6', floor: 'fl-3', name: 'Konferens-zal', status: 'online', lastMotion: '40 daqiqa oldin' },
  { id: 'cam-7', floor: 'fl-4', name: 'Rahbariyat qavati', status: 'online', lastMotion: '1 daqiqa oldin' },
];
```

(Whatever other mock arrays sit between/around these in the file are untouched — only these four things are removed.)

- [ ] **Step 2: Replace `WL_BUILDINGS` with the migrated + extended version**

Find the existing `WL_BUILDINGS` array (added in the Building Configuration task) and replace it entirely with:

```js
const WL_BUILDINGS = [
  {
    id: 'bld-1', name: 'Toshkent bosh ofisi', address: "Amir Temur ko'chasi, 1",
    floors: [
      { id: 'bfl-basement', name: 'California', level: 'Yer osti qavati', bathroomCount: 2, amenities: ['coffee'], rooms: [
        { id: 'brm-1', name: 'Golden Gate', cap: 8, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
        { id: 'brm-2', name: 'Hollywood', cap: 4, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
      { id: 'bfl-1', name: 'New York', level: '1-qavat', bathroomCount: 3, amenities: ['ablution', 'coffee', 'water'], rooms: [
        { id: 'brm-3', name: 'Manhattan', cap: 12, status: 'active', hoursStart: '08:00', hoursEnd: '20:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'] },
        { id: 'brm-4', name: 'Brooklyn', cap: 6, status: 'inactive', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
      { id: 'bfl-2', name: 'Tokyo', level: '2-qavat', bathroomCount: 2, amenities: ['water', 'fridge'], rooms: [
        { id: 'brm-5', name: 'Shibuya', cap: 4, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
        { id: 'brm-6', name: 'Ginza', cap: 10, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
      { id: 'bfl-3', name: 'Zurich', level: '3-qavat', bathroomCount: 2, amenities: ['coffee'], rooms: [
        { id: 'brm-7', name: 'Alps', cap: 8, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
      { id: 'bfl-4', name: 'Washington', level: '4-qavat', bathroomCount: 1, amenities: [], rooms: [
        { id: 'brm-8', name: 'Capitol', cap: 2, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
    ],
    cameras: [
      { id: 'bcam-1', name: 'Kirish eshigi', floorId: 'bfl-basement', roomId: null, manufacturer: 'Hikvision', address: '192.168.1.10', status: 'online', lastMotion: '5 daqiqa oldin' },
      { id: 'bcam-2', name: 'Avtoturargoh', floorId: 'bfl-basement', roomId: null, manufacturer: 'Hikvision', address: '192.168.1.12', status: 'online', lastMotion: '22 daqiqa oldin' },
      { id: 'bcam-3', name: 'Resepshn', floorId: 'bfl-1', roomId: null, manufacturer: 'Dahua', address: '192.168.1.20', status: 'online', lastMotion: '2 daqiqa oldin' },
      { id: 'bcam-4', name: "Everest zali yo'lagi", floorId: 'bfl-1', roomId: null, manufacturer: 'Dahua', address: '192.168.1.21', status: 'online', lastMotion: '18 daqiqa oldin' },
      { id: 'bcam-5', name: 'Backend jamoa zali', floorId: 'bfl-2', roomId: null, manufacturer: 'Axis', address: '192.168.1.30', status: 'offline', lastMotion: '3 soat oldin' },
      { id: 'bcam-6', name: 'Konferens-zal', floorId: 'bfl-3', roomId: null, manufacturer: 'Axis', address: '192.168.1.40', status: 'online', lastMotion: '40 daqiqa oldin' },
      { id: 'bcam-7', name: 'Rahbariyat qavati', floorId: 'bfl-4', roomId: null, manufacturer: 'Uniview', address: '192.168.1.50', status: 'online', lastMotion: '1 daqiqa oldin' },
    ],
  },
  {
    id: 'bld-2', name: 'Samarqand filiali', address: "Registon ko'chasi, 12",
    floors: [
      { id: 'bfl-reg-1', name: 'Registon', level: '1-qavat', bathroomCount: 1, amenities: ['coffee'], rooms: [
        { id: 'brm-reg-1', name: 'Bibi-xonim', cap: 6, status: 'active', hoursStart: '09:00', hoursEnd: '18:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
        { id: 'brm-reg-2', name: 'Sherdor', cap: 4, status: 'active', hoursStart: '09:00', hoursEnd: '18:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
    ],
    cameras: [
      { id: 'bcam-reg-1', name: 'Kirish eshigi', floorId: 'bfl-reg-1', roomId: null, manufacturer: 'Hikvision', address: '192.168.2.10', status: 'online', lastMotion: '10 daqiqa oldin' },
    ],
  },
];
```

- [ ] **Step 3: Verify**

Open `owner/building.html`, dev console, run `WL_BUILDINGS.length` — expect `2`. Run `typeof WL_FLOORS` — expect `"undefined"`. Run `WL_BUILDINGS[0].floors[1].rooms[0].workDays` — expect `['mon','tue','wed','thu','fri','sat']` (Manhattan). No console errors on page load (this confirms `owner/building.html`'s existing code, which never referenced the old arrays, still works).

---

### Task 2: `i18n.js` — floor level, room hours/workday keys

**Files:**
- Modify: `i18n.js` (insert after `owner_stat_cameras`, the last key from the Building Configuration task)

**Interfaces:**
- Produces: `owner_floor_field_level`, `owner_room_field_hours_start`, `owner_room_field_hours_end`, `owner_room_field_workdays`, `rooms_not_working_today` — consumed by Tasks 3 and 4.

- [ ] **Step 1: Insert the keys**

In `i18n.js`, find:

```js
  owner_stat_cameras: { uz: '{n} kamera', ru: '{n} камер' },
```

Insert directly after it:

```js
  owner_floor_field_level: { uz: 'Qavat darajasi', ru: 'Уровень этажа' },
  owner_room_field_hours_start: { uz: 'Boshlanish vaqti', ru: 'Время начала' },
  owner_room_field_hours_end: { uz: 'Tugash vaqti', ru: 'Время окончания' },
  owner_room_field_workdays: { uz: 'Ish kunlari', ru: 'Рабочие дни' },
  rooms_not_working_today: { uz: 'Bugun ishlamaydi', ru: 'Сегодня не работает' },
```

- [ ] **Step 2: Verify**

Dev console on any page: `wlT('owner_floor_field_level')` — expect `"Qavat darajasi"`.

---

### Task 3: `owner/building.html` — floor level field + room hours/workday fields

**Files:**
- Modify: `owner/building.html` (Step 2's floor form + `renderFloorList`/`renderBuildingPreview`; Step 3's `renderRoomPanel`/`renderRoomListFor`)

**Interfaces:**
- Consumes: `owner_floor_field_level`/`owner_room_field_hours_start`/`owner_room_field_hours_end`/`owner_room_field_workdays` (Task 2).
- Produces: floors now carry `level`; rooms now carry `hoursStart`/`hoursEnd`/`workDays` — consumed by Tasks 4-5 (the two pages that read `WL_BUILDINGS`).

- [ ] **Step 1: Add the floor "level" field to Step 2's form**

Find:

```html
                <div class="field"><label data-i18n="owner_floor_field_name"></label><input id="wl-floor-name" placeholder="Masalan: 5-qavat"></div>
                <div class="field">
                  <label data-i18n="owner_floor_field_bathrooms"></label>
```

Replace with:

```html
                <div class="field"><label data-i18n="owner_floor_field_name"></label><input id="wl-floor-name" placeholder="Masalan: California"></div>
                <div class="field"><label data-i18n="owner_floor_field_level"></label><input id="wl-floor-level" placeholder="Masalan: 1-qavat"></div>
                <div class="field">
                  <label data-i18n="owner_floor_field_bathrooms"></label>
```

- [ ] **Step 2: Read/reset the level field in the add-floor handler**

Find:

```js
document.getElementById('wl-floor-add').onclick = () => {
  const name = document.getElementById('wl-floor-name').value.trim();
  if (!name) { wlToast("Qavat nomini kiriting."); return; }
  const amenities = [...document.querySelectorAll('#wl-floor-amenities input:checked')].map(cb => cb.value);
  wlWizardBuilding.floors.push({ id: 'fl-' + Date.now(), name, bathroomCount: wlFloorBathCount, amenities, rooms: [] });
  document.getElementById('wl-floor-name').value = '';
  wlFloorBathCount = 1;
```

Replace with:

```js
document.getElementById('wl-floor-add').onclick = () => {
  const name = document.getElementById('wl-floor-name').value.trim();
  if (!name) { wlToast("Qavat nomini kiriting."); return; }
  const level = document.getElementById('wl-floor-level').value.trim();
  const amenities = [...document.querySelectorAll('#wl-floor-amenities input:checked')].map(cb => cb.value);
  wlWizardBuilding.floors.push({ id: 'fl-' + Date.now(), name, level, bathroomCount: wlFloorBathCount, amenities, rooms: [] });
  document.getElementById('wl-floor-name').value = '';
  document.getElementById('wl-floor-level').value = '';
  wlFloorBathCount = 1;
```

- [ ] **Step 3: Show the level in the floor list and the live preview**

Find:

```js
function renderFloorList() {
  document.getElementById('wl-floor-list').innerHTML = wlWizardBuilding.floors.map(fl => `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 12px; background:var(--surface-2); border-radius:var(--radius-sm);">
      <div>
        <div style="font-size:12.5px; font-weight:700;">${fl.name}</div>
        <div class="muted" style="font-size:10.5px; margin-top:2px;">${fl.bathroomCount} hojatxona${fl.amenities.length ? ' · ' + fl.amenities.map(a => wlT('owner_amenity_' + a)).join(', ') : ''}</div>
      </div>
```

Replace with:

```js
function renderFloorList() {
  document.getElementById('wl-floor-list').innerHTML = wlWizardBuilding.floors.map(fl => `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 12px; background:var(--surface-2); border-radius:var(--radius-sm);">
      <div>
        <div style="font-size:12.5px; font-weight:700;">${fl.name}${fl.level ? ` <span class="muted" style="font-weight:600;">— ${fl.level}</span>` : ''}</div>
        <div class="muted" style="font-size:10.5px; margin-top:2px;">${fl.bathroomCount} hojatxona${fl.amenities.length ? ' · ' + fl.amenities.map(a => wlT('owner_amenity_' + a)).join(', ') : ''}</div>
      </div>
```

Find:

```js
function renderBuildingPreview() {
  const floors = [...wlWizardBuilding.floors].reverse();
  document.getElementById('wl-bld-preview-floors').innerHTML = floors.map((fl, i) => `
    <div class="wl-floor ${i === 0 ? 'wl-floor-grow-anim' : ''}" style="padding:10px 14px;">
      <div class="wl-floor-name" style="font-size:12px;">${fl.name}</div>
    </div>
  `).join('') || `<div class="wl-floor"><p class="muted" style="font-size:11px;">—</p></div>`;
}
```

Replace with:

```js
function renderBuildingPreview() {
  const floors = [...wlWizardBuilding.floors].reverse();
  document.getElementById('wl-bld-preview-floors').innerHTML = floors.map((fl, i) => `
    <div class="wl-floor ${i === 0 ? 'wl-floor-grow-anim' : ''}" style="padding:10px 14px;">
      <div class="wl-floor-name" style="font-size:12px;">${fl.name}</div>
      ${fl.level ? `<div class="muted" style="font-size:10px;">${fl.level}</div>` : ''}
    </div>
  `).join('') || `<div class="wl-floor"><p class="muted" style="font-size:11px;">—</p></div>`;
}
```

- [ ] **Step 4: Add hours + workday fields to Step 3's room form**

Find:

```js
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
```

Replace with:

```js
  const WL_WEEKDAYS = [['mon', 'Du'], ['tue', 'Se'], ['wed', 'Chor'], ['thu', 'Pay'], ['fri', 'Ju'], ['sat', 'Sha'], ['sun', 'Ya']];
  const WL_DEFAULT_WORKDAYS = ['mon', 'tue', 'wed', 'thu', 'fri'];
  panel.innerHTML = `
    <div class="field"><label data-i18n="owner_room_field_name"></label><input id="wl-room-name" placeholder="Masalan: Manhattan"></div>
    <div class="field">
      <label data-i18n="owner_room_field_capacity"></label>
      <div class="wl-stepper"><button type="button" id="wl-room-cap-minus">−</button><span class="val" id="wl-room-cap-val">4</span><button type="button" id="wl-room-cap-plus">+</button></div>
    </div>
    <div class="grid cols-2">
      <div class="field"><label data-i18n="owner_room_field_hours_start"></label><input type="time" id="wl-room-hours-start" value="09:00"></div>
      <div class="field"><label data-i18n="owner_room_field_hours_end"></label><input type="time" id="wl-room-hours-end" value="19:00"></div>
    </div>
    <div class="field">
      <label data-i18n="owner_room_field_workdays"></label>
      <div id="wl-room-workdays" style="display:flex; flex-wrap:wrap; gap:10px;"></div>
    </div>
    <button class="btn primary" id="wl-room-add" data-i18n="owner_room_add"></button>
    <div id="wl-room-list" style="margin-top:16px; display:flex; flex-direction:column; gap:8px;"></div>
  `;
  wlApplyI18n();
  document.getElementById('wl-room-workdays').innerHTML = WL_WEEKDAYS.map(([k, l]) => `
    <label class="wl-perm-check"><input type="checkbox" value="${k}" ${WL_DEFAULT_WORKDAYS.includes(k) ? 'checked' : ''}> ${l}</label>
  `).join('');
  let cap = 4;
  document.getElementById('wl-room-cap-minus').onclick = () => { cap = Math.max(1, cap - 1); document.getElementById('wl-room-cap-val').textContent = cap; };
  document.getElementById('wl-room-cap-plus').onclick = () => { cap = Math.min(50, cap + 1); document.getElementById('wl-room-cap-val').textContent = cap; };
  document.getElementById('wl-room-add').onclick = () => {
    const name = document.getElementById('wl-room-name').value.trim();
    if (!name) { wlToast("Xona nomini kiriting."); return; }
    const hoursStart = document.getElementById('wl-room-hours-start').value || '09:00';
    const hoursEnd = document.getElementById('wl-room-hours-end').value || '19:00';
    const workDays = [...document.querySelectorAll('#wl-room-workdays input:checked')].map(cb => cb.value);
    floor.rooms.push({ id: 'rm-' + Date.now(), name, cap, status: 'active', hoursStart, hoursEnd, workDays });
    document.getElementById('wl-room-name').value = '';
    cap = 4;
    document.getElementById('wl-room-cap-val').textContent = '4';
    document.getElementById('wl-room-hours-start').value = '09:00';
    document.getElementById('wl-room-hours-end').value = '19:00';
    document.querySelectorAll('#wl-room-workdays input').forEach(cb => { cb.checked = WL_DEFAULT_WORKDAYS.includes(cb.value); });
    renderRoomListFor(floor);
    renderBuildingsList();
    wlToast("Xona qo'shildi.");
  };
  renderRoomListFor(floor);
}
```

- [ ] **Step 5: Show hours/workdays in the room list**

Find:

```js
function renderRoomListFor(floor) {
  document.getElementById('wl-room-list').innerHTML = floor.rooms.map(r => `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 12px; background:var(--surface-2); border-radius:var(--radius-sm); flex-wrap:wrap;">
      <div style="display:flex; align-items:center; gap:10px;">
        <span style="font-size:12.5px; font-weight:700;">${r.name}</span>
        <span class="muted" style="font-size:11px;">${r.cap} kishi</span>
      </div>
```

Replace with:

```js
function renderRoomListFor(floor) {
  const wlDayLabel = { mon: 'Du', tue: 'Se', wed: 'Chor', thu: 'Pay', fri: 'Ju', sat: 'Sha', sun: 'Ya' };
  document.getElementById('wl-room-list').innerHTML = floor.rooms.map(r => `
    <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 12px; background:var(--surface-2); border-radius:var(--radius-sm); flex-wrap:wrap;">
      <div>
        <div style="display:flex; align-items:center; gap:10px;">
          <span style="font-size:12.5px; font-weight:700;">${r.name}</span>
          <span class="muted" style="font-size:11px;">${r.cap} kishi &middot; ${r.hoursStart}–${r.hoursEnd}</span>
        </div>
        <div class="muted" style="font-size:10.5px; margin-top:3px;">${r.workDays.map(d => wlDayLabel[d]).join(', ')}</div>
      </div>
```

(The rest of that template — the status segmented control and delete button — is unchanged; only the room-info block on the left changed from a single `<div style="display:flex; align-items:center; gap:10px;">...</div>` to the two-line version above.)

- [ ] **Step 6: Verify**

Open `owner/building.html`. Click the seed "Toshkent bosh ofisi" card to edit it, jump to step 2 — confirm each floor shows its level (e.g. "California — Yer osti qavati") in the list. Jump to step 3, pick the "New York" floor tab — confirm "Manhattan" shows "12 kishi · 08:00–20:00" and "Du, Se, Chor, Pay, Ju, Sha". Add a new room with custom hours (e.g. 10:00-14:00) and only "Sha"/"Ya" checked — confirm it appears correctly in the list, and that adding it did not affect any other room's displayed hours.

---

### Task 4: `rooms.html` — building switcher + `WL_BUILDINGS`-driven slots

**Files:**
- Modify: `rooms.html` (full script rewrite; add a building-switcher container to the HTML)

**Interfaces:**
- Consumes: `WL_BUILDINGS` (Task 1), `rooms_not_working_today`/`owner_room_status_inactive` (existing + Task 2).

- [ ] **Step 1: Add the building-switcher container**

Find:

```html
      <div class="wl-building">
        <div class="wl-building-roof"></div>
        <div id="wl-floors"></div>
      </div>
```

Replace with:

```html
      <div id="wl-building-switcher" style="margin-bottom:16px;"></div>

      <div class="wl-building">
        <div class="wl-building-roof"></div>
        <div id="wl-floors"></div>
      </div>
```

- [ ] **Step 2: Rewrite the script**

Find everything from `const floorsTopDown = [...WL_FLOORS].reverse();` through the end of the `document.getElementById('wl-floors').innerHTML = ...` block (ending at the `}).join('');` right before `function wlBook(el) {`):

```js
const floorsTopDown = [...WL_FLOORS].reverse();

document.getElementById('wl-floors').innerHTML = floorsTopDown.map(fl => {
  const rooms = WL_ROOMS.filter(r => r.floor === fl.id);
  const isBasement = fl.id === 'fl-basement';
  return `
  <div class="wl-floor ${isBasement ? 'basement' : ''}">
    <div class="wl-floor-head">
      <div class="wl-floor-badge">
        <div class="wl-floor-num">${isBasement ? '−1' : fl.level.charAt(0)}</div>
        <div>
          <div class="wl-floor-name">${fl.name}</div>
          <div class="wl-floor-level">${fl.level}</div>
        </div>
      </div>
      <span class="chip slate">${rooms.length} xona</span>
    </div>
    <div class="grid cols-2">
      ${rooms.map(r => `
        <div class="room-card">
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <div>
              <div class="rname">${r.name}</div>
              <div class="muted" style="font-size:11.5px;">${r.cap} kishilik</div>
            </div>
            <div class="chip slate">${r.slots.filter(s => !s[1]).length} bo'sh slot</div>
          </div>
          <div class="slot-row">
            ${r.slots.map(([time, busy]) => `
              <div class="slot ${busy ? 'busy' : 'free'}" data-room="${fl.name} — ${r.name}" data-time="${time}" ${busy ? '' : 'onclick="wlBook(this)"'}>${time}</div>
            `).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  </div>`;
}).join('');
```

Replace with:

```js
let wlActiveBuildingId = WL_BUILDINGS[0] ? WL_BUILDINGS[0].id : null;
const WL_WEEKDAY_ORDER = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

function wlRoomSlots(room) {
  const startHour = Number(room.hoursStart.split(':')[0]);
  const endHour = Number(room.hoursEnd.split(':')[0]);
  let hash = 0;
  for (const ch of room.id) hash += ch.charCodeAt(0);
  const slots = [];
  for (let h = startHour; h < endHour; h++) {
    const busy = (h + hash) % 3 === 0;
    slots.push([String(h).padStart(2, '0') + ':00', busy]);
  }
  return slots;
}

function renderBuildingSwitcher() {
  const wrap = document.getElementById('wl-building-switcher');
  if (WL_BUILDINGS.length < 2) { wrap.innerHTML = ''; return; }
  wrap.innerHTML = `<div class="tabs">${WL_BUILDINGS.map(b => `<button class="tab-btn ${b.id === wlActiveBuildingId ? 'active' : ''}" data-bld="${b.id}">${b.name}</button>`).join('')}</div>`;
  wrap.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = () => { wlActiveBuildingId = btn.dataset.bld; renderBuildingSwitcher(); renderRooms(); };
  });
}

function renderRooms() {
  const building = WL_BUILDINGS.find(b => b.id === wlActiveBuildingId);
  const container = document.getElementById('wl-floors');
  if (!building) { container.innerHTML = ''; return; }
  const floorsTopDown = [...building.floors].reverse();
  const todayKey = WL_WEEKDAY_ORDER[new Date().getDay()];

  container.innerHTML = floorsTopDown.map(fl => `
    <div class="wl-floor">
      <div class="wl-floor-head">
        <div class="wl-floor-badge">
          <div class="wl-floor-num">${(fl.level || fl.name).charAt(0)}</div>
          <div>
            <div class="wl-floor-name">${fl.name}</div>
            <div class="wl-floor-level">${fl.level || ''}</div>
          </div>
        </div>
        <span class="chip slate">${fl.rooms.length} xona</span>
      </div>
      <div class="grid cols-2">
        ${fl.rooms.map(r => {
          const working = r.status === 'active' && r.workDays.includes(todayKey);
          const slots = working ? wlRoomSlots(r) : [];
          return `
          <div class="room-card">
            <div style="display:flex; align-items:center; justify-content:space-between;">
              <div>
                <div class="rname">${r.name}</div>
                <div class="muted" style="font-size:11.5px;">${r.cap} kishilik &middot; ${r.hoursStart}–${r.hoursEnd}</div>
              </div>
              ${working
                ? `<div class="chip slate">${slots.filter(s => !s[1]).length} bo'sh slot</div>`
                : `<span class="chip rose">${r.status !== 'active' ? wlT('owner_room_status_inactive') : wlT('rooms_not_working_today')}</span>`}
            </div>
            ${working ? `
            <div class="slot-row">
              ${slots.map(([time, busy]) => `
                <div class="slot ${busy ? 'busy' : 'free'}" data-room="${fl.name} — ${r.name}" data-time="${time}" ${busy ? '' : 'onclick="wlBook(this)"'}>${time}</div>
              `).join('')}
            </div>` : ''}
          </div>`;
        }).join('')}
      </div>
    </div>`).join('');
}

renderBuildingSwitcher();
renderRooms();
```

- [ ] **Step 3: Verify**

Open `rooms.html`. Confirm a building switcher with two tabs ("Toshkent bosh ofisi" / "Samarqand filiali") appears above the building visual, "Toshkent bosh ofisi" active by default, and floors/rooms render exactly as before (California/New York/Tokyo/Zurich/Washington, same room names). Confirm "Brooklyn" (New York floor) shows a "Faol emas" chip instead of slots. Click "Samarqand filiali" — confirm the view switches to its single floor ("Registon") with 2 rooms. Click a free slot on any working room, confirm the booking modal still opens and confirms correctly (unchanged behavior). Open dev console, temporarily run `new Date().getDay()` to note today's weekday, and confirm rooms whose `workDays` doesn't include today show "Bugun ishlamaydi" instead of slots (all seed rooms include Mon-Fri, so this is easiest to eyeball-verify on a weekend, or by temporarily editing the array in devtools memory only — not required, just confirm the logic reads correctly in the code).

---

### Task 5: `security-cameras.html` — building switcher + `WL_BUILDINGS`-driven cameras

**Files:**
- Modify: `security-cameras.html` (add building-switcher container; rewire floor/camera rendering)

**Interfaces:**
- Consumes: `WL_BUILDINGS` (Task 1). No longer consumes `WL_CAMERAS`/`wlFloor()` (removed in Task 1).

- [ ] **Step 1: Add the building-switcher container**

Find:

```html
      <div class="tabs" id="wl-cam-tabs">
```

Replace with:

```html
      <div id="wl-building-switcher" style="margin-bottom:16px;"></div>

      <div class="tabs" id="wl-cam-tabs">
```

- [ ] **Step 2: Rewire the script**

Find:

```js
wlRenderShell('security-cameras', 'nav_cameras');
wlInitTabs();
wlInitModals();

const floorsTopDown = [...WL_FLOORS].reverse();
let wlSelectedCam = null;

document.getElementById('wl-cam-floors').innerHTML = floorsTopDown.map(fl => {
  const cams = WL_CAMERAS.filter(c => c.floor === fl.id);
  const isBasement = fl.id === 'fl-basement';
  return `
  <div class="wl-floor ${isBasement ? 'basement' : ''}">
    <div class="wl-floor-head">
      <div class="wl-floor-badge">
        <div class="wl-floor-num">${isBasement ? '−1' : fl.level.charAt(0)}</div>
        <div>
          <div class="wl-floor-name">${fl.name}</div>
          <div class="wl-floor-level">${fl.level}</div>
        </div>
      </div>
      <span class="chip slate">${cams.length} kamera</span>
    </div>
    <div style="display:flex; gap:8px; flex-wrap:wrap;">
      ${cams.map(c => `
        <button class="cam-btn ${c.status}" id="wl-cam-btn-${c.id}" onclick="wlSelectCam('${c.id}')">
          ${wlIcon('camera')}<span>${c.name}</span><span class="status-dot"></span>
        </button>
      `).join('')}
    </div>
  </div>`;
}).join('');

function wlSelectCam(id) {
  wlSelectedCam = WL_CAMERAS.find(c => c.id === id);
  document.querySelectorAll('.cam-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('wl-cam-btn-' + id).classList.add('selected');
  renderCamPanel();
}
```

Replace with:

```js
wlRenderShell('security-cameras', 'nav_cameras');
wlInitTabs();
wlInitModals();

let wlActiveBuildingId = WL_BUILDINGS[0] ? WL_BUILDINGS[0].id : null;
let wlSelectedCam = null;

function wlActiveBuilding() { return WL_BUILDINGS.find(b => b.id === wlActiveBuildingId); }
function wlBuildingFloor(floorId) { return wlActiveBuilding().floors.find(f => f.id === floorId); }
function wlCamLastMotion(c) { return c.lastMotion || (c.status === 'online' ? 'Hozir faol' : 'Uzoq vaqt harakatsiz'); }

function renderBuildingSwitcher() {
  const wrap = document.getElementById('wl-building-switcher');
  if (WL_BUILDINGS.length < 2) { wrap.innerHTML = ''; return; }
  wrap.innerHTML = `<div class="tabs">${WL_BUILDINGS.map(b => `<button class="tab-btn ${b.id === wlActiveBuildingId ? 'active' : ''}" data-bld="${b.id}">${b.name}</button>`).join('')}</div>`;
  wrap.querySelectorAll('.tab-btn').forEach(btn => {
    btn.onclick = () => {
      wlActiveBuildingId = btn.dataset.bld;
      wlSelectedCam = null;
      renderBuildingSwitcher();
      renderCamFloors();
      renderCamPanel();
      renderCamGrid();
    };
  });
}

function renderCamFloors() {
  const building = wlActiveBuilding();
  const floorsTopDown = [...building.floors].reverse();
  document.getElementById('wl-cam-floors').innerHTML = floorsTopDown.map(fl => {
    const cams = building.cameras.filter(c => c.floorId === fl.id);
    return `
    <div class="wl-floor">
      <div class="wl-floor-head">
        <div class="wl-floor-badge">
          <div class="wl-floor-num">${(fl.level || fl.name).charAt(0)}</div>
          <div>
            <div class="wl-floor-name">${fl.name}</div>
            <div class="wl-floor-level">${fl.level || ''}</div>
          </div>
        </div>
        <span class="chip slate">${cams.length} kamera</span>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap;">
        ${cams.map(c => `
          <button class="cam-btn ${c.status}" id="wl-cam-btn-${c.id}" onclick="wlSelectCam('${c.id}')">
            ${wlIcon('camera')}<span>${c.name}</span><span class="status-dot"></span>
          </button>
        `).join('')}
      </div>
    </div>`;
  }).join('');
}

function wlSelectCam(id) {
  wlSelectedCam = wlActiveBuilding().cameras.find(c => c.id === id);
  document.querySelectorAll('.cam-btn').forEach(b => b.classList.remove('selected'));
  document.getElementById('wl-cam-btn-' + id).classList.add('selected');
  renderCamPanel();
}
```

- [ ] **Step 3: Update `renderCamPanel`, `renderCamGrid`, `wlOpenCamModal` to use `wlBuildingFloor`/`wlCamLastMotion`/`wlActiveBuilding`**

Find (inside `renderCamPanel`):

```js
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
```

Replace with:

```js
  const fl = wlBuildingFloor(c.floorId);
  info.innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
      <div style="font-size:14px; font-weight:800;">${c.name}</div>
      <span class="chip ${c.status === 'online' ? 'green' : 'slate'}">${c.status === 'online' ? wlT('cam_status_online') : wlT('cam_status_offline')}</span>
    </div>
    <div class="muted" style="font-size:12px; margin-bottom:6px;">${fl.name} &middot; ${fl.level || ''}</div>
    <div style="display:flex; justify-content:space-between; font-size:12px; padding-top:10px; border-top:1px solid var(--border);">
      <span class="muted" data-i18n="cam_last_motion"></span><span style="font-weight:700;">${wlCamLastMotion(c)}</span>
    </div>
  `;
```

Find:

```js
renderCamPanel();

/* --- "Barcha kameralar" grid tab --- */
function renderCamGrid() {
  document.getElementById('wl-cam-grid').innerHTML = WL_CAMERAS.map(c => {
    const fl = wlFloor(c.floor);
    return `
    <div class="cam-tile" onclick='wlOpenCamModal(WL_CAMERAS.find(x => x.id === "${c.id}"))'>
```

Replace with:

```js
renderCamFloors();
renderCamPanel();

/* --- "Barcha kameralar" grid tab --- */
function renderCamGrid() {
  document.getElementById('wl-cam-grid').innerHTML = wlActiveBuilding().cameras.map(c => {
    const fl = wlBuildingFloor(c.floorId);
    return `
    <div class="cam-tile" onclick='wlSelectCamById("${c.id}")'>
```

- [ ] **Step 4: Update the rest of the grid tile template and add `wlSelectCamById`**

Find:

```js
      <div class="muted" style="font-size:10.5px; margin-top:2px;">${fl.name}</div>
    </div>`;
  }).join('');
}
renderCamGrid();
```

Replace with:

```js
      <div class="muted" style="font-size:10.5px; margin-top:2px;">${fl.name}</div>
    </div>`;
  }).join('');
}
renderCamGrid();
renderBuildingSwitcher();

function wlSelectCamById(id) {
  wlOpenCamModal(wlActiveBuilding().cameras.find(c => c.id === id));
}
```

- [ ] **Step 5: Update `wlOpenCamModal`'s floor lookup and last-motion text**

Find:

```js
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
```

Replace with:

```js
  const fl = wlBuildingFloor(c.floorId);
  document.getElementById('wl-cam-modal-info').innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between;">
      <span class="chip ${c.status === 'online' ? 'green' : 'slate'}">${c.status === 'online' ? wlT('cam_status_online') : wlT('cam_status_offline')}</span>
      <span class="muted" style="font-size:11.5px;">${fl.name} &middot; ${fl.level || ''}</span>
    </div>
    <div style="display:flex; justify-content:space-between; font-size:12px; padding-top:10px; margin-top:10px; border-top:1px solid var(--border);">
      <span class="muted">${wlT('cam_last_motion')}</span><span style="font-weight:700;">${wlCamLastMotion(c)}</span>
    </div>
  `;
```

- [ ] **Step 6: Verify**

Open `security-cameras.html`. Confirm the building switcher appears above the "Qavat bo'yicha"/"Barcha kameralar" tabs, defaults to "Toshkent bosh ofisi", and the floor/camera list matches the old content exactly (same 7 cameras, same floors). Click a camera, confirm the panel and "oxirgi harakat" text still show the original seed values (e.g. "5 daqiqa oldin" for Kirish eshigi). Click the enlarge icon, confirm the zoom modal opens correctly. Switch to "Barcha kameralar" grid tab, confirm all 7 tiles render and clicking one opens the same zoom modal. Switch the building switcher to "Samarqand filiali" — confirm both the floor view and grid view update to show its single camera, and the selected-camera panel resets (no stale camera from the other building shown). Switch back to "Toshkent bosh ofisi" and confirm it's unaffected.

---

### Task 6: `plan.md` — document the integration

**Files:**
- Modify: `plan.md` (the Bino konfiguratsiyasi subsection's "mustaqil" note, and the `rooms.html`/`security-cameras.html` sahifalar-table rows)

- [ ] **Step 1: Update the "mustaqil" sentence**

Find:

```
**Ma'lumot modeli** (`mock-data.js`): `WL_FLOOR_AMENITIES` (`ablution`/`coffee`/`water`/`fridge` katalogi) + `WL_BUILDINGS` (`{id, name, address, floors: [{id, name, bathroomCount, amenities, rooms: [{id, name, cap, status: 'active'|'inactive'}]}], cameras: [{id, name, floorId, roomId (null=umumiy zona), manufacturer, address, status: 'online'|'offline'}]}`). **Mustaqil** — `rooms.html`/`security-cameras.html` hali eski tekis `WL_FLOORS`/`WL_ROOMS`/`WL_CAMERAS`dan ishlaydi; ularni shu yangi modelga ulash keyingi bosqich.
```

Replace with:

```
**Ma'lumot modeli** (`mock-data.js`): `WL_FLOOR_AMENITIES` (`ablution`/`coffee`/`water`/`fridge` katalogi) + `WL_BUILDINGS` (`{id, name, address, floors: [{id, name, level, bathroomCount, amenities, rooms: [{id, name, cap, status: 'active'|'inactive', hoursStart, hoursEnd, workDays: [...]}]}], cameras: [{id, name, floorId, roomId (null=umumiy zona), manufacturer, address, status: 'online'|'offline', lastMotion?}]}`). **✅ To'liq ulangan** — `rooms.html`/`security-cameras.html` endi shu modeldan ishlaydi (eski tekis `WL_FLOORS`/`WL_ROOMS`/`WL_CAMERAS` va `wlFloor()` butunlay olib tashlangan); ikkalasida ham bino almashtirgich (`.tabs`, `WL_BUILDINGS.length > 1` bo'lsagina ko'rinadi). `rooms.html`dagi bron qilinadigan slotlar endi har xonaning `hoursStart`/`hoursEnd`idan dinamik hosil qilinadi, va `workDays`da joriy hafta kuni bo'lmasa yoki `status: 'inactive'` bo'lsa xona "Bugun ishlamaydi"/"Faol emas" deb ko'rsatiladi (haqiqiy bron holati hali ham deterministik-psevdo-tasodifiy, backend yo'q).
```

- [ ] **Step 2: Update the `rooms.html`/`security-cameras.html` table rows**

Find:

```
| `rooms.html` | Xona bron qilish — 5 qavat, bino ko'rinishidagi ramka ichida (teskari tartib, soatlar bo'yicha) |
```

Replace with:

```
| `rooms.html` | Xona bron qilish — `WL_BUILDINGS`dan (bino almashtirgich, agar bir nechta bino bo'lsa), bino ko'rinishidagi ramka ichida (teskari tartib), har xonaning o'z ish soati/hafta kunlaridan dinamik slotlar |
```

Find:

```
| `security-cameras.html` | Kuzatuv kameralari — bino ko'rinishida (rooms.html bilan bir xil qavat-vizual), qavat bo'yicha kamera ikonkalari, tanlansa o'ng panelda holat/oxirgi harakat; "Barcha kameralar" tab — hammasi grid ko'rinishida; istalgan kameraga bosilganda kattalashtirilgan modal, zoom in/out bilan |
```

Replace with:

```
| `security-cameras.html` | Kuzatuv kameralari — `WL_BUILDINGS`dan (bino almashtirgich), bino ko'rinishida (rooms.html bilan bir xil qavat-vizual), qavat bo'yicha kamera ikonkalari, tanlansa o'ng panelda holat/oxirgi harakat; "Barcha kameralar" tab — hammasi grid ko'rinishida; istalgan kameraga bosilganda kattalashtirilgan modal, zoom in/out bilan |
```

- [ ] **Step 3: Verify**

Read through the edited sections, confirm no leftover placeholder text and every fact matches Tasks 1-5's actual implementation.

---

## Final Check (after all 6 tasks)

- [ ] Open `rooms.html` and `security-cameras.html` back to back, switch buildings on each, confirm no console errors and no raw i18n key names visible.
- [ ] Open `owner/building.html`, create a brand-new third building from scratch (with 1 floor + custom level, 1 room with custom hours/workdays, 1 camera), finish the wizard, then open `rooms.html`/`security-cameras.html` and confirm the new building now appears as a third switcher tab with correct data (this confirms the whole chain — Owner config → shared `WL_BUILDINGS` → main platform — is truly live, not just the two seed buildings hardcoded separately).
- [ ] Grep the codebase for `WL_FLOORS`, `WL_ROOMS`, `WL_CAMERAS`, `wlFloor(` to confirm zero remaining references anywhere.
