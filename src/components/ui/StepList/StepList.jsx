import { processSteps } from "@/data/services";
import styles from "./StepList.module.scss";

// The four-step process in its compact form (service pages; no river).
export default function StepList({ steps = processSteps }) {
  return (
    <ol className={styles.sproc}>
      {steps.map((step, index) => (
        <li key={step.title}>
          <span className={styles.sn} aria-hidden="true">
            {index + 1}
          </span>
          <h3>
            <span className="vh">Step {index + 1}: </span>
            {step.title}
          </h3>
          <p>{step.short}</p>
        </li>
      ))}
    </ol>
  );
}
