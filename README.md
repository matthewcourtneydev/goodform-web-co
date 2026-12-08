# Goodform Web Co. website (redesign)

Production implementation of the approved detailed design (homepage revision 7 and the updated P03 Website Design hero, approved 2026-12-03).

This is a separate workspace. The current production project (`../goodform_web_co`) has not been modified, and nothing here has been committed, pushed or deployed.

## Stack

- Next.js 16 (App Router), React 19
- SCSS Modules with shared tokens and mixins (`src/styles`)
- Recoleta Bold (display) and Manrope (body) through `next/font`
- Animation with CSS and small client components (no animation library)
- Contact form: zod validation, Cloudflare Turnstile, Resend email

## Local setup

Requirements: Node.js 20.9 or later and npm.

```bash
npm ci
cp .env.example .env.local   # then fill in the values you have
npm run dev                  # http://localhost:3000
```

Other commands:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # ESLint (next/core-web-vitals)
npm test         # contact form and API tests (no network, no real email)
```

### Drafts and previews

Unfinished content never appears in a production build:

- In development (`npm run dev`), drafts are visible: the Resources section, the article draft, the legal page outlines and internal review notes (orange "Provisional" tags).
- In production they are hidden: their URLs return 404, they are not linked and they are not in the sitemap.
- To review drafts on a preview deployment, build with `SHOW_DRAFT_CONTENT=true`. Never set this on the live site.

The contact form needs `NEXT_PUBLIC_TURNSTILE_SITE_KEY` to show its security check. Without it, the form validates but cannot send (it asks visitors to email instead).

## Where things live

| Area | Location |
|---|---|
| Pages (routes) | `src/app` |
| Business facts (email, social links, founder) | `src/config/site.js` |
| Services, price ranges, process steps | `src/data/services.js` |
| Projects and case studies | `src/data/projects.js` (one entry per project; the case-study page is generated from it) |
| Contact form options | `src/data/contactOptions.js`, validation in `src/lib/contactSchema.js` |
| Images and illustrations (sizes) | `src/data/media.js` |
| Articles | `src/content/resources` (registry in `index.js`, one component per article) |
| Legal pages | `src/content/legal/index.js` |
| Shared UI | `src/components/ui` |
| Animation | `src/components/motion` (layered stripes), `src/components/home/River.jsx` (process river) |
| Metadata, structured data, analytics | `src/lib` |

### Publishing an article

1. Finish the text in `src/content/resources/articles/<slug>.jsx` (remove the `DraftNote`).
2. In `src/content/resources/index.js`, set `status: "published"` and `published: "YYYY-MM-DD"`.
3. A planned article (A2, A3) also needs a `Body` component and a `toc`.

The Resources link, the sitemap entry and the Article structured data appear automatically once at least one article is published.

### Publishing a legal page

Replace the outline in `src/content/legal/index.js` with the reviewed text, set `status: "published"` and `updated`. The footer link, sitemap entry and the form's Privacy Policy link then appear.

## Dependencies

No packages were added. The workspace uses the production project's existing lockfile.

| Package | Use |
|---|---|
| next, react, react-dom | Framework |
| sass | SCSS Modules |
| zod | Form validation (browser and server) |
| resend | Contact email |
| @marsidev/react-turnstile | Spam protection widget |
| lucide-react | Navigation chevron |
| react-icons | Not used by the new code; can be removed (left in place to keep the lockfile unchanged) |
| eslint, eslint-config-next | Linting |

Framer Motion was not added: the approved animations are scroll-linked transforms and one CSS ripple, which need no library.

## Documentation

- `docs/INTEGRATIONS.md`: what was kept, replaced or added
- `docs/VERIFICATION_REPORT.md`: testing and results
- `docs/PRE_LAUNCH_CHECKLIST.md`
- `docs/PROVISIONAL_REGISTER.md`: content and assets still to be supplied or approved

## Font licence note

Recoleta is licensed for web use on this site. Its licence does not allow automated or AI rendering, so automated test renders block the font file and use Fraunces as a stand-in. Keep licence and purchase details out of this repository.
