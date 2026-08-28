# Compas Owner — Bino konfiguratsiyasi (4-sub-loyiha) — dizayn

Sana: 2026-07-20

## Kontekst

`Compas Owner`ning roadmap'idagi 4-sub-loyiha: bino/qavat/xona/kamera konfiguratsiyasi (`owner/building.html`). Foydalanuvchi buni ataylab "juda creative va yoqimli jarayon" bo'lishini so'radi — shuning uchun dizayn og'irlik markazi shu yerda: bosqichli wizard + jonli vizual önizleme + mikro-animatsiyalar, oddiy CRUD formadan farqli.

Vizual yo'nalish uch variant (A: bino ko'ndalang kesimi, B: blueprint grid, C: bosqichli wizard) ko'rsatilib, foydalanuvchi **C**ni tanladi, so'ng kamera biriktirish uchun **vizual xona-plitkalar**ni tanladi (A'ning bir qismini C ichiga singdirish).

## Qamrov (bu spec)

Faqat Owner tomoni — `owner/building.html` (bino/qavat/xona/kamera CRUD wizard'i) va yangi `WL_BUILDINGS` ma'lumot modeli. **`rooms.html`/`security-cameras.html`ni yangi ko'p-bino modeliga ulash bu spec doirasida emas** — ular hozirgi `WL_FLOORS`/`WL_ROOMS`/`WL_CAMERAS`dan ishlashda davom etadi, o'zgarmaydi. Bu RBAC sub-loyihasidagi bilan bir xil naqsh: avval Owner-tomon konfiguratsiya UI'si, keyin (alohida bosqichda) asosiy platformaga real integratsiya.

## Ma'lumot modeli (`mock-data.js`)

```js
const WL_FLOOR_AMENITIES = ['ablution', 'coffee', 'water', 'fridge']; // ikonka/label uchun katalog

const WL_BUILDINGS = [
  {
    id: 'bld-1', name: '...', address: '...',
    floors: [
      {
        id, name /* masalan "4-qavat" yoki moslashtirilgan nom */,
        bathroomCount: number,
        amenities: ['coffee', 'water'], // WL_FLOOR_AMENITIES'dan tanlangan qism
        rooms: [
          { id, name, cap: number, status: 'active' | 'inactive' },
        ],
      },
      // ...
    ],
    cameras: [
      { id, name, floorId, roomId /* null = umumiy zona */, manufacturer, model, address, status: 'online' | 'offline' },
    ],
  },
];
```

Boshlang'ich holatda **bitta seed bino** (`bld-1`) — mavjud `WL_FLOORS`/`WL_ROOMS`ning bir qismiga o'xshash (real his qilinishi uchun), lekin mustaqil nusxa (RBAC bosqichida `hr-employees.html` real integratsiya kutayotgani kabi, bu ham keyingi bosqichni kutadi).

## `owner/building.html` — sahifa tuzilmasi

**Landing (bosh holat)**: "Binolar" ro'yxati — har bino uchun karta (nomi, manzili, N qavat/M xona/K kamera qisqacha statistikasi), + "Yangi bino qo'shish" tugmasi. Bino kartasiga bosilsa — pastdagi wizard **shu bino ma'lumotlari bilan** ochiladi, bosqich-belgilar erkin bosiladigan (istalgan bosqichga sakrash mumkin — bu tahrirlash, majburiy ketma-ketlik emas). "Yangi bino" tugmasi bosilsa — bo'sh wizard, bosqichlar **ketma-ket majburiy** (keyingi bosqichga faqat joriysi to'ldirilgach o'tiladi).

**Wizard — 4 bosqich + progress-bar (4 segment)**:

1. **Bino** — nomi, manzili (matn maydonlari).
2. **Qavatlar** — "Qavat qo'shish" tugmasi bilan bitta-bitta qavat qo'shiladi: nomi (matn), hojatxona soni (+/− stepper), amenities checkboxlari (Taxoratxona/Kofe-mashina/Suv-mashina/Muzlatgich — `WL_FLOOR_AMENITIES` katalogidan, ikonka bilan). Qo'shilgan qavatlar shu bosqichda ro'yxat sifatida ko'rinadi (tahrirlash/o'chirish imkoni bilan). **Yon panelda jonli bino-kesim önizleme** (`rooms.html`dagi `.wl-building` vizual naqshining kichraytirilgan versiyasi) — har qavat qo'shilganda yangi "band" animatsiyali qo'shiladi (`@keyframes` slide-down/fade).
3. **Xonalar** — qavat tab'lari (2-bosqichda qo'shilgan qavatlar bo'yicha). Tanlangan qavat uchun "Xona qo'shish": nomi, sig'im (+/− stepper), holat (Faol/Faol emas segmented tugma). Xonalar kichik kartochkalar ro'yxatida.
4. **Kameralar** — qavat tab'lari. Tanlangan qavatning xonalari **kichik plitkalar** sifatida (+ "Umumiy zona" plitkasi) ko'rsatiladi. Plitkaga bosilsa inline forma ochiladi: kamera nomi, ishlab chiqaruvchi (select: Hikvision/Dahua/Axis/Uniview/Boshqa), IP/stream manzili. "Ulash" tugmasi `wlBtnLoading()` bilan simulyatsiya qiladi (~600ms), so'ng plitkada kichik yashil "online" nuqta + kamera nomi paydo bo'ladi, `wlToast("Kamera ulandi va ishlay boshladi.")`.

**Yakun ekrani** (4-bosqichdan keyin, faqat "Yangi bino" oqimida): tabriklash matni + `wlConfettiBurst()` (mavjud, `app.js`) + "Binolar ro'yxatiga qaytish" tugmasi.

## Mikro-animatsiyalar (loyihaning mavjud "delight" naqshlariga mos)

- Qavat qo'shilganda: önizleme'dagi yangi band `@keyframes wl-floor-grow` (height/opacity 0→to'liq, ~300ms ease-out) bilan paydo bo'ladi.
- Xona/kamera plitkasi qo'shilganda: mavjud `.badge-tile`/`.card` hover-lift naqshiga mos kichik "pop-in" (`wl-fade-in`, mavjud keyframe, allaqachon `styles.css`da bor).
- Kamera ulanganda: `wlConfettiBurst()` (kichik, chunki bu tez-tez takrorlanadigan amal — badge yuborishdagidek katta emas) + compass-loader (`wlBtnLoading`).

## Qamrov chegaralari (ataylab)

- `rooms.html`/`security-cameras.html` bilan integratsiya — keyingi bosqich.
- Kamera "ulash"— real backend/tarmoq integratsiyasi yo'q, faqat vizual simulyatsiya (loader + status o'zgarishi).
- Qavat/xona/kamerani o'chirish — sahifa xotirasida (`.splice()`), backend yo'q, sahifa qayta yuklansa boshlang'ich holatga qaytadi (loyihaning umumiy konvensiyasi).
- Wizard bosqichlari orasida validatsiya minimal (bo'sh nom bilan o'tishga urinilsa `wlToast` orqali ogohlantiriladi, murakkab validatsiya yo'q).

## Fayllar

- `mock-data.js` — `WL_FLOOR_AMENITIES`, `WL_BUILDINGS` (1 seed bino bilan).
- `i18n.js` — wizard bosqichlari, amenities, kamera forma maydonlari uchun yangi kalitlar (UZ/RU).
- `app.js` — `wlConfettiBurst()` mavjud (qayta ishlatiladi), yangi umumiy helper kerak bo'lmaydi (hammasi `building.html`ning o'z inline scriptida).
- `styles.css` — `wl-floor-grow` keyframe, kichik stepper (+/−) komponenti, wizard progress-bar segmentlari, kamera-plitka stillar uchun qo'shimchalar (mavjud `.wl-building`/`.wl-floor`/`.cam-tile` naqshlaridan qayta foydalaniladi, imkon qadar).
- `owner/building.html` — to'liq qayta yoziladi (hozirgi stub o'rniga).
- `owner/index.html` — "Bino konfiguratsiyasi" dashboard kartasidan "Tez orada" chip'i olib tashlanadi.
- `plan.md` — "Compas Owner" bo'limi yangilanadi (4-sub-loyiha ✅).
