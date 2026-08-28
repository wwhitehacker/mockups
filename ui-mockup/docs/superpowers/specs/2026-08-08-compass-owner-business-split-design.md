# Compass Owner → Compass Business rebrand + yangi Compass Owner (SaaS boshqaruv, 3-platforma) — dizayn

Sana: 2026-08-08

## Kontekst — nima uchun va qanday bo'laklarga bo'lingan

Hozir loyihada 2 ta platforma bor: **Compass** (`index.html` va qolgan sahifalar — xodimlar uchun kunlik ilova) va **Compass Owner** (`owner/` — bitta tashkilotni boshqaradigan admin paneli: RBAC, bino, tashkilot strukturasi, jamoalar, tashkilot sozlamalari, bosh sahifa kartalari).

Foydalanuvchi endi **uchinchi, yuqori pog'onadagi platforma** so'radi — bu tizim orqali **ko'plab tashkilotlar** ro'yxatdan o'tkaziladi, har biriga **subscription plan** biriktiriladi, va shu plan orqali qaysi bo'limlar (ham Compass Business'ning o'z admin-bo'limlari, ham asosiy Compass'dagi xodim-bo'limlari) o'sha tashkilotga ochiq ekanligi belgilanadi. Buning uchun:

- Hozirgi **Compass Owner** → **Compass Business** deb qayta nomlanadi (bitta tashkilotni boshqarish — o'zgarmaydi, faqat nomi).
- Yangi tizim **Compass Owner** nomini oladi (SaaS darajasidagi boshqaruv — ko'p tashkilot).

Bu ham juda katta subsystema, mustaqil bo'laklarga bo'lindi (xuddi asl Compass Owner/Business'ning o'zi 7 bosqichda qurilgani kabi — `plan.md`):

1. **Qayta nomlash: Compass Owner → Compass Business** (shu spec, A-bo'lim) — papka, brend matni, havolalar.
2. **Yangi Compass Owner — skelet va kirish nuqtasi** (shu spec, B-bo'lim) — `owner/` papkasi (qayta ishlatiladi), o'z shell'i, login, 3 ta stub sahifa (Tashkilotlar / Foydalanuvchilar / Subscription rejalar).
3. Subscription Plans — to'liq CRUD, har reja o'zining ikki qatlamli bo'lim-ro'yxati (Business admin-bo'limlari + asosiy Compass bo'limlari) bilan.
4. Tashkilotlar & Foydalanuvchilar — tashkilot ro'yxati/kartalar, yangi tashkilot+admin login yaratish, tashkilotga bosilganda foydalanuvchilar ro'yxati, plan biriktirish/almashtirish, obunani qo'lda to'xtatish.
5. Gating — Compass Business'ning `modules.html`'i va sidebar'i endi o'z tashkilotining joriy plan'i doirasidan tashqariga chiqa olmaydi.

**Shu spec 1- va 2-bosqichlarni qamrab oladi.** 3-5 keyinroq, mustaqil spec/plan/implementatsiya siklidan o'tadi (aynan asl Compass Owner qanday bosqichma-bosqich qurilgan bo'lsa, shunga o'xshab).

## A) Compass Owner → Compass Business

- **Papka**: `owner/` → `business/` (barcha fayllar bilan birga ko'chiriladi). Papka ichidagi fayllar bir-biriga nisbiy yo'l orqali murojaat qiladi (`roles.html`, `../app.js` va h.k.) — ko'chirish ularni buzmaydi, faqat **tashqaridan** shu papkaga keladigan havolalar yangilanishi kerak.
- **`owner-app.js` → `business-app.js`** deb qayta nomlanadi (ichkarida `OWNER_NAV`/`wlRenderOwnerShell` ham mos ravishda `BUSINESS_NAV`/`wlRenderBusinessShell`ga o'zgaradi) — chunki endi `owner/` papkasi butunlay BOSHQA (yangi) tizimga tegishli bo'ladi, ikkala tizimda ham "owner" so'zi turli narsani anglatib chalkashtirmasin deb.
- **Brend matni**: `.owner-badge` ichidagi "OWNER" yorlig'i → "BUSINESS" (rang o'zgarmaydi — hamon neytral, amber/coral ishlatilmaydi). Sahifa sarlavhalari (`<title>Compass Owner — ...`) → `Compass Business — ...`.
- **Tashqi havolalar yangilanadi**: `login.html`ning "demo hint" ostidagi havola va `index.html`ning eng pastidagi havola — endi `business/login.html`ga, matni "Compass Business sifatida kirish" ga o'zgaradi. **Bu — asosiy Compass'dan admin tomonga o'tishning YAGONA yo'li bo'lib qoladi** (yangi Compass Owner'ga asosiy Compass'dan to'g'ridan-to'g'ri havola bo'lmaydi).
- **Vaqtinchalik teskari havola**: `business/login.html`ning demo-hint qismiga yangi kichik havola qo'shiladi — `owner/login.html`ga, matni aniq belgilab qo'yiladi: *"Compass Owner sifatida kirish (vaqtincha — keyinchalik olib tashlanadi)"*. Shu bilan izohli — bu Business'dan Owner'ga hozircha demo-qulaylik uchun qo'yilgan, doimiy arxitektura qarori emas.

## B) Yangi Compass Owner — skelet va kirish nuqtasi

`owner/` papkasi (bo'sh qolgan, chunki eski mazmuni A-bo'limda `business/`ga ko'chirildi) endi **butunlay yangi** tizim uchun qayta quriladi — asl Compass Owner scaffold'i qanday qurilgan bo'lsa, xuddi shu naqsh takrorlanadi (`docs/superpowers/specs/2026-07-19-compas-owner-scaffold-design.md`ga qarang):

- Mavjud ildiz fayllar qayta ishlatiladi (`../styles.css`, `../mock-data.js`, `../i18n.js`, `../app.js`) — hech narsa takrorlanmaydi.
- Yangi `owner/owner-app.js` — `OWNER_NAV` (yangi tizimning o'z nav-tuzilmasi, pastga qarang) + `wlRenderOwnerShell(activeKey)` (Business'ning shell'iga o'xshash: topbar'da avatar/user-chip/qidiruv/kayfiyat/yangiliklar YO'Q — bu ham admin vositasi; faqat brend, "OWNER" yorlig'i (`.owner-badge`, xuddi Business bilan bir xil neytral uslub), til almashtirgich, chiqish tugmasi). **Foydalanuvchi-almashtirgich yo'q** — bitta SaaS operator identifikatsiyasi, Compass/Business'dagi kabi "boshqa xodim nomidan kirish" tushunchasi bu yerda yo'q.
- `owner/login.html` — mustaqil (shell'siz), split-screen shablon, demo autentifikatsiya (istalgan login/parol), UZ/RU almashtirgich — xuddi `business/login.html`/`login.html` bilan bir xil vizual til, faqat matn/nom farqli.
- `owner/index.html` — dashboard: 3 ta kartadan iborat grid (Tashkilotlar / Foydalanuvchilar / Subscription rejalar — har biri ikonka+sarlavha+bir jumlali tavsif+"Tez orada" chip, bosilsa tegishli sahifaga o'tadi).
- **3 ta stub sahifa** (`owner/organizations.html`, `owner/users.html`, `owner/plans.html`) — bir xil qolip: shell + sarlavha + bitta `.card` ichida markazlashtirilgan bo'sh-holat bloki ("Bu bo'lim keyingi bosqichda quriladi" + 1-2 jumla shu bo'limda nima bo'lishi rejalashtirilgani haqida).

**`OWNER_NAV` tuzilmasi (yangi tizim):**

| Bo'lim | Punkt | Sahifa | Holat |
|---|---|---|---|
| BOSH SAHIFA | Bosh sahifa | `index.html` | To'liq (dashboard) |
| BOSHQARUV | Tashkilotlar | `organizations.html` | Stub |
| BOSHQARUV | Foydalanuvchilar | `users.html` | Stub |
| BOSHQARUV | Subscription rejalar | `plans.html` | Stub |

Barcha yangi UI matnlari `i18n.js`ga yangi `newowner_*` (yoki mos prefiks — amalga oshirishda aniqlanadi, `business_*`/`owner_*` bilan chalkashmasligi uchun) kalitlar sifatida, UZ/RU ikkalasi to'ldirilib qo'shiladi.

## Qamrov chegaralari (ataylab, shu spec uchun)

- Subscription Plans/Tashkilotlar/Foydalanuvchilarning **haqiqiy funksionalligi** shu spec doirasida emas — faqat stub. 3-4-bosqichlar to'ldiradi.
- Gating (5-bosqich) — Business'ning `modules.html`/sidebar'i hali hech narsaga bog'lanmaydi, chunki hali biriktiriladigan plan/tashkilot ma'lumoti yo'q.
- Real autentifikatsiya/sessiya yo'q — barcha uchala platforma ham demo.

## Fayllar

- **Ko'chiriladi**: `owner/` → `business/` (barcha mavjud fayllar), `owner/owner-app.js` → `business/business-app.js`.
- **O'zgartiriladi** (ko'chirilgandan keyin, `business/` ichida): barcha `.html` fayllarda `<script src="owner-app.js">` → `<script src="business-app.js">`, `wlRenderOwnerShell(...)` chaqiruvlari → `wlRenderBusinessShell(...)`, `.owner-badge` matni "OWNER"→"BUSINESS", `<title>` matnlari.
- **O'zgartiriladi** (ildizda): `login.html`, `index.html` (havola matni+href), `i18n.js` (mavjud `owner_*` matnli kalitlar "Business"ga mos yangilanadi + yangi tizim uchun yangi kalitlar qo'shiladi).
- **Yangi**: `owner/login.html`, `owner/index.html`, `owner/organizations.html`, `owner/users.html`, `owner/plans.html`, `owner/owner-app.js`.
- `plan.md` — yangi bo'lim: bu ish (A+B bosqichi) + roadmap (3-5 bosqich hali qurilmagan deb belgilanadi).
