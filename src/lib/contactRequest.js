// Request checks for the contact API, kept separate so they can be unit tested.

// Hostnames a Turnstile token may have been issued on. "localhost" is accepted
// only outside production builds, so a token solved on a local copy of the site
// is never valid against the live API.
const PRODUCTION_HOSTNAMES = ["goodformwebco.com", "www.goodformwebco.com"];

export function allowedTurnstileHostnames(env = process.env.NODE_ENV) {
  return env === "production" ? PRODUCTION_HOSTNAMES : [...PRODUCTION_HOSTNAMES, "localhost"];
}

// Exact media-type match: "application/json", optionally with parameters such
// as "; charset=utf-8". Anything that merely contains the string is refused.
export function isJsonContentType(header) {
  const mediaType = String(header || "").split(";")[0].trim().toLowerCase();
  return mediaType === "application/json";
}
