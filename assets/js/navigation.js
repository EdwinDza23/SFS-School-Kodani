/**
 * Mobile Navigation Toggle, Backdrop Overlay, Swipe-Close & Header Scroll Behavior
 */

export function initNavigation() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".primary-nav__list");

  if (toggle && menu) {
    // Ensure Backdrop element exists in DOM
    let backdrop = document.querySelector(".nav-backdrop");
    if (!backdrop) {
      backdrop = document.createElement("div");
      backdrop.className = "nav-backdrop";
      document.body.appendChild(backdrop);
    }

    function openMenu() {
      menu.classList.add("is-open");
      backdrop.classList.add("is-active");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";

      const firstLink = menu.querySelector("a");
      if (firstLink) firstLink.focus();
    }

    function closeMenu() {
      menu.classList.remove("is-open");
      backdrop.classList.remove("is-active");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      document.body.style.touchAction = "";
    }

    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.contains("is-open");
      isOpen ? closeMenu() : openMenu();
    });

    // Close on backdrop click
    backdrop.addEventListener("click", closeMenu);

    // Close after clicking a menu item
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    // Touch swipe-to-close gesture support (swiping right closes drawer)
    let touchStartX = 0;
    let touchStartY = 0;

    menu.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    menu.addEventListener("touchend", (e) => {
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;
      const deltaX = touchEndX - touchStartX;
      const deltaY = Math.abs(touchEndY - touchStartY);

      // Horizontal swipe to the right (> 50px) with minimal vertical movement
      if (deltaX > 50 && deltaY < 80 && menu.classList.contains("is-open")) {
        closeMenu();
      }
    }, { passive: true });

    // Keyboard Navigation & Focus Trapping
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }

      if (e.key === "Tab" && menu.classList.contains("is-open")) {
        const focusable = menu.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled])'
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  // Header Scroll Shadow
  if (header) {
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          onScroll();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }
}
