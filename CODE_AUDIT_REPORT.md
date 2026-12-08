# Portfolio code audit

December 8, 2026. Scope confirmed as the React/Vite portfolio in `rahul-rajput-portfolio`. The baseline is commit `a772765`, which includes the Mindspace screenshot gallery.

## Scope and architecture

| Area | Files and behavior reviewed |
| --- | --- |
| Application entry and state | `index.html`, `src/main.jsx`, `src/App.jsx`, `src/context/`, and `src/hooks/`. React mounts the editorial portfolio by default. URL parameters and local preferences select the cinematic view and universe. Theme, sound preference, and intro completion use browser storage. |
| Screens and interactions | `src/components/common/`, `editorial/`, `layout/`, `sections/`, and `ui/`. Reviewed site navigation, galleries, project case studies, contact, résumé downloads, the terminal, canvas effects, and responsive controls. |
| Data and integrations | `src/data/` and `src/utils/`. Portfolio content comes from static data modules. Store listings, GitHub, and project sites are outbound links. Contact drafts use the visitor’s email app. The portfolio has no server API, account authentication, or database. |
| Styles, fonts, and assets | `src/styles.css`, `src/styles/`, `src/theme/`, `src/assets/`, and `public/`. The baseline inventory covered 51 JavaScript and JSX modules, 24 stylesheets, 68 source images, and five public files. Source imports resolve to the image inventory. The public résumé, favicon, share image, robots file, and sitemap each have a deployment or site purpose. |
| Build, deployment, and documentation | `package.json`, `package-lock.json`, `vite.config.js`, `.gitignore`, `.github/workflows/deploy.yml`, `scripts/`, `README.md`, and the repository workflow documentation. GitHub Pages publishes a static Vite build. The repository includes workflow validation scripts. Application flows were exercised with a local browser harness. |

## Findings and remediation

| Priority | Baseline finding | Result |
| --- | --- | --- |
| Critical | Vite `6.4.5` falls within the maintainer’s critical advisory range for development servers exposed to the network. The Pages workflow publishes static output. [Vite advisory](https://github.com/vitejs/vite/security/advisories/GHSA-p4f5-76q4-ffq7) | Updated the development dependency and lockfile to the patched `6.4.6` release. Built with the installed patch. |
| High | The editorial contact form showed “Message Received” while discarding the input. | Both views now use the same encoded email-draft builder. The editorial form uses native field validation, offers to open a draft, and explains that the visitor sends it from their email app. |
| Medium | Editorial dialogs, the mobile menu, and cinematic case studies had inconsistent focus and Escape handling. The details gallery preview used a clickable `div`. | Shared keyboard focus, focus restoration, Escape, and scroll locking across these surfaces. Made the details preview a native button and removed the carousel’s visual duplicate from keyboard tab order. |
| Medium | Lenis kept scheduling animation frames after leaving cinematic mode. Ambient audio could outlive its view or stop after a quick mute and unmute. | Cancelled the frame on cleanup, closed the audio context on exit, and cancelled an in-progress fade when the user unmutes. Reduced-motion preference now applies on the initial render. |
| Medium | The moving project strip showed a redundant status line. Its reduced-motion layout still had two tracks and clipped the cards. | Kept the pause control for animated browsing. The strip pauses during keyboard focus and becomes a manually scrollable list under reduced motion. Removed the redundant status copy and decoration. |
| Medium | The résumé PDF path assumed a root-hosted deployment. Share-image metadata used relative paths. | Resolved the PDF with Vite’s public base URL and used the canonical site origin in share-image metadata. Verified the PDF from a subpath. |
| Low | The two editorial résumé buttons duplicated the same text and download logic. The web showcase duplicated four screenshots and kept fallback records for projects supplied by its data module. | Kept both résumé buttons and the PDF download. Reused one text-download function and sourced tablet images and captions from shared project data. |
| Low | Unused exports and setters, repeated CSS imports, repeated font stylesheet requests, and decorative comments added maintenance work. | Removed the unused `skillGroups` export and the unused `setUniverse` and `setTheme` setters. Deduplicated imports and the font stylesheet, removed comments that repeated the code, and aligned the Space Grotesk request with its supported weights. [Google Fonts source](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/upstream_info.md) |
| Low | Git ignored `.env` and `.env.production` while other common `.env` variants remained eligible for tracking. | Extended the ignore rule to `.env.*` and kept `.env.example` available for a tracked template. The tracked source scan found no matches for common private-key and credential formats. |
| Low | The README described the cinematic view as the primary experience. | Documented the default editorial view, its optional cinematic counterpart, and the contact behavior. |

## Change inventory

| Area | Files modified |
| --- | --- |
| Root | `.gitignore`, `README.md`, `index.html`, `package.json`, `package-lock.json` |
| App, context, data, and styles | `src/App.jsx`, `src/context/UniverseContext.jsx`, `src/data/skills.js`, `src/styles.css`, `src/styles/editorial.css` |
| Editorial | `AppDetailModal.jsx`, `EditorialContact.jsx`, `EditorialHeader.jsx`, `EditorialPerson.jsx`, `EditorialPortfolio.jsx`, `EditorialWebShowcase.jsx`, `HorizontalProjectsShowcase.jsx`, `ScreenshotModal.jsx` in `src/components/editorial/` |
| Cinematic | `src/components/sections/ContactSection.jsx`, `src/components/sections/ProjectsSection.jsx` |
| Hooks and utilities | `src/hooks/useAudio.js`, `src/hooks/useReducedMotion.js`, `src/hooks/useTheme.js`, `src/utils/downloadResume.js` |
| Added files | `src/hooks/useDialog.js`, `src/utils/contactDraft.js`, and this report |

| Removal inventory | Result |
| --- | --- |
| Tracked files or assets deleted | None |
| Declared dependencies removed | None. The npm install also removed extraneous packages from the local, ignored `node_modules` directory. |
| Duplicate implementations removed | Text résumé downloads, tablet-gallery records, separate dialog Escape and scroll handling, and contact-draft generation. |

## Validation results

| Check | Result |
| --- | --- |
| Build baseline | `npm run build` passed on Vite `6.4.5`, with 1,714 modules transformed. |
| Dependency install and production build | `npm install --save-dev vite@6.4.6` updated the lockfile. `npm run build` passed on Vite `6.4.6`, with 1,714 modules transformed. `npm ls --depth=0` confirmed the six declared direct dependencies. |
| Dependency advisories | Both `npm audit` and `npm audit --omit=dev` returned zero vulnerabilities. The maintainer’s advisory was checked separately because the baseline npm registry response also reported zero. [Advisory coverage issue](https://github.com/github/advisory-database/issues/12192) |
| Source and diff checks | Parsed all 53 final JavaScript and JSX modules and found no unresolved local imports or unused local bindings in the scan. All 68 source images had imports. `git diff --check` passed. |
| Editorial browser checks | Chrome loaded the built site under `/portfolio/` at 1280 × 900 and 390 × 844. Verified theme switching, mobile menu focus and Escape, the app-list focus loop, all seven Mindspace images at 1080 × 2400, full-view keyboard controls, return focus, and the four-screen CalCounts Pro gallery. Captured and visually inspected light desktop and dark mobile gallery screenshots. |
| Contact checks | Empty fields failed browser form validation. A filled form produced a `mailto:` draft containing encoded punctuation and line breaks. The browser check stopped at the email-client handoff. A separate Node assertion verified Unicode and reserved punctuation round-trip through the draft builder. |
| Cinematic browser checks | Verified entry and return navigation, Spider-Verse and Batman switching, case-study focus and Escape, résumé PDF response under `/portfolio/`, rapid audio toggling, audio context closure, and stopped Lenis frame callbacks on exit. Captured the Batman view. |
| Reduced motion | Verified the editorial strip becomes manually scrollable and the cinematic view starts with zero Lenis frame callbacks. The browser run recorded zero uncaught application exceptions. |

The Flutter validation commands in the request apply to the separate app repository. This audit used the portfolio’s Node and browser entry points. Browser checks used local static output, so live link availability, hosting behavior, and third-party font delivery were outside their coverage.

## Remaining findings

| Priority | Finding and recommended follow-up |
| --- | --- |
| Medium | The editorial CSS exceeds 5,000 lines and carries overlapping historical layouts. Split it by concern alongside screenshot comparisons that cover the two themes and key breakpoints. |
| Medium | Source images total about 17.2 MB. Full-resolution galleries are intentional. Measure initial requests and decide whether dedicated card thumbnails improve transfer size before adding another image set. |
| Medium | The app has no committed browser regression suite. Automation for contact drafts, modal focus, project data, and view switching would protect the verified paths in CI. |
| Low | Some theme transitions and clipboard feedback still use local timers. Consolidate cleanup if the interaction code changes or browser traces show an issue. |
