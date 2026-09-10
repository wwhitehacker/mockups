/* =========================================================================
   ABS Gateway — shared JS: shell, mock data store, helpers
   ========================================================================= */

const ICONS = {
  dashboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`,
  transactions: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 10h12l-3-3"/><path d="M17 14H5l3 3"/></svg>`,
  problems: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  rules: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 14"/></svg>`,
  queue: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  drift: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 17 9 11 13 15 21 7"/><polyline points="14 7 21 7 21 14"/></svg>`,
  endpoints: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/><circle cx="12" cy="12" r="4"/></svg>`,
  settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
  download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  filter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
  warn: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
};

/* ========================================================================
   Mock data — seeded into localStorage, modifiable via UI
   ======================================================================== */

const DEFAULT_DATA = {
  mode: 'enabled', // enabled | offline-only | maintenance

  // Rules — junction many-to-many (bitta qoida bir nechta TableId uchun amal qiladi)
  tableTypes: [
    { id: 3020, name: 'IncomeCashOrder',           label: 'Kirim kassa orderi' },
    { id: 3021, name: 'OutgoingCashOrder',         label: 'Chiqim kassa orderi' },
    { id: 3030, name: 'OfflinePayment',            label: 'Offline to\'lov' },
    { id: 3041, name: 'AutoPayment',               label: 'Avtomatik to\'lov' },
    { id: 3050, name: 'IncomeTreasureMoney',       label: 'Xazina kirim' },
    { id: 3051, name: 'SendTreasureMoney',         label: 'Xazina chiqim' },
    { id: 3060, name: 'Reinforcement',             label: 'Tashish operatsiyasi' },
    { id: 3070, name: 'JuridicalClientOperation',  label: 'Yur. shaxs operatsiyasi' },
  ],

  rules: [
    {
      id: '8c8b1d54-3a1f-4c47-9a8d-7f2e1d3b9001',
      code: 'NIGHT_BATCH',
      desc: 'Tungi navbat — har xil hujjat turlari uchun bir vaqtda',
      tableIds: [3041, 3030, 3020],                       // junction Tables
      patterns: ['93609%11346%001', '95497%', '22618%'],  // junction Patterns — bir necha hisob guruhi
      codeFilial: '01125',
      currencyCode: 'UZS',
      cron: '0 22 * * *',
      duration: 9,
      priority: 10,
      enabled: true,
      nextOpensAt: '2026-05-23T22:00:00+05:00',
      activeNow: true,
    },
    {
      id: '8c8b1d54-3a1f-4c47-9a8d-7f2e1d3b9002',
      code: 'WEEKEND_95497',
      desc: 'Korporativ klient — hafta oxiri',
      tableIds: [3041],                                   // faqat AutoPayment
      patterns: ['95497%'],
      codeFilial: null,
      currencyCode: null,
      cron: '0 0 * * 6,0',
      duration: 48,
      priority: 20,
      enabled: true,
      nextOpensAt: '2026-05-30T00:00:00+05:00',
      activeNow: false,
    },
    {
      id: '8c8b1d54-3a1f-4c47-9a8d-7f2e1d3b9003',
      code: 'CORP_TEST',
      desc: 'Test rejimi',
      tableIds: [3041, 3030],                             // AutoPayment + OfflinePayment
      patterns: [],                                       // bo'sh = barcha hisoblar mos
      codeFilial: '01125',
      currencyCode: 'UZS',
      cron: '0 0 * * *',
      duration: 6,
      priority: 5,
      enabled: false,
      nextOpensAt: null,
      activeNow: false,
    },
  ],

  transactions: [
    {
      id: 'b1f8d7c2-4e09-4d3a-9c2b-8d5fe21c4458',
      gatewayId: '5a3b2c1d-8e7f-4d6c-9b0a-1234567890ab',
      docNumber: 'ICO-1458',
      docDate: '2026-05-23',
      tableId: 3020,
      tableName: 'IncomeCashOrder',
      documentId: 458912,
      debit: '1010100000001125001',
      credit: '2020800010054561125001',
      amount: 890000.00,
      currency: 'UZS',
      mode: 'SYNC',
      status: 'BEING_SENT',
      iabsCode: null,
      receivedAt: '2026-05-23T14:41:08+05:00',
      deliveredAt: null,
      iabsTransactionId: null,
      user: 'Azizbek Shodiyev',
      branch: '01125',
    },
    {
      id: '3afb12c0-9a8b-4c7d-bd2e-1f23456777ee',
      gatewayId: '5e213a7c-2b8e-4f1d-9c0a-bcd1ef234d33',
      docNumber: 'AP-236',
      docDate: '2026-05-23',
      tableId: 3041,
      tableName: 'AutoPayment',
      documentId: 12036,
      debit: '1010100000001125001',
      credit: '9360911346001000095',
      amount: 6500000.00,
      currency: 'UZS',
      mode: 'QUEUED',
      status: 'ACCOUNT_BLOCKED',
      iabsCode: 45,
      iabsCodeMsg: 'ACCOUNT_BLOCKED_ARREST',
      receivedAt: '2026-05-23T14:40:12+05:00',
      deliveredAt: null,
      iabsTransactionId: null,
      user: 'Azizbek Shodiyev',
      branch: '01125',
      ruleId: '8c8b1d54-3a1f-4c47-9a8d-7f2e1d3b9001',
    },
    {
      id: '3a72f9e1-4c1f-4a2b-bc0d-987654321001',
      gatewayId: '7c1a9d3b-5e2f-4c8d-a1b0-cdef12345678',
      docNumber: 'OCO-892',
      docDate: '2026-05-23',
      tableId: 3021,
      tableName: 'OutgoingCashOrder',
      documentId: 458911,
      debit: '2020800010054561125001',
      credit: '1010100000001125001',
      amount: 500000.00,
      currency: 'UZS',
      mode: 'SYNC',
      status: 'DELIVERED',
      iabsCode: 0,
      receivedAt: '2026-05-23T14:38:21+05:00',
      deliveredAt: '2026-05-23T14:38:23+05:00',
      iabsTransactionId: 'IBS-2026052300892',
      user: 'Gulnora Karimova',
      branch: '01125',
    },
    {
      id: '7f91a2b5-2a5e-4f3c-be1d-456789abc002',
      gatewayId: '8b2c4e6f-1d3a-5b7c-9e0f-12345abc6789',
      docNumber: 'ICO-1457',
      docDate: '2026-05-23',
      tableId: 3020,
      tableName: 'IncomeCashOrder',
      documentId: 458910,
      debit: '1010100000001125001',
      credit: '2020800010054568888001',
      amount: 250000.00,
      currency: 'UZS',
      mode: 'SYNC',
      status: 'ERROR_RESPONSE',
      iabsCode: 25,
      iabsCodeMsg: 'SENDER_ACCOUNT_NOT_CASHIER',
      receivedAt: '2026-05-23T14:37:02+05:00',
      deliveredAt: null,
      iabsTransactionId: null,
      user: 'Azizbek Shodiyev',
      branch: '01125',
    },
    {
      id: 'c12d8a4f-3b5c-4e7d-88a4-fedcba654003',
      gatewayId: '9d3e5f7a-2b4c-6d8e-0f1a-23456789abcd',
      docNumber: 'AP-235',
      docDate: '2026-05-23',
      tableId: 3041,
      tableName: 'AutoPayment',
      documentId: 12035,
      debit: '1010100000001125001',
      credit: '9360911346001000078',
      amount: 120000.00,
      currency: 'UZS',
      mode: 'QUEUED',
      status: 'GATEWAY_DELIVERED',
      iabsCode: null,
      receivedAt: '2026-05-23T14:35:44+05:00',
      deliveredAt: null,
      iabsTransactionId: null,
      user: 'Azizbek Shodiyev',
      branch: '01125',
      ruleId: '8c8b1d54-3a1f-4c47-9a8d-7f2e1d3b9001',
    },
    {
      id: 'e3c5d9b1-6b12-4f3a-9d2e-abc123def004',
      gatewayId: 'a4b5c6d7-3e4f-5a6b-7c8d-9e0f1a2b3c4d',
      docNumber: 'AP-234',
      docDate: '2026-05-23',
      tableId: 3041,
      tableName: 'AutoPayment',
      documentId: 12034,
      debit: '1010100000001125001',
      credit: '9360911346001000056',
      amount: 45000.00,
      currency: 'UZS',
      mode: 'QUEUED',
      status: 'GATEWAY_DELIVERED',
      iabsCode: null,
      receivedAt: '2026-05-23T14:34:18+05:00',
      deliveredAt: null,
      iabsTransactionId: null,
      user: 'Azizbek Shodiyev',
      branch: '01125',
      ruleId: '8c8b1d54-3a1f-4c47-9a8d-7f2e1d3b9001',
    },
    {
      id: 'b8f4d019-d019-4b5c-9c1f-fedcba987005',
      gatewayId: 'b5c6d7e8-4f5a-6b7c-8d9e-0f1a2b3c4d5e',
      docNumber: 'ICO-1456',
      docDate: '2026-05-23',
      tableId: 3020,
      tableName: 'IncomeCashOrder',
      documentId: 458909,
      debit: '1010100000001125001',
      credit: '2020800010054561125001',
      amount: 1250000.00,
      currency: 'UZS',
      mode: 'SYNC',
      status: 'DELIVERED',
      iabsCode: 0,
      receivedAt: '2026-05-23T14:30:09+05:00',
      deliveredAt: '2026-05-23T14:30:11+05:00',
      iabsTransactionId: 'IBS-2026052301456',
      user: 'Gulnora Karimova',
      branch: '01125',
    },
    {
      id: '9a017f1e-77ee-4d3a-bc2f-1234abcd006',
      gatewayId: 'c6d7e8f9-5a6b-7c8d-9e0f-1a2b3c4d5e6f',
      docNumber: 'AP-200',
      docDate: '2026-05-22',
      tableId: 3041,
      tableName: 'AutoPayment',
      documentId: 12030,
      debit: '1010100000001125001',
      credit: '9549700000054321125001',
      amount: 75000.00,
      currency: 'UZS',
      mode: 'QUEUED',
      status: 'HELD_AFTER_PRIOR_FAIL',
      iabsCode: null,
      receivedAt: '2026-05-22T23:12:33+05:00',
      deliveredAt: null,
      iabsTransactionId: null,
      user: 'Azizbek Shodiyev',
      branch: '01125',
      ruleId: '8c8b1d54-3a1f-4c47-9a8d-7f2e1d3b9002',
    },
    {
      id: '4c8e92fa-8b21-4f0a-92cd-fedcba321007',
      gatewayId: 'd7e8f9a0-6b7c-8d9e-0f1a-2b3c4d5e6f70',
      docNumber: 'OFP-77',
      docDate: '2026-05-22',
      tableId: 3030,
      tableName: 'OfflinePayment',
      documentId: 7712,
      debit: '9549700000087611125001',
      credit: '1010100000001125001',
      amount: 3500000.00,
      currency: 'UZS',
      mode: 'QUEUED',
      status: 'DELAYED_DELIVERY',
      iabsCode: 0,
      receivedAt: '2026-05-22T22:45:01+05:00',
      deliveredAt: '2026-05-23T07:02:14+05:00',
      iabsTransactionId: 'IBS-2026052300077',
      user: 'Gulnora Karimova',
      branch: '01125',
      ruleId: '8c8b1d54-3a1f-4c47-9a8d-7f2e1d3b9002',
    },
    {
      id: 'f5a30b71-3a72-4f9d-a9bc-fedc12345008',
      gatewayId: 'e8f9a0b1-7c8d-9e0f-1a2b-3c4d5e6f7a8b',
      docNumber: 'OCO-889',
      docDate: '2026-05-22',
      tableId: 3021,
      tableName: 'OutgoingCashOrder',
      documentId: 458889,
      debit: '2020800010054568888001',
      credit: '1010100000001125001',
      amount: 2100000.00,
      currency: 'UZS',
      mode: 'SYNC',
      status: 'DELIVERED',
      iabsCode: 0,
      receivedAt: '2026-05-22T18:21:55+05:00',
      deliveredAt: '2026-05-22T18:21:58+05:00',
      iabsTransactionId: 'IBS-2026052200889',
      user: 'Azizbek Shodiyev',
      branch: '01125',
    },
    {
      id: 'a1b2c3d4-2a5e-4f3c-be1d-7654abcdef009',
      gatewayId: 'f9a0b1c2-8d9e-0f1a-2b3c-4d5e6f7a8b9c',
      docNumber: 'ICO-1455',
      docDate: '2026-05-23',
      tableId: 3020,
      tableName: 'IncomeCashOrder',
      documentId: 458908,
      debit: '1010100000001125001',
      credit: '2020800010054568888001',
      amount: 75000.00,
      currency: 'UZS',
      mode: 'SYNC',
      status: 'ERROR_RESPONSE',
      iabsCode: 25,
      iabsCodeMsg: 'SENDER_ACCOUNT_NOT_CASHIER',
      receivedAt: '2026-05-23T12:20:11+05:00',
      deliveredAt: null,
      iabsTransactionId: null,
      user: 'Azizbek Shodiyev',
      branch: '01125',
    },
    {
      id: 'b2c3d4e5-3b5c-4e7d-88a4-654321abc010',
      gatewayId: 'a0b1c2d3-9e0f-1a2b-3c4d-5e6f7a8b9c0d',
      docNumber: 'ICO-1454',
      docDate: '2026-05-23',
      tableId: 3020,
      tableName: 'IncomeCashOrder',
      documentId: 458907,
      debit: '1010100000001125001',
      credit: '2020800010054568888001',
      amount: 50000.00,
      currency: 'UZS',
      mode: 'SYNC',
      status: 'ERROR_RESPONSE',
      iabsCode: 25,
      iabsCodeMsg: 'SENDER_ACCOUNT_NOT_CASHIER',
      receivedAt: '2026-05-23T09:55:42+05:00',
      deliveredAt: null,
      iabsTransactionId: null,
      user: 'Azizbek Shodiyev',
      branch: '01125',
    },
    {
      id: 'c3d4e5f6-6b12-4f3a-9d2e-abc456def011',
      gatewayId: 'b1c2d3e4-0f1a-2b3c-4d5e-6f7a8b9c0d1e',
      docNumber: 'ICO-1450',
      docDate: '2026-05-23',
      tableId: 3020,
      tableName: 'IncomeCashOrder',
      documentId: 458903,
      debit: '1010100000001125001',
      credit: '8888000123456000001',
      amount: 100000.00,
      currency: 'UZS',
      mode: 'SYNC',
      status: 'ERROR_RESPONSE',
      iabsCode: 15,
      iabsCodeMsg: 'RECEIVER_ACCOUNT_NOT_FOUND',
      receivedAt: '2026-05-23T08:02:33+05:00',
      deliveredAt: null,
      iabsTransactionId: null,
      user: 'Azizbek Shodiyev',
      branch: '01125',
    },
    {
      id: 'd4e5f6a7-d019-4b5c-9c1f-7890ab012',
      gatewayId: 'c2d3e4f5-1a2b-3c4d-5e6f-7a8b9c0d1e2f',
      docNumber: 'AP-201',
      docDate: '2026-05-22',
      tableId: 3041,
      tableName: 'AutoPayment',
      documentId: 12031,
      debit: '1010100000001125001',
      credit: '9549700000054321125001',
      amount: 100000.00,
      currency: 'UZS',
      mode: 'QUEUED',
      status: 'HELD_AFTER_PRIOR_FAIL',
      iabsCode: null,
      receivedAt: '2026-05-22T23:25:01+05:00',
      deliveredAt: null,
      iabsTransactionId: null,
      user: 'Azizbek Shodiyev',
      branch: '01125',
      ruleId: '8c8b1d54-3a1f-4c47-9a8d-7f2e1d3b9002',
    },
  ],

  snapshots: [
    {
      id: 's1', windowName: 'NIGHT_BATCH_01125',
      windowStart: '2026-05-22T22:00:00+05:00', windowEnd: '2026-05-23T07:00:00+05:00',
      account: '9360911346001000056', saldoOpen: 12500000, signedSum: -300000,
      saldoClose: 12250000, queuedCount: 3, severity: 'INFO', acknowledged: false,
    },
    {
      id: 's2', windowName: 'WEEKEND_95497',
      windowStart: '2026-05-17T00:00:00+05:00', windowEnd: '2026-05-19T00:00:00+05:00',
      account: '9549700000087611125001', saldoOpen: 87650000, signedSum: -3500000,
      saldoClose: 84100000, queuedCount: 1, severity: 'INFO', acknowledged: false,
    },
    {
      id: 's3', windowName: 'NIGHT_BATCH_01125',
      windowStart: '2026-05-20T22:00:00+05:00', windowEnd: '2026-05-21T07:00:00+05:00',
      account: '9360911346001000056', saldoOpen: 11100000, signedSum: -250000,
      saldoClose: 10850000, queuedCount: 2, severity: 'OK', acknowledged: true,
    },
    {
      id: 's4', windowName: 'NIGHT_BATCH_01125',
      windowStart: '2026-05-19T22:00:00+05:00', windowEnd: '2026-05-20T07:00:00+05:00',
      account: '9360911346001000078', saldoOpen: 4200000, signedSum: -90000,
      saldoClose: 4110000, queuedCount: 1, severity: 'OK', acknowledged: true,
    },
    {
      id: 's5', windowName: 'WEEKEND_95497',
      windowStart: '2026-05-10T00:00:00+05:00', windowEnd: '2026-05-12T00:00:00+05:00',
      account: '9549700000087611125001', saldoOpen: null, signedSum: 0,
      saldoClose: null, queuedCount: 0, severity: 'SKIPPED', acknowledged: false,
    },
  ],

  activeSnapshots: [
    { account: '9360911346001000056', saldoOpen: 12500000, queuedCount: 3, queuedSum: -300000, projected: 12200000, capturedAt: '2026-05-22T22:01:15+05:00' },
    { account: '9360911346001000078', saldoOpen: 5000000,  queuedCount: 1, queuedSum: -120000, projected: 4880000,  capturedAt: '2026-05-22T22:02:08+05:00' },
    { account: '9360911346001000095', saldoOpen: 2000000,  queuedCount: 1, queuedSum: -6500000, projected: -4500000, capturedAt: '2026-05-23T14:40:14+05:00' },
  ],

  settings: {
    adapter: 'fido',
    outboxIntervalSec: 3,
    outboxBatchSize: 50,
    httpTimeoutSec: 30,
    pollIntervalSec: 60,
    maxRetryAttempts: 12,
    rateLimit: 10,
    balanceCacheTtlSec: 30,
    timezone: 'Asia/Tashkent',
    retentionDelivered: 90,
    retentionFailed: 365,
    retentionFlushLog: 30,
    driftThresholds: [
      { ccy: 'UZS', info: 100000, warn: 10000000, critical: 100000000 },
      { ccy: 'USD', info: 10, warn: 1000, critical: 10000 },
    ],
  },
};

/* ========================================================================
   Storage layer
   ======================================================================== */

const STORE_KEY = 'absGatewayMock_v2';

const Store = {
  _data: null,
  load() {
    if (this._data) return this._data;
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) { this._data = JSON.parse(raw); return this._data; }
    } catch(e) { /* corrupt — re-seed */ }
    this._data = JSON.parse(JSON.stringify(DEFAULT_DATA));
    this.save();
    return this._data;
  },
  save() { localStorage.setItem(STORE_KEY, JSON.stringify(this._data)); },
  reset() { localStorage.removeItem(STORE_KEY); this._data = null; return this.load(); },
  get(key) { return this.load()[key]; },
  set(key, value) { this.load()[key] = value; this.save(); },
};

/* ========================================================================
   Formatting helpers
   ======================================================================== */

function fmtAmount(n, decimals = 2) {
  if (n == null) return '—';
  return n.toLocaleString('uz-UZ', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).replace(/,/g, ' ').replace(/ /g, ' ');
}
function fmtAccount(acc) {
  if (!acc) return '—';
  return acc.replace(/(.{4})/g, '$1 ').trim();
}
function fmtDateTime(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  const pad = n => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function fmtDateTimeLong(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  const pad = n => String(n).padStart(2, '0');
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}.${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}
function fmtShortId(guid) { return (guid || '').slice(0, 8); }

/* Status → pill mapping */
const STATUS_META = {
  BEING_SENT:           { label: 'BEING_SENT',           code: 37, color: 'blue',   short: 'Yuborilmoqda' },
  GATEWAY_DELIVERED:    { label: 'GATEWAY_DELIVERED',    code: 48, color: 'amber',  short: 'Gateway qabul qildi' },
  DELAYED_DELIVERY:     { label: 'DELAYED_DELIVERY',     code: 49, color: 'green',  short: 'Kechiktirib yetkazildi' },
  DELIVERED:            { label: 'DELIVERED',            code: 42, color: 'green',  short: 'Yetkazildi' },
  ERROR_RESPONSE:       { label: 'ERROR_RESPONSE',       code: 41, color: 'rose',   short: 'ABS xato qaytardi' },
  HELD_AFTER_PRIOR_FAIL:{ label: 'HELD_AFTER_PRIOR_FAIL',code:200, color: 'amber',  short: 'Oldingisi xato — ushlangan' },
  ACCOUNT_BLOCKED:      { label: 'ACCOUNT_BLOCKED',      code: 41, color: 'rose',   short: 'Hisob blokirovkasi' },
};

function statusPill(status) {
  const meta = STATUS_META[status] || { label: status, color: 'slate', code: '' };
  return `<span class="pill pill-${meta.color}"><span class="dot"></span>${meta.label}${meta.code ? ` (${meta.code})` : ''}</span>`;
}

function modePill(mode) {
  if (mode === 'SYNC')   return `<span class="pill pill-slate">SYNC</span>`;
  if (mode === 'QUEUED') return `<span class="pill pill-purple">QUEUED</span>`;
  return `<span class="pill pill-slate">${mode}</span>`;
}

/* ========================================================================
   Sidebar + Topbar shell (injected into every page)
   ======================================================================== */

const PAGES = {
  'index.html':        { key:'dashboard',    title:'Dashboard',                crumbs:['Dashboard'] },
  'queue.html':        { key:'queue',        title:'Offline navbat',          crumbs:['Offline navbat'] },
  'transactions.html': { key:'transactions', title:'Tranzaksiyalar (tarix)',  crumbs:['Tranzaksiyalar (tarix)'] },
  'problems.html':     { key:'problems',     title:'Muammoli tranzaksiyalar',  crumbs:['Muammoli tranzaksiyalar'] },
  'rules.html':        { key:'rules',        title:'Offline qoidalar',        crumbs:['Konfiguratsiya', 'Offline qoidalar'] },
  'snapshots.html':    { key:'drift',        title:'Snapshot va drift',       crumbs:['Audit', 'Snapshot va drift'] },
  'endpoints.html':    { key:'endpoints',    title:'Endpoint metrika',        crumbs:['Audit', 'Endpoint metrika'] },
  'settings.html':     { key:'settings',     title:'Sozlamalar',              crumbs:['Konfiguratsiya', 'Sozlamalar'] },
};

function currentPage() {
  const path = window.location.pathname;
  const fname = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
  return PAGES[fname] ? fname : 'index.html';
}

function renderShell({ title, sub, actions } = {}) {
  const cur = currentPage();
  const meta = PAGES[cur];

  // Counts for badges
  const data = Store.load();
  const probCount = data.transactions.filter(t =>
    t.status === 'ERROR_RESPONSE' || t.status === 'ACCOUNT_BLOCKED' || t.status === 'HELD_AFTER_PRIOR_FAIL'
  ).length;
  const queueCount = data.transactions.filter(t =>
    t.mode === 'QUEUED' && (t.status === 'GATEWAY_DELIVERED' || t.status === 'HELD_AFTER_PRIOR_FAIL' || t.status === 'ACCOUNT_BLOCKED')
  ).length;
  const driftCount = data.snapshots.filter(s => (s.severity === 'INFO' || s.severity === 'WARN' || s.severity === 'CRITICAL') && !s.acknowledged).length;
  const totalTx = data.transactions.length;
  const rulesCount = data.rules.length;

  const sidebar = `
    <aside class="sidebar">
      <div class="brand">
        <div class="brand-mark">24</div>
        <div>
          <div class="brand-name">Core 24/7</div>
          <div class="brand-sub">v0.1.0 · banking ops gateway</div>
        </div>
      </div>

      <div class="nav-section">
        <div class="nav-section-title">Monitoring</div>
        ${navLink('index.html', 'dashboard',    ICONS.dashboard,    'Dashboard',                null)}
        ${navLink('queue.html', 'queue',        ICONS.queue,        'Offline navbat',            queueCount ? { value: queueCount, kind: 'warn' } : null)}
        ${navLink('transactions.html','transactions', ICONS.transactions, 'Tranzaksiyalar (tarix)', totalTx)}
        ${navLink('problems.html', 'problems',  ICONS.problems,     'Muammoli',                  probCount ? { value: probCount, kind: 'danger' } : null)}
        ${navLink('snapshots.html','drift',     ICONS.drift,        'Snapshot va drift',         driftCount ? { value: driftCount, kind: 'warn' } : null)}
        ${navLink('endpoints.html','endpoints', ICONS.endpoints,    'Endpoint metrika',          null)}
      </div>

      <div class="nav-section">
        <div class="nav-section-title">Konfiguratsiya</div>
        ${navLink('rules.html', 'rules',        ICONS.rules,        'Offline qoidalar',          rulesCount)}
        ${navLink('settings.html','settings',   ICONS.settings,     'Sozlamalar',                null)}
      </div>

      <div class="sidebar-footer">
        Holati: ${modeChipSidebar(data.mode)}<br>
        Adapter: <strong>${data.settings.adapter.toUpperCase()}</strong><br>
        Oxirgi flush: <strong>2 daq oldin</strong>
      </div>
    </aside>
  `;

  const topbar = `
    <header class="topbar">
      <div class="crumbs">
        ${meta.crumbs.map((c, i, arr) => i === arr.length - 1
          ? `<span class="crumb-current">${c}</span>`
          : `<span>${c}</span><span class="crumb-sep">/</span>`
        ).join('')}
      </div>
      <div class="topbar-right">
        <div class="search">
          <span class="search-icon">${ICONS.search}</span>
          <input id="globalSearch" type="text" placeholder="Doc №, hisob, Guid, TableId, DocumentId..." />
          <span class="kbd">⌘K</span>
        </div>
        ${modeIndicator(data.mode)}
        <div class="user-chip">
          <div class="avatar">AZ</div>
          <div class="who">
            <div>Azizbek Shodiyev</div>
            <div class="who-role">Administrator · 01125</div>
          </div>
        </div>
      </div>
    </header>
  `;

  const headerHtml = `
    <div class="page-header">
      <div>
        <h1 class="page-title">${title || meta.title}</h1>
        ${sub ? `<div class="page-sub">${sub}</div>` : ''}
      </div>
      <div class="page-actions" style="display:flex; gap:8px;">${actions || ''}</div>
    </div>
  `;

  const main = document.querySelector('main.main');
  document.body.insertAdjacentHTML('afterbegin', `<div class="shell">${sidebar}<div class="main-col"><div></div></div></div>`);
  // Rearrange — move main into shell, then prepend topbar
  const shell = document.body.firstElementChild;
  const mainCol = shell.querySelector('.main-col');
  mainCol.innerHTML = topbar;
  if (main) {
    main.insertAdjacentHTML('afterbegin', headerHtml);
    mainCol.appendChild(main);
  }

  function navLink(href, key, icon, label, badge) {
    const isActive = PAGES[currentPage()].key === key;
    const badgeHtml = badge
      ? (typeof badge === 'object'
          ? `<span class="nav-count ${badge.kind || ''}">${badge.value}</span>`
          : `<span class="nav-count">${badge}</span>`)
      : '';
    return `<a class="nav-item ${isActive ? 'active' : ''}" href="${href}">${icon}<span>${label}</span>${badgeHtml}</a>`;
  }

  function modeIndicator(mode) {
    const meta = {
      'enabled':       { label: 'Yoqilgan',                cls: 'enabled' },
      'offline-only':  { label: 'Faqat offline rejim',     cls: 'offline-only' },
      'maintenance':   { label: 'Texnik xizmat',           cls: 'maintenance' },
    }[mode] || { label: mode, cls: 'enabled' };
    return `<div class="status-indicator ${meta.cls}"><span class="status-dot"></span>${meta.label}</div>`;
  }

  function modeChipSidebar(mode) {
    const m = { 'enabled': '<span style="color:var(--green); font-weight:600">Online</span>',
                'offline-only': '<span style="color:var(--amber); font-weight:600">Offline</span>',
                'maintenance': '<span style="color:var(--rose); font-weight:600">Maintenance</span>' }[mode];
    return m || mode;
  }

  // wire ⌘K
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      document.getElementById('globalSearch')?.focus();
    }
  });

  // wire search routing
  document.getElementById('globalSearch')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = e.target.value.trim();
      if (!q) return;
      window.location.href = `transactions.html?q=${encodeURIComponent(q)}`;
    }
  });
}

/* ========================================================================
   Toast notifications
   ======================================================================== */

function toast(msg, kind = 'success') {
  let host = document.querySelector('.toast-container');
  if (!host) {
    host = document.createElement('div');
    host.className = 'toast-container';
    document.body.appendChild(host);
  }
  const el = document.createElement('div');
  el.className = `toast ${kind}`;
  el.textContent = msg;
  host.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .2s'; }, 2500);
  setTimeout(() => el.remove(), 2900);
}

/* ========================================================================
   Slide-over panel
   ======================================================================== */

function slideoverOpen({ title, sub, body, footer }) {
  closeSlideover();
  const overlay = document.createElement('div');
  overlay.className = 'slideover-overlay';
  overlay.id = 'slideoverOverlay';
  overlay.onclick = closeSlideover;
  document.body.appendChild(overlay);

  const panel = document.createElement('aside');
  panel.className = 'slideover';
  panel.id = 'slideoverPanel';
  panel.innerHTML = `
    <div class="slideover-header">
      <div>
        <h2 class="slideover-title">${title}</h2>
        ${sub ? `<div class="slideover-sub">${sub}</div>` : ''}
      </div>
      <button class="close-btn" onclick="closeSlideover()">${ICONS.close}</button>
    </div>
    <div class="slideover-body">${body}</div>
    ${footer ? `<div class="slideover-footer">${footer}</div>` : ''}
  `;
  document.body.appendChild(panel);
  requestAnimationFrame(() => { overlay.classList.add('open'); panel.classList.add('open'); });
}

function closeSlideover() {
  const overlay = document.getElementById('slideoverOverlay');
  const panel = document.getElementById('slideoverPanel');
  if (overlay) { overlay.classList.remove('open'); setTimeout(() => overlay.remove(), 200); }
  if (panel)   { panel.classList.remove('open');   setTimeout(() => panel.remove(),   200); }
}

window.closeSlideover = closeSlideover;

/* ========================================================================
   Transaction detail body — shared across pages (queue, problems, transactions)
   ======================================================================== */

function buildTxDetailBody(t) {
  if (!t) return '<div class="empty">Tranzaksiya topilmadi</div>';
  const data = Store.load();
  const rule = t.ruleId ? data.rules.find(r => r.id === t.ruleId) : null;
  const isFailed = t.status === 'ERROR_RESPONSE' || t.status === 'ACCOUNT_BLOCKED' || t.status === 'HELD_AFTER_PRIOR_FAIL';

  return `
    <div style="display:flex; gap:8px; margin-bottom: 18px; flex-wrap: wrap;">
      ${statusPill(t.status)}
      ${modePill(t.mode)}
      ${t.iabsCode != null ? `<span class="pill pill-${t.iabsCode === 0 ? 'green' : 'rose'}"><span class="dot"></span>IABS kod ${t.iabsCode}${t.iabsCodeMsg ? ' · ' + t.iabsCodeMsg : ''}</span>` : ''}
    </div>

    <div class="label" style="margin-bottom: 8px;">Asosiy ma'lumotlar</div>
    <dl class="kv">
      <dt>Doc №</dt><dd class="mono">${t.docNumber}</dd>
      <dt>Doc date</dt><dd class="tnum">${t.docDate}</dd>
      <dt>TableId</dt><dd class="mono">${t.tableId} · ${t.tableName}</dd>
      <dt>DocumentId</dt><dd class="mono tnum">${t.documentId}</dd>
      <dt>Cashbox Request Id</dt><dd class="mono">${t.id}</dd>
      <dt>Gateway Request Id</dt><dd class="mono">${t.gatewayId}</dd>
      <dt>External Id (IABS)</dt><dd class="mono">${t.id}</dd>
      <dt>Foydalanuvchi</dt><dd>${t.user} · ${t.branch}</dd>
    </dl>

    <div class="label" style="margin: 18px 0 8px;">Hisoblar va summa</div>
    <dl class="kv">
      <dt>Debit</dt><dd class="acct">${fmtAccount(t.debit)}</dd>
      <dt>Credit</dt><dd class="acct">${fmtAccount(t.credit)}</dd>
      <dt>Summa</dt><dd class="tnum"><strong>${fmtAmount(t.amount)}</strong> ${t.currency}</dd>
    </dl>

    <div class="label" style="margin: 18px 0 8px;">Vaqt belgilari</div>
    <dl class="kv">
      <dt>Qabul qilindi</dt><dd class="tnum">${fmtDateTimeLong(t.receivedAt)}</dd>
      <dt>Yetkazildi</dt><dd class="tnum">${t.deliveredAt ? fmtDateTimeLong(t.deliveredAt) : '<span class="muted">— hali yetkazilmagan</span>'}</dd>
      <dt>IABS TransactionId</dt><dd class="mono">${t.iabsTransactionId || '<span class="muted">—</span>'}</dd>
    </dl>

    ${rule ? `
      <div class="label" style="margin: 18px 0 8px;">Offline qoida</div>
      <dl class="kv">
        <dt>Qoida</dt><dd><strong>${rule.code}</strong></dd>
        <dt>Pattern(lar)</dt><dd>${
          (rule.patterns && rule.patterns.length)
            ? rule.patterns.map(p => `<code class="mono">${p}</code>`).join(' ')
            : (rule.pattern ? `<code class="mono">${rule.pattern}</code>` : '<span class="muted">— barcha hisoblar</span>')
        }</dd>
        <dt>Filial</dt><dd>${rule.codeFilial || '<span class="muted">har qanday</span>'}</dd>
      </dl>` : ''}

    <div class="label" style="margin: 18px 0 8px;">Request payload (jsonb)</div>
    <pre class="code">{
  <span class="k">"externalId"</span>: <span class="s">"${t.id}"</span>,
  <span class="k">"bankDate"</span>: <span class="s">"${t.docDate.split('-').reverse().join('.')}"</span>,
  <span class="k">"documents"</span>: [{
    <span class="k">"type"</span>: <span class="s">"${t.tableName === 'OutgoingCashOrder' ? '203' : '103'}"</span>,
    <span class="k">"docNum"</span>: <span class="s">"${t.docNumber.split('-').pop()}"</span>,
    <span class="k">"sender"</span>: { <span class="k">"account"</span>: <span class="s">"${t.debit}"</span>, ... },
    <span class="k">"recipient"</span>: { <span class="k">"account"</span>: <span class="s">"${t.credit}"</span>, ... },
    <span class="k">"amount"</span>: <span class="n">${(t.amount * 100).toFixed(0)}</span>,
    <span class="k">"action"</span>: <span class="n">41</span>
  }]
}</pre>

    ${isFailed && t.iabsCode != null ? `
      <div class="label" style="margin: 18px 0 8px;">IABS javobi</div>
      <pre class="code">{
  <span class="k">"code"</span>: <span class="n">${t.iabsCode}</span>,
  <span class="k">"msg"</span>: <span class="s">"${t.iabsCodeMsg || ''}"</span>
}</pre>
    ` : t.iabsCode === 0 ? `
      <div class="label" style="margin: 18px 0 8px;">IABS javobi</div>
      <pre class="code">{
  <span class="k">"code"</span>: <span class="n">0</span>,
  <span class="k">"responseBody"</span>: {
    <span class="k">"createdDocuments"</span>: [{
      <span class="k">"externalId"</span>: <span class="s">"${t.id}"</span>,
      <span class="k">"transactionId"</span>: <span class="s">"${t.iabsTransactionId || ''}"</span>
    }]
  }
}</pre>` : ''}
  `;
}

/* ========================================================================
   Expose globals
   ======================================================================== */

window.GW = {
  Store, ICONS, STATUS_META, PAGES, fmtAmount, fmtAccount, fmtDateTime, fmtDateTimeLong, fmtShortId,
  statusPill, modePill, renderShell, toast, slideoverOpen, closeSlideover, buildTxDetailBody,
};
