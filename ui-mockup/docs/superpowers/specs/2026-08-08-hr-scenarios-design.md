# Jarayonlar — Ssenariy builder + Amaldagi jarayonlar (HR PANEL) — dizayn

Sana: 2026-08-08

## Kontekst

Foydalanuvchi tashqi spesifikatsiya (Tailwind CDN + SortableJS'ga asoslangan mustaqil prototip sifatida yozilgan) keltirdi: HR jarayonlarini (onboarding, level-up va h.k.) qayta ishlatiladigan "ssenariy" (workflow shablon) sifatida qurish, bosqichlarni drag-and-drop bilan tartiblash, va "Amaldagi jarayonlar" panelida joriy holatni ko'rish imkonini beruvchi vosita.

Ikkita aniqlashtiruvchi savoldan keyin kelishildi:
- **Tashqi kutubxona YO'Q** — loyihaning "hech qanday CDN/framework'ga tayanmaslik" tamoyiliga muvofiq, mavjud dizayn tizimi (`styles.css`/`app.js`) qayta ishlatiladi, drag-and-drop native HTML5 DnD API bilan (`owner/dashboard-layout.html`da allaqachon qurilgan naqsh — ushlab-tashlab o'rin almashtirish — bilan bir xil).
- **Joylashuv**: asosiy Compass platformasi, HR PANEL bo'limida — yangi `hr-scenarios.html`, chunki bu ham operatsion HR vositasi (hr-inbox.html/hr-onboarding.html qatorida).
- **Ma'lumot manbai — CHUQUR integratsiya**: "Amaldagi jarayonlar" kartalari mavjud `WL_ONBOARDING_PLANS` (Onboarding ssenariysi) va `WL_HR_REQUESTS.levelup` (Level Up ssenariysi)dan **o'qiydi** — soxta mustaqil massiv emas. "Jarayon boshlash" esa shu ikkala massivga **haqiqatan yozadi** (persist qilinadi) — shuning uchun yangi boshlangan jarayon `hr-onboarding.html`/`hr-inbox.html`da ham ko'rinadi (bitta manba, ikki ko'rinish).

## Ma'lumot modeli (`mock-data.js`)

- **`WL_ONBOARDING_PLANS`** va **`WL_HR_REQUESTS`** — hozir oddiy `const`, hech qachon saqlanmaydi (hatto `hr-onboarding.html`ning o'zining mavjud "Yangi reja" formasi ham hozir sahifa yangilansa yo'qoladi — bu **pre-existing bo'shliq**, shu ishning davomida ikkalasi ham standart `_SEED`+`localStorage`+`wlSave*()` naqshiga o'tkaziladi: `wlSaveOnboardingPlans()`, `wlSaveHrRequests()`. `hr-onboarding.html`ning mavjud "add" handler'iga ham save-chaqiruvi qo'shiladi (bu sahifa o'zi ham endi to'g'ri persist qiladi — yon-foyda, lekin CHUQUR integratsiya talabi buni zaruriy qiladi).
- **`WL_SCENARIOS`** (yangi, `_SEED`+`localStorage`) — `{id, name, description, triggerType: 'onboarding'|'levelup', steps: [{id, name, details, needsTimeRange, needsAssignees, needsRoom}]}`. 2 ta seed ssenariy (**Onboarding**, **Level Up**), har biri 2 tadan bosqich — jami 4 ta (spesifikatsiyaning "4 ta namunaviy Step" talabiga mos).
  - **Bog'liqlik qoidasi**: `needsRoom: true` bo'lsa, `needsTimeRange` ham majburiy `true` bo'lishi kerak — buni ham seed ma'lumotda, ham "Yangi Step" sub-modalining JS mantig'ida (checkbox belgilansa ikkinchisi avtomatik belgilanib, o'chirib bo'lmaydigan holga keladi) qo'llanadi.
- **`wlStartProcess(scenario, {empId, assigneeId, startDate, endDate, roomId})`** (yangi funksiya) — `scenario.triggerType`ga qarab:
  - `'onboarding'` → `WL_ONBOARDING_PLANS`ga yangi yozuv (`empId`, `buddy: assigneeId`, `startDate`/`endDate`, `stages: scenario.steps.map(s => ({title:s.name, range:'{startDate} — {endDate}', done:false}))`), `wlSaveOnboardingPlans()`.
  - `'levelup'` → `WL_HR_REQUESTS.levelup`ga yangi yozuv (`employee: empId`, `date: startDate`, `reason` — tanlangan xodimning joriy lavozimidan hosil qilinadi, `stage:'teamlead'`, `note`), `wlSaveHrRequests()`.
- **Xona-band-emasligini tekshirish** — haqiqiy bron-tizimi emas, `wlHrCalStatus()`dagi bilan bir xil **deterministik pseudo-tasodifiy** yondashuv (xona-id + sana-oralig'i hash'i) — bir xil kirish har doim bir xil "Bo'sh"/"Band" natija beradi.

## Sahifa (`hr-scenarios.html`)

`WL_NAV`ga yangi punkt, **HR PANEL** bo'limida (`hr-inbox`dan keyin) — nomi "Jarayonlar". Ikki tab (`.tabs`/`wlInitTabs()` mavjud naqshi):

### Tab 1 — Ssenariylar
- Ssenariy kartalari ro'yxati: nomi, trigger-turi badge'i, bosqichlar oldindan ko'rinishi (nom-chip'lar qatori).
- "Ssenariy yaratish" modal: chap panel (nom/tavsif/trigger-tanlov), o'ng panel — bosqichlar **native HTML5 drag-and-drop** bilan tartiblash (`owner/dashboard-layout.html`dagi `wlDashlayoutSwap()`/drag-drop naqshi bilan bir xil texnika), "Yangi Step" tugmasi → sub-modal (nom, tavsif, 3 checkbox + bog'liqlik qoidasi).

### Tab 2 — Amaldagi Jarayonlar
- Kartalar — har ssenariy uchun `wlActiveProcessesFor(scenario)` orqali hisoblangan (Onboarding → `WL_ONBOARDING_PLANS`dan, Level Up → `WL_HR_REQUESTS.levelup`dan), status-badge (Boshlandi/Jarayonda/Yakunlandi).
- "Jarayon boshlash" tugmasi → ssenariy tanlash → modal: Xodim (kim uchun), Mas'ul/tayinlangan shaxs, Vaqt oralig'i, (agar ssenariyda `needsRoom` bosqich bo'lsa) Xona tanlash + jonli "Bo'sh"/"Band" belgisi → `wlStartProcess()`.

## Qamrov chegaralari (ataylab)

- Faqat 2 trigger-turi (`onboarding`, `levelup`) haqiqiy ma'lumotga ulangan — boshqa trigger nomlari (masalan kelajakda "Offboarding") qo'shilsa, `wlStartProcess()`ga yangi branch kerak bo'ladi.
- Real xona-bron tizimi (`rooms.html`) bilan bevosita bog'lanmagan — faqat vizual "bo'sh/band" ko'rsatkichi, haqiqiy bron yozuvi yaratilmaydi.
