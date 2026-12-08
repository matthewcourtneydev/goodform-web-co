import { showDrafts } from "@/config/site";
import styles from "./Draft.module.scss";

// Marks where an image is still to be supplied. Renders nothing in
// production, so no placeholder imagery is ever published.
export default function Placeholder({ children, className = "" }) {
  if (!showDrafts) return null;
  return (
    <div className={`${styles.phd} ${className}`} role="img" aria-label={`Placeholder: ${children}`}>
      <span className={styles.tag}>Provisional</span>
      <span>{children}</span>
    </div>
  );
}
