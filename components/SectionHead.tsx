import styles from "./SectionHead.module.css";
import Reveal from "./Reveal";

/**
 * Section header: uppercase Fira label pill (with colored dot) + headline.
 */
export default function SectionHead({
  label,
  color = "#9b8fee",
  center = false,
  children,
}: {
  label: string;
  color?: string;
  center?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={`${styles.sectionHead} ${center ? styles.center : ""}`}>
      <div className={styles.pillows}>
        <Reveal duration={0.6}>
          <div className={styles.label} style={{ "--color": color } as React.CSSProperties}>
            <div className={styles.labelInner}>{label}</div>
          </div>
        </Reveal>
      </div>
      {children}
    </div>
  );
}
