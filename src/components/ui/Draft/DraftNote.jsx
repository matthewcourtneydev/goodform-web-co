import { showDrafts } from "@/config/site";
import styles from "./Draft.module.scss";

// Review notes about provisional content or pending operational items.
// Shown in development and draft previews only; never in production.
export default function DraftNote({ label = "Provisional", children, className = "" }) {
  if (!showDrafts) return null;
  return (
    <p className={`${styles.note} ${className}`}>
      <span className={styles.tag}>{label}</span> {children}
    </p>
  );
}
