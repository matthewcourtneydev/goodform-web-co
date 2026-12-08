// Request checks used by the contact API (SEC-01 and production Turnstile hostnames).
import { test } from "node:test";
import assert from "node:assert/strict";
import { allowedTurnstileHostnames, isJsonContentType } from "@/lib/contactRequest";

test("accepts only the application/json media type", () => {
  for (const header of ["application/json", "application/json; charset=utf-8", " Application/JSON ;charset=UTF-8"]) {
    assert.equal(isJsonContentType(header), true, header);
  }
  for (const header of [
    "",
    null,
    undefined,
    "text/plain",
    "text/plain; charset=application/json",
    "application/x-www-form-urlencoded; a=application/json",
    "application/json-patch+json",
    "multipart/form-data",
  ]) {
    assert.equal(isJsonContentType(header), false, String(header));
  }
});

test("production never accepts localhost as a Turnstile hostname", () => {
  assert.deepEqual(allowedTurnstileHostnames("production"), ["goodformwebco.com", "www.goodformwebco.com"]);
  assert.ok(allowedTurnstileHostnames("development").includes("localhost"));
  assert.ok(allowedTurnstileHostnames("test").includes("localhost"));
});
