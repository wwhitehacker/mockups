/* Compass Owner — shell for the owner/ SaaS-level admin platform (new,
   2026-08-08 — see docs/superpowers/specs/2026-08-08-compass-owner-
   business-split-design.md). This sits ABOVE Compass Business: it manages
   organizations, their subscription plans, and (via those plans) which
   sections Compass Business — and through it, the main Compass platform —
   is allowed to expose to a given organization.

   Reuses ../app.js (icons, i18n helpers, modal/tab helpers, loader) and
   ../i18n.js / ../mock-data.js — nothing duplicated. No avatar/mood-widget/
   news-bubbles/user-switcher here: this is a single-operator admin tool,
   not an employee-facing or per-organization app, so there's no "switch
   user" concept the way Compass/Business have. */

const OWNER_NAV = [
  { section: 'saas_nav_section_main', items: [
    { key: 'home', label: 'saas_nav_home', icon: 'home', href: 'index.html' },
  ]},
  { section: 'saas_nav_section_manage', items: [
    { key: 'organizations', label: 'saas_nav_organizations', icon: 'building', href: 'organizations.html' },
    { key: 'plans', label: 'saas_nav_plans', icon: 'coin', href: 'plans.html' },
  ]},
];

function wlRenderOwnerShell(activeKey, crumbKey) {
  wlPageLoadFlash();

  const sections = OWNER_NAV.map(sec => `
    <div class="nav-section">
      <div class="nav-section-title" data-i18n="${sec.section}"></div>
      ${sec.items.map(it => `
        <a class="nav-item ${it.key === activeKey ? 'active' : ''}" href="${it.href}">
          ${wlIcon(it.icon)}
          <span data-i18n="${it.label}"></span>
        </a>
      `).join('')}
    </div>
  `).join('');

  const sidebar = document.getElementById('wl-sidebar');
  if (sidebar) {
    sidebar.innerHTML = `
      <div class="brand">
        <div class="brand-mark"><img src="../images/main_icon.svg" alt="Compass"></div>
        <div class="brand-text">
          <div class="brand-name">Compass <span class="owner-badge">Owner</span></div>
          <div class="brand-sub">SaaS boshqaruv</div>
        </div>
      </div>
      ${sections}
      ${wlSidebarFooterIconsHtml(false)}
      <div class="sidebar-footer">Compass Owner</div>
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
