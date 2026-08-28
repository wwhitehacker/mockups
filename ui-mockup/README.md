# Compass — istalgan kompaniya uchun hodim portali (mockup)

Statik HTML/CSS/JS mockup. Backend yo'q, build kerak emas — `login.html` dan boshlang (kirish + kunlik kayfiyat oqimi), yoki istalgan boshqa `.html` faylni to'g'ridan-to'g'ri oching.

Compass biror bir kompaniyaga bog'liq emas — `mock-data.js` faylidagi yagona `WL_COMPANY` obyektini (nomi, domeni) o'zgartirish orqali istalgan ishxona o'z brendiga moslab ishlata oladi. Xodimlar, bo'limlar, badge/sertifikat, xona/qavat, loyihalar kabi barcha ma'lumotlar ham shu faylda — real tizimda bular API'dan keladi.

**To'liq texnik hujjat, sahifalar ro'yxati, dizayn qarorlari va ma'lumot modeli uchun — [`plan.md`](plan.md)ga qarang.** Bu fayl faqat qisqa kirish.

## Tezkor boshlanish

1. `login.html`ni brauzerda oching.
2. Istalgan login/parol kiriting (demo — real autentifikatsiya yo'q).
3. Agar bugungi kayfiyat hali belgilanmagan bo'lsa, kayfiyat so'raladi — birini tanlang.
4. Bosh sahifaga (`index.html`) o'tasiz. Sidebar orqali qolgan 27+ sahifani ko'ring.

## Sahifalar (qisqa)

Sidebar quyidagi bo'limlarga guruhlangan (batafsili `plan.md`da):

- **ASOSIY** — Bosh sahifa, Yangiliklar
- **ODAMLAR** — Xodimlar, Biriktirilgan hodimlar, Badge, Sertifikatlar
- **RIVOJLANISH** — Level Up, Feedback, Onboarding, Vakansiyalar
- **HAYOT** — Kalendar, Xonalar, So'rovlar, Chegirmalar, Mening jihozlarim
- **VOSITALAR** — Copilot, Company Hub
- **HR PANEL** — Inbox, Xodimlar (HR), Onboarding rejalari, Campus, Eslatmalar
- **BUXGALTERIYA** — Oyliklar, Davomat
- **BOSHQARUV** — Loyihalar, Hisobotlar, Kameralar

## Umumiy fayllar

- `styles.css` — dizayn tokenlari (rang, radius, shadow) va barcha komponentlar
- `mock-data.js` — yagona mock ma'lumot manbai (`WL_COMPANY`, xodimlar, badge, sertifikat, level-up, onboarding, campus, jihozlar, loyihalar, kameralar, news va h.k.)
- `i18n.js` — UZ/RU til lug'ati, til almashtirgich, til-bog'liq accessorlar (`wlRoleOf`, `wlBadgeName`, `wlBioOf`)
- `app.js` — umumiy shell (sidebar/topbar), avatar/ikon helperlari, org-chain, tab/modal/mood/yangiliklar-bubble logikasi, compass-spin loader, fayl-drop helper
- `plan.md` — loyihaning to'liq texnik hujjati (sahifalar, dizayn qarorlari, ma'lumot modeli, ochiq savollar)

## Dizayn qarorlari (eng muhimlari)

- Brend: indigo-violet asosiy rang; coral/amber aksent faqat badge/coin (gamifikatsiya) elementlarida ishlatiladi. Palitra jiddiy va muted — HR/ATS tizimlariga o'xshab.
- Avatarlar — `images/manX.jpg`/`womenX.jpg` haqiqiy fotosuratlar bilan (jinsiga mos), bosilsa katta dumaloq lightbox'da ochiladi; fallback — gradient/muted initsiallar.
- Bosh sahifa faqat "bugun kerak bo'ladigan" narsalarni ko'rsatadi; qolgani butun sahifa kengligidagi tab guruhida.
- Xonalar/Kameralar — 5 qavat, "bino ko'rinishidagi ramka" ichida, teskari tartibda (4-qavat tepada → yer osti pastda).
- Kirish (`login.html`) — demo autentifikatsiya + bugungi kayfiyat so'ralmagan bo'lsa, bosh sahifaga kirishdan oldin kayfiyat tanlash bosqichi; UZ/RU til almashtirgich bor.
- Til: `wlSetLang()` sahifani qayta yuklaydi — bu barcha dinamik kontentning tanlangan tilda to'liq sinxron chiqishini kafolatlaydi.
- Compass-spin loader — sahifa yuklanishi va saqlash/yangilash amallarida kompas ikonkasi aylanadi (brendga mos "kutish" animatsiyasi).
- Fayl yuklash zonalari (CV, Excel) — bosish yoki drag&drop bilan haqiqiy fayl tanlanadi, tanlangan fayl nomi ko'rsatiladi.
- HR/Buxgalteriya/Boshqaruv sahifalari sidebar'da alohida bo'limlar sifatida ko'rsatilgan — bu mockup'da permission tekshiruvi yo'q (real tizimda rolga qarab ko'rinadi).
