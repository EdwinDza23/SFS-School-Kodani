/**
 * Portal Login UI Controller
 * Extracted into external file for strict Content-Security-Policy (CSP) compliance on hosted platforms.
 */
document.addEventListener("DOMContentLoaded", () => {
  const identifierLabel = document.getElementById("family-identifier-label");
  const identifierInput = document.getElementById("family-identifier");
  const identifierHelp = document.getElementById("family-identifier-help");
  const statusBox = document.getElementById("login-status");
  const statusText = document.getElementById("login-status-text");

  // Caps Lock Detectors
  function attachCapsLockListener(inputId, warningId) {
    const input = document.getElementById(inputId);
    const warning = document.getElementById(warningId);
    if (!input || !warning) return;

    input.addEventListener("keydown", (e) => {
      if (e.getModifierState && e.getModifierState("CapsLock")) {
        warning.style.display = "flex";
      } else {
        warning.style.display = "none";
      }
    });
    input.addEventListener("blur", () => { warning.style.display = "none"; });
  }
  attachCapsLockListener("family-password", "family-caps-warning");
  attachCapsLockListener("staff-password", "staff-caps-warning");

  // Show/Hide Password Toggle
  function attachPasswordToggle(inputId, toggleBtnId) {
    const input = document.getElementById(inputId);
    const btn = document.getElementById(toggleBtnId);
    if (!input || !btn) return;

    btn.addEventListener("click", () => {
      const isPw = input.type === "password";
      input.type = isPw ? "text" : "password";
      btn.setAttribute("aria-label", isPw ? "Hide password" : "Show password");
      btn.querySelector(".material-symbols-rounded").textContent = isPw ? "visibility_off" : "visibility";
    });
  }
  attachPasswordToggle("family-password", "family-pw-toggle");
  attachPasswordToggle("staff-password", "staff-pw-toggle");

  // Dynamic Role Labels based on selected role
  function currentFamilyRole() {
    const checked = document.querySelector('input[name="family-role"]:checked');
    return checked ? checked.value : "parent";
  }

  function updateIdentifierSchema(roleKey) {
    if (!PortalAuth || !PortalAuth.ROLE_CONFIG) return;
    const cfg = PortalAuth.ROLE_CONFIG[roleKey] || PortalAuth.ROLE_CONFIG.parent;
    if (identifierLabel) identifierLabel.textContent = cfg.identifierLabel;
    if (identifierInput) identifierInput.placeholder = cfg.placeholder;
    if (identifierHelp) identifierHelp.textContent = cfg.helperText;
  }

  document.querySelectorAll('input[name="family-role"]').forEach((input) => {
    input.addEventListener("change", () => updateIdentifierSchema(currentFamilyRole()));
  });
  updateIdentifierSchema("parent");

  // Smart Identifier Auto-Resolver
  if (identifierInput) {
    identifierInput.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      const resolved = PortalAuth.resolveIdentifierRole(val);
      if (resolved && resolved.role && (resolved.role === "parent" || resolved.role === "student")) {
        const radio = document.getElementById("role-" + resolved.role);
        if (radio && !radio.checked) {
          radio.checked = true;
          updateIdentifierSchema(resolved.role);
        }
      }
    });
  }

  // Error Box Handlers
  function showError(message) {
    if (statusText) statusText.textContent = message;
    if (statusBox) statusBox.classList.add("is-visible");
  }
  function hideError() {
    if (statusBox) statusBox.classList.remove("is-visible");
  }

  // Attempt Login Procedure
  function attemptLogin(role, identifier, password, rememberDevice, submitBtnId, btnTextId) {
    hideError();
    const submitBtn = document.getElementById(submitBtnId);
    const btnText = document.getElementById(btnTextId);

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.setAttribute("aria-busy", "true");
    }
    if (btnText) {
      btnText.innerHTML = `<span class="btn-spinner"></span> Signing you in...`;
    }

    setTimeout(() => {
      const result = PortalAuth.login(role, identifier, password, rememberDevice);
      if (!result.ok) {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute("aria-busy");
        }
        if (btnText) {
          btnText.textContent = role === "admin" || role === "staff" ? "Log In as Staff" : "Log In";
        }
        showError(result.error);
        return;
      }

      // Success -> Redirect
      window.location.href = result.redirect;
    }, 400);
  }

  // Form Submissions
  const familyForm = document.getElementById("family-login-form");
  if (familyForm) {
    familyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const role = currentFamilyRole();
      const identifier = document.getElementById("family-identifier").value;
      const password = document.getElementById("family-password").value;
      const remember = document.getElementById("family-remember")?.checked || false;
      attemptLogin(role, identifier, password, remember, "family-submit-btn", "family-btn-text");
    });
  }

  const staffForm = document.getElementById("staff-login-form");
  if (staffForm) {
    staffForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const identifier = document.getElementById("staff-identifier").value;
      const password = document.getElementById("staff-password").value;
      const remember = document.getElementById("staff-remember")?.checked || false;
      attemptLogin("admin", identifier, password, remember, "staff-submit-btn", "staff-btn-text");
    });
  }

  // Staff Drawer Toggle
  const staffToggleBtn = document.getElementById("staff-toggle-btn");
  const staffPanel = document.getElementById("staff-panel");
  if (staffToggleBtn && staffPanel) {
    staffToggleBtn.addEventListener("click", () => {
      const isOpen = staffPanel.classList.toggle("is-open");
      staffToggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Demo Fill Buttons
  document.querySelectorAll("[data-fill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const role = btn.dataset.fill;
      const account = PortalAuth.EXAMPLE_ACCOUNTS[role];
      if (!account) return;

      if (role === "admin") {
        if (staffPanel) staffPanel.classList.add("is-open");
        const idInput = document.getElementById("staff-identifier");
        const pwInput = document.getElementById("staff-password");
        if (idInput) idInput.value = account.identifier;
        if (pwInput) pwInput.value = account.password;
      } else {
        const radio = document.getElementById(role === "parent" ? "role-parent" : "role-student");
        if (radio) radio.checked = true;
        updateIdentifierSchema(role);
        const idInput = document.getElementById("family-identifier");
        const pwInput = document.getElementById("family-password");
        if (idInput) idInput.value = account.identifier;
        if (pwInput) pwInput.value = account.password;
      }
    });
  });

  // FORGOT PASSWORD MODAL LOGIC
  const forgotModal = document.getElementById("forgot-modal");
  function openForgotModal() {
    if (forgotModal) forgotModal.classList.add("is-open");
    const step1 = document.getElementById("forgot-step-1");
    const step2 = document.getElementById("forgot-step-2");
    if (step1) step1.style.display = "block";
    if (step2) step2.style.display = "none";
  }
  function closeForgotModal() {
    if (forgotModal) forgotModal.classList.remove("is-open");
  }

  const familyForgotBtn = document.getElementById("family-forgot-btn");
  const staffForgotBtn = document.getElementById("staff-forgot-btn");
  const forgotCloseBtn = document.getElementById("forgot-close-btn");
  if (familyForgotBtn) familyForgotBtn.addEventListener("click", openForgotModal);
  if (staffForgotBtn) staffForgotBtn.addEventListener("click", openForgotModal);
  if (forgotCloseBtn) forgotCloseBtn.addEventListener("click", closeForgotModal);

  let otpTimerInterval = null;
  const forgotReqBtn = document.getElementById("forgot-request-btn");
  if (forgotReqBtn) {
    forgotReqBtn.addEventListener("click", () => {
      const idVal = (document.getElementById("forgot-identifier")?.value || "").trim();
      if (!idVal) return;

      const res = PortalAuth.requestPasswordReset("parent", idVal);
      if (!res.ok) {
        alert(res.error);
        return;
      }

      document.getElementById("forgot-step-1").style.display = "none";
      document.getElementById("forgot-step-2").style.display = "block";
      const destText = document.getElementById("otp-dest-text");
      if (destText) destText.textContent = res.destination;

      let countdown = 30;
      const timerText = document.getElementById("otp-timer-text");
      if (timerText) timerText.textContent = `Resend OTP in ${countdown}s`;
      clearInterval(otpTimerInterval);
      otpTimerInterval = setInterval(() => {
        countdown--;
        if (countdown <= 0) {
          clearInterval(otpTimerInterval);
          if (timerText) timerText.innerHTML = `<button type="button" class="auth-link" onclick="document.getElementById('forgot-request-btn').click();">Resend OTP Code</button>`;
        } else {
          if (timerText) timerText.textContent = `Resend OTP in ${countdown}s`;
        }
      }, 1000);
    });
  }

  const forgotResetBtn = document.getElementById("forgot-reset-btn");
  if (forgotResetBtn) {
    forgotResetBtn.addEventListener("click", () => {
      const idVal = (document.getElementById("forgot-identifier")?.value || "").trim();
      const otp = (document.getElementById("otp-input")?.value || "").trim();
      const newPw = document.getElementById("new-pw-input")?.value || "";

      const res = PortalAuth.verifyOtpAndReset(idVal, otp, newPw);
      if (!res.ok) {
        alert(res.error);
        return;
      }

      alert("Password reset successfully! You can now log in with your new password.");
      closeForgotModal();
    });
  }

  // PARENT REGISTRATION MODAL LOGIC
  const registerModal = document.getElementById("register-modal");
  const createAccBtn = document.getElementById("create-account-btn");
  const regCloseBtn = document.getElementById("register-close-btn");

  if (createAccBtn && registerModal) {
    createAccBtn.addEventListener("click", () => registerModal.classList.add("is-open"));
  }
  if (regCloseBtn && registerModal) {
    regCloseBtn.addEventListener("click", () => registerModal.classList.remove("is-open"));
  }

  const regForm = document.getElementById("register-form");
  if (regForm) {
    regForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("reg-name")?.value || "";
      const mobile = document.getElementById("reg-mobile")?.value || "";
      const email = document.getElementById("reg-email")?.value || "";
      const pw = document.getElementById("reg-password")?.value || "";

      const res = PortalAuth.registerParent(name, mobile, email, pw);
      if (!res.ok) {
        alert(res.error);
        return;
      }

      alert("Parent account created successfully! Please log in.");
      if (registerModal) registerModal.classList.remove("is-open");
      const parentRadio = document.getElementById("role-parent");
      if (parentRadio) parentRadio.checked = true;
      updateIdentifierSchema("parent");
      const idInput = document.getElementById("family-identifier");
      const pwInput = document.getElementById("family-password");
      if (idInput) idInput.value = mobile;
      if (pwInput) pwInput.value = pw;
    });
  }

  // Close modals on Escape key
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeForgotModal();
      if (registerModal) registerModal.classList.remove("is-open");
    }
  });
});
