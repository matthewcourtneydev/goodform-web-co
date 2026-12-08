import Image from "next/image";
import styles from "./Frames.module.scss";

// A phone-sized crop of a project's mobile screenshot.
export default function PhoneFrame({ image, alt, className = "", sizes = "(max-width: 600px) 35vw, 20vw", priority = false }) {
  return (
    <figure className={`${styles.phn} ${className}`}>
      <Image src={image.src} width={image.width} height={image.height} alt={alt} sizes={sizes} priority={priority} />
    </figure>
  );
}
