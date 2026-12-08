"use client";

import { useId, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { Turnstile } from "@marsidev/react-turnstile";
import { budgetOptions, serviceOptions } from "@/data/contactOptions";
import { visibleFieldsSchema } from "@/lib/contactSchema";
import { track, EVENTS } from "@/lib/analytics";
import { site } from "@/config/site";
import styles from "./ContactForm.module.scss";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

// Order of the summary list follows the order of the fields.
const FIELD_ORDER = ["name", "email", "service", "description"];
const SUMMARY_LABELS = {
  name: "Full name",
  email: "Email address",
  service: "What can we help with?",
  description: "Tell us about your project",
};

// True only once React has hydrated the form in the browser. Before that (or with
// JavaScript off) the submit button stays disabled, so the browser can never fall
// back to a native submission that would put what the visitor typed in a URL.
const noopSubscribe = () => () => {};
function useHydrated() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false
  );
}

// Shared contact form: compact on the homepage, full on the Contact page.
// `privacyHref` is passed only when the Privacy Policy is published.
export default function ContactForm({
  full = false,
  source = "contact-page",
  privacyHref = null,
}) {
  const uid = useId();
  const id = (name) => `${uid}-${name}`;
  const formRef = useRef(null);
  const summaryRef = useRef(null);
  const turnstileRef = useRef(null);
  const [errors, setErrors] = useState({});
  const [token, setToken] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [failure, setFailure] = useState("");
  const hydrated = useHydrated();
  // Analytics and duplicate-submission guards (refs, so they hold between renders).
  const formLocation = source === "homepage" ? "homepage" : "contact_page";
  const started = useRef(false);
  const submitting = useRef(false);
  const leadTracked = useRef(false);

  // form_start: the first real input in this form, once per page view.
  function onFirstInput(event) {
    if (started.current || event.target?.name === "website") return;
    started.current = true;
    track(EVENTS.formStart, { form_location: formLocation });
  }
  const formError = (errorType) =>
    track(EVENTS.formError, {
      form_location: formLocation,
      error_type: errorType,
    });

  function validate(data) {
    const result = visibleFieldsSchema.safeParse(data);
    if (result.success) return {};
    const found = {};
    for (const issue of result.error.issues) {
      const key = issue.path[0];
      if (!found[key]) found[key] = issue.message;
    }
    return found;
  }

  async function onSubmit(event) {
    event.preventDefault();
    // One request at a time: a quick double click must not send twice.
    if (submitting.current || status === "sent") return;
    const form = formRef.current;
    const raw = Object.fromEntries(new FormData(form).entries());
    const found = validate(raw);
    setErrors(found);
    setFailure("");

    if (Object.keys(found).length) {
      formError("validation");
      // Move focus to the summary so the problems are announced.
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    if (!token) {
      formError(TURNSTILE_SITE_KEY ? "turnstile" : "unavailable");
      setFailure(
        TURNSTILE_SITE_KEY
          ? "Please wait for the security check to finish, then send again."
          : `The form isn’t available right now. Please email ${site.email}.`
      );
      return;
    }

    submitting.current = true;
    setStatus("sending");
    let response;
    try {
      response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...raw, source, turnstileToken: token }),
      });
    } catch {
      response = null;
    }

    const confirmed = response?.ok
      ? Boolean((await response.json().catch(() => null))?.success)
      : false;
    if (confirmed) {
      setStatus("sent");
      // generate_lead only after the server confirms the inquiry, once, and
      // never for a filled honeypot (the server answers bots with a 200 too).
      // Only the form location and the chosen service: nothing the visitor typed.
      if (!leadTracked.current && !raw.website) {
        leadTracked.current = true;
        track(EVENTS.generateLead, {
          form_location: formLocation,
          service: raw.service,
        });
      }
      return;
    }

    submitting.current = false;
    setStatus("failed");
    const code = response?.status;
    formError(
      !response
        ? "network"
        : code === 429
        ? "rate_limited"
        : code === 403
        ? "turnstile"
        : code === 400
        ? "validation"
        : "server"
    );
    setFailure(
      code === 429
        ? `Too many attempts in a short time. Please wait a minute and send again, or email ${site.email}.`
        : `Your inquiry didn’t send. Please try again, or email ${site.email}.`
    );
    setToken("");
    turnstileRef.current?.reset();
  }

  const headingId = id("h");

  if (status === "sent") {
    return (
      <div className={styles.form} role="status" aria-live="polite">
        <h3>Thanks. Your inquiry is on its way.</h3>
        <p className={styles.done}>
          {site.replyTime} We’ve also sent a confirmation to your email address.
        </p>
      </div>
    );
  }

  const invalid = (name) => (errors[name] ? { "aria-invalid": true } : {});
  const describedBy = (...ids) => ids.filter(Boolean).join(" ") || undefined;
  const errorText = (name) =>
    errors[name] ? (
      <p className={styles.err} id={id(`${name}-e`)}>
        {errors[name]}
      </p>
    ) : null;
  const errorId = (name) => (errors[name] ? id(`${name}-e`) : null);
  const errorKeys = FIELD_ORDER.filter((key) => errors[key]);

  return (
    // method/action are a safety net only: the button is disabled until hydration, and
    // a forced native POST lands on the JSON-only API (415) with nothing in the URL.
    <form
      ref={formRef}
      className={styles.form}
      method="post"
      action="/api/contact"
      noValidate
      aria-labelledby={headingId}
      onSubmit={onSubmit}
      onInput={onFirstInput}
      onChange={onFirstInput}
    >
      <h3 id={headingId}>
        {full ? "Tell us about your project" : "Let’s Hear Your Idea"}
      </h3>
      <p className={styles.req}>
        Fields marked <span aria-hidden="true">*</span> are required.
      </p>

      {errorKeys.length > 0 && (
        <div className={styles.sum} ref={summaryRef} tabIndex={-1} role="alert">
          <h4>Please fix the following:</h4>
          <ul>
            {errorKeys.map((key) => (
              <li key={key}>
                <a href={`#${id(key)}`}>
                  {SUMMARY_LABELS[key]}: {errors[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className={styles.fg}>
        <div className={styles.f}>
          <label htmlFor={id("name")}>
            Full name <span aria-hidden="true">*</span>
          </label>
          <input
            id={id("name")}
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-describedby={describedBy(errorId("name"))}
            {...invalid("name")}
          />
          {errorText("name")}
        </div>
        <div className={styles.f}>
          <label htmlFor={id("email")}>
            Email address <span aria-hidden="true">*</span>
          </label>
          <input
            id={id("email")}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-describedby={describedBy(errorId("email"))}
            {...invalid("email")}
          />
          {errorText("email")}
        </div>
        <div className={`${styles.f} ${styles.full}`}>
          <label htmlFor={id("business")}>Business name</label>
          <input
            id={id("business")}
            name="business"
            type="text"
            autoComplete="organization"
          />
        </div>
        <div className={styles.f}>
          <label htmlFor={id("service")}>
            What can we help with? <span aria-hidden="true">*</span>
          </label>
          <select
            id={id("service")}
            name="service"
            required
            defaultValue=""
            aria-describedby={describedBy(errorId("service"))}
            {...invalid("service")}
          >
            <option value="">Select one</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errorText("service")}
        </div>
        <div className={styles.f}>
          <label htmlFor={id("budget")}>Budget range</label>
          <select id={id("budget")} name="budget" defaultValue="">
            <option value="">Select a range (optional)</option>
            {budgetOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        {full && (
          <div className={`${styles.f} ${styles.full}`}>
            <label htmlFor={id("location")}>Where is your business?</label>
            <p className={styles.hint} id={id("location-h")}>
              Optional. Helpful if you’d like to meet in person in Charlotte or
              the Valley.
            </p>
            <input
              id={id("location")}
              name="location"
              type="text"
              autoComplete="address-level2"
              aria-describedby={id("location-h")}
            />
          </div>
        )}
        <div className={`${styles.f} ${styles.full}`}>
          <label htmlFor={id("description")}>
            Tell us about your project <span aria-hidden="true">*</span>
          </label>
          <p className={styles.hint} id={id("description-h")}>
            A sentence or two is plenty (at least 10 characters).
          </p>
          <textarea
            id={id("description")}
            name="description"
            required
            minLength={10}
            aria-describedby={describedBy(
              id("description-h"),
              errorId("description")
            )}
            {...invalid("description")}
          />
          {errorText("description")}
        </div>
        {/* Honeypot, hidden from people and assistive technology. */}
        <div className={styles.hp} aria-hidden="true">
          <label htmlFor={id("website")}>Website</label>
          <input
            id={id("website")}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
      </div>

      <div className={styles.check}>
        {TURNSTILE_SITE_KEY ? (
          <Turnstile
            ref={turnstileRef}
            siteKey={TURNSTILE_SITE_KEY}
            options={{ theme: "light", size: "flexible" }}
            onSuccess={(value) => {
              if (process.env.NODE_ENV === "development") {
                console.info("[Turnstile] Challenge completed");
              }

              setToken(value);
            }}
            onExpire={() => {
              if (process.env.NODE_ENV === "development") {
                console.warn("[Turnstile] Token expired");
              }

              setToken("");
            }}
            onError={(code) => {
              if (process.env.NODE_ENV === "development") {
                console.error("[Turnstile] Challenge failed:", code);
              }

              setToken("");
            }}
          />
        ) : (
          <p className={styles.checkNote}>
            <b>Security check</b> (Cloudflare Turnstile) appears here once its
            site key is configured.
          </p>
        )}
      </div>

      <noscript>
        <p className={styles.fail}>
          Sending this form needs JavaScript. Please email{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a> instead.
        </p>
      </noscript>

      {failure && (
        <p className={styles.fail} role="alert">
          {failure}
        </p>
      )}

      <div className={styles.fa}>
        <button
          className={styles.submit}
          type="submit"
          disabled={!hydrated || status === "sending"}
        >
          {status === "sending" ? "Sending…" : "Send Inquiry"}
        </button>
        <p>
          Trouble sending? Email{" "}
          <a href={`mailto:${site.email}`} data-cta-location="contact_form">
            {site.email}
          </a>
        </p>
      </div>
      <p className={styles.fmeta}>
        {site.replyTime} We’ll use your details only to reply to your inquiry.
        {privacyHref && (
          <>
            {" "}
            <Link href={privacyHref}>Privacy Policy</Link>
          </>
        )}
      </p>
    </form>
  );
}
