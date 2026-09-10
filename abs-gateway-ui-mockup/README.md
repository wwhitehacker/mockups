# ABS Gateway WebApi — UI Mockup

`CashManagement.ABS.Gateway.WebApi` uchun operator UI'sining statik mockup'i. Sidebar yuqorisida UI brendi sifatida **Core 24/7** ko'rsatiladi (faqat ko'rinish nomi — kod va loyihalarda `ABS.Gateway` saqlanadi). Brauzerda ochib ko'rish mumkin — hech qanday build talab qilinmaydi.

## Qanday ko'rish

```bash
# Linux
xdg-open docs/backend_mds/abs-gateway-ui-mockup/index.html

# macOS
open docs/backend_mds/abs-gateway-ui-mockup/index.html

# yoki shunchaki Finder/Explorer'dan double-click
```

## Sahifalar

| Fayl | Ma'no |
|---|---|
| `index.html` | **Dashboard** — KPI'lar, 24-soatlik chart, holat taqsimoti, so'nggi faollik, faol oynalar |
| `queue.html` | **Offline navbat** — `sys_present_abs_outbox` ko'rinishi: hozir navbatda Pending va Permanent fail operator review kutyotgan yozuvlar. Qayta urinish/Dismiss harakatlari |
| `transactions.html` | **Tranzaksiyalar (tarix)** — `sys_abs_outbox` to'liq arxivi. Id (Guid), Doc №, TableId, DocumentId, hisob (LIKE), holat, rejim, sana bo'yicha filtrlar |
| `problems.html` | **Muammoli tranzaksiyalar** — agregatsiya (hisoblar bo'yicha) + tafsilot (yozuvlar bo'yicha) ikkita tab |
| `rules.html` | **Offline qoidalar** — pattern + cron CRUD, slide-over editor, pattern sinash widget |
| `snapshots.html` | **Snapshot va drift** — faol oynalar, drift tarixi (severity filter), chegaralar |
| `endpoints.html` | **Endpoint metrika** — Gateway'ga kelgan API chaqiriqlarining endpoint bo'yicha statistika, inbound/outbound tab, real-time log'lar |
| `settings.html` | **Sozlamalar** — Gateway holati (Yoqilgan/Offline/Maintenance), adapter, integratsiya, drift chegaralari, retention |

## Interaktiv elementlar (ishlovchi)

Bu **mockup**, lekin asosiy harakatlar haqiqatda ishlaydi va o'zgarishlar `localStorage` da saqlanadi:

- **Settings → Gateway holati** — uchta rejimdan birini tanlash. Yangilangach, topbar status indicator butun sahifalarda o'zgaradi.
- **Rules → Yangi qoida / Tahrir** — slide-over panel ochiladi, saqlash mockup ma'lumotlarga qo'shiladi.
- **Rules → Toggle on/off** — qoidani yoqish/o'chirish.
- **Rules → Pattern sinash** — kiritilgan hisobni mavjud qoidalarga taqqoslab, qaysi qoida yutganini ko'rsatadi.
- **Transactions → Filtr** — Id (Guid kichik bo'lakli ham), TableId, DocumentId, hisob LIKE, holat, rejim, sana bo'yicha ishlaydi.
- **Transactions → Tafsilot** — qatorga bosib slide-over orqali to'liq detail (request/response JSON, qoida bog'lanishi).
- **Transactions → Retry / Dismiss** — failed yozuvlar uchun.
- **Problems → Tab almashish** — agregatsiya va tafsilot orasida.
- **Problems → Bulk retry / dismiss** — checkbox bilan tanlab.
- **Snapshots → Tab almashish** — faol/tarix/legenda.
- **Snapshots → Tasdiqlash** — drift hodisalarini acknowledge qilish.
- **Snapshots → Severity filtri** — tarix tabida.
- **Endpoint metrika → Log filtri** — daraja (INFO/WARN/ERROR/DEBUG) va matn izlash.
- **Endpoint metrika → Tab almashish** — Inbound (cashbox → Gateway), Outbound (Gateway → IABS), So'nggi log'lar.
- **Rules → Cron tarjimasi** — cron ifoda yozilganda darhol inson tilida ko'rinadi (masalan "Har kuni soat 22:00 da · 9 soatga").
- **Global search (⌘K / Ctrl+K)** — har qanday sahifadan transactions sahifasiga qidirish.
- **Toast notifications** — har bir harakat tasdig'i o'ng past burchakda.

## Holatni qayta tiklash

Mockup ma'lumotlarini boshlang'ich holatga qaytarish uchun brauzer console'dan:

```js
localStorage.removeItem('absGatewayMock_v2');
location.reload();
```

## Dizayn prinsiplari

- **Banking konservativ palette** — indigo birlamchi, slate yordamchi, emerald/amber/rose status
- **JetBrains Mono** texnik qiymatlar uchun, **Inter** UI uchun
- **Hisob raqamlarni formatlash** — `9360 9113 4600 1000 095` (har 4 belgi orasi)
- **Status pill'lar** doimo kod bilan — `DELIVERED (42)`, `ERROR_RESPONSE (41)`
- **Tabs va slide-over** — bir sahifaga 2-3 ta vazifani tiqib tashlamaslik uchun
- **Sticky header + sidebar** — uzun jadvallarda yo'qolib qolmaslik uchun
- **Hairline borderlar** — banking dashboardlardagi denser layout

## Fayl tuzilishi

```
abs-gateway-ui-mockup/
├── README.md          ← ushbu fayl
├── styles.css         ← design tokens + barcha styling
├── app.js             ← shared shell (sidebar, topbar), mock data, helperlar
├── index.html         ← Dashboard
├── transactions.html  ← Tranzaksiyalar
├── problems.html      ← Muammoli
├── queue.html         ← Offline navbat (Present jadval ko'rinishi)
├── rules.html         ← Offline qoidalar
├── snapshots.html     ← Snapshot va drift
├── endpoints.html     ← Endpoint metrika va log'lar
└── settings.html      ← Sozlamalar
```

`app.js` ichida sidebar va topbar HTML'i bir joyda turadi va har sahifada qayta render qilinadi — shu sababli ranglar va navigatsiya barcha sahifalarda **bir xil ko'rinadi**.
