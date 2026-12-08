import Link from "next/link";
import styles from "./ArticleCard.module.scss";

// The reusable article card (Resources list and Keep Reading): a cover area,
// the topic, title, summary, reading time and a clear route to the article.
// The whole card is one link (the title's link stretches over it), so there
// is a single tab stop and a large click area. `cover` is the rendered
// ArticleCover, passed in from the server.
export default function ArticleCard({ article, cover, as: Heading = "h3" }) {
  const { href, title, description, category, readingTime, typeCover } = article;
  return (
    <article className={`${styles.card} ${href ? styles.linked : ""}`}>
      <div className={styles.cover}>{cover}</div>
      {/* A type-only cover already names the topic. */}
      {!typeCover && <p className={styles.cat}>{category}</p>}
      <Heading className={styles.title}>
        {href ? (
          <Link href={href} className={styles.link}>
            {title}
          </Link>
        ) : (
          title
        )}
      </Heading>
      <p className={styles.dek}>{description}</p>
      <p className={styles.meta}>
        <span>{readingTime}</span>
        {href ? (
          <span className={styles.go} aria-hidden="true">
            Read the guide
          </span>
        ) : (
          <span className={styles.soon}>Coming soon</span>
        )}
      </p>
    </article>
  );
}

export function ArticleGrid({ children, className = "" }) {
  return <div className={`${styles.grid} ${className}`}>{children}</div>;
}
