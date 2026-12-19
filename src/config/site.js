// Confirmed business information only. Nothing here is invented:
// no address, telephone number, ratings, reviews or affiliations.

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.goodformwebco.com"
).replace(/\/$/, "");

export const site = {
  name: "Goodform Web Co.",
  tagline: "Thoughtful websites. Built with purpose.",
  description:
    "Custom websites for small businesses from $100. Goodform Web Co. is based in Charlotte, NC, and builds around your existing tools with a fixed-price proposal.",
  email: "hello@goodformwebco.com",
  founder: "Matthew Courtney",
  basedIn: "Charlotte, NC",
  replyTime: "We typically reply within two business days.",
  ogImage: {
    url: "/images/og/goodform-og.png",
    width: 1200,
    height: 630,
    alt: "Goodform Web Co.: custom websites for small businesses",
  },
  logo: "/branding/horizontal/horizontal-light.svg",
};

export const socialLinks = [
  {
    name: "LinkedIn",
    label: "Visit Goodform Web Co. on LinkedIn (opens in a new tab)",
    href: "https://www.linkedin.com/company/goodform-web-co/",
    icon: "linkedin",
  },
  {
    name: "Instagram",
    label: "Visit @goodformwc on Instagram (opens in a new tab)",
    href: "https://www.instagram.com/goodformwc/",
    icon: "instagram",
  },
  {
    name: "Facebook",
    label: "Visit goodformwebco on Facebook (opens in a new tab)",
    href: "https://www.facebook.com/goodformwebco",
    icon: "facebook",
  },
];

// Draft content (unreviewed legal pages, unpublished articles, labelled
// placeholders and review notes) is shown in local development and when
// SHOW_DRAFT_CONTENT=true, never in a normal production build.
export const showDrafts =
  process.env.NODE_ENV !== "production" ||
  process.env.SHOW_DRAFT_CONTENT === "true";
