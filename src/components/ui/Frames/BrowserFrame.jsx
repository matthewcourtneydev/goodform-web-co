import Image from "next/image";
import styles from "./Frames.module.scss";

// A website screenshot in a simple browser frame.
export default function BrowserFrame({ image, alt, className = "", sizes = "(max-width: 900px) 100vw, 60vw", priority = false }) {
  return (
    <figure className={`${styles.shot} ${className}`}>
      <div className={styles.bar} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <Image src={image.src} width={image.width} height={image.height} alt={alt} sizes={sizes} priority={priority} />
    </figure>
  );
}
