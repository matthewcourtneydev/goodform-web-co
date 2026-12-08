import path from "node:path";

// Content-Security-Policy (2026-12-05 remediation, SEC-R1).
//
// The site is statically pre-rendered, so it uses Next.js's documented
// "without nonces" policy: a nonce-based policy would force every page into
// dynamic rendering. Next.js inlines its hydration data as <script> tags, which
// is why script-src keeps 'unsafe-inline'. Everything else is locked to this
// origin plus the third parties the site actually uses:
//   - Cloudflare Turnstile (contact form): script + iframe
//   - Plausible or Google Analytics 4, only when their env variable is set
// The policy is computed when the app is built/started, so set the analytics
// variables in the same environment as the build.
const isDev = process.env.NODE_ENV === "development";
const TURNSTILE = "https://challenges.cloudflare.com";
const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN ? ["https://plausible.io"] : [];
const ga = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  ? {
      script: ["https://www.googletagmanager.com"],
      connect: ["https://*.google-analytics.com", "https://*.analytics.google.com", "https://*.googletagmanager.com"],
      img: ["https://*.google-analytics.com", "https://*.googletagmanager.com"],
    }
  : { script: [], connect: [], img: [] };

const csp = [
  ["default-src", "'self'"],
  ["script-src", "'self'", "'unsafe-inline'", ...(isDev ? ["'unsafe-eval'"] : []), TURNSTILE, ...plausible, ...ga.script],
  ["style-src", "'self'", "'unsafe-inline'"],
  ["img-src", "'self'", "data:", "blob:", ...ga.img],
  ["font-src", "'self'"],
  ["connect-src", "'self'", ...plausible, ...ga.connect],
  ["frame-src", TURNSTILE],
  ["manifest-src", "'self'"],
  ["object-src", "'none'"],
  ["base-uri", "'self'"],
  ["form-action", "'self'"],
  ["frame-ancestors", "'self'"],
  ...(isDev ? [] : [["upgrade-insecure-requests"]]),
]
  .map((directive) => directive.join(" "))
  .join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets SCSS modules write `@use "styles/mixins" as *;`.
  sassOptions: {
    loadPaths: [path.join(process.cwd(), "src")],
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
