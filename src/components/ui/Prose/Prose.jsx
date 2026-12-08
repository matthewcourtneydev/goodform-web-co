import styles from "./Prose.module.scss";

// Long-form text: paragraphs, subheadings and dash-marked lists.
export default function Prose({ children, className = "", as: Tag = "div", ...rest }) {
  return (
    <Tag className={`${styles.prose} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
