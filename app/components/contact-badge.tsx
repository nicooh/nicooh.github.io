import { useId } from "react";
import styles from "./contact-badge.module.css";

export function ContactBadge() {
  const pathId = useId();

  return (
    <a className={styles.badge} href="#contact" aria-label="Connect with me">
      <svg viewBox="0 0 96 96" aria-hidden="true" focusable="false">
        <defs>
          <path id={pathId} d="M 22,24 A 35,35 0 1,1 29,78" />
        </defs>
        <text className={styles.label}>
          <textPath href={`#${pathId}`}>CONNECT WITH ME</textPath>
        </text>
        <circle className={styles.dot} cx="48" cy="72" r="16" />
      </svg>
    </a>
  );
}
