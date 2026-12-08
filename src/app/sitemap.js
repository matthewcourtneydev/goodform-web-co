import { siteUrl } from "@/config/site";
import { projects, projectHref } from "@/data/projects";
import { services } from "@/data/services";
import { publishedArticles } from "@/content/resources";
import { isLegalPublished, legalPages } from "@/content/legal";

// Published pages only: drafts, planned articles and unreviewed legal pages
// are left out until they are published.
export default function sitemap() {
  const url = (path) => `${siteUrl}${path === "/" ? "" : path}`;
  const pages = [
    "/",
    "/services",
    ...services.map((service) => service.href),
    "/work",
    ...projects.map(projectHref),
    "/about",
    "/contact",
    "/charlotte-nc",
    "/the-valley",
  ].map((path) => ({ url: url(path) }));

  const articles = publishedArticles();
  if (articles.length) {
    pages.push({ url: url("/resources") });
    articles.forEach((article) =>
      pages.push({ url: url(`/resources/${article.slug}`), lastModified: article.updated || article.published })
    );
  }

  Object.keys(legalPages)
    .filter(isLegalPublished)
    .forEach((key) => pages.push({ url: url(`/${legalPages[key].slug}`) }));

  return pages;
}
