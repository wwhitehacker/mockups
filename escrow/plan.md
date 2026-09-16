# Escrow moduli — yangilangan jarayon rejasi

> Ushbu hujjat foydalanuvchi tomonidan berilgan asl so'rov (prompt) matni, o'zgarishsiz saqlangan.

Menda escrow folder da yangi ESCROW bo'limi uchun mockup qilingan. Lekin men jarayonni biroz o'zagrtirmoqchiman, menimcha jarayon biroz murakkabroq ekan aslida. Images da hozirgi kunda boshqa bir dasturda ishlab turgan huddi shu tizim screeshshotlari tasvirlangan.

Dastlab main doc yaratiladi, undan u uchun main deb nomlangan rasmlardagi jarayonlar ketadi, shaxs turi bo'yicha turli malumotlar kiritilishi mumkin bo'lishi kerak.

Va keyin buyer malumotlari kiritiladi, tartib bo'yicha u ham kiritiladi. Va so'ng seller malumotlari kiritiladi. Buyerda doverenney litso, ya'ni amaliyotni uning o'rniga bajaradigan odam bo'lishi mumkin, shuni hisobga olishingni hohlayman.

Va main doc yaratib olinishi kerak, dastlab u yaratilgandan keyin unga buyer va seller lar biriktiriladi. Bu yerda seller lar bir nechta odam bo'lishi mumkin.

Va yon tarafda file biriktirish imkoniyatlari ham bo'lishi kerak. Bir nechta turdagi file larni biriktirishi mumkin, file turini tanlaydi va file biriktiradi, masalan ariza, drugie tipidagi barcha turdagi file lar biriktirish imkonini beruvchi tip ham bo'lishi kerak.

Seller malumotlari kiritilayotganda naqt turi tanlanishi mumkin va karta orqali ham to'lov amalga oshirish mumkinligi tanlanadi, bu rasmlarda yaqqol qanaqa amalga oshirilayotgani ko'rsatilgan. Bunda agar naqt bo'lsa, hisob raqam yoziladigan joyda select bo'ladi va 20206 bilan boshlanadigan hisob raqamlar chiqib kelishi mumkin, va lekin mijoz hohlasa yangi 20206 bilan boshlanadigan 20 talik hisob raqam yaratish uchun button ham bo'lishi kerak.

Undan tashqari hujjat holatlari o'zgarib turishi mumkin, bu avtomat job orqali bo'ladi. Ya'ni: Yaratilgan, Yurorishga tayyor, o'zgartirilgan, bekkor qilingan. Va yana bir narsa, agar yuqoridagi 3 ta statusdan birida bo'lsa, unda uni bekor qilish uchun button bo'lishi kerak GetList da row da.

Va bu hujjat keyin integratsiyaga yuboriladi, jarayon ichida har bosqichda integratsiyaga yuboraman va qaysidur holatda bu hujjat integratsiya tarafidan Notariusga yuborildi holatiga o'tadi, bu holat mening tizimimda ham doimiy tekshirilib, shu holatga o'tsa men ham yangilab qo'yaman.

Va keyin Notarius tarafidan tasdiqlandi statusiga o'tadi. Va bu holatga o'tganda bizning tizim o'qib olib, shu holatga o'tgan bo'lsa avtomat tranzaktsiya o'tqizadi, tanlangan hisob raqamlar o'rtasida, va yakunlandi holatiga o'tqazadi.

Shu reja bo'yicha yangi mocup qilib ber shu folder da. Bu prompt ni ham shu yerda md ko'rinishida plan.md qilib saqlab qo'y.

---

## Amalga oshirish qaydlari (implementation notes)

> Ushbu bo'lim `escrow/escrow_mockup_v2.html` faylining **joriy holatini** tasvirlaydi va suhbat davomida kiritilgan barcha keyingi tuzatishlar bilan yangilab boriladi. Eski `escrow_mockup.html` fayli o'zgartirilmagan holda taqqoslash uchun saqlanadi.

### Dizayn
- Rang palitrasi, tugma/input/modal/pill uslublari — `template_retail.html` dagi dizayn tizimidan olingan (teal brend rangi, dark-mode qo'llab-quvvatlash, `template_retail.html` dagi CSS token va komponentlar).
- Yuqori header (info-bar + asosiy header + nav-tab qatori) — foydalanuvchi yuborgan haqiqiy CashRetail tizimi skrinshotiga mos qilib qurildi (Filial/Foydalanuvchi/Bo'lim/Kassa/Lavozim/Bank kuni qatori, qidiruv, bildirishnoma/sozlama/til/foydalanuvchi ikonkalari, pastda modul tablari — "Eskrou hisoblar" faol).
- Barcha ikonlar — inline SVG (tashqi shrift/CDN bog'liqligi yo'q).

### 1-bosqich — faqat asosiy (main) hujjat yaratiladi
Modal oynada: **Shartnoma sanasi** (kalendar, majburiy) + alohida **Vaqti** maydoni (ixtiyoriy, alohida ustunda), **Shartnoma summasi** (kiritilayotganda avtomatik "50 000" ko'rinishida formatlanadi), **Tip obyekt** (Ko'chmas mulk / Avtotransport / Maxsus texnika):
- Ko'chmas mulk → Kadastr raqami.
- Avtotransport va Maxsus texnika — bir xil maydonlar: **Marka** (qo'lda yozilmaydi, statik ro'yxatdan tanlanadi — keyinchalik boshqa tizimdan integratsiya qilinishi mumkin), Davlat raqami, Tex.pasport seriyasi/raqami. Marka tanlangach, unga tegishli Davlat raqami/Tex.pasport ma'lumotlari **avtomatik to'ldirilib, disable** bo'lib qoladi (registrdan kelgan deb hisoblanadi); marka tanlanmasa, bu maydonlar erkin qoladi.
- **To'lov turi**: To'liq hisob-kitob / Muddatli to'lov — muddatli tanlansa Boshlang'ich summa (shartnoma summasi kiritilmaguncha disable, umumiy summadan katta bo'lsa xato beradi) + avtomatik hisoblanadigan Qolgan summa + Muddatli to'lov sanasi (kalendar) ochiladi.
- **Tavsif maydoni yaratishda yo'q** (olib tashlandi — kerak bo'lmagani aytilgan).
Saqlangach status **Yaratilgan** bilan hujjat sahifasi ochiladi.

### Hujjat sahifasi — qoralama (draft) rejimi
Xaridor/Sotuvchi/Fayl bo'yicha har qanday qo'shish-tahrirlash-o'chirish amali darhol saqlanmaydi — sahifa tepasida sariq banner chiqib, **"Tasdiqlash"** bosilgandagina haqiqiy hujjatga yoziladi (yoki **"O'zgarishlarni bekor qilish"** bilan bekor qilinadi). Tasdiqlanmagan holatda status-harakat tugmalari (yuborish/simulyatsiya/bekor qilish) ko'rinmaydi. Sahifadan tasdiqlanmagan holda chiqishga urinilsa ogohlantirish chiqadi.

### Xaridor va Sotuvchi(lar)
- **Xaridor — faqat 1 ta** bo'lishi mumkin (biriktirilgach "Xaridor qo'shish" tugmasi yashiriladi). Har bir xaridorga **1 ta Ishonchli shaxs (doverennoye litso)** biriktirish mumkin.
- **Sotuvchilar — bir nechta** bo'lishi mumkin; ularning summalari yig'indisi shartnoma summasiga **teng bo'lishi shart** (panelda "Taqsimlangan: X / Y sum" ko'rsatkichi bor, oshib ketsa saqlashda xato beradi, "Integratsiyaga yuborish" ham yig'indi to'liq teng bo'lmaguncha bloklanadi).
- **Shaxs turi bo'yicha qidiruv**: "Jismoniy shaxs" tanlansa qidiruv **PINFL** orqali (F9), "Yuridik shaxs"/"YaTT" tanlansa **Kod klienti** orqali (F9) amalga oshiriladi.
- **Avtomatik to'ldirish + qulflash**: F9 orqali qidiruv natijasida kelgan Familiya/Ism/Sharif/PINFL (yoki Nomi/INN) maydonlari **disable** bo'lib qoladi (qo'lda o'zgartirib bo'lmaydi); agar qidiruv ishlatilmay qo'lda kiritilsa, bu maydonlar erkin qolaveradi — bu holat keyinchalik tahrirlashda ham saqlanadi.
- **Sotuvchi to'lovi**: Karta tanlansa — karta turi+raqami va avtomatik 23120-prefiksli tranzit hisob; Naqt tanlansa — 20206-prefiksli mavjud hisoblar select'i + "Yangi hisob yaratish" tugmasi (yangi 20 xonali 20206... hisob generatsiya qiladi).

### Fayllar
Yon panelda fayl turi select (Ariza, Shartnoma nusxasi, Pasport nusxasi, Boshqa) + biriktirish, bir nechta fayl/tur qo'llab-quvvatlanadi. **Integratsiyaga yuborishdan oldin kamida bitta fayl biriktirilgan bo'lishi shart** (bo'lmasa xato qaytariladi).

### "Ariza" yuklab olish
Xaridor va sotuvchi(lar) to'liq va to'g'ri kiritilib **Tasdiqlash** bosilgandan so'ng, agar hujjat **Yaratilgan** yoki **O'zgartirilgan** statusida bo'lsa — ro'yxatda (GetList) ham, hujjat sahifasida ham porlab turuvchi (glow/pulse effektli) yuklab olish icon'i chiqadi; bosilganda ariza matni fayl sifatida yuklanadi. Boshqa statuslarda (Yuborishga tayyor va undan keyingilari) bu icon ko'rinmaydi.

### Statuslar va cheklovlar
- **Statuslar**: Yaratilgan, Yuborishga tayyor, O'zgartirilgan, Bekor qilingan, Notariusga yuborildi, Notarius tomonidan tasdiqlandi, Yakunlandi.
- Ro'yxatda faqat birinchi uchta statusda (Yaratilgan/Yuborishga tayyor/O'zgartirilgan) "Bekor qilish" tugmasi ko'rinadi.
- **Integratsiyaga yuborishdan oldin qattiq tekshiruv**: xaridor va sotuvchi(lar) ma'lumotlari to'liq bo'lmasa, summalar yig'indisi mos kelmasa yoki fayl biriktirilmagan bo'lsa — aniq xato xabari bilan yuborish bloklanadi.
- **Faqat ko'rish rejimi**: hujjat "Notariusga yuborildi"/"Notarius tasdiqlandi"/"Yakunlandi"/"Bekor qilingan" statusiga o'tgach, Xaridor/Sotuvchi/Fayllar bo'limlarida qo'shish/tahrirlash/o'chirish tugmalari butunlay yo'qoladi — faqat ko'rish (masalan hisob kartasini ko'rish) qoladi.
- **Integratsiya simulyatsiyasi** — "Integratsiya holatini simulyatsiya qilish" tugmasi statusni navbat bilan Notariusga yuborildi → Notarius tomonidan tasdiqlandi → Yakunlandi qilib o'zgartiradi (real backend/job yo'q, faqat frontenddagi demo). **Provodka/tranzaksiya generatsiyasi olib tashlandi** — tizim hech qanday pravodka amaliyotini bajarmaydi, Notarius tasdiqlagach hujjat to'g'ridan-to'g'ri Yakunlandi holatiga o'tadi.

### Ro'yxat (GetList) sahifasi
- Sarlavha: **"ESKROU**-hisoblar bo'yicha shartnomalar" (ESKROU qismi katta harflarda), izoh matni yo'q.
- Yuqori ko'rsatkichlar (Jami/Jarayonda/Yakunlangan/Bekor qilingan statistika panellari) olib tashlangan.
- Status tablar (Barchasi/Jarayonda/Yakunlangan/Bekor qilingan) chap tomonda, "Shartnoma yaratish" va "Chop etish" tugmalari o'ng tomonda bir qatorda ("Hujjatlar" tugmasi yo'q).
- Har bir ustun ustida alohida qidiruv maydoni bor: Eskrou ID/Sana/Muddati/Summasi/Xaridor/Sotuvchilar — matn input; **Obyekt turi** va **Holati** — select (dropdown).
- Eskrou ID qisqartirilgan format: `ESC-XXXXX` (avvalgi uzun `ESC-000000XXXXX-006` o'rniga).
