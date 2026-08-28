/* Compass shared app shell — sidebar, topbar, avatars, org-chain, tabs,
   modal helper, mood widget, salary reveal, tiny inline-SVG icon set.
   Static mockup only: no backend, no build step. */

const WL_ICONS = {
  radar:   '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="2"/><path d="M12 3v18M3 12h18"/>',
  arrowup: '<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  copy:    '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  refresh: '<path d="M4 12a8 8 0 0 1 14.5-4.5"/><path d="M20 12a8 8 0 0 1-14.5 4.5"/><path d="M18.5 3v5h-5"/><path d="M5.5 21v-5h5"/>',
  home:    '<path d="M4 11l8-7 8 7"/><path d="M6 9v10a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9"/>',
  people:  '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M14.5 14.2c2.7.3 4.5 2.5 4.5 5.8"/>',
  badge:   '<path d="M12 3l2.2 4.5 5 .7-3.6 3.5.8 5-4.4-2.3-4.4 2.3.8-5-3.6-3.5 5-.7z"/>',
  cert:    '<circle cx="12" cy="9" r="6"/><path d="M8.5 14.5L7 21l5-2.5L17 21l-1.5-6.5"/>',
  calendar:'<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M4 10h16"/><path d="M8 3.5v3M16 3.5v3"/>',
  room:    '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M9 4.5v15"/><circle cx="7" cy="12" r="0.6" fill="currentColor" stroke="none"/>',
  vacancy: '<rect x="4" y="7.5" width="16" height="12" rx="2"/><path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5"/><path d="M4 13h16"/>',
  events:  '<path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>',
  feedback:'<path d="M4 5.5h16v10H8l-4 4z"/>',
  onboard: '<path d="M12 3l8 4-8 4-8-4z"/><path d="M4 11v5c2 1.5 5 2.5 8 2.5s6-1 8-2.5v-5"/>',
  copilot: '<circle cx="12" cy="9" r="4"/><path d="M4.5 20c1-4 4-6 7.5-6s6.5 2 7.5 6"/><path d="M9.5 8.5h.01M14.5 8.5h.01"/>',
  discount:'<circle cx="12" cy="12" r="9"/><path d="M9 15l6-6"/><circle cx="9.5" cy="9.5" r=".8" fill="currentColor" stroke="none"/><circle cx="14.5" cy="14.5" r=".8" fill="currentColor" stroke="none"/>',
  search:  '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.5-4.5"/>',
  bell:    '<path d="M6 10a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
  chevron: '<path d="M9 6l6 6-6 6"/>',
  lock:    '<rect x="5.5" y="10.5" width="13" height="9" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  arrowUp: '<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>',
  coin:    '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 9.5h3.2a1.8 1.8 0 1 1 0 3.6H10a1.8 1.8 0 1 0 0 3.6h3.5"/>',
  door:    '<rect x="6" y="3.5" width="10" height="17" rx="1"/><circle cx="13.2" cy="12" r=".9" fill="currentColor" stroke="none"/>',
  lift:    '<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M10 9l2-2 2 2M10 15l2 2 2-2"/>',
  coffee:  '<path d="M5 9h11v5a4.5 4.5 0 0 1-4.5 4.5H9.5A4.5 4.5 0 0 1 5 14z"/><path d="M16 10.5h1.5a2 2 0 0 1 0 4H16"/><path d="M8 5.5c0 1-1 1-1 2M11.5 5.5c0 1-1 1-1 2"/>',
  carry:   '<circle cx="12" cy="5" r="2"/><path d="M6 21l1.5-8h9L18 21"/><path d="M7.5 13l-2-4.5M16.5 13l2-4.5"/>',
  idea:    '<path d="M9 18h6"/><path d="M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.1 1 1.9v.2h5v-.2c0-.8.4-1.4 1-1.9A6 6 0 0 0 12 3z"/>',
  mentor:  '<circle cx="9" cy="7" r="3"/><path d="M4 20c0-2.8 2.2-5 5-5s5 2.2 5 5"/><path d="M16 4.5c1.7.4 3 2 3 3.9s-1.3 3.5-3 3.9"/><path d="M15.5 15c2.3.5 4 2.5 4 5"/>',
  bug:     '<rect x="8" y="8" width="8" height="9" rx="4"/><path d="M12 8V5.5M9 6l-1.5-1.5M15 6l1.5-1.5M6 12H3.5M20.5 12H18M6 16l-2 2M18 16l2 2"/>',
  hero:    '<path d="M12 3l2.2 4.5 5 .7-3.6 3.5.8 5-4.4-2.3-4.4 2.3.8-5-3.6-3.5 5-.7z"/><path d="M12 3v0"/>',
  palm:    '<path d="M12 21V11"/><path d="M12 11c-2-3-6-3-8-1 2 2 5 2 8 1zM12 11c2-3 6-3 8-1-2 2-5 2-8 1zM12 11c-1-3-1-6 0-8 1 2 1 5 0 8z"/>',
  ring:    '<circle cx="9" cy="15" r="4.5"/><circle cx="16" cy="15" r="4.5"/><path d="M12 6l-1.5 3M12 6l1.5 3"/>',
  baby:    '<circle cx="12" cy="8" r="4"/><path d="M6 20c0-4 2.7-6.5 6-6.5s6 2.5 6 6.5"/><path d="M10 8h.01M14 8h.01"/>',
  cake:    '<rect x="4" y="12" width="16" height="8" rx="1.5"/><path d="M4 16h16"/><path d="M8 12V9M12 12V9M16 12V9"/><path d="M8 9c0-1-1-1-1-2M12 9c0-1-1-1-1-2M16 9c0-1-1-1-1-2"/>',
  cross:   '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
  more:    '<circle cx="6" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
  check:   '<path d="M5 12.5l4.5 4.5L19 7"/>',
  plus:    '<path d="M12 5v14M5 12h14"/>',
  upload:  '<path d="M12 16V5"/><path d="M7.5 9.5L12 5l4.5 4.5"/><path d="M4.5 17.5v2a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-2"/>',
  unpaid:  '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5l3.5 2"/>',
  levelup: '<path d="M12 4l7 4v8l-7 4-7-4V8z"/><path d="M12 11l3-1.7M12 11l-3-1.7M12 11v4"/>',
  hub:     '<circle cx="12" cy="5" r="2.2"/><circle cx="5.5" cy="17" r="2.2"/><circle cx="18.5" cy="17" r="2.2"/><path d="M12 7.2v4M12 11.2L6.7 15.3M12 11.2l5.3 4.1"/>',
  inbox:   '<path d="M4 12h4.5l1.5 3h4l1.5-3H20"/><rect x="4" y="6" width="16" height="14" rx="2"/>',
  building:'<rect x="5" y="3.5" width="14" height="17" rx="1.5"/><path d="M9 8h1.2M13.8 8H15M9 12h1.2M13.8 12H15M9 16h1.2M13.8 16H15"/>',
  excel:   '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 8l8 8M16 8l-8 8"/>',
  pulse:   '<path d="M3 12h4l2-7 4 14 2-7h6"/>',
  send:    '<path d="M4.5 12L20 4l-6 16-3-7-6.5-1z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.3 13.3 8.5 15.5 10.7 10.7 15.5 8.5" fill="currentColor" stroke="none"/>',
  sunrise: '<path d="M12 3v3"/><path d="M4.9 8.4l1.8 1.8"/><path d="M19.1 8.4l-1.8 1.8"/><path d="M3 15h2"/><path d="M19 15h2"/><path d="M6 15a6 6 0 0 1 12 0"/><path d="M3 19h18"/>',
  megaphone: '<path d="M3 9v6h3l7 4V5L6 9H3z"/><path d="M17.5 8a4.5 4.5 0 0 1 0 8"/>',
  campus: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M7 10.5V16c0 1.5 2.2 3 5 3s5-1.5 5-3v-5.5"/><path d="M21 8v6"/>',
  laptop: '<rect x="4.5" y="5.5" width="15" height="9.5" rx="1.5"/><path d="M2.5 19h19"/><path d="M9.5 19l.8-2h3.4l.8 2"/>',
  monitor: '<rect x="4" y="4.5" width="16" height="11" rx="1.5"/><path d="M9 19.5h6M12 15.5v4"/>',
  headphones: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/>',
  camera: '<rect x="3" y="7" width="14" height="11" rx="2"/><path d="M17 10.5l4-2.5v9l-4-2.5"/><circle cx="10" cy="12.5" r="3"/>',
  mouse: '<rect x="7" y="3.5" width="10" height="17" rx="5"/><path d="M12 3.5v6"/>',
  kanban: '<rect x="3" y="4" width="6" height="16" rx="1.5"/><rect x="9.5" y="4" width="6" height="10" rx="1.5"/><rect x="16" y="4" width="6" height="13" rx="1.5"/>',
  minus: '<path d="M5 12h14"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 4v2.2M12 17.8V20M4 12h2.2M17.8 12H20M6.3 6.3l1.5 1.5M16.2 16.2l1.5 1.5M6.3 17.7l1.5-1.5M16.2 7.8l1.5-1.5"/>',
  edit: '<path d="M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z"/><path d="M13.5 6.5l3 3"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5l3.5 2"/>',
  tomato: '<path d="M12 8.5c-4 0-6.5 3-6.5 6.5A6.5 6.5 0 0 0 12 21.5 6.5 6.5 0 0 0 18.5 15c0-3.5-2.5-6.5-6.5-6.5z"/><path d="M12 8.5V5.5"/><path d="M8.5 6c1.2-1.3 2.4-1.8 3.5-1.8s2.3.5 3.5 1.8"/>',
  play: '<path d="M7.5 4.8v14.4a1 1 0 0 0 1.5.87l12-7.2a1 1 0 0 0 0-1.74l-12-7.2a1 1 0 0 0-1.5.87z" fill="currentColor" stroke="none"/>',
  pause: '<rect x="6" y="4.5" width="4.5" height="15" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.5" y="4.5" width="4.5" height="15" rx="1.2" fill="currentColor" stroke="none"/>',
  grid: '<rect x="3.5" y="3.5" width="7.5" height="7.5" rx="1.3"/><rect x="13" y="3.5" width="7.5" height="7.5" rx="1.3"/><rect x="3.5" y="13" width="7.5" height="7.5" rx="1.3"/><rect x="13" y="13" width="7.5" height="7.5" rx="1.3"/>',
  list: '<circle cx="4.5" cy="6" r="1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="4.5" cy="18" r="1" fill="currentColor" stroke="none"/><path d="M8.5 6h12M8.5 12h12M8.5 18h12"/>',
  sun: '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2.5M12 19v2.5M4.2 4.2l1.8 1.8M18 18l1.8 1.8M2.5 12h2.5M19 12h2.5M4.2 19.8l1.8-1.8M18 6l1.8-1.8"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  sidebar: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><rect class="wl-sidebar-fill" x="3.5" y="5" width="6.5" height="14" rx="2.5" fill="currentColor" stroke="none"/>',
  /* Clipboard-with-checkmark — replaces 'radar' for Surveys, which
     previously duplicated 360° Review's icon (same glyph, two unrelated
     nav items) and didn't read as "survey" anyway. */
  survey: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3.5h6a1 1 0 0 1 1 1V6H8V4.5a1 1 0 0 1 1-1z"/><path d="M8.5 11.5l1.5 1.5 3-3M8.5 16.5h7"/>',
  /* Three-circle cluster — a distinct "team/group" glyph (as opposed to
     'people', the two-avatar icon already used for Directory/HR-Employees'
     individual-person listings). */
  team: '<circle cx="12" cy="7" r="3"/><circle cx="6.5" cy="16" r="3"/><circle cx="17.5" cy="16" r="3"/>',
  /* Small "half card / full card" width previews (business/dashboard-layout.html) */
  widthhalf: '<rect x="3" y="6" width="8" height="12" rx="1.5"/><rect x="13" y="6" width="8" height="12" rx="1.5" fill="currentColor" stroke="none" opacity="0.32"/>',
  widthfull: '<rect x="3" y="6" width="18" height="12" rx="1.5"/>',
  /* Baholash shkalasi (rating survey) — yulduzcha, bo'sh va to'liq holat
     (fill orqali). */
  star: '<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
  starfill: '<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="currentColor" stroke="none"/>',
  /* 3x3 nuqta-panjara — Ubuntu/GNOME "Show Applications"/macOS Launchpad
     belgisi bilan bir xil naqsh (2026-08-10, davomi #30) — sidebar
     pastidagi "barcha bo'limlar" ochuvchi tugma uchun. Mavjud `grid`
     (2x2 to'rtburchak, dashlayout/ko'rinish-almashtirgichda ishlatiladi)
     dan ATAYLAB farqli, ikkalasi bir xil joyda yonma-yon turgani uchun
     chalkashmasligi kerak. */
  appgrid: '<circle cx="6" cy="6" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="6" r="1.7" fill="currentColor" stroke="none"/><circle cx="18" cy="6" r="1.7" fill="currentColor" stroke="none"/><circle cx="6" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="6" cy="18" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="18" r="1.7" fill="currentColor" stroke="none"/><circle cx="18" cy="18" r="1.7" fill="currentColor" stroke="none"/>',
  /* Klassik telefon-trubka — profil wizard'ining yangi "Aloqa
     ma'lumotlari" bosqichi uchun (2026-08-10, davomi #32). */
  phone: '<path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C11.5 21 3 12.5 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1z"/>',
  /* Til-almashtirish tugmasi (2026-08-10, davomi #33) — topbar'dagi
     eski 3-tugmali UZ/RU/EN blokini almashtiradi (bitta ikonka, bosilganda
     tanlanadigan dropdown ochiladi). */
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.6 2.4 4 5.6 4 9s-1.4 6.6-4 9c-2.6-2.4-4-5.6-4-9s1.4-6.6 4-9z"/>',
  /* Pomodoro-kartaning burchak-tutqichlaridagi o'lchamni o'zgartirish
     belgisi — klassik uch-chiziqli "resize grip" naqshi. */
  resize: '<path d="M20 4L4 20M20 11.5L11.5 20M20 19L19 20"/>',
  /* Tasks (Kanban) bo'limi (2026-08-11) — uch qatorli checklist, ikkitasi
     belgilangan. Mavjud `kanban` ikonkasi allaqachon `projects`/
     `dashboard-layout` tomonidan band bo'lgani uchun yangi glif. */
  checklist: '<rect x="3.5" y="4.5" width="4.5" height="4.5" rx="1.2"/><path d="M4.6 6.75l0.9 0.9 1.7-1.7"/><path d="M10.5 6.75h10"/><rect x="3.5" y="10.75" width="4.5" height="4.5" rx="1.2"/><path d="M4.6 13l0.9 0.9 1.7-1.7"/><path d="M10.5 13h10"/><rect x="3.5" y="17" width="4.5" height="4.5" rx="1.2"/><path d="M10.5 19.25h10"/>',
  /* Rassom paletasi — Kanban ustunining rang-picker tugmasi uchun
     (2026-08-12). Bosh barmoq uchun kesik + 3 ta "bo'yoq" nuqta. */
  palette: '<path d="M12 4c-4.4 0-8 3.4-8 7.6 0 4.1 3.4 7.4 7.5 7.4.9 0 1.6-.7 1.6-1.6 0-.4-.2-.8-.4-1.1-.3-.3-.2-.9.2-1.1.6-.3 1-1 1-1.7 0-.5-.2-1-.6-1.3.5-.4.9-1 .9-1.7C20 7.6 16.6 4 12 4z"/><circle cx="8.3" cy="10.5" r="1.1" fill="currentColor" stroke="none"/><circle cx="12" cy="8.3" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.7" cy="10.5" r="1.1" fill="currentColor" stroke="none"/>',
  /* Umumiy "yorliq/manba" belgisi — loyihaning tashqi tizimdan (masalan
     Jira) import qilinganini bildiruvchi karta-belgisi uchun (2026-08-12).
     ATAYLAB generik shakl — biror tashqi brend logotipini takrorlamaydi. */
  tag: '<path d="M3 12.5V6a2 2 0 0 1 2-2h6.5a2 2 0 0 1 1.4.6l7 7a2 2 0 0 1 0 2.8l-6.5 6.5a2 2 0 0 1-2.8 0l-7-7A2 2 0 0 1 3 12.5z"/><circle cx="8" cy="8" r="1.3" fill="currentColor" stroke="none"/>',
};

function wlIcon(name, cls) {
  return `<svg class="${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${WL_ICONS[name] || ''}</svg>`;
}

/* Tasks (Kanban) — yo'nalish taksonomiyasi, task-board.html VA bosh
   sahifadagi "Menga biriktirilgan vazifalar" karta-modali ikkalasida
   ham ishlatiladi (2026-08-12), shuning uchun umumiy app.js'da. */
const WL_DIRECTIONS = ['frontend', 'backend', 'design', 'qa', 'devops', 'other'];
const WL_DIRECTION_CHIP = { frontend: 'blue', backend: 'green', design: 'rose', qa: 'amber', devops: 'primary', other: 'slate' };

function wlAvatar(emp, size) {
  const pal = emp.pal || '';
  /* Sized inline (not via a fixed .sz-NN class enum) so any pixel size works
     reliably — an unmatched .sz-NN class silently applies no width/height,
     which leaves the <img> (width/height:100%) to blow up to its natural size. */
  const sizeStyle = `width:${size}px; height:${size}px; font-size:${Math.round(size * 0.34)}px;`;
  if (emp.photo) {
    const safeName = (emp.name || '').replace(/'/g, "\\'");
    return `<div class="avatar has-photo" style="${sizeStyle}" title="${emp.name || ''}" onclick="event.stopPropagation(); wlPreviewAvatar('${emp.photo}', '${safeName}')"><img src="${emp.photo}" alt="${emp.name || ''}"></div>`;
  }
  return `<div class="avatar ${pal}" style="${sizeStyle}">${emp.initials}</div>`;
}

/* Click a photo avatar anywhere -> large circular preview lightbox */
function wlPreviewAvatar(photo, name) {
  let lb = document.getElementById('wl-avatar-lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'wl-avatar-lightbox';
    lb.className = 'modal-overlay avatar-lightbox';
    lb.innerHTML = `
      <div class="avatar-lightbox-inner">
        <button class="avatar-lightbox-close" id="wl-avatar-lightbox-close">&times;</button>
        <img id="wl-avatar-lightbox-img" src="" alt="">
        <div class="avatar-lightbox-name" id="wl-avatar-lightbox-name"></div>
      </div>
    `;
    document.body.appendChild(lb);
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('open'); });
    lb.querySelector('#wl-avatar-lightbox-close').onclick = () => lb.classList.remove('open');
  }
  lb.querySelector('#wl-avatar-lightbox-img').src = photo;
  lb.querySelector('#wl-avatar-lightbox-name').textContent = name;
  lb.classList.add('open');
}

const WL_NAV = [
  { section: 'nav_section_main', items: [
    { key: 'home', label: 'nav_home', icon: 'home', href: 'index.html' },
    { key: 'news', label: 'nav_news', icon: 'megaphone', href: 'news.html' },
  ]},
  { section: 'nav_section_people', items: [
    { key: 'directory', label: 'nav_directory', icon: 'people', href: 'directory.html' },
    { key: 'badges', label: 'nav_badges', icon: 'badge', href: 'badges.html' },
    { key: 'certificates', label: 'nav_certificates', icon: 'cert', href: 'certificates.html' },
    { key: 'three-sixty', label: 'nav_three_sixty', icon: 'radar', href: 'three-sixty.html' },
  ]},
  { section: 'nav_section_growth', items: [
    { key: 'vacancies', label: 'nav_vacancies', icon: 'vacancy', href: 'vacancies.html' },
    { key: 'learn', label: 'nav_learn', icon: 'campus', href: 'learn.html' },
  ]},
  { section: 'nav_section_surveys', items: [
    { key: 'surveys', label: 'nav_surveys', icon: 'survey', href: 'surveys.html' },
    { key: 'ideas', label: 'nav_ideas', icon: 'idea', href: 'ideas.html' },
  ]},
  { section: 'nav_section_life', items: [
    { key: 'calendar', label: 'nav_calendar', icon: 'calendar', href: 'calendar.html' },
    { key: 'rooms', label: 'nav_rooms', icon: 'room', href: 'rooms.html' },
    { key: 'life-events', label: 'nav_life_events', icon: 'events', href: 'life-events.html' },
    { key: 'discounts', label: 'nav_discounts', icon: 'discount', href: 'discounts.html' },
    { key: 'my-equipment', label: 'nav_my_equipment', icon: 'laptop', href: 'my-equipment.html' },
  ]},
  { section: 'nav_section_tools', items: [
    { key: 'copilot', label: 'nav_copilot', icon: 'copilot', href: 'copilot.html' },
    { key: 'hub', label: 'nav_hub', icon: 'hub', href: 'company-hub.html' },
    { key: 'tasks', label: 'nav_tasks', icon: 'checklist', href: 'tasks.html' },
  ]},
  { section: 'nav_section_hr', items: [
    { key: 'hr-inbox', label: 'nav_hr_inbox', icon: 'inbox', href: 'hr-inbox.html' },
    { key: 'hr-scenarios', label: 'nav_hr_scenarios', icon: 'onboard', href: 'hr-scenarios.html' },
    { key: 'hr-employees', label: 'nav_hr_employees', icon: 'people', href: 'hr-employees.html' },
    { key: 'hr-teams', label: 'owner_nav_teams', icon: 'team', href: 'hr-teams.html' },
    { key: 'hr-surveys', label: 'owner_nav_surveys', icon: 'survey', href: 'hr-surveys.html' },
    { key: 'hr-reminders', label: 'nav_hr_reminders', icon: 'bell', href: 'hr-reminders.html' },
    { key: 'hr-recruiting', label: 'nav_hr_recruiting', icon: 'search', href: 'hr-recruiting.html' },
    { key: 'hr-calendar', label: 'nav_hr_calendar', icon: 'calendar', href: 'hr-calendar.html' },
  ]},
  { section: 'nav_section_accounting', items: [
    { key: 'hr-payroll', label: 'nav_hr_payroll', icon: 'coin', href: 'hr-payroll.html' },
  ]},
  { section: 'nav_section_leadership', items: [
    { key: 'projects', label: 'nav_projects', icon: 'kanban', href: 'projects.html' },
    { key: 'reports', label: 'nav_reports', icon: 'excel', href: 'reports.html' },
    { key: 'security-cameras', label: 'nav_cameras', icon: 'camera', href: 'security-cameras.html' },
  ]},
];

/* Compass-spin loader — one visual language for every wait in the platform:
   page loads, saves, updates, deletes. wlLoaderOn/Off give manual control
   (e.g. wrap a save action); wlPageLoadFlash briefly flashes it on page
   entry; wlWithLoader wraps a callback with a minimum "processing" beat. */
function wlLoaderOn() {
  let ov = document.getElementById('wl-page-loader');
  if (!ov) {
    ov = document.createElement('div');
    ov.className = 'wl-loader-overlay';
    ov.id = 'wl-page-loader';
    ov.innerHTML = `<div class="wl-loader-box"><div class="wl-loader-compass">${wlIcon('compass')}</div></div>`;
    document.body.appendChild(ov);
  }
  ov.classList.remove('hide');
  requestAnimationFrame(() => ov.classList.add('show'));
}
function wlLoaderOff() {
  const ov = document.getElementById('wl-page-loader');
  if (!ov) return;
  ov.classList.remove('show');
  ov.classList.add('hide');
  setTimeout(() => ov.remove(), 260);
}
function wlPageLoadFlash() {
  /* If we just arrived here via wlNavigate()'s dim exit-transition (below),
     the previous page was already fully covered by the dim overlay at the
     moment of the hard cut. Re-create it here already "on" (no fade-in) so
     the cut itself is invisible, then ease it out to reveal this page —
     one continuous transition instead of a fade-in-flash-fade-out-instant
     cut-fade-in-flash-fade-out double flash, or a jarring instant pop. */
  if (sessionStorage.getItem('wl_nav_transition')) {
    sessionStorage.removeItem('wl_nav_transition');
    let ov = document.getElementById('wl-page-loader');
    if (!ov) {
      ov = document.createElement('div');
      ov.className = 'wl-loader-overlay show';
      ov.id = 'wl-page-loader';
      ov.innerHTML = `<div class="wl-loader-box"><div class="wl-loader-compass">${wlIcon('compass')}</div></div>`;
      document.body.appendChild(ov);
    }
    setTimeout(wlLoaderOff, 200);
    return;
  }
  wlLoaderOn();
  setTimeout(wlLoaderOff, 340);
}
function wlWithLoader(callback, delay = 450) {
  wlLoaderOn();
  setTimeout(() => { callback(); wlLoaderOff(); }, delay);
}

/* Soft "exit" transition for sidebar navigation: dim + blur the current
   page and show the compass for a beat before the hard page-navigation
   happens, so switching sections doesn't feel like an instant hard cut.
   Plain left-clicks only — Ctrl/Cmd/Shift/Alt-click and middle-click keep
   the browser's normal new-tab behavior. */
function wlNavigate(href) {
  wlLoaderOn();
  sessionStorage.setItem('wl_nav_transition', '1');
  setTimeout(() => { location.href = href; }, 320);
}

document.addEventListener('click', (e) => {
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const link = e.target.closest('.nav-item[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  if (!href || href.startsWith('#') || link.target === '_blank') return;
  e.preventDefault();
  wlNavigate(href);
});

/* Button-level variant for a single action (save/update/delete) — swaps the
   button's content for a small spinning compass and disables it meanwhile. */
function wlBtnLoading(btn, callback, delay = 450) {
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = wlIcon('compass', 'wl-btn-spinner');
  setTimeout(() => {
    callback();
    btn.disabled = false;
    btn.innerHTML = original;
  }, delay);
}

/* Compass Owner module toggle (roles.html, "Bo'limlarni yoqish/o'chirish") —
   stored per-key in localStorage so it has a real, immediate effect on this
   shell's sidebar, without needing a backend. Status: 'active' (default,
   not stored) | 'disabled_temp' | 'removed'. 'home' is never gated. */
function wlModuleStatus(key) {
  try {
    const map = JSON.parse(localStorage.getItem('wl_module_status') || '{}');
    return map[key] || 'active';
  } catch (e) { return 'active'; }
}
function wlSetModuleStatus(key, status) {
  let map = {};
  try { map = JSON.parse(localStorage.getItem('wl_module_status') || '{}'); } catch (e) {}
  if (status === 'active') delete map[key]; else map[key] = status;
  localStorage.setItem('wl_module_status', JSON.stringify(map));
}

/* Collapsible sidebar — shared by Compass (wlRenderShell) and Compass Owner
   (wlRenderOwnerShell), persisted so the state survives navigation between
   these full page loads (there's no SPA state to carry it otherwise). */
function wlApplySidebarCollapsed() {
  const collapsed = localStorage.getItem('wl_sidebar_collapsed') === '1';
  document.querySelector('.shell')?.classList.toggle('sidebar-collapsed', collapsed);
}
function wlToggleSidebar() {
  const collapsed = localStorage.getItem('wl_sidebar_collapsed') === '1';
  localStorage.setItem('wl_sidebar_collapsed', collapsed ? '0' : '1');
  wlApplySidebarCollapsed();
}

/* Sidebar pastidagi ikonka-qatori (2026-08-11, davomi — ikkita oldingi
   urinishdan keyin foydalanuvchi aniq ko'rsatma berdi: "hammasini sidebar
   pastiga tushir, yuqoridagilar bilan bilinar-bilinmas gorizontal chiziq
   bilan ajrat, iconlar doim yonma-yon tursin, sidebar kichraysa ular ham
   shunga mos kichraysin"). Yig'ish/yoyish + "Barcha bo'limlar" (Compass'da)
   + Ro'yxat/Dock almashtirgichi — barchasi shu BITTA qatorda, sidebar'ning
   o'z ICHIDA (pastida, sticky), HAR DOIM gorizontal qator (`flex-direction`
   hech qachon column'ga o'zgarmaydi — collapsed rejimda esa CSS orqali
   ikonkalarning o'zi kichrayadi, qator emas). Uchala qobiq shu BITTA
   umumiy HTML+wiring juftligidan foydalanadi (business-app.js/owner-app.js
   har doim app.js'dan KEYIN yuklanadi) — `withAppgrid` FAQAT Compass'da
   `true` (Business/Owner'da "Barcha bo'limlar" panjarasi yo'q). */
function wlSidebarFooterIconsHtml(withAppgrid) {
  return `
    <div class="sidebar-footer-icons">
      <button class="sidebar-toggle" onclick="wlToggleSidebar()" title="Sidebar'ni yig'ish/yoyish">${wlIcon('sidebar')}</button>
      ${withAppgrid ? `<div class="icon-btn" id="wl-appgrid-btn" title="${wlT('appgrid_hint')}">${wlIcon('appgrid')}</div>` : ''}
      <div class="icon-btn" id="wl-sidebarview-btn" title="${wlT(wlEffectiveSidebarView() === 'dock' ? 'sidebarview_toggle_hint_list' : 'sidebarview_toggle_hint_dock')}">${wlIcon(wlEffectiveSidebarView() === 'dock' ? 'list' : 'grid')}</div>
    </div>`;
}
function wlWireSidebarFooterIcons(withAppgrid) {
  if (withAppgrid) document.getElementById('wl-appgrid-btn').onclick = () => wlOpenAppGrid();
  document.getElementById('wl-sidebarview-btn').onclick = () => wlToggleSidebarView();
}

/* Sidebar "Dock" ko'rinishi (2026-08-10, davomi #26) — `.sidebar-collapsed`
   (kenglik-siqish)dan MUSTAQIL, ikkinchi sidebar-USLUBI: macOS/Ubuntu
   dock'idagi kabi katta, dumaloq-burchakli plitka-iconlar, bo'lim-nomlari/
   matn-yorliqlarsiz (yorliqlar hover-tooltip'ga aylanadi — CSS, styles.css).
   `wlSetTheme`/`wlSetLang`dan farqli — bu FAQAT presentatsion CSS-klass,
   sahifani qayta yuklash shart emas, `wlToggleSidebar()`ning o'zi kabi
   darhol qo'llanadi. */
function wlEffectiveSidebarView() {
  return localStorage.getItem('wl_sidebar_view') === 'dock' ? 'dock' : 'list';
}
function wlApplySidebarView() {
  document.querySelector('.shell')?.classList.toggle('sidebar-dock', wlEffectiveSidebarView() === 'dock');
}
function wlToggleSidebarView() {
  localStorage.setItem('wl_sidebar_view', wlEffectiveSidebarView() === 'dock' ? 'list' : 'dock');
  wlApplySidebarView();
  const btn = document.getElementById('wl-sidebarview-btn');
  if (!btn) return;
  const view = wlEffectiveSidebarView();
  btn.innerHTML = wlIcon(view === 'dock' ? 'list' : 'grid');
  btn.title = wlT(view === 'dock' ? 'sidebarview_toggle_hint_list' : 'sidebarview_toggle_hint_dock');
}

/* Dock-rejimidagi nom-tooltip — ILGARI (davomi #26) `.shell.sidebar-dock
   .nav-item span`ning o'zi CSS orqali `position:absolute` bilan iconning
   o'ng tomoniga "suzib chiqadigan" tooltip sifatida ko'rsatilardi. Root-
   cause (2026-08-10, davomi #30, foydalanuvchi xato sifatida ko'rsatdi —
   "ko'rinma qolayabdi, ichkariga kirib qolayabdi"): `.sidebar`ning o'zi
   `overflow-y: auto` skroll-konteyner (topbar bilan bir xil sticky-skroll
   naqshi) — CSS spetsifikatsiyasiga ko'ra, `overflow-y` "auto"ga
   o'rnatilib `overflow-x` ANIQ belgilanmasa, brauzer `overflow-x`ni HAM
   majburiy "auto" qilib qo'yadi (garchi u yozilmagan/"visible" bo'lishi
   kutilsa ham) — natijada iconning chap-o'ng chegarasidan tashqariga
   chiqishga urinayotgan tooltip sidebar konteynerining o'zi tomonidan
   KESIB TASHLANARDI (ko'rinmay yoki qirqilib qolardi).

   Yechim — "portal" naqshi (loyihada allaqachon o'rnatilgan dinamik-
   modal falsafasining davomi): BITTA umumiy tooltip elementi to'g'ridan-
   to'g'ri <body>ga (hech qanday overflow-cheklovchi ota-onasiz) bir marta
   qo'shiladi, sichqoncha istalgan `.sidebar-dock .nav-item` ustiga
   kelganda `getBoundingClientRect()` orqali ANIQ ekran-koordinatasiga
   `position:fixed` bilan joylashtiriladi — hech qanday ota-ona
   konteynerning overflow'iga bog'liq emas, shu sabab HECH QACHON
   kesilmaydi. Delegatsiya orqali (`document`ga bitta listener) — barcha
   3 qobiqda (Compass/Business/Owner) bir xil ishlaydi, sahifa-xos ulanish
   shart emas. */
function wlEnsureDockTip() {
  if (document.getElementById('wl-dock-tip')) return;
  const el = document.createElement('div');
  el.id = 'wl-dock-tip';
  el.className = 'wl-dock-tip';
  document.body.appendChild(el);
}
document.addEventListener('mouseover', (e) => {
  const item = e.target.closest('.shell.sidebar-dock .nav-item');
  if (!item) return;
  const label = item.querySelector('span:not(.nav-count)');
  if (!label || !label.textContent.trim()) return;
  wlEnsureDockTip();
  const tip = document.getElementById('wl-dock-tip');
  tip.textContent = label.textContent;
  const r = item.getBoundingClientRect();
  tip.style.left = (r.right + 12) + 'px';
  tip.style.top = (r.top + r.height / 2) + 'px';
  tip.classList.add('show');
});
document.addEventListener('mouseout', (e) => {
  const item = e.target.closest('.shell.sidebar-dock .nav-item');
  if (!item) return;
  if (e.relatedTarget && item.contains(e.relatedTarget)) return;
  document.getElementById('wl-dock-tip')?.classList.remove('show');
});

/* "Barcha bo'limlar" — Ubuntu Activities/GNOME Overview, macOS Launchpad
   uslubidagi to'liq-ekran, xiralashtirilgan orqa fon ustida qidiriladigan
   panjara (2026-08-10, davomi #30). FAQAT Compass'ning o'zida (asosiy
   ilova) — Business/Owner'da bo'limlar soni kam, alohida "hammasini
   ko'rsatish" oynasiga ehtiyoj yo'q (foydalanuvchi aniq shunday dedi).
   `WL_NAV` — sidebar'ning O'ZI ishlatadigan xuddi shu manba, plan-ruxsat/
   modul-holat filtri ANIQ bir xil takrorlanadi — panjara sidebar'dan
   HECH QACHON drift qilib ketmaydi. */
function wlEnsureAppGridOverlay() {
  if (document.getElementById('wl-appgrid-overlay')) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="wl-appgrid-overlay" id="wl-appgrid-overlay">
      <div class="wl-appgrid-panel">
        <div class="wl-appgrid-head">
          <div class="wl-appgrid-search">
            ${wlIcon('search')}
            <input type="text" id="wl-appgrid-search-input" placeholder="${wlT('appgrid_search_ph')}">
          </div>
          <div class="icon-btn" id="wl-appgrid-close">${wlIcon('close')}</div>
        </div>
        <div class="wl-appgrid-body" id="wl-appgrid-body"></div>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  document.getElementById('wl-appgrid-close').onclick = wlCloseAppGrid;
  document.getElementById('wl-appgrid-overlay').addEventListener('click', (e) => {
    if (e.target.id === 'wl-appgrid-overlay') wlCloseAppGrid();
  });
  document.getElementById('wl-appgrid-search-input').addEventListener('input', (e) => wlRenderAppGrid(e.target.value));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('wl-appgrid-overlay')?.classList.contains('show')) wlCloseAppGrid();
  });
}
function wlRenderAppGrid(filterText) {
  const q = (filterText || '').trim().toLowerCase();
  /* `#wl-appgrid-body` — 2-ustunli grid-konteyner (2026-08-11'da qayta
     ko'rib chiqildi): har bo'lim endi o'zining chegaralangan KARTASIGA
     ega (`.wl-appgrid-section-card`), 1-bo'lim va 2-bo'lim yonma-yon
     bitta qatorni to'ldiradi, keyingi bo'limlar pastga qarab yangi
     qator(lar) sifatida davom etadi — oldingi "bitta uzluksiz oqim"
     yondashuvi (davomi #30) o'rniga, foydalanuvchi aniq shu ko'rinishni
     so'radi. Har karta ICHIDA plitkalar o'zining kichikroq panjarasida. */
  const html = WL_NAV.map(sec => {
    const items = sec.items.filter(it => {
      if (it.key !== 'home' && !wlHasPlanAccess(it.key)) return false;
      const status = it.key === 'home' ? 'active' : wlModuleStatus(it.key);
      if (status === 'removed') return false;
      if (q && !wlT(it.label).toLowerCase().includes(q)) return false;
      return true;
    });
    if (!items.length) return '';
    return `
      <div class="wl-appgrid-section-card">
        <div class="wl-appgrid-section-title">${wlT(sec.section)}</div>
        <div class="wl-appgrid-section-tiles">
          ${items.map(it => `
            <a class="wl-appgrid-tile" href="${it.href}">
              <span class="wl-appgrid-tile-ico">${wlIcon(it.icon)}</span>
              <span class="wl-appgrid-tile-lbl">${wlT(it.label)}</span>
            </a>
          `).join('')}
        </div>
      </div>`;
  }).join('');
  document.getElementById('wl-appgrid-body').innerHTML = html || `<p class="muted" style="grid-column:1/-1; text-align:center; padding:60px 0;">${wlT('appgrid_empty')}</p>`;
}
function wlOpenAppGrid() {
  wlEnsureAppGridOverlay();
  document.getElementById('wl-appgrid-search-input').value = '';
  wlRenderAppGrid('');
  document.getElementById('wl-appgrid-overlay').classList.add('show');
  setTimeout(() => document.getElementById('wl-appgrid-search-input')?.focus(), 60);
}
function wlCloseAppGrid() {
  document.getElementById('wl-appgrid-overlay')?.classList.remove('show');
}

/* Topbar'dagi "bugungi sana" chip'i uchun to'liq oy/hafta-kun nomlari —
   WL_DICT'dagi hrcal_dow_* qisqartmalar (Du/Se/...) jadval-sarlavhasi
   uchun mo'ljallangan, bu yerda esa "chiroyli formatda" to'liq nom kerak
   (masalan "Dushanba", "Понедельник", "Monday") — shu sabab alohida
   massiv sifatida saqlanadi. Rus tilida oy nomi kelishik shakli bilan
   ("10 avgust" emas, "10 августа"), shu uchun til bo'yicha format ham
   farqlanadi (wlTodayNiceDate). */
const WL_WEEKDAY_NAMES = {
  uz: ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'],
  ru: ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
};
const WL_MONTH_NAMES = {
  uz: ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'Iyun', 'Iyul', 'Avgust', 'Sentabr', 'Oktabr', 'Noyabr', 'Dekabr'],
  ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
function wlTodayNiceDate() {
  const d = new Date();
  const weekday = (WL_WEEKDAY_NAMES[WL_LANG] || WL_WEEKDAY_NAMES.uz)[d.getDay()];
  const month = (WL_MONTH_NAMES[WL_LANG] || WL_MONTH_NAMES.uz)[d.getMonth()];
  const day = d.getDate();
  if (WL_LANG === 'en') return `${weekday}, ${month} ${day}`;
  if (WL_LANG === 'ru') return `${weekday}, ${day} ${month}`;
  return `${weekday}, ${day}-${month}`;
}

function wlRenderShell(activeKey, crumbKey) {
  wlPageLoadFlash();
  if (typeof wlSyncEventNews === 'function') wlSyncEventNews();
  const me = wlEmployee(WL_ME_ID);
  const unseenNewsCount = (typeof WL_NEWS !== 'undefined') ? WL_NEWS.filter(p => !wlNewsSeenIds().includes(p.id)).length : 0;

  const sections = WL_NAV.map(sec => {
    const itemsHtml = sec.items.map(it => {
      // Subscription-plan ceiling (Compass Owner, wlHasPlanAccess()) applies before
      // wlModuleStatus() — a key outside the org's current plan never shows, no
      // matter what Compass Business's own modules.html has it set to.
      if (it.key !== 'home' && !wlHasPlanAccess(it.key)) return '';
      const status = it.key === 'home' ? 'active' : wlModuleStatus(it.key);
      if (status === 'removed') return '';
      const disabled = status === 'disabled_temp';
      return `
      <a class="nav-item ${it.key === activeKey ? 'active' : ''} ${disabled ? 'disabled' : ''}" href="${disabled ? '#' : it.href}" ${disabled ? `onclick="return false;" title="${wlT('module_status_disabled_temp')}"` : ''}>
        ${wlIcon(it.icon)}
        <span data-i18n="${it.label}"></span>
        ${it.key === 'news' && unseenNewsCount > 0 && !disabled ? `<span class="nav-count accent">${unseenNewsCount}</span>` : ''}
      </a>`;
    }).join('');
    if (!itemsHtml.trim()) return '';
    return `
    <div class="nav-section">
      <div class="nav-section-title" data-i18n="${sec.section}"></div>
      ${itemsHtml}
    </div>`;
  }).join('');

  const sidebar = document.getElementById('wl-sidebar');
  if (sidebar) {
    sidebar.innerHTML = `
      <div class="brand">
        <div class="brand-mark"><img src="images/main_icon.svg" alt="Compass"></div>
        <div class="brand-text">
          <div class="brand-name">Compass</div>
          <div class="brand-sub">${WL_COMPANY.name} portali</div>
        </div>
      </div>
      ${sections}
      ${wlSidebarFooterIconsHtml(true)}
      <div class="sidebar-footer"><strong>${WL_COMPANY.name}</strong> &middot; Compass platformasi</div>
    `;
    wlApplySidebarCollapsed();
    wlApplySidebarView();
    sidebar.querySelector('.nav-item.active')?.scrollIntoView({ block: 'center' });
    wlWireSidebarFooterIcons(true);
  }

  const topbar = document.getElementById('wl-topbar');
  if (topbar) {
    topbar.innerHTML = `
      <div class="topbar-left">
        <div class="crumbs" data-i18n="${crumbKey || 'dash_title'}"></div>
        <div class="wl-today-chip" title="${wlT('today_full_hint')}">${wlIcon('calendar', 'ico-xs')}<span>${wlTodayNiceDate()}</span></div>
      </div>
      <div class="topbar-right">
        <div class="icon-btn" id="wl-lang-btn" title="${wlT('lang_toggle_hint')}">${wlIcon('globe')}</div>
        <div class="icon-btn" id="wl-theme-btn" title="${wlT('theme_toggle_hint')}">${wlIcon(wlEffectiveTheme() === 'dark' ? 'sun' : 'moon')}</div>
        <div class="wl-pomo-btn" id="wl-pomo-btn" title="Pomodoro">
          <span class="wl-pomo-ico"><img src="images/pomodoro.png" alt="Pomodoro"></span>
        </div>
        <div class="icon-btn" id="wl-notif-btn">${wlIcon('bell')}<span class="dot" id="wl-notif-dot" style="display:none;"></span></div>
        <div class="user-chip" id="wl-user-chip" title="${wlT('account_chip_hint')}">
          ${wlAvatar(me, 32)}
          <div class="meta">
            <div class="name">${me.name}</div>
            <div class="role">${wlRoleOf(me)}</div>
          </div>
        </div>
        <div class="topbar-endgroup">
          <div class="icon-btn" id="wl-switch-user-btn" title="${wlT('switch_user_hint')}">${wlIcon('refresh')}</div>
          <div class="icon-btn" title="Chiqish" onclick="wlLogout()">${wlIcon('door')}</div>
        </div>
      </div>
    `;

    document.getElementById('wl-lang-btn').onclick = (e) => wlToggleLangMenu(e.currentTarget);
    document.getElementById('wl-theme-btn').onclick = () => wlToggleTheme();
    /* Avatar+ism kartochkasi endi to'g'ridan-to'g'ri Account sahifasiga
       olib boradi (sidebar'da o'z havolasi yo'q — FAQAT shu yerdan
       ochiladi, foydalanuvchi aniq shunday so'radi). Eski "boshqa xodim
       nomidan kirish" (demo/test uchun) funksiyasi yo'qolmaydi — alohida
       kichik tugmaga ko'chirildi (wl-switch-user-btn) — bu tugma endi
       "Chiqish"ning yonida, oxirida joylashadi (2026-08-10, davomi #33,
       foydalanuvchi aniq shunday so'radi). */
    document.getElementById('wl-user-chip').onclick = () => { location.href = 'account.html'; };
    document.getElementById('wl-switch-user-btn').onclick = () => wlOpenModal('wl-switch-user-modal');
  }

  wlInitUserSwitcher();
  wlInitNotifBell();

  wlInitMoodWidget();
  wlInitNewsBubbles();
  wlInitPomodoro();
  wlApplyProfileGate(activeKey);
  wlApplyI18n();
}

/* ============================================================
   Profil-qulf — xodimning profili WL_PROFILE_THRESHOLD.pct'dan past
   bo'lsa, sidebar'dagi HAR BIR bo'lim va sahifa tanasidagi HAR BIR
   tugma bosilmay qoladi (foydalanuvchi aniq shunday so'radi) — faqat
   topbar'dagi avatar+ism kartochkasi ishlaydi (yonib-o'chib turadi,
   Account sahifasiga olib boradi). account.html'ning O'ZIDA albatta
   qulflanmaydi — aks holda hech kim uni ocholmay qolardi.
   ============================================================ */
function wlApplyProfileGate(activeKey) {
  const page = document.querySelector('main.page');
  const chip = document.getElementById('wl-user-chip');
  const ok = activeKey === 'account' || wlProfileGateOk(WL_ME_ID);

  if (page) {
    page.style.pointerEvents = ok ? '' : 'none';
    page.style.opacity = ok ? '' : '.45';
    page.style.filter = ok ? '' : 'grayscale(.5)';
    let banner = document.getElementById('wl-gate-banner');
    if (!ok) {
      if (!banner) {
        banner = document.createElement('div');
        banner.id = 'wl-gate-banner';
        banner.className = 'wl-gate-banner';
        page.insertBefore(banner, page.firstChild);
      }
      banner.innerHTML = `${wlIcon('lock')} <span>${wlT('gate_banner_text').replace('{pct}', WL_PROFILE_THRESHOLD.pct)}</span> <button type="button" class="btn sm primary" onclick="location.href='account.html'">${wlT('gate_banner_btn')}</button>`;
    } else if (banner) {
      banner.remove();
    }
  }
  document.querySelectorAll('.sidebar .nav-item').forEach(a => {
    if (ok) { a.classList.remove('wl-gate-disabled'); a.onclick = null; return; }
    a.classList.add('wl-gate-disabled');
    a.onclick = (e) => { e.preventDefault(); wlToast(wlT('gate_locked_toast')); location.href = 'account.html'; };
  });
  if (chip) chip.classList.toggle('wl-gate-pulse', !ok);
}

/* Click-to-browse + drag&drop wiring for any file-drop zone. onFile(file) fires
   on both a real file picker selection and a drop. */
function wlSetupFileZone(zoneEl, inputEl, onFile) {
  zoneEl.addEventListener('click', () => inputEl.click());
  zoneEl.addEventListener('dragover', (e) => { e.preventDefault(); zoneEl.classList.add('drag-over'); });
  zoneEl.addEventListener('dragleave', () => zoneEl.classList.remove('drag-over'));
  zoneEl.addEventListener('drop', (e) => {
    e.preventDefault();
    zoneEl.classList.remove('drag-over');
    if (e.dataTransfer.files.length) { inputEl.files = e.dataTransfer.files; onFile(e.dataTransfer.files[0]); }
  });
  inputEl.addEventListener('change', () => { if (inputEl.files.length) onFile(inputEl.files[0]); });
}

function wlLogout() {
  localStorage.removeItem('wl_mood_' + wlToday());
  sessionStorage.removeItem('wl_mood_panel_shown');
  location.href = 'login.html';
}

function wlToday() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function wlToast(msg) {
  let t = document.getElementById('wl-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'wl-toast';
    t.style.cssText = 'position:fixed;bottom:96px;right:22px;background:#17152b;color:#fff;padding:12px 18px;border-radius:10px;font-size:13px;font-weight:600;box-shadow:0 10px 26px rgba(0,0,0,.25);z-index:200;max-width:320px;line-height:1.4;opacity:0;transform:translateY(8px);transition:opacity .22s ease, transform .22s cubic-bezier(.34,1.56,.64,1);';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => {
    t.style.opacity = '1';
    t.style.transform = 'translateY(0)';
  });
  clearTimeout(t._timer);
  t._timer = setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateY(8px)';
  }, 3500);
}

/* Floating mood check-in — bottom-right FAB + panel.
   Auto-opens once per browser session if today's mood isn't answered yet, and stays
   open (no dismiss) until a mood is picked. After that, the FAB re-opens it anytime to change. */
function wlMoodEmoji(mood) {
  return mood === 'sad' ? '😞' : mood === 'mid' ? '😐' : mood === 'happy' ? '😊' : '🙂';
}

function wlInitMoodWidget() {
  if (document.getElementById('wl-mood-fab')) return;
  const today = wlToday();
  const saved = localStorage.getItem('wl_mood_' + today);

  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <button class="wl-mood-fab" id="wl-mood-fab" title="Bugungi kayfiyat">${wlMoodEmoji(saved)}</button>
    <div class="wl-mood-panel" id="wl-mood-panel">
      <div class="wl-mood-head">
        <span data-i18n="mood_panel_title"></span>
        <button class="modal-close" id="wl-mood-close" style="${saved ? '' : 'visibility:hidden;'}">&times;</button>
      </div>
      <div class="mood-row">
        <div class="mood-opt lg ${saved === 'sad' ? 'selected' : ''}" data-mood="sad">😞<span class="lbl">Xafa</span></div>
        <div class="mood-opt lg ${saved === 'mid' ? 'selected' : ''}" data-mood="mid">😐<span class="lbl">O'rtacha</span></div>
        <div class="mood-opt lg ${saved === 'happy' ? 'selected' : ''}" data-mood="happy">😊<span class="lbl">Hursand</span></div>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);

  const fab = document.getElementById('wl-mood-fab');
  const panel = document.getElementById('wl-mood-panel');
  const closeBtn = document.getElementById('wl-mood-close');

  fab.onclick = () => panel.classList.toggle('open');
  closeBtn.onclick = () => panel.classList.remove('open');

  panel.querySelectorAll('.mood-opt').forEach(opt => {
    opt.onclick = () => {
      panel.querySelectorAll('.mood-opt').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      const mood = opt.dataset.mood;
      localStorage.setItem('wl_mood_' + today, mood);
      fab.textContent = wlMoodEmoji(mood);
      closeBtn.style.visibility = 'visible';
      panel.classList.remove('open');
      if (mood === 'sad') {
        const rm = wlEmployee(wlEmployee(WL_ME_ID).rm);
        wlToast(`Sizga RM'ingiz ${rm ? rm.name : 'RM'} tez orada yozadi — hammasi yaxshi bo'ladi.`);
      }
    };
  });

  if (!saved && !sessionStorage.getItem('wl_mood_panel_shown')) {
    panel.classList.add('open');
  }
  sessionStorage.setItem('wl_mood_panel_shown', '1');
}

/* Pomodoro — topbar tomato icon is just a running/green blink indicator; the
   live MM:SS + controls live in the floating .wl-pomo-card (top-right,
   visible only while a session is running). Local-only, no backend: state
   lives in localStorage keyed per-employee (wl_pomodoro_<id>, same
   per-user-scoping convention as news-seen state) so switching the demo user
   doesn't bleed one person's timer into another's. Stored as a real end
   timestamp (not a tick counter) so the countdown stays accurate across page
   navigations — this is a multi-page app, every click reloads the JS. Pausing
   freezes the remaining time (`remainingMs`) instead of an end timestamp,
   since there's nothing to count down to until resumed. */
function wlPomodoroKey() { return 'wl_pomodoro_' + WL_ME_ID; }
/* `active` = a cycle has been started and not yet cancelled/reset — this (not
   `running`) is what decides whether the floating card is shown, so the card
   stays open across the work<->break auto-advance instead of disappearing
   every time a phase ends and needing the topbar icon clicked again to bring
   it back. `dismissed` = the user manually closed the card with its own ×
   (independent of active — the timer keeps running in the background,
   tracked via localStorage same as always; only a fresh "Boshlash" un-hides
   it). Both reset to their defaults on wlPomodoroReset(). */
/* cardW — kartaning joriy kengligi (resize-tutqichlar orqali o'zgaradi,
   balandlik esa kontent-reflow orqali o'zi hisoblanadi). posX/posY —
   sudrab ko'chirilgandan keyingi aniq ekran-koordinata (piksel); null
   bo'lsa karta standart burchagida (`top:76px; right:24px`) qoladi. */
function wlPomodoroDefaults() { return { workMin: 25, breakMin: 5, longBreakMin: 15, sessionsUntilLong: 4, running: false, paused: false, active: false, dismissed: false, mode: 'work', endAt: null, remainingMs: null, completedSessions: 0, cardW: 272, posX: null, posY: null }; }
function wlPomodoroState() {
  try {
    const s = JSON.parse(localStorage.getItem(wlPomodoroKey()));
    return s ? { ...wlPomodoroDefaults(), ...s } : wlPomodoroDefaults();
  } catch (e) { return wlPomodoroDefaults(); }
}
function wlSavePomodoroState(state) { localStorage.setItem(wlPomodoroKey(), JSON.stringify(state)); }
function wlPomodoroDurationFor(mode, state) {
  if (mode === 'work') return state.workMin;
  if (mode === 'longBreak') return state.longBreakMin;
  return state.breakMin;
}
function wlPomodoroModeLabel(mode) {
  return wlT(mode === 'work' ? 'pomo_work_label' : mode === 'longBreak' ? 'pomo_longbreak_label' : 'pomo_break_label');
}
/* 'work' gets the rose treatment everywhere (ring/chip/primary button); both
   break kinds share the same green "resting" treatment. */
function wlPomodoroModeClass(mode) { return mode === 'work' ? 'work' : 'rest'; }

/* Setup-view "Boshlash" — reads the duration fields (only present in that
   view) then hands off to wlPomodoroBeginPhase() for the actual countdown
   start. */
function wlPomodoroStart() {
  const state = wlPomodoroState();
  state.workMin = Math.max(1, parseInt(document.getElementById('wl-pomo-work').value, 10) || state.workMin);
  state.breakMin = Math.max(1, parseInt(document.getElementById('wl-pomo-break').value, 10) || state.breakMin);
  state.longBreakMin = Math.max(1, parseInt(document.getElementById('wl-pomo-longbreak').value, 10) || state.longBreakMin);
  state.sessionsUntilLong = Math.max(1, parseInt(document.getElementById('wl-pomo-sessions').value, 10) || state.sessionsUntilLong);
  wlSavePomodoroState(state);
  wlCloseModal('wl-pomodoro-modal');
  wlPomodoroBeginPhase();
}
/* Core countdown-start, shared by the setup view's "Boshlash" (after it
   saves the duration fields above) and the card/idle-view "Boshlash next
   phase" (which has no fields to read — it just continues with whatever
   durations are already saved). Also (re)marks the cycle active and un-hides
   a previously-dismissed card, since starting is a deliberate re-engagement. */
function wlPomodoroBeginPhase() {
  const state = wlPomodoroState();
  state.running = true;
  state.paused = false;
  state.active = true;
  state.dismissed = false;
  state.remainingMs = null;
  state.endAt = Date.now() + wlPomodoroDurationFor(state.mode, state) * 60000;
  wlSavePomodoroState(state);
  wlPomodoroTick();
}
/* Full cancel — stops the current phase and closes the card/cycle entirely
   (unlike a phase simply finishing, which leaves the cycle active). Session
   progress (completedSessions/mode) is left untouched, same as before —
   only wlPomodoroReset() wipes that. */
function wlPomodoroStop() {
  const state = wlPomodoroState();
  state.running = false;
  state.paused = false;
  state.active = false;
  state.dismissed = false;
  state.endAt = null;
  state.remainingMs = null;
  wlSavePomodoroState(state);
  wlCloseModal('wl-pomodoro-modal');
  wlPomodoroTick();
}
function wlPomodoroPause() {
  const state = wlPomodoroState();
  if (!state.running || state.paused || !state.endAt) return;
  state.remainingMs = Math.max(0, state.endAt - Date.now());
  state.paused = true;
  state.endAt = null;
  wlSavePomodoroState(state);
  wlPomodoroTick();
}
function wlPomodoroResume() {
  const state = wlPomodoroState();
  if (!state.running || !state.paused) return;
  state.endAt = Date.now() + (state.remainingMs || 0);
  state.paused = false;
  state.remainingMs = null;
  wlSavePomodoroState(state);
  wlPomodoroTick();
}
function wlPomodoroTogglePause() {
  const state = wlPomodoroState();
  if (state.paused) wlPomodoroResume(); else wlPomodoroPause();
}
function wlPomodoroRemainingMs(state) {
  if (!state.running) return 0;
  return state.paused ? (state.remainingMs || 0) : (state.endAt ? state.endAt - Date.now() : 0);
}

/* Card's single primary button dispatches to whichever action makes sense
   for the current sub-state — pause/resume while a phase is counting down,
   or start the next phase while idle between phases (active but !running). */
function wlPomodoroPrimaryAction() {
  const state = wlPomodoroState();
  if (state.running) { wlPomodoroTogglePause(); return; }
  if (state.active) wlPomodoroBeginPhase();
}
/* Same as the card's "start next phase", but for the modal's idle-view
   button — keeps the modal open afterwards (re-rendered into its running
   view) instead of leaving it showing the now-stale idle view. */
function wlPomodoroModalBeginPhase() {
  wlPomodoroBeginPhase();
  wlPomodoroOpenModal();
}
/* Manual close — hides the floating card only; the timer/cycle keeps going
   in the background exactly as before (localStorage-tracked, unaffected by
   DOM visibility). Starting the next phase (from the modal) un-hides it. */
function wlPomodoroDismissCard() {
  const state = wlPomodoroState();
  state.dismissed = true;
  wlSavePomodoroState(state);
  wlPomodoroTick();
}
function wlPomodoroShowCard() {
  const state = wlPomodoroState();
  if (!state.dismissed) return;
  state.dismissed = false;
  wlSavePomodoroState(state);
  wlPomodoroTick();
}
/* Topbar icon click — while a cycle is active the floating card already
   covers everything (settings aren't editable mid-cycle anyway), and both it
   and the settings popover anchor to the same top-right corner, so opening
   the popover on top of it would just look broken; un-dismissing the card
   (if the user had manually closed it) is the more useful action there. The
   popover only opens for its actual purpose — configuring and starting a
   fresh cycle — when nothing is active yet. */
function wlPomodoroIconClick() {
  const state = wlPomodoroState();
  if (state.active) { wlPomodoroShowCard(); return; }
  wlPomodoroOpenModal();
}

/* Full restart — back to session 1 of however many sessionsUntilLong is set
   to, current run stopped. Keeps the user's configured durations (only the
   *progress* resets, not their settings). */
function wlPomodoroReset() {
  const state = wlPomodoroState();
  const fresh = wlPomodoroDefaults();
  fresh.workMin = state.workMin;
  fresh.breakMin = state.breakMin;
  fresh.longBreakMin = state.longBreakMin;
  fresh.sessionsUntilLong = state.sessionsUntilLong;
  wlSavePomodoroState(fresh);
  wlPomodoroTick();
  if (document.getElementById('wl-pomodoro-modal')?.classList.contains('open')) wlPomodoroOpenModal();
  wlToast(wlT('pomo_reset_toast'));
}

/* Session-progress dots for the floating card — one dot per sessionsUntilLong
   slot. "current" is 1-based and works whether a work session is actively
   running (dot pulses = in progress) or a break is in between sessions (dot
   outlined = up next), since completedSessions already advances the moment a
   work session finishes. */
function wlPomodoroDotsHtml(state) {
  const total = Math.max(1, state.sessionsUntilLong);
  const current = (state.completedSessions % total) + 1;
  let dots = '';
  for (let i = 1; i <= total; i++) {
    let cls = 'wl-pomo-dot';
    if (i < current) cls += ' done';
    else if (i === current) cls += state.mode === 'work' ? ' active' : ' next';
    dots += `<span class="${cls}"></span>`;
  }
  return `${dots}<span class="wl-pomo-dots-count">${current}/${total}</span>`;
}

function wlPomodoroModalBody(state) {
  const modeCls = wlPomodoroModeClass(state.mode);
  if (state.active) {
    const remaining = state.running ? wlPomodoroRemainingMs(state) : wlPomodoroDurationFor(state.mode, state) * 60000;
    const primaryBtn = state.running
      ? `<button class="wl-pomo-card-primary ${modeCls}" style="margin-top:18px;" onclick="wlPomodoroTogglePause(); wlPomodoroOpenModal();">${wlIcon(state.paused ? 'play' : 'pause')}${state.paused ? wlT('pomo_resume') : wlT('pomo_pause')}</button>`
      : `<button class="wl-pomo-card-primary ${modeCls}" style="margin-top:18px;" onclick="wlPomodoroModalBeginPhase()">${wlIcon('play')}${wlT('pomo_start')}</button>`;
    return `
    <div style="text-align:center;">
      <div style="font-size:48px; font-weight:800; letter-spacing:-.02em; font-variant-numeric:tabular-nums;" id="wl-pomo-modal-time">${wlPomodoroFmt(remaining)}</div>
      <div class="wl-pomo-chip ${modeCls}" style="margin-top:8px;">${wlPomodoroModeLabel(state.mode)}${state.running && state.paused ? ` — ${wlT('pomo_paused')}` : ''}</div>
      <div class="wl-pomo-dots" style="margin-top:16px;">${wlPomodoroDotsHtml(state)}</div>
      ${primaryBtn}
      <button class="wl-pomo-card-cancel" onclick="wlPomodoroStop()">${wlT('pomo_cancel')}</button>
      <button class="wl-pomo-card-cancel" onclick="wlPomodoroReset()">${wlIcon('refresh')}${wlT('pomo_reset')}</button>
    </div>`;
  }
  return `
    <div style="text-align:center; margin-bottom:16px;">
      <div class="wl-pomo-chip ${modeCls}">${wlPomodoroModeLabel(state.mode)} — ${wlPomodoroDurationFor(state.mode, state)} ${wlT('pomo_minutes_suffix')}</div>
      <div class="wl-pomo-dots" style="margin-top:14px;">${wlPomodoroDotsHtml(state)}</div>
    </div>
    <div class="field"><label>${wlT('pomo_field_work')}</label><input type="number" min="1" id="wl-pomo-work" value="${state.workMin}"></div>
    <div class="field"><label>${wlT('pomo_field_break')}</label><input type="number" min="1" id="wl-pomo-break" value="${state.breakMin}"></div>
    <div class="field"><label>${wlT('pomo_field_longbreak')}</label><input type="number" min="1" id="wl-pomo-longbreak" value="${state.longBreakMin}"></div>
    <div class="field"><label>${wlT('pomo_field_sessions')}</label><input type="number" min="1" id="wl-pomo-sessions" value="${state.sessionsUntilLong}"></div>
    <button class="wl-pomo-card-primary ${modeCls}" onclick="wlPomodoroStart()">${wlIcon('play')}${wlT('pomo_start')}</button>
    <button class="wl-pomo-card-cancel" onclick="wlPomodoroReset()">${wlIcon('refresh')}${wlT('pomo_reset')}</button>`;
}

function wlPomodoroOpenModal() {
  const state = wlPomodoroState();
  document.getElementById('wl-pomodoro-body').innerHTML = wlPomodoroModalBody(state);
  wlOpenModal('wl-pomodoro-modal');
}

function wlPomodoroFmt(ms) {
  const total = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(total / 60), s = total % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/* One shared tick loop drives the topbar indicator, the floating card and
   (if open) the modal's live countdown; also detects completion and
   auto-advances work<->break. Paused sessions never complete (the completion
   check only runs when running && !paused). Completion does NOT clear
   `active` — the cycle (and the card, unless the user dismissed it) stays
   open through the whole work/break/.../longBreak sequence, only a manual
   Cancel/Reset/× closes it (see wlPomodoroDefaults() comment). */
function wlPomodoroTick() {
  const btn = document.getElementById('wl-pomo-btn');
  const card = document.getElementById('wl-pomo-card');
  if (!btn) return;
  let state = wlPomodoroState();

  if (state.running && !state.paused) {
    const remaining = state.endAt ? state.endAt - Date.now() : 0;
    if (remaining <= 0) {
      const finishedMode = state.mode;
      if (finishedMode === 'work') state.completedSessions = (state.completedSessions || 0) + 1;
      state.mode = finishedMode === 'work'
        ? (state.completedSessions % state.sessionsUntilLong === 0 ? 'longBreak' : 'break')
        : 'work';
      state.running = false;
      state.paused = false;
      state.endAt = null;
      state.remainingMs = null;
      wlSavePomodoroState(state);
      btn.classList.add('wl-pomo-flash');
      setTimeout(() => btn.classList.remove('wl-pomo-flash'), 1600);
      wlToast(finishedMode === 'work' ? "🍅 Pomodoro tugadi! Tanaffus vaqti." : "☕ Tanaffus tugadi! Ishga qaytish vaqti.");
      if (document.getElementById('wl-pomodoro-modal')?.classList.contains('open')) wlPomodoroOpenModal();
      // fall through — card/topbar below still need to render the new idle state
    }
  }

  btn.classList.toggle('running', state.running);

  if (card) wlPomodoroRenderCard(state);

  const modalTimeEl = document.getElementById('wl-pomo-modal-time');
  if (modalTimeEl) modalTimeEl.textContent = wlPomodoroFmt(state.running ? wlPomodoroRemainingMs(state) : wlPomodoroDurationFor(state.mode, state) * 60000);
}

/* Karta kengligiga qarab uchta bosqich (2026-08-11, foydalanuvchi so'rovi:
   resize-tutqich orqali kichraytirilganda kontent qayta joylashishi
   kerak). `full` — hamma narsa; `compact` — nuqtalar/matnli bekor-qilish
   yashiriladi, asosiy tugma faqat ikonkaga aylanadi; `mini` — FAQAT vaqt
   qoladi ("juda kichiklashganda vaqtning o'zi qolar" — aniq shu so'ralgan). */
function wlPomodoroSizeTier(w) {
  if (w < 150) return 'mini';
  if (w < 220) return 'compact';
  return 'full';
}

/* Kartaning bitta joyi — tick-loop (har soniya) VA resize/drag/ko'rinish-
   almashtirish amallaridan darhol (keyingi tick'ni kutmasdan) chaqiriladi,
   shu sabab wlPomodoroTick()dan alohida funksiyaga chiqarilgan. */
function wlPomodoroRenderCard(state) {
  const card = document.getElementById('wl-pomo-card');
  if (!card) return;
  if (!state.active || state.dismissed) { card.classList.remove('show'); return; }

  const modeCls = wlPomodoroModeClass(state.mode);
  // Not running (idle between phases) shows the upcoming phase's full duration/ring instead of a live countdown.
  const remaining = state.running ? wlPomodoroRemainingMs(state) : wlPomodoroDurationFor(state.mode, state) * 60000;
  const totalMs = wlPomodoroDurationFor(state.mode, state) * 60000;
  const pct = totalMs > 0 ? Math.max(0, Math.min(100, remaining / totalMs * 100)) : 0;
  const color = modeCls === 'work' ? 'var(--rose)' : 'var(--green)';

  card.classList.add('show');
  card.classList.toggle('work', modeCls === 'work');
  card.classList.toggle('rest', modeCls === 'rest');

  const w = card.offsetWidth || state.cardW || 272;
  const tier = wlPomodoroSizeTier(w);
  card.classList.remove('size-full', 'size-compact', 'size-mini');
  card.classList.add('size-' + tier);

  document.getElementById('wl-pomo-card-time').textContent = wlPomodoroFmt(remaining);

  const chipEl = document.getElementById('wl-pomo-card-chip');
  chipEl.className = `wl-pomo-chip ${modeCls}`;
  chipEl.textContent = wlPomodoroModeLabel(state.mode) + (state.running && state.paused ? ` — ${wlT('pomo_paused')}` : '');

  const ringWrap = document.getElementById('wl-pomo-ring-wrap');
  if (tier === 'mini') {
    // CSS `.size-mini` naqshi shrink-to-fit qiladi — avvalgi inline o'lcham
    // uni qattiq kvadrat holida ushlab qolmasligi uchun tozalanadi.
    ringWrap.style.width = ''; ringWrap.style.height = '';
  } else {
    const visualSize = tier === 'compact' ? Math.max(64, w - 70) : Math.max(96, Math.min(140, w - 90));
    ringWrap.style.width = visualSize + 'px';
    ringWrap.style.height = visualSize + 'px';
    document.getElementById('wl-pomo-ring').innerHTML = wlRingSvg(pct, visualSize, Math.max(5, Math.round(visualSize / 17.5)), color);
  }

  const primaryBtn = document.getElementById('wl-pomo-card-pause');
  primaryBtn.className = `wl-pomo-card-primary ${modeCls}`;
  const primaryIcon = !state.running ? wlIcon('play') : (state.paused ? wlIcon('play') : wlIcon('pause'));
  const primaryLabel = !state.running ? wlT('pomo_start') : (state.paused ? wlT('pomo_resume') : wlT('pomo_pause'));
  primaryBtn.title = primaryLabel;
  // Ixcham/mini'da label matni olib tashlanadi (faqat ikonka) — joy tejash
  // uchun; mini'da bu tugmaning o'zi ham CSS orqali butunlay yashiriladi,
  // shu o'rniga vaqt-matnining o'zi bosiladigan qilib ulangan (pastga q.).
  primaryBtn.innerHTML = tier === 'full' ? `${primaryIcon}${primaryLabel}` : primaryIcon;

  document.getElementById('wl-pomo-dots').innerHTML = wlPomodoroDotsHtml(state);
}

/* Sudrab ko'chirish (drag) va o'lcham o'zgartirish (resize) — 2026-08-11,
   foydalanuvchi so'rovi: "ishlash mobaynidagi cardni kichraytirish va
   kattalashtirish va tizim bo'ylab oynada joydan joyga sichqoncha
   yordamida surish mumkin bo'lishi kerak". Pointer Events (mouse/touch/pen
   uchun bitta umumiy API) ishlatiladi — loyihada avvalroq faqat HTML5
   drag-and-drop (dashboard-layout kartalari, ssenariy-qadamlari) bor edi,
   lekin u faqat DISKRET ro'yxat-o'rinlarini almashtirish uchun mos —
   bu yerda esa ERKIN, uzluksiz ekran-koordinataga ko'chirish kerak, shu
   sabab alohida, oddiy pointerdown/move/up naqshi yozildi. */
function wlPomodoroInitDragResize(card) {
  let dragging = false, startX = 0, startY = 0, startLeft = 0, startTop = 0;
  card.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button, .icon-btn, .wl-pomo-resize, input, a')) return;
    dragging = true;
    const rect = card.getBoundingClientRect();
    startX = e.clientX; startY = e.clientY; startLeft = rect.left; startTop = rect.top;
    card.style.right = 'auto';
    card.classList.add('dragging');
    card.setPointerCapture(e.pointerId);
  });
  card.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const w = card.offsetWidth, h = card.offsetHeight;
    const left = Math.max(4, Math.min(window.innerWidth - w - 4, startLeft + (e.clientX - startX)));
    const top = Math.max(4, Math.min(window.innerHeight - h - 4, startTop + (e.clientY - startY)));
    card.style.left = left + 'px';
    card.style.top = top + 'px';
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    card.classList.remove('dragging');
    const state = wlPomodoroState();
    state.posX = parseFloat(card.style.left) || 0;
    state.posY = parseFloat(card.style.top) || 0;
    wlSavePomodoroState(state);
  };
  card.addEventListener('pointerup', endDrag);
  card.addEventListener('pointercancel', endDrag);

  /* Uchta burchak tutqichi — tl/bl/br (2026-08-11, davomi — foydalanuvchi:
     "kichrayish ixtiyoriy tarafdan qilish mumkin bo'lishi kerak, faqat
     o'ng pastki burchakdan emas"). `tr` ataylab yo'q — o'sha burchakda
     karta-boshqaruvlari (reset/yopish) joylashgan, ular bilan
     to'qnashmasin deb qoldirilgan. Balandlik hamon kontent-reflowdan o'zi
     kelib chiqadi (qo'lda boshqarilmaydi), shu sabab har tutqich faqat
     KENGLIKni o'zgartiradi — farq faqat qaysi chekka "ankor" (qimirlamas)
     bo'lib qolishida: `br` CHAP chekkani joyida qoldirib o'ngga cho'zadi
     (sichqoncha o'ngga tortilsa — karta o'ngga kengayadi, tabiiy kutilgan
     yo'nalish); `tl`/`bl` esa aksincha — O'NG chekkani joyida ushlab,
     chapga kengayadi. Har ikkala holatda ham `left` aniq qiymatga
     o'rnatiladi (avvalgi bitta-tutqichli versiyada `right:24px`dan voz
     kechilmagani uchun o'ngdan tortilganda karta aslida CHAPGA "siljib"
     kengayardi — kutilmagan yo'nalish, shu bilan birga tuzatildi). */
  ['tl', 'bl', 'br'].forEach(corner => {
    const handle = card.querySelector('.wl-pomo-resize.' + corner);
    if (!handle) return;
    const growLeft = corner === 'tl' || corner === 'bl';
    let resizing = false, rStartX = 0, rStartW = 0, rStartLeft = 0;
    handle.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      resizing = true;
      rStartX = e.clientX;
      rStartW = card.offsetWidth;
      rStartLeft = card.getBoundingClientRect().left;
      handle.setPointerCapture(e.pointerId);
    });
    handle.addEventListener('pointermove', (e) => {
      if (!resizing) return;
      const dx = e.clientX - rStartX;
      const w = growLeft
        ? Math.max(96, Math.min(340, rStartW - dx))
        : Math.max(96, Math.min(340, rStartW + dx));
      card.style.width = w + 'px';
      card.style.right = 'auto';
      // growLeft: o'ng chekka (rStartLeft+rStartW) qimirlamasin. Aks holda: chap chekka (rStartLeft) qimirlamasin.
      card.style.left = (growLeft ? (rStartLeft + (rStartW - w)) : rStartLeft) + 'px';
      wlPomodoroRenderCard(wlPomodoroState());
    });
    const endResize = () => {
      if (!resizing) return;
      resizing = false;
      const state = wlPomodoroState();
      state.cardW = card.offsetWidth;
      state.posX = parseFloat(card.style.left) || 0;
      wlSavePomodoroState(state);
    };
    handle.addEventListener('pointerup', endResize);
    handle.addEventListener('pointercancel', endResize);
  });
}

function wlInitPomodoro() {
  if (!document.getElementById('wl-pomodoro-modal')) {
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="modal-overlay wl-pomo-modal-overlay" id="wl-pomodoro-modal">
        <div class="modal">
          <div class="modal-head"><h3><span class="wl-pomo-modal-ico"><img src="images/pomodoro.png" alt=""></span>Pomodoro</h3><button class="modal-close">&times;</button></div>
          <div class="modal-body" id="wl-pomodoro-body"></div>
        </div>
      </div>`;
    document.body.appendChild(wrap);
    wlInitModals(wrap);
  }
  if (!document.getElementById('wl-pomo-card')) {
    const card = document.createElement('div');
    card.className = 'wl-pomo-card';
    card.id = 'wl-pomo-card';
    card.innerHTML = `
      <div class="wl-pomo-resize tl" title="${wlT('pomo_resize_hint')}"></div>
      <div class="wl-pomo-resize bl" title="${wlT('pomo_resize_hint')}"></div>
      <div class="wl-pomo-resize br" title="${wlT('pomo_resize_hint')}">${wlIcon('resize')}</div>
      <div class="wl-pomo-card-controls">
        <button class="icon-btn" id="wl-pomo-card-reset" title="${wlT('pomo_reset')}">${wlIcon('refresh')}</button>
        <button class="icon-btn" id="wl-pomo-card-close" title="${wlT('pomo_close')}">${wlIcon('close')}</button>
      </div>
      <div class="wl-pomo-chip" id="wl-pomo-card-chip"></div>
      <div class="ring-wrap wl-pomo-ring-wrap" id="wl-pomo-ring-wrap">
        <div id="wl-pomo-ring"></div>
        <div class="ring-center">
          <div class="wl-pomo-card-time" id="wl-pomo-card-time" title="${wlT('pomo_drag_hint')}"></div>
        </div>
      </div>
      <div class="wl-pomo-card-actions">
        <button class="wl-pomo-card-primary" id="wl-pomo-card-pause"></button>
        <button class="wl-pomo-card-cancel" id="wl-pomo-card-cancel">${wlT('pomo_cancel')}</button>
      </div>
      <div class="wl-pomo-dots" id="wl-pomo-dots"></div>`;
    document.body.appendChild(card);
    document.getElementById('wl-pomo-card-pause').onclick = wlPomodoroPrimaryAction;
    document.getElementById('wl-pomo-card-cancel').onclick = wlPomodoroStop;
    document.getElementById('wl-pomo-card-reset').onclick = wlPomodoroReset;
    document.getElementById('wl-pomo-card-close').onclick = wlPomodoroDismissCard;
    // Mini bosqichida asosiy tugma butunlay yashiriladi (faqat vaqt
    // qoladi) — funksiya yo'qolmasligi uchun vaqt-matnining o'zi ham
    // pauza/davom ettirish/keyingi-bosqich amalini bajaradi.
    document.getElementById('wl-pomo-card-time').onclick = wlPomodoroPrimaryAction;

    // Oldingi seansda saqlangan joy/o'lcham bo'lsa, darhol tiklanadi.
    const savedState = wlPomodoroState();
    card.style.width = (savedState.cardW || 272) + 'px';
    if (savedState.posX != null && savedState.posY != null) {
      card.style.left = savedState.posX + 'px';
      card.style.top = savedState.posY + 'px';
      card.style.right = 'auto';
    }
    wlPomodoroInitDragResize(card);
  }
  const btn = document.getElementById('wl-pomo-btn');
  if (btn) btn.onclick = wlPomodoroIconClick;
  wlPomodoroTick();
  clearInterval(window._wlPomodoroInterval);
  window._wlPomodoroInterval = setInterval(wlPomodoroTick, 1000);
}

/* Unseen-news bubbles — vertical circular stack, bottom-right (left of the mood FAB).
   Shows the employee's photo when a post is about a specific person, otherwise a
   type icon. A post stays here until clicked, or until the user visits news.html
   (which marks everything currently in the feed as seen). */
/* Keyed per-employee (wl_news_seen_<id>) — each switched-to user has their own
   seen/unseen state, not a single shared one. */
function wlNewsSeenIds() {
  try { return JSON.parse(localStorage.getItem('wl_news_seen_' + WL_ME_ID) || '[]'); } catch (e) { return []; }
}
function wlMarkNewsSeen(id) {
  const seen = wlNewsSeenIds();
  if (!seen.includes(id)) {
    seen.push(id);
    localStorage.setItem('wl_news_seen_' + WL_ME_ID, JSON.stringify(seen));
  }
}
function wlMarkAllNewsSeen() {
  if (typeof WL_NEWS === 'undefined') return;
  localStorage.setItem('wl_news_seen_' + WL_ME_ID, JSON.stringify(WL_NEWS.map(p => p.id)));
}

const WL_NEWS_BUBBLE_ICON = { birthday: 'cake', wedding: 'ring', anniversary: 'hero', company: 'megaphone', post: 'idea' };

function wlInitNewsBubbles() {
  if (typeof WL_NEWS === 'undefined') return;
  const seen = wlNewsSeenIds();
  const unseen = WL_NEWS.filter(p => !seen.includes(p.id));

  let wrap = document.getElementById('wl-news-bubbles');
  if (!wrap) {
    wrap = document.createElement('div');
    wrap.id = 'wl-news-bubbles';
    wrap.className = 'wl-news-bubbles';
    document.body.appendChild(wrap);
  }
  wrap.innerHTML = unseen.map(p => {
    const e = p.empId ? wlEmployee(p.empId) : null;
    const inner = (e && e.photo)
      ? `<img src="${e.photo}" alt="${e.name}">`
      : `<div class="ico-wrap">${wlIcon(WL_NEWS_BUBBLE_ICON[p.type] || 'megaphone')}</div>`;
    return `<div class="wl-news-bubble" title="${e ? e.name : 'Yangilik'}" onclick="wlOpenNewsBubble('${p.id}')">${inner}<span class="dot"></span></div>`;
  }).join('');
}

function wlOpenNewsBubble(postId) {
  wlMarkNewsSeen(postId);
  location.href = 'news.html';
}

/* Org-chain breadcrumb (avatar chips, up to CEO) */
function wlRenderOrgChain(containerId, empId) {
  const chain = wlOrgChain(empId).reverse(); // CEO ... me
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = `<span class="os-label">Struktura</span>` + chain.map((e, i) => `
    ${i > 0 ? `<span class="oc-arrow">${wlIcon('chevron')}</span>` : ''}
    <a class="oc-item ${e.id === empId ? 'me' : ''}" href="${e.id === WL_ME_ID ? 'index.html' : 'colleague-profile.html?id=' + e.id}">
      ${wlAvatar(e, 24)}<span>${e.name.split(' ')[0]}</span><span class="oc-role">${wlRoleOf(e)}</span>
    </a>
  `).join('');
}

/* Motion system helpers (see :root motion tokens + .wl-stagger-item/.wl-pop
   in styles.css). wlStaggerIn marks each matched child with an --i index so
   the CSS animation-delay cascades them in one at a time instead of
   popping together. wlCountUp animates a number ticking up to its target —
   call it AFTER the element's final text is already in the DOM as a plain
   number, right after render. wlPopEl briefly re-triggers a spring "pop"
   for reward moments (reactions, badge sends, coin gains). */
function wlStaggerIn(container, selector = ':scope > *') {
  if (!container) return;
  container.querySelectorAll(selector).forEach((el, i) => {
    el.style.setProperty('--i', i);
    el.classList.add('wl-stagger-item');
  });
}

/* Thin convenience wrapper over the existing wlAnimateCount() (below) for
   the common case of animating a number straight into one element. */
function wlCountUp(el, target, duration = 600) {
  if (!el) return;
  wlAnimateCount(target, duration, (v) => { el.textContent = v; });
}

function wlPopEl(el) {
  if (!el) return;
  el.classList.remove('wl-pop');
  void el.offsetWidth;
  el.classList.add('wl-pop');
}

/* Tabs */
function wlInitTabs(root = document) {
  root.querySelectorAll('.tabs').forEach(tabs => {
    const panelsWrap = tabs.parentElement;

    let indicator = tabs.querySelector('.tab-indicator');
    if (!indicator) {
      indicator = document.createElement('div');
      indicator.className = 'tab-indicator';
      tabs.appendChild(indicator);
    }
    const moveIndicator = (btn) => {
      if (!btn) return;
      indicator.style.left = btn.offsetLeft + 'px';
      indicator.style.width = btn.offsetWidth + 'px';
    };
    requestAnimationFrame(() => moveIndicator(tabs.querySelector('.tab-btn.active') || tabs.querySelector('.tab-btn')));

    tabs.querySelectorAll('.tab-btn').forEach(btn => {
      btn.onclick = () => {
        tabs.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        moveIndicator(btn);
        panelsWrap.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
        const panel = panelsWrap.querySelector('#' + btn.dataset.tab);
        if (panel) panel.classList.add('active');
      };
    });
  });
}

/** Eased count-up animation. onUpdate(currentValue) is called each frame. */
function wlAnimateCount(target, duration, onUpdate) {
  const startTime = performance.now();
  function step(now) {
    const p = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    onUpdate(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/** Small, on-brand (2-tone) confetti burst — used as a one-time reward, e.g. sending a badge. */
function wlConfettiBurst(originEl) {
  const rect = originEl.getBoundingClientRect();
  const cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
  const colors = ['var(--primary)', 'var(--accent)'];
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('span');
    const angle = (Math.PI * 2 * i) / 14 + Math.random() * 0.4;
    const dist = 40 + Math.random() * 40;
    p.style.cssText = `position:fixed; left:${cx}px; top:${cy}px; width:6px; height:6px; border-radius:2px;
      background:${colors[i % 2]}; z-index:300; pointer-events:none;
      transform:translate(-50%,-50%); transition: transform .6s cubic-bezier(.2,.8,.3,1), opacity .6s ease;`;
    document.body.appendChild(p);
    requestAnimationFrame(() => {
      p.style.transform = `translate(${Math.cos(angle) * dist - 3}px, ${Math.sin(angle) * dist - 3}px) rotate(${Math.random() * 180}deg)`;
      p.style.opacity = '0';
    });
    setTimeout(() => p.remove(), 650);
  }
}

/* Xona bron qilish — bo'sh vaqt panjarasi (15 daq bo'lak, .slot/.slot-row —
   rooms.html'da ishlatiladigan bir xil vizual til) + davomiylik tanlagichi.
   Ikkala joyda ham (rooms.html, hr-scenarios.html) bir xil ko'rinish/texnika
   bo'lsin deb shu yerga (app.js, umumiy) chiqarilgan. `onPickFnName` — bo'sh
   bo'lakka bosilganda chaqiriladigan, chaqiruvchi sahifada e'lon qilingan
   global funksiya nomi (masalan 'wlPickBookStart'). */
function wlRoomGridHtml(room, dateStr, onPickFnName, selectedStart, selectedDuration, extraArg) {
  if (!room || !dateStr) return `<p class="muted" style="font-size:11.5px;">Avval sana tanlang.</p>`;
  const grid = wlRoomFreeGrid(room, dateStr, 15);
  if (!grid.length) return `<p class="muted" style="font-size:11.5px;">Xona bu kunda ishlamaydi.</p>`;
  const bookings = wlRoomBookingsFor(room.id, dateStr);
  const selStart = selectedStart ? wlTimeToMin(selectedStart) : null;
  const selEnd = (selStart !== null && selectedDuration) ? selStart + selectedDuration : null;
  const extra = extraArg !== undefined ? `, ${JSON.stringify(extraArg)}` : '';
  return `<div class="slot-row">${grid.map(b => {
    const t = wlTimeToMin(b.time);
    const selected = selStart !== null && selEnd !== null && t >= selStart && t < selEnd;
    const cls = b.busy ? 'busy' : (selected ? 'free selected' : 'free');
    if (b.busy) {
      /* Band bo'lakka hoverda kim/nima sababdan bron qilganini chiroyli
         tooltip sifatida ko'rsatadi (rooms.html'dagi umumiy .wl-hover-tip). */
      const booking = bookings.find(bk => { const bs = wlTimeToMin(bk.startTime), be = bs + bk.durationMinutes; return t >= bs && t < be; });
      const who = booking ? wlEmployee(booking.bookedBy) : null;
      return `<div class="slot ${cls} wl-hover-tip-wrap">${b.time}${booking ? `<span class="wl-hover-tip">${booking.startTime}–${wlMinToTime(wlTimeToMin(booking.startTime) + booking.durationMinutes)}<br>${booking.reason || ''}<br><span style="opacity:.75; font-weight:600;">${who ? who.name : ''}</span></span>` : ''}</div>`;
    }
    return `<div class="slot ${cls}" onclick="${onPickFnName}('${room.id}', '${b.time}'${extra})">${b.time}</div>`;
  }).join('')}</div>`;
}
function wlDurationPickerHtml(idPrefix, selectedMinutes, onChangeFnName, extraArg) {
  const presets = [15, 30, 45, 60, 90, 120];
  const extra = extraArg !== undefined ? `, ${JSON.stringify(extraArg)}` : '';
  return `
  <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
    ${presets.map(m => `<button type="button" class="btn sm ${selectedMinutes === m ? 'primary' : ''}" onclick="${onChangeFnName}(${m}${extra})">${m} daq</button>`).join('')}
    <input type="number" min="5" step="5" id="${idPrefix}-custom" placeholder="Boshqa (daq)" style="width:110px;" value="${!presets.includes(selectedMinutes) && selectedMinutes ? selectedMinutes : ''}" onchange="${onChangeFnName}(Number(this.value)${extra})">
  </div>`;
}

/* Modal helper */
function wlOpenModal(id) { document.getElementById(id)?.classList.add('open'); }
function wlCloseModal(id) { document.getElementById(id)?.classList.remove('open'); }
function wlInitModals(root = document) {
  root.querySelectorAll('.modal-overlay').forEach(ov => {
    ov.addEventListener('click', e => { if (e.target === ov) ov.classList.remove('open'); });
    ov.querySelectorAll('.modal-close, [data-modal-cancel]').forEach(b => b.onclick = () => ov.classList.remove('open'));
  });
}

/* Til-almashtirish dropdown (2026-08-10, davomi #33) — eski holatda topbar'da
   doim ko'rinadigan 3 ta UZ/RU/EN tugmasi bor edi; foydalanuvchi buni bitta
   ikonkaga (globe) yig'ib, bosilganda ochiladigan/tanlanadigan dropdown
   qilishni so'radi. Uchala qobiq (Compass/Business/Owner) o'zining
   topbar'ini o'zi render qiladi (bu fayl, business-app.js, owner-app.js),
   shu sabab BU funksiyalar shu YAGONA umumiy app.js'ga chiqarilgan —
   uchalasi ham bir xil menyu-elementini (bir marta body'ga qo'shilgan
   #wl-lang-menu portal) qayta ishlatadi, har birida alohida nusxa yo'q.
   Bildirishnoma/Pomodoro panellari kabi qattiq top-right burchakka EMAS —
   tugma har uch qobiqda boshqa-boshqa joyda turishi mumkinligi uchun
   getBoundingClientRect() orqali ANIQ tugma tagiga joylashadi. */
function wlInitLangMenu() {
  if (document.getElementById('wl-lang-menu')) return;
  const menu = document.createElement('div');
  menu.className = 'wl-lang-menu';
  menu.id = 'wl-lang-menu';
  document.body.appendChild(menu);
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#wl-lang-menu') && !e.target.closest('#wl-lang-btn')) {
      menu.classList.remove('show');
    }
  });
}
const WL_LANG_OPTIONS = [
  { code: 'uz', label: "O'zbekcha" },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' },
];
function wlRenderLangMenu() {
  const menu = document.getElementById('wl-lang-menu');
  if (!menu) return;
  menu.innerHTML = WL_LANG_OPTIONS.map(l => `
    <div class="wl-lang-menu-item ${l.code === WL_LANG ? 'active' : ''}" data-lang="${l.code}">
      <span>${l.label}</span>${l.code === WL_LANG ? wlIcon('check', 'ico-xs') : ''}
    </div>`).join('');
  menu.querySelectorAll('.wl-lang-menu-item').forEach(item => {
    item.onclick = () => wlSetLang(item.dataset.lang);
  });
}
function wlToggleLangMenu(btn) {
  wlInitLangMenu();
  const menu = document.getElementById('wl-lang-menu');
  if (menu.classList.contains('show')) { menu.classList.remove('show'); return; }
  wlRenderLangMenu();
  const rect = btn.getBoundingClientRect();
  menu.style.top = (rect.bottom + 8) + 'px';
  menu.style.left = 'auto';
  menu.style.right = (window.innerWidth - rect.right) + 'px';
  menu.classList.add('show');
}

/* "Switch user" — click the topbar user-chip to browse the app as any
   employee (mockup testing aid, e.g. to see a manager's vs an RM's view of
   my-team.html, or a different role's RBAC-configured screens). Injected
   once per page (like the mood widget) so no HTML file needs its own copy
   of this modal. Persisted via WL_ME_ID's localStorage read (mock-data.js). */
function wlInitUserSwitcher() {
  if (document.getElementById('wl-switch-user-modal')) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="modal-overlay" id="wl-switch-user-modal">
      <div class="modal">
        <div class="modal-head"><h3>Boshqa xodim nomidan kirish</h3><button class="modal-close">&times;</button></div>
        <div class="modal-body" id="wl-switch-user-list" style="max-height:50vh; overflow-y:auto;"></div>
      </div>
    </div>
  `;
  document.body.appendChild(wrap);
  document.getElementById('wl-switch-user-list').innerHTML = WL_EMPLOYEES.map(e => `
    <div class="wl-switch-user-row ${e.id === WL_ME_ID ? 'active' : ''}" onclick="wlSwitchUser('${e.id}')">
      ${wlAvatar(e, 32)}
      <div style="flex:1; min-width:0;">
        <div style="font-size:12.5px; font-weight:700;">${e.name}${e.id === WL_ME_ID ? ' (joriy)' : ''}</div>
        <div class="muted" style="font-size:11px;">${wlRoleOf(e)}</div>
      </div>
    </div>
  `).join('');
  wlInitModals(wrap);
}
function wlSwitchUser(id) {
  localStorage.setItem('wl_active_user', id);
  location.reload();
}

/* Bildirishnoma qo'ng'irog'i — topbar'dagi ikonka ilgari faqat bezak
   (statik nuqta) edi, endi ssenariy avtomatik ishga tushganda (mock-
   data.js, wlNotifyScenarioTrigger) WL_ME_ID'ga tegishli haqiqiy
   yozuvlarni ko'rsatadi. Pomodoro floating-card naqshiga o'xshab bitta
   panel body'ga bir marta qo'shiladi (har HTML fayl o'zining nusxasini
   yozmasin deb). */
function wlInitNotifBell() {
  if (typeof wlCheckSurveyReminders === 'function') wlCheckSurveyReminders(WL_ME_ID);
  if (typeof wlCheckAiAgentRules === 'function') wlCheckAiAgentRules(WL_ME_ID);
  wlRenderNotifDot();
  const btn = document.getElementById('wl-notif-btn');
  if (!btn) return;
  if (!document.getElementById('wl-notif-panel')) {
    const panel = document.createElement('div');
    panel.className = 'wl-notif-panel';
    panel.id = 'wl-notif-panel';
    document.body.appendChild(panel);
    document.addEventListener('click', (e) => {
      if (!e.target.closest('#wl-notif-panel') && !e.target.closest('#wl-notif-btn')) {
        document.getElementById('wl-notif-panel').classList.remove('show');
      }
    });
  }
  btn.onclick = (e) => {
    e.stopPropagation();
    const panel = document.getElementById('wl-notif-panel');
    const opening = !panel.classList.contains('show');
    panel.classList.toggle('show', opening);
    if (opening) wlRenderNotifPanel();
  };
}
function wlRenderNotifDot() {
  const dot = document.getElementById('wl-notif-dot');
  if (!dot) return;
  const unread = WL_NOTIFICATIONS.filter(n => n.empId === WL_ME_ID && !n.read).length;
  dot.style.display = unread ? 'block' : 'none';
}
function wlRenderNotifPanel() {
  const mine = WL_NOTIFICATIONS.filter(n => n.empId === WL_ME_ID).slice(0, 20);
  document.getElementById('wl-notif-panel').innerHTML = `
    <div class="wl-notif-panel-head">${wlT('notif_title')}</div>
    ${mine.length ? mine.map(n => `
      <div class="wl-notif-row ${n.read ? '' : 'unread'}" onclick="wlOpenNotif('${n.id}')">
        <div class="wl-notif-row-text">${n.text}</div>
        <div class="wl-notif-row-date">${n.at}</div>
      </div>`).join('') : `<p class="muted" style="font-size:11.5px; padding:14px;">${wlT('notif_empty')}</p>`}
  `;
}
function wlOpenNotif(id) {
  const n = WL_NOTIFICATIONS.find(x => x.id === id);
  if (!n) return;
  n.read = true;
  wlSaveNotifications();
  wlRenderNotifDot();
  if (n.link) location.href = n.link;
  else wlRenderNotifPanel();
}

/* Project plans modal — shared by projects.html and reports.html.
   Both pages must include a #wl-plans-modal skeleton with #wl-plans-title/#wl-plans-body. */
const WL_PLAN_PRIORITY_CHIP = { low: 'green', medium: 'amber', high: 'rose' };

function wlProjectPlansModalBody(project) {
  const plans = project.plans || [];
  if (!plans.length) {
    return `<p class="muted" style="font-size:12.5px;">${wlT('project_no_plans')}</p>`;
  }
  const sorted = [...plans].sort((a, b) => (a.status === b.status) ? 0 : (a.status === 'in_progress' ? -1 : 1));
  return `
    <div style="overflow-x:auto;">
      <table class="wl-table lg">
        <thead>
          <tr>
            <th>${wlT('plans_col_task')}</th>
            <th>${wlT('plans_col_status')}</th>
            <th>${wlT('plans_col_priority')}</th>
            <th>${wlT('plans_col_date')}</th>
          </tr>
        </thead>
        <tbody>
          ${sorted.map(p => `
            <tr>
              <td style="font-weight:700;">${p.name}</td>
              <td><span class="chip ${p.status === 'done' ? 'green' : 'blue'}">${p.status === 'done' ? wlT('plan_status_done') : wlT('plan_status_inprogress')}</span></td>
              <td><span class="chip ${WL_PLAN_PRIORITY_CHIP[p.priority] || 'slate'}">${wlT('plan_priority_' + (p.priority || 'medium'))}</span></td>
              <td class="muted">${p.status === 'done' ? p.startDate + ' → ' + p.endDate : p.startDate + ' → —'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>`;
}

function wlOpenProjectPlansModal(project) {
  document.getElementById('wl-plans-title').textContent = project.name;
  document.getElementById('wl-plans-body').innerHTML = wlProjectPlansModalBody(project);
  wlOpenModal('wl-plans-modal');
}

/* Life-event/request form body, keyed off a WL_LIFE_EVENTS_CATALOG entry —
   shared by life-events.html (full-page catalog) and index.html's dashboard
   "quick request" shortcut, so the two never drift out of sync. */
/* So'rov turining sozlangan `approvalStages`iga (obyektlar massivi, har
   biri {requireApprover, assignBy, roleId|positionId}) qarab qisqa izoh —
   Level-up'ning o'z maxsus izohi bor (yuqorida), qolgan barcha turlar
   uchun shu yerda umumiy tarzda hosil qilinadi. `wlStageAssigneeLabel()`/
   `wlResolveStageApprovers()` — mock-data.js. */
function wlLeStageNote(le) {
  const stages = (le.approvalStages || []).filter(s => s.requireApprover);
  if (!stages.length) return '';
  const labels = stages.map(wlStageAssigneeLabel);
  const text = labels.length === 1
    ? `Ariza ${labels[0]}'ga yuboriladi.`
    : `Ariza tasdiqlash bosqichlari: ${labels.join(' → ')}.`;
  return `<div class="locked-note">${wlIcon('calendar')} <span>${text}</span></div>`;
}

function wlLeRequestBody(le) {
  if (le.levelup) return `
    <div class="field"><label>Joriy lavozim</label><input value="Backend dasturchi" disabled></div>
    <div class="field"><label>Nishonlangan lavozim / daraja</label><input id="wl-le-target-role" placeholder="Masalan: Senior Backend dasturchi"></div>
    <div class="field"><label>Asoslash</label><textarea id="wl-le-note" placeholder="Nega level-up olishga loyiqsiz?"></textarea></div>
    <div class="locked-note">${wlIcon('levelup')} <span>Ariza avval Team Lead'ga, tasdiqlangach HR'ga yuboriladi.</span></div>
  `;
  if (le.equipment) return `
    <div class="field"><label>Jihoz turi</label>
      <select id="wl-eq-type">
        <option>Noutbuk / Kompyuter</option>
        <option>Monitor</option>
        <option>Quloqchin (naushnik)</option>
        <option>Klaviatura / Sichqoncha</option>
        <option>Boshqa</option>
      </select>
    </div>
    <div class="field"><label data-i18n="field_reason"></label><textarea id="wl-le-note" placeholder="Nima uchun kerakligini yozing (masalan: joriy monitor eskirgan)..."></textarea></div>
    ${wlLeStageNote(le)}
  `;
  if (le.range) return `
    <div class="field"><label data-i18n="field_start_date"></label><input type="date" id="wl-le-date-start"></div>
    <div class="field"><label data-i18n="field_end_date"></label><input type="date" id="wl-le-date-end"></div>
    <div class="field"><label data-i18n="field_reason"></label><textarea id="wl-le-note" placeholder="Sababni yozing..."></textarea></div>
    ${wlLeStageNote(le)}
  `;
  return `
    <div class="field"><label data-i18n="field_date"></label><input type="date" id="wl-le-date"></div>
    <div class="field"><label data-i18n="field_note"></label><textarea id="wl-le-note" placeholder="Qo'shimcha ma'lumot..."></textarea></div>
    ${wlLeStageNote(le)}
  `;
}

/* Ariza formasidan yig'ilgan qiymatlarni qisqa, ko'rsatiladigan matnga
   aylantiradi (WL_SUBMITTED_REQUESTS.formSummary uchun) — forma turiga
   qarab moslashadi (wlLeRequestBody() bilan bir xil id'lardan o'qiydi). */
function wlLeCollectFormSummary(le) {
  if (le.range) {
    const start = document.getElementById('wl-le-date-start')?.value || '?';
    const end = document.getElementById('wl-le-date-end')?.value || '?';
    return `${start} — ${end}`;
  }
  if (le.equipment) {
    const type = document.getElementById('wl-eq-type')?.value || '';
    return type;
  }
  if (le.levelup) {
    const target = document.getElementById('wl-le-target-role')?.value || '';
    return target || 'Level-up';
  }
  return document.getElementById('wl-le-date')?.value || wlDateStr(new Date());
}

/* ============================================================
   "+ Yangi jarayon" — YAGONA, umumiy jarayon-yaratish modali, endi
   hr-scenarios.html VA asosiy dashboard (index.html) ikkalasidan ham
   ochiladi (avval hr-scenarios.html'ning o'zida qattiq yozilgan edi).
   Ruxsatga qarab IKKI XIL shaklda ko'rinadi:
   - `wlEmployeeCanCreateAnyProcess()` — HAR QANDAY ssenariy + kimning
     uchun ekanini tanlash (avvalgi xatti-harakat, o'zgarishsiz).
   - Aks holda — FAQAT "1:1 suhbat": kim bilan (hamkasb tanlash) + xona/
     vaqt (majburiy) — ssenariy/xodim tanlovi umuman ko'rsatilmaydi.
     Tasdiqlanmaguncha 'pending_approval' holatida qoladi (pastda).
   DOM'ga bir marta, kerak bo'lganda qo'shiladi (Pomodoro floating-card/
   `wlInitUserSwitcher` bilan bir xil naqsh) — shu sabab qaysi sahifadan
   chaqirilishidan qat'i nazar bir xil ishlaydi. */
let wlNpRoomSelection = { roomId: null, roomDate: '', roomStartTime: '', roomDurationMinutes: 30 };
let wlNpBuildingId = null;
let wlNpDate = '';
let wlNpPhase = 'browse';
let wlNpPickRoomId = null;

function wlEnsureNewProcessModal() {
  if (document.getElementById('wl-newproc-modal')) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="modal-overlay" id="wl-newproc-modal">
      <div class="modal">
        <div class="modal-head"><h3>${wlT('hr_process_start')}</h3><button class="modal-close">&times;</button></div>
        <div class="modal-body" id="wl-newproc-body"></div>
        <div class="modal-foot">
          <button class="btn" data-modal-cancel>${wlT('cancel')}</button>
          <button class="btn primary" id="wl-newproc-save">${wlT('save')}</button>
        </div>
      </div>
    </div>
    <div class="modal-overlay" id="wl-newproc-room-modal">
      <div class="modal" style="max-width:760px;">
        <div class="modal-head"><h3>${wlT('hr_process_pick_room_title')}</h3><button class="modal-close">&times;</button></div>
        <div class="modal-body" id="wl-newproc-room-body"></div>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  wlInitModals(wrap);
  document.getElementById('wl-newproc-save').onclick = wlSubmitNewProcessModal;
}
function wlOpenNewProcessModal() {
  wlEnsureNewProcessModal();
  wlNpRoomSelection = { roomId: null, roomDate: '', roomStartTime: '', roomDurationMinutes: 30 };
  document.getElementById('wl-newproc-body').innerHTML = wlNewProcessModalBodyHtml();
  wlOpenModal('wl-newproc-modal');
}
function wlNewProcessModalBodyHtml() {
  if (wlEmployeeCanCreateAnyProcess(WL_ME_ID)) {
    return `
      <div class="field"><label>${wlT('hr_process_field_scenario')}</label><select id="wl-newproc-scenario">${wlActiveScenarios().map(s => `<option value="${s.id}">${s.name}</option>`).join('')}</select></div>
      <div class="field"><label>${wlT('hr_process_field_employee')}</label><select id="wl-newproc-employee">${WL_EMPLOYEES.map(e => `<option value="${e.id}">${e.name} — ${wlRoleOf(e)}</option>`).join('')}</select></div>
    `;
  }
  return `
    <div class="field"><label>${wlT('le_1on1_field_person')}</label>
      <select id="wl-newproc-person">${WL_EMPLOYEES.filter(e => e.id !== WL_ME_ID).map(e => `<option value="${e.id}">${e.name} — ${wlRoleOf(e)}</option>`).join('')}</select>
    </div>
    <div class="field">
      <label>${wlT('le_1on1_field_room')}</label>
      <div id="wl-newproc-room-summary" style="margin-bottom:8px;">${wlNpRoomSummaryHtml()}</div>
      <button type="button" class="btn sm" onclick="wlOpenNpRoomPicker()">${wlT('hr_process_pick_room')}</button>
    </div>
    <p class="muted" style="font-size:11px;">${wlT('le_1on1_hint')}</p>
  `;
}
function wlSubmitNewProcessModal(e) {
  if (wlEmployeeCanCreateAnyProcess(WL_ME_ID)) {
    const sc = WL_SCENARIOS.find(s => s.id === document.getElementById('wl-newproc-scenario').value);
    const empId = document.getElementById('wl-newproc-employee').value;
    if (!sc) return;
    wlBtnLoading(e.currentTarget, () => {
      const p = wlCreateDraftProcess(sc, empId, null);
      wlToast(wlT('hr_process_created'));
      wlCloseModal('wl-newproc-modal');
      wlAfterNewProcessCreated(p, true);
    });
    return;
  }
  const targetId = document.getElementById('wl-newproc-person')?.value;
  if (!targetId) { wlToast(wlT('le_1on1_err_person')); return; }
  if (!wlNpRoomSelection.roomId || !wlNpRoomSelection.roomStartTime) { wlToast(wlT('le_1on1_err_room')); return; }
  wlBtnLoading(e.currentTarget, () => {
    const p = wlCreatePendingApprovalProcess(wlScenario('scenario-1on1'), WL_ME_ID, targetId, wlNpRoomSelection.roomId, wlNpRoomSelection.roomDate, wlNpRoomSelection.roomStartTime, wlNpRoomSelection.roomDurationMinutes);
    wlToast(wlT('le_1on1_sent_toast'));
    wlCloseModal('wl-newproc-modal');
    wlAfterNewProcessCreated(p, false);
  });
}
function wlAfterNewProcessCreated(p, openDetail) {
  if (typeof renderProcesses === 'function') renderProcesses();
  const grid = document.getElementById('wl-dash-grid');
  if (grid) wlRenderDashboardGrid(grid);
  if (openDetail && typeof wlOpenProcessDetail === 'function') wlOpenProcessDetail(p.id);
}

/* Dashboard "Mening jarayonlarim" kartasidagi bitta jarayon qatoriga
   bosilganda — HUDDI hr-scenarios.html'dagi kabi, shu sahifaning o'zida
   to'liq tafsilotlar oynasi ochiladi (boshqa sahifaga o'tish YO'Q — bu
   qat'iy talab qilingan). Tafsilotlar modali endi shared (wlOpenProcessDetail,
   pastda) — har qanday sahifadan ishlaydi. */
function wlOpenDashboardProcess(id) {
  wlOpenProcessDetail(id);
}

/* Har qanday mutatsiya (qadam belgilash, xona tanlash, boshlash/to'xtatish
   va h.k.) dan keyin — QAYSI sahifada bo'lishidan qat'i nazar tegishli
   ro'yxatlarni yangilaydi: hr-scenarios.html'ning o'z ro'yxati mavjud
   bo'lsa (typeof tekshiruvi bilan xavfsiz) va/yoki dashboard karta
   mavjud bo'lsa (index.html/business/dashboard-layout.html). */
function wlAfterProcessMutated() {
  if (typeof renderProcesses === 'function') renderProcesses();
  const grid = document.getElementById('wl-dash-grid');
  if (grid) wlRenderDashboardGrid(grid);
}

/* ============================================================
   Jarayon tafsilotlari — YAGONA, umumiy modal (avval faqat
   hr-scenarios.html'da bor edi, endi bu yerga — app.js — ko'chirildi va
   BOSHQA HAR QANDAY sahifadan (masalan dashboard "Mening jarayonlarim"
   kartasi) ham HUDDI O'SHANDEK ochiladi — sahifani tark etmasdan).
   Qoralama holida HAR BIR qadam o'z vaqti/xonasi/mas'ullarini mustaqil
   oladi; boshlangandan keyin — qadamlarni bajarish/natija yozish, yoki
   jarayonni erta to'xtatish (wlStopProcess — bron qilingan xonalarni ham
   bo'shatadi). Ikkinchi (ustma-ust) modal — xona tanlash, rooms.html'dagi
   bilan bir xil ko'rish/texnika. DOM'ga bir marta, kerak bo'lganda
   qo'shiladi (Pomodoro floating-card/`wlInitUserSwitcher` naqshi).
   ============================================================ */
function wlEnsureProcessDetailModal() {
  if (document.getElementById('wl-process-detail-modal')) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="modal-overlay" id="wl-process-detail-modal">
      <div class="modal" style="max-width:680px;">
        <div class="modal-head"><h3 id="wl-process-detail-title"></h3><button class="modal-close">&times;</button></div>
        <div class="modal-body" id="wl-process-detail-body"></div>
        <div class="modal-foot" style="justify-content:space-between;">
          <span class="muted" style="font-size:10.5px; max-width:220px;">${wlT('hr_process_permission_hint')}</span>
          <div style="display:flex; gap:8px;">
            <button class="btn" data-modal-cancel>${wlT('hr_process_close')}</button>
            <button class="btn" id="wl-process-delete-btn" style="display:none; color:var(--rose);">${wlT('hr_process_delete')}</button>
            <button class="btn" id="wl-process-stop-btn" style="display:none; color:var(--rose);">${wlT('hr_process_stop')}</button>
            <button class="btn" id="wl-process-pause-btn" style="display:none;">${wlT('hr_process_pause')}</button>
            <button class="btn primary" id="wl-process-resume-btn" style="display:none;">${wlT('hr_process_resume')}</button>
            <button class="btn primary" id="wl-process-begin-btn" style="display:none;">${wlT('hr_process_begin')}</button>
          </div>
        </div>
      </div>
    </div>
    <div class="modal-overlay" id="wl-room-picker-modal">
      <div class="modal" style="max-width:760px;">
        <div class="modal-head"><h3>${wlT('hr_process_pick_room_title')}</h3><button class="modal-close">&times;</button></div>
        <div class="modal-body" id="wl-room-picker-body"></div>
      </div>
    </div>
    <div class="modal-overlay" id="wl-review360-picker-modal">
      <div class="modal" style="max-width:560px;">
        <div class="modal-head"><h3>${wlT('hr_process_pick_360_title')}</h3><button class="modal-close">&times;</button></div>
        <div class="modal-body" id="wl-review360-picker-body"></div>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  wlInitModals(wrap);
  document.getElementById('wl-process-begin-btn').onclick = () => {
    const p = wlDetailProcess();
    if (!wlProcessCanStart(p)) { wlToast(wlT('hr_process_not_ready')); return; }
    wlStartProcessNow(p);
    wlToast(wlT('hr_process_started'));
    renderProcessDetail();
    wlAfterProcessMutated();
  };
  document.getElementById('wl-process-stop-btn').onclick = () => {
    wlStopProcess(wlDetailProcess());
    wlToast(wlT('hr_process_stopped'));
    renderProcessDetail();
    wlAfterProcessMutated();
  };
  document.getElementById('wl-process-pause-btn').onclick = () => {
    wlPauseProcess(wlDetailProcess());
    wlToast(wlT('hr_process_paused_toast'));
    renderProcessDetail();
    wlAfterProcessMutated();
  };
  document.getElementById('wl-process-resume-btn').onclick = () => {
    wlResumeProcess(wlDetailProcess());
    wlToast(wlT('hr_process_resumed_toast'));
    renderProcessDetail();
    wlAfterProcessMutated();
  };
  document.getElementById('wl-process-delete-btn').onclick = () => {
    wlDeleteProcess(wlDetailProcess());
    wlToast(wlT('hr_process_deleted'));
    wlCloseModal('wl-process-detail-modal');
    wlAfterProcessMutated();
  };
}
let wlDetailProcessId = null;
function wlOpenProcessDetail(id) {
  wlEnsureProcessDetailModal();
  wlDetailProcessId = id;
  renderProcessDetail();
  wlOpenModal('wl-process-detail-modal');
}
function wlDetailProcess() { return WL_PROCESSES.find(p => p.id === wlDetailProcessId); }

function wlStepSettingIconsHtml(step) {
  const one = (flag, icon, key) => `<span title="${wlT(key)}" style="color:${flag ? 'var(--primary)' : 'var(--border)'}; opacity:${flag ? '1' : '.45'}; flex-shrink:0;">${wlIcon(icon, 'ico-xs')}</span>`;
  return `<div style="display:flex; gap:5px; flex-shrink:0;">
    ${one(step.needsTimeRange, 'clock', 'hr_step_setting_time')}
    ${one(step.needsAssignees, 'people', 'hr_step_setting_assignees')}
    ${one(step.needsRoom, 'room', 'hr_step_setting_room')}
    ${one(step.needs360, 'radar', 'hr_step_setting_360')}
    ${one(step.allowComment, 'feedback', 'hr_step_setting_comment')}
  </div>`;
}

function employeeOptionsFor(step, i) {
  return WL_EMPLOYEES.map(e => `
    <label class="wl-perm-check" style="display:flex; font-size:11.5px; gap:6px;">
      <input type="checkbox" ${step.assigneeIds.includes(e.id) ? 'checked' : ''} onchange="wlDraftAssigneeToggle(${i}, '${e.id}', this.checked)">
      <span>${e.name}</span>
    </label>`).join('');
}
function wlDraftAssigneeToggle(i, empId, checked) {
  const step = wlDetailProcess().steps[i];
  if (checked) { if (!step.assigneeIds.includes(empId)) step.assigneeIds.push(empId); }
  else { step.assigneeIds = step.assigneeIds.filter(id => id !== empId); }
  wlSaveProcesses();
  wlAfterProcessMutated();
}

function renderProcessDetail() {
  const p = wlDetailProcess();
  if (!p) return;
  const sc = wlScenario(p.scenarioId);
  const emp = wlEmployee(p.empId);
  document.getElementById('wl-process-detail-title').textContent = `${sc ? sc.name : ''} — ${emp.name}`;
  const body = document.getElementById('wl-process-detail-body');
  const beginBtn = document.getElementById('wl-process-begin-btn');
  const stopBtn = document.getElementById('wl-process-stop-btn');
  const pauseBtn = document.getElementById('wl-process-pause-btn');
  const resumeBtn = document.getElementById('wl-process-resume-btn');
  const deleteBtn = document.getElementById('wl-process-delete-btn');
  beginBtn.style.display = p.status === 'draft' ? '' : 'none';
  deleteBtn.style.display = p.status === 'draft' ? '' : 'none';
  stopBtn.style.display = (p.status === 'in_progress' || p.status === 'paused') ? '' : 'none';
  pauseBtn.style.display = p.status === 'in_progress' ? '' : 'none';
  resumeBtn.style.display = p.status === 'paused' ? '' : 'none';

  if (p.status === 'draft') {
    body.innerHTML = `
      ${p.sourceRequestId ? `<div class="chip blue" style="margin-bottom:12px;">${wlT('hr_process_from_request')}</div>` : ''}
      <p class="muted" style="font-size:11.5px; margin-bottom:14px;">${wlT('hr_process_detail_fill_hint')}</p>
      <div style="display:flex; flex-direction:column; gap:12px;">
        ${p.steps.map((s, i) => `
          <div style="border:1px solid var(--border); border-radius:var(--radius-sm); padding:14px;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-size:12.5px; font-weight:700;">${i + 1}. ${s.name}</span>
              ${wlStepSettingIconsHtml(s)}
            </div>
            ${s.details ? `<p class="muted" style="font-size:11px; margin-top:2px;">${s.details}</p>` : ''}
            ${s.needsAssignees ? `<div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:10px; max-height:110px; overflow-y:auto; padding:8px; border:1px solid var(--border); border-radius:var(--radius-sm);">${employeeOptionsFor(s, i)}</div>` : ''}
            ${s.needsRoom ? `
            <div style="margin-top:10px; padding-top:10px; border-top:1px dashed var(--border);">
              <label class="muted" style="font-size:10.5px; font-weight:700; display:block; margin-bottom:6px;">${wlT('hr_process_step_room_field')}</label>
              <div id="wl-pd-room-summary-${i}" style="margin-bottom:8px;">${wlRoomPickSummaryHtml(s)}</div>
              <button type="button" class="btn sm" onclick="wlOpenRoomPicker(${i})">${wlT(s.roomId ? 'hr_process_change_room' : 'hr_process_pick_room')}</button>
            </div>` : (s.needsTimeRange ? `
            <div class="grid cols-2" style="margin-top:10px;">
              <div class="field" style="margin:0;"><label>${wlT('hr_process_step_start_date')}</label><input type="date" id="wl-pd-step-start-${i}" value="${s.startDate}" onchange="wlDraftStepDateChange(${i})"></div>
              <div class="field" style="margin:0;"><label>${wlT('hr_process_step_end_date')}</label><input type="date" id="wl-pd-step-end-${i}" value="${s.endDate}" onchange="wlDraftStepDateChange(${i})"></div>
            </div>` : '')}
            ${s.needs360 ? `
            <div style="margin-top:10px; padding-top:10px; border-top:1px dashed var(--border);">
              <label class="muted" style="font-size:10.5px; font-weight:700; display:block; margin-bottom:6px;">${wlT('hr_process_step_360_field')}</label>
              <div id="wl-pd-360-summary-${i}" style="margin-bottom:8px;">${wlReview360PickSummaryHtml(s)}</div>
              <button type="button" class="btn sm" onclick="wlOpenReview360Picker(${i})">${wlT(s.review360Id ? 'hr_process_change_360' : 'hr_process_pick_360')}</button>
            </div>` : ''}
          </div>
        `).join('')}
      </div>
    `;
  } else {
    const range = wlProcessDateRange(p);
    body.innerHTML = `
      ${range ? `<div class="muted" style="font-size:11.5px; margin-bottom:4px;">${range.start}${range.end !== range.start ? ' — ' + range.end : ''}</div>` : ''}
      <div class="divider"></div>
      <div class="timeline" id="wl-pd-steps"></div>
    `;
    const stepsEl = document.getElementById('wl-pd-steps');
    /* Ulangan-node (connected-node) ko'rinish — mavjud `.timeline`/`.tl-item`/
       `.tl-dot` komponenti qayta ishlatilgan: bajarilgan qadam yashil belgi,
       bajarilmagani kulrang bo'sh doira, orasidagi chiziq avtomatik chiziladi. */
    stepsEl.innerHTML = p.steps.map((s, i) => `
      <div class="tl-item">
        <div class="tl-dot" style="background:${s.done ? 'var(--green-50)' : 'var(--slate-100)'}; color:${s.done ? 'var(--green)' : 'var(--muted)'};">${s.done ? wlIcon('check', 'ico-xs') : (i + 1)}</div>
        <div class="tl-body">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="tl-title" style="${s.done ? '' : 'color:var(--muted);'}">${s.name}</span>
            ${wlStepSettingIconsHtml(s)}
          </div>
          ${s.needsRoom && s.roomId ? `
          <div style="margin-top:6px;">
            <span class="chip slate" style="font-size:10px;">${wlIcon('room', 'ico-xs')} ${(wlAllRoomsFlat().find(r => r.id === s.roomId) || {}).name || ''} &middot; ${s.roomDate} ${s.roomStartTime} (${s.roomDurationMinutes} daq)</span>
          </div>` : (s.needsTimeRange && s.startDate ? `
          <div style="margin-top:6px;">
            <span class="chip slate" style="font-size:10px;">${wlIcon('clock', 'ico-xs')} ${s.startDate} — ${s.endDate}</span>
          </div>` : '')}
          ${s.needs360 && s.review360Id ? `
          <div style="margin-top:6px;">
            <a href="three-sixty.html?open=${s.review360Id}" class="chip ${wl360IsOpen(wl360Review(s.review360Id)) ? 'blue' : 'slate'}" style="font-size:10px; text-decoration:none;">${wlIcon('radar', 'ico-xs')} ${wlT('hr_process_step_360_field')} &middot; ${wl360IsOpen(wl360Review(s.review360Id)) ? wlT('t360_status_open') : wlT('t360_status_closed')}</a>
          </div>` : ''}
          ${s.details ? `<p class="tl-text">${s.details}</p>` : ''}
          ${s.needsAssignees && s.assigneeIds.length ? `
            <div style="display:flex; flex-direction:column; gap:6px; margin-top:10px;">
              ${s.assigneeIds.map(id => {
                const e = wlEmployee(id);
                if (!e) return '';
                const done = s.doneBy.includes(id);
                return `
                <label style="display:flex; align-items:center; gap:8px; font-size:12px; cursor:pointer;">
                  <input type="checkbox" ${done ? 'checked' : ''} onchange="wlStepAssigneeToggle(${i}, '${id}')">
                  <span style="${done ? '' : 'color:var(--muted);'}">${e.name}</span>
                </label>`;
              }).join('')}
            </div>` : `
            <label style="display:flex; align-items:center; gap:8px; font-size:12px; cursor:pointer; margin-top:10px;">
              <input type="checkbox" ${s.done ? 'checked' : ''} onchange="wlStepSimpleToggle(${i})">
              <span>${wlT('hr_process_mark_done')}</span>
            </label>`}
          ${wlStepNotesHtml(s, i)}
        </div>
      </div>
    `).join('');
    stepsEl.querySelectorAll('[data-note-idx]').forEach(ta => {
      ta.onblur = () => {
        const idx = Number(ta.dataset.noteIdx);
        if (ta.dataset.noteAssignee) {
          if (!p.steps[idx].notesByAssignee) p.steps[idx].notesByAssignee = {};
          p.steps[idx].notesByAssignee[ta.dataset.noteAssignee] = ta.value;
        } else {
          p.steps[idx].note = ta.value;
        }
        wlSaveProcesses();
      };
    });
  }
}

/* Xona tanlash — endi INLINE emas, alohida "Xonalarni bron qilish"
   uslubidagi modalda (rooms.html'dagi bilan bir xil ko'rish/texnika:
   bino-tablari, sana, xona kartalari band-vaqt ro'yxati bilan). Ikki
   bosqichli: 1) xona tanlanadi ("browse"), 2) o'sha xonaning HAQIQIY
   bo'sh-vaqt panjarasidan aniq boshlanish+davomiylik tanlanadi ("time").
   Tasdiqlanganda tanlov to'g'ridan-to'g'ri shu qadamga yoziladi va
   jarayon tafsilotlari + fondagi ro'yxat darhol yangilanadi. */
function wlRoomPickSummaryHtml(step) {
  if (!step.roomId) return `<p class="muted" style="font-size:11.5px;">${wlT('hr_process_no_room_selected')}</p>`;
  const room = wlAllRoomsFlat().find(r => r.id === step.roomId);
  const endTime = wlMinToTime(wlTimeToMin(step.roomStartTime) + step.roomDurationMinutes);
  return `<span class="chip primary">${wlIcon('room', 'ico-xs')} ${room ? room.name : ''} &middot; ${step.roomDate} ${step.roomStartTime}–${endTime}</span>`;
}

let wlRoomPickerStepIdx = null;
let wlPickerBuildingId = null;
let wlPickerDate = '';
let wlPickerPhase = 'browse';
let wlPickerRoomId = null;
let wlPickerStart = '';
let wlPickerDuration = 30;

function wlOpenRoomPicker(stepIdx) {
  const step = wlDetailProcess().steps[stepIdx];
  wlRoomPickerStepIdx = stepIdx;
  wlPickerDate = step.roomDate || WL_ROOM_BOOKINGS_TODAY;
  const existingRoom = step.roomId ? wlAllRoomsFlat().find(r => r.id === step.roomId) : null;
  wlPickerBuildingId = existingRoom ? WL_BUILDINGS.find(b => b.name === existingRoom.buildingName)?.id : (WL_BUILDINGS[0] ? WL_BUILDINGS[0].id : null);
  wlPickerPhase = 'browse';
  wlPickerRoomId = null;
  wlPickerStart = '';
  wlPickerDuration = 30;
  renderRoomPicker();
  wlOpenModal('wl-room-picker-modal');
}
function renderRoomPicker() {
  document.getElementById('wl-room-picker-body').innerHTML = wlPickerPhase === 'time' ? wlRoomPickerTimeHtml() : wlRoomPickerBrowseHtml();
}
const WL_PICKER_WEEKDAY_ORDER = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
function wlRoomPickerBrowseHtml() {
  const buildingTabs = WL_BUILDINGS.length > 1 ? `<div class="tabs" style="margin-bottom:14px;">${WL_BUILDINGS.map(b => `<button type="button" class="tab-btn ${b.id === wlPickerBuildingId ? 'active' : ''}" onclick="wlPickerSwitchBuilding('${b.id}')">${b.name}</button>`).join('')}</div>` : '';
  const building = WL_BUILDINGS.find(b => b.id === wlPickerBuildingId) || WL_BUILDINGS[0];
  const dow = WL_PICKER_WEEKDAY_ORDER[new Date(wlPickerDate + 'T00:00:00').getDay()];
  const rooms = building ? building.floors.flatMap(fl => fl.rooms.map(r => ({ ...r, buildingName: building.name, floorName: fl.name }))) : [];
  return `
    <div class="field" style="max-width:220px;"><label>${wlT('rooms_date_label')}</label><input type="date" id="wl-picker-date" value="${wlPickerDate}" onchange="wlPickerDateChange()"></div>
    ${buildingTabs}
    <div class="grid cols-2" style="max-height:420px; overflow-y:auto;">
      ${rooms.map(r => {
        const working = r.status === 'active' && r.workDays.includes(dow);
        const bookings = working ? [...wlRoomBookingsFor(r.id, wlPickerDate)].sort((a, b) => wlTimeToMin(a.startTime) - wlTimeToMin(b.startTime)) : [];
        return `
        <div class="room-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <div>
              <div class="rname">${r.name}</div>
              <div class="muted" style="font-size:11.5px;">${r.cap} kishilik &middot; ${r.hoursStart}–${r.hoursEnd}</div>
            </div>
            ${working ? `<span class="chip slate">${bookings.length} band</span>` : `<span class="chip rose">${r.status !== 'active' ? wlT('owner_room_status_inactive') : wlT('rooms_not_working_today')}</span>`}
          </div>
          ${working ? `
          <div style="margin-top:10px; display:flex; flex-wrap:wrap; gap:6px;">
            ${bookings.map(b => `<span class="chip rose" style="font-size:10px;">${b.startTime}–${wlMinToTime(wlTimeToMin(b.startTime) + b.durationMinutes)}</span>`).join('') || `<span class="muted" style="font-size:11px;">${wlT('rooms_no_busy')}</span>`}
          </div>
          <button type="button" class="btn sm primary" style="width:100%; margin-top:10px;" onclick="wlPickerSelectRoom('${r.id}')">${wlT('hr_process_pick_room_select')}</button>
          ` : ''}
        </div>`;
      }).join('')}
    </div>
  `;
}
function wlPickerSwitchBuilding(buildingId) { wlPickerBuildingId = buildingId; renderRoomPicker(); }
function wlPickerDateChange() { wlPickerDate = document.getElementById('wl-picker-date').value; renderRoomPicker(); }
function wlPickerSelectRoom(roomId) {
  wlPickerRoomId = roomId;
  wlPickerStart = '';
  wlPickerPhase = 'time';
  renderRoomPicker();
}
function wlRoomPickerTimeHtml() {
  const room = wlAllRoomsFlat().find(r => r.id === wlPickerRoomId);
  return `
    <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
      <span style="font-weight:800; font-size:13.5px;">${room ? room.name : ''}</span>
      <span class="muted" style="font-size:11.5px;">&middot; ${wlPickerDate}</span>
    </div>
    <p class="muted" style="font-size:11.5px; margin-bottom:10px;">${wlT('hr_process_pick_room_pick_time')}</p>
    ${wlRoomGridHtml(room, wlPickerDate, 'wlPickerPickStart', wlPickerStart, wlPickerDuration)}
    <label class="muted" style="font-size:10.5px; font-weight:700; display:block; margin-top:14px; margin-bottom:6px;">${wlT('hr_process_step_duration')}</label>
    ${wlDurationPickerHtml('wl-picker-dur', wlPickerDuration, 'wlPickerSetDuration')}
    <div id="wl-picker-summary" style="margin-top:10px;">${wlPickerSummaryHtml()}</div>
    <div style="display:flex; gap:8px; margin-top:16px;">
      <button type="button" class="btn" onclick="wlPickerBack()">${wlT('hr_process_pick_room_back')}</button>
      <button type="button" class="btn primary" style="flex:1;" onclick="wlPickerConfirm()">${wlT('hr_process_pick_room_confirm')}</button>
    </div>
  `;
}
function wlPickerSummaryHtml() {
  if (!wlPickerStart) return '';
  const free = wlRoomRangeFree(wlPickerRoomId, wlPickerDate, wlPickerStart, wlPickerDuration);
  const endTime = wlMinToTime(wlTimeToMin(wlPickerStart) + wlPickerDuration);
  return `<span class="chip ${free ? 'green' : 'rose'}">${free ? wlT('hr_room_free') : wlT('hr_room_busy')} — ${wlPickerStart}–${endTime}</span>`;
}
function wlPickerPickStart(roomId, time) { wlPickerStart = time; renderRoomPicker(); }
function wlPickerSetDuration(minutes) {
  if (!minutes || minutes < 5) return;
  wlPickerDuration = minutes;
  renderRoomPicker();
}
function wlPickerBack() { wlPickerPhase = 'browse'; renderRoomPicker(); }
function wlPickerConfirm() {
  if (!wlPickerStart) { wlToast("Boshlanish vaqtini tanlang."); return; }
  const step = wlDetailProcess().steps[wlRoomPickerStepIdx];
  step.roomId = wlPickerRoomId;
  step.roomDate = wlPickerDate;
  step.roomStartTime = wlPickerStart;
  step.roomDurationMinutes = wlPickerDuration;
  wlSaveProcesses();
  wlCloseModal('wl-room-picker-modal');
  renderProcessDetail();
  wlAfterProcessMutated();
}

/* ============================================================
   360° biriktirish — xona tanlashga o'xshab, `needs360` belgilangan
   qadamga: (a) o'sha hodim uchun mavjud, hali TUGAMAGAN 360'lardan
   birini tanlash, yoki (b) shu yerning o'zida yangisini yaratish (HR
   yaratadi, target avtomatik jarayon egasiga qulflangan) — yaratilgan
   zahoti jarayonga biriktiriladi. Room-picker bilan bir xil ustma-ust
   modal naqshi (wlEnsureProcessDetailModal'da bir marta DOM'ga
   qo'shiladi).
   ============================================================ */
function wlReview360PickSummaryHtml(step) {
  if (!step.review360Id) return `<p class="muted" style="font-size:11.5px;">${wlT('hr_process_no_360_selected')}</p>`;
  const review = wl360Review(step.review360Id);
  if (!review) return `<p class="muted" style="font-size:11.5px;">${wlT('hr_process_no_360_selected')}</p>`;
  const open = wl360IsOpen(review);
  return `<span class="chip ${open ? 'blue' : 'slate'}">${wlIcon('radar', 'ico-xs')} ${open ? wlT('t360_status_open') : wlT('t360_status_closed')} &middot; ${wlT('t360_deadline_label')}: ${review.deadline || '—'}</span>`;
}

let wlReview360PickerStepIdx = null;
let wlReview360PickerMode = 'list';
function wlOpenReview360Picker(stepIdx) {
  wlReview360PickerStepIdx = stepIdx;
  wlReview360PickerMode = 'list';
  renderReview360Picker();
  wlOpenModal('wl-review360-picker-modal');
}
function renderReview360Picker() {
  document.getElementById('wl-review360-picker-body').innerHTML = wlReview360PickerMode === 'create' ? wlReview360PickerCreateHtml() : wlReview360PickerListHtml();
  if (wlReview360PickerMode === 'create') wlRender360PickerReviewersBox();
}
function wlReview360PickerListHtml() {
  const p = wlDetailProcess();
  const open = wl360OpenReviewsFor(p.empId);
  return `
    <p class="muted" style="font-size:11.5px; margin-bottom:10px;">${wlT('hr_process_pick_360_hint')}</p>
    <div style="display:flex; flex-direction:column; gap:8px; max-height:280px; overflow-y:auto;">
      ${open.map(r => `
        <div class="wl-switch-user-row" style="border:1px solid var(--border);" onclick="wlReview360PickerSelect('${r.id}')">
          <span style="flex:1; font-size:12px;">${wlT('t360_deadline_label')}: ${r.deadline || '—'}</span>
          <span class="chip blue" style="font-size:9.5px;">${wlT('t360_status_open')}</span>
        </div>`).join('') || `<p class="muted" style="font-size:11.5px;">${wlT('hr_process_no_open_360')}</p>`}
    </div>
    <button type="button" class="btn primary sm" style="width:100%; margin-top:14px;" onclick="wlReview360PickerGoCreate()">${wlT('t360_create_btn')}</button>
  `;
}
function wlReview360PickerSelect(reviewId) {
  const step = wlDetailProcess().steps[wlReview360PickerStepIdx];
  step.review360Id = reviewId;
  wlSaveProcesses();
  wlCloseModal('wl-review360-picker-modal');
  renderProcessDetail();
  wlAfterProcessMutated();
}
function wlReview360PickerGoCreate() { wlReview360PickerMode = 'create'; renderReview360Picker(); }
function wlReview360PickerCreateHtml() {
  const p = wlDetailProcess();
  const emp = wlEmployee(p.empId);
  return `
    <div style="display:flex; align-items:center; gap:10px; margin-bottom:14px;">
      ${wlAvatar(emp, 32)}
      <div><div style="font-size:12.5px; font-weight:700;">${emp.name}</div><div class="muted" style="font-size:10.5px;">${wlT('t360_field_target')}</div></div>
    </div>
    <div class="field">
      <label>${wlT('t360_field_reviewers')}</label>
      <p class="muted" style="font-size:10.5px; margin:-2px 0 8px;">${wlT('t360_field_reviewers_hint')}</p>
      <div id="wl-pd-360-reviewers" style="display:flex; flex-direction:column; gap:6px; max-height:200px; overflow-y:auto; padding:8px; border:1px solid var(--border); border-radius:var(--radius-sm);"></div>
    </div>
    <div class="field"><label>${wlT('t360_field_deadline')}</label><input type="date" id="wl-pd-360-deadline"></div>
    <div style="display:flex; gap:8px; margin-top:14px;">
      <button type="button" class="btn" onclick="wlReview360PickerBack()">${wlT('hr_process_pick_room_back')}</button>
      <button type="button" class="btn primary" style="flex:1;" onclick="wlReview360PickerCreateConfirm()">${wlT('save')}</button>
    </div>
  `;
}
function wlRender360PickerReviewersBox() {
  const p = wlDetailProcess();
  document.getElementById('wl-pd-360-reviewers').innerHTML = WL_EMPLOYEES.filter(e => e.id !== p.empId).map(e => `
    <label class="wl-perm-check" style="display:flex;">
      <input type="checkbox" class="wl-pd-360-reviewer-cb" value="${e.id}">
      <span>${e.name} — ${wlRoleOf(e)}</span>
    </label>
  `).join('');
}
function wlReview360PickerBack() { wlReview360PickerMode = 'list'; renderReview360Picker(); }
function wlReview360PickerCreateConfirm() {
  const p = wlDetailProcess();
  const reviewerIds = [...document.querySelectorAll('.wl-pd-360-reviewer-cb:checked')].map(cb => cb.value);
  const deadline = document.getElementById('wl-pd-360-deadline').value;
  if (!deadline) { wlToast(wlT('t360_err_deadline')); return; }
  const review = wlCreate360Review(p.empId, reviewerIds, deadline, 'process', p.id);
  const step = p.steps[wlReview360PickerStepIdx];
  step.review360Id = review.id;
  wlSaveProcesses();
  wlCloseModal('wl-review360-picker-modal');
  wlToast(wlT('t360_created_toast'));
  renderProcessDetail();
  wlAfterProcessMutated();
}

function wlDraftStepDateChange(i) {
  const p = wlDetailProcess();
  p.steps[i].startDate = document.getElementById(`wl-pd-step-start-${i}`).value;
  p.steps[i].endDate = document.getElementById(`wl-pd-step-end-${i}`).value;
  wlSaveProcesses();
  wlAfterProcessMutated();
}

/* Natija/eslatma yozish maydoni — kattaroq, chiroyli (`.field textarea` —
   loyihaning umumiy input-uslubi). Agar qadamga bir nechta mas'ul
   biriktirilgan bo'lsa, HAR BIRI uchun ALOHIDA maydon (bittasi ikkinchisiga
   yoza olmaydi) — hozircha faqat ma'lumot darajasida ajratilgan
   (`step.notesByAssignee[empId]`); real foydalanuvchi-sessiyasi bo'lmagani
   uchun "faqat o'zi yoza oladi" cheklovi runtime'da ta'minlanmaydi (loyihaning
   umumiy RBAC-cheklovi bilan bir xil — keyinchalik haqiqiy autentifikatsiya
   qo'shilganda tabiiy ravishda ishlaydi). */
function wlStepNotesHtml(s, i) {
  if (!s.allowComment) return '';
  if (s.needsAssignees && s.assigneeIds.length) {
    return s.assigneeIds.map(id => {
      const e = wlEmployee(id);
      if (!e) return '';
      const val = (s.notesByAssignee && s.notesByAssignee[id]) || '';
      return `
      <div class="field" style="margin-top:12px;">
        <label style="display:flex; align-items:center; gap:6px;">${wlAvatar(e, 18)} ${e.name}</label>
        <textarea data-note-idx="${i}" data-note-assignee="${id}" placeholder="${wlT('hr_process_step_note_ph')}" style="min-height:90px; font-size:12.5px;">${val}</textarea>
      </div>`;
    }).join('');
  }
  return `
  <div class="field" style="margin-top:12px;">
    <textarea data-note-idx="${i}" placeholder="${wlT('hr_process_step_note_ph')}" style="min-height:90px; font-size:12.5px;">${s.note || ''}</textarea>
  </div>`;
}

function wlStepSimpleToggle(idx) {
  wlToggleStepDone(wlDetailProcess(), idx);
  renderProcessDetail();
  wlAfterProcessMutated();
}
function wlStepAssigneeToggle(idx, empId) {
  wlToggleStepAssigneeDone(wlDetailProcess(), idx, empId);
  renderProcessDetail();
  wlAfterProcessMutated();
}

/* Xona+vaqt tanlagichi — hr-scenarios.html'dagi jarayon-qadami xona-
   pikeri bilan bir xil ikki bosqichli naqsh (browse → time), "+ Yangi
   jarayon" modali ichida ikkinchi (ustma-ust) modal sifatida. */
function wlNpRoomSummaryHtml() {
  if (!wlNpRoomSelection.roomId) return `<p class="muted" style="font-size:11.5px;">${wlT('hr_process_no_room_selected')}</p>`;
  const room = wlAllRoomsFlat().find(r => r.id === wlNpRoomSelection.roomId);
  const endTime = wlMinToTime(wlTimeToMin(wlNpRoomSelection.roomStartTime) + wlNpRoomSelection.roomDurationMinutes);
  return `<span class="chip primary">${wlIcon('room', 'ico-xs')} ${room ? room.name : ''} &middot; ${wlNpRoomSelection.roomDate} ${wlNpRoomSelection.roomStartTime}–${endTime}</span>`;
}
function wlOpenNpRoomPicker() {
  wlNpDate = wlNpRoomSelection.roomDate || WL_ROOM_BOOKINGS_TODAY;
  const existingRoom = wlNpRoomSelection.roomId ? wlAllRoomsFlat().find(r => r.id === wlNpRoomSelection.roomId) : null;
  wlNpBuildingId = existingRoom ? WL_BUILDINGS.find(b => b.name === existingRoom.buildingName)?.id : (WL_BUILDINGS[0] ? WL_BUILDINGS[0].id : null);
  wlNpPhase = 'browse';
  wlNpPickRoomId = null;
  wlRenderNpPicker();
  wlOpenModal('wl-newproc-room-modal');
}
function wlRenderNpPicker() {
  document.getElementById('wl-newproc-room-body').innerHTML = wlNpPhase === 'time' ? wlNpTimeHtml() : wlNpBrowseHtml();
}
const WL_NP_WEEKDAY_ORDER = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
function wlNpBrowseHtml() {
  const buildingTabs = WL_BUILDINGS.length > 1 ? `<div class="tabs" style="margin-bottom:14px;">${WL_BUILDINGS.map(b => `<button type="button" class="tab-btn ${b.id === wlNpBuildingId ? 'active' : ''}" onclick="wlNpSwitchBuilding('${b.id}')">${b.name}</button>`).join('')}</div>` : '';
  const building = WL_BUILDINGS.find(b => b.id === wlNpBuildingId) || WL_BUILDINGS[0];
  const dow = WL_NP_WEEKDAY_ORDER[new Date(wlNpDate + 'T00:00:00').getDay()];
  const rooms = building ? building.floors.flatMap(fl => fl.rooms.map(r => ({ ...r, buildingName: building.name, floorName: fl.name }))) : [];
  return `
    <div class="field" style="max-width:220px;"><label>${wlT('rooms_date_label')}</label><input type="date" id="wl-newproc-picker-date" value="${wlNpDate}" onchange="wlNpDateChange()"></div>
    ${buildingTabs}
    <div class="grid cols-2" style="max-height:420px; overflow-y:auto;">
      ${rooms.map(r => {
        const working = r.status === 'active' && r.workDays.includes(dow);
        const bookings = working ? [...wlRoomBookingsFor(r.id, wlNpDate)].sort((a, b) => wlTimeToMin(a.startTime) - wlTimeToMin(b.startTime)) : [];
        return `
        <div class="room-card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
            <div>
              <div class="rname">${r.name}</div>
              <div class="muted" style="font-size:11.5px;">${r.cap} kishilik &middot; ${r.hoursStart}–${r.hoursEnd}</div>
            </div>
            ${working ? `<span class="chip slate">${bookings.length} band</span>` : `<span class="chip rose">${r.status !== 'active' ? wlT('owner_room_status_inactive') : wlT('rooms_not_working_today')}</span>`}
          </div>
          ${working ? `
          <div style="margin-top:10px; display:flex; flex-wrap:wrap; gap:6px;">
            ${bookings.map(b => `<span class="chip rose" style="font-size:10px;">${b.startTime}–${wlMinToTime(wlTimeToMin(b.startTime) + b.durationMinutes)}</span>`).join('') || `<span class="muted" style="font-size:11px;">${wlT('rooms_no_busy')}</span>`}
          </div>
          <button type="button" class="btn sm primary" style="width:100%; margin-top:10px;" onclick="wlNpSelectRoom('${r.id}')">${wlT('hr_process_pick_room_select')}</button>
          ` : ''}
        </div>`;
      }).join('')}
    </div>
  `;
}
function wlNpSwitchBuilding(buildingId) { wlNpBuildingId = buildingId; wlRenderNpPicker(); }
function wlNpDateChange() { wlNpDate = document.getElementById('wl-newproc-picker-date').value; wlRenderNpPicker(); }
function wlNpSelectRoom(roomId) {
  wlNpPickRoomId = roomId;
  wlNpRoomSelection.roomStartTime = '';
  wlNpPhase = 'time';
  wlRenderNpPicker();
}
function wlNpTimeHtml() {
  const room = wlAllRoomsFlat().find(r => r.id === wlNpPickRoomId);
  return `
    <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
      <span style="font-weight:800; font-size:13.5px;">${room ? room.name : ''}</span>
      <span class="muted" style="font-size:11.5px;">&middot; ${wlNpDate}</span>
    </div>
    <p class="muted" style="font-size:11.5px; margin-bottom:10px;">${wlT('hr_process_pick_room_pick_time')}</p>
    ${wlRoomGridHtml(room, wlNpDate, 'wlNpPickStart', wlNpRoomSelection.roomStartTime, wlNpRoomSelection.roomDurationMinutes)}
    <label class="muted" style="font-size:10.5px; font-weight:700; display:block; margin-top:14px; margin-bottom:6px;">${wlT('hr_process_step_duration')}</label>
    ${wlDurationPickerHtml('wl-newproc-dur', wlNpRoomSelection.roomDurationMinutes, 'wlNpSetDuration')}
    <div style="display:flex; gap:8px; margin-top:16px;">
      <button type="button" class="btn" onclick="wlNpPickerBack()">${wlT('hr_process_pick_room_back')}</button>
      <button type="button" class="btn primary" style="flex:1;" onclick="wlNpPickerConfirm()">${wlT('hr_process_pick_room_confirm')}</button>
    </div>
  `;
}
function wlNpPickStart(roomId, time) { wlNpRoomSelection.roomStartTime = time; wlRenderNpPicker(); }
function wlNpSetDuration(minutes) {
  if (!minutes || minutes < 5) return;
  wlNpRoomSelection.roomDurationMinutes = minutes;
  wlRenderNpPicker();
}
function wlNpPickerBack() { wlNpPhase = 'browse'; wlRenderNpPicker(); }
function wlNpPickerConfirm() {
  if (!wlNpRoomSelection.roomStartTime) { wlToast(wlT('le_1on1_err_room')); return; }
  wlNpRoomSelection.roomId = wlNpPickRoomId;
  wlNpRoomSelection.roomDate = wlNpDate;
  wlCloseModal('wl-newproc-room-modal');
  const summaryEl = document.getElementById('wl-newproc-room-summary');
  if (summaryEl) summaryEl.innerHTML = wlNpRoomSummaryHtml();
}

/* ============================================================
   HR Calendar — shared rendering, used by hr-calendar.html (full page, all
   employees) and the "Mening kalendarim" dashboard modal (index.html, only
   WL_ME_ID's own row). Centralizing here means the office check-in/out
   times shown inside each day-cell, the legend and the click-to-set picker
   behave identically in both places. Only one HR-calendar table is ever
   visible at a time (the two live on different pages), so a single
   module-level "which table to re-render after a pick" callback is enough.
   ============================================================ */
/* Labels are i18n keys, not literal text — resolved via wlT() at render time
   (each function below calls wlT(meta.labelKey) rather than reading .label
   directly) so the shared renderer stays in sync when the language toggle
   reloads the page. */
const WL_HRCAL_STATUS_META = {
  office:       { labelKey: 'hrcal_status_office',       icon: 'building' },
  remote:       { labelKey: 'hrcal_status_remote',        icon: 'home' },
  sick:         { labelKey: 'hrcal_status_sick',          icon: 'cross' },
  authorized:   { labelKey: 'hrcal_status_authorized',    icon: 'calendar' },
  unauthorized: { labelKey: 'hrcal_status_unauthorized',  icon: 'close' },
};
const WL_HRCAL_NEUTRAL_META = {
  weekend: { labelKey: 'hrcal_status_weekend' },
  future:  { labelKey: 'hrcal_status_future' },
};
const WL_HRCAL_DOW_KEYS = ['hrcal_dow_0', 'hrcal_dow_1', 'hrcal_dow_2', 'hrcal_dow_3', 'hrcal_dow_4', 'hrcal_dow_5', 'hrcal_dow_6'];

function wlHrCalDaysBetween(fromStr, toStr) {
  const days = [];
  let d = new Date(fromStr + 'T00:00:00');
  const end = new Date(toStr + 'T00:00:00');
  while (d <= end) { days.push(wlDateStr(d)); d.setDate(d.getDate() + 1); }
  return days;
}

function wlHrCalLegendHtml() {
  return [
    ...Object.entries(WL_HRCAL_STATUS_META).map(([key, meta]) => `<div class="wl-hrcal-legend-item"><span class="wl-hrcal-legend-dot ${key}"></span>${wlT(meta.labelKey)}</div>`),
    ...Object.entries(WL_HRCAL_NEUTRAL_META).map(([key, meta]) => `<div class="wl-hrcal-legend-item"><span class="wl-hrcal-legend-dot ${key}"></span>${wlT(meta.labelKey)}</div>`),
  ].join('');
}

function wlHrCalCellHtml(emp, dateStr, todayStr) {
  const st = wlHrCalStatus(emp.id, dateStr);
  const meta = WL_HRCAL_STATUS_META[st];
  const editable = dateStr >= todayStr && st !== 'weekend';
  let title = meta ? `${emp.name} — ${dateStr} — ${wlT(meta.labelKey)}` : (st === 'weekend' ? wlT('hrcal_status_weekend') : `${wlT('hrcal_status_future')} — ${wlT('hrcal_pick_status_hint')}`);
  if (st === 'authorized' || st === 'sick') title += ` — ${wlHrCalReason(emp.id, dateStr, st)}`;
  if (st === 'unauthorized') title += ` — ${wlT('hrcal_no_reason')}`;
  const onclick = editable ? `onclick="wlHrCalOpenPicker('${emp.id}', '${dateStr}')"` : '';
  const timesHtml = st === 'office' ? (t => `<div class="wl-hrcal-times"><span>${t.in}</span><span>${t.out}</span></div>`)(wlHrCalTimes(emp.id, dateStr)) : '';
  return `<td class="wl-hrcal-cell-wrap"><div class="wl-hrcal-cell ${st} ${editable ? 'editable' : ''}" title="${title}" ${onclick}>${timesHtml}</div></td>`;
}

function wlHrCalRowHtml(emp, days, todayStr, showSummary) {
  const statuses = days.map(ds => wlHrCalStatus(emp.id, ds));
  const cells = days.map(ds => wlHrCalCellHtml(emp, ds, todayStr)).join('');

  let summaryHtml = '';
  if (showSummary) {
    const workingDays = statuses.filter(s => s !== 'weekend' && s !== 'future').length;
    const worked = statuses.filter(s => s === 'office' || s === 'remote').length;
    const counts = { remote: 0, sick: 0, authorized: 0, unauthorized: 0 };
    statuses.forEach(s => { if (counts[s] !== undefined) counts[s]++; });
    summaryHtml = `
      <td class="wl-hrcal-summary-col">
        <div style="font-size:13px; font-weight:800;">${worked}/${workingDays} <span class="muted" style="font-weight:600; font-size:10.5px;">${wlT('hrcal_days_worked_suffix')}</span></div>
        <div class="wl-hrcal-sum-row"><span class="ico">${wlIcon('home')}</span>${counts.remote} ${wlT('hrcal_summary_remote')}</div>
        <div class="wl-hrcal-sum-row"><span class="ico">${wlIcon('cross')}</span>${counts.sick} ${wlT('hrcal_summary_sick')}</div>
        <div class="wl-hrcal-sum-row"><span class="ico">${wlIcon('calendar')}</span>${counts.authorized} ${wlT('hrcal_summary_authorized')}</div>
        <div class="wl-hrcal-sum-row"><span class="ico">${wlIcon('close')}</span>${counts.unauthorized} ${wlT('hrcal_summary_unauthorized')}</div>
      </td>`;
  }

  return `
    <tr>
      <td class="wl-hrcal-emp-col">
        <div style="display:flex; align-items:center; gap:10px;">
          ${wlAvatar(emp, 32)}
          <div style="min-width:0;">
            <div style="font-size:12.5px; font-weight:700;">${emp.name}</div>
            <div class="muted" style="font-size:10.5px;">${wlRoleOf(emp)}</div>
          </div>
        </div>
      </td>
      ${cells}
      ${summaryHtml}
    </tr>`;
}

function wlHrCalTableHtml(employees, days, showSummary) {
  const todayStr = wlDateStr(new Date());
  const theadDays = days.map(ds => {
    const d = new Date(ds + 'T00:00:00');
    return `<th class="wl-hrcal-day-th">${d.getDate()}<span class="dow">${wlT(WL_HRCAL_DOW_KEYS[d.getDay()])}</span></th>`;
  }).join('');
  const rows = employees.map(emp => wlHrCalRowHtml(emp, days, todayStr, showSummary)).join('');
  return `
    <thead><tr><th class="wl-hrcal-emp-col">${wlT('hrcal_col_employee')}</th>${theadDays}${showSummary ? `<th class="wl-hrcal-summary-col">${wlT('hrcal_col_summary')}</th>` : ''}</tr></thead>
    <tbody>${rows}</tbody>`;
}

/* CSV export ("Excelga yuklab olish") — bugalteriya joriy filtrlangan
   davomat jadvalini Excel'da ochish uchun yuklab olishi kerak edi. Haqiqiy
   .xlsx generatsiya qiluvchi kutubxona yo'q (loyiha ataylab hech qanday
   tashqi CDN/kutubxonaga tayanmaydi) — CSV Excel'da to'g'ridan-to'g'ri
   ochiladi, shu yetarli. UTF-8 BOM (`﻿`) qo'shiladi — aks holda Excel
   kirill/lotin maxsus harflarni (o', g', ...) noto'g'ri kodировкada ochadi. */
function wlCsvEscapeCell(v) {
  const s = String(v);
  return /[",\r\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
function wlDownloadCsv(filename, rows) {
  const csv = rows.map(r => r.map(wlCsvEscapeCell).join(';')).join('\r\n');
  const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
function wlHrCalExportCsv(employees, days) {
  const head = [wlT('hrcal_col_employee'), ...days, wlT('hrcal_col_summary'), wlT('hrcal_summary_remote'), wlT('hrcal_summary_sick'), wlT('hrcal_summary_authorized'), wlT('hrcal_summary_unauthorized')];
  const rows = employees.map(emp => {
    const statuses = days.map(ds => wlHrCalStatus(emp.id, ds));
    const workingDays = statuses.filter(s => s !== 'weekend' && s !== 'future').length;
    const worked = statuses.filter(s => s === 'office' || s === 'remote').length;
    const counts = { remote: 0, sick: 0, authorized: 0, unauthorized: 0 };
    statuses.forEach(s => { if (counts[s] !== undefined) counts[s]++; });
    const cells = statuses.map(st => {
      const meta = WL_HRCAL_STATUS_META[st] || WL_HRCAL_NEUTRAL_META[st];
      return meta ? wlT(meta.labelKey) : st;
    });
    return [emp.name, ...cells, `${worked}/${workingDays}`, counts.remote, counts.sick, counts.authorized, counts.unauthorized];
  });
  wlDownloadCsv(`hr-calendar_${days[0] || ''}_${days[days.length - 1] || ''}.csv`, [head, ...rows]);
}

/* Bugungi/kelajakdagi kunni bosib turini oldindan belgilash — o'tgan
   kunlar bosilmaydi (yuqorida "editable" klassisiz chiziladi). Ham to'liq
   HR Kalendar, ham shaxsiy modal shu bitta juftlikni ishlatadi; qaysi
   jadvalni qayta chizish kerakligini chaqiruvchi wlHrCalOnPick orqali
   oldindan belgilab qo'yadi (faqat bitta jadval bir vaqtda ko'rinadi). */
let wlHrCalOnPick = null;
function wlHrCalOpenPicker(empId, dateStr) {
  const emp = wlEmployee(empId);
  document.getElementById('wl-hrcal-picker-title').textContent = `${emp.name} — ${dateStr}`;
  document.getElementById('wl-hrcal-picker-list').innerHTML = Object.entries(WL_HRCAL_STATUS_META).map(([key, meta]) => `
    <button type="button" onclick="wlHrCalPick('${empId}', '${dateStr}', '${key}')"><span class="dot ${key}"></span>${wlT(meta.labelKey)}</button>
  `).join('');
  wlOpenModal('wl-hrcal-picker-modal');
}
function wlHrCalPick(empId, dateStr, status) {
  wlHrCalSetOverride(empId, dateStr, status);
  wlCloseModal('wl-hrcal-picker-modal');
  if (wlHrCalOnPick) wlHrCalOnPick();
  wlToast(wlT('hrcal_marked_toast'));
}

/* ============================================================
   "Mening jamoam" (biriktirilgan hodimlar) — kayfiyat ro'yxati + chat.
   Shared by my-team.html (to'liq sahifa) and the 'my-team' dashboard card
   (index.html/business/dashboard-layout.html) — bir xil qator/chat mantig'i
   ikki joyda alohida-alohida yozilmasin deb (avval faqat my-team.html'da
   bor edi, endi bosh sahifada ham ko'rinishi kerak bo'lgani uchun bu yerga
   ko'chirildi). Kayfiyat faqat bevosita **rahbar** bo'lganlar uchun ko'rinadi
   (`e.manager === viewerId`); faqat RM sifatida biriktirilganlar (`e.rm`)
   ro'yxatda ko'rinadi, lekin kayfiyati "Berkitilgan".
   ============================================================ */
const WL_MOOD_META = {
  sad:   { emoji: '😞', labelKey: 'mood_sad',   chip: 'rose' },
  mid:   { emoji: '😐', labelKey: 'mood_mid',   chip: 'amber' },
  happy: { emoji: '😊', labelKey: 'mood_happy', chip: 'green' },
};
function wlTeamOf(empId) { return WL_EMPLOYEES.filter(e => e.rm === empId || e.manager === empId); }
function wlTeamRowHtml(emp, viewerId, i) {
  const isManager = emp.manager === viewerId;
  const m = WL_TEAM_MOODS[emp.id] || { mood: null, note: '' };
  const meta = WL_MOOD_META[m.mood];
  return `
  <div style="display:flex; align-items:center; gap:12px; padding:14px 0; ${i > 0 ? 'border-top:1px solid var(--border);' : ''}">
    ${wlAvatar(emp, 40)}
    <div style="flex:1; min-width:0;">
      <div style="font-size:13px; font-weight:700;">${emp.name}</div>
      <div class="muted" style="font-size:11.5px; margin-top:2px;">${wlRoleOf(emp)}${isManager && m.note ? ' &middot; ' + m.note : ''}</div>
    </div>
    ${isManager
      ? (meta ? `<span class="chip ${meta.chip}" style="font-size:13px;">${meta.emoji} ${wlT(meta.labelKey)}</span>` : `<span class="chip slate">${wlT('team_no_mood_yet')}</span>`)
      : `<span class="chip slate">${wlT('team_mood_hidden')}</span>`}
    ${isManager && m.mood === 'sad' ? `<button class="btn sm primary" onclick="wlOpenTeamChat('${emp.id}')">${wlT('send_message')}</button>` : ''}
  </div>`;
}
function wlTeamListHtml(team, viewerId) {
  return team.map((e, i) => wlTeamRowHtml(e, viewerId, i)).join('') || `<p class="muted" style="font-size:12.5px; padding:14px 0;">Biriktirilgan hodim yo'q.</p>`;
}

/* Chat modal — injected once per page (like the Pomodoro/mood-widget
   modals), only actually opened from a "Xabar yozing" button on a "sad"
   mood row above. Mock support-chat: canned bot replies, nothing persisted. */
function wlChatTime() {
  const d = new Date();
  return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
}
const WL_TEAM_CHAT_SUPPORT_REPLIES = [
  "Rahmat so'raganingiz uchun — hammasi joyida, shunchaki charchoq bo'lsa kerak.",
  "Yaxshisiz deb o'ylayman, ish yukini birga ko'rib chiqsak bo'ladimi?",
  "Rahmat! Ertaga bir gaplashsak yaxshi bo'lardi.",
];
let wlTeamChatWith = null;
function wlOpenTeamChat(empId) {
  if (!document.getElementById('wl-chat-modal')) return; // e.g. business/dashboard-layout.html's live preview never injects the chat modal
  const e = wlEmployee(empId);
  wlTeamChatWith = e;
  document.getElementById('wl-chat-title').textContent = e.name + ' bilan chat';
  const log = document.getElementById('wl-chat-log');
  log.innerHTML = '';
  const seed = document.createElement('div');
  seed.className = 'chat-row bot';
  seed.innerHTML = `${wlAvatar(e, 28)}<div><div class="chat-bubble">Salom ${e.name.split(' ')[0]}, bugun kayfiyatingiz "${wlT('mood_sad').toLowerCase()}" deb belgilangan edi. Yordam bera olamanmi?</div><div class="chat-time">${wlChatTime()}</div></div>`;
  log.appendChild(seed);
  wlOpenModal('wl-chat-modal');
}
function wlInitTeamChat() {
  if (document.getElementById('wl-chat-modal')) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="modal-overlay" id="wl-chat-modal">
      <div class="modal" style="max-width:420px;">
        <div class="modal-head"><h3 id="wl-chat-title"></h3><button class="modal-close">&times;</button></div>
        <div class="modal-body">
          <div class="chat-wrap" style="height:280px;">
            <div class="chat-log" id="wl-chat-log"></div>
            <div class="chat-input-row">
              <input id="wl-chat-input" placeholder="Xabar yozing...">
              <button class="btn primary" id="wl-chat-send">${wlT('send')}</button>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  wlInitModals(wrap);
  document.getElementById('wl-chat-send').onclick = () => {
    const input = document.getElementById('wl-chat-input');
    if (!input.value.trim()) return;
    const log = document.getElementById('wl-chat-log');
    const row = document.createElement('div');
    row.className = 'chat-row user';
    const me = wlEmployee(WL_ME_ID);
    row.innerHTML = `${wlAvatar(me, 28)}<div><div class="chat-bubble">${input.value.trim()}</div><div class="chat-time">${wlChatTime()}</div></div>`;
    log.appendChild(row);
    log.scrollTop = log.scrollHeight;
    input.value = '';

    const typing = document.createElement('div');
    typing.className = 'chat-row bot';
    typing.id = 'wl-team-chat-typing';
    typing.innerHTML = `${wlAvatar(wlTeamChatWith, 28)}<div class="chat-bubble chat-typing"><span></span><span></span><span></span></div>`;
    log.appendChild(typing);
    log.scrollTop = log.scrollHeight;

    setTimeout(() => {
      document.getElementById('wl-team-chat-typing')?.remove();
      const reply = WL_TEAM_CHAT_SUPPORT_REPLIES[Math.floor(Math.random() * WL_TEAM_CHAT_SUPPORT_REPLIES.length)];
      const replyRow = document.createElement('div');
      replyRow.className = 'chat-row bot';
      replyRow.innerHTML = `${wlAvatar(wlTeamChatWith, 28)}<div><div class="chat-bubble">${reply}</div><div class="chat-time">${wlChatTime()}</div></div>`;
      log.appendChild(replyRow);
      log.scrollTop = log.scrollHeight;
    }, 900);
  };
}

/* Endi FAQAT "mening jarayonlarim" (empId===men) emas — men QATNASHCHI
   (biror qadamda assignee) bo'lgan boshqa xodimning jarayoni ham
   ko'rinadi (masalan rahbar sifatida tasdiqlash/suhbatda ishtirok
   etish kerak bo'lganda). Tartiblash: mening tasdig'imni kutayotganlar
   eng tepada, keyin FAOL (in_progress/paused), keyin qoralama, so'ng
   to'xtatilgan; bir xil holatda esa O'ZIMNING ishtirokim yaqinlashib
   kelayotgani (eng erta sana) yuqorida.

   2026-08-10 (davomi #24): 360° ('360'/'360-mine') va majburiy
   so'rovnoma ('survey') qatorlari ham shu ro'yxatga qo'shildi (batafsil
   izoh — WL_DASHBOARD_CARD_RENDERERS['my-processes']dagi eski joyida
   edi, endi shu funksiyaga ko'chdi):
   - '360': men BAHOLOVCHI sifatida hali javob bermagan, ochiq review.
     Jarayonga biriktirilgan bo'lsa — dublikat qator ochmasdan, O'SHA
     jarayon qatorining ichida ko'rinadi (eng yuqori ustuvorlik bilan).
   - '360-mine': men NISHONLANGAN bo'lgan, hali OCHIQ tsikl — o'z-o'zini
     baholash allaqachon topshirilgan bo'lsa ham, KUZATUV qatori sifatida.
   - 'survey': majburiy VA hali javob berilmagan so'rovnoma — harakat
     talab qiladigan narsa sifatida. */
function wlCollectMyProcessItems() {
  const owned = WL_PROCESSES.filter(p => p.empId === WL_ME_ID && p.status !== 'done');
  const participating = WL_PROCESSES.filter(p => p.empId !== WL_ME_ID && p.status !== 'done' && p.steps.some(s => (s.assigneeIds || []).includes(WL_ME_ID)));
  const all = [...owned, ...participating];
  const statusWeight = { pending_approval: -1, in_progress: 0, paused: 0, draft: 1, stopped: 2 };
  const myNextDate = (p) => {
    const dates = p.steps.filter(s => (s.assigneeIds || []).includes(WL_ME_ID) && !s.done).map(s => s.roomDate || s.startDate).filter(Boolean);
    return dates.length ? dates.sort()[0] : null;
  };

  const myPending360 = wl360PendingForMe(WL_ME_ID);
  const attached360ByProcess = {};
  myPending360.forEach(r => {
    if (r.sourceType === 'process' && r.sourceId && all.some(p => p.id === r.sourceId)) {
      (attached360ByProcess[r.sourceId] = attached360ByProcess[r.sourceId] || []).push(r);
    }
  });
  const standalone360 = myPending360.filter(r => !(r.sourceType === 'process' && r.sourceId && attached360ByProcess[r.sourceId]));

  const myOwn360 = typeof wl360OpenReviewsFor === 'function' ? wl360OpenReviewsFor(WL_ME_ID) : [];
  const myPendingSurveys = typeof wlSurveyPendingMandatoryFor === 'function' ? wlSurveyPendingMandatoryFor(WL_ME_ID) : [];

  const items = [
    ...all.map(p => ({ kind: 'process', p, attached360: attached360ByProcess[p.id], weight: attached360ByProcess[p.id] ? -1 : (statusWeight[p.status] ?? 3), sortDate: myNextDate(p) })),
    ...standalone360.map(r => ({ kind: '360', r, weight: -1, sortDate: r.deadline || null })),
    ...myOwn360.map(r => ({ kind: '360-mine', r, weight: 2, sortDate: r.deadline || null })),
    ...myPendingSurveys.map(sv => ({ kind: 'survey', sv, weight: -1, sortDate: sv.schedule.mode === 'once' ? sv.schedule.endDate : null })),
  ];
  items.sort((a, b) => {
    const w = a.weight - b.weight;
    if (w !== 0) return w;
    return (a.sortDate || '9999-99-99').localeCompare(b.sortDate || '9999-99-99');
  });
  return items;
}

/* Bitta qator — endi HAR DOIM o'zining ANIQ chegaralangan "kichik karta"si
   (fon + burchak + padding + pastki bo'shliq) sifatida chiziladi, avvalgi
   faqat-tepa-chizig'i bilan bo'lingan tekis ro'yxat o'rniga — foydalanuvchi
   aniq so'radi: "Card ichida kamroq bo'lsa ham ajralib tursin ... View
   allni bosganda barchasi chiqqanda ular aniq ajralib ko'rinishi kerak
   bir-biridan". */
const WL_PROCESS_ROW_STYLE = 'cursor:pointer; display:block; background:var(--surface-2); border-radius:var(--radius-sm); padding:12px; margin-bottom:10px;';
function wlRenderProcessItemRowHtml(item) {
  const rowStyle = WL_PROCESS_ROW_STYLE;
  if (item.kind === '360') {
    const r = item.r;
    const target = wlEmployee(r.targetEmpId);
    return `
    <div style="${rowStyle}" onclick="location.href='three-sixty.html?open=${r.id}'">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <span style="font-size:13px; font-weight:700;">${wlT('dash_360_pending_title')}${target ? ` <span class="muted" style="font-weight:600; font-size:11px;">— ${target.name}</span>` : ''}</span>
        <span class="chip amber">${wlT('t360_pending_you')}</span>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">
        <span class="chip slate" style="font-size:10px;">${wlIcon('clock', 'ico-xs')} ${wlT('t360_deadline_label')}: ${r.deadline || '—'}</span>
      </div>
    </div>`;
  }
  if (item.kind === '360-mine') {
    const r = item.r;
    const responded = wl360ResponsesFor(r.id).length;
    const total = r.reviewerIds.length;
    return `
    <div style="${rowStyle}" onclick="location.href='three-sixty.html?open=${r.id}'">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <span style="font-size:13px; font-weight:700;">${wlT('dash_360_mine_title')}</span>
        <span class="chip blue">${wlT('dash_360_mine_progress').replace('{done}', responded).replace('{total}', total)}</span>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">
        <span class="chip slate" style="font-size:10px;">${wlIcon('clock', 'ico-xs')} ${wlT('t360_deadline_label')}: ${r.deadline || '—'}</span>
      </div>
    </div>`;
  }
  if (item.kind === 'survey') {
    const sv = item.sv;
    return `
    <div style="${rowStyle}" onclick="location.href='surveys.html'">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
        <span style="font-size:13px; font-weight:700;">${wlIcon('survey', 'ico-xs')} ${sv.name}</span>
        <span class="chip rose">${wlT('dash_survey_pending_title')}</span>
      </div>
    </div>`;
  }
  const p = item.p;
  const chipCls = { draft: 'slate', pending_approval: 'amber' };
  const sc = wlScenario(p.scenarioId);
  const { done, total, pct } = wlProcessProgress(p);
  const owner = p.empId !== WL_ME_ID ? wlEmployee(p.empId) : null;
  const range = wlProcessDateRange(p);
  const roomLabels = wlProcessRoomLabels(p);
  const pending360Here = item.attached360;
  /* Men tasdiqlashi kerak bo'lgan "1:1" so'rovi — to'g'ridan-to'g'ri
     shu yerdan (jarayon ro'yxatiga o'tmasdan) tasdiqlash/rad etish. */
  const needsMyApproval = p.status === 'pending_approval' && owner;
  return `
  <div style="${rowStyle}" onclick="wlOpenDashboardProcess('${p.id}')">
    <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
      <span style="font-size:13px; font-weight:700;">${sc ? sc.name : ''}${owner ? ` <span class="muted" style="font-weight:600; font-size:11px;">— ${owner.name}</span>` : ''}</span>
      <span class="chip ${chipCls[p.status] || 'blue'}">${wlT('hr_process_status_' + p.status)}</span>
    </div>
    ${range || roomLabels.length || p.startedAt ? `
    <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">
      ${p.startedAt ? `<span class="chip blue" style="font-size:10px;">${wlIcon('play', 'ico-xs')} ${p.startedAt}</span>` : ''}
      ${range ? `<span class="chip slate" style="font-size:10px;">${wlIcon('clock', 'ico-xs')} ${range.start}${range.end !== range.start ? ' — ' + range.end : ''}</span>` : ''}
      ${roomLabels.map(name => `<span class="chip slate" style="font-size:10px;">${wlIcon('room', 'ico-xs')} ${name}</span>`).join('')}
    </div>` : ''}
    ${pending360Here ? `
    <div style="margin-top:8px;">
      <a href="three-sixty.html?open=${pending360Here[0].id}" class="chip amber" style="text-decoration:none; font-size:10px;" onclick="event.stopPropagation();">${wlIcon('radar', 'ico-xs')} ${wlT('dash_360_pending_title')}</a>
    </div>` : ''}
    ${needsMyApproval ? `
    <div style="display:flex; gap:8px; margin-top:10px;">
      <button type="button" class="btn sm primary" style="flex:1;" onclick="event.stopPropagation(); wlApprovePendingProcess(WL_PROCESSES.find(x=>x.id==='${p.id}')); wlRenderDashboardGrid(document.getElementById('wl-dash-grid')); wlRefreshAllProcessesModal();">${wlT('approve')}</button>
      <button type="button" class="btn sm" style="flex:1; color:var(--rose);" onclick="event.stopPropagation(); wlRejectPendingProcess(WL_PROCESSES.find(x=>x.id==='${p.id}'));wlRenderDashboardGrid(document.getElementById('wl-dash-grid')); wlRefreshAllProcessesModal();">${wlT('reject')}</button>
    </div>` : `
    <div class="bar-track" style="margin-top:8px;"><div class="bar-fill" style="width:${pct}%"></div></div>
    <div class="muted" style="font-size:11px; margin-top:4px;">${done}/${total}</div>
    `}
  </div>`;
}

/* "Barchasini ko'rish" — avval hr-scenarios.html'ga NAVIGATSIYA qilardi
   (butunlay boshqa sahifa, boshqa kontekst); foydalanuvchi aniq buni
   MODAL bilan almashtirishni so'radi — joyning o'zida, hech qayerga
   o'tmasdan, TO'LIQ ro'yxatni ko'rish. Dinamik-DOM naqshi (wlEnsureXModal)
   loyihada allaqachon o'rnatilgan (masalan wlEnsureNewProcessModal). */
function wlEnsureAllProcessesModal() {
  if (document.getElementById('wl-allproc-modal')) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="modal-overlay" id="wl-allproc-modal">
      <div class="modal" style="max-width:640px;">
        <div class="modal-head"><h3>${wlT('dash_my_processes_title')}</h3><button class="modal-close">&times;</button></div>
        <div class="modal-body" id="wl-allproc-body" style="max-height:70vh; overflow-y:auto;"></div>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  wlInitModals(wrap);
}
function wlRefreshAllProcessesModal() {
  const body = document.getElementById('wl-allproc-body');
  if (!body) return;
  const items = wlCollectMyProcessItems();
  body.innerHTML = items.length ? items.map(wlRenderProcessItemRowHtml).join('') : `<p class="muted" style="font-size:12.5px;">${wlT('dash_my_processes_empty')}</p>`;
}
function wlOpenAllProcessesModal() {
  wlEnsureAllProcessesModal();
  wlRefreshAllProcessesModal();
  wlOpenModal('wl-allproc-modal');
}

/* ============================================================
   Dashboard card registry — each function returns ONE card's full inner
   HTML (own header + body). Shared by index.html (real rendering, driven
   by the current WL_ME_ID) and business/dashboard-layout.html (live preview,
   using the exact same functions + whatever demo data is loaded, so the
   preview can never drift from the real dashboard). Which cards show, in
   which order/size, is controlled entirely by WL_DASHBOARD_CARDS
   (mock-data.js) — this registry only knows how to draw a given card key,
   nothing about layout.
   ============================================================ */
const WL_DASHBOARD_CARD_RENDERERS = {
  attendance() {
    const head = `
      <div class="wl-hours-head">
        <div class="label" style="margin-bottom:0;">${wlT('attendance_overview')}</div>
        <div style="display:flex; align-items:center; gap:8px;">
          <button type="button" class="icon-btn" id="wl-my-calendar-open" title="Kalendarni ko'rish">${wlIcon('calendar')}</button>
          <button type="button" class="wl-quick-req-btn" id="wl-quick-req-open">
            <span class="ico">${wlIcon('plus')}</span><span>${wlT('quick_req_btn')}</span>
          </button>
        </div>
      </div>`;
    const isDemo = WL_ME_ID === 'u-aziz';
    const body = !isDemo ? `<p class="muted" style="font-size:12.5px;">Bu hodim uchun ma'lumot yo'q</p>` : `
      <div class="wl-hour-substats">
        <div class="wl-substat"><div class="wl-substat-ico avatar pal-5">${wlIcon('clock')}</div><div class="wl-substat-val">${WL_HOURS.actual}/${WL_HOURS.planned}</div><div class="wl-substat-lbl">${wlT('hours_month_lbl')}</div></div>
        <div class="wl-substat"><div class="wl-substat-ico avatar pal-2">${wlIcon('calendar')}</div><div class="wl-substat-val">${WL_HOURS.yearDaysWorked}</div><div class="wl-substat-lbl">${wlT('year_days_worked')}</div></div>
        <div class="wl-substat"><div class="wl-substat-ico avatar pal-4">${wlIcon('palm')}</div><div class="wl-substat-val">${WL_HOURS.leaveDaysLeft}</div><div class="wl-substat-lbl">${wlT('leave_days_left')}</div></div>
        <div class="wl-substat"><div class="wl-substat-ico avatar pal-3">${wlIcon('cross')}</div><div class="wl-substat-val">${WL_HOURS.sickDays}</div><div class="wl-substat-lbl">${wlT('sick_days_month')}</div></div>
        <div class="wl-substat"><div class="wl-substat-ico avatar pal-6">${wlIcon('home')}</div><div class="wl-substat-val">${WL_HOURS.remoteDays}</div><div class="wl-substat-lbl">${wlT('remote_days_month')}</div></div>
      </div>`;
    return head + body;
  },
  lateness() {
    const head = `<div class="label" style="margin-bottom:8px;">${wlT('lateness_this_month')}</div>`;
    const isDemo = WL_ME_ID === 'u-aziz';
    if (!isDemo) return head + `<p class="muted" style="font-size:12.5px;">Bu hodim uchun ma'lumot yo'q.</p>`;
    const max = Math.max(...WL_LATE_DAYS.map(w => w.minutes), 1);
    return head + `<div class="wl-late-compact">${WL_LATE_DAYS.map(w => `
      <div class="wl-late-col">
        <span class="wl-late-val">${w.minutes}m</span>
        <div class="wl-late-track"><div class="wl-late-fill ${w.minutes > 8 ? 'warn' : ''}" style="height:${w.minutes ? Math.max(w.minutes / max * 100, 12) : 0}%"></div></div>
        <span class="wl-late-lbl">${w.day}</span>
      </div>`).join('')}</div>`;
  },
  'today-plans'() {
    const head = `<div class="card-head"><h3>${wlT('dash_today_plans_title')}</h3><a class="link" href="calendar.html">${wlT('view_all')}</a></div>`;
    const evts = Object.values(WL_CALENDAR_EVENTS)[0] || [];
    const body = evts.length ? evts.map(e => `
      <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
        <div class="chip ${e.ty === 'rm1' ? 'primary' : e.ty === 'room' ? 'accent' : e.ty === 'event' ? 'green' : 'blue'}" style="min-width:44px; justify-content:center;">${e.time}</div>
        <div style="font-size:12.5px; font-weight:600;">${e.t}</div>
      </div>`).join('') : `<p class="muted" style="font-size:12.5px;">Bugun reja yo'q</p>`;
    return head + body;
  },
  'my-processes'() {
    /* 2026-08-10 (davomi #25): ro'yxat-yig'ish (wlCollectMyProcessItems) va
       bitta-qator render (wlRenderProcessItemRowHtml) endi ALOHIDA, qayta
       ishlatiluvchi funksiyalarga chiqarildi — shu bilan kompakt karta VA
       "Barchasini ko'rish" modali (wlOpenAllProcessesModal) AYNAN BIR XIL
       mantiq/uslubdan foydalanadi, ikki marta yozilmaydi. Karta o'zi endi
       FAQAT eng muhim 4 tasini ko'rsatadi (foydalanuvchi: "Card ichida
       kamroq bo'lsa ham ajralib tursin" — ko'p qator bir-biriga
       "aralashib" ketmasligi uchun cheklandi), "Barchasini ko'rish"
       endi boshqa sahifaga o'tmaydi — shu joyning o'zida MODAL ochadi
       (foydalanuvchi buni aniq talab qildi). */
    const items = wlCollectMyProcessItems();
    const head = `
      <div class="card-head">
        <h3>${wlT('dash_my_processes_title')}</h3>
        <div style="display:flex; align-items:center; gap:12px;">
          <a class="link" onclick="wlOpenNewProcessModal()">${wlT('dash_my_processes_new')}</a>
          ${items.length ? `<a class="link" onclick="wlOpenAllProcessesModal()">${wlT('view_all')}</a>` : ''}
        </div>
      </div>`;
    if (!items.length) return head + `<p class="muted" style="font-size:12.5px;">${wlT('dash_my_processes_empty')}</p>`;
    const body = items.slice(0, 4).map(wlRenderProcessItemRowHtml).join('');
    return head + body;
  },
  'company-about'() {
    return `
      <div class="wl-company-logo">${wlIcon('hub')}</div>
      <h3 style="font-size:15px; font-weight:800; margin-top:14px;">${WL_COMPANY.name}</h3>
      <p class="muted" style="font-size:11.5px; margin-top:2px;">${WL_COMPANY.industry}</p>
      <p class="wl-company-mission">${WL_COMPANY.mission}</p>
      <div class="wl-company-stats">
        <div><div class="wl-company-stat-val">${WL_COMPANY.founded}</div><div class="wl-company-stat-lbl">${wlT('company_founded')}</div></div>
        <div><div class="wl-company-stat-val">${WL_EMPLOYEES.length}</div><div class="wl-company-stat-lbl">${wlT('company_headcount')}</div></div>
      </div>`;
  },
  'upcoming-events'() {
    const head = `<div class="card-head"><h3>${wlT('upcoming_events_title')}</h3></div>`;
    const events = wlUpcomingEvents();
    const body = events.length ? events.map((ev, i) => `
      <div style="display:flex; align-items:center; gap:12px; padding:11px 0; ${i > 0 ? 'border-top:1px solid var(--border);' : ''}">
        <div class="badge-ico avatar ${ev.pal}" style="width:36px; height:36px; border-radius:10px;">${wlIcon(ev.icon)}</div>
        <div style="flex:1; min-width:0;"><div style="font-size:12.5px; font-weight:700;">${ev.title}</div></div>
        <span class="chip ${ev.daysLeft === 0 ? 'primary' : 'slate'}">${ev.daysLeft === 0 ? wlT('event_today') : wlT('event_days_left').replace('{n}', ev.daysLeft)}</span>
      </div>`).join('') : `<p class="muted" style="font-size:12.5px;">${wlT('no_upcoming_events')}</p>`;
    return head + body;
  },
  'today-status'() {
    const head = `<div class="card-head"><h3>${wlT('today_status_title')}</h3></div>`;
    const groups = [
      { key: 'office', label: 'today_office', icon: 'building', pal: 'pal-4' },
      { key: 'remote', label: 'today_remote', icon: 'home', pal: 'pal-6' },
      { key: 'absent', label: 'today_absent', icon: 'cross', pal: 'pal-3' },
    ];
    const body = groups.map(g => {
      const emps = Object.entries(WL_TODAY_STATUS).filter(([id, st]) => st === g.key).map(([id]) => wlEmployee(id)).filter(Boolean);
      return `
        <div style="display:flex; align-items:center; gap:12px; margin-bottom:14px;">
          <div class="badge-ico avatar ${g.pal}" style="width:34px; height:34px; border-radius:10px; flex-shrink:0;">${wlIcon(g.icon)}</div>
          <div style="flex:1; min-width:0;">
            <div style="font-size:12.5px; font-weight:700;">${emps.length} ${wlT(g.label)}</div>
            <div class="avatar-stack" style="margin-top:6px;">${emps.slice(0, 8).map(e => wlAvatar(e, 26)).join('')}</div>
          </div>
        </div>`;
    }).join('');
    return head + `<div style="margin-top:2px;">${body}</div>`;
  },
  /* Faqat viewer'ning biriktirilgan hodimi (RM yoki bevosita bo'ysunuvchi)
     bo'lsa ko'rinadi — bo'sh satr qaytarsa, wlRenderDashboardGrid() butun
     kartani (o'rovchi div bilan birga) chizmaydi, shuning uchun boshqalar
     uchun bu karta umuman ko'rinmaydi (bo'sh karta qoldirmaydi). */
  'my-team'() {
    const team = wlTeamOf(WL_ME_ID);
    if (!team.length) return '';
    const head = `<div class="card-head"><h3>${wlT('dash_my_team_title')}</h3><a class="link" href="my-team.html">${wlT('view_all')}</a></div>`;
    return head + wlTeamListHtml(team, WL_ME_ID);
  },
  /* "Menga biriktirilgan vazifalar" — 2026-08-11, Tasks (Kanban) bo'limi.
     `my-team` bilan bir xil konvensiya: hech qanday ochiq vazifa yo'q
     bo'lsa, karta o'zi (o'rovchi bilan birga) BUTUNLAY ko'rinmaydi. */
  'my-tasks'() {
    const tasks = wlMyOpenTasks();
    if (!tasks.length) return '';
    const head = `<div class="card-head"><h3>${wlT('dash_my_tasks_title')}</h3></div>`;
    const rows = tasks.slice(0, 5).map((t, i) => {
      const project = wlTaskProject(t.projectId);
      return `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:9px 0; ${i > 0 ? 'border-top:1px solid var(--border-faint);' : ''}">
        <a class="link" style="font-size:12.5px; font-weight:700; color:var(--text); cursor:pointer;" onclick="if (typeof wlOpenTaskModal === 'function') { wlOpenTaskModal('${t.id}'); } else { location.href = 'task-board.html?id=${t.projectId}'; }">${t.title}</a>
        <span class="muted" style="font-size:10.5px; flex-shrink:0;">${project ? project.name : ''}${t.dueDate ? ' · ' + t.dueDate : ''}</span>
      </div>`;
    }).join('');
    return head + rows;
  },
  /* "AI ogohlantirishlari" — `dashboard_flag` harakatli yoqilgan AI Agent
     qoidalari uchun (2026-08-12, business/ai-agent.html'da sozlanadi).
     `my-tasks`dan farqli — bildirishnoma-navbatiga yozilmaydi, har
     render'da joriy holatni jonli hisoblaydi (doim ko'rinadigan holat,
     bir martalik voqea emas), shuning uchun `wlCheckAiAgentRules`ning
     kunlik-dedup naqshi bu yerga tegishli emas. */
  'ai-alerts'() {
    const alerts = [];
    WL_AI_RULES.filter(r => r.enabled && r.action === 'dashboard_flag').forEach(rule => {
      if (rule.predictionType === 'task_overdue_risk') {
        const hits = wlPredictOverdueRiskTasks(rule.threshold).filter(t => t.assigneeId === WL_ME_ID);
        if (hits.length) alerts.push(`${hits.length} ta vazifangiz muddatga ${rule.threshold} kundan kam qoldi.`);
      } else if (rule.predictionType === 'employee_overload') {
        const hit = wlPredictOverloadedEmployees(rule.threshold).find(x => x.empId === WL_ME_ID);
        if (hit) alerts.push(`Sizda ${hit.count} ta ochiq vazifa bor — yuklama yuqori.`);
      } else if (rule.predictionType === 'leave_days_low') {
        if (wlPredictLowLeaveDays(rule.threshold)) alerts.push(`Ta'til kuningiz kamaymoqda (qoldi: ${WL_HOURS.leaveDaysLeft} kun).`);
      }
    });
    if (!alerts.length) return '';
    const head = `<div class="card-head"><h3>${wlT('dash_ai_alerts_title')}</h3></div>`;
    const rows = alerts.map((text, i) => `
      <div style="display:flex; align-items:center; gap:10px; padding:9px 0; ${i > 0 ? 'border-top:1px solid var(--border-faint);' : ''}">
        <span style="width:28px; height:28px; border-radius:50%; background:var(--primary-50); color:var(--primary-700); display:grid; place-items:center; flex-shrink:0;">${wlIcon('sparkle', 'wl-ai-alert-ico')}</span>
        <span style="font-size:12.5px; font-weight:600;">${text}</span>
      </div>`).join('');
    return head + rows;
  },
};

/* Renders WL_DASHBOARD_CARDS (enabled ones, in order, at their configured
   width/height) into containerEl. Used by index.html (real dashboard) and
   business/dashboard-layout.html (live preview) — the single place that turns
   layout config into an actual grid, so both stay pixel-identical. */
/* Kartalar orasidan faqat "bosilganda ko'rsatadigan qo'shimcha ma'lumoti
   bor" uchtasi bosiladigan qilinadi — qolganlari (Davomat/Kechikish —
   bitta xodimning ma'lumoti, allaqachon to'liq ko'rinadi; Bugungi
   rejalar/Level Up — allaqachon o'z sahifasiga "Barchasini ko'rish"
   havolasi bor) uchun alohida modal ortiqcha bo'lardi. Opener funksiyalar
   modal mavjudligini o'zi tekshiradi (business/dashboard-layout.html'ning
   jonli ko'rinishida bu modallar yo'q — u yerda bosilsa hech narsa
   bo'lmaydi, xato chiqmaydi). */
const WL_DASHBOARD_CARD_CLICK = {
  'company-about': 'wlOpenCompanyModal',
  'upcoming-events': 'wlOpenEventsModal',
  'today-status': 'wlOpenTodayStatusModal',
};

function wlRenderDashboardGrid(containerEl) {
  containerEl.innerHTML = wlDashboardCardsOrdered().map(c => {
    const renderer = WL_DASHBOARD_CARD_RENDERERS[c.key];
    if (!renderer) return '';
    const inner = renderer();
    if (!inner) return ''; // e.g. 'my-team' hides itself entirely for viewers with no assigned team
    const companyCls = c.key === 'company-about' ? 'wl-company-card' : '';
    const clickFn = WL_DASHBOARD_CARD_CLICK[c.key];
    const clickAttr = clickFn ? ` onclick="${clickFn}()" style="cursor:pointer;"` : '';
    return `<div class="card wl-dash-card w-${c.width} h-${c.height} ${companyCls}"${clickAttr} data-card-key="${c.key}">${inner}</div>`;
  }).join('');
}

function wlOpenCompanyModal() {
  if (!document.getElementById('wl-company-modal')) return;
  document.getElementById('wl-company-modal-body').innerHTML = `
    <div style="text-align:center;">
      <div class="wl-company-logo" style="margin:0 auto 14px;">${wlIcon('hub')}</div>
      <h3 style="font-size:17px; font-weight:800;">${WL_COMPANY.name}</h3>
      <p class="muted" style="font-size:12px; margin-top:2px;">${WL_COMPANY.industry}</p>
    </div>
    <p style="font-size:13px; line-height:1.6; color:var(--text-2); margin-top:16px;">${WL_COMPANY.mission}</p>
    <div class="grid cols-2" style="margin-top:16px;">
      <div class="card" style="margin:0; text-align:center;"><div style="font-size:20px; font-weight:800;">${WL_COMPANY.founded}</div><div class="muted" style="font-size:11px;">tashkil topgan</div></div>
      <div class="card" style="margin:0; text-align:center;"><div style="font-size:20px; font-weight:800;">${WL_EMPLOYEES.length}</div><div class="muted" style="font-size:11px;">xodim</div></div>
    </div>
    ${typeof WL_HUB_CORE !== 'undefined' && WL_HUB_CORE.length ? `
    <div class="label" style="margin-top:18px; margin-bottom:8px;">Tizimlar</div>
    <div style="display:flex; flex-direction:column; gap:8px;">
      ${WL_HUB_CORE.map(c => `<a href="${c.url}" target="_blank" style="display:flex; align-items:center; gap:10px; text-decoration:none; color:inherit; font-size:12.5px; font-weight:700;">${wlIcon(c.icon)} ${c.name}</a>`).join('')}
    </div>` : ''}
  `;
  wlOpenModal('wl-company-modal');
}

function wlRenderEventsModalList(query) {
  const q = (query || '').toLowerCase();
  const events = wlAllUpcomingEvents().filter(ev => ev.title.toLowerCase().includes(q));
  document.getElementById('wl-events-modal-list').innerHTML = events.length ? events.map((ev, i) => `
    <div style="display:flex; align-items:center; gap:12px; padding:11px 0; ${i > 0 ? 'border-top:1px solid var(--border);' : ''}">
      <div class="badge-ico avatar ${ev.pal}" style="width:36px; height:36px; border-radius:10px;">${wlIcon(ev.icon)}</div>
      <div style="flex:1; min-width:0;"><div style="font-size:12.5px; font-weight:700;">${ev.title}</div></div>
      <span class="chip ${ev.daysLeft === 0 ? 'primary' : ev.daysLeft < 0 ? 'slate' : 'slate'}">${ev.daysLeft === 0 ? "Bugun" : ev.daysLeft < 0 ? `${-ev.daysLeft} kun oldin` : `${ev.daysLeft} kun qoldi`}</span>
    </div>
  `).join('') : `<p class="muted" style="font-size:12.5px;">Hech narsa topilmadi.</p>`;
}
function wlOpenEventsModal() {
  if (!document.getElementById('wl-events-modal')) return;
  const search = document.getElementById('wl-events-modal-search');
  search.value = '';
  search.oninput = () => wlRenderEventsModalList(search.value);
  wlRenderEventsModalList('');
  wlOpenModal('wl-events-modal');
}

function wlRenderTodayStatusModalList(query) {
  const q = (query || '').toLowerCase();
  const statusLabel = { office: 'Ofisda', remote: 'Uydan/masofaviy', absent: 'Kelmagan' };
  const statusChip = { office: 'green', remote: 'blue', absent: 'rose' };
  const emps = WL_EMPLOYEES.filter(e => e.name.toLowerCase().includes(q));
  document.getElementById('wl-todaystatus-modal-list').innerHTML = emps.length ? emps.map((e, i) => {
    const st = WL_TODAY_STATUS[e.id] || 'office';
    return `
    <div style="display:flex; align-items:center; gap:12px; padding:10px 0; ${i > 0 ? 'border-top:1px solid var(--border);' : ''}">
      ${wlAvatar(e, 32)}
      <div style="flex:1; min-width:0;">
        <div style="font-size:12.5px; font-weight:700;">${e.name}</div>
        <div class="muted" style="font-size:11px;">${wlRoleOf(e)}</div>
      </div>
      <span class="chip ${statusChip[st]}">${statusLabel[st]}</span>
    </div>`;
  }).join('') : `<p class="muted" style="font-size:12.5px;">Hech kim topilmadi.</p>`;
}
function wlOpenTodayStatusModal() {
  if (!document.getElementById('wl-todaystatus-modal')) return;
  const search = document.getElementById('wl-todaystatus-modal-search');
  search.value = '';
  search.oninput = () => wlRenderTodayStatusModalList(search.value);
  wlRenderTodayStatusModalList('');
  wlOpenModal('wl-todaystatus-modal');
}

/* Shared tree renderer for any flat {id, parentId, ...} array — used for
   WL_ORG_UNITS (business/structure.html manage; hr-employees.html pick) and
   WL_TEAMS (business/teams.html manage). Callers supply nodeHtml(unit, isLeaf)
   for the node's inner content, and optionally rowAttrs/boxAttrs(unit, isLeaf)
   for extra attributes on the row/box wrapper (e.g. a picker's onclick). */
function wlOrgRenderList(units, parentId, depth, nodeHtml, rowAttrs) {
  return units.filter(u => u.parentId === parentId).map(u => {
    const isLeaf = !units.some(x => x.parentId === u.id);
    const attrs = rowAttrs ? rowAttrs(u, isLeaf) : '';
    return `<div style="margin-left:${depth * 24}px;">
      <div ${attrs} style="display:flex; align-items:center; gap:8px; padding:8px 10px; border-radius:var(--radius-sm); background:var(--surface-2); margin-bottom:6px; flex-wrap:wrap;">
        ${nodeHtml(u, isLeaf)}
      </div>
      ${wlOrgRenderList(units, u.id, depth + 1, nodeHtml, rowAttrs)}
    </div>`;
  }).join('');
}
function wlOrgRenderChart(units, parentId, nodeHtml, boxAttrs) {
  return units.filter(u => u.parentId === parentId).map(u => {
    const isLeaf = !units.some(x => x.parentId === u.id);
    const attrs = boxAttrs ? boxAttrs(u, isLeaf) : '';
    const childrenHtml = wlOrgRenderChart(units, u.id, nodeHtml, boxAttrs);
    return `<li><div class="wl-org-box" ${attrs}>${nodeHtml(u, isLeaf)}</div>${childrenHtml ? `<ul>${childrenHtml}</ul>` : ''}</li>`;
  }).join('');
}

/* Salary reveal */
function wlInitSalaryToggle() {
  const toggle = document.getElementById('wl-salary-toggle');
  const body = document.getElementById('wl-salary-body');
  const chev = document.getElementById('wl-salary-chev');
  if (!toggle || !body) return;
  toggle.addEventListener('click', () => {
    body.classList.toggle('open');
    if (chev) chev.style.transform = body.classList.contains('open') ? 'rotate(90deg)' : 'rotate(0deg)';
  });
}

/* Simple progress ring (SVG) */
function wlRingSvg(pct, size = 128, stroke = 12, color = 'var(--primary)') {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const off = c * (1 - pct / 100);
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--slate-100)" stroke-width="${stroke}"/>
    <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}"
      stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}"/>
  </svg>`;
}

const WL_TIER_GRADIENT = {
  gold:   'linear-gradient(135deg, var(--accent-2), var(--accent))',
  silver: 'linear-gradient(135deg, var(--silver), #a8adba)',
  bronze: 'linear-gradient(135deg, var(--bronze), #d99a6c)',
};

/* Renders a badge's icon/image tile — shared by badges.html so business/settings.html's
   per-badge icon/image/color choices show up consistently. */
function wlBadgeVisual(b, opts) {
  opts = opts || {};
  const dim = opts.size ? `width:${opts.size}px;height:${opts.size}px;` : '';
  const radius = opts.radius ? `border-radius:${opts.radius}px;` : '';
  if (b.image) {
    return `<div class="badge-ico avatar" style="${dim}${radius}"><img src="${b.image}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;"></div>`;
  }
  return `<div class="badge-ico avatar ${b.pal || ''}" style="${dim}${radius}">${wlIcon(b.icon)}</div>`;
}

/* Renders a certificate's icon/image tile — shared by certificates.html,
   index.html and colleague-profile.html so business/settings.html's per-cert
   icon/image/color choices show up consistently everywhere. Falls back to
   the old fixed tier-gradient + cert icon when no custom icon/pal is set. */
function wlCertVisual(c, opts) {
  opts = opts || {};
  const dim = opts.size ? `width:${opts.size}px;height:${opts.size}px;` : '';
  const radius = opts.radius ? `border-radius:${opts.radius}px;` : '';
  if (c.image) {
    return `<div class="badge-ico avatar" style="${dim}${radius}"><img src="${c.image}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;"></div>`;
  }
  const palCls = c.pal || '';
  const bg = palCls ? '' : `background:${WL_TIER_GRADIENT[c.tier]};`;
  return `<div class="badge-ico avatar ${palCls}" style="${dim}${radius}${bg}">${wlIcon(c.icon || 'cert')}</div>`;
}

/* Same idea for discounts.html tiles — custom icon/image, else the old
   first-letter avatar fallback. */
function wlDiscVisual(d, opts) {
  opts = opts || {};
  const dim = opts.size ? `width:${opts.size}px;height:${opts.size}px;` : '';
  if (d.image) {
    return `<div class="avatar" style="${dim}border-radius:14px;overflow:hidden;"><img src="${d.image}" alt="" style="width:100%;height:100%;object-fit:cover;"></div>`;
  }
  if (d.icon) {
    return `<div class="badge-ico avatar ${d.pal || ''}" style="${dim}border-radius:14px;">${wlIcon(d.icon)}</div>`;
  }
  return `<div class="avatar ${d.pal || ''}" style="${dim}border-radius:14px;">${d.name[0]}</div>`;
}

/* Curated icon subset offered when an admin picks a badge/certificate/discount
   icon in business/settings.html — excludes pure UI-chrome icons (chevron, plus,
   upload, etc.) that would make no sense on a catalog item. */
const WL_PICKABLE_ICONS = [
  'badge','cert','coin','hero','mentor','idea','bug','sunrise','carry','door','lift','coffee',
  'discount','gear','cross','cake','ring','baby','palm','campus','laptop','monitor','headphones',
  'camera','kanban','megaphone','levelup','onboard','vacancy','building','hub','bell','lock','check',
];
function wlIconPickerHtml(selected) {
  return WL_PICKABLE_ICONS.map(name => `<button type="button" class="wl-icon-pick-btn ${name === selected ? 'active' : ''}" data-icon="${name}" title="${name}">${wlIcon(name)}</button>`).join('');
}
function wlIconPickerInit(pickerEl, onPick) {
  pickerEl.querySelectorAll('.wl-icon-pick-btn').forEach(btn => {
    btn.onclick = () => {
      pickerEl.querySelectorAll('.wl-icon-pick-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      onPick(btn.dataset.icon);
    };
  });
}

/* Same idea for the avatar palette (pal-2..pal-6 + default gradient). */
const WL_PICKABLE_PALS = ['', 'pal-2', 'pal-3', 'pal-4', 'pal-5', 'pal-6'];
/* Raw color values for the same pal classes, for contexts that need an
   actual color string (SVG fill/stroke, inline styles) rather than a CSS
   class — must match .avatar.pal-* in styles.css. */
const WL_PAL_HEX = { '': 'var(--primary)', 'pal-2': '#5b6472', 'pal-3': '#3f6b8f', 'pal-4': '#4a7a6b', 'pal-5': '#6e5a86', 'pal-6': '#7a6350' };
function wlPalPickerHtml(selected) {
  return WL_PICKABLE_PALS.map(p => `<button type="button" class="wl-pal-pick-btn avatar ${p} ${p === (selected || '') ? 'active' : ''}" data-pal="${p}"></button>`).join('');
}
function wlPalPickerInit(pickerEl, onPick) {
  pickerEl.querySelectorAll('.wl-pal-pick-btn').forEach(btn => {
    btn.onclick = () => {
      pickerEl.querySelectorAll('.wl-pal-pick-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      onPick(btn.dataset.pal);
    };
  });
}

/* Shared by business/surveys.html (builder list) and surveys.html (hub) —
   renders a schedule config into a short Uzbek description. */
const WL_WEEKDAY_LABELS = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
function wlScheduleSummary(schedule) {
  if (schedule.mode === 'once') return `${schedule.startDate} — ${schedule.endDate}`;
  if (schedule.mode === 'monthly') return `Har oyning ${schedule.day}-kunida`;
  if (schedule.mode === 'weekly') return `Har ${WL_WEEKDAY_LABELS[schedule.weekday]} kuni`;
  return '';
}

/* Generic image-drop-zone wiring for optional catalog images (badges/
   certificates/discounts in business/settings.html) — same drop/preview
   pattern as news.html's post-image attach. Returns a render() you can
   call again to reset the zone when the modal is reopened for a new item. */
function wlInitImageDrop(dropEl, inputEl, getValue, setValue) {
  function render() {
    const val = getValue();
    dropEl.classList.toggle('has-file', !!val);
    if (!val) {
      dropEl.innerHTML = `${wlIcon('upload')}<div style="margin-top:6px;" data-i18n="owner_image_drop_hint"></div>`;
    } else if (val.startsWith('data:video')) {
      dropEl.innerHTML = `<video src="${val}" controls style="max-width:100%; max-height:140px; border-radius:var(--radius-sm); display:block; margin:0 auto;"></video>`;
    } else {
      dropEl.innerHTML = `<img src="${val}" alt="" style="max-width:100%; max-height:120px; border-radius:var(--radius-sm); display:block; margin:0 auto;">`;
    }
    wlApplyI18n(dropEl);
  }
  render();
  wlSetupFileZone(dropEl, inputEl, (file) => {
    const reader = new FileReader();
    reader.onload = () => { setValue(reader.result); render(); };
    reader.readAsDataURL(file);
  });
  return render;
}

/* ============================================================
   Bo'lim (org-unit) tanlash — HR xodim yaratish/tahrirlashda VA profil
   wizard'ining "Bandlik" bosqichida ishlatiladi. Avval FAQAT
   hr-employees.html'da sahifaga xos qattiq yozilgan edi — endi boshqa
   umumiy modallar kabi (xona-piker, 360-piker) DOM'ga bir marta, kerak
   bo'lganda qo'shiladi, shu bilan account.html kabi boshqa sahifalar ham
   xech narsani takrorlamasdan foydalana oladi.
   ============================================================ */
let wlOrgPickerOnPick = null;
function wlEnsureOrgUnitPickerModal() {
  if (document.getElementById('wl-orgunit-picker-modal')) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="modal-overlay" id="wl-orgunit-picker-modal">
      <div class="modal">
        <div class="modal-head"><h3>${wlT('owner_nav_structure')}</h3><button class="modal-close">&times;</button></div>
        <div class="modal-body">
          <div class="tabs" id="wl-orgunit-picker-tabs">
            <button class="tab-btn active" data-tab="wl-orgunit-picker-tab-list">${wlT('owner_org_view_list')}</button>
            <button class="tab-btn" data-tab="wl-orgunit-picker-tab-chart">${wlT('owner_org_view_chart')}</button>
          </div>
          <div class="tab-panel active" id="wl-orgunit-picker-tab-list"><div id="wl-orgunit-picker-list"></div></div>
          <div class="tab-panel" id="wl-orgunit-picker-tab-chart"><div class="wl-org-chart-wrap"><ul class="wl-org-chart" id="wl-orgunit-picker-chart"></ul></div></div>
        </div>
      </div>
    </div>`;
  document.body.appendChild(wrap);
  wlInitModals(wrap);
  wlInitTabs(wrap);
}
function wlOpenOrgUnitPicker(onPick) {
  wlEnsureOrgUnitPickerModal();
  wlOrgPickerOnPick = onPick;
  const nodeHtml = (unit) => `<span style="font-weight:700; font-size:12.5px;">${unit.name}</span> <span class="chip slate" style="font-size:10px;">${unit.type || '—'}</span>`;
  const pickAttrs = (u) => `class="wl-org-pick-row" onclick="wlOrgUnitPicked('${u.id}')"`;
  document.getElementById('wl-orgunit-picker-list').innerHTML = wlOrgRenderList(WL_ORG_UNITS, null, 0, nodeHtml, pickAttrs) || `<p class="muted" style="font-size:12.5px;">${wlT('owner_org_empty')}</p>`;
  document.getElementById('wl-orgunit-picker-chart').innerHTML = wlOrgRenderChart(WL_ORG_UNITS, null, nodeHtml, pickAttrs);
  wlOpenModal('wl-orgunit-picker-modal');
}
function wlOrgUnitPicked(id) {
  wlCloseModal('wl-orgunit-picker-modal');
  if (wlOrgPickerOnPick) wlOrgPickerOnPick(id);
}

/* ============================================================
   Profil-to'ldirish "wizard" — node-node (bosqichma-bosqich, o'ngga
   qarab) ko'rinish. HR'ning tahrirlash oynasi (hr-employees.html) VA
   xodimning o'z Account sahifasi (account.html) BIR XIL shu render/wire
   kodidan foydalanadi — yagona manba (WL_PROFILE_GROUPS, mock-data.js),
   shu sabab yangi maydon qo'shilsa ikkalasida ham avtomatik paydo bo'ladi.
   Har bir maydon o'zgarishi zahoti saqlanadi (wlSaveEmployees()) — alohida
   "Saqlash" tugmasini bosishga hojat yo'q, foiz darhol yangilanadi.
   ============================================================ */
let wlPwEmpId = null;
let wlPwStepIdx = 0;
let wlPwOnChange = null;

function wlPwEmp() { return wlEmployee(wlPwEmpId); }

function wlInitProfileWizard(containerEl, empId, onChange) {
  containerEl.innerHTML = `
    <div class="wl-pw">
      <div class="wl-pw-steps" id="wl-pw-steps"></div>
      <div class="wl-pw-panel" id="wl-pw-panel"></div>
      <div class="wl-pw-nav">
        <button type="button" class="btn" id="wl-pw-back">${wlT('profile_wizard_back')}</button>
        <button type="button" class="btn primary" id="wl-pw-next">${wlT('profile_wizard_next')}</button>
      </div>
    </div>`;
  wlPwEmpId = empId;
  wlPwStepIdx = 0;
  wlPwOnChange = onChange || null;
  document.getElementById('wl-pw-back').onclick = () => { if (wlPwStepIdx > 0) { wlPwStepIdx--; renderPwStep(); } };
  document.getElementById('wl-pw-next').onclick = () => { if (wlPwStepIdx < WL_PROFILE_GROUPS.length - 1) { wlPwStepIdx++; renderPwStep(); } };
  renderPwStep();
}

function wlPwGoStep(i) { wlPwStepIdx = i; renderPwStep(); }

function renderPwSteps() {
  const emp = wlPwEmp();
  document.getElementById('wl-pw-steps').innerHTML = WL_PROFILE_GROUPS.map((g, i) => {
    const { done, total } = wlProfileGroupProgress(emp, g);
    const complete = done === total;
    return `
    <div class="wl-pw-step ${i === wlPwStepIdx ? 'active' : ''} ${complete ? 'done' : ''}" onclick="wlPwGoStep(${i})">
      <span class="wl-pw-step-dot">${complete ? wlIcon('check', 'ico-xs') : (i + 1)}</span>
      <span class="wl-pw-step-label">${wlT(g.labelKey)}<br><span class="wl-pw-step-frac">${done}/${total}</span></span>
    </div>${i < WL_PROFILE_GROUPS.length - 1 ? '<span class="wl-pw-step-line"></span>' : ''}`;
  }).join('');
}

function wlPwRefreshProgress() {
  renderPwSteps();
  wlPwToastSaved();
  if (wlPwOnChange) wlPwOnChange(wlProfileCompletionPct(wlPwEmp()));
}

function renderPwStep() {
  renderPwSteps();
  const g = WL_PROFILE_GROUPS[wlPwStepIdx];
  const emp = wlPwEmp();
  const panel = document.getElementById('wl-pw-panel');
  panel.innerHTML = wlPwGroupFieldsHtml(g, emp);
  wlPwWireGroup(g);
  document.getElementById('wl-pw-back').style.visibility = wlPwStepIdx === 0 ? 'hidden' : 'visible';
  document.getElementById('wl-pw-next').style.visibility = wlPwStepIdx === WL_PROFILE_GROUPS.length - 1 ? 'hidden' : 'visible';
  wlApplyI18n(panel);
}

function wlPwGroupFieldsHtml(g, emp) {
  switch (g.key) {
    case 'personal': return wlPwPersonalHtml(emp);
    case 'contact': return wlPwContactHtml(emp);
    case 'career': return wlPwCareerHtml(emp);
    case 'skills': return wlPwSkillsHtml(emp);
    case 'certificates': return wlPwCertificatesHtml(emp);
    case 'family': return wlPwFamilyHtml(emp);
    case 'employment': return wlPwEmploymentHtml(emp);
    case 'about': return wlPwAboutHtml(emp);
    default: return '';
  }
}
function wlPwWireGroup(g) {
  switch (g.key) {
    case 'personal': return wlPwWirePersonal();
    case 'contact': return wlPwWireContact();
    case 'career': return wlPwWireCareer();
    case 'skills': return wlPwWireSkills();
    case 'certificates': return wlPwWireCertificates();
    case 'family': return wlPwWireFamily();
    case 'employment': return wlPwWireEmployment();
    case 'about': return wlPwWireAbout();
  }
}

/* Har bir maydon o'zgarishi ZAHOTI saqlanadi VA foydalanuvchiga ko'rinadigan
   tasdiqlash (toast) beriladi — loyihaning boshqa BARCHA CRUD oqimlari bilan
   bir xil konvensiya. Buning yo'qligi (avvalgi holat) foydalanuvchida
   "tahrirlash ishlamayabdi" taassurotini qoldirgan edi, garchi ma'lumot
   aslida to'g'ri saqlanayotgan bo'lsa ham. */
function wlPwToastSaved() { wlToast(wlT('profile_saved_toast')); }

/* --- Shaxsiy ma'lumotlar --- */
function wlPwPersonalHtml(emp) {
  return `
  <div style="display:flex; gap:24px; flex-wrap:wrap;">
    <div style="flex-shrink:0; text-align:center;">
      <div class="file-drop" id="wl-pw-photo-drop" style="width:96px; height:96px; border-radius:50%; overflow:hidden; padding:0; display:flex; align-items:center; justify-content:center;"></div>
      <input type="file" id="wl-pw-photo-input" accept="image/*" style="display:none;">
      <div class="muted" style="font-size:10px; margin-top:6px; max-width:96px;" data-i18n="profile_photo_hint"></div>
    </div>
    <div style="flex:1; min-width:280px;" class="grid cols-2">
      <div class="field" style="margin:0;"><label data-i18n="profile_field_patronymic"></label><input id="wl-pw-patronymic" value="${emp.patronymic || ''}"></div>
      <div class="field" style="margin:0;"><label data-i18n="profile_field_birthdate"></label><input type="date" id="wl-pw-birthdate" value="${emp.birthDate || ''}"></div>
      <div class="field" style="margin:0;"><label data-i18n="profile_field_iddoctype"></label><select id="wl-pw-iddoctype"><option value="">—</option>${WL_ID_DOC_TYPES.map(d => `<option value="${d.id}" ${emp.idDocType === d.id ? 'selected' : ''}>${wlT(d.labelKey)}</option>`).join('')}</select></div>
      <div class="field" style="margin:0;"><label data-i18n="profile_field_iddocnumber"></label><input id="wl-pw-iddocnumber" value="${emp.idDocNumber || ''}"></div>
      <div class="field" style="margin:0;"><label data-i18n="profile_field_citizenship"></label><input id="wl-pw-citizenship" value="${emp.citizenship || ''}"></div>
      <div class="field" style="margin:0;"><label data-i18n="profile_field_region"></label><select id="wl-pw-region"><option value="">—</option>${WL_REGIONS.map(r => `<option ${emp.region === r ? 'selected' : ''}>${r}</option>`).join('')}</select></div>
    </div>
  </div>`;
}
function wlPwRenderPhotoDrop() {
  const emp = wlPwEmp();
  const dropEl = document.getElementById('wl-pw-photo-drop');
  if (!dropEl) return;
  dropEl.classList.toggle('has-file', !!emp.photo);
  dropEl.innerHTML = emp.photo
    ? `<img src="${emp.photo}" alt="" style="width:100%; height:100%; object-fit:cover;">`
    : `${wlIcon('upload', 'ico-xs')}`;
}
function wlPwWirePersonal() {
  const emp = wlPwEmp();
  wlPwRenderPhotoDrop();
  wlSetupFileZone(document.getElementById('wl-pw-photo-drop'), document.getElementById('wl-pw-photo-input'), (file) => {
    const reader = new FileReader();
    reader.onload = () => { emp.photo = reader.result; wlSaveEmployees(); wlPwRenderPhotoDrop(); wlPwRefreshProgress(); };
    reader.readAsDataURL(file);
  });
  const bind = (id, field, isSelect) => {
    document.getElementById(id).onchange = document.getElementById(id).onblur = (e) => {
      emp[field] = e.target.value;
      wlSaveEmployees();
      wlPwRefreshProgress();
    };
  };
  bind('wl-pw-patronymic', 'patronymic');
  bind('wl-pw-birthdate', 'birthDate');
  bind('wl-pw-iddoctype', 'idDocType');
  bind('wl-pw-iddocnumber', 'idDocNumber');
  bind('wl-pw-citizenship', 'citizenship');
  bind('wl-pw-region', 'region');
}

/* --- Aloqa ma'lumotlari --- */
function wlPwContactHtml(emp) {
  return `
  <div class="grid cols-2">
    <div class="field" style="margin:0;"><label data-i18n="profile_field_phone"></label><input type="tel" id="wl-pw-phone" value="${emp.phone || ''}" placeholder="+998 90 123 45 67"></div>
    <div class="field" style="margin:0;"><label data-i18n="profile_field_email"></label><input type="email" id="wl-pw-email" value="${emp.email || ''}" placeholder="ism.familiya@company.uz"></div>
    <div class="field" style="margin:0;"><label data-i18n="profile_field_emergency_phone"></label><input type="tel" id="wl-pw-emergencyphone" value="${emp.emergencyPhone || ''}" placeholder="+998 90 123 45 67"></div>
    <div class="field" style="margin:0;"><label data-i18n="profile_field_telegram"></label><input id="wl-pw-telegram" value="${emp.telegram || ''}" placeholder="@username"></div>
  </div>`;
}
function wlPwWireContact() {
  const emp = wlPwEmp();
  const bind = (id, field) => {
    document.getElementById(id).onchange = document.getElementById(id).onblur = (e) => {
      emp[field] = e.target.value;
      wlSaveEmployees();
      wlPwRefreshProgress();
    };
  };
  bind('wl-pw-phone', 'phone');
  bind('wl-pw-email', 'email');
  bind('wl-pw-emergencyphone', 'emergencyPhone');
  bind('wl-pw-telegram', 'telegram');
}

/* --- Ish tajribasi --- */
function wlPwCareerHtml(emp) {
  return `
  <label class="wl-perm-check" style="display:flex; margin-bottom:14px;"><input type="checkbox" id="wl-pw-firstjob" ${emp.firstJob ? 'checked' : ''}><span data-i18n="profile_firstjob_label"></span></label>
  <div id="wl-pw-workhistory-wrap" style="${emp.firstJob ? 'display:none;' : ''}">
    <div id="wl-pw-workhistory-rows"></div>
    <button type="button" class="btn sm" id="wl-pw-workhistory-add" data-i18n="profile_add_row"></button>
  </div>`;
}
function wlPwRenderWorkHistoryRows() {
  const emp = wlPwEmp();
  const rows = emp.workHistory || [];
  document.getElementById('wl-pw-workhistory-rows').innerHTML = rows.map((r, i) => `
    <div class="grid cols-2" style="margin-bottom:10px; align-items:end;">
      <div class="field" style="margin:0;"><label data-i18n="profile_wh_company"></label><input class="wl-pw-wh-company" data-idx="${i}" value="${r.company || ''}"></div>
      <div class="field" style="margin:0;"><label data-i18n="profile_wh_position"></label><input class="wl-pw-wh-position" data-idx="${i}" value="${r.position || ''}"></div>
      <div class="field" style="margin:0;"><label data-i18n="profile_wh_from"></label><input type="date" class="wl-pw-wh-from" data-idx="${i}" value="${r.from || ''}"></div>
      <div class="field" style="margin:0; display:flex; gap:6px; align-items:flex-end;">
        <div style="flex:1;"><label data-i18n="profile_wh_to"></label><input type="date" class="wl-pw-wh-to" data-idx="${i}" value="${r.to || ''}"></div>
        <button type="button" class="icon-btn wl-pw-wh-remove" data-idx="${i}">${wlIcon('minus')}</button>
      </div>
    </div>`).join('') || `<p class="muted" style="font-size:11.5px; margin-bottom:8px;" data-i18n="profile_no_rows"></p>`;
  wlApplyI18n(document.getElementById('wl-pw-workhistory-rows'));
  document.querySelectorAll('.wl-pw-wh-company,.wl-pw-wh-position,.wl-pw-wh-from,.wl-pw-wh-to').forEach(inp => {
    inp.onchange = () => {
      const i = Number(inp.dataset.idx);
      const field = inp.classList.contains('wl-pw-wh-company') ? 'company' : inp.classList.contains('wl-pw-wh-position') ? 'position' : inp.classList.contains('wl-pw-wh-from') ? 'from' : 'to';
      emp.workHistory[i][field] = inp.value;
      wlSaveEmployees();
      wlPwRefreshProgress();
    };
  });
  document.querySelectorAll('.wl-pw-wh-remove').forEach(btn => btn.onclick = () => {
    emp.workHistory.splice(Number(btn.dataset.idx), 1);
    wlSaveEmployees();
    wlPwRenderWorkHistoryRows();
    wlPwRefreshProgress();
  });
}
function wlPwWireCareer() {
  const emp = wlPwEmp();
  wlPwRenderWorkHistoryRows();
  document.getElementById('wl-pw-firstjob').onchange = (e) => {
    emp.firstJob = e.target.checked;
    document.getElementById('wl-pw-workhistory-wrap').style.display = emp.firstJob ? 'none' : '';
    wlSaveEmployees();
    wlPwRefreshProgress();
  };
  document.getElementById('wl-pw-workhistory-add').onclick = () => {
    emp.workHistory = emp.workHistory || [];
    emp.workHistory.push({ company: '', position: '', from: '', to: '' });
    wlSaveEmployees();
    wlPwRenderWorkHistoryRows();
    wlPwRefreshProgress();
  };
}

/* --- Ko'nikmalar (Compass Business'da sozlangan WL_SKILL_CATALOG'dan) ---
   Oddiy qattiq `<select>` o'rniga — qidiruv maydoni + bosiladigan
   taklif-chiplar (LinkedIn-uslubidagi tanlash naqshi, foydalanuvchi aniq
   "professional bo'lsin" deb so'ragan) — bosilgan zahoti qo'shiladi,
   alohida "Qo'shish" tugmasi shart emas. */
function wlPwSkillsHtml(emp) {
  const skills = emp.skills || [];
  return WL_SKILL_TYPES.map(t => {
    const mine = skills.filter(s => (WL_SKILL_CATALOG.find(c => c.id === s.catalogId) || {}).type === t.id);
    const available = WL_SKILL_CATALOG.filter(c => c.type === t.id && !skills.some(s => s.catalogId === c.id));
    return `
    <div class="wl-skill-block">
      <div class="wl-skill-block-title">${wlT(t.labelKey)} <span class="wl-skill-block-count">${mine.length}</span></div>
      <div class="wl-skill-mine">
        ${mine.map(s => {
          const cat = WL_SKILL_CATALOG.find(c => c.id === s.catalogId);
          return `<span class="wl-skill-mine-chip">${cat ? cat.name : ''}
            <select class="wl-pw-skill-level" data-catalog="${s.catalogId}">${[1, 2, 3, 4, 5].map(n => `<option value="${n}" ${s.level === n ? 'selected' : ''}>${n}</option>`).join('')}</select>
            <span class="wl-skill-remove" onclick="wlPwRemoveSkill('${s.catalogId}')">${wlIcon('close', 'ico-xs')}</span></span>`;
        }).join('') || `<span class="wl-skill-empty-hint" data-i18n="profile_skill_none_yet"></span>`}
      </div>
      ${available.length ? `
      <div class="wl-skill-search-wrap">${wlIcon('search')}<input type="text" class="wl-skill-search" data-type="${t.id}" data-i18n-ph="profile_skill_search_ph"></div>
      <div class="wl-skill-suggestions" data-type="${t.id}">
        ${available.map(c => `<button type="button" class="wl-skill-suggest-chip" data-type="${t.id}" data-id="${c.id}" data-name="${c.name.toLowerCase()}">+ ${c.name}</button>`).join('')}
      </div>` : ''}
    </div>`;
  }).join('');
}
function wlPwRemoveSkill(catalogId) {
  const emp = wlPwEmp();
  emp.skills = (emp.skills || []).filter(s => s.catalogId !== catalogId);
  wlSaveEmployees();
  wlPwToastSaved();
  renderPwStep();
}
function wlPwWireSkills() {
  const emp = wlPwEmp();
  document.querySelectorAll('.wl-skill-suggest-chip').forEach(btn => btn.onclick = () => {
    emp.skills = emp.skills || [];
    emp.skills.push({ catalogId: btn.dataset.id, level: 3 });
    wlSaveEmployees();
    wlPwToastSaved();
    renderPwStep();
  });
  document.querySelectorAll('.wl-skill-search').forEach(input => input.oninput = () => {
    const q = input.value.trim().toLowerCase();
    document.querySelectorAll(`.wl-skill-suggest-chip[data-type="${input.dataset.type}"]`).forEach(chip => {
      chip.classList.toggle('wl-hidden', !!q && !chip.dataset.name.includes(q));
    });
  });
  document.querySelectorAll('.wl-pw-skill-level').forEach(sel => sel.onchange = () => {
    const item = (emp.skills || []).find(s => s.catalogId === sel.dataset.catalog);
    if (item) item.level = Number(sel.value);
    wlSaveEmployees();
    wlPwRefreshProgress();
  });
}

/* --- Sertifikatlar — Compass Business "Sertifikatlar" bo'limida sozlangan
   MAVJUD `WL_CERTIFICATES` katalogining O'ZI (masalan certificates.html,
   colleague-profile.html "Sertifikatlar" tab'i) — parallel/dublikat katalog
   yaratilmadi. Xodim shu ro'yxatdan belgilab o'z-o'zini "ega" deb qo'yadi
   (o'sha sertifikatning `holders`iga qo'shiladi/olib tashlanadi) — shu
   sababli bu yerdagi belgilash certificates.html'da VA colleague-profile
   profilida ham DARHOL ko'rinadi (bitta umumiy manba). Katalogda yo'q
   sertifikatlar uchun — alohida, faqat shu xodimga tegishli erkin
   ro'yxat (`emp.customCertificates`, kompaniyaning umumiy katalogini
   "ifloslamaydi"). */
function wlPwCertificatesHtml(emp) {
  const catalogSorted = [...WL_CERTIFICATES].sort((a, b) => a.priority - b.priority);
  const custom = emp.customCertificates || [];
  return `
  <p class="muted" style="font-size:11.5px; margin-bottom:10px;" data-i18n="profile_cert_catalog_hint"></p>
  <div style="display:flex; flex-direction:column; gap:8px; max-height:260px; overflow-y:auto; padding:2px; margin-bottom:18px;">
    ${catalogSorted.map(c => `
      <label class="wl-perm-check" style="display:flex; justify-content:space-between; padding:8px 10px; border:1px solid var(--border); border-radius:var(--radius-sm); font-size:12.5px;">
        <span style="display:flex; align-items:center; gap:8px;"><input type="checkbox" class="wl-pw-cert-cb" data-id="${c.id}" ${c.holders.includes(emp.id) ? 'checked' : ''}><span>${c.name}</span></span>
        <span class="chip slate" style="font-size:9.5px;">${c.issuer}</span>
      </label>`).join('') || `<p class="muted" style="font-size:11.5px;">—</p>`}
  </div>
  <div class="field" style="margin:0;">
    <label data-i18n="profile_cert_custom_label"></label>
    <div style="display:flex; gap:8px; margin:6px 0 8px;">
      <input id="wl-pw-cert-input" data-i18n-ph="profile_cert_custom_ph" style="flex:1;">
      <button type="button" class="btn sm" id="wl-pw-cert-add" data-i18n="profile_add_row"></button>
    </div>
    <div id="wl-pw-cert-chips" style="display:flex; flex-wrap:wrap; gap:6px;">${custom.map((name, i) => `<span class="chip slate" style="display:flex; align-items:center; gap:6px;">${name}<span style="cursor:pointer;" onclick="wlPwRemoveCustomCert(${i})">&times;</span></span>`).join('') || `<span class="muted" style="font-size:11px;">—</span>`}</div>
  </div>`;
}
function wlPwRemoveCustomCert(i) {
  const emp = wlPwEmp();
  emp.customCertificates.splice(i, 1);
  wlSaveEmployees();
  wlPwToastSaved();
  renderPwStep();
}
function wlPwWireCertificates() {
  const emp = wlPwEmp();
  document.querySelectorAll('.wl-pw-cert-cb').forEach(cb => cb.onchange = () => {
    const cert = WL_CERTIFICATES.find(c => c.id === cb.dataset.id);
    if (!cert) return;
    if (cb.checked) { if (!cert.holders.includes(emp.id)) cert.holders.push(emp.id); }
    else { cert.holders = cert.holders.filter(id => id !== emp.id); }
    wlSaveCertificates();
    wlPwRefreshProgress();
  });
  document.getElementById('wl-pw-cert-add').onclick = () => {
    const input = document.getElementById('wl-pw-cert-input');
    const v = input.value.trim();
    if (!v) return;
    emp.customCertificates = emp.customCertificates || [];
    emp.customCertificates.push(v);
    input.value = '';
    wlSaveEmployees();
    wlPwToastSaved();
    renderPwStep();
  };
}

/* --- Oila holati --- */
function wlPwFamilyHtml(emp) {
  const shown = emp.maritalStatus === true;
  return `
  <div class="field" style="max-width:280px; margin:0;">
    <label data-i18n="profile_field_marital"></label>
    <select id="wl-pw-marital">
      <option value="" ${emp.maritalStatus == null ? 'selected' : ''}>—</option>
      <option value="true" ${emp.maritalStatus === true ? 'selected' : ''} data-i18n="profile_marital_yes"></option>
      <option value="false" ${emp.maritalStatus === false ? 'selected' : ''} data-i18n="profile_marital_no"></option>
    </select>
  </div>
  <div id="wl-pw-children-wrap" style="${shown ? '' : 'display:none;'} margin-top:16px;">
    <label class="muted" style="font-size:11px; font-weight:700; display:block; margin-bottom:8px;" data-i18n="profile_children_label"></label>
    <div id="wl-pw-children-rows"></div>
    <button type="button" class="btn sm" id="wl-pw-children-add" data-i18n="profile_add_row"></button>
  </div>`;
}
function wlPwRenderChildrenRows() {
  const emp = wlPwEmp();
  const rows = emp.children || [];
  const wrap = document.getElementById('wl-pw-children-rows');
  if (!wrap) return;
  wrap.innerHTML = rows.map((c, i) => `
    <div class="grid cols-2" style="margin-bottom:8px; align-items:end;">
      <div class="field" style="margin:0;"><label data-i18n="profile_child_name"></label><input class="wl-pw-child-name" data-idx="${i}" value="${c.name || ''}"></div>
      <div class="field" style="margin:0; display:flex; gap:6px; align-items:flex-end;">
        <div style="flex:1;"><label data-i18n="profile_child_age"></label><input type="number" min="0" class="wl-pw-child-age" data-idx="${i}" value="${c.age ?? ''}"></div>
        <button type="button" class="icon-btn wl-pw-child-remove" data-idx="${i}">${wlIcon('minus')}</button>
      </div>
    </div>`).join('') || `<p class="muted" style="font-size:11.5px; margin-bottom:8px;" data-i18n="profile_no_rows"></p>`;
  wlApplyI18n(wrap);
  wrap.querySelectorAll('.wl-pw-child-name,.wl-pw-child-age').forEach(inp => {
    inp.onchange = () => {
      const i = Number(inp.dataset.idx);
      if (inp.classList.contains('wl-pw-child-name')) emp.children[i].name = inp.value;
      else emp.children[i].age = Number(inp.value) || 0;
      wlSaveEmployees();
      wlPwToastSaved();
    };
  });
  wrap.querySelectorAll('.wl-pw-child-remove').forEach(btn => btn.onclick = () => {
    emp.children.splice(Number(btn.dataset.idx), 1);
    wlSaveEmployees();
    wlPwToastSaved();
    wlPwRenderChildrenRows();
  });
}
function wlPwWireFamily() {
  const emp = wlPwEmp();
  wlPwRenderChildrenRows();
  document.getElementById('wl-pw-marital').onchange = (e) => {
    emp.maritalStatus = e.target.value === '' ? null : e.target.value === 'true';
    document.getElementById('wl-pw-children-wrap').style.display = emp.maritalStatus === true ? '' : 'none';
    wlSaveEmployees();
    wlPwRefreshProgress();
  };
  document.getElementById('wl-pw-children-add').onclick = () => {
    emp.children = emp.children || [];
    emp.children.push({ name: '', age: '' });
    wlSaveEmployees();
    wlPwToastSaved();
    wlPwRenderChildrenRows();
  };
}

/* --- Bandlik (bo'lim/lavozim/rahbar) --- */
function wlPwEmploymentHtml(emp) {
  const orgUnit = emp.orgUnitId ? WL_ORG_UNITS.find(u => u.id === emp.orgUnitId) : null;
  return `
  <div class="grid cols-2">
    <div class="field" style="margin:0;">
      <label data-i18n="profile_field_orgunit"></label>
      <div class="file-drop" id="wl-pw-orgunit-btn" style="text-align:left; padding:10px 14px;">
        <span id="wl-pw-orgunit-display">${orgUnit ? orgUnit.name + (orgUnit.type ? ` (${orgUnit.type})` : '') : wlT('hr_emp_orgunit_placeholder')}</span>
      </div>
    </div>
    <div class="field" style="margin:0;"><label data-i18n="profile_field_position"></label><select id="wl-pw-position">${WL_POSITIONS.map(p => `<option value="${p.id}" ${emp.positionId === p.id ? 'selected' : ''}>${p.name}</option>`).join('')}</select></div>
    <div class="field" style="margin:0;"><label data-i18n="profile_field_manager"></label><select id="wl-pw-manager"><option value="">—</option>${WL_EMPLOYEES.filter(e => e.id !== emp.id).map(e => `<option value="${e.id}" ${emp.manager === e.id ? 'selected' : ''}>${e.name}</option>`).join('')}</select></div>
    <div class="field" style="margin:0;"><label data-i18n="profile_field_rm"></label><select id="wl-pw-rm"><option value="">—</option>${WL_EMPLOYEES.filter(e => e.id !== emp.id).map(e => `<option value="${e.id}" ${emp.rm === e.id ? 'selected' : ''}>${e.name}</option>`).join('')}</select></div>
  </div>
  <div class="grid cols-2" style="margin-top:10px;">
    <div class="field" style="margin:0;">
      <label data-i18n="profile_field_hiredate"></label>
      <div class="locked-note">${wlIcon('lock')} <span>${emp.hireDate || '—'} — <span data-i18n="profile_hiredate_hint"></span></span></div>
    </div>
    <div class="field" style="margin:0;">
      <label data-i18n="profile_field_termination"></label>
      <div class="locked-note">${wlIcon('lock')} <span>${emp.terminationDate ? emp.terminationDate + ' · ' + (emp.terminationDocNumber || '') : ''} <span data-i18n="profile_termination_hint"></span></span></div>
    </div>
  </div>`;
}
function wlPwWireEmployment() {
  const emp = wlPwEmp();
  document.getElementById('wl-pw-orgunit-btn').onclick = () => wlOpenOrgUnitPicker((unitId) => {
    emp.orgUnitId = unitId;
    const unit = WL_ORG_UNITS.find(u => u.id === unitId);
    if (unit) emp.dept = unit.name;
    wlSaveEmployees();
    document.getElementById('wl-pw-orgunit-display').textContent = unit ? unit.name + (unit.type ? ` (${unit.type})` : '') : '';
    wlPwRefreshProgress();
  });
  const bind = (id, field) => { document.getElementById(id).onchange = (e) => { emp[field] = e.target.value || null; wlSaveEmployees(); wlPwRefreshProgress(); }; };
  bind('wl-pw-position', 'positionId');
  bind('wl-pw-manager', 'manager');
  bind('wl-pw-rm', 'rm');
}

/* --- Hobbi va o'zim haqimda --- */
function wlPwAboutHtml(emp) {
  return `
  <div class="field" style="margin:0;">
    <label data-i18n="profile_field_hobbies"></label>
    <div style="display:flex; gap:8px; margin:6px 0 8px;">
      <input id="wl-pw-hobby-input" data-i18n-ph="profile_hobby_ph" style="flex:1;">
      <button type="button" class="btn sm" id="wl-pw-hobby-add" data-i18n="profile_add_row"></button>
    </div>
    <div id="wl-pw-hobby-chips" style="display:flex; flex-wrap:wrap; gap:6px;"></div>
  </div>
  <div class="field" style="margin-top:16px;"><label data-i18n="profile_field_bio"></label><textarea id="wl-pw-bio" rows="4">${emp.bio || ''}</textarea></div>`;
}
function wlPwRenderHobbyChips() {
  const emp = wlPwEmp();
  const wrap = document.getElementById('wl-pw-hobby-chips');
  if (!wrap) return;
  wrap.innerHTML = (emp.interests || []).map((h, i) => `<span class="chip slate" style="display:flex; align-items:center; gap:6px;">${h}<span style="cursor:pointer;" onclick="wlPwRemoveHobby(${i})">&times;</span></span>`).join('') || `<span class="muted" style="font-size:11px;">—</span>`;
}
function wlPwRemoveHobby(i) {
  const emp = wlPwEmp();
  emp.interests.splice(i, 1);
  wlSaveEmployees();
  wlPwRenderHobbyChips();
  wlPwRefreshProgress();
}
function wlPwWireAbout() {
  const emp = wlPwEmp();
  wlPwRenderHobbyChips();
  document.getElementById('wl-pw-hobby-add').onclick = () => {
    const input = document.getElementById('wl-pw-hobby-input');
    const v = input.value.trim();
    if (!v) return;
    emp.interests = emp.interests || [];
    emp.interests.push(v);
    input.value = '';
    wlSaveEmployees();
    wlPwRenderHobbyChips();
    wlPwRefreshProgress();
  };
  document.getElementById('wl-pw-bio').onblur = (e) => {
    emp.bio = e.target.value;
    wlSaveEmployees();
    wlPwRefreshProgress();
  };
}

function wlFmtMoney(n) {
  const sign = n < 0 ? '-' : '+';
  return sign + ' ' + Math.abs(n).toLocaleString('ru-RU') + " so'm";
}

document.addEventListener('DOMContentLoaded', () => {
  wlInitTabs();
  wlInitModals();
});
