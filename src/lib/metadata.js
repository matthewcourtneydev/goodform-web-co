import { site } from "@/config/site";

// Page metadata with a canonical URL and matching Open Graph / Twitter data.
// Relative URLs resolve against metadataBase (set in the root layout).
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = "website",
  noindex = false,
  absoluteTitle = false,
}) {
  const images = image
    ? [{ url: image.url || image.src, width: image.width, height: image.height, alt: image.alt || title }]
    : [site.ogImage];
  const socialTitle = absoluteTitle ? title : `${title} | ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: site.name,
      locale: "en_US",
      title: socialTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: images.map((item) => item.url),
    },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
