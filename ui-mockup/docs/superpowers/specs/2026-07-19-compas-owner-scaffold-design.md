# Compas Owner — skelet va kirish nuqtasi (1-qism) — dizayn

Sana: 2026-07-19

## Kontekst — nima uchun va qanday bo'laklarga bo'lingan

Hozirgi platforma (`index.html` va qolgan 28 sahifa) — xodimlar uchun kunlik foydalanish ilovasi. Foydalanuvchi alohida, ikkinchi bir boshqaruv platformasi so'radi — **Compas Owner** — bu birinchi platformani to'liq boshqaradi: sidebar'da qaysi bo'limlar ko'rinishi, rollar va ruxsatlar (RBAC: ko'rish/qo'shish, faqat-o'z/barcha-hodimlar ko'rinishi), lavozimlarga rol biriktirish, bino konfiguratsiyasi (qavatlar, xonalar-sig'imi, kameralar-integratsiyasi) va tashkilot uchun oldindan sozlanishi kerak bo'lgan boshqa hamma narsa.

Bu juda katta subsystema bo'lgani uchun mustaqil bo'laklarga bo'lindi:

1. **Skelet va kirish nuqtasi** (shu spec) — `owner/` papkasi, o'z shell'i, login'dan/bosh sahifadan havola, to'liq sidebar skeleti + "Tez orada" stub sahifalar.
2. RBAC yadrosi — Rollar CRUD, har bo'lim uchun ruxsatlar, Lavozimga Rol biriktirish.
3. 1-platforma bilan integratsiya — `hr-employees.html`dagi lavozim biriktirilganda rol avtomatik ishlashi, sidebar haqiqatan rolga qarab filtrlanishi.
4. Bino konfiguratsiyasi — qavatlar/xonalar/kameralar.
5. Boshqa tashkilot sozlamalari — 1-platformada ishni boshlashdan oldin kerak bo'ladigan qolgan barcha konfiguratsiya, `mock-data.js`dagi mavjud domenlar asosida:
   - Tashkilot profili (`WL_COMPANY` — nomi, domeni)
   - Badge & Sertifikat katalogi (turlari, peer/rasmiy, coin qiymati)
   - Jihoz turlari katalogi
   - Ariza/voqea turlari (Life events — Otpuska, O'z hisobidan ta'til, Jihoz so'rash va h.k. — qaysi turlar va qoidalari)
   - Chegirma hamkorlari katalogi
   - Company Hub havolalari (Website/Jira/Confluence/We-Learn va h.k.)
   - Onboarding shabloni (standart checklist bosqichlari)
   - Campus dasturi sozlamalari (yo'nalishlar, mentorlar puli)
6. `plan.md`ga hujjatlashtirish — har bosqichda yangilanadi (shu spec ham 2-qismni qo'shadi).

**Shu spec faqat 1-qismni qamrab oladi.** 2-6 qismlar keyinroq, mustaqil spec/plan/implementatsiya siklidan o'tadi.

## A) Fayl tuzilmasi

Yangi `owner/` papkasi, mavjud ildiz fayllarni nisbiy yo'l orqali qayta ishlatadi (`../styles.css`, `../mock-data.js`, `../i18n.js`, `../app.js`) — ikonalar (`wlIcon`), i18n (`wlT`, `wlSetLang`, `wlApplyI18n`), modal/tab helperlari, compass-spin loader va h.k. takrorlanmaydi.

Owner'ga xos yagona yangi JS fayl — `owner/owner-app.js`:
- `OWNER_NAV` — Owner sidebar tuzilmasi (pastga qarang, bo'lim C).
- `wlRenderOwnerShell(activeKey)` — `app.js`dagi `wlRenderShell()`ga o'xshash, lekin: (1) `OWNER_NAV`dan render qiladi, (2) topbar'da avatar/user-chip/qidiruv/qo'ng'iroq/yangiliklar bo'lmaydi (bu admin vositasi, xodim identifikatsiyasi emas) — faqat brend, "OWNER" yorlig'i, til almashtirgich va chiqish tugmasi, (3) sidebar brend blokida ham "OWNER" yorlig'i ko'rinadi.

Yangi HTML sahifalar:
- `owner/login.html` — mustaqil (shell'siz), `login.html`ning nusxasi (bo'lim B).
- `owner/index.html` — dashboard, `wlRenderOwnerShell('home')` chaqiradi.
- `owner/roles.html`, `owner/positions.html`, `owner/building.html`, `owner/settings.html` — har biri stub sahifa (bo'lim C).

## B) Kirish oqimi va vizual farqlash

`owner/login.html` — `login.html`ning split-screen shabloni (brend panel chapda, forma o'ngda, UZ/RU almashtirgich, demo — istalgan login/parol). Farqlar:
- **Kayfiyat bosqichi yo'q** — "Kirish" bosilgandan so'ng to'g'ridan-to'g'ri `owner/index.html`ga o'tadi (loader flash bilan, `wlWithLoader` naqshi).
- Brend panelida (va Owner shell'ining sidebar-brend blokida) yangi `.owner-badge` klassi — kichik, muted pill (`background: var(--slate-50)`/quyuqroq variant brend panelida, harflar "OWNER"), **amber/coral ishlatilmaydi** (plan.md qoidasi: bu rang faqat badge/coin gamifikatsiyasida).
- Sarlavha/tagline matni Owner platformasiga mos (`owner_login_h1`/`owner_login_tagline` i18n kalitlari), lekin bir xil `WL_COMPANY.name` dinamik o'qiladi (kompaniyaga bog'liq hardcode yo'q — bu loyihaning asosiy printsipi).

**Havolalar:**
- `login.html` — mavjud "demo hint" paragrafi ostiga kichik havola: `owner_login_link` matni ("Compas Owner sifatida kirish →"), `href="owner/login.html"`.
- `index.html` — sahifa kontentining (`<main class="page">` ichidagi oxirgi elementdan keyin) eng pastida, kichik muted matn+havola: xuddi shu `owner_login_link` matni, xuddi shu `href="owner/login.html"`. Boshqa 28 sahifada bu havola ko'rinmaydi (foydalanuvchi aniq shunday so'radi).

`owner/`dagi chiqish tugmasi (`wlRenderOwnerShell`ning topbar'idagi eshik ikonkasi) `owner/login.html`ga qaytaradi (Owner platformasining o'z mustaqil "sessiyasi", asosiy platforma bilan aralashmaydi — ikkalasi ham demo, real auth yo'q).

## C) Sidebar va dashboard

`OWNER_NAV` tuzilmasi:

| Bo'lim | Punkt | Sahifa | Holat |
|---|---|---|---|
| BOSH SAHIFA | Bosh sahifa | `index.html` | To'liq (dashboard) |
| RUXSATLAR | Rollar va ruxsatlar | `roles.html` | Stub |
| RUXSATLAR | Lavozimlarga rol biriktirish | `positions.html` | Stub |
| TASHKILOT | Bino konfiguratsiyasi | `building.html` | Stub |
| TASHKILOT | Tashkilot sozlamalari | `settings.html` | Stub |

**Dashboard (`owner/index.html`)** — brend sarlavha ("Compas Owner — boshqaruv paneli") + 4 ta kartadan iborat grid (`roles`/`positions`/`building`/`settings` har biri uchun bitta karta: ikonka, sarlavha, bir jumlali tavsif, "Tez orada" chip agar stub bo'lsa) — bosilsa tegishli sahifaga o'tadi.

**Stub sahifalar** (`roles.html`, `positions.html`, `building.html`, `settings.html`) — bir xil qolip: `wlRenderOwnerShell(key)` + sahifa sarlavhasi + bitta `.card` ichida markazlashtirilgan bo'sh-holat bloki (ikonka + "Bu bo'lim keyingi bosqichda quriladi" + o'sha bo'limda nima bo'lishi rejalashtirilganining 1-2 jumlali tavsifi, mavjud `project_no_stoppers`-uslubidagi bo'sh-holat vizual naqshiga mos).

Barcha yangi UI matnlari (nav punktlari, sarlavhalar, tugmalar, stub matnlari) `i18n.js`ga `owner_*` prefiksli kalitlar sifatida qo'shiladi, UZ/RU ikkalasi ham to'ldiriladi (loyihaning i18n siyosatiga mos — chrome matni har doim ikki tilli).

## Qamrov chegaralari (ataylab)

- RBAC, lavozim-rol bog'lash, bino konfiguratsiyasi, boshqa sozlamalarning **haqiqiy funksionalligi** shu spec doirasida emas — faqat stub/placeholder. Keyingi sub-loyihalar to'ldiradi.
- `owner/` sahifalari hozircha 1-platformaning haqiqiy nav-ko'rinishiga (`WL_NAV`) ta'sir qilmaydi — bu 3-sub-loyihada (integratsiya) qo'shiladi.
- Real autentifikatsiya/sessiya boshqaruvi yo'q — ikkala platforma ham demo (istalgan login/parol).

## Fayllar

- Yangi: `owner/login.html`, `owner/index.html`, `owner/roles.html`, `owner/positions.html`, `owner/building.html`, `owner/settings.html`, `owner/owner-app.js`.
- Modify: `login.html` (havola qo'shiladi), `index.html` (pastki havola qo'shiladi), `i18n.js` (`owner_*` kalitlar), `styles.css` (`.owner-badge` va stub bo'sh-holat uchun kichik qo'shimcha stillar, agar mavjud naqshlar yetmasa), `plan.md` (yangi "Compas Owner" bo'limi — roadmap + shu 1-qismning holati).
