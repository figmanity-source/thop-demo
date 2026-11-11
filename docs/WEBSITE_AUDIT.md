# BIOVITY / THOP website audit

Date: 11 November 2026  
Auditor pass: Phase 1 only. No application code was changed.  
Source of truth read: `BIOVITY_Website_Master_Document_v3.4.pdf` (Version 3.4, 3 November 2026, owner Dr Praj Shendge).  
That PDF is **not** in the repository. It was read from `/Users/apple/Downloads/BIOVITY_Website_Master_Document_v3.4.pdf`.  
No other client brief, content file, or API specification is in the repo. `README.md` is stale: it still describes iframe prototypes.

Status key: **Complete** · **Partial** · **Missing** · **Needs Approval**

---

## 1. What exists today

Router: **Next.js App Router** (`app/`). There is no Pages Router and no `app/api` route.

| Route | What it renders |
| --- | --- |
| `/` | Dark homepage. One long page. `app/page.tsx` → `HomePage variant="dark"`. |
| `/alternating` | Same page with graphite / off-white section colours. Not a documented URL. |

Shared UI lives in `components/thop/`:

- `Header.tsx`, `Footer.tsx`, `PageLoader.tsx`, `sections.tsx`, `HomePage.tsx`
- `useThopScenes.ts` (Three.js), `useScrollReveal.ts` (scroll type)
- `VariantSwitcher.tsx` (Dark / Alternating links)
- `types.ts` (the five journey blurbs)

There is no CMS, no content module beyond those components, no form API, no enquiry modal, no WhatsApp button, no sitemap, no ESLint config, and no automated tests.

Scripts in `package.json`: `dev`, `build`, `start` only.

The homepage is a cinematic prototype (hero sculpture, sticky five-stage scroll, section 3D, Lenis). It is **not** the four-page Part 1 site specified in the master document.

---

## 2. Conflicts that need a decision before any of that work starts

These are real disagreements. Do not implement the contested item until you confirm which source wins.

| Topic | Master document | This build, or this task brief | Recommendation |
| --- | --- | --- | --- |
| Pathway URLs | p. 11: `/pathways/performance`, `/pathways/metabolic`, `/pathways/joints`, `/pathways/executive` | Task brief: `/pathways/high-performance`, `/pathways/metabolic-health`, `/pathways/joints-recovery`, `/pathways/busy-executive` | Use the document slugs. No live URLs exist yet, so nothing valid would be broken. |
| About Us timing | pp. 3, 34, 36–37: About Us is **Part 2**, after the four Part 1 pages | Task brief: build `/about` now, and treat that as a proposed scope change | Approved About copy **does** exist (AB-01, AB-02, pp. 36–37). Building it now is a scope change, not missing copy. Confirm before creating the route. |
| About page outline | pp. 36–37: “We help you understand your body, and act early.” plus a six-value grid, then links to `/founder` and `/team` | Task brief suggests Philosophy, Scientific Approach, Clinical Oversight, Mumbai Centre, and a journey CTA | If About is approved early, use AB-01 and AB-02 only. Do not invent a founder story, credentials, or oversight claims on this page. Founder is `/founder`. Ethics is `/ethics-committee`. |
| Homepage vs film | pp. 14 and 29–30: a 10–20 second five-step film is the hero, with approved headline and captions | Current hero is a WebGL chrome sculpture and the lines “THOP.” / “Your biology. Your greatest asset.” Workspace rule: keep that sculpture in the hero. | Do not replace the working hero until you choose: keep the prototype motion, or switch to the Chapter 4 film and H-01 copy. |
| “Light theme” | pp. 6–7: three surfaces inside each page — Night (graphite), Gallery (paper), Mist — not two websites | Two full-page variants: `/` all dark, `/alternating` ivory/graphite bands, switched by a floating control | Confirm whether `/alternating` stays a design preview or the in-page Night/Gallery/Mist system replaces it. |
| Science in the nav | p. 11: Science goes to `/science` | Header “SCIENCE” jumps to `#science`, and that id is the **CELLUTION** block | Fix the id when routes are built. Do not leave CELLUTION at `#science`. |
| Member login | pp. 42–43: Part 3. A sign-in icon. Not a public content link. | Header “MEMBER LOGIN” points at `#contact` | Remove or relabel. It currently implies a login that does not exist. |

---

## 3. Part 1 checklist

### 3.1 Information architecture

| Requirement | Document | Current implementation | Status | Recommended correction | Priority |
| --- | --- | --- | --- | --- | --- |
| Four Part 1 pages: Home/THOP, Pathways, Science, Your Journey & Centre | pp. 3, 11 | Only `/` and `/alternating`, both the same homepage | Missing | Add the four routes after the conflicts above are confirmed. Keep `/` as Home/THOP. | P0 |
| `/thop` redirects to `/` | p. 11 | No redirect | Missing | Add a redirect when Home is the canonical THOP page. | P1 |
| Six pathway pages | p. 11 | None | Missing | Use document slugs, not the longer slugs in the task brief, unless you decide otherwise. | P0 |
| Header: wordmark, THOP, Pathways, Science, Your Journey, persistent BEGIN YOUR JOURNEY | pp. 11–12, G-01 | Wordmark is live text “BIOVITY”, not an SVG. Links are in-page anchors. Button goes to `#contact`, not a form. Header is `position: absolute` and scrolls away. | Partial | Sticky frosted header. Real routes. Button opens the enquiry modal. Wordmark SVG is still owed by BIOVITY (p. 33, item 1). | P0 |
| THOP nav: five rings to `#discover`, `#bioblueprint`, `#dox`, `#cellution`, `#continuum` | p. 11 | One “THOP” link to `#journey`. Step anchors are `#scrollJourney`, `#blueprint`, `#dox`, `#science`, `#continuum`. There is no `#discover`. | Partial | Keep the five-step journey on the homepage. Rename anchors to the document ids without breaking the sticky scroller. | P0 |
| Pathways menu of six journeys | p. 11 | Not in the header | Missing | Dropdown or accordion once the pages exist. | P0 |
| Your Journey menu: seven steps, Centre, Self-Check, book | p. 11 | “YOUR JOURNEY” links to `#centre` | Missing | Build the menu against `/your-journey` and `/centre`. | P0 |
| Mobile: hamburger, accordions, button stays in the bar, WhatsApp bottom-right | p. 11 | Hamburger opens a stacked list under 900px. No accordions. No WhatsApp. Explore link is a separate “EXPLORE ↓” control. | Partial | Keep the working menu. Add accordions when dropdowns exist. Do not add WhatsApp until BIOVITY supplies the number (p. 12, p. 33 item 13). | P1 |
| Active nav state | Task brief; not specified as a visual in G-01 | Current page is not marked, because there is only one page per variant. In-page links have no current section. | Missing | `aria-current` on the active route, and a current step only if it can be done without confusing the five-step scroller. | P1 |
| Footer columns, Mumbai line, legal links, medical disclaimer | pp. 12–13, G-04, G-05 | Three lines: wordmark, step names, “Concept preview… require final approval.” No address, phone, hours, or the required disclaimer. | Missing | Do not invent address, phone, email, hours, or entity name. Those are open items (p. 33). The general disclaimer on p. 12 can be used. Legal **pages** are Part 2; Part 1 only links them once the lawyer supplies text. | P0 |
| Closing band on every page | p. 13, G-05 | Homepage ends with “Begin your longevity journey.” Different headline and no WhatsApp. | Partial | Use G-05 copy when the shared footer band is built. Button opens the modal. | P1 |
| WhatsApp concierge | p. 12, G-02 | Not present | Missing | Blocked. Number not in the document or the repo. Track as a conversion only after the number exists. | P0, blocked |
| Enquiry pop-up from every booking button | pp. 11–12, G-03 | `BOOK A CONSULTATION` sets a paragraph: “Demo preview: connect this button to the approved BIOVITY enquiry form.” Other “BEGIN YOUR JOURNEY” links scroll to `#contact`. | Missing | See section 4. Do not call this a working lead form. | P0 |
| One H1, unique title and description, sitemap, Open Graph, MedicalClinic / LocalBusiness / FAQ / breadcrumb schema | p. 32 | `/` title “BIOVITY — THOP”. `/alternating` has its own title. Homepage H1 is “THOP.” No sitemap, OG image, or schema. | Partial | Metadata per real route. Do not invent a Mumbai street address for LocalBusiness. | P1 |
| Cookie banner and the analytics events on p. 32 | p. 32 | None | Missing | Do not add a banner that claims a lawyer-approved cookie policy. Policy text is Part 2 (p. 41). | P2 |
| CMS so Part 1 copy, FAQs, team cards, and pathways are editable | p. 32 | Copy is hardcoded in components | Missing | Not required to make the pages correct. Record it as unmet. | P2 |
| Lighthouse 90+ mobile | p. 32 | Not measured in this audit | Missing | Do not report a score. Measure after the film/3D decision, because nine WebGL canvases will dominate the result. | P1 |
| WCAG 2.1 AA | pp. 6, 32 | Reduced motion, some labels, keyboard menu close, Lenis honours reduced motion. No measured contrast audit. Several labels are `#aaa` on `#111`. Twin sample numbers have no text alternative beyond the visible words. Progress marks are empty `<i>` elements. | Partial | Contrast pass on Paper, Graphite, and the metallic cards. Do not claim AA. | P1 |
| Responsive test matrix in the task brief (320 through 1920, including iPad portrait and landscape) | Task brief; document p. 32 asks 360, 768, 1280, 1440 | During the earlier build, desktop and a 390px-wide layout were checked. The full matrix was not run for this audit. | Partial | Re-test when new pages and the modal exist. Current homepage did not show horizontal overflow at 390px. | P1 |
| Poppins for the whole site; Bold 700 only for the THOP lockup; wordmark is SVG, Dune Rise is never a webfont | pp. 5, 32 | `next/font` loads Poppins 300, 400, 500, 600. THOP headline is Light, not Bold. Wordmark is HTML text. | Partial | Add weight 700 for the THOP lockup only. Do not load Dune Rise. Wordmark SVG is still a BIOVITY deliverable. | P1 |
| Colour tokens Graphite `#161514`, Paper `#F2F1EE`, Halo `#F3DCC0`; colour only on Twin flags | pp. 6–7 | Page is near-black `#111` / ivory `#f2f1ee`. No Halo light line. No green/red flags. Chrome sculptures are the accent. | Partial | Do not repaint the working prototype until the theme decision in section 2. Token gap is real. | P1 |
| No scroll snapping | Workspace rule; document motion is slow reveals, not snap | Lenis smooth wheel and anchor scroll. No snap. Sticky journey still uses real scroll position. | Complete | Keep it. | — |
| Hero sculpture stays in the hero | Workspace rule, and the current code | `#scene` is `position: absolute` inside `#top`. It does not travel. | Complete | Do not reintroduce the older fixed/travelling canvas. | — |

### 3.2 Home / THOP copy

The page has a visual section for every THOP step. The words are shortened prototype lines, not the label rows in Chapter 3. None of the home sections below are **Complete**.

| Requirement | Document | Current implementation | Status | Recommended correction | Priority |
| --- | --- | --- | --- | --- | --- |
| Eyebrow: BIOVITY · BIOLOGICAL LONGEVITY CENTRE · MUMBAI | p. 14, H-01 | “BIOVITY / THE HUMAN OPTIMISATION PROTOCOL”. Rail says “01 / BIOLOGICAL LONGEVITY”. | Partial | Use the document eyebrow if the hero is rewritten. Descriptor “BIOLOGICAL LONGEVITY CENTRE” is required everywhere (p. 3) and is already under the wordmark. | P0, needs the hero decision |
| Headline: “Your biology is your greatest asset. Understand it. Invest in it.” | p. 14, H-01 | H1 “THOP.” H2 “Your biology. Your greatest asset.” | Partial | Do not silently replace this. It is the live design. Confirm before changing it. | Needs Approval |
| Body: five-step journey in three sentences | p. 14, H-01 | Not on the hero. A shorter line sits in the journey intro: “We start by understanding your body…” | Partial | If hero copy is approved, use the H-01 body. Do not add lifespan claims that are not in the document. | Needs Approval |
| Film captions 01–05 | pp. 14, 29 | Scroll stage titles are DISCOVER, BIOBLUEPRINT, DOX, CELLUTION, CONTINUUM, with different sentences (see `types.ts`). | Partial | Stage sentences are safe and cautious, but they are not the approved captions. | P0, needs the hero decision |
| Buttons: BEGIN YOUR JOURNEY (modal) and SEE THE FIVE STEPS | p. 14 | “EXPLORE THE JOURNEY” scrolls to `#journey`. Header button scrolls to `#contact`. | Partial | Point booking actions at the modal. Keep a scroll-to-steps control. | P0 |
| H-02 healthspan gap | p. 14 | Not on the page | Missing | Add only with the written copy. Do not add a WHO figure; the document says no figure without a source, and none was supplied. | P1 |
| H-03 Why BIOVITY | p. 15 | Not on the page | Missing | Use the document headline and body. | P1 |
| H-04 five-step summary | p. 15 | Journey intro plus the sticky scroller. Different headlines. | Partial | The scroller can stay. Align the five one-line descriptions with H-04. | P0 |
| H-05 DISCOVER | p. 15 | Scroller only: “Your journey begins with a conversation. We listen to your health history, goals and questions.” | Partial | Document adds the private room, existing reports, and three “you leave with” points. Current line is acceptable but incomplete. No invented clinical detail. | P0 |
| H-06 BIOBLUEPRINT three tests | pp. 15–16 | Section “Understand your biology.” Cards labelled CELL SCORE, BLOOD TESTS, NUTRIDNA. No descriptions. | Partial | Add the approved descriptions: ~15 second fingertip carotenoid scan, no blood and no needles; one blood draw for longevity and stem-cell markers; NutriDNA cheek swab. Do **not** name Prysm iO, Spectral Rai, or Strand until written permission (p. 16 team note, p. 31 rule 6). The 700,000-measurement line is in the document but is tied to Spectral Rai; hold it until that permission exists. | P0 |
| H-07 Biological Twin, dashboard, Reveal | p. 16 | “A clearer picture of you.” Sample figures 34.2, 87, and 0.9, labelled “ILLUSTRATIVE SAMPLE DATA ONLY”. Gyroscope, not a body figure. No flags, no tap cards. | Partial | Keep the sample-data label. Do not present 34.2 / 87 / 0.9 as a real patient. Document wants green/red flags with a tick or exclamation **and** words, because colour alone fails AA (p. 16, p. 32). Full dashboard is Part 3; do not imply patients can log in. | P0 |
| H-08 DOX | pp. 16–17 | “Prepare your body. With a plan made for you.” Nutrition and “ANF liver support”. No seed metaphor, no disclaimer. | Partial | Use the document’s two parts and the visible disclaimer: DOX is not a replacement for medical detox, poisoning treatment, or treatment of a medical condition. Do not claim ANF removes toxins or changes markers by a set amount (p. 31 rule 3). “What is ANF?” is blocked until BIOVITY writes it (p. 33 item 5). | P0 |
| H-09 / H-10 CELLUTION | pp. 17–18 | “Your biology. Your cells.” Specialist-assessed programme using autologous blood-derived growth factors and bone marrow concentrate, when clinically appropriate. Suitability line: no guaranteed outcome. | Partial | The caution is correct. The approved process (SW PRP, BMAC, five visit steps, joints / diabetes / fertility, local anaesthetic, centrifuge only, no expansion) is not on the page. Add it from pp. 17–18. Do not add prices, testimonials, success rates, or before-and-after images. Several protocol details are still marked “confirm” (collection site, who administers, whether PRP and BMAC are always together). Do not fill those gaps. | P0 |
| H-11 CONTINUUM | p. 18 | “Care doesn't end after one visit.” Tags: re-testing, twin updates, lifestyle reviews, ongoing support. | Partial | Document describes a year of private membership and a longer list, plus the THOP box. Membership levels are not agreed (p. 33 item 10). Do not invent prices or inclusions. | P1 |
| H-12 change over time | p. 18 | Not a separate section. Twin numbers are a single snapshot. | Missing | If shown, label it sample data and keep the sentence “We never promise outcomes.” | P1 |
| H-13 founder | pp. 18–19 | Not on the homepage | Missing | Short homepage text is approved. Credentials strip, degrees, and institutions are **not** in the document. Do not invent them. Full story is Part 2 `/founder`. | P1 |
| H-14 team | p. 19 | Not on the page | Missing | Blocked. No verified names, photos, qualifications, or registration numbers were supplied (p. 33 item 6). | P1, blocked |
| H-15 Centre teaser | p. 19 | “The BIOVITY Centre, Mumbai.” “A considered space for private consultations, diagnostics and ongoing care.” Link goes to `#contact`, not `/your-journey#centre`. | Partial | Use “A calm space in Mumbai, designed for clarity.” and the quiet / private / discreet line. Link to the Centre route. | P1 |
| H-16 FAQ | pp. 19–20 | Not on the page | Missing | Four answers are written. “How long until I see my results?” is still “[To be confirmed]”. Do not invent that answer. Add FAQ schema only after BIOVITY confirms the answers (p. 20). | P1 |

### 3.3 Pathways, Science, Your Journey, Centre

| Requirement | Document | Current implementation | Status | Recommended correction | Priority |
| --- | --- | --- | --- | --- | --- |
| Pathways index | p. 20, PW-01 | None | Missing | Headline “Different goals. Different journeys.” Six first-person cards. Self-Check button. | P0 |
| Longevity | pp. 20–21 | None | Missing | Use PW-02 as written. | P0 |
| High performance | p. 21, `/pathways/performance` | None | Missing | Use PW-03. Slug needs the decision in section 2. | P0 |
| Metabolic health and diabetes | p. 21 | None | Missing | Use PW-04, including the “alongside your care, never instead of it” line. | P0 |
| Fertility, including Her Biology | p. 22 | None | Missing | Use PW-05. Document says a gynaecologist and fertility specialist must review it before launch (p. 22, p. 33 item 15). Mark the page Needs Approval even after the copy is placed. | P0 |
| Joints and recovery | p. 22 | None | Missing | Use PW-06. Button interest is CELLUTION, not a generic THOP tag. | P0 |
| Busy executive | p. 23 | None | Missing | Use PW-07. Do not promise early/late slots or home collection; the document says to confirm that first. | P0 |
| Self-Check, 12 questions, not a diagnosis | p. 27, J-04 | None | Missing | Question list is only a topic outline (sleep, energy, joints, fertility, and so on), not 12 approved questions. Build the shell only after BIOVITY writes the questions. | P1, blocked |
| Science page | pp. 24–25 | The word SCIENCE in the nav opens CELLUTION. No `/science` page. | Missing | Build SC-01 through SC-06 from the document. Hallmarks must cite López-Otín et al., Cell, 2023. Which test links to each hallmark is unconfirmed (p. 33 item 9); do not invent the links. | P0 |
| Your Journey seven steps | p. 26, J-02 | Not a page. Homepage has five THOP steps, not these seven. | Missing | Separate page. Do not collapse it into the homepage scroller. | P0 |
| Embedded enquiry at the end of Your Journey | p. 28, J-11 | None | Missing | Same fields as the modal. Same integration boundary. | P0 |
| Centre page / `#centre` | pp. 27–28 | Homepage teaser and a 3D sculpture labelled “CENTRE CONCEPT VISUAL”. No address, hours, map, or room-by-room tour. | Partial | Address, hours, parking, and entry are blank in the document. Photography is not in the repo. Do not invent them. `/centre` can be the Centre anchor on `/your-journey` or its own route; the document allows a direct `/centre` link. | P1, blocked on address |
| Video consult and travel support | p. 28, J-09 | None | Missing | Copy exists, but the team note says confirm before launch. | Needs Approval |
| Privacy line: results never sent by WhatsApp or email | p. 28, J-08 | Not stated | Missing | Use this sentence wherever WhatsApp is added. | P0 |

---

## 4. Enquiry form

Document: pp. 12 and 28, component G-03. There is no backend, CRM, or env example in the repo. A successful submission must not be shown until a real endpoint accepts the lead.

| Requirement | Document | Current implementation | Status | Recommended correction | Priority |
| --- | --- | --- | --- | --- | --- |
| Opens from every booking CTA | pp. 11–14, 16–18, 20–23, 26, 28 | Links scroll, or one button shows a demo sentence | Missing | One modal. Homepage, pathway, science, journey, centre, and about CTAs all use it. | P0 |
| Headline and body | p. 12 | Not present | Missing | “Let’s start with a conversation.” Body mentions “usually within one working day”, which the document says to confirm. Use it only as written, or get a new response-time line. | Needs Approval on the one-day claim |
| Full name, mobile with country code, email | p. 12 | Not present | Missing | Required. Inline errors. Keep values after a failed check. | P0 |
| Interest: THOP, BIOBLUEPRINT, DOX, CELLUTION, CONTINUUM, Not sure yet | p. 12 | Not present | Missing | Preselect from the button’s section. Joints pathway preselects CELLUTION (p. 22). | P0 |
| City | p. 12 | Not present | Missing | Document does not say required. Keep it optional unless you decide otherwise. | P1 |
| Preferred contact: WhatsApp, Call, Email | p. 12 | Not present | Missing | Match those three labels. | P0 |
| Optional message | p. 12 | Not present | Missing | Do not ask for symptoms, history, or reports. p. 12: “No detailed medical history on this form.” | P0 |
| Consent checkbox, unticked | pp. 12, 31 rule 9 | Not present | Missing | “I agree to be contacted and to BIOVITY’s privacy policy.” The policy page is Part 2 and the lawyer has not supplied it (p. 33 item 14, p. 41). The checkbox cannot honestly point at a policy that does not exist. | Needs Approval |
| Short privacy notice under the form | p. 12 | Not present | Missing | Blocked on the lawyer’s notice. Do not draft a fake DPDP policy. | Needs Approval |
| UTM capture | p. 12 | Not present | Missing | Read `utm_*` from the URL when the modal opens. Store with the lead. Do not render them on the page. | P1 |
| Close on X, Escape, backdrop; focus trap; restore focus | Task brief; not spelled out in G-03, required for AA | No modal | Missing | Build these with the modal. | P0 |
| Loading, success, error; no double submit | p. 12 success line | Demo text appears instantly and can be repeated | Missing | Success copy: “Thank you. Our patient coordinator will be in touch soon.” Show it only after the endpoint returns success. | P0 |
| Endpoint / CRM | p. 12 team note | No route, no inbox, no credentials | Missing | Add a server action or `app/api/enquiry` that refuses to pretend success until `ENQUIRY_ENDPOINT` (or equivalent) is set. Spam control (honeypot or equivalent) before go-live. | P0 |

---

## 5. About Us and the rest of Parts 2 and 3

About copy is approved and sitting in Part 2. It is not “unavailable”. Building `/about` during Part 1 is the scope change to confirm.

| Requirement | Document | Current implementation | Status | Recommended correction | Priority |
| --- | --- | --- | --- | --- | --- |
| `/about` AB-01 and AB-02 | pp. 36–37 | No route | Missing | If you pull it forward: headline “We help you understand your body, and act early.”, the why-we-exist paragraph, six values, closing line, links to founder and team. Centre photography is not in the repo, so the hero visual cannot be the real wall yet. | P2, or earlier only if you confirm the scope change |
| `/founder` | p. 37 | No route | Missing | Story paragraphs are approved. Credentials, institutions, and the interview film are not. Do not invent them. | P2 |
| `/team` | p. 38 | No route | Missing | Blocked on verified people and registration numbers. | P2, blocked |
| `/ethics-committee` | p. 39 | No route | Missing | Body copy is approved. Registration number and email are blank. Do not invent a committee roster. | P2, blocked |
| `/journal` | p. 40 | No route | Missing | Structure is specified. No articles were supplied. Do not generate medical articles. | P2, blocked |
| Legal pages | p. 41 | No routes. Footer does not link them. | Missing | Lawyer must write them. Part 1 may link them only after that. | P2, blocked |
| CELLUTION 20–30s film | pp. 34–35 | Not present. Homepage uses a 3D cell cluster. | Missing | Do not storyboard clinical steps that are still unconfirmed. | P2 |
| Member login icon and sign-in screen | pp. 42–43 | “MEMBER LOGIN” is a false link to `#contact` | Missing | Part 3. The public site only gets the icon and screen; portals are a separate tech build. Remove the misleading nav label in Part 1. | P3 for the real login; P0 for removing the false link |
| Glossary, 404, favicon, share images | p. 42 | Default Next favicon behaviour not customised. No 404 page in `app/`. | Missing | Part 3, except a simple 404 is worth doing with the new routes. | P2 |

---

## 6. Motion, 3D, and themes

| Requirement | Document / rule | Current implementation | Status | Recommended correction | Priority |
| --- | --- | --- | --- | --- | --- |
| Five-step film, captions as real text, reduced-motion still | pp. 14, 29–30 | Not built. A scroll-scrubbed WebGL sequence covers the five names instead. | Missing | Keep the scroller until the film decision. It already has real text and reduced motion. | Needs Approval |
| Liquid-chrome form per stage, slow, no bounce | pp. 7–8, 29 | Hero torus knot; journey icosahedron, rings, knot, cell cluster, five rings; card scenes; twin gyroscope; centre rings. Materials are chrome. Motion is continuous rotation, not the specified draw-on light line. | Partial | Preserve it. Do not add snapping or a travelling hero. | — |
| Canvas resize, DPR cap, dispose, pause offscreen | Task brief Phase 7 | `ResizeObserver` skips identical sizes. DPR capped at 1.75. Geometries and materials disposed on unmount. Extra canvases render only near the viewport. Hero and journey canvases keep rendering. | Partial | Nine separate WebGL contexts are a performance risk. Do not merge them in this audit pass. Pause hero and journey when their sections are far off screen if a later pass measures jank. | P1 |
| WebGL fallback | Current code | If the hero context fails, a line is shown: “3D unavailable. Text content still works.” | Partial | Keep the text path. The failure line is easy to miss (`scene-status`). | P2 |
| Lenis | Added after the prototype, not in the master document | `ReactLenis` on the homepage, `lerp: 0.08`, anchor links smoothed, reduced motion respected. CSS `scroll-behavior` is `auto` so it does not fight Lenis. | Complete | Keep. Document did not require Lenis; it does not conflict with the no-snap rule. | — |
| Dark and alternating both use the same components | Current code | `variant-dark` and `variant-alternating` on one tree. Alternating colours are ID overrides in `globals.css`. | Complete for the homepage | New pages must use the same variant switch, or the switch must be replaced by in-page surfaces. Do not style new pages for only one theme. | P0 when pages are added |
| Loader 0–100% | Prototype, not the master document | `PageLoader` counts to 100% and then removes itself. | Complete | Preserve. | — |
| No guaranteed regenerative outcome | p. 31; workspace rule | CELLUTION includes “No specific outcome is guaranteed.” Twin data is labelled sample-only. | Complete for the lines that exist | Keep this sentence when the longer CELLUTION copy is added. | — |

---

## 7. Quality and security snapshot

Checked by reading the project. Not a Lighthouse run, not an ESLint run, and not a production build in this pass.

| Check | Result |
| --- | --- |
| TypeScript | `npx tsc --noEmit` passed on 11 November 2026 after the Lenis work. Not re-run for this audit because no code changed. |
| ESLint | No ESLint dependency and no lint script. |
| Tests | None. |
| Broken routes | Only `/` and `/alternating` exist. Every document URL 404s. |
| Hydration | No known mismatch was filed. Loader and 3D start after mount. |
| Images | No content images. 3D is procedural. Centre and team photography were never supplied. |
| Form security | No form is submitted anywhere. |
| Secrets | No `.env` and no CRM key in the repo. |
| Spam control | None, because there is no endpoint. |
| Consent | Not implemented. |
| SEO | Titles and descriptions only. |

`npm audit` reported two vulnerabilities when dependencies were last installed. They were not investigated in this pass. Do not treat that as a completed security review.

---

## 8. What BIOVITY still has to supply

These blanks are in the master document. The site must not paper over them.

1. WhatsApp number, phone, email, registered entity (p. 33 item 13).
2. Centre address, hours, parking, discreet entry, map (p. 33 item 11).
3. Lawyer’s short privacy and consent notice, then the four legal pages (pp. 33 and 41).
4. Confirmed enquiry response time if “one working day” is wrong (p. 12).
5. ANF explainer (p. 33 item 5).
6. CELLUTION protocol confirmation: collection site, anaesthetic, timing, who administers, whether PRP and BMAC are always together, SW PRP product name (p. 33 item 4).
7. Permission to name Prysm iO / Spectral Rai and Strand Life Sciences (p. 33 item 7).
8. FAQ answers still marked “to be confirmed” (pp. 19–20 and 28).
9. Twelve Self-Check questions (p. 27 only lists topics).
10. Which test maps to each hallmark (p. 33 item 9).
11. Team names, photos, qualifications, registration numbers (p. 33 item 6).
12. Founder credentials beyond the paragraphs on p. 37.
13. CONTINUUM levels and inclusions (p. 33 item 10).
14. Logo SVGs and ring icons (p. 33 item 1).
15. Real Centre, founder, and team photography (p. 33 item 12).
16. Fertility pathway sign-off (p. 33 item 15).
17. Whether video consultation and home collection are actually offered (pp. 23 and 28).

---

## 9. Suggested build order, after you answer section 2

No code in this order has been started.

1. Shared header, footer, disclaimer, and enquiry modal with a refused-until-configured endpoint.
2. Point every existing booking control at that modal. Remove the false “MEMBER LOGIN” label.
3. Correct homepage anchors and fill only the approved Part 1 sentences that do not require the hero-film decision.
4. Add `/pathways` and the six pages with the document slugs, `/science`, `/your-journey`, and `/centre`.
5. About Us only after you confirm pulling Part 2 forward, using AB-01 and AB-02.
6. Re-test dark and alternating at the viewports in the task brief.
7. Run `tsc`, a production build, and a Lighthouse mobile pass, and report the real scores.

Homepage motion, the hero sculpture, Lenis, the loader, and the five-stage scroller stay unless you explicitly approve a replacement.
