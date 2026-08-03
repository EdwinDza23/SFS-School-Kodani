# Portal package — how this fits into `sfs-Edge`

This is a **standalone, additive package** — built without visibility into your actual `sfs-Edge` codebase (only had the file-tree screenshot), so nothing here overwrites `index.html`, `server.js`/`server.mjs`, or whatever's currently in your `portal/`/`components/` folders.

## How to merge it in

1. Copy these folders into your `sfs-Edge` root, merging (not replacing) if `assets/`, `js/`, or `portal/` already have content:
   ```
   portal/login.html
   portal/admin/index.html
   portal/parent/index.html
   portal/student/index.html
   assets/css/portal.css
   assets/css/login.css
   js/portal-data.js
   js/portal-auth.js
   js/portal-ui.js
   ```
2. Everything links with **absolute root paths** (`/assets/css/portal.css`, `/js/portal-auth.js`, etc.) — same convention your `index.html` almost certainly already uses. If `server.js`/`server.mjs` serves static files from a subfolder instead of the repo root, those paths will need a prefix adjustment.
3. If a real `components/` include pattern already exists in your codebase, the topbar/sidebar markup in each dashboard page can be pulled out into it later — I kept it inline per page for now since I couldn't see how your existing include mechanism works, and inline markup won't break if these pages are opened directly rather than through your server.

## Demo credentials (shown on the login page itself too)

| Role | ID | Password |
|---|---|---|
| Parent | `9876543210` | `Parent@123` |
| Student | `SFS24015` | `Student@123` |
| Admin | `ADM001` | `Admin@123` |

There's a "Fill" button next to each on the login page for fast testing.

## What's real vs. stubbed in this pass

**Working:**
- Full login gateway (Pattern B — Family & Student primary, Staff tucked behind a secondary link)
- Role-based session routing + route guards (visiting `/portal/admin/index.html` without an admin session bounces you to login)
- Parent → child switcher (toggles between two mock children, re-renders attendance/fees/homework per child)
- Logout, clears session, returns to login

**Stubbed on purpose (Phase 1 was the Admin *slice*, not the full suite):**
- Sidebar links other than "Overview," and the four Admin quick-action buttons, show a toast saying what's coming next rather than pretending to work
- No real backend — `portal-auth.js` and `portal-data.js` are the entire "database" right now; swapping in a real API later only touches those two files, every dashboard page reads through them

## Not yet wired in

- Real logo (still the placeholder "SFS" text mark — swap `logo.png` in once ready)
- Fee payment gateway
- Real attendance-marking / homework-publishing flows for Admin

## Palette note

Colours live entirely in `assets/css/portal.css`'s `:root` block. When the real brand palette is finalised from your logo, that's a one-file edit — nothing else references a raw hex value.
