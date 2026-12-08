import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import Prose from "@/components/ui/Prose/Prose";
import { isLegalVisible, legalPages } from "@/content/legal";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/metadata";
import styles from "./LegalPage.module.scss";

export function legalMetadata(key) {
  const page = legalPages[key];
  return pageMetadata({
    title: page.title,
    description: page.intro,
    path: `/${page.slug}`,
    noindex: page.status !== "published",
  });
}

// Shared legal-page template. Drafts are visible only in development and
// draft previews, with a clear "not legally reviewed" banner.
export default function LegalPage({ pageKey }) {
  if (!isLegalVisible(pageKey)) notFound();
  const page = legalPages[pageKey];
  const isDraft = page.status !== "published";

  return (
    <section className={styles.lg}>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.hd}>
          <Breadcrumbs items={[{ name: page.title, path: `/${page.slug}` }]} />
          <h1 className="ph1">{page.title}</h1>
          {isDraft && (
            <div className={styles.warn}>
              <b>Not legally reviewed.</b> This page shows the layout and the topics the final text will cover. Final wording
              follows legal review (OP-2, OP-3).
            </div>
          )}
          <p className={styles.up}>Last updated: {page.updated || "to be set on publication"}</p>
        </div>
        <nav className={styles.toc} aria-label="On this page">
          <p className="lab">On this page</p>
          <ol>
            {page.sections.map(([heading], index) => (
              <li key={heading}>
                <a href={`#s${index}`}>{heading}</a>
              </li>
            ))}
          </ol>
        </nav>
        <Prose>
          <p className={styles.lede}>{page.intro}</p>
          {page.sections.map(([heading, text], index) => (
            <div key={heading}>
              <h2 id={`s${index}`}>{heading}</h2>
              <p>{text}</p>
            </div>
          ))}
          <p className={styles.contact}>
            Questions about this page? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </Prose>
      </div>
    </section>
  );
}
