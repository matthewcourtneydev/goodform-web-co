"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import Link from "next/link";

import {
  getConsent,
  setConsent,
  subscribeConsent,
  PREFERENCES_EVENT,
} from "@/lib/consent";

import styles from "./PrivacyConsent.module.scss";

const subscribeHydration = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;
const getServerConsent = () => null;

export default function PrivacyConsent({
  privacyPublished = false,
}) {
  const hydrated = useSyncExternalStore(
    subscribeHydration,
    getClientSnapshot,
    getServerSnapshot
  );

  const preference = useSyncExternalStore(
    subscribeConsent,
    getConsent,
    getServerConsent
  );

  const [preferencesOpen, setPreferencesOpen] =
    useState(false);

  const [error, setError] = useState(false);

  const headingRef = useRef(null);
  const previousFocus = useRef(null);

  const visible =
    hydrated &&
    (preference === null || preferencesOpen);

  useEffect(() => {
    let focusFrame = null;

    function openPreferences() {
      previousFocus.current = document.activeElement;

      setError(false);
      setPreferencesOpen(true);

      if (focusFrame !== null) {
        window.cancelAnimationFrame(focusFrame);
      }

      focusFrame = window.requestAnimationFrame(() => {
        headingRef.current?.focus();
        focusFrame = null;
      });
    }

    window.addEventListener(
      PREFERENCES_EVENT,
      openPreferences
    );

    return () => {
      if (focusFrame !== null) {
        window.cancelAnimationFrame(focusFrame);
      }

      window.removeEventListener(
        PREFERENCES_EVENT,
        openPreferences
      );
    };
  }, []);

  function choose(value) {
    const previous = getConsent();

    if (!setConsent(value)) {
      setPreferencesOpen(true);
      setError(true);
      return;
    }

    setPreferencesOpen(false);
    setError(false);

    if (
      value === "declined" &&
      previous === "accepted"
    ) {
      window.location.reload();
      return;
    }

    previousFocus.current?.focus();
    previousFocus.current = null;
  }

  if (!visible) return null;

  return (
    <section
      className={styles.banner}
      aria-labelledby="privacy-consent-heading"
    >
      <h2
        id="privacy-consent-heading"
        ref={headingRef}
        tabIndex={-1}
      >
        Your privacy matters.
      </h2>

      <p>
        We use optional analytics to understand how
        our website is used and where we can make
        improvements. You can accept or decline
        analytics without affecting your experience.
      </p>

      {preference && (
        <p className={styles.current}>
          Current preference:{" "}
          {preference === "accepted"
            ? "Analytics accepted"
            : "Analytics declined"}
        </p>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          onClick={() => choose("declined")}
        >
          Decline analytics
        </button>

        <button
          type="button"
          onClick={() => choose("accepted")}
        >
          Accept analytics
        </button>
      </div>

      {privacyPublished && (
        <Link
          href="/privacy"
          className={styles.policy}
        >
          Privacy policy
        </Link>
      )}

      {error && (
        <p className={styles.error} role="alert">
          Your preference could not be saved.
          Please check your browser storage settings
          and try again.
        </p>
      )}
    </section>
  );
}