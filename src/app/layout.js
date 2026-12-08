import "@/styles/globals.scss";

import { displayFont, bodyFont } from "@/styles/fonts";
import { site, siteUrl } from "@/config/site";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import Analytics from "@/components/layout/Analytics";
import JsonLd from "@/components/layout/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/structuredData";
import { hasResources } from "@/content/resources";
import { isLegalVisible, legalPages } from "@/content/legal";
import PrivacyConsent from "@/components/layout/PrivacyConsent/PrivacyConsent";
import sitemap from "./sitemap";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Goodform Web Co. | Custom Websites for Small Businesses",
    template: "%s | Goodform Web Co.",
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.name,
    images: [site.ogImage],
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Web Design and Development",
};

export const viewport = {
  themeColor: "#fbf6ec",
};

export default function RootLayout({ children }) {
  const showResources = hasResources();
  const legalLinks = Object.keys(legalPages)
    .filter(isLegalVisible)
    .map((key) => [`/${legalPages[key].slug}`, legalPages[key].title]);

    const approvedPaths = sitemap().map(
      (entry) => new URL(entry.url).pathname
    );
  return (
    <html
      lang="en-US"
      className={`${displayFont.variable} ${bodyFont.variable}`}
    >
      <body>
        <a className="skip" href="#main">
          Skip to main content
        </a>
        <Header showResources={showResources} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer showResources={showResources} legalLinks={legalLinks} />
        {/* Slight lift for the swimming otter on cream (from the approved design). */}
        <svg
          width="0"
          height="0"
          style={{ position: "absolute" }}
          aria-hidden="true"
          focusable="false"
        >
          <filter id="lift" colorInterpolationFilters="sRGB">
            <feColorMatrix
              type="matrix"
              values="1.0324 0 0 0 0  0 1.0581 0 0 0  0 0 1.1087 0 0  0 0 0 1 0"
            />
          </filter>
        </svg>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />

        <PrivacyConsent privacyPublished={isLegalVisible("privacy")} />

        <Analytics approvedPaths={approvedPaths} />
      </body>
    </html>
  );
}
