# S.F.S School Kodani — Website

Public marketing site + Family Portal shell for S.F.S School Kodani (LKG–X, State Board, Kodani village, Honnavar taluk, Uttara Kannada).

Built as a **pure, production-ready static website** using exclusively **HTML5, Vanilla CSS, and Vanilla JavaScript**. No Node.js, Eleventy (11ty), Nunjucks, or npm dependencies required.

## Running Locally

Simply open `index.html` directly in your browser or use **VS Code Live Server**.

```bash
# Using VS Code Live Server extension
Right-click index.html -> "Open with Live Server"
```

## Folder Structure

```
.
├── index.html
├── about.html
├── academics.html
├── admissions.html
├── alumni.html
├── campus.html
├── contact.html
├── gallery.html
├── news.html
├── favicon.ico
│
├── portal/                    → Gated Family Portal static shell
│   ├── login.html
│   ├── dashboard.html
│   ├── circulars.html
│   ├── fees.html
│   ├── homework.html
│   ├── results.html
│   └── timetable.html
│
├── assets/
│   ├── css/
│   │   ├── variables.css      → Design tokens (colours, typography, spacing)
│   │   ├── style.css          → Main production stylesheet
│   │   ├── utilities.css      → Utility classes & base resets
│   │   ├── responsive.css     → Breakpoint overrides
│   │   └── animations.css     → Reveal & transition keyframes
│   │
│   ├── js/
│   │   ├── main.js            → Entry point & module orchestrator
│   │   ├── navigation.js      → Mobile nav drawer & header scroll shadow
│   │   ├── components.js      → Dynamic component loader & active nav highlighter
│   │   ├── forms.js           → AJAX form handling & validation
│   │   └── slider.js          → Animated stat counters & scroll reveal
│   │
│   ├── images/                → Photos & asset graphics
│   └── favicon/               → SVG favicon
│
└── components/                → Reusable UI components
    ├── header.html
    ├── footer.html
    ├── navbar.html
    └── announcement.html
```

## Features & Highlights

- **Zero Node / Build Dependencies**: Pure HTML/CSS/JS ready for static host deployment.
- **Dynamic Component Loader**: Reusable components (`header.html`, `footer.html`, etc.) fetched asynchronously with pure Vanilla JS fallback.
- **Form Handling**: Native AJAX form handling with validation and Netlify Forms integration.
- **Accessibility (WCAG AA)**: Semantic landmarks, keyboard focus rings, skip-to-content links, and `prefers-reduced-motion` support.
- **SEO & Performance**: Instant page loads with optimized typography, responsive layouts, and zero render-blocking framework overhead.
