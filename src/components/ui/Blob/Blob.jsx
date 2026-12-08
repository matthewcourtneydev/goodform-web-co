import styles from "./Blob.module.scss";

// The soft background shape behind illustrations and screenshot groups.
export default function Blob({ className = "", fill = "var(--sage-l)" }) {
  return (
    <svg className={`${styles.blob} ${className}`} viewBox="0 0 600 520" aria-hidden="true" focusable="false">
      <path
        d="M86 118C150 22 300-8 420 34 540 76 610 196 580 312 550 428 420 510 284 512 148 514 28 446 8 330-12 214 22 214 86 118Z"
        style={{ fill }}
      />
    </svg>
  );
}
