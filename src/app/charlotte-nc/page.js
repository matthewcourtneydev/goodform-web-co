import Image from "next/image";
import Link from "next/link";
import LocationHero from "@/components/locations/LocationHero";
import SectionHeader from "@/components/ui/SectionHeader/SectionHeader";
import Button from "@/components/ui/Button/Button";
import ClosingCta from "@/components/ui/ClosingCta/ClosingCta";
import { getProject, isLive, projectHref, shot } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import styles from "@/components/locations/Location.module.scss";

export const metadata = pageMetadata({
  title: "Web Design in Charlotte, NC",
  description:
    "Goodform Web Co. is based in Charlotte, NC, designing and building custom websites for small businesses. In-person meetings by appointment.",
  path: "/charlotte-nc",
});

export default function CharlottePage() {
  const work = [
    { project: getProject("alexandria-hair-studios"), text: null, cls: styles.c1 },
    { project: getProject("sun-sisters"), text: "A polished online presence for a new, sister-owned mobile spray tanning business." },
    { project: getProject("casa-de-fades"), text: "A bold, bilingual website for a barbershop just south of Charlotte." },
  ];

  return (
    <>
      <LocationHero
        crumb="Charlotte, NC"
        path="/charlotte-nc"
        label="Charlotte, NC"
        title="Based in Charlotte. Building for businesses here and beyond."
        lead="Goodform is based in Charlotte. If you’re nearby, we can meet in person by appointment. If you’re not, we work just as well online."
        action="Start a Project"
        art="CLT-PHOTO"
      />

      <section className="sec bg-sage-l" aria-labelledby="cw-h">
        <div className="wrap">
          <SectionHeader id="cw-h" title="Charlotte-area work">
            Three projects from around Charlotte, each designed around a very different business.
          </SectionHeader>
          <div className={styles.clt}>
            {work.map(({ project, text, cls }) => {
              const image = shot(project, "case-study-main");
              return (
                <article className={cls} key={project.slug}>
                  <Link href={projectHref(project)} className={styles.ci} tabIndex={-1} aria-hidden="true">
                    <Image src={image.src} width={image.width} height={image.height} alt="" sizes="(max-width: 760px) 100vw, 55vw" />
                  </Link>
                  <p className={styles.cl}>
                    {project.place}
                    {!isLive(project) && <span className={styles.st}>{project.status}</span>}
                  </p>
                  <h3>
                    <Link href={projectHref(project)}>{project.name}</Link>
                  </h3>
                  <p>{text || project.short}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="mt-h">
        <div className={`wrap ${styles.two}`}>
          <div>
            <h2 id="mt-h">Meeting in person</h2>
            <p className="body-p">
              Some conversations are easier face to face. If you’re in the Charlotte area, mention it in your inquiry and
              we’ll find a time and place that suits you.
            </p>
            <p className="body-p">Prefer a video call? That works too. Most of a project happens online either way.</p>
          </div>
          <div>
            <h2>Not in Charlotte?</h2>
            <p className="body-p">
              We work with businesses from Charlotte to Pittsburgh, throughout the Valley and wherever you are.
            </p>
            <p className="body-p">
              Planning, design reviews and launch all work comfortably over video calls and email, so where your business is
              doesn’t change how we work together. See a recent project for{" "}
              <Button variant="text" href={projectHref(getProject("forest-hills-chiropractic"))}>
                a practice in Pittsburgh
              </Button>{" "}
              or{" "}
              <Button variant="text" href="/the-valley">
                our work in the Valley, Pennsylvania
              </Button>
              .
            </p>
          </div>
        </div>
      </section>

      <ClosingCta title="Starting something in Charlotte?" />
    </>
  );
}
