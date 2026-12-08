import { hasAnalyticsConsent } from "./consent.js";

const VERCEL_ENV = process.env.NEXT_PUBLIC_VERCEL_ENV;

export const GA_DEBUG =
  !VERCEL_ENV &&
  process.env.NEXT_PUBLIC_GA_DEBUG === "true";

export const GA_ID =
  VERCEL_ENV === "production" || GA_DEBUG
    ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || ""
    : "";

export const EVENTS = {
  pageView: "page_view",
  ctaClick: "cta_click",
  serviceClick: "service_click",
  portfolioClick: "select_content",
  projectWebsiteClick: "project_website_click",
  formStart: "form_start",
  generateLead: "generate_lead",
  formError: "form_error",
  contactEmailClick: "contact_email_click",
  socialClick: "social_click",
};

const SLUG = /^[a-z0-9][a-z0-9_-]{0,59}$/;
const PATH = /^\/[a-z0-9\-/_]{0,99}$/i;

const oneOf = (...values) => (value) =>
  values.includes(value);

const slug = (value) => SLUG.test(value);
const path = (value) => PATH.test(value);

export const SERVICES = [
  "website-design",
  "custom-development",
  "website-redesign",
  "hosting-support",
  "other",
];

export const FORM_LOCATIONS = [
  "homepage",
  "contact_page",
];

export const ERROR_TYPES = [
  "validation",
  "turnstile",
  "unavailable",
  "rate_limited",
  "server",
  "network",
];

export const NETWORKS = [
  "instagram",
  "facebook",
  "linkedin",
];

export const PAGE_TYPES = [
  "home",
  "services",
  "service",
  "work",
  "case_study",
  "about",
  "contact",
  "location",
  "articles",
  "article",
  "legal",
  "other",
];

const SCHEMA = {
  page_view: {
    page_location: (v) => v.length <= 300,
    page_title: (v) => v.length <= 120,
    page_type: oneOf(...PAGE_TYPES),
  },

  cta_click: {
    cta_id: slug,
    cta_location: slug,
    cta_destination: path,
  },

  service_click: {
    service: oneOf(...SERVICES),
    cta_location: slug,
    cta_destination: path,
  },

  select_content: {
    content_type: oneOf("case_study"),
    item_id: slug,
    cta_location: slug,
  },

  project_website_click: {
    project_id: slug,
    cta_location: slug,
  },

  form_start: {
    form_location: oneOf(...FORM_LOCATIONS),
  },

  generate_lead: {
    form_location: oneOf(...FORM_LOCATIONS),
    service: oneOf(...SERVICES),
  },

  form_error: {
    form_location: oneOf(...FORM_LOCATIONS),
    error_type: oneOf(...ERROR_TYPES),
  },

  contact_email_click: {
    cta_location: slug,
  },

  social_click: {
    network: oneOf(...NETWORKS),
    cta_location: slug,
  },
};

const LOOKS_SENSITIVE =
  /@|%40|\d{7,}|[A-Za-z0-9_-]{40,}/;

let approvedPaths = new Set([
  "/",
  "/services",
  "/services/website-design",
  "/services/custom-development",
  "/services/website-redesign",
  "/services/hosting-and-support",
  "/work",
  "/about",
  "/contact",
  "/charlotte-nc",
  "/the-valley",
  "/privacy",
]);

export function setApprovedPaths(paths = []) {
  approvedPaths = new Set(
    paths.filter(
      (value) =>
        typeof value === "string" &&
        value.startsWith("/")
    )
  );
}

function normalizePath(value) {
  return value.replace(/\/+$/, "") || "/";
}

// Unknown URLs are grouped under /404 rather than
// sending arbitrary visitor-supplied path segments.
function safePath(value) {
  const normalized = normalizePath(value);

  return approvedPaths.has(normalized)
    ? normalized
    : "/404";
}

export function sanitizeEvent(name, params = {}) {
  const schema = Object.hasOwn(SCHEMA, name)
    ? SCHEMA[name]
    : null;

  if (!schema) return null;

  const clean = {};

  for (const [key, value] of Object.entries(params || {})) {
    const valid = Object.hasOwn(schema, key)
      ? schema[key]
      : null;

    if (
      !valid ||
      typeof value !== "string" ||
      !valid(value)
    ) {
      continue;
    }

    if (key === "page_location") {
      const location = sanitizeUrl(value);

      if (location) {
        clean[key] = location;
      }

      continue;
    }

    if (LOOKS_SENSITIVE.test(value)) continue;

    clean[key] = value;
  }

  return clean;
}

// Only recognized campaign values are retained.
// Expand these sets when creating new campaigns.
const CAMPAIGN_VALUES = {
  utm_source: new Set([
    "google",
    "instagram",
    "facebook",
    "linkedin",
    "newsletter",
    "bing",
    "direct",
  ]),

  utm_medium: new Set([
    "organic",
    "social",
    "email",
    "referral",
    "cpc",
  ]),

  utm_campaign: new Set([
    "gbp",
    "website_launch",
  ]),

  from: new Set([
    "charlotte",
    "the-valley",
  ]),
};

export function sanitizeUrl(href) {
  try {
    const url = new URL(href);

    if (!["http:", "https:"].includes(url.protocol)) {
      return "";
    }

    const kept = new URLSearchParams();

    for (const [key, value] of url.searchParams) {
      const name = key.toLowerCase();

      if (
        Object.hasOwn(CAMPAIGN_VALUES, name) &&
        CAMPAIGN_VALUES[name].has(value)
      ) {
        kept.set(name, value);
      }
    }

    const query = kept.toString();

    return `${url.origin}${safePath(url.pathname)}${
      query ? `?${query}` : ""
    }`;
  } catch {
    return "";
  }
}

// Preserve referral domains without passing arbitrary
// external paths, search queries or fragments.
export function sanitizeReferrer(href) {
  try {
    const url = new URL(href);

    if (!["http:", "https:"].includes(url.protocol)) {
      return "";
    }

    return `${url.origin}/`;
  } catch {
    return "";
  }
}

export function pageTypeFor(pathname) {
  const [first, second] = String(pathname || "/")
    .split("/")
    .filter(Boolean);

  if (!first) return "home";

  if (first === "services") {
    return second ? "service" : "services";
  }

  if (first === "work") {
    return second ? "case_study" : "work";
  }

  if (first === "resources") {
    return second ? "article" : "articles";
  }

  if (
    first === "charlotte-nc" ||
    first === "the-valley"
  ) {
    return "location";
  }

  if (
    ["privacy", "terms", "accessibility"].includes(first)
  ) {
    return "legal";
  }

  if (first === "about" || first === "contact") {
    return first;
  }

  return "other";
}

const SERVICE_BY_SLUG = {
  "website-design": "website-design",
  "custom-development": "custom-development",
  "website-redesign": "website-redesign",
  "hosting-and-support": "hosting-support",
};

const SOCIAL_HOSTS = {
  "instagram.com": "instagram",
  "facebook.com": "facebook",
  "linkedin.com": "linkedin",
};

export function describeClick({
  href,
  origin,
  cta,
  ctaLocation,
  project,
  location,
}) {
  if (!href) return null;

  const where = ctaLocation || location || "main";

  if (/^mailto:/i.test(href)) {
    return {
      name: EVENTS.contactEmailClick,
      params: {
        cta_location: where,
      },
    };
  }

  let url;

  try {
    url = new URL(href, origin);
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^www\./, "");

  if (Object.hasOwn(SOCIAL_HOSTS, host)) {
    return {
      name: EVENTS.socialClick,
      params: {
        network: SOCIAL_HOSTS[host],
        cta_location: where,
      },
    };
  }

  if (project) {
    return {
      name: EVENTS.projectWebsiteClick,
      params: {
        project_id: project,
        cta_location: where,
      },
    };
  }

  if (url.origin !== origin) return null;

  const [first, second] = url.pathname
    .split("/")
    .filter(Boolean);

  if (first === "work" && second) {
    return {
      name: EVENTS.portfolioClick,
      params: {
        content_type: "case_study",
        item_id: second,
        cta_location: where,
      },
    };
  }

  if (
    first === "services" &&
    Object.hasOwn(SERVICE_BY_SLUG, second || "")
  ) {
    return {
      name: EVENTS.serviceClick,
      params: {
        service: SERVICE_BY_SLUG[second],
        cta_location: where,
        cta_destination: url.pathname,
      },
    };
  }

  if (cta) {
    return {
      name: EVENTS.ctaClick,
      params: {
        cta_id: cta,
        cta_location: where,
        cta_destination: safePath(url.pathname),
      },
    };
  }

  return null;
}

let initialised = false;
let activeId = "";
let lastPageView = "";

export function track(name, params = {}) {
  try {
    if (
      typeof window === "undefined" ||
      !hasAnalyticsConsent() ||
      !initialised ||
      !activeId ||
      window[`ga-disable-${activeId}`] === true ||
      typeof window.gtag !== "function"
    ) {
      return false;
    }

    const clean = sanitizeEvent(name, params);

    if (!clean) return false;

    window.gtag("event", name, {
      ...clean,
      ...(GA_DEBUG ? { debug_mode: true } : {}),
    });

    return true;
  } catch {
    return false;
  }
}

export function initGtag(id = GA_ID) {
  try {
    if (
      initialised ||
      !id ||
      typeof window === "undefined" ||
      !hasAnalyticsConsent()
    ) {
      return false;
    }

    window[`ga-disable-${id}`] = false;

    window.dataLayer = window.dataLayer || [];

    window.gtag =
      window.gtag ||
      function gtag() {
        window.dataLayer.push(arguments);
      };

    const ads = {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    };

    window.gtag("consent", "default", {
      ...ads,
      analytics_storage: "denied",
    });

    // This function cannot run until the visitor
    // has explicitly accepted analytics.
    window.gtag("consent", "update", {
      ...ads,
      analytics_storage: "granted",
    });

    window.gtag("js", new Date());

    window.gtag("config", id, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,

      page_location: sanitizeUrl(
        window.location?.href || ""
      ),

      page_referrer: sanitizeReferrer(
        typeof document !== "undefined"
          ? document.referrer
          : ""
      ),

      ...(GA_DEBUG ? { debug_mode: true } : {}),
    });

    activeId = id;
    initialised = true;

    return true;
  } catch {
    return false;
  }
}

export function disableAnalytics(id = activeId || GA_ID) {
  if (typeof window === "undefined") return;

  if (id) {
    window[`ga-disable-${id}`] = true;
  }

  lastPageView = "";
}

export function trackPageView(href, title) {
  try {
    if (
      typeof window === "undefined" ||
      !hasAnalyticsConsent() ||
      !initialised ||
      !activeId ||
      window[`ga-disable-${activeId}`] === true
    ) {
      return false;
    }

    const location = sanitizeUrl(href);

    if (!location || location === lastPageView) {
      return false;
    }

    const pageType = pageTypeFor(
      new URL(location).pathname
    );

    const pageTitle =
      pageType === "other"
        ? "Page not found"
        : String(title || "").slice(0, 120);

    window.gtag("set", {
      page_location: location,
      content_group: pageType,
      page_title: pageTitle,
    });

    const sent = track(EVENTS.pageView, {
      page_location: location,
      page_title: pageTitle,
      page_type: pageType,
    });

    if (sent) {
      lastPageView = location;
    }

    return sent;
  } catch {
    return false;
  }
}

export function _resetForTests() {
  initialised = false;
  activeId = "";
  lastPageView = "";
}