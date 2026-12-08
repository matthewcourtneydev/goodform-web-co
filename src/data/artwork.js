// Artwork requirements register (consolidated refinement, 2026-12-04).
//
// One entry per image that is new, or that replaces an existing one. The page
// layouts reserve each slot (components/ui/ArtSlot) with the ratio below, so
// the compositions are final before any artwork is made. What each image
// should depict is NOT decided here; it is reviewed section by section.
//
// kind:       Illustration · Photograph · Diagram · Article cover · Project presentation
// ratio:      CSS aspect ratio of the reserved area (width / height)
// desktop / mobile: the space available at 1440px and 390px wide
// background: colours immediately around the image
// layering:   transparency, overlap or blending the artwork has to allow for
// current:    an existing asset standing in for now (temporary), or null
// note:       the current asset's status, and why a new image is needed
//
// docs/ARTWORK_REGISTER.md is generated from this file (npm run register).

import { artworkAssets as A, illustrations } from "./media.js";

const entries = [
  // ——— Homepage ———
  {
    id: "HOME-SVC-1",
    page: "Homepage",
    section: "What We Do: Website Design",
    kind: "Illustration",
    purpose:
      "Introduce the Website Design service at a glance, in the Goodform mascot style.",
    placement:
      "First of four shelf illustrations; stands on the curved cream / forest boundary above the service title.",
    ratio: "4 / 3",
    desktop: "about 290 × 218 px (one of four equal columns)",
    mobile: "about 270 × 203 px, single column",
    background:
      "Cream above the shelf curve, forest below; the image straddles the boundary.",
    layering:
      "Transparent background with its own ground shadow, legible on cream and forest. Same scale, ground line and visual weight as the other three.",
    current: illustrations.servicesHero,
    note: "Temporary: the same artwork is the Services & Pricing hero. The otter must stay consistent with the original Goodform mascot.",
  },
  {
    id: "HOME-SVC-2",
    page: "Homepage",
    section: "What We Do: Custom Development",
    kind: "Illustration",
    purpose: "Introduce the Custom Development service at a glance.",
    placement: "Second shelf illustration.",
    ratio: "4 / 3",
    desktop: "about 290 × 218 px",
    mobile: "about 270 × 203 px",
    background: "Cream above the shelf curve, forest below.",
    layering: "As HOME-SVC-1.",
    current: illustrations.whatDevelopment,
    note: "Temporary.",
  },
  {
    id: "HOME-SVC-3",
    page: "Homepage",
    section: "What We Do: Website Redesign",
    kind: "Illustration",
    purpose: "Introduce the Website Redesign service at a glance.",
    placement: "Third shelf illustration.",
    ratio: "4 / 3",
    desktop: "about 290 × 218 px",
    mobile: "about 270 × 203 px",
    background: "Cream above the shelf curve, forest below.",
    layering: "As HOME-SVC-1.",
    current: illustrations.whatBranding,
    note: "Temporary: the current image (an otter painting at an easel) was drawn for branding, not redesign.",
  },
  {
    id: "HOME-SVC-4",
    page: "Homepage",
    section: "What We Do: Hosting & Support",
    kind: "Illustration",
    purpose: "Introduce the Hosting & Support service at a glance.",
    placement: "Fourth shelf illustration.",
    ratio: "4 / 3",
    desktop: "about 290 × 218 px",
    mobile: "about 270 × 203 px",
    background: "Cream above the shelf curve, forest below.",
    layering: "As HOME-SVC-1.",
    current: illustrations.whatSupport,
    note: "Temporary; also the Hosting & Support hero today.",
  },
  {
    id: "HOME-WHY",
    page: "Homepage",
    section: "Why Goodform?",
    kind: "Illustration",
    purpose:
      "Show a website that stands apart from template look-alikes, beside the case for choosing Goodform.",
    placement:
      "Left column, under the introduction, filling the space beside the reasons.",
    ratio: "1680 / 1000",
    desktop: "about 480 × 286 px",
    mobile: "about 340 × 202 px, between the introduction and the reasons",
    background: "Sage.",
    layering: "Transparent.",
    current: null,
    note: "New placement (2026-12-05) for the supplied designed-to-stand-apart illustration.",
  },
  {
    id: "HOME-RIVER-OTTER",
    page: "Homepage",
    section: "Our Process: river",
    kind: "Illustration",
    purpose: "The swimming otter travelling along the process river (AS-1).",
    placement:
      "On the river, midway between milestones 2 and 3; positioned from the river's centre line.",
    ratio: "1.6 / 1",
    desktop: "120–170 px wide",
    mobile: "Not shown (the river runs vertically beside the steps)",
    background: "Forest river with a sage bank, on cream.",
    layering:
      "Transparent; the lower body may sit in the water (forest). Must read on forest. The river geometry does not depend on it.",
    current: null,
    note: "The existing swimming otter has a cream background and cannot sit on the forest river. The draft transparent cut-out is not approved.",
  },
  {
    id: "HOME-PRICE",
    page: "Homepage",
    section: "Services & Pricing",
    kind: "Illustration",
    purpose:
      "Give the pricing section a visual anchor that relates to a clear, fixed-price proposal.",
    placement:
      "Left column under the actions, bottom-aligned, balancing the price ledger.",
    ratio: "5 / 4",
    desktop: "about 420 × 336 px",
    mobile: "about 300 × 240 px, after the ledger",
    background: "Paper.",
    layering: "Transparent background with its own ground shadow.",
    current: illustrations.otterAtDesk,
    note: "Temporary: the otter-at-desk illustration is also used on About and Website Design.",
  },
  {
    id: "HOME-CT",
    page: "Homepage",
    section: "Start a Project (contact)",
    kind: "Illustration",
    purpose:
      "A taller illustration that makes starting a project feel easy and personal.",
    placement:
      "Left (forest) column, below the introduction, bottom-aligned with the form.",
    ratio: "4 / 5",
    desktop: "up to 380 × 475 px",
    mobile: "200 × 250 px beside the introduction",
    background: "Forest.",
    layering:
      "Transparent; must read on forest (light outlines or a cream ground shadow).",
    current: illustrations.contactHero,
    note: "Temporary: the current landscape image (otter on the phone) does not fill a portrait area and is also the Contact page image.",
  },

  // ——— Services & Pricing ———
  {
    id: "SVC-HERO",
    page: "Services & Pricing",
    section: "Hero",
    kind: "Illustration",
    purpose:
      "Represent the range of Goodform's services, distinct from the homepage shelf artwork.",
    placement:
      "Right of the hero text, overlapping the forest service index below.",
    ratio: "5 / 4",
    desktop: "about 460 × 368 px",
    mobile: "about 300 × 240 px, under the hero text",
    background: "Cream, with its base over the forest index band.",
    layering:
      "Transparent; the base may overlap the forest band, so the lower edge must read on forest.",
    current: illustrations.servicesHero,
    note: "Temporary: repeats the homepage Website Design shelf illustration.",
  },
  ...[
    "Website Design",
    "Custom Development",
    "Website Redesign",
    "Hosting & Support",
  ].map((name, i) => ({
    id: `SVC-IDX-${i + 1}`,
    page: "Services & Pricing",
    section: `Service index: ${name}`,
    kind: "Illustration",
    purpose: `A small spot illustration for ${name}, so the index doesn't rely on the homepage artwork.`,
    placement: "Above the service title in the forest index band.",
    ratio: "1 / 1",
    desktop: "120 × 120 px",
    mobile: "88 × 88 px beside the title",
    background: "Forest.",
    layering:
      "Transparent; a set of four with one line weight, drawn to read on forest.",
    current: null,
    note: "New placement.",
  })),
  {
    id: "SVC-MORE",
    page: "Services & Pricing",
    section: "Also available: supporting brand assets panel",
    kind: "Illustration",
    purpose:
      "Show supporting brand assets (logo refinement, colour, social graphics) as an add-on, not a full branding package.",
    placement:
      "Top of the light panel with the forest border, breaking out above it.",
    ratio: "4 / 3",
    desktop: "about 300 × 225 px",
    mobile: "about 240 × 180 px",
    background: "Paper panel with a forest border, on sand.",
    layering: "Transparent; the top third sits above the panel edge on sand.",
    current: illustrations.whatBranding,
    note: "Temporary: repeats the homepage shelf illustration.",
  },

  // ——— Website Design ———
  {
    id: "WD-CLOSE",
    page: "Website Design",
    section: "Closing call to action",
    kind: "Illustration",
    purpose: "Close the page with an image about designing a website together.",
    placement: "Right of the closing message.",
    ratio: "4 / 3",
    desktop: "about 320 × 240 px",
    mobile: "about 220 × 165 px, under the message",
    background: "Light sage.",
    layering: "Transparent.",
    current: illustrations.otterAtDesk,
    note: "Temporary: also used on About and the homepage pricing area.",
  },

  // ——— Custom Development ———
  {
    id: "CD-HERO",
    page: "Custom Development",
    section: "Hero: business needs → website → tools",
    kind: "Diagram",
    purpose:
      "Show how custom development connects a business need, the website feature that answers it and the tool the business already uses. Built from the United Training Facility example.",
    placement:
      "Right of the hero text; three linked stations on one flowing path.",
    ratio: "1 / 1.05",
    desktop:
      "about 520 × 545 px for the whole diagram; each station image about 120 × 120 px",
    mobile: "full width, stations stacked, about 340 px wide",
    background: "Forest.",
    layering:
      "The connecting path and labels are code; only the three station images (CD-HERO-1 to 3) are artwork, transparent, on forest.",
    current: null,
    note: "Composition and hierarchy are built; the final illustrations or diagram style are for the artwork review.",
  },
  ...[
    "The business need",
    "The website feature",
    "The tool you already use",
  ].map((name, i) => ({
    id: `CD-HERO-${i + 1}`,
    page: "Custom Development",
    section: `Hero diagram station ${i + 1}: ${name}`,
    kind: "Illustration",
    purpose: `${name}, for the hero diagram.`,
    placement: "Inside the station circle.",
    ratio: "1 / 1",
    desktop: "about 112 × 112 px",
    mobile: "about 84 × 84 px",
    background: "Cream disc on forest.",
    layering: "Transparent, sized to sit inside a circle.",
    current: null,
    note: "New placement.",
  })),
  {
    id: "CD-CLOSE",
    page: "Custom Development",
    section: "Closing call to action",
    kind: "Illustration",
    purpose:
      "Close the page with an image about making a business process easier.",
    placement: "Right of the closing message.",
    ratio: "4 / 3",
    desktop: "about 320 × 240 px",
    mobile: "about 220 × 165 px",
    background: "Light sage.",
    layering: "Transparent.",
    current: illustrations.whatDevelopment,
    note: "Temporary: repeats the homepage shelf illustration.",
  },
  ...[
    "A membership directory for a business association",
    "A product storefront for a specialty producer",
    "A material calculator for a landscaping supplier",
    "An admin workflow for a small business",
  ].map((name, i) => ({
    id: `CD-CONCEPT-${i + 1}`,
    page: "Custom Development",
    section: `Ideas we've explored: ${name}`,
    kind: "Project presentation",
    purpose:
      "An illustrative, anonymised presentation of the concept (PM-2). Not a screenshot of a client project.",
    placement: "Top of the concept card.",
    ratio: "1500 / 925",
    desktop: "about 290 × 179 px each",
    mobile: "full width",
    background: "Forest.",
    layering:
      "Card-like illustration with its own cream panel; transparent corners.",
    current: null,
    note: "Existing register item PM-2: illustrated rather than photographed, so no business is identified.",
  })),

  // ——— Website Redesign ———
  {
    id: "RD-WHY",
    page: "Website Redesign",
    section: "Signs it might be time",
    kind: "Illustration",
    purpose:
      "Communicate the value of a redesign: keeping what works while making the site fit the business today. Not a before / after of a real client.",
    placement: "Left column beside the list of signs.",
    ratio: "4 / 3",
    desktop: "about 360 × 270 px",
    mobile: "about 280 × 210 px, under the introduction",
    background: "Cream.",
    layering: "Transparent.",
    current: null,
    note: "New placement. Fabricated before / after screenshots are not allowed.",
  },
  {
    id: "RD-CLOSE",
    page: "Website Redesign",
    section: "Closing call to action",
    kind: "Illustration",
    purpose:
      "Close the page with an image about refreshing an existing website.",
    placement: "Right of the closing message.",
    ratio: "4 / 3",
    desktop: "about 320 × 240 px",
    mobile: "about 220 × 165 px",
    background: "Light sage.",
    layering: "Transparent.",
    current: illustrations.whatBranding,
    note: "Temporary: the easel image was drawn for branding.",
  },
  {
    id: "RD-CONCEPT",
    page: "Website Redesign",
    section: "A service business redesign (concept)",
    kind: "Project presentation",
    purpose: "Anonymised imagery for the redesign concept (PM-2).",
    placement: "Beside the concept description.",
    ratio: "16 / 10",
    desktop: "about 560 × 350 px",
    mobile: "full width",
    background: "Cream.",
    layering: "None.",
    current: null,
    note: "Existing register item PM-2.",
  },

  // ——— Hosting & Support ———
  {
    id: "HS-HERO",
    page: "Hosting & Support",
    section: "Hero",
    kind: "Illustration",
    purpose:
      "Represent hosting in the client's name or at cost, and help when it's needed, without implying a subscription or guaranteed response times.",
    placement:
      "Right of the hero text on a sage organic shape that runs into the forest band below.",
    ratio: "1 / 1",
    desktop: "about 440 × 440 px",
    mobile: "about 280 × 280 px, under the hero text",
    background: "Sage shape on cream.",
    layering: "Transparent; may overlap the edge of the sage shape.",
    current: illustrations.whatSupport,
    note: "Temporary: repeats the homepage shelf illustration.",
  },

  // ——— Our Work ———
  {
    id: "WORK-HERO",
    page: "Our Work",
    section: "Hero",
    kind: "Illustration",
    purpose: "Introduce the portfolio.",
    placement: "Right of the hero text over the sage shape.",
    ratio: "4 / 3",
    desktop: "about 440 × 330 px",
    mobile: "about 300 × 225 px",
    background: "Sage shape on cream.",
    layering: "Transparent.",
    current: illustrations.workHero,
    note: "Existing artwork; keep or replace after the artwork review.",
  },

  // ——— About ———
  {
    id: "ABOUT-HERO",
    page: "About",
    section: "Hero",
    kind: "Illustration",
    purpose:
      "Introduce Matthew and how he works (illustration, not a photo, per the founder decision).",
    placement: "Right of the hero text over the sage shape.",
    ratio: "4 / 3",
    desktop: "about 460 × 345 px",
    mobile: "about 300 × 225 px",
    background: "Sage shape on cream.",
    layering: "Transparent.",
    current: illustrations.otterAtDesk,
    note: "Temporary: also used on Website Design and the homepage. A more specific creative direction is recommended (the founder's story).",
  },
  {
    id: "ABOUT-STORY",
    page: "About",
    section: "How Goodform started",
    kind: "Illustration",
    purpose:
      "Illustrate the founder's story: helping a friend replace a templated website.",
    placement: "Beside the story text.",
    ratio: "4 / 3",
    desktop: "about 340 × 255 px",
    mobile: "about 260 × 195 px, under the heading",
    background: "Paper.",
    layering: "Transparent.",
    current: null,
    note: "New placement, so the story section isn't text only.",
  },
  {
    id: "ABOUT-CLOSE",
    page: "About",
    section: "Closing call to action",
    kind: "Illustration",
    purpose: "Close the page with an invitation to talk.",
    placement: "Right of the closing message.",
    ratio: "4 / 3",
    desktop: "about 320 × 240 px",
    mobile: "about 220 × 165 px",
    background: "Light sage.",
    layering: "Transparent.",
    current: illustrations.contactHero,
    note: "Temporary: the Contact page image.",
  },

  // ——— Contact ———
  {
    id: "CONTACT-ART",
    page: "Contact",
    section: "Introduction (cream column)",
    kind: "Illustration",
    purpose: "A friendly image for getting in touch.",
    placement: "Left (cream) column under the next-step explanation.",
    ratio: "5 / 4",
    desktop: "about 360 × 288 px",
    mobile: "about 240 × 192 px",
    background: "Cream.",
    layering: "Transparent.",
    current: illustrations.contactHero,
    note: "Existing artwork; also the homepage contact image (HOME-CT), so one of the two should change.",
  },

  // ——— Charlotte ———
  {
    id: "CLT-PHOTO",
    page: "Charlotte, NC",
    section: "Hero",
    kind: "Illustration",
    purpose:
      "A recognisable Charlotte image that feels local and personal (AS-3): the Charlotte skyline in Goodform's illustration style.",
    placement:
      "Right of the hero text, whole, above the trough of the forest and sage bands. Same position as the Valley's Athens illustration.",
    ratio: "1 / 1",
    desktop: "about 400 × 400 px",
    mobile: "about 260 × 260 px, under the hero text",
    background: "Cream; the bands below.",
    layering: "Transparent; circular composition shown whole.",
    current: null,
    note: "Was a photograph placeholder; the owner supplied an illustration.",
  },

  // ——— The Valley ———
  {
    id: "VAL-ATHENS",
    page: "The Valley",
    section: "Hero",
    kind: "Illustration",
    purpose:
      "An illustration of Athens, PA, drawn from appropriate local references (the post office and historic downtown buildings).",
    placement:
      "Right of the hero text, in the same position as Charlotte's skyline, so the two location pages pair.",
    ratio: "1 / 1",
    desktop: "about 400 × 400 px",
    mobile: "about 260 × 260 px, under the hero text",
    background: "Cream; the bands below.",
    layering: "Transparent; circular composition shown whole.",
    current: null,
    note: "Replaces the photograph placeholder (AS-4): the owner chose an illustration.",
  },

  // ——— Resources and articles ———
  {
    id: "RES-HERO",
    page: "Resources",
    section: "Hero",
    kind: "Illustration",
    purpose: "Introduce the Resources section.",
    placement: "Right of the hero text.",
    ratio: "5 / 4",
    desktop: "about 380 × 304 px",
    mobile: "about 260 × 208 px",
    background: "Cream.",
    layering: "Transparent.",
    current: illustrations.aboutHero,
    note: "Temporary: the homepage founder illustration.",
  },
  ...[
    ["A1", "How much does a small-business website cost?"],
    ["A2", "Google can’t recommend what it can’t find"],
    ["A3", "Do you actually own your website?"],
  ].map(([code, title]) => ({
    id: `COVER-${code}`,
    page: "Resources and articles",
    section: `Article cover: ${title}`,
    kind: "Article cover",
    purpose: `Cover image for article ${code}, used on its card, the featured slot and Keep Reading.`,
    placement:
      "Top of the article card; the featured article uses the same image larger.",
    ratio: "3 / 2",
    desktop: "card about 400 × 267 px; featured about 640 × 427 px",
    mobile: "full width, about 350 × 233 px",
    background: "Cream or paper.",
    layering:
      "Full-bleed inside the card's rounded image area; no text in the image.",
    current: null,
    note: "New. One consistent cover style for every article.",
  })),
  // ——— Shared ———
  {
    id: "CTA-SHARED",
    page: "Shared (closing call to action)",
    section:
      "Closing call to action on Services & Pricing, Hosting & Support, Charlotte, The Valley, Resources and articles",
    kind: "Illustration",
    purpose:
      "The shared inquiry artwork of the closing call to action, for pages without a placement of their own.",
    placement:
      "Right of the closing message, rising into the band's curved top edge.",
    ratio: "1200 / 1310",
    desktop: "about 340 × 371 px",
    mobile: "about 200 × 218 px, above the message",
    background: "Light sage.",
    layering: "Transparent.",
    current: null,
    note: "New shared placement (2026-12-05).",
  },
];

// ——— Final artwork (owner-supplied illustrations, 2026-12-05) ———
// Placements filled with approved artwork. `final` replaces `current`; the
// slot then takes the artwork's own proportions and loses its preview tag.
// `alt` is empty where the illustration is decorative next to text that
// already says the same thing.
const S = "Owner-supplied illustration, 2026-12-05";
const finals = {
  "HOME-SVC-1": { art: A.websiteDesign, source: "website-design.png" },
  "HOME-SVC-2": {
    art: A.customDevelopment,
    source: "custom-development-puzzle.png",
  },
  "HOME-SVC-3": { art: A.websiteRedesign, source: "website-redesign.png" },
  "HOME-SVC-4": { art: A.hostingSupport, source: "hosting-support.png" },
  "HOME-WHY": {
    art: A.designedToStandApart,
    source: "designed-to-stand-apart.png",
  },
  "HOME-PRICE": { art: A.builtWithPurpose, source: "built-with-purpose.png" },
  "HOME-CT": { art: A.sendUsYourIdea, source: "send-us-your-idea.png" },
  "SVC-HERO": { art: A.completeToolkit, source: "complete-toolkit.png" },
  "SVC-IDX-1": { art: A.websiteDesign, source: "website-design.png" },
  "SVC-IDX-2": {
    art: A.customDevelopment,
    source: "custom-development-puzzle.png",
  },
  "SVC-IDX-3": { art: A.websiteRedesign, source: "website-redesign.png" },
  "SVC-IDX-4": { art: A.hostingSupport, source: "hosting-support.png" },
  "SVC-MORE": { art: A.cohesiveBrand, source: "cohesive-brand.png" },
  "WD-CLOSE": { art: A.sendUsYourIdea, source: "send-us-your-idea.png" },
  "CD-HERO-1": { art: A.cdHero1, source: "cd-hero-1-calendar-clock.png" },
  "CD-HERO-2": { art: A.cdHero2, source: "cd-hero-2-updated-schedule.png" },
  "CD-HERO-3": { art: A.cdHero3, source: "cd-hero-3-calendar-integration.png" },
  "CD-CONCEPT-1": {
    art: A.cdConcept1,
    source: "cd-concept-1-membership-directory.png",
  },
  "CD-CONCEPT-2": {
    art: A.cdConcept2,
    source: "cd-concept-2-product-storefront.png",
  },
  "CD-CONCEPT-3": {
    art: A.cdConcept3,
    source: "cd-concept-3-material-calculator.png",
  },
  "CD-CONCEPT-4": {
    art: A.cdConcept4,
    source: "cd-concept-4-admin-dashboard.png",
  },
  "CD-CLOSE": { art: A.sendUsYourIdea, source: "send-us-your-idea.png" },
  "RD-WHY": { art: A.lookingCloser, source: "looking-closer.png" },
  "RD-CONCEPT": {
    art: A.serviceBusinessRedesign,
    source: "service-business-redesign.png",
    alt: "Illustrated concept of a redesigned service-business website on a laptop and a phone",
  },
  "RD-CLOSE": { art: A.sendUsYourIdea, source: "send-us-your-idea.png" },
  "HS-HERO": { art: A.hostingAndSupport, source: "hosting-and-support.png" },
  "ABOUT-HERO": {
    art: A.aboutBuiltWithCare,
    source: "about-hero-built-with-care.png",
  },
  "ABOUT-STORY": { art: A.aboutStory, source: "about-story.png" },
  "ABOUT-CLOSE": { art: A.sendUsYourIdea, source: "send-us-your-idea.png" },
  "CTA-SHARED": { art: A.sendUsYourIdea, source: "send-us-your-idea.png" },
  "CLT-PHOTO": {
    art: A.charlotteSkyline,
    source: "charlotte-skyline.png",
    alt: "Illustration of the Charlotte skyline in a circle",
  },
  "VAL-ATHENS": {
    art: A.athens,
    source: "athens-illustration.png",
    alt: "Illustration of downtown Athens, with the post office and historic buildings",
  },
};

for (const entry of entries) {
  const done = finals[entry.id];
  if (!done) continue;
  entry.final = done.art;
  entry.source = done.source;
  entry.alt = done.alt ?? "";
  entry.ratio = `${done.art.width} / ${done.art.height}`;
  entry.note = `${S}: ${done.source}.`;
}

// Removed placements (owner, 2026-12-05): the page no longer has an image here.
export const retiredPlacements = {
  "WORK-HERO":
    "Our Work: the projects are the visual focus; the hero illustration was removed.",
  "CONTACT-ART":
    "Contact: the form is the visual focus; the illustration was removed.",
};
for (const id of Object.keys(retiredPlacements)) {
  const index = entries.findIndex((entry) => entry.id === id);
  if (index >= 0) entries.splice(index, 1);
}

export const artwork = Object.fromEntries(
  entries.map((entry) => [entry.id, entry])
);
export const artworkList = entries;
