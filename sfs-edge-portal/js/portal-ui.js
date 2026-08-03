/**
 * Small shared UI behaviors used across all three dashboards.
 * Deliberately framework-free — matches the rest of this static prototype.
 */
(function () {
  function initials(name) {
    if (!name) return "?";
    return name
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  }

  function fillTopbarUser(session, roleLabel) {
    const nameEl = document.querySelector("[data-user-name]");
    const roleEl = document.querySelector("[data-user-role]");
    const avatarEl = document.querySelector("[data-user-avatar]");
    if (nameEl) nameEl.textContent = session.name;
    if (roleEl) roleEl.textContent = roleLabel;
    if (avatarEl) avatarEl.textContent = initials(session.name);
  }

  function showToast(message) {
    let toast = document.querySelector(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  // Any button with data-stub-action shows a friendly "not wired up yet"
  // toast instead of silently doing nothing.
  function wireStubActions() {
    document.querySelectorAll("[data-stub-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showToast(btn.dataset.stubAction || "This action isn't wired up yet.");
      });
    });
  }

  function wireLogoutButtons() {
    document.querySelectorAll("[data-logout]").forEach((btn) => {
      btn.addEventListener("click", () => window.PortalAuth.logout());
    });
  }

  window.PortalUI = { initials, fillTopbarUser, showToast, wireStubActions, wireLogoutButtons };
})();
