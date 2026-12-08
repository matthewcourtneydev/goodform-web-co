
"use client";

import {
  openPrivacyPreferences,
} from "@/lib/consent";

import styles from "./PrivacyConsent.module.scss";

export default function PrivacyPreferences() {
  return (
    <button
      type="button"
      className={styles.preferences}
      onClick={openPrivacyPreferences}
    >
      Privacy Preferences
    </button>
  );
}
