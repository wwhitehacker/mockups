# ADM boshqaruv platformasi — mockup

Bitta HTML fayl (`index.html`), `template_retail.html` dizayn tizimi (ranglar, sidebar/topbar shell, `.card`, `.pill`, `.data-table`, `.filter-panel`, `.tab-bar`, `.modal`, `.kv-grid`) asosida qurilgan statik mockup. Backend yo'q — barcha ma'lumotlar JS massivlarida (mock data).

## Kontekst
- ADM = mijozlar naqd pul kirim qiladigan (hisob/karta) apparat.
- Moliyaviy qism: har bir kirim tranzaksiya sifatida kuzatiladi.
- Texnik qism: integratsiyadan keladigan holat ma'lumotlari (`tech-json.jpg` namunasi asosida): status, lastConnect, lastPayment, address (seriya raqami emas, jismoniy manzil sifatida ishlatildi), cassette hajmi/to'lganligi, sensor1 (tashqi eshik), sensor2 (seyf eshik), sensorCase (kasseta bor/yo'q), isWorkApp, sorterStatus, bankName (region).
- Xarita: hozircha shart emas. Manzil bosilganda modal ochilib, Yandex Navigatorda ochish havolasi (lat/lng asosida) beriladi.
- Yetkazish: faqat local HTML fayl, Artifact sifatida nashr qilinmaydi.

## Navigatsiya (7 bo'lim, v1.1 dan)
1. Boshqaruv paneli (umumiy dashboard)
2. Tranzaksiyalar (moliyaviy)
3. Texnik monitoring (ADM texnik holat kartalari)
4. Qurilmalar (ADM identifikatsiya ma'lumotlari — nomi/kod/manzil/holat)
5. Sozlamalar (filial + mas'ul shaxs biriktirish — versiyalanadigan, tasdiqlash workflow'i bilan)
6. Foydalanuvchilar
7. Rollar

## ADM data modeli
```
id, name, uniqueCode, filial, region, address, lat, lng, responsiblePerson,
status (Active/Offline/Error), lastConnect, lastPayment,
sorterStatus, sensor1, sensor2, sensorCase, isWorkApp,
cassetteMaxSize, cassetteFillSize, printerStatus
```
`filial`/`responsiblePerson` — Qurilmalar obyektida "joriy effektiv qiymat" sifatida saqlanadi, lekin haqiqiy manba **Sozlamalar** hujjatlari (pastga qarang).

## Sozlamalar (Settings) modeli — v1.1
```
id, admId, filial, person, status (draft|approved|cancelled), createdAt, approvedAt
```
- Bitta ADM uchun bir nechta sozlama yozuvi bo'lishi mumkin (tarix sifatida saqlanadi).
- Faqat **approved** holatidagi yozuv kuchda hisoblanadi va ADM.filial/person shundan olinadi.
- "Tasdiqlash" bosilganda: shu ADM ning oldingi `approved` yozuvi avtomatik `cancelled` ga o'tadi (bir vaqtda faqat bitta faol sozlama).
- Yangi ADM qo'shilganda boshlang'ich sozlama avtomatik `approved` holatda yaratiladi; keyingi o'zgarishlar esa "Sozlamalar" bo'limida yangi `draft` yozuv orqali amalga oshiriladi va tasdiqlash talab qilinadi.

## Tranzaksiya bosqichlari (steps) — v1.1
Har bir tranzaksiyada `steps: {clientInput, systemReceived, bankSent, reason, failStage}`:
- Muvaffaqiyatli: barcha 3 bosqich ham to'ldirilgan.
- Kutilmoqda: faqat tizimga kelgan, bank javobi kutilmoqda.
- Muvaffaqiyatsiz: `failStage` ("system" yoki "bank") qaysi bosqichda rad etilganini bildiradi, `reason` matn sifatida ko'rsatiladi. Jadvalda qator och qizil fonda, "Qayta yuborish" tugmasi orqali qayta ishga tushirish mumkin (mock: darhol muvaffaqiyatli holatga o'tadi).

## Sahifalar tarkibi
- **Texnik monitoring**: kartochkalar grid (butun kartaga bosilsa to'liq ma'lumot modal ochiladi: barcha maydonlar + Yandex Navigator havolasi). Filtr: viloyat/tuman, filial, holat, qidiruv (nomi/unikal raqam).
- **Qurilmalar**: jadval (nomi, unikal raqam, manzil, joriy filial, joriy mas'ul shaxs, texnik holat) + "ADM qo'shish" modal (identifikatsiya + boshlang'ich sozlama). Tahrirlashda filial/person maydonlari ko'rsatilmaydi — "Sozlamalar tarixini ko'rish" tugmasi orqali yo'naltiriladi.
- **Sozlamalar**: jadval + status-tab (Barchasi/Loyiha/Tasdiqlangan/Bekor qilingan) + "Yangi sozlama" modal. Loyiha qatorida Tasdiqlash/Bekor qilish tugmalari.
- **Tranzaksiyalar**: stat-tile'lar + status-tab (Barchasi/Muvaffaqiyatli/Kutilmoqda/Muvaffaqiyatsiz) + jadval (ADM/filial/turi filtri, Sabab ustuni, Qayta yuborish). Qatorga bosilganda bosqichlar (timeline) modal.
- **Foydalanuvchilar**: jadval (F.I.Sh, rol, telefon, filial, oxirgi kirish) + "+ Foydalanuvchi" modal. Bloklash funksiyasi olib tashlandi (v1.1).
- **Rollar**: alohida sahifa — 4 ta rol kartasi (Administrator, Mintaqa rahbari, Texnik xodim, Operator) va ularning vakolatlari.
- **Boshqaruv paneli**: 6 ta stat-tile (jami ADM, faol/aloqa yo'q/xatolik, bugungi tushum, muammoli qurilmalar, kutilayotgan sozlamalar, bugungi muvaffaqiyatsiz), so'nggi tranzaksiyalar, muvaffaqiyatsiz tranzaksiyalar (qayta yuborish bilan), ogohlantirishlar, filiallar bo'yicha tushum reytingi, qurilmalar holati taqsimoti.

Mock hajm: 14 ADM, 42 tranzaksiya, 8 foydalanuvchi, 17 sozlama yozuvi (14 approved + 3 draft).

## Bosqichlar

- [x] Kontekst tadqiqoti (template_retail.html, tech-json.jpg)
- [x] Dizayn muhokamasi va tasdiqlash
- [x] HTML skelet: sidebar/topbar shell, 5 nav-item, view container — `index.html`
- [x] Mock data: 14 ta ADM, 42 ta tranzaksiya, 8 ta foydalanuvchi, 10 ta filial
- [x] Boshqaruv paneli sahifasi (stat-tile'lar, so'nggi tranzaksiyalar, ogohlantirishlar)
- [x] Texnik monitoring sahifasi (kartalar, sensor indikatorlar, kasseta progress-bar, manzil→Yandex Navigator modal)
- [x] Qurilmalar sahifasi (CRUD: qo'shish/tahrirlash/o'chirish modal, DeviceSettings maydonlari)
- [x] Tranzaksiyalar sahifasi (jadval, filtrlar, stat-tile'lar)
- [x] Foydalanuvchilar/Rollar sahifasi (jadval, tab, +qo'shish modal, 4 ta rol kartasi)
- [x] Umumiy tekshiruv — Edge headless orqali barcha sahifalar render qilindi, JS xatoliklari yo'q, 14 karta/qatorlar to'g'ri chiqdi

## v1.1 qo'shimchalari
- [x] Tranzaksiya bosqichlari (timeline modal): Mijoz kiritgan → Tizimga kelgan → Markaziy bankka yuborilgan
- [x] Tranzaksiyalar sahifasida holat bo'yicha tab-bar (dropdown o'rniga)
- [x] Muvaffaqiyatsiz tranzaksiyalar: och qizil qator, Sabab ustuni, "Qayta yuborish" tugmasi
- [x] Texnik karta bosilganda to'liq ma'lumotli modal (avvalgi kichik manzil-modal o'rniga)
- [x] Texnik monitoringda Viloyat/tuman filtri qo'shildi (Filial filtriga qo'shimcha)
- [x] Qurilmalar va Sozlamalar alohida sidebar bo'limlariga ajratildi, tasdiqlash workflow'i bilan
- [x] Foydalanuvchilarda bloklash funksiyasi olib tashlandi
- [x] Rollar alohida sidebar bo'limiga ko'chirildi
- [x] Dashboard kengaytirildi: 6 stat-tile, muvaffaqiyatsiz tranzaksiyalar kartasi, filial reytingi, qurilma holati taqsimoti
- [x] Sinov: JS sintaksis tekshiruvi + Edge headless render (barcha jadval/karta sonlari, undefined/NaN yo'qligi tasdiqlandi)

## v1.2 qo'shimchalari
- [x] Tranzaksiyalar filtriga "Sanadan" / "Sanagacha" (date range) va "Tozalash" tugmasi qo'shildi

## v1.3 qo'shimchalari
- [x] Tranzaksiyalar sahifasida ko'rinish almashtirgich (view-toggle): "Ro'yxat" (jadval) / "ADM bo'yicha" (kartalar)
- [x] "ADM bo'yicha" ko'rinishda har bir ADM uchun karta — muvaffaqiyatli/muammoli soni va jami summa
- [x] Kartaga bosilganda o'sha ADM ning tranzaksiyalari alohida modalda (joriy filtrlar bilan) chiqadi, qatorga bosilsa mavjud tranzaksiya-tafsilot modaliga o'tadi (ichma-ich modal)
- [x] Ikkala ko'rinish ham mavjud filtrlar (ADM, filial, turi, sana oralig'i, holat-tab) bilan ishlaydi

## v1.4 qo'shimchalari
- [x] Texnik monitoring: muammoli/qop to'lgan kartalar endi yengil och qizil fonda (background, avval faqat border qizil edi)
- [x] Texnik monitoringga 3 ta tab: Hammasi / Qop to'lgan (kasseta ≥90%) / Muammo bor (texnik status/sensor/dastur muammosi)
- [x] Yangi **Inkasatsiya** subsystem (Moliya ostida, 3 alohida sidebar bo'limi):
  - **Inkasatsiya**: hujjatlar GetList (ADM, sana, turi, guruh kodi, miqdor, holat), status-tab (Yaratildi/Guruh biriktirildi/Yo'lda/Bajarildi/Bekor qilindi), ADM/filial/turi filtri
  - Turi (To'ldirish/Bo'shatish/Bo'shatib-to'ldirish) ADM ning joriy `sensorCase` (qop bor/yo'q) holatiga qarab cheklanadi
  - Hujjat yaratishda kupyura (valyuta+nominal+soni) qatorlari qo'shish imkoniyati
  - Har bir hujjatga avtomatik 8 xonali plomba raqami beriladi
  - Guruh biriktirish: faol maxsus guruhlar ro'yxatidan tanlash (modal)
  - Workflow tugmalari: Guruh biriktirish → Yo'lga chiqarish → Yakunlash / Bekor qilish; Yakunlashda ADM ning `sensorCase`si avtomatik yangilanadi
  - Row bosilganda to'liq detail-modal (plomba, kupyuralar jadvali, guruh/transport ma'lumoti); "Tarix" tugmasi — bosqichlar orasidagi vaqt bilan node-timeline modal
  - **Maxsus guruhlar**: guruh yaratish (nomi, a'zolar checkbox, doimiy/vaqtinchalik, transport). Vaqtinchalik guruh faqat yaratilgan kuni faol, ertasi kuni "Muddati o'tgan" bo'lib qoladi (ro'yxatda saqlanadi)
  - **Transport**: alohida ro'yxat, guruhlarga biriktiriladi
  - Mock: 9 ta inkasatsiya hujjati (turli holatlarda), 4 ta guruh (2 doimiy + 1 bugungi vaqtinchalik + 1 muddati o'tgan namuna), 4 ta transport

## Diqqat — sinov holati (v1.4)
Bu safar muhitda Edge headless render vositasi ishlamay qoldi (oddiy bo'sh HTML faylda ham natija bermadi — bu muhitning umumiy muammosi, mening o'zgarishlarimga bog'liq emas). Shuning uchun tekshirish faqat quyidagilar bilan chegaralandi:
- JS sintaksis tekshiruvi (node --check) — muvaffaqiyatli
- HTML teglar balansi (div/section/table/button/select va h.k.) — barchasi mos
- Barcha ID/atribut nomlarini qo'lda solishtirib chiqish (JS dagi getElementById chaqiruvlari va HTML dagi id larning mosligini)

Brauzerda haqiqiy render/klik sinovi qilinmadi — birinchi ochganingizda Inkasatsiya/Maxsus guruhlar/Transport bo'limlarini sinab ko'rishni tavsiya qilaman.

## v1.5 qo'shimchalari
- [x] Brend nomi "ADM MANAGEMENT" ga o'zgartirildi, "Boshqaruv platformasi" so'zi olib tashlandi (sidebar brand + `<title>`)
- [x] "Tranzaksiyalar" bo'limi "Moliyaviy operatsiyalar" deb o'zgartirildi (nav + sarlavha + TITLES)
- [x] Moliyaviy operatsiyalar sahifasida "ADM bo'yicha" (card) ko'rinishi endi **default** — "Ro'yxat" ikkinchi o'ringa o'tdi
- [x] Texnik monitoring va ADM-card larda har bir ADM uchun unikal 3 xonali qisqa kod (`#341` uslubida, unikal kod oxirgi 3 raqami) ko'rinadi
- [x] ADM bo'yicha tranzaksiyalarni bloklash: har bir ADM-kartada "Operatsiyalarni to'xtatish/Blokdan chiqarish" tugmasi + bloklangan holat lentasi; List ko'rinishida ADM filtri tanlanganda xuddi shu funksiya uchun tugma view-actions'da chiqadi
- [x] Asosiy "+ qo'shish/yaratish" tugmalariga (ADM, sozlama, foydalanuvchi, hujjat, guruh, transport) doira-ichida-plyus ikonkasi qo'shildi; PDF/Excel tugmalariga fayl ikonkasi qo'shildi
- [x] Texnik monitoring va Tranzaksiyalar-card dizayni professionallashtirildi: hover'da ko'tarilish animatsiyasi, yumshoqroq soyalar, qisqa-kod badge, bloklangan karta uchun lenta belgisi
- [x] **To'liq RU/UZ til almashtirish** — topbar'da UZ/RU tugmasi:
  - ~260 ta noyob so'z/ibora lug'ati (sidebar, sarlavhalar, jadval ustunlari, filtr yorliqlari, tugmalar, modal sarlavha/maydonlari, status/tur yorliqlari, rol tavsiflari va vakolatlar ro'yxati)
  - Matn tugunlarini aniq moslik bo'yicha tarjima qiluvchi mexanizm — HTML belgilariga alohida `data-i18n` atribut qo'shish shart emas, shuning uchun JS render funksiyalari o'zgarishsiz qoldi
  - Sonli composite iboralar uchun (masalan "14 ta yozuv", "3 daqiqa oldin", "Umumiy sonning 42%") alohida regex-asosidagi ikki tomonlama tarjima qoidalari
  - `MutationObserver` orqali kelajakda qayta render bo'ladigan barcha dinamik kontent (jadval qatorlari, kartalar, modal) RU tanlanganda avtomatik tarjima qilinadi
  - UZ↔RU orqaga qaytish (round-trip) to'liq qo'llab-quvvatlanadi

## Til almashtirish — bilingan chegaralar (shaffoflik uchun)
To'liq qamrov so'ralgan va deyarli barcha interfeys qamrab olindi, lekin quyidagi juda kichik, kam ko'rinadigan joylar hali ham faqat o'zbekcha qolishi mumkin (murakkab composite matnlar, masalan sana+sabab bitta matn tugunida birlashgan holatlar):
- Dashboarddagi ogohlantirish qatorida "Aloqa yo'q (X daq. oldin)" shaklidagi qavs ichidagi vaqt
- Texnik detail modalidagi kasseta sarlavhasi "Kasseta to'lganligi (9200 / 20000)" dagi son qismi bilan bitta qatorda
- Inkasatsiya tarixidagi harakat qatoridagi ixtiyoriy izoh (guruh nomi/summasi kabi) — bu baribir ma'lumot, tarjima qilinmasligi kutilgan
- Toast (bildirishnoma) xabarlari — dinamik ma'lumot bilan aralashgani uchun

## Diqqat — sinov holati (v1.4–v1.5)
Bu muhitda Edge headless render vositasi ishlamay qoldi (oddiy bo'sh HTML faylda ham natija bermadi — bu muhitning umumiy muammosi). Shuning uchun tekshirish quyidagilar bilan chegaralandi:
- JS sintaksis tekshiruvi (node --check) — muvaffaqiyatli
- HTML teglar balansi (div/section/table/button/select/span va h.k., barcha son mos)
- Til almashtirish mexanizmi standalone Node skript orqali sinovdan o'tkazildi (UZ→RU, RU→UZ, round-trip) — barcha namunalar to'g'ri ishladi
- Barcha ID/atribut nomlarini qo'lda solishtirib chiqish

Brauzerda haqiqiy render/klik sinovi qilinmadi. Birinchi ochganingizda UZ/RU tugmasini, ADM-card blocklash va yangi ikonka/nom o'zgarishlarini sinab ko'rishni tavsiya qilaman.

## v1.6 — to'liq ikonka pass
Foydalanuvchi "+" tugmalaridan tashqari boshqa tugmalarda ikonka yo'qligini payqadi. Barcha amaliy tugmalarga (tab/filtr chip'lardan tashqari) mos SVG ikonka qo'shildi: Saqlash/Yaratish (✓), Bekor qilish/Yopish (✕), Tahrirlash (qalam), O'chirish (savat), Ko'rish (ko'z), Qayta yuborish (yangilash strelkasi), Tasdiqlash (✓), Tarix (soat), Sozlamalar/Sozlamalar tarixi (tashqi havola strelkasi), Guruh biriktirish (odam+), Yo'lga chiqarish (o'ng strelka), Yakunlash (✓ doira), Operatsiyalarni to'xtatish/Blokdan chiqarish (qulf), Tozalash (✕ doira), Qator qo'shish (+ doira). Status-tab va til (UZ/RU) tugmalari ataylab ikonkasiz qoldirildi (filtr-chip uslubi, ilova bo'ylab izchil).

## v1.7 qo'shimchalari
- [x] Sozlamalar bo'limidan "Loyiha" tab olib tashlandi (Barchasi/Tasdiqlangan/Bekor qilingan qoldi)
- [x] Inkasatsiya "Hujjat tarixi" — endi o'ng tomondan sirg'aluvchi **drawer** panel (`.drawer` klassi, markazdagi kichik modal emas)
- [x] Tarix ichida o'tgan vaqt (masalan "Oldingi bosqichdan 45 daqiqa o'tgan") endi ikkita node orasidagi bog'lovchi chiziq yonida alohida pill sifatida ko'rinadi, node ichida pastda emas
- [x] Sidebar'ga yig'ish/yoyish (collapse) tugmasi qo'shildi — bosilganda faqat iconlar qoladi (template_retail.html'dagi yondashuv), matn/nav-label/badge yashiriladi, grid-column kengligi 236px↔64px animatsiyalanadi
- [x] "ADM MANAGEMENT" ostida kichikroq shriftda "UzInkass" yozuvi qo'shildi
- [x] Moliyaviy operatsiyalar ko'rinish-almashtirgichiga uchinchi variant — **"Xaritadan ko'rish"** (hozircha `disabled`, implementatsiya keyinroq)

## v1.8 qo'shimchalari
- [x] Sidebar endi 3 xil holatda ishlaydi (template_retail.html'dagi yondashuv): to'liq yoyilgan, doimiy yig'ilgan (faqat iconlar), va yig'ilgan holatda sichqoncha ustiga olib borilganda vaqtincha to'liq ko'rinish (hover-peek). Yig'ilgan/yoyilgan holat `localStorage`da saqlanadi.
- [x] **Dark mode** — topbar'da quyosh/oy ikonkali tugma, `data-theme="dark"/"light"` orqali qo'lda almashtiriladi (tizim (OS) sozlamasidan mustaqil, xohlagan vaqtda bekor qilinishi mumkin)
- [x] Topbar'da bugungi sana + hafta kuni chiqadigan chip qo'shildi ("Payshanba, 27-avgust 2026" uslubida), RU tilida to'g'ri tarjima qilinadi ("Четверг, 27 августа 2026")
- [x] Admin-chip (topbar, o'ng tomonda) endi F.I.Sh dan tashqari lavozim VA qaysi filialga tegishli ekanligini ham ko'rsatadi

## v1.9 — sidebar Card/Ro'yxat ko'rinish toggle
Foydalanuvchi skrinshot bilan aniqlashtirdi: sidebar pastida kichik 2 iconli (grid va list) toggle bo'lib, u sidebar navigatsiyasining o'zini "Card" (3 ustunli icon-grid, matnsiz/kichik matnli kvadrat kartalar) va "Ro'yxat" (joriy vertikal ro'yxat) ko'rinishlari orasida almashtiradi.
- [x] Sidebar pastiga (nav bilan sidebar-foot orasiga) grid/list icon-toggle qo'shildi
- [x] "Card" bosilganda `#nav` elementi 3 ustunli grid'ga aylanadi — har bir nav-item kvadrat karta ko'rinishida, nav-label guruh sarlavhalari yashiriladi
- [x] Holat `localStorage`da saqlanadi (`admNavView`)
- [x] Sidebar yig'ilgan (collapsed) holatda bu toggle avtomatik yashiriladi, chunki 64px kenglikda grid ko'rinish mumkin emas

## v2.0 — sidebar/topbar rangini asosiy oynaga moslashtirish
- [x] Tooltip clipping bug tuzatildi: `.sidebar`/`.nav`dagi `overflow:hidden` tashqi CSS-tooltipni kesib yuborayotgan edi — endi `position:fixed`, `document.body`ga bog'liq JS-tooltip (oldingi javobda qilingan)
- [x] Card rejimida yig'ish/yoyish ring-tugmasi butunlay yashirilgan (`display:none`) — endi faqat pastdagi grid/list toggle qoladi
- [x] Topbar (header) fon rangi endi shaffof/"frosted glass" — `color-mix()` orqali sidebar rangining ~72% xiraligi + `backdrop-filter:blur` (orqadagi kontent xira ko'rinib turadi)
- [x] **Katta o'zgarish**: `--side-bg`, `--side-bg-active`, `--side-border`, `--side-text`, `--side-text-dim`, `--side-accent` endi mustaqil qattiq (dark teal) qiymatlar emas, balki asosiy tizim ranglariga (`--bg`, `--surface`, `--border`, `--text`, `--text-dim`, `--brand`) alias qilingan — natijada sidebar/topbar avtomatik yorug'/qorong'i rejimga mos keladi va asosiy oyna bilan deyarli bir xil rangda
- [x] Sidebar o'ng chegara chizig'i olib tashlandi (`border-right:none`) — asosiy oyna bilan uzluksiz birikadi
- [x] Topbar'dagi barcha oldingi `rgba(255,255,255,...)` (faqat qorong'i fon uchun mo'ljallangan) elementlar (`date-chip`, `icon-btn`, `lang-toggle`, `admin-chip`) `var(--surface-2)`/`var(--border)` ga o'tkazildi — yangi yorug' fonga mos kontrastli chiqadi

## v2.1 — Tarix vaqti, Transport sozlamalari, Guruh workflow, icon-only amallar
- [x] Moliyaviy operatsiyalar → tranzaksiya modalidagi "Bosqichlar" endi Inkasatsiya tarixi bilan bir xil uslubda — o'tgan vaqt node'lar orasida alohida ko'rinadi
- [x] **Transport** bo'limi 2 tabga bo'lindi: **Transportlar** (mavjud ro'yxat, endi "Joriy haydovchi"/"Joriy mas'ul shaxs" ustunlari bilan) va **Transport sozlamalari** (yangi — har bir biriktirish yozuvi: transport, haydovchi, mas'ul shaxs, sana; "+ Sozlama biriktirish" modali orqali qo'shiladi)
- [x] **Maxsus guruh** endi oddiy spravochnik emas, balki **status'li hujjat**: yangi guruh "Loyiha" holatida yaratiladi, faqat "Tasdiqlangan" guruhlar Inkasatsiyada biriktirish uchun faol hisoblanadi (`isGroupActive` endi status'ni ham tekshiradi). Jadvalda status-tab (Barchasi/Tasdiqlangan/Bekor qilingan) va Loyiha qatorlar uchun Tasdiqlash/Bekor qilish amallari qo'shildi
- [x] Guruhlar jadvalida biriktirilgan transport endi mashina ikonkasi bilan chiqadi
- [x] **Barcha GetList jadvallaridagi amallar tugmalari** (Tahrirlash, O'chirish, Sozlamalar, Tasdiqlash, Bekor qilish, Qayta yuborish, Ko'rish, Guruh biriktirish, Yo'lga chiqarish, Yakunlash, Tarix) endi **faqat ikonka** — matn olib tashlandi, sichqoncha ustiga borilganda `title` orqali vazifasi tooltip sifatida chiqadi (Qurilmalar, Sozlamalar, Tranzaksiyalar, Foydalanuvchilar, Guruhlar, Inkasatsiya jadvallarida)

## v2.2 — Logo va vaqt formati
- [x] `logo.jpg` haqiqiy JPEG bo'lib chiqdi, orqa fondagi "shaffof" katakcha naqsh rasmning o'ziga singib ketgan edi (JPEG'da shaffoflik bo'lmaydi). PowerShell + .NET `System.Drawing` (`LockBits`) orqali piksel darajasida qayta ishlandi: kulrang/oq katakcha (R≈G≈B, yorug') piksellar shaffof qilib olib tashlandi, shield chegarasiga qadar kesildi, 200x226px'ga kichraytirildi va `logo-small.png` sifatida saqlandi
- [x] Logo sidebar'dagi "AM" matn belgisi o'rniga base64 (`data:image/png;base64,...`) sifatida `<img>` orqali joylashtirildi — fayl hali ham bitta o'zi to'liq HTML
- [x] Tarix/Bosqichlar orasidagi vaqt endi soniyalarda (masalan "45 s"), 1 soniyadan kichik bo'lsa kasr sifatida ("0.450 s") chiqadi; katta oraliqlar hali ham daqiqa/soat/kun sifatida ko'rinadi. RU tarjima naqshi ham yangilandi va standalone test bilan tekshirildi (soniya/kasr-soniya/daqiqa/soat/kun — barchasi round-trip ishladi)

## v2.3 — Moliyaviy operatsiyalarda Xaritadan ko'rish (Leaflet + OpenStreetMap)
- [x] `Leaflet 1.9.4` CDN orqali ulandi (`unpkg.com`) — bepul, ochiq manba kutubxona, internet talab qiladi (mahalliy faylda ochilganda)
- [x] "Xaritadan ko'rish" tugmasi endi yoqilgan (avval `disabled` edi)
- [x] O'zbekiston markazida (41.3, 64.6, zoom 6) OSM plitalari bilan interaktiv xarita, joriy filtrlarga (ADM/filial/turi/sana/holat) mos ADM lar `L.circleMarker` sifatida joylashtirilgan
- [x] Marker rangi holatga qarab: bloklangan=qizil, muammoli tranzaksiyasi bor=sariq, normal=brend rangi (CSS o'zgaruvchilaridan dinamik olinadi — yorug'/qorong'i rejimga mos)
- [x] Har bir marker popup'ida ADM nomi/kodi/filiali, muvaffaqiyatli/muammoli soni, jami summa va "Batafsil" tugmasi (mavjud ADM-tranzaksiya modalini ochadi)
- [x] Xarita `display:none` holatida emasligini ta'minlab, faqat birinchi marta "Xaritadan ko'rish" bosilganda ishga tushiriladi (lazy init), keyingi almashtirishlarda `invalidateSize()` chaqiriladi
- [x] Yangi matnlar (Batafsil, popup yorliqlari, OSM atributsiyasi) i18n lug'atiga qo'shildi

## Diqqat
Xarita plitalari `tile.openstreetmap.org`dan internet orqali yuklanadi — fayl endi to'liq offline-mustaqil emas (avvalgi hamma narsa mock/local edi). Headless brauzer testi bu muhitda ishlamagani uchun xaritaning haqiqiy render/tile-yuklanishini vizual tekshira olmadim — birinchi ochganingizda internet mavjudligini va xarita to'g'ri chiqishini tekshirib ko'ring.

## v2.4 — Xarita alohida bo'lim, guruh jonli kuzatuvi, marker raqami, z-index tuzatildi
- [x] Xarita endi Moliyaviy operatsiyalar ichidagi tab emas — sidebar'da alohida "Xarita" bo'limi (Dashboard'dan keyin)
- [x] Ichida 2 ta tab: **Texnik** (texnik holat: Faol/Diqqat/Muammoli, kasseta va aloqa ma'lumoti bilan) va **Moliyaviy** (har bir ADM bo'yicha muvaffaqiyatli/muammoli tranzaksiya va summa) — status-tab filtrlari olib tashlandi, oddiy 2 ko'rinish
- [x] Har bir marker endi rangli doira ichida ADM ning **qisqa unikal raqami** (masalan #341) bilan chiqadi — shunchaki yashil/qizil nuqta emas (`L.divIcon`)
- [x] Muammoli/bloklangan ADM markerlari endi **qizil rangda yonib-o'chib** turadi (CSS pulse animatsiyasi)
- [x] **Inkasatsiya guruhlarining joriy joylashuvi** xaritada 🚚 belgisi bilan ko'rinadi (faqat tasdiqlangan va faol guruhlar) — har 4 soniyada mock joylashuv sal siljib, "jonli kuzatuv" effekti beradi (faqat Xarita bo'limi ochiq bo'lganda ishlaydi)
- [x] Mock ADM lar soni 14 dan **28 taga** oshirildi (Xorazm, Navoiy, Sirdaryo va boshqa yangi shaharlar/filiallar qo'shildi)
- [x] **Modal z-index xatosi tuzatildi**: barcha modal/overlay/drawer endi juda yuqori z-index (9000+) — Leaflet xaritasining ichki elementlaridan (maksimal ~700) ustida chiqishi kafolatlanadi

## v2.5 — Xarita filtrlari va guruh tafsiloti
- [x] Xarita bo'limiga filtr-panel qo'shildi: **ADM qidiruv** (nomi/unikal raqami), **Guruh qidiruv** (nomi/kodi)
- [x] **4 ta rang checkbox** (Barchasi/Yashil/Sariq/Qizil) — tanlangan ranglardagi ADM markerlarigina ko'rinadi, ikkala (Texnik/Moliyaviy) rejimda ham ishlaydi
- [x] Inkasatsiya guruh markerining popup'ida endi: unga biriktirilgan **jarayondagi hujjat** bor-yo'qligi ko'rinadi ("🔄 Jarayonda: [ADM]" yoki "Hozir biriktirilgan hujjat yo'q")
- [x] "Guruh tafsiloti" tugmasi — yangi modal ochadi: guruh tarkibi (a'zolar soni, transport+davlat raqami, turi, holati) va shu guruhga tegishli **barcha inkasatsiya hujjatlari** ro'yxati (bosilsa mavjud hujjat-tafsilot modaliga o'tadi)
- [x] Modal ichma-ich ochilish tartibi tuzatildi: mapgroupdetail → inkdetail → inkhist endi to'g'ri z-index bosqichlarida (9000 < 9010 < 9020)

## v2.6 — Xarita polish: tarjima, ixcham rang-chip, qidiruv-select
- [x] Xarita popup/label matnlaridagi tarjima kamchiliklari tuzatildi: "Holat:", "Kasseta:", "Oxirgi aloqa:", "Transport:", "Jarayonda:" endi alohida izolyatsiya qilingan va lug'atga qo'shilgan (standalone test bilan tekshirildi)
- [x] Rang-filtrlar checkbox+matn o'rniga **ixcham chip**ga aylantirildi: checkbox ko'rinmas, faqat rangli doira qoladi — tanlangan bo'lsa atrofida yupqa halqa, tanlanmagan bo'lsa xiralashadi (checkmark emas, atrofida)
- [x] "Barchasi" endi alohida pill-tugma (checkbox emas)
- [x] ADM va Guruh qidiruv maydonlari endi `<input list>` + `<datalist>` — tashqi ko'rinishda select kabi (mavjud variantlar ro'yxati chiqadi), lekin erkin yozish ham mumkin

## v2.7 — Kassa solishtiruvi (Sverka) jarayoni
Rus tilidagi "Sverka" tushunchasi — kassadagi haqiqiy pul bilan tizim yozuvlarini davriy solishtirish. O'zbekcha nom sifatida **"Kassa solishtiruvi"** tanlandi (Moliya guruhida, Moliyaviy operatsiyalardan keyin, alohida nav-bo'lim).
- [x] "Jarayonlarni vaqtincha to'xtatish" tugmasi — bosilganda ~1.4s "kutish" animatsiyasi (spinner), so'ng **barcha ADM lar** bo'yicha yangi amaliyotlar global tarzda to'xtatiladi (`globalOpsStopped`)
- [x] Shu payt **bitta hujjat** yaratiladi: oxirgi solishtiruvdan (yoki hech bo'lmasa boshidan) beri bo'lgan barcha muvaffaqiyatli tranzaksiyalar bo'yicha — holati **"Yaratildi"**
- [x] Hujjatda: yaratilgan sana, hujjat raqami (SVR-XXXX), valyuta bo'yicha umumiy summa, va **oxirgi qamrab olingan tranzaksiya** (ID + ADM + vaqt) — bu keyingi safar "davr boshlanishi" checkpoint sifatida ishlatiladi
- [x] GetList: hujjat, sana, umumiy summa, oxirgi tranzaksiya, holat, Ko'rish. "Ko'rish" — ADM lar bo'yicha taqsimot jadvali (nechta tranzaksiya, qancha summa) ochiladi
- [x] Hujjatni **"Tasdiqlash va yakunlash"** — jarayon yakunlanadi, barcha ADM lar qayta ishga tushadi (`globalOpsStopped=false`), keyingi safar shu hujjatning oxirgi tranzaksiyasidan boshlab yangi davr hisoblanadi
- [x] Moliyaviy operatsiyalar sahifasida **faqat ADM bo'yicha** to'xtatish imkoniyati qoladi (o'zgarishsiz) — u yerda "barchasini to'xtatish" tugmasi yo'q va bo'lmaydi ham; global to'xtatish faqat Kassa solishtiruvi bo'limida, va u yerda ishlab turganda Moliyaviy operatsiyalar sahifasida ogohlantirish banneri chiqadi
- [x] Mock: bitta oldindan tasdiqlangan "seed" hujjat (checkpoint uchun), standalone Node test bilan ma'lumot modeli (summalar, ADM taqsimoti) tekshirildi — hisob-kitoblar to'g'ri chiqdi

## Holat: Yakunlandi (v2.7, brauzer sinovisiz)
Fayl: `d:/Projects/mockups/uzincass/index.html` — brauzerda to'g'ridan-to'g'ri ochish mumkin.

Keyingi qadam sifatida ko'rib chiqilishi mumkin bo'lgan narsalar (hozircha talab qilinmagan):
- Real interaktiv xarita (Leaflet/OSM)
- Backend integratsiya (hozir barcha ma'lumot JS mock massivlarida)
- Yuqoridagi "bilingan chegaralar" ro'yxatidagi qolgan composite matnlarni ham izolyatsiya qilish

## v2.8 — "Kassa solishtiruvi" → "Yakuniy hisobot" ga o'zgartirildi + status/tugma tuzatishlari

Foydalanuvchi tekshirib chiqib, 3 ta muammoni ko'rsatdi:

1. **Status bug**: yangi hujjat "Tasdiqlangan" holatida chiqib qolishi mumkin edi (seed/mock hujjat oldindan "confirmed" holatida yaratilgan edi) — hujjat FAQAT "Yaratildi" holatida boshlanishi, keyin qo'lda tasdiqlash YOKI rad etish kerak edi.
   - [x] Oldindan tasdiqlangan "seed" hujjat butunlay olib tashlandi — `SVERKA` massivi bo'sh boshlanadi, birinchi hujjat faqat tugma bosilganda, "Yaratildi" holatida yaratiladi
   - [x] Detail modalga **"Rad etish"** tugmasi qo'shildi ("Tasdiqlash va yakunlash" yonida, faqat holat "Yaratildi" bo'lganda ko'rinadi) — bosilsa holat **"Rad etilgan"** (`rejected`) bo'ladi, ADM lar baribir qayta ishga tushadi, lekin bu hujjat keyingi safar checkpoint sifatida hisobga olinmaydi (faqat **tasdiqlangan** hujjatlar checkpoint bo'ladi — shu sabab rad etilgan davr tranzaksiyalari keyingi hisobotga qayta tushadi)
   - [x] `sverkaStatusPill()` ga uchinchi holat qo'shildi: Yaratildi (sariq) / Tasdiqlangan (yashil) / Rad etilgan (qizil)
2. **Tugma xatti-harakati**: "Jarayonlarni vaqtincha to'xtatish" bosilgach, tugma o'chirilmaydi (disabled emas) — u holda **qizil rangga o'tadi, yonib-o'chib turadi** (blink animatsiyasi) va matni **"Jarayonlarni ishga tushirish"**ga o'zgaradi. Shu holatda uni qayta bossa — hujjatni ko'rib chiqmasdan ham — jarayonlar **darhol qayta ishga tushadi** (`resumeSverkaOps()`). Hujjatni tasdiqlash/rad etish esa alohida, hujjat audit-holatini yozib boradi (ikkalasi mustaqil — real hayotda ham ADM larni tezroq ishga tushirib, hisobotni keyinroq ko'rib chiqish mumkin bo'ladi).
   - [x] CSS: `.btn-solid-danger` (qizil to'ldirilgan tugma) + `.btn-blink` (`mapBlink` animatsiyasidan foydalanadi, `prefers-reduced-motion` hurmat qilinadi)
3. **Nomlanish**: jarayonning asl maqsadi — umumiy tranzaksiyalarning **yakuniy hisobotini** olish, shunchaki "solishtirish" emas. Nav-bo'lim, sarlavha, banner matnlari **"Yakuniy hisobot"** deb o'zgartirildi (rus tilida "Итоговый отчёт"); "sverka/kassa solishtiruvi" atamasi izoh sifatida subtitle'da saqlanib qoldi.

Barcha yangi/o'zgargan matnlar UZ↔RU lug'atiga qo'shildi (`Yakuniy hisobot`, `Jarayonlarni ishga tushirish`, `Rad etish`, `Rad etilgan`, `Rad etilgan sana`, yangi banner jumlalari). Tekshirildi: `node --check` (script sintaksisi toza), HTML teglar balansi (`div/section/button/span/table/label/tr/td/th/tbody/thead` — barchasi OK).

## Holat: Yakunlandi (v2.8, brauzer sinovisiz)

## v2.9 — Real vaqtli tranzaksiya oqimi + Yakuniy hisobot mustaqilligi

Foydalanuvchi so'rovi: tranzaksiyalar real vaqtda (avtomatik) qo'shilib tursin, Moliyaviy operatsiyalar bo'limi har 5 soniyada yangilanib tursin — shu orqali Yakuniy hisobot funksionalini bir nechta hujjat yaratib sinab ko'rish mumkin bo'lsin; va tasdiqlagandan/rad etgandan keyin ADM lar avtomat ishga tushmasin, faqat yuqoridagi tugma bosilganda ishga tushsin.

- [x] **"Virtual soat"** qo'shildi (`VIRTUAL_NOW_MS`) — ilgari butun ilova qattiq kodlangan `"2026-08-27T11:20:00"` sanasiga bog'langan edi (dashboard "bugun" statistikasi, `timeAgo()`, sana chip'i, tranzaksiyalar generatsiyasi). Endi bu bitta o'zgaruvchiga bog'landi va har tickda oldinga siljiydi — barcha joyda izchillik saqlanadi (masalan, hujjat "yaratilgan sana"si va "tasdiqlangan sana"si endi haqiqiy tizim vaqti emas, virtual vaqt asosida hisoblanadi)
- [x] Har **5 soniyada** (`setInterval`) virtual soat +5s siljiydi; agar `globalOpsStopped===false` bo'lsa — bitta yangi tasodifiy tranzaksiya (`makeRealtimeTransaction()`) qo'shiladi (tasodifiy ADM, turi, summasi, muvaffaqiyat/kutilmoqda/muvaffaqiyatsiz holati — asl generatsiya bilan bir xil taqsimot va bir xil seed'langan PRNG davomida)
- [x] Jarayonlar **to'xtatilganda yangi tranzaksiya qo'shilmaydi** (ADM lar "o'chirilgan" holatni simulyatsiya qiladi) — standalone test bilan tasdiqlandi
- [x] Moliyaviy operatsiyalar sarlavhasida **"● Jonli"** indikatori (pulslovchi nuqta) — to'xtatilganda kulrang **"To'xtatilgan"**ga o'zgaradi; faqat shu bo'lim yoki Dashboard ochiq bo'lganda DOM qayta chiziladi (performance uchun)
- [x] **Tasdiqlash/Rad etish endi ADM larni AVTOMAT qayta ishga tushirmaydi** — bu ikkalasi endi mustaqil: hujjat holatini (audit) o'zgartiradi, lekin `globalOpsStopped` o'zgarmaydi. ADM larni qayta ishga tushirish FAQAT yuqoridagi qizil/miltillovchi tugmani bosish orqali (`resumeSverkaOps()`)
- [x] Bir nechta hujjat ketma-ket sinovdan o'tkazildi (standalone Node testi): to'xtatish → hujjat1 (yaratildi) → rad etish (checkpoint SILJIMAYDI, ADM lar hali to'xtagan) → qo'lda ishga tushirish → yana tranzaksiyalar → to'xtatish → hujjat2 (avvalgi + yangi tranzaksiyalarni o'z ichiga oladi, chunki hujjat1 tasdiqlanmagan edi) → tasdiqlash (checkpoint SILJIYDI, ADM lar hali to'xtagan) → qo'lda ishga tushirish → hujjat3 (faqat hujjat2'dan keyingi yangi tranzaksiyalar) — barcha hisob-kitoblar to'g'ri chiqdi

Tekshirildi: `node --check`, HTML teglar balansi, va real vaqt + ko'p-hujjatli sikl uchun maxsus standalone Node simulyatsiya testi (yuqoridagi ssenariy to'liq eval qilingan holda ishga tushirildi, barcha assertlar o'tdi).

## Holat: Yakunlandi (v2.9, brauzer sinovisiz)

## v3.0 — Boshqaruv paneliga "Rentabellik" bo'limi

Foydalanuvchi so'rovi: Dashboard'da ADM larning moliyaviy va tranzaksion rentabelligini ko'rsatadigan, 2 tabli, professional ko'rinishdagi yangi bo'lim — dashboard'da eng yuqori ko'rsatkichlilar (top 5), bosilganda to'liq ro'yxat ochilishi kerak.

- [x] **Ikkita rentabellik ko'rsatkichi** ishlab chiqildi va hisoblab chiqildi (har bir ADM uchun, `computeRentabList()`):
  - **Moliyaviy rentabellik** — ROI uslubida: `(Tushum − Xarajat) / Xarajat × 100%`. Tushum = muvaffaqiyatli tranzaksiyalar summasi; Xarajat = ADM bo'yicha barqaror "bazaviy" xarajat (doimiy, ADM id'siga bog'liq, sahifa yangilanishida o'zgarmaydi) + tranzaksiya boshiga xizmat xarajati. ADM qancha ko'p **sof foyda** keltirsa, shuncha yuqori
  - **Tranzaksion rentabellik** — samaradorlik ko'rsatkichi: muvaffaqiyat foizi × (ADM'ning o'rtacha cheki / butun tarmoq bo'yicha o'rtacha chek). ADM lar hajm emas, **har bir tranzaksiyaning sifati** (muvaffaqiyat + o'rtacha summa) bo'yicha taqqoslanadi — shu orqali ikki ko'rsatkich bir-birini takrorlamaydi
  - Trend (▲/▼ foiz) — har bir ADM uchun barqaror (seed'langan hash asosida, tasodifiy emas — sahifa qayta chizilganda "sakramaydi")
- [x] **Dashboard karta**: sarlavha + 2 tabli almashtirgich (Moliyaviy / Tranzaksion), har bir qatorda: reyting nishonasi (1-3 o'rin — oltin/kumush/bronza gradient, qolganlari oddiy), ADM nomi + filiali, foiz qiymati, trend belgisi, nisbiy magnitudani ko'rsatuvchi progress-bar. Faqat **top 5** ko'rsatiladi
- [x] **"To'liq ro'yxatni ko'rish"** tugmasi (yoki istalgan qatorni bosish) — to'liq ekranli modal ochadi: xuddi shu 2 tabli almashtirgich, umumiy statistika (jami tushum/xarajat/sof foyda yoki jami tranzaksiya/o'rtacha muvaffaqiyat — tab'ga qarab), va **barcha ADM lar** bo'yicha to'liq, kamayish tartibida saralangan jadval
- [x] Real vaqt oqimi bilan integratsiya — dashboard har 5 soniyada yangilanganda (agar shu sahifa ochiq bo'lsa) rentabellik ro'yxati ham yangi tranzaksiyalar asosida qayta hisoblanadi
- [x] To'liq UZ↔RU tarjima — statik matnlar (lug'at) + subtitle uchun composite regex (`"Moliyaviy rentabellik bo'yicha barcha N ta ADM reytingi"` naqshi)

Tekshirildi: `node --check`, HTML teglar balansi, va `computeRentabList()` uchun standalone Node testi — 28 ta ADM bo'yicha hisob-kitob, ikkala ko'rsatkich bo'yicha saralash to'g'riligi, `profit === revenue-cost` invarianti, va 0 tranzaksiyali ADM uchun NaN chiqmasligi tasdiqlandi.

## Holat: Yakunlandi (v3.0, brauzer sinovisiz)

## v3.1 — Rentabellik: joylashuv, 3 darajali daraja tizimi, foiz o'rniga aniq raqamlar

Foydalanuvchi fikri: (1) bo'lim pastda ko'rinmay qolgan — "Muvaffaqiyatsiz tranzaksiyalar" dan yuqoriga ko'chirilsin, shunda hammasi bitta oynaga sig'adi; (2) 3 ta darajaga (yashil=yaxshi, sariq=o'rta, och qizil=yomon; 33%/66% chegaralar, eng yuqori ko'rsatkich=100%) bo'linsa yaxshi bo'lardi; (3) foizlar tushunarsiz — aynan pul miqdori va tranzaksiyalar soni ko'rsatilsin.

- [x] **Joylashuv**: Dashboard'ning chap ustunida "So'nggi tranzaksiyalar" va "Muvaffaqiyatsiz tranzaksiyalar" orasiga ko'chirildi — endi sahifani pastga aylantirmasdan ko'rinadi
- [x] **Ko'rsatkichlar butunlay soddalashtirildi** — o'ylab topilgan ROI%/xarajat modeli olib tashlandi:
  - Moliyaviy: ADM ning **jami tushumi (so'mda)**
  - Tranzaksion: ADM ning **jami tranzaksiyalar soni**
- [x] **3 darajali tizim** — har bir ADM eng yuqori ko'rsatkichli ADM'ga nisbatan (u = 100%) foizga o'tkaziladi, so'ng: ≥66% — **Yaxshi** (yashil), 33–66% — **O'rta** (sariq), <33% — **Yomon** (och qizil, xira rangda — "Muvaffaqiyatsiz" statusidagi to'q qizildan farqli)
  - Dashboard kartasi endi **3 ta ixcham qatordan** iborat (xuddi "Qurilmalar holati taqsimoti" kartasidagi uslubda): daraja nomi + shu darajadagi ADM soni + progress-bar + shu daraja bo'yicha **jami summa/tranzaksiya soni**
  - "To'liq ro'yxatni ko'rish" modalida — barcha ADM lar jadvali, "Daraja" ustuni (rangli pill: Yaxshi/O'rta/Yomon), qator foni ham darajaga mos rangda (`--brand-soft`/`--warn-soft`/`--danger-soft`, xuddi muvaffaqiyatsiz tranzaksiyalar qatoridagi uslub bilan bir xil), tushum/tranzaksiya soni **aniq raqamlarda**
  - Trend (▲/▼) ko'rsatkichi saqlab qolindi (o'zgarish tendensiyasi sifatida, asosiy qiymat emas)
- [x] Standalone Node testida tekshirildi: har ikkala tab (moliyaviy/tranzaksion) uchun daraja chegaralari (33%/66%) to'g'ri qo'llanilgani, eng yetakchi ADM har doim "Yaxshi" darajasida ekanligi, va asosiy ko'rsatkich endi aynan `revenue`/`txCount` ekanligi tasdiqlandi

Tekshirildi: `node --check`, HTML teglar balansi (barchasi OK).

## Holat: Yakunlandi (v3.1, brauzer sinovisiz)

## v3.2 — "Qurilma sozlamalari" + yangi "Tashkilot sozlamalari" bo'limi (Filiallar, Departamentlar)

Foydalanuvchi so'rovi: "Sozlamalar" bo'limini "Qurilma sozlamalari" deb o'zgartirish; "Foydalanuvchilar", "Rollar" bo'limlarini, ular bilan bir qatorda hozir mockup'da yo'q "Filiallar" (Branch) va "Departamentlar" (Departament) bo'limlarini ham qo'shib, hammasini yagona "Tashkilot sozlamalari" bo'limi ichida tablar ko'rinishida birlashtirish.

- [x] Nav'dagi va sahifa sarlavhasidagi **"Sozlamalar"** (ADM ga filial/mas'ul shaxs biriktirish hujjatlari) → **"Qurilma sozlamalari"** deb o'zgartirildi (funksionali o'zgarishsiz qoldi)
- [x] Alohida **"Foydalanuvchilar"** va **"Rollar"** nav-bo'limlari olib tashlandi, o'rniga bitta **"Tashkilot sozlamalari"** nav-bo'limi qo'shildi (Tizim guruhida)
- [x] Bo'lim ichida **4 ta tab**: Foydalanuvchilar | Rollar | Filiallar | Departamentlar — har birining o'z "Qo'shish" tugmasi bor, faqat mos tab faol bo'lganda ko'rinadi (Transport bo'limidagi tablar bilan bir xil uslubda)
- [x] **Filiallar** (yangi, ilgari mavjud emas edi): endi `BRANCH_DETAILS` boy ma'lumot modeli bilan — nomi, hudud, manzil, mas'ul shaxs; jadvalda har bir filialga biriktirilgan **ADM soni** avtomatik hisoblanadi (ADMS massividan). Eski `BRANCHES` (oddiy nomlar ro'yxati, butun ilova bo'ylab ~10 joyda filtr sifatida ishlatilgan) endi shu massivdan **hosila** (`BRANCH_DETAILS.map(b=>b.name)`) — mavjud filtrlar buzilmadi. Yangi filial qo'shish/o'chirish ishlaydi; agar filialga ADM biriktirilgan bo'lsa, o'chirishga yo'l qo'yilmaydi (ogohlantirish beriladi)
- [x] **Departamentlar** (yangi, ilgari mavjud emas edi): `DEPARTMENTS` massivi — nomi, vazifasi, rahbari; card ko'rinishida (Rollar bilan bir xil `.role-card` uslubida), har birida shu departamentga biriktirilgan xodimlar soni (USERS dan hisoblanadi) ko'rsatiladi. Qo'shish imkoniyati bor
- [x] **USERS** modeliga `department` maydoni qo'shildi (barcha 8 ta mavjud foydalanuvchiga mantiqiy departament biriktirildi — texniklar → Texnik xizmat, operatorlar → Moliya va operatsion, va h.k.); Foydalanuvchilar jadvaliga **Departament** ustuni, "Foydalanuvchi qo'shish" formasiga esa **Departament** tanlash maydoni qo'shildi
- [x] To'liq UZ↔RU tarjima — yangi tab nomlari, ustun sarlavhalari, modal matnlari, "N ta xodim" composite pattern

Tekshirildi: `node --check`, HTML teglar balansi, barcha element ID lari noyob ekanligi (238 ta ID, dublikat yo'q), va standalone Node testi — `BRANCHES`/`BRANCH_DETAILS` sinxronligi, `DEPARTMENTS`/`USERS` bog'liqligi, filial qo'shish simulyatsiyasi to'g'ri ishlagani tasdiqlandi.

## Holat: Yakunlandi (v3.2, brauzer sinovisiz)

## v3.3 — Inkasator mobil ilovasi (telefon ko'rinishidagi modal) + Inkasatsiya jarayoniga yangi bosqichlar

Foydalanuvchi so'rovi: pastki o'ng burchakda telefon icon — bosilganda iPhone ko'rinishidagi zamonaviy modal ochilsin, ichida "Zadachalar" (Vazifalar) card ko'rinishida. To'liq jarayon: guruh biriktirilgandan keyin inkasator mobil orqali kassaning qoplarini (agar to'ldirish/bo'shatib-to'ldirish bo'lsa) plomba bo'yicha skaner qilib qabul qiladi → ADM ustidagi QR kodni skaner qiladi → eski qop va kupyuralarni oladi, yangi plomba bilan muhrlaydi ("Bankomatdan qimmatliklar olindi") → kassaga qaytib topshirgach "Yakunlandi".

- [x] **Pastki o'ng burchakda suzuvchi telefon tugmasi** (`.mobile-fab`) — barcha sahifalarda ko'rinadi, bosilganda **iPhone ko'rinishidagi modal** ochiladi: qora ramka, notch, status-bar (soat/signal/batareya), pastda home-indicator — zamonaviy ilova dizayni
- [x] **Vazifalar ro'yxati** (card ko'rinishida) — faqat **guruh biriktirilgan** (`groupId` bor) va hali yakunlanmagan Inkasatsiya hujjatlari ko'rinadi; har bir kartada ADM nomi, filiali, operatsiya turi, joriy holat
- [x] Hujjat lifecycle'iga **2 ta yangi bosqich** qo'shildi: `collected` ("Inkasator qabul qildi") va `retrieved` ("Bankomatdan qimmatliklar olindi") — eski `group_assigned → in_progress → completed` zanjiriga ular orasida joylashadi. Desktop Inkasatsiya bo'limi (jadval, status filtrlari, statistika, xarita popupi) ham bu yangi bosqichlarni to'liq tan oladi
- [x] Vazifa ustiga bosilganda (agar hali `group_assigned` bo'lsa) avtomatik `in_progress`ga o'tadi (mobil orqali "qabul qilish" — alohida tugma bosish shart emas), so'ng **bosqichma-bosqich wizard** ko'rinadi:
  1. **Qoplarni skaner qilish** — faqat "To'ldirish" yoki "Bo'shatib-to'ldirish" turidagi hujjatlar uchun (yangi qop kassadan olinishi kerak bo'lsa). Simulyatsiya qilingan skaner animatsiyasi (~1.1s) dan so'ng plomba raqami biriktiriladi → `collected`
  2. **ADM QR kodini skaner qilish** — "Bo'shatish"/"Bo'shatib-to'ldirish" uchun eski qop va uning kupyura tafsiloti ko'rsatiladi, yangi plomba raqami biriktiriladi; sof "To'ldirish" uchun "Yangi qop ADM ga joylashtirildi" xabari → `retrieved`
  3. **Kassaga topshirish** — mavjud `inkComplete()` funksiyasi orqali `completed`ga o'tadi, vazifa ro'yxatidan yo'qoladi
  - Har bir bosqich oldingi bosqich bajarilmaguncha "qulflangan" (kulrang, bosilmaydi) ko'rinishda
- [x] Barcha real ma'lumotlar mavjud `INKASATSIYA` massividan olinadi (o'zi alohida "mobil" ma'lumot modeli YO'Q) — `doc.seal`/`doc.denoms` eski qop uchun, yangi `doc.pickupSeal`/`doc.returnSeal` maydonlari mobil jarayonida qo'shiladi; barcha o'zgarishlar `doc.history`ga yoziladi va desktop tarix (`Tarix`) oynasida ham ko'rinadi

Tekshirildi: `node --check`, HTML teglar balansi, barcha ID lar noyobligi (246 ta), va standalone Node simulyatsiya testi — 3 ta senariy: (1) "Bo'shatib-to'ldirish" hujjati uchun to'liq zanjir `created→group_assigned→in_progress→collected→retrieved→completed`, pickupSeal va returnSeal to'g'ri generatsiya qilingani; (2) sof "Bo'shatish" hujjati uchun qop-qabul bosqichi to'g'ri o'tkazib yuborilgani (pickupSeal yo'q, lekin returnSeal bor); (3) guruh biriktirilmagan hujjat mobil ro'yxatida ko'rinmasligi — barchasi tasdiqlandi.

## Holat: Yakunlandi (v3.3, brauzer sinovisiz)

## v3.4 — Mobil ilova: logo + professional ko'rinish

Foydalanuvchi fikri: telefon ekranida ilova logosi ko'rinishi kerak edi, va umuman noprofessionalroq ko'rinayotgan edi (rangli emoji ikonalar — 📷🔑📶🛜🔋 — va oddiy kartalar bilan).

- [x] **Brendlangan yuqori panel** (`.phone-topbar`) qo'shildi — brand-rangli gradient fon, ichida haqiqiy **ADM Management/UzInkass logotipi** (sidebar'dagi bilan bir xil rasm, dasturiy ravishda ko'chirildi — qo'lda qayta yozilmadi) + "UzInkass — Inkasator ilovasi" yozuvi. Bu panel ro'yxat va tafsilot ekranlari orasida **doimiy** turadi (navigatsiya davomida yo'qolmaydi)
- [x] **Barcha rangli emoji ikonalar SVG chizgi-ikonalarga almashtirildi**: status-bardagi 📶🛜🔋 → aniq signal/wifi/batareya SVG'lari; skaner tugmalaridagi 📷 → skaner-ramka ikonasi; kalit belgisidagi 🔑 → kalit SVG'i; ✓ belgilar ham konsistent SVG checkmark'ga o'tkazildi (matn va SVG aralashmasligi uchun)
- [x] **Vazifa kartalari** butunlay qayta dizayn qilindi: chapda operatsiya turiga mos ikonka (to'ldirish/bo'shatish/bo'shatib-to'ldirish uchun alohida strelka ikonalar), holatga qarab rangli chap chegara (sariq→ko'k→binafsha→yashil bosqichma-bosqich), o'ngda "bosish mumkin" degan ma'noni bildiruvchi chevron strelkasi, yengil soya
- [x] Bo'sh holat ekrani ("vazifalar yo'q") endi katta chizgi-ikonka bilan, matn markazda — oddiy bitta qatordagi matndan ko'ra ancha professional ko'rinadi

Bazaviy state-mashinasi mantig'i (statuslar, o'tishlar) o'zgarmadi — faqat vizual taqdimot yaxshilandi. Tekshirildi: `node --check`, HTML teglar balansi, ID noyobligi, logotip base64'ining aniq ikki marta (sidebar + telefon) mavjudligi, va barcha render funksiyalarini haqiqiy ma'lumot bilan ishga tushirib chiqaruvchi HTML'ni tekshiruvchi standalone Node testi (emoji qolmagani, div balansi, bosqichlar to'g'ri ochilib-yopilishi) — barchasi o'tdi.

## Holat: Yakunlandi (v3.4, brauzer sinovisiz)

## v3.5 — Butun tizim bo'ylab dizayn izchilligi (border-radius, emoji → SVG)

Foydalanuvchi fikri: butun mockup sun'iy va "AI bilan qilingandek" ko'rinayotgan edi — yuqori lavozimli shaxslarga ko'rsatishga yarasha professional bo'lishi kerak; ranglar/borderlar bolalarcha va nomutanosib bo'lmasligi kerak.

- [x] **Border-radius to'liq auditi**: butun `<style>` blokida 48 ta alohida border-radius qiymati bor edi, jami **14 xil son** (3, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 34, 46px) — tasodifiy, tizimsiz. Aniq **6 pog'onali shkala**ga tushirildi:
  - **8px** — barcha kichik boshqaruv elementlari (tugmalar, inputlar, tab'lar, nav-item'lar, tooltip, toast)
  - **10px** — ikonka-kvadrat konteynerlar (brand-mark, task-card-icon, phone-logo)
  - **12px** — desktop kartalar/panel/modal/jadval (card, stat-tile, modal, adm-card va h.k.)
  - **14px** — mobil ilova konteksti uchun alohida (task-card, mobile-step, scan tugmalari — real ilovalarda mobil UI odatda desktopdan kattaroq radius ishlatadi, bu ataylab)
  - **999px** — chinakam "pill" shakldagi elementlar (pill, chip, badge, date-chip)
  - **34/46px** — faqat telefon qurilma ramkasi (bezel) uchun, ataylab katta
  - Natijada 30 ta qiymat aniq skalaga moslashtirildi, tasodifiy sonlar 11 taga tushdi (qolganlari — yupqa progress-barlar va telefon ramkasi kabi **ataylab** boshqacha bo'lgan holatlar)
- [x] **Barcha rangli pictogram-emoji SVG chizgi-ikonalarga almashtirildi** (⚠ ogohlantirish, 🚚 yuk mashinasi, 🔄 jarayon belgisi, ⏸ pauza, ⏳ kutish) — bular turli qurilma/shriftlarda turlicha (va ko'pincha rang-barang) ko'rinib, "sun'iy" taassurot qoldirar edi. Endi ilovaning o'zidagi mavjud ikon tiliga mos, bir xil qalinlikdagi (stroke-width) monoxrom SVG'lar ishlatiladi. Neytral belgilar (▲▼●✓✕ — sodda tipografik belgilar, ranglanmagan) ataylab saqlab qolindi, chunki ular allaqachon professional ko'rinadi va real mahsulotlarda keng qo'llaniladi
- [x] Border kengligi/rangi auditi ham o'tkazildi — 34 tadan ortiq joyda allaqachon yagona `1px solid var(--border)` token ishlatilgani aniqlandi (izchil edi); qolgan istisnolar (xarita marker chegaralari, mobil karta chap-chegara indikatori) barchasi ataylab va o'lchovli — o'zgartirish talab qilinmadi

Bu — butun tizimni izohlab bo'lmaydigan darajada katta qayta yozish emas, balki **eng ko'zga tashlanadigan ikkita nomuvofiqlik manbai** (radius va emoji) ustida maqsadli, tekshirilgan tuzatish. Agar foydalanuvchi boshqa aniq joylarni ("mana bu yerda hali ham noprofessional ko'rinadi") ko'rsatsa, keyingi bosqichda shu joylarga alohida e'tibor qaratiladi.

Tekshirildi: `node --check`, HTML teglar balansi, ID noyobligi, va emoji butunlay yo'qligini tasdiqlovchi Unicode range skaneri (natija: bo'sh — hech qanday rangli pictogram-emoji qolmagan).

## Holat: Yakunlandi (v3.5, brauzer sinovisiz)

## v3.6 — Asosiy nomi "UzInkass" ga o'zgartirildi

- [x] Butun ilova nomi **"ADM Management" → "UzInkass"** ga o'zgartirildi: brauzer tab sarlavhasi (`<title>`), sidebar'dagi asosiy brend nomi, sidebar footer, logotip alt-matni
- [x] Sidebar'da asosiy nom ostidagi ortiqcha **"UzInkass" pastki yozuvi olib tashlandi** (endi asosiy nomning o'zi "UzInkass" bo'lgani uchun takrorlanish kerak emas edi) — ishlatilmay qolgan `.brand-text span` CSS qoidasi ham tozalandi, qolgan yagona qatorli nom biroz kattaroq shriftda ko'rsatiladi
- [x] Mobil ilova ichidagi "UzInkass" brendi (telefon ekranidagi yuqori panel) o'zgarishsiz qoldi — u allaqachon to'g'ri edi

Tekshirildi: `node --check`, HTML teglar balansi, va butun faylda "ADM Management" so'z birikmasining boshqa qoldiq nusxasi yo'qligi tasdiqlandi.

## Holat: Yakunlandi (v3.6, brauzer sinovisiz)

## v3.7 — "Operatsiyalarni to'xtatish" tugmasi bo'lim yuqorisidan olib tashlandi

- [x] Moliyaviy operatsiyalar bo'limi yuqorisidagi (filtrga bog'liq, faqat bitta ADM tanlanganda faollashadigan) **"Operatsiyalarni to'xtatish" tugmasi olib tashlandi** — endi bu joyda faqat Ro'yxat/ADM bo'yicha almashtirgich va PDF/Excel tugmalari qoladi
- [x] **ADM kartalaridagi** (ADM bo'yicha ko'rinishda, har bir ADM kartasi ostidagi) o'z-o'zicha ishlaydigan "Operatsiyalarni to'xtatish"/"Blokdan chiqarish" tugmasi **o'zgarishsiz qoldi** — foydalanuvchi so'ragan aynan shu
- [x] Faqat o'sha olib tashlangan tugmaga tegishli bo'lgan JS (`updateTxBlockToggle`, uning click/change listenerlari) va endi ishlatilmay qolgan i18n lug'at yozuvlari (`"Filtrda bitta ADM tanlang"`, `"Operatsiyalarni yoqish"`) ham tozalandi — o'lik kod qoldirilmadi

Tekshirildi: `node --check`, HTML teglar balansi, va olib tashlangan elementga oid barcha JS havolalarining butunlay yo'qligi.

## Holat: Yakunlandi (v3.7, brauzer sinovisiz)

## v3.8 — "UZiNKASS" wordmark qayta yaratildi (rasm fayliga kirish imkoni bo'lmagani uchun)

Foydalanuvchi haqiqiy logotip rasmini yubordi (qalqon + pastida oltin/tilla rangdagi "UZ" va "NKASS" harflari, orasida teal rangdagi shaxs-siymosiga o'xshash nuqtali "i" belgisi) va shu pastki matnni ajratib olib, hozirgi oddiy "UzInkass" matni o'rniga qo'yishni so'radi.

- [x] **Muhim cheklov**: yuborilgan rasm faylga (diskka) saqlanmagan — faqat suhbat ichida ko'rinadi, shuning uchun piksel darajasida "kesib olish" imkoni yo'q edi. Buning o'rniga wordmark **HTML/CSS orqali qayta yaratildi** — "UZ" va "NKASS" qalin kursiv oltin rangdagi matn (`#c9973f`, `font-weight:900; font-style:italic`), orasida esa rasmdagi xarakterli teal nuqta+tayoqcha "i" belgisi alohida `<span>` elementlar (doira + yumaloq to'rtburchak) orqali qayta hosil qilindi — bu SVG/rasmga qaraganda ancha ishonchli, chunki brauzerda ko'rib tekshirish bu sessiyada butun vaqt davomida ishlamay kelmoqda
- [x] Yagona `.wordmark` komponenti yaratildi va **ikkala joyda** qayta ishlatildi: sidebar brendida va mobil ilova yuqori panelida (`wm-on-brand` modifikatori orqali — u yerda fon teal bo'lgani uchun "i" belgisi oq rangga o'tadi, oltin matn esa saqlanadi)
- [x] **Sidebar yig'ilganda (hide/collapsed) endi wordmark butunlay yashirilmaydi** — avval `display:none` edi, endi asosiy logotip ostida **kichraytirilgan holda** (`transform:scale(.62)`) chiqadi, xuddi so'ralganidek

Tekshirildi: `node --check`, HTML teglar balansi. **Diqqat**: brauzer render sinovi bu sessiyada ishlamagani uchun aniq piksel darajasidagi joylashuvni (masalan "i" belgisining balandligi/matn bilan tekisligi) vizual tasdiqlab bo'lmadi — agar nomutanosiblik ko'rinsa (masalan i belgisi juda katta/kichik yoki tekislanmagan bo'lsa), aniq qanday ko'rinayotganini ayting, o'lchamlarni tuzataman.

## Holat: Yakunlandi (v3.8, brauzer sinovisiz — vizual joylashuv tasdiqlanmagan)

## v3.9 — Faqat "Hisobga to'ldirish" tranzaksiya turi + Qurilma sozlamalari kengaytirildi (bankomat namunasi asosida)

Foydalanuvchi so'rovi: (1) tranzaksiyalarda "Kartaga to'ldirish" turi kerak emas, faqat "Hisobga to'ldirish" qolsin; (2) "Qurilma sozlamalari" hujjati kengaytirilsin — unikal raqam, manzil, latitude/longitude endi shu tasdiqlanadigan hujjat orqali boshqarilsin (hozirgi kabi to'g'ridan-to'g'ri tahrirlanadigan emas); foydalanuvchi bankomatlar uchun qilingan sozlama hujjatining kolonkalari skrinshotini yuborib, ulardan ADM uchun ham foydali bo'lganlarini olishni so'radi.

- [x] **Tranzaksiya turi**: `TX_TYPES` massividan `"card"` (Kartaga to'ldirish) butunlay olib tashlandi — endi faqat `"account"` (Hisobga to'ldirish) mavjud. `maskClient()` soddalashtirildi (karta-BIN mantig'i olib tashlandi), tranzaksiya generatsiyasi (boshlang'ich 42 ta + real-vaqtli oqim) endi faqat shu bitta turni ishlatadi, filtr-select'dan "Kartaga to'ldirish" opsiyasi va ishlatilmay qolgan i18n yozuvi olib tashlandi
- [x] **Qurilma sozlamalari hujjati kengaytirildi** — endi faqat filial/mas'ul shaxsni emas, quyidagilarni ham versiyalab boshqaradi: **unikal raqam, manzil, latitude/longitude, viloyat/hudud, hujjat sanasi, mas'ul shaxs pasport seriya-raqami, qo'shimcha kasseta mavjudligi, joylashuvni tekshirish (yoqilgan/o'chirilgan) va uning radiusi (metr)**. Bular endi ADM'ning "Qurilmalar" sahifasidagi tahrirlash oynasida to'g'ridan-to'g'ri o'zgartirilmaydi (avval `code`/`address`/`lat`/`lng` shunday edi) — faqat **yangi sozlama hujjati** orqali, tasdiqlangandan keyin kuchga kiradi
  - Yangi ADM qo'shishda bu maydonlar bir martalik "boshlang'ich sozlama" sifatida kiritiladi va **avtomatik tasdiqlangan** hujjat yaratiladi (avvalgi filial/person bilan bir xil naqsh)
  - Qurilmalar sahifasida ADM **tahrirlash**da endi faqat nomi va holati (Faol/Aloqa yo'q/Xatolik) qoladi — qolgan barcha joylashuv/identifikatsiya maydonlari yashirilib, "Sozlamalar tarixini ko'rish" tugmasiga yo'naltiriladi (matn yangilandi, endi barcha ko'chirilgan maydonlarni sanab o'tadi)
  - **"Yangi sozlama"** modali (Qurilma sozlamalari sahifasida) xuddi shu to'liq maydon to'plamini oladi; ADM tanlanganda forma **avtomatik o'sha ADM'ning joriy qiymatlari bilan to'ldiriladi** (oldin filial/person ham to'ldirilmas edi) — foydalanuvchi faqat o'zgartirmoqchi bo'lgan maydon(lar)ni tahrirlaydi
  - **Tasdiqlash** (`approveSetting`) endi barcha yangi maydonlarni ham ADM yozuviga ko'chiradi (avval faqat filial/person edi)
  - Jadvaldagi "Unikal raqam" ustuni endi hujjatning o'z qiymatidan (`s.code`) olinadi (ADM'ning joriy kodidan emas) — draft hujjat hali tasdiqlanmagan holatda ham o'zining taklif qilingan qiymatini ko'rsatadi
  - Har bir qatorga yangi **"Ko'rish"** (ko'z ikonkasi) tugmasi qo'shildi — barcha yangi maydonlar (hujjat sanasi, pasport, viloyat, manzil, koordinata, kasseta, joylashuv tekshiruvi va radiusi) bilan to'liq **"Sozlama hujjati"** detail-modalini ochadi (mavjud kv-grid uslubida, tx/tech/sverka detail modallariga o'xshash)
- [x] **Skrinshotdagi maydonlardan ataylab olib tashlanganlari** (foydalanuvchining o'zi "bankomatga juda spesifik" deb belgilagan yo'nalishga mos): to'lov turi, "Balans" tizimi integratsiyasi, sozlangan qurilmalar soni, "Sinov/sinov" kabi bank-ichki bayroqlar, geo-xarakteristika klassifikatori, bankomat funksionalligi (naqd kirim/chiqim turi), eskirgan talablarni o'chirish, agent/tashqi yaratish bayroqlari — bular ADM biznes-mantig'iga mos kelmaydi. Shuningdek **xizmat zonasi** va **sug'urta valyutasi/summasi** maydonlari ham hozircha qo'shilmadi (ko'lamni nazoratda ushlash uchun) — agar kerak bo'lsa, keyingi versiyada qo'shish mumkin
- [x] Standalone Node testi bilan tekshirildi: `approveSetting()` barcha yangi maydonlarni to'g'ri ADM'ga ko'chirishi, oldingi tasdiqlangan hujjatning avtomatik bekor qilinishi tasdiqlandi

Tekshirildi: `node --check` (script sintaksisi toza), HTML teglar balansi (`div/section/table/thead/tbody/tr/td/th/button/select/label/span` — barchasi mos), barcha 268 ta element ID noyobligi, barcha `getElementById` chaqiruvlarining mos ID'ga ega ekanligi, va yuqoridagi standalone tasdiqlash-oqimi simulyatsiyasi.

## Holat: Yakunlandi (v3.9, brauzer sinovisiz)

## v3.10 — "Loyiha" statusi butunlay olib tashlandi

Foydalanuvchi so'rovi: "Loyiha" degan status nomi hech qayerda qolmasin, uning o'rniga "Yaratilgan" ishlatilsin.

- [x] `settingStatusPill()` va `groupStatusPill()` — `draft` holati endi "Loyiha" emas, **"Yaratilgan"** pill sifatida ko'rsatiladi (Qurilma sozlamalari va Maxsus guruhlar jadvallarida)
- [x] "Yangi sozlama yaratish" modalining subtitle matni va unga mos i18n yozuvi yangilandi ("Loyiha" holatida → "Yaratilgan" holatida)
- [x] i18n lug'atidagi endi ishlatilmay qolgan `"Loyiha":"Черновик"` yozuvi olib tashlandi
- [x] Ikkita toast xabari ("Yangi sozlama yaratildi (Loyiha holatida)", "Guruh yaratildi (Loyiha holatida, tasdiqlash kerak)") "Loyiha" so'zisiz qayta yozildi

Tekshirildi: butun faylda "Loyiha" so'zining boshqa qoldiq nusxasi yo'qligi (qidiruv bo'yicha), `node --check`.

## Holat: Yakunlandi (v3.10, brauzer sinovisiz)

## v3.11 — Sozlama hujjatini tahrirlash, Komissiya foizi maydoni, GetList ustunlari va filial filtri

Foydalanuvchi so'rovi: (1) Qurilma sozlamalari hujjatini tahrirlash imkoniyati yo'q edi; (2) tranzaksiyalar uchun komissiya foizi belgilash imkoniyati yo'q edi — shu uchun qo'shimcha kolonka kerak; (3) GetList jadvalida "Yaratilgan"/"Tasdiqlangan" sana ustunlari kerak emas, ular o'rniga manzil va komissiya foizi chiqsin; (4) shu list uchun filial bo'yicha filtr ham kerak.

- [x] **Tahrirlash imkoniyati**: har bir **Yaratilgan** (draft) holatidagi sozlama qatoriga yangi qalam-ikonkali "Tahrirlash" tugmasi qo'shildi. Bosilganda "Yangi sozlama" modali o'sha hujjatning mavjud qiymatlari bilan to'ldirilib ochiladi (`openSettingEditModal` → `fillSettingFormFromSetting`), ADM tanlovi tahrirlashda o'zgartirib bo'lmaydigan qilib qulflanadi (hujjat identifikatsiyasi buzilmasligi uchun). Saqlanganda **yangi yozuv yaratilmaydi** — mavjud hujjat joyida yangilanadi (`setting-save` endi yashirin `sm-id` orqali yaratish/tahrirlashni ajratadi). Faqat Tasdiqlangan/Bekor qilingan hujjatlar tahrirlanmaydi (tarixiy yozuv sifatida saqlanib qoladi)
- [x] **Komissiya foizi (%)** — yangi maydon, xuddi boshqa joylashuv-sozlamalari kabi versiyalanadi: ADM qo'shish formasida, "Yangi sozlama" modalida va tahrirlashda mavjud, tasdiqlanganda ADM yozuviga ko'chadi (`approveSetting`), "Sozlama hujjati" detail-modalida ham ko'rinadi
- [x] **GetList ustunlari o'zgartirildi**: `Yaratilgan`/`Tasdiqlangan` (sana) ustunlari olib tashlandi, o'rniga **Manzil** va **Komissiya foizi** ustunlari qo'shildi (sana ma'lumotlari hali ham "Ko'rish" orqali detail-modalda mavjud, faqat asosiy jadvalda endi ko'rsatilmaydi)
- [x] **Filial filtri** qo'shildi (Qidiruv yonida, select) — `renderSettingsFilters()` orqali `BRANCHES` bilan to'ldiriladi, joriy tanlov `renderAll()` qayta chaqirilganda (masalan tasdiqlash/bekor qilishdan keyin) yo'qolib qolmasligi uchun qiymat saqlab qolinadi
- [x] Standalone Node testi bilan tekshirildi: draft yaratish → tahrirlash (manzil va komissiya foizini o'zgartirish, yangi yozuv yaratilmasligi, holat o'zgarmasligi) → tasdiqlash (tahrirlangan qiymatlar, jumladan komissiya foizi, ADM yozuviga to'g'ri ko'chishi) — barcha bosqichlar to'g'ri ishladi

Tekshirildi: `node --check`, HTML teglar balansi, barcha 272 ta element ID noyobligi, barcha `getElementById` chaqiruvlarining mos ID'ga ega ekanligi, yangi i18n kalitlarida dublikat yo'qligi, va yuqoridagi standalone tahrirlash+tasdiqlash oqimi simulyatsiyasi.

## Holat: Yakunlandi (v3.11, brauzer sinovisiz)

## v3.12 — Ha/Yo'q va Yoqilgan/O'chirilgan maydonlari uchun sirg'anuvchi toggle-switch

Foydalanuvchi so'rovi: "Qo'shimcha kasseta mavjud" va "Joylashuvni tekshirish" uchun ishlatilgan `<select>` (2 variantli dropdown) o'rniga, sichqoncha bilan surib yoqib-o'chiriladigan checkbox (iOS uslubidagi toggle-switch) animatsiyasi bo'lsin.

- [x] Yangi `.toggle-switch` CSS komponenti qo'shildi — yashirin checkbox + sirg'anuvchi doira-tugma, yoqilganda `var(--brand)` rangga va o'ngga aylanadi (`transition`), `prefers-reduced-motion` hurmat qilinadi
- [x] 4 ta joy o'zgartirildi (ADM qo'shish va Yangi sozlama modallaridagi "Qo'shimcha kasseta mavjud" va "Joylashuvni tekshirish" maydonlari): `<select>` → toggle-switch + joriy holatni ko'rsatuvchi matn yorlig'i (masalan "Ha"/"Yo'q", "Yoqilgan"/"O'chirilgan"), matn checkbox holati o'zgarganda avtomatik yangilanadi
- [x] JS: yangi `setToggle(id, checked)`/`getToggle(id)` yordamchi funksiyalari — checkbox holatini o'qish/yozish va label matnini sinxronlashtirish uchun; barcha oldingi `.value==="1"`/`.value = "1"/"0"` o'qish-yozishlar shularga almashtirildi (`openDeviceModal`, `device-save`, `prefillSettingFormFromAdm`, `fillSettingFormFromSetting`, `setting-save`)
- [x] `updateMaxDistVisibility()` endi `loccheck.checked` orqali tekshiradi (avvalgi `.value==="1"` o'rniga)

Tekshirildi: `node --check`, HTML teglar balansi, barcha 276 ta element ID noyobligi va `getElementById` mosligi, va `setToggle`/`getToggle` mantig'ini soxta DOM orqali tekshiruvchi standalone test (checkbox holati va label matni to'g'ri sinxronlanishi tasdiqlandi).

## Holat: Yakunlandi (v3.12, brauzer sinovisiz)

## v3.13 — Tasdiqlangan sozlamani qayta bekor qilib, tahrirlab, qayta tasdiqlash imkoniyati

Foydalanuvchi so'rovi: "Tasdiqlangan"ni qayta rad qilib o'zgartirish imkoniyati bo'lsin — hozircha faqat "Yaratilgan" (draft) hujjatlar uchun Tasdiqlash/Bekor qilish/Tahrirlash amallari bor edi, tasdiqlangandan keyin hujjat "qulflanib" qolar edi.

- [x] **"Bekor qilish"** tugmasi endi **Tasdiqlangan** qatorlarda ham ko'rinadi (avval faqat Yaratilgan uchun edi). Bosilganda, agar hujjat hozir kuchda (tasdiqlangan) bo'lsa, tasdiqlash so'rovi (`confirm`) chiqadi — chunki bu amal ADM uchun hozir amalda bo'lgan sozlamani bekor qiladi
- [x] **"Tahrirlash"** tugmasi endi **Bekor qilingan** qatorlarda ham ko'rinadi (avval faqat Yaratilgan uchun edi) — shu orqali foydalanuvchi bekor qilingan (yoki qayta rad etilgan) hujjatni ochib, qiymatlarini tuzatishi mumkin
- [x] Tahrirlab saqlash endi hujjat holatini **har doim "Yaratilgan"ga qaytaradi** (avvalgi holat Tasdiqlangan yoki Bekor qilingan bo'lishidan qat'iy nazar) — mantiq: har qanday qiymat o'zgarishi qayta tasdiqlashni talab qiladi. Shu orqali to'liq tsikl yopiladi: **Tasdiqlangan → Bekor qilish → Tahrirlash → (Yaratilgan) → Tasdiqlash → Tasdiqlangan** (yangi qiymatlar bilan)
- [x] ADM yozuvidagi qiymatlar bekor qilish payti **avtomatik orqaga qaytarilmaydi** (oldingi tasdiqlangan qiymatlar ADM'da saqlanib qoladi, chunki ular allaqachon ko'chirilgan) — ular faqat **yangi hujjat qayta tasdiqlanganda** yangilanadi. Bu ataylab oddiy tutilgan: tarixiy "oldingi holatga qaytarish" (rollback snapshot) funksiyasi so'ralmagan va qo'shilmadi
- [x] Standalone Node testi bilan to'liq tsikl tekshirildi: tasdiqlangan → bekor qilish → tahrirlash (draft holatiga qaytishi, `approvedAt` tozalanishi) → qayta tasdiqlash → ADM'ning yangilangan qiymatlarni olishi — barchasi to'g'ri ishladi

Tekshirildi: `node --check`, HTML teglar balansi, 276 ta ID noyobligi, va yuqoridagi standalone bekor-qilish/tahrirlash/qayta-tasdiqlash tsikli simulyatsiyasi.

## Holat: Yakunlandi (v3.13, brauzer sinovisiz)

## v3.14 — Maxsus guruhlarga ham tahrirlash/rad etish tsikli va "Amal qilishi" ustuni

Foydalanuvchi so'rovi: Qurilma sozlamalarida qilingan "tasdiqlanganni rad etib o'zgartirish" imkoniyati Maxsus guruhlar uchun ham bo'lsin (mavjud guruhlarni ham tahrirlash mumkin bo'lsin); yana bitta ustun — "Amal qilishi" — doimiy guruh doim yashil, muddati o'tgan vaqtinchalik guruh qizil, hali amal qilayotgan vaqtinchalik guruh esa necha soatdan keyin tugashini o'sha (uchinchi) rangda ko'rsatsin.

- [x] **Tahrirlash tsikli** — Qurilma sozlamalaridagi bilan bir xil naqsh: "Tahrirlash" tugmasi endi **Yaratilgan** va **Bekor qilingan** guruhlarda ko'rinadi (guruh nomi, a'zolar, turi, transportni to'liq o'zgartirish mumkin — mavjud a'zolar checkbox'da oldindan belgilangan holda ochiladi); "Bekor qilish" tugmasi endi **Tasdiqlangan** guruhlarda ham ko'rinadi (hozir kuchda bo'lgani uchun `confirm` so'rovi bilan). Tahrirlab saqlash guruh holatini har doim **"Yaratilgan"**ga qaytaradi (qayta tasdiqlash talab qilinadi) — to'liq tsikl: Tasdiqlangan → Bekor qilish → Tahrirlash → Tasdiqlash → yangi tarkib bilan Tasdiqlangan
- [x] Vaqtinchalik guruh tahrirlanib qayta saqlanganda uning sanasi **joriy kunga** (`TODAY_STR`) yangilanadi — "qayta faollashtirish" mantig'iga mos (aks holda eski sana bilan darhol "muddati o'tgan" bo'lib qolardi)
- [x] **"Amal qilishi"** ustuni qo'shildi (`groupValidityPill()`, Holat ustunidan keyin): Yaratilgan/Bekor qilingan guruhlar uchun "—"; Tasdiqlangan + Doimiy → yashil "Doimiy"; Tasdiqlangan + Vaqtinchalik va sanasi o'tgan → qizil "Muddati o'tgan"; Tasdiqlangan + Vaqtinchalik va hali joriy kun ichida → sariq pill ichida "N soatdan keyin tugaydi" (soat qolmasa daqiqada), joriy kun oxirigacha (23:59:59) qolgan vaqt virtual soat (`VIRTUAL_NOW_MS`) asosida hisoblanadi
- [x] Standalone Node testi bilan tekshirildi: uchala "Amal qilishi" holati (Doimiy/yashil, Muddati o'tgan/qizil, hali faol/sariq + soat-daqiqa chegara holati) va to'liq tahrirlash-rad etish-qayta tasdiqlash tsikli (a'zolar ro'yxati va turi to'g'ri yangilangani, holat draftga qaytib qayta tasdiqlanganda approved bo'lgani)

Tekshirildi: `node --check`, HTML teglar balansi, 278 ta ID noyobligi, barcha `getElementById` mosligi, va yuqoridagi ikkita standalone test.

## Holat: Yakunlandi (v3.14, brauzer sinovisiz)
