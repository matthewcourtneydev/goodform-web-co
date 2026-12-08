export const CONSENT_KEY = "goodform_analytics_consent_v1";
export const CONSENT_EVENT = "goodform:consent-change";
export const PREFERENCES_EVENT = "goodform:privacy-preferences";

let sessionOverride = null;

export function getConsent() {
  if (typeof window === "undefined") return null;

  if (sessionOverride !== null) {
    return sessionOverride;
  }

  try {
    const value = window.localStorage.getItem(CONSENT_KEY);

    return value === "accepted" || value === "declined"
      ? value
      : null;
  } catch {
    return null;
  }
}

export function getServerConsent() {
  return null;
}

export function hasAnalyticsConsent() {
  return getConsent() === "accepted";
}

function notifyConsentChange() {
  window.dispatchEvent(
    new CustomEvent(CONSENT_EVENT, {
      detail: getConsent(),
    })
  );
}

function disableGoogleAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

  if (id) {
    window[`ga-disable-${id}`] = true;
  }
}

export function setConsent(value) {
  if (typeof window === "undefined") return false;

  if (!["accepted", "declined"].includes(value)) {
    return false;
  }

  // Withdrawal takes effect immediately, even if
  // the browser refuses to save the preference.
  if (value === "declined") {
    sessionOverride = "declined";
    disableGoogleAnalytics();
    clearAnalyticsCookies();
  }

  try {
    window.localStorage.setItem(CONSENT_KEY, value);

    sessionOverride = null;

    notifyConsentChange();

    return true;
  } catch {
    notifyConsentChange();
    return false;
  }
}

export function subscribeConsent(callback) {
  if (typeof window === "undefined") {
    return () => {};
  }

  function onStorage(event) {
    if (
      event.key !== CONSENT_KEY &&
      event.key !== null
    ) {
      return;
    }

    if (!hasAnalyticsConsent()) {
      disableGoogleAnalytics();
      clearAnalyticsCookies();
    }

    callback();
  }

  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", onStorage);

  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function openPrivacyPreferences() {
  if (typeof window === "undefined") return;

  window.dispatchEvent(new Event(PREFERENCES_EVENT));
}

export function clearAnalyticsCookies() {
  if (typeof document === "undefined") return;

  try {
    const hostname = window.location.hostname;

    const domains = [
      "",
      hostname,
      `.${hostname}`,
      "goodformwebco.com",
      ".goodformwebco.com",
    ];

    const cookies = document.cookie
      .split(";")
      .map((cookie) => cookie.trim().split("=")[0])
      .filter(
        (name) =>
          name === "_ga" ||
          name.startsWith("_ga_") ||
          name === "_gid" ||
          name.startsWith("_gat")
      );

    cookies.forEach((name) => {
      domains.forEach((domain) => {
        document.cookie = [
          `${name}=`,
          "Max-Age=0",
          "Path=/",
          domain ? `Domain=${domain}` : "",
        ]
          .filter(Boolean)
          .join("; ");
      });
    });
  } catch {
    // Storage restrictions must not break the website.
  }
}