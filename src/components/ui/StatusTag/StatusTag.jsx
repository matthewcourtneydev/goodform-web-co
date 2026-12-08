import styles from "./StatusTag.module.scss";

// Honest status labels: "Implemented", "Working proof of concept",
// "Proposed solution", "Design exploration".
export default function StatusTag({ children, tone = "built" }) {
  return <span className={`${styles.tag} ${tone === "concept" ? styles.concept : ""}`}>{children}</span>;
}
