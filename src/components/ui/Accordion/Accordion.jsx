import styles from "./Accordion.module.scss";

// Native <details> disclosure list; works without JavaScript.
// items: [{ q, a }] where `a` is JSX. The first item starts open.
export default function Accordion({ items }) {
  return (
    <div className={styles.acc}>
      {items.map(({ q, a }, index) => (
        <details key={q} open={index === 0}>
          <summary>
            <span>{q}</span>
            <i aria-hidden="true" />
          </summary>
          <div className={styles.ans}>{a}</div>
        </details>
      ))}
    </div>
  );
}
