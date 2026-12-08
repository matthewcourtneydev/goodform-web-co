"use client";

import { useState } from "react";
import Link from "next/link";
import Byline from "./Byline";
import ArticleCard, { ArticleGrid } from "./ArticleCard";
import styles from "./Resources.module.scss";

// Topic filter and article list. `articles` are plain objects prepared on the
// server: { slug, title, description, category, readingTime, href|null,
// featuredGraphic, cover }. `cover` is the cover slot, already rendered.
export default function ArticleIndex({ articles, categories }) {
  const [topic, setTopic] = useState("All");
  const shown = topic === "All" ? articles : articles.filter((article) => article.category === topic);
  const [featured, ...rest] = shown;

  const title = (article, Heading) => (
    <Heading>{article.href ? <Link href={article.href}>{article.title}</Link> : article.title}</Heading>
  );

  return (
    <>
      <div className={styles.filter} role="group" aria-label="Topics">
        {["All", ...categories].map((name) => (
          <button key={name} type="button" aria-pressed={topic === name} onClick={() => setTopic(name)}>
            {name}
          </button>
        ))}
      </div>

      <div aria-live="polite">
        {!featured && <p className={styles.empty}>No guides on this topic yet. More are on the way.</p>}

        {featured && (
          <article className={styles.feat}>
            {featured.href ? (
              <Link className={styles.fi} href={featured.href} tabIndex={-1} aria-hidden="true">
                <Graphic article={featured} />
              </Link>
            ) : (
              <div className={styles.fi} aria-hidden="true">
                <Graphic article={featured} />
              </div>
            )}
            <div>
              <p className="lab">{featured.category}</p>
              {title(featured, "h2")}
              <p className={styles.dek}>{featured.description}</p>
              <Byline />
              <p className={styles.m}>{featured.readingTime}</p>
            </div>
          </article>
        )}

        {rest.length > 0 && (
          <ArticleGrid className={styles.list}>
            {rest.map((article) => (
              <ArticleCard key={article.slug} article={article} cover={article.cover} as="h2" />
            ))}
          </ArticleGrid>
        )}
      </div>
    </>
  );
}

function Graphic({ article }) {
  const graphic = article.featuredGraphic;
  return (
    <span className={styles.num}>
      {graphic?.symbol || "G"}
      {graphic?.caption && <small>{graphic.caption}</small>}
    </span>
  );
}
