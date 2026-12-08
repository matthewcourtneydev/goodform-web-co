import { illustrations } from "./media";

// The four services (owner decision D-2/D-3), in navigation order.
export const services = [
  {
    slug: "website-design",
    href: "/services/website-design",
    title: "Website Design",
    summary: "Custom websites for new and growing businesses.",
    shelf: {
      image: illustrations.servicesHero,
      alt: "The Goodform otter building a website at a workbench",
    },
  },
  {
    slug: "custom-development",
    href: "/services/custom-development",
    title: "Custom Development",
    summary: "Booking, schedules, directories and tools built around how you work.",
    shelf: {
      image: illustrations.whatDevelopment,
      alt: "The Goodform otter working on code at a laptop",
    },
  },
  {
    slug: "website-redesign",
    href: "/services/website-redesign",
    title: "Website Redesign",
    summary: "A fresh website that reflects your business today.",
    shelf: {
      image: illustrations.whatBranding,
      alt: "The Goodform otter painting at an easel",
    },
  },
  {
    slug: "hosting-and-support",
    href: "/services/hosting-and-support",
    title: "Hosting & Support",
    summary: "Hosting at cost, and help when you need it. No subscription.",
    shelf: {
      image: illustrations.whatSupport,
      alt: "The Goodform otter on a support call with a laptop",
    },
  },
];

// Public price ranges (owner decision D-1, 2026-12-03). Ranges are a guide,
// not packages, minimums or maximums. Add-on prices stay internal.
export const priceRanges = [
  {
    id: "simple",
    title: "Simple website",
    description:
      "A focused site of one page or a few sections: who you are, what you offer and how to reach you.",
    suits: "A new business, a single service or an event. One page or a few sections.",
    range: "$500–$750",
  },
  {
    id: "small-business",
    title: "Small-business website",
    description:
      "A complete website of several pages, built around your services, your work and how customers contact or book you.",
    suits: "Most established small businesses: services, work, about, contact and booking.",
    range: "$750–$1,500",
  },
  {
    id: "expanded",
    title: "Expanded business website",
    description: "More pages and content, reusable page templates and room to grow.",
    suits: "Businesses with more to say: more pages, reusable templates, room to grow.",
    range: "$1,500–$2,500",
  },
  {
    id: "custom",
    title: "Custom solutions",
    description:
      "Booking, schedules, directories, storefronts and tools built around how your business works.",
    suits: "Booking, schedules, directories, storefronts, member areas and custom tools.",
    range: "Individually quoted",
    quoted: true,
  },
];

// Summary line used on service pages.
export const typicalWebsiteRange = "$500–$2,500";

// The four-step process (confirmed). `detail` is the homepage wording;
// `short` is used on service pages.
export const processSteps = [
  {
    title: "We Talk",
    detail:
      "A relaxed conversation about your business, your customers and what your website needs to do. Then you get a clear, fixed-price proposal.",
    short:
      "We learn about your business and what the website needs to do, then send a fixed-price proposal.",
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
