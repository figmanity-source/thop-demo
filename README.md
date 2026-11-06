# BIOVITY / THOP — Next.js + Cursor starter

This is a **working Next.js project wrapper** for the two approved HTML concepts, not yet a full React component migration. The original HTML, CSS, and Three.js animations remain intact inside iframes, preventing accidental regressions.

## Run in Cursor (Windows)
1. Extract the ZIP and open the `biovity-nextjs-cursor-starter` folder in Cursor.
2. Open Cursor Terminal (Ctrl + `).
3. Run `npm install`.
4. Run `npm run dev`.
5. Open `http://localhost:3000`.

Routes:
- `/` — Dark V16 concept.
- `/alternating` — Alternating Dark/Off-white V18 concept.

Source prototypes:
- `public/prototypes/dark.html`
- `public/prototypes/alternating.html`

**Important:** The prototypes load Three.js from a CDN and Poppins from Google Fonts, so internet access is needed. No client API, booking flow, or production-ready accessibility audit is included. This starter does not pretend the HTML has already been converted to React components.

## Suggested next step in Cursor
Convert each section into a React component one at a time while matching the current visual design. Replace the iframe once the page is fully migrated. Use Three.js via `three` / React Three Fiber if desired; avoid mounting duplicate WebGL renderers. Preserve reduced-motion, mobile layout, medical copy, and the five-step sticky journey. The `.cursor/rules` file documents the design constraints.
