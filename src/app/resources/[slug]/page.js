import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import Prose from "@/components/ui/Prose/Prose";
import ArticleCard, { ArticleGrid } from "@/components/resources/ArticleCard";
import ArticleCover, { hasCoverArt } from "@/components/resources/ArticleCover";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import JsonLd from "@/components/layout/JsonLd";
import Byline from "@/components/resources/Byline";
import { getArticle, listedArticles, readableArticles } from "@/content/resources";
import { pageMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/structuredData";
import styles from "./article.module.scss";

export const dynamicParams = false;

export function generateStaticParams() {
  return readableArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/resources/${article.slug}`,
    type: "article",
    noindex: article.status !== "published",
  });
}

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const { Body } = article;
  const published = article.status === "published";
  const related = listedArticles().filter((item) => item.slug !== article.slug);

  return (
    <>
      {published && <JsonLd data={articleSchema(article)} />}
      <article>
        <header className={styles.hd}>
          <div className={`wrap ${styles.hw}`}>
            <Breadcrumbs tone="sand" items={[{ name: "Resources", path: "/resources" }, { name: article.shortTitle || article.title, path: `/resources/${article.slug}` }]} />
            <p className="lab">{article.category}</p>
            <h1 className="ph1">{article.title}</h1>
            <p className={styles.dek}>{article.description}</p>
            <div className={styles.meta}>
              <Byline />
              <p>
                {published ? <time dateTime={article.published}>{formatDate(article.published)}</time> : <span className={styles.draft}>Draft. Not yet published</span>}
                <span className={styles.rt}>{article.readingTime}</span>
              </p>
            </div>
          </div>
        </header>
        <div className={`wrap ${styles.grid}`}>
          {article.toc?.length > 0 && (
            <nav className={styles.toc} aria-label="In this article">
              <p className="lab">In this article</p>
              <ol>
                {article.toc.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`}>{label}</a>
                  </li>
                ))}
              </ol>
            </nav>
          )}
          <Prose className={styles.body}>
            <Body />
            <div className={styles.foot}>
              <Byline />
              <p>Matthew designs and builds websites for small businesses at Goodform Web Co.</p>
            </div>
          </Prose>
        </div>
      </article>

      {related.length > 0 && (
        <section className="sec bg-paper" aria-labelledby="rel-h">
          <div className="wrap">
            <h2 id="rel-h" className={styles.relH}>
              Keep reading
            </h2>
            <ArticleGrid>
              {related.map((item) => (
                <ArticleCard
                  key={item.slug}
                  article={{ ...item, href: item.Body ? `/resources/${item.slug}` : null, typeCover: !hasCoverArt(item.cover) }}
                  cover={<ArticleCover id={item.cover} category={item.category} />}
                />
              ))}
            </ArticleGrid>
          </div>
        </section>
      )}

      <ClosingCta
        title="Want a price for your website?"
        text="Tell us what you need and you’ll get a clear, fixed-price proposal."
        button="Get a Proposal"
      />
    </>
  );
}
