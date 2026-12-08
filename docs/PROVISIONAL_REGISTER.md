# Provisional content and assets

What is still to be supplied, approved or confirmed, and how the code handles it today. IDs match the design programme's operational register. Everything in this list is hidden in production unless the Status column says otherwise.

| ID | Item | In production today | Where in code |
|---|---|---|---|
| AS-1 | Final swimming-otter artwork (transparent export) | **Not shown (changed 2026-12-04).** The river is now forest, so the cream-background artwork can't sit on it; the placement HOME-RIVER-OTTER is reserved and renders nothing until the transparent export exists. Owner decision 2026-12-04: keep it hidden until then; river geometry unchanged. | `src/data/artwork.js` (HOME-RIVER-OTTER), `src/components/home/River.jsx` |
| AS-2 | Forest Hills before imagery | Not shown. No before / after image. | Redesign page note (drafts only) |
| AS-3 | Charlotte hero art | **Shown (2026-12-05):** the supplied `charlotte-skyline.png` illustration in the hero (CLT-PHOTO). | `src/data/artwork.js`, `src/components/locations/LocationHero.jsx` |
| AS-4 | Athens, PA illustration | **Shown (2026-12-05):** the supplied `athens-illustration.png` in The Valley hero (moved from Why the Valley to pair with Charlotte). | `src/app/the-valley/page.js` |
| PM-2 | Concept imagery for anonymised concepts | **Shown (2026-12-05):** supplied images for CD-CONCEPT-1 to 4 and RD-CONCEPT. Concept labels and disclosure unchanged. | Custom Development and Redesign pages |
| ART | Artwork (38 placements) | **2026-12-05:** 31 placements show supplied final artwork; RES-HERO keeps a temporary illustration; 6 are empty and render nothing in production (HOME-RIVER-OTTER, CD-HERO composite, ABOUT-STORY, three article covers). The How Goodform Started artwork was not supplied. WORK-HERO and CONTACT-ART are retired. | `docs/ARTWORK_REGISTER.md`, `src/data/artwork.js` |
| OP-1 | Hosting providers and billing | Page states "managed at cost, no markup"; the internal note is hidden. | Hosting & Support page |
| OP-2 | Agreement and ownership wording | Page states the approved ownership principles; the "under review" note is hidden. | Hosting & Support page |
| OP-3 | Legal review | Privacy, Terms and Accessibility are unpublished (404). | `src/content/legal/index.js` |
| A1 | Article: website costs | Draft; unpublished. | `src/content/resources/articles/small-business-website-cost.jsx` |
| A2, A3 | Articles: getting found, ownership | Planned (title and summary only); unpublished. | `src/content/resources/index.js` |
| SS-1 | Sun Sisters photography and booking | **Shown as approved:** the case study says booking isn't active and photography will be updated. Screenshots are the current site. | `src/data/projects.js` |
| SEO-A | Alexandria launch | **Shown as approved:** "Completed — awaiting launch", no Visit Website button. | `src/data/projects.js` |
| OG | Social sharing image | Uses the existing `/images/og/goodform-og.png`. Check it still suits the new design. | `src/config/site.js` |
| FONT | Recoleta in automated renders | Real site uses Recoleta; test renders use Fraunces. Check heading wrapping in a real browser (the Our Work feature heading was fitted with Fraunces). | — |
| ABOUT-A | About hero wording ("Option A") | **Resolved 2026-12-05:** owner-approved Option A heading and introduction in place. | `src/app/about/page.js` |
| SOC | Social links | LinkedIn, Instagram (@goodformwc) and Facebook kept from production; confirm each is current. | `src/config/site.js` |

Testimonials (OP-6): none exist and none are shown. Business structure (OP-4): the site does not describe Goodform as an LLC or other entity.
