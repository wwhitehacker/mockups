/* Compass mock data — shared across all pages, no backend. */

/* ============================================================
   Company config — Compass is company-agnostic. Change this one
   object (name/website) to adapt the whole platform to any
   organization's own branding; nothing else needs to change.

   Persisted (_SEED+localStorage, wlSaveCompany()) since `name` is no longer
   a fixed mock value — Compass Owner (owner/organizations.html) sets it
   when registering/renaming the organization, and that must show up
   everywhere WL_COMPANY.name is read: Compass Business's sidebar brand,
   the main Compass platform's sidebar/login/company-about card, etc. —
   all of which already just read `WL_COMPANY.name` as a plain property, so
   nothing about THEM needed to change, only how WL_COMPANY itself loads.
   `industry`/`founded`/`mission` stay mock values for now — the
   organization enters those itself via Compass Business (not built yet). */
const WL_COMPANY_SEED = {
  name: 'Sizning Kompaniyangiz',
  domain: 'example.com',
  industry: 'IT / Dasturiy ta\'minot',
  founded: 2019,
  mission: "Har bir xodim o'z ishidan g'ururlansin va rivojlanish uchun eng qulay muhitga ega bo'lsin — biz shu uchun ishlaymiz.",
};
let WL_COMPANY = WL_COMPANY_SEED;
try { const s = localStorage.getItem('wl_company'); if (s) WL_COMPANY = JSON.parse(s); } catch (e) {}
function wlSaveCompany() { localStorage.setItem('wl_company', JSON.stringify(WL_COMPANY)); }

/* "Me" is normally u-aziz, but can be switched to any employee for testing
   via the user-chip in the topbar (wlSwitchUser(), app.js) — persisted in
   localStorage so the whole app (every page) sees the switch after reload. */
const WL_ME_ID = localStorage.getItem('wl_active_user') || 'u-aziz';

const WL_EMPLOYEES_SEED = [
  { id: 'u-ceo',    name: 'Sardor Yusupov',    initials: 'SY', pal: '',     role: 'CEO',                    roleRu: 'CEO',                        roleEn: 'CEO',                        dept: 'Rahbariyat', tenure: '6 yil 2 oy', manager: null,       projects: [WL_COMPANY.name], photo: 'images/man1.jpg', roleId: 'role-ceo', positionId: 'pos-ceo', hireDate: '2020-06-08', techStack: ['Strategiya', 'Moliya', 'Rahbarlik', 'Muzokaralar'], interests: ['Golf', "Kitob o'qish"], probation: false,
    patronymic: 'Alijonovich', birthDate: '1978-03-14', idDocType: 'passport', idDocNumber: 'AC1049582', citizenship: "O'zbekiston", region: 'Toshkent shahri', maritalStatus: true,
    phone: '+998 90 100 10 01', email: 'sardor.yusupov@example.com', emergencyPhone: '+998 91 100 10 02',
    workHistory: [{ company: 'Prime Ventures', position: 'Direktor', from: '2012-02-01', to: '2020-05-01' }],
    skills: [{ catalogId: 'sk-10', level: 5 }, { catalogId: 'sk-8', level: 5 }, { catalogId: 'sk-11', level: 5 }, { catalogId: 'sk-13', level: 4 }],
    customCertificates: ['Executive Leadership Program'],
    bio: `${WL_COMPANY.name} — odamlarning har kuni g'urur bilan kelishni xohlaydigan kompaniyasini qurish bizning maqsadimiz. Savol yoki taklifingiz bo'lsa, eshigim doim ochiq.`,
    bioRu: `Наша цель — построить компанию ${WL_COMPANY.name}, куда люди каждый день приходят с гордостью. Если есть вопрос или предложение — моя дверь всегда открыта.`,
    bioEn: `Our goal is to build a company at ${WL_COMPANY.name} that people are proud to walk into every day. If you have a question or a suggestion, my door is always open.` },
  { id: 'u-cto',    name: 'Dilnoza Rashidova', initials: 'DR', pal: 'pal-3',role: 'CTO',                    roleRu: 'CTO',                         roleEn: 'CTO',                         dept: 'Texnologiya', tenure: '5 yil 1 oy', manager: 'u-ceo',    projects: ['Platform Strategy'], photo: 'images/women1.jpg', roleId: 'role-cto', positionId: 'pos-cto', hireDate: '2021-07-08', techStack: ['Arxitektura', '.NET', 'Cloud', 'Texnik strategiya'], interests: ['Shaxmat', 'Marafon'], probation: false,
    patronymic: 'Rustamovna', birthDate: '1991-09-22', idDocType: 'passport', idDocNumber: 'AC2049117', citizenship: "O'zbekiston", region: 'Toshkent shahri', maritalStatus: true,
    phone: '+998 90 200 20 01', email: 'dilnoza.rashidova@example.com', emergencyPhone: '+998 91 200 20 02',
    workHistory: [{ company: 'SoftLine LLC', position: 'Bosh dasturchi', from: '2016-03-01', to: '2021-06-01' }],
    skills: [{ catalogId: 'sk-1', level: 5 }, { catalogId: 'sk-10', level: 4 }, { catalogId: 'sk-11', level: 5 }, { catalogId: 'sk-13', level: 4 }],
    customCertificates: ['Enterprise Architecture Certification'] },
  { id: 'u-em',     name: 'Javlon Tursunov',   initials: 'JT', pal: 'pal-4',role: 'Engineering Manager',    roleRu: 'Инженерный менеджер',         roleEn: 'Engineering Manager',         dept: 'Backend', tenure: '4 yil 7 oy',  manager: 'u-cto',    projects: ['XB Cashbox', 'IHMA Gateway'], photo: 'images/man4.jpg', roleId: 'role-employee', positionId: 'pos-eng-manager', hireDate: '2022-01-08', techStack: ['.NET', 'Jamoa boshqaruvi', 'Agile', 'System Design'], interests: ['Velosiped', 'Fotografiya'], probation: false,
    patronymic: 'Baxtiyorovich', birthDate: '1993-05-11', idDocType: 'passport', idDocNumber: 'AC3049233', citizenship: "O'zbekiston", region: 'Toshkent viloyati', maritalStatus: true,
    phone: '+998 90 300 30 01', email: 'javlon.tursunov@example.com', emergencyPhone: '+998 91 300 30 02',
    workHistory: [{ company: 'Devcom', position: 'Backend dasturchi', from: '2017-04-01', to: '2021-12-01' }],
    skills: [{ catalogId: 'sk-1', level: 5 }, { catalogId: 'sk-10', level: 4 }, { catalogId: 'sk-7', level: 4 }, { catalogId: 'sk-13', level: 3 }] },
  { id: 'u-rm',     name: 'Malika Qodirova',   initials: 'MQ', pal: 'pal-5',role: 'Resource Manager',       roleRu: 'Ресурс-менеджер',             roleEn: 'Resource Manager',             dept: 'People Ops', tenure: '3 yil 9 oy', manager: 'u-cto',    projects: ['Resourcing'], photo: 'images/women5.jpg', roleId: 'role-rm', positionId: 'pos-resource-manager', hireDate: '2022-11-08', techStack: ['Resurslashtirish', 'Rejalashtirish', 'Excel', 'Kommunikatsiya'], interests: ['Yoga', 'Sayohat'], probation: false,
    patronymic: 'Erkinovna', birthDate: '1996-01-27', idDocType: 'passport', idDocNumber: 'AC4049845', citizenship: "O'zbekiston", region: 'Samarqand', maritalStatus: false,
    phone: '+998 90 400 40 01', email: 'malika.qodirova@example.com', emergencyPhone: '+998 91 400 40 02',
    workHistory: [{ company: 'HR Solutions', position: 'HR mutaxassisi', from: '2019-02-01', to: '2022-10-01' }],
    skills: [{ catalogId: 'sk-9', level: 5 }, { catalogId: 'sk-8', level: 5 }, { catalogId: 'sk-11', level: 5 }, { catalogId: 'sk-13', level: 3 }] },
  { id: 'u-aziz',   name: 'Azizbek Shodiyev',  initials: 'AS', pal: '',     role: 'Backend dasturchi',      roleRu: 'Backend-разработчик',         roleEn: 'Backend Developer',            dept: 'Backend', tenure: '2 yil 3 oy',  manager: 'u-em',     rm: 'u-rm', projects: ['XB Cashbox', 'ATM Gateway'], photo: 'images/man5.jpg', orgUnitId: 'org-4', roleId: 'role-employee', positionId: 'pos-backend', hireDate: '2024-05-08', techStack: ['.NET', 'PostgreSQL', 'RabbitMQ', 'Docker'], interests: ['Shaxmat', 'Gaming'], probation: false,
    patronymic: "G'ayratovich", birthDate: '2000-02-18', idDocType: 'passport', idDocNumber: 'AC5049661', citizenship: "O'zbekiston", region: 'Toshkent shahri', maritalStatus: false,
    phone: '+998 90 500 50 01', email: 'azizbek.shodiyev@example.com', emergencyPhone: '+998 91 500 50 02',
    firstJob: true, workHistory: [],
    skills: [{ catalogId: 'sk-1', level: 4 }, { catalogId: 'sk-2', level: 4 }, { catalogId: 'sk-3', level: 3 }, { catalogId: 'sk-13', level: 3 }],
    bio: "Salom! Men Aziz, backend dasturchiman. .NET va PostgreSQL bilan ishlashni yaxshi ko'raman, bo'sh vaqtimda shaxmat o'ynayman.",
    bioRu: 'Привет! Я Азиз, backend-разработчик. Люблю работать с .NET и PostgreSQL, в свободное время играю в шахматы.',
    bioEn: "Hi! I'm Aziz, a backend developer. I love working with .NET and PostgreSQL, and in my spare time I play chess." },
  { id: 'u-nigora', name: 'Nigora Alimova',    initials: 'NA', pal: 'pal-2',role: 'Frontend dasturchi',     roleRu: 'Frontend-разработчик',        roleEn: 'Frontend Developer',           dept: 'Frontend', tenure: '1 yil 8 oy', manager: 'u-em',     rm: 'u-rm', projects: ['Compass Portal'], photo: 'images/women3.jpg', roleId: 'role-employee', positionId: 'pos-frontend', hireDate: '2024-12-08', techStack: ['Vue.js', 'TypeScript', 'Figma', 'CSS'], interests: ['Rasm chizish', 'Sayohat'], probation: true,
    patronymic: 'Shukurovna', birthDate: '2002-07-04', idDocType: 'id_card', idDocNumber: 'PL0498221', citizenship: "O'zbekiston", region: "Farg'ona", maritalStatus: false,
    phone: '+998 90 600 60 01', email: 'nigora.alimova@example.com', emergencyPhone: '+998 91 600 60 02',
    firstJob: true, workHistory: [],
    skills: [{ catalogId: 'sk-4', level: 4 }, { catalogId: 'sk-5', level: 3 }, { catalogId: 'sk-13', level: 3 }] },
  { id: 'u-otabek', name: "Otabek G'oyipov",   initials: 'OG', pal: 'pal-6',role: 'Team Lead',               roleRu: 'Тимлид',                      roleEn: 'Team Lead',                   dept: 'Backend', tenure: '4 yil 1 oy',  manager: 'u-em',     rm: 'u-rm', projects: ['XB Cashbox'], photo: 'images/man3.jpg', orgUnitId: 'org-4', roleId: 'role-employee', positionId: 'pos-team-lead', hireDate: '2022-07-08', techStack: ['.NET', 'System Design', 'Mentorlik', 'Code Review'], interests: ['Futbol', 'Bolalar bilan vaqt'], probation: false,
    patronymic: 'Zokirovich', birthDate: '1997-11-30', idDocType: 'passport', idDocNumber: 'AC6049389', citizenship: "O'zbekiston", region: 'Toshkent shahri', maritalStatus: true,
    phone: '+998 90 700 70 01', email: 'otabek.goyipov@example.com', emergencyPhone: '+998 91 700 70 02',
    workHistory: [{ company: 'ByteWorks', position: 'Backend dasturchi', from: '2019-01-01', to: '2022-06-01' }],
    skills: [{ catalogId: 'sk-1', level: 5 }, { catalogId: 'sk-10', level: 4 }, { catalogId: 'sk-7', level: 4 }] },
  { id: 'u-shahnoza', name: 'Shahnoza Yoqubova', initials: 'SY2', pal: 'pal-2', role: 'HR Manager',        roleRu: 'HR-менеджер',                 roleEn: 'HR Manager',                 dept: 'People Ops', tenure: '2 yil 11 oy', manager: 'u-cto',  projects: ['People Ops'], photo: 'images/women2.jpg', roleId: 'role-hr', positionId: 'pos-hr-manager', hireDate: '2023-09-08', techStack: ['Recruiting', 'HR siyosati', 'Muzokaralar', 'Onboarding'], interests: ['Yoga', 'Kitob klubi'], probation: false,
    patronymic: 'Nematovna', birthDate: '1995-04-09', idDocType: 'passport', idDocNumber: 'AC7049502', citizenship: "O'zbekiston", region: 'Toshkent viloyati', maritalStatus: false,
    phone: '+998 90 800 80 01', email: 'shahnoza.yoqubova@example.com', emergencyPhone: '+998 91 800 80 02',
    workHistory: [{ company: 'PeopleFirst', position: 'HR mutaxassisi', from: '2018-06-01', to: '2023-08-01' }],
    skills: [{ catalogId: 'sk-8', level: 5 }, { catalogId: 'sk-9', level: 4 }, { catalogId: 'sk-11', level: 5 }, { catalogId: 'sk-13', level: 3 }],
    customCertificates: ['SHRM-CP (HR sertifikati)'] },
  { id: 'u-bekzod', name: 'Bekzod Nematov',    initials: 'BN', pal: 'pal-3',role: 'QA Muhandis',            roleRu: 'QA-инженер',                  roleEn: 'QA Engineer',                dept: 'Backend', tenure: '1 yil 2 oy',  manager: 'u-rm', rm: 'u-rm', projects: ['XB Cashbox'], photo: 'images/man2.jpg', orgUnitId: 'org-4', roleId: 'role-employee', positionId: 'pos-qa', hireDate: '2025-06-08', techStack: ['Test Avtomatizatsiya', 'Selenium', 'Postman', 'Bug Tracking'], interests: ['Futbol', 'Gaming'], probation: true,
    patronymic: 'Yusupovich', birthDate: '2001-08-21', idDocType: 'passport', idDocNumber: 'AC8049714', citizenship: "O'zbekiston", region: 'Andijon', maritalStatus: false,
    phone: '+998 90 900 90 01', email: 'bekzod.nematov@example.com', emergencyPhone: '+998 91 900 90 02',
    workHistory: [{ company: 'TestPro', position: 'Junior QA', from: '2023-09-01', to: '2025-05-01' }],
    skills: [{ catalogId: 'sk-7', level: 3 }, { catalogId: 'sk-13', level: 2 }] },
  { id: 'u-madina', name: 'Madina Ergasheva',  initials: 'ME', pal: 'pal-5',role: 'DevOps Muhandis',        roleRu: 'DevOps-инженер',              roleEn: 'DevOps Engineer',            dept: 'Platform', tenure: '3 yil 0 oy', manager: 'u-cto',    rm: 'u-rm', projects: ['Infra', 'CI/CD'], photo: 'images/women4.jpg', roleId: 'role-employee', positionId: 'pos-devops', hireDate: '2023-08-10', techStack: ['Docker', 'Kubernetes', 'CI/CD', 'AWS'], interests: ['Sayohat', 'Suzish'], probation: false,
    patronymic: 'Anvarovna', birthDate: '1998-12-02', idDocType: 'passport', idDocNumber: 'AC9049826', citizenship: "O'zbekiston", region: 'Buxoro', maritalStatus: false,
    phone: '+998 93 100 10 01', email: 'madina.ergasheva@example.com', emergencyPhone: '+998 94 100 10 02',
    workHistory: [{ company: 'CloudNine', position: 'DevOps muhandis', from: '2021-01-01', to: '2023-07-01' }],
    skills: [{ catalogId: 'sk-3', level: 5 }, { catalogId: 'sk-6', level: 4 }, { catalogId: 'sk-13', level: 3 }] },
  { id: 'u-buxgalter', name: 'Umida Rahimova',  initials: 'UR', pal: 'pal-4', role: 'Bosh buxgalter',        roleRu: 'Главный бухгалтер',           roleEn: 'Chief Accountant',           dept: 'Moliya',        tenure: '3 yil 5 oy', manager: 'u-ceo', projects: [], photo: null, roleId: 'role-accountant', positionId: 'pos-accountant', hireDate: '2023-03-08', techStack: ['1C', 'Soliq hisobi', 'Excel', 'Auditing'], interests: ['Bog\'dorchilik', 'Kulinariya'], probation: false,
    patronymic: 'Tohirovna', birthDate: '1992-06-17', idDocType: 'passport', idDocNumber: 'AC1149938', citizenship: "O'zbekiston", region: 'Toshkent shahri', maritalStatus: true,
    phone: '+998 93 200 20 01', email: 'umida.rahimova@example.com', emergencyPhone: '+998 94 200 20 02',
    workHistory: [{ company: 'FinGroup', position: 'Buxgalter', from: '2015-05-01', to: '2023-02-01' }],
    skills: [{ catalogId: 'sk-9', level: 4 }, { catalogId: 'sk-13', level: 2 }],
    customCertificates: ['1C: Buxgalteriya sertifikati'] },
  { id: 'u-admin',     name: "Jasur Ne'matov",  initials: 'JN', pal: 'pal-6', role: 'Administrator',         roleRu: 'Администратор',               roleEn: 'Administrator',              dept: 'IT',            tenure: '2 yil 1 oy', manager: 'u-cto', projects: [], photo: null, roleId: 'role-admin', positionId: 'pos-admin', hireDate: '2024-07-08', techStack: ['Windows Server', 'Active Directory', 'Tarmoq', 'Xavfsizlik'], interests: ['Gaming', 'Elektronika'], probation: false,
    patronymic: "Davronovich", birthDate: '1999-10-05', idDocType: 'passport', idDocNumber: 'AC1249041', citizenship: "O'zbekiston", region: 'Toshkent viloyati', maritalStatus: false,
    phone: '+998 93 300 30 01', email: 'jasur.nematov@example.com', emergencyPhone: '+998 94 300 30 02',
    workHistory: [{ company: 'NetGuard', position: 'Tizim administratori', from: '2021-08-01', to: '2024-06-01' }],
    skills: [{ catalogId: 'sk-13', level: 2 }],
    customCertificates: ['CompTIA Network+'] },
  { id: 'u-xojalik',   name: "G'ulom Tashkentov", initials: 'GT', pal: 'pal-3', role: "Xo'jalik ishlari mudiri", roleRu: 'Завхоз',                  roleEn: 'Facilities Manager',         dept: "Xo'jalik bo'limi", tenure: '4 yil 2 oy', manager: 'u-ceo', projects: [], photo: null, roleId: 'role-facilities', positionId: 'pos-facilities', hireDate: '2022-06-08', techStack: ["Ta'minot", 'Logistika', 'Xavfsizlik', 'Byudjet'], interests: ['Baliq ovlash', 'Avtomobillar'], probation: false,
    patronymic: 'Ergashevich', birthDate: '1984-01-19', idDocType: 'passport', idDocNumber: 'AC1349157', citizenship: "O'zbekiston", region: 'Qashqadaryo', maritalStatus: true,
    phone: '+998 93 400 40 01', email: 'gulom.tashkentov@example.com', emergencyPhone: '+998 94 400 40 02',
    workHistory: [{ company: 'Logistika Servis', position: "Ta'minot bo'yicha mutaxassis", from: '2008-03-01', to: '2022-05-01' }],
    skills: [{ catalogId: 'sk-9', level: 3 }],
    customCertificates: ['Ombor va logistika boshqaruvi sertifikati'] },
];
/* HR yaratgan yangi xodimlar va profil-to'ldirish tahriri saqlanishi kerak
   (sahifa qayta yuklanganda yo'qolib qolmasligi uchun) — shu sabab, boshqa
   mutatsiya qilinadigan to'plamlar kabi (WL_PROCESSES, WL_360_REVIEWS va h.k.)
   endi _SEED+localStorage naqshiga o'tkazildi (avval oddiy `const`, faqat
   joriy sahifa umrida yashardi). */
let WL_EMPLOYEES = WL_EMPLOYEES_SEED;
try { const s = localStorage.getItem('wl_employees'); if (s) WL_EMPLOYEES = JSON.parse(s); } catch (e) {}
function wlSaveEmployees() { localStorage.setItem('wl_employees', JSON.stringify(WL_EMPLOYEES)); }

function wlEmployee(id) { return WL_EMPLOYEES.find(e => e.id === id); }

/* ============================================================
   To'liq profil — HR yaratganda faqat MINIMAL maydonlar (ism, familiya,
   otchestvo, login, parol, lavozim) kiritiladi; qolganini xodimning o'zi
   (yoki HR keyinroq tahrirlab) bosqichma-bosqich (node-node) to'ldiradi —
   Compass Owner emas, Compass Business (tashkilot-darajasidagi sozlama,
   360 mezonlari/shkalasi bilan bir xil joyda) belgilaydigan KO'NIKMALAR
   KATALOGI va MINIMAL FOIZ chegarasidan foydalanadi.
   ============================================================ */
const WL_REGIONS = [
  'Toshkent shahri', 'Toshkent viloyati', 'Andijon', "Farg'ona", 'Namangan',
  'Samarqand', 'Buxoro', 'Navoiy', 'Qashqadaryo', 'Surxondaryo',
  "Jizzax", 'Sirdaryo', 'Xorazm', "Qoraqalpog'iston",
];
const WL_ID_DOC_TYPES = [
  { id: 'passport', labelKey: 'profile_doc_passport' },
  { id: 'id_card', labelKey: 'profile_doc_id_card' },
  { id: 'other', labelKey: 'profile_doc_other' },
];
const WL_SKILL_TYPES = [
  { id: 'technical', labelKey: 'profile_skill_type_technical' },
  { id: 'soft', labelKey: 'profile_skill_type_soft' },
  { id: 'language', labelKey: 'profile_skill_type_language' },
];

/* Ko'nikmalar katalogi — Compass Business'da ("Xodimlar profili" bo'limi)
   sozlanadi, xodim profilida shu ro'yxatdan tanlab qo'shadi (erkin matn
   emas — bir xil ko'nikma turli xodimlarda turlicha yozilib ketmasligi
   uchun). Bitta jadval, `type` ustuni bilan farqlanadi (texnik/soft/til). */
const WL_SKILL_CATALOG_SEED = [
  { id: 'sk-1', name: '.NET', type: 'technical' }, { id: 'sk-2', name: 'PostgreSQL', type: 'technical' },
  { id: 'sk-3', name: 'Docker', type: 'technical' }, { id: 'sk-4', name: 'Vue.js', type: 'technical' },
  { id: 'sk-5', name: 'TypeScript', type: 'technical' }, { id: 'sk-6', name: 'Kubernetes', type: 'technical' },
  { id: 'sk-7', name: 'Jamoaviy ishlash', type: 'soft' }, { id: 'sk-8', name: 'Kommunikatsiya', type: 'soft' },
  { id: 'sk-9', name: 'Vaqtni boshqarish', type: 'soft' }, { id: 'sk-10', name: 'Liderlik', type: 'soft' },
  { id: 'sk-11', name: "O'zbek tili", type: 'language' }, { id: 'sk-12', name: 'Rus tili', type: 'language' },
  { id: 'sk-13', name: 'Ingliz tili', type: 'language' },
];
let WL_SKILL_CATALOG = WL_SKILL_CATALOG_SEED;
try { const s = localStorage.getItem('wl_skill_catalog'); if (s) WL_SKILL_CATALOG = JSON.parse(s); } catch (e) {}
function wlSaveSkillCatalog() { localStorage.setItem('wl_skill_catalog', JSON.stringify(WL_SKILL_CATALOG)); }

/* Profilni to'ldirmasdan tizimdan foydalanish uchun minimal foiz chegarasi
   — Compass Business belgilaydi (`business/settings.html`). Shu chegaradan
   past bo'lgan xodim uchun butun ilova qulflanadi (wlProfileGateOk(),
   app.js wlRenderShell()). */
const WL_PROFILE_THRESHOLD_SEED = { pct: 70 };
let WL_PROFILE_THRESHOLD = WL_PROFILE_THRESHOLD_SEED;
try { const s = localStorage.getItem('wl_profile_threshold'); if (s) WL_PROFILE_THRESHOLD = JSON.parse(s); } catch (e) {}
function wlSaveProfileThreshold() { localStorage.setItem('wl_profile_threshold', JSON.stringify(WL_PROFILE_THRESHOLD)); }

/* Profil-to'ldirish bosqichlari (node-node) — HAR IKKALASI ham (HR'ning
   tahrirlash oynasi va xodimning o'z Account sahifasi) shu YAGONA sxemadan
   render qiladi (wlEnsureProfileWizard, app.js), shu bilan bir joyda
   yangi maydon qo'shilsa ikkalasida ham avtomatik paydo bo'ladi.
   `requiredFields` — foiz hisobida ishtirok etadigan tekshiruvlar
   (wlProfileFieldFilled bilan mos). Ism/Familiya/Lavozim HR tomonidan
   yaratishning O'ZIDA kiritilgani uchun bu yerda alohida tekshiruv sifatida
   sanalmaydi (doim bajarilgan bo'ladi) — faqat XODIM to'ldirishi kerak
   bo'lgan narsalar foizga ta'sir qiladi. */
const WL_PROFILE_GROUPS = [
  { key: 'personal', labelKey: 'profile_group_personal', icon: 'badge', requiredFields: ['patronymic', 'birthDate', 'idDocType', 'idDocNumber', 'citizenship', 'region', 'photo'] },
  /* Aloqa ma'lumotlari — 2026-08-10 (davomi #32): telegram foizga
     KIRITILMAGAN ("agar bo'lsa" — ixtiyoriy, xodimning hammasida ham
     bo'lavermaydi), qolgan uchtasi boshqa bosqichlar bilan bir xil
     qat'iylikda hisoblanadi. */
  { key: 'contact', labelKey: 'profile_group_contact', icon: 'phone', requiredFields: ['phone', 'email', 'emergencyPhone'] },
  { key: 'career', labelKey: 'profile_group_career', icon: 'vacancy', requiredFields: ['workHistory'] },
  { key: 'skills', labelKey: 'profile_group_skills', icon: 'sparkle', requiredFields: ['skills'] },
  { key: 'certificates', labelKey: 'profile_group_certificates', icon: 'cert', requiredFields: ['certificates'] },
  { key: 'family', labelKey: 'profile_group_family', icon: 'home', requiredFields: ['maritalStatus'] },
  { key: 'employment', labelKey: 'profile_group_employment', icon: 'building', requiredFields: ['orgUnit', 'manager'] },
  { key: 'about', labelKey: 'profile_group_about', icon: 'feedback', requiredFields: ['hobbies', 'bio'] },
];

function wlProfileFieldFilled(emp, key) {
  switch (key) {
    case 'patronymic': return !!(emp.patronymic && emp.patronymic.trim());
    case 'birthDate': return !!emp.birthDate;
    case 'idDocType': return !!emp.idDocType;
    case 'idDocNumber': return !!(emp.idDocNumber && emp.idDocNumber.trim());
    case 'citizenship': return !!(emp.citizenship && emp.citizenship.trim());
    case 'region': return !!emp.region;
    case 'photo': return !!emp.photo;
    case 'phone': return !!(emp.phone && emp.phone.trim());
    case 'email': return !!(emp.email && emp.email.trim());
    case 'emergencyPhone': return !!(emp.emergencyPhone && emp.emergencyPhone.trim());
    case 'workHistory': return !!emp.firstJob || !!(emp.workHistory && emp.workHistory.length);
    case 'skills': return !!(emp.skills && emp.skills.length);
    case 'certificates': return wlCertsOf(emp.id).length > 0 || !!(emp.customCertificates && emp.customCertificates.length);
    case 'maritalStatus': return emp.maritalStatus === true || emp.maritalStatus === false;
    case 'orgUnit': return !!emp.orgUnitId;
    case 'manager': return !!emp.manager;
    case 'hobbies': return !!(emp.interests && emp.interests.length);
    case 'bio': return !!(emp.bio && emp.bio.trim());
    default: return false;
  }
}
function wlProfileGroupProgress(emp, group) {
  const total = group.requiredFields.length;
  const done = group.requiredFields.filter(f => wlProfileFieldFilled(emp, f)).length;
  return { done, total };
}
function wlProfileCompletionPct(emp) {
  if (!emp) return 0;
  const all = WL_PROFILE_GROUPS.flatMap(g => g.requiredFields);
  if (!all.length) return 100;
  const done = all.filter(f => wlProfileFieldFilled(emp, f)).length;
  return Math.round((done / all.length) * 100);
}
function wlProfileGateOk(empId) {
  const emp = wlEmployee(empId);
  return !emp || wlProfileCompletionPct(emp) >= WL_PROFILE_THRESHOLD.pct;
}

/** Org chain from an employee up to CEO, returns array [me, manager, manager's manager, ... CEO] */
function wlOrgChain(id) {
  const chain = [];
  let cur = wlEmployee(id);
  while (cur) {
    chain.push(cur);
    cur = cur.manager ? wlEmployee(cur.manager) : null;
  }
  return chain;
}

const WL_COIN_LABEL = 'WeCoin';

const WL_BADGES_SEED = [
  { id: 'b-door',   name: "Darvozabon", nameRu: 'Хранитель дверей', nameEn: 'Doorkeeper', cat: 'Mehribonlik', pal: 'pal-2', icon: 'door',    desc: "Kimgadir eshik ochib berdi", holders: ['u-aziz','u-nigora','u-bekzod'], peer: true, coinValue: 15, image: null },
  { id: 'b-lift',   name: "Yo'l Farishtasi",  nameRu: 'Ангел на дороге',  nameEn: 'Road Angel', cat: 'Mehribonlik', pal: 'pal-3', icon: 'lift',    desc: "Liftda yoki eshikda yo'l berdi", holders: ['u-madina','u-aziz'], peer: true, coinValue: 15, image: null },
  { id: 'b-coffee', name: 'Bosh Barista',        nameRu: 'Главный бариста',           nameEn: 'Head Barista', cat: 'Mehribonlik', pal: '',      icon: 'coffee',  desc: 'Kimgadir qahva damlab berdi', holders: ['u-nigora','u-otabek','u-aziz','u-bekzod'], peer: true, coinValue: 15, image: null },
  { id: 'b-carry',  name: 'Kuch Alp', nameRu: 'Силач',         nameEn: 'Strongman', cat: 'Mehribonlik', pal: 'pal-4', icon: 'carry',   desc: "Og'ir narsani ko'tarishga yordam berdi", holders: ['u-madina'], peer: true, coinValue: 15, image: null },
  { id: 'b-idea',   name: "G'oya Chaqmog'i", nameRu: 'Молния идей',  nameEn: 'Idea Spark', cat: "Innovatsiya", pal: 'pal-6', icon: 'idea',    desc: 'Jamoaga foydali g\'oya taklif qildi', holders: ['u-aziz','u-otabek'], peer: true, coinValue: 15, image: null },
  { id: 'b-mentor', name: 'Ustoz Yulduzi',         nameRu: 'Звезда-наставник',         nameEn: 'Mentor Star', cat: 'Rivojlanish', pal: 'pal-5', icon: 'mentor',  desc: 'Yangi hodimga onboardingda yordam berdi', holders: ['u-otabek','u-madina','u-rm'], peer: true, coinValue: 15, image: null },
  { id: 'b-bug',    name: 'Bug Terminatori',   nameRu: 'Терминатор багов', nameEn: 'Bug Terminator', cat: 'Sifat', pal: 'pal-3', icon: 'bug',       desc: 'Muhim xatoni productionga chiqishidan oldin topdi', holders: ['u-bekzod','u-aziz'], peer: false, coinValue: 15, image: null },
  { id: 'b-hero',   name: 'Marafon Chempioni', nameRu: 'Чемпион марафона', nameEn: 'Marathon Champion', cat: 'Bajarilish', pal: 'pal-2', icon: 'hero',   desc: "Muhim loyihani muddatidan oldin yakunladi", holders: ['u-otabek','u-nigora'], peer: false, coinValue: 15, image: null },
  { id: 'b-earlybird', name: 'Erta Qush', nameRu: 'Ранняя пташка', nameEn: 'Early Bird', cat: 'Intizom', pal: 'pal-3', icon: 'sunrise', desc: "Ish kuniga ofisda hammadan erta keldi", holders: ['u-otabek'], peer: false, coinValue: 15, image: null },
];

/* WL_BADGES/WL_CERTIFICATES/WL_DISCOUNTS/WL_HUB_CORE/WL_HUB_LINKS are all
   persisted to localStorage the same way as WL_BUILDINGS — so catalog edits
   made in business/settings.html (Compass Owner) actually carry over to
   badges.html/certificates.html/discounts.html/company-hub.html (Compass).
   Call the matching wlSave*() after any mutation. */
let WL_BADGES = WL_BADGES_SEED;
try { const s = localStorage.getItem('wl_badges'); if (s) WL_BADGES = JSON.parse(s); } catch (e) {}
function wlSaveBadges() { localStorage.setItem('wl_badges', JSON.stringify(WL_BADGES)); }

function wlBadgesOf(empId) { return WL_BADGES.filter(b => b.holders.includes(empId)); }
function wlCoinsEarnedOf(empId) { return wlBadgesOf(empId).reduce((sum, b) => sum + (b.coinValue || 15), 0) + (empId === 'u-aziz' ? 5 : 0); }
/** Current spendable balance = earned - spent on WL_REWARDS (see wlRedeemReward below). */
function wlCoinsOf(empId) { return wlCoinsEarnedOf(empId) - wlCoinsSpentBy(empId); }
/** Peer-to-peer badge send — mutates the mock in-memory holders list (resets on reload). */
function wlSendBadge(badgeId, toEmpId) {
  const b = WL_BADGES.find(x => x.id === badgeId);
  if (!b || !b.peer || b.holders.includes(toEmpId)) return false;
  b.holders.push(toEmpId);
  return true;
}

/* Sovg'alar do'koni (badges.html) — WeCoin endi faqat yig'ilmaydi, sarflanadi
   ham. Bir marta sotib olingan sovg'a WL_REWARD_REDEMPTIONS'ga yoziladi;
   wlCoinsOf() (yuqorida) shu ro'yxatdan kelib chiqib balansni kamaytiradi. */
const WL_REWARDS_SEED = [
  { id: 'rw-1', name: 'Kompaniya futbolkasi', desc: 'Compass brendli futbolka', cost: 60, icon: 'badge', pal: 'pal-2' },
  { id: 'rw-2', name: 'Brendlangan termostakan', desc: "Compass logotipli issiq ichimlik uchun termostakan", cost: 40, icon: 'coffee', pal: 'pal-3' },
  { id: 'rw-3', name: 'Kino chiptasi (2 kishilik)', desc: "Ikki kishilik kinoteatr chiptasi", cost: 80, icon: 'events', pal: 'pal-4' },
  { id: 'rw-4', name: "Qo'shimcha dam olish kuni", desc: "1 kunlik qo'shimcha ta'til (RM tasdig'i bilan)", cost: 150, icon: 'calendar', pal: 'pal-5' },
];
let WL_REWARDS = WL_REWARDS_SEED;
try { const s = localStorage.getItem('wl_rewards'); if (s) WL_REWARDS = JSON.parse(s); } catch (e) {}
function wlSaveRewards() { localStorage.setItem('wl_rewards', JSON.stringify(WL_REWARDS)); }

const WL_REWARD_REDEMPTIONS_SEED = [];
let WL_REWARD_REDEMPTIONS = WL_REWARD_REDEMPTIONS_SEED;
try { const s = localStorage.getItem('wl_reward_redemptions'); if (s) WL_REWARD_REDEMPTIONS = JSON.parse(s); } catch (e) {}
function wlSaveRewardRedemptions() { localStorage.setItem('wl_reward_redemptions', JSON.stringify(WL_REWARD_REDEMPTIONS)); }

function wlCoinsSpentBy(empId) {
  return WL_REWARD_REDEMPTIONS.filter(r => r.empId === empId)
    .reduce((sum, r) => { const rw = WL_REWARDS.find(x => x.id === r.rewardId); return sum + (rw ? rw.cost : 0); }, 0);
}
function wlRedemptionsOf(empId) {
  return WL_REWARD_REDEMPTIONS.filter(r => r.empId === empId).sort((a, b) => b.redeemedAt.localeCompare(a.redeemedAt));
}
function wlRedeemReward(rewardId, empId) {
  const reward = WL_REWARDS.find(r => r.id === rewardId);
  if (!reward || wlCoinsOf(empId) < reward.cost) return false;
  WL_REWARD_REDEMPTIONS.push({ id: 'rr-' + Date.now(), empId, rewardId, redeemedAt: new Date().toISOString().slice(0, 10) });
  wlSaveRewardRedemptions();
  return true;
}

/* priority: lower number shows first (matches the visual order the old
   tier+holders-count sort used to produce, now admin-editable). */
const WL_CERTIFICATES_SEED = [
  { id: 'c-aws-sa',  name: 'AWS Solutions Architect', issuer: 'Amazon Web Services', tier: 'gold',   holders: ['u-madina','u-em'], priority: 1, icon: 'cert', pal: '', image: null, note: '' },
  { id: 'c-pmp',     name: 'PMP', issuer: 'PMI', tier: 'gold', holders: ['u-rm','u-em'], priority: 2, icon: 'cert', pal: '', image: null, note: '' },
  { id: 'c-cka',     name: 'CKA — Certified Kubernetes Administrator', issuer: 'CNCF', tier: 'gold', holders: ['u-madina'], priority: 3, icon: 'cert', pal: '', image: null, note: '' },
  { id: 'c-net8',    name: '.NET 8 Advanced Backend', issuer: 'Microsoft', tier: 'silver', holders: ['u-aziz','u-otabek','u-bekzod'], priority: 4, icon: 'cert', pal: '', image: null, note: '' },
  { id: 'c-scrum',   name: 'Scrum Master (PSM I)', issuer: 'Scrum.org', tier: 'silver', holders: ['u-otabek','u-em','u-rm'], priority: 5, icon: 'cert', pal: '', image: null, note: '' },
  { id: 'c-react',   name: 'React — Advanced Patterns', issuer: 'Meta', tier: 'silver', holders: ['u-nigora'], priority: 6, icon: 'cert', pal: '', image: null, note: '' },
  { id: 'c-eng',     name: 'IELTS 7.0+', issuer: 'British Council', tier: 'bronze', holders: ['u-aziz','u-nigora','u-madina','u-otabek'], priority: 7, icon: 'cert', pal: '', image: null, note: '' },
  { id: 'c-istqb',   name: 'ISTQB Foundation', issuer: 'ISTQB', tier: 'bronze', holders: ['u-bekzod'], priority: 8, icon: 'cert', pal: '', image: null, note: '' },
  { id: 'c-learn-net',    name: '.NET guruhi bitiruvchisi',    issuer: 'Compass Learn', tier: 'bronze', holders: [], priority: 9,  icon: 'cert', pal: 'pal-3', image: null, note: "Learn'dagi .NET guruhining barcha darslarini tugatgan xodimlarga avtomatik beriladi." },
  { id: 'c-learn-vue',    name: 'Vue.js guruhi bitiruvchisi',  issuer: 'Compass Learn', tier: 'bronze', holders: [], priority: 10, icon: 'cert', pal: 'pal-2', image: null, note: "Learn'dagi Vue.js guruhining barcha darslarini tugatgan xodimlarga avtomatik beriladi." },
  { id: 'c-learn-design', name: 'Design guruhi bitiruvchisi',  issuer: 'Compass Learn', tier: 'bronze', holders: [], priority: 11, icon: 'cert', pal: 'pal-5', image: null, note: "Learn'dagi Design guruhining barcha darslarini tugatgan xodimlarga avtomatik beriladi." },
];

let WL_CERTIFICATES = WL_CERTIFICATES_SEED;
try { const s = localStorage.getItem('wl_certificates'); if (s) WL_CERTIFICATES = JSON.parse(s); } catch (e) {}
function wlSaveCertificates() { localStorage.setItem('wl_certificates', JSON.stringify(WL_CERTIFICATES)); }

function wlCertsOf(empId) { return WL_CERTIFICATES.filter(c => c.holders.includes(empId)); }

const WL_DISCOUNTS_SEED = [
  { id: 'd-gym',    name: 'FitZone Gym', cat: 'Sport', pct: 30, pal: 'pal-4', icon: '', image: null, desc: '' },
  { id: 'd-pool',   name: 'AquaWorld Suzish Havzasi', cat: 'Sport', pct: 20, pal: 'pal-3', icon: '', image: null, desc: '' },
  { id: 'd-food1',  name: "Guzal Osh Markazi", cat: 'Ovqatlanish', pct: 15, pal: 'pal-2', icon: '', image: null, desc: '' },
  { id: 'd-food2',  name: 'Green Salad Bar', cat: 'Ovqatlanish', pct: 25, pal: 'pal-4', icon: '', image: null, desc: '' },
  { id: 'd-cloth1', name: 'Trend Kiyim Do\'koni', cat: "Kiyim-kechak", pct: 20, pal: 'pal-6', icon: '', image: null, desc: '' },
  { id: 'd-cloth2', name: 'Sport Master', cat: "Kiyim-kechak", pct: 18, pal: 'pal-5', icon: '', image: null, desc: '' },
  { id: 'd-lang',   name: 'LinguaHub Til Kurslari', cat: "Ta'lim", pct: 35, pal: 'pal-3', icon: '', image: null, desc: '' },
  { id: 'd-cafe',   name: 'Coffee Lab', cat: 'Ovqatlanish', pct: 10, pal: '', icon: '', image: null, desc: '' },
];

let WL_DISCOUNTS = WL_DISCOUNTS_SEED;
try { const s = localStorage.getItem('wl_discounts'); if (s) WL_DISCOUNTS = JSON.parse(s); } catch (e) {}
function wlSaveDiscounts() { localStorage.setItem('wl_discounts', JSON.stringify(WL_DISCOUNTS)); }

/* 2026-08-10 (davomi #25): avval oddiy `const` edi — hech qanday
   localStorage-persist yo'q edi (loyihaning boshqa BARCHA mutatsiya
   qilinadigan to'plamlaridan farqli, xato/eskirgan holat — yangi vakansiya
   qo'shilsa sahifa yangilanganda yo'qolib qolardi). Endi standart
   _SEED+localStorage naqshiga o'tkazildi. `desc` — YANGI, to'liq matn
   maydoni (real recruiting-kanallardagi kabi batafsil talablar/vazifalar
   yozish uchun — "nimalar talab qilinayotganini to'liqroq yozish
   imkonini beradi"). `createdBy` — vakansiyani qaysi xodim qo'shgani,
   `wlCanManageVacancies` orqali tahrirlash/o'chirish huquqini keyinchalik
   nozikroq cheklash uchun zaxira (hozircha faqat qo'shish cheklanadi). */
const WL_VACANCIES_SEED = [
  { id: 'v-1', title: 'Senior Backend dasturchi (.NET)', titleRu: 'Senior Backend-разработчик (.NET)', dept: 'Backend', location: 'Toshkent', type: "To'liq stavka", techTags: ['.NET', 'C#', 'SQL'],
    desc: "Backend jamoamizga .NET/C# bo'yicha tajribali dasturchi qidiryapmiz. Talablar: 4+ yil .NET/C# tajribasi, PostgreSQL/SQL Server bilan ishlash, RESTful API dizayni, kod-review madaniyati. Vazifalar: XB Cashbox va ATM Gateway loyihalarida yangi funksiyalar ishlab chiqish, mavjud kodni optimallashtirish, junior dasturchilarga mentorlik.", createdBy: 'u-shahnoza' },
  { id: 'v-2', title: 'Frontend dasturchi (React)', titleRu: 'Frontend-разработчик (React)', dept: 'Frontend', location: 'Toshkent / Masofaviy', type: "To'liq stavka", techTags: ['React', 'JavaScript', 'CSS'],
    desc: "Compass Portal ustida ishlaydigan Frontend jamoamizga qo'shiling. Talablar: 2+ yil React tajribasi, TypeScript bilimi, Figma dizaynlarini aniq amalga oshirish qobiliyati. Vazifalar: yangi interfeys komponentlarini yaratish, mavjud UI'ni yaxshilash, backend jamoasi bilan hamkorlik.", createdBy: 'u-shahnoza' },
  { id: 'v-3', title: 'DevOps Muhandis', titleRu: 'DevOps-инженер', dept: 'Platform', location: 'Toshkent', type: "To'liq stavka", techTags: ['Docker', 'Kubernetes', 'CI/CD'],
    desc: "Platforma jamoamiz uchun infratuzilma va CI/CD bo'yicha muhandis qidirilmoqda. Talablar: Docker/Kubernetes bilan amaliy tajriba, CI/CD pipeline qurish, AWS yoki shunga o'xshash bulut xizmatlari. Vazifalar: deploy jarayonlarini avtomatlashtirish, monitoring tizimlarini sozlash, ishlab chiqarish muhitining barqarorligini ta'minlash.", createdBy: 'u-shahnoza' },
  { id: 'v-4', title: 'HR Bo\'yicha Mutaxassis', titleRu: 'HR-специалист', dept: 'People Ops', location: 'Toshkent', type: "To'liq stavka", techTags: ['HR', 'Recruiting'],
    desc: "People Ops jamoamizga rekruting va xodimlar bilan ishlash bo'yicha mutaxassis qidiryapmiz. Talablar: 1+ yil HR/recruiting tajribasi, kuchli muloqot ko'nikmalari. Vazifalar: nomzodlarni qidirish va suhbatlashtirish, onboarding jarayonini yuritish, xodimlar bilan aloqani qo'llab-quvvatlash.", createdBy: 'u-shahnoza' },
];
let WL_VACANCIES = WL_VACANCIES_SEED;
try { const s = localStorage.getItem('wl_vacancies'); if (s) WL_VACANCIES = JSON.parse(s); } catch (e) {}
function wlSaveVacancies() { localStorage.setItem('wl_vacancies', JSON.stringify(WL_VACANCIES)); }
function wlAddVacancy(v) {
  WL_VACANCIES.unshift({ id: 'v-' + Date.now(), createdBy: WL_ME_ID, techTags: [], desc: '', ...v });
  wlSaveVacancies();
}
/* Vakansiya QO'SHISH — HR/rahbariyat bilan bir xil rol-ro'yxat (survey/360
   boshqaruvi bilan BIR XIL naqsh, loyihada allaqachon o'rnatilgan). */
function wlCanManageVacancies(empId) {
  const emp = wlEmployee(empId);
  return !!(emp && ['role-admin', 'role-hr', 'role-ceo', 'role-cto'].includes(emp.roleId));
}

const WL_REFERRALS = [
  { id: 'r-1', vacancy: 'Senior Backend dasturchi (.NET)', candidate: 'Farrux Karimov', status: 'interview', updated: '2026-07-15' },
  { id: 'r-2', vacancy: 'DevOps Muhandis', candidate: 'Kamola Sobirova', status: 'pending', updated: '2026-07-10' },
  { id: 'r-3', vacancy: 'Frontend dasturchi (React)', candidate: 'Anvar Yusupov', status: 'hired', updated: '2026-06-28' },
  { id: 'r-4', vacancy: 'QA Muhandis', candidate: 'Ziyoda Nazarova', status: 'rejected', updated: '2026-06-10' },
];

/* ============================================================
   HR Recruiting — AI sourcing (hr-recruiting.html)
   Two distinct pipelines: candidates the (mock) AI agent found on
   external channels (HR decides whether to send an offer — the agent
   only sources, it does not act on its own), vs. candidates who
   applied directly to our own posted vacancy on those channels
   (several people can apply to the same vacancy).
   ============================================================ */
const WL_SOURCED_CANDIDATES_SEED = [
  { id: 'sc-1', name: 'Aziz Rahimov',    source: 'hh.uz',    vacancyId: 'v-1', techTags: ['.NET', 'SQL'],           experienceYears: 4, location: 'Toshkent', foundDate: '2026-07-18', status: 'found' },
  { id: 'sc-2', name: 'Diyora Yusupova', source: 'telegram', vacancyId: 'v-1', techTags: ['.NET', 'C#', 'SQL'],     experienceYears: 6, location: 'Toshkent', foundDate: '2026-07-17', status: 'interested' },
  { id: 'sc-3', name: 'Jasur Toshtemirov', source: 'hh.uz',  vacancyId: 'v-2', techTags: ['React', 'JavaScript'],   experienceYears: 3, location: "Farg'ona / Masofaviy", foundDate: '2026-07-19', status: 'found' },
  { id: 'sc-4', name: 'Kamron Ergashev', source: 'telegram', vacancyId: 'v-3', techTags: ['Docker', 'CI/CD'],       experienceYears: 5, location: 'Toshkent', foundDate: '2026-07-15', status: 'offered' },
  { id: 'sc-5', name: 'Sevara Nortojiyeva', source: 'hh.uz', vacancyId: 'v-3', techTags: ['Kubernetes', 'Docker'],  experienceYears: 2, location: 'Toshkent', foundDate: '2026-07-20', status: 'declined' },
];

let WL_SOURCED_CANDIDATES = WL_SOURCED_CANDIDATES_SEED;
try { const s = localStorage.getItem('wl_sourced_candidates'); if (s) WL_SOURCED_CANDIDATES = JSON.parse(s); } catch (e) {}
function wlSaveSourcedCandidates() { localStorage.setItem('wl_sourced_candidates', JSON.stringify(WL_SOURCED_CANDIDATES)); }
function wlSourcedFor(vacancyId) { return WL_SOURCED_CANDIDATES.filter(c => c.vacancyId === vacancyId); }
function wlSetSourcedStatus(id, status) {
  const c = WL_SOURCED_CANDIDATES.find(x => x.id === id);
  if (!c) return;
  c.status = status;
  wlSaveSourcedCandidates();
}

const WL_APPLICATIONS_SEED = [
  { id: 'ap-1', name: 'Farrux Olimov',    source: 'hh.uz',    vacancyId: 'v-1', appliedDate: '2026-07-16', note: "5 yillik .NET tajribasi, bank sohasida ishlagan.", status: 'reviewing' },
  { id: 'ap-2', name: 'Gulnoza Sharipova', source: 'telegram', vacancyId: 'v-1', appliedDate: '2026-07-13', note: ".NET va SQL Server bo'yicha 3 yillik tajriba.", status: 'new' },
  { id: 'ap-3', name: 'Malika Ismoilova', source: 'hh.uz',    vacancyId: 'v-2', appliedDate: '2026-07-14', note: "React va TypeScript bo'yicha 3 yillik tajriba.", status: 'interview' },
  { id: 'ap-4', name: 'Ulug\'bek Qodirov', source: 'hh.uz',   vacancyId: 'v-2', appliedDate: '2026-07-12', note: "Frontend bo'yicha 1 yillik tajriba, junior daraja.", status: 'new' },
  { id: 'ap-5', name: 'Nodira Ahmedova',  source: 'telegram', vacancyId: 'v-2', appliedDate: '2026-07-09', note: "React Native va React tajribasi bor.", status: 'rejected' },
  { id: 'ap-6', name: 'Bekzod Yoldoshev', source: 'telegram', vacancyId: 'v-4', appliedDate: '2026-07-11', note: "HR sohasida 2 yillik tajriba, recruiting'ga qiziqadi.", status: 'new' },
];

let WL_APPLICATIONS = WL_APPLICATIONS_SEED;
try { const s = localStorage.getItem('wl_applications'); if (s) WL_APPLICATIONS = JSON.parse(s); } catch (e) {}
function wlSaveApplications() { localStorage.setItem('wl_applications', JSON.stringify(WL_APPLICATIONS)); }
function wlApplicationsFor(vacancyId) { return WL_APPLICATIONS.filter(a => a.vacancyId === vacancyId); }
function wlSetApplicationStatus(id, status) {
  const a = WL_APPLICATIONS.find(x => x.id === id);
  if (!a) return;
  a.status = status;
  wlSaveApplications();
}

function wlMatchedTags(candidateTags, vacancyTags) {
  return candidateTags.filter(t => vacancyTags.includes(t));
}


/* ============================================================
   360° evaluation (three-sixty.html) — Owner-configurable criteria +
   umumiy baholash shkalasi (Compass Business, "360° Baholash" tab).
   Har bir 360 endi ALOHIDA, qo'lda yaratiladigan TSIKL (WL_360_REVIEWS)
   — kim uchun va kimlar baholaydi (yaratuvchi ANIQ tanlaydi, avvalgi
   rol-asosidagi "Baholovchi qoidalar" endi kerak emas) hamda muddat
   bilan. Javoblar (WL_360_RESPONSES) endi ALOHIDA shu tsiklga bog'langan
   (`reviewId`) — bitta xodim vaqt o'tishi bilan bir nechta mustaqil 360
   tsikliga ega bo'lishi mumkin (masalan har chorakda bittadan). */
const WL_360_CRITERIA_SEED = [
  { id: 'c360-1', name: 'Liderlik', pal: 'pal-2' },
  { id: 'c360-2', name: 'Muloqot', pal: 'pal-3' },
  { id: 'c360-3', name: 'Jamoaviy ish', pal: 'pal-4' },
  { id: 'c360-4', name: "Texnik ko'nikmalar", pal: 'pal-5' },
  { id: 'c360-5', name: "Mas'uliyat", pal: 'pal-6' },
];
let WL_360_CRITERIA = WL_360_CRITERIA_SEED;
try { const s = localStorage.getItem('wl_360_criteria'); if (s) WL_360_CRITERIA = JSON.parse(s); } catch (e) {}
function wlSaveCriteria360() { localStorage.setItem('wl_360_criteria', JSON.stringify(WL_360_CRITERIA)); }

/* Baholash shkalasi — HAMMA mezon uchun umumiy, Compass Business'da
   sozlanadi (masalan 1–10, 1–4, 1–100) — avvalgi qattiq yozilgan 1–10
   o'rniga endi shu yerdan o'qiladi (three-sixty.html'dagi slayder/
   grafiklar). */
const WL_360_SCALE_SEED = { min: 1, max: 10 };
let WL_360_SCALE = WL_360_SCALE_SEED;
try { const s = localStorage.getItem('wl_360_scale'); if (s) WL_360_SCALE = JSON.parse(s); } catch (e) {}
function wlSave360Scale() { localStorage.setItem('wl_360_scale', JSON.stringify(WL_360_SCALE)); }

const WL_360_REVIEWS_SEED = [
  { id: 'rev360-1', targetEmpId: 'u-aziz',   reviewerIds: ['u-aziz', 'u-em', 'u-otabek'], createdBy: 'u-shahnoza', createdAt: '2026-07-05', deadline: '2026-07-15', sourceType: 'manual', sourceId: null },
  { id: 'rev360-2', targetEmpId: 'u-otabek', reviewerIds: ['u-otabek', 'u-em'],            createdBy: 'u-shahnoza', createdAt: '2026-07-03', deadline: '2026-07-15', sourceType: 'manual', sourceId: null },
  { id: 'rev360-3', targetEmpId: 'u-nigora', reviewerIds: ['u-nigora', 'u-em'],            createdBy: 'u-shahnoza', createdAt: '2026-07-02', deadline: '2026-07-15', sourceType: 'manual', sourceId: null },
  { id: 'rev360-4', targetEmpId: 'u-madina', reviewerIds: ['u-madina', 'u-cto'],           createdBy: 'u-shahnoza', createdAt: '2026-07-06', deadline: '2026-07-15', sourceType: 'manual', sourceId: null },
  /* rev360-1..4 barchasi allaqachon TO'LIQ javob berilgan (har bir
     baholovchi topshirgan) — tarixiy, yopiq tsikllar. Dashboard'dagi
     YANGI "sizning 360'ingiz jarayonda" qatorini (2026-08-10, davomi #24)
     haqiqiy ma'lumot bilan namoyish etish uchun hali OCHIQ (ba'zi
     baholovchilar javob bermagan) yangi tsikl kerak — bekzod nishonlangan,
     3 tadan faqat 2 tasi (o'zi + otabek) javob bergan, aziz hali javob
     bermagan (bu HAM mavjud "sizga baholash kerak" qatorini, HAM bekzod
     uchun "jarayonda" qatorini bir vaqtda ko'rsatadi). */
  { id: 'rev360-5', targetEmpId: 'u-bekzod', reviewerIds: ['u-bekzod', 'u-aziz', 'u-otabek'], createdBy: 'u-shahnoza', createdAt: '2026-08-01', deadline: '2026-08-25', sourceType: 'manual', sourceId: null },
];
let WL_360_REVIEWS = WL_360_REVIEWS_SEED;
try { const s = localStorage.getItem('wl_360_reviews'); if (s) WL_360_REVIEWS = JSON.parse(s); } catch (e) {}
function wlSave360Reviews() { localStorage.setItem('wl_360_reviews', JSON.stringify(WL_360_REVIEWS)); }
function wl360Review(id) { return WL_360_REVIEWS.find(r => r.id === id); }

const WL_360_RESPONSES_SEED = [
  { id: 'r360-1', reviewId: 'rev360-1', targetEmpId: 'u-aziz',   raterEmpId: 'u-aziz',   scores: [7, 8, 9, 8, 7], submittedAt: '2026-07-10' },
  { id: 'r360-2', reviewId: 'rev360-1', targetEmpId: 'u-aziz',   raterEmpId: 'u-em',     scores: [6, 7, 8, 9, 8], submittedAt: '2026-07-11' },
  { id: 'r360-3', reviewId: 'rev360-1', targetEmpId: 'u-aziz',   raterEmpId: 'u-otabek', scores: [6, 7, 7, 9, 8], submittedAt: '2026-07-11' },
  { id: 'r360-4', reviewId: 'rev360-2', targetEmpId: 'u-otabek', raterEmpId: 'u-otabek', scores: [8, 6, 7, 9, 8], submittedAt: '2026-07-09' },
  { id: 'r360-5', reviewId: 'rev360-2', targetEmpId: 'u-otabek', raterEmpId: 'u-em',     scores: [6, 7, 8, 8, 7], submittedAt: '2026-07-10' },
  { id: 'r360-6', reviewId: 'rev360-3', targetEmpId: 'u-nigora', raterEmpId: 'u-nigora', scores: [6, 9, 8, 7, 8], submittedAt: '2026-07-08' },
  { id: 'r360-7', reviewId: 'rev360-3', targetEmpId: 'u-nigora', raterEmpId: 'u-em',     scores: [7, 9, 8, 7, 9], submittedAt: '2026-07-09' },
  { id: 'r360-8', reviewId: 'rev360-4', targetEmpId: 'u-madina', raterEmpId: 'u-madina', scores: [9, 7, 6, 8, 9], submittedAt: '2026-07-12' },
  { id: 'r360-9', reviewId: 'rev360-4', targetEmpId: 'u-madina', raterEmpId: 'u-cto',    scores: [7, 6, 6, 7, 8], submittedAt: '2026-07-12' },
  { id: 'r360-10', reviewId: 'rev360-5', targetEmpId: 'u-bekzod', raterEmpId: 'u-bekzod', scores: [7, 6, 8, 7, 6], submittedAt: '2026-08-03' },
  { id: 'r360-11', reviewId: 'rev360-5', targetEmpId: 'u-bekzod', raterEmpId: 'u-otabek', scores: [6, 7, 8, 7, 7], submittedAt: '2026-08-04' },
];
let WL_360_RESPONSES = WL_360_RESPONSES_SEED;
try { const s = localStorage.getItem('wl_360_responses'); if (s) WL_360_RESPONSES = JSON.parse(s); } catch (e) {}
function wlSaveResponses360() { localStorage.setItem('wl_360_responses', JSON.stringify(WL_360_RESPONSES)); }

/* Kim TO'LIQ (har bir baholovchi kim ekani va nima bergani) ko'ra
   oladi — admin/HR/rahbariyat kabi. Boshqalar (nishonlangan xodimning
   o'zi ham) faqat o'zining umumlashtirilgan natijasini ko'radi,
   baholovchilarning ismini emas (bu — mavjud "self vs others average"
   ko'rinishi, quyida o'zgarishsiz qoladi). */
function wlEmployeeCanSeeAll360(empId) {
  const emp = wlEmployee(empId);
  return !!(emp && ['role-admin', 'role-hr', 'role-ceo', 'role-cto'].includes(emp.roleId));
}
function wl360ResponsesFor(reviewId) { return WL_360_RESPONSES.filter(r => r.reviewId === reviewId); }
function wl360SelfResponse(reviewId) {
  const review = wl360Review(reviewId);
  if (!review) return null;
  return WL_360_RESPONSES.find(r => r.reviewId === reviewId && r.raterEmpId === review.targetEmpId);
}
function wl360OthersAverage(reviewId) {
  const review = wl360Review(reviewId);
  if (!review) return null;
  const others = WL_360_RESPONSES.filter(r => r.reviewId === reviewId && r.raterEmpId !== review.targetEmpId);
  if (!others.length) return null;
  return WL_360_CRITERIA.map((_, i) => others.reduce((sum, r) => sum + r.scores[i], 0) / others.length);
}
function wlSubmit360(reviewId, raterId, scores) {
  const review = wl360Review(reviewId);
  if (!review) return;
  const idx = WL_360_RESPONSES.findIndex(r => r.reviewId === reviewId && r.raterEmpId === raterId);
  const entry = { id: idx > -1 ? WL_360_RESPONSES[idx].id : 'r360-' + Date.now() + Math.random().toString(36).slice(2, 6), reviewId, targetEmpId: review.targetEmpId, raterEmpId: raterId, scores, submittedAt: wlDateStr(new Date()) };
  if (idx > -1) WL_360_RESPONSES[idx] = entry; else WL_360_RESPONSES.push(entry);
  wlSaveResponses360();
}
/* 360 hali "ochiq" (tugallanmagan) — muddati o'tmagan VA hali hamma
   baholovchi topshirmagan. */
function wl360IsOpen(review) {
  if (review.deadline && wlTodayDateStr() > review.deadline) return false;
  return review.reviewerIds.some(id => !WL_360_RESPONSES.some(r => r.reviewId === review.id && r.raterEmpId === id));
}
/* Yangi 360 tsikli yaratadi — nishonlangan xodimning o'zi avtomatik
   "o'z-o'zini baholovchi" sifatida qo'shiladi (takrorlanmasdan).
   `sourceType`/`sourceId` — qo'lda ('manual') yoki biror jarayon
   qadamiga biriktirilgan holda ('process') yaratilganini bildiradi. */
function wlCreate360Review(targetEmpId, reviewerIds, deadline, sourceType, sourceId) {
  const review = {
    id: 'rev360-' + Date.now() + Math.random().toString(36).slice(2, 6),
    targetEmpId, reviewerIds: [...new Set([targetEmpId, ...(reviewerIds || [])])],
    createdBy: WL_ME_ID, createdAt: wlDateStr(new Date()), deadline: deadline || '',
    sourceType: sourceType || 'manual', sourceId: sourceId || null,
  };
  WL_360_REVIEWS.push(review);
  wlSave360Reviews();
  return review;
}
/* Biror xodim uchun hali OCHIQ 360 tsikllari — jarayon qadamiga mavjud
   360'ni biriktirishda tanlash uchun (hr-scenarios.html qadam-
   darajasidagi xona/vaqt/mas'ul tanlash bilan bir xil naqsh). */
function wl360OpenReviewsFor(targetEmpId) {
  return WL_360_REVIEWS.filter(r => r.targetEmpId === targetEmpId && wl360IsOpen(r));
}
/* Men (berilgan xodim) hali baholovimni TOPSHIRMAGAN, OCHIQ 360'lar —
   dashboardda "sen uchun 360 bor" ko'rsatish uchun. */
function wl360PendingForMe(empId) {
  return WL_360_REVIEWS.filter(r => wl360IsOpen(r) && r.reviewerIds.includes(empId) && !WL_360_RESPONSES.some(resp => resp.reviewId === r.id && resp.raterEmpId === empId));
}

/* Trend sparkline stays a separate, still-seeded cosmetic feature — NOT
   derived from WL_360_RESPONSES (explicit scope boundary, see spec). */
const WL_360_TREND_SEED = {
  'u-aziz':   [6.8, 7.0, 7.2, 7.4, 7.6, 7.6],
  'u-otabek': [6.6, 6.8, 7.0, 7.1, 7.3, 7.2],
  'u-nigora': [7.4, 7.6, 7.8, 7.9, 8.0, 8.0],
  'u-madina': [6.5, 6.6, 6.8, 6.9, 6.9, 6.8],
};

/* author/role are derived from empId via wlEmployee()/wlRoleOf() at render time — not duplicated here */
const WL_FEEDBACK = [
  { empId: 'u-otabek', date: '2026-07-08', topic: 'Sprint retro — kod sifati', text: "Pull requestlarda test coverage yaxshi, lekin PR tavsiflarini kengroq yozish tavsiya etildi. Umumiy natija juda yaxshi." },
  { empId: 'u-rm', date: '2026-06-20', topic: '1:1 — rivojlanish rejasi', text: "Q3 uchun DevOps yo'nalishida bitta sertifikat olish maqsad qilib belgilandi. Ish yuki bo'yicha shikoyat yo'q." },
  { empId: 'u-em', date: '2026-05-30', topic: 'Loyiha yakunlash', text: "ATM Gateway integratsiyasini muddatidan oldin yakunladi, jamoaga yordam berdi — 'Deadline qahramoni' badge tavsiya qilindi." },
];

const WL_CALENDAR_EVENTS = {
  8:  [{ t: 'Sprint Planning', ty: 'meet', time: '10:00' }],
  10: [{ t: 'RM bilan 1:1', ty: 'rm1', time: '15:00' }],
  14: [{ t: 'Manhattan xonasi bron', ty: 'room', time: '13:00' }],
  18: [{ t: 'Sprint Review', ty: 'meet', time: '11:00' }, { t: 'Compass demo', ty: 'event', time: '17:00' }],
  22: [{ t: 'RM bilan 1:1', ty: 'rm1', time: '15:30' }],
  27: [{ t: 'Retro', ty: 'meet', time: '10:30' }],
};

/* Tartib atayin eng ko'p so'raladigan turdan eng kamiga qarab tuzilgan
   (Otpuska/Bemorlik/Jihoz — eng tez-tez; To'y/Farzand — kamdan-kam), shunda
   life-events.html va bosh sahifadagi tezkor-ariza panjarasida foydalanuvchi
   eng ehtimoliy kerak bo'lgan turni pastga aylantirmasdan darhol topadi.

   `approvalStages` — shu so'rov turining "hayotiy sikli": kim, qaysi
   tartibda tasdiqlaydi. Har bosqich — bitta obyekt:
   `{ requireApprover: bool, assignBy: 'role'|'position', roleId | positionId }`.
   `requireApprover: false` bo'lsa — bosqich haqiqiy tasdiqlovchisiz avtomatik
   o'tib ketadi (masalan kelajakda "faqat xabar" turdagi oraliq bosqich uchun).
   `assignBy` — tasdiqlovchi ROL (WL_ROLES) yoki LAVOZIM (WL_POSITIONS) orqali
   aniqlanadi; so'rov shu rol/lavozimni ega bo'lgan xodim(lar)ga boradi
   (`wlResolveStageApprovers()`, pastda). Bo'sh massiv — tasdiqlash shart
   emas (faqat xabar/e'lon, masalan Tug'ilgan kun). Owner tomonidan
   `business/settings.html`ning "So'rovlar" tabida sozlanadi (bosqichlar soni →
   pastda shuncha "node" ochiladi, har birida galochka + rol/lavozim
   tanlash) — shu yerdan CRUD qilinadi, boshqa "add" kataloglari
   (Badge/Sertifikat/Chegirma) bilan bir xil _SEED+localStorage naqshi. */
const WL_LIFE_EVENTS_CATALOG_SEED = [
  { id: 'le-vacation', name: 'Otpuska', icon: 'palm', pal: 'pal-4', range: true, approvalStages: [{ requireApprover: true, assignBy: 'position', positionId: 'pos-hr-manager' }] },
  { id: 'le-sick',     name: "Bemorlik varaqasi", icon: 'cross', pal: 'pal-3', approvalStages: [{ requireApprover: true, assignBy: 'position', positionId: 'pos-hr-manager' }] },
  { id: 'le-unpaid',   name: "O'z hisobidan ta'til", icon: 'unpaid', pal: 'pal-3', range: true, approvalStages: [{ requireApprover: true, assignBy: 'position', positionId: 'pos-hr-manager' }] },
  { id: 'le-equipment', name: 'Jihoz so\'rash', icon: 'laptop', pal: 'pal-3', equipment: true, approvalStages: [{ requireApprover: true, assignBy: 'position', positionId: 'pos-hr-manager' }] },
  { id: 'le-levelup',  name: 'Level-up arizasi', icon: 'levelup', pal: 'pal-6', levelup: true, approvalStages: [
      { requireApprover: true, assignBy: 'position', positionId: 'pos-team-lead' },
      { requireApprover: true, assignBy: 'position', positionId: 'pos-hr-manager' },
    ] },
  { id: 'le-birthday', name: "Tug'ilgan kun", icon: 'cake', pal: 'pal-6', approvalStages: [] },
  { id: 'le-wedding',  name: "To'y",     icon: 'ring', pal: 'pal-5', approvalStages: [] },
  { id: 'le-baby',     name: 'Farzand tug\'ilishi', icon: 'baby', pal: 'pal-2', approvalStages: [] },
  { id: 'le-other',    name: 'Boshqa so\'rov', icon: 'more', pal: '', approvalStages: [{ requireApprover: true, assignBy: 'position', positionId: 'pos-hr-manager' }] },
];
let WL_LIFE_EVENTS_CATALOG = WL_LIFE_EVENTS_CATALOG_SEED;
try { const s = localStorage.getItem('wl_life_events_catalog'); if (s) WL_LIFE_EVENTS_CATALOG = JSON.parse(s); } catch (e) {}
function wlSaveLifeEventsCatalog() { localStorage.setItem('wl_life_events_catalog', JSON.stringify(WL_LIFE_EVENTS_CATALOG)); }

/* Bir bosqichning tasdiqlovchi(lari)ni aniqlaydi — o'sha rol/lavozimga ega
   bo'lgan barcha xodimlar (odatda lavozim — bitta odam, rol — bir nechta
   bo'lishi mumkin, hammasiga ko'rinadi). */
function wlResolveStageApprovers(stage) {
  if (!stage || !stage.requireApprover) return [];
  if (stage.assignBy === 'role') return WL_EMPLOYEES.filter(e => e.roleId === stage.roleId);
  return WL_EMPLOYEES.filter(e => e.positionId === stage.positionId);
}
function wlStageAssigneeLabel(stage) {
  if (!stage.requireApprover) return "Tasdiqlovchisiz o'tadi";
  if (stage.assignBy === 'role') { const r = WL_ROLES.find(x => x.id === stage.roleId); return r ? r.name : '—'; }
  const p = WL_POSITIONS.find(x => x.id === stage.positionId);
  return p ? p.name : '—';
}

/* ============================================================
   Yuborilgan so'rovlar — Owner'da sozlangan `approvalStages`ga qarab REAL
   yo'naltiriladi: har so'rov joriy bosqichda turadi, o'sha bosqichning
   tasdiqlovchi(lar)i ko'radi va harakat qiladi (tasdiqlash → keyingi
   bosqichga o'tadi yoki, agar oxirgi bo'lsa, "approved"; rad etish →
   "rejected"). `requireApprover:false` bosqichlar avtomatik o'tkazib
   yuboriladi. Sahifa xotirasida emas — localStorage'da, chunki bu ko'p
   sahifali oqim (so'rovchi bir sahifada yuboradi, tasdiqlovchi boshqa
   sahifada/foydalanuvchi sifatida ko'radi).
   ============================================================ */
const WL_SUBMITTED_REQUESTS_SEED = [];
let WL_SUBMITTED_REQUESTS = WL_SUBMITTED_REQUESTS_SEED;
try { const s = localStorage.getItem('wl_submitted_requests'); if (s) WL_SUBMITTED_REQUESTS = JSON.parse(s); } catch (e) {}
function wlSaveSubmittedRequests() { localStorage.setItem('wl_submitted_requests', JSON.stringify(WL_SUBMITTED_REQUESTS)); }

function wlSubmitRequest(catalogId, formSummary) {
  const le = WL_LIFE_EVENTS_CATALOG.find(x => x.id === catalogId);
  if (!le) return null;
  const req = {
    id: 'req-' + Date.now() + Math.random().toString(36).slice(2, 6), catalogId, requesterId: WL_ME_ID, formSummary,
    currentStage: 0, status: (le.approvalStages || []).length ? 'pending' : 'approved',
    createdAt: wlDateStr(new Date()), history: [],
  };
  // requireApprover:false bosqichlarni avtomatik o'tkazib yuborish — har
  // o'tkazilgan bosqich uchun ham trigger tekshiriladi (wlActOnRequest'dagi
  // bilan bir xil qoida, submit vaqtida darhol o'tib ketgan bosqichlar
  // uchun ham amal qilishi kerak).
  while (req.status === 'pending' && req.currentStage < le.approvalStages.length && !le.approvalStages[req.currentStage].requireApprover) {
    req.history.push({ stage: req.currentStage, action: 'auto-skip', at: wlDateStr(new Date()) });
    wlFireScenarioTriggersForStage(le, req, req.currentStage);
    req.currentStage++;
  }
  if (req.status === 'pending' && req.currentStage >= le.approvalStages.length) req.status = 'approved';
  WL_SUBMITTED_REQUESTS.push(req);
  wlSaveSubmittedRequests();
  return req;
}

/* Joriy foydalanuvchiga tasdiqlashni kutayotgan so'rovlar — u joriy
   bosqichning tasdiqlovchilari ro'yxatida bo'lsa ko'rsatiladi. */
function wlRequestsPendingFor(empId) {
  return WL_SUBMITTED_REQUESTS.filter(req => {
    if (req.status !== 'pending') return false;
    const le = WL_LIFE_EVENTS_CATALOG.find(x => x.id === req.catalogId);
    if (!le) return false;
    const stage = le.approvalStages[req.currentStage];
    if (!stage) return false;
    return wlResolveStageApprovers(stage).some(e => e.id === empId);
  });
}

function wlActOnRequest(requestId, action) {
  const req = WL_SUBMITTED_REQUESTS.find(r => r.id === requestId);
  if (!req) return;
  const le = WL_LIFE_EVENTS_CATALOG.find(x => x.id === req.catalogId);
  req.history.push({ stage: req.currentStage, action, by: WL_ME_ID, at: wlDateStr(new Date()) });
  if (action === 'reject') {
    req.status = 'rejected';
  } else {
    wlFireScenarioTriggersForStage(le, req, req.currentStage);
    req.currentStage++;
    while (req.currentStage < (le.approvalStages || []).length && !le.approvalStages[req.currentStage].requireApprover) {
      req.history.push({ stage: req.currentStage, action: 'auto-skip', at: wlDateStr(new Date()) });
      wlFireScenarioTriggersForStage(le, req, req.currentStage);
      req.currentStage++;
    }
    if (req.currentStage >= (le.approvalStages || []).length) req.status = 'approved';
  }
  wlSaveSubmittedRequests();
}

const WL_MY_REQUESTS = [
  { cat: 'Otpuska', date: '2026-08-01 — 2026-08-14', status: 'approved' },
  { cat: "Tug'ilgan kun", date: '2026-09-03', status: 'pending' },
  { cat: 'Level-up arizasi', date: '2026-07-10', status: 'levelup-hr', note: 'Team Lead tasdiqladi, hozir HR ko\'rib chiqmoqda' },
  { cat: "Jihoz so'rash", date: '2026-07-16', status: 'pending', note: 'Monitor — joriy monitor eskirgan' },
];

/* HR Inbox — pending items grouped by request type. Persisted (_SEED+
   localStorage, wlSaveHrRequests()) since 2026-08-08 — hr-scenarios.html's
   "Jarayon boshlash" pushes real new entries into `.levelup`, and those need
   to survive navigating to hr-inbox.html afterwards (this app has no
   backend/SPA — every page is a fresh load). `referral` is a filtered
   snapshot of WL_REFERRALS (itself never mutated at runtime), so freezing
   it into the seed changes nothing. */
const WL_HR_REQUESTS_SEED = {
  referral: WL_REFERRALS.filter(r => r.status === 'pending' || r.status === 'interview'),
  vacation: [
    { id: 'hi-v1', employee: 'u-nigora', date: '2026-08-01 — 2026-08-14', reason: 'Yillik otpuska', status: 'pending' },
    { id: 'hi-v2', employee: 'u-bekzod', date: '2026-07-25 — 2026-07-28', reason: 'Oilaviy sabab', status: 'pending' },
  ],
  unpaid: [
    { id: 'hi-u1', employee: 'u-madina', date: '2026-07-22 — 2026-07-24', reason: "Shaxsiy ish yuzasidan borishim kerak", status: 'pending' },
  ],
  levelup: [
    { id: 'hi-l1', employee: 'u-aziz', date: '2026-07-10', reason: 'Backend dasturchi -> Senior Backend dasturchi', stage: 'hr', note: 'Team Lead (Otabek G\'oyipov) tasdiqladi' },
    { id: 'hi-l2', employee: 'u-bekzod', date: '2026-06-18', reason: 'QA Muhandis -> Senior QA Muhandis', stage: 'teamlead', note: 'Team Lead javobini kutmoqda' },
  ],
};
let WL_HR_REQUESTS = WL_HR_REQUESTS_SEED;
try { const s = localStorage.getItem('wl_hr_requests'); if (s) WL_HR_REQUESTS = JSON.parse(s); } catch (e) {}
function wlSaveHrRequests() { localStorage.setItem('wl_hr_requests', JSON.stringify(WL_HR_REQUESTS)); }

/* Level Up — full evaluation record per attempt (separate from the initial
   WL_HR_REQUESTS.levelup "I want to level up" application). Once HR/EM
   schedule a request, it becomes a 'planned' entry here with examiners+date;
   once the session happens, it's updated to 'passed'/'failed' with the full
   record (questions, tasks, answer summary, examiner feedback, recommendations,
   new salary). Only the owning employee's Level Up page reads recommendations/
   salary from this — it is not shown on colleague-profile. */
/* Equipment assigned to employees by the company (asset tracking) */
const WL_EQUIPMENT = [
  { empId: 'u-aziz', item: 'MacBook Pro 14"', category: 'laptop', serial: 'MBP-2024-0231', assignedDate: '2024-04-10' },
  { empId: 'u-aziz', item: 'Dell UltraSharp 27" monitor', category: 'monitor', serial: 'DU27-1187', assignedDate: '2024-04-10' },
  { empId: 'u-aziz', item: 'Logitech MX Master 3', category: 'mouse', serial: 'LGM-8842', assignedDate: '2024-06-02' },
  { empId: 'u-nigora', item: 'MacBook Air 13"', category: 'laptop', serial: 'MBA-2025-0119', assignedDate: '2025-01-15' },
  { empId: 'u-otabek', item: 'ThinkPad X1 Carbon', category: 'laptop', serial: 'TPX1-2023-0044', assignedDate: '2023-02-01' },
  { empId: 'u-otabek', item: 'LG 27" monitor', category: 'monitor', serial: 'LG27-0932', assignedDate: '2023-02-01' },
  { empId: 'u-bekzod', item: 'ThinkPad T14', category: 'laptop', serial: 'TPT14-2025-0071', assignedDate: '2025-05-20' },
  { empId: 'u-madina', item: 'MacBook Pro 16"', category: 'laptop', serial: 'MBP16-2022-0087', assignedDate: '2022-11-10' },
];
function wlEquipmentOf(empId) { return WL_EQUIPMENT.filter(x => x.empId === empId); }

/* Leadership — project portfolio. stage: 'not_started' | 'analysis' | 'coding' | 'done'.
   progress = % of tasks done. Stoppers name what's blocking and who help is needed from. */
const WL_PROJECTS = [
  {
    id: 'pr-1', name: 'XB Cashbox — ATM Gateway integratsiyasi', stage: 'coding', progress: 68,
    lead: 'u-otabek', team: ['u-aziz', 'u-bekzod'], teamId: 'team-2',
    startDate: '2026-05-01', dueDate: '2026-08-15', tasksTotal: 42, tasksDone: 28,
    stoppers: [
      { text: 'IABS tomonidan test muhiti hali tayyor emas', needsHelpFrom: 'company', resolved: false },
    ],
    plans: [
      { name: "Talablarni yig'ish", status: 'done', priority: 'low', startDate: '2026-05-01', endDate: '2026-05-10' },
      { name: 'API dizayni va arxitektura', status: 'done', priority: 'medium', startDate: '2026-05-11', endDate: '2026-05-28' },
      { name: 'Backend integratsiya (IABS)', status: 'in_progress', priority: 'high', startDate: '2026-05-29', endDate: null },
      { name: 'Xavfsizlik testlari', status: 'in_progress', priority: 'high', startDate: '2026-07-05', endDate: null },
    ],
  },
  {
    id: 'pr-2', name: 'Compass Portal — mobil versiya', stage: 'analysis', progress: 15,
    lead: 'u-nigora', team: ['u-nigora'], teamId: 'team-4',
    startDate: '2026-07-01', dueDate: '2026-10-01', tasksTotal: 20, tasksDone: 3,
    stoppers: [
      { text: "Dizayn maketlari hali tasdiqlanmagan", needsHelpFrom: 'u-shahnoza', resolved: false },
    ],
    plans: [
      { name: "Talablar va foydalanuvchi intervyulari", status: 'done', priority: 'low', startDate: '2026-07-01', endDate: '2026-07-08' },
      { name: 'Dizayn maketlarini ishlab chiqish', status: 'in_progress', priority: 'medium', startDate: '2026-07-09', endDate: null },
    ],
  },
  {
    id: 'pr-3', name: 'DevOps — CI/CD yangilash', stage: 'not_started', progress: 0,
    lead: 'u-madina', team: ['u-madina'], teamId: null,
    startDate: '2026-08-01', dueDate: '2026-09-30', tasksTotal: 0, tasksDone: 0,
    stoppers: [],
    plans: [],
  },
  {
    id: 'pr-4', name: 'HR — Onboarding avtomatlashtirish', stage: 'done', progress: 100,
    lead: 'u-rm', team: ['u-rm', 'u-shahnoza'], teamId: null,
    startDate: '2026-03-01', dueDate: '2026-06-01', tasksTotal: 18, tasksDone: 18,
    stoppers: [],
    plans: [
      { name: 'Jarayonlarni tahlil qilish', status: 'done', priority: 'low', startDate: '2026-03-01', endDate: '2026-03-15' },
      { name: 'Tizim arxitekturasi', status: 'done', priority: 'medium', startDate: '2026-03-16', endDate: '2026-04-05' },
      { name: 'Ishlab chiqish va integratsiya', status: 'done', priority: 'high', startDate: '2026-04-06', endDate: '2026-05-10' },
      { name: 'Test va joriy etish', status: 'done', priority: 'medium', startDate: '2026-05-11', endDate: '2026-06-01' },
    ],
  },
];

const WL_LEVELUPS = [
  {
    id: 'lu-1', empId: 'u-aziz', status: 'passed',
    fromRole: 'Junior Backend dasturchi', toRole: 'Backend dasturchi',
    domain: 'Backend (.NET)', date: '2025-01-15',
    examiners: ['u-otabek', 'u-em'],
    questions: [
      "SOLID prinsiplarini tushuntirib bering",
      "PostgreSQL'da indekslash qanday ishlaydi?",
      "Deadlock nima va uni qanday oldini olish mumkin?",
    ],
    tasks: [
      "Berilgan API endpoint uchun unit test yozish",
      "N+1 query muammosini aniqlash va tuzatish",
    ],
    answerSummary: "Barcha savollarga aniq va tushunarli javob berdi, amaliy topshiriqni vaqtidan oldin bajardi.",
    examinerFeedback: [
      { empId: 'u-otabek', text: "Kod sifati va arxitektura bo'yicha tushunchasi yaxshi. Keyingi darajaga tayyor." },
      { empId: 'u-em', text: "Jamoaviy ishlash va kommunikatsiyasi kuchli tomoni." },
    ],
    recommendations: [
      "System Design bo'yicha chuqurroq bilim olish tavsiya etiladi",
      "Keyingi bosqichda kichik loyihalarda mentorlik qila boshlashi mumkin",
    ],
    newSalary: 14500000,
  },
  {
    id: 'lu-2', empId: 'u-aziz', status: 'planned',
    fromRole: 'Backend dasturchi', toRole: 'Senior Backend dasturchi',
    domain: 'Backend (.NET)', date: '2026-08-20',
    examiners: ['u-em', 'u-cto'],
  },
  {
    id: 'lu-3', empId: 'u-nigora', status: 'passed',
    fromRole: 'Junior Frontend dasturchi', toRole: 'Frontend dasturchi',
    domain: 'Frontend (React)', date: '2026-01-20',
    examiners: ['u-em'],
    questions: ["Virtual DOM qanday ishlaydi?", "useEffect va useMemo farqi nima?"],
    tasks: ["Berilgan componentni qayta ishlash (refactor)"],
    answerSummary: "Yaxshi tayyorgarlik ko'rgan, amaliy topshiriqni to'liq bajardi.",
    examinerFeedback: [{ empId: 'u-em', text: "React ekotizimini yaxshi biladi, testlarga alohida e'tibor beradi." }],
    recommendations: ["TypeScript bo'yicha chuqurlashtirish tavsiya etiladi"],
    newSalary: 11000000,
  },
];
function wlLevelUpsOf(empId) { return WL_LEVELUPS.filter(l => l.empId === empId); }

/* HR — accounting (buxgalteriya) monthly payroll upload mock */
const WL_PAYROLL = [
  { employee: 'u-aziz',   base: 14500000, bonus: 2100000, deduction: -1820000, total: 14780000 },
  { employee: 'u-nigora', base: 11000000, bonus: 500000,  deduction: -1210000, total: 10290000 },
  { employee: 'u-otabek', base: 18000000, bonus: 1500000, deduction: -1980000, total: 17520000 },
  { employee: 'u-bekzod', base: 9500000,  bonus: 0,       deduction: -1045000, total: 8455000 },
  { employee: 'u-madina', base: 16000000, bonus: 800000,  deduction: -1760000, total: 15040000 },
];
const WL_PAYROLL_MONTH = '2026-07';

/* Leadership reports — monthly lateness summary per employee (days late, total minutes) */
const WL_LATENESS_REPORT = [
  { employee: 'u-aziz', lateDays: 3, totalMinutes: 42 },
  { employee: 'u-nigora', lateDays: 1, totalMinutes: 10 },
  { employee: 'u-otabek', lateDays: 0, totalMinutes: 0 },
  { employee: 'u-bekzod', lateDays: 5, totalMinutes: 95 },
  { employee: 'u-madina', lateDays: 2, totalMinutes: 25 },
];

/* HR — weekly attendance overview mock (hours per weekday) */
const WL_ATTENDANCE_DAYS = ['Du','Se','Chor','Pay','Ju'];
const WL_ATTENDANCE = [
  { employee: 'u-aziz',   hours: [8.2, 7.9, 8.0, 8.1, 6.5] },
  { employee: 'u-nigora', hours: [8.0, 8.0, 7.5, 8.0, 8.0] },
  { employee: 'u-otabek', hours: [8.5, 8.3, 8.4, 8.0, 8.2] },
  { employee: 'u-bekzod', hours: [7.5, 8.0, 8.0, 6.0, 8.0] },
  { employee: 'u-madina', hours: [8.0, 8.0, 8.0, 8.0, 8.0] },
];

/* Company Hub links — derived from WL_COMPANY, no hardcoded organization name/domain */
const WL_HUB_CORE_SEED = [
  { id: 'hc-1', name: WL_COMPANY.name + ' Website', url: `https://${WL_COMPANY.domain}`, icon: 'hub' },
  { id: 'hc-2', name: 'Jira', url: `https://jira.${WL_COMPANY.domain}`, icon: 'vacancy' },
  { id: 'hc-3', name: 'Confluence', url: `https://confluence.${WL_COMPANY.domain}`, icon: 'cert' },
  { id: 'hc-4', name: 'We-Learn', url: `https://learn.${WL_COMPANY.domain}`, icon: 'onboard' },
];
let WL_HUB_CORE = WL_HUB_CORE_SEED;
try { const s = localStorage.getItem('wl_hub_core'); if (s) WL_HUB_CORE = JSON.parse(s); } catch (e) {}
function wlSaveHubCore() { localStorage.setItem('wl_hub_core', JSON.stringify(WL_HUB_CORE)); }

const WL_HUB_LINKS_SEED = [
  { id: 'hl-1', name: 'Backend — Onboarding qo\'llanmasi', url: `https://confluence.${WL_COMPANY.domain}/backend/onboarding` },
  { id: 'hl-2', name: 'Kodlash standartlari', url: `https://confluence.${WL_COMPANY.domain}/backend/coding-standards` },
  { id: 'hl-3', name: 'Mahsulot arxitekturasi', url: `https://confluence.${WL_COMPANY.domain}/product/architecture` },
  { id: 'hl-4', name: 'HR siyosati va otpuska tartibi', url: `https://confluence.${WL_COMPANY.domain}/hr/policy` },
  { id: 'hl-5', name: 'Release jarayoni (CI/CD)', url: `https://confluence.${WL_COMPANY.domain}/platform/release-process` },
];
let WL_HUB_LINKS = WL_HUB_LINKS_SEED;
try { const s = localStorage.getItem('wl_hub_links'); if (s) WL_HUB_LINKS = JSON.parse(s); } catch (e) {}
function wlSaveHubLinks() { localStorage.setItem('wl_hub_links', JSON.stringify(WL_HUB_LINKS)); }

/* RM/Team Lead ko'rinishi uchun — "Biriktirilgan hodimlar" bo'limida ko'rsatiladigan bugungi kayfiyatlar.
   Boshqa hodimlarning haqiqiy kayfiyati saqlanmaydi (faqat o'zingiznikini localStorage'da) — bu shunchaki
   RM oynasini namoyish qilish uchun mock ma'lumot. */
const WL_TEAM_MOODS = {
  'u-aziz':   { mood: 'happy', note: '' },
  'u-nigora': { mood: 'sad',   note: "Ish yukidan charchagandek ko'rinadi" },
  'u-otabek': { mood: 'mid',   note: '' },
  'u-bekzod': { mood: 'happy', note: '' },
  'u-madina': { mood: 'mid',   note: '' },
};

/* HR — kundalik eslatma-notifikatsiyalar */
const WL_REMINDERS = [
  { id: 'rm-1', text: 'Idishlardan foydalangach yuvib qo\'ying 🍽️', audience: 'all', days: 'daily', start: '2026-01-01', end: null, active: true },
  { id: 'rm-2', text: 'Ofisga kirishda oyoq kiyimingizni tozalab kiring', audience: 'all', days: 'daily', start: '2026-01-01', end: null, active: true },
  { id: 'rm-3', text: "Jiraga bugungi ish vaqtingizni kiritishni unutmang", audience: 'all', days: ['Du','Se','Chor','Pay','Ju'], start: '2026-01-01', end: null, active: true },
  { id: 'rm-4', text: "VPN va Git kirish huquqlaringizni IT bilan tekshirib oling", audience: 'new', newEmployeeDays: 14, days: 'daily', start: '2026-01-01', end: null, active: true },
  { id: 'rm-5', text: "RM'ingiz bilan haftalik 1:1 uchrashuvni kalendarga qo'shing", audience: 'new', newEmployeeDays: 30, days: 'daily', start: '2026-01-01', end: null, active: true },
];

/* News feed — birthdays, weddings, anniversaries, company announcements.
   Reactions/comments mutate this array in-memory (resets on reload), same
   pattern as wlSendBadge. */
const WL_MONTHS_UZ = ['Yanvar','Fevral','Mart','Aprel','May','Iyun','Iyul','Avgust','Sentabr','Oktabr','Noyabr','Dekabr'];
function wlFmtDateUz(dateStr) {
  const d = new Date(dateStr);
  return `${d.getDate()}-${WL_MONTHS_UZ[d.getMonth()]}`;
}

const WL_NEWS_SEED = [
  {
    id: 'nw-1', type: 'birthday', empId: 'u-nigora', date: '2026-07-19',
    reactedBy: ['u-otabek', 'u-rm', 'u-bekzod', 'u-madina', 'u-em', 'u-cto', 'u-ceo', 'u-shahnoza'],
    comments: [
      { id: 'nc-1', empId: 'u-otabek', text: "Tug'ilgan kuningiz muborak bo'lsin, Nigora! Yangi yoshingiz baxtli bo'lsin 🎉", time: '3 soat oldin', replyTo: null },
      { id: 'nc-2', empId: 'u-rm', text: "Muborak bo'lsin! Ajoyib bir yil tilayman ✨", time: '2 soat oldin', replyTo: null },
      { id: 'nc-3', empId: 'u-nigora', text: 'Rahmat sizlarga! 🥰', time: '1 soat oldin', replyTo: 'nc-1' },
    ],
  },
  {
    id: 'nw-2', type: 'wedding', empId: 'u-bekzod', date: '2026-07-14',
    reactedBy: ['u-aziz', 'u-madina', 'u-em', 'u-otabek', 'u-nigora', 'u-rm', 'u-cto', 'u-ceo', 'u-shahnoza'],
    comments: [
      { id: 'nc-4', empId: 'u-madina', text: "To'yingiz muborak bo'lsin! Baxtli oila quring 💍", time: '5 kun oldin', replyTo: null },
      { id: 'nc-5', empId: 'u-em', text: 'Tabriklaymiz Bekzod! Doim baxtli bo\'ling.', time: '4 kun oldin', replyTo: null },
    ],
  },
  {
    id: 'nw-3', type: 'anniversary', empId: 'u-madina', date: '2026-07-10', years: 3,
    reactedBy: ['u-cto', 'u-rm', 'u-em'],
    comments: [
      { id: 'nc-6', empId: 'u-cto', text: "3 yil davomida ajoyib hissa qo'shganingiz uchun rahmat!", time: '1 hafta oldin', replyTo: null },
    ],
  },
  {
    id: 'nw-4', type: 'company', empId: null, date: '2026-07-05',
    title: 'Compass platformasi rasman ishga tushdi! 🚀',
    text: "Endi barcha jarayonlar — badge, sertifikat, kalendar, so'rovlar — bitta joyda. Fikr-mulohazalaringizni kutamiz!",
    reactedBy: ['u-aziz', 'u-nigora', 'u-otabek', 'u-bekzod', 'u-madina', 'u-em', 'u-rm', 'u-cto', 'u-shahnoza', 'u-ceo'],
    comments: [
      { id: 'nc-7', empId: 'u-aziz', text: 'Nihoyat! Juda qulay bo\'libdi 👏', time: '2 hafta oldin', replyTo: null },
    ],
  },
];

/* WL_NEWS is persisted to localStorage the same way as WL_BUILDINGS/WL_BADGES —
   otherwise a post added on news.html only lives in that page's memory and
   disappears (taking its right-side notification bubble with it) the moment
   you navigate to another page, since each page reloads mock-data.js fresh. */
let WL_NEWS = WL_NEWS_SEED;
try { const s = localStorage.getItem('wl_news'); if (s) WL_NEWS = JSON.parse(s); } catch (e) {}
function wlSaveNews() { localStorage.setItem('wl_news', JSON.stringify(WL_NEWS)); }

function wlHasReacted(post) { return post.reactedBy.includes(WL_ME_ID); }
function wlToggleNewsReaction(postId) {
  const p = WL_NEWS.find(x => x.id === postId);
  if (!p) return;
  const i = p.reactedBy.indexOf(WL_ME_ID);
  if (i === -1) p.reactedBy.push(WL_ME_ID); else p.reactedBy.splice(i, 1);
  wlSaveNews();
}

function wlAddNewsComment(postId, text, replyTo) {
  const p = WL_NEWS.find(x => x.id === postId);
  if (!p || !text.trim()) return;
  p.comments.push({ id: 'nc-' + Date.now(), empId: WL_ME_ID, text: text.trim(), time: 'hozir', replyTo: replyTo || null });
  wlSaveNews();
}

/* ============================================================
   Yaqinlashayotgan tadbirlar (bosh sahifa kartasi) — ikki manba:
   1) Ish yubileylari — WL_EMPLOYEES[].hireDate'dan avtomatik hisoblanadi
      (qo'lda kiritilmaydi), "necha kun oldin ko'rina boshlashi" va
      "news'ga avtomatik chiqsinmi" WL_EVENT_SETTINGS orqali (Owner,
      business/settings.html "Tadbirlar" tabi) sozlanadi.
   2) Qo'lda qo'shilgan tadbirlar (WL_MANUAL_EVENTS) — Owner aniq sana
      bilan qo'shadi, har biri o'z ko'rinish/news sozlamalariga ega.
   ============================================================ */
const WL_EVENT_SETTINGS_SEED = {
  anniversaryDaysBefore: 3,
  anniversaryPostToNews: true,
  anniversaryNewsTemplate: "{name} kompaniyada {years} yildan beri!",
  anniversaryNewsIcon: 'hero',
};
let WL_EVENT_SETTINGS = WL_EVENT_SETTINGS_SEED;
try { const s = localStorage.getItem('wl_event_settings'); if (s) WL_EVENT_SETTINGS = JSON.parse(s); } catch (e) {}
function wlSaveEventSettings() { localStorage.setItem('wl_event_settings', JSON.stringify(WL_EVENT_SETTINGS)); }

const WL_MANUAL_EVENTS_SEED = [
  { id: 'ev-1', title: "Kompaniya asos solingan kuni", date: '2026-08-12', icon: 'cake', daysBefore: 5, postToNews: true, newsText: "Bugun {title}! 🎂", newsIcon: 'cake' },
];
let WL_MANUAL_EVENTS = WL_MANUAL_EVENTS_SEED;
try { const s = localStorage.getItem('wl_manual_events'); if (s) WL_MANUAL_EVENTS = JSON.parse(s); } catch (e) {}
function wlSaveManualEvents() { localStorage.setItem('wl_manual_events', JSON.stringify(WL_MANUAL_EVENTS)); }
function wlAddManualEvent(ev) { WL_MANUAL_EVENTS.push({ id: 'ev-' + Date.now(), ...ev }); wlSaveManualEvents(); }
function wlUpdateManualEvent(id, patch) { const e = WL_MANUAL_EVENTS.find(x => x.id === id); if (e) Object.assign(e, patch); wlSaveManualEvents(); }
function wlDeleteManualEvent(id) { const i = WL_MANUAL_EVENTS.findIndex(x => x.id === id); if (i > -1) WL_MANUAL_EVENTS.splice(i, 1); wlSaveManualEvents(); }

function wlDaysUntil(dateStr, today) {
  const d = new Date(dateStr); d.setHours(0, 0, 0, 0);
  return Math.round((d - today) / 86400000);
}

/* Mahalliy sana satri — toISOString() ATAYLAB ishlatilmaydi (u UTC'ga
   o'tkazadi; UTC+5 kabi ijobiy siljishli mintaqalarda mahalliy yarim tunni
   UTC'ga aylantirish bir kun ORQAGA suradi — masalan mahalliy 8-avgust
   00:00 => UTC 7-avgust 19:00 => .slice(0,10) "7-avgust" bo'lib chiqadi,
   xato). Kalendar-sana kerak bo'lgan hamma joyda shu ishlatiladi. */
function wlDateStr(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
/* Haqiqiy bugungi kalendar sana (WL_ROOM_BOOKINGS_TODAY'dan farqli — u
   dam olish kunlarini o'tkazib yuboradi, bu esa har doim aniq bugun).
   O'tgan kunlar uchun xona bron qilishni bloklash kabi tekshiruvlar
   uchun ishlatiladi (rooms.html). */
function wlTodayDateStr() {
  return wlDateStr(new Date());
}

/* Dam olish kunlarini o'tkazib, keyingi ish kunini topadi — xona
   bron qilish (rooms.html) "bugun"ni standart sana qilib ko'rsatganda,
   agar bugun shanba/yakshanba bo'lsa, bo'sh sahifa ko'rsatib qo'ymasin
   deb (aksariyat xonalar dam olish kunlari ishlamaydi). */
function wlNextWorkingDate(from) {
  const d = new Date(from);
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() + 1);
  return d;
}

/* Bugungi sana bo'yicha "hisoblangan" yubiley sanasi — yil o'tkazib, oy/kunni saqlab qoladi. */
function wlAnniversaryDate(hireDateStr, today) {
  const hire = new Date(hireDateStr);
  return new Date(today.getFullYear(), hire.getMonth(), hire.getDate());
}

function wlUpcomingEvents() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const out = [];
  WL_EMPLOYEES.forEach(emp => {
    if (!emp.hireDate) return;
    const hire = new Date(emp.hireDate);
    const anniv = wlAnniversaryDate(emp.hireDate, today);
    const years = anniv.getFullYear() - hire.getFullYear();
    if (years < 1) return;
    const daysLeft = Math.round((anniv - today) / 86400000);
    if (daysLeft >= 0 && daysLeft <= WL_EVENT_SETTINGS.anniversaryDaysBefore) {
      out.push({ type: 'anniversary', empId: emp.id, title: `${emp.name} — ${years} yillik ish yubileyi`, daysLeft, icon: 'badge', pal: emp.pal || 'pal-2' });
    }
  });
  WL_MANUAL_EVENTS.forEach(ev => {
    const daysLeft = wlDaysUntil(ev.date, today);
    if (daysLeft >= 0 && daysLeft <= (ev.daysBefore ?? 3)) {
      out.push({ type: 'manual', id: ev.id, title: ev.title, daysLeft, icon: ev.icon || 'calendar', pal: 'pal-5' });
    }
  });
  return out.sort((a, b) => a.daysLeft - b.daysLeft);
}

/* Bosh sahifa kartasi faqat WL_EVENT_SETTINGS.anniversaryDaysBefore/
   ev.daysBefore oynasidagi tadbirlarni (qisqa "teaser") ko'rsatadi — shu
   kartaga bosilganda ochiladigan modal esa BUTUN ro'yxatni (keyingi 365
   kun + o'tgan 30 kun) ko'rsatadi, "to'liq ma'lumot" talabi bo'yicha. */
function wlAllUpcomingEvents() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const out = [];
  WL_EMPLOYEES.forEach(emp => {
    if (!emp.hireDate) return;
    const hire = new Date(emp.hireDate);
    const anniv = wlAnniversaryDate(emp.hireDate, today);
    const years = anniv.getFullYear() - hire.getFullYear();
    if (years < 1) return;
    const daysLeft = Math.round((anniv - today) / 86400000);
    if (daysLeft >= -30 && daysLeft <= 365) {
      out.push({ type: 'anniversary', empId: emp.id, title: `${emp.name} — ${years} yillik ish yubileyi`, daysLeft, icon: 'badge', pal: emp.pal || 'pal-2' });
    }
  });
  WL_MANUAL_EVENTS.forEach(ev => {
    const daysLeft = wlDaysUntil(ev.date, today);
    out.push({ type: 'manual', id: ev.id, title: ev.title, daysLeft, icon: ev.icon || 'calendar', pal: 'pal-5' });
  });
  return out.sort((a, b) => a.daysLeft - b.daysLeft);
}

/* Aynan bugun bo'ladigan tadbirlarni News'ga bir marta avtomatik joylaydi
   (localStorage'da "qo'shilgan" deb belgilanadi — qayta e'lon qilinmasligi
   uchun). wlRenderShell() orqali har sahifa ochilganda chaqiriladi. */
function wlSyncEventNews() {
  let posted = [];
  try { posted = JSON.parse(localStorage.getItem('wl_posted_event_news') || '[]'); } catch (e) {}
  const today = new Date(); today.setHours(0, 0, 0, 0);
  let changed = false;

  if (WL_EVENT_SETTINGS.anniversaryPostToNews) {
    WL_EMPLOYEES.forEach(emp => {
      if (!emp.hireDate) return;
      const hire = new Date(emp.hireDate);
      const anniv = wlAnniversaryDate(emp.hireDate, today);
      const years = anniv.getFullYear() - hire.getFullYear();
      if (years < 1 || anniv.getTime() !== today.getTime()) return;
      const key = 'anniv-' + emp.id + '-' + today.getFullYear();
      if (posted.includes(key)) return;
      WL_NEWS.push({ id: 'nw-' + Date.now(), type: 'anniversary', empId: emp.id, date: wlDateStr(today), years, reactedBy: [], comments: [] });
      posted.push(key); changed = true;
    });
  }
  WL_MANUAL_EVENTS.forEach(ev => {
    if (!ev.postToNews) return;
    const d = new Date(ev.date); d.setHours(0, 0, 0, 0);
    if (d.getTime() !== today.getTime()) return;
    const key = 'manual-' + ev.id;
    if (posted.includes(key)) return;
    WL_NEWS.push({
      id: 'nw-' + Date.now(), type: 'company', empId: null, date: wlDateStr(today),
      title: (ev.newsText || ev.title).replace('{title}', ev.title),
      text: '', reactedBy: [], comments: [],
    });
    posted.push(key); changed = true;
  });

  if (changed) {
    wlSaveNews();
    localStorage.setItem('wl_posted_event_news', JSON.stringify(posted));
  }
}

/* ============================================================
   Learn — technology-group video hub (learn.html / learn-group.html)
   Groups are opened by anyone in this mockup (no HR-only gate — matches
   how every other "admin" list in this app is open, e.g. hr-employees.html).
   Only a group's speakerIds (always a subset of memberIds) can post
   lessons/links — enforced by simply hiding the add-buttons for whoever
   is NOT currently a speaker (WL_ME_ID-aware, switch-user aware).
   ============================================================ */
const WL_LEARN_GROUPS_SEED = [
  { id: 'lg-net',    name: '.NET guruhi',    desc: "Backend/.NET texnologiyalari bo'yicha ichki bilim almashish.", icon: 'laptop',  pal: 'pal-3', memberIds: ['u-aziz', 'u-otabek', 'u-bekzod'], speakerIds: ['u-otabek'], certificateId: 'c-learn-net' },
  { id: 'lg-vue',    name: 'Vue.js guruhi',  desc: "Frontend va Vue.js ekotizimi bo'yicha tajriba almashish.",     icon: 'monitor', pal: 'pal-2', memberIds: ['u-nigora', 'u-aziz'],             speakerIds: ['u-nigora'], certificateId: 'c-learn-vue' },
  { id: 'lg-design', name: 'Design guruhi',  desc: "UI/UX va mahsulot dizayni bo'yicha ichki darslar.",            icon: 'idea',    pal: 'pal-5', memberIds: ['u-madina', 'u-em'],               speakerIds: ['u-madina'], certificateId: 'c-learn-design' },
];

let WL_LEARN_GROUPS = WL_LEARN_GROUPS_SEED;
try { const s = localStorage.getItem('wl_learn_groups'); if (s) WL_LEARN_GROUPS = JSON.parse(s); } catch (e) {}
function wlSaveLearnGroups() { localStorage.setItem('wl_learn_groups', JSON.stringify(WL_LEARN_GROUPS)); }
function wlLearnGroup(id) { return WL_LEARN_GROUPS.find(g => g.id === id); }
function wlIsGroupSpeaker(group, empId) { return !!group && group.speakerIds.includes(empId); }

const WL_LESSONS_SEED = [
  { id: 'ls-1', groupId: 'lg-net',    title: '.NET 8 da Minimal API va Clean Architecture', desc: "Minimal API yondashuvini loyihalarimizda qanday qo'llayotganimiz haqidagi qisqa ma'ruza.", speakerId: 'u-otabek', date: '2026-07-10', videoFile: null, videoUrl: null, reactedBy: ['u-aziz'], completedBy: ['u-aziz'] },
  { id: 'ls-2', groupId: 'lg-net',    title: 'EF Core performance — N+1 muammosidan qochish', desc: "Real loyihada uchragan sekin so'rovlar va ularni optimallashtirish misollari.",             speakerId: 'u-otabek', date: '2026-06-28', videoFile: null, videoUrl: null, reactedBy: [], completedBy: [] },
  { id: 'ls-3', groupId: 'lg-vue',    title: 'Vue 3 Composition API — amaliy misollar',       desc: "Composition API'ga o'tishda duch kelgan qiyinchiliklar va yechimlar.",                       speakerId: 'u-nigora', date: '2026-07-05', videoFile: null, videoUrl: null, reactedBy: ['u-aziz', 'u-bekzod'], completedBy: ['u-nigora'] },
  { id: 'ls-4', groupId: 'lg-design', title: "Figma'da komponent tizimini qurish",            desc: "Dizayn tizimini boshqarish va uni dasturchilarga topshirish jarayoni.",                       speakerId: 'u-madina', date: '2026-07-12', videoFile: null, videoUrl: null, reactedBy: [], completedBy: [] },
];

let WL_LESSONS = WL_LESSONS_SEED;
try { const s = localStorage.getItem('wl_lessons'); if (s) WL_LESSONS = JSON.parse(s); } catch (e) {}
function wlSaveLessons() { localStorage.setItem('wl_lessons', JSON.stringify(WL_LESSONS)); }
function wlLessonsOf(groupId) { return WL_LESSONS.filter(l => l.groupId === groupId).sort((a, b) => b.date.localeCompare(a.date)); }
function wlHasReactedLesson(lesson) { return lesson.reactedBy.includes(WL_ME_ID); }
function wlToggleLessonReaction(lessonId) {
  const l = WL_LESSONS.find(x => x.id === lessonId);
  if (!l) return;
  const i = l.reactedBy.indexOf(WL_ME_ID);
  if (i === -1) l.reactedBy.push(WL_ME_ID); else l.reactedBy.splice(i, 1);
  wlSaveLessons();
}

/* Progress + auto-certification: agar xodim guruhning BARCHA darslarini
   tugatgan bo'lsa va guruh certificateId'ga ega bo'lsa, shu sertifikat
   holders'iga avtomatik qo'shiladi (allaqachon bo'lmasa). */
function wlHasCompletedLesson(lesson) { return lesson.completedBy.includes(WL_ME_ID); }
function wlGroupProgress(groupId, empId) {
  const lessons = wlLessonsOf(groupId);
  const completed = lessons.filter(l => l.completedBy.includes(empId)).length;
  return { completed, total: lessons.length };
}
function wlToggleLessonComplete(lessonId) {
  const l = WL_LESSONS.find(x => x.id === lessonId);
  if (!l) return;
  const i = l.completedBy.indexOf(WL_ME_ID);
  if (i === -1) l.completedBy.push(WL_ME_ID); else l.completedBy.splice(i, 1);
  wlSaveLessons();

  const group = wlLearnGroup(l.groupId);
  if (!group || !group.certificateId) return;
  const progress = wlGroupProgress(l.groupId, WL_ME_ID);
  const cert = WL_CERTIFICATES.find(c => c.id === group.certificateId);
  if (!cert) return;
  const shouldHold = progress.total > 0 && progress.completed === progress.total;
  const holds = cert.holders.includes(WL_ME_ID);
  if (shouldHold && !holds) { cert.holders.push(WL_ME_ID); wlSaveCertificates(); return 'awarded'; }
  if (!shouldHold && holds) { cert.holders.splice(cert.holders.indexOf(WL_ME_ID), 1); wlSaveCertificates(); }
}

const WL_LEARN_LINKS_SEED = [
  { id: 'll-1', groupId: 'lg-net',    name: ".NET — ichki qo'llanma",             url: `https://confluence.${WL_COMPANY.domain}/net/best-practices` },
  { id: 'll-2', groupId: 'lg-vue',    name: 'Vue.js — komponent standartlari',    url: `https://confluence.${WL_COMPANY.domain}/frontend/vue-standards` },
  { id: 'll-3', groupId: 'lg-design', name: 'Figma komponent kutubxonasi',        url: `https://confluence.${WL_COMPANY.domain}/design/component-library` },
];

let WL_LEARN_LINKS = WL_LEARN_LINKS_SEED;
try { const s = localStorage.getItem('wl_learn_links'); if (s) WL_LEARN_LINKS = JSON.parse(s); } catch (e) {}
function wlSaveLearnLinks() { localStorage.setItem('wl_learn_links', JSON.stringify(WL_LEARN_LINKS)); }
function wlLinksOf(groupId) { return WL_LEARN_LINKS.filter(l => l.groupId === groupId); }

const WL_COPILOT_SEED = [
  { role: 'user', text: 'Yillik otpuskam nechchi kun?' },
  { role: 'bot',  text: "Sizning shartnomangizga ko'ra yillik otpuska — 24 ish kuni. Joriy yilda 10 kunini ishlatgansiz, 14 kun qoldi." },
  { role: 'user', text: "Meet room qanday bron qilinadi?" },
  { role: 'bot',  text: "Calendar yoki Rooms bo'limidan istalgan bo'sh slotni tanlang va 'Bron qilish' tugmasini bosing — tasdiqlash darhol keladi." },
];

const WL_HOURS = { planned: 168, actual: 152, pct: 90, leaveDaysLeft: 12, sickDays: 1, remoteDays: 4, yearDaysWorked: 146 };
const WL_LATE_DAYS = [
  { day: 'Haf 1', minutes: 0 },
  { day: 'Haf 2', minutes: 12 },
  { day: 'Haf 3', minutes: 5 },
  { day: 'Haf 4', minutes: 0 },
];

/* Bugungi holat — kim ofisda, kim uydan, kim kelmagan (dashboard kartasi
   uchun). Real check-in tizimi yo'q, shuning uchun oddiy mock xarita. */
/* HR Calendar (hr-calendar.html) — per-employee, per-day attendance status
   for an arbitrary date range. Generating real day-by-day records for 13
   employees over an open-ended range by hand isn't practical, so this is a
   deterministic pseudo-random generator (hash of empId+date) instead of a
   stored table — same inputs always give the same status, so the demo is
   stable across reloads without needing to persist hundreds of records.
   Statuses: 'office' (ishga chiqqan), 'remote' (uydan/masofaviy),
   'sick' (kasallik sababli), 'authorized' (sababli kelmagan, masalan
   tasdiqlangan ta'til), 'unauthorized' (sababsiz kelmagan); 'weekend' — dam
   olish kuni. 'future' — bugun yoki undan keyingi kun, hali HR tomonidan
   turi belgilanmagan holat (o'tmish kunlardan farqli, bular tahrirlanadi —
   pastdagi WL_HRCAL_OVERRIDES orqali). Hech biri statistikaga kirmaydi. */
function wlHrCalHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return h;
}

/* O'tmish kunlar — "nima bo'lgan" tarixiy yozuv, generator orqali (yuqoriga
   qarang), o'zgartirib bo'lmaydi (hr-calendar.html'da bosilmaydi). Bugungi
   va kelajakdagi kunlar — "nima rejalashtirilgan", bo'sh boshlanadi va HR
   oldindan bosib belgilab qo'yishi mumkin; shu tanlovlar shu yerda,
   localStorage'da saqlanadi. */
const WL_HRCAL_OVERRIDES_SEED = {};
let WL_HRCAL_OVERRIDES = WL_HRCAL_OVERRIDES_SEED;
try { const s = localStorage.getItem('wl_hrcal_overrides'); if (s) WL_HRCAL_OVERRIDES = JSON.parse(s); } catch (e) {}
function wlSaveHrCalOverrides() { localStorage.setItem('wl_hrcal_overrides', JSON.stringify(WL_HRCAL_OVERRIDES)); }
function wlHrCalOverrideKey(empId, dateStr) { return empId + '_' + dateStr; }
function wlHrCalSetOverride(empId, dateStr, status) {
  WL_HRCAL_OVERRIDES[wlHrCalOverrideKey(empId, dateStr)] = status;
  wlSaveHrCalOverrides();
}

function wlHrCalStatus(empId, dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const dow = d.getDay();
  if (dow === 0 || dow === 6) return 'weekend';
  const override = WL_HRCAL_OVERRIDES[wlHrCalOverrideKey(empId, dateStr)];
  if (override) return override;
  if (d >= today) return 'future';
  const r = wlHrCalHash(empId + dateStr) % 100;
  if (r < 76) return 'office';
  if (r < 89) return 'remote';
  if (r < 95) return 'sick';
  if (r < 98) return 'authorized';
  return 'unauthorized';
}

/* Kelmagan kunlar uchun sabab — sof matn, faqat hover tooltip'da ko'rsatish
   uchun (Excel/HR yozuviga o'xshab). 'unauthorized'ning o'zi "sabab yo'q"
   degani, shuning uchun ro'yxatga kiritilmagan. */
const WL_HRCAL_REASONS = {
  authorized: ["Yillik ta'til (tasdiqlangan)", 'Oilaviy sabab (tasdiqlangan)', 'Shaxsiy ish (tasdiqlangan)'],
  sick: ['Bemorlik varaqasi taqdim etilgan'],
};
function wlHrCalReason(empId, dateStr, status) {
  const list = WL_HRCAL_REASONS[status];
  if (!list) return '';
  return list[wlHrCalHash(empId + dateStr + 'reason') % list.length];
}

/* 'office' statusidagi kunlar uchun kelgan/ketgan vaqt — deterministik,
   xuddi status generatori kabi (bir xil kirish har doim bir xil natija
   beradi). Boshqa statuslar uchun ma'nosiz, shuning uchun chaqiruvchi
   tomonda status === 'office' tekshiruvidan keyin ishlatiladi. */
function wlHrCalTimes(empId, dateStr) {
  const inH = 8 + (wlHrCalHash(empId + dateStr + 'in') % 2);
  const inM = wlHrCalHash(empId + dateStr + 'inm') % 60;
  const outH = 17 + (wlHrCalHash(empId + dateStr + 'out') % 3);
  const outM = wlHrCalHash(empId + dateStr + 'outm') % 60;
  const pad = n => String(n).padStart(2, '0');
  return { in: `${pad(inH)}:${pad(inM)}`, out: `${pad(outH)}:${pad(outM)}` };
}

const WL_TODAY_STATUS = {
  'u-ceo': 'office', 'u-cto': 'remote', 'u-em': 'office', 'u-rm': 'office',
  'u-aziz': 'office', 'u-nigora': 'remote', 'u-otabek': 'office',
  'u-shahnoza': 'office', 'u-bekzod': 'absent', 'u-madina': 'remote',
  'u-buxgalter': 'office', 'u-admin': 'office', 'u-xojalik': 'office',
};

/* Bosh sahifa kartalarining tartibi/o'lchami/ko'rinishi — business/dashboard-layout.html
   orqali boshqariladi, index.html shu ro'yxatga qarab REAL VAQTDA qayta chiziladi
   (wlRenderDashboardGrid(), app.js). `width`: 1 (yarim keng) yoki 2 (to'liq keng,
   ikkala ustunni egallaydi). `height`: 'sm'/'md'/'lg' — kartaning minimal
   balandligi. Kelajakda backend'da bitta `dashboard_settings` jadvaliga
   (organization_id, card_key, enabled, order, width, height) to'g'ridan-to'g'ri
   mos keladigan qilib ataylab shu tekis (flat) shaklda saqlangan. */
const WL_DASHBOARD_CARDS_SEED = [
  { key: 'attendance',      titleKey: 'attendance_overview',    enabled: true, order: 1, width: 1, height: 'sm' },
  { key: 'lateness',        titleKey: 'lateness_this_month',    enabled: true, order: 2, width: 1, height: 'sm' },
  { key: 'today-plans',     titleKey: 'dash_today_plans_title', enabled: true, order: 3, width: 1, height: 'md' },
  { key: 'my-processes',    titleKey: 'dash_my_processes_title', enabled: true, order: 4, width: 1, height: 'sm' },
  { key: 'company-about',   titleKey: 'dash_company_title',     enabled: true, order: 5, width: 1, height: 'md' },
  { key: 'upcoming-events', titleKey: 'upcoming_events_title',  enabled: true, order: 6, width: 1, height: 'md' },
  { key: 'today-status',    titleKey: 'today_status_title',     enabled: true, order: 7, width: 1, height: 'sm' },
  { key: 'my-team',         titleKey: 'dash_my_team_title',     enabled: true, order: 8, width: 1, height: 'md' },
  { key: 'my-tasks',        titleKey: 'dash_my_tasks_title',    enabled: true, order: 9, width: 1, height: 'sm' },
  { key: 'ai-alerts',       titleKey: 'dash_ai_alerts_title',   enabled: true, order: 10, width: 1, height: 'sm' },
];
let WL_DASHBOARD_CARDS = WL_DASHBOARD_CARDS_SEED;
try { const s = localStorage.getItem('wl_dashboard_cards'); if (s) WL_DASHBOARD_CARDS = JSON.parse(s); } catch (e) {}
function wlSaveDashboardCards() { localStorage.setItem('wl_dashboard_cards', JSON.stringify(WL_DASHBOARD_CARDS)); }
function wlDashboardCardsOrdered() { return [...WL_DASHBOARD_CARDS].filter(c => c.enabled).sort((a, b) => a.order - b.order); }

const WL_SALARY = {
  base: 14500000,
  bonus: 2100000,
  overtime: 600000,
  tax: -1740000,
  lateness: -80000,
  get total() { return this.base + this.bonus + this.overtime + this.tax + this.lateness; }
};

/* ============================================================
   Compass Owner — RBAC (roles & permissions)
   Module keys match WL_NAV items' `key` (app.js) — name/icon/section
   are read from WL_NAV itself, not duplicated here. `home` is excluded
   on purpose: it can't be turned off (there'd be nowhere to land after
   login). Each module's action list is a believable stand-in for what
   that page actually does — the real backend will define the
   authoritative list later.
   ============================================================ */
const WL_MODULE_ACTIONS = {
  news: ['view', 'create', 'delete', 'comment'],
  directory: ['view'],
  badges: ['view', 'send', 'delete'],
  certificates: ['view', 'create', 'delete'],
  vacancies: ['view', 'create', 'delete'],
  calendar: ['view', 'create'],
  rooms: ['view', 'create', 'delete'],
  'life-events': ['view', 'create', 'approve', 'reject'],
  discounts: ['view', 'create', 'delete'],
  'my-equipment': ['view', 'create'],
  copilot: ['view'],
  hub: ['view', 'create', 'delete'],
  'hr-inbox': ['view', 'approve', 'reject'],
  'hr-employees': ['view', 'create', 'edit', 'delete'],
  'hr-reminders': ['view', 'create', 'delete'],
  'hr-payroll': ['view', 'upload', 'edit'],
  projects: ['view', 'create', 'edit', 'delete'],
  reports: ['view', 'download'],
  'security-cameras': ['view', 'view_all'],
};

/* Module → qaysi WL_ROLES (rollar) shu bo'limni ko'rishi mumkin, degan
   bog'lanish (business/modules.html'da har bo'lim qatorida sozlanadi).
   Bir moduldan bir nechta rol belgilansa — ULARDAN ISTALGAN BITTASI (OR)
   yetarli, hammasi shart emas. (Avval WL_MODULE_ACTIONS'ga asoslangan
   permission-tanlash edi — foydalanuvchi so'roviga ko'ra rol-tanlashga
   almashtirildi, chunki "kim ko'radi" savoliga rol orqali javob berish
   ancha tabiiy va tushunarli.)

   MUHIM: bu hozircha FAQAT MA'LUMOT/KONFIGURATSIYA — sidebar-ko'rinishni
   HALI FILTRLAMAYDI. 2026-07-28'da qurilgan pozitsiya-asosidagi sidebar-
   cheklov 2026-08-08'da foydalanuvchi so'roviga ko'ra butunlay olib
   tashlangan edi ("hammaga hamma bo'lim ko'rinsin"); shu sababli bu yangi,
   boshqacha (rol-asosidagi) mexanizm ham aniq tasdiqlanmaguncha sidebar'ni
   real filtrlamaydi — faqat keyingi bosqich uchun ma'lumot tayyorlab qo'yadi.

   Standart: modul hali ro'yxatda yo'q (yoki bo'sh massiv) = hozircha
   HECH KIMGA ko'rinmaydi (xavfsiz standart, hali sozlanmagan holat uchun).
   _SEED+localStorage naqshi, boshqa kataloglar bilan bir xil. */
const WL_MODULE_ROLES_SEED = {};
let WL_MODULE_ROLES = WL_MODULE_ROLES_SEED;
try { const s = localStorage.getItem('wl_module_roles'); if (s) WL_MODULE_ROLES = JSON.parse(s); } catch (e) {}
function wlSaveModuleRoles() { localStorage.setItem('wl_module_roles', JSON.stringify(WL_MODULE_ROLES)); }
function wlModuleRolesOf(key) { return WL_MODULE_ROLES[key] || []; }
function wlSetModuleRoles(key, roleIds) {
  if (!roleIds || !roleIds.length) delete WL_MODULE_ROLES[key];
  else WL_MODULE_ROLES[key] = roleIds;
  wlSaveModuleRoles();
}

/* Positions (lavozimlar) — created/edited in business/roles.html. Each position
   can carry multiple roles; the main platform (hr-employees.html) will only
   ever assign a *position* to an employee, and the position's roles' merged
   permissions will apply automatically (real sync is a later sub-project —
   this is the data model + Owner-side CRUD for it).

   Positions used to also carry a `visibleModules` list that gated the
   sidebar per-position (wlHasNavPermission()/wlRenderShell()). Removed on
   2026-08-08 at the user's request — the sidebar shows every WL_NAV section
   to everyone again, like at the start of this mockup (only wlModuleStatus()'s
   global active/disabled/removed switch, business/modules.html, still applies).
   If per-role sidebar restriction is wanted again later, it'll need to be
   rebuilt.
   Persisted via the standard _SEED+localStorage pattern (wlSavePositions())
   so edits survive page navigation — this app has no SPA/backend, every
   page is a fresh load, so without this the demo would reset on every click. */
const WL_POSITIONS_SEED = [
  { id: 'pos-ceo', name: 'CEO', roleIds: [] },
  { id: 'pos-cto', name: 'CTO', roleIds: [] },
  { id: 'pos-eng-manager', name: 'Engineering Manager', roleIds: ['role-employee'] },
  { id: 'pos-resource-manager', name: 'Resource Manager', roleIds: ['role-rm'] },
  { id: 'pos-backend', name: 'Backend dasturchi', roleIds: ['role-employee'] },
  { id: 'pos-frontend', name: 'Frontend dasturchi', roleIds: ['role-employee'] },
  { id: 'pos-team-lead', name: 'Jamoa rahbari', roleIds: ['role-employee', 'role-rm'] },
  { id: 'pos-hr-manager', name: 'HR Manager', roleIds: ['role-hr'] },
  { id: 'pos-qa', name: 'QA Muhandis', roleIds: ['role-employee'] },
  { id: 'pos-devops', name: 'DevOps Muhandis', roleIds: ['role-employee'] },
  { id: 'pos-accountant', name: 'Bosh buxgalter', roleIds: ['role-accountant'] },
  { id: 'pos-admin', name: 'Administrator', roleIds: [] },
  { id: 'pos-facilities', name: "Xo'jalik ishlari mudiri", roleIds: [] },
];
let WL_POSITIONS = WL_POSITIONS_SEED;
try { const s = localStorage.getItem('wl_positions'); if (s) WL_POSITIONS = JSON.parse(s); } catch (e) {}
function wlSavePositions() { localStorage.setItem('wl_positions', JSON.stringify(WL_POSITIONS)); }

const WL_ROLES = [
  {
    id: 'role-employee', name: 'Oddiy hodim',
    desc: "Barcha xodimlar uchun bazaviy — o'zining shaxsiy bo'limlariga kirish, boshqaruv/HR panellariga kirmaydi.",
    permissions: {
      news: ['view', 'comment'], directory: ['view'], badges: ['view', 'send'], certificates: ['view'],
      levelup: ['view'], feedback: ['view'], onboarding: ['view'], vacancies: ['view', 'create'],
      calendar: ['view', 'create'], rooms: ['view', 'create', 'delete'], 'life-events': ['view', 'create'],
      discounts: ['view'], 'my-equipment': ['view', 'create'], copilot: ['view'], hub: ['view'],
    },
  },
  {
    id: 'role-rm', name: 'Resurs menejer',
    desc: "Oddiy hodim huquqlari + biriktirilgan jamoasini boshqarish, level-up va so'rovlarni tasdiqlash.",
    permissions: {
      news: ['view', 'comment'], directory: ['view'],
      badges: ['view', 'send'], certificates: ['view'], levelup: ['view', 'create', 'edit'],
      feedback: ['view', 'create'], onboarding: ['view'], vacancies: ['view', 'create'],
      calendar: ['view', 'create'], rooms: ['view', 'create', 'delete'],
      'life-events': ['view', 'create', 'approve', 'reject'], discounts: ['view'],
      'my-equipment': ['view', 'create'], copilot: ['view'], hub: ['view'],
    },
  },
  {
    id: 'role-hr', name: 'HR bo\'lim',
    desc: "To'liq HR panel huquqlari — xodimlar, jarayonlar, arizalar, eslatmalar.",
    permissions: {
      news: ['view', 'create', 'delete'], directory: ['view'],
      badges: ['view', 'send', 'delete'], certificates: ['view', 'create', 'delete'],
      vacancies: ['view', 'create', 'delete'],
      calendar: ['view', 'create'], rooms: ['view', 'create', 'delete'],
      'life-events': ['view', 'approve', 'reject'], discounts: ['view', 'create', 'delete'],
      'my-equipment': ['view', 'create'], copilot: ['view'], hub: ['view', 'create', 'delete'],
      'hr-inbox': ['view', 'approve', 'reject'], 'hr-employees': ['view', 'create', 'edit', 'delete'],
      'hr-scenarios': ['view', 'create', 'edit'],
      'hr-reminders': ['view', 'create', 'delete'],
    },
  },
  {
    id: 'role-accountant', name: 'Buxgalter',
    desc: "Oylik va davomat hisobotlari, umumiy hisobotlarni yuklab olish.",
    permissions: {
      news: ['view', 'comment'], directory: ['view'], badges: ['view', 'send'], certificates: ['view'],
      vacancies: ['view'],
      calendar: ['view', 'create'], rooms: ['view', 'create', 'delete'], 'life-events': ['view', 'create'],
      discounts: ['view'], 'my-equipment': ['view', 'create'], copilot: ['view'], hub: ['view'],
      'hr-payroll': ['view', 'upload', 'edit'],
      reports: ['view', 'download'],
    },
  },
  {
    id: 'role-cto', name: 'Texnik rahbariyat',
    desc: "Texnologiya bo'ylab umumiy ko'rinish — loyihalar, hisobotlar, Learn.",
    permissions: {
      news: ['view', 'comment'], directory: ['view'], badges: ['view', 'send'], certificates: ['view'],
      levelup: ['view'], feedback: ['view'], onboarding: ['view'], vacancies: ['view'],
      calendar: ['view', 'create'], rooms: ['view', 'create'], 'life-events': ['view'],
      discounts: ['view'], 'my-equipment': ['view'], copilot: ['view'], hub: ['view'],
      reports: ['view', 'download'], projects: ['view'], 'security-cameras': ['view'],
    },
  },
  {
    id: 'role-ceo', name: 'Rahbariyat',
    desc: "Kompaniya bo'ylab umumiy ko'rinish — hisobotlar, loyihalar, xavfsizlik.",
    permissions: {
      news: ['view', 'create', 'delete'], directory: ['view'], badges: ['view', 'send'], certificates: ['view'],
      levelup: ['view'], feedback: ['view'], onboarding: ['view'], vacancies: ['view'],
      calendar: ['view', 'create'], rooms: ['view', 'create'], 'life-events': ['view'],
      discounts: ['view'], 'my-equipment': ['view'], copilot: ['view'], hub: ['view'],
      reports: ['view', 'download'], projects: ['view'], 'security-cameras': ['view'],
    },
  },
  {
    id: 'role-admin', name: 'Administrator',
    desc: "Tizim/IT ma'muriyati — Compass Owner'ga to'liq kirish + asosiy platformada texnik nazorat.",
    permissions: {
      news: ['view'], directory: ['view'], badges: ['view'], certificates: ['view'],
      levelup: ['view'], feedback: ['view'], onboarding: ['view'], vacancies: ['view'],
      calendar: ['view'], rooms: ['view'], 'life-events': ['view'], discounts: ['view'],
      'my-equipment': ['view'], copilot: ['view'], hub: ['view'],
      reports: ['view'], projects: ['view'], 'security-cameras': ['view'],
    },
  },
  {
    id: 'role-facilities', name: "Xo'jalik ishlari",
    desc: "Ofis va jismoniy infratuzilma — xona, kamera va jihozlarni kuzatish.",
    permissions: {
      news: ['view'], directory: ['view'], badges: ['view'], certificates: ['view'],
      levelup: ['view'], feedback: ['view'], onboarding: ['view'], vacancies: ['view'],
      calendar: ['view', 'create'], rooms: ['view', 'create', 'delete'], 'life-events': ['view', 'create'],
      discounts: ['view'], 'my-equipment': ['view', 'create'], copilot: ['view'], hub: ['view'],
      'security-cameras': ['view'],
    },
  },
];

/* ============================================================
   Compass Owner — Building configuration (business/building.html)
   A company can have multiple buildings; each building has floors
   (name + level + amenities), each floor has rooms (capacity, status,
   operating hours, work days), cameras are flat per-building with
   floorId/roomId FKs (roomId null = common area). rooms.html and
   security-cameras.html both render directly from this — it's the
   single source of truth for the building/room/camera visual metaphor.
   ============================================================ */
const WL_FLOOR_AMENITIES = ['ablution', 'coffee', 'water', 'fridge'];

const WL_BUILDINGS_SEED = [
  {
    id: 'bld-1', name: 'Toshkent bosh ofisi', address: "Amir Temur ko'chasi, 1",
    floors: [
      { id: 'bfl-basement', name: 'California', level: 'Yer osti qavati', bathroomCount: 2, amenities: ['coffee'], rooms: [
        { id: 'brm-1', name: 'Golden Gate', cap: 8, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
        { id: 'brm-2', name: 'Hollywood', cap: 4, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
      { id: 'bfl-1', name: 'New York', level: '1-qavat', bathroomCount: 3, amenities: ['ablution', 'coffee', 'water'], rooms: [
        { id: 'brm-3', name: 'Manhattan', cap: 12, status: 'active', hoursStart: '08:00', hoursEnd: '20:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'] },
        { id: 'brm-4', name: 'Brooklyn', cap: 6, status: 'inactive', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
      { id: 'bfl-2', name: 'Tokyo', level: '2-qavat', bathroomCount: 2, amenities: ['water', 'fridge'], rooms: [
        { id: 'brm-5', name: 'Shibuya', cap: 4, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
        { id: 'brm-6', name: 'Ginza', cap: 10, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
      { id: 'bfl-3', name: 'Zurich', level: '3-qavat', bathroomCount: 2, amenities: ['coffee'], rooms: [
        { id: 'brm-7', name: 'Alps', cap: 8, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
      { id: 'bfl-4', name: 'Washington', level: '4-qavat', bathroomCount: 1, amenities: [], rooms: [
        { id: 'brm-8', name: 'Capitol', cap: 2, status: 'active', hoursStart: '09:00', hoursEnd: '19:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
    ],
    cameras: [
      { id: 'bcam-1', name: 'Kirish eshigi', floorId: 'bfl-basement', roomId: null, manufacturer: 'Hikvision', address: '192.168.1.10', status: 'online', lastMotion: '5 daqiqa oldin' },
      { id: 'bcam-2', name: 'Avtoturargoh', floorId: 'bfl-basement', roomId: null, manufacturer: 'Hikvision', address: '192.168.1.12', status: 'online', lastMotion: '22 daqiqa oldin' },
      { id: 'bcam-3', name: 'Resepshn', floorId: 'bfl-1', roomId: null, manufacturer: 'Dahua', address: '192.168.1.20', status: 'online', lastMotion: '2 daqiqa oldin' },
      { id: 'bcam-4', name: "Everest zali yo'lagi", floorId: 'bfl-1', roomId: null, manufacturer: 'Dahua', address: '192.168.1.21', status: 'online', lastMotion: '18 daqiqa oldin' },
      { id: 'bcam-5', name: 'Backend jamoa zali', floorId: 'bfl-2', roomId: null, manufacturer: 'Axis', address: '192.168.1.30', status: 'offline', lastMotion: '3 soat oldin' },
      { id: 'bcam-6', name: 'Konferens-zal', floorId: 'bfl-3', roomId: null, manufacturer: 'Axis', address: '192.168.1.40', status: 'online', lastMotion: '40 daqiqa oldin' },
      { id: 'bcam-7', name: 'Rahbariyat qavati', floorId: 'bfl-4', roomId: null, manufacturer: 'Uniview', address: '192.168.1.50', status: 'online', lastMotion: '1 daqiqa oldin' },
    ],
  },
  {
    id: 'bld-2', name: 'Samarqand filiali', address: "Registon ko'chasi, 12",
    floors: [
      { id: 'bfl-reg-1', name: 'Registon', level: '1-qavat', bathroomCount: 1, amenities: ['coffee'], rooms: [
        { id: 'brm-reg-1', name: 'Bibi-xonim', cap: 6, status: 'active', hoursStart: '09:00', hoursEnd: '18:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
        { id: 'brm-reg-2', name: 'Sherdor', cap: 4, status: 'active', hoursStart: '09:00', hoursEnd: '18:00', workDays: ['mon', 'tue', 'wed', 'thu', 'fri'] },
      ]},
    ],
    cameras: [
      { id: 'bcam-reg-1', name: 'Kirish eshigi', floorId: 'bfl-reg-1', roomId: null, manufacturer: 'Hikvision', address: '192.168.2.10', status: 'online', lastMotion: '10 daqiqa oldin' },
    ],
  },
];

/* WL_BUILDINGS is persisted to localStorage so changes made in
   business/building.html (Compass Owner) actually carry over to rooms.html
   and security-cameras.html (Compass) on navigation — unlike most other
   mock "add" data in this app, this one needs to survive a page load
   because it's meant to demonstrate a real Owner -> Compass config flow.
   Call wlSaveBuildings() after any mutation to WL_BUILDINGS. */
let WL_BUILDINGS = WL_BUILDINGS_SEED;
try {
  const savedBuildings = localStorage.getItem('wl_buildings');
  if (savedBuildings) WL_BUILDINGS = JSON.parse(savedBuildings);
} catch (e) {}
function wlSaveBuildings() {
  localStorage.setItem('wl_buildings', JSON.stringify(WL_BUILDINGS));
}

/* ============================================================
   Compass Owner — Organization structure (business/structure.html)
   Fully free tree: every node has its own free-text `type` label, no
   enforced schema of levels. A node with no children is a "leaf" —
   that's where employees will eventually be assigned (later sub-project).
   ============================================================ */
const WL_ORG_UNITS = [
  { id: 'org-1', name: 'Toshkent filiali', type: 'Filial', parentId: null },
  { id: 'org-2', name: 'IT departamenti', type: 'Departament', parentId: 'org-1' },
  { id: 'org-3', name: 'Backend bo\'limi', type: "Bo'lim", parentId: 'org-2' },
  { id: 'org-4', name: 'Backend jamoasi', type: 'Jamoa', parentId: 'org-3' },
  { id: 'org-5', name: 'Frontend bo\'limi', type: "Bo'lim", parentId: 'org-2' },
  { id: 'org-6', name: 'HR departamenti', type: 'Departament', parentId: 'org-1' },
  { id: 'org-7', name: 'Samarqand filiali', type: 'Filial', parentId: null },
];

/* ============================================================
   Surveys & Polls (hr-surveys.html builder, surveys.html hub)
   Independent from the WL_360 data (three-sixty.html) — general-purpose.
   4 ta aniq tur (2026-08-10 qayta ishlandi — avvalgi ikkilik rating/poll
   modeli o'rniga):
     - 'single'        Bitta javobli (Radio)      — question+options, 1 ta tanlov
     - 'multi'         Ko'p javobli (Checkbox)    — question+options, bir nechta tanlov
     - 'questionnaire' Savolnoma (Mixed)          — questions[]: har biri o'z
                        ichida kind:'single'|'multi'|'text' + options (agar tanlovli)
     - 'rating'        Baholash shkalasi          — criteria[], ratingStyle:
                        'stars' (1-5) yoki 'points' (1-10)
   Auditoriya (audience.mode): 'all' | 'orgUnit' | 'people' (aniq xodimlar,
   employeeIds) | 'teams' (bir nechta jamoa, groupIds — ko'plik, avvalgi
   yakka groupId o'rniga). 'people'/'teams' — MAJBURIY: wlSurveyIsMandatory.

   `status` (2026-08-10, davomi #24 qo'shildi) — ADMIN tomonidan boshqariladigan
   hayot-sikli, jadval (`schedule`)dan MUSTAQIL: 'draft' (hali ishga
   tushirilmagan — tahrirlash mumkin, xodimlarga UMUMAN ko'rinmaydi) ->
   'active' (wlSurveyStart bilan ishga tushirilgan — endi tahrirlab bo'lmaydi,
   `schedule`ga qarab xodimlarga ko'rinadi/faol) -> 'paused' (wlSurveyPause —
   vaqtincha to'xtatilgan, xodimlar ishtirok eta olmaydi, lekin qayta
   'active'ga qaytarish mumkin) -> 'stopped' (wlSurveyStop — BUTUNLAY
   to'xtatilgan, qaytarib bo'lmaydi). `svStatus()` (hr-surveys.html)
   ko'rsatiladigan "Holati" ustunida shu holatni SCHEDULE-holati bilan
   birlashtiradi: 'active' bo'lsa, ICHKI "Kutilmoqda/Faol/Tugagan" farqi
   ham qo'shiladi. */
const WL_SURVEYS_SEED = [
  {
    id: 'sv-1', name: "Ish muhiti so'rovi", type: 'rating',
    criteria: [
      { name: 'Tozalik', pal: 'pal-2' },
      { name: 'Qulaylik', pal: 'pal-3' },
      { name: 'Jamoaviy muhit', pal: 'pal-5' },
    ],
    ratingStyle: 'points',
    question: null, options: null, questions: null,
    audience: { mode: 'all', orgUnitId: null, employeeIds: null, groupIds: null },
    resultViewerIds: ['u-shahnoza', 'u-ceo'],
    schedule: { mode: 'monthly', startDate: null, endDate: null, day: 29, weekday: null },
    status: 'active', createdAt: '2026-06-20',
  },
  {
    id: 'sv-2', name: "Yangi yil kechasi qayerda o'tkazamiz?", type: 'single',
    criteria: null, ratingStyle: null,
    question: "Yangi yil kechasi qayerda o'tkazamiz?",
    options: [
      { id: 'op-1', text: 'Restoran' },
      { id: 'op-2', text: "Ofisning o'zida" },
      { id: 'op-3', text: 'Ochiq havoda' },
    ],
    questions: null,
    audience: { mode: 'all', orgUnitId: null, employeeIds: null, groupIds: null },
    resultViewerIds: ['u-aziz', 'u-shahnoza'],
    schedule: { mode: 'weekly', startDate: null, endDate: null, day: null, weekday: 5 },
    status: 'active', createdAt: '2026-07-01',
  },
  {
    id: 'sv-3', name: 'Backend jamoasi — sprint retro mavzulari', type: 'multi',
    criteria: null, ratingStyle: null,
    question: 'Keyingi retro uchun qaysi mavzularni muhokama qilamiz?',
    options: [
      { id: 'op-4', text: 'Code review jarayoni' },
      { id: 'op-5', text: 'Deploy chastotasi' },
      { id: 'op-6', text: 'Texnik qarz' },
    ],
    questions: null,
    audience: { mode: 'orgUnit', orgUnitId: 'org-4', employeeIds: null, groupIds: null },
    resultViewerIds: ['u-otabek'],
    schedule: { mode: 'once', startDate: '2026-07-15', endDate: '2026-08-25', day: null, weekday: null },
    status: 'active', createdAt: '2026-07-10',
  },
  /* Bir martalik VA muddati allaqachon o'tgan namuna — "Faol"/"Kutilmoqda"
     bilan bir qatorda "Tugagan" holatini ham haqiqiy ma'lumot bilan
     ko'rsatish uchun. Endi ADMIN tomonidan ham aniq 'stopped' qilingan —
     ikkala tugash-sababini (jadval TUGAGAN + admin TO'XTATGAN) birga
     namoyish etadi. */
  {
    id: 'sv-4', name: 'Onboarding tajribasi so\'rovi', type: 'rating',
    criteria: [
      { name: 'Moslashuv jarayoni', pal: 'pal-4' },
      { name: 'Mentor yordami', pal: 'pal-3' },
    ],
    ratingStyle: 'points',
    question: null, options: null, questions: null,
    audience: { mode: 'all', orgUnitId: null, employeeIds: null, groupIds: null },
    resultViewerIds: ['u-shahnoza'],
    schedule: { mode: 'once', startDate: '2026-05-01', endDate: '2026-05-15', day: null, weekday: null },
    status: 'stopped', createdAt: '2026-04-25',
  },
  /* Savolnoma (questionnaire) namunasi — har savol o'z turiga ega, VA
     auditoriya 'teams' (bir nechta jamoa) — shu jamoalar a'zolari uchun
     MAJBURIY (wlSurveyIsMandatory), javob bermaganlariga eslatma boradi
     (wlCheckSurveyReminders). team-2 (Payments squad: aziz, bekzod) +
     team-3 (Platform squad: madina) — atayin faqat aziz javob bergan,
     bekzod/madina javobsiz qoldirilgan — eslatma oqimini haqiqiy holatda
     sinash uchun. */
  {
    id: 'sv-5', name: "Jamoa ichidagi ish jarayoni so'rovnomasi", type: 'questionnaire',
    criteria: null, ratingStyle: null, question: null, options: null,
    questions: [
      { id: 'q-1', text: 'Jamoada ishlash tajribangizni qanday baholaysiz?', kind: 'single',
        options: [{ id: 'qo-1', text: 'Juda yaxshi' }, { id: 'qo-2', text: 'Yaxshi' }, { id: 'qo-3', text: "O'rtacha" }, { id: 'qo-4', text: 'Yomon' }] },
      { id: 'q-2', text: 'Qaysi jarayonlarni yaxshilash kerak deb hisoblaysiz?', kind: 'multi',
        options: [{ id: 'qo-5', text: 'Code review' }, { id: 'qo-6', text: 'Deploy' }, { id: 'qo-7', text: 'Kommunikatsiya' }, { id: 'qo-8', text: 'Rejalashtirish' }] },
      { id: 'q-3', text: "Qo'shimcha fikr-mulohazangiz bo'lsa yozing", kind: 'text', options: null },
    ],
    audience: { mode: 'teams', orgUnitId: null, employeeIds: null, groupIds: ['team-2', 'team-3'] },
    resultViewerIds: ['u-otabek', 'u-shahnoza'],
    schedule: { mode: 'once', startDate: '2026-08-01', endDate: '2026-08-31', day: null, weekday: null },
    status: 'active', createdAt: '2026-07-28',
  },
  /* Aniq xodimlar (people) auditoriyasi namunasi — TEAMS bilan bir qatorda
     ikkinchi majburiy audience.mode. Atayin standart demo login (u-aziz,
     WL_ME_ID default) auditoriyaga KIRITILMAGAN — aks holda ilovani birinchi
     ochganda darhol majburiy-so'rovnoma eslatmasi chiqib qolar edi (kutilgan
     xatti-harakat, lekin demo-login uchun bezovta qiluvchi/chalg'ituvchi
     bo'lardi). bekzod — ham sv-5, ham sv-6 bo'yicha javobsiz qoldirilgan —
     "eslatma" oqimini ikkala so'rovnoma bo'yicha ham izchil ko'rsatish uchun. */
  {
    id: 'sv-6', name: "Yangi ofis jihozlari bo'yicha fikr", type: 'single',
    criteria: null, ratingStyle: null,
    question: "Ofisga qanday jihoz qo'shishni xohlaysiz?",
    options: [
      { id: 'op-7', text: 'Osma stol' },
      { id: 'op-8', text: "Qo'shimcha monitor" },
      { id: 'op-9', text: 'Massaj kreslo' },
    ],
    questions: null,
    audience: { mode: 'people', orgUnitId: null, employeeIds: ['u-bekzod', 'u-madina'], groupIds: null },
    resultViewerIds: ['u-shahnoza'],
    schedule: { mode: 'once', startDate: '2026-08-01', endDate: '2026-08-31', day: null, weekday: null },
    status: 'active', createdAt: '2026-07-29',
  },
  /* Hayot-sikli holatlarini (draft/paused) haqiqiy ko'rinadigan ma'lumot
     bilan namoyish etish uchun ikkita qo'shimcha namuna. */
  {
    id: 'sv-7', name: "Ofis makonini qayta jihozlash bo'yicha g'oyalar", type: 'single',
    criteria: null, ratingStyle: null,
    question: "Ofisning qaysi qismini birinchi navbatda yangilash kerak?",
    options: [
      { id: 'op-10', text: 'Dam olish xonasi' },
      { id: 'op-11', text: 'Ish stollari' },
      { id: 'op-12', text: 'Konferens-zal' },
    ],
    questions: null,
    audience: { mode: 'all', orgUnitId: null, employeeIds: null, groupIds: null },
    resultViewerIds: ['u-shahnoza'],
    schedule: { mode: 'once', startDate: '2026-08-15', endDate: '2026-08-31', day: null, weekday: null },
    status: 'draft', createdAt: '2026-08-09',
  },
  {
    id: 'sv-8', name: 'Masofadan ishlash siyosati bo\'yicha fikr', type: 'multi',
    criteria: null, ratingStyle: null,
    question: "Masofadan ishlashning qaysi shakli qulay?",
    options: [
      { id: 'op-13', text: "To'liq masofadan" },
      { id: 'op-14', text: 'Aralash (hybrid)' },
      { id: 'op-15', text: "To'liq ofisdan" },
    ],
    questions: null,
    audience: { mode: 'all', orgUnitId: null, employeeIds: null, groupIds: null },
    resultViewerIds: ['u-shahnoza', 'u-ceo'],
    schedule: { mode: 'once', startDate: '2026-08-05', endDate: '2026-08-20', day: null, weekday: null },
    status: 'paused', createdAt: '2026-08-04',
  },
];

let WL_SURVEYS = WL_SURVEYS_SEED;
try { const s = localStorage.getItem('wl_surveys'); if (s) WL_SURVEYS = JSON.parse(s); } catch (e) {}
function wlSaveSurveys() { localStorage.setItem('wl_surveys', JSON.stringify(WL_SURVEYS)); }

/* Javob shakli turga qarab: single/multi -> optionIds, rating -> scores
   (criteria bilan bir xil tartibda), questionnaire -> answers (har savol
   uchun {questionId, optionIds|null, text|null}). */
const WL_SURVEY_RESPONSES_SEED = [
  { id: 'sr-1', surveyId: 'sv-1', empId: 'u-otabek', submittedAt: '2026-06-29', scores: [8, 7, 9], optionIds: null, answers: null },
  { id: 'sr-2', surveyId: 'sv-1', empId: 'u-bekzod', submittedAt: '2026-06-29', scores: [6, 8, 7], optionIds: null, answers: null },
  { id: 'sr-3', surveyId: 'sv-2', empId: 'u-nigora', submittedAt: '2026-07-10', scores: null, optionIds: ['op-1'], answers: null },
  { id: 'sr-4', surveyId: 'sv-2', empId: 'u-bekzod', submittedAt: '2026-07-10', scores: null, optionIds: ['op-2'], answers: null },
  { id: 'sr-5', surveyId: 'sv-5', empId: 'u-aziz', submittedAt: '2026-08-05', scores: null, optionIds: null, answers: [
    { questionId: 'q-1', optionIds: ['qo-2'], text: null },
    { questionId: 'q-2', optionIds: ['qo-5', 'qo-7'], text: null },
    { questionId: 'q-3', optionIds: null, text: "Umuman yaxshi, lekin kommunikatsiya sustroq." },
  ] },
  { id: 'sr-6', surveyId: 'sv-6', empId: 'u-madina', submittedAt: '2026-08-06', scores: null, optionIds: ['op-8'], answers: null },
];

let WL_SURVEY_RESPONSES = WL_SURVEY_RESPONSES_SEED;
try { const s = localStorage.getItem('wl_survey_responses'); if (s) WL_SURVEY_RESPONSES = JSON.parse(s); } catch (e) {}
function wlSaveSurveyResponses() { localStorage.setItem('wl_survey_responses', JSON.stringify(WL_SURVEY_RESPONSES)); }

/* ============================================================
   G'oyalar (ideas.html) — Surveys'dan mustaqil: jadval yo'q, har xodim
   istalgan vaqt g'oya kiritadi.

   2026-08-10 (davomi #24) kengaytirildi: `image` (ixtiyoriy, data-URI —
   news.html'dagi post-rasm bilan bir xil naqsh), `audience` (Survey bilan
   bir xil shakl, lekin soddalashtirilgan — orgUnit/mandatory tushunchasi
   yo'q: {mode:'all'|'people'|'teams', employeeIds, groupIds} — mode='all'
   BO'LMASA FAQAT tanlangan odamlar/jamoalar a'zolari g'oyani ko'radi va
   reaksiya/izoh qoldira oladi, wlIdeaVisibleFor orqali tekshiriladi),
   `reactions` ([{empId, emoji}] — 2026-08-10 davomi #25'da ko'p-tanlovli
   qilindi) va `comments` ([{id, empId, text, at}]).

   2026-08-10 (davomi #26): eski "ovoz berish" (`votes`, yuqoriga strelka)
   BUTUNLAY olib tashlandi — foydalanuvchi uning vazifasini tushunmadi va
   kerak emasligini aytdi ("1,2,3 deb belgilayotgan cardcha nimani
   bildiradi... olib tashla"). Status-tizimi ham soddalashtirildi: avval
   HAR QANDAY xodim erkin 4 ta holat (new/reviewing/accepted/declined)
   orasida tanlay olardigan `<select>` edi — endi FAQAT `wlCanManageIdeas`
   ruxsatiga ega xodim ikkita aniq harakatdan birini qila oladi: qabul
   qilish yoki rad etish ("statuslash shart emas... yo qabul qilinadi yoki
   rad etadi" — "reviewing" oraliq-holati olib tashlandi, `status` endi
   FAQAT 'new' (standart, hali qaror qilinmagan) | 'accepted' | 'declined'). */
const WL_IDEA_REACTIONS = ['👍', '👎', '🤝', '🔥', '😂', '😢'];

const WL_IDEAS_SEED = [
  { id: 'idea-2', title: "Jamoaviy kutubxona (kitob almashish)", desc: "Xodimlar o'qib bo'lgan kitoblarini boshqalar bilan almashishi mumkin bo'lgan kichik javon.", authorEmpId: 'u-nigora', createdAt: '2026-07-05', status: 'accepted',
    image: null, audience: { mode: 'all', employeeIds: null, groupIds: null },
    reactions: [{ empId: 'u-madina', emoji: '🤝' }],
    comments: [] },
  { id: 'idea-3', title: "Har juma \"demo kuni\"", desc: "Har jamoa hafta oxirida nima ustida ishlaganini 10 daqiqada boshqalarga ko'rsatadi.", authorEmpId: 'u-aziz', createdAt: '2026-07-15', status: 'new',
    image: null, audience: { mode: 'teams', employeeIds: null, groupIds: ['team-1', 'team-4'] },
    reactions: [{ empId: 'u-otabek', emoji: '👍' }, { empId: 'u-bekzod', emoji: '😂' }],
    comments: [{ id: 'ic-3', empId: 'u-bekzod', text: "Faqat juma kuni band bo'lmasak bo'ldi :)", at: '2026-07-16' }] },
];
let WL_IDEAS = WL_IDEAS_SEED;
try { const s = localStorage.getItem('wl_ideas'); if (s) WL_IDEAS = JSON.parse(s); } catch (e) {}
function wlSaveIdeas() { localStorage.setItem('wl_ideas', JSON.stringify(WL_IDEAS)); }

function wlAddIdea(title, desc, image, audience) {
  WL_IDEAS.unshift({
    id: 'idea-' + Date.now(), title, desc, authorEmpId: WL_ME_ID, createdAt: new Date().toISOString().slice(0, 10),
    status: 'new', image: image || null, audience: audience || { mode: 'all', employeeIds: null, groupIds: null },
    reactions: [], comments: [],
  });
  wlSaveIdeas();
}
/* Qabul qilish/rad etish — survey/vakansiya boshqaruvi bilan BIR XIL
   rol-ro'yxat (loyihada allaqachon o'rnatilgan naqsh, yangisi
   o'ylab topilmadi). UI (ideas.html) tugmalarni shu ruxsatga ega
   bo'lmaganlarga umuman ko'rsatmaydi, lekin funksiyaning o'zi ham
   qat'iy tekshiradi — faqat UI-darajasida yashirish yetarli emas. */
function wlCanManageIdeas(empId) {
  const emp = wlEmployee(empId);
  return !!(emp && ['role-admin', 'role-hr', 'role-ceo', 'role-cto'].includes(emp.roleId));
}
function wlSetIdeaStatus(ideaId, status, empId) {
  if (!wlCanManageIdeas(empId || WL_ME_ID)) return;
  const idea = WL_IDEAS.find(i => i.id === ideaId);
  if (idea) { idea.status = status; wlSaveIdeas(); }
}

/* audience.mode !=='all' bo'lsa FAQAT tanlangan odamlar/jamoa a'zolari
   ko'radi (survey'dagi wlSurveyAudienceIds bilan bir xil mantiq, lekin
   orgUnit/majburiylik tushunchasisiz — g'oyalar hech qachon "majburiy"
   emas). */
function wlIdeaVisibleFor(idea, empId) {
  const a = idea.audience;
  if (!a || a.mode === 'all') return true;
  if (a.mode === 'people') return (a.employeeIds || []).includes(empId);
  if (a.mode === 'teams') return (a.groupIds || []).some(gid => wlTeamMemberIds(gid).includes(empId));
  return true;
}
/* 2026-08-10 (davomi #25): "bitta odam — bitta reaksiya, almashadi" modeli
   "bitta odam — bir nechta reaksiya, mustaqil yoqilib/o'chiriladi" ga
   o'zgartirildi (foydalanuvchi aniq so'radi: "reaksiyalar chiqadi va
   birini yoki bir nechtasini tanlaydi"). */
function wlMyIdeaReactions(idea) {
  return (idea.reactions || []).filter(r => r.empId === WL_ME_ID).map(r => r.emoji);
}
function wlToggleIdeaReaction(ideaId, emoji) {
  const idea = WL_IDEAS.find(i => i.id === ideaId);
  if (!idea) return;
  if (!idea.reactions) idea.reactions = [];
  const i = idea.reactions.findIndex(r => r.empId === WL_ME_ID && r.emoji === emoji);
  if (i > -1) idea.reactions.splice(i, 1);
  else idea.reactions.push({ empId: WL_ME_ID, emoji });
  wlSaveIdeas();
}
function wlIdeaReactionCounts(idea) {
  const counts = {};
  (idea.reactions || []).forEach(r => { counts[r.emoji] = (counts[r.emoji] || 0) + 1; });
  return counts;
}
function wlAddIdeaComment(ideaId, text) {
  const idea = WL_IDEAS.find(i => i.id === ideaId);
  if (!idea || !text.trim()) return;
  if (!idea.comments) idea.comments = [];
  idea.comments.push({ id: 'ic-' + Date.now() + Math.random().toString(36).slice(2, 6), empId: WL_ME_ID, text: text.trim(), at: wlDateStr(new Date()) });
  wlSaveIdeas();
}

/* ============================================================
   Individual Rivojlanish Reja(lar)i / IRR (index.html "Rivojlanish"
   tabi) — har xodim uchun ko'nikma rivojlantirish maqsadlari.
   Faqat demo xodim (wlIsDemoMe) uchun boy ma'lumot bilan seed
   qilingan — boshqalarda halol bo'sh holat (index.html'dagi
   Career/Skills bilan bir xil konvensiya).
   ============================================================ */
const WL_IRR_SEED = {
  'u-aziz': [
    { id: 'irr-1', skill: 'System Design', currentLevel: 5, targetLevel: 8, deadline: '2026-12-31', method: "Learn'dagi .NET guruhi darslari + Otabek bilan mentorlik", status: 'in_progress' },
    { id: 'irr-2', skill: 'Ingliz tili (texnik)', currentLevel: 6, targetLevel: 9, deadline: '2027-03-31', method: "Har hafta 2 soat mustaqil o'qish + IELTS kursi", status: 'planned' },
    { id: 'irr-3', skill: '.NET / C#', currentLevel: 6, targetLevel: 7, deadline: '2026-06-01', method: ".NET 8 Advanced Backend sertifikati", status: 'done' },
  ],
};
let WL_IRR = WL_IRR_SEED;
try { const s = localStorage.getItem('wl_irr'); if (s) WL_IRR = JSON.parse(s); } catch (e) {}
function wlSaveIrr() { localStorage.setItem('wl_irr', JSON.stringify(WL_IRR)); }
function wlIrrOf(empId) { return WL_IRR[empId] || []; }
function wlAddIrrGoal(empId, goal) {
  if (!WL_IRR[empId]) WL_IRR[empId] = [];
  WL_IRR[empId].unshift({ id: 'irr-' + Date.now(), status: 'planned', ...goal });
  wlSaveIrr();
}
function wlSetIrrStatus(empId, goalId, status) {
  const goal = (WL_IRR[empId] || []).find(g => g.id === goalId);
  if (goal) { goal.status = status; wlSaveIrr(); }
}

/* So'rovnomaning "tugash vaqti" — takrorlanish jadvalidan (once/monthly/
   weekly, yuqorida) mustaqil, alohida tushuncha: qachon umuman javob
   qabul qilinmay qo'yadi. Aniq sana+soat YOKI "yaratilgandan N kundan
   keyin" bo'lishi mumkin — business/surveys.html'da tanlanadi. */
function wlSurveyExpiresAt(survey) {
  const ex = survey.expiry;
  if (!ex || ex.mode === 'none') return null;
  if (ex.mode === 'exact') return ex.exactAt ? new Date(ex.exactAt) : null;
  if (ex.mode === 'relative' && ex.relativeDays) {
    const base = survey.createdAt ? new Date(survey.createdAt) : new Date();
    return new Date(base.getTime() + ex.relativeDays * 86400000);
  }
  return null;
}

/* Admin hayot-sikli (`status`) — jadval qanday bo'lishidan qat'iy nazar,
   'active' bo'lmasa so'rovnoma xodimlarga UMUMAN ko'rinmaydi/ishtirok
   etib bo'lmaydi ('draft' hali boshlanmagan, 'paused' vaqtincha to'xtatilgan,
   'stopped' butunlay tugatilgan). */
function wlIsSurveyActive(survey, date) {
  if (survey.status && survey.status !== 'active') return false;
  date = date || new Date();
  const expiresAt = wlSurveyExpiresAt(survey);
  if (expiresAt && date > expiresAt) return false;
  const s = survey.schedule;
  if (s.mode === 'once') {
    const ymd = wlDateStr(date);
    return (!s.startDate || ymd >= s.startDate) && (!s.endDate || ymd <= s.endDate);
  }
  if (s.mode === 'monthly') return date.getDate() === s.day;
  if (s.mode === 'weekly') return date.getDay() === s.weekday;
  return false;
}

function wlOrgUnitDescendantIds(unitId) {
  const ids = [unitId];
  WL_ORG_UNITS.filter(u => u.parentId === unitId).forEach(u => ids.push(...wlOrgUnitDescendantIds(u.id)));
  return ids;
}

function wlSurveyAudienceIds(survey) {
  const a = survey.audience;
  if (a.mode === 'all') return WL_EMPLOYEES.map(e => e.id);
  if (a.mode === 'people') return (a.employeeIds || []).slice();
  if (a.mode === 'teams') {
    const ids = new Set();
    (a.groupIds || []).forEach(gid => wlTeamMemberIds(gid).forEach(id => ids.add(id)));
    return [...ids];
  }
  const unitIds = wlOrgUnitDescendantIds(a.orgUnitId);
  return WL_EMPLOYEES.filter(e => unitIds.includes(e.orgUnitId)).map(e => e.id);
}

/* Auditoriya aniq odamlar YOKI Teams orqali tanlangan bo'lsa — ular uchun
   so'rovnoma MAJBURIY ("agar Teams dan bir nechta jamoa tanlansa ulardagi
   odamlar uchun survey active bo'ladi ... ishtirok etishlari majburiy
   bo'ladi"). 'all'/'orgUnit' — ochiq, ixtiyoriy auditoriya, majburiy emas. */
function wlSurveyIsMandatory(survey) { return survey.audience.mode === 'teams' || survey.audience.mode === 'people'; }

/* So'rovnoma hayot-sikli — "yaralgandan birdan ishga tushib ketmaydi, start
   qilingunga qadar tahrirlanishi mumkin, start qilinganda ishga tushadi,
   pauza qilinsa vaqtincha, to'xtatilsa butunlay to'xtaydi": faqat 'draft'
   ichida tahrirlash mumkin (hr-surveys.html shuni tekshiradi), qolgan
   o'tishlar shu funksiyalar orqali amalga oshadi. */
function wlSurveyStart(id) {
  const sv = WL_SURVEYS.find(s => s.id === id);
  if (sv && sv.status === 'draft') { sv.status = 'active'; wlSaveSurveys(); }
}
function wlSurveyPause(id) {
  const sv = WL_SURVEYS.find(s => s.id === id);
  if (sv && sv.status === 'active') { sv.status = 'paused'; wlSaveSurveys(); }
}
function wlSurveyResume(id) {
  const sv = WL_SURVEYS.find(s => s.id === id);
  if (sv && sv.status === 'paused') { sv.status = 'active'; wlSaveSurveys(); }
}
function wlSurveyStop(id) {
  const sv = WL_SURVEYS.find(s => s.id === id);
  if (sv && (sv.status === 'active' || sv.status === 'paused')) { sv.status = 'stopped'; wlSaveSurveys(); }
}
/* O'chirish (delete) — hayot-sikli o'tishlaridan farqli, ORTGA QAYTARIB
   bo'lmaydigan, MA'LUMOTNI YO'QOTADIGAN harakat, shu sabab HR/rahbariyat
   bilan bir xil rol-ro'yxatga cheklangan (wlEmployeeCanSeeAll360 bilan bir
   xil naqsh — loyihada allaqachon o'rnatilgan "kim boshqaruvchi" ro'yxati). */
function wlCanManageSurveys(empId) {
  const emp = wlEmployee(empId);
  return !!(emp && ['role-admin', 'role-hr', 'role-ceo', 'role-cto'].includes(emp.roleId));
}

function wlCanSeeAllResults(survey, empId) { return survey.resultViewerIds.includes(empId); }
function wlResponsesFor(surveyId) { return WL_SURVEY_RESPONSES.filter(r => r.surveyId === surveyId); }
function wlMyResponse(surveyId, empId) { return WL_SURVEY_RESPONSES.find(r => r.surveyId === surveyId && r.empId === empId); }
function wlSubmitResponse(surveyId, empId, data) {
  const payload = { scores: data.scores || null, optionIds: data.optionIds || null, answers: data.answers || null };
  const existing = wlMyResponse(surveyId, empId);
  if (existing) {
    Object.assign(existing, payload, { submittedAt: new Date().toISOString().slice(0, 10) });
  } else {
    WL_SURVEY_RESPONSES.push({
      id: 'sr-' + Date.now() + Math.random().toString(36).slice(2, 6), surveyId, empId,
      submittedAt: new Date().toISOString().slice(0, 10), ...payload,
    });
  }
  wlSaveSurveyResponses();
}

/* ============================================================
   Compass Owner — Teams / Guruhlar (business/teams.html)
   Fully independent from WL_ORG_UNITS — an employee's formal place in the
   org structure (branch/department) is separate from which work team(s)
   they belong to. A team can have sub-teams (its own tree, still
   supported), but is just as often used FLAT as a simple named group
   (e.g. "HR lar", "Team Leadlar") — that flat usage is now the primary
   one: groups double as **audience targeting** for so'rovnomalar
   (business/surveys.html can address a survey to one group's members only).
   `description` — free text the creator writes (what this group is for).
   Membership is a many-to-many join (WL_TEAM_MEMBERS); `roleInTeam` is no
   longer hand-typed when adding a member — it's the employee's real job
   title, filled in automatically. Both persisted (_SEED+localStorage) —
   previously in-memory only, which didn't survive navigation; now that
   groups are used for real survey targeting across pages, they must. */
const WL_TEAMS_SEED = [
  { id: 'team-1', name: 'Backend jamoasi', description: "Backend yo'nalishidagi barcha xodimlar.", parentId: null, leadId: 'u-otabek' },
  { id: 'team-2', name: 'Payments squad', description: "To'lov tizimlari bo'yicha ishlaydigan kichik jamoa.", parentId: 'team-1', leadId: 'u-aziz' },
  { id: 'team-3', name: 'Platform squad', description: "Infratuzilma va platforma ustida ishlaydigan jamoa.", parentId: 'team-1', leadId: 'u-madina' },
  { id: 'team-4', name: 'Frontend jamoasi', description: "Frontend yo'nalishidagi barcha xodimlar.", parentId: null, leadId: 'u-nigora' },
  { id: 'team-5', name: 'Team Leadlar', description: "Barcha jamoa rahbarlari — masalan faqat ularga tegishli so'rovnoma yuborish uchun.", parentId: null, leadId: null },
  { id: 'team-6', name: 'HR lar', description: "HR bo'limi xodimlari.", parentId: null, leadId: null },
];
let WL_TEAMS = WL_TEAMS_SEED;
try { const s = localStorage.getItem('wl_teams'); if (s) WL_TEAMS = JSON.parse(s); } catch (e) {}
function wlSaveTeams() { localStorage.setItem('wl_teams', JSON.stringify(WL_TEAMS)); }

const WL_TEAM_MEMBERS_SEED = [
  { id: 'tm-1', teamId: 'team-2', employeeId: 'u-aziz', roleInTeam: 'Team Lead' },
  { id: 'tm-2', teamId: 'team-2', employeeId: 'u-bekzod', roleInTeam: 'QA muhandis' },
  { id: 'tm-3', teamId: 'team-3', employeeId: 'u-madina', roleInTeam: 'DevOps muhandis' },
  { id: 'tm-4', teamId: 'team-4', employeeId: 'u-nigora', roleInTeam: 'Frontend dasturchi' },
  { id: 'tm-5', teamId: 'team-5', employeeId: 'u-otabek', roleInTeam: 'Team Lead' },
  { id: 'tm-6', teamId: 'team-6', employeeId: 'u-shahnoza', roleInTeam: 'HR Manager' },
];
let WL_TEAM_MEMBERS = WL_TEAM_MEMBERS_SEED;
try { const s = localStorage.getItem('wl_team_members'); if (s) WL_TEAM_MEMBERS = JSON.parse(s); } catch (e) {}
function wlSaveTeamMembers() { localStorage.setItem('wl_team_members', JSON.stringify(WL_TEAM_MEMBERS)); }
function wlTeamMemberIds(teamId) { return WL_TEAM_MEMBERS.filter(m => m.teamId === teamId).map(m => m.employeeId); }

/* ============================================================
   Tasks (Kanban) — 2026-08-11. Jira-uslubidagi, loyiha-asosli vazifa
   taxtasi. Mavjud `WL_PROJECTS` (rahbariyat-darajasidagi portfel,
   projects.html) bilan ATAYLAB bog'lanmagan — bu butunlay mustaqil,
   engil tizim (foydalanuvchi aniq tasdiqladi, brainstorming orqali).
   To'liq dizayn: docs/superpowers/specs/2026-08-11-tasks-kanban-design.md.

   Loyiha/vazifa yaratish va biriktirish CHEKLOVSIZ — istalgan xodim
   istalgan loyihani ochadi, istalgan xodimga vazifa beradi (a'zolik
   tushunchasi yo'q).

   `columns[].isDone` — nega kerak: ustunlar erkin qayta nomlanadigan/
   o'chiriladigan bo'lgani uchun, progress-hisoblash va "menga
   biriktirilgan tugallanmagan vazifalar" (dashboard-karta) mantig'i
   qattiq kodlangan `columnId === 'done'` tekshiruviga tayanolmaydi —
   buning o'rniga har ustun o'zining `isDone` bayrog'iga ega. */
const WL_TASK_PROJECTS_SEED = [
  {
    id: 'tp-1', name: 'IHMA', description: "Kompaniya veb-saytining yangi dizaynga o'tishi.",
    ownerId: 'u-nigora', createdAt: '2026-07-20',
    columns: [
      { id: 'backlog', name: 'Backlog', color: 'slate', isDone: false },
      { id: 'todo', name: 'To Do', color: 'blue', isDone: false },
      { id: 'inprogress', name: 'In Progress', color: 'amber', isDone: false },
      { id: 'testing', name: 'Testing', color: 'primary', isDone: false },
      { id: 'done', name: 'Done', color: 'green', isDone: true },
    ],
  },
  {
    id: 'tp-2', name: 'Cash Retail', description: "iOS/Android uchun birinchi bosqich ilovasi.",
    ownerId: 'u-otabek', createdAt: '2026-07-25',
    columns: [
      { id: 'backlog', name: 'Backlog', color: 'slate', isDone: false },
      { id: 'todo', name: 'To Do', color: 'blue', isDone: false },
      { id: 'inprogress', name: 'In Progress', color: 'amber', isDone: false },
      { id: 'testing', name: 'Testing', color: 'primary', isDone: false },
      { id: 'done', name: 'Done', color: 'green', isDone: true },
    ],
  },
];
let WL_TASK_PROJECTS = WL_TASK_PROJECTS_SEED;
try { const s = localStorage.getItem('wl_task_projects'); if (s) WL_TASK_PROJECTS = JSON.parse(s); } catch (e) {}
function wlSaveTaskProjects() { localStorage.setItem('wl_task_projects', JSON.stringify(WL_TASK_PROJECTS)); }
function wlTaskProject(id) { return WL_TASK_PROJECTS.find(p => p.id === id); }

const WL_TASKS_SEED = [
  { id: 'tk-1', projectId: 'tp-1', columnId: 'todo', order: 0, title: 'Bosh sahifa dizaynini tasdiqlash', description: "Figma'dagi yangi bosh sahifa maketini jamoa bilan ko'rib chiqish.", assigneeId: 'u-nigora', priority: 'high', dueDate: '2026-08-15', createdBy: 'u-otabek', createdAt: '2026-07-21', source: 'jira', direction: 'design', parentTaskId: null, comments: [
    { id: 'tkc-1', authorId: 'u-otabek', text: "Figma havolasini kommentga qo'shdim, iltimos ko'rib chiqing.", createdAt: '2026-07-22' },
  ] },
  { id: 'tk-2', projectId: 'tp-1', columnId: 'inprogress', order: 0, title: 'Navigatsiya komponentini kodlash', description: '', assigneeId: 'u-aziz', priority: 'medium', dueDate: '2026-08-18', createdBy: 'u-nigora', createdAt: '2026-07-22', source: 'jira', direction: 'frontend', parentTaskId: 'tk-1', comments: [] },
  { id: 'tk-3', projectId: 'tp-1', columnId: 'backlog', order: 0, title: "SEO-optimallashtirish", description: '', assigneeId: null, priority: 'low', dueDate: null, createdBy: 'u-otabek', createdAt: '2026-07-20', source: 'compass', direction: 'frontend', parentTaskId: null, comments: [] },
  { id: 'tk-4', projectId: 'tp-1', columnId: 'testing', order: 0, title: 'Mobil ko\'rinishni sinash', description: '', assigneeId: 'u-bekzod', priority: 'urgent', dueDate: '2026-08-10', createdBy: 'u-nigora', createdAt: '2026-07-23', source: 'jira', direction: 'qa', parentTaskId: null, comments: [] },
  { id: 'tk-5', projectId: 'tp-1', columnId: 'done', order: 0, title: 'Loyiha rejasini tuzish', description: '', assigneeId: 'u-otabek', priority: 'medium', dueDate: '2026-07-24', createdBy: 'u-otabek', createdAt: '2026-07-20', source: 'compass', direction: 'other', parentTaskId: null, comments: [] },
  { id: 'tk-6', projectId: 'tp-2', columnId: 'todo', order: 0, title: "Login oqimini loyihalash", description: '', assigneeId: 'u-madina', priority: 'high', dueDate: '2026-08-20', createdBy: 'u-otabek', createdAt: '2026-07-26', source: 'compass', direction: 'design', parentTaskId: null, comments: [] },
  { id: 'tk-7', projectId: 'tp-2', columnId: 'backlog', order: 0, title: 'Push-bildirishnoma integratsiyasi', description: '', assigneeId: null, priority: 'low', dueDate: null, createdBy: 'u-otabek', createdAt: '2026-07-25', source: 'jira', direction: 'backend', parentTaskId: null, comments: [] },
  { id: 'tk-8', projectId: 'tp-2', columnId: 'inprogress', order: 0, title: 'API endpoint-larini ulash', description: '', assigneeId: 'u-aziz', priority: 'medium', dueDate: '2026-08-22', createdBy: 'u-madina', createdAt: '2026-07-27', source: 'compass', direction: 'backend', parentTaskId: 'tk-6', comments: [] },
];
let WL_TASKS = WL_TASKS_SEED;
try { const s = localStorage.getItem('wl_tasks'); if (s) WL_TASKS = JSON.parse(s); } catch (e) {}
function wlSaveTasks() { localStorage.setItem('wl_tasks', JSON.stringify(WL_TASKS)); }

function wlTasksForProject(projectId) { return WL_TASKS.filter(t => t.projectId === projectId); }

function wlTaskProjectProgress(project) {
  const tasks = wlTasksForProject(project.id);
  const total = tasks.length;
  if (!total) return { done: 0, total: 0, pct: 0 };
  const doneColumnIds = project.columns.filter(c => c.isDone).map(c => c.id);
  const done = tasks.filter(t => doneColumnIds.includes(t.columnId)).length;
  return { done, total, pct: Math.round(done / total * 100) };
}

function wlCreateTaskProject(name, description, ownerId) {
  const project = {
    id: 'tp-' + Date.now(), name, description: description || '', ownerId,
    createdAt: wlDateStr(new Date()),
    columns: [
      { id: 'backlog', name: 'Backlog', color: 'slate', isDone: false },
      { id: 'todo', name: 'To Do', color: 'blue', isDone: false },
      { id: 'inprogress', name: 'In Progress', color: 'amber', isDone: false },
      { id: 'testing', name: 'Testing', color: 'primary', isDone: false },
      { id: 'done', name: 'Done', color: 'green', isDone: true },
    ],
  };
  WL_TASK_PROJECTS.push(project);
  wlSaveTaskProjects();
  return project;
}

function wlCreateTask(projectId, columnId, title, opts) {
  opts = opts || {};
  const siblings = WL_TASKS.filter(t => t.projectId === projectId && t.columnId === columnId);
  const task = {
    id: 'tk-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    projectId, columnId, order: siblings.length ? Math.max(...siblings.map(s => s.order)) + 1 : 0,
    title, description: opts.description || '',
    assigneeId: opts.assigneeId || null,
    priority: opts.priority || 'medium',
    dueDate: opts.dueDate || null,
    direction: opts.direction || 'other',
    parentTaskId: opts.parentTaskId || null,
    createdBy: WL_ME_ID, createdAt: wlDateStr(new Date()), source: 'compass',
    comments: [],
  };
  WL_TASKS.push(task);
  wlSaveTasks();
  return task;
}
function wlSubtasksOf(taskId) { return WL_TASKS.filter(t => t.parentTaskId === taskId); }
/* Ota-vazifa sifatida tanlashda halqa (A -> B -> A) hosil bo'lishining oldini
   olish uchun — `candidateParentId` `taskId`ning avlodi (bevosita yoki
   bilvosita sub-vazifasi) emasligini tekshiradi. */
function wlIsDescendantOf(candidateParentId, taskId) {
  let current = WL_TASKS.find(t => t.id === candidateParentId);
  const seen = new Set();
  while (current && current.parentTaskId) {
    if (seen.has(current.id)) return false;
    seen.add(current.id);
    if (current.parentTaskId === taskId) return true;
    current = WL_TASKS.find(t => t.id === current.parentTaskId);
  }
  return false;
}

/* Ustunlar orasida VA bitta ustun ichida tartib bo'yicha ko'chirish —
   business/settings.html'ning Ssenariy-qadamlari drag-and-drop naqshi
   bilan bir xil g'oya (kutubxonadan tortish + ichki qayta tartiblash),
   bu yerda N ustunga umumlashtirilgan. `targetIndex` — task olib
   tashlangandan KEYINGI, maqsad ustunidagi joriy tartib bo'yicha
   ro'yxatdagi joy (0-asosli). */
function wlMoveTask(taskId, targetColumnId, targetIndex) {
  const task = WL_TASKS.find(t => t.id === taskId);
  if (!task) return;
  const sourceColumnId = task.columnId;
  task.columnId = targetColumnId;
  const siblings = WL_TASKS
    .filter(t => t.projectId === task.projectId && t.columnId === targetColumnId && t.id !== taskId)
    .sort((a, b) => a.order - b.order);
  const clamped = Math.max(0, Math.min(targetIndex, siblings.length));
  siblings.splice(clamped, 0, task);
  siblings.forEach((t, i) => { t.order = i; });
  if (sourceColumnId !== targetColumnId) {
    const remaining = WL_TASKS
      .filter(t => t.projectId === task.projectId && t.columnId === sourceColumnId)
      .sort((a, b) => a.order - b.order);
    remaining.forEach((t, i) => { t.order = i; });
  }
  wlSaveTasks();
}

function wlAddTaskComment(taskId, text) {
  const task = WL_TASKS.find(t => t.id === taskId);
  if (!task || !text.trim()) return;
  task.comments.push({ id: 'tkc-' + Date.now(), authorId: WL_ME_ID, text: text.trim(), createdAt: wlDateStr(new Date()) });
  wlSaveTasks();
}

function wlAddTaskColumn(project, name, color, isDone) {
  const id = 'col-' + Date.now();
  project.columns.push({ id, name, color: color || 'slate', isDone: !!isDone });
  wlSaveTaskProjects();
  return id;
}
function wlRenameTaskColumn(project, columnId, newName, color, isDone) {
  const col = project.columns.find(c => c.id === columnId);
  if (!col) return;
  col.name = newName;
  col.color = color;
  col.isDone = !!isDone;
  wlSaveTaskProjects();
}
function wlDeleteTaskColumn(project, columnId, fallbackColumnId) {
  const existingFallback = WL_TASKS
    .filter(t => t.projectId === project.id && t.columnId === fallbackColumnId)
    .sort((a, b) => a.order - b.order);
  const migrating = WL_TASKS
    .filter(t => t.projectId === project.id && t.columnId === columnId)
    .sort((a, b) => a.order - b.order);
  migrating.forEach(t => { t.columnId = fallbackColumnId; });
  existingFallback.concat(migrating).forEach((t, i) => { t.order = i; });
  project.columns = project.columns.filter(c => c.id !== columnId);
  wlSaveTasks();
  wlSaveTaskProjects();
}

/* Bosh sahifa "Menga biriktirilgan vazifalar" kartasi uchun (app.js,
   WL_DASHBOARD_CARD_RENDERERS['my-tasks']) — joriy foydalanuvchiga
   biriktirilgan, hali TUGALLANMAGAN (joriy ustuni isDone:false)
   vazifalar. */
function wlMyOpenTasks() {
  return WL_TASKS.filter(t => t.assigneeId === WL_ME_ID).filter(t => {
    const project = wlTaskProject(t.projectId);
    if (!project) return false;
    const col = project.columns.find(c => c.id === t.columnId);
    return col && !col.isDone;
  });
}

/* ============================================================
   AI Agent — qoida-asosidagi prognoz + avtomatik-harakat (2026-08-12).
   Haqiqiy AI/LLM YO'Q (statik mockup, backend yo'q) — "prognoz" mavjud
   ma'lumotlar (muddat, ustun, xodim yuklamasi, ta'til kuni) ustidan
   oddiy qoida bilan hisoblanadi, "harakat" esa mavjud bildirishnoma
   tizimidan (`wlPushNotification`) foydalanadi. Foydalanuvchi
   `business/ai-agent.html`da qoidalarni (prognoz turi + chegara +
   harakat turi) sozlaydi; tekshiruv har sahifa yuklanganda BIR MARTA
   ishga tushadi (`wlCheckSurveyReminders`dagi bilan bir xil naqsh —
   real fon-jarayon yo'qligi uchun shu simulyatsiya qilingan). */
const WL_AI_PREDICTION_TYPES = ['task_overdue_risk', 'employee_overload', 'leave_days_low'];
const WL_AI_ACTION_TYPES = ['notify_assignee', 'notify_manager', 'dashboard_flag'];

/* Barcha qoidalar ATAYLAB o'chirilgan holatda seedlangan (2026-08-13) —
   foydalanuvchi tizimning qolgan qismi qurilgunicha AI-funksiyaga
   e'tibor qaratishni orqaga surdi. Yoqish ixtiyoriy: business/ai-agent.html
   sahifasidagi checkbox orqali, istalgan vaqtda. */
const WL_AI_RULES_SEED = [
  { id: 'air-1', predictionType: 'task_overdue_risk', threshold: 2, action: 'notify_assignee', enabled: false },
  { id: 'air-2', predictionType: 'employee_overload', threshold: 4, action: 'dashboard_flag', enabled: false },
  { id: 'air-3', predictionType: 'leave_days_low', threshold: 3, action: 'notify_assignee', enabled: false },
];
let WL_AI_RULES = WL_AI_RULES_SEED;
try { const s = localStorage.getItem('wl_ai_rules'); if (s) WL_AI_RULES = JSON.parse(s); } catch (e) {}
function wlSaveAiRules() { localStorage.setItem('wl_ai_rules', JSON.stringify(WL_AI_RULES)); }
function wlAddAiRule(predictionType, threshold, action) {
  const rule = { id: 'air-' + Date.now(), predictionType, threshold: Number(threshold), action, enabled: true };
  WL_AI_RULES.push(rule);
  wlSaveAiRules();
  return rule;
}
function wlUpdateAiRule(ruleId, changes) {
  const rule = WL_AI_RULES.find(r => r.id === ruleId);
  if (!rule) return;
  Object.assign(rule, changes);
  wlSaveAiRules();
}
function wlDeleteAiRule(ruleId) {
  WL_AI_RULES = WL_AI_RULES.filter(r => r.id !== ruleId);
  wlSaveAiRules();
}

/* Har biri joriy ma'lumotlar asosida hisoblangan "hozir shu holatga
   mos keluvchi" ro'yxatni qaytaradi — haqiqiy hisoblash, bashorat
   so'zining o'zi emas: keyingi kunlarda ma'lumot o'zgarsa, natija ham
   o'zgaradi (shuning uchun "dinamik" — qoidaning o'zi statik bo'lsa ham). */
function wlPredictOverdueRiskTasks(thresholdDays) {
  const today = new Date(wlTodayDateStr());
  return WL_TASKS.filter(t => {
    if (!t.dueDate) return false;
    const project = wlTaskProject(t.projectId);
    if (!project) return false;
    const col = project.columns.find(c => c.id === t.columnId);
    if (!col || col.isDone) return false;
    const daysLeft = Math.round((new Date(t.dueDate) - today) / 86400000);
    return daysLeft <= thresholdDays;
  });
}
function wlPredictOverloadedEmployees(thresholdCount) {
  const counts = {};
  WL_TASKS.forEach(t => {
    if (!t.assigneeId) return;
    const project = wlTaskProject(t.projectId);
    if (!project) return;
    const col = project.columns.find(c => c.id === t.columnId);
    if (col && !col.isDone) counts[t.assigneeId] = (counts[t.assigneeId] || 0) + 1;
  });
  return Object.keys(counts).filter(empId => counts[empId] >= thresholdCount).map(empId => ({ empId, count: counts[empId] }));
}
function wlPredictLowLeaveDays(thresholdDays) {
  return WL_HOURS.leaveDaysLeft <= thresholdDays;
}

/* Bugungi kunda BIR MARTA ishga tushadi (wlInitNotifBell orqali, har
   sahifa yuklanganda) — `meta` + bugungi sana orqali dublikat
   bildirishnoma yuborilmasligi ta'minlanadi, xuddi so'rovnoma-eslatma
   naqshi kabi. Faqat `notify_*` harakatlar shu yerda ishlaydi;
   `dashboard_flag` esa alohida — bosh sahifa kartasi har render'da
   jonli hisoblaydi (pastga qarang, app.js). */
function wlCheckAiAgentRules(empId) {
  const today = wlDateStr(new Date());
  WL_AI_RULES.filter(r => r.enabled && r.action !== 'dashboard_flag').forEach(rule => {
    const meta = 'ai-rule:' + rule.id;
    const already = WL_NOTIFICATIONS.some(n => n.empId === empId && n.meta === meta && n.at === today);
    if (already) return;
    if (rule.action === 'notify_assignee') {
      if (rule.predictionType === 'task_overdue_risk') {
        const hits = wlPredictOverdueRiskTasks(rule.threshold).filter(t => t.assigneeId === empId);
        if (!hits.length) return;
        const text = hits.length === 1
          ? `"${hits[0].title}" vazifasi muddatga ${rule.threshold} kundan kam qoldi (AI ogohlantirishi).`
          : `${hits.length} ta vazifangiz muddatga ${rule.threshold} kundan kam qoldi (AI ogohlantirishi).`;
        wlPushNotification(empId, text, 'tasks.html', meta);
      } else if (rule.predictionType === 'employee_overload') {
        const hit = wlPredictOverloadedEmployees(rule.threshold).find(x => x.empId === empId);
        if (!hit) return;
        wlPushNotification(empId, `Sizda ${hit.count} ta ochiq vazifa bor — yuklama yuqori (AI ogohlantirishi).`, 'tasks.html', meta);
      } else if (rule.predictionType === 'leave_days_low') {
        if (empId !== WL_ME_ID) return; // WL_HOURS faqat joriy foydalanuvchi uchun mavjud
        if (!wlPredictLowLeaveDays(rule.threshold)) return;
        wlPushNotification(empId, `Sizda atigi ${WL_HOURS.leaveDaysLeft} kun ta'til qoldi (AI ogohlantirishi).`, null, meta);
      }
    } else if (rule.action === 'notify_manager') {
      /* "leave_days_low" bu yerda ATAYLAB ishlamaydi — WL_HOURS faqat
         joriy foydalanuvchining o'zi uchun mavjud, boshqa xodimlarning
         ta'til-balansi bu mockup'da umuman saqlanmaydi. */
      const reports = WL_EMPLOYEES.filter(e => e.manager === empId).map(e => e.id);
      if (!reports.length) return;
      if (rule.predictionType === 'task_overdue_risk') {
        const hits = wlPredictOverdueRiskTasks(rule.threshold).filter(t => reports.includes(t.assigneeId));
        if (!hits.length) return;
        wlPushNotification(empId, `Jamoangizda ${hits.length} ta vazifa muddatga ${rule.threshold} kundan kam qoldi (AI ogohlantirishi).`, 'tasks.html', meta);
      } else if (rule.predictionType === 'employee_overload') {
        const overloaded = wlPredictOverloadedEmployees(rule.threshold).filter(x => reports.includes(x.empId));
        if (!overloaded.length) return;
        wlPushNotification(empId, `Jamoangizdan ${overloaded.length} kishi ortiqcha yuklangan (AI ogohlantirishi).`, 'tasks.html', meta);
      }
    }
  });
}

/* ============================================================
   Compass Owner (SaaS, 3-platforma) — Subscription Plans + Tashkilotlar
   (2026-08-08). Bu bo'lim `owner/` (yangi, ko'p-tashkilotli boshqaruv
   platformasi) va gating uchun `business/` + asosiy Compass tomonidan
   o'qiladi. To'liq dizayn: docs/superpowers/specs/2026-08-08-compass-
   owner-business-split-design.md.

   Ikki qatlamli "qaysi bo'limlar ko'rinadi" ro'yxati har PLAN'ning o'zida
   saqlanadi (Owner reja yaratayotganda belgilaydi, alohida qadam emas):
   - `businessModules` — Compass Business'ning o'z admin-nav kalitlaridan
     (`WL_BUSINESS_NAV_KEYS`, pastda) qaysi biri shu reja uchun ochiq.
   - `mainModules` — asosiy Compass'ning `WL_NAV` kalitlaridan (`app.js`)
     qaysi biri shu reja uchun ochiq (bu — Business'ning o'z `modules.html`
     orqali Faol/O'chirilgan qila oladigan MAKSIMAL to'plami, undan
     tashqariga chiqolmaydi).
   `home` ikkala tarafda ham hech qachon ro'yxatga kiritilmaydi — u har
   doim ko'rinadi (asosiy Compass'ning o'zidagi konvensiyaga mos). */
/* 'teams'/'surveys' (Business admin builder) o'chirildi — bu ikkalasi
   endi asosiy Compass'ning `hr-teams`/`hr-surveys` kalitlariga ko'chirildi
   (HR panel ichida, business/teams.html+business/surveys.html sahifalari
   olib tashlandi). Plan-standard avvalgi 'teams'/'surveys' businessModules
   kirishini saqlab qolish uchun endi mainModules'ga 'hr-teams' qo'shdi
   (surveys admin-builder'iga avvalroq FAQAT Enterprise ega bo'lgani
   uchun 'hr-surveys' plan-standard'ga QASDAN qo'shilmadi). */
const WL_BUSINESS_NAV_KEYS = ['modules', 'roles', 'building', 'structure', 'settings', 'dashboard-layout', 'ai-agent'];
const WL_MAIN_NAV_KEYS = [
  'news', 'directory', 'badges', 'certificates', 'three-sixty',
  'vacancies', 'learn',
  'surveys', 'ideas',
  'calendar', 'rooms', 'life-events', 'discounts', 'my-equipment',
  'copilot', 'hub', 'tasks',
  'hr-inbox', 'hr-scenarios', 'hr-employees', 'hr-teams', 'hr-surveys', 'hr-reminders', 'hr-recruiting', 'hr-calendar',
  'hr-payroll',
  'projects', 'reports', 'security-cameras',
];

const WL_SUBSCRIPTION_PLANS_SEED = [
  {
    id: 'plan-basic', name: 'Basic', price: 490000, period: 'monthly',
    businessModules: ['roles', 'settings'],
    mainModules: ['news', 'directory', 'badges', 'certificates', 'calendar', 'rooms', 'life-events', 'discounts', 'my-equipment', 'copilot', 'hub'],
  },
  {
    id: 'plan-standard', name: 'Standard', price: 990000, period: 'monthly',
    businessModules: ['roles', 'settings', 'building', 'structure', 'modules'],
    mainModules: ['news', 'directory', 'badges', 'certificates', 'calendar', 'rooms', 'life-events', 'discounts', 'my-equipment', 'copilot', 'hub',
      'three-sixty', 'vacancies', 'learn', 'surveys', 'ideas', 'hr-inbox', 'hr-scenarios', 'hr-employees', 'hr-teams', 'hr-reminders', 'hr-calendar'],
  },
  {
    id: 'plan-enterprise', name: 'Enterprise', price: 2490000, period: 'monthly',
    businessModules: [...WL_BUSINESS_NAV_KEYS],
    mainModules: [...WL_MAIN_NAV_KEYS],
  },
];
let WL_SUBSCRIPTION_PLANS = WL_SUBSCRIPTION_PLANS_SEED;
try { const s = localStorage.getItem('wl_subscription_plans'); if (s) WL_SUBSCRIPTION_PLANS = JSON.parse(s); } catch (e) {}
function wlSaveSubscriptionPlans() { localStorage.setItem('wl_subscription_plans', JSON.stringify(WL_SUBSCRIPTION_PLANS)); }
function wlPlan(id) { return WL_SUBSCRIPTION_PLANS.find(p => p.id === id) || null; }

/* Tashkilotlar — faqat `org-self` haqiqiy ma'lumotga (WL_COMPANY/WL_EMPLOYEES)
   bog'langan, "flagship" tashkilot; qolganlari yengil mock (faqat nom/admin
   login/holat + kichik soxta foydalanuvchilar ro'yxati — Owner'ning
   "Foydalanuvchilar" bo'limi ikkalasini ham bir xil `wlOrgUsers()` orqali
   ko'rsatishi uchun). Owner orqali FAQAT nom + admin login + reja kiritiladi
   — sanoat, tashkil topgan yil, joylashuv va h.k. keyinchalik tashkilotning
   o'zi tomonidan Compass Business orqali kiritiladi (hozircha WL_COMPANY'da
   statik mock qiymat sifatida turadi).
   `org-self`ning o'z `name` maydoni YO'Q (ataylab) — uning nomi har doim
   `WL_COMPANY.name`dan o'qiladi (`wlOrgDisplayName()`, pastda), shuning
   uchun Owner tashkilot nomini o'zgartirganda ikkita alohida joyda saqlanib,
   bir-biridan ajralib qolish (drift) mumkin emas — Compass Business'ning
   sidebar brendi va asosiy Compass'ning har joyi ham xuddi shu
   `WL_COMPANY.name`ni o'qiydi, shuning uchun o'zgarish avtomatik hammasiga
   tarqaladi. */
const WL_ORGANIZATIONS_SEED = [
  { id: 'org-self', adminUsername: 'admin', planId: 'plan-enterprise', status: 'active', createdAt: '2020-06-08', isSelf: true },
  {
    id: 'org-2', name: 'Nordic Tech LLC', adminUsername: 'admin.nordic', planId: 'plan-standard', status: 'active', createdAt: '2025-03-12',
    fakeUsers: [
      { name: 'Aleksandr Popov', role: 'CEO' }, { name: 'Kamola Yusupova', role: 'HR Manager' },
      { name: 'Rustam Aliyev', role: 'Backend dasturchi' }, { name: 'Feruza Nosirova', role: 'Frontend dasturchi' },
      { name: 'Bobur Xolmatov', role: 'QA muhandis' },
    ],
  },
  {
    id: 'org-3', name: 'Silk Road Logistics', adminUsername: 'admin.silkroad', planId: 'plan-basic', status: 'active', createdAt: '2025-08-02',
    fakeUsers: [
      { name: 'Shavkat Rahimov', role: 'CEO' }, { name: 'Dilorom Saidova', role: 'Buxgalter' }, { name: 'Jasur Toshev', role: 'Logistika mudiri' },
    ],
  },
  {
    id: 'org-4', name: 'Retail Plus MChJ', adminUsername: 'admin.retailplus', planId: 'plan-standard', status: 'cancelled', createdAt: '2024-11-20',
    fakeUsers: [
      { name: 'Nodira Ergasheva', role: 'CEO' }, { name: 'Sardor Ismoilov', role: 'Sotuv menejeri' },
      { name: 'Malika Tursunova', role: 'HR Manager' }, { name: "G'olib Nazarov", role: 'Ombor mudiri' },
      { name: 'Ziyoda Qosimova', role: 'Buxgalter' }, { name: 'Anvar Yoldoshev', role: 'Sotuv menejeri' },
    ],
  },
];
let WL_ORGANIZATIONS = WL_ORGANIZATIONS_SEED;
try { const s = localStorage.getItem('wl_organizations'); if (s) WL_ORGANIZATIONS = JSON.parse(s); } catch (e) {}
function wlSaveOrganizations() { localStorage.setItem('wl_organizations', JSON.stringify(WL_ORGANIZATIONS)); }
function wlOrgSelf() { return WL_ORGANIZATIONS.find(o => o.isSelf) || null; }
function wlOrgDisplayName(org) { return org.isSelf ? WL_COMPANY.name : org.name; }
/* Renaming org-self renames the organization everywhere (Compass Business's
   sidebar brand, the main Compass platform's sidebar/login/company-about
   card — all of it reads WL_COMPANY.name directly, nothing else to touch);
   renaming any other (mock) org only touches its own WL_ORGANIZATIONS entry. */
function wlRenameOrg(org, newName) {
  if (org.isSelf) { WL_COMPANY.name = newName; wlSaveCompany(); }
  else { org.name = newName; }
  wlSaveOrganizations();
}
/* "Sizning Kompaniyangiz" uchun haqiqiy WL_EMPLOYEES'dan o'qiladi (bitta
   manba — Owner'ning Foydalanuvchilar ro'yxati hech qachon asosiy xodimlar
   ma'lumotidan mustaqil/eskirgan bo'lib qolmaydi); boshqa tashkilotlar
   uchun o'zining yengil `fakeUsers` ro'yxati ishlatiladi. */
function wlOrgUsers(org) {
  if (org.isSelf) return WL_EMPLOYEES.map(e => ({ name: e.name, role: wlRoleOf(e) }));
  return org.fakeUsers || [];
}

/* Gating — org-self'ning joriy rejasi Compass Business'ning o'z admin-
   bo'limlariga (wlBusinessHasPlanAccess) va asosiy Compass'ning xodim-
   bo'limlariga (wlHasPlanAccess) tashqi chegara (ceiling) qo'yadi.
   Business'ning `modules.html`dagi Faol/Vaqtincha o'chirilgan/Olib
   tashlangan tanlovi ikkalasi ham shu chegara ICHIDA davom etadi — undan
   tashqariga chiqa olmaydi. */
function wlHasPlanAccess(key) {
  const self = wlOrgSelf();
  const plan = self ? wlPlan(self.planId) : null;
  return !!(plan && plan.mainModules.includes(key));
}
function wlBusinessHasPlanAccess(key) {
  const self = wlOrgSelf();
  const plan = self ? wlPlan(self.planId) : null;
  return !!(plan && plan.businessModules.includes(key));
}

/* ============================================================
   Jarayonlar — qayta ishlatiladigan QADAM KUTUBXONASI + ulardan tuzilgan
   SSENARIYLAR (workflow shablonlari) + ssenariylardan boshlangan AMALDAGI
   JARAYONLAR (hr-scenarios.html, 2026-08-08, 2026-08-09 to'liq qayta
   qurildi — avvalgi versiya Onboarding/Level-up'ni eski maxsus
   sahifalar+massivlarga (WL_ONBOARDING_PLANS, WL_HR_REQUESTS.levelup)
   yozardi; endi bularning barchasi shu bitta umumiy tizim ichida).

   WL_STEP_LIBRARY — qayta ishlatiladigan qadam ta'riflari. Ssenariy
   qurilayotganda kutubxonadan tortib olinadi (sichqoncha bilan yoki
   bosib). Har biri 3 mustaqil sozlamaga ega: `needsTimeRange`,
   `needsAssignees`, `needsRoom` — `needsRoom:true` bo'lsa `needsTimeRange`
   ham majburiy `true` (xona vaqt oralig'isiz bron qilinmaydi).

   WL_SCENARIOS — nomi/tavsifi/trigger turi + tanlangan qadamlar tartibli
   ro'yxati (`stepIds`, kutubxonaga ishora). `triggerRequestType` ixtiyoriy
   — agar HR so'rovlar (zayavka) turi bilan bog'langan bo'lsa (hozircha
   faqat 'levelup' amalda ishlaydi: hr-inbox.html'da Level-up so'rovi
   tasdiqlanganda mos ssenariy asosida avtomatik QORALAMA jarayon
   yaratiladi — `wlCreateDraftProcess()`), HR keyin uni to'ldirib
   boshlaydi.

   WL_PROCESSES — ssenariydan yaratilgan HAQIQIY jarayon nusxalari.
   Yaratilganda ssenariy qadamlari nusxalanadi (keyin ssenariy
   o'zgarsa ham allaqachon boshlangan jarayonlar o'zgarmay qoladi).
   `status`: 'draft' (hali sana/xona/mas'ullar to'ldirilmagan,
   boshlanmagan) -> 'in_progress' -> 'done' (barcha qadamlar bajarilgach
   avtomatik). Har qadamda ixtiyoriy erkin `note` maydoni bor — bajarilgan
   deb belgilanganda HR/mas'ul kishi natija/izoh yoza oladi. */
const WL_STEP_LIBRARY_SEED = [
  { id: 'step-orient', name: "Kompaniya an'analari bilan tanishtirish", details: "Kompaniya tarixi, qadriyatlari va ichki tartib-qoidalari bilan tanishtirish suhbati.", needsTimeRange: true, needsAssignees: true, needsRoom: false, allowComment: true },
  { id: 'step-equip', name: 'Kerakli jihozlarni topshirish', details: "Noutbuk, kirish kartasi va boshqa ish jihozlarini topshirish.", needsTimeRange: false, needsAssignees: true, needsRoom: false, allowComment: false },
  { id: 'step-intro-meeting', name: 'Kirish suhbati', details: "Buddy va jamoa bilan birinchi tanishuv suhbati.", needsTimeRange: true, needsAssignees: true, needsRoom: true, allowComment: true },
  { id: 'step-tl-approve', name: 'Team Lead tasdiqlashi', details: "Bevosita rahbar nomzodni dastlabki ko'rib chiqadi.", needsTimeRange: false, needsAssignees: true, needsRoom: false, allowComment: true },
  { id: 'step-360', name: "360° baholash o'tkazish", details: "Level-up imtihoni — belgilangan xona va vaqtda, bir nechta baholovchi ishtirokida.", needsTimeRange: true, needsAssignees: true, needsRoom: true, needs360: true, allowComment: true },
  { id: 'step-feedback', name: 'Xodimga feedback berish', details: "Natijalar bo'yicha xodimga og'zaki va yozma feedback berish suhbati.", needsTimeRange: true, needsAssignees: true, needsRoom: false, allowComment: true },
  { id: 'step-revoke-access', name: "Barcha ruxsatlarni qaytarib olish", details: "VPN, Git, Jira va boshqa tizimlardagi kirish huquqlarini bekor qilish.", needsTimeRange: false, needsAssignees: true, needsRoom: false, allowComment: false },
  { id: 'step-exit-interview', name: 'Yakuniy suhbat', details: "Ketish sababi va fikr-mulohazalarni yig'ish uchun yakuniy suhbat.", needsTimeRange: true, needsAssignees: true, needsRoom: true, allowComment: true },
  { id: 'step-intern-intro', name: 'Amaliyot dasturi bilan tanishtirish', details: "Yo'nalish, haftalik reja va mentor bilan tanishtirish suhbati.", needsTimeRange: true, needsAssignees: true, needsRoom: false, allowComment: true },
  { id: 'step-intern-checkin', name: 'Haftalik nazorat suhbati', details: "Mentor bilan haftalik progress va savollarni muhokama qilish.", needsTimeRange: true, needsAssignees: true, needsRoom: false, allowComment: true },
  { id: 'step-intern-report', name: 'Yakuniy hisobot va baholash', details: "Amaliyot davomidagi natijalar bo'yicha yakuniy hisobot va baholash suhbati.", needsTimeRange: true, needsAssignees: true, needsRoom: true, allowComment: true },
  { id: 'step-1on1-meeting', name: '1:1 suhbat', details: "Xodim so'ragan, tanlangan hamkasb bilan belgilangan xona va vaqtdagi shaxsiy suhbat.", needsTimeRange: true, needsAssignees: true, needsRoom: true, allowComment: true },
];
let WL_STEP_LIBRARY = WL_STEP_LIBRARY_SEED;
try { const s = localStorage.getItem('wl_step_library'); if (s) WL_STEP_LIBRARY = JSON.parse(s); } catch (e) {}
function wlSaveStepLibrary() { localStorage.setItem('wl_step_library', JSON.stringify(WL_STEP_LIBRARY)); }
function wlStep(id) { return WL_STEP_LIBRARY.find(s => s.id === id); }

const WL_SCENARIOS_SEED = [
  {
    id: 'scenario-onboarding', name: 'Onboarding', description: "Yangi xodimni ishga moslashtirish jarayoni.",
    triggerType: 'onboarding', triggerRequestType: null, triggerStageIndex: null, status: 'active',
    notifyRoleIds: [], notifyPositionIds: [],
    stepIds: ['step-orient', 'step-equip', 'step-intro-meeting'],
  },
  {
    id: 'scenario-levelup', name: 'Level Up', description: "Xodimning darajasini oshirish uchun baholash jarayoni.",
    /* Level-up arizasi (le-levelup) so'nggi bosqichi (indeks 1 — HR Manager)
       tasdiqlanganda avtomatik boshlanadi (Team Lead avval tasdiqlagan). */
    triggerType: 'levelup', triggerRequestType: 'le-levelup', triggerStageIndex: 1, status: 'active',
    notifyRoleIds: ['role-cto'], notifyPositionIds: [],
    stepIds: ['step-tl-approve', 'step-360', 'step-feedback'],
  },
  {
    id: 'scenario-offboarding', name: 'Offboarding', description: "Xodim kompaniyadan ketayotganda bajariladigan jarayon.",
    triggerType: 'offboarding', triggerRequestType: null, triggerStageIndex: null, status: 'active',
    notifyRoleIds: [], notifyPositionIds: [],
    stepIds: ['step-revoke-access', 'step-exit-interview'],
  },
  {
    id: 'scenario-internship', name: 'Amaliyot (Campus)', description: "Amaliyotchini qabul qilish va uni kuzatib borish jarayoni.",
    triggerType: 'internship', triggerRequestType: null, triggerStageIndex: null, status: 'active',
    notifyRoleIds: [], notifyPositionIds: [],
    stepIds: ['step-intern-intro', 'step-intern-checkin', 'step-intern-report'],
  },
  {
    /* Boshqa ssenariylardan farqli — so'rov/zayavka orqali emas, TO'G'RIDAN-
       TO'G'RI "+ Yangi jarayon" oynasidan yaratiladi (oddiy xodimga ochiq
       yagona variant, wlEmployeeCanCreateAnyProcess — app.js). Yaratilishi
       bilanoq 'pending_approval' holatida (wlCreatePendingApprovalProcess,
       yuqorida) — tanlangan hamkasb tasdiqlaguncha xona bron qilinmaydi. */
    id: 'scenario-1on1', name: '1:1 suhbat', description: "Xodim so'ragan, ikki kishilik suhbat uchun jarayon — tanlangan hamkasb tasdiqlashi bilan boshlanadi.",
    triggerType: 'custom', triggerRequestType: null, triggerStageIndex: null, status: 'active',
    notifyRoleIds: [], notifyPositionIds: [],
    stepIds: ['step-1on1-meeting'],
  },
];
let WL_SCENARIOS = WL_SCENARIOS_SEED;
try { const s = localStorage.getItem('wl_scenarios'); if (s) WL_SCENARIOS = JSON.parse(s); } catch (e) {}
function wlSaveScenarios() { localStorage.setItem('wl_scenarios', JSON.stringify(WL_SCENARIOS)); }
function wlScenario(id) { return WL_SCENARIOS.find(s => s.id === id); }
/* Faol ssenariylar — asosiy Compass'ning o'zida ("Yangi jarayon" tanlovida)
   faqat shular ko'rinadi. Passiv qilingan ssenariy Business'da ko'rinishda
   qoladi (qayta faollashtirish mumkin), lekin undan yangi jarayon boshlab
   bo'lmaydi. */
function wlActiveScenarios() { return WL_SCENARIOS.filter(s => s.status !== 'passive'); }

/* Kim IXTIYORIY ssenariy asosida to'g'ridan-to'g'ri (hr-scenarios.html,
   "+ Yangi jarayon") jarayon boshlashi mumkinligini aniqlaydi — WL_ROLES'da
   ilgari faqat DEKORATIV bo'lgan `permissions['hr-scenarios']`ni endi
   HAQIQIY tekshiruv sifatida ishlatadi. Oddiy xodimlarda bu ruxsat yo'q —
   ular faqat "1:1 suhbat" turidagi so'rovni yubora oladi (life-events.html,
   `le-1on1` — alohida, so'rov-tasdiqlash oqimi orqali). */
function wlEmployeeCanCreateAnyProcess(empId) {
  const emp = wlEmployee(empId);
  const role = emp && WL_ROLES.find(r => r.id === emp.roleId);
  return !!(role && role.permissions && role.permissions['hr-scenarios'] && role.permissions['hr-scenarios'].includes('create'));
}

/* Har bir qadam O'ZINING vaqti/xonasiga ega — jarayon darajasida umumiy
   bitta sana-oralig'i/xona YO'Q (2026-08-09'gacha shunday edi, foydalanuvchi
   "har bir qadam uchun belgilangan vaqtni nazarda tutgan edim" deb aniq
   tuzatdi). Ikki xil vaqt-turi bor:
   - `needsRoom` bo'lmagan, lekin `needsTimeRange` bo'lgan qadam — oddiy
     sana-oralig'i (`startDate`/`endDate`), masalan "moslashish davri".
   - `needsRoom` bo'lgan qadam — ANIQ joy-band: `roomId` + `roomDate` +
     `roomStartTime` + `roomDurationMinutes` (ixtiyoriy davomiylik, soatlik
     "slot" emas) — bu o'zi ham qadamning ANIQ vaqtini bildiradi, alohida
     sana-oralig'i so'ralmaydi (needsRoom qoidasi bo'yicha needsTimeRange
     ham doim true, lekin buni ANIQROQ shakl — bitta kun+vaqt+davomiylik —
     qondiradi). Haqiqiy xona-bron (WL_ROOM_BOOKINGS) faqat jarayon
     "Boshlash" bosilganda yoziladi (draft holatida hali hech narsa
     bron qilinmaydi — HR fikrini o'zgartirsa, bo'sh joy band bo'lib
     qolmaydi). */
function wlProcessSeedSteps(scenario) {
  return scenario.stepIds.map(id => wlStep(id)).filter(Boolean).map(s => ({
    stepId: s.id, name: s.name, details: s.details,
    needsTimeRange: s.needsTimeRange, needsAssignees: s.needsAssignees, needsRoom: s.needsRoom, needs360: !!s.needs360, allowComment: !!s.allowComment,
    done: false, assigneeIds: [], doneBy: [], note: '', notesByAssignee: {},
    startDate: '', endDate: '',
    roomId: null, roomDate: '', roomStartTime: '', roomDurationMinutes: null,
    review360Id: null,
  }));
}

const WL_PROCESSES_SEED = [
  {
    id: 'proc-1', scenarioId: 'scenario-onboarding', empId: 'u-bekzod', status: 'in_progress', sourceRequestId: null, startedAt: '2026-06-01 09:15',
    steps: [
      { stepId: 'step-orient', name: "Kompaniya an'analari bilan tanishtirish", details: "Kompaniya tarixi, qadriyatlari va ichki tartib-qoidalari bilan tanishtirish suhbati.", needsTimeRange: true, needsAssignees: true, needsRoom: false, allowComment: true, done: true, assigneeIds: ['u-otabek'], doneBy: ['u-otabek'], note: '', notesByAssignee: { 'u-otabek': "Suhbat o'tkazildi, savollari yo'q edi." }, startDate: '2026-06-01', endDate: '2026-06-03', roomId: null, roomDate: '', roomStartTime: '', roomDurationMinutes: null },
      { stepId: 'step-equip', name: 'Kerakli jihozlarni topshirish', details: "Noutbuk, kirish kartasi va boshqa ish jihozlarini topshirish.", needsTimeRange: false, needsAssignees: true, needsRoom: false, allowComment: false, done: true, assigneeIds: ['u-otabek'], doneBy: ['u-otabek'], note: '', notesByAssignee: {}, startDate: '', endDate: '', roomId: null, roomDate: '', roomStartTime: '', roomDurationMinutes: null },
      { stepId: 'step-intro-meeting', name: 'Kirish suhbati', details: "Buddy va jamoa bilan birinchi tanishuv suhbati.", needsTimeRange: true, needsAssignees: true, needsRoom: true, allowComment: true, done: false, assigneeIds: ['u-otabek', 'u-nigora'], doneBy: ['u-otabek'], note: '', notesByAssignee: {}, startDate: '', endDate: '', roomId: 'brm-1', roomDate: '2026-06-05', roomStartTime: '10:30', roomDurationMinutes: 45 },
    ],
  },
  {
    id: 'proc-2', scenarioId: 'scenario-onboarding', empId: 'u-madina', status: 'in_progress', sourceRequestId: null, startedAt: '2026-07-01 10:30',
    steps: [
      { stepId: 'step-orient', name: "Kompaniya an'analari bilan tanishtirish", details: "Kompaniya tarixi, qadriyatlari va ichki tartib-qoidalari bilan tanishtirish suhbati.", needsTimeRange: true, needsAssignees: true, needsRoom: false, allowComment: true, done: true, assigneeIds: ['u-rm'], doneBy: ['u-rm'], note: '', notesByAssignee: {}, startDate: '2026-07-01', endDate: '2026-07-03', roomId: null, roomDate: '', roomStartTime: '', roomDurationMinutes: null },
      { stepId: 'step-equip', name: 'Kerakli jihozlarni topshirish', details: "Noutbuk, kirish kartasi va boshqa ish jihozlarini topshirish.", needsTimeRange: false, needsAssignees: true, needsRoom: false, allowComment: false, done: false, assigneeIds: ['u-rm'], doneBy: [], note: '', notesByAssignee: {}, startDate: '', endDate: '', roomId: null, roomDate: '', roomStartTime: '', roomDurationMinutes: null },
      { stepId: 'step-intro-meeting', name: 'Kirish suhbati', details: "Buddy va jamoa bilan birinchi tanishuv suhbati.", needsTimeRange: true, needsAssignees: true, needsRoom: true, allowComment: true, done: false, assigneeIds: [], doneBy: [], note: '', notesByAssignee: {}, startDate: '', endDate: '', roomId: null, roomDate: '', roomStartTime: '', roomDurationMinutes: null },
    ],
  },
];
let WL_PROCESSES = WL_PROCESSES_SEED;
try { const s = localStorage.getItem('wl_processes'); if (s) WL_PROCESSES = JSON.parse(s); } catch (e) {}
function wlSaveProcesses() { localStorage.setItem('wl_processes', JSON.stringify(WL_PROCESSES)); }

function wlProcessProgress(process) {
  const total = process.steps.length;
  const done = process.steps.filter(s => s.done).length;
  return { done, total, pct: total ? Math.round(done / total * 100) : 0 };
}
function wlProcessNeedsRoom(process) { return process.steps.some(s => s.needsRoom); }

/* Jarayonning umumiy sana-oralig'i — endi alohida saqlanmaydi, qadamlarning
   o'zidan (startDate/endDate yoki roomDate) hisoblanadi — karta/ro'yxat
   ko'rinishida bitta umumlashtirilgan chip ko'rsatish uchun. */
function wlProcessDateRange(process) {
  const dates = [];
  process.steps.forEach(s => {
    if (s.startDate) dates.push(s.startDate);
    if (s.endDate) dates.push(s.endDate);
    if (s.roomDate) dates.push(s.roomDate);
  });
  if (!dates.length) return null;
  dates.sort();
  return { start: dates[0], end: dates[dates.length - 1] };
}
/* Jarayonda bron qilingan (yoki draft holatda tanlangan) barcha xonalar
   nomi, takrorlanmasdan — hr-scenarios.html'ning karta/ro'yxat ko'rinishi
   VA endi dashboard "Mening jarayonlarim" kartasi (app.js) ham qayta
   ishlatadi, shu sabab umumiy joyda (avval faqat hr-scenarios.html'da edi). */
function wlProcessRoomLabels(p) {
  const names = p.steps.filter(s => s.needsRoom && s.roomId).map(s => {
    const r = wlAllRoomsFlat().find(x => x.id === s.roomId);
    return r ? r.name : null;
  }).filter(Boolean);
  return [...new Set(names)];
}

/* Bir nechta mas'ul biriktirilgan qadam — HAR BIRI o'z ulushini alohida
   tasdiqlashi kerak (`doneBy`), qadam faqat HAMMASI tasdiqlagach `done`
   bo'ladi; shu tufayli jarayon ham hammasi tugagunicha keyingi holatga
   (`done`) o'tmaydi. Mas'ul yo'q (yoki hali tayinlanmagan) qadamda esa HR
   to'g'ridan-to'g'ri bitta belgi bilan bajarilgan deb qayd etadi. */
function wlToggleStepDone(process, stepIdx) {
  const step = process.steps[stepIdx];
  step.done = !step.done;
  wlProcessRecomputeStatus(process);
}
function wlToggleStepAssigneeDone(process, stepIdx, empId) {
  const step = process.steps[stepIdx];
  const i = step.doneBy.indexOf(empId);
  if (i > -1) step.doneBy.splice(i, 1); else step.doneBy.push(empId);
  step.done = step.assigneeIds.length > 0 && step.assigneeIds.every(id => step.doneBy.includes(id));
  wlProcessRecomputeStatus(process);
}
function wlProcessRecomputeStatus(process) {
  if (process.status === 'draft' || process.status === 'stopped' || process.status === 'paused' || process.status === 'pending_approval') return;
  process.status = process.steps.every(s => s.done) ? 'done' : 'in_progress';
  wlSaveProcesses();
}

/* Zayavka (HR so'rovi) tasdiqlanganda ssenariydan QORALAMA jarayon
   yaratadi — vaqt/xona/mas'ullar hali bo'sh, HR keyin har bir qadamni
   to'ldirib "Boshlash" bosishi kerak. */
function wlCreateDraftProcess(scenario, empId, sourceRequestId) {
  const process = {
    id: 'proc-' + Date.now(), scenarioId: scenario.id, empId, status: 'draft', sourceRequestId: sourceRequestId || null,
    startedAt: null,
    steps: wlProcessSeedSteps(scenario),
  };
  WL_PROCESSES.push(process);
  wlSaveProcesses();
  return process;
}

/* Oddiy xodim yaratadigan YAGONA jarayon turi ("1:1 suhbat", "+ Yangi
   jarayon" modali — app.js, wlSubmitNewProcessModal) — HR'ning qoralamasi
   kabi emas: xona/vaqt/ikkala ishtirokchi (so'ragan+tanlangan hamkasb)
   ALLAQACHON to'liq belgilangan holda 'pending_approval' statusida
   yaratiladi — tanlangan hamkasb tasdiqlamaguncha na xona haqiqatda bron
   qilinadi, na jarayon "in_progress"ga o'tadi (wlApprovePendingProcess). */
function wlCreatePendingApprovalProcess(scenario, requesterEmpId, approverEmpId, roomId, roomDate, roomStartTime, roomDurationMinutes) {
  const process = wlCreateDraftProcess(scenario, requesterEmpId, null);
  const step = process.steps[0];
  step.roomId = roomId;
  step.roomDate = roomDate;
  step.roomStartTime = roomStartTime;
  step.roomDurationMinutes = roomDurationMinutes;
  step.assigneeIds = [requesterEmpId, approverEmpId].filter(Boolean);
  process.status = 'pending_approval';
  wlSaveProcesses();
  const requester = wlEmployee(requesterEmpId);
  wlPushNotification(approverEmpId, `${requester ? requester.name : ''} siz bilan 1:1 suhbat uchun so'rov yubordi — tasdiqlashingiz kerak.`, 'hr-scenarios.html');
  return process;
}
/* Tanlangan hamkasb tasdiqlaydi — jarayon HAQIQATDA boshlanadi (xona
   bron qilinadi, status 'in_progress'ga o'tadi, wlStartProcessNow orqali). */
function wlApprovePendingProcess(process) {
  wlStartProcessNow(process);
  const requester = wlEmployee(process.empId);
  const approver = wlEmployee(WL_ME_ID);
  if (requester) wlPushNotification(requester.id, `${approver ? approver.name : ''} 1:1 suhbat so'rovingizni tasdiqladi — jarayon boshlandi.`, 'hr-scenarios.html');
}
/* Rad etadi — hech narsa bron qilinmagan edi, shunchaki 'stopped'ga o'tadi
   (mavjud status-lug'atga mos, alohida "rejected" holati kiritilmadi). */
function wlRejectPendingProcess(process) {
  process.status = 'stopped';
  wlSaveProcesses();
  const requester = wlEmployee(process.empId);
  const approver = wlEmployee(WL_ME_ID);
  if (requester) wlPushNotification(requester.id, `${approver ? approver.name : ''} 1:1 suhbat so'rovingizni rad etdi.`, 'hr-scenarios.html');
}

/* Hali boshlanmagan (qoralama) jarayonni butunlay o'chiradi — boshlangan
   jarayonlar uchun bu tugma yo'q (ular Stop qilinadi, o'chirilmaydi). Hech
   qachon xona bron qilmagani uchun (bron faqat Boshlashda yoziladi)
   `wlCancelRoomBookingsBySource` chaqiruvi shart emas, lekin har ehtimolga
   qarshi baribir chaqiriladi. */
function wlDeleteProcess(process) {
  wlCancelRoomBookingsBySource(process.id);
  WL_PROCESSES = WL_PROCESSES.filter(p => p.id !== process.id);
  wlSaveProcesses();
}

function wlNowDateTimeStr() {
  const d = new Date();
  return `${wlDateStr(d)} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

/* Qadam "Boshlash" uchun tayyormi — har turdagi talab bo'yicha tekshiradi
   (mas'ul(lar) tanlangan, sana-oralig'i to'ldirilgan, yoki xona+sana+vaqt+
   davomiylik to'ldirilgan VA o'sha payt haligacha bo'sh). */
function wlStepIsReady(step) {
  if (step.needsAssignees && step.assigneeIds.length === 0) return false;
  if (step.needsRoom) {
    if (!step.roomId || !step.roomDate || !step.roomStartTime || !step.roomDurationMinutes) return false;
    return wlRoomRangeFree(step.roomId, step.roomDate, step.roomStartTime, step.roomDurationMinutes);
  }
  if (step.needsTimeRange) {
    if (!step.startDate || !step.endDate) return false;
  }
  return true;
}
function wlProcessCanStart(process) { return process.steps.every(wlStepIsReady); }

/* Jarayonni haqiqatan boshlaydi — har bir xona-kerak qadam uchun HAQIQIY
   bron yozadi (WL_ROOM_BOOKINGS, sourceType:'process', sourceId:process.id
   — shu tufayli `wlStopProcess()` bitta chaqiruvda barcha xonalarni
   bo'shata oladi). Faqat shu bosqichda — draft holatida hali hech narsa
   bron qilinmagan edi. */
function wlStartProcessNow(process) {
  const emp = wlEmployee(process.empId);
  process.steps.forEach(step => {
    if (step.needsRoom && step.roomId) {
      wlBookRoom(step.roomId, step.roomDate, step.roomStartTime, step.roomDurationMinutes, `${step.name} (${emp ? emp.name : ''})`, WL_ME_ID, 'process', process.id);
    }
  });
  process.status = 'in_progress';
  process.startedAt = wlNowDateTimeStr();
  wlSaveProcesses();
}

/* Boshlangan jarayonni erta to'xtatish — bron qilingan xonalarni bo'shatadi
   (wlCancelRoomBookingsBySource) va statusni 'stopped'ga o'tkazadi (bu
   holatdan endi avtomatik hisoblash — wlProcessRecomputeStatus — chiqib
   ketmaydi, faqat yangi jarayon boshlash mumkin). */
function wlStopProcess(process) {
  wlCancelRoomBookingsBySource(process.id);
  process.status = 'stopped';
  wlSaveProcesses();
}

/* Pauza — Stop'dan farqli, VAQTINCHALIK to'xtatish: bron qilingan xonalar
   BO'SHATILMAYDI (jarayon davom etganda o'sha joy hali kerak bo'ladi),
   faqat holat 'paused'ga o'tadi — qadamlarni bajarish/belgilash vaqtincha
   to'xtaydi. `wlResumeProcess()` uni qayta 'in_progress'ga qaytaradi. */
function wlPauseProcess(process) {
  process.status = 'paused';
  wlSaveProcesses();
}
function wlResumeProcess(process) {
  process.status = 'in_progress';
  wlSaveProcesses();
}

function wlAllRoomsFlat() {
  return WL_BUILDINGS.flatMap(b => b.floors.flatMap(f => f.rooms.map(r => ({ ...r, buildingName: b.name, floorName: f.name }))));
}

/* ============================================================
   Bildirishnomalar — ssenariy so'rov-bosqichi orqali avtomatik
   ishga tushganda ("HR ga va kerakli odamlarga notification boradi")
   kimga xabar borishini saqlaydi. Har foydalanuvchi topbar'dagi
   qo'ng'iroqcha ikonkasi orqali FAQAT o'ziga tegishlilarini ko'radi
   (wlRenderShell/app.js). Umumiy _SEED+localStorage naqshi. */
const WL_NOTIFICATIONS_SEED = [];
let WL_NOTIFICATIONS = WL_NOTIFICATIONS_SEED;
try { const s = localStorage.getItem('wl_notifications'); if (s) WL_NOTIFICATIONS = JSON.parse(s); } catch (e) {}
function wlSaveNotifications() { localStorage.setItem('wl_notifications', JSON.stringify(WL_NOTIFICATIONS)); }
function wlPushNotification(empId, text, link, meta) {
  if (!empId) return;
  WL_NOTIFICATIONS.unshift({ id: 'ntf-' + Date.now() + Math.random().toString(36).slice(2, 6), empId, text, link: link || null, at: wlDateStr(new Date()), read: false, meta: meta || null });
  wlSaveNotifications();
}

/* Majburiy so'rovnomalar (wlSurveyIsMandatory) uchun eslatma — "TO'ldirmasa
   har qanchadadur bir notification borib turadi ularga". Statik mockupda
   haqiqiy fon-jarayon/cron yo'q, shuning uchun "davriylik" wlInitNotifBell
   orqali (app.js, har sahifa yuklanganda ishlaydigan topbar) HAR KUNDA
   BIR MARTA tekshirish bilan simulyatsiya qilinadi — `meta` + bugungi sana
   orqali dublikat yuborilmasligi ta'minlanadi. */
function wlSurveyPendingMandatoryFor(empId, date) {
  date = date || new Date();
  return WL_SURVEYS.filter(sv =>
    wlSurveyIsMandatory(sv) &&
    wlSurveyAudienceIds(sv).includes(empId) &&
    wlIsSurveyActive(sv, date) &&
    !wlMyResponse(sv.id, empId)
  );
}
function wlCheckSurveyReminders(empId) {
  const today = wlDateStr(new Date());
  wlSurveyPendingMandatoryFor(empId).forEach(sv => {
    const meta = 'sv-reminder:' + sv.id;
    const already = WL_NOTIFICATIONS.some(n => n.empId === empId && n.meta === meta && n.at === today);
    if (!already) wlPushNotification(empId, `"${sv.name}" so'rovnomasini to'ldirish majburiy — hali javob bermadingiz.`, 'surveys.html', meta);
  });
}

/* Ssenariyning "kimga xabar boradi" ro'yxatini xodimlarga aylantiradi —
   scenario.notifyRoleIds/notifyPositionIds (Compass Business ssenariy
   qurish oynasida sozlanadi) + HR bo'limi HAR DOIM, sozlashdan qat'iy
   nazar (foydalanuvchi aniq shunday so'ragan: "HR ga ... notification
   boradi" — bu shart, qolgani ixtiyoriy qo'shimcha). */
function wlResolveScenarioNotifyTargets(scenario) {
  const roleIds = new Set(['role-hr', ...(scenario.notifyRoleIds || [])]);
  const positionIds = new Set(scenario.notifyPositionIds || []);
  return WL_EMPLOYEES.filter(e => roleIds.has(e.roleId) || positionIds.has(e.positionId));
}
function wlNotifyScenarioTrigger(scenario, empId, process) {
  const emp = wlEmployee(empId);
  const text = `"${scenario.name}" jarayoni ${emp ? emp.name : ''} uchun avtomatik boshlandi.`;
  wlResolveScenarioNotifyTargets(scenario).forEach(target => wlPushNotification(target.id, text, 'hr-scenarios.html'));
}

/* Bir so'rov-turining (WL_LIFE_EVENTS_CATALOG) bitta bosqichi
   tasdiqlanganda (yoki avto-o'tkazilganda) — o'sha aniq bosqichga
   bog'langan (triggerRequestType + triggerStageIndex) barcha faol
   ssenariylar uchun jarayon avtomatik yaratiladi va HR+sozlangan
   odamlarga xabar boradi. `wlActOnRequest()` chaqiradi (pastda). */
function wlFireScenarioTriggersForStage(le, req, completedStageIndex) {
  wlActiveScenarios().filter(sc => sc.triggerRequestType === le.id && sc.triggerStageIndex === completedStageIndex).forEach(sc => {
    const process = wlCreateDraftProcess(sc, req.requesterId, req.id);
    wlNotifyScenarioTrigger(sc, req.requesterId, process);
  });
}

/* ============================================================
   Xona bron qilish — HAQIQIY, umumiy tizim (2026-08-09'gacha bu
   wlRoomIsFree() deterministik hash bilan soxta edi). `rooms.html`
   (qo'lda bron) va Jarayonlar (hr-scenarios.html, qadam-darajasidagi
   xona-bron) BIR XIL `WL_ROOM_BOOKINGS`dan o'qiydi/yozadi — biror joyda
   bron qilingan xona ikkinchi joyda ham darhol band ko'rinadi. Belgilangan
   soatlik "slot" emas — istalgan boshlanish vaqti + istalgan davomiylik
   (masalan 10 daqiqa yoki 90 daqiqa) bilan bron qilinadi.
   ============================================================ */
const WL_ROOM_BOOKINGS_TODAY = wlDateStr(wlNextWorkingDate(new Date()));
const WL_ROOM_BOOKINGS_SEED = [
  { id: 'rb-1', roomId: 'brm-3', date: WL_ROOM_BOOKINGS_TODAY, startTime: '10:00', durationMinutes: 60, reason: 'Sprint Planning', bookedBy: 'u-otabek', sourceType: 'manual', sourceId: null },
  { id: 'rb-2', roomId: 'brm-3', date: WL_ROOM_BOOKINGS_TODAY, startTime: '14:00', durationMinutes: 30, reason: '1:1 suhbat', bookedBy: 'u-rm', sourceType: 'manual', sourceId: null },
  { id: 'rb-3', roomId: 'brm-1', date: WL_ROOM_BOOKINGS_TODAY, startTime: '11:00', durationMinutes: 90, reason: 'Demo', bookedBy: 'u-bekzod', sourceType: 'manual', sourceId: null },
];
let WL_ROOM_BOOKINGS = WL_ROOM_BOOKINGS_SEED;
try { const s = localStorage.getItem('wl_room_bookings'); if (s) WL_ROOM_BOOKINGS = JSON.parse(s); } catch (e) {}
function wlSaveRoomBookings() { localStorage.setItem('wl_room_bookings', JSON.stringify(WL_ROOM_BOOKINGS)); }

function wlTimeToMin(t) { const [h, m] = t.split(':').map(Number); return h * 60 + m; }
function wlMinToTime(min) { return String(Math.floor(min / 60)).padStart(2, '0') + ':' + String(min % 60).padStart(2, '0'); }

function wlRoomBookingsFor(roomId, dateStr) {
  return WL_ROOM_BOOKINGS.filter(b => b.roomId === roomId && b.date === dateStr);
}
function wlRoomRangeFree(roomId, dateStr, startTime, durationMinutes, excludeBookingId) {
  if (!roomId || !dateStr || !startTime || !durationMinutes) return false;
  const start = wlTimeToMin(startTime), end = start + durationMinutes;
  return !wlRoomBookingsFor(roomId, dateStr).some(b => {
    if (excludeBookingId && b.id === excludeBookingId) return false;
    const bs = wlTimeToMin(b.startTime), be = bs + b.durationMinutes;
    return start < end && start < be && end > bs;
  });
}
/* 15-daqiqalik panjara — xonaning ish vaqti ichida qaysi bo'laklar band/bo'sh
   ekanini hisoblaydi; availability picker (rooms.html, hr-scenarios.html)
   shundan chiziladi. */
function wlRoomFreeGrid(room, dateStr, stepMinutes) {
  stepMinutes = stepMinutes || 15;
  const start = wlTimeToMin(room.hoursStart), end = wlTimeToMin(room.hoursEnd);
  const bookings = wlRoomBookingsFor(room.id, dateStr);
  const blocks = [];
  for (let t = start; t < end; t += stepMinutes) {
    const busy = bookings.some(b => { const bs = wlTimeToMin(b.startTime), be = bs + b.durationMinutes; return t < be && t + stepMinutes > bs; });
    blocks.push({ time: wlMinToTime(t), busy });
  }
  return blocks;
}
function wlBookRoom(roomId, dateStr, startTime, durationMinutes, reason, bookedBy, sourceType, sourceId) {
  const booking = { id: 'rb-' + Date.now() + Math.random().toString(36).slice(2, 6), roomId, date: dateStr, startTime, durationMinutes, reason: reason || '', bookedBy: bookedBy || null, sourceType: sourceType || 'manual', sourceId: sourceId || null };
  WL_ROOM_BOOKINGS.push(booking);
  wlSaveRoomBookings();
  return booking;
}
function wlCancelRoomBooking(id) {
  WL_ROOM_BOOKINGS = WL_ROOM_BOOKINGS.filter(b => b.id !== id);
  wlSaveRoomBookings();
}
function wlCancelRoomBookingsBySource(sourceId) {
  WL_ROOM_BOOKINGS = WL_ROOM_BOOKINGS.filter(b => b.sourceId !== sourceId);
  wlSaveRoomBookings();
}
