import { illustrations } from "./media";

// The four services (owner decision D-2/D-3), in navigation order.
export const services = [
  {
    slug: "website-design",
    href: "/services/website-design",
    title: "Website Design",
    summary: "Affordable, custom websites that feel like your business.",
    shelf: {
      image: illustrations.servicesHero,
      alt: "The Goodform otter building a website at a workbench",
    },
  },
  {
    slug: "custom-development",
    href: "/services/custom-development",
    title: "Custom Development",
    summary: "Connect the tools you already use, or build something new when you need it.",
    shelf: {
      image: illustrations.whatDevelopment,
      alt: "The Goodform otter working on code at a laptop",
    },
  },
  {
    slug: "website-redesign",
    href: "/services/website-redesign",
    title: "Website Redesign",
    summary: "A fresh website that keeps the tools and content that already work.",
    shelf: {
      image: illustrations.whatBranding,
      alt: "The Goodform otter painting at an easel",
    },
  },
  {
    slug: "hosting-and-support",
    href: "/services/hosting-and-support",
    title: "Hosting & Support",
    summary: "Hosting at cost, with help after launch. No required subscription.",
    shelf: {
      image: illustrations.whatSupport,
      alt: "The Goodform otter on a support call with a laptop",
    },
  },
];

// Public starting prices. Every project receives a fixed-price proposal.
// Keep specialized development individually scoped rather than listing add-ons.
export const websiteStartingPrice = "$100";
export const priceRanges = [
  {
    id: "simple",
    title: "Single-page website",
    description:
      "A custom page introducing your business, services and how to get in touch, book or order.",
    suits: "A small shop, a new business or a business with a simple online presence.",
    range: websiteStartingPrice,
  },
  {
    id: "small-business",
    title: "Multi-page website",
    description:
      "Separate pages for your services, about, work and contact, connected to the tools you already use.",
    suits: "Businesses that need more room to explain their services or show their work.",
    range: "$250",
  },
  {
    id: "expanded",
    title: "Expanded business website",
    description: "A more extensive website with dedicated service pages, richer content and more involved navigation.",
    suits: "Established businesses with many services or more information to organize.",
    range: "$500",
  },
  {
    id: "custom",
    title: "Custom development",
    description:
      "Specialized integrations and features where existing software doesn't cover your needs.",
    suits: "Projects with unique functionality or more complex requirements.",
    range: "Individually quoted",
    quoted: true,
  },
];

// The four-step process (confirmed). `detail` is the homepage wording;
// `short` is used on service pages.
export const processSteps = [
  {
    title: "We Talk",
    detail:
      "A relaxed conversation about your business, your customers and the tools you already use. Then you get a clear, fixed-price proposal.",
    short:
      "We learn about your business and existing tools, then send a fixed-price proposal.",
  },
  {
    title: "Plan & Design",
    detail:
      "We plan the pages and content together, then design your website and refine it with your feedback.",
    short: "We plan the pages and content, then design and refine the site with you.",
  },
  {
    title: "Build & Refine",
    detail:
      "We build it to be fast and responsive, with technical SEO set up as standard, and review it with you before launch.",
    short: "We build it, set up technical SEO and review everything with you.",
  },
  {
    title: "Launch",
    detail:
      "We take your website live and hand over what’s yours. If you need help later, we’re here.",
    short: "We take it live and hand over what’s yours.",
  },
];
