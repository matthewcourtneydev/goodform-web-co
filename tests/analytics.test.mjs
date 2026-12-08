import {
  afterEach,
  beforeEach,
  describe,
  test,
} from "node:test";

import assert from "node:assert/strict";

import {
  EVENTS,
  _resetForTests,
  describeClick,
  initGtag,
  disableAnalytics,
  pageTypeFor,
  sanitizeEvent,
  sanitizeUrl,
  sanitizeReferrer,
  setApprovedPaths,
  track,
  trackPageView,
} from "@/lib/analytics";

import {
  CONSENT_KEY,
  getConsent,
  hasAnalyticsConsent,
} from "@/lib/consent";

const ORIGIN = "https://www.goodformwebco.com";
const TEST_ID = "G-TEST000000";

let calls;
let storedConsent;

beforeEach(() => {
  calls = [];
  storedConsent = "accepted";

  _resetForTests();

  setApprovedPaths([
    "/",
    "/services",
    "/services/website-design",
    "/services/custom-development",
    "/services/website-redesign",
    "/services/hosting-and-support",
    "/work",
    "/work/sun-sisters",
    "/about",
    "/contact",
    "/charlotte-nc",
    "/the-valley",
    "/resources",
    "/resources/x",
    "/privacy",
  ]);

  globalThis.window = {
    location: {
      href: `${ORIGIN}/`,
      origin: ORIGIN,
    },

    localStorage: {
      getItem: (key) =>
        key === CONSENT_KEY
          ? storedConsent
          : null,
    },

    gtag: (...args) => calls.push(args),
  };
});

afterEach(() => {
  delete globalThis.window;
});

function initialise() {
  assert.equal(initGtag(TEST_ID), true);
  calls.length = 0;
}

describe("allow-list and personal data", () => {
  test("unknown events are not sent", () => {
    initialise();

    assert.equal(
      sanitizeEvent("contact_form_submitted", {}),
      null
    );

    assert.equal(
      track("purchase", { value: "1" }),
      false
    );

    assert.equal(calls.length, 0);
  });

  test("unknown parameters and non-string values are dropped", () => {
    assert.deepEqual(
      sanitizeEvent("generate_lead", {
        form_location: "homepage",
        service: "website-design",
        name: "Jo",
        email: "jo@example.test",
        budget: "750-1500",
        value: 5,
      }),
      {
        form_location: "homepage",
        service: "website-design",
      }
    );
  });

  test("values outside enumerations are dropped", () => {
    assert.deepEqual(
      sanitizeEvent("generate_lead", {
        form_location: "popup",
        service: "wedding",
      }),
      {}
    );

    assert.deepEqual(
      sanitizeEvent("form_error", {
        form_location: "homepage",
        error_type: "Enter an email address",
      }),
      {
        form_location: "homepage",
      }
    );
  });

  test("email, phone and token-shaped values are dropped", () => {
    for (const bad of [
      "jo@example.test",
      "jo%40example.test",
      "7045551234",
      "0.AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    ]) {
      assert.deepEqual(
        sanitizeEvent("cta_click", {
          cta_id: bad,
          cta_location: bad,
        }),
        {}
      );
    }
  });

  test("track sends only cleaned parameters", () => {
    initialise();

    track(EVENTS.formError, {
      form_location: "contact_page",
      error_type: "server",
      message: "Jo Smith jo@example.test",
    });

    assert.deepEqual(calls, [
      [
        "event",
        "form_error",
        {
          form_location: "contact_page",
          error_type: "server",
        },
      ],
    ]);
  });

  test("track is safe without a provider or browser", () => {
    globalThis.window = {};

    assert.equal(
      track(EVENTS.formStart, {
        form_location: "homepage",
      }),
      false
    );

    delete globalThis.window;

    assert.equal(
      track(EVENTS.formStart, {
        form_location: "homepage",
      }),
      false
    );
  });

  test("track handles provider errors", () => {
    initialise();

    window.gtag = () => {
      throw new Error("blocked");
    };

    assert.equal(
      track(EVENTS.formStart, {
        form_location: "homepage",
      }),
      false
    );
  });
});

describe("URLs", () => {
  test("keeps recognized campaigns and removes personal parameters", () => {
    assert.equal(
      sanitizeUrl(
        `${ORIGIN}/contact?utm_source=google&utm_medium=organic&utm_campaign=gbp&email=jo@example.test&name=Jo#form`
      ),
      `${ORIGIN}/contact?utm_source=google&utm_medium=organic&utm_campaign=gbp`
    );

    assert.equal(
      sanitizeUrl(
        `${ORIGIN}/?from=charlotte&token=abc`
      ),
      `${ORIGIN}/?from=charlotte`
    );

    assert.equal(
      sanitizeUrl(
        `${ORIGIN}/?utm_source=jo@example.test`
      ),
      `${ORIGIN}/`
    );

    assert.equal(sanitizeUrl("not a url"), "");
  });

  test("unrecognized campaign values are removed", () => {
    assert.equal(
      sanitizeUrl(
        `${ORIGIN}/?utm_campaign=private-information`
      ),
      `${ORIGIN}/`
    );
  });

  test("unknown paths are replaced with /404", () => {
    assert.equal(
      sanitizeUrl(
        `${ORIGIN}/jo@example.test`
      ),
      `${ORIGIN}/404`
    );
  });

  test("published project paths are retained", () => {
    assert.equal(
      sanitizeUrl(
        `${ORIGIN}/work/sun-sisters`
      ),
      `${ORIGIN}/work/sun-sisters`
    );
  });

  test("referrers retain only the origin", () => {
    assert.equal(
      sanitizeReferrer(
        "https://www.google.com/search?q=private"
      ),
      "https://www.google.com/"
    );
  });

  test("page types follow the routes", () => {
    const cases = {
      "/": "home",
      "/services": "services",
      "/services/website-design": "service",
      "/work": "work",
      "/work/sun-sisters": "case_study",
      "/about": "about",
      "/contact": "contact",
      "/charlotte-nc": "location",
      "/the-valley": "location",
      "/resources": "articles",
      "/resources/x": "article",
      "/privacy": "legal",
      "/nope": "other",
    };

    for (const [path, type] of Object.entries(cases)) {
      assert.equal(pageTypeFor(path), type, path);
    }
  });
});

describe("click classification", () => {
  const click = (href, extra = {}) =>
    describeClick({
      href,
      origin: ORIGIN,
      location: "main",
      ...extra,
    });

  test("CTA with a stable id", () => {
    assert.deepEqual(
      click("/contact", {
        cta: "start_project",
        ctaLocation: "hero",
      }),
      {
        name: "cta_click",
        params: {
          cta_id: "start_project",
          cta_location: "hero",
          cta_destination: "/contact",
        },
      }
    );
  });

  test("ordinary navigation sends nothing extra", () => {
    assert.equal(click("/about"), null);
    assert.equal(click("/services"), null);
    assert.equal(click("#work"), null);
  });

  test("service links and hosting slug mapping", () => {
    assert.deepEqual(
      click("/services/website-design", {
        location: "header_services",
      }).params,
      {
        service: "website-design",
        cta_location: "header_services",
        cta_destination: "/services/website-design",
      }
    );

    assert.equal(
      click("/services/hosting-and-support")
        .params.service,
      "hosting-support"
    );

    assert.equal(
      click(
        `${ORIGIN}/services/website-redesign`
      ).name,
      "service_click"
    );
  });

  test("case studies use select_content", () => {
    assert.deepEqual(
      click("/work/sun-sisters", {
        cta: "view_case_study",
      }),
      {
        name: "select_content",
        params: {
          content_type: "case_study",
          item_id: "sun-sisters",
          cta_location: "main",
        },
      }
    );
  });

  test("project websites, email and social links", () => {
    assert.deepEqual(
      click("https://www.fhchiropractic.com/", {
        project: "forest-hills-chiropractic",
      }),
      {
        name: "project_website_click",
        params: {
          project_id: "forest-hills-chiropractic",
          cta_location: "main",
        },
      }
    );

    assert.deepEqual(
      click("mailto:hello@goodformwebco.com", {
        location: "footer",
      }),
      {
        name: "contact_email_click",
        params: {
          cta_location: "footer",
        },
      }
    );

    assert.deepEqual(
      click("https://www.instagram.com/goodformwc/", {
        location: "footer",
      }),
      {
        name: "social_click",
        params: {
          network: "instagram",
          cta_location: "footer",
        },
      }
    );

    assert.equal(
      click(
        "https://www.linkedin.com/company/goodform-web-co/"
      ).params.network,
      "linkedin"
    );

    assert.equal(
      click("https://example.com/"),
      null
    );
  });

  test("email addresses are never event parameters", () => {
    const found = click(
      "mailto:hello@goodformwebco.com"
    );

    assert.ok(
      !JSON.stringify(found).includes("@")
    );
  });
});

describe("consent and privacy defaults", () => {
  test("unknown consent prevents initialization", () => {
    storedConsent = null;

    assert.equal(getConsent(), null);
    assert.equal(hasAnalyticsConsent(), false);
    assert.equal(initGtag(TEST_ID), false);
    assert.equal(calls.length, 0);
  });

  test("declined consent prevents initialization", () => {
    storedConsent = "declined";

    assert.equal(initGtag(TEST_ID), false);
    assert.equal(calls.length, 0);
  });

  test("storage errors fail closed", () => {
    window.localStorage.getItem = () => {
      throw new Error("storage blocked");
    };

    assert.equal(getConsent(), null);
    assert.equal(initGtag(TEST_ID), false);
    assert.equal(calls.length, 0);
  });

  test("events cannot be sent before initialization", () => {
    assert.equal(
      track(EVENTS.formStart, {
        form_location: "homepage",
      }),
      false
    );

    assert.equal(calls.length, 0);
  });

  test("initialization requires explicit consent and runs once", () => {
    assert.equal(initGtag(TEST_ID), true);
    assert.equal(initGtag(TEST_ID), false);

    const [defaults, update, js, config] = calls;

    assert.deepEqual(
      defaults.slice(0, 2),
      ["consent", "default"]
    );

    assert.equal(
      defaults[2].analytics_storage,
      "denied"
    );

    assert.deepEqual(
      update.slice(0, 2),
      ["consent", "update"]
    );

    assert.equal(
      update[2].analytics_storage,
      "granted"
    );

    for (const key of [
      "ad_storage",
      "ad_user_data",
      "ad_personalization",
    ]) {
      assert.equal(defaults[2][key], "denied");
      assert.equal(update[2][key], "denied");
    }

    assert.equal(js[0], "js");

    assert.deepEqual(
      config.slice(0, 2),
      ["config", TEST_ID]
    );

    assert.equal(
      config[2].send_page_view,
      false
    );

    assert.equal(
      config[2].allow_google_signals,
      false
    );

    assert.equal(
      config[2].allow_ad_personalization_signals,
      false
    );
  });

  test("initialization does nothing without an ID", () => {
    assert.equal(initGtag(""), false);
    assert.equal(calls.length, 0);
  });

  test("withdrawal blocks subsequent events", () => {
    initialise();

    storedConsent = "declined";

    assert.equal(
      track(EVENTS.generateLead, {
        form_location: "homepage",
        service: "website-design",
      }),
      false
    );

    assert.equal(
      trackPageView(`${ORIGIN}/`, "Home"),
      false
    );

    assert.equal(calls.length, 0);
  });

  test("disable flag prevents event transmission", () => {
    initialise();

    disableAnalytics(TEST_ID);

    assert.equal(
      window[`ga-disable-${TEST_ID}`],
      true
    );

    assert.equal(
      track(EVENTS.formStart, {
        form_location: "homepage",
      }),
      false
    );

    assert.equal(calls.length, 0);
  });

  test("acceptance after an undecided visit enables tracking", () => {
    storedConsent = null;

    assert.equal(initGtag(TEST_ID), false);

    storedConsent = "accepted";

    assert.equal(initGtag(TEST_ID), true);

    assert.equal(
      trackPageView(`${ORIGIN}/`, "Home"),
      true
    );
  });
});

describe("page views", () => {
  test("one page view per route with cleaned locations", () => {
    initialise();

    const home =
      `${ORIGIN}/?utm_source=google&email=jo@example.test`;

    assert.equal(
      trackPageView(home, "Home"),
      true
    );

    assert.equal(
      trackPageView(home, "Home"),
      false
    );

    assert.equal(
      trackPageView(
        `${ORIGIN}/services`,
        "Services"
      ),
      true
    );

    const views = calls.filter(
      (call) => call[0] === "event"
    );

    assert.deepEqual(
      views.map((call) => call[2].page_location),
      [
        `${ORIGIN}/?utm_source=google`,
        `${ORIGIN}/services`,
      ]
    );

    assert.deepEqual(
      views.map((call) => call[2].page_type),
      ["home", "services"]
    );

    const sets = calls.filter(
      (call) => call[0] === "set"
    );

    assert.equal(
      sets[0][1].content_group,
      "home"
    );
  });

  test("unknown pages do not send arbitrary titles", () => {
    initialise();

    trackPageView(
      `${ORIGIN}/private-information`,
      "Private information"
    );

    const view = calls.find(
      (call) => call[0] === "event"
    );

    assert.equal(
      view[2].page_location,
      `${ORIGIN}/404`
    );

    assert.equal(
      view[2].page_title,
      "Page not found"
    );
  });
});