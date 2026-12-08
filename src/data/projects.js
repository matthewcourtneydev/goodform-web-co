import { projectImage, projectSocialImage } from "./media";

// Portfolio and case studies. Facts come from the owner's confirmed decisions
// (D-7, D-8) and the project source code. No outcomes, metrics or reviews.
// `colors` are each client's own palette, used inside the case-study
// presentation only; Goodform's header, type and footer never change.

export const projects = [
  {
    slug: "forest-hills-chiropractic",
    folder: "forest-hills",
    name: "Forest Hills Chiropractic",
    nameLines: ["Forest Hills", "Chiropractic"],
    place: "Pittsburgh, PA",
    kind: "Website redesign",
    status: "Live",
    year: "2026",
    url: "https://fhchiropractic.com",
    region: "pittsburgh",
    short:
      "A redesign for an established Pittsburgh chiropractic practice, rebuilt around the practice as it is today: clear paths to services and conditions, real practice photography and an easy route to booking.",
    // Featured Work (homepage): the need, the answer and its practical value. No results or metrics.
    feature: {
      need: "After an ownership transition, the practice needed a website that reflects who it is now, where new patients can understand the care on offer and book without hunting for the link.",
      built: "Separate Services and Conditions pages, real photography of the practice, and a dedicated Booking page with booking links throughout.",
      value: "Patients find the care that applies to them and move straight on to booking, in the scheduling system the practice already uses.",
    },
    colors: { bg: "#2f3d4c", deep: "#243140", ink: "#202d3c", soft: "#f7f4ef", accent: "#d6b56e", on: "#f7f4ef" },
    accentNeedsDarkening: true,
    caseStudy: {
      metaDescription:
        "How Goodform Web Co. redesigned the website of an established Pittsburgh chiropractic practice, with clear patient journeys and easy booking.",
      summary:
        "A redesign for an established Pittsburgh chiropractic practice, built around the practice as it is today.",
      brief: [
        "Forest Hills Chiropractic had a strong reputation and a loyal patient community. After an ownership transition, the practice needed a website that reflected who it is now.",
        "New patients needed to understand the care on offer, get to know the provider and book without hunting for the link.",
      ],
      decisions: [
        ["An identity that fits the practice today", "A deep navy and warm gold palette, confident type and real photography of the practice, in place of generic imagery."],
        ["Clear patient journeys", "Separate Services and Conditions pages let patients find what applies to them, then move straight on to booking."],
        ["Booking that’s easy to find", "A dedicated Booking page and booking links throughout hand patients to the practice’s existing scheduling system."],
      ],
      features: [
        "A Booking page that hands off to the practice’s patient scheduling system (ChiroTouch)",
        "Services and Conditions pages, organized the way patients look for care",
        "An embedded location map",
        "Healthcare information and policy pages: Accessibility, HIPAA, Privacy, Terms and Legal",
        "Technical SEO: structured data for the practice and its services, and a sitemap",
        "Built with accessibility in mind, including reduced-motion support and accessible labels",
      ],
      did: ["Website redesign", "Design", "Development", "Responsive build", "Technical SEO"],
    },
  },
  {
    slug: "casa-de-fades",
    folder: "casa-de-fades",
    name: "Casa de Fades",
    nameLines: ["Casa de", "Fades"],
    place: "Rock Hill, SC",
    kind: "New website",
    status: "Live",
    year: "2026",
    url: "https://casadefades.com",
    region: "charlotte",
    short:
      "A bold, bilingual website for a Rock Hill barbershop: oversized editorial type, real haircut photography, a profile for each barber and booking in a tap, in English or Spanish.",
    // Featured Work (homepage): the need, the answer and its practical value. No results or metrics.
    feature: {
      need: "A shop with a big personality and customers who speak English and Spanish, who should be able to book with the barber they want.",
      built: "A language switch for the whole website, a profile and booking link for each barber, and real haircut photography in place of stock images.",
      value: "Every customer can read about services and book in the language they’re most comfortable with, and the website feels like the shop.",
    },
    colors: { bg: "#080808", deep: "#000000", ink: "#080808", soft: "#f7f5f1", accent: "#d71920", on: "#f7f5f1" },
    visitOnWhite: true,
    caseStudy: {
      metaDescription:
        "A bold, bilingual website for a Rock Hill barbershop, with barber profiles and booking in English or Spanish. Designed and built by Goodform Web Co.",
      summary:
        "A bold, bilingual website for a Rock Hill barbershop, with booking a tap away in English or Spanish.",
      brief: [
        "Casa de Fades has a big personality, and customers who speak English and Spanish.",
        "The website needed to feel like the shop, show real cuts, introduce each barber and make booking effortless in either language.",
      ],
      decisions: [
        ["Built for the shop’s customers", "A language switch changes the whole website between English and Spanish, so every visitor can read about services and book in the language they’re most comfortable with."],
        ["Editorial type, real cuts", "Oversized editorial typography and a black-and-red palette carry the shop’s confidence, while real haircut photography does the persuading."],
        ["Every barber, front and center", "Each barber has a profile with their own booking link, so customers can book with the barber they want."],
      ],
      features: [
        "An English and Spanish language switch across the whole website",
        "Three barber profiles, each linking to that barber’s own Booksy page",
        "Shop booking links from the header, services and contact sections",
        "A custom illustrated location map, with a link to directions",
        "A gallery of real haircut photography",
        "Scroll animation that respects reduced-motion settings",
        "Technical SEO: structured data with opening hours and booking, and a sitemap",
      ],
      did: ["New website", "Design", "Development", "Bilingual content setup", "Responsive build", "Technical SEO"],
    },
  },
  {
    slug: "alexandria-hair-studios",
    folder: "alexandria-hair",
    name: "Alexandria Hair Studios",
    nameLines: ["Alexandria", "Hair Studios"],
    place: "Charlotte, NC",
    kind: "New website",
    status: "Completed — awaiting launch",
    year: "2026",
    url: null, // Not live yet (D-8): no Visit Website action.
    region: "charlotte",
    short:
      "An editorial website for a Charlotte stylist, with a lookbook, guidance for new clients and a curated product storefront.",
    // Featured Work (homepage): the need, the answer and its practical value. No results or metrics.
    feature: {
      need: "A website as polished as the appointment itself: one that shows the stylist’s work and prepares new clients before their first visit.",
      built: "A Lookbook, New Clients and Policies pages, booking links to the studio’s booking site and the Hair Edit, a curated product page that links to her Amazon storefront.",
      value: "Once it launches, new clients will arrive knowing what to expect, and the products she recommends are one click away.",
    },
    colors: { bg: "#29211e", deep: "#181514", ink: "#211c1a", soft: "#f5f0e9", accent: "#e4bec5", on: "#f8f4ef" },
    accentNeedsDarkening: true,
    caseStudy: {
      metaDescription:
        "An editorial website for a Charlotte stylist, with a lookbook, new-client guidance and a curated product storefront. Completed and awaiting launch.",
      summary:
        "An editorial website for a Charlotte stylist, with a lookbook, new-client guidance and a curated product storefront.",
      brief: [
        "Alexandria Hair Studios needed a website as polished as the appointment itself.",
        "It had to show the stylist’s work, prepare new clients for their first visit and point them to the products she recommends.",
      ],
      decisions: [
        ["Editorial luxury", "Elegant display type, a black-and-blush palette and generous photography make the website feel like the salon experience."],
        ["Ready before the first visit", "New Clients and Policies pages answer the questions a first appointment raises, before anyone books."],
        ["A lookbook, not a grid", "A dedicated Lookbook presents the stylist’s work like a portfolio."],
      ],
      features: [
        "Booking links that hand off to the studio’s own booking site (Square)",
        "The Hair Edit: a curated product storefront that connects visitors with the stylist’s recommended products through her Amazon storefront. Purchases happen on Amazon, not on this website.",
        "Lookbook, New Clients and Policies pages",
        "Built with accessibility in mind, including reduced-motion support",
      ],
      did: ["New website", "Design", "Development", "Responsive build"],
      note: "Before launch: structured data and a sitemap are planned as technical SEO tasks once the custom domain is live.",
    },
  },
  {
    slug: "sun-sisters",
    folder: "sun-sisters",
    name: "Sun Sisters",
    nameLines: ["Sun", "Sisters"],
    place: "Charlotte, NC",
    kind: "New website",
    status: "Live",
    year: "2026",
    url: "https://sunsistersspraytanning.com",
    region: "charlotte",
    short:
      "A warm, soft-toned website that gives a new, sister-owned Charlotte mobile spray tanning business a polished online presence as it gets ready to launch.",
    // Featured Work (homepage): the need, the answer and its practical value. No results or metrics.
    feature: {
      need: "A new business still getting established, which needed to look as professional as the service it’s building.",
      built: "Service sections, a clear explanation of how mobile appointments will work, and a layout ready for professional photography and online booking.",
      value: "The business has a polished presence now, with room to switch on booking and new photography when it’s ready. Booking isn’t active yet.",
    },
    colors: { bg: "#e9ddcc", deep: "#d9c7ae", ink: "#3b3129", soft: "#f7f1e8", accent: "#b7865a", on: "#3b3129" },
    light: true,
    caseStudy: {
      metaDescription:
        "A warm, polished website for a new, sister-owned mobile spray tanning business in Charlotte, NC, built and ready to grow with the business.",
      summary:
        "A warm, polished online presence for a new, sister-owned mobile spray tanning business in Charlotte.",
      brief: [
        "Sun Sisters is a new business that’s still getting established.",
        "The owners needed a website that looks as professional as the service they’re building, and that can grow with them as they prepare to launch.",
      ],
      decisions: [
        ["Soft, boutique warmth", "A soft neutral palette, elegant typography and lifestyle imagery suit a personal, mobile service."],
        ["Explaining a mobile service", "Service sections and a clear explanation of how appointments will work, because the service comes to the client."],
        ["Ready to grow", "Sections are ready for professional photography and online booking when the business is ready for them."],
      ],
      features: [
        "A responsive website, built and deployed",
        "Service sections and an explanation of how appointments will work",
        "Online booking: planned, not yet active",
        "Photography: current images are placeholders until professional photos are ready",
      ],
      did: ["New website", "Design", "Development", "Responsive build"],
      note: "The business is still preparing to launch. Booking isn’t active yet, and new photography will update the presentation.",
      featuresHeading: "What’s built, and what’s next",
      featuresIntro: "The website is built and live. Some features are waiting on the business, and we say so.",
    },
  },
  {
    slug: "united-training-facility",
    folder: "united-training",
    name: "United Training Facility",
    nameLines: ["United Training", "Facility"],
    place: "Athens, PA",
    kind: "New website",
    status: "Live",
    year: "2026",
    url: "https://unitedtrainingfacility.com",
    region: "valley",
    short:
      "A high-energy website for an Athens, PA wrestling facility, with a schedule that updates itself from the facility’s Google Calendar and clear paths for athletes and families.",
    // Featured Work (homepage): the need, the answer and its practical value. No results or metrics.
    feature: {
      need: "Training times that athletes and families can trust, without a second schedule for the staff to keep up to date.",
      built: "A schedule that reads straight from the facility’s Google Calendar, and paths to coaches, the schedule and joining from the home page.",
      value: "Staff update the calendar they already use, and the website stays in step with it.",
    },
    colors: { bg: "#0b2f63", deep: "#050505", ink: "#050505", soft: "#f5f5f5", accent: "#145fc2", on: "#f5f5f5" },
    visitOnWhite: true,
    caseStudy: {
      metaDescription:
        "A high-energy website for an Athens, PA wrestling facility, with a schedule that reads from the facility’s Google Calendar. By Goodform Web Co.",
      summary:
        "A high-energy website for an Athens, PA wrestling facility, with a schedule that updates itself.",
      brief: [
        "United Training Facility serves wrestlers and their families.",
        "The website needed to capture the energy of the room, make training times easy to trust and give athletes and parents clear next steps, without adding a second schedule for the staff to maintain.",
      ],
      decisions: [
        ["The energy of the room", "Strong condensed type, a black-and-blue palette and real wrestling imagery."],
        ["One schedule, managed in one place", "The website schedule reads straight from the facility’s Google Calendar, so a change in the calendar shows up on the website."],
        ["Clear paths for athletes and families", "Coaches, the schedule and joining are each one step from the home page."],
      ],
      features: [
        "A schedule that reads from the facility’s Google Calendar",
        "Membership plans and member login that hand off to the facility’s member platform (PushPress)",
        "Coaches, Schedule, Join the Room and Contact pages",
        "Technical SEO: structured data for the facility and a sitemap",
      ],
      did: ["New website", "Design", "Development", "Calendar integration", "Responsive build", "Technical SEO"],
      calendar: true,
    },
  },
];

export const getProject = (slug) => projects.find((project) => project.slug === slug);

export const projectHref = (project) => `/work/${project.slug}`;

export const isLive = (project) => project.status === "Live";

export const nextProject = (project) => {
  const index = projects.findIndex((item) => item.slug === project.slug);
  return projects[(index + 1) % projects.length];
};

export const shot = (project, file) => projectImage(project.folder, file);

export const socialImage = (project) => projectSocialImage(project.folder);
