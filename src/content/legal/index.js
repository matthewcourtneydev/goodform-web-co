import { showDrafts } from "@/config/site";

// Legal pages. Their final wording needs legal review (operational items
// OP-2 and OP-3), so they stay drafts: visible in development and draft
// previews with a clear banner, and not published (404, not linked, not in
// the sitemap) until `status` is set to "published" with reviewed text.

export const legalPages = {
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    status: "draft",
    updated: null,
    intro:
      "This policy will explain what information Goodform Web Co. collects through this website, why, and the choices you have.",
    sections: [
      ["Information you send us", "What the contact form collects (name, email, business name, project details, an optional budget range and an optional location) and how it is used to reply to your inquiry."],
      ["Spam protection", "How the security check (Cloudflare Turnstile) works and what it processes."],
      ["Analytics", "Whether the website uses analytics, which service and what it measures. To be confirmed before publication."],
      ["How long we keep information", "Retention periods for inquiries and project correspondence."],
      ["Your choices", "How to ask for a copy of your information or for it to be deleted."],
      ["Changes to this policy", "How updates will be dated and published here."],
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms of Service",
    status: "draft",
    updated: null,
    intro:
      "These terms will cover the use of this website. Project work is governed by each client’s own proposal and agreement.",
    sections: [
      ["Using this website", "General terms for visitors to goodformwebco.com."],
      ["Content and ownership", "Ownership of the content on this website, including the Goodform name, logo and illustrations."],
      ["Project work", "A note that services are provided under individual proposals and agreements, not these website terms."],
      ["Links to other websites", "Links to client websites and third-party services."],
      ["Limitation of liability", "To be drafted during legal review."],
      ["Contact", "How to reach Goodform Web Co. about these terms."],
    ],
  },
  accessibility: {
    slug: "accessibility",
    title: "Accessibility",
    status: "draft",
    updated: null,
    intro:
      "Goodform Web Co. wants this website to be usable by as many people as possible. This page will describe what we’ve done, what we’re still working on and how to tell us about a problem.",
    sections: [
      ["Our approach", "The website is being built with accessibility in mind: clear structure, keyboard access, visible focus, readable contrast, text alternatives and respect for reduced-motion settings."],
      ["Known limitations", "Any issues found in testing, listed openly with plans to fix them."],
      ["Testing", "How the website has been checked before launch. No conformance level is claimed until testing is complete."],
      ["Tell us about a problem", "If something doesn’t work for you, email hello@goodformwebco.com and we’ll do our best to help and fix it."],
    ],
  },
};


export const isLegalVisible = (key) => legalPages[key].status === "published" || showDrafts;
export const isLegalPublished = (key) => legalPages[key].status === "published";
