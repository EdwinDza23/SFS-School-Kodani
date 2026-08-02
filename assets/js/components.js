/**
 * Dynamic HTML Component Loader
 * Asynchronously loads components from /components/*.html into elements with data-component
 * and automatically sets aria-current="page" on navigation links.
 */

export async function loadComponents() {
  const componentElements = document.querySelectorAll("[data-component]");
  
  const loadPromises = Array.from(componentElements).map(async (element) => {
    const componentName = element.getAttribute("data-component");
    if (!componentName) return;

    // Resolve component path for both root pages and subfolder pages (like /portal/)
    let path = componentName;
    if (!path.startsWith("/") && !path.startsWith("http")) {
      const isSubfolder = window.location.pathname.includes("/portal/");
      path = isSubfolder ? `../components/${componentName}` : `/components/${componentName}`;
    }

    try {
      const response = await fetch(path);
      if (response.ok) {
        const html = await response.text();
        element.innerHTML = html;
      }
    } catch (error) {
      console.warn(`Could not fetch component "${componentName}":`, error);
    }
  });

  await Promise.allSettled(loadPromises);
  highlightActiveNavLinks();
}

/**
 * Highlights the current active link in primary navigation based on window.location.pathname
 */
export function highlightActiveNavLinks() {
  const rawPath = window.location.pathname;
  const currentPath = rawPath.endsWith("/")
    ? rawPath
    : rawPath.endsWith(".html")
      ? rawPath
      : `${rawPath}.html`;

  const navLinks = document.querySelectorAll(".primary-nav__list a, .portal-topbar a");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;

    if (
      href === currentPath ||
      (href !== "/index.html" && href !== "/" && currentPath.includes(href))
    ) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}
