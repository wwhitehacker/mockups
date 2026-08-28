# Tasks (Kanban) bo'limi — dizayn hujjati

**Sana:** 2026-08-11
**Holat:** Foydalanuvchi tomonidan tasdiqlangan (brainstorming orqali)

## Maqsad

Compass'ga Jira-uslubidagi, loyiha-asosli vazifa boshqaruv bo'limi ("Tasks") qo'shish — har bir loyiha o'zining dinamik (moslashtiriladigan) ustunlariga ega Kanban-taxtasi bo'ladi, istalgan xodim istalgan loyiha ochib, o'ziga yoki boshqa xodimga vazifa biriktira oladi. Kelajakda Jira yoki shunga o'xshash tashqi tizim bilan integratsiya qilish mo'ljallanadi (bu spec doirasida emas — pastdagi "Qamrov chegaralari"ga qarang).

## Mavjud kontekst bilan munosabat

Loyihada allaqachon `projects.html` (`WL_PROJECTS`) mavjud — bu **rahbariyat-darajasidagi loyiha portfeli** (qattiq 4-bosqichli pipeline: Boshlanmagan→Analitika→Coding→Tugallangan, `plans` massivi bilan). Foydalanuvchi aniq tasdiqladi: yangi "Tasks" bo'limi bu bilan **bog'lanmaydi** — butunlay mustaqil, o'zining engil "loyiha" (task-project) tushunchasiga ega yangi tizim. `WL_PROJECTS`/`projects.html` o'zgarishsiz qoladi.

## Ma'lumot modeli (`mock-data.js`)

Boshqa barcha kataloglar bilan bir xil `_SEED` + `let` + `localStorage` + `wlSave*()` naqshi ishlatiladi (masalan `WL_BADGES`, `WL_TEAMS` kabi).

```js
WL_TASK_PROJECTS: [{
  id, name, description, ownerId, createdAt,
  columns: [{ id, name, color, isDone }]   // masalan: {id:'done', name:'Done', color:'green', isDone:true}
}]

WL_TASKS: [{
  id, projectId, columnId, order,          // order — ustun ichidagi tartib (drag-and-drop uchun)
  title, description,
  assigneeId, priority: 'low'|'medium'|'high'|'urgent',
  dueDate,                                  // ixtiyoriy, 'YYYY-MM-DD'
  createdBy, createdAt,
  comments: [{ id, authorId, text, createdAt }]
}]
```

- Yangi loyiha yaratilganda avtomatik **5 ta standart ustun**: Backlog → To Do → In Progress → Testing → Done (`id`lari barqaror: `backlog`/`todo`/`inprogress`/`testing`/`done`, `color`: slate/blue/amber/violet/green). Faqat oxirgi ("Done") ustun `isDone:true` bilan yaratiladi, qolganlari `isDone:false`. Loyiha egasi keyin istalgan vaqt ustun qo'shishi, o'chirishi (ichida vazifa bo'lsa ogohlantirish bilan), nomini o'zgartirishi, tartibini surishi mumkin — bular FAQAT shu loyihaga xos (`columns` massivi loyiha obyektining ichida).
- **Nega `isDone` bayrog'i kerak (self-review paytida aniqlangan noaniqlik)**: ustunlar erkin qayta nomlanadigan/o'chiriladigan bo'lgani uchun, progress-hisoblash va "menga biriktirilgan, TUGALLANMAGAN vazifalar" (dashboard-karta) mantig'i qattiq kodlangan `columnId === 'done'` tekshiruviga tayanolmaydi (foydalanuvchi "Done"ni o'chirib, "Yakunlandi" deb boshqa ustun qo'shishi yoki bir nechta "tugallangan" ustuniga ega bo'lishi mumkin — masalan "Done" va "Cancelled"). Shu sabab har bir ustun o'zining `isDone` bayrog'iga ega — yangi ustun qo'shilganda standart `false`, "..." ustun-menyusida "Bu ustun 'Tugallangan' sifatida hisoblansin" checkbox orqali istalgan ustunni (bir nechtasini ham) shunday belgilash mumkin. Kamida bitta ustun har doim `isDone:true` bo'lishi shart emas (agar hech biri belgilanmagan bo'lsa, progress 0% ko'rsatiladi — chekka holat, mantiqiy xato emas).
- Loyiha yaratish/vazifa yaratish/vazifa biriktirish — **cheklovsiz**: istalgan xodim istalgan loyiha ochadi (a'zolik/ruxsat tekshiruvi yo'q), vazifa yaratganda istalgan xodimni (`WL_EMPLOYEES`dan) mas'ul qilib biriktiradi.
- `wlTaskProjectProgress(project)` — loyihaning umumiy progress foizini hisoblaydi (`isDone:true` ustun(lar)idagi vazifalar soni / jami vazifalar soni), `tasks.html`dagi loyiha-kartalarida ko'rsatish uchun.

## Sahifalar

### `tasks.html` — loyihalar ro'yxati

`projects.html`ning vizual naqshiga o'xshash kartalar ro'yxati: har loyiha — nomi, egasi (avatar+ism), umumiy vazifalar soni + tugallangan foizi (progress-bar). "+ Yangi loyiha" tugmasi → modal (nomi majburiy, tavsif ixtiyoriy) → saqlanganda standart 5 ustun bilan yaratiladi va darhol `task-board.html?id=`ga o'tkaziladi.

### `task-board.html?id=X` — bitta loyihaning taxtasi

- Sarlavha: loyiha nomi/tavsifi, orqaga (`tasks.html`ga) havola.
- Kanban/Ro'yxat almashtirgichi (`.segmented`, tanlov `localStorage`da saqlanadi — `rooms.html`dagi Bino/Calendar bilan bir xil naqsh).
- **Kanban ko'rinishi**: ustunlar gorizontal qatorda (`overflow-x:auto`), har biri: sarlavha (nomi + vazifalar soni + "..." menyusi — nomini o'zgartirish/o'chirish), ichida vazifa-kartalar, pastda "+ Vazifa qo'shish". Oxirida "+ Ustun qo'shish" doimiy ustun.
- Vazifa-karta: chap chekkada prioritet-rang chiziq (past=slate, o'rta=blue, yuqori=amber, shoshilinch=rose), sarlavha, mas'ul avatar+ism, muddat (o'tib ketgan bo'lsa qizil rangda).
- **Drag-and-drop**: native HTML5 DnD (loyihada allaqachon ishlatilgan texnika — `business/dashboard-layout.html` kartalar, `business/settings.html` Ssenariy-qadamlari) — kartalar ustunlar orasida VA bitta ustun ichida tartib bo'yicha suriladi (`order` maydoni yangilanadi).
- Kartaga bosilganda **vazifa-detal modali**: barcha maydonlarni tahrirlash (sarlavha/tavsif/mas'ul/prioritet/muddat/ustun — select orqali), pastda **izohlar tasmasi** (`news.html`dagi sharh-uslubida: avatar, ism, vaqt, matn; yangi izoh yozish maydoni).
- **Ro'yxat ko'rinishi**: `<table class="wl-table">` — Vazifa/Ustun(holat, rangli chip)/Mas'ul/Prioritet(rangli chip)/Muddat ustunlari, qatorga bosilsa xuddi shu detal-modal ochiladi.

## Bosh sahifa integratsiyasi (`index.html`)

Yangi dashboard-karta — **`my-tasks`** — mavjud `WL_DASHBOARD_CARD_RENDERERS` registriga (`app.js`) qo'shiladi, `WL_DASHBOARD_CARDS` standart to'plamiga ham kiritiladi (Owner `business/dashboard-layout.html` orqali yoqish/o'chirish/tartiblash mumkin, mavjud kartalar bilan bir xil qoidada). Kontenti: joriy foydalanuvchiga (`WL_ME_ID`) biriktirilgan, joriy ustuni `isDone:false` bo'lgan vazifalarning qisqa ro'yxati (nomi, loyiha nomi, muddat), bosilsa tegishli `task-board.html?id=`ga o'tadi. Vazifa bo'lmasa — `my-team`/`my-processes` kartalari kabi butun karta ko'rinmaydi.

## Navigatsiya

`WL_NAV`ga (`app.js`) yangi punkt — `{key:'tasks', label:'nav_tasks', icon:'checklist', href:'tasks.html'}` — **"VOSITALAR"** bo'limiga (Copilot, Company Hub qatoriga) qo'shiladi. Yangi `checklist` ikonkasi `WL_ICONS`ga qo'shiladi (mavjud `kanban` ikonkasi allaqachon `projects`/`dashboard-layout` tomonidan band, chalkashmasligi uchun yangisi).

**Tuzatish (plan yozish paytida aniqlangan):** loyihada lavozim-asosidagi sidebar-ko'rinish cheklovi (`WL_POSITIONS.visibleModules`/`wlHasNavPermission`/`WL_BASELINE_NAV_KEYS`) 2026-08-08'da foydalanuvchining o'zi tomonidan BUTUNLAY olib tashlangan — hozir `WL_NAV`ga qo'shilgan HAR QANDAY punkt allaqachon, qo'shimcha ishsiz, hammaga (lavozimdan qat'iy nazar) ko'rinadi. Demak alohida "baseline"ga qo'shish shart emas — shunchaki `WL_NAV`ga qo'shish yetarli. Faqat Compass Owner (SaaS)ning subscription-plan-gating tizimi (`wlHasPlanAccess()`, `WL_MAIN_NAV_KEYS`) alohida ro'yxatga ega — `'tasks'` shu ro'yxatga (`mock-data.js`) qo'shiladi, shunda Enterprise reja (`mainModules:[...WL_MAIN_NAV_KEYS]`) uni avtomatik o'z ichiga oladi; Basic/Standard rejalarining aniq ro'yxatiga QO'SHILMAYDI (yangi/kattaroq funksiyalar odatda shu tarzda, avvalgi `hr-recruiting`/`three-sixty` kabi misollarga muvofiq, boshida faqat Enterprise'da mavjud bo'ladi).

## i18n

Yangi kalitlar (`i18n.js`, UZ/RU/EN): `nav_tasks`, `tasks_title`, `tasks_add_project`, `task_field_title/description/assignee/priority/due_date/column`, `priority_low/medium/high/urgent`, `task_view_kanban/list`, `task_add_column`, `task_add_task`, `task_comments_title`, `task_comment_ph`, `dash_my_tasks_title` va h.k. — struktura (label/tugma/sarlavha) darajasida to'liq uch tilli, erkin matn (izoh matnlari, mock tavsiflar) loyihaning umumiy i18n-chegarasiga muvofiq asosan o'zbekcha qoladi.

## Xatoliklarni boshqarish / chekka holatlar

- Bo'sh loyiha (hali vazifa yo'q) — har ustunda "Vazifa yo'q" bo'sh-holat matni.
- Ustunni o'chirishga urinilganda, agar ichida vazifa bo'lsa — tasdiqlash so'raladi ("Bu ustunda N ta vazifa bor — o'chirilsa ular birinchi ustunga ko'chiriladi") va tasdiqlangach vazifalar birinchi ustunga ko'chiriladi (hech qachon o'chirilmaydi — ma'lumot yo'qolmasligi loyihaning umumiy tamoyiliga mos).
- Vazifa sarlavhasi bo'sh bo'lsa saqlanmaydi (mavjud forma-validatsiya konvensiyasi — qizil ogohlantirish matni).
- Loyihaning oxirgi ustuni o'chirilmaydi (kamida 1 ta ustun qolishi shart).

## Test/tekshiruv

Loyihaning o'zi ishlatadigan konvensiyaga muvofiq — Node orqali funksional tekshiruv: (1) yangi loyiha yaratilganda 5 standart ustun to'g'ri yaratiladi; (2) vazifa yaratish/tahrirlash/o'chirish `WL_TASKS`ni to'g'ri o'zgartiradi va `localStorage`da saqlanadi; (3) ustunlar orasida ko'chirish `columnId`/`order`ni to'g'ri yangilaydi; (4) `my-tasks` dashboard-kartasi faqat tegishli, tugallanmagan vazifalarni ko'rsatadi; (5) `wlHasNavPermission('tasks')` barcha lavozimlar uchun `true` qaytaradi (baseline-nav); (6) havola-butunligi va sintaksis tekshiruvi butun loyiha bo'ylab.

## Qamrov chegaralari (ataylab, hozircha)

- **Haqiqiy Jira (yoki boshqa tashqi tizim) integratsiyasi yo'q** — bu faqat mockup, ma'lumotlar `localStorage`da. Kelajakda alohida so'rov/spec bilan qo'shiladi.
- Loyiha/vazifaga **a'zolik yoki ruxsat cheklovi yo'q** — istalgan xodim istalgan loyihani ko'radi/tahrirlaydi/vazifa yaratadi (mavjud loyihaning umumiy "sahifa darajasida haqiqiy kirish taqig'i yo'q" cheklovi bilan bir xil ruhda).
- **Bildirishnoma yo'q** — vazifa biriktirilganda push/email/topbar-bell bildirishnomasi yubormaydi (faqat dashboard-kartada passiv ko'rinadi, mavjud loyihadagi boshqa "kutilayotgan" elementlar kabi).
- Teg/label tizimi va fayl-biriktirish (attachment) — bu bosqichda YO'Q (foydalanuvchi tanlamadi).
- Ro'yxat ko'rinishida murakkab filtr/saralash (masalan faqat "menga biriktirilganlar") — v1'da yo'q, oddiy to'liq jadval.
