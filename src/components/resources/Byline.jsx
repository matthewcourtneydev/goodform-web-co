import Image from "next/image";
import { branding } from "@/data/media";
import { site } from "@/config/site";
import styles from "./Article.module.scss";

export default function Byline() {
  return (
    <div className={styles.by}>
      <span className={styles.av}>
        <Image src={branding.otter.src} width={branding.otter.width} height={branding.otter.height} alt="" unoptimized />
      </span>
      <span>
        <b>{site.founder}</b>
        <span>Founder, {site.name}</span>
      </span>
    </div>
  );
}
