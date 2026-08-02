import { showToast } from "./ui-feedback.js";

function encode(formData) {
  return new URLSearchParams(formData).toString();
}

function setStatus(statusEl, state, message) {
  if (!statusEl) return;
  statusEl.textContent = message;
  statusEl.dataset.state = state;
  statusEl.classList.add("is-visible");
}

function clearStatus(statusEl) {
  if (!statusEl) return;
  statusEl.textContent = "";
  statusEl.classList.remove("is-visible");
}

export function initForms() {
  const forms = document.querySelectorAll("form[data-ajax-form], form");

  forms.forEach((form) => {
    // Add real-time field validation on blur
    const inputs = form.querySelectorAll("input, textarea, select");
    inputs.forEach((input) => {
      input.addEventListener("blur", () => {
        const fieldGroup = input.closest(".form-field");
        if (!fieldGroup) return;

        if (input.hasAttribute("required") && !input.value.trim()) {
          fieldGroup.classList.add("is-invalid");
          let errMsg = fieldGroup.querySelector(".field-error-msg");
          if (!errMsg) {
            errMsg = document.createElement("span");
            errMsg.className = "field-error-msg";
            errMsg.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> This field is required`;
            fieldGroup.appendChild(errMsg);
          }
        } else {
          fieldGroup.classList.remove("is-invalid");
          const errMsg = fieldGroup.querySelector(".field-error-msg");
          if (errMsg) errMsg.remove();
        }
      });

      input.addEventListener("input", () => {
        const fieldGroup = input.closest(".form-field");
        if (fieldGroup && fieldGroup.classList.contains("is-invalid")) {
          if (input.value.trim()) {
            fieldGroup.classList.remove("is-invalid");
            const errMsg = fieldGroup.querySelector(".field-error-msg");
            if (errMsg) errMsg.remove();
          }
        }
      });
    });

    // Only handle form submit if it's an admissions/alumni form or has data-ajax-form
    if (form.getAttribute("method") !== "POST" && !form.hasAttribute("data-ajax-form")) {
      return;
    }

    const statusEl = form.querySelector(".form-status");
    const submitBtn = form.querySelector('[type="submit"]');

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      clearStatus(statusEl);

      const requiredFields = form.querySelectorAll("[required]");
      let hasError = false;

      requiredFields.forEach((field) => {
        const fieldGroup = field.closest(".form-field");
        if (!field.value.trim()) {
          hasError = true;
          if (fieldGroup) {
            fieldGroup.classList.add("is-invalid");
            let errMsg = fieldGroup.querySelector(".field-error-msg");
            if (!errMsg) {
              errMsg = document.createElement("span");
              errMsg.className = "field-error-msg";
              errMsg.innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg> This field is required`;
              fieldGroup.appendChild(errMsg);
            }
          }
        }
      });

      if (hasError) {
        showToast({
          type: "error",
          title: "Incomplete Form",
          message: "Please fill in all required fields marked with an asterisk (*)."
        });
        return;
      }

      const activeToast = showToast({
        type: "loading",
        title: "Submitting Request",
        message: "Sending your details securely to S.F.S Kodani office...",
        duration: 0
      });

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.originalText = submitBtn.textContent;
        submitBtn.textContent = "Sending…";
      }

      try {
        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encode(new FormData(form)),
        });

        activeToast.dismiss();

        if (!response.ok) {
          throw new Error(`Server returned ${response.status}`);
        }

        form.reset();
        setStatus(
          statusEl,
          "success",
          "Thank you — the school office will be in touch shortly."
        );

        showToast({
          type: "success",
          title: "Form Submitted!",
          message: "Thank you — the school office will reach out to you shortly.",
          duration: 5000
        });
      } catch (err) {
        activeToast.dismiss();
        setStatus(
          statusEl,
          "error",
          "Something went wrong sending this. Please try again, or call the school office directly."
        );

        showToast({
          type: "error",
          title: "Submission Error",
          message: "Could not send form. Please try again or contact the school directly.",
          duration: 6000
        });
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = submitBtn.dataset.originalText || "Submit";
        }
      }
    });
  });
}
