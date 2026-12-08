// Intrinsic sizes of images in /public, so next/image can reserve space and
// pick sensible source sizes. Layout aspect ratios are set in CSS, so small
// differences between projects' screenshot sizes don't affect the design.
// Update these if an image is replaced with one of a different shape.

// The .webp files below are real WebP derivatives (2026-12-05 remediation,
// PERF-01); the original PNGs are in artwork/originals/.
const ill = (name, width, height) => ({
  src: `/images/illustrations/${name}.webp`,
  width,
  height,
});

export const illustrations = {
  aboutHero: ill("about-hero", 902, 706),
  contactHero: ill("contact-hero", 814, 645),
  otterAtDesk: ill("otter-at-desk", 982, 687),
  otterSwimming: ill("otter-swimming", 1711, 919),
  servicesHero: ill("services-hero", 1054, 856),
  whatBranding: ill("what-branding", 1536, 1024),
  whatDevelopment: ill("what-development", 1536, 1024),
  whatSupport: ill("what-support", 1536, 1024),
  workHero: ill("work-hero", 1072, 801),
};

// Owner-supplied illustrations (2026-12-05). The PNGs in /public are the
// original files, unmodified (copies of artwork/originals); next/image serves
// resized AVIF/WebP versions. Unused alternatives stay in artwork/originals.
const png = (dir, name, width, height) => ({
  src: `/images/illustrations/${dir}/${name}.png`,
  width,
  height,
});

export const artworkAssets = {
  designedToStandApart: png("home", "designed-to-stand-apart", 1680, 1000),
  builtWithPurpose: png("home", "built-with-purpose", 1568, 1003),
  sendUsYourIdea: png("shared", "send-us-your-idea", 1200, 1310),
  completeToolkit: png("services", "complete-toolkit", 1600, 1150),
  websiteDesign: png("services", "website-design", 1600, 1200),
  customDevelopment: png("services", "custom-development-puzzle", 1600, 1200),
  websiteRedesign: png("services", "website-redesign", 1600, 1200),
  hostingSupport: png("services", "hosting-support", 1600, 1200),
  cohesiveBrand: png("services", "cohesive-brand", 1600, 1050),
  cdHero1: png("custom-development", "cd-hero-1-calendar-clock", 960, 960),
  cdHero2: png("custom-development", "cd-hero-2-updated-schedule", 960, 960),
  cdHero3: png("custom-development", "cd-hero-3-calendar-integration", 960, 960),
  cdConcept1: png("custom-development", "cd-concept-1-membership-directory", 1500, 925),
  cdConcept2: png("custom-development", "cd-concept-2-product-storefront", 1500, 925),
  cdConcept3: png("custom-development", "cd-concept-3-material-calculator", 1500, 925),
  cdConcept4: png("custom-development", "cd-concept-4-admin-dashboard", 1500, 925),
  lookingCloser: png("website-redesign", "looking-closer", 1536, 1024),
  serviceBusinessRedesign: png("website-redesign", "service-business-redesign", 1536, 1024),
  hostingAndSupport: png("hosting", "hosting-and-support", 1590, 1380),
  aboutBuiltWithCare: png("about", "about-hero-built-with-care", 1254, 1254),
  charlotteSkyline: png("locations", "charlotte-skyline", 1254, 1254),
  athens: png("locations", "athens-illustration", 1254, 1254),
  aboutBuiltWithCare: png("about", "about-hero-built-with-care", 1254, 1254),
aboutStory: png("about", "about-story", 1312, 1199),
charlotteSkyline: png("locations", "charlotte-skyline", 1254, 1254),
athens: png("locations", "athens-illustration", 1254, 1254),
};

export const branding = {
  logo: { src: "/branding/horizontal/horizontal-light.svg", width: 2742, height: 781 },
  otter: { src: "/branding/icon/otter-dark.svg", width: 1889, height: 1665 },
  wordmarkCream: { src: "/branding/wordmark/wordmark-cream.svg", width: 2048, height: 1535 },
};

// Project screenshots share a set of file names per project folder. These are
// real WebP derivatives (2026-12-05 remediation, PERF-01); desktop screenshots
// are 2,400 px wide. The full-resolution PNG originals are in
// artwork/originals/projects/.
const SIZES = {
  "case-study-main": [1752, 897],
  "case-study-mobile": [1750, 899],
  desktop: [2400, 1286],
  "desktop-2": [2400, 1226],
  "desktop-3": [2400, 1226],
  "laptop-mobile": [1711, 919],
};

export function projectImage(folder, file) {
  const [width, height] = SIZES[file];
  return { src: `/images/projects/${folder}/${file}.webp`, width, height };
}

// 1200x630 JPEG for link previews (Open Graph / X), cropped from the top of the
// desktop screenshot (SEO-01). Add one for each new case study.
export function projectSocialImage(folder) {
  return { src: `/images/projects/${folder}/og.jpg`, width: 1200, height: 630 };
}
