import ArtSlot from "@/components/ui/ArtSlot/ArtSlot";
import { showDrafts } from "@/config/site";
import { artwork } from "@/data/artwork";
import styles from "./ArticleCard.module.scss";

// The cover area of an article card. Shows the article's cover artwork once
// it exists (COVER-A1, A2, …). Until then the area keeps its 3 : 2 shape as a
// quiet light-sage panel carrying the topic in type: no imagery is invented.
// Server component: covers are decided here, then passed to the card.
export const hasCoverArt = (id) => Boolean(artwork[id]?.final || artwork[id]?.current);

export default function ArticleCover({ id, category, sizes = "(max-width: 700px) 100vw, 400px" }) {
  if (hasCoverArt(id)) return <ArtSlot id={id} sizes={sizes} fit="cover" />;
  return (
    <div className={styles.typeCover} data-art={showDrafts ? id : undefined}>
      <span aria-hidden="true">{category}</span>
      {showDrafts && <small>{id}: cover to come</small>}
    </div>
  );
}
