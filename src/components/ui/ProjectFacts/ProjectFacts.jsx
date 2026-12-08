import { isLive } from "@/data/projects";
import styles from "./ProjectFacts.module.scss";

// Location · project type · year (or status when not live).
export default function ProjectFacts({ project, className = "" }) {
  return (
    <ul className={`${styles.fx} ${className}`}>
      <li>{project.place}</li>
      <li>{project.kind}</li>
      <li>{isLive(project) ? project.year : <span className={styles.st}>{project.status}</span>}</li>
    </ul>
  );
}
