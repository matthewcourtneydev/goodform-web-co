import Hero from "@/components/home/Hero";
import WhatWeDo from "@/components/home/WhatWeDo";
import FeaturedWork from "@/components/home/FeaturedWork";
import WhyGoodform from "@/components/home/WhyGoodform";
import Process from "@/components/home/Process";
import Pricing from "@/components/home/Pricing";
import Founder from "@/components/home/Founder";
import ContactSection from "@/components/home/ContactSection";
import { projects, projectHref, shot } from "@/data/projects";
import { isLegalPublished } from "@/content/legal";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/config/site";

export const metadata = pageMetadata({
  title: "Goodform Web Co. | Custom Websites for Small Businesses",
  absoluteTitle: true,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  // Prepared on the server so the picker only receives what it shows.
  const featured = projects.map((project) => ({
    slug: project.slug,
    name: project.name,
    nameLines: project.nameLines,
    summary: project.caseStudy.summary,
    feature: project.feature,
    href: projectHref(project),
    place: project.place,
    kind: project.kind,
    status: project.status,
    year: project.year,
    images: {
      back: shot(project, "desktop-2"),
      front: shot(project, "desktop"),
      phone: shot(project, "case-study-mobile"),
      thumb: shot(project, "case-study-main"),
    },
  }));

  return (
    <>
      <Hero />
      <WhatWeDo />
      <FeaturedWork items={featured} />
      <WhyGoodform />
      <Process />
      <Pricing />
      <Founder />
      <ContactSection privacyHref={isLegalPublished("privacy") ? "/privacy" : null} />
    </>
  );
}
