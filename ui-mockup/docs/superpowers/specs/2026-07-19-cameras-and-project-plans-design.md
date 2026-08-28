# Kameralar grid+zoom va Loyiha rejalari modali — dizayn

Sana: 2026-07-19

## Maqsad

Ikki mustaqil takomillashtirish, mockup doirasida (backend yo'q, mutatsiyalar sahifa xotirasida):

1. **`security-cameras.html`** — barcha kameralarni bittada ko'rish (grid) + istalgan kamerani kattalashtirib (modal), zoom in/out bilan ko'rish.
2. **`projects.html`** va **`reports.html`** — har bir loyiha uchun "rejalar" (vazifalar/bosqichlar) ro'yxati, kartaga bosilganda modalda ochiladi — jarayondagilar va tugallanganlar (sanalari bilan) ajratib ko'rsatiladi.

## A) Kameralar — grid ko'rinish + kattalashtirish + zoom

### Ko'rinish almashtirgich

`security-cameras.html`ning page-head ostida mavjud `.tabs`/`.tab-btn` komponenti (loyihada allaqachon ishlatiladigan naqsh, masalan `index.html`) yordamida ikki tab:

- **Qavat bo'yicha** (`cam_view_floors`) — hozirgi ko'rinish: `.wl-building` ichida qavatlar ro'yxati + o'ng tomonda tanlangan kameraning `#wl-cam-feed`/`#wl-cam-info` paneli. Mavjud `wlSelectCam()`/`renderCamPanel()` logikasi o'zgarishsiz qoladi.
- **Barcha kameralar** (`cam_view_grid`) — yangi: `WL_CAMERAS`dagi barcha 7 ta kamera bitta grid'da (`.grid`, `repeat(auto-fill, minmax(200px,1fr))`), har biri kichik `.cam-tile` kartochka: kamera nomi, qavat nomi, status chip (online/offline — mavjud `.chip green/slate` naqshi), ichida kichraytirilgan `.cam-feed` placeholder (ikonka + LIVE badge agar online).

Faqat bitta tab har vaqt ko'rinadi (`display:none` almashtirish, mavjud `.tabs`/tab-indicator CSS'idan foydalaniladi — yangi CSS deyarli kerak emas, faqat `.cam-tile` uchun kichik qo'shimcha stil).

### Kattalashtirish modali (zoom)

Yangi umumiy modal `#wl-cam-modal` (`.modal-overlay` + `.modal`, kengroq — `max-width:640px`):

- **Header**: kamera nomi + status chip, yopish tugmasi (mavjud `.modal-close` naqshi, `wlInitModals()` orqali).
- **Body**: katta `.cam-feed` placeholder `.cam-zoom-wrap` konteyner ichida (`overflow:hidden`), ichidagi kontent `transform: scale(z)` bilan kattalashadi/kichrayadi (`z` — JS state, 1.0–2.5 oralig'ida, 0.25 qadam bilan). Ostida zoom controls qatori: `−` tugma, foiz matni (masalan `150%`), `+` tugma, "Reset" (100%'ga qaytarish). Yangi ikonka kerak: `minus` (`WL_ICONS`ga qo'shiladi, mavjud `plus` ikonkasi bilan bir xil uslubda).
- **Footer/info**: qavat nomi, oxirgi harakat vaqti (`cam_last_motion`) — mavjud `#wl-cam-info` bilan bir xil ma'lumot, ixcham qatorda.

**Ochilish nuqtalari:**
- Grid rejimidagi istalgan `.cam-tile`ga bosilganda — darhol modal ochiladi (o'sha kamera uchun, zoom 100%'dan boshlanadi).
- Qavat rejimida — `#wl-cam-feed` paneli ustiga (kamera tanlanganda) kichik "kattalashtirish" ikon-tugma qo'shiladi (`.cam-feed`ning yuqori o'ng burchagida, `.live-badge`ga o'xshash pozitsiyada); bosilganda joriy `wlSelectedCam` uchun xuddi shu modal ochiladi.

Zoom state modal yopilganda 100%'ga reset qilinadi.

### i18n kalitlari (yangi)

`cam_view_floors`, `cam_view_grid`, `cam_enlarge` (kattalashtirish tugmasi tooltip/aria), `cam_zoom_reset`.

## B) Loyiha rejalari — `projects.html` + `reports.html`

### Ma'lumot modeli (`mock-data.js`)

`WL_PROJECTS`dagi har bir yozuvga `plans[]` massivi qo'shiladi:

```js
plans: [
  { name: "Talablarni yig'ish", status: 'done', startDate: '2026-05-01', endDate: '2026-05-10' },
  { name: 'API dizayni', status: 'done', startDate: '2026-05-11', endDate: '2026-05-25' },
  { name: 'Backend integratsiya', status: 'in_progress', startDate: '2026-05-26', endDate: null },
  ...
]
```

- `status`: `'in_progress' | 'done'`.
- `done` yozuvlarda `endDate` to'ldirilgan; `in_progress`da `endDate: null`.
- Har bir loyihaning mavjud `stage`/`progress`/`tasksDone`/`tasksTotal`iga mos taxminiy rejalar yoziladi (qat'iy sonli mos kelishi shart emas — mockup ma'lumoti).
- `stage: 'not_started'` bo'lgan loyiha (`pr-3`) uchun `plans: []`.

### Umumiy render funksiyasi (`app.js`)

Bitta yordamchi funksiya qo'shiladi, ikkala sahifada ham qayta ishlatiladi (kod takrorlanishining oldini olish uchun):

```js
function wlProjectPlansModalBody(project) { /* returns inner HTML: jarayonda/tugallangan guruhlari yoki bo'sh holat matni */ }
function wlOpenProjectPlansModal(project) { /* #wl-plans-modal ichini to'ldiradi va ochadi */ }
```

Ikkala sahifa (`projects.html`, `reports.html`) o'z body'sida bir xil `#wl-plans-modal` `.modal-overlay` skeletini e'lon qiladi (mavjud naqshga mos — masalan `projects.html`dagi `#wl-pr-modal` kabi), `wlInitModals()` uni avtomatik ulaydi. Modal tanasi ikki guruhga bo'linadi:

- **Jarayonda** (`plan_status_inprogress`) — nomi + "Boshlangan: <sana>".
- **Tugallangan** (`plan_status_done`) — nomi + "<startDate> → <endDate>".
- Ikkalasi ham bo'sh bo'lsa — `project_no_plans` bo'sh holat matni (mavjud `project_no_stoppers` bilan bir xil vizual naqsh).

### `projects.html`

Har bir loyiha kartasi (`.card`) bosiladigan qilinadi (`cursor:pointer` + `onclick`) — bosilganda `wlOpenProjectPlansModal(p)` chaqiriladi. (Mavjud "Yangi loyiha" tugmasi va uning modali o'zgarishsiz qoladi — karta ichidagi hech qanday interaktiv elementga klik propagatsiyasi to'sqinlik qilmasligi kerak, hozircha kartada boshqa klik-tugma yo'q.)

### `reports.html`

Yangi karta qo'shiladi (mavjud "Kechikish"/"Berilgan badgelar" kartalari qatoriga, `.grid cols-2` ichida yoki alohida to'liq-kenglikda — joylashuv implementatsiya bosqichida sahifa balansiga qarab hal qilinadi): sarlavha `rep_projects` ("Loyihalar"), ichida `WL_PROJECTS`ning ixcham qator-ro'yxati — har biri: nomi, `stage` chip, progress % (bar yoki matn, boshqa rep-kartalar bilan vizual mos). Qatorga bosilganda xuddi shu `wlOpenProjectPlansModal(p)` chaqiriladi.

### i18n kalitlari (yangi)

`rep_projects`, `plan_status_inprogress`, `plan_status_done`, `plan_started`, `project_no_plans`, `project_plans_title` (modal sarlavhasi, agar loyiha nomidan alohida kerak bo'lsa).

## Qamrov chegaralari (ataylab)

- Real video oqimi yo'q — zoom faqat CSS `transform: scale()` orqali placeholder kontentga qo'llanadi.
- `plans[]` mock ma'lumoti qo'lda yoziladi, mavjud `tasksDone`/`tasksTotal` bilan avtomatik sinxronlanmaydi.
- Loyiha kartasini butunlay bosiladigan qilish (`projects.html`) — kelajakda kartaga boshqa interaktiv element qo'shilsa, klik-hudud nizosi (masalan checkbox/tugma) alohida ko'rib chiqiladi; hozircha kartada bunday element yo'q.

## Fayllar

- `mock-data.js` — `WL_PROJECTS[].plans` qo'shiladi.
- `app.js` — `WL_ICONS.minus`, `wlProjectPlansModalBody()`, `wlOpenProjectPlansModal()`.
- `i18n.js` — yuqoridagi yangi kalitlar (UZ/RU).
- `security-cameras.html` — tab almashtirgich, grid render, kattalashtirish modali, zoom JS.
- `projects.html` — karta klik + umumiy plans-modal skeleti.
- `reports.html` — yangi "Loyihalar" kartasi + umumiy plans-modal skeleti.
- `styles.css` — `.cam-tile`, `.cam-zoom-wrap`/zoom controls uchun kichik qo'shimcha stillar.
- `plan.md` — yangi sahifa funksionalligi tavsifi yangilanadi (loyiha konventsiyasiga ko'ra, har o'zgarishdan keyin).
