/**
 * UI Feedback Utilities: Toast Notifications, Scroll Progress & Back-To-Top Button
 */

let toastContainer = null;

function ensureToastContainer() {
  if (toastContainer) return toastContainer;
  toastContainer = document.createElement("div");
  toastContainer.className = "toast-container";
  toastContainer.setAttribute("role", "region");
  toastContainer.setAttribute("aria-label", "Notifications");
  document.body.appendChild(toastContainer);
  return toastContainer;
}

/**
 * Trigger a rich interactive toast notification
 */
export function showToast({ title, message, type = "info", duration = 4000 }) {
  const container = ensureToastContainer();

  const toast = document.createElement("div");
  toast.className = `toast-card toast-card--${type}`;
  toast.setAttribute("role", type === "error" ? "alert" : "status");

  const iconSvg = {
    success: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    error: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
    loading: `<svg class="toast-spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>`
  }[type] || iconSvg.info;

  toast.innerHTML = `
    <div class="toast-icon">${iconSvg}</div>
    <div class="toast-body">
      ${title ? `<strong class="toast-title">${title}</strong>` : ""}
      <p class="toast-message">${message}</p>
    </div>
    <button class="toast-close" aria-label="Dismiss notification">&times;</button>
    ${duration > 0 ? `<div class="toast-progress" style="animation-duration: ${duration}ms"></div>` : ""}
  `;

  const closeBtn = toast.querySelector(".toast-close");
  const dismiss = () => {
    toast.classList.add("is-leaving");
    toast.addEventListener("animationend", () => {
      toast.remove();
    }, { once: true });
  };

  closeBtn.addEventListener("click", dismiss);

  container.appendChild(toast);

  if (duration > 0) {
    setTimeout(() => {
      if (document.body.contains(toast) && !toast.classList.contains("is-leaving")) {
        dismiss();
      }
    }, duration);
  }

  return { dismiss };
}

/**
 * Initialize Floating Back-to-Top Button with Scroll Progress Ring
 */
export function initBackToTop() {
  if (document.querySelector(".back-to-top")) return;

  const btn = document.createElement("button");
  btn.className = "back-to-top";
  btn.setAttribute("aria-label", "Back to top");
  btn.innerHTML = `
    <svg class="progress-ring" width="44" height="44" viewBox="0 0 44 44">
      <circle class="progress-ring__bg" cx="22" cy="22" r="18" />
      <circle class="progress-ring__fill" cx="22" cy="22" r="18" />
    </svg>
    <span class="back-to-top__icon">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <line x1="12" y1="19" x2="12" y2="5"/>
        <polyline points="5 12 12 5 19 12"/>
      </svg>
    </span>
  `;

  document.body.appendChild(btn);

  const fillCircle = btn.querySelector(".progress-ring__fill");
  const radius = fillCircle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;

  fillCircle.style.strokeDasharray = `${circumference} ${circumference}`;
  fillCircle.style.strokeDashoffset = `${circumference}`;

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    
    if (docHeight > 0) {
      const scrollPercent = Math.min(scrollTop / docHeight, 1);
      const offset = circumference - scrollPercent * circumference;
      fillCircle.style.strokeDashoffset = offset;
    }

    if (scrollTop > 300) {
      btn.classList.add("is-visible");
    } else {
      btn.classList.remove("is-visible");
    }
  };

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateProgress();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  updateProgress();
}
