// The contact API route (src/app/api/contact/route.js), end to end, with
// Cloudflare Turnstile and Resend replaced by a fake fetch. No request leaves
// the machine and no real email is sent: any other URL fails the test.
import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import * as route from "@/app/api/contact/route";

const SITEVERIFY = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const RESEND = "https://api.resend.com/emails";
const realFetch = globalThis.fetch;
const realConsoleError = console.error;
const realEnv = { ...process.env };

const valid = {
  name: "Test Visitor",
  email: "visitor@example.test",
  business: "Example Bakery",
  service: "website-design",
  budget: "750-1500",
  location: "Charlotte",
  description: "A new website for a small bakery. <script>alert(1)</script>",
  source: "homepage",
  website: "",
  turnstileToken: "test-token",
};

let calls; // every fetch the route makes
let logs; // everything the route writes to console.error
let turnstile; // what the fake siteverify answers
let resend; // how the fake Resend answers, per call

function fakeFetch(url, init = {}) {
  const href = String(url);
  calls.push({ url: href, init, body: init.body ? JSON.parse(init.body) : undefined });
  if (href === SITEVERIFY) {
    if (turnstile instanceof Error) return Promise.reject(turnstile);
    return Promise.resolve(Response.json(turnstile.body, { status: turnstile.status ?? 200 }));
  }
  if (href.startsWith(RESEND)) {
    const next = resend.shift() ?? { status: 200, body: { id: "email_test" } };
    if (next instanceof Error) return Promise.reject(next);
    return Promise.resolve(Response.json(next.body, { status: next.status }));
  }
  return Promise.reject(new Error(`Unexpected network request in a test: ${href}`));
}

const post = (body, { contentType = "application/json", headers = {} } = {}) =>
  route.POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { ...(contentType ? { "content-type": contentType } : {}), ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    })
  );

const emailsSent = () => calls.filter((call) => call.url.startsWith(RESEND));
const turnstileChecks = () => calls.filter((call) => call.url === SITEVERIFY);

// Nothing the visitor typed may appear in an error response or in the logs.
function assertNoPersonalData(text) {
  for (const value of [valid.name, valid.email, valid.business, valid.description, valid.location]) {
    assert.ok(!text.includes(value), `leaked "${value}"`);
  }
}

beforeEach(() => {
  calls = [];
  logs = [];
  turnstile = { body: { success: true, hostname: "www.goodformwebco.com" } };
  resend = [];
  globalThis.fetch = fakeFetch;
  console.error = (...args) => logs.push(args.map(String).join(" "));
  Object.assign(process.env, {
    NODE_ENV: "production",
    TURNSTILE_SECRET_KEY: "test-secret",
    RESEND_API_KEY: "re_test_key",
    CONTACT_FROM_EMAIL: "studio@example.test",
    CONTACT_TO_EMAIL: "inbox@example.test",
  });
});

afterEach(() => {
  globalThis.fetch = realFetch;
  console.error = realConsoleError;
  for (const key of Object.keys(process.env)) if (!(key in realEnv)) delete process.env[key];
  Object.assign(process.env, realEnv);
});

describe("request guards", () => {
  test("only POST is exported, so Next.js answers other methods with 405", () => {
    const handlers = Object.keys(route).filter((key) => /^[A-Z]+$/.test(key));
    assert.deepEqual(handlers, ["POST"]);
  });

  test("refuses a missing or non-JSON content type with 415", async () => {
    for (const contentType of [null, "text/plain", "application/x-www-form-urlencoded", "text/plain; charset=application/json"]) {
      const response = await post(valid, { contentType });
      assert.equal(response.status, 415, String(contentType));
    }
    assert.equal(calls.length, 0);
  });

  test("accepts JSON with a charset parameter", async () => {
    const response = await post(valid, { contentType: "application/json; charset=utf-8" });
    assert.equal(response.status, 200);
  });

  test("refuses a declared body over 12,000 bytes with 413", async () => {
    const response = await post(valid, { headers: { "content-length": "12001" } });
    assert.equal(response.status, 413);
    assert.equal(calls.length, 0);
  });

  test("refuses an actual body over 12,000 bytes with 413, even if the header understates it", async () => {
    const response = await post({ ...valid, description: "x".repeat(12001) });
    assert.equal(response.status, 413);
    assert.equal(calls.length, 0);
  });

  test("refuses malformed JSON with 400", async () => {
    const response = await post("{not json");
    assert.equal(response.status, 400);
    assert.equal(calls.length, 0);
  });

  test("refuses invalid fields with 400 and a generic message", async () => {
    for (const bad of [{ service: "wedding" }, { email: "nope" }, { description: "short" }, { turnstileToken: "" }]) {
      const response = await post({ ...valid, ...bad });
      assert.equal(response.status, 400, JSON.stringify(bad));
      const text = await response.text();
      assert.match(text, /Please check your form fields/);
      assertNoPersonalData(text);
    }
    assert.equal(calls.length, 0);
  });
});

describe("honeypot", () => {
  test("a filled honeypot gets a normal-looking 200 and nothing is verified or sent", async () => {
    const response = await post({ ...valid, website: "https://spam.example" });
    assert.equal(response.status, 200);
    assert.equal((await response.json()).success, true);
    assert.equal(calls.length, 0);
  });
});

describe("Turnstile verification", () => {
  test("sends the secret and token to Cloudflare", async () => {
    await post(valid);
    const [check] = turnstileChecks();
    assert.deepEqual(check.body, { secret: "test-secret", response: "test-token" });
  });

  test("fails closed with 403 when the secret is not configured", async () => {
    delete process.env.TURNSTILE_SECRET_KEY;
    const response = await post(valid);
    assert.equal(response.status, 403);
    assert.equal(calls.length, 0);
  });

  test("refuses a failed challenge with 403", async () => {
    turnstile = { body: { success: false, "error-codes": ["invalid-input-response"] } };
    const response = await post(valid);
    assert.equal(response.status, 403);
    assert.equal(emailsSent().length, 0);
  });

  test("refuses a token solved on localhost in production", async () => {
    turnstile = { body: { success: true, hostname: "localhost" } };
    const response = await post(valid);
    assert.equal(response.status, 403);
    assert.equal(emailsSent().length, 0);
  });

  test("refuses a token solved on another site", async () => {
    turnstile = { body: { success: true, hostname: "evil.example" } };
    assert.equal((await post(valid)).status, 403);
  });

  test("accepts localhost outside production builds", async () => {
    process.env.NODE_ENV = "development";
    turnstile = { body: { success: true, hostname: "localhost" } };
    assert.equal((await post(valid)).status, 200);
  });

  test("refuses with 403 when Cloudflare errors or is unreachable", async () => {
    turnstile = { status: 500, body: {} };
    assert.equal((await post(valid)).status, 403);
    turnstile = new Error("network down");
    assert.equal((await post(valid)).status, 403);
    assert.equal(emailsSent().length, 0);
  });
});

describe("email delivery", () => {
  test("returns 503 without sending when email settings are missing", async () => {
    delete process.env.RESEND_API_KEY;
    const response = await post(valid);
    assert.equal(response.status, 503);
    assert.equal(emailsSent().length, 0);
  });

  test("a valid inquiry sends the inquiry and a confirmation, then 200", async () => {
    const response = await post(valid);
    assert.equal(response.status, 200);
    assert.equal((await response.json()).success, true);

    const [inquiry, confirmation] = emailsSent().map((call) => call.body);
    assert.deepEqual(inquiry.to, ["inbox@example.test"]);
    assert.equal(inquiry.reply_to ?? inquiry.replyTo, "visitor@example.test");
    assert.match(inquiry.subject, /New Project Inquiry/);
    assert.match(inquiry.html, /Homepage contact section/);
    assert.match(inquiry.html, /\$750–\$1,500/);
    // Visitor text is HTML-escaped in the email.
    assert.ok(inquiry.html.includes("&lt;script&gt;alert(1)&lt;/script&gt;"));
    assert.ok(!inquiry.html.includes("<script>"));

    assert.deepEqual(confirmation.to, ["visitor@example.test"]);
    assert.match(confirmation.html, /Test/);
    assert.ok(!confirmation.html.includes("<script>"));
  });

  test("returns 502 with a generic message when the inquiry email fails", async () => {
    resend = [{ status: 500, body: { name: "application_error", message: "Resend is down" } }];
    const response = await post(valid);
    assert.equal(response.status, 502);
    const text = await response.text();
    assert.match(text, /Unable to send your message/);
    assertNoPersonalData(text);
  });

  test("a failed confirmation email does not fail the inquiry", async () => {
    resend = [{ status: 200, body: { id: "email_1" } }, { status: 500, body: { name: "application_error", message: "down" } }];
    assert.equal((await post(valid)).status, 200);
    resend = [{ status: 200, body: { id: "email_1" } }, new Error("socket hang up")];
    assert.equal((await post(valid)).status, 200);
  });
});

describe("safe error handling", () => {
  test("an unexpected error returns a generic 500", async () => {
    const broken = new Request("http://localhost/api/contact", { method: "POST", headers: { "content-type": "application/json" }, body: "{}" });
    broken.text = () => Promise.reject(new Error("stream failed"));
    const response = await route.POST(broken);
    assert.equal(response.status, 500);
    assert.match(await response.text(), /Something went wrong/);
  });

  test("nothing the visitor typed is written to the server logs on any failure path", async () => {
    turnstile = { body: { success: false } };
    await post(valid);
    turnstile = new Error("network down");
    await post(valid);
    turnstile = { body: { success: true, hostname: "www.goodformwebco.com" } };
    resend = [{ status: 500, body: { name: "application_error", message: "down" } }];
    await post(valid);
    delete process.env.RESEND_API_KEY;
    await post(valid);
    assert.ok(logs.length > 0, "the failures were logged");
    assertNoPersonalData(logs.join("\n"));
  });
});
