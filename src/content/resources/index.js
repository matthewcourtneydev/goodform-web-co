import { showDrafts } from "@/config/site";
import SmallBusinessWebsiteCost from "./articles/small-business-website-cost";

// Resources: plain-language guides (roadmap A1–A12; A1–A3 approved for launch).
// status: "published" (live), "draft" (written, under review) or "planned"
// (title and summary only). Only published articles appear in production.
// To publish: finish the text, set status to "published" and add `published`
// (ISO date). Optional `updated` for later revisions.

export const categories = [
  "Working with a web designer",
  "Getting found",
  "Running your business online",
  "Website basics",
];

export const articles = [
  {
    slug: "small-business-website-cost",
    roadmapId: "A1",
    cover: "COVER-A1",
    title: "How much does a small-business website cost?",
    shortTitle: "Website costs",
    description:
      "What you’re actually paying for, typical price ranges and what a good proposal should tell you.",
    category: "Working with a web designer",
    readingTime: "8 min read",
    status: "draft",
    published: null,
    featuredGraphic: { symbol: "$", caption: "What goes into the price" },
    toc: [
      ["the-short-answer", "The short answer"],
      ["what-affects-the-price", "What affects the price"],
      ["what-a-proposal-should-include", "What a proposal should include"],
      ["costs-after-launch", "Costs after launch"],
      ["questions-to-ask", "Questions to ask"],
    ],
    Body: SmallBusinessWebsiteCost,
  },
  {
    slug: "getting-found-on-google",
    roadmapId: "A2",
    cover: "COVER-A2",
    title: "Google can’t recommend what it can’t find",
    description:
      "How search engines discover, read and list your website, explained without the jargon.",
    category: "Getting found",
    readingTime: "7 min read",
    status: "planned",
    published: null,
  },
  {
    slug: "do-you-own-your-website",
    roadmapId: "A3",
    cover: "COVER-A3",
    title: "Do you actually own your website?",
    description:
      "Domains, hosting, code, design files and licenses: what to check before you sign.",
    category: "Working with a web designer",
    readingTime: "6 min read",
    status: "planned",
    published: null,
  },
];

const visible = (article) =>
  article.status === "published" || (showDrafts && article.status !== "hidden");

// Articles that can be listed (published, or any status in draft previews).
export const listedArticles = () => articles.filter(visible);

// Articles with a page (planned ones have no body yet).
export const readableArticles = () => articles.filter((a) => visible(a) && a.Body);

export const getArticle = (slug) => readableArticles().find((a) => a.slug === slug);

export const hasResources = () => listedArticles().length > 0;

export const publishedArticles = () => articles.filter((a) => a.status === "published" && a.Body);
