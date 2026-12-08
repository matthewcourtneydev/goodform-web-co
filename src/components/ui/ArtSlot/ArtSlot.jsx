import Image from "next/image";
import { showDrafts } from "@/config/site";
import { artwork } from "@/data/artwork";
import styles from "./ArtSlot.module.scss";

// A reserved place for an image in the artwork register (src/data/artwork.js).
// The slot keeps its proportions whatever fills it:
// - the final, approved artwork (`final` in the register), or
// - an existing illustration that stands in until the new artwork is made
//   (marked "temporary" in previews), or
// - in previews only, a labelled placeholder. Production never shows a
//   placeholder: an empty slot renders nothing.
export default function ArtSlot({ id, className = "", sizes = "400px", priority = false, fit = "contain", position = "center bottom" }) {
  const art = artwork[id];
  if (!art) throw new Error(`Unknown artwork slot ${id}`);
  const current = art.final || art.current;
  if (!current && !showDrafts) return null;

  return (
    <figure
      className={`${styles.slot} ${current ? "" : styles.empty} ${className}`}
      style={{ "--art-ratio": art.ratio }}
      data-art={id}
      {...(current ? {} : { role: "img", "aria-label": `Placeholder for new artwork: ${art.purpose}` })}
    >
      {current && (
        <Image
          src={current.src}
          width={current.width}
          height={current.height}
          alt={art.alt || ""}
          sizes={sizes}
          priority={priority}
          style={{ objectFit: fit, objectPosition: position }}
        />
      )}
      {showDrafts && !art.final && (
        <figcaption className={styles.tag}>
          <b>{id}</b> {current ? "temporary artwork" : art.kind}
          {!current && <span>{art.purpose}</span>}
        </figcaption>
      )}
    </figure>
  );
}
