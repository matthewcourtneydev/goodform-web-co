# Verification report

## Consolidated visual refinement (2026-12-04)

- **Build tested:** development server (drafts visible) for layout; local production build for hiding.
- **Browser:** headless Google Chrome with Recoleta blocked and Fraunces substituted (licence).
- **Renders and raw results:** `website_design_programme/implementation/refinement_2026-12-04/renders/`

| Check | Result |
|---|---|
| `npm run build` | Passes. |
| `npm run lint` | Passes with no warnings. |
| Layout at 390 / 768 / 1440 / 1920 (16 pages, including two case studies, an article and a legal page) plus the homepage at 2560 | 65 captures. No horizontal overflow, no broken images, no console errors apart from the deliberate Recoleta block. One flag on Resources: the featured article graphic crops its decorative curve on purpose (unchanged section). |
| Reduced motion (all 16 pages at 1440) | Same results. With reduced motion, every curve layer is drawn at rest (no drift). |
| Production hiding | No empty artwork placement renders in the production build, and no "temporary artwork" tags appear. 16 placements with temporary images render on published pages. |
| Curves against the owner drawings | See `CURVE_COMPARISON.md` and the overlays in `curves/`. |

Not checked by automation: Recoleta headline wrapping (please look in a real browser) and real devices.

## Previous round

- **Date:** 2026-12-03
- **Build tested:** local production build (`next build` + `next start`), plus the development server for draft-only pages
- **Browser:** headless Google Chrome, at 1440, 768 and 390 px wide
- **Renders and raw results:** `goodform_studios/goodform_web_co/documents/website_assessment/phase_3_growth_strategy/website_design_programme/implementation/verification_2026-12-03/`

## Font handling during testing

The Recoleta licence does not allow automated rendering. In every automated run, the browser blocked the Recoleta file (one blocked request per page, logged) and Fraunces was injected as a stand-in. The renders therefore show Fraunces in headings; on a real visit, Recoleta loads. **Recoleta itself has not been visually checked by automation. Please look at the site yourself in a browser before launch.**

## Results

| Check | Result |
|---|---|
| `npm run build` | Passes. 16 published routes plus 3 legal routes and the article route (404 in production). |
| `npm run lint` | Passes with no warnings. |
| Layout at 1440 / 768 / 390 (16 pages × 3 widths) | No horizontal overflow, no broken images, no clipped text, no console errors (other than the deliberate Recoleta block). |
| Visual comparison with approved designs | Homepage and P03 hero match the approved renders. The only visible difference: the Resources navigation link is hidden until an article is published. Other pages were reviewed against the prototypes; no compositional changes. |
| Draft pages (dev) | Resources, article A1 and Privacy render at 1440 and 390 with no layout errors. |
| Production hiding | `/resources`, `/resources/small-business-website-cost`, `/privacy`, `/terms`, `/accessibility` return 404; none are linked or in the sitemap. No provisional review notes render in production. |
| Metadata | Canonical URL, Open Graph and Twitter tags present on every page. |
| Structured data | Organization, WebSite, BreadcrumbList and Service present; no address, phone, ratings or reviews. Not yet run through Google's Rich Results Test (needs the live URL). |
| Sitemap and robots | Sitemap lists the 16 published pages; robots allows all but `/api/`. |
| Security headers | Present on responses; `X-Powered-By` removed. |

## Animations (DEV-ANIM-1, DEV-ANIM-2)

Measured in the browser by reading the layer transforms at different scroll positions, at 1440 and 390 px.

| Animation | Motion allowed | Reduced motion |
|---|---|---|
| Hero layered waves | At top: all layers at rest. After 400 px scroll: layers offset by different amounts (about 20/12/5 px across, 13/11/10 px down), so they separate in depth. | All layers stay at rest at every scroll position. |
| Second stripe band into Contact | Layers offset as the band enters the screen (up to about 15 px) and settle as it reaches the middle. | Stays at rest. |
| Process river | River, bank and ripple paths are drawn from the step markers (horizontal on desktop, vertical on phones). The otter sits between steps 2 and 3. The ripple dashes flow (6 s loop; offset changed during the test). | River and otter drawn and placed the same way; the ripple animation is off. |
| Featured Work picker | Selecting a project swaps the stage with a short fade (320 ms). | Swaps instantly. |

The animations enhance the existing composition: at rest (top of page, or reduced motion) every element is in its approved position.

**Still to judge by eye:** how the motion feels at real scroll speed on a phone and a laptop. The river otter uses the provisional artwork (AS-1).

## Interaction checks

| Check | Result |
|---|---|
| Contact form, empty submit | Error summary lists the 4 required fields with links; focus moves to the summary; fields marked `aria-invalid`. |
| Contact form, valid entries, no security key configured | Shows "The form isn't available right now. Please email …"; no request reaches the API. |
| API guards (sent locally with test data; no email sent) | Wrong content type: 415. Invalid fields: 400. Failed security check: 403. |
| Services menu (desktop) | Opens, `aria-expanded` updates, closes on Escape. |
| Mobile menu | Opens, `aria-expanded` updates, closes on Escape. |
| Featured Work picker | `aria-pressed` and the featured project update. |

**Not tested:** a real form submission end to end (Turnstile and Resend need the live keys and would send real email). See the pre-launch checklist.

## Not covered by this report

- Screen-reader testing (VoiceOver, NVDA) and a full manual keyboard pass. Accessibility attributes are in place, but that is not proof of accessibility compliance.
- Lighthouse or Core Web Vitals on the deployed site.
- Browsers other than Chrome (Safari and Firefox, including iOS Safari).
- Recoleta rendering (see above).

## Refinement round 2026-12-05 (artwork integration)

Full evidence: `website_design_programme/implementation/refinement_2026-12-05/`.

| Check | Result |
| --- | --- |
| `npm run lint` / `npm run build` | Both pass; 28 static pages. Production HTML has no empty placements, preview labels or owner notes. |
| Layout at 375 / 768 / 1024 / 1440 / 1920 (16 pages × 5 widths) | No horizontal overflow, broken images or console errors (other than the deliberate Recoleta block). Fixed during the sweep: phone/tablet river markers sat on the step headings; the Our Work feature heading overflowed its column at 1024 and 1920. |
| Supplied artwork | Byte-identical to the originals; served as AVIF/WebP by Next.js. |
| DEV-ANIM-1 (hero waves) | Measured with real wheel input in Chrome at 1440 and 390: bands drift proportionally to scroll (up to about 16 px across, 13 px down); at rest with reduced motion. |
| DEV-ANIM-2 (contact boundary) | Single boundary drifts about 9 px as it crosses the screen; at rest with reduced motion. |
| Frame timing | Median 16.7 ms, 95th percentile 16.8 ms; one long frame per motion run while images decode. |

DEV-ANIM-1 and DEV-ANIM-2 are verified in Chrome only and are **not** marked complete: Safari, Firefox and
mobile browsers, and the owner's judgement of the feel, are outstanding.
