/**
 * Slider, Stat Counters, and Scroll Reveal Animations
 */

function getPrefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function initScrollRevealAndCounters() {
  const prefersReducedMotion = getPrefersReducedMotion();
  initScrollReveal(prefersReducedMotion);
  initStatCounters(prefersReducedMotion);

  if (window.matchMedia) {
    window
      .matchMedia("(prefers-reduced-motion: reduce)")
      .addEventListener("change", (e) => {
        const items = document.querySelectorAll("[data-reveal]:not(.is-visible)");
        if (e.matches) {
          items.forEach((el) => el.classList.add("is-visible"));
        }
      });
  }
}

export function observeReveals() {
  const prefersReducedMotion = getPrefersReducedMotion();
  initScrollReveal(prefersReducedMotion);
}

function initScrollReveal(prefersReducedMotion) {
  const revealItems = document.querySelectorAll("[data-reveal]:not(.is-visible)");
  if (!revealItems.length) return;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const delay = el.dataset.delay;
          if (delay && !isNaN(delay)) {
            el.style.transitionDelay = `${delay}ms`;
          }
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((el) => observer.observe(el));
}

function initStatCounters(prefersReducedMotion) {
  const counters = document.querySelectorAll("[data-count-to]");
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseInt(el.dataset.countTo, 10) || 0;
    const suffix = el.dataset.countSuffix || "";

    if (prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      // Framer quartic ease-out curve
      const eased = 1 - Math.pow(1 - progress, 4);
      el.textContent = `${Math.round(eased * target)}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animate);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}
