# 360° Config & Rating Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
>
> **Project-specific override:** not a git repo, no test framework, no browser — "commit" steps are syntax-verification steps; data-model logic gets a Node-based functional check (not just `--check` syntax) before UI work proceeds, matching how prior sub-projects this session validated their helper functions.

**Goal:** Make 360° criteria and rater-eligibility rules Owner-configurable, and replace the static seed scores with real, anonymous, resubmittable ratings.

**Architecture:** `mock-data.js` gains 3 new/changed `_SEED`+`localStorage` catalogs (`WL_360_CRITERIA` reshaped to objects, `WL_360_RULES`, `WL_360_RESPONSES`) plus derivation helpers; `owner/settings.html` gains a 5th tab; `three-sixty.html`'s rendering switches from reading a static per-employee object to computing from responses live.

## Global Constraints

- Ratings anonymous in every UI surface — `raterEmpId` never displayed.
- Resubmission overwrites (one row per rater+target pair), no history.
- Trend sparkline stays a separate seeded array, NOT derived from `WL_360_RESPONSES`.
- Viewing stays unrestricted; only submitting is gated by `wlCanEvaluate360()`.
- Verify with `node --check`; functional checks via a small inlined Node harness for the new helpers (same technique used for the Surveys data model).

---

### Task 1: Data model rework — `mock-data.js`

**Files:** Modify `mock-data.js` — replace the existing `WL_360_CRITERIA`/`WL_360_SCORES` block entirely.

**Produces:** `WL_360_CRITERIA` (`{id,name,pal}[]`), `wlSaveCriteria360()`, `WL_360_RULES` (`{managerToReport,peersSameDept,rmToAssigned}`), `wlSave360Rules()`, `WL_360_RESPONSES` (`{id,targetEmpId,raterEmpId,scores,submittedAt}[]`), `wlSaveResponses360()`, `wlCanEvaluate360(raterId,targetId)`, `wl360SelfResponse(targetId)`, `wl360OthersAverage(targetId)`, `wlSubmit360(targetId,raterId,scores)`. Also produces `WL_PAL_HEX` in `app.js` (general-purpose, not 360-specific).

- [ ] **Step 1: Add `WL_PAL_HEX` to `app.js`**, right after `WL_PICKABLE_PALS`:

```js
const WL_PAL_HEX = { '': 'var(--primary)', 'pal-2': '#5b6472', 'pal-3': '#3f6b8f', 'pal-4': '#4a7a6b', 'pal-5': '#6e5a86', 'pal-6': '#7a6350' };
```

- [ ] **Step 2: Verify** — `node --check app.js`

- [ ] **Step 3: Replace the existing 360 block in `mock-data.js`**

Find (the block added 2026-07-22, currently `const WL_360_CRITERIA = [...]` through `function wlHas360(empId) { ... }`) and replace the whole block with:

```js
/* ============================================================
   360° evaluation (three-sixty.html) — Owner-configurable criteria
   + rater-eligibility rules (owner/settings.html "360° Baholash" tab),
   real anonymous resubmittable ratings (WL_360_RESPONSES).
   ============================================================ */
const WL_360_CRITERIA_SEED = [
  { id: 'c360-1', name: 'Liderlik', pal: 'pal-2' },
  { id: 'c360-2', name: 'Muloqot', pal: 'pal-3' },
  { id: 'c360-3', name: 'Jamoaviy ish', pal: 'pal-4' },
  { id: 'c360-4', name: "Texnik ko'nikmalar", pal: 'pal-5' },
  { id: 'c360-5', name: "Mas'uliyat", pal: 'pal-6' },
];
let WL_360_CRITERIA = WL_360_CRITERIA_SEED;
try { const s = localStorage.getItem('wl_360_criteria'); if (s) WL_360_CRITERIA = JSON.parse(s); } catch (e) {}
function wlSaveCriteria360() { localStorage.setItem('wl_360_criteria', JSON.stringify(WL_360_CRITERIA)); }

const WL_360_RULES_SEED = { managerToReport: true, peersSameDept: true, rmToAssigned: false };
let WL_360_RULES = WL_360_RULES_SEED;
try { const s = localStorage.getItem('wl_360_rules'); if (s) WL_360_RULES = JSON.parse(s); } catch (e) {}
function wlSave360Rules() { localStorage.setItem('wl_360_rules', JSON.stringify(WL_360_RULES)); }

function wlCanEvaluate360(raterId, targetId) {
  if (raterId === targetId) return true;
  const rater = wlEmployee(raterId), target = wlEmployee(targetId);
  if (!rater || !target) return false;
  if (WL_360_RULES.managerToReport && target.manager === raterId) return true;
  if (WL_360_RULES.peersSameDept && rater.dept === target.dept) return true;
  if (WL_360_RULES.rmToAssigned && target.rm === raterId) return true;
  return false;
}

const WL_360_RESPONSES_SEED = [
  { id: 'r360-1', targetEmpId: 'u-aziz',    raterEmpId: 'u-aziz',    scores: [7, 8, 9, 8, 7], submittedAt: '2026-07-10' },
  { id: 'r360-2', targetEmpId: 'u-aziz',    raterEmpId: 'u-em',      scores: [6, 7, 8, 9, 8], submittedAt: '2026-07-11' },
  { id: 'r360-3', targetEmpId: 'u-aziz',    raterEmpId: 'u-otabek',  scores: [6, 7, 7, 9, 8], submittedAt: '2026-07-11' },
  { id: 'r360-4', targetEmpId: 'u-otabek',  raterEmpId: 'u-otabek',  scores: [8, 6, 7, 9, 8], submittedAt: '2026-07-09' },
  { id: 'r360-5', targetEmpId: 'u-otabek',  raterEmpId: 'u-em',      scores: [6, 7, 8, 8, 7], submittedAt: '2026-07-10' },
  { id: 'r360-6', targetEmpId: 'u-nigora',  raterEmpId: 'u-nigora',  scores: [6, 9, 8, 7, 8], submittedAt: '2026-07-08' },
  { id: 'r360-7', targetEmpId: 'u-nigora',  raterEmpId: 'u-em',      scores: [7, 9, 8, 7, 9], submittedAt: '2026-07-09' },
  { id: 'r360-8', targetEmpId: 'u-madina',  raterEmpId: 'u-madina',  scores: [9, 7, 6, 8, 9], submittedAt: '2026-07-12' },
  { id: 'r360-9', targetEmpId: 'u-madina',  raterEmpId: 'u-cto',     scores: [7, 6, 6, 7, 8], submittedAt: '2026-07-12' },
];
let WL_360_RESPONSES = WL_360_RESPONSES_SEED;
try { const s = localStorage.getItem('wl_360_responses'); if (s) WL_360_RESPONSES = JSON.parse(s); } catch (e) {}
function wlSaveResponses360() { localStorage.setItem('wl_360_responses', JSON.stringify(WL_360_RESPONSES)); }

function wl360SelfResponse(targetId) { return WL_360_RESPONSES.find(r => r.targetEmpId === targetId && r.raterEmpId === targetId); }
function wl360OthersAverage(targetId) {
  const others = WL_360_RESPONSES.filter(r => r.targetEmpId === targetId && r.raterEmpId !== targetId);
  if (!others.length) return null;
  return WL_360_CRITERIA.map((_, i) => others.reduce((sum, r) => sum + r.scores[i], 0) / others.length);
}
function wlSubmit360(targetId, raterId, scores) {
  const idx = WL_360_RESPONSES.findIndex(r => r.targetEmpId === targetId && r.raterEmpId === raterId);
  const entry = { id: idx > -1 ? WL_360_RESPONSES[idx].id : 'r360-' + Date.now(), targetEmpId: targetId, raterEmpId: raterId, scores, submittedAt: new Date().toISOString().slice(0, 10) };
  if (idx > -1) WL_360_RESPONSES[idx] = entry; else WL_360_RESPONSES.push(entry);
  wlSaveResponses360();
}

/* Trend sparkline stays a separate, still-seeded cosmetic feature — NOT
   derived from WL_360_RESPONSES (explicit scope boundary, see spec). */
const WL_360_TREND_SEED = {
  'u-aziz':   [6.8, 7.0, 7.2, 7.4, 7.6, 7.6],
  'u-otabek': [6.6, 6.8, 7.0, 7.1, 7.3, 7.2],
  'u-nigora': [7.4, 7.6, 7.8, 7.9, 8.0, 8.0],
  'u-madina': [6.5, 6.6, 6.8, 6.9, 6.9, 6.8],
};
```

- [ ] **Step 4: Verify syntax** — `node --check mock-data.js`

- [ ] **Step 5: Functional check via Node** (mirrors the harness used for the Surveys data model):

```bash
node -e '
global.localStorage = { getItem: () => null, setItem: () => {} };
const fs = require("fs");
const src = fs.readFileSync("mock-data.js", "utf8") + `
console.log("aziz self:", wl360SelfResponse("u-aziz").scores);
console.log("aziz others avg:", wl360OthersAverage("u-aziz"));
console.log("no-data others avg (u-rm):", wl360OthersAverage("u-rm"));
console.log("otabek can evaluate aziz (manager? no, otabek is not aziz manager, but same dept Backend):", wlCanEvaluate360("u-otabek","u-aziz"));
console.log("em can evaluate aziz (em is manager of aziz):", wlCanEvaluate360("u-em","u-aziz"));
console.log("aziz can evaluate self:", wlCanEvaluate360("u-aziz","u-aziz"));
console.log("rm can evaluate madina (rmToAssigned=false by default):", wlCanEvaluate360("u-rm","u-madina"));
wlSubmit360("u-aziz","u-nigora",[5,5,5,5,5]);
console.log("aziz others avg AFTER new submission:", wl360OthersAverage("u-aziz"));
`;
new Function(src)();
'
```

Expected: self/others arrays print correctly, `u-rm` (no data) prints `null`, eligibility booleans match the seed `WL_360_RULES` (manager→report true, peers-same-dept true, rm→assigned **false** by default so that last check should print `false`), and the post-submission average changes to include the new 5-score entry.

---

### Task 2: Owner — new "360° Baholash" tab in `owner/settings.html`

**Files:** Modify `owner/settings.html` (add tab button, tab panel, modal, list-render/CRUD script, rules-form script); modify `i18n.js`.

- [ ] **Step 1: Add the tab button** to the existing `.tabs` block (after `wl-tab-hub`):
```html
<button class="tab-btn" data-tab="wl-tab-360" data-i18n="owner_settings_tab_360"></button>
```

- [ ] **Step 2: Add the tab panel** (after the existing `#wl-tab-hub` panel's closing `</div>`):
```html
<div class="tab-panel" id="wl-tab-360">
  <div class="card-head" style="padding-left:0; padding-right:0;">
    <h3 data-i18n="owner_360_criteria_title"></h3>
    <button class="btn sm primary" id="wl-360crit-add" data-i18n="owner_360_criteria_add"></button>
  </div>
  <div id="wl-360crit-list" style="display:flex; flex-direction:column; gap:0; margin-bottom:22px;"></div>

  <div class="card-head" style="padding-left:0; padding-right:0;">
    <h3 data-i18n="owner_360_rules_title"></h3>
  </div>
  <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; margin-bottom:8px; cursor:pointer;">
    <input type="checkbox" id="wl-360rule-manager"><span data-i18n="owner_360_rule_manager"></span>
  </label>
  <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; margin-bottom:8px; cursor:pointer;">
    <input type="checkbox" id="wl-360rule-peers"><span data-i18n="owner_360_rule_peers"></span>
  </label>
  <label style="display:flex; align-items:center; gap:8px; font-size:12.5px; margin-bottom:12px; cursor:pointer;">
    <input type="checkbox" id="wl-360rule-rm"><span data-i18n="owner_360_rule_rm"></span>
  </label>
  <button class="btn sm primary" id="wl-360rules-save" data-i18n="save"></button>
</div>
```

- [ ] **Step 3: Add the criterion add/edit modal** (alongside the existing `#wl-disc-modal` etc., before the closing script tag):
```html
<div class="modal-overlay" id="wl-360crit-modal">
  <div class="modal">
    <div class="modal-head"><h3 id="wl-360crit-modal-title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body">
      <div class="field"><label data-i18n="owner_360_criteria_field_name"></label><input id="wl-360crit-name"></div>
      <div class="field"><label data-i18n="owner_badge_field_color"></label><div class="wl-pal-picker" id="wl-360crit-pal-picker"></div></div>
    </div>
    <div class="modal-foot">
      <button class="btn" data-modal-cancel data-i18n="cancel"></button>
      <button class="btn primary" id="wl-360crit-save" data-i18n="save"></button>
    </div>
  </div>
</div>
```

- [ ] **Step 4: Add the list-render/CRUD script**, appended inside the existing `<script>` block (find where `renderDiscList()`/similar functions live and add alongside):

```js
function render360CritList() {
  document.getElementById('wl-360crit-list').innerHTML = WL_360_CRITERIA.map((c, i) => `
    <div style="display:flex; align-items:center; gap:12px; padding:10px 0; ${i > 0 ? 'border-top:1px solid var(--border);' : ''}">
      <span class="avatar ${c.pal}" style="width:28px; height:28px; border-radius:50%; display:inline-block;"></span>
      <span style="flex:1; font-size:13px; font-weight:700;">${c.name}</span>
      <button class="icon-btn" title="${wlT('action_edit')}" onclick="wlOpen360CritModal('${c.id}')">${wlIcon('edit')}</button>
      <button class="icon-btn" title="${wlT('action_delete')}" onclick="wlDelete360Crit('${c.id}')">${wlIcon('minus')}</button>
    </div>
  `).join('') || `<p class="muted" style="font-size:12.5px;">—</p>`;
}
render360CritList();

let wlEditing360CritId = null;
const wl360CritPalPicker = document.getElementById('wl-360crit-pal-picker');
let wl360CritSelectedPal = '';

function wlOpen360CritModal(id) {
  const c = id ? WL_360_CRITERIA.find(x => x.id === id) : null;
  wlEditing360CritId = c ? c.id : null;
  document.getElementById('wl-360crit-modal-title').textContent = c ? c.name : wlT('owner_360_criteria_add');
  document.getElementById('wl-360crit-name').value = c ? c.name : '';
  wl360CritSelectedPal = c ? c.pal : 'pal-2';
  wl360CritPalPicker.innerHTML = wlPalPickerHtml(wl360CritSelectedPal);
  wlPalPickerInit(wl360CritPalPicker, (pal) => wl360CritSelectedPal = pal);
  wlOpenModal('wl-360crit-modal');
}
document.getElementById('wl-360crit-add').onclick = () => wlOpen360CritModal(null);

document.getElementById('wl-360crit-save').onclick = (e) => {
  const name = document.getElementById('wl-360crit-name').value.trim();
  if (!name) { wlToast("Mezon nomini kiriting."); return; }
  wlBtnLoading(e.currentTarget, () => {
    if (wlEditing360CritId) {
      const c = WL_360_CRITERIA.find(x => x.id === wlEditing360CritId);
      c.name = name; c.pal = wl360CritSelectedPal;
    } else {
      WL_360_CRITERIA.push({ id: 'c360-' + Date.now(), name, pal: wl360CritSelectedPal });
    }
    wlSaveCriteria360();
    render360CritList();
    wlCloseModal('wl-360crit-modal');
    wlToast("Mezon saqlandi.");
  });
};

function wlDelete360Crit(id) {
  const idx = WL_360_CRITERIA.findIndex(c => c.id === id);
  if (idx > -1) WL_360_CRITERIA.splice(idx, 1);
  wlSaveCriteria360();
  render360CritList();
  wlToast("Mezon o'chirildi.");
}

document.getElementById('wl-360rule-manager').checked = WL_360_RULES.managerToReport;
document.getElementById('wl-360rule-peers').checked = WL_360_RULES.peersSameDept;
document.getElementById('wl-360rule-rm').checked = WL_360_RULES.rmToAssigned;
document.getElementById('wl-360rules-save').onclick = (e) => {
  wlBtnLoading(e.currentTarget, () => {
    WL_360_RULES.managerToReport = document.getElementById('wl-360rule-manager').checked;
    WL_360_RULES.peersSameDept = document.getElementById('wl-360rule-peers').checked;
    WL_360_RULES.rmToAssigned = document.getElementById('wl-360rule-rm').checked;
    wlSave360Rules();
    wlToast("Qoidalar saqlandi.");
  });
};
```

- [ ] **Step 5: Add i18n keys** to `i18n.js`:
```js
owner_settings_tab_360: { uz: '360° Baholash', ru: 'Оценка 360°' },
owner_360_criteria_title: { uz: 'Baholash mezonlari', ru: 'Критерии оценки' },
owner_360_criteria_add: { uz: 'Yangi mezon', ru: 'Новый критерий' },
owner_360_criteria_field_name: { uz: 'Mezon nomi', ru: 'Название критерия' },
owner_360_rules_title: { uz: 'Baholovchi qoidalari', ru: 'Правила оценщиков' },
owner_360_rule_manager: { uz: 'Rahbar bo\'ysunuvchisini baholay oladi', ru: 'Руководитель может оценивать подчинённого' },
owner_360_rule_peers: { uz: 'Hamkasblar bir-birini baholay oladi (bir bo\'limda)', ru: 'Коллеги могут оценивать друг друга (в одном отделе)' },
owner_360_rule_rm: { uz: 'RM o\'ziga biriktirilgan xodimni baholay oladi', ru: 'РМ может оценивать закреплённого сотрудника' },
```

- [ ] **Step 6: Verify** — `node --check i18n.js`; inline-script check on `owner/settings.html`.

---

### Task 3: Compass — evaluate flow in `three-sixty.html`

**Files:** Modify `three-sixty.html`; modify `i18n.js`.

- [ ] **Step 1: Remove all `WL_360_COLORS` references**, replacing with `WL_PAL_HEX[criterion.pal]` wherever a color is needed (every chart function iterates `WL_360_CRITERIA` as objects now, so `WL_360_CRITERIA[i].name` replaces the old plain-string `label`, and `WL_PAL_HEX[WL_360_CRITERIA[i].pal]` replaces `WL_360_COLORS[i]`).

- [ ] **Step 2: Replace `renderDetail()`'s data lookup.** Find:
```js
const scores = WL_360_SCORES[e.id];
```
Replace with:
```js
const selfR = wl360SelfResponse(e.id);
const othersAvg = wl360OthersAverage(e.id);
const scores = (selfR || othersAvg) ? { self: selfR ? selfR.scores : null, others: othersAvg, trend: WL_360_TREND_SEED[e.id] || null } : null;
```
(The empty-state branch — `if (!scores) { ... }` — is unchanged; it now triggers only when NEITHER a self-assessment nor any others-rating exists yet, which is the correct generalization of the old `wlHas360`-based gate.)

- [ ] **Step 3: Handle partial data** in every chart-rendering function (`renderRadar`, `renderBarChart`, `renderGapChart`) and the numeric list — each currently assumes both `scores.self[i]` and `scores.others[i]` are numbers; add a guard so a missing half (`null`) renders as a distinct "Hali baholanmagan" state per criterion instead of `NaN`/broken geometry. Concretely: wrap each chart function's body with `if (!scores.self) { /* render others-only view */ }` style branches, OR simplest robust approach — before calling any chart function, default missing arrays to `WL_360_CRITERIA.map(() => null)` and have each per-criterion render step check `Number.isFinite(score)` before drawing that point/bar/row, skipping (not drawing) any criterion side that has no data yet, with a small muted "—" in the numeric list where a chip's value is missing.

- [ ] **Step 4: Add the "Baholash" button and modal.** In `renderDetail()`, after the avatar/name header, add:
```js
${wlCanEvaluate360(WL_ME_ID, e.id) ? `<button class="btn sm primary" id="wl-360-evaluate-btn" data-i18n="t360_evaluate_btn" style="margin-bottom:10px;"></button>` : ''}
```
Add the modal (static HTML, once, in the page body):
```html
<div class="modal-overlay" id="wl-360-evaluate-modal">
  <div class="modal">
    <div class="modal-head"><h3 data-i18n="t360_evaluate_title"></h3><button class="modal-close">&times;</button></div>
    <div class="modal-body" id="wl-360-evaluate-body"></div>
    <div class="modal-foot">
      <button class="btn" data-modal-cancel data-i18n="cancel"></button>
      <button class="btn primary" id="wl-360-evaluate-save" data-i18n="sv_hub_submit"></button>
    </div>
  </div>
</div>
```
And `wlInitModals()` at page load (add if not already called on this page — check first, this page had no modals before this change).

Wire-up (added once, at top-level script, using event delegation since the button is regenerated per `renderDetail()` call):
```js
document.addEventListener('click', (e) => {
  if (e.target.id === 'wl-360-evaluate-btn') wlOpen360EvaluateModal(wl360Selected.id);
});
function wlOpen360EvaluateModal(targetId) {
  const existing = WL_360_RESPONSES.find(r => r.targetEmpId === targetId && r.raterEmpId === WL_ME_ID);
  const startScores = existing ? existing.scores : WL_360_CRITERIA.map(() => 5);
  document.getElementById('wl-360-evaluate-body').innerHTML = WL_360_CRITERIA.map((c, i) => `
    <div style="margin-bottom:10px;">
      <div style="display:flex; align-items:center; gap:6px; font-size:12px; margin-bottom:4px;">
        <span class="avatar ${c.pal}" style="width:10px; height:10px; border-radius:50%; display:inline-block;"></span>
        <span>${c.name}</span>
        <span class="muted" id="wl-360-eval-val-${i}" style="margin-left:auto;">${startScores[i]}</span>
      </div>
      <input type="range" min="1" max="10" value="${startScores[i]}" style="width:100%;" data-crit-index="${i}"
        oninput="document.getElementById('wl-360-eval-val-${i}').textContent = this.value;">
    </div>
  `).join('');
  document.getElementById('wl-360-evaluate-save').onclick = (e) => {
    wlBtnLoading(e.currentTarget, () => {
      const scores = [...document.querySelectorAll('#wl-360-evaluate-body input[type=range]')].map(inp => Number(inp.value));
      wlSubmit360(targetId, WL_ME_ID, scores);
      wlCloseModal('wl-360-evaluate-modal');
      wlToast("Baholovingiz yuborildi.");
      renderDetail();
    });
  };
  wlOpenModal('wl-360-evaluate-modal');
}
```

- [ ] **Step 5: Add i18n keys**: `t360_evaluate_btn` ("Baholash"/"Оценить"), `t360_evaluate_title` ("Xodimni baholash"/"Оценить сотрудника"), `t360_no_data_yet` ("Hali baholanmagan"/"Ещё не оценено", used for the per-criterion missing-half state from Step 3).

- [ ] **Step 6: Verify** — `node --check i18n.js`; inline-script check on `three-sixty.html`.

---

### Task 4: Full verification + `plan.md`

- [ ] Re-run all syntax checks; i18n cross-check on `owner/settings.html` and `three-sixty.html`.
- [ ] Re-run the Task 1 Node functional harness one more time against the final file state.
- [ ] Update `plan.md`: the "360° Baholash" subsection gets a new paragraph describing the config+rating rework, referencing `docs/superpowers/specs/2026-07-23-three-sixty-config-and-rating-design.md`; note in `owner/settings.html`'s existing subsection that it now has 5 tabs.
- [ ] Report a manual smoke-check description to the user: opening `owner/settings.html`'s new tab, adding/editing a criterion, toggling a rule; opening `three-sixty.html`, confirming the "Baholash" button appears only for eligible targets (including always for yourself), submitting a rating, and confirming the others-average updates immediately without a page reload.

## Self-review

- **Coverage:** every spec bullet maps to a task. Anonymity is structural (no UI ever reads/displays `raterEmpId`) rather than a separate mechanism — verified by grep in the final check.
- **No placeholders:** all code is complete.
- **Consistency:** `WL_360_CRITERIA[i].name`/`.pal` replaces the old flat string array consistently across Task 3's chart functions; `WL_PAL_HEX` is defined once (Task 1) and consumed only in Task 3.
