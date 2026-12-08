# Analytics (GA4)

Developer reference. Owner setup steps, the full event register and the verification records are in
`website_design_programme/implementation/analytics_security_review_2026-12-05/`.

## Switching it on

| Variable | Effect |
| --- | --- |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Turns GA4 on. Read at build time. Ignored on Vercel Preview and Development deployments (`NEXT_PUBLIC_VERCEL_ENV`). Scope it to Production in Vercel. |
| `NEXT_PUBLIC_GA_DEBUG=true` | Adds `debug_mode`, so events show in GA4 DebugView. Local test builds only; never set it in Vercel. |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Alternative provider. It receives the same events, apart from `page_view`, which Plausible records itself. |

With no ID set:

- no script loads;
- no `dataLayer` or `gtag` is created;
- no click listener is added;
- every `track()` call returns `false`.

The CSP (`next.config.mjs`) adds the Google hosts only when the ID is set. No inline script is used.

## Structure

- **`src/lib/analytics.js` is the only place events are defined.** It holds:
  - the event names, with GA4 recommended names where one fits (`page_view`, `generate_lead`,
    `select_content`);
  - the per-event parameter allow-list;
  - URL cleaning;
  - click classification;
  - consent defaults;
  - page-view deduplication.
- **`src/components/layout/Analytics.jsx`** does three things:
  - initialises gtag once;
  - sends one `page_view` per route change (`usePathname`);
  - runs one delegated, capture-phase click listener.
- **`src/components/forms/ContactForm.jsx`** sends `form_start`, `form_error` and `generate_lead`.
  `generate_lead` fires only after the API confirms success, and never for honeypot submissions.

## Adding tracking to a link

- **Call to action.** Use stable identifiers, never visible text:

  ```jsx
  <Button href="/contact" cta="start_project" ctaLocation="hero">Start a Project</Button>
  // or on any <a>:
  <a href="/contact" data-cta="start_project" data-cta-location="hero">…</a>
  ```

- **No attribute needed.** Links to `/services/<slug>`, `/work/<slug>`, `mailto:` and the three social
  networks are classified automatically.
- **Case-study live-site link.** Add `data-track-project="<slug>"`.

`cta_id` and `cta_location` must be lowercase slugs (`a-z0-9_-`).

## Adding an event or parameter

1. Add it to `EVENTS` and `SCHEMA` in `src/lib/analytics.js`. Use a validator: an enumeration where
   possible, otherwise `slug`.
2. Add unit tests in `tests/analytics.test.mjs`.
3. Add the event to the event register, and register any new parameter as a GA4 custom dimension.

Never pass any of these, even "temporarily":

- form field values;
- names, emails or phone numbers;
- free text;
- tokens;
- full URLs with query strings.

`sanitizeEvent()` drops anything that isn't allow-listed and anything that looks like an email
address, a phone number or a token. That is a safety net, not permission.

## GA4 property settings the code depends on

- **Enhanced measurement: turn these OFF.**
  - "Page changes based on browser history events": the code sends `page_view` itself.
  - "Outbound clicks": overlaps `project_website_click` and `social_click`.
  - "Form interactions": overlaps `form_start`.
- **Key event:** mark `generate_lead`.

## Tests

- **Unit tests:** run `npm test`. `tests/analytics.test.mjs` uses a fake `window` and `gtag`; nothing
  is sent anywhere.
- **Browser check:** `analytics_verify.mjs` in the review folder runs against a local build made with
  a placeholder ID. Google requests are intercepted and the contact API is mocked.
