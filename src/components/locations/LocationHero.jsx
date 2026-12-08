import Breadcrumbs from "@/components/ui/Breadcrumbs/Breadcrumbs";
import Button from "@/components/ui/Button/Button";
import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import WaveField from "@/components/motion/WaveField";
import { locationBands } from "@/components/motion/compositions";
import styles from "./Location.module.scss";

// Shared hero for the location pages. The transition below it is the layered,
// variable-width treatment from IMG_0533: a forest band and a sage band with
// their own geometry, into light sage. Static (R8). `art` is the page's
// circular place illustration (Charlotte: CLT-PHOTO, the skyline; the Valley:
// VAL-ATHENS, downtown Athens), shown whole and transparent, in the same
// position on both pages so the two read as a pair.
export default function LocationHero({
  crumb,
  path,
  label,
  title,
  lead,
  action,
  art,
}) {
  return (
    <section className={styles.hero}>
      <div className={`wrap ${styles.heroIn} ${art ? styles.withArt : ""}`}>
        <div>
          <Breadcrumbs items={[{ name: crumb, path }]} />
          <p className="lab">{label}</p>
          <h1 className="ph1">{title}</h1>
          <p className="ph-lead">{lead}</p>
          <div className="cacts">
            <Button href="/contact" cta="location_contact" ctaLocation="hero">
              {action}
            </Button>
          </div>
        </div>
        {art && (
          <ArtSlot
            id={art}
            className={styles.heroArt}
            priority
            sizes="(max-width: 860px) 340px, 520px"
          />
        )}
      </div>
      <WaveField shape={locationBands} className={styles.bands} />
    </section>
  );
}
