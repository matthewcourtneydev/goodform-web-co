import styles from "./Article.module.scss";

export default function PullQuote({ children }) {
  return (
    <blockquote className={styles.pq}>
      <p>{children}</p>
    </blockquote>
  );
}
