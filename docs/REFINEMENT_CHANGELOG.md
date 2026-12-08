# Consolidated visual refinement: change log

Round date: 2026-12-04.

**Status: provisionally approved by the owner (2026-12-04), pending artwork integration and final visual
refinement.** The owner is happy with the visual direction, structure and refinements. Remaining minor
visual adjustments wait until the new artwork is in place. This build is the working baseline for artwork
development (snapshot: `website_design_programme/implementation/baseline_2026-12-04/`). Owner decisions on
the review items are recorded at the end of this file.

Preview only: nothing is committed, pushed or deployed. Production artwork is
unchanged; every new or replacement image has a reserved placement in `docs/ARTWORK_REGISTER.md`.

The approved designs before this round are kept for reference in
`website_design_programme/implementation/reference_build_2026-12-03/` (renders) and
`retired/2026-12-04_refinement/` (replaced components).

## How the brief was reconciled with earlier notes

No page-by-page owner review notes exist in the workspace, the design programme or the shared notes
beyond what the earlier rounds recorded (approved hero P03, DEV-ANIM-1/2, AS/PM/OP register items,
founder decisions). Where the brief points to "recorded" or "previously discussed" items that can't be
found, the change below is my interpretation and is listed under **For your review** at the end.
Where the brief and an earlier decision conflict, the brief wins (it is the latest instruction).

## Global

- **New curve system.** `components/motion/curves.js` (spline, fill-from-a-boundary, band between two
  boundaries, sampler) and `compositions.js` (one composition per owner drawing). Each band has its own
  Bézier geometry, traced from the drawing, with variable thickness and offset crests; no two bands share
  a shape. Rendered by one reusable component, `WaveField`, with three fit modes (crop, crop-then-stretch
  on wide screens, always stretch) and optional subtle scroll drift that stops under reduced motion.
  The drawings themselves are never embedded.
- **Artwork placements.** `components/ui/ArtSlot` reserves an image area by register ID at a fixed ratio.
  Previews show a hatched, labelled placeholder (empty) or a "temporary artwork" tag (existing image).
  Production renders nothing for an empty placement, so no placeholders can be published.
- **Closing calls to action.** `ClosingCta` takes `art` (a register placement) or `slim` (compact,
  text-only). Pages now vary: Website Design, Custom Development, Redesign and About use their own art
  placement; Our Work uses the slim band (the page is already image-led); the others are unchanged.
- **Retired** (moved out of `src`, not deleted): `LayeredStripes`, `stripes.js`, `StripeHeader`,
  `ScheduleDiagram`.
- New script: `npm run register` regenerates the artwork register.

## Homepage

- **Hero (IMG_0532).** Headline, seated otter, centred composition and buttons unchanged. The waves are
  rebuilt: a forest edge and a separate sage ribbon of varying width whose crests are offset from the
  forest's. Wide screens stretch sideways rather than cropping the crests; the ribbon drifts slightly as
  the hero scrolls away (DEV-ANIM-1), and not at all with reduced motion.
- **What We Do.** Curved upper ridge and a two-layer lower edge (sage under forest) replace the straight
  boundaries. All four illustrations sit in identical 4:3 containers (HOME-SVC-1 to 4).
- **Featured Work.** Forest Hills stays featured. The right column now gives the case-study summary and
  three short answers: what they needed, what we built, what it means day to day. Written from the case
  study; no results or figures.
- **Why Goodform.** No change (see For your review).
- **Process (IMG_0539).** A full-width river, forest with a sage bank, of varying thickness. Each step's
  circular milestone sits on the river's centre line directly below its heading, joined by a short stem;
  steps are staggered. Below 860px the river turns and runs down the left of the steps. A separate
  placement is reserved for the swimming otter between steps 2 and 3 (HOME-RIVER-OTTER).
- **Services & Pricing.** Preserved. The illustration area is enlarged and given its own placement
  (HOME-PRICE, 5:4, up to 420px), since there was no illustration there before.
- **Founder.** Unchanged.
- **Start a Project (IMG_0537).** One continuous curved boundary now runs across both the forest and the
  light-sage halves, so there's no seam where they meet. The left column has a taller illustration area
  (HOME-CT, 4:5) aligned to the bottom of the column.

## Services & Pricing

- Hero illustration is now a placement (SVC-HERO), larger (up to 460px).
- Each service in the forest index has its own spot-illustration placement (SVC-IDX-1 to 4), so the page
  no longer relies on repeating homepage artwork.
- **Also available.** Taller section, larger heading, list and panel given equal weight (7:5) and
  stretched to the same height. The brand-assets panel has a 2px forest border, and its illustration
  (SVC-MORE) breaks out above the panel's top edge. Intro copy now says each feature is scoped and priced
  in the proposal (same facts as before).

## Website Design

- More colour variation: "Every website includes" is now forest, "How it works" light sage, the FAQ
  paper. (Was paper / cream / sand / cream.)
- The three project examples now say what each shows and why it matters, with a link to each case
  study. Drawn from the case studies; no unsupported claims.
- Closing call to action uses its own placement (WD-CLOSE).
- Hero unchanged (approved P03).

## Custom Development

- **Hero visual rebuilt.** The schedule diagram with its arrows is replaced by three stations on one
  flowing sage path: the business need → the website feature → the tool you already use, told through
  the real United Training Facility schedule (Implemented). The path is measured from where the stations
  sit, so it stays joined at every width. Each station has an illustration placement (CD-HERO-1 to 3);
  until that artwork exists, the production site shows the step number in the circle.
- Concept cards: the draft placeholder is replaced by a register placement (CD-CONCEPT).
- Closing call to action uses its own placement (CD-CLOSE).

## Website Redesign

- "Signs it might be time" gains an illustration placement under the introduction (RD-WHY, 4:3).
- The concept section's placeholder is now a register placement (RD-CONCEPT).
- Closing call to action uses its own placement (RD-CLOSE).
- No before / after imagery: the Forest Hills story still shows only the current site, with the owner
  check note (AS-2) kept in previews.

## Hosting & Support

- **Hero.** Wider art column with the illustration (HS-HERO, up to 440px) on an irregular sage ground
  that runs past the bottom of the hero. Under the introduction, three short statements: hosting at cost,
  support as needed, your code is yours once the final payment is made. Each repeats an arrangement
  already stated further down the page; nothing new is promised.
- Rest of the page unchanged (OP-1 and OP-2 notes still in previews only).

## Our Work

- Preserved. The hero illustration is now a register placement (WORK-HERO); the closing band is slim.
- Imagery flagged for replacement, cropping or a new device presentation: see the dependencies list.

## Case study template (IMG_0535)

- The curve now sits behind the devices: the client's dark hero colour above, the client's light neutral
  below. Client colours kept. The brief's lower spacing is adjusted so text clears the curve at every
  width.

## About

- Preserved. Hero illustration is a placement (ABOUT-HERO); new placement beside the founder story
  (ABOUT-STORY, 4:3); closing band uses ABOUT-CLOSE.

## Contact page

- The right-hand background is now forest, with the light form panel on top. The cream left column and
  everything else are unchanged; the illustration is a placement (CONTACT-ART). The homepage contact
  section is unchanged.

## Charlotte and the Valley (IMG_0533)

- Both heroes end in the same layered transition: forest, sage and light-sage bands, each with its own
  curve.
- Charlotte: a photograph placement in the hero (CLT-PHOTO). "Not in Charlotte?" now reads: "From
  Charlotte to Pittsburgh and wherever you are, we work with businesses near and far." A second paragraph
  explains working over video and email and links to the Forest Hills case study and the Valley page. No
  other offices are implied.
- Valley: an Athens, PA illustration placement in "Why the Valley" (VAL-ATHENS). United Training
  Facility presentation unchanged.

## Resources and articles

- New reusable `ArticleCard` / `ArticleGrid`: cover, category, title, description, author and reading
  time; the whole card is clickable; no heavy borders or shadows. Unpublished articles show "Coming soon"
  and are not links.
- Index: hero, filters and featured article preserved; the remaining articles use the cards. Hero
  illustration is a placement (RES-HERO).
- Article page: Keep Reading uses the same cards. No articles were written or published.

## Legal and utility pages

- No changes.

## For your review

1. **Records not found.** The brief refers to "recorded refinements" for Why Goodform, Website Redesign,
   Our Work and About, "remaining recorded changes" for Custom Development, and a "previously discussed"
   forest border. None of these are written down anywhere I can reach. I applied the brief's explicit
   instructions only; Why Goodform is unchanged. Please point me to the notes or restate them.
2. **Homepage pricing illustration.** The current build has no illustration in that section, so
   "undersized" was read as "needs a proper illustration area". HOME-PRICE was added (temporary image:
   the otter at a desk). Confirm that's what you meant.
3. **Swimming otter in production.** Before this round the approved river showed the original otter
   artwork on its cream background. That image can't sit on the new forest river, so it is now a
   reserved placement only, and **production currently shows the river without the otter** until the
   transparent export (AS-1) exists. Alternative: keep showing the old artwork beside the river.
4. **Homepage contact motion (DEV-ANIM-2).** The layered contact stripes became one continuous boundary
   (as the brief asks), so the earlier per-stripe animation is now a single subtle drift.
5. **Case study lower colour.** The brief says to keep client colours, so the area below the curve uses
   each client's light neutral rather than Goodform cream.
6. **Hosting hero statements.** Three short statements were added to the hero. They repeat what the
   page already says; remove them if you'd rather keep the hero to the headline and introduction.
7. **ArtSlot ratios.** Two placements were changed from 4:5 to 4:3 (RD-WHY, ABOUT-STORY) because the
   taller shape unbalanced their sections.

## Owner decisions on the review items (2026-12-04)

| # | Item | Decision |
| --- | --- | --- |
| 1 | Records not found | Keep the current implementations. Revisit individual sections once their artwork is ready. |
| 2 | Homepage pricing illustration | Keep the reserved area (HOME-PRICE). Artwork decided in the artwork phase. |
| 3 | Swimming otter | Keep it hidden until the transparent artwork exists. Keep the river geometry as it is. |
| 4 | Homepage contact motion | Keep the current single drift for now. Motion is revisited during final refinement. |
| 5 | Case-study colours | Keep the client-specific colours for now. |
| 6 | Hosting hero statements | Keep the current composition and the three statements for now. |
| 7 | Placement ratios | No objection raised; current ratios stand. |
| — | Typography | Recoleta wrapping and spacing are checked during final visual QA. |

Next phase: artwork development, reviewed placement by placement (`ARTWORK_REGISTER.md`,
`artwork_review_2026-12-04/`). No new artwork is generated and no further website changes are made until
each placement's creative direction is agreed. Then a final consolidated visual review.

## Refinement round 2026-12-05: supplied artwork and design corrections

Status: at the owner's review checkpoint. Nothing committed, pushed or deployed. The 2026-12-04 baseline
is untouched.

The full record is in `website_design_programme/implementation/refinement_2026-12-05/`:
`CHANGE_SUMMARY.md` (page by page), `ARTWORK_INVENTORY.md`, `DECISIONS.md` (independent decisions),
`REMAINING_ITEMS.md`, `CURVE_COMPARISON.md`, `MOTION_VERIFICATION.md` and responsive screenshots.

In short:

- 22 of the 24 supplied illustrations placed. The originals are in `artwork/originals/`, and the used
  copies in `public/images/illustrations/<area>/`. Unused alternatives: the plug and the About mascot
  version.
- `ArtSlot` gains final artwork (no preview label; the placement takes the artwork's ratio). Shared
  `ClosingCta` art (CTA-SHARED), `CurveEdge`, and `ArticleCard` with `ArticleCover`.
- Hero art removed from Our Work and Contact. Contact's left column now aligns with the form.
- The Custom Development diagram uses the three station images.
- Location heroes: Charlotte skyline and Athens.
- About hero wording and location cards. The How Goodform Started art is missing.
- Fixes: phone river markers, and the Our Work feature heading overflow.

### Owner decisions on the 2026-12-05 checkpoint

| Item | Decision |
| --- | --- |
| About hero wording | Option A supplied and applied: "Good design. Good intentions." plus the approved introduction. |
| Puzzle over plug | Approved. Both unused alternatives (plug, About mascot) are retained. |
| "wherever you are" wording | Approved. |
| DEV-ANIM-1 / DEV-ANIM-2 | Not complete; reviewed in the owner's page-by-page visual review. |

All other checkpoint changes stay as they are pending the page-by-page review.

## Technical audit remediation (2026-12-05)

Owner-authorised fixes after the technical audit: PRIV-01, A11Y-01 to A11Y-05, SEO-01, CODE-01, PERF-01, PERF-02,
SEC-01, plus the Content-Security-Policy, production-only Turnstile hostnames and the development dependency
advisories. No visual redesign, artwork or copy changes; the only visible changes are three label colours
moved to existing tokens. Rate limiting awaits an owner decision; UX-02, DEV-ANIM-1 and DEV-ANIM-2 remain open.
Full record, modified-file list and updated 57-item register:
`website_design_programme/implementation/remediation_2026-12-05/`.

## Analytics and security review (2026-12-05)

GA4 tracking reconciled with the analytics specification and rebuilt around one central utility
(`src/lib/analytics.js`, see `docs/ANALYTICS.md`): manual page views, stable `data-cta` identifiers in place
of visible-text labels, new service, case-study, form, email and social events, and `generate_lead` only
after server-confirmed success. The contact form now explains a 429 (rate limited) response. No inline
script remains; the CSP is unchanged. No visual, illustration, content or SEO copy changes. Rate limiting is
documented as a Vercel Firewall rule for the owner to configure (still open). UX-02, DEV-ANIM-1 and
DEV-ANIM-2 remain open. Record: `website_design_programme/implementation/analytics_security_review_2026-12-05/`.
