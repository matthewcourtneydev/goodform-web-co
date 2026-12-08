import { site, siteUrl, socialLinks } from "@/config/site";

// Structured data built only from confirmed facts: name, website, email,
// founder, logo, social profiles and the places Goodform works. No address,
// telephone number, ratings, reviews, prices-as-offers or memberships.

const abs = (path) => `${siteUrl}${path}`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": abs("/#organization"),
    name: site.name,
    url: abs("/"),
    email: site.email,
    logo: abs(site.logo),
    image: abs(site.ogImage.url),
    description: site.description,
    founder: { "@type": "Person", name: site.founder },
    areaServed: [
      { "@type": "City", name: "Charlotte, NC" },
      { "@type": "Place", name: "Athens, Sayre and Waverly (the Valley)" },
    ],
    knowsAbout: ["Website design", "Web development", "Website redesign", "Technical SEO"],
    sameAs: socialLinks.map((link) => link.href),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": abs("/#website"),
    name: site.name,
    url: abs("/"),
    publisher: { "@id": abs("/#organization") },
    inLanguage: "en-US",
  };
}

// items: [{ name, path }]; the last item is the current page.
export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function articleSchema(article) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.published,
    dateModified: article.updated || article.published,
    author: { "@type": "Person", name: site.founder },
    publisher: { "@id": abs("/#organization") },
    mainEntityOfPage: abs(`/resources/${article.slug}`),
    inLanguage: "en-US",
  };
}

export function serviceSchema({ name, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: abs(path),
    provider: { "@id": abs("/#organization") },
  };
}
