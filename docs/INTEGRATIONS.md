# Integrations: retained, replaced and added

Compared with the current production project (`goodform_web_co`, Next 16.4.5).

## Retained

| Integration | Notes |
|---|---|
| Contact API route (`/api/contact`) | Same safeguards: JSON only, 12,000-byte limit, honeypot field (`website`), Cloudflare Turnstile verification, Resend inquiry email with reply-to, and the visitor confirmation email with signature and optional logo. |
| Environment variables | Same names: `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `CONTACT_SIGNATURE_LOGO_URL`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`. Existing values can be reused unchanged. |
| Recoleta font file | Same file, loaded through `next/font/local`. |
| Favicons and app icons | Copied unchanged from `src/app`. |
| Images in `public/` | Project screenshots, illustrations and brand files. Mislabelled PNGs were converted on 2026-12-05 (see Changed). |
| URLs | `/`, `/services`, `/work`, `/work/[slug]`, `/about`, `/contact`, `/privacy`, `/terms` keep their paths. The five case-study slugs are unchanged, so no redirects are needed. |

## Changed

| Item | Change | Why |
|---|---|---|
| Contact form fields | Service options now match the four services; budget options match the approved price ranges; added optional "Where is your business?" (Contact page only); removed "Timeline". | Approved design. |
| Validation | One zod schema (`src/lib/contactSchema.js`) shared by the form and the API route. | One source of truth. |
| Confirmation email | "We'll … get back to you as soon as we can" became "We typically reply within two business days." | Matches the approved reply-time wording. |
| Contact API checks (2026-12-05 remediation) | Content type must be exactly `application/json` (parameters such as `charset` allowed). Turnstile tokens are accepted only from `goodformwebco.com` and `www.goodformwebco.com` in production builds; `localhost` is accepted only in development (`src/lib/contactRequest.js`). | SEC-01, SEC-R2. A token solved on a Vercel preview domain is refused in production builds: to test the live flow on a preview, add that hostname deliberately and remove it afterwards. |
| Contact form without JavaScript | The submit button stays disabled until the page has hydrated, and a `<noscript>` note gives the email address. The form also declares `method="post"` to the JSON-only API as a safety net, so a forced native submission never puts form data in a URL. | PRIV-01. |
| Images in `public/` | The 39 files named `.webp` that were really PNGs are now real WebP derivatives (project desktop screenshots at 2,400 px wide). The untouched originals are in `artwork/originals/` (projects under `artwork/originals/projects/`). Each case study has a 1200 × 630 `og.jpg` for link previews. | PERF-01, SEO-01. |
| Privacy, Terms pages | The production views were empty. They are now outlines that stay unpublished (404) until legal review. | Do not publish unfinished legal wording. |

## Added

| Item | Notes |
|---|---|
| Analytics (optional) | Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` (GA4; Production deployments only) or `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` (cookieless). With neither, nothing loads. One `page_view` per route (automatic page views off), consent defaults (ads denied; analytics denied in the EEA, UK and Switzerland), Google signals and ad personalisation off. Events: `cta_click`, `service_click`, `select_content` (case studies), `project_website_click`, `form_start`, `generate_lead` (server-confirmed only), `form_error`, `contact_email_click`, `social_click`. Allow-listed parameters only; no names, emails, phones, messages or tokens. See `docs/ANALYTICS.md`. |
| SEO | Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards; `sitemap.xml` (published pages only); `robots.txt`; structured data: Organization, WebSite, BreadcrumbList, Service, and Article (published articles only). Organization data uses confirmed facts only: no address, telephone, ratings or reviews. |
| Security headers | `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`; `X-Powered-By` removed. |
| Content-Security-Policy | Set in `next.config.mjs`. Static-site policy (no nonces, so pages stay pre-rendered): scripts and frames from this origin plus `challenges.cloudflare.com` (Turnstile); Plausible or Google Analytics hosts are added **only when their variable is set at build time**. If analytics or any new third-party embed is added later, extend the policy and test for `securitypolicyviolation` reports. |
| Automated tests | `npm test` (Node's built-in runner, no extra dependencies): the shared schema, every form option, and the API route's guards, Turnstile and email paths with Cloudflare and Resend faked. No real email is sent and no credentials are needed. |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain (defaults to `https://www.goodformwebco.com`). |
| `SHOW_DRAFT_CONTENT` | Draft preview switch (see README). |

## Not changed

Hosting, domain and deployment settings were not touched. The production repository, its Git history and its deployment are unchanged.
