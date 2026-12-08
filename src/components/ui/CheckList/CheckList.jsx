import styles from "./CheckList.module.scss";

// Ticked list of inclusions. `columns` 1 or 2 (2 collapses to 1 on phones).
export default function CheckList({ items, columns = 2, className = "" }) {
  return (
    <ul className={`${styles.incl} ${columns === 1 ? styles.one : ""} ${className}`}>
      {items.map((item) => (
        <li key={typeof item === "string" ? item : item.key}>{typeof item === "string" ? item : item.content}</li>
      ))}
    </ul>
  );
}
