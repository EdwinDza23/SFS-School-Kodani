/**
 * Prototype authentication for the S.F.S Kodani portal.
 * There is no real backend yet — this checks against a hardcoded example
 * credential set and stores a session flag in sessionStorage. Replace
 * PortalAuth.login() with a real API call when the backend exists; every
 * dashboard page only depends on PortalAuth.requireRole() and
 * PortalAuth.getSession(), so the swap is contained to this one file.
 */
(function () {
  const SESSION_KEY = "sfsPortalSession";

  // Example / demo logins only. Not real credentials, not a real auth store.
  const EXAMPLE_ACCOUNTS = {
    parent: {
      identifier: "9876543210",
      password: "Parent@123",
      session: {
        role: "parent",
        name: "Deepak Nair",
        studentIds: ["SFS24001", "SFS24002"],
        activeStudentId: "SFS24001",
      },
    },
    student: {
      identifier: "SFS24015",
      password: "Student@123",
      session: {
        role: "student",
        name: "Meghana Bhat",
        studentIds: ["SFS24015"],
        activeStudentId: "SFS24015",
      },
    },
    admin: {
      identifier: "ADM001",
      password: "Admin@123",
      session: {
        role: "admin",
        name: "Front Office",
      },
    },
  };

  function login(role, identifier, password) {
    const account = EXAMPLE_ACCOUNTS[role];
    if (!account) return { ok: false, error: "Unknown role." };

    const identifierMatches =
      identifier.trim().toLowerCase() === account.identifier.toLowerCase();
    const passwordMatches = password === account.password;

    if (!identifierMatches || !passwordMatches) {
      return { ok: false, error: "That ID/mobile number and password don't match our demo records." };
    }

    sessionStorage.setItem(SESSION_KEY, JSON.stringify(account.session));
    return { ok: true, session: account.session };
  }

  function getSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = "/portal/login.html";
  }

  // Call at the top of every dashboard page. Redirects to login if there's
  // no session, or if the session's role doesn't match the page.
  function requireRole(expectedRole) {
    const session = getSession();
    if (!session || session.role !== expectedRole) {
      window.location.href = "/portal/login.html";
      return null;
    }
    return session;
  }

  function setActiveStudent(studentId) {
    const session = getSession();
    if (!session) return;
    session.activeStudentId = studentId;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  window.PortalAuth = {
    EXAMPLE_ACCOUNTS,
    login,
    getSession,
    logout,
    requireRole,
    setActiveStudent,
  };
})();
