// DG-1.1: every form option is accepted by the shared schema, and invalid
// input is rejected with the visitor-facing messages.
import { test } from "node:test";
import assert from "node:assert/strict";
import { budgetOptions, formSources, serviceOptions } from "@/data/contactOptions";
import { contactSchema, fieldMessages, visibleFieldsSchema } from "@/lib/contactSchema";

const valid = {
  name: "Test Visitor",
  email: "visitor@example.test",
  business: "Example Bakery",
  service: "website-design",
  budget: "",
  location: "Charlotte",
  description: "A new website for a small bakery.",
  source: "homepage",
  website: "",
  turnstileToken: "test-token",
};
const parse = (overrides) => contactSchema.safeParse({ ...valid, ...overrides });

test("accepts every service option", () => {
  for (const { value } of serviceOptions) assert.equal(parse({ service: value }).success, true, value);
});

test("accepts every budget option and an empty budget", () => {
  for (const value of [...budgetOptions.map((option) => option.value), ""]) assert.equal(parse({ budget: value }).success, true, value);
});

test("accepts every form source and defaults to the contact page", () => {
  for (const value of formSources) assert.equal(parse({ source: value }).success, true, value);
  const { source, ...rest } = valid;
  assert.equal(contactSchema.parse(rest).source, "contact-page");
});

test("optional fields may be omitted", () => {
  const { business, budget, location, website, source, ...required } = valid;
  const result = contactSchema.safeParse(required);
  assert.equal(result.success, true);
  assert.deepEqual([result.data.business, result.data.budget, result.data.location, result.data.website], ["", "", "", ""]);
});

test("rejects values that are not offered in the form", () => {
  assert.equal(parse({ service: "wedding" }).success, false);
  assert.equal(parse({ budget: "1000000" }).success, false);
  assert.equal(parse({ source: "partner-site" }).success, false);
});

test("enforces required fields and length limits", () => {
  assert.equal(parse({ name: " A " }).success, false, "name too short after trimming");
  assert.equal(parse({ name: "x".repeat(101) }).success, false, "name too long");
  assert.equal(parse({ email: "not-an-email" }).success, false);
  assert.equal(parse({ email: `${"x".repeat(250)}@example.test` }).success, false, "email too long");
  assert.equal(parse({ business: "x".repeat(151) }).success, false);
  assert.equal(parse({ location: "x".repeat(121) }).success, false);
  assert.equal(parse({ description: "too short" }).success, false);
  assert.equal(parse({ description: "x".repeat(5001) }).success, false);
  assert.equal(parse({ website: "x".repeat(501) }).success, false);
  assert.equal(parse({ turnstileToken: "" }).success, false);
  assert.equal(parse({ turnstileToken: "x".repeat(4097) }).success, false);
});

test("trims surrounding whitespace", () => {
  const result = parse({ name: "  Test Visitor  ", description: "   A new website for a small bakery.   " });
  assert.equal(result.data.name, "Test Visitor");
  assert.equal(result.data.description, "A new website for a small bakery.");
});

test("the browser check returns the visitor-facing message for each empty field", () => {
  const result = visibleFieldsSchema.safeParse({ name: "", email: "", service: "", description: "" });
  assert.equal(result.success, false);
  const messages = Object.fromEntries(result.error.issues.map((issue) => [issue.path[0], issue.message]));
  assert.deepEqual(messages, fieldMessages);
});
