
"use client";

import {
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";

import { usePathname } from "next/navigation";

import {
  GA_ID,
  describeClick,
  initGtag,
  track,
  trackPageView,
  disableAnalytics,
  setApprovedPaths,
} from "@/lib/analytics";

import {
  getConsent,
  getServerConsent,
  subscribeConsent,
  hasAnalyticsConsent,
  clearAnalyticsCookies,
} from "@/lib/consent";

const SCRIPT_ID = "goodform-google-analytics";
const TITLE_TIMEOUT = 2000;

function areaOf(el) {
  if (el.closest("#site-menu")) {
    return "mobile_menu";
  }

  if (el.closest("#services-panel")) {
    return "header_services";
  }

  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";

  if (el.closest('nav[aria-label="Breadcrumb"]')) {
    return "breadcrumb";
  }

  const main = el.closest("main");

  if (main && main.firstElementChild?.contains(el)) {
    return "hero";
  }

  return "main";
}

export default function Analytics({
  approvedPaths = [],
}) {
  const pathname = usePathname();
  const previousPage = useRef(null);

  const consent = useSyncExternalStore(
    subscribeConsent,
    getConsent,
    getServerConsent
  );

  const enabled = Boolean(
    GA_ID && consent === "accepted"
  );

  // Register approved website paths.
  useEffect(() => {
    setApprovedPaths(approvedPaths);
  }, [approvedPaths]);

  // Initialize analytics only after explicit consent.
  useEffect(() => {
    if (!GA_ID) return;

    if (!enabled || !hasAnalyticsConsent()) {
      disableAnalytics();
      previousPage.current = null;

      if (document.getElementById(SCRIPT_ID)) {
        clearAnalyticsCookies();

        // The banner handles same-tab withdrawal.
        // Keep this document disabled until reload.
        if (getConsent() !== "accepted") {
          disableAnalytics();
        }
      }

      return;
    }

    const existingScript =
      document.getElementById(SCRIPT_ID);

    if (
      existingScript &&
      window[`ga-disable-${GA_ID}`] === true
    ) {
      window.location.reload();
      return;
    }

    if (!existingScript) {
      if (!initGtag(GA_ID)) return;

      const script = document.createElement("script");

      script.id = SCRIPT_ID;
      script.async = true;

      script.src =
        "https://www.googletagmanager.com/gtag/js?id=" +
        encodeURIComponent(GA_ID);

      document.head.appendChild(script);
    }
  }, [enabled]);

  // Track page views after route metadata is available.
  useEffect(() => {
    if (!enabled || !pathname) return;

    let cancelled = false;
    let sent = false;
    let observer;
    let timeout;
    let frame;

    const href = window.location.href;
    const previous = previousPage.current;

    function cleanup() {
      observer?.disconnect();
      window.clearTimeout(timeout);
      window.cancelAnimationFrame(frame);
    }

    function sendPageView(allowFallback = false) {
      if (
        cancelled ||
        sent ||
        !hasAnalyticsConsent() ||
        window.location.href !== href
      ) {
        return;
      }

      const title = document.title.trim();

      const staleTitle = Boolean(
        previous &&
        previous.pathname !== pathname &&
        previous.title === title
      );

      if ((!title || staleTitle) && !allowFallback) {
        return;
      }

      const resolvedTitle =
        title && !staleTitle
          ? title
          : "Goodform Web Co.";

      sent = true;
      cleanup();

      if (trackPageView(href, resolvedTitle)) {
        previousPage.current = {
          pathname,
          title: resolvedTitle,
        };
      }
    }

    // Observe metadata changes during client navigation.
    observer = new MutationObserver(() => {
      sendPageView();
    });

    observer.observe(document.head, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    // Allow the current navigation render to settle.
    frame = window.requestAnimationFrame(() => {
      sendPageView();
    });

    // Avoid indefinitely waiting for missing metadata.
    timeout = window.setTimeout(() => {
      sendPageView(true);
    }, TITLE_TIMEOUT);

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [enabled, pathname]);

  // Track meaningful link interactions.
  useEffect(() => {
    if (!enabled) return;

    function onClick(event) {
      try {
        if (!hasAnalyticsConsent()) return;

        const link = event.target.closest?.("a[href]");

        if (!link) return;

        const found = describeClick({
          href: link.getAttribute("href"),

          origin: window.location.origin,

          cta:
            link.getAttribute("data-cta") ||
            undefined,

          ctaLocation:
            link
              .closest("[data-cta-location]")
              ?.getAttribute("data-cta-location") ||
            undefined,

          project:
            link.getAttribute("data-track-project") ||
            undefined,

          location: areaOf(link),
        });

        if (found) {
          track(found.name, found.params);
        }
      } catch {
        // Analytics must never interfere with navigation.
      }
    }

    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener(
        "click",
        onClick,
        true
      );
    };
  }, [enabled]);

  return null;
}
