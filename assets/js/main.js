/**
 * Main Application Entry Point
 * Modular initialization on DOMContentLoaded
 */

import { loadComponents, highlightActiveNavLinks } from "./components.js";
import { initNavigation } from "./navigation.js";
import { initForms } from "./forms.js";
import { initScrollRevealAndCounters, observeReveals } from "./slider.js";
import { initBackToTop } from "./ui-feedback.js";
import { initSinglePageNav } from "./single-page-nav.js";

// Always start at top hero section on page refresh / reload
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function resetToTop() {
  if (window.location.hash) {
    history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  window.scrollTo(0, 0);
}

// Immediate scroll reset
resetToTop();

window.addEventListener("beforeunload", () => {
  window.scrollTo(0, 0);
});

window.addEventListener("pageshow", () => {
  window.scrollTo(0, 0);
});

document.addEventListener("DOMContentLoaded", async () => {
  resetToTop();

  // Load dynamic components first if present
  await loadComponents();

  // Initialize interactive features
  initNavigation();
  initForms();
  initScrollRevealAndCounters();
  initBackToTop();
  initSinglePageNav();
  highlightActiveNavLinks();
  
  // Re-check reveal items after dynamic components load
  observeReveals();
  
  // Final scroll reset after component layout resolves
  setTimeout(resetToTop, 50);
});

