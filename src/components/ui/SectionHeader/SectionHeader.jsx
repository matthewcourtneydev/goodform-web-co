import styles from "./SectionHeader.module.scss";

// Heading on the left, short intro on the right (stacks on smaller screens).
export default function SectionHeader({ id, title, children, as: Heading = "h2" }) {
  return (
    <div className={styles.sh}>
      <Heading id={id}>{title}</Heading>
      {children && <p>{children}</p>}
    </div>
  );
}
