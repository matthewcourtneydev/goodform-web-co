import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import Button from "@/components/ui/Button/Button";
import Blob from "@/components/ui/Blob/Blob";
import BrowserFrame from "@/components/ui/Frames/BrowserFrame";
import PhoneFrame from "@/components/ui/Frames/PhoneFrame";
import ProjectFacts from "@/components/ui/ProjectFacts/ProjectFacts";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import { projects, projectHref, shot } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import styles from "./work.module.scss";

export const metadata = pageMetadata({
  title: "Our Work",
  description:
    "Websites designed and built by Goodform Web Co. for small businesses in Pittsburgh, Rock Hill, Charlotte and Athens, PA.",
  path: "/work",
});

// Tile layout from the approved design, in project order after the lead.
const tiles = ["wide", "tall", "std", "wide2"];

export default function WorkPage() {
  const [lead, ...rest] = projects;
  return (
    <>
      {/* No hero illustration (owner, 2026-12-05): the projects are the visual
          focus. The heading and introduction share the row, so the hero is
          short and leads straight into the featured project. */}
      <section className={styles.hero}>
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Our Work", path: "/work" }]} />
          <div className={styles.heroGrid}>
            <h1 className="ph1">Our Work</h1>
            <p className="ph-lead">
              Five websites completed in 2026, for businesses in Pittsburgh, Rock Hill, Charlotte and Athens. Each one
              designed around the business it’s for.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.lead} aria-labelledby="lead-h">
        <div className={`wrap ${styles.leadGrid}`}>
          <div className={styles.stage}>
            <Blob className={styles.blob} />
            <BrowserFrame image={shot(lead, "desktop")} alt={`${lead.name} home page on desktop`} className={styles.a} priority sizes="(max-width: 1000px) 80vw, 52vw" />
            <BrowserFrame image={shot(lead, "desktop-3")} alt={`A ${lead.name} services page`} className={styles.b} sizes="(max-width: 1000px) 58vw, 38vw" />
            <PhoneFrame image={shot(lead, "case-study-mobile")} alt={`${lead.name} website on a phone`} className={styles.c} />
          </div>
          <div className={styles.info}>
            <p className="lab">Newest project</p>
            <h2 id="lead-h">{lead.name}</h2>
            <ProjectFacts project={lead} />
            <p>{lead.short}</p>
            <Button href={projectHref(lead)}>
              View Case Study<span className="vh">: {lead.name}</span>
            </Button>
          </div>
        </div>
      </section>

      <section className="sec-b" aria-label="More projects">
        <div className={`wrap ${styles.grid}`}>
          {rest.map((project, index) => {
            const layout = tiles[index];
            const image = shot(project, layout === "tall" ? "case-study-mobile" : "case-study-main");
            return (
              <article className={`${styles.tile} ${styles[layout]}`} key={project.slug}>
                <Link className={styles.img} href={projectHref(project)} tabIndex={-1} aria-hidden="true">
                  <Image src={image.src} width={image.width} height={image.height} alt="" sizes={layout === "wide2" ? "(max-width: 900px) 100vw, 90vw" : "(max-width: 900px) 100vw, 55vw"} />
                </Link>
                <ProjectFacts project={project} className={styles.facts} />
                <h2>
                  <Link href={projectHref(project)}>{project.name}</Link>
                </h2>
                <p>{project.short}</p>
              </article>
            );
          })}
        </div>
      </section>

      <ClosingCta
        title="Your business could be next."
        text="Every project here started with a conversation. We typically reply within two business days."
        slim
      />
    </>
  );
}
