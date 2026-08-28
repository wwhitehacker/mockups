/* Compass Business — shell for the business/ admin platform (renamed from
   Compass Owner on 2026-08-08 — see docs/superpowers/specs/2026-08-08-
   compass-owner-business-split-design.md — the "Owner" name now belongs to
   a new, separate SaaS-level platform in owner/).
   Reuses ../app.js (icons, i18n helpers, modal/tab helpers, loader) and
   ../i18n.js / ../mock-data.js. This file only adds what's specific to the
   Business shell: its own nav structure and its own (simpler) shell
   renderer — no avatar/mood-widget/news-bubbles, since this is an admin
   tool, not the employee daily-use app. */

const BUSINESS_NAV = [
  { section: 'owner_nav_section_main', items: [
    { key: 'home', label: 'owner_nav_home', icon: 'home', href: 'index.html' },
  ]},
  { section: 'owner_nav_section_access', items: [
    { key: 'modules', label: 'owner_nav_modules', icon: 'monitor', href: 'modules.html' },
    { key: 'roles', label: 'owner_nav_roles', icon: 'lock', href: 'roles.html' },
  ]},
  { section: 'owner_nav_section_org', items: [
    { key: 'building', label: 'owner_nav_building', icon: 'building', href: 'building.html' },
    { key: 'structure', label: 'owner_nav_structure', icon: 'hub', href: 'structure.html' },
    { key: 'settings', label: 'owner_nav_settings', icon: 'gear', href: 'settings.html' },
    { key: 'dashboard-layout', label: 'owner_nav_dashboard_layout', icon: 'kanban', href: 'dashboard-layout.html' },
    { key: 'ai-agent', label: 'owner_nav_ai_agent', icon: 'sparkle', href: 'ai-agent.html' },
  ]},
];

function wlRenderBusinessShell(activeKey, crumbKey) {
  wlPageLoadFlash();

  /* Every item except 'home' is gated by the org's plan (same "home is the
     one exemption" convention the main Compass sidebar uses, app.js) — the
     ceiling here is set by the same plan that modules.html's main-Compass
     list respects. A section with nothing left after filtering is dropped
     entirely, same convention as the main Compass sidebar. */
  const sections = BUSINESS_NAV.map(sec => {
    const items = sec.items.filter(it => it.key === 'home' || wlBusinessHasPlanAccess(it.key));
    if (!items.length) return '';
    return `
    <div class="nav-section">
      <div class="nav-section-title" data-i18n="${sec.section}"></div>
      ${items.map(it => `
        <a class="nav-item ${it.key === activeKey ? 'active' : ''}" href="${it.href}">
          ${wlIcon(it.icon)}
          <span data-i18n="${it.label}"></span>
        </a>
      `).join('')}
    </div>`;
  }).join('');

  const sidebar = document.getElementById('wl-sidebar');
  if (sidebar) {
    sidebar.innerHTML = `
      <div class="brand">
        <div class="brand-mark"><img src="../images/main_icon.svg" alt="Compass"></div>
        <div class="brand-text">
          <div class="brand-name">Compass <span class="owner-badge">Business</span></div>
          <div class="brand-sub">${WL_COMPANY.name}</div>
        </div>
      </div>
      ${sections}
      ${wlSidebarFooterIconsHtml(false)}
      <div class="sidebar-footer"><strong>${WL_COMPANY.name}</strong> &middot; Compass Business</div>
    `;
    wlApplySidebarCollapsed();
    wlApplySidebarView();
    sidebar.querySelector('.nav-item.active')?.scrollIntoView({ block: 'center' });
    wlWireSidebarFooterIcons(false);
  }

  const topbar = document.getElementById('wl-topbar');
  if (topbar) {
    topbar.innerHTML = `
      <div class="crumbs" data-i18n="${crumbKey}"></div>
      <div class="topbar-right">
        <div class="icon-btn" id="wl-lang-btn" title="${wlT('lang_toggle_hint')}">${wlIcon('globe')}</div>
        <div class="icon-btn" id="wl-theme-btn" title="${wlT('theme_toggle_hint')}">${wlIcon(wlEffectiveTheme() === 'dark' ? 'sun' : 'moon')}</div>
        <div class="icon-btn" title="Chiqish" onclick="location.href='login.html'">${wlIcon('door')}</div>
      </div>
    `;
    document.getElementById('wl-lang-btn').onclick = (e) => wlToggleLangMenu(e.currentTarget);
    document.getElementById('wl-theme-btn').onclick = () => wlToggleTheme();
  }

  wlApplyI18n();
}
