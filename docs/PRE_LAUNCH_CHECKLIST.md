# Pre-launch checklist

Nothing below has been done on your behalf. Items marked **Blocker** should be resolved before the site goes live.

## Content and legal

- [ ] **Blocker: Privacy Policy.** The contact form collects names and email addresses. Publish a reviewed Privacy Policy (OP-3), then set it to `published` (the form and footer link it automatically).
- [ ] Terms and Accessibility pages: publish after review, or launch without them (they stay hidden).
- [ ] Hosting & Support wording: confirm providers and billing (OP-1) and ownership wording (OP-2). The page currently states the approved principles; the internal notes are hidden in production.
- [ ] Case-study features: confirm they match each live site (owner check on every case study).
- [ ] Resources: publish A1 after final writing and fact review, or launch without Resources (hidden automatically).
- [ ] Look through every page in a normal browser with Recoleta loaded.

## Configuration

- [ ] Set environment variables in the hosting dashboard (names in `.env.example`; existing contact values can be reused).
- [ ] Turnstile: confirm the site key allows the final domain(s), including any preview domain used for testing. Production builds accept tokens only from `goodformwebco.com` and `www.goodformwebco.com` (`src/lib/contactRequest.js`).
- [ ] Contact API rate limiting: create the Vercel Firewall rule (POST `/api/contact`, 5 per IP per 60 s, Log first, then 429) and run the verification steps in `analytics_security_review_2026-12-05/RATE_LIMITING_VERCEL_FIREWALL.md`. First confirm the plan offers rate limiting. Nothing is configured yet.
- [ ] After choosing analytics, rebuild and check the browser console for Content-Security-Policy reports on the homepage and Contact page.
- [ ] Choose analytics (Plausible or GA4) or none, and make sure the Privacy Policy describes it. If GA4 is used, check whether a consent banner is needed for your visitors (consent defaults are in `src/lib/analytics.js`).
- [ ] GA4: follow `analytics_security_review_2026-12-05/GA4_SETUP_AND_MONITORING.md`. Scope the Measurement ID to Production; turn off enhanced measurement's history page views, outbound clicks and form interactions; set 14-month retention, Google signals off and data redaction; register the custom dimensions; mark `generate_lead` as a key event; verify in DebugView.
- [ ] Search Console: verify the Domain property, submit `https://www.goodformwebco.com/sitemap.xml`, link it to GA4. Use `https://goodformwebco.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp` as the Business Profile website.
- [ ] Do not set `SHOW_DRAFT_CONTENT` on the live site.

## Testing on a preview deployment

- [ ] Send one real test inquiry from each form (homepage and Contact page); confirm the inquiry email and the confirmation email arrive and read correctly.
- [ ] Test on an iPhone (Safari) and an Android phone; check the menu, forms and the river layout.
- [ ] Run Lighthouse on the homepage, a service page and a case study.
- [ ] Check structured data with Google's Rich Results Test.
- [ ] Keyboard-only pass through the header, menus, project picker, FAQs and form.
- [ ] Screen-reader spot check (VoiceOver).

## Launch

- [ ] Your authorization to commit, push and deploy (not yet given).
- [ ] After launch: submit `https://www.goodformwebco.com/sitemap.xml` in Google Search Console.
- [ ] Confirm the old URLs still resolve (they keep the same paths; no redirects are needed).
- [ ] Optional cleanup: remove the unused `react-icons` dependency.
