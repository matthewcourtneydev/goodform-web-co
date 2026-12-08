import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import BrowserFrame from "@/components/ui/Frames/BrowserFrame";
import PhoneFrame from "@/components/ui/Frames/PhoneFrame";
import CheckList from "@/components/ui/CheckList/CheckList";
import DraftNote from "@/components/ui/Draft/DraftNote";
import WaveField from "@/components/motion/WaveField";
import CurveEdge from "@/components/motion/CurveEdge";
import { caseCurve } from "@/components/motion/compositions";
import { getProject, isLive, nextProject, projectHref, projects, shot, socialImage } from "@/data/projects";
import { pageMetadata } from "@/lib/metadata";
import styles from "./case-study.module.scss";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.name} Case Study`,
    description: project.caseStudy.metaDescription,
    path: projectHref(project),
    image: (({ src, width, height }) => ({ url: src, width, height, alt: `${project.name} website` }))(socialImage(project)),
  });
}

export default async function CaseStudyPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { colors, caseStudy: cs } = project;
  const next = nextProject(project);
  const nextImage = shot(next, "case-study-main");
  const darkTick = project.accentNeedsDarkening || project.light;

  // Each client's palette is used inside the presentation only.
  const clientColors = {
    "--cb": colors.bg,
    "--cd": colors.deep,
    "--cs": colors.soft,
    "--ca": colors.accent,
    "--co": colors.on,
    "--ci": colors.ink,
    "--tick": darkTick ? `color-mix(in srgb, ${colors.accent} 55%, #000)` : colors.accent,
  };

  const visitClass = project.light ? styles.visitLight : project.visitOnWhite ? styles.visitWhite : "";

  return (
    <div className={styles.cs} style={clientColors}>
      <section className={styles.hero}>
        <div className="wrap">
          <Breadcrumbs tone="client" items={[{ name: "Our Work", path: "/work" }, { name: project.name, path: projectHref(project) }]} />
          <div className={styles.ht}>
            <h1 className="ph1">{project.name}</h1>
            <p className={styles.sum}>{cs.summary}</p>
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>Location</dt>
              <dd>{project.place}</dd>
            </div>
            <div>
              <dt>Project</dt>
              <dd>{project.kind}</dd>
            </div>
            <div>
              <dt>Completed</dt>
              <dd>{project.year}</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </div>
          </dl>
          {project.url && isLive(project) && (
            <a className={`${styles.visit} ${visitClass}`} href={project.url} target="_blank" rel="noopener noreferrer" data-track-project={project.slug}>
              Visit Website<span className="vh"> (opens in a new tab)</span>
            </a>
          )}
        </div>
        {/* IMG_0535: the client colour gives way to the neutral page along a
            curve that passes behind the devices, so they bridge both. */}
        <WaveField shape={caseCurve} fit="stretch" className={styles.curve} />
        <div className={`wrap ${styles.stage}`}>
          <BrowserFrame image={shot(project, "desktop")} alt={`${project.name} home page on desktop`} className={styles.m} priority sizes="(max-width: 600px) 100vw, 84vw" />
          <PhoneFrame image={shot(project, "case-study-mobile")} alt={`${project.name} website on a phone`} className={styles.p} />
        </div>
      </section>

      <section className={`${styles.brief} sec`} aria-labelledby="brief-h">
        <div className={`wrap ${styles.split}`}>
          <h2 id="brief-h">The brief</h2>
          <div>
            {cs.brief.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.dec} aria-labelledby="dec-h">
        <div className="wrap">
          <h2 id="dec-h">Design decisions</h2>
          <div className={styles.dl}>
            {cs.decisions.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className={styles.pair}>
            <BrowserFrame image={shot(project, "desktop-2")} alt={`A page from the ${project.name} website`} sizes="(max-width: 600px) 100vw, 55vw" />
            <BrowserFrame image={shot(project, "desktop-3")} alt={`Another page from the ${project.name} website`} className={styles.pb} sizes="(max-width: 600px) 100vw, 40vw" />
          </div>
          {cs.calendar && (
            <div className={styles.cal}>
              <div>
                <p className="lab">How the schedule works</p>
                <h3>One calendar. Two places it shows up.</h3>
                <p>
                  The facility’s staff already kept practices in Google Calendar. Instead of copying times onto the website,
                  the website reads the calendar. Change a practice once, and both stay in step.
                </p>
              </div>
              <ol className={styles.flow}>
                <li>
                  <b>Staff update Google Calendar</b>
                  <span>The same way they always have</span>
                </li>
                <li>
                  <b>The website reads the calendar</b>
                  <span>No second schedule to edit</span>
                </li>
                <li>
                  <b>Athletes and families see current times</b>
                  <span>On any phone or screen</span>
                </li>
              </ol>
            </div>
          )}
        </div>
      </section>

      <section className={`${styles.how} sec`} aria-labelledby="how-h">
        <div className={`wrap ${styles.split}`}>
          <div>
            <h2 id="how-h">{cs.featuresHeading || "How it works"}</h2>
            <p className="ph-lead">{cs.featuresIntro || "Features built into the website."}</p>
            {cs.note && <p className={styles.pre}>{cs.note}</p>}
          </div>
          <div>
            <CheckList items={cs.features} columns={1} />
            <div className={styles.did}>
              <p className="lab">What we did</p>
              <ul>
                {cs.did.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.next} on-dark`} aria-labelledby="nx-h">
        <CurveEdge fill="var(--forest)" className={styles.edge} />
        <div className={styles.nin}>
          <div className={`wrap ${styles.nwrap}`}>
            <div>
              <p className="lab">Next project</p>
              <h2 id="nx-h">
                <Link href={projectHref(next)}>{next.name}</Link>
              </h2>
              <p>
                {next.place}, {next.kind.toLowerCase()}
              </p>
            </div>
            <Link className={styles.thumb} href={projectHref(next)} tabIndex={-1} aria-hidden="true">
              <Image src={nextImage.src} width={nextImage.width} height={nextImage.height} alt="" sizes="(max-width: 640px) 100vw, 420px" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
