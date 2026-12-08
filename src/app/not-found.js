import Image from "next/image";
import Link from "next/link";
import { illustrations } from "@/data/media";
import styles from "./not-found.module.scss";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  const art = illustrations.otterSwimming;
  return (
    <section className={styles.nf}>
      <div className={`wrap ${styles.grid}`}>
        <div>
          <p className="lab">Error 404</p>
          <h1 className="ph1">This page swam off.</h1>
          <p className="ph-lead">The page you’re looking for has moved or doesn’t exist. These might help:</p>
          <ul className={styles.links}>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/services">Services &amp; Pricing</Link>
            </li>
            <li>
              <Link href="/work">Our Work</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div className={styles.ot}>
          <Image src={art.src} width={art.width} height={art.height} alt="The Goodform otter swimming" sizes="(max-width: 760px) 100vw, 55vw" />
        </div>
      </div>
    </section>
  );
}
