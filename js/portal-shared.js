/**
 * S.F.S Kodani Portal — Shared utilities
 * Handles: sidebar nav injection, page init, auth guard, helper functions.
 * Load AFTER portal-data.js, portal-auth.js, portal-ui.js.
 */
window.PortalShared = (function () {

  /* ------------------------------------------------------------------ */
  /* Navigation definitions                                             */
  /* ------------------------------------------------------------------ */
  const NAV = {
    parent: [
      { key: "overview",    href: "/portal/parent/index.html",      icon: "dashboard",       label: "Overview"    },
      { key: "attendance",  href: "/portal/parent/attendance.html",  icon: "event_available", label: "Attendance"  },
      { key: "homework",    href: "/portal/parent/homework.html",    icon: "menu_book",       label: "Homework"    },
      { key: "fees",        href: "/portal/parent/fees.html",        icon: "payments",        label: "Fees"        },
      { key: "circulars",   href: "/portal/parent/circulars.html",   icon: "campaign",        label: "Circulars"   },
    ],
    student: [
      { key: "overview",    href: "/portal/student/index.html",      icon: "dashboard",       label: "Overview"    },
      { key: "timetable",   href: "/portal/student/timetable.html",  icon: "calendar_month",  label: "Timetable"   },
      { key: "homework",    href: "/portal/student/homework.html",   icon: "menu_book",       label: "Homework"    },
      { key: "results",     href: "/portal/student/results.html",    icon: "military_tech",   label: "Results"     },
    ],
    admin: [
      { key: "overview",    href: "/portal/admin/index.html",        icon: "dashboard",       label: "Overview"    },
      { key: "students",    href: "/portal/admin/students.html",     icon: "groups",          label: "Students"    },
      { key: "attendance",  href: "/portal/admin/attendance.html",   icon: "event_available", label: "Attendance"  },
      { key: "fees",        href: "/portal/admin/fees.html",         icon: "payments",        label: "Fees"        },
      { key: "circulars",   href: "/portal/admin/circulars.html",    icon: "campaign",        label: "Circulars"   },
    ],
  };

  const ROLE_PORTAL_LABEL = {
    parent:  "Family Portal",
    student: "Student Portal",
    admin:   "Admin",
  };

  /* ------------------------------------------------------------------ */
  /* Sidebar / mobile tab builders                                      */
  /* ------------------------------------------------------------------ */
  function buildNav(role, activePage) {
    return (NAV[role] || []).map(l => `
      <a class="app-nav__link${l.key === activePage ? ' is-active' : ''}" href="${l.href}">
        <span class="material-symbols-rounded" aria-hidden="true">${l.icon}</span> ${l.label}
      </a>`).join('');
  }

  function buildMobileTabs(role, activePage) {
    return (NAV[role] || []).map(l => `
      <a class="${l.key === activePage ? 'is-active' : ''}" href="${l.href}">${l.label}</a>`).join('');
  }

  /* ------------------------------------------------------------------ */
  /* Page init — auth guard + inject sidebar                            */
  /* ------------------------------------------------------------------ */
  function init(config) {
    /* config: { role, page, roleLabel } */
    const session = window.PortalAuth.requireRole(config.role);
    if (!session) return null;

    const navEl = document.getElementById('sidebar-nav');
    if (navEl) navEl.innerHTML = buildNav(config.role, config.page);

    const mobileEl = document.getElementById('mobile-nav');
    if (mobileEl) mobileEl.innerHTML = buildMobileTabs(config.role, config.page);

    const roleEl = document.getElementById('sidebar-role-label');
    if (roleEl) roleEl.textContent = ROLE_PORTAL_LABEL[config.role] || config.role;

    window.PortalUI.fillTopbarUser(session, config.roleLabel || config.role);
    window.PortalUI.wireLogoutButtons();
    window.PortalUI.wireStubActions();

    return session;
  }

  /* ------------------------------------------------------------------ */
  /* Utilities                                                          */
  /* ------------------------------------------------------------------ */
  /** Return the active student record for a parent/student session */
  function getActiveStudent(session) {
    if (!session) return null;
    const id = session.activeStudentId;
    return (PORTAL_DATA.studentsExtended || []).find(s => s.id === id)
        || (PORTAL_DATA.students || []).find(s => s.id === id)
        || null;
  }

  /** Format ISO date string (e.g. "2026-08-10") → localised display */
  function fmtDate(dateStr, opts) {
    if (!dateStr) return '—';
    try { return new Date(dateStr).toLocaleDateString('en-IN', opts || { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch (e) { return dateStr; }
  }

  /** Short month+day display */
  function fmtShort(dateStr) {
    return fmtDate(dateStr, { day: 'numeric', month: 'short' });
  }

  /** Days until due — returns human string */
  function daysUntil(dateStr) {
    if (!dateStr) return '';
    const diff = Math.ceil((new Date(dateStr) - Date.now()) / 86400000);
    if (diff < 0)  return `${Math.abs(diff)}d overdue`;
    if (diff === 0) return 'Due today';
    if (diff === 1) return 'Due tomorrow';
    return `In ${diff} days`;
  }

  /** Percentage colour class */
  function pctClass(pct) {
    if (pct >= 90) return 'positive';
    if (pct >= 75) return 'pending';
    return 'negative';
  }

  /** Grade colour class */
  function gradeClass(grade) {
    if (['A+','A'].includes(grade)) return 'positive';
    if (['B+','B'].includes(grade)) return 'pending';
    return 'negative';
  }

  /** Today's day name (Monday, Tuesday, …) */
  function todayDayName() {
    return ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date().getDay()];
  }

  /** Return INR formatted string */
  function inr(n) {
    return '₹' + Number(n).toLocaleString('en-IN');
  }

  return { init, buildNav, buildMobileTabs, getActiveStudent, fmtDate, fmtShort, daysUntil, pctClass, gradeClass, todayDayName, inr };
})();
