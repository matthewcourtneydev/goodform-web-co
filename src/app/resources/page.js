import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import DraftNote from "@/components/ui/Draft/DraftNote";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import ArticleIndex from "@/components/resources/ArticleIndex";
import ArticleCover, { hasCoverArt } from "@/components/resources/ArticleCover";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import { categories, hasResources, listedArticles } from "@/content/resources";
import { pageMetadata } from "@/lib/metadata";
import styles from "./resources.module.scss";

export const metadata = pageMetadata({
  title: "Resources",
  description: "Plain-language guides for small-business owners about websites, search and working with a web designer.",
  path: "/resources",
});

export default function ResourcesPage() {
  // Until an article is published, the Resources section stays unpublished.
  if (!hasResources()) notFound();

  const items = listedArticles().map((article) => ({
    slug: article.slug,
    title: article.title,
    description: article.description,
    category: article.category,
    readingTime: article.readingTime,
    featuredGraphic: article.featuredGraphic || null,
    href: article.Body ? `/resources/${article.slug}` : null,
    cover: <ArticleCover id={article.cover} category={article.category} />,
    typeCover: !hasCoverArt(article.cover),
  }));

  return (
    <>
      <section className={styles.hero}>
        <div className={`wrap ${styles.heroGrid}`}>
          <div>
            <Breadcrumbs items={[{ name: "Resources", path: "/resources" }]} />
            <h1 className="ph1">Resources</h1>
            <p className="ph-lead">Plain-language guides for small-business owners about websites, search and working with a web designer.</p>
          </div>
        </div>
      </section>

      <section className="sec-b" aria-label="Articles">
        <div className="wrap">
          <ArticleIndex articles={items} categories={categories} />
          <p className={styles.more}>More guides are on the way, including redesign advice and how to prepare for a website project.</p>
        </div>
      </section>

      <ClosingCta
        title="Have a question we haven’t answered?"
        text="Ask us directly. We typically reply within two business days."
        button="Get in Touch"
      />
    </>
  );
}
