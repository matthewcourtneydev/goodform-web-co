import River from "./River";
import { processSteps } from "@/data/services";
import styles from "./Process.module.scss";

export default function Process() {
  return (
    <section className={styles.proc} id="process" aria-labelledby="proc-h">
      <div className="wrap">
        <div className={styles.hd}>
          <h2 id="proc-h">Our Process</h2>
          <p>Four steps from first conversation to launch day. You’ll always know what’s happening and what comes next.</p>
        </div>
        <River steps={processSteps} />
      </div>
    </section>
  );
}
